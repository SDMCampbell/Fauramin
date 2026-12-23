(()=>{var Yf=0,tu=1,Zf=2;var As=1,Kf=2,Mr=3,Ki=0,rn=1,Me=2,Ii=0,Sr=1,eu=2,nu=3,iu=4,Al=5;var Pi=100,Jf=101,jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,su=204,ru=205,Do=206,No=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,up=214,Wa=0,Xa=1,ar=2,lr=3,qa=4,$a=5,Ya=6,Za=7,Rl=0,dp=1,fp=2,fi=0,ou=1,au=2,lu=3,Fo=4,cu=5,hu=6,uu=7,Gh="attached",pp="detached",du=300,Li=301,Ji=302,Uo=303,ko=304,Gi=1e3,hn=1001,Ka=1002,Ee=1003,Cl=1004;var fu=1005;var Le=1006,mp=1007;var Tn=1008;var Be=1009,pu=1010,mu=1011,wr=1012,Il=1013,ei=1014,An=1015,Un=1016,Pl=1017,Ll=1018,Rs=1020,gu=35902,xu=35899,vu=1021,_u=1022,je=1023,hi=1026,pi=1027,ji=1028,Dl=1029,Qi=1030,Nl=1031;var Fl=1033,zo=33776,Oo=33777,Bo=33778,Ho=33779,Ul=35840,kl=35841,zl=35842,Ol=35843,Bl=36196,Hl=37492,Vl=37496,Gl=37488,Wl=37489,Vo=37490,Xl=37491,ql=37808,$l=37809,Yl=37810,Zl=37811,Kl=37812,Jl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Go=36285,uc=36286;var jr=2300,Ja=2301,Va=2302,Wh=2303,Xh=2400,qh=2401,$h=2402;var gp=3200,yu=3201;var Wo=0,xp=1,Rn="",_n="srgb",Qr="srgb-linear",to="linear",be="srgb";var Ga=7680;var vp=519,_p=512,yp=513,bp=514,bu=515,Mp=516,Sp=517,Mu=518,Su=519,wu=35044,Di=35048;var Er="300 es",Bn=2e3,cr=2001;function ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ig={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ig.Float16Array=Float16Array);function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=eo("canvas");return i.style.display="block",i}var nf={},hr=null;function no(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function Ep(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ep(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Ep(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in nf||(nf[t]=!0,Jt(...i))}function Tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ap={[Wa]:Wa,[ar]:Ya,[qa]:qa,[lr]:$a,[Xa]:Xa,[Ya]:ar,[Za]:Za,[$a]:lr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fh=Math.PI/180,ja=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function rg(i,t){return(i%t+t)%t}function ph(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(m!==x||l!==d||c!==p||h!==f){let u=l*d+c*p+h*f+m*x;u<0&&(d=-d,p=-p,f=-f,x=-x,u=-u);let g=1-a;if(u<.9995){let _=Math.acos(u),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,m=m*g+x*a}else{l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,m=m*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*m+l*p-c*d,t[e+1]=l*f+h*d+c*m-a*p,t[e+2]=c*f+h*p+a*d-l*m,t[e+3]=h*f-a*m-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),m=a(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*m+c*p*f,this._y=c*p*m-d*h*f,this._z=c*h*f+d*p*m,this._w=c*h*m-d*p*f;break;case"YXZ":this._x=d*h*m+c*p*f,this._y=c*p*m-d*h*f,this._z=c*h*f-d*p*m,this._w=c*h*m+d*p*f;break;case"ZXY":this._x=d*h*m-c*p*f,this._y=c*p*m+d*h*f,this._z=c*h*f+d*p*m,this._w=c*h*m-d*p*f;break;case"ZYX":this._x=d*h*m-c*p*f,this._y=c*p*m+d*h*f,this._z=c*h*f-d*p*m,this._w=c*h*m+d*p*f;break;case"YZX":this._x=d*h*m+c*p*f,this._y=c*p*m+d*h*f,this._z=c*h*f-d*p*m,this._w=c*h*m-d*p*f;break;case"XZY":this._x=d*h*m-c*p*f,this._y=c*p*m-d*h*f,this._z=c*h*f+d*p*m,this._w=c*h*m+d*p*f;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>m){let p=2*Math.sqrt(1+n-a-m);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>m){let p=2*Math.sqrt(1+a-n-m);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+m-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=s+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new H,sf=new qe,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],d=n[2],p=n[5],f=n[8],x=s[0],u=s[3],g=s[6],_=s[1],M=s[4],b=s[7],S=s[2],y=s[5],v=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*u+a*M+l*y,r[6]=o*g+a*b+l*v,r[1]=c*x+h*_+m*S,r[4]=c*u+h*M+m*y,r[7]=c*g+h*b+m*v,r[2]=d*x+p*_+f*S,r[5]=d*u+p*M+f*y,r[8]=d*g+p*b+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=e*m+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=m*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new se,rf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:to,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:be,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var ge=og();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=eo("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ag=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var lg=0,vh=new H,En=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hn,s=hn,r=Le,o=Tn,a=je,l=Be,c=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ni(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=du;En.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],d=l[1],p=l[5],f=l[9],x=l[2],u=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-x)<.01&&Math.abs(f-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+x)<.1&&Math.abs(f+u)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(p+1)/2,S=(g+1)/2,y=(h+d)/4,v=(m+x)/4,E=(f+u)/4;return M>b&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=v/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((u-f)*(u-f)+(m-x)*(m-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(u-f)/_,this.y=(m-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,m,d,p,f,x,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,m,d,p,f,x,u)}set(t,e,n,s,r,o,a,l,c,h,m,d,p,f,x,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=m,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*m,f=a*h,x=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*m,f=c*h,x=c*m;e[0]=d+x*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*m,f=c*h,x=c*m;e[0]=d-x*a,e[4]=-o*m,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*m,f=a*h,x=a*m;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*m,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=x-d*m,e[8]=f*m+p,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*m+f,e[10]=d-x*m}else if(t.order==="XZY"){let d=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=d*m+x,e[5]=o*h,e[9]=p*m-f,e[2]=f*m-p,e[6]=a*h,e[10]=x*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cg,t,hg)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Oi.crossVectors(n,Pn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Oi.crossVectors(n,Pn)),Oi.normalize(),ua.crossVectors(Pn,Oi),s[0]=Oi.x,s[4]=ua.x,s[8]=Pn.x,s[1]=Oi.y,s[5]=ua.y,s[9]=Pn.y,s[2]=Oi.z,s[6]=ua.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],d=n[9],p=n[13],f=n[2],x=n[6],u=n[10],g=n[14],_=n[3],M=n[7],b=n[11],S=n[15],y=s[0],v=s[4],E=s[8],w=s[12],T=s[1],A=s[5],R=s[9],L=s[13],P=s[2],D=s[6],C=s[10],I=s[14],U=s[3],k=s[7],z=s[11],G=s[15];return r[0]=o*y+a*T+l*P+c*U,r[4]=o*v+a*A+l*D+c*k,r[8]=o*E+a*R+l*C+c*z,r[12]=o*w+a*L+l*I+c*G,r[1]=h*y+m*T+d*P+p*U,r[5]=h*v+m*A+d*D+p*k,r[9]=h*E+m*R+d*C+p*z,r[13]=h*w+m*L+d*I+p*G,r[2]=f*y+x*T+u*P+g*U,r[6]=f*v+x*A+u*D+g*k,r[10]=f*E+x*R+u*C+g*z,r[14]=f*w+x*L+u*I+g*G,r[3]=_*y+M*T+b*P+S*U,r[7]=_*v+M*A+b*D+S*k,r[11]=_*E+M*R+b*C+S*z,r[15]=_*w+M*L+b*I+S*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],d=t[10],p=t[14],f=t[3],x=t[7],u=t[11],g=t[15],_=l*p-c*d,M=a*p-c*m,b=a*d-l*m,S=o*p-c*h,y=o*d-l*h,v=o*m-a*h;return e*(x*_-u*M+g*b)-n*(f*_-u*S+g*y)+s*(f*M-x*S+g*v)-r*(f*b-x*y+u*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],d=t[10],p=t[11],f=t[12],x=t[13],u=t[14],g=t[15],_=e*a-n*o,M=e*l-s*o,b=e*c-r*o,S=n*l-s*a,y=n*c-r*a,v=s*c-r*l,E=h*x-m*f,w=h*u-d*f,T=h*g-p*f,A=m*u-d*x,R=m*g-p*x,L=d*g-p*u,P=_*L-M*R+b*A+S*T-y*w+v*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*L-l*R+c*A)*D,t[1]=(s*R-n*L-r*A)*D,t[2]=(x*v-u*y+g*S)*D,t[3]=(d*y-m*v-p*S)*D,t[4]=(l*T-o*L-c*w)*D,t[5]=(e*L-s*T+r*w)*D,t[6]=(u*b-f*v-g*M)*D,t[7]=(h*v-d*b+p*M)*D,t[8]=(o*R-a*T+c*E)*D,t[9]=(n*T-e*R-r*E)*D,t[10]=(f*y-x*b+g*_)*D,t[11]=(m*b-h*y-p*_)*D,t[12]=(a*w-o*A-l*E)*D,t[13]=(e*A-n*w+s*E)*D,t[14]=(x*M-f*S-u*_)*D,t[15]=(h*S-m*M+d*_)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,d=r*c,p=r*h,f=r*m,x=o*h,u=o*m,g=a*m,_=l*c,M=l*h,b=l*m,S=n.x,y=n.y,v=n.z;return s[0]=(1-(x+g))*S,s[1]=(p+b)*S,s[2]=(f-M)*S,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(d+g))*y,s[6]=(u+_)*y,s[7]=0,s[8]=(f+M)*v,s[9]=(u-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,m=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=m,Yn.elements[9]*=m,Yn.elements[10]*=m,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===Bn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===cr)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===Bn)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===cr)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new H,Yn=new Xt,cg=new H(0,0,0),hg=new H(1,1,1),Oi=new H,ua=new H,Pn=new H,af=new Xt,lf=new qe,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],m=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ug=0,cf=new H,Ys=new qe,Mi=new Xt,da=new H,Br=new H,dg=new H,fg=new qe,hf=new H(1,0,0),uf=new H(0,1,0),df=new H(0,0,1),ff={type:"added"},pg={type:"removed"},Zs={type:"childadded",child:null},_h={type:"childremoved",child:null},yh=!0,bh=!0,$e=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Mn,n=new qe,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new se}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Br,da,this.up):Mi.lookAt(da,Br,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pg),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,fg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};$e.DEFAULT_UP=new H(0,1,0);var ze=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let u=e.getJointPose(x,n),g=this._getHandJoint(c,x);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=rg(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ge.workingToColorSpace(cn.copy(this),t),Math.round(pe(cn.r*255,0,255))*65536+Math.round(pe(cn.g*255,0,255))*256+Math.round(pe(cn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=_n){ge.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ms),Zn.s===0&&(Zn.h=ms.h),ms.s===0&&(ms.h=Zn.h);let n=ph(Zn.h,ms.h,e),s=ph(Zn.s,ms.s,e),r=ph(Zn.l,ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new kt;kt.NAMES=Ip;var ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new H,Si=new H,Sh=new H,wi=new H,Ks=new H,Js=new H,pf=new H,wh=new H,Eh=new H,Th=new H,Ah=new re,Rh=new re,Ch=new re,oo=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Si.subVectors(n,e),Sh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Si),l=Kn.dot(Sh),c=Si.dot(Si),h=Si.dot(Sh),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),Js.subVectors(r,n),wh.subVectors(t,n);let l=Ks.dot(wh),c=Js.dot(wh);if(l<=0&&c<=0)return e.copy(n);Eh.subVectors(t,s);let h=Ks.dot(Eh),m=Js.dot(Eh);if(h>=0&&m<=h)return e.copy(s);let d=l*m-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ks,o);Th.subVectors(t,r);let p=Ks.dot(Th),f=Js.dot(Th);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Js,a);let u=h*f-p*m;if(u<=0&&m-h>=0&&p-f>=0)return pf.subVectors(r,s),a=(m-h)/(m-h+(p-f)),e.copy(s).addScaledVector(pf,a);let g=1/(u+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Ks,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),pa.subVectors(this.max,Hr),js.subVectors(t.a,Hr),Qs.subVectors(t.b,Hr),tr.subVectors(t.c,Hr),!Ih(gg,js,Qs,tr,pa)))return!1;Bi.subVectors(Qs,js),Hi.subVectors(tr,Qs),gs.subVectors(js,tr);let e=[0,-Bi.z,Bi.y,0,-Hi.z,Hi.y,0,-gs.z,gs.y,Bi.z,0,-Bi.x,Hi.z,0,-Hi.x,gs.z,0,-gs.x,-Bi.y,Bi.x,0,-Hi.y,Hi.x,0,-gs.y,gs.x,0];return Ih(e,js,Qs,tr,pa)?(ma.crossVectors(Bi,Hi),e=[ma.x,ma.y,ma.z],Ih(e,js,Qs,tr,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,fa=new Qn,js=new H,Qs=new H,tr=new H,Bi=new H,Hi=new H,gs=new H,Hr=new H,pa=new H,ma=new H,xs=new H,gg=[1,0,0,0,1,0,0,0,1];function Ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new H,ga=new Rt,xg=0,un=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cp(t,this.array)}};var bs=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},vg=new Qn,Vr=new H,Ph=new H,ti=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Ph)),this.expandByPoint(Vr.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_g=0,On=new Xt,Lh=new $e,er=new H,Ln=new Qn,Gr=new Qn,ai=new H,xa=new H,va=new H,Se=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ng(t)?Ms:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,Ln.min),va.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(xa.addVectors(Ln.min,Gr.min),va.addVectors(Ln.max,Gr.max),Ln.expandByPoint(xa),Ln.expandByPoint(va)):(Ln.expandByPoint(Gr.min),Ln.expandByPoint(Gr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ai.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),ai.add(er)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new H,l[w]=new H;let h=new H,m=new H,d=new H,p=new Rt,f=new Rt,x=new Rt,u=new H,g=new H;function _(w,T,A){c[w]=c[T]=c[A]=1,h.fromBufferAttribute(n,w),m.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),p.fromBufferAttribute(r,w),f.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),m.sub(h),d.sub(h),f.sub(p),x.sub(p);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(u.copy(m).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(m,-x.x).multiplyScalar(R),a[w].add(u),a[T].add(u),a[A].add(u),l[w].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,T=M.length;w<T;++w){let A=M[w],R=A.start,L=A.count;for(let P=R,D=Math.min(t.count,R+L);P<D;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new H,S=new H,y=new H,v=new H;function E(w){y.fromBufferAttribute(s,w),v.copy(y);let T=a[w];b.copy(T),b.sub(y.multiplyScalar(y.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),S.crossVectors(v,T);let R=S.dot(l[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,R)}for(let w=0,T=n.count;w<T;++w)c[w]&&E(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,m=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,u),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,u=l.length;x<u;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new un(d,h,m)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,d=c.length;m<d;m++){let p=c[m];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,p=m.length;d<p;d++)h.push(m[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new H,Sn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cp(t,this.data.array)}},Dh=new H,yg=new H,bg=new se,jn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dh.subVectors(n,e).cross(yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bg.getNormalMatrix(t),s=this.coplanarPoint(Dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mg=0,di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Sr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new H,Nh=new H,_a=new H,ya=new H,fr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nh.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=ya.dot(this.direction),l=-ya.dot(_a),c=ya.lengthSq(),h=Math.abs(1-o*o),m,d,p,f;if(h>0)if(m=o*l-a,d=o*a-l,f=r*h,m>=0)if(d>=-f)if(d<=f){let x=1/h;m*=x,d*=x,p=m*(m+o*d+2*a)+d*(o*m+d+2*l)+c}else d=r,m=Math.max(0,-(o*d+a)),p=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(o*d+a)),p=-m*m+d*(d+2*l)+c;else d<=-f?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+d*(d+2*l)+c):d<=f?(m=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+d*(d+2*l)+c);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),p=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Nh).addScaledVector(_a,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,l=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,l=(t.min.z-d.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,u=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,b=Math.abs(l),S=Math.abs(c),y=Math.abs(h),v,E,w,T,A,R,L,P,D,C,I,U;if(b>=S&&b>=y?(w=l,R=m,D=f,U=g,l>=0?(v=c,E=h,T=d,A=p,L=x,P=u,C=_,I=M):(v=h,E=c,T=p,A=d,L=u,P=x,C=M,I=_)):S>=y?(w=c,R=d,D=x,U=_,c>=0?(v=h,E=l,T=p,A=m,L=u,P=f,C=M,I=g):(v=l,E=h,T=m,A=p,L=f,P=u,C=g,I=M)):(w=h,R=p,D=u,U=M,h>=0?(v=l,E=c,T=m,A=d,L=f,P=x,C=g,I=_):(v=c,E=l,T=d,A=m,L=x,P=f,C=_,I=g)),w===0)return null;let k=v/w,z=E/w,G=1/w,X=T-k*R,Y=A-z*R,B=L-k*D,Z=P-z*D,Q=C-k*U,at=I-z*U,nt=Q*Z-at*B,pt=X*at-Y*Q,Lt=B*Y-Z*X;if(s){if(nt<0||pt<0||Lt<0)return null}else if((nt<0||pt<0||Lt<0)&&(nt>0||pt>0||Lt>0))return null;let ot=nt+pt+Lt;if(ot===0)return null;let ht=G*(nt*R+pt*D+Lt*U);return(ot>0?ht<0:ht>0)?null:this.at(ht/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nl=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new Xt,vs=new fr,ba=new ti,xf=new H,Ma=new H,Sa=new H,wa=new H,vf=new H,_f=new H,yf=new H,Ea=new Rt,Ta=new Rt,Aa=new Rt,Fh=new re,Ra=new re,bf=new H,Ca=new H,xe=class extends $e{constructor(t=new Se,e=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ra.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(Fh.fromBufferAttribute(o[c],e),a?Ra.addScaledVector(Fh,m):Ra.addScaledVector(Fh.sub(n),m))}n.add(Ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(ba.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ba,xf)===null||vs.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),vs.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let u=d[f],g=o[u.materialIndex],_=Math.max(u.start,p.start),M=Math.min(a.count,Math.min(u.start+u.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let y=a.getX(b),v=a.getX(b+1),E=a.getX(b+2);s=Ia(this,g,t,n,c,h,m,y,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let u=f,g=x;u<g;u+=3){let _=a.getX(u),M=a.getX(u+1),b=a.getX(u+2);s=Ia(this,o,t,n,c,h,m,_,M,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let u=d[f],g=o[u.materialIndex],_=Math.max(u.start,p.start),M=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let y=b,v=b+1,E=b+2;s=Ia(this,g,t,n,c,h,m,y,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let u=f,g=x;u<g;u+=3){let _=u,M=u+1,b=u+2;s=Ia(this,o,t,n,c,h,m,_,M,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Ia(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ma),i.getVertexAttribute("position",l,Sa),i.getVertexAttribute("position",c,wa);let h=Sg(i,t,e,n,Ma,Sa,wa,bf);if(h){let m=new H;oo.getBarycoord(bf,Ma,Sa,wa,m),s&&(i.getVertexAttribute("uv",a,Ea),i.getVertexAttribute("uv",l,Ta),i.getVertexAttribute("uv",c,Aa),h.uv=new Rt().addScaledVector(Ea,m.x).addScaledVector(Ta,m.y).addScaledVector(Aa,m.z)),r&&(i.getVertexAttribute("uv1",a,Ea),i.getVertexAttribute("uv1",l,Ta),i.getVertexAttribute("uv1",c,Aa),h.uv1=new Rt().addScaledVector(Ea,m.x).addScaledVector(Ta,m.y).addScaledVector(Aa,m.z)),o&&(i.getVertexAttribute("normal",a,vf),i.getVertexAttribute("normal",l,_f),i.getVertexAttribute("normal",c,yf),h.normal=new H().addScaledVector(vf,m.x).addScaledVector(_f,m.y).addScaledVector(yf,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};oo.getNormal(Ma,Sa,wa,d.normal),h.face=d,h.barycoord=m}return h}var Wr=new re,Mf=new re,Sf=new re,wf=new re,Xr=new re,Pa=new H,Uh=new ti,Ef=new Xt,kh=new fr,ao=class extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(s),t.ray.intersectsSphere(Uh)!==!1&&(Ef.copy(s).invert(),kh.copy(t.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,kh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Jt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,t),Sf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Wr.copy(e),e.set(0,0,0,0)):(Wr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Sf.getComponent(r);if(o!==0){let a=Mf.getComponent(r);wf.copy(Wr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(wf,o)}}return e.isVector4&&(e.w=Wr.w),e.applyMatrix4(this.bindMatrixInverse)}},il=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},dn=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,m,d){super(null,o,a,l,c,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Xt,wg=new Xt,lo=class i{constructor(t=[],e=[]){this.uuid=Ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Jt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:wg;Tf.multiplyMatrices(a,e[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new dn(e,t,t,je,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Jt("Skeleton: No bone found with UUID:",r),o=new il),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},wn=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Xt,Af=new Xt,La=[],Rf=new Qn,Eg=new Xt,qr=new xe,$r=new ti,fn=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Rf.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),$r.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Af.multiplyMatrices(n,nr),qr.matrixWorld=Af,qr.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(s*this.count),s,this.count,ji,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new ti,Tg=new Rt(.5,.5),Da=new H,Xi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],d=r[6],p=r[7],f=r[8],x=r[9],u=r[10],g=r[11],_=r[12],M=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,g-f,S-_).normalize(),s[1].setComponents(c+o,p+h,g+f,S+_).normalize(),s[2].setComponents(c+a,p+m,g+x,S+M).normalize(),s[3].setComponents(c-a,p-m,g-x,S-M).normalize(),n)s[4].setComponents(l,d,u,b).normalize(),s[5].setComponents(c-l,p-d,g-u,S-b).normalize();else if(s[4].setComponents(c-l,p-d,g-u,S-b).normalize(),e===Bn)s[5].setComponents(c+l,p+d,g+u,S+b).normalize();else if(e===cr)s[5].setComponents(l,d,u,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Tg.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new Xt,sl=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(Cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pr=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rl=new H,ol=new H,If=new Xt,Yr=new fr,Na=new ti,zh=new H,Pf=new H,al=class extends $e{constructor(t=new Se,e=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rl.fromBufferAttribute(e,s-1),ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rl.distanceTo(ol);t.setAttribute("lineDistance",new jt(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;If.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(If);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=p,u=f-1;x<u;x+=c){let g=h.getX(x),_=h.getX(x+1),M=Fa(this,t,Yr,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(f-1),u=h.getX(p),g=Fa(this,t,Yr,l,x,u,f-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=p,u=f-1;x<u;x+=c){let g=Fa(this,t,Yr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Fa(this,t,Yr,l,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),e.distanceSqToSegment(rl,ol,zh,Pf)>n)return;zh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:Pf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lf=new H,Df=new H,co=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lf.fromBufferAttribute(e,s),Df.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(Df);t.setAttribute("lineDistance",new jt(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ho=class extends En{constructor(t=[],e=Li,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ri=class extends En{constructor(t,e,n=ei,s,r,o,a=Ee,l=Ee,c,h=hi,m=1){if(h!==hi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends Ri{constructor(t,e=ei,n=Li,s,r,o=Ee,a=Ee,l,c=hi){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mr=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(m,2));function f(x,u,g,_,M,b,S,y,v,E,w){let T=b/v,A=S/E,R=b/2,L=S/2,P=y/2,D=v+1,C=E+1,I=0,U=0,k=new H;for(let z=0;z<C;z++){let G=z*A-L;for(let X=0;X<D;X++){let Y=X*T-R;k[x]=Y*_,k[u]=G*M,k[g]=P,c.push(k.x,k.y,k.z),k[x]=0,k[u]=0,k[g]=y>0?1:-1,h.push(k.x,k.y,k.z),m.push(X/v),m.push(1-z/E),I+=1}}for(let z=0;z<E;z++)for(let G=0;G<v;G++){let X=d+G+D*z,Y=d+G+D*(z+1),B=d+(G+1)+D*(z+1),Z=d+(G+1)+D*z;l.push(X,Y,Z),l.push(Y,B,Z),U+=6}a.addGroup(p,U,w),p+=U,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ll=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],p=[],f=0,x=[],u=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(p,2));function _(){let b=new H,S=new H,y=0,v=(e-t)/n;for(let E=0;E<=r;E++){let w=[],T=E/r,A=T*(e-t)+t;for(let R=0;R<=s;R++){let L=R/s,P=L*l+a,D=Math.sin(P),C=Math.cos(P);S.x=A*D,S.y=-T*n+u,S.z=A*C,m.push(S.x,S.y,S.z),b.set(D,v,C).normalize(),d.push(b.x,b.y,b.z),p.push(L,1-T),w.push(f++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let T=x[w][E],A=x[w+1][E],R=x[w+1][E+1],L=x[w][E+1];(t>0||w!==0)&&(h.push(T,A,L),y+=3),(e>0||w!==r-1)&&(h.push(A,R,L),y+=3)}c.addGroup(g,y,0),g+=y}function M(b){let S=f,y=new Rt,v=new H,E=0,w=b===!0?t:e,T=b===!0?1:-1;for(let R=1;R<=s;R++)m.push(0,u*T,0),d.push(0,T,0),p.push(.5,.5),f++;let A=f;for(let R=0;R<=s;R++){let P=R/s*l+a,D=Math.cos(P),C=Math.sin(P);v.x=w*C,v.y=u*T,v.z=w*D,m.push(v.x,v.y,v.z),d.push(0,T,0),y.x=D*.5+.5,y.y=C*.5*T+.5,p.push(y.x,y.y),f++}for(let R=0;R<s;R++){let L=S+R,P=A+R;b===!0?h.push(P,P+1,L):h.push(P+1,P,L),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class i extends ll{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new H,b=new H,S=new H;for(let y=0;y<e.length;y+=3)p(e[y+0],M),p(e[y+1],b),p(e[y+2],S),l(M,b,S,_)}function l(_,M,b,S){let y=S+1,v=[];for(let E=0;E<=y;E++){v[E]=[];let w=_.clone().lerp(b,E/y),T=M.clone().lerp(b,E/y),A=y-E;for(let R=0;R<=A;R++)R===0&&E===y?v[E][R]=w:v[E][R]=w.clone().lerp(T,R/A)}for(let E=0;E<y;E++)for(let w=0;w<2*(y-E)-1;w++){let T=Math.floor(w/2);w%2===0?(d(v[E][T+1]),d(v[E+1][T]),d(v[E][T])):(d(v[E][T+1]),d(v[E+1][T+1]),d(v[E+1][T]))}}function c(_){let M=new H;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let _=new H;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=u(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(b,1-S)}f(),m()}function m(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],S=o[_+4],y=Math.max(M,b,S),v=Math.min(M,b,S);y>.9&&v<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,M){let b=_*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function f(){let _=new H,M=new H,b=new H,S=new H,y=new Rt,v=new Rt,E=new Rt;for(let w=0,T=0;w<r.length;w+=9,T+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),y.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),S.copy(_).add(M).add(b).divideScalar(3);let A=u(S);x(y,T+0,_,A),x(v,T+2,M,A),x(E,T+4,b,A)}}function x(_,M,b,S){S<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=S/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Rt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Xt;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*m+this.aX,c=d*m+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cl=class extends gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,m){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+m)+(l-a)/m;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Nf=new H,Ff=new H,Oh=new Eu,Bh=new Eu,Hh=new Eu,xr=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(m),p),x=Math.pow(m.distanceToSquared(d),p),u=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),u<1e-4&&(u=x),Oh.initNonuniformCatmullRom(c.x,m.x,d.x,h.x,f,x,u),Bh.initNonuniformCatmullRom(c.y,m.y,d.y,h.y,f,x,u),Hh.initNonuniformCatmullRom(c.z,m.z,d.z,h.z,f,x,u)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,m.x,d.x,h.x,this.tension),Bh.initCatmullRom(c.y,m.y,d.y,h.y,this.tension),Hh.initCatmullRom(c.z,m.z,d.z,h.z,this.tension));return n.set(Oh.calc(l),Bh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ag(i,t){let e=1-i;return e*e*t}function Rg(i,t){return 2*(1-i)*i*t}function Cg(i,t){return i*i*t}function Kr(i,t,e,n){return Ag(i,t)+Rg(i,e)+Cg(i,n)}function Ig(i,t){let e=1-i;return e*e*e*t}function Pg(i,t){let e=1-i;return 3*e*e*i*t}function Lg(i,t){return 3*(1-i)*i*i*t}function Dg(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return Ig(i,t)+Pg(i,e)+Lg(i,n)+Dg(i,s)}var go=class extends Dn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Dn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Dn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Dn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Dn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Dn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,l.x,c.x,h.x,m.x),Uf(a,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},kf=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:xr,CubicBezierCurve:go,CubicBezierCurve3:hl,EllipseCurve:gr,LineCurve:xo,LineCurve3:ul,QuadraticBezierCurve:vo,QuadraticBezierCurve3:dl,SplineCurve:_o}),fl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new kf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yo=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new go(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new gr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class extends yo{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}};function Ng(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Og(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,m=l;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>m&&(m=f)}c=Math.max(h-a,m-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Pp(i,t,e,n,s){let r;if(s===Kg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zf(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(So(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||ke(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ug(i,n,s,r):Fg(i)){t.push(l.i,i.i,c.i),So(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kg(Ss(i),t),bo(i,t,e,n,s,r,2)):o===2&&zg(i,t,e,n,s,r):bo(Ss(i),t,e,n,s,r,1);break}}}function Fg(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),m=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=m&&f.y<=p&&Zr(s,a,r,l,o,c,f.x,f.y)&&ke(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ug(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,m=r.y,d=o.y,p=Math.min(a,l,c),f=Math.min(h,m,d),x=Math.max(a,l,c),u=Math.max(h,m,d),g=Yh(p,f,t,e,n),_=Yh(x,u,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=u&&M!==s&&M!==o&&Zr(a,h,l,m,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=x&&b.y>=f&&b.y<=u&&b!==s&&b!==o&&Zr(a,h,l,m,c,d,b.x,b.y)&&ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=u&&M!==s&&M!==o&&Zr(a,h,l,m,c,d,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=f&&b.y<=u&&b!==s&&b!==o&&Zr(a,h,l,m,c,d,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&Dp(n,e,e.next,s)&&Mo(n,s)&&Mo(s,n)&&(t.push(n.i,e.i,s.i),So(e),So(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function zg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$g(o,a)){let l=Np(o,a);o=Ss(o,o.next),l=Ss(l,l.next),bo(o,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Og(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qg(c))}s.sort(Bg);for(let r=0;r<s.length;r++)e=Hg(s[r],e);return e}function Bg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hg(i,t){let e=Vg(i,t);if(!e)return t;let n=Np(e,i);return Ss(n,n.next),Ss(e,e.next)}function Vg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Mo(e,i)&&(m<h||m===h&&(e.x>o.x||e.x===o.x&&Gg(o,e)))&&(o=e,h=m)}e=e.next}while(e!==a);return o}function Gg(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Wg(i,t,e,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Lp(i,t,e,n,s,r,o,a)}function $g(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yg(i,t)&&(Mo(i,t)&&Mo(t,i)&&Zg(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||_r(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Dp(i,t,e,n){let s=ka(ke(i,t,e)),r=ka(ke(i,t,n)),o=ka(ke(e,n,i)),a=ka(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Ua(i,e,t)||r===0&&Ua(i,n,t)||o===0&&Ua(e,i,n)||a===0&&Ua(e,t,n))}function Ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function Yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Zg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Np(i,t){let e=Zh(i.i,i.x,i.y),n=Zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(i,t,e,n){let s=Zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kh=class{static triangulate(t,e,n=2){return Ng(t,e,n)}},Hn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Of(t),Bf(n,t);let o=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bf(n,e[l]);let a=Kh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ws=class i extends mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var wo=class i extends mo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ci=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,m=t/a,d=e/l,p=[],f=[],x=[],u=[];for(let g=0;g<h;g++){let _=g*d-o;for(let M=0;M<c;M++){let b=M*m-r;f.push(b,-_,0),x.push(0,0,1),u.push(M/a),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,b=_+c*(g+1),S=_+1+c*(g+1),y=_+1+c*g;p.push(M,b,y),p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Eo=class i extends Se{constructor(t=new vr([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let m=s.length/3,d=h.extractPoints(e),p=d.shape,f=d.holes;Hn.isClockWise(p)===!1&&(p=p.reverse());for(let u=0,g=f.length;u<g;u++){let _=f[u];Hn.isClockWise(_)===!0&&(f[u]=_.reverse())}let x=Hn.triangulateShape(p,f);for(let u=0,g=f.length;u<g;u++){let _=f[u];p=p.concat(_)}for(let u=0,g=p.length;u<g;u++){let _=p[u];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let u=0,g=x.length;u<g;u++){let _=x[u],M=_[0]+m,b=_[1]+m,S=_[2]+m;n.push(M,b,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Jg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var To=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],m=new H,d=new H,p=[],f=[],x=[],u=[];for(let g=0;g<=n;g++){let _=[],M=g/n,b=o+M*a,S=t*Math.cos(b),y=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let w=E/e,T=s+w*r;m.x=-y*Math.cos(T),m.y=S,m.z=y*Math.sin(T),f.push(m.x,m.y,m.z),d.copy(m).normalize(),x.push(d.x,d.y,d.z),u.push(w+v,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],b=h[g][_],S=h[g+1][_],y=h[g+1][_+1];(g!==0||o>0)&&p.push(M,b,y),(g!==n-1||l<Math.PI)&&p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Hf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Fp={clone:Cs,merge:pn},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Es=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ze=class extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yr=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case $h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,l=2*n-e;break;case $h:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,u=x*f,g=-d*u+2*d*x-d*f,_=(1+d)*u+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-p)*u+(1.5+p)*x+.5*f,b=p*u-p*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+M*o[l+S]+b*o[m+S];return r}},gl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*m+o[l+d]*h;return r}},xl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let f=(n-e)/(s-e),x=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*x+o[l+u]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[c+f],u=o[l+f],g=p*d+f*2,_=m[g],M=m[g+1],b=t*d+f*2,S=h[b],y=h[b+1],v=nx(n,e,_,S,s);r[f]=Up(v,x,M,y,u)}return r}};function Up(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ex(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Up(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ex(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),za(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;za(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;za(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,d=m-n,p=m+n;for(let f=0;f!==n;++f){let x=e[m+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[m+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ja;var Yi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="color";var yl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="number";var bl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ao=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=jr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let p=c[m],f=c[m+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Co=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new Xt,Wf=new H,Xf=new H,El=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Be,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new H,Ba=new qe,li=new H,Io=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oa,Ba,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new H,qf=new Rt,$f=new Rt,yn=class extends Io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,qf,$f),e.subVectors($f,qf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ts=class extends Io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jh=class extends El{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fn=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Lo=class extends Wi{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var sr=-90,rr=1,br=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new yn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new yn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new yn(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new yn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new yn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Tl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Au="\\[\\]\\.:\\/",ix=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",sx="[^"+Au.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Ru),ox=/(WCOD+)?/.source.replace("WCOD",sx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),cx=new RegExp("^"+rx+ox+ax+lx+"$"),hx=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(t){let e=cx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(e.objectIndex)||Ha.includes(s)||Ha.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=jh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AM=new Float32Array(1);var Qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Cu(i,t,e,n){let s=ux(n);switch(e){case vu:return i*t;case ji:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case zl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case Hl:case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Vo:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case Be:case pu:return{byteLength:1,components:1};case wr:case mu:case Un:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case ei:case Il:case An:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function r0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fx(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,m),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let m=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,m);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let x=d[p],u=d[f];u.start<=x.start+x.count+1?x.count=Math.max(x.count,u.start+u.count-x.start):(++p,d[p]=u)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let u=d[f];i.bufferSubData(h,u.start*m.BYTES_PER_ELEMENT,m,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ANISOTROPY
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
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,u1=`uniform sampler2D dfgLUT;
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
}`,d1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,I1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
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
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform float backgroundBlurriness;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Iv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:vx,alphatest_pars_fragment:_x,aomap_fragment:yx,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Ex,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:Ux,common:kx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Vx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:$x,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:r1,envmap_vertex:Zx,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:o1,lights_toon_pars_fragment:a1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:d1,lights_fragment_maps:f1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:_1,map_fragment:y1,map_pars_fragment:b1,map_particle_fragment:M1,map_particle_pars_fragment:S1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:E1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:I1,normal_fragment_begin:P1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:F1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:B1,opaque_fragment:H1,packing:V1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:J1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:tv,skinning_vertex:ev,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:ov,transmission_fragment:av,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:hv,uv_vertex:uv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:xv,cube_frag:vv,depth_vert:_v,depth_frag:yv,distance_vert:bv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:wv,linedashed_vert:Ev,linedashed_frag:Tv,meshbasic_vert:Av,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Iv,meshmatcap_vert:Pv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Nv,meshphong_vert:Fv,meshphong_frag:Uv,meshphysical_vert:kv,meshphysical_frag:zv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:Hv,points_frag:Vv,shadow_vert:Gv,shadow_frag:Wv,sprite_vert:Xv,sprite_frag:qv},$o=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mr(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ii});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Le),new br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new xe(new mr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,t,e){return new $o(i,{minFilter:Tn,generateMipmaps:t,type:Un,colorSpace:Qr,depthBuffer:e})}function Ar(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:rn,blending:Ii,depthTest:!1,depthWrite:!1})}function zp(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Op(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $v=256,Bp=256,Yv=512,Lu=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dc(6/r),16),$v),a=Math.min(2*o,Bp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xc(o,!1,!1),n.texture.minFilter=Le);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zv());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(m.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),Bp),Yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zv(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},gi={basic:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:pn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:pn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:pn([Ft.points,Ft.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:pn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:pn([Ft.common,Ft.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:pn([Ft.sprite,Ft.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:pn([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:pn([Ft.lights,Ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};gi.physical={uniforms:pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var pc={r:0,b:0,g:0},Kv=new Xt,o0=new se;o0.set(-1,0,0,0,1,0,0,0,1);function Jv(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,l,c,h=null,m=0,d=null,p=new WeakMap,f=null;function x(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Li||v===Ji||v===Uo||v===ko)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=u(S):y=t.get(y)}return y}function u(S){let y=S.background,v=p.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(S,v));let E=S.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==E){let w=y.image;if(!(w&&(y.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;f===null&&(f=new Lu(i)),v.renderTarget=f.fromTexture(y,E,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function g(S){let y=!1,v=x(S);v===null?M(o,a):v&&v.isColor&&(M(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new xe(new mr(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Cs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,(h!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xe(new Ci(2,2),new Ye({name:"BackgroundMaterial",uniforms:Cs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,y){S.getRGB(pc,Tu(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),a=y,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:_,dispose:b}}function jv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,R,L,P,D){let C=!1,I=m(A,P,L,R);r!==I&&(r=I,c(r.object)),C=p(A,P,L,D),C&&f(A,P,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,b(A,R,L,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function m(A,R,L,P){let D=P.wireframe===!0,C=n[R.id];C===void 0&&(C={},n[R.id]=C);let I=A.isInstancedMesh===!0?A.id:0,U=C[I];U===void 0&&(U={},C[I]=U);let k=U[L.id];k===void 0&&(k={},U[L.id]=k);let z=k[D];return z===void 0&&(z=d(l()),k[D]=z),z}function d(A){let R=[],L=[],P=[];for(let D=0;D<e;D++)R[D]=0,L[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:P,object:A,attributes:{},index:null}}function p(A,R,L,P){let D=r.attributes,C=R.attributes,I=0,U=L.getAttributes();for(let k in U)if(U[k].location>=0){let G=D[k],X=C[k];if(X===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function f(A,R,L,P){let D={},C=R.attributes,I=0,U=L.getAttributes();for(let k in U)if(U[k].location>=0){let G=C[k];G===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));let X={};X.attribute=G,G&&G.data&&(X.data=G.data),D[k]=X,I++}r.attributes=D,r.attributesNum=I,r.index=P}function x(){let A=r.newAttributes;for(let R=0,L=A.length;R<L;R++)A[R]=0}function u(A){g(A,0)}function g(A,R){let L=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;L[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),D[A]!==R&&(i.vertexAttribDivisor(A,R),D[A]=R)}function _(){let A=r.newAttributes,R=r.enabledAttributes;for(let L=0,P=R.length;L<P;L++)R[L]!==A[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function M(A,R,L,P,D,C,I){I===!0?i.vertexAttribIPointer(A,R,L,D,C):i.vertexAttribPointer(A,R,L,P,D,C)}function b(A,R,L,P){x();let D=P.attributes,C=L.getAttributes(),I=R.defaultAttributeValues;for(let U in C){let k=C[U];if(k.location>=0){let z=D[U];if(z===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let G=z.normalized,X=z.itemSize,Y=t.get(z);if(Y===void 0)continue;let B=Y.buffer,Z=Y.type,Q=Y.bytesPerElement,at=Z===i.INT||Z===i.UNSIGNED_INT||z.gpuType===Il;if(z.isInterleavedBufferAttribute){let nt=z.data,pt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Lt=z.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)g(k.location+ot,nt.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ot=0;ot<k.locationSize;ot++)u(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ot=0;ot<k.locationSize;ot++)M(k.location+ot,X/k.locationSize,Z,G,pt*Q,(Lt+X/k.locationSize*ot)*Q,at)}else{if(z.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)g(k.location+nt,z.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let nt=0;nt<k.locationSize;nt++)u(k.location+nt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let nt=0;nt<k.locationSize;nt++)M(k.location+nt,X/k.locationSize,Z,G,X*Q,X/k.locationSize*nt*Q,at)}}else if(I!==void 0){let G=I[U];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(k.location,G);break;case 3:i.vertexAttrib3fv(k.location,G);break;case 4:i.vertexAttrib4fv(k.location,G);break;default:i.vertexAttrib1fv(k.location,G)}}}}_()}function S(){w();for(let A in n){let R=n[A];for(let L in R){let P=R[L];for(let D in P){let C=P[D];for(let I in C)h(C[I].object),delete C[I];delete P[D]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let L in R){let P=R[L];for(let D in P){let C=P[D];for(let I in C)h(C[I].object),delete C[I];delete P[D]}}delete n[A.id]}function v(A){for(let R in n){let L=n[R];for(let P in L){let D=L[P];if(D[A.id]===void 0)continue;let C=D[A.id];for(let I in C)h(C[I].object),delete C[I];delete D[A.id]}}}function E(A){for(let R in n){let L=n[R],P=A.isInstancedMesh===!0?A.id:0,D=L[P];if(D!==void 0){for(let C in D){let I=D[C];for(let U in I)h(I[U].object),delete I[U];delete D[C]}delete L[P],Object.keys(L).length===0&&delete n[R]}}}function w(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:u,disableUnusedAttributes:_}}function Qv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==je&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Be&&v!==An&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:y}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let p=m.length!==0||d||n!==0||s;return s=d,n=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,p){let f=m.clippingPlanes,x=m.clipIntersection,u=m.clipShadows,g=i.get(m);if(!s||f===null||f.length===0||r&&!u)r?h(null):c();else{let _=r?0:n,M=_*4,b=g.clippingState||null;l.value=b,b=h(f,d,M,p);for(let S=0;S!==M;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,p,f){let x=m!==null?m.length:0,u=null;if(x!==0){if(u=l.value,f!==!0||u===null){let g=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(u===null||u.length<g)&&(u=new Float32Array(g));for(let M=0,b=p;M!==x;++M,b+=4)o.copy(m[M]).applyMatrix4(_,a),o.normal.toArray(u,b),u[b+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,u}}var Hp=256,n_=3,i_=20,a0=256,l0=16,s_=3,r_=new H,o_=new kt,vc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(o_));let u=new br(n,s,h);return u.position.copy(a),u.update(l,t),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,dc(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Ji?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/l0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function a_(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function l_(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function c_(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Uo||p===ko)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new $o(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Uo||p===ko,x=p===Li||p===Ji;if(f||x){let u=e.get(d),g=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new vc(i)),u=f?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let _=d.image;return f&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new vc(i)),u=f?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function a(d,p){return p===Uo?d.mapping=Li:p===ko&&(d.mapping=Ji),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let u in f.attributes)t.remove(f.attributes[u]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let u in x)t.update(x[u],i.ARRAY_BUFFER)}function m(f){let x=f.index,u=f.attributes.position,g=0;if(u===void 0)return;let _=x!==null?x.count:u.count-1,M=u.count>=65535?Ms:bs,b=new M(Math.ceil(_/3)*6,1),S=b.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,w=0;E<_;E+=3){let T=v[E+0],A=v[E+1],R=v[E+2];S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=R,S[w++]=R,S[w++]=T}}else{g=u.version;for(let v=0,E=0;v<_;v+=3){let w=v+0,T=v+1,A=v+2;S[E++]=w,S[E++]=T,S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=w}}b.version=g;let y=r.get(f);y&&t.remove(y),r.set(f,b)}function d(f){let x=r.get(f);if(x){let u=f.index;u!==null&&x.version<u.version&&m(f)}else m(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function f_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function c(m,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,m*o,p),e.update(d,n,p))}function h(m,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,p);let x=0;for(let u=0;u<p;u++)x+=d[u];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*S*4*m),v=new io(y,b,S,m);v.type=An,v.needsUpdate=!0;let E=M*4;for(let T=0;T<m;T++){let A=u[T],R=g[T],L=_[T],P=b*S*4*T;for(let D=0;D<A.count;D++){let C=D*E;p===!0&&(s.fromBufferAttribute(A,D),y[P+C+0]=s.x,y[P+C+1]=s.y,y[P+C+2]=s.z,y[P+C+3]=0),f===!0&&(s.fromBufferAttribute(R,D),y[P+C+4]=s.x,y[P+C+5]=s.y,y[P+C+6]=s.z,y[P+C+7]=0),x===!0&&(s.fromBufferAttribute(L,D),y[P+C+8]=s.x,y[P+C+9]=s.y,y[P+C+10]=s.z,y[P+C+11]=L.itemSize===4?s.w:1)}}d={count:m,texture:v,size:new Rt(b,S)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,m=c.geometry,d=t.get(c,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x_={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let m=new Es({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(h,m),p=new Ts(-1,1,1,-1,0,1),f=null,x=null,u=!1,g,_=null,M=[],b=!1,S=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let E=0;E<M.length;E++){let w=M[E];w.setSize&&w.setSize(y,v)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let v=o.width,E=o.height;M.length>0&&a===null&&(a=new bn(v,E,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new bn(v,E,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(T=>T.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ri(v,E),r===!0&&(c.format=pi,c.type=Rs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let T=0;T<M.length;T++){let A=M[T];A.setSize&&A.setSize(v,E),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,v){if(u||y.toneMapping===fi&&M.length===0)return!1;if(_=v,v!==null){let E=v.width,w=v.height;(o.width!==E||o.height!==w)&&this.setSize(E,w)}return b===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=g,u=!0;let v=performance.now(),E=(v-S)/1e3;S=v;let w=o,T=a;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(y,T,w,E),R.needsSwap!==!1&&(w=T,T=T===a?l:a))}if(f!==y.outputColorSpace||x!==y.toneMapping){f=y.outputColorSpace,x=y.toneMapping,m.defines={},ge.getTransfer(f)===be&&(m.defines.SRGB_TRANSFER="");let A=x_[x];A&&(m.defines[A]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(_),y.render(d,p),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var c0=new En,h0=new Ri(1,1),u0=new uo(1),d0=new io,f0=new el,p0=new ho,Vp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),tn(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),tn(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),tn(e,n)}}function T_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function bc(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(h0):r=c0,e.setTexture2D(t||r,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||f0,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(u0):r=p0,e.setTextureCube(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function z_(i){switch(i){case 5126:return __;case 35664:return y_;case 35665:return b_;case 35666:return M_;case 35674:return S_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return k_}}function O_(i,t){i.uniform1fv(this.addr,t)}function B_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function H_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function G_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function Y_(i,t){i.uniform3iv(this.addr,t)}function Z_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function J_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function ty(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bc(h0):o=c0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ey(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||f0,r[o])}function ny(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bc(u0):o=p0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function iy(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||d0,r[o])}function sy(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return H_;case 35666:return V_;case 35674:return G_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return $_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var Du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sy(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}function ry(i,t,e){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$p(e,c===void 0?new Du(a,i,t):new Nu(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Fu(a),$p(e,m)),e=m}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ry(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var oy=37297,ay=0;function ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zp=new se;function cy(i){ge._getMatrix(Zp,ge.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ly(i.getShaderSource(t),a)}else return r}function hy(i,t){let e=cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uy={[ou]:"Linear",[au]:"Reinhard",[lu]:"Cineon",[Fo]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function dy(i,t){let e=uy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new H;function fy(){ge.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function my(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function Jp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(xy,vy)}function vy(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uu(e)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(i){return i.replace(_y,yy)}function yy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var by={[As]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function My(i){return by[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sy={[Ji]:"ENVMAP_MODE_REFRACTION"};function wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[dp]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function Ty(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[i.combine]||"ENVMAP_BLENDING_NONE"}function Ay(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=My(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(e),m=Ty(e),d=py(e),p=my(r),f=s.createProgram(),x,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qo).join(`
`),x.length>0&&(x+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qo).join(`
`),u.length>0&&(u+=`
`)):(x=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),u=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?he.tonemapping_pars_fragment:"",e.toneMapping!==fi?dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,hy("linearToOutputTexel",e.outputColorSpace),fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Uu(o),o=Jp(o,e),o=jp(o,e),a=Uu(a),a=Jp(a,e),a=jp(a,e),o=Qp(o),a=Qp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,u=["#define varying in",e.glslVersion===Er?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Er?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=g+x+o,M=g+u+a,b=Yp(s,s.VERTEX_SHADER,_),S=Yp(s,s.FRAGMENT_SHADER,M);s.attachShader(f,b),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function y(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(f)||"",R=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",P=A.trim(),D=R.trim(),C=L.trim(),I=!0,U=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,b,S);else{let k=Kp(s,b,"vertex"),z=Kp(s,S,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+k+`
`+z)}else P!==""?Jt("WebGLProgram: Program Info Log:",P):(D===""||C==="")&&(U=!1);U&&(T.diagnostics={runnable:I,programLog:P,vertexShader:{log:D,prefix:x},fragmentShader:{log:C,prefix:u}})}s.deleteShader(b),s.deleteShader(S),v=new Tr(s,f),E=gy(s,f)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(f,oy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ay++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=S,this}var Ry=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zu(t),e.set(t,n)),n}},zu=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Cy(i){return i===Qi||i===Vo||i===Go}function Iy(i,t,e,n,s,r){let o=new so,a=new ku,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,E,w,T,A,R){let L=T.fog,P=A.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,I=t.get(v.envMap||D,C),U=d[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&Jt("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=z!==void 0?z.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let Y,B,Z,Q;if(U){let Nt=gi[U];Y=Nt.vertexShader,B=Nt.fragmentShader}else{Y=v.vertexShader,B=v.fragmentShader;let Nt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,Nt,ce),Z=Nt.id,Q=ce.id}let at=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),pt=A.isInstancedMesh===!0,Lt=A.isBatchedMesh===!0,ot=!!v.map,ht=!!v.matcap,mt=!!I,Mt=mt&&I.isPMREMTexture===!0,ut=!!v.aoMap,wt=!!v.lightMap,gt=!!v.bumpMap&&v.wireframe===!1,K=!!v.normalMap,xt=!!v.displacementMap,Et=!!v.emissiveMap,Bt=!!v.metalnessMap,ae=!!v.roughnessMap,te=v.anisotropy>0,W=v.clearcoat>0,ue=v.diffuseRoughness>0,Zt=v.dispersion>0,Ht=v.retroreflectivity>0,ft=v.iridescence>0,Qt=v.sheen>0,At=v.transmission>0,Vt=te&&!!v.anisotropyMap,O=W&&!!v.clearcoatMap,N=W&&!!v.clearcoatNormalMap,J=W&&!!v.clearcoatRoughnessMap,dt=ue&&!!v.diffuseRoughnessMap,ct=ft&&!!v.iridescenceMap,bt=ft&&!!v.iridescenceThicknessMap,yt=Qt&&!!v.sheenColorMap,st=Qt&&!!v.sheenRoughnessMap,et=!!v.specularMap,St=!!v.specularColorMap,zt=!!v.specularIntensityMap,V=At&&!!v.transmissionMap,lt=At&&!!v.thicknessMap,vt=!!v.gradientMap,Tt=!!v.alphaMap,Pt=v.alphaTest>0,Dt=!!v.alphaHash,ee=!!v.extensions,_t=fi;v.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(_t=i.toneMapping);let le=Mt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,$t={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:B,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Lt,batchingColor:Lt&&A._colorsTexture!==null,instancing:pt,instancingColor:pt&&A.instanceColor!==null,instancingMorph:pt&&A.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ot,matcap:ht,envMap:mt,envMapMode:mt&&I.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?le.length-1:null,envMapSize:Mt?le[0].width:null,aoMap:ut,lightMap:wt,bumpMap:gt,normalMap:K,displacementMap:xt,emissiveMap:Et,normalMapObjectSpace:K&&v.normalMapType===xp,normalMapTangentSpace:K&&v.normalMapType===Wo,packedNormalMap:K&&v.normalMapType===Wo&&Cy(v.normalMap.format),metalnessMap:Bt,roughnessMap:ae,anisotropy:te,anisotropyMap:Vt,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:N,clearcoatRoughnessMap:J,diffuseRoughness:ue,diffuseRoughnessMap:dt,dispersion:Zt,retroreflection:Ht,iridescence:ft,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:Qt,sheenColorMap:yt,sheenRoughnessMap:st,specularMap:et,specularColorMap:St,specularIntensityMap:zt,transmission:At,transmissionMap:V,thicknessMap:lt,gradientMap:vt,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Pt,alphaHash:Dt,combine:v.combine,mapUv:ot&&p(v.map.channel),aoMapUv:ut&&p(v.aoMap.channel),lightMapUv:wt&&p(v.lightMap.channel),bumpMapUv:gt&&p(v.bumpMap.channel),normalMapUv:K&&p(v.normalMap.channel),displacementMapUv:xt&&p(v.displacementMap.channel),emissiveMapUv:Et&&p(v.emissiveMap.channel),metalnessMapUv:Bt&&p(v.metalnessMap.channel),roughnessMapUv:ae&&p(v.roughnessMap.channel),anisotropyMapUv:Vt&&p(v.anisotropyMap.channel),clearcoatMapUv:O&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:N&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(v.sheenRoughnessMap.channel),specularMapUv:et&&p(v.specularMap.channel),specularColorMapUv:St&&p(v.specularColorMap.channel),specularIntensityMapUv:zt&&p(v.specularIntensityMap.channel),transmissionMapUv:V&&p(v.transmissionMap.channel),thicknessMapUv:lt&&p(v.thicknessMap.channel),alphaMapUv:Tt&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(K||te),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(ot||Tt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&K===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:nt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ot&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Me,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)E.push(w),E.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(u(E,v),g(E,v)),E.push(v.customProgramCacheKey),E.join()}function u(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let E=d[v.type],w;if(E){let T=gi[E];w=Fp.clone(T.uniforms)}else w=v.uniforms;return w}function M(v,E){let w=h.get(E);return w!==void 0?++w.usedTimes:(w=new Ay(i,E,v,s),c.push(w),h.set(E,w)),w}function b(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function y(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:y}}function Py(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function n0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,u,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:u,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=u,_.group=g),t++,_}function l(d,p,f,x,u,g,_){_.reversedDepth===!0&&(u=-u);let M=a(d,p,f,x,u,g);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(d,p,f,x,u,g){let _=a(d,p,f,x,u,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||Ly),n.length>1&&n.sort(p||e0),s.length>1&&s.sort(p||e0)}function m(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new n0,i.set(n,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new kt};break;case"SpotLight":e={position:new H,direction:new H,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uy=0;function ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zy(i){let t=new Ny,e=Fy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Xt,o=new Xt;function a(c){let h=0,m=0,d=0,p=0,f=0,x=0,u=0,g=0,_=0,M=0,b=0,S=0,y=0,v=0,E=0,w=0;c.sort(ky);for(let A=0,R=c.length;A<R;A++){let L=c[A],P=L.color,D=L.intensity,C=L.distance,I=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Qi?I=L.shadow.map.texture:I=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=P.r*D,m+=P.g*D,d+=P.b*D;else if(L.isSunLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,z=e.get(L);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[f]=z,n.sunShadowMap[f]=I;let G=k.getViewportCount();for(let X=0;X<G;X++)n.sunShadowMatrix[x+X]=k.getMatrix(X),n.sunShadowCascade[x+X]=k._cascadeData[X];x+=G,f++}n.sun[p]=U,p++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,z=e.get(L);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=I,n.directionalShadowMatrix[u]=L.shadow.matrix,S++}n.directional[u]=U,u++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(P).multiplyScalar(D),U.distance=C,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[_]=U;let k=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,k.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=k.matrix,L.castShadow){let z=e.get(L);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=I,v++}_++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(P).multiplyScalar(D),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=U,M++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let k=L.shadow,z=e.get(L);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=U,g++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(D),U.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[b]=U,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let T=n.hash;(T.sunLength!==p||T.directionalLength!==u||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==b||T.numSunShadows!==f||T.numDirectionalShadows!==S||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=u,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,T.sunLength=p,T.directionalLength=u,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=b,T.numSunShadows=f,T.numDirectionalShadows=S,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=E,n.version=Uy++)}function l(c,h){let m=0,d=0,p=0,f=0,x=0,u=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let S=n.sun[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),m++}else if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let S=n.hemi[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}}}return{setup:a,setupView:l,state:n}}function i0(i){let t=new zy(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Oy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new i0(i),t.set(s,[a])):r>=o.length?(a=new i0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Gy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],s0=new Xt,Xo=new H,Pu=new H;function Wy(i,t,e){let n=new Xi,s=new Rt,r=new Rt,o=new re,a=new yr,l=new pl,c={},h=e.maxTextureSize,m={[Ki]:rn,[rn]:Ki,[Me]:Me},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:By,fragmentShader:Hy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Se;f.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(f,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(y,v,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||y.length===0)return;this.type===Kf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ii),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=y.length;P<D;P++){let C=y[P],I=C.shadow;if(I===void 0){Jt("WebGLShadowMap:",C,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let U=I.getFrameExtents();s.multiply(U),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,I.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=k,I.map===null||L===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Mr){if(C.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new bn(s.x,s.y,{format:Qi,type:Un,minFilter:Le,magFilter:Le,generateMipmaps:!1}),I.map.texture.name=C.name+".shadowMap",I.map.depthTexture=new Ri(s.x,s.y,An),I.map.depthTexture.name=C.name+".shadowMapDepth",I.map.depthTexture.format=hi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee}else C.isPointLight?(I.map=new $o(s.x),I.map.depthTexture=new uo(s.x,ei)):(I.map=new bn(s.x,s.y),I.map.depthTexture=new Ri(s.x,s.y,ei)),I.map.depthTexture.name=C.name+".shadowMap",I.map.depthTexture.format=hi,this.type===As?(I.map.depthTexture.compareFunction=k?Mu:bu,I.map.depthTexture.minFilter=Le,I.map.depthTexture.magFilter=Le):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();C.isPointLight!==!0&&I.updateMatrices(C,E);let G=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:E.layers;for(let X=0;X<z;X++){let Y=I.getCamera(X);if(C.isPointLight){let B=I.camera,Z=I.matrix,Q=C.distance||B.far;Q!==B.far&&(B.far=Q,B.updateProjectionMatrix()),Xo.setFromMatrixPosition(C.matrixWorld),B.position.copy(Xo),Pu.copy(B.position),Pu.add(Vy[X]),B.up.copy(Gy[X]),B.lookAt(Pu),B.updateMatrixWorld(),Z.makeTranslation(-Xo.x,-Xo.y,-Xo.z),s0.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(s0,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,X),i.clear();else{X===0&&(i.setRenderTarget(I.map),i.clear());let B=I.getViewport(X);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),R.viewport(o)}n=I.getFrustum(X),b(v,E,Y,C,G,this.type)}I.isPointLightShadow!==!0&&this.type===Mr&&_(I,E),I.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(w,T,A)};function _(y,v){let E=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new bn(s.x,s.y,{format:Qi,type:Un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,E,p,x,null)}function M(y,v,E,w){let T=null,A=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)T=A;else if(T=E.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=T.uuid,L=v.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let D=P[L];D===void 0&&(D=T.clone(),P[L]=D,v.addEventListener("dispose",S)),T=D}if(T.visible=v.visible,T.wireframe=v.wireframe,w===Mr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:m[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=E}return T}function b(y,v,E,w,T,A){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===Mr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let P=t.update(y),D=y.material;if(Array.isArray(D)){let C=P.groups;for(let I=0,U=C.length;I<U;I++){let k=C[I],z=D[k.materialIndex];if(z&&z.visible){let G=M(y,z,w,A);y.onBeforeShadow(i,y,v,E,P,G,k),i.renderBufferDirect(E,null,P,G,y,k),y.onAfterShadow(i,y,v,E,P,G,k)}}}else if(D.visible){let C=M(y,D,w,A);y.onBeforeShadow(i,y,v,E,P,C,null),i.renderBufferDirect(E,null,P,C,y,null),y.onAfterShadow(i,y,v,E,P,C,null)}}let L=y.children;for(let P=0,D=L.length;P<D;P++)b(L[P],v,E,w,T,A)}function S(y){y.target.removeEventListener("dispose",S);for(let E in c){let w=c[E],T=y.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Xy(i,t){function e(){let V=!1,lt=new re,vt=null,Tt=new re(0,0,0,0);return{setMask:function(Pt){vt!==Pt&&!V&&(i.colorMask(Pt,Pt,Pt,Pt),vt=Pt)},setLocked:function(Pt){V=Pt},setClear:function(Pt,Dt,ee,_t,le){le===!0&&(Pt*=_t,Dt*=_t,ee*=_t),lt.set(Pt,Dt,ee,_t),Tt.equals(lt)===!1&&(i.clearColor(Pt,Dt,ee,_t),Tt.copy(lt))},reset:function(){V=!1,vt=null,Tt.set(-1,0,0,0)}}}function n(){let V=!1,lt=!1,vt=null,Tt=null,Pt=null;return{setReversed:function(Dt){if(lt!==Dt){let ee=t.get("EXT_clip_control");Dt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),lt=Dt;let _t=Pt;Pt=null,this.setClear(_t)}},getReversed:function(){return lt},setTest:function(Dt){Dt?nt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Dt){vt!==Dt&&!V&&(i.depthMask(Dt),vt=Dt)},setFunc:function(Dt){if(lt&&(Dt=Ap[Dt]),Tt!==Dt){switch(Dt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case ar:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Dt}},setLocked:function(Dt){V=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,lt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){V=!1,vt=null,Tt=null,Pt=null,lt=!1}}}function s(){let V=!1,lt=null,vt=null,Tt=null,Pt=null,Dt=null,ee=null,_t=null,le=null;return{setTest:function($t){V||($t?nt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function($t){lt!==$t&&!V&&(i.stencilMask($t),lt=$t)},setFunc:function($t,Nt,ce){(vt!==$t||Tt!==Nt||Pt!==ce)&&(i.stencilFunc($t,Nt,ce),vt=$t,Tt=Nt,Pt=ce)},setOp:function($t,Nt,ce){(Dt!==$t||ee!==Nt||_t!==ce)&&(i.stencilOp($t,Nt,ce),Dt=$t,ee=Nt,_t=ce)},setLocked:function($t){V=$t},setClear:function($t){le!==$t&&(i.clearStencil($t),le=$t)},reset:function(){V=!1,lt=null,vt=null,Tt=null,Pt=null,Dt=null,ee=null,_t=null,le=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},m={},d={},p=new WeakMap,f=[],x=null,u=!1,g=null,_=null,M=null,b=null,S=null,y=null,v=null,E=new kt(0,0,0),w=0,T=!1,A=null,R=null,L=null,P=null,D=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,U=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=U>=1):k.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=U>=2);let z=null,G={},X=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),B=new re().fromArray(X),Z=new re().fromArray(Y);function Q(V,lt,vt,Tt){let Pt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(V,Dt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<vt;ee++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(lt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Dt}let at={};at[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(lr),K(!1),xt(tu),nt(i.CULL_FACE),wt(Ii);function nt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function pt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Lt(V,lt){return V===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===lt&&d[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),d[i.DRAW_FRAMEBUFFER]=lt,d[i.READ_FRAMEBUFFER]=lt,!0):d[V]===lt?!1:(i.bindFramebuffer(V,lt),d[V]=lt,!0)}function ot(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),d[V]||null}function ht(V,lt){let vt=f,Tt=!1;if(V){vt=p.get(lt),vt===void 0&&(vt=[],p.set(lt,vt));let Pt=V.textures;if(vt.length!==Pt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ee=Pt.length;Dt<ee;Dt++)vt[Dt]=i.COLOR_ATTACHMENT0+Dt;vt.length=Pt.length,Tt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(vt)}function mt(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let Mt={[Pi]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};Mt[Qf]=i.MIN,Mt[tp]=i.MAX;let ut={[ep]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[su]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[Do]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[ru]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[No]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(V,lt,vt,Tt,Pt,Dt,ee,_t,le,$t){if(V===Ii){u===!0&&(pt(i.BLEND),u=!1);return}if(u===!1&&(nt(i.BLEND),u=!0),V!==Al){if(V!==g||$t!==T){if((_!==Pi||S!==Pi)&&(i.blendEquation(i.FUNC_ADD),_=Pi,S=Pi),$t)switch(V){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",V);break}else switch(V){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",V);break}M=null,b=null,y=null,v=null,E.set(0,0,0),w=0,g=V,T=$t}return}Pt=Pt||lt,Dt=Dt||vt,ee=ee||Tt,(lt!==_||Pt!==S)&&(i.blendEquationSeparate(Mt[lt],Mt[Pt]),_=lt,S=Pt),(vt!==M||Tt!==b||Dt!==y||ee!==v)&&(i.blendFuncSeparate(ut[vt],ut[Tt],ut[Dt],ut[ee]),M=vt,b=Tt,y=Dt,v=ee),(_t.equals(E)===!1||le!==w)&&(i.blendColor(_t.r,_t.g,_t.b,le),E.copy(_t),w=le),g=V,T=!1}function gt(V,lt){V.side===Me?pt(i.CULL_FACE):nt(i.CULL_FACE);let vt=V.side===rn;lt&&(vt=!vt),K(vt),V.blending===Sr&&V.transparent===!1?wt(Ii):wt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Tt=V.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Bt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function xt(V){V!==Yf?(nt(i.CULL_FACE),V!==R&&(V===tu?i.cullFace(i.BACK):V===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),R=V}function Et(V){V!==L&&(I&&i.lineWidth(V),L=V)}function Bt(V,lt,vt){V?(nt(i.POLYGON_OFFSET_FILL),(P!==lt||D!==vt)&&(P=lt,D=vt,o.getReversed()&&(lt=-lt,vt=-vt),i.polygonOffset(lt,vt))):pt(i.POLYGON_OFFSET_FILL)}function ae(V){V?nt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function te(V){V===void 0&&(V=i.TEXTURE0+C-1),z!==V&&(i.activeTexture(V),z=V)}function W(V,lt,vt){vt===void 0&&(z===null?vt=i.TEXTURE0+C-1:vt=z);let Tt=G[vt];Tt===void 0&&(Tt={type:void 0,texture:void 0},G[vt]=Tt),(Tt.type!==V||Tt.texture!==lt)&&(z!==vt&&(i.activeTexture(vt),z=vt),i.bindTexture(V,lt||at[V]),Tt.type=V,Tt.texture=lt)}function ue(){let V=G[z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function ft(){try{i.texSubImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function O(){try{i.texStorage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function N(){try{i.texStorage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function J(){try{i.texImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function ct(V){return m[V]!==void 0?m[V]:i.getParameter(V)}function bt(V,lt){m[V]!==lt&&(i.pixelStorei(V,lt),m[V]=lt)}function yt(V){B.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),B.copy(V))}function st(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function et(V,lt){let vt=c.get(lt);vt===void 0&&(vt=new WeakMap,c.set(lt,vt));let Tt=vt.get(V);Tt===void 0&&(Tt=i.getUniformBlockIndex(lt,V.name),i.uniformBlockBinding(lt,Tt,Tt),vt.set(V,Tt))}function St(V,lt,vt){let Pt=c.get(lt).get(V);l[Pt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,vt),l[Pt]=vt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},z=null,G={},d={},l={},p=new WeakMap,f=[],x=null,u=!1,g=null,_=null,M=null,b=null,S=null,y=null,v=null,E=new kt(0,0,0),w=0,T=!1,A=null,R=null,L=null,P=null,D=null,B.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:Lt,getBoundFramebuffer:ot,drawBuffers:ht,useProgram:mt,setBlending:wt,setMaterial:gt,setFlipSided:K,setCullFace:xt,setLineWidth:Et,setPolygonOffset:Bt,setScissorTest:ae,activeTexture:te,bindTexture:W,unbindTexture:ue,compressedTexImage2D:Zt,compressedTexImage3D:Ht,texImage2D:J,texImage3D:dt,pixelStorei:bt,getParameter:ct,updateUBOMapping:et,uniformBlockBinding:St,texStorage2D:O,texStorage3D:N,texSubImage2D:ft,texSubImage3D:Qt,compressedTexSubImage2D:At,compressedTexSubImage3D:Vt,scissor:yt,viewport:st,reset:zt}}function qy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,m=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(O=>f.delete(O)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,N){return u?new OffscreenCanvas(O,N):eo("canvas")}function _(O,N,J){let dt=1,ct=Vt(O);if((ct.width>J||ct.height>J)&&(dt=J/Math.max(ct.width,ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let bt=Math.floor(dt*ct.width),yt=Math.floor(dt*ct.height);d===void 0&&(d=g(bt,yt));let st=N?g(bt,yt):d;return st.width=bt,st.height=yt,st.getContext("2d").drawImage(O,0,0,bt,yt),Jt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+bt+"x"+yt+")."),st}else return"data"in O&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),O;return O}function M(O){return O.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function b(O){i.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,N,J,dt,ct,bt=!1){if(O!==null){if(i[O]!==void 0)return i[O];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let yt;dt&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=N;if(N===i.RED&&(J===i.FLOAT&&(st=i.R32F),J===i.HALF_FLOAT&&(st=i.R16F),J===i.UNSIGNED_BYTE&&(st=i.R8),J===i.UNSIGNED_SHORT&&yt&&(st=yt.R16_EXT),J===i.SHORT&&yt&&(st=yt.R16_SNORM_EXT)),N===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.R8UI),J===i.UNSIGNED_SHORT&&(st=i.R16UI),J===i.UNSIGNED_INT&&(st=i.R32UI),J===i.BYTE&&(st=i.R8I),J===i.SHORT&&(st=i.R16I),J===i.INT&&(st=i.R32I)),N===i.RG&&(J===i.FLOAT&&(st=i.RG32F),J===i.HALF_FLOAT&&(st=i.RG16F),J===i.UNSIGNED_BYTE&&(st=i.RG8),J===i.UNSIGNED_SHORT&&yt&&(st=yt.RG16_EXT),J===i.SHORT&&yt&&(st=yt.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RG8UI),J===i.UNSIGNED_SHORT&&(st=i.RG16UI),J===i.UNSIGNED_INT&&(st=i.RG32UI),J===i.BYTE&&(st=i.RG8I),J===i.SHORT&&(st=i.RG16I),J===i.INT&&(st=i.RG32I)),N===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGB8UI),J===i.UNSIGNED_SHORT&&(st=i.RGB16UI),J===i.UNSIGNED_INT&&(st=i.RGB32UI),J===i.BYTE&&(st=i.RGB8I),J===i.SHORT&&(st=i.RGB16I),J===i.INT&&(st=i.RGB32I)),N===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),J===i.UNSIGNED_INT&&(st=i.RGBA32UI),J===i.BYTE&&(st=i.RGBA8I),J===i.SHORT&&(st=i.RGBA16I),J===i.INT&&(st=i.RGBA32I)),N===i.RGB&&(J===i.UNSIGNED_SHORT&&yt&&(st=yt.RGB16_EXT),J===i.SHORT&&yt&&(st=yt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),N===i.RGBA){let et=bt?to:ge.getTransfer(ct);J===i.FLOAT&&(st=i.RGBA32F),J===i.HALF_FLOAT&&(st=i.RGBA16F),J===i.UNSIGNED_BYTE&&(st=et===be?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&yt&&(st=yt.RGBA16_EXT),J===i.SHORT&&yt&&(st=yt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(O,N){let J;return O?N===null||N===ei||N===Rs?J=i.DEPTH24_STENCIL8:N===An?J=i.DEPTH32F_STENCIL8:N===wr&&(J=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===ei||N===Rs?J=i.DEPTH_COMPONENT24:N===An?J=i.DEPTH_COMPONENT32F:N===wr&&(J=i.DEPTH_COMPONENT16),J}function E(O,N){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ee&&O.minFilter!==Le?Math.log2(Math.max(N.width,N.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?N.mipmaps.length:1}function w(O){let N=new WeakRef(O);n.get(O).__ref=N,f.add(N),x.register(O,N,N)}function T(O){let N=n.get(O).__ref;N!==void 0&&(f.delete(N),x.unregister(N))}function A(O){L(O.target)}function R(O){P(O.target)}function L(O){O.removeEventListener("dispose",A),T(O),C(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&m.delete(O)}function P(O){O.removeEventListener("dispose",R),T(O),U(O)}function D(){for(let O of f){let N=O.deref();N!==void 0&&(N.isRenderTarget===!0?P(N):L(N))}f.clear(),m.clear()}function C(O){let N=n.get(O);if(N.__webglInit===void 0)return;let J=O.source,dt=p.get(J);if(dt){let ct=dt[N.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(O),Object.keys(dt).length===0&&p.delete(J)}n.remove(O)}function I(O){let N=n.get(O);i.deleteTexture(N.__webglTexture);let J=O.source,dt=p.get(J);delete dt[N.__cacheKey],o.memory.textures--}function U(O){let N=n.get(O);N.__depthDisposeCallback&&N.__depthDisposeCallback();let J=O.depthTexture;if(J&&J.renderTarget===O&&L(J),O.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(N.__webglFramebuffer[ct]))for(let bt=0;bt<N.__webglFramebuffer[ct].length;bt++)i.deleteFramebuffer(N.__webglFramebuffer[ct][bt]);else i.deleteFramebuffer(N.__webglFramebuffer[ct]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ct])}else{if(Array.isArray(N.__webglFramebuffer))for(let ct=0;ct<N.__webglFramebuffer.length;ct++)i.deleteFramebuffer(N.__webglFramebuffer[ct]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ct=0;ct<N.__webglColorRenderbuffer.length;ct++)N.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ct]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let dt=O.textures;for(let ct=0,bt=dt.length;ct<bt;ct++){let yt=n.get(dt[ct]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(dt[ct])}n.remove(O)}let k=0;function z(){k=0}function G(){return k}function X(O){k=O}function Y(){let O=k;return O>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,O}function B(O){let N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.mipmapsAutoUpdate),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()}function Z(O,N){let J=n.get(O);if(O.isVideoTexture&&Qt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){let dt=O.image;if(dt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(J,O,N);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+N)}function Q(O,N){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){wt(J,O,N);return}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+N)}function at(O,N){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){wt(J,O,N);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+N)}function nt(O,N){let J=n.get(O);if(O.version>0&&J.__version!==O.version){gt(J,O,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+N)}let pt={[Gi]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Lt={[Ee]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[fu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[mp]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},ot={[_p]:i.NEVER,[Su]:i.ALWAYS,[yp]:i.LESS,[bu]:i.LEQUAL,[bp]:i.EQUAL,[Mu]:i.GEQUAL,[Mp]:i.GREATER,[Sp]:i.NOTEQUAL};function ht(O,N){let J=N.magFilter,dt=N.minFilter;if(N.type===An&&N.format!==hi&&N.format!==pi&&t.has("OES_texture_float_linear")===!1&&((J!==Ee||dt!==Ee&&dt!==Cl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ee,dt=dt!==Ee&&dt!==Le&&N.mipmaps.length>0?Cl:Ee),i.texParameteri(O,i.TEXTURE_WRAP_S,pt[N.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,pt[N.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,pt[N.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Lt[J]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Lt[dt]),N.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ot[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Ee||N.minFilter!==fu&&N.minFilter!==Tn||N.type===An&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function mt(O,N){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,N.addEventListener("dispose",A),w(N));let dt=N.source,ct=p.get(dt);ct===void 0&&(ct={},p.set(dt,ct));let bt=B(N);if(bt!==O.__cacheKey){ct[bt]===void 0&&(ct[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[bt].usedTimes++;let yt=ct[O.__cacheKey];yt!==void 0&&(ct[O.__cacheKey].usedTimes--,yt.usedTimes===0&&I(N)),O.__cacheKey=bt,O.__webglTexture=ct[bt].texture}return J}function Mt(O,N,J){return Math.floor(Math.floor(O/J)/N)}function ut(O,N,J,dt){let bt=O.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,J,dt,N.data);else{bt.sort((zt,V)=>zt.start-V.start);let yt=0;for(let zt=1;zt<bt.length;zt++){let V=bt[yt],lt=bt[zt],vt=V.start+V.count,Tt=Mt(lt.start,N.width,4),Pt=Mt(V.start,N.width,4);lt.start<=vt+1&&Tt===Pt&&Mt(lt.start+lt.count-1,N.width,4)===Tt?V.count=Math.max(V.count,lt.start+lt.count-V.start):(++yt,bt[yt]=lt)}bt.length=yt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let zt=0,V=bt.length;zt<V;zt++){let lt=bt[zt],vt=Math.floor(lt.start/4),Tt=Math.ceil(lt.count/4),Pt=vt%N.width,Dt=Math.floor(vt/N.width),ee=Tt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Dt,ee,_t,J,dt,N.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function wt(O,N,J){let dt=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(dt=i.TEXTURE_3D);let ct=mt(O,N),bt=N.source;e.bindTexture(dt,O.__webglTexture,i.TEXTURE0+J);let yt=n.get(bt);if(bt.version!==yt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let _t=ge.getPrimaries(ge.workingColorSpace),le=N.colorSpace===Rn?null:ge.getPrimaries(N.colorSpace),$t=N.colorSpace===Rn||_t===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let et=_(N.image,!1,s.maxTextureSize);et=At(N,et);let St=r.convert(N.format,N.colorSpace),zt=r.convert(N.type),V=y(N.internalFormat,St,zt,N.normalized,N.colorSpace,N.isVideoTexture);ht(dt,N);let lt,vt=N.mipmaps,Tt=N.isVideoTexture!==!0,Pt=yt.__version===void 0||ct===!0,Dt=bt.dataReady,ee=E(N,et);if(N.isDepthTexture)V=v(N.format===pi,N.type),Pt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,V,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,V,et.width,et.height,0,St,zt,null));else if(N.isDataTexture)if(vt.length>0){Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ee,V,vt[0].width,vt[0].height);for(let _t=0,le=vt.length;_t<le;_t++)lt=vt[_t],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,St,zt,lt.data):e.texImage2D(i.TEXTURE_2D,_t,V,lt.width,lt.height,0,St,zt,lt.data);N.generateMipmaps=!1}else Tt?(Pt&&e.texStorage2D(i.TEXTURE_2D,ee,V,et.width,et.height),Dt&&ut(N,et,St,zt)):e.texImage2D(i.TEXTURE_2D,0,V,et.width,et.height,0,St,zt,et.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Tt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,V,vt[0].width,vt[0].height,et.depth);for(let _t=0,le=vt.length;_t<le;_t++)if(lt=vt[_t],N.format!==je)if(St!==null)if(Tt){if(Dt)if(N.layerUpdates.size>0){let $t=Cu(lt.width,lt.height,N.format,N.type);for(let Nt of N.layerUpdates){let ce=lt.data.subarray(Nt*$t/lt.data.BYTES_PER_ELEMENT,(Nt+1)*$t/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Nt,lt.width,lt.height,1,St,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,et.depth,St,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,V,lt.width,lt.height,et.depth,0,lt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,et.depth,St,zt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,V,lt.width,lt.height,et.depth,0,St,zt,lt.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ee,V,vt[0].width,vt[0].height);for(let _t=0,le=vt.length;_t<le;_t++)lt=vt[_t],N.format!==je?St!==null?Tt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,St,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,V,lt.width,lt.height,0,lt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,St,zt,lt.data):e.texImage2D(i.TEXTURE_2D,_t,V,lt.width,lt.height,0,St,zt,lt.data)}else if(N.isDataArrayTexture)if(Tt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,V,et.width,et.height,et.depth),Dt)if(N.layerUpdates.size>0){let _t=Cu(et.width,et.height,N.format,N.type);for(let le of N.layerUpdates){let $t=et.data.subarray(le*_t/et.data.BYTES_PER_ELEMENT,(le+1)*_t/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,et.width,et.height,1,St,zt,$t)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,St,zt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,et.width,et.height,et.depth,0,St,zt,et.data);else if(N.isData3DTexture)Tt?(Pt&&e.texStorage3D(i.TEXTURE_3D,ee,V,et.width,et.height,et.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,St,zt,et.data)):e.texImage3D(i.TEXTURE_3D,0,V,et.width,et.height,et.depth,0,St,zt,et.data);else if(N.isFramebufferTexture){if(Pt)if(Tt)e.texStorage2D(i.TEXTURE_2D,ee,V,et.width,et.height);else{let _t=et.width,le=et.height;for(let $t=0;$t<ee;$t++)e.texImage2D(i.TEXTURE_2D,$t,V,_t,le,0,St,zt,null),_t>>=1,le>>=1}}else if(N.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==_t){_t.appendChild(et),m.add(N),_t.onpaint=ce=>{let We=ce.changedElements;for(let qn of m)We.includes(qn.image)&&(qn.needsUpdate=!0)},_t.requestPaint();return}let le;try{le=_t.getElementImageDefaultSize(et)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;_t.requestPaint();return}let $t=Math.ceil(le.width),Nt=Math.ceil(le.height);if($t===0||Nt===0)return;(Pt||O.__width!==$t||O.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=$t,O.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:$t,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Tt&&Pt){let _t=Vt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ee,V,_t.width,_t.height)}for(let _t=0,le=vt.length;_t<le;_t++)lt=vt[_t],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,St,zt,lt):e.texImage2D(i.TEXTURE_2D,_t,V,St,zt,lt);N.generateMipmaps=!1}else if(Tt){if(Pt){let _t=Vt(et);e.texStorage2D(i.TEXTURE_2D,ee,V,_t.width,_t.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,zt,et)}else e.texImage2D(i.TEXTURE_2D,0,V,St,zt,et);M(N)&&N.mipmapsAutoUpdate===!0&&b(dt),yt.__version=bt.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function gt(O,N,J){if(N.image.length!==6)return;let dt=mt(O,N),ct=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+J);let bt=n.get(ct);if(ct.version!==bt.__version||dt===!0){e.activeTexture(i.TEXTURE0+J);let yt=ge.getPrimaries(ge.workingColorSpace),st=N.colorSpace===Rn?null:ge.getPrimaries(N.colorSpace),et=N.colorSpace===Rn||yt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let St=N.isCompressedTexture||N.image[0].isCompressedTexture,zt=N.image[0]&&N.image[0].isDataTexture,V=[];for(let Nt=0;Nt<6;Nt++)!St&&!zt?V[Nt]=_(N.image[Nt],!0,s.maxCubemapSize):V[Nt]=zt?N.image[Nt].image:N.image[Nt],V[Nt]=At(N,V[Nt]);let lt=V[0],vt=r.convert(N.format,N.colorSpace),Tt=r.convert(N.type),Pt=y(N.internalFormat,vt,Tt,N.normalized,N.colorSpace),Dt=N.isVideoTexture!==!0,ee=bt.__version===void 0||dt===!0,_t=ct.dataReady,le=E(N,lt);ht(i.TEXTURE_CUBE_MAP,N);let $t;if(N.isDepthTexture){if(Pt=v(N.format===pi,N.type),ee)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,lt.width,lt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,lt.width,lt.height,0,vt,Tt,null)}else if(St){Dt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Pt,lt.width,lt.height);for(let Nt=0;Nt<6;Nt++){$t=V[Nt].mipmaps;for(let ce=0;ce<$t.length;ce++){let We=$t[ce];N.format!==je?vt!==null?Dt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,We.width,We.height,vt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Pt,We.width,We.height,0,We.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,We.width,We.height,vt,Tt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Pt,We.width,We.height,0,vt,Tt,We.data)}}}else{if($t=N.mipmaps,Dt&&ee){$t.length>0&&le++;let Nt=Vt(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Pt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(zt){Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,V[Nt].width,V[Nt].height,vt,Tt,V[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,V[Nt].width,V[Nt].height,0,vt,Tt,V[Nt].data);for(let ce=0;ce<$t.length;ce++){let qn=$t[ce].image[Nt].image;Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,qn.width,qn.height,vt,Tt,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Pt,qn.width,qn.height,0,vt,Tt,qn.data)}}else{Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,vt,Tt,V[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,vt,Tt,V[Nt]);for(let ce=0;ce<$t.length;ce++){let We=$t[ce];Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,vt,Tt,We.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Pt,vt,Tt,We.image[Nt])}}}M(N)&&N.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),bt.__version=ct.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function K(O,N,J,dt,ct,bt){let yt=r.convert(J.format,J.colorSpace),st=r.convert(J.type),et=y(J.internalFormat,yt,st,J.normalized,J.colorSpace),St=n.get(N),zt=n.get(J);if(zt.__renderTarget=N,!St.__hasExternalTextures){let V=Math.max(1,N.width>>bt),lt=Math.max(1,N.height>>bt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,bt,et,V,lt,N.depth,0,yt,st,null):e.texImage2D(ct,bt,et,V,lt,0,yt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ft(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ct,zt.__webglTexture,0,Ht(N)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ct,zt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(O,N,J){if(i.bindRenderbuffer(i.RENDERBUFFER,O),N.depthBuffer){let dt=N.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,bt=v(N.stencilBuffer,ct),yt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(N),bt,N.width,N.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(N),bt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,bt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,O)}else{let dt=N.textures;for(let ct=0;ct<dt.length;ct++){let bt=dt[ct],yt=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),et=y(bt.internalFormat,yt,st,bt.normalized,bt.colorSpace);ft(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(N),et,N.width,N.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(N),et,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,et,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(O,N,J){let dt=N.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(N.depthTexture);ct.__renderTarget=N;let bt=dt?N.depthTexture.image[0]:N.depthTexture.image;(!ct.__webglTexture||bt.width!==N.width||bt.height!==N.height)&&(bt.width=N.width,bt.height=N.height,N.depthTexture.needsUpdate=!0),dt?nt(N.depthTexture,0):Z(N.depthTexture,0);let yt=ct.__webglTexture,st=Ht(N),et=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,St=N.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===hi)ft(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,yt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,yt,0);else if(N.depthTexture.format===pi)ft(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,yt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(O){let N=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==O.depthTexture){let dt=O.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),dt){let ct=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),N.__depthDisposeCallback=ct}N.__boundDepthTexture=dt}if(O.depthTexture&&!N.__autoAllocateDepthBuffer)if(J)for(let dt=0;dt<6;dt++)Et(N.__webglFramebuffer[dt],O,dt);else O.texture.mipmaps.length>0?Et(N.__webglFramebuffer[0],O,0):Et(N.__webglFramebuffer,O,0);else if(J){N.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[dt]),N.__webglDepthbuffer[dt]===void 0)N.__webglDepthbuffer[dt]=i.createRenderbuffer(),xt(N.__webglDepthbuffer[dt],O,!1);else{let ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=N.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,bt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),xt(N.__webglDepthbuffer,O,!1);else{let ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(O,N,J){let dt=n.get(O);N!==void 0&&K(dt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Bt(O)}function te(O){let N=O.texture,J=n.get(O),dt=n.get(N);O.addEventListener("dispose",R),w(O);let ct=O.textures,bt=O.isWebGLCubeRenderTarget===!0,yt=ct.length>1;if(yt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=N.version,o.memory.textures++),bt){J.__webglFramebuffer=[];for(let st=0;st<6;st++)if(N.mipmaps.length>0){J.__webglFramebuffer[st]=[];for(let et=0;et<N.mipmaps.length;et++)J.__webglFramebuffer[st][et]=i.createFramebuffer()}else J.__webglFramebuffer[st]=i.createFramebuffer()}else{if(N.mipmaps.length>0){J.__webglFramebuffer=[];for(let st=0;st<N.mipmaps.length;st++)J.__webglFramebuffer[st]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(yt)for(let st=0,et=ct.length;st<et;st++){let St=n.get(ct[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ft(O)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let et=ct[st];J.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let St=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),V=y(et.internalFormat,St,zt,et.normalized,et.colorSpace,O.isXRRenderTarget===!0),lt=Ht(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,V,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,J.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(J.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ht(i.TEXTURE_CUBE_MAP,N);for(let st=0;st<6;st++)if(N.mipmaps.length>0)for(let et=0;et<N.mipmaps.length;et++)K(J.__webglFramebuffer[st][et],O,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et);else K(J.__webglFramebuffer[st],O,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(N)?b(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let st=0,et=ct.length;st<et;st++){let St=ct[st],zt=n.get(St),V=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(V=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,zt.__webglTexture),ht(V,St),K(J.__webglFramebuffer,O,St,i.COLOR_ATTACHMENT0+st,V,0),M(St)&&b(V)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(st=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),ht(st,N),N.mipmaps.length>0)for(let et=0;et<N.mipmaps.length;et++)K(J.__webglFramebuffer[et],O,N,i.COLOR_ATTACHMENT0,st,et);else K(J.__webglFramebuffer,O,N,i.COLOR_ATTACHMENT0,st,0);M(N)?b(st):N.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&Bt(O)}function W(O){let N=O.textures;for(let J=0,dt=N.length;J<dt;J++){let ct=N[J];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let bt=S(O),yt=n.get(ct).__webglTexture;e.bindTexture(bt,yt),b(bt),e.unbindTexture()}}}let ue=[];function Zt(O){if(O.samples>0){if(ft(O)===!1){let N=O.textures,J=O.width,dt=O.height,ct=i.COLOR_BUFFER_BIT,bt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(O),st=N.length>1;if(st)for(let St=0;St<N.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let St=0;St<N.length;St++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let zt=n.get(N[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,J,dt,0,0,J,dt,ct,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+St),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&ue.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<N.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let zt=n.get(N[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let N=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function Ht(O){return Math.min(s.maxSamples,O.samples)}function ft(O){let N=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Qt(O){let N=o.render.frame;h.get(O)!==N&&(h.set(O,N),O.update())}function At(O,N){let J=O.colorSpace,dt=O.format,ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Qr&&J!==Rn&&(ge.getTransfer(J)===be?(dt!==je||ct!==Be)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",J)),N}function Vt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=G,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=nt,this.rebindTextures=ae,this.setupRenderTarget=te,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ft,this.dispose=D}function $y(i,t){function e(n,s=Rn){let r,o=ge.getTransfer(s);if(n===Be)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===_u)return i.RGB;if(n===je)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===ji)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===zo||n===Oo||n===Bo||n===Ho)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===kl||n===zl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Hl||n===Vl||n===Gl||n===Wl||n===Vo||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===Hl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===$l||n===Yl||n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Go||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Yy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",u=new Ou,g={},_=e.getContextAttributes(),M=null,b=null,S=[],y=[],v=new Rt,E=null,w=null,T=new yn;T.viewport=new re;let A=new yn;A.viewport=new re;let R=[T,A],L=new Tl,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=S[B];return Z===void 0&&(Z=new dr,S[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=S[B];return Z===void 0&&(Z=new dr,S[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=S[B];return Z===void 0&&(Z=new dr,S[B]=Z),Z.getHandSpace()};function C(B){let Z=y.indexOf(B.inputSource);if(Z===-1)return;let Q=S[Z];Q!==void 0&&(Q.update(B.inputSource,B.frame,c||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",U);for(let B=0;B<S.length;B++){let Z=y[B];Z!==null&&(y[B]=null,S[B].disconnect(Z))}P=null,D=null,u.reset();for(let B in g)delete g[B];if(t.setRenderTarget(M),p=null,d=null,m=null,s=null,b=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),w!==null){let B=w.camera;B.fov=w.fov,B.zoom=w.zoom,B.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",I),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,at=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?pi:hi,at=_.stencil?Rs:ei);let pt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new bn(d.textureWidth,d.textureHeight,{format:je,type:Be,depthTexture:new Ri(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new bn(p.framebufferWidth,p.framebufferHeight,{format:je,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function U(B){for(let Z=0;Z<B.removed.length;Z++){let Q=B.removed[Z],at=y.indexOf(Q);at>=0&&(y[at]=null,S[at].disconnect(Q))}for(let Z=0;Z<B.added.length;Z++){let Q=B.added[Z],at=y.indexOf(Q);if(at===-1){for(let pt=0;pt<S.length;pt++)if(pt>=y.length){y.push(Q),at=pt;break}else if(y[pt]===null){y[pt]=Q,at=pt;break}if(at===-1)break}let nt=S[at];nt&&nt.connect(Q)}}function k(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Z=B.near,Q=B.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(Q=u.depthFar)),L.near=A.near=T.near=Z,L.far=A.far=T.far=Q,(P!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,D=L.far),L.layers.mask=B.layers.mask|6,T.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let at=B.parent,nt=L.cameras;k(L,at);for(let pt=0;pt<nt.length;pt++)k(nt[pt],at);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&B.isPerspectiveCamera&&(w={camera:B,fov:B.fov,zoom:B.zoom}),z(B,L,at)};function z(B,Z,Q){Q===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ja*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(L)},this.getCameraTexture=function(B){return g[B]};let G=null;function X(B,Z){if(h=Z.getViewerPose(c||o),f=Z,h!==null){let Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let at=!1;Q.length!==L.cameras.length&&(L.cameras.length=0,at=!0);for(let ot=0;ot<Q.length;ot++){let ht=Q[ot],mt=null;if(p!==null)mt=p.getViewport(ht);else{let ut=m.getViewSubImage(d,ht);mt=ut.viewport,ot===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let Mt=R[ot];Mt===void 0&&(Mt=new yn,Mt.layers.enable(ot),Mt.viewport=new re,R[ot]=Mt),Mt.matrix.fromArray(ht.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(ht.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(mt.x,mt.y,mt.width,mt.height),ot===0&&(L.matrix.copy(Mt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),at===!0&&L.cameras.push(Mt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=n.getBinding();let ot=m.getDepthInformation(Q[0]);ot&&ot.isValid&&ot.texture&&u.init(ot,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),m=n.getBinding();for(let ot=0;ot<Q.length;ot++){let ht=Q[ot].camera;if(ht){let mt=g[ht];mt||(mt=new fo,g[ht]=mt);let Mt=m.getCameraImage(ht);mt.sourceTexture=Mt}}}}for(let Q=0;Q<S.length;Q++){let at=y[Q],nt=S[Q];at!==null&&nt!==void 0&&nt.update(at,Z,c||o)}G&&G(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),f=null}let Y=new r0;Y.setAnimationLoop(X),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}},Ky=new Xt,m0=new se;m0.set(-1,0,0,0,1,0,0,0,1);function Jy(i,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Tu(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),m(u,g)):g.isMeshPhongMaterial?(r(u,g),h(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),d(u,g),g.isMeshPhysicalMaterial&&p(u,g,b)):g.isMeshMatcapMaterial?(r(u,g),f(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),x(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(o(u,g),g.isLineDashedMaterial&&a(u,g)):g.isPointsMaterial?l(u,g,_,M):g.isSpriteMaterial?c(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===rn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===rn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,b=_.envMapRotation;M&&(u.envMap.value=M,u.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(m0),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function o(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function a(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,_,M){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*_,u.scale.value=M*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function c(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function m(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function d(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function p(u,g,_){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function f(u,g){g.matcap&&(u.matcap.value=g.matcap)}function x(u,g){let _=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jy(i,t,e,n){let s={},r={};function o(_,M){let b=M.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,M){let b=s[_.id];b===void 0&&(f(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",u));let S=M.program;n.updateUBOMapping(_,S);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let M=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],b=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,v=b.length;y<v;y++){let E=b[y];if(Array.isArray(E))for(let w=0,T=E.length;w<T;w++)h(E[w],y,w,S);else h(E,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,b,S){if(d(_,M,b,S)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let w=0;w<v.length;w++){let T=v[w],A=x(T,!0);m(T,_.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function m(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function d(_,M,b,S){let y=_.value,v=M+"_"+b;if(Array.isArray(y)){S[v]===void 0&&(S[v]=[]);let E=S[v],w=!1;for(let T=0;T<y.length;T++)p(y[T],E,T)===!0&&(w=!0);return w}return p(y,S,v)}function p(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let S=M[b];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function f(_){let M=_.uniforms,b=0,S=16;for(let v=0,E=M.length;v<E;v++){let w=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,A=w.length;T<A;T++){let R=w[T],L=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(M[v])||Array.isArray(R.value),D=b;for(let I=0,U=L.length;I<U;I++){let k=L[I],z=x(k,P),G=b%S,X=G%z.boundary,Y=G+X;b+=X,Y!==0&&S-Y<z.storage&&(b+=S-Y),I===0&&(D=b),b+=z.storage}let C=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new C((b-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let y=b%S;return y>0&&(b+=S-y),_.__size=b,_.__cache={},this}function x(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function u(_){let M=_.target;M.removeEventListener("dispose",u),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function tb(){return mi===null&&(mi=new dn(Qy,16,16,Qi,Un),mi.name="DFG_LUT",mi.minFilter=Le,mi.magFilter=Le,mi.wrapS=hn,mi.wrapT=hn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var _c=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Be}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,u=new Set([Fl,Nl,Dl]),g=new Set([Be,ei,wr,Rs,Pl,Ll]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,v=[],E=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,R=null,L=null,P=null,D=null;this._outputColorSpace=_n;let C=0,I=0,U=null,k=-1,z=null,G=new re,X=new re,Y=null,B=new kt(0),Z=0,Q=e.width,at=e.height,nt=1,pt=null,Lt=null,ot=new re(0,0,Q,at),ht=new re(0,0,Q,at),mt=!1,Mt=new Xi,ut=new sl,wt=!1,gt=!1,K=new Xt,xt=new H,Et=new re,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function te(){return U===null?nt:1}let W=n;function ue(F,q){return e.getContext(F,q)}let Zt,Ht,ft,Qt,At,Vt,O,N,J,dt,ct,bt,yt,st,et,St,zt,V,lt,vt,Tt,Pt,Dt;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),W===null){let q="webgl2";if(W=ue(q,F),W===null)throw ue(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(F){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ne("WebGLRenderer: "+F.message),F}function ee(){Zt=new u_(W),Zt.init(),Tt=new $y(W,Zt),Ht=new t_(W,Zt,t,Tt),ft=new Xy(W,Zt),Ht.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),L=W.createFramebuffer(),P=W.createFramebuffer(),D=W.createFramebuffer(),Qt=new p_(W),At=new Py,Vt=new qy(W,Zt,ft,At,Ht,Tt,Qt),O=new h_(T),N=new fx(W),Pt=new jv(W,N),J=new d_(W,N,Qt,Pt),dt=new g_(W,J,N,Pt,Qt),V=new m_(W,Ht,Vt),et=new e_(At),ct=new Iy(T,O,Zt,Ht,Pt,et),bt=new Jy(T,At),yt=new Dy,st=new Oy(Zt),zt=new Jv(T,O,ft,dt,f,l),St=new Wy(T,dt,Ht),Dt=new jy(W,Qt,Ht,ft),lt=new Qv(W,Zt,Qt),vt=new f_(W,Zt,Qt),Qt.programs=ct.programs,T.capabilities=Ht,T.extensions=Zt,T.properties=At,T.renderLists=yt,T.shadowMap=St,T.state=ft,T.info=Qt}x!==Be&&(w=new v_(x,e.width,e.height,a,s,r));let _t=new Bu(T,W);this.xr=_t,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let F=Zt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Zt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(F){F===void 0||F===nt||(nt=F,this.setSize(Q,at,!1))},this.getSize=function(F){return F.set(Q,at)},this.setSize=function(F,q,it=!0){if(_t.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=F,at=q,e.width=Math.floor(F*nt),e.height=Math.floor(q*nt),it===!0&&(e.style.width=F+"px",e.style.height=q+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,F,q)},this.getDrawingBufferSize=function(F){return F.set(Q*nt,at*nt).floor()},this.setDrawingBufferSize=function(F,q,it){Q=F,at=q,nt=it,e.width=Math.floor(F*it),e.height=Math.floor(q*it),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,F,q)},this.setEffects=function(F){if(x===Be){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let q=0;q<F.length;q++)if(F[q].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(G)},this.getViewport=function(F){return F.copy(ot)},this.setViewport=function(F,q,it,j){F.isVector4?ot.set(F.x,F.y,F.z,F.w):ot.set(F,q,it,j),ft.viewport(G.copy(ot).multiplyScalar(te()).round())},this.getScissor=function(F){return F.copy(ht)},this.setScissor=function(F,q,it,j){F.isVector4?ht.set(F.x,F.y,F.z,F.w):ht.set(F,q,it,j),ft.scissor(X.copy(ht).multiplyScalar(te()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(F){ft.setScissorTest(mt=F)},this.setOpaqueSort=function(F){pt=F},this.setTransparentSort=function(F){Lt=F},this.getClearColor=function(F){return F.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(F=!0,q=!0,it=!0){let j=0;if(F){let tt=!1;if(U!==null){let Ct=U.texture.format;tt=u.has(Ct)}if(tt){let Ct=U.texture.type,Gt=g.has(Ct),It=zt.getClearColor(),Ut=zt.getClearAlpha(),Kt=It.r,ie=It.g,me=It.b;Gt?(_[0]=Kt,_[1]=ie,_[2]=me,_[3]=Ut,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=Kt,M[1]=ie,M[2]=me,M[3]=Ut,W.clearBufferiv(W.COLOR,0,M))}else j|=W.COLOR_BUFFER_BIT}q&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),R=F},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),w!==null&&w.dispose(),zt.dispose(),yt.dispose(),st.dispose(),Vt.dispose(),At.dispose(),O.dispose(),dt.dispose(),J.dispose(),Pt.dispose(),Dt.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",qd),_t.removeEventListener("sessionend",$d),ds.stop()};function le(F){F.preventDefault(),no("WebGLRenderer: Context Lost."),A=!0}function $t(){no("WebGLRenderer: Context Restored."),A=!1;let F=Qt.autoReset,q=St.enabled,it=St.autoUpdate,j=St.needsUpdate,tt=St.type;ee(),Qt.autoReset=F,St.enabled=q,St.autoUpdate=it,St.needsUpdate=j,St.type=tt}function Nt(F){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ce(F){let q=F.target;q.removeEventListener("dispose",ce),We(q)}function We(F){qn(F),At.remove(F)}function qn(F){let q=At.get(F).programs;q!==void 0&&(q.forEach(function(it){ct.releaseProgram(it)}),(F.isShaderMaterial||F.isNodeMaterial)&&ct.releaseShaderCache(F))}this.renderBufferDirect=function(F,q,it,j,tt,Ct){q===null&&(q=Bt);let Gt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=Qm(F,q,it,j,tt);ft.setMaterial(j,Gt);let Ut=it.index,Kt=1;if(j.wireframe===!0){if(Ut=J.getWireframeAttribute(it),Ut===void 0)return;Kt=2}let ie=it.drawRange,me=it.attributes.position,qt=ie.start*Kt,fe=(ie.start+ie.count)*Kt;Ct!==null&&(qt=Math.max(qt,Ct.start*Kt),fe=Math.min(fe,(Ct.start+Ct.count)*Kt)),Ut!==null?(qt=Math.max(qt,0),fe=Math.min(fe,Ut.count)):me!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,me.count));let Oe=fe-qt;if(Oe<0||Oe===1/0)return;Pt.setup(tt,j,It,it,Ut);let Ae,Te=lt;if(Ut!==null&&(Ae=N.get(Ut),Te=vt,Te.setIndex(Ae)),tt.isMesh)j.wireframe===!0?(ft.setLineWidth(j.wireframeLinewidth*te()),Te.setMode(W.LINES)):Te.setMode(W.TRIANGLES);else if(tt.isLine){let on=j.linewidth;on===void 0&&(on=1),ft.setLineWidth(on*te()),tt.isLineSegments?Te.setMode(W.LINES):tt.isLineLoop?Te.setMode(W.LINE_LOOP):Te.setMode(W.LINE_STRIP)}else tt.isPoints?Te.setMode(W.POINTS):tt.isSprite&&Te.setMode(W.TRIANGLES);if(tt.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let on=tt._multiDrawStarts,Wt=tt._multiDrawCounts,xn=tt._multiDrawCount,ye=Ut?N.get(Ut).bytesPerElement:1,fs=At.get(j).currentProgram.getUniforms();for(let an=0;an<xn;an++)fs.setValue(W,"_gl_DrawID",an),Te.render(on[an]/ye,Wt[an])}else if(tt.isInstancedMesh)Te.renderInstances(qt,Oe,tt.count);else if(it.isInstancedBufferGeometry){let on=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Wt=Math.min(it.instanceCount,on);Te.renderInstances(qt,Oe,Wt)}else Te.render(qt,Oe)};function Xd(F,q,it,j){R!==null&&F.isNodeMaterial&&R.setObject(j,F),wt===!0&&et.setState(F,it,!1),F.transparent===!0&&F.side===Me&&F.forceSinglePass===!1?(F.side=rn,F.needsUpdate=!0,Or(F,q,j),F.side=Ki,F.needsUpdate=!0,Or(F,q,j),F.side=Me):Or(F,q,j)}this.compile=function(F,q,it=null){it===null&&(it=F),R!==null&&R.renderStart(F,q,it),y=st.get(it),y.init(q),E.push(y),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),F!==it&&F.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),gt=this.localClippingEnabled,wt=et.init(this.clippingPlanes,gt),wt===!0&&et.setGlobalState(this.clippingPlanes,q),R!==null&&St.render(y.state.shadowsArray,it,q);let j=new Set;return F.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Gt=0;Gt<Ct.length;Gt++){let It=Ct[Gt];Xd(It,it,q,tt),j.add(It)}else Xd(Ct,it,q,tt),j.add(Ct)}),y=E.pop(),R!==null&&R.renderEnd(),j},this.compileAsync=function(F,q,it=null){let j=this.compile(F,q,it);return new Promise(tt=>{function Ct(){if(j.forEach(function(Gt){let Ut=At.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&j.delete(Gt)}),j.size===0){tt(F);return}setTimeout(Ct,10)}Zt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let uh=null;function Jm(F){uh&&uh(F)}function qd(){ds.stop()}function $d(){ds.start()}let ds=new r0;ds.setAnimationLoop(Jm),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(F){uh=F,_t.setAnimationLoop(F),F===null?ds.stop():ds.start()},_t.addEventListener("sessionstart",qd),_t.addEventListener("sessionend",$d),this.render=function(F,q){if(q!==void 0&&q.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(F,q);let it=_t.enabled===!0&&_t.isPresenting===!0,j=w!==null&&(U===null||it)&&w.begin(T,U);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(q),q=_t.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,q,U),y=st.get(F,E.length),y.init(q),y.state.textureUnits=Vt.getTextureUnits(),E.push(y),K.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ut.setFromArrayCamera(q):Mt.setFromProjectionMatrix(K,Bn,q.reversedDepth),gt=this.localClippingEnabled,wt=et.init(this.clippingPlanes,gt),S=yt.get(F,v.length),S.init(),v.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Gt=T.xr.getDepthSensingMesh();Gt!==null&&dh(Gt,q,-1/0,T.sortObjects)}dh(F,q,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(y.state.lightsArray),T.sortObjects===!0&&S.sort(pt,Lt),ae=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,ae&&zt.addToRenderList(S,F),this.info.autoReset===!0&&this.info.reset(),wt===!0&&et.beginShadows();let tt=y.state.shadowsArray;if(St.render(tt,F,q),wt===!0&&et.endShadows(),(j&&w.hasRenderPass())===!1){let Gt=S.opaque,It=S.transmissive;if(y.setupLights(),q.isArrayCamera){let Ut=q.cameras;if(It.length>0)for(let Kt=0,ie=Ut.length;Kt<ie;Kt++){let me=Ut[Kt];Zd(Gt,It,F,me)}ae&&zt.render(F);for(let Kt=0,ie=Ut.length;Kt<ie;Kt++){let me=Ut[Kt];Yd(S,F,me,me.viewport)}}else It.length>0&&Zd(Gt,It,F,q),ae&&zt.render(F),Yd(S,F,q)}U!==null&&I===0&&(Vt.updateMultisampleRenderTarget(U),Vt.updateRenderTargetMipmap(U)),j&&w.end(T),F.isScene===!0&&F.onAfterRender(T,F,q),Pt.resetDefaultState(),k=-1,z=null,E.pop(),E.length>0?(y=E[E.length-1],Vt.setTextureUnits(y.state.textureUnits),wt===!0&&et.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,R!==null&&R.renderEnd()};function dh(F,q,it,j){if(F.visible===!1)return;if(F.layers.test(q.layers)){if(F.isGroup)it=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(q);else if(F.isLight)y.pushLight(F),F.castShadow&&y.pushShadow(F);else if(F.isSprite){let Gt=q.isArrayCamera?ut:Mt;if(!F.frustumCulled||F.intersectsFrustum(Gt)){j&&Et.setFromMatrixPosition(F.matrixWorld).applyMatrix4(K);let It=dt.update(F),Ut=F.material;Ut.visible&&S.push(F,It,Ut,it,Et.z,null,q)}}else if(F.isMesh||F.isLine||F.isPoints){let Gt=q.isArrayCamera?ut:Mt;if(!F.frustumCulled||F.intersectsFrustum(Gt)){let It=dt.update(F),Ut=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Et.copy(F.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Et.copy(It.boundingSphere.center)),Et.applyMatrix4(F.matrixWorld).applyMatrix4(K)),Array.isArray(Ut)){let Kt=It.groups;for(let ie=0,me=Kt.length;ie<me;ie++){let qt=Kt[ie],fe=Ut[qt.materialIndex];fe&&fe.visible&&S.push(F,It,fe,it,Et.z,qt,q)}}else Ut.visible&&S.push(F,It,Ut,it,Et.z,null,q)}}}let Ct=F.children;for(let Gt=0,It=Ct.length;Gt<It;Gt++)dh(Ct[Gt],q,it,j)}function Yd(F,q,it,j){let{opaque:tt,transmissive:Ct,transparent:Gt}=F;y.setupLightsView(it),wt===!0&&et.setGlobalState(T.clippingPlanes,it),j&&ft.viewport(G.copy(j)),tt.length>0&&ca(tt,q,it),Ct.length>0&&ca(Ct,q,it),Gt.length>0&&ca(Gt,q,it),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Zd(F,q,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[j.id]===void 0){let qt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[j.id]=new bn(1,1,{generateMipmaps:!0,type:qt?Un:Be,minFilter:Tn,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ct=y.state.transmissionRenderTarget[j.id],Gt=j.viewport||G;Ct.setSize(Gt.z*T.transmissionResolutionScale,Gt.w*T.transmissionResolutionScale);let It=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Kt=T.getActiveMipmapLevel();T.setRenderTarget(Ct),T.getClearColor(B),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),ae&&zt.render(it);let ie=T.toneMapping;T.toneMapping=fi;let me=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),wt===!0&&et.setGlobalState(T.clippingPlanes,j),ca(F,it,j),Vt.updateMultisampleRenderTarget(Ct),Vt.updateRenderTargetMipmap(Ct),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,Oe=q.length;fe<Oe;fe++){let Ae=q[fe],{object:Te,geometry:on,material:Wt,group:xn}=Ae;if(Wt.side===Me&&Te.layers.test(j.layers)){let ye=Wt.side;Wt.side=rn,Wt.needsUpdate=!0,Kd(Te,it,j,on,Wt,xn),Wt.side=ye,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(Vt.updateMultisampleRenderTarget(Ct),Vt.updateRenderTargetMipmap(Ct))}T.setRenderTarget(It,Ut,Kt),T.setClearColor(B,Z),me!==void 0&&(j.viewport=me),T.toneMapping=ie}function ca(F,q,it){let j=q.isScene===!0?q.overrideMaterial:null;for(let tt=0,Ct=F.length;tt<Ct;tt++){let Gt=F[tt],{object:It,geometry:Ut,group:Kt}=Gt,ie=Gt.material;ie.allowOverride===!0&&j!==null&&(ie=j),It.layers.test(it.layers)&&Kd(It,q,it,Ut,ie,Kt)}}function Kd(F,q,it,j,tt,Ct){R!==null&&tt.isNodeMaterial&&R.setObject(F,tt),F.onBeforeRender(T,q,it,j,tt,Ct),F.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),tt.onBeforeRender(T,q,it,j,F,Ct),tt.transparent===!0&&tt.side===Me&&tt.forceSinglePass===!1?(tt.side=rn,tt.needsUpdate=!0,T.renderBufferDirect(it,q,j,tt,F,Ct),tt.side=Ki,tt.needsUpdate=!0,T.renderBufferDirect(it,q,j,tt,F,Ct),tt.side=Me):T.renderBufferDirect(it,q,j,tt,F,Ct),F.onAfterRender(T,q,it,j,tt,Ct)}function Jd(F){let q=0;for(let it of F)it.texture!==null&&q++;return q}function Or(F,q,it){q.isScene!==!0&&(q=Bt);let j=At.get(F),tt=y.state.lights,Ct=y.state.shadowsArray,Gt=tt.state.version,It=ct.getParameters(F,tt.state,Ct,q,it,y.state.lightProbeGridArray),Ut=ct.getProgramCacheKey(It),Kt=j.programs;j.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;let ie=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;j.envMap=O.get(F.envMap||j.environment,ie),j.envMapRotation=j.environment!==null&&F.envMap===null?q.environmentRotation:F.envMapRotation,Kt===void 0&&(F.addEventListener("dispose",ce),Kt=new Map,j.programs=Kt,j.programVariants=new Map);let me=Kt.get(Ut);if(me!==void 0){if(j.currentProgram===me&&j.lightsStateVersion===Gt)return Qd(F,It),me}else It.uniforms=ct.getUniforms(F),R!==null&&F.isNodeMaterial&&R.build(F,it,It),F.onBeforeCompile(It,T),me=ct.acquireProgram(It,Ut),Kt.set(Ut,me),j.uniforms=It.uniforms;let qt=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qt.clippingPlanes=et.uniform),Qd(F,It),j.needsLights=eg(F),j.lightsStateVersion=Gt,j.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.sunLights.value=tt.state.sun,qt.sunLightShadows.value=tt.state.sunShadow,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.sunShadowMatrix.value=tt.state.sunShadowMatrix,qt.sunShadowCascade.value=tt.state.sunShadowCascade,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Jd(y.state.lightProbeGridArray),j.currentProgram=me,j.uniformsList=null,me}function jm(F,q,it,j,tt){let Ct=At.get(F),Gt=Ct.currentProgram.id+","+j+","+tt,It=Ct.programVariants.get(Gt);return It===void 0?(It=Or(F,q,it),Ct.programVariants.set(Gt,It)):(Ct.currentProgram=It,Ct.uniformsList=null,Ct.outputColorSpace=j,Ct.toneMapping=tt),It}function jd(F){if(F.uniformsList===null){let q=F.currentProgram.getUniforms();F.uniformsList=Tr.seqWithValue(q.seq,F.uniforms)}return F.uniformsList}function Qd(F,q){let it=At.get(F);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function Qm(F,q,it,j,tt){q.isScene!==!0&&(q=Bt),Vt.resetTextureUnits();let Ct=q.fog,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,It=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ge.workingColorSpace,Ut=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Kt=O.get(j.envMap||Gt,Ut),ie=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,Oe=!!it.morphAttributes.color,Ae=fi;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let Te=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,on=Te!==void 0?Te.length:0,Wt=At.get(j),xn=y.state.lights;if(wt===!0&&(gt===!0||F!==z)){let Ie=F===z&&j.id===k;et.setState(j,F,Ie)}let ye=!1,fs=!1;j.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==xn.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Kt||j.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==et.numPlanes||Wt.numIntersection!==et.numIntersection)||Wt.vertexAlphas!==ie||Wt.vertexTangents!==me||Wt.morphTargets!==qt||Wt.morphNormals!==fe||Wt.morphColors!==Oe||Wt.morphTargetsCount!==on||Wt.numLightProbeGrids!==Jd(y.state.lightProbeGridArray)?ye=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Ae)&&(fs=!0):(ye=!0,Wt.__version=j.version);let an=Wt.currentProgram;(ye===!0||fs===!0)&&(an=fs===!0?jm(j,q,tt,It,Ae):Or(j,q,tt),R&&j.isNodeMaterial&&R.onUpdateProgram(j,an,Wt));let ha=!1,zi=!1,ps=!1,_e=an.getUniforms(),en=Wt.uniforms;if(ft.useProgram(an.program)&&(ha=!0,zi=!0,ps=!0),j.id!==k&&(k=j.id,zi=!0),ha||z!==F){ft.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),_e.setValue(W,"projectionMatrix",F.projectionMatrix),_e.setValue(W,"viewMatrix",F.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(W,xt.setFromMatrixPosition(F.matrixWorld)),Ht.logarithmicDepthBuffer&&_e.setValue(W,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_e.setValue(W,"isOrthographic",F.isOrthographicCamera===!0),z!==F&&(z=F,zi=!0,ps=!0)}if(Wt.needsLights&&(xn.state.sunShadowMap.length>0&&_e.setValue(W,"sunShadowMap",xn.state.sunShadowMap,Vt),xn.state.directionalShadowMap.length>0&&_e.setValue(W,"directionalShadowMap",xn.state.directionalShadowMap,Vt),xn.state.spotShadowMap.length>0&&_e.setValue(W,"spotShadowMap",xn.state.spotShadowMap,Vt),xn.state.pointShadowMap.length>0&&_e.setValue(W,"pointShadowMap",xn.state.pointShadowMap,Vt)),tt.isSkinnedMesh){_e.setOptional(W,tt,"bindMatrix"),_e.setOptional(W,tt,"bindMatrixInverse");let Ie=tt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),_e.setValue(W,"boneTexture",Ie.boneTexture,Vt))}tt.isBatchedMesh&&(_e.setOptional(W,tt,"batchingTexture"),_e.setValue(W,"batchingTexture",tt._matricesTexture,Vt),_e.setOptional(W,tt,"batchingIdTexture"),_e.setValue(W,"batchingIdTexture",tt._indirectTexture,Vt),_e.setOptional(W,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(W,"batchingColorTexture",tt._colorsTexture,Vt));let $n=it.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&V.update(tt,it,an),(zi||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,_e.setValue(W,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(en.envMapIntensity.value=q.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=tb()),zi){if(_e.setValue(W,"toneMappingExposure",T.toneMappingExposure),Wt.needsLights&&tg(en,ps),Ct&&j.fog===!0&&bt.refreshFogUniforms(en,Ct),bt.refreshMaterialUniforms(en,j,nt,at,y.state.transmissionRenderTarget[F.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ie=b,Je=0;for(let oi of y.state.lightProbeGridArray)oi.texture!==null&&(Ie.textures[Je]=oi.texture,Ie.min[Je]=oi.boundingBox.min,Ie.max[Je]=oi.boundingBox.max,Ie.resolution[Je]=oi.resolution,Ie.intensity[Je]=oi.intensity,Je++);for(let oi in Ie)Ie[oi].length=Je;en.probesSH.value=Ie.textures,en.probesMin.value=Ie.min,en.probesMax.value=Ie.max,en.probesResolution.value=Ie.resolution,en.probesIntensity.value=Ie.intensity}Tr.upload(W,jd(Wt),en,Vt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Tr.upload(W,jd(Wt),en,Vt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_e.setValue(W,"center",tt.center),_e.setValue(W,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(W,"normalMatrix",tt.normalMatrix),_e.setValue(W,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Ie=j.uniformsGroups;for(let Je=0,oi=Ie.length;Je<oi;Je++){let ef=Ie[Je];Dt.update(ef,an),Dt.bind(ef,an)}}return an}function tg(F,q){F.ambientLightColor.needsUpdate=q,F.sunLights.needsUpdate=q,F.sunLightShadows.needsUpdate=q,F.directionalLights.needsUpdate=q,F.directionalLightShadows.needsUpdate=q,F.pointLights.needsUpdate=q,F.pointLightShadows.needsUpdate=q,F.spotLights.needsUpdate=q,F.spotLightShadows.needsUpdate=q,F.rectAreaLights.needsUpdate=q,F.hemisphereLights.needsUpdate=q}function eg(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(F,q,it){let j=At.get(F);j.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),At.get(F.texture).__webglTexture=q,At.get(F.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,q){let it=At.get(F);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(F,q=0,it=0){U=F,C=q,I=it;let j=null,tt=!1,Ct=!1;if(F){let It=At.get(F);if(It.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),G.copy(F.viewport),X.copy(F.scissor),Y=F.scissorTest,ft.viewport(G),ft.scissor(X),ft.setScissorTest(Y),k=-1;return}else if(It.__webglFramebuffer===void 0)Vt.setupRenderTarget(F);else if(It.__hasExternalTextures)Vt.rebindTextures(F,At.get(F.texture).__webglTexture,At.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ie=F.depthTexture;if(It.__boundDepthTexture!==ie){if(ie!==null&&At.has(ie)&&(F.width!==ie.image.width||F.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(F)}}let Ut=F.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ct=!0);let Kt=At.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?j=Kt[q][it]:j=Kt[q],tt=!0):F.samples>0&&Vt.useMultisampledRTT(F)===!1?j=At.get(F).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[it]:j=Kt,G.copy(F.viewport),X.copy(F.scissor),Y=F.scissorTest}else G.copy(ot).multiplyScalar(nt).round(),X.copy(ht).multiplyScalar(nt).round(),Y=mt;if(it!==0&&(j=L),ft.bindFramebuffer(W.FRAMEBUFFER,j)&&ft.drawBuffers(F,j),ft.viewport(G),ft.scissor(X),ft.setScissorTest(Y),tt){let It=At.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,it)}else if(Ct){let It=q;for(let Ut=0;Ut<F.textures.length;Ut++){let Kt=At.get(F.textures[Ut]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,it,It)}}else if(F!==null&&it!==0){let It=At.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,it)}k=-1};function tf(F){let q=At.get(F);return(q.__readFormat!==F.format||q.__readType!==F.type)&&(q.__readFormat=F.format,q.__readType=F.type,q.__formatReadable=Ht.textureFormatReadable(F.format),q.__typeReadable=Ht.textureTypeReadable(F.type)),q}this.readRenderTargetPixels=function(F,q,it,j,tt,Ct,Gt,It=0){if(!(F&&F.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=At.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=ft.getBoundFramebuffer(W.READ_FRAMEBUFFER);ft.bindFramebuffer(W.READ_FRAMEBUFFER,Ut);try{let ie=F.textures[It],me=ie.format,qt=ie.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);let fe=tf(ie);if(fe.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=F.width-j&&it>=0&&it<=F.height-tt&&W.readPixels(q,it,j,tt,Tt.convert(me),Tt.convert(qt),Ct)}finally{ft.bindFramebuffer(W.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(F,q,it,j,tt,Ct,Gt,It=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=At.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(q>=0&&q<=F.width-j&&it>=0&&it<=F.height-tt){let Kt=ft.getBoundFramebuffer(W.READ_FRAMEBUFFER);ft.bindFramebuffer(W.READ_FRAMEBUFFER,Ut);let ie=F.textures[It],me=ie.format,qt=ie.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);let fe=tf(ie);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(q,it,j,tt,Tt.convert(me),Tt.convert(qt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(W.READ_FRAMEBUFFER,Kt);let Ae=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Tp(W,Ae,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Oe),W.deleteSync(Ae),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,q=null,it=0){let j=Math.pow(2,-it),tt=Math.floor(F.image.width*j),Ct=Math.floor(F.image.height*j),Gt=q!==null?q.x:0,It=q!==null?q.y:0;Vt.setTexture2D(F,0),ft.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,it,0,0,Gt,It,tt,Ct),ft.unbindTexture()},this.copyTextureToTexture=function(F,q,it=null,j=null,tt=0,Ct=0){let Gt,It,Ut,Kt,ie,me,qt,fe,Oe,Ae=F.isCompressedTexture?F.mipmaps[Ct]:F.image;if(it!==null)Gt=it.max.x-it.min.x,It=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Kt=it.min.x,ie=it.min.y,me=it.isBox3?it.min.z:0;else{let _e=Math.pow(2,-tt);Gt=Math.floor(F.width*_e),It=Math.floor(F.height*_e),F.isDataArrayTexture?Ut=Ae.depth:F.isData3DTexture?Ut=Math.floor(Ae.depth*_e):Ut=1,Kt=0,ie=0,me=0}j!==null?(qt=j.x,fe=j.y,Oe=j.z):(qt=0,fe=0,Oe=0);let Te=Tt.convert(q.format),on=Tt.convert(q.type),Wt;q.isData3DTexture?(Vt.setTexture3D(q,0),Wt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Vt.setTexture2DArray(q,0),Wt=W.TEXTURE_2D_ARRAY):(Vt.setTexture2D(q,0),Wt=W.TEXTURE_2D),ft.activeTexture(W.TEXTURE0),ft.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),ft.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ft.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let xn=ft.getParameter(W.UNPACK_ROW_LENGTH),ye=ft.getParameter(W.UNPACK_IMAGE_HEIGHT),fs=ft.getParameter(W.UNPACK_SKIP_PIXELS),an=ft.getParameter(W.UNPACK_SKIP_ROWS),ha=ft.getParameter(W.UNPACK_SKIP_IMAGES);ft.pixelStorei(W.UNPACK_ROW_LENGTH,Ae.width),ft.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae.height),ft.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),ft.pixelStorei(W.UNPACK_SKIP_ROWS,ie),ft.pixelStorei(W.UNPACK_SKIP_IMAGES,me);let zi=F.isDataArrayTexture||F.isData3DTexture,ps=q.isDataArrayTexture||q.isData3DTexture;if(F.isDepthTexture){let _e=At.get(F),en=At.get(q),$n=At.get(_e.__renderTarget),Ie=At.get(en.__renderTarget);ft.bindFramebuffer(W.READ_FRAMEBUFFER,$n.__webglFramebuffer),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<Ut;Je++)zi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(F).__webglTexture,tt,me+Je),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(q).__webglTexture,Ct,Oe+Je)),W.blitFramebuffer(Kt,ie,Kt+Gt,ie+It,qt,fe,qt+Gt,fe+It,W.DEPTH_BUFFER_BIT,W.NEAREST);ft.bindFramebuffer(W.READ_FRAMEBUFFER,null),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(tt!==0||F.isRenderTargetTexture||At.has(F)){let _e=At.get(F),en=At.get(q);ft.bindFramebuffer(W.READ_FRAMEBUFFER,P),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let $n=0;$n<Ut;$n++)zi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_e.__webglTexture,tt,me+$n):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,tt),ps?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,en.__webglTexture,Ct,Oe+$n):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,en.__webglTexture,Ct),tt!==0?W.blitFramebuffer(Kt,ie,Kt+Gt,ie+It,qt,fe,qt+Gt,fe+It,W.COLOR_BUFFER_BIT,W.NEAREST):ps?W.copyTexSubImage3D(Wt,Ct,qt,fe,Oe+$n,Kt,ie,Gt,It):W.copyTexSubImage2D(Wt,Ct,qt,fe,Kt,ie,Gt,It);ft.bindFramebuffer(W.READ_FRAMEBUFFER,null),ft.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ps?F.isDataTexture||F.isData3DTexture?W.texSubImage3D(Wt,Ct,qt,fe,Oe,Gt,It,Ut,Te,on,Ae.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Ct,qt,fe,Oe,Ae.width,Ae.height,Ut,Te,Ae.data):W.texSubImage3D(Wt,Ct,qt,fe,Oe,Gt,It,Ut,Te,on,Ae):F.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,qt,fe,Gt,It,Te,on,Ae.data):F.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,qt,fe,Ae.width,Ae.height,Te,Ae.data):W.texSubImage2D(W.TEXTURE_2D,Ct,qt,fe,Gt,It,Te,on,Ae);ft.pixelStorei(W.UNPACK_ROW_LENGTH,xn),ft.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ye),ft.pixelStorei(W.UNPACK_SKIP_PIXELS,fs),ft.pixelStorei(W.UNPACK_SKIP_ROWS,an),ft.pixelStorei(W.UNPACK_SKIP_IMAGES,ha),Ct===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),ft.unbindTexture()},this.initRenderTarget=function(F){At.get(F).__webglFramebuffer===void 0&&Vt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Vt.setTextureCube(F,0):F.isData3DTexture?Vt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Vt.setTexture2DArray(F,0):Vt.setTexture2D(F,0),ft.unbindTexture()},this.resetState=function(){C=0,I=0,U=null,ft.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Hu=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.05,steerReturn:1.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.35,steerReturn:1.7}];var Vu=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var Mc=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((i,t)=>({type:"turbine",x:-30.5,z:i,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Gu=.008333333333333333,Fi=Math.PI*2,oe=(i,t,e)=>i<t?t:i>e?e:i;var Is=(i,t,e)=>{let n=oe((e-i)/(t-i),0,1);return n*n*(3-2*n)};var xi=i=>(i=(i+Math.PI)%Fi,i<0&&(i+=Fi),i-Math.PI),Ps=(i,t)=>1-Math.exp(-i/t);var eb=9.81,nb={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},De=nb,Yo=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*De.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?De.relaxLenTracks:De.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*Is(4,e.maxSpeed+1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let s=this.def,r=oe(+t.throttle||0,-1,1),o=oe(+t.steer||0,-1,1),a=oe(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=o*c,m=o>.05?1:o<-.05?-1:0;m!==0&&m===this._holdSign?this._hold=Math.min(1,this._hold+n/De.holdTime):m!==0?(this._holdSign=m,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let d=h-this.steer,p=this.steer;if(d!==0){let ot=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,ht;if(ot){let Mt=1/(1+l/15*(l/15)),ut=!t.analog&&Math.abs(o)>=.999;ht=s.steerRate*Mt*(ut?De.rate0+(1-De.rate0)*this._hold:1)}else{let Mt=.3+.7*Math.min(1,Math.abs(d)/.1);ht=s.steerReturn*(.55+.45*Math.min(1,l/3))*Mt}let mt=ht*n;this.steer=Math.abs(d)<=mt?h:this.steer+(d>0?mt:-mt)}this.articulated&&(this.artic=this.steer);let f=a,x=r>.02?1:r<-.02?-1:0;x!==0&&x!==this.gear?this.v*this.gear>.05?(f=Math.max(f,Math.abs(r)),this._beat=0):(f=Math.max(f,.6),this._beat+=n,this._beat>=De.shiftBeat&&(this.gear=x,this._beat=0)):this._beat=0;let u=this.gear,g=f<.02&&Math.abs(r)>.02&&r*u>0,_=this.v*u,M=u>0?t.boost?s.maxSpeed:s.workSpeed:s.reverseSpeed,b=g?Math.abs(r)*M:0,S=0,y=0;if(g){y=b-_;let ot=De.govKp*y;(ot<1||y<0)&&(this._gi=oe(this._gi+De.govKi*y*n,0,1)),S=oe(ot+this._gi,0,1)}else this._gi=0;this.demand=S,this.power+=(S-this.power)*Ps(n,S>this.power?De.tauUp:De.tauDown),this.power<1e-4&&S===0&&(this.power=0);let v=this.power,E=this.mu*eb,w=v*this.pm/Math.max(_,De.vPowerFloor);this._aDrive+=(Math.min(E,w)-this._aDrive)*Ps(n,De.thrustTau),v===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(f-this._brake)*Ps(n,De.brakeTau),f===0&&this._brake<.001&&(this._brake=0);let A=Math.abs(this.kappa),R=(this.tracked?.07:.028)*l*l*A,L=e*this.draftRef*(.45+.55*l/s.workSpeed),P=De.roll0+De.roll1*l+(De.eng0+De.eng1*l)*(1-v)+R+L+De.brake*this._brake;g&&y<-.3&&(P+=De.retard*oe((-y-.3)/1.2,0,1));let D=this.v+u*T*n,C=P*n;D>C?D-=C:D<-C?D+=C:D=0,this.accel=(D-this.v)/n,this.v=D,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=oe((w>E?.35+.65*Is(1,4,w/E):.35*w/E)*(this.tracked?.5:1)*(v>.02?1:0),0,1);let I=S>=1&&y>.4&&_>1.5?oe((y-.4)/2.5,0,1):0,U=.22+.36*Math.abs(r)+.34*v+(t.boost&&g?.06:0)-.26*oe(S-v,0,1)*Math.min(1,_/2+e)-.2*I;this.rpm+=(oe(U,.16,1)-this.rpm)*Ps(n,.16);let k=this.curvatureFor(this.steer),z=Math.abs(this.v);this.kappa+=(k-this.kappa)*(1-Math.exp(-n*(z/this.relax+1/De.relaxTau0))),k===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let G=-this.v*this.kappa;if(this.articulated){let ot=(this.steer-p)/n,ht=this.L*.5;G+=.3*(ht*ot)/(ht*Math.cos(this.steer)+ht)}let X=G*n,Y=X*.5,B=Math.abs(Y)<1e-6?1-Y*Y/6:Math.sin(Y)/Y,Z=this.v*n*B,Q=this.yaw+Y;this.x-=Math.sin(Q)*Z,this.z-=Math.cos(Q)*Z,this.yaw+=X,this.yawRate=G,this.dist+=z*n,this.wheelAngle+=this.v*n/this.wheelR;let at=De.bodyW,nt=De.bodyZeta,pt=oe(De.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),Lt=oe(-De.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(at*at*(pt-this.pitch)-2*nt*at*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(at*at*(Lt-this.roll)-2*nt*at*this.rollV)*n,this.roll+=this.rollV*n}};var ib={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},vi=ib,g0=Object.freeze([]),Cr=128,Wu=(()=>{let i=new Float64Array(Cr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Cr;n++)t+=.5*(e((n-1)/Cr)+e(n/Cr)),i[n]=t;for(let n=0;n<=Cr;n++)i[n]/=t;return i})();function sb(i){if(i<=0)return 0;if(i>=1)return 1;let t=i*Cr,e=t|0;return Wu[e]+(Wu[e+1]-Wu[e])*(t-e)}var Ls=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=g0,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(s=>t&s.bit).map(s=>({a:Math.min(s.a,s.b),b:Math.max(s.a,s.b)})).sort((s,r)=>s.a-r.a);e=[];for(let s of n){let r=e[e.length-1];r&&s.a<=r.b+1e-6?r.b=Math.max(r.b,s.b):e.push({a:s.a,b:s.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=vi.downAt&&this.flip>=1?this.flatSegments():g0}strokes(){return this._strokes}step(t,e,n,s){this._savePrev();let r=this.def,o=null;if(this.T>0){let E=this.targetUnfold*this.T,w=this.lower<=.02,T=0;if(w&&E!==this.clock&&(T=E>this.clock?1:-1),T!==0&&this.clockV===0&&s){s.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let R of this.secs)R.hinged&&(this.wings[R.id].flexV+=T>0?-.5:.35)}let A=vi.clockAccel*n;this.clockV+=oe(T-this.clockV,-A,A),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,o="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,o="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let a=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=vi.flexW,c=vi.flexZeta,h=!1;for(let E of this.secs){let w=this.wings[E.id];if(E.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:oe((this.clock-E.delay)/E.dur,0,1),A=E.foldAngle*(1-sb(T)),R=(A-w.ref)/n;w.flexV-=vi.flexC*(R-w.refV),T!==w.t&&(T>=1?(h=!0,s&&s.push({type:"wing-down",x:this.x,z:this.z,section:E.id,speed:Math.abs(w.refV)})):w.t>=1&&(h=!0)),w.t=T,w.ref=A,w.refV=R}w.flexV+=(-l*l*w.flex-2*c*l*w.flexV)*n,w.flex+=w.flexV*n,E.hinged&&w.t<=0&&w.flex>.015&&(w.flex=.015,w.flexV>0&&(w.flexV*=-.25)),w.flex>.22?w.flex=.22:w.flex<-.22&&(w.flex=-.22),w.angle=w.ref+w.flex}h&&this._updateFlatKey(),o&&s&&s.push({type:o,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,s&&s.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let m=t.v<-.15,d=this.targetLower&&!a&&this.flip>=1?m?.5:1:0,p=1.2/r.lowerTime,f=p/(.3*r.lowerTime),x=d-this.lower,u=x>0?p:Math.max(-p,x*9);this.lowerV+=oe(u-this.lowerV,-f*n,f*n);let g=this.lower>=vi.downAt;if(this.lower+=this.lowerV*n,this.lower>=d&&this.lowerV>0){let E=this.lowerV;if(this.lower=d,this.lowerV=0,d>=1){s&&s.push({type:"lower",x:this.x,z:this.z,speed:E});for(let w of this.secs)this.wings[w.id].flexV-=.35*(w.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<vi.downAt&&(s&&s.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let _=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=_.x+Math.sin(this.yaw)*M,this.z=_.z+Math.cos(this.yaw)*M;else{let E=_.x-this.x,w=_.z-this.z;if(Math.hypot(E,w)>1e-9){let A=this.yaw+xi(Math.atan2(-E,-w)-this.yaw),R=xi(A-t.yaw);R>1.25?A=t.yaw+1.25+(A-t.yaw-R):R<-1.25&&(A=t.yaw-1.25+(A-t.yaw-R)),this.yaw=A,this.x=_.x+Math.sin(A)*M,this.z=_.z+Math.cos(A)*M}}let b=this.segments(),S=b.length>0&&t.v>vi.minCutSpeed;this._strokes.length=0,S?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=b,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),S!==this.working&&(this.working=S,s&&s.push({type:S?"soil-enter":"soil-exit",x:this.x,z:this.z}));let y=0,v=this.flatSegments();for(let E=0;E<v.length;E++)y+=v[E].b-v[E].a;this.cutWidth=S?y:0,this.load=Is(.55,1,this.lower)*(y/r.width)}_flush(t,e){let n=this.x-this._lx,s=this.z-this._lz,r=Math.hypot(n,s),o=Math.abs(this.yaw-this._lyaw);if(!t&&r<vi.strokeDist&&o<vi.strokeAngle||r<1e-5&&o<1e-5)return;let a=this._lyaw,l=this.yaw,c=Math.cos(a),h=-Math.sin(a),m=Math.cos(l),d=-Math.sin(l),p=(a+l)*.5,f=-Math.sin(p),x=-Math.cos(p),u=n*f+s*x,g=(m-c)*f+(d-h)*x,_=Math.abs(g)>1e-12?-u/g:1/0,M=this.s,b=this.s+r,S=this._cutSegs;for(let y=0;y<S.length;y++){let v=S[y].a,E=S[y].b;_>v+.02&&_<E-.02?(this._push(v,_,c,h,m,d,M,b,e,u+v*g<0),this._push(_,E,c,h,m,d,M,b,e,u+E*g<0)):this._push(v,E,c,h,m,d,M,b,e,u+(v+E)*.5*g<0)}this.s=b,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,s,r,o,a,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*s},r0:{x:this._lx+e*n,z:this._lz+e*s},l1:{x:this.x+t*r,z:this.z+t*o},r1:{x:this.x+e*r,z:this.z+e*o},a:t,b:e,s0:a,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var wc=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,s,r,o){let a=this._last[e];if(this._lastPass[e]!==t&&(a=-1),a>=0){let c=n-this.px[a],h=s-this.pz[a];if(c*c+h*h<(o?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=s,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=a,a>=0){this.nxt[a]=l;let c=Math.floor(this.px[a]/4)+4096<<13|Math.floor(this.pz[a]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(a)}this._last[e]=l,this._lastPass[e]=t}};function Sc(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1}}function x0(){return{L:{line:Sc(),orbit:Sc()},R:{line:Sc(),orbit:Sc()}}}var Ir={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function v0(i,t,e,n,s,r=-1,o=-1){let a=e.flatSegments(),l=a[0].a,c=a[a.length-1].b,h=t.yaw,m=t.x,d=t.z,p=-Math.sin(h),f=-Math.cos(h),x=Math.cos(h),u=-Math.sin(h),g=e.yaw,_=Math.cos(g),M=-Math.sin(g),b=-Math.sin(g),S=-Math.cos(g),y=t.def.rearAxleToHitch,v=e.def.hitchToWork,E=y+v,w=e.trailed,T=t.minRadius(0)*1.02,A=i.passEdges,R=e._cut?e.passId:-1,L=e.s;for(let P=0;P<2;P++){let D=P?c:l,C=P?1:-1,I=Math.abs(D),U=P?s.R:s.L,k=U.line,z=U.orbit;k.valid=!1,z.valid=!1;let G=e.x+D*_,X=e.z+D*M,Y=C*_,B=C*M,Z=(ot,ht,mt,Mt,ut,wt,gt,K)=>{let xt=mt*x+Mt*u>=0?1:-1,Et=(m-ut)*mt+(d-wt)*Mt-(gt-I);ot.valid=!0,ot.kind=ht,ot.eTip=K,ot.ov=gt,ot.dev=K-gt,ot.kff=0,ot.eR=Et*xt,ot.sinPsi=xt*(p*mt+f*Mt),ot.c=0,ot.Ra=0,ot.pole=-1},Q=(ot,ht,mt,Mt,ut,wt,gt,K,xt)=>{let Et=(mt-m)*x+(Mt-d)*u>0?1:-1,Bt=ut-gt*wt,ae=C===Et,te;if(w){let Ht=ae?Bt+I:Bt-I,ft=Ht*Ht+v*v-y*y;if(Ht<=0||ft<=0)return!1;te=Math.sqrt(ft)}else{let Ht=Bt*Bt-E*E;if(Ht<=0)return!1;te=ae?I+Math.sqrt(Ht):Math.sqrt(Ht)-I}if(!(te>=T))return!1;let W=mt-m,ue=Mt-d,Zt=Math.hypot(W,ue);return Zt<1e-6?!1:(ot.valid=!0,ot.kind=ht,ot.eTip=K,ot.ov=gt,ot.dev=K-gt,ot.kff=Et/te,ot.eR=-Et*(Zt-te),ot.sinPsi=Et*(p*W+f*ue)/Zt,ot.c=Et,ot.Ra=te,ot.pole=xt,!0)},at=n,nt=i.edges;for(let ot=0;ot<nt.length;ot++){let ht=nt[ot];if(Y*ht.nx+B*ht.nz<.8)continue;let mt=(G-ht.x0)*ht.dx+(X-ht.z0)*ht.dz;if(mt<0||mt>ht.len)continue;let Mt=(G-ht.x0)*ht.nx+(X-ht.z0)*ht.nz,ut=Math.abs(Mt-Ir.boundaryOverlap);ut<at&&(at=ut,Z(k,"edge",ht.nx,ht.nz,G-Mt*ht.nx,X-Mt*ht.nz,Ir.boundaryOverlap,Mt))}if(A.n>1){let ot=n+.6,ht=Math.floor((G-ot)/4),mt=Math.floor((G+ot)/4),Mt=Math.floor((X-ot)/4),ut=Math.floor((X+ot)/4),wt=-1,gt=0,K=0,xt=0,Et=0,Bt=0,ae=Ir.overlap;for(let te=ht;te<=mt;te++)for(let W=Mt;W<=ut;W++){let ue=A.buckets.get(te+4096<<13|W+4096);if(ue)for(let Zt=0;Zt<ue.length;Zt++){let Ht=ue[Zt],ft=A.nxt[Ht];if(A.pass[Ht]===R&&A.ps[Ht]>L-8)continue;let Qt=A.px[ft]-A.px[Ht],At=A.pz[ft]-A.pz[Ht],Vt=Qt*Qt+At*At;if(Vt<1e-8)continue;let O=((G-A.px[Ht])*Qt+(X-A.pz[Ht])*At)/Vt;if(O<0||O>1)continue;let N=1/Math.sqrt(Vt),J=At*N,dt=-Qt*N,ct=J*Y+dt*B;if(ct<0&&(J=-J,dt=-dt,ct=-ct),ct<.85)continue;let bt=A.px[Ht]+O*Qt,yt=A.pz[Ht]+O*At,st=(G-bt)*J+(X-yt)*dt,et=Math.abs(st-ae);if(et>=at)continue;let St=(Qt*b+At*S)*N>=0?N:-N,zt=bt+Qt*St*1.2,V=yt+At*St*1.2,lt=i.stateAt(zt+J*.4,V+dt*.4);lt!==2&&lt!==4||i.stateAt(zt-J*.5,V-dt*.5)===1&&(at=et,wt=Ht,gt=J,K=dt,xt=bt,Et=yt,Bt=st)}}if(wt>=0){let te=wt,W=wt;for(let Zt=0;Zt<5;Zt++)A.prv[te]>=0&&(te=A.prv[te]),A.nxt[W]>=0&&(W=A.nxt[W]);let ue=!1;if(te!==wt&&W!==wt){let Zt=A.px[te],Ht=A.pz[te],ft=A.px[wt],Qt=A.pz[wt],At=A.px[W],Vt=A.pz[W],O=(ft-Zt)*(Vt-Ht)-(Qt-Ht)*(At-Zt),N=Math.hypot(ft-Zt,Qt-Ht),J=Math.hypot(At-ft,Vt-Qt),dt=Math.hypot(At-Zt,Vt-Ht),ct=2*O/(N*J*dt+1e-12);if(Math.abs(ct)>1/150){let bt=2*(Zt*(Qt-Vt)+ft*(Vt-Ht)+At*(Ht-Qt)),yt=Zt*Zt+Ht*Ht,st=ft*ft+Qt*Qt,et=At*At+Vt*Vt,St=(yt*(Qt-Vt)+st*(Vt-Ht)+et*(Ht-Qt))/bt,zt=(yt*(At-ft)+st*(Zt-At)+et*(ft-Zt))/bt,V=Math.hypot(xt-St,Et-zt),lt=gt*(St-xt)+K*(zt-Et)>0?1:-1;ue=Q(k,"line",St,zt,V,lt,ae,Bt,-1)}}ue||Z(k,"line",gt,K,xt,Et,ae,Bt)}}let pt=i.obstacles,Lt=Math.max(n,2.5)+.5;for(let ot=0;ot<pt.length;ot++){let ht=pt[ot],mt=ht.x-G,Mt=ht.z-X,ut=Math.hypot(mt,Mt);if(ut<1e-6)continue;let wt=ht.keepR-ut,gt=Math.abs(wt-Ir.ringOverlap);if(r===ot&&o===P){if(gt<8&&Q(z,"orbit",ht.x,ht.z,ht.keepR,1,Ir.ringOverlap,wt,ot))break;continue}ut>ht.keepR+Lt+1||(Y*mt+B*Mt)/ut<.25||gt<Lt&&Q(z,"orbit",ht.x,ht.z,ht.keepR,1,Ir.ringOverlap,wt,ot)&&(Lt=gt)}}return s}var Xu=0,kn=1,qu=2,$u=3,rb=4,ob=5,ve=16,Ec=.08,Ke=1e-9,Tc=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,m]of e)h<n&&(n=h),h>s&&(s=h),m<r&&(r=m),m>o&&(o=m);this.bounds={minX:n,maxX:s,minZ:r,maxZ:o};let a=this.cell;this.minX=Math.floor(n/a)*a-a,this.minZ=Math.floor(r/a)*a-a,this.nx=Math.ceil((s-this.minX)/a)+1,this.nz=Math.ceil((o-this.minZ)/a)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ve),this.bnz=Math.ceil(this.nz/ve),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let m=e[h],d=e[(h+1)%e.length];l+=m[0]*d[1]-d[0]*m[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let m=e[h],d=e[(h+1)%e.length],p=Math.hypot(d[0]-m[0],d[1]-m[1]),f=(d[0]-m[0])/p,x=(d[1]-m[1])/p;this.edges.push({x0:m[0],z0:m[1],x1:d[0],z1:d[1],dx:f,dz:x,len:p,nx:x*c,nz:-f*c})}this.obstacles=t.obstacles||[],this.passEdges=new wc,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:s}=this;if(this._init)s.set(this._init);else{let a=this.def.polygon,l=a.length,c=[];for(let h=0;h<e;h++){let m=this.minZ+(h+.5)*n;c.length=0;for(let d=0;d<l;d++){let p=a[d],f=a[(d+1)%l];p[1]>m!=f[1]>m&&c.push(p[0]+(m-p[1])/(f[1]-p[1])*(f[0]-p[0]))}c.sort((d,p)=>d-p);for(let d=0;d+1<c.length;d+=2){let p=Math.max(0,Math.ceil((c[d]-this.minX)/n-.5)),f=Math.min(t-1,Math.floor((c[d+1]-this.minX)/n-.5-1e-12));for(let x=p;x<=f;x++)s[h*t+x]=kn}}for(let h of this.obstacles){let m=h.keepR,d=Math.max(0,Math.floor((h.x-m-this.minX)/n)),p=Math.min(t-1,Math.ceil((h.x+m-this.minX)/n)),f=Math.max(0,Math.floor((h.z-m-this.minZ)/n)),x=Math.min(e-1,Math.ceil((h.z+m-this.minZ)/n));for(let u=f;u<=x;u++)for(let g=d;g<=p;g++){let _=this.minX+(g+.5)*n-h.x,M=this.minZ+(u+.5)*n-h.z,b=_*_+M*M,S=u*t+g;s[S]!==Xu&&(b<h.towerR*h.towerR?s[S]=ob:b<m*m&&(s[S]=$u))}}this._init=s.slice()}this.blocks.fill(0);let r=0;for(let a=0;a<e;a++)for(let l=0;l<t;l++)s[a*t+l]===kn&&(r++,this.blocks[(a/ve|0)*this.bnx+(l/ve|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let o=this.dirtyRegion;o.x0=0,o.z0=0,o.x1=t-1,o.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),s=Math.floor((e-this.minZ)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?Xu:this.state[s*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===kn||n===$u}inside(t,e){let n=this.def.polygon,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r][0],l=n[r][1],c=n[o][0],h=n[o][1];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s)}return s}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,s=this.nx,r=this.nz,o=this.minX,a=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,m=t.r0.x,d=t.r0.z,p=t.r1.x,f=t.r1.z,x=t.l1.x,u=t.l1.z,g=m-c,_=d-h,M=Math.hypot(g,_);M>1e-9&&(g*=Ec/M,_*=Ec/M,c-=g,h-=_,m+=g,d+=_),g=p-x,_=f-u,M=Math.hypot(g,_),M>1e-9&&(g*=Ec/M,_*=Ec/M,x-=g,u-=_,p+=g,f+=_);let b=Math.min(h,d,f,u),S=Math.max(h,d,f,u),y=Math.ceil((b-a)/n-.5-Ke),v=Math.floor((S-a)/n-.5+Ke);y<0&&(y=0),v>r-1&&(v=r-1);let E=0,w=0,T=0,A=s,R=-1;for(let P=y;P<=v;P++){let D=a+(P+.5)*n,C=1/0,I=-1/0,U;if(h<=D+Ke&&d>=D-Ke||d<=D+Ke&&h>=D-Ke)if(Math.abs(d-h)<1e-12)c<C&&(C=c),c>I&&(I=c),m<C&&(C=m),m>I&&(I=m);else{let B=(D-h)/(d-h);B=B<0?0:B>1?1:B,U=c+B*(m-c),U<C&&(C=U),U>I&&(I=U)}if(d<=D+Ke&&f>=D-Ke||f<=D+Ke&&d>=D-Ke)if(Math.abs(f-d)<1e-12)m<C&&(C=m),m>I&&(I=m),p<C&&(C=p),p>I&&(I=p);else{let B=(D-d)/(f-d);B=B<0?0:B>1?1:B,U=m+B*(p-m),U<C&&(C=U),U>I&&(I=U)}if(f<=D+Ke&&u>=D-Ke||u<=D+Ke&&f>=D-Ke)if(Math.abs(u-f)<1e-12)p<C&&(C=p),p>I&&(I=p),x<C&&(C=x),x>I&&(I=x);else{let B=(D-f)/(u-f);B=B<0?0:B>1?1:B,U=p+B*(x-p),U<C&&(C=U),U>I&&(I=U)}if(u<=D+Ke&&h>=D-Ke||h<=D+Ke&&u>=D-Ke)if(Math.abs(h-u)<1e-12)x<C&&(C=x),x>I&&(I=x),c<C&&(C=c),c>I&&(I=c);else{let B=(D-u)/(h-u);B=B<0?0:B>1?1:B,U=x+B*(c-x),U<C&&(C=U),U>I&&(I=U)}if(I<C)continue;let k=Math.ceil((C-o)/n-.5-Ke),z=Math.floor((I-o)/n-.5+Ke);if(k<0&&(k=0),z>s-1&&(z=s-1),z<k)continue;let G=P*s,X=(P/ve|0)*this.bnx,Y=!1;for(let B=k;B<=z;B++){let Z=l[G+B];Z===kn?(l[G+B]=qu,E++,this.blocks[X+(B/ve|0)]--,Y=!0):Z===qu?w++:Z===$u&&(l[G+B]=rb,T++,Y=!0)}if(Y){k<A&&(A=k),z>R&&(R=z);let B=this.dirtyRegion;P<B.z0&&(B.z0=P),P>B.z1&&(B.z1=P)}}if(E||T){this.remaining-=E,this.version++,this.dirty=!0;let P=this.dirtyRegion;A<P.x0&&(P.x0=A),R>P.x1&&(P.x1=R)}let L=n*n;return e.fresh=E*L,e.overlap=w*L,e.optional=T*L,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:s,nx:r,nz:o,state:a}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let m=r+1>>1,d=o+1>>1,p=this._occ||(this._occ=new Uint8Array(m*d));p.fill(0);for(let f=0;f<n.length;f++){if(!n[f])continue;let x=f%t,u=f/t|0,g=Math.min(r,(x+1)*ve),_=Math.min(o,(u+1)*ve);for(let M=u*ve;M<_;M++)for(let b=x*ve;b<g;b++)a[M*r+b]===kn&&(p[(M>>1)*m+(b>>1)]=1)}for(let f=0;f<p.length;f++){if(p[f]!==1)continue;let x=0,u=0,g=0,_=1/0,M=-1/0,b=1/0,S=-1/0;for(h.push(f),p[f]=2;h.length;){let y=h.pop(),v=y%m,E=y/m|0;for(let w=E*2;w<E*2+2&&w<o;w++)for(let T=v*2;T<v*2+2&&T<r;T++)a[w*r+T]===kn&&(x++,u+=T,g+=w,T<_&&(_=T),T>M&&(M=T),w<b&&(b=w),w>S&&(S=w));for(let w=-1;w<=1;w++)for(let T=-1;T<=1;T++){let A=v+T,R=E+w;if(A<0||R<0||A>=m||R>=d)continue;let L=R*m+A;p[L]===1&&(p[L]=2,h.push(L))}}l.push({x:this.minX+(u/x+.5)*s,z:this.minZ+(g/x+.5)*s,area:x*s*s,minX:this.minX+_*s,maxX:this.minX+(M+1)*s,minZ:this.minZ+b*s,maxZ:this.minZ+(S+1)*s})}}else{let m=new Uint8Array(t*e);for(let d=0;d<n.length;d++){if(!n[d]||m[d])continue;let p=0,f=0,x=0,u=1/0,g=-1/0,_=1/0,M=-1/0;for(h.push(d),m[d]=1;h.length;){let b=h.pop(),S=b%t,y=b/t|0,v=n[b];p+=v,f+=v*(S*ve+ve/2-.5),x+=v*(y*ve+ve/2-.5),S*ve<u&&(u=S*ve),S*ve+ve-1>g&&(g=S*ve+ve-1),y*ve<_&&(_=y*ve),y*ve+ve-1>M&&(M=y*ve+ve-1);for(let E=-1;E<=1;E++)for(let w=-1;w<=1;w++){let T=S+w,A=y+E;if(T<0||A<0||T>=t||A>=e)continue;let R=A*t+T;n[R]&&!m[R]&&(m[R]=1,h.push(R))}}l.push({x:this.minX+(f/p+.5)*s,z:this.minZ+(x/p+.5)*s,area:p*s*s,minX:this.minX+u*s,maxX:this.minX+(g+1)*s,minZ:this.minZ+_*s,maxZ:this.minZ+(M+1)*s})}}l.sort((m,d)=>d.area-m.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:s,blocks:r}=this,o=!1;t:for(let a=0;a<r.length;a++){if(!r[a])continue;let l=a%s,c=a/s|0,h=Math.min(t,(l+1)*ve),m=Math.min(e,(c+1)*ve);for(let d=c*ve;d<m;d++)for(let p=l*ve;p<h;p++){if(n[d*t+p]!==kn)continue;let f=!0;for(let x=-2;x<=2&&f;x++){let u=d+x;if(!(u<0||u>=e))for(let g=-2;g<=2;g++){let _=p+g;if(_<0||_>=t)continue;let M=n[u*t+_];if(M!==kn&&M!==Xu){f=!1;break}}}if(f){o=!0;break t}}}return this._core=o,o}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:s,blocks:r,cell:o}=this,a=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%s,h=l/s|0,m=Math.min(t,(c+1)*ve),d=Math.min(e,(h+1)*ve);for(let p=h*ve;p<d;p++){let f=-1;for(let x=c*ve;x<=m;x++)if(x<m&&n[p*t+x]===kn)n[p*t+x]=qu,f<0&&(f=x);else if(f>=0){let g=this.minX+f*o,_=this.minX+x*o,M=this.minZ+p*o,b=M+o;a.push({l0:{x:g,z:b},r0:{x:_,z:b},l1:{x:g,z:M},r1:{x:_,z:M},a:0,b:_-g,s0:0,s1:o,passId:-1,side:1,def:null,v:0,sliver:!0}),f=-1}}r[l]=0}if(a.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return a}};var Ds={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14},Ac=class{constructor(t){this.field=t,this.mode="soft",this.sense=x0(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1},this.reset()}reset(){this._lock=0,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="";let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}step(t,e,n,s){let r=this.state,o=this.mode,a=o==="gps"?Ds.gps:Ds.soft,l=this._kind==="orbit"&&r.strength>.3,c=v0(this.field,e,n,a.capE*Ds.hyst,this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=oe(+t.steer||0,-1,1),m=Math.abs(h),d=o!=="off"&&e.v>.5&&!t.pilot,p=null,f="",x=!1,u=!1;for(let w=0;w<2;w++){let T=w?"R":"L",A=c[T].orbit;if(!A.valid)continue;let R=this._kind==="orbit"&&this._orbPole===A.pole&&r.strength>.3,L=R?Math.abs(A.eR)<3.5&&Math.abs(A.sinPsi)<.5:(Math.abs(A.dev)<a.orbE||Math.abs(A.eR)<a.orbE)&&Math.abs(A.sinPsi)<a.orbPsi,P=h*A.c;P>.12&&(u=!0);let D=P>.12&&(R||this._orbHold>=Ds.orbitHold)||o==="gps"&&R&&this._orbLatch&&P>-.1;L&&D&&(!p||Math.abs(A.eR)<Math.abs(p.eR))&&(p=A,f=T,x=!0)}this._orbHold=u?this._orbHold+s:0;let g=null,_="";for(let w=0;w<2;w++){let T=w?"R":"L",A=c[T].line;A.valid&&(!g||Math.abs(A.dev)<Math.abs(g.dev)*(this._side===_?.6:1))&&(g=A,_=T)}if(!p&&g){let T=this._kind!=="orbit"&&this._side===_&&r.strength>.3?Ds.hyst:1;Math.abs(g.eR)<a.capE*T&&Math.abs(g.sinPsi)<a.capPsi*T&&Math.abs(g.dev)<a.capE*T&&(p=g,f=_)}m>a.inHi&&!x?this._lock=Ds.lockout:this._lock>0&&(this._lock-=s);let M=0;d&&p&&(x?M=1:this._lock<=0&&(M=1-Is(a.inLo,a.inHi,m)));let b=p?x?"orbit":p.kind:this._kind,S=p?f:this._side;p&&r.strength>0&&(b!==this._kind||S!==this._side)&&b==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let y=r.strength;r.strength+=(M-y)*Ps(s,M>y?x?.1:a.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&M===0&&(r.strength=0);let v=h;if(p){let w=a.Ld,T=(x?.3:.6)*w,A=oe(p.eR,-T,T)/(w*w)+2*Ds.zeta*p.sinPsi/w,R=p.kff-(x?oe(A,-.55*Math.abs(p.kff),.55*Math.abs(p.kff)):A),L=e.lockAt(e.v),P=e.steerFor(R)/L;this._cmd=x?oe(P,-1,1):oe(P,-a.trim,a.trim),this._side=f,this._kind=x?"orbit":p.kind,x&&(this._orbPole=p.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!x&&this._kind==="orbit"&&o!=="gps"&&(this._orbLatch=!1),r.strength>0&&(this._kind==="orbit"?v=h+(this._cmd-h)*r.strength:v=oe(h+this._cmd*r.strength,-1,1),t.steer=v,t.analog=!0);let E=x?p:g||(c.L.orbit.valid?c.L.orbit:c.R.orbit.valid?c.R.orbit:null);return r.engaged=r.strength>.5,r.tracking=!!E&&Math.abs(E.dev)<1.5,E?(r.side=x?f:g?_:c.L.orbit.valid?"L":"R",r.kind=E.kind,r.error=E.eTip,r.dev=E.dev):(r.error=0,r.dev=0),v}};var Rc={lineLen:20,lineTol:.45,streakAt:.8,orbitBand:.9,cornerR:2.5,cornerEarn:30},Yu=[.25,.5,.75,.9],Zu=i=>i>=.92?"PERFECT":i>=.78?"GREAT":i>=.55?"GOOD":"OK",Cc=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,s=Rc.cornerR;this.corners=e.def.polygon.map(([r,o])=>{let a=[],l=Math.max(0,Math.floor((r-s-e.minX)/n)),c=Math.min(e.nx-1,Math.ceil((r+s-e.minX)/n)),h=Math.max(0,Math.floor((o-s-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((o+s-e.minZ)/n));for(let d=h;d<=m;d++)for(let p=l;p<=c;p++){let f=e.minX+(p+.5)*n-r,x=e.minZ+(d+.5)*n-o;f*f+x*x<s*s&&e.state[d*e.nx+p]===kn&&a.push(d*e.nx+p)}return{x:r,z:o,cells:a,done:a.length===0,best:1/0}}),this.orb=e.obstacles.map(()=>({ang:0,last:0,on:!1,gap:0,sum2:0,n:0,started:!1})),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.best=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.sum2=0,e.n=0,e.started=!1}_endLine(t,e,n,s){let r=Rc,o=this.stats;if(this._lineD>=(s?r.lineLen*.5:r.lineLen)){let a=this._lineAbs/this._lineD,l=oe(1-a/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,o.lineAccuracy=this._qSum/this._qLen,o.lines++,l>=r.streakAt?(o.streak++,o.streak>o.bestStreak&&(o.bestStreak=o.streak)):o.streak=0,o.multiplier=1+Math.min(o.streak,10)*.1,o.points+=Math.round(40*l*o.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:o.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else s&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let s=this.stats,r=this.field,o=t.vehicle,a=t.implement,l=Rc;s.time+=e;let c=Math.abs(o.v)*e;s.distance+=c,(t.fresh||t.overlap)&&(s.area+=t.fresh,s.overlapArea+=t.overlap,s.efficiency=s.area/(s.area+s.overlapArea||1),s.points+=t.fresh*s.multiplier);let h=a.working;h&&(this._workD+=c);let m=t.assist.sense,d=null;if(h){let f=m.L.line,x=m.R.line;f.valid&&Math.abs(f.dev)<1&&(d=f),x.valid&&Math.abs(x.dev)<1&&(!d||Math.abs(x.dev)<Math.abs(d.dev))&&(d=x)}d?(this._lineD+=c,this._lineAbs+=Math.abs(d.dev)*c,this._lineSigned+=d.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,a.x,a.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,a.x,a.z,!0));let p=r.obstacles;for(let f=0;f<p.length;f++){let x=p[f],u=this.orb[f],g=o.x-x.x,_=o.z-x.z;if(!u.on&&g*g+_*_>1600)continue;let M=m.L.orbit.valid&&m.L.orbit.pole===f?m.L.orbit:m.R.orbit.valid&&m.R.orbit.pole===f?m.R.orbit:null,b=h&&M&&Math.abs(M.dev)<l.orbitBand,S=Math.atan2(_,g);b?(u.on?u.ang+=xi(S-u.last):(u.on=!0,u.ang=0,u.sum2=0,u.n=0,u.started=!1),u.gap=0,u.started&&(u.sum2+=M.dev*M.dev,u.n++),!u.started&&Math.abs(u.ang)>.5&&(u.started=!0,n.push({type:"orbit-start",x:x.x,z:x.z,pole:f})),Math.abs(u.ang)>=2*Math.PI+.5&&this._endOrbit(f,n)):u.on&&(u.gap+=e,u.ang+=xi(S-u.last),u.gap>.5&&this._endOrbit(f,n)),u.last=S}if(this._cornerT-=e,this._cornerT<=0){this._cornerT=.25;let f=a.flatSegments(),x=Math.cos(a.yaw),u=-Math.sin(a.yaw);for(let g of this.corners){if(g.done)continue;let _=a.x-g.x,M=a.z-g.z;if(_*_+M*M>900)continue;if(h)for(let S=0;S<2;S++){let y=S?f[f.length-1].b:f[0].a,v=a.x+y*x,E=a.z+y*u;if(!((v-g.x)*(v-g.x)+(E-g.z)*(E-g.z)>36))for(let w of r.edges){let T=(v-w.x0)*w.dx+(E-w.z0)*w.dz;if(T<-3||T>w.len+3)continue;let A=Math.abs((v-w.x0)*w.nx+(E-w.z0)*w.nz-.1);A<g.best&&(g.best=A)}}let b=0;for(let S=0;S<g.cells.length;S++)r.state[g.cells[S]]===kn&&b++;if(b<=g.cells.length*.02){if(g.done=!0,this._workD<l.cornerEarn)continue;s.corners++;let S=oe(1-(g.best-.15)/1.2,0,1);s.points+=Math.round(100*S*s.multiplier),n.push({type:"corner",x:g.x,z:g.z,quality:S,label:Zu(S)})}}}for(;this._mile<Yu.length&&r.progress>=Yu[this._mile];)n.push({type:"milestone",x:o.x,z:o.z,pct:Math.round(Yu[this._mile]*100)}),this._mile++}finalCorners(t){let e=this.field,n=this.stats;for(let s of this.corners){if(s.done)continue;let r=0;for(let a=0;a<s.cells.length;a++)e.state[s.cells[a]]===kn&&r++;if(s.done=!0,r>s.cells.length*.75||this._workD<Rc.cornerEarn||s.best===1/0)continue;n.corners++;let o=oe(1-(s.best-.15)/1.2,0,1);n.points+=Math.round(100*o*n.multiplier),t.push({type:"corner",x:s.x,z:s.z,quality:o,label:Zu(o)})}}_endOrbit(t,e){let n=this.orb[t],s=this.field.obstacles[t],r=this.stats,o=Math.abs(n.ang)/(2*Math.PI);if(o>=.4&&n.n>0){let a=Math.sqrt(n.sum2/n.n),l=oe(1-a/.45,0,1),c=o>=.97;c&&r.orbits++,r.points+=Math.round(300*l*Math.min(1,o)*r.multiplier),e.push({type:"orbit",x:s.x,z:s.z,pole:t,quality:l,label:c?Zu(l):"ARC",turns:Math.min(1,o),rms:a})}n.on=!1,n.ang=0,n.gap=0,n.started=!1}};var ts=25,Ic=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,s){let r=this.field.obstacles,o=t.def;this._cool>0&&(this._cool-=n);let a=!1,l=0,c=0,h=0,m=t.yaw,d=-Math.sin(m),p=-Math.cos(m),f=o.width*.5,x=o.wheelbase+o.frontOverhang-f,u=Math.min(0,f-o.rearAxleToHitch);for(let b=0;b<r.length;b++){let S=r[b],y=S.x-t.x,v=S.z-t.z;if(y*y+v*v>1600)continue;{let B=oe(y*d+v*p,u,x),Z=t.x+d*B,Q=t.z+p*B,at=Z-S.x,nt=Q-S.z,pt=Math.hypot(at,nt),Lt=S.towerR+f-pt;if(Lt>0&&pt>1e-6){let ot=at/pt,ht=nt/pt;t.x+=ot*Lt,t.z+=ht*Lt;let mt=-(d*ot+p*ht)*t.v,Mt=B*(p*ot-d*ht);Math.abs(Mt)>.5&&(t.yaw+=oe(.3*Lt/Mt,-.02,.02)),mt>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,mt/Math.max(.5,Math.abs(t.v))))),a=!0,l=Math.max(l,mt),c=Z,h=Q}}let E=e.flatSegments(),w=E[0].a,T=E[E.length-1].b,A=e.def.transportWidth*.5;w>-A&&(w=-A),T<A&&(T=A);let R=e.trailed?e.yaw:t.yaw,L=Math.cos(R),P=-Math.sin(R),D,C;if(e.trailed)D=e.x,C=e.z;else{let B=o.rearAxleToHitch+e.def.hitchToWork;D=t.x-d*B,C=t.z-p*B}let I=oe((S.x-D)*L+(S.z-C)*P,w,T),U=D+L*I,k=C+P*I,z=U-S.x,G=k-S.z,X=Math.hypot(z,G),Y=S.towerR+.3-X;if(Y>0&&X>1e-6){let B=z/X,Z=G/X,Q=U-t.x,at=k-t.z,nt=t.yawRate,pt=d*t.v+nt*at,Lt=p*t.v-nt*Q,ot=-(pt*B+Lt*Z),ht=at*B-Q*Z,mt=0;Math.abs(ht)>1.5&&(mt=oe(.6*Y/ht,-.012,.012),t.yaw+=mt);let Mt=Y-mt*ht;t.x+=B*Mt,t.z+=Z*Mt,e.trailed&&(e.x+=B*Y,e.z+=Z*Y),ot>0&&(t.v*=Math.max(0,1-3*n)),a=!0,l=Math.max(l,ot),c=U,h=k}}a&&!this.contact&&this._cool<=0&&l>.3&&(s.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=a;let g=this.field.bounds,_=0,M=0;if(t.x<g.minX-ts?_=g.minX-ts-t.x:t.x>g.maxX+ts&&(_=g.maxX+ts-t.x),t.z<g.minZ-ts?M=g.minZ-ts-t.z:t.z>g.maxZ+ts&&(M=g.maxZ+ts-t.z),_!==0||M!==0){let b=1-Math.exp(-5*n),S=Math.hypot(_,M);t.x+=_*b,t.z+=M*b;let y=-(d*_+p*M)/S*Math.sign(t.v||1);y>0&&(t.v*=Math.max(0,1-Math.min(1,S/4)*5*n*y))}}};var _0=["off","soft","gps"],ab=1.1,Ku=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Gu,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,s){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==s){if(this.n>=this.cap){let a=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(a);c.set(this[l]),this[l]=c}this.cap=a}let o=this.n++;this.at[o]=this.steps,this.thr[o]=t,this.steer[o]=e,this.brake[o]=n,this.flags[o]=s}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},Zo=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:s=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new Yo(e),this.implement=new Ls(n),this.field=new Tc(t),this.assist=new Ac(this.field),this.score=new Cc(this.field),this.collider=new Ic(this.field),this.events=[],this.strokes=[],this.recorder=s?new Ku:null,this.loadScale=oe(n.minPower/e.power*ab,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,o=this.implement,a=this.vehicle,l=Ls.prototype,c=Yo.prototype;o.toggleFold=()=>{r._pendFold=!r._pendFold},o.toggleLower=()=>{r._pendLower=!r._pendLower},o.setFold=h=>{!!h!=!!(o.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},o.setLower=h=>{!!h!=!!(o.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},a.reset=h=>{c.reset.call(a,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},o.reset=h=>{l.reset.call(o,h||a),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Gu){let n=this._c,s=this.implement,r=this.vehicle,o=this.events;n.throttle=Math.fround(oe(+t.throttle||0,-1,1)),n.steer=Math.fround(oe(+t.steer||0,-1,1)),n.brake=Math.fround(oe(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot;let a=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(a?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,_0.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),a&&Ls.prototype.toggleFold.call(s),l&&Ls.prototype.toggleLower.call(s),this.assist.step(n,r,s,e),r.step(n,s.load*this.loadScale,e),this.collider.step(r,s,e,o),s.step(r,n,e,o);let c=0,h=0,m=s.strokes();if(m.length){let p=s._cutSegs,f=p[0].a,x=p[p.length-1].b,u=this.field.passEdges;for(let g=0;g<m.length;g++){let _=m[g],M=this.field.paint(_);c+=M.fresh,h+=M.overlap,_.a===f&&(_.s0===0&&u.add(_.passId,0,_.l0.x,_.l0.z,0,!0),u.add(_.passId,0,_.l1.x,_.l1.z,_.s1,!1)),_.b===x&&(_.s0===0&&u.add(_.passId,1,_.r0.x,_.r0.z,0,!0),u.add(_.passId,1,_.r1.x,_.r1.z,_.s1,!1)),this.strokes.push(_)}}let d=this._ctx;if(d.fresh=c,d.overlap=h,!this.finished){this.score.step(d,e,o);for(let p=o.length-1;p>=0&&o[p].type==="bump"&&!o[p]._n;p--)o[p]._n=1,this.score.stats.bumps++;if(this.field.progress>=.995&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let p=this.field.remainingArea;this.score.finalCorners(o);let f=this.field.finishSlivers();for(let x=0;x<f.length;x++)f[x].def=this.implementDef,this.strokes.push(f[x]);this.score.stats.area+=p,this.finished=!0,o.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:p})}}this.time+=e,this.stepCount++}makeReplay(){return new Ju(this)}},Ju=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new Zo({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,s=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,o=e.flags[r],a=e.at[r]===this._i;s.throttle=e.thr[r],s.steer=e.steer[r],s.brake=e.brake[r],s.boost=!!(o&1),s.fold=!!(o&2),s.lower=!!(o&4),s.analog=!!(o&8),s.pilot=!!(o&64),n.assist.mode=_0[o>>4&3],n.step(s,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var nn=i=>(i%=Fi,i<0?i+Fi:i);function lb(i,t,e){let n=Math.sin(t),s=Math.sin(e),r=Math.cos(t),o=Math.cos(e),a=Math.cos(t-e),l=[],c=2+i*i-2*a+2*i*(n-s);if(c>=0){let m=Math.atan2(o-r,i+n-s);l.push(["L",nn(-t+m),"S",Math.sqrt(c),"L",nn(e-m)])}if(c=2+i*i-2*a+2*i*(s-n),c>=0){let m=Math.atan2(r-o,i-n+s);l.push(["R",nn(t-m),"S",Math.sqrt(c),"R",nn(-e+m)])}if(c=-2+i*i+2*a+2*i*(n+s),c>=0){let m=Math.sqrt(c),d=Math.atan2(-r-o,i+n+s)-Math.atan2(-2,m);l.push(["L",nn(-t+d),"S",m,"R",nn(-nn(e)+d)])}if(c=i*i-2+2*a-2*i*(n+s),c>=0){let m=Math.sqrt(c),d=Math.atan2(r+o,i-n-s)-Math.atan2(2,m);l.push(["R",nn(t-d),"S",m,"L",nn(e-d)])}let h=(6-i*i+2*a+2*i*(n-s))/8;if(Math.abs(h)<=1){let m=nn(Fi-Math.acos(h)),d=nn(t-Math.atan2(r-o,i-n+s)+m/2);l.push(["R",d,"L",m,"R",nn(t-e-d+m)])}if(h=(6-i*i+2*a+2*i*(s-n))/8,Math.abs(h)<=1){let m=nn(Fi-Math.acos(h)),d=nn(-t-Math.atan2(r-o,i+n-s)+m/2);l.push(["L",d,"R",m,"L",nn(nn(e)-t-d+m)])}return l}var Pc=class i{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,s=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),o=-Math.sin(this.yaw),a=this.x+t*e*r,l=this.z+t*e*o;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:a,cz:l,phi0:Math.atan2(this.z-l,this.x-a),work:s}),this.yaw-=t*n,this.x=a-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,s,r){let o=this.x,a=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,m=n+Math.PI/2,d=c-o,p=h-a,f=Math.hypot(d,p),x=Math.atan2(p,d),u=lb(f/s,nn(l-x),nn(m-x)),g=null,_=1/0;for(let M of u){let b=new i(this.x,this.z,this.yaw),S=0;for(let v=0;v<6;v+=2){let E=M[v],w=M[v+1];S+=w*s,E==="S"?b.line(w*s):b.arc(E==="R"?1:-1,s,w)}if(Math.hypot(b.x-t,b.z-e)>.05||Math.abs(xi(b.yaw-n))>.01)continue;let y=S+(r?r(b.prims):0);y<_&&(_=y,g=b)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=_,!0}};function cb(i,t,e){if(i.dir===0)e.x=i.x0-Math.sin(i.yaw0)*t,e.z=i.z0-Math.cos(i.yaw0)*t;else{let n=i.phi0+i.dir*t/i.r;e.x=i.cx+i.r*Math.cos(n),e.z=i.cz+i.r*Math.sin(n)}return e}function Lc(i,t={}){return new ju(i,t)}var ju=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,s=t.implement,r=n.def,o=s.def;this.half=o.width/2,this.h=r.rearAxleToHitch,this.d=o.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*o.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),s=this._tmp,r=0;for(let o of t)for(let a=0;a<=o.len;a+=1.5){cb(o,a,s);for(let l of e)Math.hypot(s.x-l.x,s.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,s){let r=this.sim.fieldDef.polygon,o=1/0,a=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],m=r[(c+1)%r.length],d=s?h[0]:h[1],p=s?m[0]:m[1],f=s?h[1]:h[0],x=s?m[1]:m[0];if(d<=l&&p>=l||p<=l&&d>=l)if(Math.abs(p-d)<1e-9)o=Math.min(o,f,x),a=Math.max(a,f,x);else{let u=f+(l-d)/(p-d)*(x-f);o=Math.min(o,u),a=Math.max(a,u)}}return[o,a]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,s=t.vehicle,r=this.half*2,o=.15,a=r-.12,l=n.maxX-n.minX+2*o-r,c=l<=0?1:Math.ceil(l/a-1e-6)+1,h=a,m=[];for(let _=0;_<c;_++)m.push(c>1?Math.min(n.minX-o+this.half+_*h,n.maxX+o-this.half):(n.minX+n.maxX)/2);Math.abs(s.x-m[c-1])<Math.abs(s.x-m[0])&&m.reverse();let d=s.z>(n.minZ+n.maxZ)/2,p=Math.max(this.Rslow,Math.min(h/2,s.minRadius(this.vWork)*1.3)),f=t.implement.trailed?10:this.slowSteer?9:5,x=new Pc(s.x,s.z,s.yaw),u=new Set,g=_=>_.keepR-.1;for(let _=0;_<c;_++){let M=m[_],[b,S]=this.spanAt(M,M-this.half,M+this.half,!0),y=d?-1:1,v=d?0:Math.PI,E=(d?S:b)-y*(this.D+1.2),w=(d?b:S)+y*(this.D+1),T=(x.z-E)*y,A=Math.abs(x.x-M),R=E;_===0&&A<2&&Math.abs(xi(x.yaw-v))<.2&&T>-40&&(x.z-(d?S:b))*y<this.D-.3?(R=x.z,x.x=M,x.yaw=v):(x.dubinsTo(M,E-y*f,v,p,P=>this.avoidCost(P))||(x.x=M,x.z=E-y*f,x.yaw=v),x.line(f)),this.buildLane(x,M,R,w,y,u,g),d=!d}return x.prims}buildLane(t,e,n,s,r,o,a){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,m=0,d=(s-n)*r,p=l.map((f,x)=>({o:f,k:x,tp:(f.z-n)*r,yp:(f.x-e)*h})).sort((f,x)=>f.tp-x.tp);for(let f of p){let x=f.o,u=this.orbitRadius(a(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),_=u>=g;if(_||(u=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(f.yp)<Math.min(u,this.half+x.keepR-.05))||f.tp<0||f.tp>d)continue;let b=Math.abs(f.yp),S=f.yp<=0?1:-1,y=this.Rfillet;if(_)for(;y>this.Rslow+.5;y-=.5){let D=u+1,C=Math.sqrt(Math.max(0,(D+y)*(D+y)-(b+y)*(b+y)));if(Math.hypot(this.half+.3,C)<Math.hypot(u+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let v=D=>D+y-Math.hypot(y+this.half,this.D),E=_?oe(x.towerR+1-v(u),0,2):0,w=u+E,T=Math.sqrt(Math.max(0,(w+y)*(w+y)-(b+y)*(b+y))),A=Math.atan2(T,b+y);if(f.tp-T<m+.5||f.tp+T>d-.5)continue;let R=o.has(f.k)?0:1;o.add(f.k);let L=2*A+R*Fi;t.line(f.tp-T-m,!0);let P=t.prims.length;if(t.arc(S,y,A,!0),E>.05&&R){let D=Math.min(.2,L*.1),C=Math.min(A,8/w);t.arc(-S,w,D,!0),t.x+=(t.x-x.x)*(u/w-1),t.z+=(t.z-x.z)*(u/w-1),t.arc(-S,u,L-D-C,!0),t.x+=(t.x-x.x)*(w/u-1),t.z+=(t.z-x.z)*(w/u-1),t.arc(-S,w,C,!0)}else t.arc(-S,w,L,!0);t.arc(S,y,A,!0),this.slowSteer&&(t.prims[P].vmax=5.5,t.prims[P+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),m=f.tp+T}t.line(d-m,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let s=e.remainingPatches().filter(p=>!this.skip.some(f=>Math.hypot(f.x-p.x,f.z-p.z)<2.5));if(!s.length)return null;let r=s[0],o=this.half*2,a=e.cell,l=p=>p.keepR-.1+this.half,c=[],h=p=>{let f=p?r.minX:r.minZ,x=p?r.maxX:r.maxZ,u=(f+x)/2,g=x-f<=o-.6?[u,x-this.half+.3,f+this.half-.3]:[f+this.half-.3,x-this.half+.3];for(let _ of e.obstacles){let M=p?_.x:_.z;g.push(M+l(_),M-l(_))}for(let _ of g)this.tried.some(M=>M.axisZ===p&&Math.abs(M.u-_)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:p,u:_})};h(!0),h(!1);let m=null;for(let p of c){let f=0,x=1/0,u=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/a)),_=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/a)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/a)),b=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/a));for(let E=M;E<=b;E++)for(let w=g;w<=_;w++){if(e.state[E*e.nx+w]!==1)continue;let T=e.minX+(w+.5)*a,A=e.minZ+(E+.5)*a,R=p.axisZ?T:A,L=p.axisZ?A:T;Math.abs(R-p.u)>this.half-.1||(f++,L<x&&(x=L),L>u&&(u=L))}if(!f)continue;let S=!0,y=this.D+this.lowerLead+1,v=this.D+2.5;for(let E of e.obstacles){let w=Math.abs((p.axisZ?E.x:E.z)-p.u),T=p.axisZ?E.z:E.x;w<this.half+E.towerR+.7&&T>x-y-3&&T<u+y+3&&(S=!1)}S&&(!m||f>m.n)&&(m={...p,n:f,a0:x,a1:u,lead:y,tail:v})}if(this._target={x:r.x,z:r.z,area:r.area},!m)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let d=null;for(let p of[1,-1]){let f=new Pc(n.x,n.z,n.yaw),x=m.axisZ?p>0?Math.PI:0:p>0?-Math.PI/2:Math.PI/2,u=p>0?m.a0-m.lead:m.a1+m.lead,g=m.a1-m.a0+m.lead+m.tail,_=m.axisZ?m.u:u,M=m.axisZ?u:m.u;if(!f.dubinsTo(_,M,x,this.Rslow*1.15,S=>this.avoidCost(S)))continue;let b=f.cost;f.line(this.lowerLead,!1),f.line(g-this.lowerLead,!0),(!d||b<d.cost)&&(d={prims:f.prims,cost:b})}return d?(this.cleanups++,this.tried.push({axisZ:m.axisZ,u:m.u,x:r.x,z:r.z}),d.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,s=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!s.unfolded)return s.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return s.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let o=this.route[this.idx],a=o?this.measure(o):null;for(;o&&this.s>=o.len;)this.idx++,this.s=0,o=this.route[this.idx],a=o?this.measure(o):null;if(!o){if(this._target){let b=this._target,S=e.field.remainingPatches().find(y=>Math.hypot(y.x-b.x,y.z-b.z)<2.5);this._target=null}let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=o.dir===0?0:o.dir/o.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,b=n.def.steerRate/(1+l/15*(l/15)),S=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/b;o.len-this.s<l*S&&(c=M)}let m=this.Ld+Math.max(0,l-6)*.25,d=c-oe(a.eR,-.6*m,.6*m)/(m*m)-2*a.sinPsi/m;r.steer=oe(n.steerFor(d)/n.lockAt(n.v),-1,1);let p=this.vWork,f=0,x=this.idx,u=this.s,g=3+l*l/6;for(;x<this.route.length&&f<g;){let M=this.route[x];M.dir!==0&&(p=Math.min(p,this.speedFor(M.r))),M.vmax&&(p=Math.min(p,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(p=Math.min(p,M.vEntry)),f+=M.len-u,u=0,x++}(Math.abs(a.eR)>2.5||Math.abs(a.sinPsi)>.5)&&(p=Math.min(p,5)),r.throttle=oe(p/this.vWork,0,1),r.brake=l>p+.4?oe((l-p-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let _=o.work;if(!_){let M=o.len-this.s,b=this.idx+1,S=l*s.def.lowerTime*1.3+1.5;for(;b<this.route.length&&!this.route[b].work&&M<S;)M+=this.route[b].len,b++;b<this.route.length&&this.route[b].work&&M<S&&(_=!0)}return!!s.targetLower!==_&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),s=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let o=-Math.sin(t.yaw0),a=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,m=e.z-t.z0;this.s=h*o+m*a,n.eR=h*l+m*c,n.sinPsi=s*l+r*c}else{let o=e.x-t.cx,a=e.z-t.cz,l=Math.hypot(o,a)||1e-6,c=t.dir*(Math.atan2(a,o)-t.phi0),h=this.s/t.r;c=h+xi(c-h),c<-1&&(c+=Fi),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(s*o+r*a)/l}return n}};var es=16,ns=8;function hb(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function y0(i=256){let t=hb(1337),e=f=>{let x=new Float32Array(f*f);for(let u=0;u<x.length;u++)x[u]=t();return{g:x,freq:f}},n=(f,x,u)=>{let g=f.freq,_=x*g,M=u*g,b=Math.floor(_),S=Math.floor(M),y=_-b,v=M-S,E=y*y*(3-2*y),w=v*v*(3-2*v),T=(b%g+g)%g,A=(S%g+g)%g,R=(T+1)%g,L=(A+1)%g,P=f.g[A*g+T],D=f.g[A*g+R],C=f.g[L*g+T],I=f.g[L*g+R];return(P+(D-P)*E)*(1-w)+(C+(I-C)*E)*w},s=[4,8,16,32].map(e),r=[24,48,96].map(e),o=[64,128].map(e),a=(f,x,u)=>{let g=0,_=.5,M=0;for(let b of f)g+=n(b,x,u)*_,M+=_,_*=.5;return g/M},l=new Float32Array(i*i),c=new Float32Array(i*i),h=new Float32Array(i*i);for(let f=0;f<i;f++)for(let x=0;x<i;x++){let u=(x+.5)/i,g=(f+.5)/i,_=f*i+x,M=a(r,u,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[_]=M,c[_]=a(s,u,g),h[_]=a(o,u,g)}let m=f=>{let x=1e9,u=-1e9;for(let g of f)x=Math.min(x,g),u=Math.max(u,g);for(let g=0;g<f.length;g++)f[g]=(f[g]-x)/(u-x)};m(l),m(c),m(h);let d=new Uint8Array(i*i*4);for(let f=0;f<i;f++)for(let x=0;x<i;x++){let u=f*i+x,g=f*i+(x+i-1)%i,_=f*i+(x+1)%i,M=(f+i-1)%i*i+x,b=(f+1)%i*i+x;d[u*4]=Math.max(0,Math.min(255,127.5+(l[_]-l[g])*420)),d[u*4+1]=Math.max(0,Math.min(255,127.5+(l[b]-l[M])*420)),d[u*4+2]=c[u]*255,d[u*4+3]=(.6*h[u]+.4*l[u])*255}let p=new dn(d,i,i,je,Be);return p.wrapS=p.wrapT=Gi,p.minFilter=Tn,p.magFilter=Le,p.generateMipmaps=!0,p.anisotropy=4,p.colorSpace=Rn,p.needsUpdate=!0,p}function ub(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l>0?((i-e)*o+(t-n)*a)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(i-e-o*c,t-n-a*c)}function db(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var Qu=4,fb=4,td=8;function b0(i,t,e=5){let n=Math.ceil(t.sizeX*e),s=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*s*4),o=i.polygon,a=i.obstacles??[];for(let c=0;c<s;c++)for(let h=0;h<n;h++){let m=t.minX+(h+.5)/n*t.sizeX,d=t.minZ+(c+.5)/s*t.sizeZ,p=(c*n+h)*4,f=1e9;for(let M=0,b=o.length-1;M<o.length;b=M++)f=Math.min(f,ub(m,d,o[b][0],o[b][1],o[M][0],o[M][1]));let x=db(o,m,d),u=-1e9,g=0,_=1e9;for(let M of a){let b=(M.pad??0)-Math.max(Math.abs(m-M.x),Math.abs(d-M.z));b>u&&(u=b,g=M.bushy?1:0),_=Math.min(_,Math.hypot(m-M.x,d-M.z))}r[p]=x?Math.max(1,Math.min(255,f/Qu*255)):0,r[p+1]=Math.max(0,Math.min(255,(.5+u/fb)*255)),r[p+2]=g*255,r[p+3]=Math.min(255,_/td*255)}let l=new dn(r,n,s,je,Be);return l.minFilter=Tn,l.magFilter=Le,l.generateMipmaps=!0,l.wrapS=l.wrapT=hn,l.colorSpace=Rn,l.needsUpdate=!0,l}function M0(i,t=2){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let[o,a]of i.polygon)e=Math.min(e,o),s=Math.max(s,o),n=Math.min(n,a),r=Math.max(r,a);return e-=t,n-=t,s+=t,r+=t,{minX:e,minZ:n,maxX:s,maxZ:r,sizeX:s-e,sizeZ:r-n}}var Pr=i=>{let t=new kt(i);return new H(t.r,t.g,t.b)},ed={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function S0(){let i=t=>Array.from({length:t},()=>new re);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new re},uMapPx:{value:new Rt},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:i(es)},uImplB:{value:i(es)},uHi:{value:i(ns)},uCropP:{value:new re(.5,1,0,0)},uCropGrid:{value:new re(0,0,100,50)},uCrop3D:{value:new H},uCropShape:{value:new re(1,1,.3,.05)},uCropFarA:{value:new H},uCropFarB:{value:new H},uCropUnder:{value:new H},uCropTop:{value:new H},uCropBase:{value:new H},uTune:{value:new re(1.25,1,1,1)},uTune2:{value:new re(.13,2.4,1,1)}}}var Lr=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${ns}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var Ko=10,Dc=6,nd={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},Nc=class{constructor(t,e,n,s,r=4096){this.renderer=t,this.bounds=e,this.uniforms=s,this.capacity=r;let o=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,o/e.sizeX,o/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let a=this.rt=new bn(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:je,type:Be,minFilter:Tn,magFilter:Le,generateMipmaps:!0,colorSpace:Rn});this.mask=a.textures[0],this.data=a.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Un,this.data.minFilter=this.data.magFilter=Ee,this.data.generateMipmaps=!1,this.data.name="surface.data",s.uMask.value=this.mask,s.uData.value=this.data,s.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),s.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*Dc*Ko),this.n=0;let l=this.ib=new Wi(this.buf,Ko);l.setUsage(Di);let c=this.geo=new Se;c.setAttribute("aPos",new Sn(l,2,0)),c.setAttribute("aU",new Sn(l,1,2)),c.setAttribute("aAcross",new Sn(l,2,3)),c.setAttribute("aExt",new Sn(l,2,5)),c.setAttribute("aMeta",new Sn(l,3,7)),this.mat=new Es({glslVersion:Er,depthTest:!1,depthWrite:!1,side:Me,blending:Ii,uniforms:{uMap:s.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new xe(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new ys,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Ts(-1,1,1,-1,0,1),this.fillMat=new Es({glslVersion:Er,depthTest:!1,depthWrite:!1,blending:Al,blendEquation:Pi,blendSrc:No,blendDst:Do,blendSrcAlpha:No,blendDstAlpha:Do,uniforms:{uState:{value:null},uRect:{value:new re},uMap:s.uMap,uGen:{value:new re},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new xe(new Ci(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new kt,this._setSlot(0,nd,0),this.clear()}_setSlot(t,e,n){let s=new kt(e.tint??nd.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(s.r,s.g,s.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",s=this.slots.get(n);if(s===void 0){s=this.nSlots<es?this.nSlots++:es-1,this.slots.set(n,s);let r=t?.kind;this._setSlot(s,t?.furrow??nd,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=s}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,s=t.r0,r=t.l1,o=t.r1,a=t.a??-.5*Math.hypot(s.x-n.x,s.z-n.z),l=t.b??-a,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,m=s.x-n.x,d=s.z-n.z,p=o.x-r.x,f=o.z-r.z,x=Math.hypot(m,d)||1,u=Math.hypot(p,f)||1;m/=x,d/=x,p/=u,f/=u;let g=this.buf,_=this.n*Dc*Ko,M=(A,R,L,P,D)=>{g[_]=A,g[_+1]=R,g[_+2]=L,g[_+3]=P,g[_+4]=D,g[_+5]=a,g[_+6]=l,g[_+7]=e,g[_+8]=c,g[_+9]=h,_+=Ko},b=s.x-n.x,S=s.z-n.z,y=o.x-r.x,v=o.z-r.z,E=b*v-S*y,w=-1,T=-1;if(Math.abs(E)>1e-12){let A=r.x-n.x,R=r.z-n.z;w=(A*v-R*y)/E,T=(A*S-R*b)/E}if(w>0&&w<1&&T>0&&T<1){let A=n.x+b*w,R=n.z+S*w,L=a+(l-a)*(w+T)*.5,P=(m+p)*.5,D=(d+f)*.5,C=.15;M(n.x,n.z,a,m,d),M(r.x,r.z,a,p,f),M(A+P*C,R+D*C,L+C,P,D),M(s.x,s.z,l,m,d),M(o.x,o.z,l,p,f),M(A-P*C,R-D*C,L-C,P,D)}else M(n.x,n.z,a,m,d),M(s.x,s.z,l,m,d),M(r.x,r.z,a,p,f),M(s.x,s.z,l,m,d),M(o.x,o.z,l,p,f),M(r.x,r.z,a,p,f);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),s=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=s,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*Dc*Ko;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*Dc),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,s,r,o,a=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new dn(new Uint8Array(e*n),e,n,ji,Be),this.stateTex.minFilter=this.stateTex.magFilter=Ee,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(s,r,1/(e*o),1/(n*o)),c.uGen.value.set(a,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),s=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||s<0||n>=this.w||s>=this.h)return null;let r=new Uint8Array(4),o=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,o,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:o[0],angle:o[1],time:o[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var pb=`
varying vec3 vFsWorld;
${Lr}
uniform vec4 uImplA[${es}]; uniform vec4 uImplB[${es}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,mb=`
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
    float vd = fC.r * ${Qu.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${td.toFixed(1)};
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
  for (int i = 0; i < ${ns}; i++) {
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
`;function w0(i,t){let e=new vr(i.polygon.map(([c,h])=>new Rt(c,h))),n=new Eo(e),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getX(c),m=s.getY(c);s.setXYZ(c,h,0,m)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let o=n.index;if(o){let c=o.getX(0),h=o.getX(1),m=o.getX(2);if((s.getZ(h)-s.getZ(c))*(s.getX(m)-s.getX(c))-(s.getX(h)-s.getX(c))*(s.getZ(m)-s.getZ(c))<0)for(let p=0;p<o.count;p+=3){let f=o.getX(p+1);o.setX(p+1,o.getX(p+2)),o.setX(p+2,f)}}n.computeBoundingSphere(),n.computeBoundingBox();let a=new qi({color:16777215,roughness:1,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+pb).replace("#include <map_fragment>",mb).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},a.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new xe(n,a);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),a.dispose()}}}function E0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gb(i,t=7){let e=E0(t),n=[],s=[],r=[];for(let a=0;a<i;a++){let l=(a+.2+.6*e())/i*Math.PI*2,c=i>1?.2+.3*e():0,h=Math.cos(l)*c,m=Math.sin(l)*c,d=e()*Math.PI*2,p=Math.cos(d),f=Math.sin(d),x=d+1.2+e()*.8,u=Math.cos(x),g=Math.sin(x),_=.68+.32*e(),M=.16+.26*e(),b=.07,S=.1+.05*e(),y=n.length/3,v=.8+.4*e(),E=(w,T,A,R)=>{n.push(h+p*w+u*A*R,T,m+f*w+g*A*R),r.push(v,1,0)};E(0,0,-1,b),E(0,0,1,b),E(M,_,-1,S),E(M,_,1,S),s.push(y,y+1,y+2,y+1,y+3,y+2)}let o=new Se;return o.setAttribute("position",new jt(n,3)),o.setIndex(s),o.setAttribute("normal",new jt(r,3)),o}var xb=`
attribute vec2 iPos; attribute vec4 iRnd;
${Lr}
varying vec3 vCropCol;
`,vb=`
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
  for (int i = 0; i < ${ns}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`;function T0(i,{spacing:t,grid:e,blades:n}){let s=Math.round(e/t),r=s*t,o=s*s,a=E0(99),l=new Fn,c=gb(n);l.setAttribute("position",c.attributes.position),l.setAttribute("normal",c.attributes.normal),l.setIndex(c.index);let h=new Float32Array(o*2),m=new Float32Array(o*4);for(let f=0,x=0;f<s;f++)for(let u=0;u<s;u++,x++)h[x*2]=(u+.5+(a()-.5)*.22)*t,h[x*2+1]=(f+.5+(a()-.5)*.7)*t,m[x*4]=a(),m[x*4+1]=a(),m[x*4+2]=a(),m[x*4+3]=a();l.setAttribute("iPos",new wn(h,2)),l.setAttribute("iRnd",new wn(m,4)),l.instanceCount=o;let d=new Ze({color:16777215,side:Me});d.onBeforeCompile=f=>{Object.assign(f.uniforms,i),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
`+xb).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",vb),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},d.customProgramCacheKey=()=>"fauramin-crop-v1";let p=new xe(l,d);return p.frustumCulled=!1,p.receiveShadow=!0,p.castShadow=!1,p.name="surface.crop",p.matrixAutoUpdate=!1,{mesh:p,G:r,radius:r/2,count:o,tris:o*n*2,dispose(){l.dispose(),c.dispose(),d.dispose()}}}function id(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fc(i,t,{depth:e=!1,grow:n=.3,tuft:s=!1,leaf:r=!1}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
`+Lr),e?o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+a):o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${s?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${s||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(s||r)&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},i.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+s+r,i}function A0(i,t,e){let n=new ze;n.name="surface.pads";let s=id(4242),r=i.obstacles??[],o=[],a=[];for(let d of r){if(!d.bushy||!d.pad)continue;let p=e==="low"?.95:.72,f=Math.ceil(d.pad*2/p);for(let x=0;x<f;x++)for(let u=0;u<f;u++){let g=d.x-d.pad+(u+.5+(s()-.5)*.7)*p,_=d.z-d.pad+(x+.5+(s()-.5)*.7)*p,M=Math.hypot(g-d.x,_-d.z),b=(.5+.3*s())*(e==="low"?1.2:1);M<(d.towerR??1.5)+b*.55||a.push({x:g,z:_,rad:b,sy:.85+.6*s(),rot:s()*6.283,tone:s(),lift:.25+.3*s()})}}let l=0,c=0;if(a.length){let d=new ws(1,2),p=d.attributes.position,f=id(5),x=new Map;for(let z=0;z<p.count;z++){let G=p.getX(z).toFixed(3)+p.getY(z).toFixed(3)+p.getZ(z).toFixed(3),X=x.get(G);X===void 0&&(X=.86+.28*f(),x.set(G,X)),p.setXYZ(z,p.getX(z)*X,p.getY(z)*X,p.getZ(z)*X)}for(let z=0;z<p.count;z++){let G=Math.hypot(p.getX(z),p.getY(z),p.getZ(z));d.attributes.normal.setXYZ(z,p.getX(z)/G,p.getY(z)/G,p.getZ(z)/G)}let u=Fc(new Ze({color:16777215,side:Me}),t),g=new fn(d,u,a.length),_=new Xt,M=new qe,b=new Mn,S=new kt,y=new H,v=new H;a.forEach((z,G)=>{b.set((s()-.5)*.6,z.rot,(s()-.5)*.6),M.setFromEuler(b),y.set(z.rad,z.rad*z.sy,z.rad),v.set(z.x,z.rad*z.sy*z.lift+.12,z.z),_.compose(v,M,y),g.setMatrixAt(G,_),S.setRGB(.022+.02*z.tone,.075+.05*z.tone,.012+.01*z.tone),g.setColorAt(G,S),z.q=M.clone(),z.cy=v.y}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,g.name="surface.bushes",g.customDepthMaterial=Fc(new yr({depthPacking:yu,side:Me}),t,{depth:!0}),n.add(g),l=a.length,o.push(d,u,g.customDepthMaterial,g);let E=e==="low"?26:60,w=[],T=[],A=id(77);for(let z=0;z<4;z++){let G=z/4*Math.PI*2+A(),X=Math.cos(G),Y=Math.sin(G),B=w.length/3,Z=.8+.4*A(),Q=.35+.5*A(),at=.26;w.push(0,0,0,X*Z*.5-Y*at,Q*.6,Y*Z*.5+X*at,X*Z*.5+Y*at,Q*.6,Y*Z*.5-X*at,X*Z,Q,Y*Z),T.push(B,B+1,B+2,B+1,B+3,B+2)}let R=new Se;R.setAttribute("position",new jt(w,3)),R.setIndex(T),R.computeVertexNormals();let L=Fc(new Ze({color:16777215,side:Me}),t,{leaf:!0}),P=new fn(R,L,a.length*E),D=new H,C=new H(0,1,0),I=new qe,U=new qe,k=0;for(let z of a)for(let G=0;G<E;G++){let X=A()*1.25-.25,Y=A()*Math.PI*2,B=Math.sqrt(Math.max(0,1-X*X));D.set(B*Math.cos(Y),X,B*Math.sin(Y)),v.set(D.x*z.rad,D.y*z.rad*z.sy,D.z*z.rad).multiplyScalar(.97).applyQuaternion(z.q),v.x+=z.x,v.y+=z.cy,v.z+=z.z,v.y<.03&&(v.y=.03),D.applyQuaternion(z.q),D.y+=.9,D.normalize(),I.setFromUnitVectors(C,D),U.setFromAxisAngle(C,A()*6.283),I.multiply(U);let Z=.15+.12*A();y.set(Z,Z,Z),_.compose(v,I,y),P.setMatrixAt(k,_);let Q=A(),at=A()<.22?1:0;S.setRGB(.05+.06*Q+.07*at,.15+.15*Q+.13*at,.024+.014*Q+.02*at),P.setColorAt(k++,S)}P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0,P.receiveShadow=!0,P.frustumCulled=!1,P.name="surface.leaves",n.add(P),c=k,o.push(R,L,P)}let h=[];for(let d of r){if(d.bushy||!d.pad)continue;let p=e==="low"?.5:.3,f=Math.ceil(d.pad*2/p);for(let x=0;x<f;x++)for(let u=0;u<f;u++){let g=d.x-d.pad+(u+s())*p,_=d.z-d.pad+(x+s())*p;Math.hypot(g-d.x,_-d.z)<(d.towerR??1.5)+1||h.push({x:g,z:_,s:.22+.2*s(),h:.16+.2*s(),rot:s()*6.283,tone:s()})}}let m=0;if(h.length){let d=new po(1,1,5,1,!0);d.translate(0,.5,0),d.rotateX(Math.PI),d.translate(0,1,0);let p=Fc(new Ze({color:16777215,side:Me}),t,{grow:.05,tuft:!0}),f=new fn(d,p,h.length),x=new Xt,u=new qe,g=new Mn,_=new kt,M=new H,b=new H;h.forEach((S,y)=>{g.set(0,S.rot,0),u.setFromEuler(g),M.set(S.s,S.h,S.s),b.set(S.x,0,S.z),x.compose(b,u,M),f.setMatrixAt(y,x),_.setRGB(.1+.09*S.tone,.36+.16*S.tone,.03+.03*S.tone),f.setColorAt(y,_)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0,f.receiveShadow=!0,f.frustumCulled=!1,f.name="surface.padgrass",n.add(f),m=h.length,o.push(d,p,f)}return{group:n,bushCount:l,leafCount:c,tuftCount:m,dispose(){for(let d of o)d.dispose?.()}}}var R0={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,coverPpm:6},low:{ppm:8,cropSpacing:.6,cropGrid:90,blades:6,coverPpm:4}};function C0({renderer:i,scene:t,fieldSim:e=null,fieldDef:n,quality:s="high"}){let r=R0[s]??R0.high,o=S0(),a=M0(n,2),l=y0(256),c=b0(n,a,r.coverPpm);o.uNoise.value=l,o.uCover.value=c;let h=new Nc(i,a,r.ppm,o),m=ed[n.crop]??ed.wheat,d=n.cropAngle??0,p=Math.cos(d),f=Math.sin(d);o.uCropP.value.set(m.row,p,f,1),o.uCropShape.value.set(m.height,m.size*r.cropSpacing/.37,m.lean,m.wind),o.uCropFarA.value.copy(Pr(m.farA)),o.uCropFarB.value.copy(Pr(m.farB)),o.uCropUnder.value.copy(Pr(m.under)),o.uCropTop.value.copy(Pr(m.top)),o.uCropBase.value.copy(Pr(m.base)),o.uTune2.value.x=m.rowContrast;let x=Math.max(1.2,...(n.obstacles??[]).map(w=>w.towerR??1.5));o.uTune2.value.y=x+.9;let u=new ze;u.name="surface";let g=w0(n,o);u.add(g.mesh);let _=r.cropSpacing;o.uCropP.value.x=_;let M=T0(o,{spacing:_,grid:r.cropGrid,blades:r.blades});u.add(M.mesh),o.uCropGrid.value.set(0,0,M.G,M.radius),o.uCrop3D.value.set(0,0,M.radius);let b=A0(n,o,s);u.add(b.group),t.add(u);let S=new H,y=new H,v=0,E={group:u,map:h,quality:s,paint(w){h.add(w)},paintMany(w,{dry:T=!1}={}){let A=T?-1e3:h.time;for(let R=0;R<w.length;R++)h.add(w[R],A)},update({dt:w=0,time:T=0,camera:A,focus:R}={}){v++,h.time=T,o.uTime.value=T,h.flush(!0);let L=performance.now()*.001;o.uWind.value=L%3600,o.uPulse.value=.5+.5*Math.sin(L*5.2);let P=R?.x??0,D=R?.z??0;if(A){A.getWorldPosition(y),A.getWorldDirection(S);let C=Math.hypot(S.x,S.z),U=M.radius*.6;S.y<-.001&&C>.001?U=Math.min(U,Math.max(0,y.y)*C/-S.y):C<=.001&&(U=0),P=y.x+(C>.001?S.x/C:0)*U,D=y.z+(C>.001?S.z/C:0)*U}o.uCrop3D.value.set(P,D,M.radius),o.uCropGrid.value.x=p*P+f*D,o.uCropGrid.value.y=-f*P+p*D},reset(){h.clear(),E.setHighlight(null)},syncFromSim(){let w=e;w?.state&&h.fillFromGrid(w.state,w.nx,w.nz,w.minX,w.minZ,w.cell??.25,Math.atan2(f,p))},fillAll(){h.fillAll(Math.atan2(f,p))},setHighlight(w){let T=o.uHi.value;for(let A=0;A<ns;A++){let R=w?.[A];R?T[A].set(R.x,R.z,Math.min(7,Math.max(1.6,Math.sqrt((R.area??1)/Math.PI)*1.5+1.3)),0):T[A].set(0,0,0,0)}},tune(w={}){let T=o.uTune.value,A=o.uTune2.value;w.soilGain!==void 0&&(T.x=w.soilGain),w.cropGain!==void 0&&(T.y=w.cropGain),w.wet!==void 0&&(T.z=w.wet),w.relief!==void 0&&(T.w=w.relief),w.rowContrast!==void 0&&(A.x=w.rowContrast),w.grassGain!==void 0&&(A.z=w.grassGain),w.crop3D!==void 0&&(o.uCropP.value.w=w.crop3D?1:0,M.mesh.visible=!!w.crop3D)},stats(){return{quality:s,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.tris,cropRadius:M.radius,bushInstances:b.bushCount,leafInstances:b.leafCount,padTufts:b.tuftCount}},sampleDebug(w,T){try{return h.sample(w,T)}catch{return null}},dispose(){t.remove(u),g.dispose(),M.dispose(),b.dispose(),h.dispose(),l.dispose(),c.dispose()}};return E}var sd=70*Math.PI/180,ad=[.62,-.785],I0=Math.hypot(...ad),Vn=new H(ad[0]/I0*Math.cos(sd),Math.sin(sd),ad[1]/I0*Math.cos(sd)).normalize(),ld=new kt("#fff2df"),cd=3,hd=new kt("#d5e0ff"),P0=new kt("#a8896c"),ud=1,Jo="#a5afda",L0="#2f74d6",D0=i=>new se().set(...i).invert(),_b=D0([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),yb=D0([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),is=new H,rd=i=>{i=Math.min(Math.max(i,0),.98);let t=1-.983729*i,e=.0245786-.432951*i,n=-90537e-9-.238081*i;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function N0(i,t=new kt){return t.set(i),is.set(t.r,t.g,t.b).applyMatrix3(yb),is.set(rd(is.x),rd(is.y),rd(is.z)).applyMatrix3(_b).multiplyScalar(.6),t.setRGB(Math.max(is.x,4e-4),Math.max(is.y,4e-4),Math.max(is.z,4e-4))}var od=["r","g","b"].map(i=>(ld[i]*cd*Vn.y+hd[i]*ud)/Math.PI);function Yt(i,t=1){let e=N0(i);return e.setRGB(e.r/od[0]*t,e.g/od[1]*t,e.b/od[2]*t)}function sn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var bb={},Uc=(i,t)=>bb[i]??=t();function Mb(i,t){let e=sn(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return n}function Ns(i,t,e,n=.5){let s=[],r=1,o=0;for(let a=0;a<t;a++)s.push({n:i<<a,a:Mb(i<<a,e+a*17),amp:r}),o+=r,r*=n;return(a,l)=>{let c=0;for(let{n:h,a:m,amp:d}of s){let p=(a-Math.floor(a))*h,f=(l-Math.floor(l))*h,x=Math.floor(p)%h,u=Math.floor(f)%h,g=p-Math.floor(p),_=f-Math.floor(f);g=g*g*(3-2*g),_=_*_*(3-2*_);let M=(x+1)%h,b=(u+1)%h;c+=d*((m[u*h+x]*(1-g)+m[u*h+M]*g)*(1-_)+(m[b*h+x]*(1-g)+m[b*h+M]*g)*_)}return c/o}}function kc(i,t,e,{wrap:n=Gi,aniso:s=8,mips:r=!0}={}){let o=new dn(i,t,e,je,Be);return o.wrapS=o.wrapT=n,o.magFilter=Le,o.minFilter=r?Tn:Le,o.generateMipmaps=r,o.anisotropy=s,o.needsUpdate=!0,o}function F0(){let t=Uc("noise",()=>{let e=new Uint8Array(1048576),n=52,s=sn(5),r=new Float32Array(n*n),o=new Float32Array(n*n),a=new Float32Array(n*n);for(let u=0;u<n*n;u++)r[u]=s(),o[u]=s(),a[u]=s();let l=Ns(8,5,11,.6),c=Ns(110,2,23,.7),h=Ns(4,5,37,.5),m=new Float32Array(512*512),d=new Float32Array(512*512),p=new Float32Array(512*512),f=new Float32Array(512*512);for(let u=0;u<512;u++)for(let g=0;g<512;g++){let _=g/512,M=u/512,b=u*512+g,S=_*n,y=M*n,v=Math.floor(S),E=Math.floor(y),w=9,T=0;for(let A=-1;A<2;A++)for(let R=-1;R<2;R++){let L=(E+A+n)%n*n+(v+R+n)%n,P=v+R+r[L]-S,D=E+A+o[L]-y,C=P*P+D*D;C<w&&(w=C,T=a[L])}m[b]=l(_,M),d[b]=c(_,M),p[b]=h(_,M),f[b]=(1-Math.sqrt(w))*.62+T*.28+d[b]*.35}let x=(u,g)=>{let _=0,M=0;for(let b of u)_+=b;_/=u.length;for(let b of u)M+=(b-_)**2;M=Math.sqrt(M/u.length);for(let b=0;b<u.length;b++)e[b*4+g]=Math.max(0,Math.min(255,128+(u[b]-_)/M*48))};return x(f,0),x(m,1),x(d,2),x(p,3),e});return kc(t,512,512)}function U0(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,i,t),n(r);let o=r.getImageData(0,0,i,t).data,a=new Uint8Array(i*t*4);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=((t-1-l)*i+c)*4,m=(l*i+c)*4;a[h]=a[h+1]=a[h+2]=o[m],a[h+3]=o[m+1]}return a}var jo=i=>`rgb(${Math.max(0,Math.min(255,i|0))},255,0)`;function k0(){let i=Uc("leaf",()=>U0(512,256,150,t=>{let e=sn(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let s=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(s*5+1)),o=128+Math.cos(s)*r,a=128+Math.sin(s)*r;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=jo(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return kc(i,512,256,{wrap:hn,aniso:4})}function z0(){let i=Uc("tuft",()=>U0(512,512,140,t=>{let e=sn(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let s=n>200,r=s?11:10;for(let o=0;o<r;o++){let a=o*2.4+e()*.5,l=Math.sqrt((o+.3)/r)*88,c=n+Math.cos(a)*l,h=128+Math.sin(a)*l,m=e()*90,d=(s?20:25)+e()*14;for(let p=0;p<17;p++){let f=p/17,x=e()*6.283,u=s?d*(.55+e()*.75)*(1-f*.4):13+e()*14,g=s?0:d*Math.sqrt(e())*1.15,_=e()*6.283,M=c+Math.cos(_)*g,b=h+Math.sin(_)*g;t.strokeStyle=jo(40+m+f*95+e()*45),t.lineWidth=s?5:8+e()*5,t.beginPath(),t.moveTo(M,b),t.lineTo(M+Math.cos(x)*u,b+Math.sin(x)*u),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let s=34+e()*188,r=120+e()*100,o=(e()-.5)*60+(s-128)*.22,a=n/74;t.strokeStyle=jo(70+a*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(s,256),t.quadraticCurveTo(s,256-r*.6,s+o,256-r),t.stroke(),t.strokeStyle=jo(135+a*80+e()*50),t.lineWidth=8+e()*5;let l=s+o,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+o*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let s=300+e()*168,r=70+e()*150,o=(e()-.5)*120+(s-384)*.4,a=n/80;t.fillStyle=jo(90+a*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(s-l,256),t.quadraticCurveTo(s-l*.5,256-r*.7,s+o,256-r),t.quadraticCurveTo(s+l,256-r*.6,s+l,256),t.fill()}t.restore()}));return kc(i,512,512,{wrap:hn,aniso:4})}function O0(){let s=Uc("cloud",()=>{let r=new Uint8Array(1310720),o=Ns(4,5,91,.6),a=Ns(4,5,191,.6),l=sn(1234);for(let c=0;c<8;c++){let h=c>=5,m=h?12:17,d=[],p=c%4*256,f=(c>>2)*160;for(let x=0;x<m;x++){let u=l()*2-1,g=1-Math.abs(u)**1.7,_=(h?9:12)+g*(h?14:24)*(.5+l()*.6);d.push([128+u*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),_])}for(let x=0;x<160;x++)for(let u=0;u<256;u++){let g=u/256*.8+c*.137,_=x/160*.5+c*.31,M=u+(o(g,_)-.5)*46,b=x+(a(g,_)-.5)*38,S=0,y=0,v=0;for(let[P,D,C]of d){let I=(M-P)/C,U=(b-D)/C,k=1-I*I-U*U;if(k>-.35){let z=Math.max(0,k+.35);S=Math.max(S,z);let G=z*z*z;y+=G*(.5+.5*Math.max(-1,Math.min(1,U*1.1-I*.25))),v+=G}}let E=Math.max(0,Math.min(1,(b-34)/16)),w=Math.max(0,Math.min(1,S*1.9-.12))*E,T=Math.max(0,Math.min(1,(b-40)/60)),A=v>0?.55*(y/v)+.45*T:0,R=Math.min(1,u/12,(255-u)/12,x/8,(159-x)/8),L=((f+x)*1024+p+u)*4;r[L]=r[L+1]=r[L+2]=Math.min(255,(A*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(A*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255)),r[L+3]=w*w*(3-2*w)*R*255}}return r});return kc(s,1024,320,{wrap:hn,aniso:1})}var Dr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Re=1536,Gn=1024,B0=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function Sb(i,t,e){let n=1e12,s=1;for(let r=0,o=i.length-1;r<i.length;o=r++){let a=i[o][0]-i[r][0],l=i[o][1]-i[r][1],c=t-i[r][0],h=e-i[r][1],m=Math.max(0,Math.min(1,(c*a+h*l)/(a*a+l*l))),d=c-a*m,p=h-l*m;n=Math.min(n,d*d+p*p);let f=e>=i[r][1],x=e<i[o][1],u=a*h>l*c;(f&&x&&u||!f&&!x&&!u)&&(s=-s)}return s*Math.sqrt(n)}function H0(i){let t=i.polygon,e=t.map(D=>D[0]),n=t.map(D=>D[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=i.scenery,c=l.neighbours,h=sn([...i.id].reduce((D,C)=>D*31+C.charCodeAt(0),7)),m=[],d=(s+r)/2,p=9,f=(D,C,I,U,k)=>{let z=[];for(let G=0;G<D.length;G++){let X=D[G],Y=D[(G+1)%D.length],B=(X[0]*C+X[1]*I-U)*k,Z=(Y[0]*C+Y[1]*I-U)*k;if(B<=0&&z.push(X),B*Z<0){let Q=B/(B-Z);z.push([X[0]+(Y[0]-X[0])*Q,X[1]+(Y[1]-X[1])*Q])}}return z},x=D=>C=>{let I={type:Dr[D]??0,tint:h(),ang:h(),poly:C};return m.push(I),{leaf:I}},u=(D,C,I,U,k,z=!1)=>G=>{let X=f(G,D,C,I,1),Y=f(G,D,C,I,-1);return{nx:D,nz:C,d:I,hid:z,a:U(X),b:k(Y)}},g=(D,C,I,U)=>u(1,0,D,C,I,U),_=(D,C,I,U)=>u(0,1,D,C,I,U),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],b=D=>C=>{let I=1e9,U=-1e9,k=1e9,z=-1e9,G=0,X=0;for(let[Mt,ut]of C)I=Math.min(I,Mt),U=Math.max(U,Mt),k=Math.min(k,ut),z=Math.max(z,ut),G+=Mt,X+=ut;if(C.length<3)return x("grass")(C);G/=C.length,X/=C.length;let Y=U-I,B=z-k,Z=Math.hypot(G,X),Q=150+Z*.22+h()*130;if(Math.max(Y,B)<Q)return x(D??M[h()*M.length|0])(C);let at=(h()-.5)*.34,nt=Math.cos(at),pt=Math.sin(at),Lt=.36+h()*.28,ot,ht,mt;return Y>B?(ot=nt,ht=pt,mt=(I+Y*Lt)*nt+X*pt):(ot=-pt,ht=nt,mt=-G*pt+(k+B*Lt)*nt),u(ot,ht,mt,b(),b())(C)},S=[],y,v=(D,C,I,U,k)=>S.push({axis:D,pos:C,a:I,b:U,w:k}),E=c.north,w=c.south,T=g(r+130,_(o-215,b(),x(E)),b()),A=g(r+185,x(c.east),b());if(l.trackSide==="west"){let D=s-3,C=a+p+6;v(0,D,-Re,Re,2),v(1,C,-Re,D,2.7),v(1,o-232,-Re,Re,2.6),v(1,a+190,D,Re,2.4),y=g(D,_(o-62,_(o-150,b(),g(D-90,x("grass"),x("wood"))),_(C,g(s-290,b(),x(c.west)),g(D-170,b(),_(a+190,x(w==="grass"?"wheat":"soil"),b())))),_(o-2.4,T,_(a+p-1.5,A,_(a+190,g(r+70,x(w),b()),g(r+160,x("soil"),b())))))}else{let D=a+p+3;v(1,D,-Re,Re,2),v(0,s-16,D,Re,2.5),v(0,r+200,-Re,Re,2.4),v(1,o-240,-Re,Re,2.6),y=_(D,_(o-2.4,g(s-40,b(),T),_(a+2,g(d,g(s-210,b(),x(c.west)),g(r+200,x(c.east),b()),!0),x("grass"))),g(s-16,g(s-220,b(),x("ripe")),_(D+180,g(r+90,x(w),x("soil")),b())))}let R=y([[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]]),L=(D,C)=>{let I=R,U=1e9;for(;!I.leaf;){let k=I.nx*D+I.nz*C-I.d;I.hid||(U=Math.min(U,Math.abs(k))),I=k<0?I.a:I.b}return L.d=U,I.leaf};return{def:i,poly:t,x0:s,x1:r,z0:o,z1:a,headZ:a,H:p,leaves:m,roads:S,find:L,roadDist:(D,C)=>{let I=1e9;for(let U of S){let k=U.axis?C:D,z=U.axis?D:C,G=Math.max(U.a-z,z-U.b,0);I=Math.min(I,Math.hypot(k-U.pos,G)-U.w)}return I},dist:(D,C)=>Sb(t,D,C)}}var V0=i=>`
#define NP ${i.poly.length}
#define NR ${i.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Re).toFixed(1)}+.5; }
`,wb=`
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
`;function G0({layout:i,tex:t,quality:e,shared:n}){let s=new Uint8Array(Gn*Gn*4),r=new Uint8Array(Gn*Gn),o=2*Re/Gn;for(let v=0;v<Gn;v++)for(let E=0;E<Gn;E++){let w=(E+.5)*o-Re,T=(v+.5)*o-Re,A=i.find(w,T),R=v*Gn+E;s[R*4]=A.type,s[R*4+1]=A.tint*255,s[R*4+2]=A.ang*255,s[R*4+3]=255,r[R]=Math.min(255,i.find.d*10)}let a=new dn(s,Gn,Gn),l=new dn(r,Gn,Gn,ji);a.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=Le,a.minFilter=a.magFilter=Ee;let c={uLandA:{value:a},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:i.poly.map(v=>new Rt(...v))},uRoad:{value:i.roads.map(v=>new re(v.axis,v.pos,v.a,v.b))},uRoadW:{value:i.roads.map(v=>v.w)},uHead:{value:new re(i.headZ,i.H,i.x0-1.5,0)},uLo:{value:B0.map(v=>Yt(v[0]))},uHi:{value:B0.map(v=>Yt(v[1]))},uTime:n.uTime,uDirt:{value:Yt("#d2b6ae")},uDirtLo:{value:Yt("#9b7f78")},uVerge:{value:Yt("#b4b47c")},uVergeLo:{value:Yt("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(v,E)=>new Rt(v,E),m=420,d=3400,p=[],f=[],x=-.06,u=i.poly.map((v,E)=>{let w=i.poly.length,T=i.poly[(E+w-1)%w],A=i.poly[(E+1)%w],R=T[0]-v[0],L=T[1]-v[1],P=A[0]-v[0],D=A[1]-v[1],C=Math.hypot(R,L),I=Math.hypot(P,D);return h(v[0]+(R/C+P/I)*.3,v[1]+(L/C+D/I)*.3)}),g=(v,E)=>{let w=p.length/3,T=Hn.triangulateShape(v,[E]);for(let R of[...v,...E])p.push(R.x,x,R.y);let A=[...v,...E];for(let[R,L,P]of T)(A[L].x-A[R].x)*(A[P].y-A[R].y)-(A[L].y-A[R].y)*(A[P].x-A[R].x)>0?f.push(w+R,w+P,w+L):f.push(w+R,w+L,w+P)},_=v=>[h(-v,-v),h(v,-v),h(v,v),h(-v,v)],M=Hn.isClockWise(u)?u:u.slice().reverse();g(_(m),M),g(_(d),_(m).reverse());let b=new Se;b.setAttribute("position",new jt(p,3)),b.setAttribute("normal",new jt(p.map((v,E)=>E%3===1?1:0),3)),b.setIndex(f);let S=new Ze;S.userData.u=c,S.onBeforeCompile=v=>{Object.assign(v.uniforms,c),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
`+V0(i)+wb).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},S.customProgramCacheKey=()=>"land"+i.poly.length+"_"+i.roads.length;let y=new xe(b,S);return y.receiveShadow=!0,y.name="world-ground",y.renderOrder=2,{mesh:y,uniforms:c,dispose(){b.dispose(),S.dispose(),a.dispose(),l.dispose()}}}function W0({layout:i,tex:t,quality:e,shared:n,land:s}){let r=e==="high",o=r?12e4:3e4,a=r?104:88,l=sn(99),c=new Float32Array(o*4);for(let u=0;u<c.length;u++)c[u]=l();let h=new Fn,m=[],d=[],p=[];for(let u=0;u<2;u++){let g=u?0:1,_=u?1:0,M=u*4;for(let[b,S]of[[-1,0],[1,0],[1,1],[-1,1]])m.push(b*g,S,b*_),d.push(b*.5+.5,S);p.push(M,M+1,M+2,M,M+2,M+3)}for(let[u,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.push(u*1.2,.72+u*.2+g*.14,g*1.2),d.push(u*.5+.5,g*.5+1.5);p.push(8,10,9,8,11,10),h.setAttribute("position",new jt(m,3)),h.setAttribute("normal",new jt(m.map((u,g)=>g%3===1?1:0),3)),h.setAttribute("uv",new jt(d,2)),h.setIndex(p),h.setAttribute("aO",new wn(c,4)),h.instanceCount=o,n.uTuftC.value.z=a;let f=new Ze({map:t.tuft,alphaTest:.4,side:Me});f.onBeforeCompile=u=>{Object.assign(u.uniforms,s.uniforms),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+V0(i)+`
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
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},f.customProgramCacheKey=()=>"tufts"+e+i.poly.length+"_"+i.roads.length;let x=new xe(h,f);return x.frustumCulled=!1,x.receiveShadow=!0,x.name="world-tufts",{mesh:x,dispose(){h.dispose(),f.dispose()}}}var Fs=i=>{let t=new kt(i);return t.convertLinearToSRGB(),t};function X0({tex:i,quality:t,shared:e}){let n=new ze;n.name="world-sky";let s=new To(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new Ye({side:rn,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:Fs(Jo)},uL:{value:Fs("#7fa6ea")},uM:{value:Fs("#4f92e6")},uZ:{value:Fs(L0)},uNoise:{value:i.noise},uTime:e.uTime,uSun:{value:Vn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),o=new xe(s,r);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let a=t==="high"?150:96,l=sn(4242),c=new Float32Array(a*4),h=new Float32Array(a*4);for(let f=0;f<a;f++){let x=f/a,u=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=u<.13,_=(g?.022+u*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,u,_,g?5+(l()*3|0):l()*5|0],f*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],f*4)}let m=new Fn;m.setAttribute("position",new jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aA",new wn(c,4)),m.setAttribute("aB",new wn(h,4)),m.instanceCount=a;let d=new Ye({transparent:!0,side:Me,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:i.cloud},uTime:e.uTime,uTop:{value:Fs("#f3edf6")},uBase:{value:Fs("#a7a2cf")},uHaze:{value:Fs("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),p=new xe(m,d);return p.frustumCulled=!1,p.renderOrder=-5,n.add(p),{group:n,dispose(){s.dispose(),r.dispose(),m.dispose(),d.dispose()}}}var Ne=new H,Wn=new H,_i=new H,Ce=new H,zc=new H,Oc=[.75,.5],Cn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,s,r,o,a,l=Oc[0],c=Oc[1],h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,s,r){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Wn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),Ce.crossVectors(Ne,Wn).normalize();let o=this.count;for(let a of[t,e,n,s])this.vert(...a,Ce.x,Ce.y,Ce.z,r);this.i.push(o,o+1,o+2,o,o+2,o+3)}tri(t,e,n,s){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Wn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ce.crossVectors(Ne,Wn).normalize();let r=this.count;for(let o of[t,e,n])this.vert(...o,Ce.x,Ce.y,Ce.z,s);this.i.push(r,r+1,r+2)}box(t,e,n,s,r,o,a,l=0,c=a){let h=Math.cos(l),m=Math.sin(l),d=(p,f,x)=>{let u=p*s/2,g=x*o/2;return[t+u*h+g*m,e+f*r,n-u*m+g*h]};this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),a),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),a),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),a),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),a),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),c)}house(t,e,n,s,r,o,a,l,c,h=0){let m=Math.cos(h),d=Math.sin(h),p=.5,f=(_,M,b)=>[t+_*m+b*d,e+M,n-_*d+b*m],x=s/2,u=o/2;this.quad(f(-x,0,u),f(x,0,u),f(x,r,u),f(-x,r,u),l),this.quad(f(x,0,-u),f(-x,0,-u),f(-x,r,-u),f(x,r,-u),l),this.quad(f(x,0,u),f(x,0,-u),f(x,r,-u),f(x,r,u),l),this.quad(f(-x,0,-u),f(-x,0,u),f(-x,r,u),f(-x,r,-u),l),this.tri(f(x,r,u),f(x,r,-u),f(x,r+a,0),l),this.tri(f(-x,r,-u),f(-x,r,u),f(-x,r+a,0),l);let g=a/u*p;this.quad(f(-x-p,r-g,u+p),f(x+p,r-g,u+p),f(x+p,r+a+.05,0),f(-x-p,r+a+.05,0),c),this.quad(f(x+p,r-g,-u-p),f(-x-p,r-g,-u-p),f(-x-p,r+a+.05,0),f(x+p,r+a+.05,0),c)}lathe(t,e,n,s,r=16,o=!0){for(let a=0;a<s.length-1;a++){let[l,c]=s[a],[h,m]=s[a+1],d=s[a][2],p=l-h,f=m-c,x=Math.hypot(p,f)||1,u=p/x,g=f/x,_=this.count;for(let M=0;M<=r;M++){let b=M/r*Math.PI*2,S=Math.cos(b),y=Math.sin(b);this.vert(t+S*l,e+c,n+y*l,S*g,u,y*g,d),this.vert(t+S*h,e+m,n+y*h,S*g,u,y*g,d)}for(let M=0;M<r;M++){let b=_+M*2;this.i.push(b,b+1,b+3,b,b+3,b+2)}}if(o){let[a,l,c]=s[s.length-1];if(a>.01){let h=this.vert(t,e+l,n,0,1,0,c??s[s.length-2][2]);for(let m=0;m<=r;m++){let d=m/r*Math.PI*2;this.vert(t+Math.cos(d)*a,e+l,n+Math.sin(d)*a,0,1,0,c??s[s.length-2][2])}for(let m=0;m<r;m++)this.i.push(h,h+2+m,h+1+m)}}}tube(t,e,n,s,r,o=5){_i.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),zc.set(Math.abs(_i.y)>.9?1:0,Math.abs(_i.y)>.9?0:1,0),Ne.crossVectors(zc,_i).normalize(),Wn.crossVectors(_i,Ne);let a=this.count;for(let l=0;l<=o;l++){let c=l/o*Math.PI*2,h=Math.cos(c),m=Math.sin(c);Ce.set(Ne.x*h+Wn.x*m,Ne.y*h+Wn.y*m,Ne.z*h+Wn.z*m),this.vert(t[0]+Ce.x*n,t[1]+Ce.y*n,t[2]+Ce.z*n,Ce.x,Ce.y,Ce.z,r),this.vert(e[0]+Ce.x*s,e[1]+Ce.y*s,e[2]+Ce.z*s,Ce.x,Ce.y,Ce.z,r)}for(let l=0;l<o;l++){let c=a+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,s,r,o,a,l,c=1,h=.12,m=Math.random,d=0){let p=new ws(1,c),f=p.attributes.position,x=new Map,u=new kt;for(let g=0;g<f.count;g++){Ne.fromBufferAttribute(f,g);let _=`${Ne.x.toFixed(3)},${Ne.y.toFixed(3)},${Ne.z.toFixed(3)}`,M=x.get(_);if(M===void 0){let b=1+(m()-.5)*2*h;Ce.set(Ne.x/s,Ne.y/r,Ne.z/o).normalize(),u.copy(a).lerp(l,Math.max(0,Math.min(1,Ce.y*.5+.5))),M=this.vert(t+Ne.x*s*b,e+Ne.y*r*b,n+Ne.z*o*b,Ce.x,Ce.y,Ce.z,u,Oc[0],Oc[1],d),x.set(_,M)}this.i.push(M)}p.dispose()}card(t,e,n,s,r,o,a,l,c,h,m,d,p,f,x){_i.set(s,r,o).normalize(),zc.set(Math.abs(_i.y)>.9?1:0,Math.abs(_i.y)>.9?0:1,0),Ne.crossVectors(zc,_i).normalize(),Wn.crossVectors(_i,Ne);let u=Math.cos(l)*a,g=Math.sin(l)*a,_=this.count;for(let[M,b,S,y]of[[-1,-1,m,d],[1,-1,p,d],[1,1,p,f],[-1,1,m,f]]){let v=M*u-b*g,E=M*g+b*u;this.vert(t+Ne.x*v+Wn.x*E,e+Ne.y*v+Wn.y*E,n+Ne.z*v+Wn.z*E,c[0],c[1],c[2],h,S,y,x)}this.i.push(_,_+1,_+2,_,_+2,_+3)}build(){let t=new Se;return t.setAttribute("position",new jt(this.p,3)),t.setAttribute("normal",new jt(this.n,3)),t.setAttribute("color",new jt(this.c,3)),t.setAttribute("uv",new jt(this.u,2)),t.setAttribute("aFlag",new jt(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var Nr=Yt("#7a5c4c",1.1),fd=Yt("#4b382f"),$0=[.004,.004,.496,.996];function Bc(i,t,e,n,s,r,o,a=1,l=.72,c=0){let h=e.reduce((p,f)=>p+f[3]*f[4],0),m=new kt,d=new H;for(let[p,f,x,u,g]of e){i.blob(p,f,x,u*l,g*l,u*l,r,o,c,.1,t,a);let _=Math.max(3,Math.round(n*u*g/h));for(let M=0;M<_;M++){let b=(M+.5)/_*2-1,S=M*2.39996+t()*.6,y=Math.sqrt(1-b*b),v=y*Math.cos(S),E=y*Math.sin(S),w=b,T=s*(.75+t()*.5);d.set(v/u,w/g,E/u).normalize();let A=Math.max(0,Math.min(1,w*.55+.5+(t()-.5)*.3));m.copy(r).lerp(o,A).multiplyScalar(1.45),d.y+=.35,d.normalize(),i.card(p+v*u*.84,f+w*g*.84,x+E*u*.84,v+(t()-.5)*1.1,w+(t()-.5)*1.1+.25,E+(t()-.5)*1.1,T,t()*6.28,[d.x,d.y,d.z],m,...$0,a)}}}var pd=(i,t,e=.1)=>{let n=Yt("#1e2a18",.55);for(let s=0;s<2;s++)i.card(s*.8,e+s*.01,s*.5,0,1,0,t,s*1.1,[0,1,0],n,...$0,2)};function dd(i,t){let e=sn(i),n=new Cn,s=Yt("#26381a"),r=Yt("#6d8238");if(t==="far")return n.tube([0,-.2,0],[.2,5,0],.34,.2,fd,3),Bc(n,e,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,s,r,1,.8),pd(n,6.2,.22),n.build();let o=[],a=6,l=[.25,2.7,.1];n.tube([0,-.2,0],l,.42,.3,Nr,6);for(let c=0;c<a;c++){let h=c/a*6.283+e()*.7,m=c===0?.6:2.5+e()*1.5,d=Math.cos(h)*m,p=Math.sin(h)*m,f=5.7+e()*1.1+(c===0?.9:0);o.push([d,f,p,2.1+e()*.8,1.05+e()*.4]),n.tube(l,[d*.8,f-.5,p*.8],.2,.07,fd,4)}return Bc(n,e,o,130,1.25,s,r),pd(n,5.6),n.build()}function q0(i,t){let e=sn(i),n=new Cn,s=Yt("#1f431c"),r=Yt("#568a3a"),o=[],a=t?7:3;for(let l=0;l<a;l++){let c=l/a*6.283,h=l?.75+e()*.35:0;o.push([Math.cos(c)*h,.42+e()*.3+(l?0:.22),Math.sin(c)*h*.8,.72+e()*.28,.55+e()*.25])}return Bc(n,e,o,t?360:22,t?.19:.6,s,r,1,.86,t?1:0),t||pd(n,1.7,.08),n.build()}function Eb(){let i=sn(8),t=new Cn,e=Yt("#2c481d"),n=Yt("#7d9c40"),s=[];t.lathe(0,-.2,0,[[1.35,0,Nr],[.85,.7,Nr],[.68,2,Nr],[.74,3.3,Nr]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[o,a,l]of r){let c=[o*.45,3.1+(a-3.1)*.5,l*.45];t.tube([o*.06,2.7,l*.06],c,.5,.3,Nr,6),t.tube(c,[o,a,l],.3,.12,fd,5)}for(let o=0;o<15;o++){let a=o*2.4,l=o/15,c=o<9?3.6+i()*1.3:1.9+i()*1.2,h=o<9?6.3+i()*1.7:9+i()*1.7;s.push([Math.cos(a)*c,h,Math.sin(a)*c,2+i()*.7,1.45+i()*.5])}return s.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),Bc(t,i,s,1050,.72,e,n,1,.74,1),t.build()}function Y0({layout:i,tex:t,quality:e,shared:n}){let s=new ze;s.name="world-flora";let r=e==="high",o=[],a=R=>{let L=new Ze({map:t.leaf,vertexColors:!0,alphaTest:.42,side:Me});return o.push(L),L.onBeforeCompile=P=>{P.uniforms.uTime=n.uTime,P.uniforms.uCam=n.uCam,P.uniforms.uFoc=n.uFoc,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${R?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},L.customProgramCacheKey=()=>"leaf"+R,L},l=a(!1),c=new Xt,h=new qe,m=new H,d=new H,p=new H(0,1,0),f=new kt,x=(R,L,P=l,D=!1,C=!1)=>{if(o.push(R),!L.length)return;let I=C?[[],[],[],[],[],[]]:[L];if(C)for(let U of L)I[Math.floor((Math.atan2(U[2],U[0])/6.2832+.5)*5.999)].push(U);for(let U of I){if(!U.length)continue;let k=new fn(R,P,U.length);U.forEach(([z,G,X,Y,B,Z,Q,at,nt,pt],Lt)=>{c.compose(m.set(z,G,X),h.setFromAxisAngle(p,Q),d.set(Y,B,Z)),k.setMatrixAt(Lt,c),k.setColorAt(Lt,f.setRGB(at,nt,pt))}),k.castShadow=D,k.receiveShadow=D,k.computeBoundingSphere(),k.frustumCulled=!D,s.add(k),o.push(k)}},u=sn(i.def.id.length*977+3),g=[[],[]],_=[],M=[],b=()=>{let R=u();return R<.12?[1.7,.8,.66]:R<.3?[1.35,.98,.8]:R<.6?[.72,.9,.72]:[1,1,1]},S=(R,L,P=1)=>{let D=i.dist(R,L);if(D<75||i.roadDist(R,L)<5||Math.max(Math.abs(R),Math.abs(L))>1500)return;P*=.85+u()*.5;let C=b(),I=.8+u()*.4,U=[R,-.06,L,P*(.9+u()*.25),P*(.9+u()*.3),P,u()*6.28,C[0]*I,C[1]*I,C[2]*I];(D<240?g[u()*2|0]:_).push(U)},y=(R,L,P)=>{if(i.dist(R,L)<9||i.roadDist(R,L)<2.4)return;let C=.75+u()*.5;M.push([R,-.1,L,P*(1.2+u()*.5),P*(.8+u()*.4),P,u()*6.28,C*(u()<.15?1.35:1),C,C])};for(let R of i.leaves){let L=R.poly,P=0,D=0;for(let I of L)P+=I[0]/L.length,D+=I[1]/L.length;let C=i.dist(P,D);if(R.type===Dr.wood){let I=L.map(z=>z[0]),U=L.map(z=>z[1]),k=C<400?8.5:14;for(let z=Math.min(...I);z<Math.max(...I);z+=k)for(let G=Math.min(...U);G<Math.max(...U);G+=k){let X=z+(u()-.5)*k,Y=G+(u()-.5)*k;i.find(X,Y)===R&&u()<.85&&S(X,Y,1.05)}}if(R.type===Dr.soil||R.type===Dr.grass||R.type===Dr.wheat)for(let I=0,U=u()*3|0;I<U;I++){let k=u()*L.length|0,z=.25+u()*.5;S(P+(L[k][0]-P)*z,D+(L[k][1]-D)*z,1.15)}for(let I=0;I<L.length;I++){let U=L[I],k=L[(I+1)%L.length],z=k[0]-U[0],G=k[1]-U[1],X=Math.hypot(z,G);if(X<24||Math.hypot((U[0]+k[0])/2,(U[1]+k[1])/2)>1480)continue;let Y=i.dist((U[0]+k[0])/2,(U[1]+k[1])/2),B=u();if(B<.3&&Y<620)for(let Z=0;Z<X;Z+=2.6+u()*1.4)u()<.12&&(Z+=5+u()*14),y(U[0]+z*Z/X+(u()-.5),U[1]+G*Z/X+(u()-.5),.8+u()*.7);else if(B<.72){let Z=1+(u()*2.4|0),Q=Y>600?12:8;for(let at=0;at<Z;at++)for(let nt=0;nt<X;nt+=Q*(.7+u()*.7)){let pt=(at-(Z-1)/2)*8+(u()-.5)*4;S(U[0]+z*nt/X-G/X*pt,U[1]+G*nt/X+z/X*pt)}}else if(B<.86)for(let Z=u()*40;Z<X;Z+=25+u()*50)S(U[0]+z*Z/X,U[1]+G*Z/X,1.1)}}for(let R=0;R<(r?900:420);R++){let L=R*2.39996,P=620+640*Math.sqrt(R*.618%1),D=P+90*Math.sin(L*3),C=Math.round(L*14)/14;S(Math.cos(C+(u()-.5)*.06)*D,Math.sin(C+(u()-.5)*.06)*D,1.25)}if(i.def.scenery.neighbours.north==="village")for(let R=0;R<230;R++){let L=i.x0-3+u()*180,P=i.z0-76-u()**1.5*130;!n.blocked(L,P,7)&&(u()<.62||P>i.z0-105)&&S(L,P)}let v=(R,L)=>{for(;R.length>L;)R[u()*R.length|0]=R[R.length-1],R.pop()};g.forEach(R=>v(R,r?300:130)),v(_,r?2600:1100),v(M,r?1500:700),x(dd(1,"near"),g[0]),x(dd(2,"near"),g[1]),x(dd(3,"far"),_,l,!1,!0),x(q0(4,!1),M);let E=[],w=i.def.start,T=(R,L=1)=>{let P=i.z1+6.6+(u()-.5)*.5;for(let D=0;D<2;D++)E.push([R+(D-.5)*2.1*L,-.05,P+(u()-.5)*.8,1.45*L,(1.05+u()*.25)*L,1.15*L,u()*6.28,.95+u()*.1,1,.9])};T(w.x-1.2),T(w.x+4.6,1.05),T(w.x+7.6,1);for(let R=w.x+17;R<i.x1-4;R+=9+u()*22)T(R,.75+u()*.4),u()<.5&&T(R+3.4,.8+u()*.3);x(q0(6,!0),E,l,!0);let A=i.def.obstacles.filter(R=>R.type==="oak");if(A.length){let R=Eb();x(R,A.map(L=>[L.x,0,L.z,1,1,1,.6,1,1,1]),a(!0),!0)}return{group:s,counts:{near:g[0].length+g[1].length,far:_.length,hedge:M.length},dispose(){o.forEach(R=>R.dispose())}}}var Fr=36,Us=13.5,Tb=1.42;function Ab(){let i=new Cn,t=Yt("#e4e8f4"),e=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(x=>Yt(x,2.2)),n=Yt("#b7b2b0");i.lathe(0,-.1,0,[[2.35,0,n],[2.3,.3,n],[1.9,.42,n],[1.5,.44,n]],28,!1);let s=x=>1.5+(.8-1.5)*Math.pow(x/Fr,.85),r=[],o=.3;for(let x of e)r.push([s(o),o,x]),o+=.8;for(let x of[o,12,20,28,Fr-1.2])r.push([s(x),x,t]);i.lathe(0,0,0,r,28);let a=Yt("#dbdfee");for(let x of[13,25])i.lathe(0,x,0,[[s(x)+.03,0,a],[s(x)+.03,.16,a]],28,!1);let l=Yt("#7d8794",1.6);i.box(-1.44,.55,0,.16,2.1,.95,l),i.box(-1.75,-.1,0,.9,.62,1.3,n),i.box(-2.3,-.1,0,.5,.32,1.3,n);let c=Yt("#eceefc"),h=Yt("#c3c9ea"),m=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],d=14,p=i.count,f=new H;m.forEach(([x,u])=>{for(let g=0;g<=d;g++){let _=g/d*6.28318,M=Math.cos(_),b=Math.sin(_),S=1/Math.pow(Math.abs(M)**4+Math.abs(b)**4,.25);f.set(Math.sign(M)*Math.abs(M)**2,Math.sign(b)*Math.abs(b)**2,0).normalize(),i.vert(M*x*S,Fr+b*x*S,u,f.x,f.y,f.z,b<-.2?h:c)}});for(let x=0;x<m.length-1;x++)for(let u=0;u<d;u++){let g=p+x*(d+1)+u;i.i.push(g,g+1,g+d+2,g,g+d+2,g+d+1)}return i.box(0,Fr+1,-1.6,.8,.5,1,h),i.build()}function Rb(){let i=new Cn,t=Yt("#eef0fc"),e=Yt("#e0202c",1.15),n=Yt("#dfe3f6"),s=new H,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],o=14,a=i.count;r.forEach(([m,d])=>{for(let p=0;p<=o;p++){let f=p/o*6.28318;s.set(Math.cos(f)*.9,Math.sin(f)*.9,d>0?d*.7:0).normalize(),i.vert(Math.cos(f)*m,Math.sin(f)*m,d,s.x,s.y,s.z,n)}});for(let m=0;m<r.length-1;m++)for(let d=0;d<o;d++){let p=a+m*(o+1)+d;i.i.push(p,p+1,p+o+2,p,p+o+2,p+o+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Us-.35,Us],c=m=>m<1.6?.7:m<3.2?.7+(m-1.6)/1.6*.65:m>Us-.2?.14:1.35-(m-3.2)/(Us-3.2)*.85,h=m=>m===6||m>=10?e:t;for(let m=0;m<3;m++){let d=m*2.0943951,p=Math.cos(d),f=Math.sin(d);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let u=h(x),g=b=>{let S=c(b),y=b<1.6?.6:.42*(1-b/Us)+.1,v=.5*(1-b/Us)**1.5+.06,E=Math.cos(v),w=Math.sin(v);return[[-.32*S,0],[0,y*.5],[.68*S,0],[0,-y*.5]].map(([T,A])=>{let R=T*E-A*w,L=T*w+A*E;return[R*p-b*f,R*f+b*p,L]})},_=g(l[x]),M=g(l[x+1]);for(let b=0;b<4;b++){let S=(b+1)%4;i.quad(_[S],_[b],M[b],M[S],u)}}}return i.build()}function Cb(){let i=new Cn,t=Yt("#b3bccb",1.1),e=Yt("#8f99ab"),n=Yt("#5c7d76"),s=Yt("#b1aca8"),r=38,o=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.box(l*1.45,-.1,c*1.45,.55,.5,.55,s);let h=[0,26,r];for(let m=0;m<2;m++)i.tube([l*o(h[m]),h[m],c*o(h[m])],[l*o(h[m+1]),h[m+1],c*o(h[m+1])],.1,.085,t,4)}let a=.4;for(;a<r-1;){let l=Math.max(1.3,o(a)*1.9),c=Math.min(r,a+l),h=o(a),m=o(c),d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let p=0;p<4;p++){let f=d[p],x=d[(p+1)%4];i.tube([f[0]*h,a,f[1]*h],[x[0]*m,c,x[1]*m],.05,.05,e,3),i.tube([x[0]*h,a,x[1]*h],[f[0]*m,c,f[1]*m],.05,.05,e,3),i.tube([f[0]*m,c,f[1]*m],[x[0]*m,c,x[1]*m],.05,.05,e,3)}a=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let m=o(l);for(let d of[-1,1])i.tube([h*m,l,d*m],[h*c,l+.15,0],.07,.05,t,3),i.tube([h*m,l+1.5,d*m],[h*c,l+.2,0],.06,.05,t,3);for(let d=1;d<4;d++){let p=h*(m+(c-m)*d/4);i.tube([p,l+.05,m*(1-d/4)],[p,l+1.4*(1-d/4)+.1,0],.04,.04,e,3)}i.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return i.build()}var Ib=[[28,4.6],[32,5.8],[35.8,3.8]];function md(i,t,e,n,s,r){let o=Math.cos(n),a=Math.sin(n),l=[],c=(S,y)=>[t+S*o+y*a,e-S*a+y*o],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(S=>Yt(S)),m=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(S=>Yt(S)),d=Yt("#6f89b4",1.3),p=Yt("#56698f",1.5),f=Yt("#c9d2e4"),x=Yt("#e6e9f2"),u=Yt("#33415a"),g=(S,y,v)=>{let E=c(S,y);return l.push([E[0],E[1],v]),E};for(let S=0;S<(r?13:8);S++){let y=S%2,v=-70+S*11.5+s()*4,E=24-y*26-s()*8,w=g(v,E,8),T=n+(s()<.3?Math.PI/2:0)+(s()-.5)*.2,A=9+s()*4,R=3.4+(s()<.4?2.6:0);i.house(w[0],0,w[1],A,R,7+s()*2,2.8+s(),h[s()*5|0],m[s()*5|0],T);let L=c(v+2,E);i.box(L[0],R+1.6,L[1],.8,2.3,.8,m[1],T);for(let P=-1;P<2;P+=2){let D=c(v+P*A*.22,E+4.2);i.box(D[0],1.1,D[1],1.4,1.3,.3,u,n)}}for(let[S,y,v,E,w]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(S,y,v*.55);i.house(T[0],0,T[1],v,w,E,3,Yt("#a9b4c9"),d,n+.05)}for(let S=0;S<8;S++){let y=g(74+S%4*7.6,-52-(S>>2)*8,5);i.lathe(y[0],0,y[1],[[3.6,0,f],[3.6,13,x],[.5,15.6,x]],14)}let _=g(62,-58,9);i.box(_[0],0,_[1],13,21,10,p,n,d),_=c(62,-58),i.box(_[0],21,_[1],6,9,6,p,n,d),_=g(118,-66,8),i.box(_[0],0,_[1],20,11,12,d,n,Yt("#8396bd"));for(let[S,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=c(118+S*5,-66+y*4),E=c(118+S*2.4,-66+y*2.4);i.tube([v[0],11,v[1]],[E[0],36,E[1]],.4,.35,p,4)}for(let S=14;S<36;S+=5){let y=c(118,-66),v=9.5-(S-11)*.19;i.box(y[0],S,y[1],v,.5,v*.85,p,n)}_=c(118,-66),i.box(_[0],36,_[1],7,2.6,6,p,n);let M=c(66,-58),b=c(88,-52);if(i.tube([M[0],27,M[1]],[b[0],17,b[1]],.7,.7,d,4),_=c(62,-58),i.tube([_[0],30,_[1]],[_[0],44,_[1]],.18,.06,p,4),r)for(let S=0;S<14;S++){let y=c(-30+S%7*4.2,-10-(S>6?9:0));i.box(y[0],.1,y[1],1.9,1.3,4.2,Yt(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][S&3]),n)}return l}function Z0(i){return i.def.scenery.neighbours.north==="village"?{x:i.x0+78,z:i.z0-128,rot:.06,full:!0}:{x:i.x1+250,z:i.z0-380,rot:-.4,full:!1}}function K0({layout:i,quality:t,shared:e}){let n=new ze;n.name="world-structures";let s=[],r=t==="high",o=sn(51),a=new Xt,l=new Xt,c=new Xt,h=new Ze({vertexColors:!0});s.push(h);let m=new Ze({vertexColors:!0,emissive:new kt("#8ea6e6"),emissiveIntensity:.24});s.push(m),m.onBeforeCompile=Y=>{Y.fragmentShader=Y.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let d=i.def.obstacles.filter(Y=>Y.type==="turbine").map(Y=>({x:Y.x,z:Y.z,s:1})),p=d.length;for(let[Y,B]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])i.roadDist(Y,B)>6&&d.push({x:Y,z:B,s:1.05});d.forEach((Y,B)=>{Y.yaw=Tb+Math.sin(B*2.7)*.09,Y.ph=(B*1.37+.4)%2.0944,Y.w=.8+.16*Math.sin(B*4.1)});let f=Ab(),x=Rb();s.push(f,x);let u=new fn(f,m,d.length),g=new fn(x,m,d.length);s.push(u,g),d.forEach((Y,B)=>{a.makeRotationY(Y.yaw).scale(new H(Y.s,Y.s,Y.s)).setPosition(Y.x,0,Y.z),u.setMatrixAt(B,a),Y.base=a.clone().multiply(l.makeTranslation(0,Fr,2.6)).multiply(c.makeRotationX(-.07))});let _=Y=>{for(let B=0;B<d.length;B++){let Z=d[B];a.makeRotationZ(Z.ph-Y*Z.w),l.multiplyMatrices(Z.base,a),l.toArray(g.instanceMatrix.array,B*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(Di),_(0);for(let Y of[u,g])Y.castShadow=!0,Y.receiveShadow=!1,Y.frustumCulled=!1,n.add(Y);let M=new Ye({transparent:!0,side:Me,depthFunc:ar,uniforms:{uSun:{value:Vn},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});s.push(M);for(let Y of[u,g]){let B=Y.geometry,Z=new fn(B,M,0);Z.instanceMatrix=Y.instanceMatrix,Z.count=p,Z.frustumCulled=!1,Z.renderOrder=-8,p&&n.add(Z)}let b=i.def.obstacles.filter(Y=>Y.type==="pylon");if(b.length){let Y=b[0],B=b[1]??{x:Y.x+100,z:Y.z},Z=B.x-Y.x,Q=B.z-Y.z,at=Math.hypot(Z,Q),nt=Z/at,pt=Q/at,Lt=[[Y.x-nt*420,Y.z-pt*420],[Y.x-nt*285,Y.z-pt*285],[Y.x-nt*145,Y.z-pt*145],[Y.x,Y.z],[B.x,B.z],[B.x+nt*150,B.z+pt*150],[B.x+nt*300,B.z+pt*300],[B.x+nt*450,B.z+pt*450]],ot=Cb();s.push(ot);let ht=Math.atan2(-pt,nt)+Math.PI/2,mt=new fn(ot,h,Lt.length);s.push(mt),Lt.forEach(([Et,Bt],ae)=>mt.setMatrixAt(ae,a.makeRotationY(ht).setPosition(Et,0,Bt))),mt.castShadow=!0,mt.frustumCulled=!1,n.add(mt);let Mt=[],ut=Math.cos(ht),wt=-Math.sin(ht);for(let Et=0;Et<Lt.length-1;Et++)for(let[Bt,ae]of Ib)for(let te of[-1,1]){let W=Lt[Et],ue=Lt[Et+1],Zt=Math.hypot(ue[0]-W[0],ue[1]-W[1]),Ht=Math.min(4.5,Zt*Zt/5200),ft=14;for(let Qt=0;Qt<ft;Qt++)for(let At of[Qt/ft,(Qt+1)/ft])Mt.push(W[0]+(ue[0]-W[0])*At+ut*ae*te,Bt-1.5-Ht*4*At*(1-At),W[1]+(ue[1]-W[1])*At+wt*ae*te)}let gt=new Se;gt.setAttribute("position",new jt(Mt,3));let K=new pr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});s.push(gt,K);let xt=new co(gt,K);xt.frustumCulled=!1,n.add(xt)}let S=new Cn,y=e.village,v=md(S,y.x,y.z,y.rot,o,y.full);e.foot.push(...v),y.full?md(S,640,520,2.2,o,!1):md(S,-560,420,1.1,o,!1);for(let[Y,B]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(i.roadDist(Y,B)<16)continue;let Z=o()*3;S.house(Y,0,B,12,4.5,8,3,Yt("#ece3d8"),Yt("#a5523a"),Z),S.house(Y+20,0,B+9,26,5.5,13,3.4,Yt("#a8715a"),Yt("#6b6f86"),Z);for(let Q=0;Q<2;Q++)S.lathe(Y-14-Q*6,0,B+6,[[2.6,0,Yt("#c9d2e4")],[2.6,11,Yt("#e6e9f2")],[.3,13,Yt("#e6e9f2")]],12)}let E=S.build();s.push(E);let w=new xe(E,h);w.name="world-village",n.add(w);let T=260,A=13,R=[],L=[],P=[],D=Yt("#7d564b"),C=Yt("#b28672"),I=Yt("#6d6a42"),U=new kt,k=e.fbm;for(let Y=0;Y<=A;Y++)for(let B=0;B<=T;B++){let Z=Y/A,Q=B/T*6.28318,at=1560+1750*Z,nt=B/T,pt=Math.cos(Q)*at,Lt=Math.sin(Q)*at,ot=Math.max(0,k(nt*2,.17)-.5)*2.6,ht=Math.max(0,k(nt*5,Z*.7+.2)-.42),mt=Math.sin(Math.min(1,Z*1.25)*Math.PI*.5),Mt=Math.exp(-(((Z-.28)/.16)**2)),ut=-3+mt*20+Mt*(ot*165+ht*130)+mt*ht*120*(.5+ot);R.push(pt,ut,Lt);let wt=k(nt*9+.3,Z*3);U.copy(D).lerp(C,Math.min(1,Math.max(0,(wt-.3)*2.2))),ut<16?U.lerp(I,.75):wt>.62&&U.lerp(I,.5),L.push(U.r,U.g,U.b)}for(let Y=0;Y<A;Y++)for(let B=0;B<T;B++){let Z=Y*(T+1)+B,Q=Z+T+1;P.push(Z,Z+1,Q,Z+1,Q+1,Q)}let z=new Se;z.setAttribute("position",new jt(R,3)),z.setAttribute("color",new jt(L,3)),z.setIndex(P),z.computeVertexNormals();let G=new Ze({vertexColors:!0,side:Me});s.push(z,G),G.onBeforeCompile=Y=>{Y.uniforms.uNoise={value:e.noise},Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let X=new xe(z,G);return X.frustumCulled=!1,X.name="world-hills",X.renderOrder=1,n.add(X),{group:n,spin:_,turbines:d,dispose(){s.forEach(Y=>Y.dispose())}}}function J0({layout:i,shared:t}){let e=new ze;e.name="world-life";let n=9,s=new Fn;s.setAttribute("position",new jt([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),s.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),s.setAttribute("aS",new wn(new Float32Array(Array.from({length:n*4},(y,v)=>(v*.6180339+.13)%1)),4)),s.instanceCount=n;let r=new Ye({side:Me,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new H(i.x1*.3,0,(i.z0+i.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),o=new xe(s,r);o.frustumCulled=!1,e.add(o);let a=new Cn,l=Yt("#1a1a1f"),c=Yt("#2f6fe0"),h=Yt("#c8362c"),m=Yt("#eef0f6");a.box(0,.9,-1.2,1.2,1.1,2.4,c),a.box(0,.9,.7,1.5,2,1.5,l),a.box(0,2.9,.7,1.7,.2,1.7,m);for(let y of[-1,1])a.box(y,0,.8,.55,1.8,1.8,l),a.box(y*.9,0,-1.8,.4,1.1,1.1,l);a.box(0,.9,5.2,2.3,1.7,5.4,h),a.box(0,0,6.2,2.1,.9,1,l);let d=a.build(),p=new Cn;p.box(0,.35,0,1.8,.75,4.3,m),p.box(0,1.1,.2,1.6,.6,2.3,l,0,m);for(let y of[-1.4,1.4])p.box(0,0,y,1.9,.65,.7,l);let f=p.build(),x=new Ze({vertexColors:!0}),u=new xe(d,x),g=new xe(f,x);e.add(u,g);let _=i.roads.filter(y=>y.axis===1).sort((y,v)=>y.pos-v.pos),M=_[0],b=i.roads[i.roads.length-1]===M?i.roads[0]:i.roads[i.roads.length-1],S=(y,v,E,w,T)=>{let A=(E%(w*2)+w*2)%(w*2),R=A<w?1:-1,L=(A<w?A:w*2-A)-w/2+(Math.max(-1200,v.a)+Math.min(1200,v.b))/2;v.axis?(y.position.set(L,-.05,v.pos+T*R),y.rotation.y=R>0?-Math.PI/2:Math.PI/2):(y.position.set(v.pos+T*R,-.05,L),y.rotation.y=R>0?Math.PI:0)};return{group:e,update(y){S(u,M,420+y*5,700,1.1),S(g,b,90+y*17,1200,1.1)},dispose(){s.dispose(),r.dispose(),d.dispose(),f.dispose(),x.dispose()}}}function j0({renderer:i,scene:t,fieldDef:e,quality:n="high"}){let s=n==="high";i.outputColorSpace=_n,i.toneMapping=Fo,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=As;let r={fog:t.fog,bg:t.background};t.fog=new ro(Jo,34e-5),t.background=new kt(Jo);let o=new ze;o.name="world",t.add(o);let a=s?86:78,l=s?4096:2048,c=190,h=new Po(ld,cd);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=s?.05:.09,h.shadow.radius=s?1.6:1.2;let m=new Co(hd,P0,ud);o.add(h,h.target,m);let d={noise:F0(),leaf:k0(),tuft:z0(),cloud:O0()},p=new H().crossVectors(new H(0,1,0),Vn).normalize(),f=new H().crossVectors(Vn,p).normalize(),x=H0(e),u=[],g={uTime:{value:0},uTuftC:{value:new H(0,0,100)},uCam:{value:new H},uFoc:{value:new H},uBoxC:{value:new H},uBoxR:{value:p},uBoxU:{value:f},uBoxH:{value:a*.995},noise:d.noise,fbm:Ns(6,5,401,.5),village:Z0(x),foot:u,blocked:(P,D,C)=>u.some(([I,U,k])=>Math.hypot(I-P,U-D)<k+C)},_={layout:x,tex:d,quality:n,shared:g},M=G0(_),b=W0({..._,land:M}),S=K0(_),y=Y0(_),v=X0(_),E=J0(_);o.add(M.mesh,b.mesh,S.group,y.group,v.group,E.group),o.traverse(P=>{P!==h&&P!==h.target&&!P.isLight&&(P.updateMatrix(),P.matrixAutoUpdate=P.parent===E.group)});let w=new H,T=new H,A=2*a/l,R=0;function L({dt:P=0,time:D,camera:C,focus:I}){R=D??R+P,g.uTime.value=R,C.getWorldDirection(w),w.y=0;let U=w.length();U>1e-4&&w.multiplyScalar(1/U);let k=34*U;g.uCam.value.copy(C.position),g.uFoc.value.set(I.x,0,I.z),g.uTuftC.value.x=C.position.x+w.x*k,g.uTuftC.value.y=C.position.z+w.z*k,T.set(I.x+w.x*24,0,I.z+w.z*24);let z=Math.round(T.dot(p)/A)*A,G=Math.round(T.dot(f)/A)*A,X=T.dot(Vn);T.set(0,0,0).addScaledVector(p,z).addScaledVector(f,G).addScaledVector(Vn,X),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector(Vn,c),S.spin(R),E.update(R)}return{sun:h,hemi:m,group:o,layout:x,turbines:S.turbines,counts:y.counts,update:L,dispose(){t.remove(o);for(let P of[M,b,S,y,v,E])P.dispose();for(let P in d)d[P].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),m.dispose(),t.fog=r.fog,t.background=r.bg}}}var Q0=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,tm=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,em=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,nm=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Hc(i){let t=new qi({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:i},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+Q0).replace("#include <fog_vertex>","#include <fog_vertex>"+tm),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+em+nm).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function im(){let i=new qi({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+Q0).replace("#include <fog_vertex>","#include <fog_vertex>"+tm),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+em+nm).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fauramin-glass-1",i}var Ui=Math.PI,Pb=i=>{let t=new kt(i);return[t.r,t.g,t.b]},de=(i,t=.5,e=0,n=.5,s=0)=>({c:Pb(i),r:t,m:e,d:n,l:s,glass:!1}),Lb={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},zs=(i,...t)=>de(Lb[i]??i,...t),$={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};$.glass={...de("#0d1a1e",.06,0,0),glass:!0};var gd=4e3,Db=131072;function ea(i,t,e=.95){{let f=0,x=0,u=0,g=0,_=i.length/3;for(let M=0;M<i.length;M+=3)f+=i[M]/_,x+=i[M+1]/_,u+=i[M+2]/_;for(let M=0;M<t.length;M+=3){let b=t[M]*3,S=t[M+1]*3,y=t[M+2]*3,v=i[b]-f,E=i[b+1]-x,w=i[b+2]-u,T=i[S]-f,A=i[S+1]-x,R=i[S+2]-u,L=i[y]-f,P=i[y+1]-x,D=i[y+2]-u;g+=v*(A*D-R*P)+E*(R*L-T*D)+w*(T*P-A*L)}if(g<0)for(let M=0;M<t.length;M+=3){let b=t[M+1];t[M+1]=t[M+2],t[M+2]=b}}let n=t.length/3,s=new Float64Array(n*3),r=new Float64Array(n*3),o=new Map,a=Math.cos(e),l=f=>((Math.round(i[f*3]*gd)+65536)*Db+Math.round(i[f*3+1]*gd)+65536)*131072+Math.round(i[f*3+2]*gd)+65536,c=new Array(i.length/3);for(let f=0;f<c.length;f++)c[f]=l(f);for(let f=0;f<n;f++){let x=t[f*3]*3,u=t[f*3+1]*3,g=t[f*3+2]*3,_=i[u]-i[x],M=i[u+1]-i[x+1],b=i[u+2]-i[x+2],S=i[g]-i[x],y=i[g+1]-i[x+1],v=i[g+2]-i[x+2],E=M*v-b*y,w=b*S-_*v,T=_*y-M*S,A=Math.hypot(E,w,T)||1e-12;if(s[f*3]=E,s[f*3+1]=w,s[f*3+2]=T,r[f*3]=E/A,r[f*3+1]=w/A,r[f*3+2]=T/A,!(A<1e-10))for(let R=0;R<3;R++){let L=c[t[f*3+R]],P=o.get(L);P?P.push(f):o.set(L,[f])}}let h=[],m=[],d=[],p=new Map;for(let f=0;f<n;f++)if(!(Math.hypot(s[f*3],s[f*3+1],s[f*3+2])<1e-10))for(let x=0;x<3;x++){let u=t[f*3+x],g=c[u],_=0,M=0,b=0;for(let E of o.get(g))(E===f||r[f*3]*r[E*3]+r[f*3+1]*r[E*3+1]+r[f*3+2]*r[E*3+2]>=a)&&(_+=s[E*3],M+=s[E*3+1],b+=s[E*3+2]);let S=Math.hypot(_,M,b)||1;_/=S,M/=S,b/=S;let y=p.get(g),v=-1;y||p.set(g,y=[]);for(let E of y)if(m[E*3]*_+m[E*3+1]*M+m[E*3+2]*b>.9995){v=E;break}v<0&&(v=h.length/3,h.push(i[u*3],i[u*3+1],i[u*3+2]),m.push(_,M,b),y.push(v)),d.push(v)}return{p:h,n:m,i:d}}var sm=new Map,lm=(i,t)=>{let e=sm.get(i);return e||sm.set(i,e=t()),e};function ss(i,t,e,n={}){let s=Math.min(n.b??.02,i*.45,t*.45,e*.45),{tx:r=1,tz:o=1,sx:a=0,sz:l=0,fy:c=0}=n;return lm(`b${i.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${s.toFixed(4)},${r},${o},${a},${l},${c}`,()=>{let h=[],m=[],d=(u,g,_,M)=>{let b=u*(i/2-(M===0?0:s)),S=g*(t/2-(M===1?0:s)),y=_*(e/2-(M===2?0:s)),v=S/t+.5;return h.push(b*(1+(r-1)*v)+a*v,S-(y<0?c*v*(-y/e*2):0),y*(1+(o-1)*v)+l*v),h.length/3-1},p={};for(let u of[-1,1])for(let g of[-1,1])for(let _ of[-1,1])for(let M of[0,1,2])p[`${u}${g}${_}${M}`]=d(u,g,_,M);let f=(u,g,_,M)=>p[`${u}${g}${_}${M}`],x=(u,g,_,M,b,S,y)=>{let v=U=>[h[U*3],h[U*3+1],h[U*3+2]],E=v(u),w=v(g),T=v(_),A=w[0]-E[0],R=w[1]-E[1],L=w[2]-E[2],P=T[0]-E[0],D=T[1]-E[1],C=T[2]-E[2],I=(R*C-L*D)*b+(L*P-A*C)*S+(A*D-R*P)*y;I>=0?m.push(u,g,_):m.push(u,_,g),M!==null&&(I>=0?m.push(u,_,M):m.push(u,M,_))};for(let u of[-1,1]){x(f(u,-1,-1,0),f(u,1,-1,0),f(u,1,1,0),f(u,-1,1,0),u,0,0),x(f(-1,u,-1,1),f(1,u,-1,1),f(1,u,1,1),f(-1,u,1,1),0,u,0),x(f(-1,-1,u,2),f(1,-1,u,2),f(1,1,u,2),f(-1,1,u,2),0,0,u);for(let g of[-1,1]){x(f(u,g,-1,0),f(u,g,1,0),f(u,g,1,1),f(u,g,-1,1),u,g,0),x(f(u,-1,g,0),f(u,1,g,0),f(u,1,g,2),f(u,-1,g,2),u,0,g),x(f(-1,u,g,1),f(1,u,g,1),f(1,u,g,2),f(-1,u,g,2),0,u,g);for(let _ of[-1,1])x(f(u,g,_,0),f(u,g,_,1),f(u,g,_,2),null,u,g,_)}}return ea(h,m,.98)})}function Ve(i,{closed:t=!0,caps:e=!0,crease:n=.75,loop:s=!1,flip:r=!1}={}){let o=i[0].length,a=[],l=[];for(let m of i)for(let d of m)a.push(d[0],d[1],d[2]);let c=i.length,h=(m,d,p)=>r?l.push(m,p,d):l.push(m,d,p);for(let m=0;m<(s?c:c-1);m++)for(let d=0;d<(t?o:o-1);d++){let p=m*o+d,f=m*o+(d+1)%o,x=(m+1)%c*o+(d+1)%o,u=(m+1)%c*o+d;h(p,f,x),h(p,x,u)}if(e&&!s)for(let[m,d]of[[0,1],[c-1,0]]){let p=[0,0,0];for(let x of i[m])p[0]+=x[0]/o,p[1]+=x[1]/o,p[2]+=x[2]/o;let f=a.length/3;a.push(...p);for(let x=0;x<o;x++){let u=m*o+x,g=m*o+(x+1)%o;d?h(f,g,u):h(f,u,g)}}return ea(a,l,n)}function we(i,t=24,{a0:e=0,a1:n=Ui*2,closed:s=!1,crease:r=.6,scallop:o=0}={}){let a=Math.abs(n-e)>Ui*2-1e-6,l=[],c=a?t:t+1;for(let h=0;h<c;h++){let m=e+(n-e)*h/t,d=Math.cos(m),p=Math.sin(m),f=o&&h%2?1-o:1;l.push(i.map(([x,u],g)=>{let _=g===0||!o||u<.05?u:u*f;return[x,_*d,_*p]}))}return Ve(l,{closed:s,caps:s&&!a,loop:a,crease:r})}var rs=(i,t,e=12,n=.12)=>lm(`cx${i},${t},${e},${n}`,()=>{let s=Math.min(n*i,t*.3),r=t/2;return we([[-r,0],[-r,i-s],[-r+s,i],[r-s,i],[r,i-s],[r,0]],e)});function os(i,t,{up:e=[0,1,0],caps:n=!0,crease:s=.7,scale:r=null}={}){let o=i.map(f=>new H(...f)),a=e?new H(...e):null,l=new H(1,0,0),c=new H,h=new H,m=new H,d=new H,p=o.map((f,x)=>{c.set(0,0,0),x>0&&c.add(d.subVectors(f,o[x-1]).normalize()),x<o.length-1&&c.add(d.subVectors(o[x+1],f).normalize()),c.normalize(),a?(h.crossVectors(c,a),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),m.crossVectors(h,c).normalize();let u=r?r[x]:1;return t.map(([g,_])=>[f.x+h.x*g*u+m.x*_*u,f.y+h.y*g*u+m.y*_*u,f.z+h.z*g*u+m.z*_*u])});return Ve(p,{caps:n,crease:s,flip:!0})}var yd=(i,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Ui*2)*i,Math.sin(n/t*Ui*2)*i]),na=(i,t,e=0)=>e?[[i/2-e,t/2],[-i/2+e,t/2],[-i/2,t/2-e],[-i/2,-t/2+e],[-i/2+e,-t/2],[i/2-e,-t/2],[i/2,-t/2+e],[i/2,t/2-e]]:[[i/2,t/2],[-i/2,t/2],[-i/2,-t/2],[i/2,-t/2]];function Os(i,t){return new xr(i.map(n=>new H(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function Ge(i,t,e,n,s,r,o="xy",a=4,l=0){let c=[],h=(m,d,p,f)=>{for(let x=0;x<=a;x++){let u=f+x/a*Ui/2;c.push([l+m+Math.cos(u)*p,d+Math.sin(u)*p])}};return h(i-n,e-n,n,0),h(-i+n,e-n,n,Ui/2),h(-i+s,t+s,s,Ui),h(i-s,t+s,s,Ui*1.5),c.map(([m,d])=>o==="xy"?[m,d,r]:[m,r,d])}function ni(i,t,e=.012){let n=i.map(p=>new Rt(p[0],p[1]));Hn.area(n)<0&&n.reverse();let s=n.length,r=n.map((p,f)=>{let x=n[(f+s-1)%s],u=n[(f+1)%s],g=p.clone().sub(x).normalize(),_=u.clone().sub(p).normalize(),M=-(g.y+_.y),b=g.x+_.x,S=Math.hypot(M,b)||1,y=e/Math.max(.35,Math.sqrt((1+g.dot(_))/2));return new Rt(p.x+M/S*y,p.y+b/S*y)}),o=[],a=[],l=Hn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),m=(p,f)=>{let x=o.length/3;for(let u of p)o.push(f,u.y,u.x);return x},d=[m(r,c),m(n,c-h),m(n,-c+h),m(r,-c)];for(let p of l)a.push(d[0]+p[0],d[0]+p[2],d[0]+p[1]),a.push(d[3]+p[0],d[3]+p[1],d[3]+p[2]);for(let p=0;p<3;p++)for(let f=0;f<s;f++){let x=d[p]+f,u=d[p]+(f+1)%s,g=d[p+1]+(f+1)%s,_=d[p+1]+f;a.push(x,u,g,x,g,_)}return ea(o,a,.9)}var Nb=new Xt,xd=new Xt,rm=new qe,Vc=new Mn,Gc=new H,om=new H(1,1,1),zn=new H,vd=new H(0,0,1),Qo=new H,ta=new H,_d=class{constructor(t,e,n,s){this.rig=t,this.obj=e,this.index=n,this.base=s,this.pre=s.clone()}add(t,e,n=[0,0,0],s=null,r=null){return Vc.set(s?.[0]??0,s?.[1]??0,s?.[2]??0),rm.setFromEuler(Vc),Gc.set(n[0],n[1],n[2]),om.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,Nb.compose(Gc,rm,om))}addM(t,e,n){xd.multiplyMatrices(this.pre,n);let s=xd.elements,r=e.glass?this.rig.glass:this.rig.solid,o=r.pos.length/3,a=xd.determinant()<0,{p:l,n:c,i:h}=t,m=s[5]*s[10]-s[9]*s[6],d=s[8]*s[6]-s[4]*s[10],p=s[4]*s[9]-s[8]*s[5],f=s[9]*s[2]-s[1]*s[10],x=s[0]*s[10]-s[8]*s[2],u=s[8]*s[1]-s[0]*s[9],g=s[1]*s[6]-s[5]*s[2],_=s[4]*s[2]-s[0]*s[6],M=s[0]*s[5]-s[4]*s[1],b=a?-1:1;for(let S=0;S<l.length;S+=3){let y=l[S],v=l[S+1],E=l[S+2],w=c[S],T=c[S+1],A=c[S+2];r.pos.push(s[0]*y+s[4]*v+s[8]*E+s[12],s[1]*y+s[5]*v+s[9]*E+s[13],s[2]*y+s[6]*v+s[10]*E+s[14]);let R=(m*w+f*T+g*A)*b,L=(d*w+x*T+_*A)*b,P=(p*w+u*T+M*A)*b,D=Math.hypot(R,L,P)||1;r.nor.push(R/D,L/D,P/D),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(a)for(let S=0;S<h.length;S+=3)r.idx.push(o+h[S],o+h[S+2],o+h[S+1]);else for(let S=0;S<h.length;S++)r.idx.push(o+h[S]);return this}box(t,e,n,s,r,o,a){return this.add(ss(t,e,n,a),s,r,o)}cyl(t,e,n,s,r,o=12){return this.add(rs(t,e,o),n,s,r)}bar(t,e,n,s,r={}){Qo.set(...t),ta.set(...e),zn.subVectors(ta,Qo);let o=zn.length();zn.normalize();let a=Math.abs(zn.y)>.98?Gc.set(0,0,1):Gc.set(0,1,0),l=new H().crossVectors(a,zn).normalize(),c=new H().crossVectors(zn,l),h=new Xt().makeBasis(l,c,zn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let m=rs(n,o,r.seg??8,.2);return this.addM(m,s,h.multiply(new Xt().makeRotationY(-Ui/2)))}return this.addM(ss(n[0],n[1],o,{b:r.b??Math.min(n[0],n[1])*.14}),s,h)}hose(t,e,n=$.hose,s=10,r=6){return this.add(os(Os(t,s),yd(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Xt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Xt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let s=this.pre;return Vc.set(...e??[0,0,0]),this.pre=s.clone().multiply(new Xt().compose(new H(...t),new qe().setFromEuler(Vc),new H(1,1,1))),n(),this.pre=s,this}},am=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),ks=class{constructor(t){this.group=new ze,this.group.name=t,this.bones=[],this.solid=am(),this.glass=am(),this.meshes=[],this.lamps=new re(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],s=!1){let r=new $e;if(r.name=t,r.position.set(...n),e&&s){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let o=new Xt;s&&o.makeTranslation(-n[0],-n[1],-n[2]);let a=new _d(this,r,this.bones.length,o);return this.bones.push(r),a}ram(t,e,n,s,r,o=.045,a=$.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],o,a,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],o*1.18,$.black,{seg:10}),l.cyl(o*.9,o*3,$.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],o*.52,$.chrome,{seg:8}),c.cyl(o*.85,o*3,$.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new H(...e),pb:n.obj,b:new H(...s),barrel:l.obj,rod:c.obj})}link(t,e,n,s=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let o=this.bone(t+"E"),a=this.bone(t+"F");return s&&(o.cyl(s,s*1.5,$.iron,[0,0,0],null,10),a.cyl(s,s*1.5,$.iron,[0,0,0],null,10)),{bar:r.obj,e1:o.obj,e2:a.obj}}placeLink(t,e,n){zn.subVectors(n,e);let s=zn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(vd,zn.multiplyScalar(1/s)),t.bar.scale.set(1,1,s),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,Qo),this.toGroup(t.pb,t.b,ta),zn.subVectors(ta,Qo).normalize(),t.barrel.position.copy(Qo),t.barrel.quaternion.setFromUnitVectors(vd,zn),t.rod.position.copy(ta),t.rod.quaternion.setFromUnitVectors(vd,zn.negate())}build(){let t=this.bones.map(()=>new Xt);this.skeleton=new lo(this.bones,t),this.material=Hc(this.lamps),this.glassMaterial=this.glass.idx.length?im():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let s=new Se,r=e.pos.length/3,o=new Uint8Array(r*4);for(let h=0;h<r;h++)o[h*4]=255;s.setAttribute("position",new jt(e.pos,3));let a=new Int8Array(r*4);for(let h=0;h<r;h++)a[h*4]=Math.round(e.nor[h*3]*127),a[h*4+1]=Math.round(e.nor[h*3+1]*127),a[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new Wi(a,4);s.setAttribute("normal",new Sn(l,3,0,!0)),s.setAttribute("color",new jt(e.col,3)),s.setAttribute("aSurf",new un(new Uint8Array(e.surf.map(Math.round)),4)),s.setAttribute("skinIndex",new un(new Uint8Array(e.bone),4)),s.setAttribute("skinWeight",new un(o,4,!0)),s.setIndex(r>65535?new Ms(e.idx,1):new bs(e.idx,1));let c=new ao(s,n);c.bind(this.skeleton,new Xt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var Bs=Math.PI;function ia(i,t,e=0){let{R:n,w:s,rim:r,lugs:o=21,lugH:a=.055,rimMat:l,dish:c=.1,seg:h=40,hub:m=.13,nuts:d=10,inner:p=!0}=t,f=s/2,x=n-a,u=x-r;i.add(we([[-f*.74,r-.03],[-f*.8,r+u*.1],[-f*.99,r+u*.42],[-f*.98,r+u*.68],[-f*.84,x-.022],[-f*.4,x-.002],[0,x+.004],[f*.4,x-.002],[f*.84,x-.022],[f*.98,r+u*.68],[f*.99,r+u*.42],[f*.8,r+u*.1],[f*.74,r-.03]],h,{crease:.9}),$.rubber,[e,0,0]);let g=f*1.05/n,_=Math.min(.036*n/1.02,Bs*n/o*.24)/n,M=[[-.02,x-.01,n-.004,0,.9],[f*.45,x-.012,n,.5,1],[f*.93,x-.04,n-.014,1,1.15],[f*1.02,r+u*.72,r+u*.8,1.08,1]];for(let v of[1,-1])for(let E=0;E<o;E++){let w=(E+(v>0?0:.5))/o*Bs*2;i.add(Ve(M.map(([T,A,R,L,P],D)=>{let C=w+L*g,I=_*P,U=D===3?.03:0,k=(z,G,X)=>[X*v+e,G*Math.cos(z),G*Math.sin(z)];return[k(C-I*1.25,A,T),k(C-I*.8,R,T+U),k(C+I*.8,R,T+U),k(C+I*1.25,A,T)]}),{crease:.5}),$.tread)}let b=c,S=f*.74;i.add(we([[S-b-.07,r-.075],[S-b-.07,r-.02],[S,r+.02],[S+.02,r+.035],[S+.05,r+.03],[S+.05,r-.01],[S+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S-.045,r-.02],[-S-.045,r+.03],[-S,r+.02],[-S+.1,r-.02],[-S+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S+.06,0],[-S+.06,r-.03],[-S+.1,r-.03],[-S+.1,0]],24,{crease:.5}),$.chassis,[e,0,0]),i.add(we([[S-b-.12,0],[S-b-.12,r*.96],[S-b-.05,r-.05],[S-b-.03,r*.78],[S-b+.05,r*.6],[S-b+.06,r*.42],[S-b+.02,m*1.25],[S-b+.02,0]],28,{crease:.5}),l,[e,0,0]);let y=t.windows??8;for(let v=0;v<y;v++){let E=(v+.5)/y*Bs*2,w=r*.79;i.add(ss(.03,r*.13,r*.24,{b:.012}),$.black,[e+S-b-.024,w*Math.cos(E),w*Math.sin(E)],[E,0,0])}for(let v=0;v<d;v++){let E=v/d*Bs*2,w=r*.36;i.add(rs(.021,.05,6,.2),$.steel,[e+S-b+.06,w*Math.cos(E),w*Math.sin(E)])}i.add(rs(m,.22,16,.25),t.hubMat??l,[e+S-b+.08,0,0]),i.add(rs(m*.55,.06,12,.3),$.iron,[e+S-b+.2,0,0]),p&&i.add(rs(m*1.5,.12,14),$.chassis,[e-S+.02,0,0])}function Xc(i,t,e,n,s=0,r=0,o=0,a=!0){let l=e/2;i.within([s,r,o],null,()=>{if(i.add(we([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),$.rubber),i.add(we([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),i.add(rs(t*.16,e*1.05,8),$.iron),a)for(let c=0;c<14;c++){let h=c/14*Bs*2;i.add(ss(e*.86,.022,.035,{b:.006}),$.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Wc=class{constructor(t,e,n,s,r,o){let a=t-s,l=e-r,c=Math.hypot(a,l),h=Math.atan2(l,a),m=Math.asin((n-o)/c);this.at=-(h+m),this.ab=-(h-m)+0,this.c=[t,e,n,s,r,o];let d=Math.sqrt(c*c-(n-o)**2);this.run=d,this.T=this.at,this.B=Bs-(h-m),this.l0=n*(this.B-this.T),this.l1=o*(Bs*2-(this.B-this.T)),this.len=this.l0+this.l1+d*2}at_(t,e){let[n,s,r,o,a,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,m,d;if(t<this.l0)c=this.T+t/r,h=n,m=s,d=r;else if((t-=this.l0)<this.run){c=this.B;let p=t/this.run;h=n+(o-n)*p,m=s+(a-s)*p,d=r+(l-r)*p}else if((t-=this.run)<this.l1)c=this.B+t/l,h=o,m=a,d=l;else{t-=this.l1,c=this.T;let p=t/this.run;h=o+(n-o)*p,m=a+(s-a)*p,d=l+(r-l)*p}return e.a=c,e.z=h+Math.sin(c)*d,e.y=m+Math.cos(c)*d,e}};var Fe=Math.PI,Fb=i=>{let t=i.colors;return{body:zs(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:zs(t.accent,.34,0,.3),rim:zs(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Yc(i,t,e){let{z0:n,z1:s,y0:r,y1:o,wb:a,wt:l,rf:c=.12,rr:h=-.1,pr:m=.035,mid:d=.5}=e,p=n+(s-n)*d,f=(w,T,A)=>[a+(l-a)*w,r+(o-r)*w,T+A*w],x=.012,u=w=>{let T=a+(l-a)*w-x,A=r+(o-r)*w,R=n+c*w+x,L=s+h*w-x,P=.07;return[[-T,A,L],[-T,A,R],[-T*.5,A,R-P],[T*.5,A,R-P],[T,A,R],[T,A,L],[T*.5,A,L+.03],[-T*.5,A,L+.03]]};i.add(Ve([u(.02),u(.98)],{caps:!1,crease:.3}),$.glass),i.sym(()=>{i.bar(f(0,n,c),f(1,n,c),[.065,.09],t.cab),i.bar(f(0,s,h),f(1,s,h),[.075,.1],t.cab),i.bar(f(0,p,0),f(1,p,0),[.05,.06],t.cab),i.bar(f(0,n,0),f(0,s,0),[.07,.08],t.cab),i.bar(f(.985,n,c),f(.985,s,h),[.06,.06],t.cab),i.bar([a*1.02,r+.62,p-.1],[a*1.04,r+.62,p-.34],.014,$.steel)});let g=f(0,n,0),_=f(0,s,0);i.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),i.bar([-_[0],r,s],[_[0],r,s],[.07,.08],t.cab);let M=.42,b=f(M,s,h);i.bar([-b[0],b[1]-.25,b[2]+.02],[b[0],b[1]-.25,b[2]+.02],[.03,.035],t.cab),i.bar([-.08,b[1]+.55,s+h*.85+.05],[.28,b[1]+.15,s+h*.6+.05],.009,$.black);let S=p+.18,y=r+.5;i.box(a*1.86,.05,s-n-.06,$.black,[0,r+.02,(n+s)/2]),i.box(.5,.42,.44,$.black,[0,r+.24,S]),i.box(.52,.12,.5,$.seat,[0,y,S],null,{b:.05}),i.box(.48,.62,.12,$.seat,[0,y+.36,S+.26],[.14,0,0],{b:.05}),i.box(.2,.32,.6,$.plastic,[.4,y+.03,S-.05],null,{b:.04}),i.box(.26,.2,.03,$.gloss,[.5,y+.42,S-.4],[-.3,-.35,0]),i.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],$.plastic),i.add(we([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),$.black,[0,r+.72,n+.46],[0,0,Fe/2-0].map((w,T)=>T===0?0:w));let v=e.shirt??de("#b8452f",.9,0,0),E=e.hat??t.body;i.add(Ve([Ge(.17,-.1,.1,.08,.08,y+.05,"xz"),Ge(.2,-.12,.12,.1,.1,y+.34,"xz"),Ge(.19,-.1,.1,.09,.09,y+.5,"xz"),Ge(.07,-.06,.06,.05,.05,y+.58,"xz")]),v,[0,0,S+.06]),i.add(we([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),$.skin,[0,y+.68,S+.04],[0,0,Fe/2]),i.add(we([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),E,[0,y+.69,S+.04],[0,0,Fe/2]),i.box(.16,.018,.14,E,[0,y+.72,S-.12],[.12,0,0]),i.sym(()=>{i.bar([.2,y+.44,S+.04],[.25,y+.2,S-.14],.05,v),i.bar([.25,y+.2,S-.14],[.13,y+.24,n+.5],.04,$.skin),i.bar([.1,y+.08,S],[.12,y+.06,S-.38],.075,$.denim),i.bar([.12,y+.06,S-.38],[.12,r+.06,S-.44],.06,$.denim)})}function Zc(i,t,e,{z0:n,z1:s,w:r,y:o,h:a,r:l=.16,crown:c=.3}){let h=(n+s)/2,m=(s-n)/2,d=(p,f,x)=>Ge(r*p,h-m*p-(x??0),h+m*p,l*p,l*p,f,"xz",4);i.add(Ve([d(.9,o-.05),d(.94,o)],{crease:.5}),e),i.add(Ve([d(.95,o-.005),d(1,o+a*.16),d(1.005,o+a*.42),d(.96,o+a*.68),d(.82,o+a*.88),d(.5,o+a*.985),d(.2,o+a)],{crease:.95}),t)}var sa=(i,t,e,n,s,r,o,a=.045,l=.07,c=16)=>i.add(we([[e,s-l*.2],[e,s+a],[n-.05,s+a],[n,s+a*.5],[n+.01,s-l],[n-.025,s-l],[n-.05,s]],c,{a0:r,a1:o,closed:!0,crease:.7}),t);function Kc(i,t,e,n,s,r=.42){i.sym(()=>{i.hose([[e,n,s],[e+r*.6,n+.04,s-.1],[e+r,n-.06,s-.12]],.018,$.black,6),i.box(.2,.36,.06,$.black,[e+r+.02,n-.24,s-.12],[0,.18,0],{b:.03}),i.box(.16,.3,.012,$.chrome,[e+r+.02,n-.24,s-.086],[0,.18,0],{b:.004})})}var ra=(i,t,e,n)=>{i.cyl(.05,.06,$.black,[t,e,n],[0,0,Fe/2],10),i.add(we([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),$.amber,[t,e+.02,n],[0,0,Fe/2])},ki=(i,t,e,n,s=1,r=$.lamp,o=0)=>{i.box(.17,.11,.07,$.black,[t,e,n],[0,o,0],{b:.02}),i.box(.14,.08,.02,r,[t,e,n+.035*s],[0,o,0],{b:.008})};function bd(i,t,e,n,s,r=.065){i.bar([t,n,e],[t,n+(s-n)*.62,e],r*1.45,$.black,{seg:14});for(let o=0;o<6;o++)i.box(.018,(s-n)*.075,.012,$.gloss,[t,n+(s-n)*(.1+o*.09),e+r*1.45],null,{b:.003});i.add(os(Os([[t,n+(s-n)*.55,e],[t,s-.14,e],[t,s-.03,e+.03],[t,s+.03,e+.12]],8),yd(r*.8,12),{up:null}),$.chrome),i.cyl(r*.62,.02,$.gloss,[t,s+.034,e+.128],[0,Fe/2,.55],10)}function Jc(i,t,{zb:e,y:n=.95,w:s=.46,zh:r}){i.box(s*1.55,.62,.5,$.chassis,[0,n-.08,e-.22],null,{b:.05}),i.box(.3,.34,.12,$.iron,[0,n+.24,e+.04],null,{b:.03}),i.sym(()=>{i.box(.07,.16,.5,$.iron,[s*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),i.bar([s*.88,.62,e-.25],[s*.88,.62,e+.02],[.08,.14],$.iron)}),i.box(.34,.12,.1,$.black,[.26,n+.2,e+.07],null,{b:.02});for(let o=0;o<4;o++)i.cyl(.028,.06,[$.redRef,$.amberRef,$.hydr,$.steel][o],[.14+o*.075,n+.2,e+.13],[0,Fe/2,0],8);i.cyl(.035,.24,$.steel,[0,n-.22,e+.1],[0,Fe/2,0],8),i.box(.26,.2,.18,$.black,[0,n-.1,e+.1],null,{b:.03}),i.box(.14,.05,Math.max(.3,r-e+.35),$.iron,[0,.46,(e+r)/2-.12])}var Md=(i,t,e,n,s=1)=>{i.box(.24*s,.13,.07,$.black,[t,e,n],null,{b:.02}),i.box(.12*s,.09,.02,$.red,[t+.05*s,e,n+.034],null,{b:.006}),i.box(.07*s,.09,.02,$.amberRef,[t-.06*s,e,n+.034],null,{b:.006})},jc=(i,t,e,n,s,r,o,a=$.gloss)=>{for(let l=0;l<r;l++){let c=n+(s-n)*(l+.5)/r;i.box(.02,o,Math.abs(s-n)/r*.55,a,[t,e,c],[0,0,0],{b:.006})}};function cm(i,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},s=t.wheelbase,r=i.bone("chassis"),o=i.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,$.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,$.chassis,{seg:14}),r.box(.46,.34,1.7,$.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-s],[.62,.72,-s],[.2,.2],e.dark),r.cyl(.05,1.5,$.steel,[0,.62,-s+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,$.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],$.black)}),Jc(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let a=(c,h,m,d,p)=>Ge(h,m,d,p,.05,c,"xy",4);o.add(Ve([a(-1.42,.44,1.3,2.24,.18),a(-2.2,.45,1.28,2.21,.2),a(-3,.44,1.25,2.12,.21),a(-3.55,.41,1.2,1.99,.22),a(-3.84,.37,1.16,1.84,.22),a(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),o.add(Ve([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,m])=>[[-m,h-.03,c],[m,h-.03,c],[m-.05,h+.035,c],[-m+.05,h+.035,c]]),{crease:.5}),e.body),o.box(.24,.02,.5,$.black,[0,2.245,-1.85],[-.02,0,0]),o.box(.74,.6,2.35,$.black,[0,1.08,-2.65],null,{b:.06}),o.add(Ve([Ge(.31,.86,1.46,.12,.08,-3.98),Ge(.34,.84,1.5,.13,.08,-3.86),Ge(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),$.black);for(let c=0;c<6;c++)o.box(.5,.018,.03,$.gloss,[0,.96+c*.075,-3.99]);o.sym(()=>{jc(o,.432,1.55,-2.1,-3.35,9,.3),o.add(ni([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),o.box(.2,.1,.05,$.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),o.box(.12,.09,.05,$.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?$.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,$.iron,[0,.74,-3.86]),o.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Yc(o,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Zc(o,e.body,$.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])ki(o,c,2.93,.4),ki(o,c,2.93,-1.55,-1);for(let c of[-.28,.28])ki(o,c,2.93,-1.57,-1);ra(o,-.52,3.22,.1),Kc(o,e,.7,2.72,-1.36,.5),bd(o,.58,-1.7,1.5,3.12),o.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,$.black,{seg:12}),o.cyl(.1,.12,$.black,[-.58,2.4,-1.7],[0,0,Fe/2]),o.within([0,1.03,0],null,()=>o.sym(()=>{sa(o,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),sa(o,$.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),o.add(ni([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),o.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),o.sym(()=>{Md(o,.74,1.7,1)}),o.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),o.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=hm(i,r,n,{xr:1,xf:.97,wb:s,fender:c=>sa(c,$.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:o,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function hm(i,t,e,{xr:n,xf:s,wb:r,fender:o}){let a=[];for(let l of[1,-1]){let c=i.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Fe,0],()=>ia(c,e.rear)),a.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=i.bone("k"+l,null,[l*s,e.front.R-.015,-r]);h.box(.2,.4,.24,$.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,$.chassis,[-l*.18,0,0],null,14),o&&(h.within([0,0,0],null,()=>{if(l<0){let d=h.pre;h.pre=d.clone().multiply(new Xt().makeScale(-1,1,1)),o(h),h.pre=d}else o(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],$.black));let m=i.bone("wf"+l,h,[0,0,0]);m.within([0,0,0],[0,l>0?0:Fe,0],()=>ia(m,e.front)),a.push({o:m.obj,R:e.front.R,x:l*s,z:-r,k:h.obj})}return a}function Ub(i,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},s=t.wheelbase,r=de("#f3f1e6",.34,0,.3),o=i.bone("chassis"),a=i.bone("body",null,[0,.8,-1.1],!0);o.box(.5,.5,2,$.chassis,[0,.82,-.75],null,{b:.09}),o.bar([-.62,.86,0],[.62,.86,0],.13,$.chassis,{seg:14}),o.box(.34,.26,1.4,$.chassis,[0,.66,-2.2],null,{b:.05}),o.bar([-.6,.54,-s],[.6,.54,-s],[.14,.14],e.dark),Jc(o,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),o.sym(()=>{o.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)o.box(.28,.035,.34,$.iron,[.66,.42+h*.27,-1.02])});let l=(h,m,d,p,f,x=.1)=>Ge(m,d,p,f,x,h,"xy",6);a.add(Ve([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),a.add(Ve([Ge(.27,.84,1.24,.17,.09,-3.2,"xy",5),Ge(.29,.82,1.26,.18,.1,-3.1,"xy",5),Ge(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),a.add(Ve([Ge(.21,.89,1.19,.13,.06,-3.215,"xy",5),Ge(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),$.black);for(let h=-3;h<=3;h++)a.box(.018,.26,.02,$.chrome,[h*.052,1.03,-3.22]);a.sym(()=>{a.add(we([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Fe/2,0]),a.cyl(.118,.03,$.chrome,[.33,1.38,-3.13],[0,Fe/2,0],18),a.cyl(.095,.03,$.head,[.33,1.38,-3.145],[0,Fe/2,0],16),jc(a,.397,1.24,-1.75,-2.6,7,.2),a.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)o.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});o.box(.32,.1,.5,$.iron,[0,.66,-2.95]),a.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Yc(a,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Zc(a,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])ki(a,h,2.57,.3);for(let h of[-.46,.46])ki(a,h,2.57,-1.32,-1);ra(a,.4,2.85,.02),Kc(a,e,.62,2.4,-1.1,.34),a.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,$.black,{seg:12}),a.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,$.chrome,{seg:10}),a.box(.09,.012,.09,$.chrome,[.26,2.63,-1.88],[.5,0,0]),a.within([0,.86,0],null,()=>a.sym(()=>{sa(a,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),a.add(ni([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),a.sym(()=>{a.add(we([[0,0],[0,.07],[.05,.06],[.07,0]],12),$.red,[.8,1.36,.89],[0,-Fe/2,0]),a.cyl(.085,.05,$.chrome,[.8,1.36,.875],[0,Fe/2,0],14)}),a.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=hm(i,o,n,{xr:.8,xf:.74,wb:s,fender:h=>sa(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:a,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function kb(i,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},s=t.wheelbase,r=-s/2,o=i.bone("chassis"),a=i.bone("front",null,[0,0,r],!0),l=i.bone("bodyR",null,[0,1,-.4],!0),c=i.bone("body",a,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[p,f]of[[o,0],[a,-s]])p.bar([-1.7,1.02,f],[1.7,1.02,f],.19,$.chassis,{seg:14}),p.sym(()=>p.cyl(.3,.3,$.chassis,[.4,1.02,f],null,18)),p.box(.62,.52,1.5,$.chassis,[0,1,f],null,{b:.08});o.sym(()=>o.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),a.sym(()=>a.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),o.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),o.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),a.box(.44,.1,.7,$.iron,[0,1.18,r-.22],null,{b:.03}),a.box(.44,.1,.7,$.iron,[0,.84,r-.22],null,{b:.03}),o.cyl(.11,.78,$.steel,[0,1,r],[0,0,Fe/2],14);for(let p of[1,-1])i.ram(o,[p*.52,1,-1],a,[p*.52,1,-.72+0],.95,.06,$.black);Jc(o,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,$.iron,[0,1.75,-.32]);for(let p=0;p<6;p++)l.box(.8,.02,.05,$.chassis,[0,1.78,-1+p*.27]);l.add(we([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,$.chrome,[.3,2.31,-.82],[0,0,Fe/2]),l.sym(()=>l.box(.06,.6,.08,$.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,$.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,$.black,[1.2,2.235,-.42]),Md(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,$.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,$.black,[0,1.62,.71]);let m=(p,f,x,u,g)=>Ge(f,x,u,g,.04,p,"xy",3);c.add(Ve([m(-3.1,.56,1.3,2.5,.12),m(-4.3,.56,1.28,2.44,.12),m(-5.3,.54,1.26,2.34,.13),m(-5.72,.52,1.24,2.24,.14),m(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,$.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let p=0;p<8;p++)c.box(.56,.03,.1,$.gloss,[0,2.505-p*.0155,-3.6-p*.25],[-.062,0,0]);c.box(.86,.72,.08,$.black,[0,1.72,-5.83],null,{b:.03});for(let p=0;p<7;p++)c.box(.78,.03,.05,$.iron,[0,1.45+p*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,$.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,$.black,[.562,2.2,-4.4],[-.045,0,0]),jc(c,.555,1.75,-3.5,-5.2,10,.42)}),a.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),a.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,$.black,[1.2,2.235,-4.5]);for(let p=0;p<4;p++)c.box(.4,.035,.2,$.iron,[1.3,.75+p*.36,-2.8+p*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],$.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],$.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,$.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Yc(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Zc(c,e.body,$.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,$.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let p of[-.8,-.5,.5,.8])ki(c,p,3.52,-1.68),ki(c,p,3.52,-3.56,-1);ra(c,-.8,3.78,-1.85),ra(c,.8,3.78,-1.85),Kc(c,e,.92,3.3,-3.3,.5);for(let p of[1,-1])bd(c,p*.74,-3.66,2.25,3.95,.085);let d=[];for(let[p,f]of[[o,0],[a,-s]])for(let x of[1,-1]){let u=i.bone("w",p===a?a:null,[0,n.R-.02,f],p===a),g=u.pre;u.pre=new Xt,u.within([0,0,0],[0,x>0?0:Fe,0],()=>{ia(u,{...n,dish:.26,inner:!1,hub:.1},h[0]),ia(u,n,h[1]),u.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),d.push({o:u.obj,R:n.R,x:x*1.22,z:f})}return{body:c,bodyR:l,front:a,wheels:d,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function zb(i,t,e){let n=i.bone("chassis"),s=i.bone("body",null,[0,1,-1.5],!0),r=1.14,o=.66,a=e.accent,l=new Wc(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],m=72,d=[[-o/2,0],[-o/2,.035],[o/2,.035],[o/2,0]];for(let u=0;u<m;u++){l.at_(u/m*l.len,c);let g=Math.cos(c.a),_=Math.sin(c.a);h.push(d.map(([M,b])=>[M,c.y+g*b,c.z+_*b]))}let p=Ve(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,$.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,$.chassis,{seg:14}),n.box(1.7,.26,.4,$.chassis,[0,.82,-2],null,{b:.05}),Jc(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let f=[];n.sym(()=>{n.add(p,$.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,$.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let u of[1,-1]){let g=(_,M,b,S)=>{let y=i.bone("tw",null,[u*r,M,_]);y.within([0,0,0],[0,u>0?0:Fe,0],()=>{if(S){y.add(we([[-.27,b-.09],[-.27,b-.01],[.27,b-.01],[.27,b-.09]],32,{closed:!0}),$.black),y.add(we([[.02,0],[.02,b-.1],[.16,b-.09],[.2,b-.14],[.12,b*.62],[.16,b*.3],[.2,0]],28,{crease:.5}),e.dark);for(let v=0;v<10;v++){let E=v/10*Fe*2,w=b*.74;y.box(.06,b*.24,b*.2,$.gloss,[.165,w*Math.cos(E),w*Math.sin(E)],[E,0,0],{b:.02})}y.cyl(b*.26,.2,e.body,[.2,0,0],null,18);for(let v=0;v<8;v++){let E=v/8*Fe*2;y.cyl(.022,.05,$.steel,[.3,b*.19*Math.cos(E),b*.19*Math.sin(E)],null,6)}}else{y.add(we([[.03,0],[.03,b],[.25,b],[.27,b-.03],[.24,b*.6],[.26,0]],18,{crease:.5}),$.black),y.add(we([[-.25,0],[-.25,b],[-.03,b],[-.03,0]],18),$.black),y.cyl(b*.4,.05,e.dark,[.27,0,0],null,12);for(let v=0;v<5;v++){let E=v/5*Fe*2;y.box(.02,b*.2,b*.16,$.steel,[.265,b*.66*Math.cos(E),b*.66*Math.sin(E)],[E,0,0])}}}),f.push({o:y.obj,R:b,x:u*r,z:_})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let _ of[-.95,-1.5,-2.05])g(_,.33,.235,!1)}let x=(u,g,_,M,b)=>Ge(g,_,M,b,.03,u,"xy",2);s.add(Ve([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),s.add(Ve([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),$.gloss),s.box(.8,.66,2.3,$.black,[0,1.16,-3],null,{b:.06}),s.add(Ve([Ge(.34,.84,1.5,.1,.06,-4.27,"xy",2),Ge(.39,.82,1.56,.1,.06,-4.1,"xy",2),Ge(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),$.black);for(let u=0;u<5;u++)s.box(.56,.022,.03,e.body,[0,.95+u*.1,-4.275]);s.sym(()=>{s.add(ni([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),a,[.498,0,0],[0,-.03,0]),jc(s,.487,1.62,-2.2,-3.4,7,.3),s.box(.24,.07,.06,$.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),s.box(.14,.06,.05,$.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),s.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Yc(s,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Zc(s,e.body,$.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),s.sym(()=>s.box(.13,.05,1.7,a,[.74,3.31,-.75],[0,0,-.1],{b:.02})),s.box(.9,.08,.7,$.black,[0,3.34,-.5],null,{b:.03}),s.box(1.7,.07,.16,$.black,[0,3.18,.24],null,{b:.03});for(let u of[-.72,-.44,.44,.72])ki(s,u,3.09,.16);for(let u of[-.7,-.35,.35,.7])ki(s,u,3.12,-1.68,-1);return ra(s,.7,3.33,.02),Kc(s,e,.86,2.95,-1.5,.52),bd(s,.68,-1.98,1.7,3.35,.075),s.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,$.black,{seg:12}),s.sym(()=>{s.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),s.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),s.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),s.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),s.box(.5,.02,1.2,$.black,[r,1.96,-.2]),Md(s,r+.1,1.62,1.08,1.2);for(let u=0;u<3;u++)s.box(.42,.035,.2,$.iron,[r+.1,1+u*.28,-1.72+u*.06])}),s.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),s.box(.66,.18,.03,$.black,[0,1.64,.4],[-.08,0,0]),{body:s,wheels:f,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:o}}}var Ob={verdant:cm,bluebell:Ub,goliath:kb,rustler:zb},qc=new $e,Ur={},$c=(i,t,e)=>i<t?t:i>e?e:i,ii=i=>Number.isFinite(i)?i:0;function Sd(i){let t=new ks("tractor-"+i.id),e=Fb(i),n=(Ob[i.id]??cm)(t,i,e);t.build();let s=null,r=null;if(n.track){let{path:w,bw:T}=n.track,A=Math.round(w.len/.17),R=new ks("lug"),L=R.bone("b");for(let D of[1,-1])L.box(T*.52,.055,.062,$.tread,[D*T*.235,.03,D>0?0:.03],[0,D*.32,0],{b:.012});L.box(.07,.09,.07,$.tread,[0,-.07,0],null,{b:.015}),R.build();let P=R.meshes[0].geometry;P.deleteAttribute("skinIndex"),P.deleteAttribute("skinWeight"),r=Hc(t.lamps),s=new fn(P,r,A*2),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(Di),t.group.add(s),t.tris+=P.index.count/3*A*2,n.lugN=A,R.material.dispose()}let o=n.body.obj.position.clone(),a=n.bodyR?.obj.position.clone(),l=n.wheels.map((w,T)=>T*.7),c=[0,0],h=Math.max(...n.wheels.map(w=>Math.abs(w.x))),m=NaN,d=0,p=0,f=0,x=0,u=0,g=0,_=0,M=0,b=new H(...n.exhaust);function S(){let{path:w,x:T}=n.track,A=n.lugN,R=w.len/A;for(let L=0;L<2;L++)for(let P=0;P<A;P++){w.at_(P*R+c[L],Ur);let D=.035;qc.position.set(L?-T:T,Ur.y+Math.cos(Ur.a)*D,Ur.z+Math.sin(Ur.a)*D),qc.rotation.set(Ur.a,0,0),qc.updateMatrix(),s.setMatrixAt(L*A+P,qc.matrix)}s.instanceMatrix.needsUpdate=!0}let y={group:t.group,rig:t,drawCalls:t.meshes.length+(s?1:0),tris:t.tris,exhaustPoint(w){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,v.copy(b).sub(E),w),w.applyMatrix4(t.group.matrixWorld)},update(w,T){let A=ii(w.x),R=ii(w.z),L=ii(w.yaw),P=ii(w.v),D=ii(w.rpm),C=ii(w.load);f+=T;let I=0,U=0;m===m&&(I=-(Math.sin(L)*(A-m)+Math.cos(L)*(R-d)),U=Math.atan2(Math.sin(L-p),Math.cos(L-p)),Math.hypot(A-m,R-d)>15&&(I=U=0)),m=A,d=R,p=L;let k=1/(1-$c(ii(w.slip),0,.5)*.8),z=ii(w.steer),G=ii(w.artic);for(let ht=0;ht<n.wheels.length;ht++){let mt=n.wheels[ht],Mt=I+U*mt.x;mt.k&&(Mt/=Math.max(.6,Math.cos(z))),l[ht]=(l[ht]-Mt*k/mt.R)%(Fe*2),mt.o.rotation.x=l[ht]}if(s&&(c[0]-=(I+U*n.track.x)*k,c[1]-=(I-U*n.track.x)*k,S()),Math.abs(z)>1e-4){let ht=i.wheelbase/Math.tan(z);for(let mt of n.wheels)mt.k&&(mt.k.rotation.y=-Math.atan(i.wheelbase/(ht-mt.x)))}else for(let ht of n.wheels)ht.k&&(ht.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-G,t.updateRams());let X=.25+D*.75,Y=1+C*.8,B=-.012*C,Z=Math.min(T,.033);_+=((B-g)*160-_*14)*Z,g+=_*Z;let Q=Math.sin(f*71.3)*.0011*Y*X,at=Math.sin(f*83.1+1)*.0016*Y*X+g,nt=Math.sin(f*59.7+2)*.0013*Y*X,pt=$c(ii(w.pitch),-.2,.2),Lt=-$c(ii(w.roll),-.2,.2);if(n.body.obj.position.set(o.x+Q,o.y+at,o.z),n.body.obj.rotation.set(pt,0,Lt+nt),n.bodyR&&(n.bodyR.obj.position.set(a.x,a.y+at*.6,a.z),n.bodyR.obj.rotation.set(pt*.5,0,Lt*.8+nt*.5)),T>0){let ht=(P-u)/Math.max(T,.001);u=P;let mt=w.brake>.05||Math.abs(P)>.3&&ht*Math.sign(P)<-2.2?1:0;x+=(mt-x)*Math.min(1,T*14),M+=($c(C*2,0,1)-M)*Math.min(1,T*3)}let ot=f*1.5%1;t.lamps.set(.12+x*2.6,.25+M*.9,.25+2.4*Math.max(0,1-Math.abs(ot-.2)*9)+1.6*Math.max(0,1-Math.abs(ot-.42)*10),.7)},dispose(){s&&(s.geometry.dispose(),r.dispose(),s.dispose()),t.dispose()}},v=new H,E=new H;{let w=n.body.obj;for(;w!==t.group;)E.add(w.position),w=w.parent}return y.update({rpm:.2},0),m=NaN,y}var In=Math.PI,um={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},th=i=>({body:zs(i.color,.34,0,.2),dark:de(i.dark,.42,.05,.5),hi:zs(i.color,.28,0,.12)}),Td=(i,t)=>{let e=i.pre;i.pre=e.clone().multiply(new Xt().makeScale(-1,1,1)),t(),i.pre=e},as=i=>(i.pre=new Xt,i),wd=new Map;function Bb(i,t=.27,e=.05,n=.026){let s=`${i.toFixed(3)},${t},${e},${n}`;if(wd.has(s))return wd.get(s);let r=(l,c)=>[0,-c*i,l*t/.27],o=Os([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),a=os(o,na(n,e),{up:[1,0,0],crease:.8});return wd.set(s,a),a}function Hb(i,t,e,n,s,r,o={}){i.add(Bb(s,o.back,o.w),$.tine,[t,e,n]),i.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),i.add(ss(o.share??.1,.022,.2,{b:.006}),$.worn,[t,e-s+.035,n-.055*((o.back??.27)/.27)],[.62,0,0]),o.spring&&i.add(we([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),$.iron,[t,e-.01,n+.09])}function dm(i,t,e,n,s,r,o,{t:a=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),m=(r+o)/2;i.box(h,a,a,t.body,[c,s,r],null,{b:.018}),i.box(h,a,a,t.body,[c,s,o],null,{b:.018}),i.box(h,a*.62,a*.62,t.dark,[c,s-.02,m],null,{b:.012});for(let d=0;d<=l;d++){let p=x=>e+(n-e)*(.03+.94*x/l),f=p(d);i.box(.09,a*.72,o-r,t.body,[f,s,m],null,{b:.014}),d<l&&i.bar([d%2?f:p(d+1),s+.005,r+.04],[d%2?p(d+1):f,s+.005,o-.04],[.07,.07],t.hi)}}function Ad(i,t,e,n,s,{w:r=.46,low:o=.62,top:a=1.24,back:l=n+.55}={}){i.sym(()=>{i.add(ni([[e-.07,o-.1],[e+.09,o-.1],[e+.24,a-.05],[e+.2,a+.07],[e+.06,a+.07],[e-.05,o+.16]],.05),t.body,[r-.06,0,0]),i.cyl(.03,.2,$.steel,[r,o,e],null,10),i.bar([r-.06,o+.04,e+.05],[r-.02,s,n],[.09,.12],t.body),i.bar([r-.1,a-.02,e+.14],[r-.02,s+.05,l],[.07,.09],t.body)}),i.box(r*2-.06,.1,.1,t.body,[0,a,e+.13],null,{b:.02}),i.box(r*2-.06,.1,.1,t.dark,[0,o+.02,e+.06],null,{b:.02}),i.box(.16,.16,.14,t.dark,[0,a+.02,e+.05],null,{b:.03}),i.cyl(.028,.2,$.steel,[0,a+.03,e+.02],null,10)}var Hs=(i,t,e,n,s,r)=>{for(let o of s){for(let a of r?[0]:[-.06,.06])i.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,o+a],null,{b:.02});r||i.cyl(.042,.24,$.steel,[e,n,o],[0,In/2,0],10)}},eh=(i,t,e,n)=>{i.box(.22,.1,.05,$.black,[t,e,n],null,{b:.015}),i.box(.09,.07,.02,$.red,[t+.05,e,n+.028],null,{b:.006}),i.box(.08,.07,.02,$.amberRef,[t-.055,e,n+.028],null,{b:.006})},mm=(i,t,e,n)=>{i.box(.26,.26,.02,$.white,[t,e,n],null,{b:.005});for(let s=-1;s<=1;s++)i.box(.055,s?.14:.3,.012,$.redRef,[t+s*.075,e-s*.075,n+.01],[0,0,.785],{b:.003})},gm=(i,t,e,n)=>{i.box(.24,.12,.14,$.hydr,[t,e,n],null,{b:.02});for(let s=0;s<4;s++)i.cyl(.018,.05,$.steel,[t-.08+s*.053,e+.08,n],[0,0,In/2],6)};function fm(i,t,e,n){let s=th(t),r=Object.fromEntries(t.sections.map(R=>[R.id,R])),o=-t.hitchToWork,a=n?.86:.8,l=a+.17,c=n?.17:.15,h=n?-.62:-.46,m=n?.66:.5,d=(h+m)/2,p=[h,d,m],f=a-.05+.1,x=[],u=[],g=t.furrow.spacing/2,_=Math.floor(t.width/g/2)*2,M=-(_-1)/2*g,b=(R,L,P)=>{for(let D=0;D<_;D++){let C=M+D*g;C<L||C>=P||Hb(R,C,a-.05,p[[0,2,1,2][D%4]],f,s,{back:n?.3:.27,w:n?.06:.05,spring:D%2===0,share:n?.13:.1})}},S=de("#6f6c6a",.42,.85,.5),y=(R,L,P)=>{let D=P-L-.16,C=.21,I=(L+P)/2,U=as(i.bone("roller",R,[I,.19,1.2],!0));for(let k of[-.5,-.17,.17,.5])U.add(we([[-.012,.03],[-.012,C],[.012,C],[.012,.03]],18,{closed:!0}),s.dark,[k*D,0,0]);for(let k=0;k<10;k++){let z=[];for(let G=0;G<=6;G++){let X=k/10*In*2+G/6*1.1;z.push([(G/6-.5)*D,Math.cos(X)*C,Math.sin(X)*C])}U.add(os(z,na(.03,.03)),S)}U.cyl(.03,D+.1,$.iron,[0,0,0],null,8),x.push({o:U.obj,R:C,x:I});for(let k of[-1,1])R.bar([I+k*(D/2+.05),.19,1.2],[I+k*(D/2+.05),a,m],[.03,.09],s.body);R.bar([L+.1,.5,1.02],[P-.1,.5,1.02],[.07,.07],s.body)},v=(R,L,P,D=.31)=>{let C=as(i.bone("gauge",R,[L,D,P],!0)),I=P>0?P-.22:P+.22;Xc(C,D,.2,s.body),x.push({o:C.obj,R:D,x:L});for(let U of[-1,1])R.bar([L+U*.15,D,P],[L+U*.15,a-.02,I],[.03,.09],s.dark);R.bar([L-.17,a-.02,I],[L+.17,a-.02,I],[.09,.09],s.dark),R.bar([L,a-.02,I],[L,a-.02,P>0?m:h],[.09,.09],s.dark)},E=r.C.a,w=r.C.b;dm(e,s,E+.14,w-.14,a,h,m,{t:c,rungs:8}),b(e,E,w),Ad(e,s,o,h,a,{w:.46,top:n?1.34:1.24,back:m}),e.sym(()=>{Hs(e,s,w,l,[h,m],!1),e.bar([w-.14,a,h],[w-.14,a,m],[.1,c],s.body)}),n&&(y(e,E,-.02),y(e,.02,w),e.sym(()=>e.bar([1.3,a+.04,h],[.36,1.34,o+.14],[.08,.08],s.body))),e.within([0,a+.02,m+.02],[.5,0,0],()=>{let R=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,R],[.085,.085],s.hi),eh(e,.24,.09,R+.03)}),e.bar([-.4,0,R],[.4,0,R],[.085,.085],s.hi)}),gm(e,0,a+.13,d);for(let R of[1,-1])v(e,R*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,a+.2,.02],[.6,a+.26,.06],[1.3,a+.12,.12],[1.7,a+.13,.1]],.016));for(let R of[1,-1])e.hose([[R*.04,a+.15,0],[R*.07,a+.17,-.36],[R*.08,1.36,o+.1],[.06+R*.05,1.2,o-.35]],.018,$.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},A={};for(let R of n?["R","R2","L","L2"]:["R","L"]){let L=r[R],P=L.hinge>0?1:-1,D=L.parent?A[L.parent]:e,C=A[R]=i.bone(R,D,[L.hinge,l,0],!0),I=Math.min(Math.abs(L.a),Math.abs(L.b)),U=Math.max(Math.abs(L.a),Math.abs(L.b)),k=R.length===1,z=k?c:c*.9,G=n&&k?U-.14:U-.06,X=()=>{dm(C,s,I+.14,G,a,h,m,{t:z,rungs:k?5:4});for(let at of[I+.14,G-.02])C.bar([at,a,h],[at,a,m],[.1,z],s.body);Hs(C,s,I,l,[h,m],!0),C.add(ni([[-.1,a],[.1,a],[.06,l+.1],[-.06,l+.1]],.14),s.dark,[I+.42,0,d]),n&&k&&Hs(C,s,U,l,[h,m],!1),(!n||!k)&&(C.box(.03,.12,.12,$.amberRef,[U-.03,a,m-.2]),mm(C,U-.24,a+.17,m+.09),C.box(.03,.4,.04,s.dark,[U-.24,a+.1,m+.06])),C.hose([[I-.12,a+.12,m-.14],[I+.05,l+.1,m-.14],[I+.35,a+.1,m-.14],[I+1.6,a+.08,m-.14]],.014)};P<0?Td(C,X):X();let Y=P>0?I:-U,B=P>0?U:-I;b(C,Y,B),n&&y(C,Y,B),(!n||!k)&&v(C,P*(U-.95),n?-1.1:-.96,.29);let Z=P*(I-(k?1.75:1.6)),Q=L.parent?r[L.parent].hinge:0;D.box(.14,.14,.16,s.dark,[Z,a+.08,d],null,{b:.03}),i.ram(D,[Z-Q,a+.1-(L.parent?l:0),d],C,[P*.42,.07,d],k?1.3:1.15,k?.062:.052),u.push({id:R,o:C.obj,k:T[R]*P})}return{wings:u,spins:x,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function Vb(i,t,e){let n=th(t),s=.74,r=t.furrow.spacing,o=[],a=[],l=.31,c=l-.09,h=-.78,m=.8,d=.22,p=[-.98,.34,1],f=we([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=we([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),u=os(Os([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),na(.026,.06),{up:[1,0,0]}),g=(v,E,w,T,A)=>{let R=(E+w)/2,L=w-E,P=Math.round(L/r),D=I=>(I-(P-1)/2)*(L/P),C=as(i.bone("gang",v,[R,c,T],!0));C.obj.rotation.order="YXZ",C.obj.rotation.y=A*d;for(let I=0;I<P;I++)C.add(f,I%2?$.worn:$.steel,[D(I),0,0],null,[A,1,1]),I<P-1&&C.add(x,$.iron,[D(I)+L/P/2,0,0]),C.box(.012,.05,.12,$.iron,[D(I)-A*.04,.09,0],[I,0,0],{b:.003});C.cyl(.024,L*.98,$.iron,[0,0,0],null,6);for(let I of[-1,1])C.cyl(.05,.05,$.steel,[I*L*.485,0,0],null,6);o.push({o:C.obj,R:l,x:R}),v.within([R,0,T],[0,A*d,0],()=>{v.box(L*.98,.13,.13,n.body,[0,s-.06,0],null,{b:.018});for(let I of[-.36,.36])v.add(u,n.dark,[I*L,s-.09,0]),v.box(.09,.09,.11,$.iron,[I*L,c,0],null,{b:.02});for(let I=0;I<P;I++)v.bar([D(I)+A*.09,s-.1,.09],[D(I)+A*.03,l+.02,.17],[.045,.012],n.dark)})},_=(v,E,w)=>{let T=(E+w)/2,A=w-E,R=Math.max(2,Math.round(A/.95));for(let L of[-.98,-.3,.34,1])v.box(A,.11,.11,n.body,[T,s+.06,L],null,{b:.016});for(let L=0;L<=R;L++)v.box(.1,.1,2.05,n.body,[E+A*(.03+.94*L/R),s+.04,.01],null,{b:.016})};_(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,m,-1),g(e,.04,2.12,m,1);let M=s+.2;e.sym(()=>{Hs(e,n,2.2,M,p,!1),e.bar([1,s+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,s+.1,.34],[.07,.07],n.body),eh(e,1.5,s+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),gm(e,0,1.63,-.62);for(let v of["R","L"]){let E=t.sections.find(P=>P.id===v),w=E.hinge>0?1:-1,T=i.bone(v,e,[E.hinge,M,0],!0),A=w>0?2.24:-4.98,R=w>0?4.98:-2.24,L=()=>{_(T,2.34,4.94),Hs(T,n,2.2,M,p,!0),T.add(ni([[-.1,s],[.1,s],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,$.amberRef,[4.96,s+.05,.6]),mm(T,4.7,s+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,s+.16,1.05])};w<0?Td(T,L):L(),g(T,A,R,h,-w),g(T,A,R,m,w),i.ram(e,[w*.52,1.46,-.62],T,[w*.65,.2,-.62],1.5,.055),a.push({id:v,o:T.obj,k:w})}let b=as(i.bone("axle",e,[0,s,-.52],!0));b.cyl(.07,2.6,$.chassis,[0,0,0],null,12),b.sym(()=>{for(let v of[.62,1.12])b.bar([v,0,0],[v,0,.8],[.09,.13],n.dark);b.cyl(.04,.6,$.iron,[.87,0,.8],null,8)});for(let v of[1,-1]){let E=i.bone("tw",b,[v*.87,0,.8]);Xc(E,.38,.32,n.hi),o.push({o:E.obj,R:.38,x:v*.87,road:!0})}let S=Math.hypot(t.hitchToWork-.98,.26),y=as(i.bone("drawbar",e,[0,s,-.98],!0));y.sym(()=>{y.bar([.95,0,0],[.09,0,-S+.42],[.13,.16],n.body),y.cyl(.05,.24,$.steel,[.95,0,0],null,10)}),y.box(1.05,.1,.1,n.body,[0,0,-S*.38],null,{b:.02}),y.box(.22,.17,.5,n.dark,[0,0,-S+.3],null,{b:.03}),y.add(we([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),$.iron,[0,0,-S],[0,0,In/2]),y.bar([.2,-.36,-S+.75],[.2,.34,-S+.75],.04,$.iron),y.box(.18,.02,.18,$.iron,[.2,-.36,-S+.75]),y.box(.3,.2,.36,$.plastic,[0,.17,-S+1],null,{b:.04});for(let v of[1,-1])y.hose([[v*.05,.1,-S+1],[v*.05,.42,-S+.5],[v*.05,.55,-S],[.1+v*.05,.6,-S-.45]],.018);return{wings:a,spins:o,lift:.4,tilt:0,trailed:!0,axle:b.obj,axleY:s,axleL:.8,wheelR:.38,drawbar:y.obj,dbAt:[0,s,-.98],pin:.48}}function Gb(){let e=(a,l,c)=>[.05+.5*Math.pow(a,1.25)+l*(-.13+.46*a*a)+.1*l*l*a-c*.8,.02+l*(.62-.1*a)+.16*a*a*(1-l)-c*.15,-.02+1.02*a-l*.03*(1-a)+.1*l*a+c*.4],n=[],s=[],r=(a,l,c)=>a*13*8+l*8+c;for(let a of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,a*.022));let o=(a,l,c,h)=>s.push(a,l,c,a,c,h);for(let a=0;a<12;a++)for(let l=0;l<7;l++)o(r(0,a,l),r(0,a,l+1),r(0,a+1,l+1),r(0,a+1,l)),o(r(1,a,l),r(1,a+1,l),r(1,a+1,l+1),r(1,a,l+1));for(let a=0;a<12;a++)o(r(0,a,0),r(0,a+1,0),r(1,a+1,0),r(1,a,0)),o(r(0,a,7),r(1,a,7),r(1,a+1,7),r(0,a+1,7));for(let a=0;a<7;a++)o(r(0,0,a),r(1,0,a),r(1,0,a+1),r(0,0,a+1)),o(r(0,12,a),r(0,12,a+1),r(1,12,a+1),r(1,12,a));return ea(n,s,.7)}function Wb(i,t,e){let n=th(t),s=-t.hitchToWork,r=1,o=.2,a=[],l=Gb();Ad(e,n,s,s+.5,r,{w:.42,top:1.3,back:s+.6}),e.box(.56,.5,.34,n.dark,[0,r,s+.52],null,{b:.06}),e.cyl(.17,.36,$.iron,[0,r,s+.78],[0,In/2,0],18);let c=as(i.bone("roll",e,[0,r,0],!0));c.bar([0,0,s+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,s+.96],[0,In/2,0],18);let h=_=>[1.6-.8*_,-1.42+.74*_],[m,d]=h(-.45),[p,f]=h(4.5);c.bar([m,0,d],[p,0,f],[.2,.2],n.body),c.bar([.02,0,s+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let x=()=>{for(let _=0;_<5;_++){let[M,b]=h(_),S=-r-o,y=r+o;c.within([M-.36,S,b-.42],null,()=>{c.add(l,$.worn),c.box(.07,.09,.42,$.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,$.steel,[-.02,.1,.46],null,{b:.01}),c.add(os(Os([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,y-.12,.34],[.36,y-.02,.42]],8),na(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,y-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,S+.36,b-.86],null,()=>c.add(l,$.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,S+.55,b-.72],[M+.02,-.08,b-.1],[.05,.08],n.dark)}};x(),c.mirrorY(x);let u=i.bone("pend",c,[p+.1,0,f-.05]);u.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),u.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=i.bone("dw",u,[.18,-r+.36,.42]);Xc(g,.36,.24,n.hi),a.push({o:g.obj,R:.36,x:0}),eh(c,p,0,f+.14);for(let _ of[1,-1])i.ram(e,[_*.3,r+.42,s+.66],c,[-_*.13,.02,s+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[_*.3,r+.34,s+.58],null,{b:.02}),e.hose([[_*.1,r+.4,s+.6],[_*.09,1.52,s+.2],[.08+_*.06,1.25,s-.4]],.018);return{wings:[],spins:a,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:u.obj,flipLift:.62}}function Xb(i,t,e){let n=th(t),s=-t.hitchToWork,r=[],o=[],a=[],l=.42,c=.25,h=.72,m=l+.3,d=(f,x,u)=>{let g=u-x-.06,_=as(i.bone("packer",f,[(x+u)/2,c-.02,h],!0)),M=Math.round(g/.115);_.cyl(c*.78,g,$.iron,[0,0,0],null,22);let b=we([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),S=ss(.05,.035,.05,{b:.008});for(let y=0;y<M;y++){let v=(y-(M-1)/2)*g/M;_.add(b,$.steel,[v,0,0]);for(let E=0;E<8;E++){let w=(E/8+y%4/32)*In*2;_.add(S,$.worn,[v,Math.cos(w)*c,Math.sin(w)*c],[w,0,0])}}r.push({o:_.obj,R:c,x:(x+u)/2})},p=(f,x,u)=>{let g=(x+u)/2,_=u-x,M=y=>[[y,l-.08,-.3],[y,l+.02,-.33],[y,l+.13,-.2],[y,l+.13,.2],[y,l+.02,.33],[y,l-.08,.3]];f.add(Ve([M(x+.02),M(u-.02)],{crease:.3}),n.body),f.box(_-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let y=0;y<=3;y++)f.box(.05,.14,.42,n.dark,[x+.08+(_-.16)*y/3,l+.17,0],null,{b:.012});let b=Math.round(_/.25);for(let y=0;y<b;y++)f.cyl(.05,.03,$.iron,[x+.125+y*.25,l+.14,y%2?.1:-.1],[0,0,In/2],8);for(let y of[x+.03,u-.03])f.add(ni([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[y,0,0]),f.add(ni([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[y,0,0]);f.box(_-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let y of[x+.2,u-.2])f.bar([y,l+.1,h+.3],[y,l+.16,.22],[.05,.07],n.body);f.box(_-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let S=Math.round(_/.12);for(let y=0;y<S;y++)f.box(.055,.17,.016,n.dark,[x+.08+y*(_-.16)/(S-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let y=0;y<b;y++){let v=as(i.bone("rotor",f,[x+_*(y+.5)/b,l-.1,0],!0));v.box(.2,.05,.07,$.iron,[0,0,0],null,{b:.012});for(let E of[-1,1])v.box(.07,.38,.018,$.worn,[E*.085,-.2,0],null,{b:.005});o.push({o:v.obj,d:y%2?1:-1})}};p(e,-1.5,1.5),d(e,-1.5,1.5),Ad(e,n,s,-.12,m,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,$.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,$.iron,[0,l+.42,-.32],[0,In/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,$.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),Hs(e,n,1.5,m,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),eh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,s+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let f of["R","L"]){let x=t.sections.find(S=>S.id===f),u=x.hinge>0?1:-1,g=i.bone(f,e,[x.hinge,m,0],!0),_=u>0?1.5:-3,M=u>0?3:-1.5;p(g,_,M),d(g,_,M);let b=()=>{Hs(g,n,1.5,m,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,$.amberRef,[2.99,l+.05,.2])};u<0?Td(g,b):b(),i.ram(e,[u*.62,l+.56,.17],g,[u*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[u*.62,l+.4,.17],null,{b:.02}),a.push({id:f,o:g.obj,k:u})}return{wings:a,spins:r,rotors:o,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var pm={talon16:(i,t,e)=>fm(i,t,e,!1),leviathan24:(i,t,e)=>fm(i,t,e,!0),ripsaw10:Vb,heritage5:Wb,featherbed6:Xb},qb={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},Ed=()=>new H,Qc=(i,t,e)=>i<t?t:i>e?e:i,Xn=(i,t=0)=>Number.isFinite(i)?i:t;function Rd(i,t){let e=new ks("implement-"+i.id),n=e.bone("frame"),s=(pm[i.id]??pm[qb[i.kind]])(e,i,n),r=um[t?.id]??um.verdant,o=t?.rearAxleToHitch??1.25,a=s.trailed?null:{r:e.link("low",[.06,.1],$.iron,.05),l:e.link("low",[.06,.1],$.iron,.05),t:e.link("top",.032,$.steel,.045),tb:e.link("topb",.048,$.redRef,0),rr:e.link("rod",.024,$.steel,.03),rl:e.link("rod",.024,$.steel,.03)},l=s.pto?e.link("pto",.06,$.black,0):null;e.build();let c=Ed(),h=Ed(),m=Ed(),d={x:0,z:0,c:1,s:0},p=new H(0,0,-1),f=e.lamps,x=s.spins.map((D,C)=>C*.9);f.set(.12,0,0,0);let u=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],_=NaN,M=0,b=0,S=0,y=NaN,v=0,E=0,w=0,T=0,A=(D,C,I)=>{let U=D[0]*C,k=D[2];return I.set(d.x+U*d.c+k*d.s,D[1],d.z-U*d.s+k*d.c)},R=(D,C,I)=>e.toGroup(n.obj,I.set(D[0]*C,D[1],-i.hitchToWork+D[2]),I),L={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,update(D,C,I){S+=I;let U=Math.min(I,.033),k=Xn(D.x),z=Xn(D.z),G=Xn(D.yaw),X=Xn(C?.v),Y=Qc(Xn(D.lower),0,1),B=1-Y,Z=0,Q=0;_===_&&(Z=-(Math.sin(G)*(k-_)+Math.cos(G)*(z-M)),Q=Math.atan2(Math.sin(G-b),Math.cos(G-b)),Math.hypot(k-_,z-M)>15&&(Z=Q=0)),_=k,M=z,b=G;let at=Xn(C?.x)-k,nt=Xn(C?.z)-z,pt=Math.cos(G),Lt=Math.sin(G),ot=Xn(C?.yaw)-G,ht=-(i.hitchToWork+o);d.x=at*pt-nt*Lt,d.z=at*Lt+nt*pt,d.c=Math.cos(ot),d.s=Math.sin(ot),(!C||Math.hypot(d.x,d.z)>i.hitchToWork+o+1)&&(d.x=0,d.z=ht,d.c=1,d.s=0);let mt=0;if(s.roll){let gt=Qc(Xn(D.flip,1),0,1),K=In*P(D.side===-1?-1:1,gt);mt=Math.sin(Math.abs(Math.sin(K))*In/2)*s.flipLift,s.roll.rotation.z=K,s.pend.rotation.z=-K}let Mt=B*(.65+.35*B*(3-2*B))*s.lift+mt;y!==y||I===0?(y=Mt,v=0):(v+=((Mt-y)*900-v*34)*U,y+=v*U);let ut=D.working?Math.min(1,Math.abs(X)/8):0;n.obj.position.y=Math.max(-.05,y)+(Math.sin(S*47)+Math.sin(S*29.3))*.004*ut,n.obj.rotation.set(-B*s.tilt+Math.sin(S*37)*.0016*ut,0,Math.sin(S*23.7)*.0012*ut);for(let gt of s.wings){let K=D.wings?.[gt.id];K&&(gt.o.rotation.z=gt.k*Xn(K.ref??K.angle)+Math.sign(gt.k)*(Xn(K.flex)+Math.sin(S*33+gt.k)*.0018*ut))}let wt=Qc(1-B*2.2,0,1);for(let gt=0;gt<s.spins.length;gt++){let K=s.spins[gt];x[gt]=(x[gt]-(Z+Q*K.x)*(K.road?1:wt)/K.R)%(In*2),K.o.rotation.x=x[gt]}if(s.rotors){T=(T+I*(3+15*Y)*(.3+Xn(C?.rpm)*.9))%(In*2);for(let gt=0;gt<s.rotors.length;gt++)s.rotors[gt].o.rotation.y=T*s.rotors[gt].d+gt%2*In/2}if(s.trailed){let gt=n.obj.position.y;s.axle.rotation.x=Math.asin(Qc((s.axleY+gt-s.wheelR)/s.axleL,-1,1)),c.set(d.x+o*d.s,s.pin,d.z+o*d.c),m.set(s.dbAt[0],s.dbAt[1]+gt,s.dbAt[2]),s.drawbar.quaternion.setFromUnitVectors(p,c.sub(m).normalize())}else{for(let gt=-1;gt<=1;gt+=2)A(r.low,gt,c),R(s.low,gt,h),e.placeLink(gt>0?a.r:a.l,c,h),m.lerpVectors(c,h,.6),A(r.arm,gt,c),e.placeLink(gt>0?a.rr:a.rl,c,m);A(u,1,c),R(s.top,1,h),e.placeLink(a.t,c,h),m.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(a.tb,c,m),l&&(A(g,1,c),e.toGroup(n.obj,h.set(s.pto[0],s.pto[1],s.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),I>0){let gt=(X-E)/Math.max(I,.001);E=X;let K=Math.abs(X)>.3&&gt*Math.sign(X)<-2.2?1:0;w+=(K-w)*Math.min(1,I*14),f.x=.12+w*2.4}},dispose(){e.dispose()}};function P(D,C){let I=C*C*(3-2*C);return D>0?1-I:I}return L.update({wings:Object.fromEntries(i.sections.filter(D=>D.hinge!=null).map(D=>[D.id,{angle:D.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),_=NaN,L}var Vs=12,$b=0,Cd=1,xm=2,Yb=0,Zb=1,vm=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,Kb=vm+`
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
}`,Jb=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,jb=vm+`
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
}`,Qb=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,nh=class{constructor(t,e,n,s){this.cap=e,this.data=new Float32Array(e*Vs),this.buf=new Lo(this.data,Vs,1),this.buf.setUsage(Di);let r=this.geo=new Fn;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Sn(this.buf,4,0)),r.setAttribute("iB",new Sn(this.buf,4,4)),r.setAttribute("iC",new Sn(this.buf,4,8)),r.instanceCount=0,this.mesh=new xe(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=s,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*Vs+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,s,r,o,a,l,c,h,m,d){let p=this.data,f=this.head*Vs;p[f]=t,p[f+1]=e,p[f+2]=n,p[f+3]=s,p[f+4]=r,p[f+5]=o,p[f+6]=a,p[f+7]=l,p[f+8]=c,p[f+9]=h,p[f+10]=m,p[f+11]=d,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,s+l>this.dieAt&&(this.dieAt=s+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*Vs,this.r0.count=(Math.min(n,this.cap)-this.from)*Vs,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*Vs,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}};function _m({scene:i,quality:t="high"}){let e=t!=="low",n=e?1:.4,s=Math.random,r={uTime:{value:0},uSun:{value:new H(.25,.93,-.27)},uSunCol:{value:new kt(3,2.85,2.6)},uSky:{value:new kt(.75,.85,1)},uGnd:{value:new kt(.4,.3,.2)}},o=new wo(.62,0);{let P=o.attributes.position;for(let D=0;D<P.count;D++){let C=P.getX(D),I=P.getY(D),U=P.getZ(D);P.setXYZ(D,C*(1+I*.25),I*(1-C*.3),U*(1+C*.35))}o.computeVertexNormals()}let a=new Ci(1,1),l=new nh(o,e?4096:1300,new Ye({uniforms:r,vertexShader:Kb,fragmentShader:Jb}),1),c=new nh(a,e?640:180,new Ye({uniforms:r,vertexShader:jb,fragmentShader:Qb,transparent:!0,depthWrite:!1}),6);i.add(l.mesh,c.mesh);let h=0,m=1/60,d=NaN,p=0,f=0,x=-9,u=0,g=0,_=0,M=0,b=0,S=null,y=null,v=0,E=Array.from({length:4},()=>({t:0,dur:0,x:0,z:0,carry:0}));function w(){v++,i.traverse(P=>{P.isDirectionalLight&&(!S||P.intensity>S.intensity)&&(S=P),P.isHemisphereLight&&(y=P)})}let T=(P,D,C,I,U,k,z=1)=>{let G=s();l.add(P,D,C,h-s()*m,I,U,k,.4+s()*.5,(.028+.075*G*G*G)*z,$b,s(),s())},A=(P,D,C,I,U,k,z,G,X=1)=>l.add(P,D,C,h-s()*m,I,U,k,G,(.07+s()*.09)*X,z,s(),s()),R=(P,D,C,I,U,k,z,G,X)=>c.add(P,D,C,h-s()*m,I,U,k,z,G,Yb,s(),X),L={emitSoil(P,D,C,I,U,k,z=.6){let G=-Math.sin(C),X=-Math.cos(C),Y=Math.cos(C),B=-Math.sin(C),Z=d===d&&h-x<.25,Q=Z?(P-d)*G+(D-p)*X:U*m,at=Z?Math.atan2(Math.sin(C-f),Math.cos(C-f)):0;Math.abs(Q)>8&&(Q=0,at=0),d=P,p=D,f=C,x=h;let nt=k?k.length:0,pt=Math.min(1.25,Math.abs(U)/9),Lt=.25+.75*pt;if(!(Q<=0&&at===0))for(let ot=0;ot<(nt||1);ot++){let ht=nt?k[ot].a:-I/2,mt=nt?k[ot].b:I/2,Mt=mt-ht,ut=(ht+mt)/2,wt=Math.max(0,Q+at*ut)*Mt;u+=wt*15*n*Lt,g+=wt*1.15*n*Lt,_+=wt*2.6*n*z*Lt;let gt=()=>{let xt=ht+s()*Mt;return s()*Math.max(.001,Math.abs(Q)+Math.abs(at)*I*.5)<=Math.max(0,Q+at*xt)?xt:ht+s()*Mt},K=Math.min(u|0,160*n+20);for(u=u>K+1?0:u-K;K-- >0;){let xt=gt(),Et=s()*.7-.1,Bt=s()*Q,ae=(.7+s()*s()*2.6)*Lt,te=(s()-.5)*1.7*Lt,W=U*(.02+s()*.2);T(P+Y*xt-G*(Et+Bt),.04+s()*.08,D+B*xt-X*(Et+Bt),G*W+Y*te,ae,X*W+B*te)}for(K=Math.min(g|0,14),g=g>K+1?0:g-K;K-- >0;){let xt=gt(),Et=.3+s()*.8+s()*Q,Bt=U*.1;R(P+Y*xt-G*Et,.12+s()*.12,D+B*xt-X*Et,G*Bt+(s()-.5)*.6,.12+s()*.3*Lt,X*Bt+(s()-.5)*.6,.8+s()*.9,.6+s()*.7,(.08+s()*.12)*Lt)}for(K=Math.min(_|0,60),_=_>K+1?0:_-K;K-- >0;){let xt=gt(),Et=-.5+s()*.5,Bt=U*(.1+s()*.25);A(P+Y*xt-G*Et,.25+s()*.4,D+B*xt-X*Et,G*Bt+(s()-.5)*1.6,.8+s()*2*Lt,X*Bt+(s()-.5)*1.6,Cd,.5+s()*.6,.85)}}},emitExhaust(P,D,C,I=0){let U=Math.max(0,I-b);b+=(I-b)*Math.min(1,m*2.5);let k=Math.min(1,I*.55+U*1.1);M+=m*(7+26*k)*(e?1:.6);let z=Math.min(M|0,4);for(M-=M|0;z-- >0;)c.add(P+(s()-.5)*.05,D,C+(s()-.5)*.05,h-s()*m,(s()-.5)*.35,1.3+2.4*k+s()*.5,(s()-.5)*.35,.55+.5*s()+.35*k,.16+.08*k,Zb,s(),.05+.24*k*k)},burst(P,D,C,I){if(P==="drop"){let U=I&&I.width,k=I?.yaw??0,z=U?I.width:5,G=Math.cos(k),X=-Math.sin(k),Y=Math.round((90+z*16)*n),B=Math.round((8+z*1.8)*n);for(let Z=0;Z<Y;Z++){let Q=(s()-.5)*z,at=s()*6.283,nt=.5+s()*1.7,pt=U?G*Q:Math.cos(at)*s()*2,Lt=U?X*Q:Math.sin(at)*s()*2;T(D+pt,.05,C+Lt,Math.cos(at)*nt,1.2+s()*2.6,Math.sin(at)*nt,1.25)}for(let Z=0;Z<B;Z++){let Q=(s()-.5)*z,at=s()*6.283,nt=.7+s()*1.1,pt=U?G*Q:Math.cos(at),Lt=U?X*Q:Math.sin(at);R(D+pt,.15,C+Lt,Math.cos(at)*nt,.25+s()*.4,Math.sin(at)*nt,.8+s()*.8,.6+s()*.6,.12+s()*.1)}}else if(P==="perfect"){let U=Math.round(150*Math.max(.55,n));for(let k=0;k<U;k++){let z=s()*6.283,G=.8+s()*3.4,X=s()*1;A(D+Math.cos(z)*X,.3,C+Math.sin(z)*X,Math.cos(z)*G,3.2+s()*3.8,Math.sin(z)*G,k%4?xm:Cd,1.5+s()*1.1,1.35)}}else if(P==="complete"){let U=E[0];for(let k of E)if(k.t>=k.dur){U=k;break}U.t=0,U.dur=3.2,U.x=D,U.z=C,U.carry=0}},update(P,D){P=Math.min(P,.5),h+=P,P>0&&(m=Math.min(P,.1)),h>2e3&&L.reset(),!S&&v<20&&w(),S&&(r.uSun.value.copy(S.position).sub(S.target.position).normalize(),r.uSunCol.value.copy(S.color).multiplyScalar(S.intensity)),y&&(r.uSky.value.copy(y.color).multiplyScalar(y.intensity),r.uGnd.value.copy(y.groundColor).multiplyScalar(y.intensity));for(let C of E)if(C.t<C.dur){let I=C.t/C.dur;C.t+=P,C.carry+=P*420*Math.max(.5,n)*(1-I*.75);let U=Math.min(C.carry|0,60);for(C.carry-=C.carry|0;U-- >0;){let k=s()*6.283,z=2.5+(4+14*I)*Math.sqrt(s()),G=3+s()*4.2;A(C.x+Math.cos(k)*z,.2,C.z+Math.sin(k)*z,Math.cos(k)*.9+(s()-.5),G,Math.sin(k)*.9+(s()-.5),s()<.55?xm:Cd,2+s()*1.6,1.5)}}r.uTime.value=h,l.flush(h),c.flush(h)},reset(){h=0,d=NaN,x=-9,u=g=_=M=b=0;for(let P of E)P.t=P.dur=0;l.clear(),c.clear()},stats(){return{solids:l.high,soft:c.high,drawCalls:2}},dispose(){l.dispose(),c.dispose(),o.dispose(),a.dispose()}};return L}var ym=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;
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
.gauge-read{display:flex;justify-content:center;gap:7px;margin-top:-1px;text-shadow:var(--shadow);line-height:22px}.gauge-read b{font-size:19px;font-weight:600;min-width:58px;text-align:right}.gauge-read span{min-width:58px;font-size:16px}.gauge.perfect .gauge-read{color:#ffdf94}
.slot{position:relative;height:56px;width:100%;margin-top:8px}
.say,.prompt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.say{opacity:0;transition:opacity .25s}.talking .say{opacity:1}
.decal{display:flex;align-items:center;gap:12px;animation:slap .34s var(--spring)}.glyph{width:46px;flex:none}.glyph svg{display:block}
.decal .pass{stroke-dasharray:1;animation:pass .5s calc(var(--i)*70ms) var(--out) backwards}
.words{display:flex;flex-direction:column}.decal strong{font-size:27px;line-height:1.05;white-space:nowrap}.decal strong,.sub{-webkit-text-stroke:5px var(--soil);paint-order:stroke fill}.decal strong{position:relative;z-index:1}.sub{margin-top:5px;font-size:16px;line-height:1.2;font-weight:600;color:#ffdf94;white-space:nowrap}
.decal.perfect strong{color:#ffdf94}
@keyframes slap{from{transform:scale(1.18);opacity:0}}@keyframes pass{from{stroke-dashoffset:1}}
.prompt{gap:8px;opacity:0;transition:opacity .2s;width:max-content;max-width:100%;margin:auto;height:42px;padding:0 16px;background:var(--cream);color:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--cream),inset 0 0 0 4px rgba(33,22,16,.4);font-size:18px;white-space:pre}
.prompt.on{opacity:1}
.fm kbd{display:inline-block;min-width:27px;padding:0 7px;border-radius:3px;font:600 15px/25px var(--plate);text-align:center;background:var(--soil);color:var(--cream)}
.dash{position:absolute;right:var(--edge);bottom:max(18px,env(safe-area-inset-bottom));width:212px;padding:10px 12px;background:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.28)}
.dash-rig{position:relative}.rig svg{display:block;width:100%;overflow:visible}.rig-soil{transition:opacity .2s}.rig-state{display:block;text-align:center;color:var(--dim);line-height:1.2;margin-top:4px}.rig-state.live{color:var(--cream)}
.dash-row{display:flex;justify-content:space-between;align-items:baseline}.speed{display:flex;align-items:baseline;gap:5px}.num{font:600 38px/1.05 var(--plate);min-width:1.15em;text-align:right}.speed small{font-size:15px;color:var(--dim)}
.lapse{background:var(--gold);color:var(--soil);font-weight:700;font-size:19px;line-height:26px;padding:0 8px;border-radius:2px;opacity:0;transition:opacity .15s}.lapse.on{opacity:1}
.lamps{justify-content:flex-start;gap:14px;font-size:14px}.lamp{color:#9c8869}.lamp:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:#5a4636}.lamp.on{color:var(--cream)}.lamp.on:before{background:var(--gold)}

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
  .three .soil{grid-template-columns:1fr;gap:18px}.three .acts{display:grid;grid-template-columns:1fr 1fr}.three .acts h1,.three .acts .go{grid-column:1/-1}.fm .col h1{font-size:28px;margin:0}.setting{display:grid;grid-template-columns:112px 1fr;align-items:center;margin:0}.note{min-height:0}
  .keys{grid-template-columns:1fr;gap:7px}
  .finish .soil{grid-template-columns:auto 1fr;gap:16px 20px}.award{align-items:flex-start;text-align:left;flex-direction:row;align-items:center;gap:12px}.rosette svg{width:78px}.fm .award h1{font-size:23px}.stats,.finish .acts{grid-column:1/-1}.stats{grid-template-columns:1fr 1fr;gap:0 22px}.stats dd{font-size:18px}.extra{display:none}.stats dt{white-space:nowrap}.finish .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.finish .acts .go{grid-column:1/-1}.finish .acts .quiet{grid-column:1/-1;min-height:36px}
}
@media (max-height:520px) and (min-width:700px){
  .soil{padding:20px 24px 12px}.garage .soil{grid-template-columns:3fr 4fr 5fr 150px;gap:0 18px}.more{display:none}.launch{padding-top:0;gap:5px}.launch .btn{min-height:56px}.group-head h2{font-size:17px}.group-head{margin-bottom:6px}.tile{height:50px}.warn{font-size:13px;line-height:1.2;min-height:3.6em}.mark{width:260px;top:12px}
  .streak{position:absolute;left:126px;top:8px;white-space:nowrap}.left-note{margin-top:0;position:absolute;left:130px;top:44px;white-space:nowrap}.plan .map{margin-top:-2px}
  .touching .dash,.dash{top:max(12px,env(safe-area-inset-top));right:calc(var(--edge) + 56px);bottom:auto;width:150px;padding:7px 9px}.num{font-size:26px}.lapse{font-size:16px;line-height:21px;padding:0 6px}.lamps,.rig-state{display:none}
  .centre{width:260px}.t-lever{height:120px}.t-lever i{bottom:calc(11px + var(--v)*72px)}.t-right{gap:8px}.t-acts{flex-direction:row}.t-zone{height:60%;width:50%}.t-wheel,.t-fold{bottom:max(14px,env(safe-area-inset-bottom))}.t-wheel{width:116px;height:116px}.t-fold{left:calc(var(--edge) + 128px)}
  .three .soil{grid-template-columns:190px 250px 1fr;gap:0 26px;padding-top:24px}.fm .col h1{font-size:24px;margin:0}.col{gap:7px}.btn{min-height:42px}.btn.go{min-height:48px}.setting{gap:3px;margin:0}.seg button{min-height:38px}.keys{gap:6px}
  .finish .soil{grid-template-columns:auto 170px 1fr 190px;gap:0 22px;padding-top:24px}.finish .acts{grid-column:auto;flex-direction:column;flex-wrap:nowrap}.rosette svg{width:88px}.fm .award h1{font-size:22px}.stats div{padding:5px 0}.stats dd{font-size:18px}.finish .btn.go{font-size:16px!important}
}
@media (prefers-reduced-motion:reduce){.fm *,.fm *:before{animation:none!important;transition-duration:.01ms!important}}
`;function rt(i,t,...e){let n=document.createElement(i);for(let s in t){let r=t[s];r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&n.append(s);return n}function Ue(i,t){i._t!==t&&(i._t=t,i.textContent=t)}function mn(i,t,e){let n=i._c??={};e=!!e,n[t]!==e&&(n[t]=e,i.classList.toggle(t,e))}function bm(i,t,e){let n=i._v??={};n[t]!==e&&(n[t]=e,i.style.setProperty(t,e))}var Id=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Pd=i=>{let t=parseInt(i.slice(1),16);return .2126*Id((t>>16)/255)+.7152*Id((t>>8&255)/255)+.0722*Id((t&255)/255)};function ih(i){let t=Pd(i);return(Pd("#f6ead0")+.05)/(t+.05)>(t+.05)/(Pd("#211610")+.05)?"#f6ead0":"#211610"}var Ld={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin.ui."+i,JSON.stringify(t))}catch{}}},si=(i,t,e)=>i<t?t:i>e?e:i;function oa(i,t,...e){let n=rt("div",{class:"bar","aria-hidden":"true"},rt("i",{class:"wing l"}),rt("i",{class:"mid"}),rt("i",{class:"wing r"}));return rt("section",{class:`shelf ${i}`,"aria-label":t},n,rt("div",{class:"soil","data-scroll":!0},...e))}function Dd(i,t,e,n="btn"){let s=0,r=rt("button",{type:"button",class:n},i),o=()=>{clearTimeout(s),s=0,r.textContent=i,r.classList.remove("armed")};return r.addEventListener("click",()=>{s?(o(),e()):(r.textContent=t,r.classList.add("armed"),s=setTimeout(o,3500))}),r.addEventListener("blur",()=>s&&o()),r.disarm=o,r}function sh(i,t,e){let n=rt("div",{class:"seg",role:"radiogroup","aria-label":i}),s=t.map(([o,a])=>{let l=rt("button",{type:"button",role:"radio","data-v":o,onclick:()=>{r(o),e(o)}},a);return n.append(l),l});function r(o){for(let a of s){let l=a.dataset.v===String(o);a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}}return Nd(n),{el:rt("div",{class:"setting"},rt("span",{class:"setting-name"},i),n),set:r}}function Nd(i){i.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...i.querySelectorAll("[role=radio]")],s=n.indexOf(document.activeElement);if(s<0)return;let r=n[(s+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var Gs='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',Ot=i=>Math.round(i*100)/100,eM=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function Sm(){let i=16,t="",e="";eM.forEach(([s,...r],o)=>{let a=`transform="translate(${i} 10)"`;t+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,o===6&&(t+=`<circle cx="${i}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${i}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),i+=s+26});let n=i-26+16;return`<svg ${Gs} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function wm(i,t){let e={orbit:s=>`M${22+s} 22A${s} ${s} 0 1 1 ${22+s-.01} 21.9`,corner:s=>`M${44-s*2} 42V${44-s*2}H42`,line:s=>`M${s*2-1} 42V2`}[i]??(s=>`M2 ${s*2-1}H42`),n=i==="orbit"?[6,12,18]:i==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${Gs} viewBox="0 0 44 44" fill="none">${n.map(s=>`<path d="${e(s)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((s,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(s)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Fd(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,o),s=Math.max(s,o);return{minX:t,minZ:e,maxX:n,maxZ:s,w:n-t,h:s-e}}function Em(i){let t=0,e=i.polygon;return e.forEach(([n,s],r)=>{let[o,a]=e[(r+1)%e.length];t+=n*a-o*s}),Math.abs(t)/2/1e4}function Tm(i){let t=Fd(i),e=46/Math.max(t.w,t.h),n=a=>Ot(32+(a-t.minX-t.w/2)*e),s=a=>Ot(27+(a-t.minZ-t.h/2)*e),r=i.polygon.map(([a,l])=>`${n(a)},${s(l)}`).join(" "),o=i.obstacles.map(a=>`<circle cx="${n(a.x)}" cy="${s(a.z)}" r="${Math.max(1.9,Ot(a.keepR*e))}" fill="${a.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${Gs} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${o}</svg>`}function Am(i){let n=i.length*7,s=i.colors,r=i.mass/25500,o=i.articulated?6.6:i.drive==="tracks"?6:5.4+r*2.4,a=32-n/2,l=a+o*.95,c=i.wheelbase*7,h=l+c,m=i.articulated?o:o*.72,d=46-o*1.15,p=6+r*3.4,f=10+r*3,x=10+r*2,u=a+n,g=i.articulated?l+c*.42:l-f*.32,_=(S,y)=>`<circle cx="${Ot(S)}" cy="${Ot(46-y)}" r="${Ot(y)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Ot(S)}" cy="${Ot(46-y)}" r="${Ot(y*.46)}" fill="${s.rim}"/>`,M=`<path d="M${Ot(l-4)} 46H${Ot(h+4)}Q${Ot(h+8)} 46 ${Ot(h+6)} 41L${Ot(h+2)} 37L${Ot(l+1)} 33Q${Ot(l-5)} 32 ${Ot(l-7)} 40Q${Ot(l-8)} 46 ${Ot(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Ot(l)}" cy="${46-7.5}" r="3.6" fill="${s.rim}"/><circle cx="${Ot(h+2)}" cy="${46-4.5}" r="2.6" fill="${s.rim}"/>`,b=i.articulated?`<path d="M${Ot(a+1)} ${Ot(d+1)}h${Ot(c*.55)}v4h${Ot(-c*.55)}z" fill="${s.dark}"/><path d="M${Ot(g)} ${Ot(d+4)}V${Ot(d-p)}H${Ot(u-2)}q2 0 2 3V${Ot(d+4)}z" fill="${s.body}"/>`:`<path d="M${Ot(l-o*.9)} ${Ot(d+4)}q1-6 6-6H${Ot(g+f)}V${Ot(d-p+1)}L${Ot(u-3)} ${Ot(d-p+2.5)}q3 0 3 4V${Ot(d+4)}z" fill="${s.body}"/>`;return`<svg ${Gs} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${b}
    <path d="M${Ot(g)} ${Ot(d-1)}V${Ot(d-p-x+2)}H${Ot(g+f-1.5)}L${Ot(g+f+1)} ${Ot(d-1)}Z" fill="${s.cab}" stroke="${s.body}" stroke-width="1.3"/><path d="M${Ot(g-1.4)} ${Ot(d-p-x+1.2)}h${Ot(f+1.6)}" stroke="${s.body}" stroke-width="2.4"/>
    <path d="M${Ot(g+f+3)} ${Ot(d-p+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${Ot(g+f+1.5)} ${Ot(d-p*.35)}H${Ot(u-1)}" stroke="${s.accent}" stroke-width="1.3"/>
    ${i.drive==="tracks"?M:_(l,o)+_(h,m)}</svg>`}function Mm(i,t,e,n,s){let r=i.furrow.spacing,o=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),a=(e-t)/o,l="";for(let c=0;c<o;c++){let h=Ot((t+(c+.5)*a)*n);if(i.kind==="disc")l+=`<ellipse cx="${h}" cy="${s+5}" rx="1" ry="4"/>`;else if(i.kind==="plow"){let m=Math.min(5,a*n*.72);l+=`<path d="M${Ot(h-m/2)} ${s}l${Ot(m*.3)} 8.5h${Ot(m)}l${Ot(-m*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${s}v${i.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${i.kind==="cultivator"||i.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Ud(i,t,e,n){let s=t.a*e,r=(t.b-t.a)*e,o=i.sections.filter(h=>h.parent===t.id).map(h=>Ud(i,h,e,n)).join(""),a=`<rect x="${Ot(s)}" y="-3" width="${Ot(r)}" height="5.4" rx="1" fill="${i.color}" stroke="#211610" stroke-width=".6"/><path d="M${Ot(s+1)} -.3h${Ot(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=i.kind==="tiller"?`<rect x="${Ot(s+.6)}" y="6.6" width="${Ot(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=i.reversible?`<g transform="scale(1 -1)">${Mm(i,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${Ot(t.hinge*e)}"`:""}>${Mm(i,t.a,t.b,e,2.4)}${c}${a}${l}${t.hinge!=null?`<circle cx="${Ot(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${o}</g>`}var Rm=i=>i.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function Cm(i){let t=2.4166666666666665;return`<svg ${Gs} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${Ot(32-i.width/2*t)} 41v4M${Ot(32+i.width/2*t)} 41v4M${Ot(32-i.width/2*t)} 43H${Ot(32+i.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${Rm(i).map(e=>Ud(i,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${i.color}" stroke-width="1.6"/></g></svg>`}function Im(i,t=188,e=74){let n=Math.max(i.width,10),s=(t-12)/n,r=e-12,o=document.createElement("div");o.className="rig",o.innerHTML=`<svg ${Gs} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(p,f)=>`<path d="M${f*5+3} ${r+9}v${-7-f*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${Ot(t/2-i.width/2*s)}" y="${r-3}" width="${Ot(i.width*s)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${Rm(i).map(p=>Ud(i,p,s)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${i.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let a=o.querySelector(".rig-frame"),l=o.querySelector(".rig-soil"),c=[...o.querySelectorAll("[data-wing]")].map(p=>({el:p,id:p.dataset.wing,h:Number(p.dataset.hinge),last:""})),h=Object.fromEntries(i.sections.map(p=>[p.id,p])),m="",d="";return{el:o,update(p){let f=p.lower??0,x=r-25+f*17,u=i.reversible?(p.flip??(p.side<0?1:0))*180:0,g=`translate(${t/2} ${Ot(x)})${u?` rotate(${Math.round(u)})`:""}`;g!==m&&(m=g,a.setAttribute("transform",g));let _=p.working?"1":"0";_!==d&&(d=_,l.style.opacity=_);for(let M of c){let b=p.wings?.[M.id];if(!b)continue;let S=(Math.abs(b.angle??(1-b.t)*h[M.id].foldAngle)+(b.flex??0))*180/Math.PI*(M.h>0?-1:1),y=`rotate(${Math.round(S*4)/4} ${M.h} 0)`;y!==M.last&&(M.last=y,M.el.setAttribute("transform",y))}}}}function Pm(i,t){let e=t?i.color:"#8a6b4c",n=ih(e),s="";for(let r=0;r<20;r++){let o=r/20*360;s+=`<path transform="rotate(${o} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${Gs} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${i.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${s}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var ls=(i,t)=>i.find(e=>e.id===t)??i[0],kr=(i,t,e,n)=>rt("div",{class:"spec"},rt("dt",{},i),rt("dd",{},rt("span",{class:"meter",style:`--f:${si(e,.03,1).toFixed(3)}`},n?rt("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),rt("b",{},t))),nM={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},kd=i=>i.wheelbase/Math.tan(i.maxSteer)*(i.articulated?.8:1);function Lm(i,t){let e={fieldId:ls(i.fields,i.choice?.fieldId).id,tractorId:ls(i.tractors,i.choice?.tractorId).id,implementId:ls(i.implements,i.choice?.implementId).id},n=0,s=[],r=Math.max(...i.tractors.map(_=>_.power)),o=Math.max(...i.tractors.map(_=>_.mass)),a=Math.max(...i.implements.map(_=>_.width)),l=Math.max(...i.tractors.map(kd));function c(_,M,b,S,y){let v=rt("div",{class:"tiles",role:"radiogroup","aria-label":_}),E=rt("h2"),w=rt("div",{class:"more"});for(let L of b)v.append(rt("button",{type:"button",role:"radio",class:"tile","data-id":L.id,"aria-label":`${L.name}. ${L.blurb}`,html:S(L),onclick:()=>R(L.id)}));Nd(v);let T=rt("div",{class:"group"},rt("div",{class:"group-head"},rt("span",{class:"kind"},_),E),v,w),A={el:T,sync(){let L=ls(b,e[M]);Ue(E,L.name);for(let P of v.children){let D=P.dataset.id===L.id;P.setAttribute("aria-checked",D),P.tabIndex=D?0:-1}w.replaceChildren(...[rt("p",{class:"blurb"},L.blurb),M==="fieldId"?null:rt("p",{class:"blurb short"},f()),y(L)].filter(Boolean)),w.classList.toggle("weak",M!=="fieldId"&&!!f())}};function R(L){for(let P of s)P.el.classList.toggle("open",P===A);e[M]!==L&&(e[M]=L,x(),clearTimeout(n),n=setTimeout(()=>i.preview?.({...e}),260))}return s.push(A),T}let h=rt("p",{class:"warn",role:"status"}),m=rt("button",{type:"button",class:"btn go",onclick:d},"Start");function d(){clearTimeout(n),i.start({...e})}let p=()=>({t:ls(i.tractors,e.tractorId),i:ls(i.implements,e.implementId),f:ls(i.fields,e.fieldId)});function f(){let{t:_,i:M}=p();return _.power<M.minPower?`${_.name} makes ${_.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let _ of s)_.sync();t(p().i),Ue(h,f())}let u=oa("garage","Choose your field and machine",c("Field","fieldId",i.fields,Tm,_=>{let M={};for(let b of _.obstacles)M[b.type]=(M[b.type]??0)+1;return rt("dl",{class:"facts"},rt("div",{},rt("dt",{},"Area"),rt("dd",{},`${Em(_).toFixed(1)} ha`)),rt("div",{},rt("dt",{},"Obstacles"),rt("dd",{},Object.entries(M).map(([b,S])=>`${S} ${nM[b]?.[S>1?1:0]??b}`).join(", "))))}),c("Tractor","tractorId",i.tractors,Am,_=>rt("dl",{},kr("Power",`${_.power} kW`,_.power/r,ls(i.implements,e.implementId).minPower/r),kr("Agility",`${kd(_).toFixed(1)} m turn`,1.25-kd(_)/l),kr("Weight",`${(_.mass/1e3).toFixed(1)} t`,_.mass/o))),c("Implement","implementId",i.implements,Cm,_=>rt("dl",{},kr("Width",`${_.width} m`,_.width/a),kr("Pull",`${_.minPower} kW`,_.minPower/r),kr("Depth",`${Math.round(_.furrow.depth*100)} cm`,_.furrow.depth/.26))),rt("div",{class:"launch"},m,h));s[2].el.classList.add("open");let g=rt("div",{class:"screen title"},rt("h1",{class:"mark","aria-label":"Fauramin",html:Sm()}),u);return g.addEventListener("keydown",_=>{_.code==="Enter"&&!_.repeat&&_.target.getAttribute("role")==="radio"&&(_.preventDefault(),d())}),x(),{el:g,first:m,sync(){Object.assign(e,Object.fromEntries(Object.entries(i.choice??{}).filter(([_,M])=>M&&_ in e))),x()},get choice(){return{...e}},selected:p,stop(){clearTimeout(n)}}}var iM=[221,170,84],sM=[196,143,66],zd=[48,33,25],Od=[104,146,66],zr=class{constructor(t,e,n){this.def=t;let s=this.b=Fd(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/s.w,n/s.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(s.w*this.k),this.cssH=Math.round(s.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let o=this.pad*r;this.top=this._cv(this.W+2*o,this.H+2*o,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,s){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-s}px;top:${-s}px;width:${this.cssW+2*s}px;height:${this.cssH+2*s}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,s=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/s)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/s)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,s,r){let o=t.state,a=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],m=Math.max(h+1,this.cz[c+1]);for(let d=e;d<s;d++){let p=this.cx[d],f=Math.max(p+1,this.cx[d+1]),x=0,u=0,g=0,_=0;for(let w=h;w<m&&w<t.nz;w++)for(let T=p;T<f&&T<a;T++){let A=o[w*a+T];x++,A===0?u++:A===2||A===4?g++:(A===3||A===5)&&_++}let M=(c*this.W+d)*4;if(!x||u===x){l[M+3]=0;continue}let b=x-u,S=g/b,y=_/b,v=1-S-y,E=(d+c)%Math.round(5*this.dpr)<this.dpr?sM:iM;l[M]=E[0]*v+zd[0]*S+Od[0]*y,l[M+1]=E[1]*v+zd[1]*S+Od[1]*y,l[M+2]=E[2]*v+zd[2]*S+Od[2]*y,l[M+3]=255*b/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:s,S:r}=this,o=n+2,a=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(a,e.x)-o-s.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(a,e.x)+o-s.minX)*r)),m=Math.max(0,Math.floor((Math.min(l,e.z)-o-s.minZ)*r)),d=Math.min(this.H,Math.ceil((Math.max(l,e.z)+o-s.minZ)*r));e.working&&h>c&&d>m&&(this._scan(t,c,m,h,d),this.g.putImageData(this.img,0,0,c,m,h-c,d-m));let p=Math.max(2,Math.ceil(this.H/60)),f=Math.min(this.H,this.row+p);this._scan(t,0,this.row,this.W,f),this.g.putImageData(this.img,0,0,0,this.row,this.W,f-this.row),this.row=f>=this.H?0:f}passes(t,e){let n=this.g,s=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,o=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let a=[[o,"#8a6a4c"],[o-1.6*this.dpr,"#2d1f17"],[o*.62,"#5d4635"],[o*.62-1.4*this.dpr,"#2d1f17"],[o*.22,"#5d4635"],[o*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of a){n.beginPath();let m=!1;for(let d=l;d<=Math.min(l+6,t.length-1);d++){let p=t[d];if(!p){m=!1;continue}m?n.lineTo(s(p),r(p)):n.moveTo(s(p),r(p)),m=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,s){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let o=this.t,a=this.dpr,l=this.pad*a,c=m=>l+(m-this.b.minX)*this.S,h=m=>l+(m-this.b.minZ)*this.S;o.clearRect(0,0,this.top.width,this.top.height),o.lineJoin="round",o.beginPath(),this.def.polygon.forEach(([m,d],p)=>p?o.lineTo(c(m),h(d)):o.moveTo(c(m),h(d))),o.closePath(),o.strokeStyle="#211610",o.lineWidth=5*a,o.stroke(),o.strokeStyle="#f6ead0",o.lineWidth=2*a,o.stroke();for(let m of this.def.obstacles)o.beginPath(),o.arc(c(m.x),h(m.z),2.1*a,0,7),o.fillStyle="#f6ead0",o.fill(),o.lineWidth=a,o.strokeStyle="#211610",o.stroke();if(e)for(let m=0;m<Math.min(6,e.length);m++){let d=e[m],p=Math.max(4,Math.sqrt(d.area??4)*this.k*.7)+n*3.5;o.beginPath(),o.arc(c(d.x),h(d.z),p*a,0,7),o.strokeStyle="#211610",o.lineWidth=4*a,o.stroke(),o.strokeStyle="#ffd166",o.lineWidth=2*a,o.stroke()}t&&(o.save(),o.translate(c(t.x),h(t.z)),o.rotate(-t.yaw),o.scale(a,a),o.beginPath(),o.moveTo(0,-8),o.lineTo(5.4,5.5),o.lineTo(0,2.6),o.lineTo(-5.4,5.5),o.closePath(),o.fillStyle=s,o.strokeStyle="#f6ead0",o.lineWidth=3.4,o.stroke(),o.lineWidth=1.2,o.fill(),o.restore())}};var aa=92,rM=i=>{let t=si(Math.abs(i)-3,0,aa)/aa;return Math.sign(i)*(.42*t+.58*t*t)};function Dm(i){let t=i.touch,n=rt("div",{class:"t-wheel",html:'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>'}),s=rt("div",{class:"t-zone","aria-hidden":"true"},n),r=null,o=0,a=A=>{t.steer=A,n.firstChild.style.transform=`rotate(${(A*110).toFixed(1)}deg)`};s.addEventListener("pointerdown",A=>{r===null&&(r=A.pointerId,o=A.clientX,s.setPointerCapture(r),n.classList.add("on"),A.preventDefault())}),s.addEventListener("pointermove",A=>{if(A.pointerId!==r)return;let R=A.clientX-o;Math.abs(R)>aa+3&&(o=A.clientX-Math.sign(R)*(aa+3),R=Math.sign(R)*(aa+3)),a(rM(R))});let l=A=>{A&&A.pointerId!==r||(r=null,a(0),n.classList.remove("on"))};for(let A of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(A,l);let c=rt("i"),h=rt("b"),m=rt("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},h,c,rt("span",{},"Throttle")),d=null,p=0,f=0,x=0;function u(A){x=A<.06?0:A>.94?1:A,g||(t.throttle=x),m.style.setProperty("--v",x.toFixed(3)),m.setAttribute("aria-valuenow",Math.round(x*100))}m.addEventListener("pointerdown",A=>{if(d!==null)return;d=A.pointerId,m.setPointerCapture(d),A.preventDefault();let R=m.getBoundingClientRect(),L=si(1-(A.clientY-R.top-24)/(R.height-48),0,1);Math.abs(L-x)>.2&&u(L),p=A.clientY,f=x}),m.addEventListener("pointermove",A=>{A.pointerId===d&&u(si(f-(A.clientY-p)/(m.clientHeight-48),0,1))});for(let A of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(A,R=>{R.pointerId===d&&(d=null)});let g=!1;function _(A,R,L){let P=null;A.addEventListener("pointerdown",C=>{P===null&&(P=C.pointerId,A.setPointerCapture(P),A.classList.add("on"),R(),C.preventDefault())});let D=C=>{C.pointerId===P&&(P=null,A.classList.remove("on"),L())};for(let C of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(C,D);return()=>{P=null,A.classList.remove("on")}}let M=rt("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},rt("span",{},"Brake")),b=rt("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},rt("span",{},"Time",rt("br"),"lapse")),S=rt("button",{class:"t-btn t-lower",type:"button"},rt("span",{},"Lower")),y=rt("button",{class:"t-btn t-fold",type:"button"},rt("span",{},"Unfold")),v=_(M,()=>{g=!0,u(0),t.throttle=-1},()=>{g=!1,t.throttle=0}),E=_(b,()=>{t.boost=!0},()=>{t.boost=!1});for(let[A,R]of[[S,"lower"],[y,"fold"]])A.addEventListener("click",()=>{i.fire(R),navigator.vibrate?.(12)});function w(){r!==null&&(r=null,n.classList.remove("on")),g=!1,d=null,v(),E(),a(0),u(0),t.boost=!1}return i.on("touchrelease",w),{el:rt("div",{class:"touch"},s,y,rt("div",{class:"t-right"},rt("div",{class:"t-acts"},b,S),rt("div",{class:"t-pedals"},m,M))),reset:w,update(A){let R=A.targetUnfold??1,L=A.targetLower??A.lower>.5;Ue(S.firstChild,L?"Lift":"Lower"),Ue(y.firstChild,R?"Fold":"Unfold"),y.hidden=!A.def?.sections?.some(P=>P.hinge!=null),S.classList.toggle("ready",!!R&&!L),y.classList.toggle("ready",!R)}}}var Bd=(i,t)=>t[i>=.92?0:i>=.75?1:2],oM=i=>{let t=Math.round(i*100);return t===0?"0 cm":`${t>0?"+":"\u2212"}${Math.abs(t)} cm`},Nm={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},Fm={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},aM={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function Um(i){let t=i.input,e=rt("b",{class:"pct"},"0"),n=rt("span",{class:"left-note"}),s=rt("div",{class:"map-slot"}),r=rt("div",{class:"streak"},rt("span"),rt("b")),o=rt("div",{class:"plan"},rt("div",{class:"progress",role:"img","aria-label":"Field progress"},e,rt("span",{class:"unit"},"%"),rt("span",{class:"tilled"},"tilled")),s,n,r),a=Array.from({length:21},(ut,wt)=>{let gt=10+wt*10,K=wt%5===0;return`<path d="M${gt} 6v${wt===10?0:K?13:7}"/>`}).join(""),l=rt("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${a}</g></svg><i class="needle"></i>`}),c=rt("b"),h=rt("span");l.append(rt("div",{class:"gauge-read"},c,h));let m=rt("div",{class:"say",role:"status","aria-live":"polite"}),d=rt("div",{class:"prompt"}),p=rt("div",{class:"centre"},l,rt("div",{class:"slot"},m,d)),f=rt("b",{class:"num"},"0"),x=rt("span",{class:"lapse","aria-hidden":"true"}),u=rt("div",{class:"rig-slot"}),g=rt("span",{class:"rig-state"}),_=rt("span",{class:"lamp"},"Cruise"),M=rt("span",{class:"lamp on"}),b=rt("div",{class:"dash"},rt("div",{class:"dash-rig"},u,g),rt("div",{class:"dash-row"},rt("span",{class:"speed"},f,rt("small",{},"km/h")),x),rt("div",{class:"dash-row lamps"},M,_)),S=rt("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{S.blur(),i.pause?i.pause():t?.fire("pause")}}),y=t?.touch?Dm(t):null,v=rt("div",{class:"screen hud"},o,p,b,S,y?.el),E=null,w=null,T=null,A=null,R=0,L=0,P=0,D=0,C=0,I=performance.now(),U=null,k="",z=null,G=Ld.get("learnt",{}),X=null,Y=0,B=0,Z=0,Q=0,at=0;function nt(ut){let wt=innerWidth<700||innerHeight<520;ut.field&&(T!==(ut.field.def??ut.fieldDef)||wt!==z)&&(T=ut.field.def??ut.fieldDef,E=T?new zr(T,wt?96:150,innerHeight<520?150:wt?128:196):null,s.replaceChildren(...E?[E.el]:[])),(A!==ut.implement.def||wt!==z)&&(A=ut.implement.def,w=A?Im(A,wt?132:188,wt?60:74):null,u.replaceChildren(...w?[w.el]:[])),z=wt}function pt(ut,wt="",{rank:gt=1,glyph:K=null,lit:xt=3,ms:Et=1700,perfect:Bt=!1}={}){R>C&&gt<P&&C-L<.9||(P=gt,L=C,R=C+Et/1e3,m.replaceChildren(rt("div",{class:`decal${Bt?" perfect":""}`},K?rt("span",{class:"glyph",html:wm(K,xt)}):null,rt("span",{class:"words"},rt("strong",{},ut),wt?rt("span",{class:"sub"},wt):null))),mn(v,"talking",!0))}let Lt=()=>{let ut=ot?.multiplier;return ut>1.01?`${+ut.toFixed(1)}\xD7 streak`:""},ot=null;function ht(ut,wt,gt){let K=ut.implement,xt=K.targetUnfold??1,Et=wt>4,Bt=K.def?.sections?.some(ue=>ue.hinge!=null);xt&&Bt&&mt("unfold"),(K.working||K.targetLower)&&mt("lower"),Et&&(Z+=gt),Z>1.5&&mt("drive"),K.working&&Et&&(B+=gt),Math.abs(ut.vehicle.steer??0)>.08&&Et&&(Q+=gt),Q>1&&mt("steer"),t?.sample&&k!==""&&(at+=gt),at>1&&mt("lapse");let te=Bt&&Object.values(K.wings??{}).some(ue=>ue.t>.002&&ue.t<.998)?null:!xt&&Bt?G.unfold&&C<20?null:"unfold":K.targetLower??K.working?G.drive?!G.steer&&B>3?"steer":!G.lapse&&B>7?"lapse":null:"drive":G.lower?null:"lower",W=te&&`${te}/${t?.device??"keyboard"}`;W!==X&&(X=W,Y=C,Mt(te)),mn(d,"on",!!te&&C-Y>.35&&R<=C)}function mt(ut){G[ut]||(G[ut]=1,Ld.set("learnt",G))}function Mt(ut){if(!ut)return;let wt=t?.device??"keyboard",gt=aM[wt]?.[ut],K=gt?gt.split(" ").map(Bt=>rt("kbd",{},Bt)):[],xt=A?.name??"implement",Et={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${xt}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[gt==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"]}[ut];d.replaceChildren(...K.length?[Et[0],...K,Et[1]]:[Et[2]])}return{el:v,first:null,reset(){E=null,T=null,R=0,m.replaceChildren(),mn(v,"talking",!1),B=Z=Q=at=0,X=null,U=null,C=0,D=0,y?.reset()},releaseTouch(){y?.reset()},frame(ut){let wt=performance.now(),gt=Math.min(.25,(wt-I)/1e3);I=wt,C+=gt;let{sim:K}=ut;if(!K)return;nt(K);let xt=K.implement,Et=K.vehicle,Bt=K.field.progress??0;ot=K.score?.stats,Ue(e,K.finished||Bt>=.99995?"100":Bt>.99?(Math.floor(Bt*1e3)/10).toFixed(1):String(Math.floor(Bt*100)));let ae=Bt>.9&&Bt<1&&!K.finished?K.field.remainingPatches?.():null;E?.update(K.field,xt,(xt.def?.width??8)/2),E?.markers(Et,ae,.5+.5*Math.sin(C*4),A?.color??"#c81e5a"),Ue(n,ae?.length?`${ae.length} ${ae.length===1?"patch":"patches"} left`:"");let te=ot?.streak??0;mn(r,"on",te>=2),te>=2&&(Ue(r.firstChild,`${te} in a row`),Ue(r.lastChild,`${+(ot.multiplier??1).toFixed(1)}\xD7`)),w?.update(xt);let W=xt.wings?Object.values(xt.wings):[],ue=W.some(At=>At.t>.002&&At.t<.998),Zt=xt.targetUnfold??1;Ue(g,ue?Zt?"Unfolding":"Folding":!Zt&&W.length?"Folded":xt.working?"Working":xt.targetLower?"Lowered":"Raised"),mn(g,"live",xt.working),Ue(f,String(Math.round(ut.speedKmh??0)));let Ht=ut.timeScale??1,ft=Ht>1.06?`${Ht.toFixed(1)}\xD7`:"";k=ft,mn(x,"on",!!ft),ft&&Ue(x,ft),mn(v,"boosting",Ht>1.5),Ue(M,Fm[ut.assist]??"Assist off"),mn(M,"on",ut.assist!=="off"),mn(_,"on",ut.cruise),U!==null&&U!==ut.assist&&pt(Fm[ut.assist]??"","",{rank:1,ms:1100}),U=ut.assist;let Qt=K.assist?.state;if(Qt?.engaged&&xt.working&&Number.isFinite(Qt.error)){D=C+.5;let At=Qt.error,Vt=si(Qt.side==="L"?-At:At,-.5,.5),O=Math.abs(At)<.045;bm(l,"--x",`${Math.round(Vt*400)/2}px`),Ue(c,oM(At)),Ue(h,O?"spot on":At>0?"overlap":"gap"),mn(l,"perfect",O)}mn(l,"on",D>C),R&&R<=C&&(R=0,P=0,mn(v,"talking",!1)),ht(K,ut.speedKmh??0,gt),y&&y.update(xt)},event(ut){let wt=si(ut.quality??0,0,1),gt=wt>=.92?3:wt>=.75?2:1,K=wt>=.92;ut.type==="line"&&wt>=.5?pt(Bd(wt,["Dead straight","Clean line","Near enough"]),[Number.isFinite(ut.error)?`${Math.abs(Math.round(ut.error*100))} cm off`:"",Lt()].filter(Boolean).join(", "),{rank:1,glyph:"line",lit:gt,perfect:K,ms:1500}):ut.type==="corner"?pt(Bd(wt,["Square corner","Tidy corner","Corner caught"]),Lt(),{rank:2,glyph:"corner",lit:gt,perfect:K}):ut.type==="orbit"?pt(ut.label||Bd(wt,["Perfect orbit","Clean orbit","Orbit closed"]),Lt(),{rank:3,glyph:"orbit",lit:gt,perfect:K,ms:2300}):ut.type==="bump"&&(ut.speed??1)>.6?pt("Mind the pole","",{rank:1,ms:1200}):ut.type==="milestone"&&Nm[Math.round(ut.pct>1?ut.pct:ut.pct*100)]?pt(Nm[Math.round(ut.pct>1?ut.pct:ut.pct*100)],"",{rank:2,ms:1800}):ut.type==="complete"&&pt("Field finished","",{rank:9,ms:4e3,perfect:!0}),t?.device==="touch"&&(K||ut.type==="wing-down"||ut.type==="lower")&&navigator.vibrate?.(K?[10,40,18]:14)}}}var lM=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],cM=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],hM=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]];function zm(i){let t=rt("button",{type:"button",class:"btn go",onclick:()=>i.resume()},"Resume"),e=Dd("Restart field","Lose this field?",()=>i.restart()),n=Dd("Change machine","Leave this field?",()=>i.menu()),s=sh("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],h=>i.setAssist(h)),r=sh("Graphics",[["low","Fast"],["high","Fine"]],h=>{i.setQuality(h),Ue(a,"Graphics change when you next start a field.")}),o=sh("Sound",[["on","On"],["off","Off"]],h=>i.setMuted(h==="off")),a=rt("p",{class:"note",role:"status"}),l=rt("dl",{class:"keys"});return{el:rt("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},oa("three","Paused",rt("div",{class:"col acts"},rt("h1",{},"Paused"),t,e,n),rt("div",{class:"col settings"},s.el,r.el,o.el,a),rt("div",{class:"col"},rt("h2",{class:"kind"},"Controls"),l))),first:t,sync(h){e.disarm(),n.disarm(),s.set(h?.assist??i.assist??"soft"),r.set(i.quality??"high"),this.sound(i.muted),Ue(a,"");let m=i.input?.device,d=m==="touch"?hM:m==="gamepad"?cM:lM;l.replaceChildren(...d.map(([p,f])=>rt("div",{},rt("dt",{},m==="touch"?p:p.split(" ").map(x=>rt("kbd",{},x))),rt("dd",{},f))))},sound(h){o.set(h?"off":"on")}}}var km=i=>Array.isArray(i)?i.length:typeof i=="object"&&i?i.count??i.n??0:i??0,oh=i=>i==null||!Number.isFinite(i)?null:si(i>1.5?i/100:i,0,1),rh=i=>i==null?"n/a":`${Math.round(i*100)}%`,uM=i=>{i=Math.max(0,Math.round(i||0));let t=Math.floor(i/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`:`${t}:${String(i%60).padStart(2,"0")}`};function dM(i,t){let e=oh(i.lineAccuracy)??.8,n=oh(i.efficiency)??.8,s=[...t.orbits,...t.corners].sort((a,l)=>l-a).slice(0,8),r=s.length?s.reduce((a,l)=>a+l,0)/s.length:e,o=.45*e+.35*n+.2*r;return{score:o,place:o>=.9?1:o>=.8?2:o>=.66?3:0}}function Om(i){let t=rt("h1"),e=rt("p",{class:"blurb"}),n=rt("div",{class:"rosette"}),s=rt("dl",{class:"stats"}),r=rt("div",{class:"plot"}),o=rt("button",{type:"button",class:"btn go"}),a=rt("button",{type:"button",class:"btn",onclick:()=>i.restart()},"Till again"),l=rt("button",{type:"button",class:"btn",onclick:()=>i.replay()},"Watch timelapse"),c=rt("button",{type:"button",class:"btn quiet",onclick:()=>i.menu()},"Change machine"),h=null;return o.addEventListener("click",()=>i.start({fieldId:h})),{el:rt("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},oa("finish","Field finished",r,rt("div",{class:"col award"},n,rt("div",{},t,e)),s,rt("div",{class:"col acts"},o,l,a,c))),first:o,sync(d,p){let f=d?.sim,x=p.stats??f?.score?.stats??{},u=f?.implement?.def,g=f?.field?.def??f?.fieldDef??i.fields[0],{place:_}=dM(x,p);n.innerHTML=Pm(u??{color:"#c81e5a",dark:"#6d0f31"},_),Ue(t,["Field finished","First prize","Second prize","Third prize"][_]),Ue(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][_]);let M=i.fields.findIndex(w=>w.id===g.id),b=i.fields[(M+1)%i.fields.length];h=b.id,Ue(o,`Next: ${b.name}`);let S=[...p.orbits].sort((w,T)=>T-w).slice(0,3),y=Math.max(km(x.orbits),p.orbits.length),v=Math.max(km(x.corners),p.corners.length),E=[["Time",uM(x.time??f?.time)],["Line accuracy",rh(oh(x.lineAccuracy))],["Efficiency",rh(oh(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(v)],[S.length?"Best orbits":"Orbits",S.length?[rh(S[0]),...S.slice(1).map(w=>rt("span",{class:"extra"},`  ${rh(w)}`))]:String(y)]];if(s.replaceChildren(...E.map(([w,T])=>rt("div",{},rt("dt",{},w),rt("dd",{},T)))),f?.field?.state){let w=new zr(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);w.refresh(f.field),p.track.length>2&&w.passes(p.track,u?.width??8),w.markers(null,null,0,""),r.replaceChildren(w.el)}}}}function Bm(i){let t=rt("button",{type:"button",class:"btn small",onclick:()=>(i.endReplay??i.menu)()},"Skip"),e=rt("i"),n=rt("b"),s=rt("div",{class:"screen replay"},rt("div",{class:"reel"},rt("span",{},"Timelapse "),n,rt("div",{class:"reel-bar"},e)),t),r=-1;return{el:s,first:t,frame(o){let a=Math.round((o.sim?.field?.progress??0)*200)/200;a!==r&&(r=a,e.style.transform=`scaleX(${a})`),Ue(n,`${Math.round(o.timeScale??1)}\xD7`)}}}function Hm(i,t){let e=0,n=null,s=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function o(l,c){let h=[...i().querySelectorAll("button")].filter(r);if(!h.length)return;let m=document.activeElement;if(!h.includes(m)){h[0].focus();return}let d=m.getBoundingClientRect(),p=d.left+d.width/2,f=d.top+d.height/2,x=null,u=1e9;for(let g of h){if(g===m)continue;let _=g.getBoundingClientRect(),M=_.left+_.width/2-p,b=_.top+_.height/2-f,S=M*l+b*c,y=Math.abs(M*c)+Math.abs(b*l);if(S<6)continue;let v=S+y*2.4;v<u&&(u=v,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===m.parentElement&&x.click())}function a(l){e=requestAnimationFrame(a);let c=null;for(let f of navigator.getGamepads?.()??[])if(f?.connected){c=f;break}if(!c)return;let h=f=>c.buttons[f]?.pressed,m=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),d=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),p={a:h(0),b:h(1),m:h(9),d:m||d?`${m},${d}`:""};if(n){if(p.a&&!n.a){let f=document.activeElement;f&&i().contains(f)?f.click():o(0,0)}(p.b&&!n.b||p.m&&!n.m)&&t(p.m&&!n.m),p.d&&(p.d!==n.d||l>s)&&(s=l+(p.d!==n.d?380:130),Math.abs(m)>Math.abs(d)||!d?o(m,0):o(0,d))}n=p}return{start(){n=null,e||(e=requestAnimationFrame(a))},stop(){cancelAnimationFrame(e),e=0}}}function Vm(i,t){let e=rt("style",{id:"fauramin-ui"});e.textContent=ym,document.getElementById(e.id)||document.head.append(e);let n=rt("div",{class:"fm"});i.append(n);let s=w=>{w&&(n.style.setProperty("--paint",w.color),n.style.setProperty("--paint-dark",w.dark),n.style.setProperty("--paint-ink",ih(w.color)))},r=Lm(t,s),o=Um(t),a=zm(t),l=Om(t),c=Bm(t),h={title:r,hud:o,pause:a,complete:l,replay:c};for(let w in h)h[w].el.inert=!0,n.append(h[w].el);let m=rt("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),M()}});r.el.append(m);let d='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',p=null,f=null,x=null,u=g();function g(){return{orbits:[],corners:[],stats:null,track:[]}}function _(w){let T=u.track,A=T[T.length-1];if(!w?.working){A&&T.push(null);return}(!A||Math.hypot(w.x-A.x,w.z-A.z)>1.5)&&T.length<12e3&&T.push({x:w.x,z:w.z})}function M(){let w=!!t.muted;w!==p&&(p=w,m.innerHTML=`${d}${w?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,m.setAttribute("aria-label",w?"Turn sound on":"Turn sound off"),a.sound(w))}let b=Hm(()=>h[f].el,w=>{f==="pause"?t.resume():f==="replay"?t.endReplay?.():f==="title"&&w&&r.first.click()}),S=matchMedia("(pointer: coarse)").matches;mn(n,"touching",S),t.input?.on?.("device",w=>mn(n,"touching",w==="touch"));let y={el:n,get inset(){return h[f]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return f},get choice(){return r.choice},show(w){if(!h[w])return;let T=f;f=w,w==="hud"&&(T!=="pause"&&(u=g(),o.reset()),s(x?.sim?.implement?.def??r.selected().i)),T==="hud"&&w!=="hud"&&o.releaseTouch(),w==="title"?r.sync():r.stop(),w==="pause"&&a.sync(x),w==="complete"&&l.sync(x,u);for(let A in h){let R=A===w;h[A].el.classList.toggle("show",R),h[A].el.inert=!R}t.input?.setEnabled?.(w==="hud"),w==="hud"?document.activeElement?.blur?.():h[w].first?.focus({preventScroll:!0}),w==="hud"?b.stop():b.start(),M()},frame(w){x=w,M(),f==="hud"?(w.sim?.implement?.def&&E(w.sim.implement.def),_(w.sim?.implement),o.frame(w)):f==="replay"&&c.frame(w)},event(w){w.type==="orbit"?u.orbits.push(w.quality??0):w.type==="corner"?u.corners.push(w.quality??0):w.type==="complete"&&(u.stats=w.stats?{...w.stats}:null),f==="hud"&&o.event(w)}},v=null;function E(w){w!==v&&(v=w,s(w))}return y}var Gm={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},fM={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},pM=new Set(["pause","mute"]),Wm={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},mM=i=>i<-1?-1:i>1?1:i;function gM(i,t=.09){let e=Math.abs(i);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(i)*(.38*n+.62*n*n*n)}function xM(i){let t=i.target;return!t||t.nodeType!==1||!t.closest||i.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(i.code==="Space"||i.code==="Enter"||i.code.startsWith("Arrow"))}function Xm(i=window){let t=new Set,e=new Map,n={},s=[],r={steer:0,throttle:0,boost:!1},o={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:"keyboard"},a=!0,l=!0,c=!1,h=!0,m=i.document??i.ownerDocument??document,d=m.defaultView??window,p=(y,v)=>{let E=e.get(y);if(E)for(let w of[...E])w(v)},f=(y,v)=>{(a||pM.has(y))&&p(y,v)};function x(y){o.device!==y&&(o.device=y,p("device",y))}let u=y=>{for(let v of t)if(Gm[v]===y)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=!1,p("touchrelease")}function _(){t.clear(),g(),h=!0,M(!1)}function M(y){y!==c&&(c=y,p("timelapse",y))}let b=(y,v,E,w)=>{y.addEventListener(v,E,w),s.push(()=>y.removeEventListener(v,E,w))};b(i,"keydown",y=>{if(y.ctrlKey||y.metaKey||y.altKey||xM(y))return;let v=Gm[y.code],E=fM[y.code];!v&&!E||(a&&y.preventDefault(),!y.repeat&&(x("keyboard"),v?a&&t.add(y.code):f(E)))}),b(i,"keyup",y=>{t.delete(y.code),y.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),y.key==="Meta"&&t.clear()}),b(d,"blur",_),b(m,"visibilitychange",()=>{m.hidden&&_()}),b(i,"wheel",y=>{!a||y.ctrlKey||y.target?.closest?.("[data-scroll]")||(y.preventDefault(),f("zoom",Math.max(-.3,Math.min(.3,y.deltaY*(y.deltaMode===1?33:y.deltaMode===2?400:1)*.001))))},{passive:!1}),b(i,"pointerdown",y=>{y.pointerType==="touch"&&x("touch")},{passive:!0}),b(i,"contextmenu",y=>{a&&y.preventDefault()});function S(){let y=d.navigator.getGamepads?.();if(!y)return null;let v=null;for(let P of y)if(P&&P.connected&&(!v||P.mapping==="standard")&&(v=P,P.mapping==="standard"))break;if(!v)return null;let E=P=>v.buttons[P]?.value??0;for(let P in Wm){let D=E(P)>.5;D&&!n[P]&&!h&&(x("gamepad"),f(Wm[P])),n[P]=D}h=!1;let w=gM(v.axes[0]??0),T=E(15)>.5?.22:E(14)>.5?-.22:0,A=E(7),R=E(6),L=Math.abs(v.axes[3]??0)>.25?v.axes[3]:0;return(w||T||A>.05||R>.05)&&x("gamepad"),L&&f("zoom",L*.02),{steer:w||T,throttle:(A>.04?A:0)-(R>.04?R:0),boost:E(5)>.5||E(4)>.5}}return{touch:r,get enabled(){return a},get device(){return o.device},sample(){let y=S();if(!a)return o.throttle=o.steer=o.brake=0,o.boost=!1,o;let v=(u("right")?1:0)-(u("left")?1:0),E=(u("go")?1:0)-(u("back")?1:0),w=l?r:null;return v||u("left")?(o.steer=v,o.analog=!1):y?.steer?(o.steer=y.steer,o.analog=!0):w?.steer?(o.steer=w.steer,o.analog=!0):(o.steer=0,o.analog=o.device!=="keyboard"),o.throttle=mM(E||y?.throttle||w?.throttle||0),o.brake=0,o.boost=u("boost")||!!y?.boost||!!w?.boost,M(o.boost),o},on(y,v){return e.has(y)||e.set(y,new Set),e.get(y).add(v),()=>e.get(y).delete(v)},fire:f,setTouch(y){l=!!y,y||g()},setEnabled(y){y=!!y,y!==a&&(y||_(),a=y,h=!0)},releaseAll:_,dispose(){_();for(let y of s)y();e.clear()}}}function ah(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Hd=(i,t)=>{let e=i.createBuffer(1,t.length,i.sampleRate);return e.copyToChannel(t,0),e};function Vd(i,t){let e=0,n=0;for(let r of i)n+=r;n/=i.length;for(let r=0;r<i.length;r++)i[r]-=n,e+=i[r]*i[r];let s=t/Math.sqrt(e/i.length||1);for(let r=0;r<i.length;r++)i[r]*=s;return i}function qm(i,t,e,n){let s=i.sampleRate,r=ah(n),o=120/t,a=Math.max(4,Math.round(1.7/o)),l=Math.round(a*o*s),c=new Float32Array(l),h=Math.round(.11*s),m=[];for(let x=0;x<6;x++){let u=new Float32Array(h),g=1+(r()-.5)*.07,_=r()*.3,M=0,b=0,S=0;for(let y=0;y<h;y++){let v=y/s,E=1-Math.exp(-v/.0012),w=0;w+=.5*Math.exp(-v/.026)*Math.sin(6.2832*58*g*v+_),w+=(.6+.2*e)*Math.exp(-v/.017)*Math.sin(6.2832*104*g*v),w+=(.75+.5*e)*Math.exp(-v/.0105)*Math.sin(6.2832*193*g*v),w+=(.5+.75*e)*Math.exp(-v/.0075)*Math.sin(6.2832*371*g*v+1),w+=(.16+.5*e)*Math.exp(-v/.0048)*Math.sin(6.2832*720*g*v);let T=r()*2-1;M+=.32*(T-M);let A=2*Math.sin(3.1416*1900/s);b+=A*S,S+=A*(T-b-.35*S),w+=(.5-.1*e)*Math.exp(-v/.0034)*S*.9+(.06+.22*e)*Math.exp(-v/.02)*M,u[y]=w*E}m.push(u)}let d=[1,.9,1.06,.86,1.03,.95],p=a*6,f=l/p;for(let x=0;x<p;x++){let u=d[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*f+(r()-.5)*f*.03+(x%6-2.5)*f*.008),_=m[x*5%6];for(let M=0;M<h;M++){let b=(g+M+l)%l;c[b]+=_[M]*u}}return Hd(i,Vd(c,.2))}function lh(i,t,e,n){let s=Math.round(t*i.sampleRate),r=Math.round(.12*i.sampleRate),o=ah(n),a=new Float32Array(s+r),l=0,c=0,h=0;for(let d=0;d<s+r;d++){let p=o()*2-1;e==="white"?a[d]=p:e==="brown"?(l=l*.996+p*.06,a[d]=l):(l=.99765*l+p*.099,c=.963*c+p*.2965,h=.57*h+p*1.0527,a[d]=l+c+h+p*.1848)}let m=a.slice(0,s);for(let d=0;d<r;d++){let p=d/r;m[d]=a[d]*Math.sqrt(p)+a[s+d]*Math.sqrt(1-p)}return Hd(i,Vd(m,.2))}function $m(i,t,e){let n=i.sampleRate,s=Math.round(t*n),r=ah(e),o=new Float32Array(s);for(let a=0;a<t*330;a++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,m=(l?1.5:.75)*r()**1.6,d=Math.floor(r()*s),p=Math.round(h*6*n),f=r();for(let x=0;x<p;x++){let u=x/n;o[(d+x)%s]+=m*Math.exp(-u/h)*(Math.sin(6.2832*c*u)*(1-f*.6)+(r()*2-1)*f)}}return Hd(i,Vd(o,.2))}function Ym(i){let t=i.sampleRate,e=Math.round(1.5*t),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=ah(91+s),o=n.getChannelData(s),a=0;for(let l=0;l<e;l++){let c=l/t;a+=(.34-.2*(c/1.5))*(r()*2-1-a),o[l]=c<.012?0:a*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])o[Math.round((l+s*.004)*t)]+=.22}return n}var vM=750,_M=2150,cs=[800,1300,2e3],gn=(i,t=0,e=1)=>i<t?t:i>e?e:i,yM=(i,t,e)=>i+(t-i)*e,bM=[0,2,4,7,9],yi=i=>293.66*2**((bM[(i%5+5)%5]+12*Math.floor(i/5))/12);function Zm(i={}){let t=i.ctx??null,e=null,n=!1,s=!1,r=0,o=0,a=.5,l=0,c=0,h=0,m=0,d=0,p=-1,f=new WeakMap;function x(C,I,U=.06){let k=f.get(C);k!==void 0&&Math.abs(k-I)<Math.max(1e-4,Math.abs(I)*.004)||(f.set(C,I),C.setTargetAtTime(I,t.currentTime,U))}let u=(C,I)=>{let U=t.createGain();return U.gain.value=C,I&&U.connect(I),U},g=(C,I,U,k,z)=>{let G=t.createBiquadFilter();return G.type=C,G.frequency.value=I,G.Q.value=U,z!=null&&(G.gain.value=z),k&&G.connect(k),G},_=(C,I,U=0)=>{let k=t.createBufferSource();return k.buffer=C,k.loop=!0,k.connect(I),k.start(0,U),k};function M(){let C=t.createWaveShaper(),I=new Float32Array(1025);for(let yt=0;yt<=1024;yt++){let st=yt/512-1,et=Math.abs(st);I[yt]=Math.sign(st)*(et<.7?et:.7+.22*Math.tanh((et-.7)/.22))}C.curve=I,C.connect(t.destination);let U=t.createDynamicsCompressor();U.threshold.value=-12,U.knee.value=9,U.ratio.value=10,U.attack.value=.004,U.release.value=.22,U.connect(C);let k=g("highpass",42,.7,U),z=u(0,k),G=t.createConvolver();G.normalize=!1,G.buffer=Ym(t),G.connect(u(.16,z));let X=u(0,z),Y=u(1,z),B=u(1,z),Z=u(.62,z),Q=u(.42,z),at=u(1,z);Z.connect(u(.35,G)),Q.connect(u(.9,G)),X.connect(u(.12,G));let nt=g("lowpass",900,.5,X),pt=g("peaking",260,.9,nt,4),Lt=g("lowshelf",110,.7,pt,0),ot=[];cs.forEach((yt,st)=>{for(let et of[0,1]){let St=u(0,Lt);ot.push({r:yt,i:st,L:et,g:St,s:_(qm(t,yt,et?.95:.12,11+st*7+et*3),St,st*.13)})}});let ht=lh(t,2.3,"white",5),mt=lh(t,3.7,"pink",6),Mt=lh(t,4.3,"brown",7),ut=$m(t,3.1,8),wt=u(0,X),gt=t.createOscillator();gt.type="sine",gt.connect(wt),gt.start();let K=g("bandpass",2400,9,u(1.4,wt));_(ht,K);let xt=u(0,X),Et=g("bandpass",700,.8,xt);_(mt,Et,1.1);let Bt=u(0,Y),ae=g("lowpass",130,.8,Bt);_(Mt,ae);let te=u(0,Y),W=g("lowpass",1500,.4,g("highpass",170,.4,te)),ue=_(ut,W),Zt=u(0,Y),Ht=g("bandpass",620,.7,Zt);_(mt,Ht,.6);let ft=u(0,Y),Qt=g("bandpass",4300,.6,ft);_(ht,Qt,.9);let At=u(0,B),Vt=g("bandpass",520,1.3,At),O=[1,2.004,3.01].map((yt,st)=>{let et=t.createOscillator();return et.type=st?"triangle":"sawtooth",et.frequency.value=220*yt,et.connect(u([.5,.45,.2][st],Vt)),et.start(),{o:et,m:yt}}),N=u(0,B),J=g("bandpass",2900,1.2,N);_(ht,J,1.4);let dt=u(0,at),ct=g("lowpass",420,.3,g("highpass",90,.4,dt));_(mt,ct,2);let bt=u(0,at);_(mt,g("bandpass",2600,.5,bt),.3),e={master:z,engine:X,tone:nt,chest:Lt,layers:ot,whG:wt,whistle:gt,whB:K,intakeG:xt,intake:Et,rumG:Bt,rum:ae,tearG:te,tear:W,crumb:ue,ripG:Zt,rip:Ht,strawG:ft,pumpG:At,pumpF:Vt,pump:O,hissG:N,windG:dt,wind:ct,leafG:bt,fx:Z,bells:Q,amb:at,white:ht,pink:mt},z.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),o=t.currentTime+1.5}let b=(C,I,U,k,z)=>{C.gain.setValueAtTime(1e-4,I),C.gain.linearRampToValueAtTime(k,I+U),C.gain.exponentialRampToValueAtTime(1e-4,I+U+z)};function S(C,I,U,k,z,{type:G="sine",to:X,a:Y=.002,glide:B=z}={}){let Z=t.createOscillator(),Q=u(0,C);Z.type=G,Z.frequency.setValueAtTime(U,I),X&&Z.frequency.exponentialRampToValueAtTime(X,I+B),b(Q,I,Y,k,z),Z.connect(Q),Z.start(I),Z.stop(I+Y+z+.05)}function y(C,I,U,k,z,G,X,{to:Y,a:B=.001,src:Z=e.white}={}){let Q=t.createBufferSource(),at=u(0,C),nt=g(U,k,z,at);Q.buffer=Z,Q.loop=!0,Y&&(nt.frequency.setValueAtTime(k,I),nt.frequency.exponentialRampToValueAtTime(Y,I+X)),b(at,I,B,G,X),Q.connect(nt),Q.start(I,Math.random()*1.5),Q.stop(I+B+X+.05)}let v=(C,I,U=1)=>[187,331,524,811,1290,2070].forEach((k,z)=>S(e.fx,C,k*U*(1+(Math.random()-.5)*.02),I*[.2,.17,.12,.08,.05,.03][z],[.5,.42,.3,.22,.15,.09][z]));function E(C,I=1){S(e.fx,C,128,.85*I,.24,{to:44,glide:.12}),y(e.fx,C,"lowpass",1100,.7,.5*I,.07),v(C,I),y(e.fx,C+.075,"bandpass",1500,2,.13*I,.05),v(C+.082,I*.3,1.13),y(e.fx,C+.15,"bandpass",1900,3,.06*I,.04)}function w(C){S(e.fx,C,86,.95,.3,{to:36,glide:.16}),y(e.fx,C,"lowpass",340,.6,.75,.16,{src:e.pink}),y(e.fx,C+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),v(C,.16,.8)}function T(C,I,U=1,k=.7){S(e.bells,C,I,.34*U,k),S(e.bells,C,I*2.001,.07*U,k*1.5,{a:.006}),S(e.bells,C,I*3.93,.1*U,k*.28),S(e.bells,C,I*9.2,.03*U,.05),y(e.bells,C,"bandpass",1300,1.5,.12*U,.018)}function A(C){let I=2+Math.floor(Math.random()*4),U=2500+Math.random()*1900,k=Math.random()>.5,z=.006+Math.random()*.009,G=t.createStereoPanner();G.pan.value=Math.random()*1.6-.8,G.connect(e.amb),R(G,I*.2+1);for(let X=0;X<I;X++)S(G,C+X*(.09+Math.random()*.05),U*(1+.05*X),z,.06+Math.random()*.05,{to:U*(k?1.28:.78),a:.012})}let R=(C,I)=>{i.ctx||setTimeout(()=>C.disconnect(),I*1e3)};function L(C,I){if(I<.5){r=0;return}let U=t.currentTime;if(r=I>=.75?r+1:0,C==="line"&&U-p<.12)return;p=U;let z=Math.min(9,Math.max(0,r-1)),G=.55+.45*I;C==="line"?T(U,yi(z),.8*G):C==="corner"?(T(U,yi(z),G),T(U+.085,yi(z+2),G)):(T(U,yi(z),G),T(U+.09,yi(z+2),G),T(U+.18,yi(z+4),G,1)),I>=.92&&T(U+(C==="line"?.09:C==="corner"?.17:.3),yi(z+5),.5,1.3)}function P(C){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([I,U],k)=>T(C+I,yi(U),k===6?1.05:.85,k===6?2:.8));for(let[I,U]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])S(e.bells,C+I,U,.13,I>1?2.6:1.3,{a:.09,type:"triangle"})}let D={get context(){return t},unlock(){if(!t){let C=globalThis.AudioContext??globalThis.webkitAudioContext;if(!C)return;try{t=new C({latencyHint:"interactive"})}catch{return}}e||M(),!s&&t.state==="suspended"&&t.resume&&!i.ctx&&t.resume().catch(()=>{})},frame(C){if(!e||s)return;let I=t.currentTime,U=gn(I-d,0,.1);if(U<.012)return;d=I;let k=C.mode==="title"||C.mode==="complete",z=C.mode==="complete",G=z?0:Math.abs(C.v||0),X=gn(((C.timeScale||1)-1)/3),Y=C.working&&!z&&G>.15,B=(ut,wt,gt)=>ut+(wt-ut)*(1-Math.exp(-U/gt));h=B(h,z?0:gn(C.rpm||0),.07),c=B(c,z?0:gn(C.load||0,0,1.4),.1),l=B(l,gn(h*(.35+.75*c)),c>l?.55:.3),m=B(m,C.unfolding&&!z?1:0,C.unfolding?.12:.06);let Z=yM(vM,_M,h)*(1+.04*X),Q=gn(c),at=Z<=cs[1]?gn((Z-cs[0])/(cs[1]-cs[0])):1+gn((Z-cs[1])/(cs[2]-cs[1]));for(let ut of e.layers){let wt=gn(1-Math.abs(at-ut.i)),gt=Math.sin(wt*1.5708)*(ut.L?Math.sin(Q*1.5708):Math.cos(Q*1.5708));x(ut.g.gain,gt,.05),x(ut.s.playbackRate,Z/ut.r,.04)}let nt=gn(c-.55,0,.6)*gn(1.15-h);x(e.engine.gain,(k?.4:1)*(.17+.12*h+.13*Q+.03*X)),x(e.tone.frequency,900+700*h+1900*Q+600*X),x(e.chest.gain,8*nt-1,.12),x(e.whistle.frequency,1500+2300*l,.08),x(e.whB.frequency,1500+2300*l,.08),x(e.whG.gain,.03*l*l,.08),x(e.intake.frequency,420+700*h),x(e.intakeG.gain,.05+.16*h*(.4+.6*Q));let pt=gn(G/9.5,0,1.3),Lt=Math.sqrt(gn((C.width||10)/16,.2,1.5)),ot=Y?pt**.7*Lt:0,ht=1+.45*X,mt=k?.45:1;x(e.rumG.gain,mt*((Y?.42*ot:.12*pt)*ht),.09),x(e.rum.frequency,95+70*pt+40*X),x(e.tearG.gain,mt*.76*ot*ht,.05),x(e.tear.frequency,900+1500*pt+1600*X),x(e.crumb.playbackRate,.72+.36*Math.min(1,pt)+.14*X),x(e.ripG.gain,mt*.36*ot*ht,.06),x(e.rip.frequency,420+330*pt+220*X),x(e.strawG.gain,mt*(.05*ot+.012*pt)*(1+X),.06);let Mt=205+120*h+46*m;for(let ut of e.pump)x(ut.o.frequency,Mt*ut.m,.09);x(e.pumpF.frequency,Mt*2.3,.09),x(e.pumpG.gain,mt*.26*m,.04),x(e.hissG.gain,mt*.06*m,.04),a+=(Math.random()-.5)*U*.9+(.5-a)*U*.25,a=gn(a,.1,1),x(e.windG.gain,(.07+.13*a)*(1+.9*X+.3*pt),.3),x(e.wind.frequency,260+330*a+420*X,.3),x(e.leafG.gain,.012+.02*a*a,.4),I>o&&(o=I+1.8+Math.random()*5.5,X<.3&&A(I+.02))},event(C){if(!e||s||!C)return;let I=t.currentTime,U=gn(C.quality??0);switch(C.type){case"unfold-start":y(e.fx,I,"bandpass",2300,2,.3,.03),v(I,.22,1.5);break;case"wing-down":E(I,.9+Math.random()*.15);break;case"unfold-done":S(e.fx,I+.05,96,.4,.16,{to:60});break;case"fold-done":E(I,.5);break;case"lower":w(I);break;case"lift":y(e.hissG,I,"bandpass",1800,1,1.6,.3,{a:.05}),S(e.fx,I,190,.07,.38,{to:265,type:"triangle",a:.05}),v(I+.36,.12,.9);break;case"soil-enter":y(e.fx,I,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),S(e.fx,I,64,.4,.22,{to:42});break;case"soil-exit":y(e.fx,I,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":L(C.type,U);break;case"bump":{r=0;let k=gn((C.speed??2)/5,.2,1);E(I,.55*k),y(e.fx,I+.02,"bandpass",2700,9,.9*k,.42,{to:1250,a:.03}),y(e.fx,I+.05,"bandpass",3900,14,.6*k,.3,{to:2300,a:.04});break}case"flip":y(e.fx,I,"bandpass",2100,2,.22,.04),E(I+1.45,.6);break;case"milestone":T(I,yi(0),.8,1),T(I+.14,yi(3),.8,1.2);break;case"complete":P(I+.25);break}},setMuted(C){n=!!C,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){s=!0,t&&!i.ctx&&t.suspend().catch(()=>{})},resume(){s=!1,e&&t&&!i.ctx&&t.resume().catch(()=>{})},dispose(){t&&!i.ctx&&t.close().catch(()=>{}),t=e=null}};if(!i.ctx&&typeof addEventListener=="function"){let C=()=>{if(D.unlock(),t?.state==="running"||e)for(let I of["pointerdown","keydown"])removeEventListener(I,C,!0)};for(let I of["pointerdown","keydown"])addEventListener(I,C,!0)}return D}var Gd=Math.PI/180;function MM({vfov:i,horizon:t,line:e,frac:n,aspect:s}){let r=Math.tan(i*Gd/2),o=Math.atan((.5-t)*2*r),a=16/(n*2*r*s),l=Math.atan((e-.5)*2*r),c=a/Math.cos(l);return{up:c*Math.sin(o+l),back:c*Math.cos(o+l)+2.4,pitch:o/Gd,fov:i}}var Ws=(i,t,e)=>i+(t-i)*e;function SM(i){let t=Math.min(1,Math.max(0,(i-.6)/.9));return MM({vfov:Ws(110,84,t),horizon:Ws(.2,.17,t),line:.53,frac:Ws(.405,.215,t),aspect:i})}var la=[{id:"clip",lag:.055,rig:SM},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],bi=(i,t,e,n)=>e<=0?t:t+(i-t)*Math.exp(-n/e),wM=i=>Math.atan2(Math.sin(i),Math.cos(i)),ch=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.shake=0,this.dodge=new Rt,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0}cycle(){return this.mode=(this.mode+1)%la.length,la[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=la[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}thump(t){this.shake=Math.min(1,this.shake+t)}update(t,e,{boost:n=0,aspect:s=1,reduced:r=!1}={}){this.t+=e;let o=this.camera,a=la[this.mode].lag;this.aspect=s;let l=la[this.mode].rig(s);this.back=bi(this.back,l.back,.25,e),this.up=bi(this.up,l.up,.25,e),this.fov=bi(this.fov,l.fov,.25,e),this.pitch=bi(this.pitch,l.pitch,.25,e),this.zoom=bi(this.zoom,this.zoomT,.12,e),this.kick=bi(this.kick,n,.3,e),this.yaw=this.yaw+wM(t.yaw-this.yaw)*(1-Math.exp(-e/(a/(1+n*3)))),this.cine=bi(this.cine,this.cineT,.9,e);let c=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),h=Ws(this.back*this.zoom,19,this.cine),m=Ws(this.up*this.zoom,7,this.cine),d=t.x+Math.sin(c)*h,p=t.z+Math.cos(c)*h,f=0,x=0;for(let M of this.obstacles){let b=d-M.x,S=p-M.z,y=Math.hypot(b,S)||.001,v=5;if(y<v){let E=(1-y/v)**2*v,w=Math.cos(c),T=-Math.sin(c),A=b*w+S*T>=0?1:-1;f+=w*A*E,x+=T*A*E}}this.dodge.x=bi(this.dodge.x,f,.12,e),this.dodge.y=bi(this.dodge.y,x,.12,e),d+=this.dodge.x,p+=this.dodge.y,this.shake=bi(this.shake,0,.16,e);let u=r?0:this.shake*.35;o.position.set(d+Math.sin(this.t*71)*u,m+Math.sin(this.t*93)*u,p);let g=Ws(this.pitch,13,this.cine)*Gd;o.rotation.set(-g,c,0,"YXZ");let _=Ws(this.fov,s>1?58:74,this.cine)+this.kick*3;(Math.abs(o.fov-_)>.001||o.aspect!==s)&&(o.fov=_,o.aspect=s,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var ri=1/120,Wd=4,EM=24,hs=new URLSearchParams(location.search),hh=(i,t)=>i.find(e=>e.id===t)??i[0],us={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin."+i,JSON.stringify(t))}catch{}}},Xs=(i,t,e)=>i+(t-i)*e,Km=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function TM(){let i=document.getElementById("view"),t;try{t=new _c({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new yn(62,1,.5,6e3),s=new ch(n),r=Xm(window),o=Zm(),a=hs.get("quality")??us.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=us.get("muted",!1),c=us.get("assist","soft"),h={fieldId:hs.get("field")??us.get("field","windrow"),tractorId:hs.get("tractor")??"verdant",implementId:hs.get("implement")??"talon16"},m,d,p,f,x,u,g,_=null,M=null,b="title",S=0,y=0,v=1,E=!1,w=60,T=1,A=0,R=!1,L=null,P=0,D=0,C=new H,I={x:0,z:0,yaw:0,v:0};function U(){for(let K of[p,d,x,u,f])K?.dispose?.()}function k(){U();let K=hh(Mc,h.fieldId),xt=hh(Hu,h.tractorId),Et=hh(Vu,h.implementId);g=new Zo({fieldDef:K,tractorDef:xt,implementDef:Et}),g.assist.mode=c,m=new ys,d=j0({renderer:t,scene:m,fieldDef:K,quality:a}),p=C0({renderer:t,scene:m,fieldSim:g.field,fieldDef:K,quality:a}),f=_m({scene:m,quality:a}),x=Sd(xt),u=Rd(Et,xt),m.add(x.group,u.group),s.obstacles=K.obstacles,M=null,S=0,G()}function z(){return M??g}function G(){let K=z().vehicle;s.snap({x:K.x,z:K.z,yaw:K.yaw})}function X(K){b=K,s.cineT=K==="title"?1:0,B.show(K==="play"?"hud":K),r.setTouch?.(K==="play"),K==="pause"?o.suspend():o.resume()}let Y={tractors:Hu,implements:Vu,fields:Mc,input:r,choice:h,get quality(){return a},get muted(){return l},get assist(){return c},preview(K){h={...h,...K},Y.choice=h,k(),_=Lc(g),s.cine=1},start(K={}){h={...h,...K},Y.choice=h,us.set("field",h.fieldId),o.unlock(),k(),_=hs.has("auto")?Lc(g):null,E=!1,v=1,X("play"),s.cine=e?0:.7,i.focus?.()},resume(){b==="pause"&&X("play")},pause(){b==="play"&&X("pause")},restart(){Y.start()},menu(){E=!1,Y.preview({}),X("title")},setAssist(K){c=K,us.set("assist",K),g.assist.mode=K},setQuality(K){a=K,us.set("quality",K)},setMuted(K){l=K,us.set("muted",K),o.setMuted(K)},replay(){M=g.makeReplay(),p.reset(),f.reset(),S=0,G(),X("replay")},endReplay(){Z()}},B=Vm(document.getElementById("ui"),Y);o.setMuted(l);function Z(){if(M){for(;!M.finished;)M.step(ri),M.strokes.length>2e3&&Q(M,!0);Q(M,!0),p.syncFromSim?.(),M=null,X("complete")}}function Q(K,xt){if(K.strokes.length){if(xt)p.paintMany(K.strokes,{dry:!0});else for(let Et of K.strokes)p.paint(Et);K.strokes.length=0}}let at=()=>b==="play";r.on("fold",()=>at()&&g.implement.toggleFold()),r.on("lower",()=>at()&&g.implement.toggleLower()),r.on("cruise",()=>{at()&&(E=!E)}),r.on("camera",()=>{(b==="play"||b==="replay")&&s.cycle()}),r.on("assist",()=>{at()&&Y.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{at()&&(g.vehicle.reset(g.field.def?.start??hh(Mc,h.fieldId).start),g.implement.reset(g.vehicle),G())}),r.on("pause",()=>{b==="play"?Y.pause():b==="pause"?Y.resume():b==="replay"&&Z()}),r.on("mute",()=>Y.setMuted(!l)),r.on("zoom",K=>{(b==="play"||b==="replay")&&s.addZoom(K)}),addEventListener("blur",()=>{b==="play"&&!R&&Y.pause()});let nt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function pt(K){if(L)return Object.assign(nt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},L);if(_&&!M)return Object.assign(nt,{boost:!1,brake:0,analog:!0},_.controls(K));let xt=r.sample();return Object.assign(nt,xt),E&&(xt.throttle<-.1||xt.brake>.1?E=!1:nt.throttle=1),nt}function Lt(K){let xt=z(),Et=1;b==="replay"?Et=Math.max(6,g.time/EM):_?Et=b==="play"?Number(hs.get("speed")??1):1:b==="play"&&(Et=pt(0).boost?Wd:1),v=Xs(v,Et,1-Math.exp(-K/.18)),S+=K*v;let Bt=Math.min(Math.floor(S/ri),b==="replay"?2400:240);for(S-=Bt*ri,S>ri*4&&(S=0);Bt-- >0&&!xt.finished;)M?M.step(ri):(_&&pt(ri),g.step(nt,ri));Q(xt);for(let ae of xt.events)ot(ae,xt);xt.events.length=0,M?.finished&&Z()}function ot(K,xt){b!=="title"&&(M||(B.event(K),o.event(K)),K.type==="lower"?(f.burst("drop",xt.implement.x,xt.implement.z,{yaw:xt.implement.yaw,width:xt.implement.def.width}),s.thump(.5)):K.type==="wing-down"?s.thump(.35):K.type==="bump"?s.thump(Math.min(1,K.speed/6)):(K.type==="corner"||K.type==="orbit")&&K.quality>.85?f.burst("perfect",K.x??xt.implement.x,K.z??xt.implement.z):K.type==="complete"&&!M&&(p.syncFromSim?.(),f.burst("complete",xt.vehicle.x,xt.vehicle.z),p.setHighlight?.(null),setTimeout(()=>{b==="play"&&X("complete")},R?0:1800)))}function ht(K){y+=K,b!=="pause"&&b!=="complete"&&Lt(K);let xt=z(),Et=xt.vehicle,Bt=xt.implement,ae=Math.min(1,S/ri),te=Et.prev??Et,W=Bt.prev??Bt;I.x=Xs(te.x,Et.x,ae),I.z=Xs(te.z,Et.z,ae),I.yaw=Km(te.yaw,Et.yaw,ae),I.v=Et.v,x.group.position.set(I.x,0,I.z),x.group.rotation.y=I.yaw;let ue=Xs(W.x,Bt.x,ae),Zt=Xs(W.z,Bt.z,ae),Ht=Km(W.yaw,Bt.yaw,ae);u.group.position.set(ue,0,Zt),u.group.rotation.y=Ht;let ft=b==="pause"?0:K*v;x.update(Et,ft),u.update(Bt,Et,ft),s.update(I,K,{boost:Math.min(1,(v-1)/(Wd-1)),aspect:n.aspect0??1,reduced:e}),D=Xs(D,B.inset??0,1-Math.exp(-K/.2)),D>1?n.setViewOffset(innerWidth,innerHeight,0,D/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),Bt.working&&f.emitSoil(ue,Zt,Ht,Bt.def?.width??10,Et.v,Bt.segments()),x.exhaustPoint&&(x.exhaustPoint(C),f.emitExhaust(C.x,C.y,C.z,Et.load));let Qt={dt:ft,time:y,camera:n,focus:I};d.update(Qt),Qt.time=xt.time,p.update(Qt),f.update(ft,n),g.field.progress>.9&&!M&&b==="play"&&(P&31)===0&&p.setHighlight?.(g.field.remainingPatches()),B.frame({sim:xt,speedKmh:Math.abs(Et.v)*3.6,timeScale:v,paused:b==="pause",assist:c,cruise:E,fps:w,mode:b}),o.frame({rpm:Et.rpm,load:Et.load,v:Et.v,working:Bt.working,width:Bt.def?.width??10,unfolding:Object.values(Bt.wings).some(At=>At.t>.001&&At.t<.999),timeScale:b==="replay"?Math.min(v,Wd):v,mode:b}),t.render(m,n),P++}function mt(){let K=innerWidth,xt=innerHeight;n.aspect0=K/xt,T=Math.min(devicePixelRatio||1,a==="low"?1.25:2)*Mt,t.setPixelRatio(T),t.setSize(K,xt,!1)}let Mt=1;function ut(K){w=Xs(w,1/Math.max(K,.001),.05),A=w<45?A+K:0,A>2.5&&Mt>.55&&(Mt*=.82,A=0,mt())}addEventListener("resize",mt),Y.preview({}),X("title"),mt(),(hs.has("play")||hs.has("auto"))&&Y.start();let wt=performance.now();function gt(K){if(requestAnimationFrame(gt),R)return;let xt=Math.min(.05,(K-wt)/1e3);wt=K,!document.hidden&&(ut(xt),ht(xt))}requestAnimationFrame(gt),window.__game={api:Y,rig:s,renderer:t,get sim(){return g},get mode(){return b},get surface(){return p},get fps(){return w},get timeScale(){return v},get replaying(){return M},manual(K){R=K,wt=performance.now()},frame:ht,setForced(K){L=K},setPilot(K){_=K?Lc(g):null},run(K,xt=1/60){for(let Et=0;Et<K;Et+=xt)ht(xt)},fastForward(K){for(let xt=0;xt<K/ri&&!g.finished;xt++)pt(ri),g.step(nt,ri),(xt&4095)===0&&Q(g,!0);Q(g,!0);for(let xt of g.events)ot(xt,g);g.events.length=0,G()}}}TM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
