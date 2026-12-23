(()=>{var W0=0,Bu=1,X0=2;var Bs=1,q0=2,Nr=3,rs=0,ln=1,ve=2,zi=0,Fr=1,Hu=2,Vu=3,Gu=4,tc=5;var Oi=100,$0=101,Y0=102,Z0=103,K0=104,J0=200,j0=201,Q0=202,tp=203,Wu=204,Xu=205,Ja=206,ja=207,ep=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,xl=0,vl=1,_r=2,yr=3,_l=4,yl=5,bl=6,Ml=7,ec=0,lp=1,cp=2,bi=0,qu=1,$u=2,Yu=3,Qa=4,Zu=5,Ku=6,Ju=7,Cu="attached",hp="detached",ju=300,Bi=301,as=302,to=303,eo=304,ji=1e3,pn=1001,wl=1002,Ee=1003,nc=1004;var Qu=1005;var Le=1006,up=1007;var Cn=1008;var Ge=1009,td=1010,ed=1011,Ur=1012,ic=1013,ai=1014,Pn=1015,Bn=1016,sc=1017,rc=1018,Hs=1020,nd=35902,id=35899,sd=1021,rd=1022,Qe=1023,xi=1026,Mi=1027,os=1028,ac=1029,ls=1030,oc=1031;var lc=1033,no=33776,io=33777,so=33778,ro=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37488,xc=37489,ao=37490,vc=37491,_c=37808,yc=37809,bc=37810,Mc=37811,wc=37812,Sc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,Nc=36494,Fc=36495,Uc=36283,kc=36284,oo=36285,zc=36286;var xa=2300,Sl=2301,ml=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402;var dp=3200,ad=3201;var lo=0,fp=1,In="",Mn="srgb",va="srgb-linear",_a="linear",we="srgb";var gl=7680;var pp=519,mp=512,gp=513,xp=514,od=515,vp=516,_p=517,ld=518,cd=519,hd=35044,oi=35048;var kr="300 es",Xn=2e3,br=2001;function vx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _x={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_x.Float16Array=Float16Array);function yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=ya("canvas");return i.style.display="block",i}var Qf={},Mr=null;function ba(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function bp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=bp(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=bp(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in Qf||(Qf[t]=!0,ie(...i))}function Mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wp={[xl]:xl,[_r]:bl,[_l]:_l,[yr]:yl,[vl]:vl,[bl]:_r,[Ml]:Ml,[yl]:yr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,El=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function bx(i,t){return(i%t+t)%t}function tu(i,t,e){return(1-e)*i+e*t}function Oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==m||h!==d){let p=l*u+c*m+h*d+f*x;p<0&&(u=-u,m=-m,d=-d,x=-x,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+d*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-o*m,t[e+2]=c*d+h*m+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(t0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(t0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new V,t0=new Ve,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],d=n[8],x=s[0],p=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*p+o*M+l*b,r[6]=a*g+o*y+l*_,r[1]=c*x+h*v+f*w,r[4]=c*p+h*M+f*b,r[7]=c*g+h*y+f*_,r[2]=u*x+m*v+d*w,r[5]=u*p+m*M+d*b,r[8]=u*g+m*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,d=e*f+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nu=new oe,e0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mx(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:e0,fromXYZ:n0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var xe=Mx();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=ya("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wx=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(iu(s[a].image)):r.push(iu(s[a]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Sx=0,su=new V,Rn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=Le,a=Cn,o=Qe,l=Ge,c=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Hi(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=ju;Rn.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,w=(g+1)/2,b=(h+u)/4,_=(f+x)/4,S=(d+p)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,d,x,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,d,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=d+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u+x*o,e[4]=d*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-d,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,m=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ex,t,Tx)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(n,Fn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(n,Fn)),Yi.normalize(),zo.crossVectors(Fn,Yi),s[0]=Yi.x,s[4]=zo.x,s[8]=Fn.x,s[1]=Yi.y,s[5]=zo.y,s[9]=Fn.y,s[2]=Yi.z,s[6]=zo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],d=n[2],x=n[6],p=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=s[0],_=s[4],S=s[8],E=s[12],T=s[1],A=s[5],R=s[9],C=s[13],N=s[2],L=s[6],F=s[10],P=s[14],D=s[3],k=s[7],O=s[11],W=s[15];return r[0]=a*b+o*T+l*N+c*D,r[4]=a*_+o*A+l*L+c*k,r[8]=a*S+o*R+l*F+c*O,r[12]=a*E+o*C+l*P+c*W,r[1]=h*b+f*T+u*N+m*D,r[5]=h*_+f*A+u*L+m*k,r[9]=h*S+f*R+u*F+m*O,r[13]=h*E+f*C+u*P+m*W,r[2]=d*b+x*T+p*N+g*D,r[6]=d*_+x*A+p*L+g*k,r[10]=d*S+x*R+p*F+g*O,r[14]=d*E+x*C+p*P+g*W,r[3]=v*b+M*T+y*N+w*D,r[7]=v*_+M*A+y*L+w*k,r[11]=v*S+M*R+y*F+w*O,r[15]=v*E+M*C+y*P+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],x=t[7],p=t[11],g=t[15],v=l*m-c*u,M=o*m-c*f,y=o*u-l*f,w=a*m-c*h,b=a*u-l*h,_=a*f-o*h;return e*(x*v-p*M+g*y)-n*(d*v-p*w+g*b)+s*(d*M-x*w+g*_)-r*(d*y-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],x=t[13],p=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,w=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*x-f*d,E=h*p-u*d,T=h*g-m*d,A=f*p-u*x,R=f*g-m*x,C=u*g-m*p,N=v*C-M*R+y*A+w*T-b*E+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/N;return t[0]=(o*C-l*R+c*A)*L,t[1]=(s*R-n*C-r*A)*L,t[2]=(x*_-p*b+g*w)*L,t[3]=(u*b-f*_-m*w)*L,t[4]=(l*T-a*C-c*E)*L,t[5]=(e*C-s*T+r*E)*L,t[6]=(p*y-d*_-g*M)*L,t[7]=(h*_-u*y+m*M)*L,t[8]=(a*R-o*T+c*S)*L,t[9]=(n*T-e*R-r*S)*L,t[10]=(d*b-x*y+g*v)*L,t[11]=(f*y-h*b-m*v)*L,t[12]=(o*E-a*A-l*S)*L,t[13]=(e*A-n*E+s*S)*L,t[14]=(x*M-d*w-p*v)*L,t[15]=(h*w-f*M+u*v)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,d=r*f,x=a*h,p=a*f,g=o*f,v=l*c,M=l*h,y=l*f,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(m+y)*w,s[2]=(d-M)*w,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(u+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(d+M)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===Xn)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===Xn)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new V,Qn=new Kt,Ex=new V(0,0,0),Tx=new V(1,1,1),Yi=new V,zo=new V,Fn=new V,i0=new Kt,s0=new Ve,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return i0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(i0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return s0.setFromEuler(this),this.setFromQuaternion(s0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ax=0,r0=new V,ar=new Ve,Ii=new Kt,Oo=new V,ra=new V,Rx=new V,Cx=new Ve,a0=new V(1,0,0),o0=new V(0,1,0),l0=new V(0,0,1),c0={type:"added"},Px={type:"removed"},or={type:"childadded",child:null},ru={type:"childremoved",child:null},au=!0,ou=!0,Ze=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new on,n=new Ve,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new oe}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=ou,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(o0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,e){return r0.copy(t).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(o0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(ra,Oo,this.up):Ii.lookAt(Oo,ra,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ii),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(c0),or.child=t,this.dispatchEvent(or),or.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Px),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(c0),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou=t}};Ze.DEFAULT_UP=new V(0,1,0);var ze=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ix={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ix)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function lu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=bx(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lu(a,r,t+1/3),this.g=lu(a,r,t),this.b=lu(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Tp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return xe.workingToColorSpace(fn.copy(this),t),Math.round(pe(fn.r*255,0,255))*65536+Math.round(pe(fn.g*255,0,255))*256+Math.round(pe(fn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Mn){xe.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Rs),ti.s===0&&(ti.h=Rs.h),Rs.s===0&&(Rs.h=ti.h);let n=tu(ti.h,Rs.h,e),s=tu(ti.s,Rs.s,e),r=tu(ti.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Xt;Xt.NAMES=Tp;var Sa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new V,Li=new V,cu=new V,Di=new V,lr=new V,cr=new V,h0=new V,hu=new V,uu=new V,du=new V,fu=new se,pu=new se,mu=new se,Ea=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Li.subVectors(n,e),cu.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Li),l=ei.dot(cu),c=Li.dot(Li),h=Li.dot(cu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(t,e),pu.fromBufferAttribute(t,n),mu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fu,r.x),a.addScaledVector(pu,r.y),a.addScaledVector(mu,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Li.subVectors(t,e),ei.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),hu.subVectors(t,n);let l=lr.dot(hu),c=cr.dot(hu);if(l<=0&&c<=0)return e.copy(n);uu.subVectors(t,s);let h=lr.dot(uu),f=cr.dot(uu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(lr,a);du.subVectors(t,r);let m=lr.dot(du),d=cr.dot(du);if(d>=0&&m<=d)return e.copy(r);let x=m*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(cr,o);let p=h*d-m*f;if(p<=0&&f-h>=0&&m-d>=0)return h0.subVectors(r,s),o=(f-h)/(f-h+(m-d)),e.copy(s).addScaledVector(h0,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(aa),Ho.subVectors(this.max,aa),hr.subVectors(t.a,aa),ur.subVectors(t.b,aa),dr.subVectors(t.c,aa),!gu(Lx,hr,ur,dr,Ho)))return!1;Zi.subVectors(ur,hr),Ki.subVectors(dr,ur),Cs.subVectors(hr,dr);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-Cs.z,Cs.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,Cs.z,0,-Cs.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-Cs.y,Cs.x,0];return gu(e,hr,ur,dr,Ho)?(Vo.crossVectors(Zi,Ki),e=[Vo.x,Vo.y,Vo.z],gu(e,hr,ur,dr,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Bo=new si,hr=new V,ur=new V,dr=new V,Zi=new V,Ki=new V,Cs=new V,aa=new V,Ho=new V,Vo=new V,Ps=new V,Lx=[1,0,0,0,1,0,0,0,1];function gu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new V,Go=new kt,Dx=0,Xe=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ep(t,this.array)}};var Ns=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nx=new si,oa=new V,xu=new V,ri=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(xu)),this.expandByPoint(oa.copy(t.center).sub(xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fx=0,Wn=new Kt,vu=new Ze,fr=new V,Un=new si,la=new si,pi=new V,Wo=new V,Xo=new V,be=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vx(t)?Fs:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Un.min),Xo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Un.min,la.min),Xo.addVectors(Un.max,la.max),Un.expandByPoint(Wo),Un.expandByPoint(Xo)):(Un.expandByPoint(la.min),Un.expandByPoint(la.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),pi.add(fr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new V,l[E]=new V;let h=new V,f=new V,u=new V,m=new kt,d=new kt,x=new kt,p=new V,g=new V;function v(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,E),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),f.sub(h),u.sub(h),d.sub(m),x.sub(m);let R=1/(d.x*x.y-x.x*d.y);isFinite(R)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(R),o[E].add(p),o[T].add(p),o[A].add(p),l[E].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let A=M[E],R=A.start,C=A.count;for(let N=R,L=Math.min(t.count,R+C);N<L;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new V,w=new V,b=new V,_=new V;function S(E){b.fromBufferAttribute(s,E),_.copy(b);let T=o[E];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,T);let R=w.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,T=n.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new Xe(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=u0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=u0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function u0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new V,En=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ep(t,this.data.array)}},_u=new V,Ux=new V,kx=new oe,ii=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_u.subVectors(n,e).cross(Ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kx.getNormalMatrix(t),s=this.coplanarPoint(_u).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zx=0,_i=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Xu,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new V,yu=new V,qo=new V,$o=new V,Er=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yu.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(yu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=$o.dot(this.direction),l=-$o.dot(qo),c=$o.lengthSq(),h=Math.abs(1-a*a),f,u,m,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yu).addScaledVector(qo,u),m}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,d=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,E,T,A,R,C,N,L,F,P,D;if(y>=w&&y>=b?(E=l,R=f,L=d,D=g,l>=0?(_=c,S=h,T=u,A=m,C=x,N=p,F=v,P=M):(_=h,S=c,T=m,A=u,C=p,N=x,F=M,P=v)):w>=b?(E=c,R=u,L=x,D=v,c>=0?(_=h,S=l,T=m,A=f,C=p,N=d,F=M,P=g):(_=l,S=h,T=f,A=m,C=d,N=p,F=g,P=M)):(E=h,R=m,L=p,D=M,h>=0?(_=l,S=c,T=f,A=u,C=d,N=x,F=g,P=v):(_=c,S=l,T=u,A=f,C=x,N=d,F=v,P=g)),E===0)return null;let k=_/E,O=S/E,W=1/E,q=T-k*R,X=A-O*R,H=C-k*L,Y=N-O*L,rt=F-k*D,dt=P-O*D,ct=rt*Y-dt*H,vt=q*dt-X*rt,Pt=H*X-Y*q;if(s){if(ct<0||vt<0||Pt<0)return null}else if((ct<0||vt<0||Pt<0)&&(ct>0||vt>0||Pt>0))return null;let ht=ct+vt+Pt;if(ht===0)return null;let xt=W*(ct*R+vt*L+Pt*D);return(ht>0?xt<0:xt>0)?null:this.at(xt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},d0=new Kt,Is=new Er,Yo=new ri,f0=new V,Zo=new V,Ko=new V,Jo=new V,p0=new V,m0=new V,g0=new V,jo=new kt,Qo=new kt,tl=new kt,bu=new se,el=new se,x0=new V,nl=new V,me=class extends Ze{constructor(t=new be,e=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(bu.fromBufferAttribute(a[c],e),o?el.addScaledVector(bu,f):el.addScaledVector(bu.sub(n),f))}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Yo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Yo,f0)===null||Is.origin.distanceToSquared(f0)>(t.far-t.near)**2))&&(d0.copy(r).invert(),Is.copy(t.ray).applyMatrix4(d0),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,w=M;y<w;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=il(this,g,t,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=il(this,a,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=a[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,w=M;y<w;y+=3){let b=y,_=y+1,S=y+2;s=il(this,g,t,n,c,h,f,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=p,M=p+1,y=p+2;s=il(this,a,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ox(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zo),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,Jo);let h=Ox(i,t,e,n,Zo,Ko,Jo,x0);if(h){let f=new V;Ea.getBarycoord(x0,Zo,Ko,Jo,f),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,tl),h.uv=new kt().addScaledVector(jo,f.x).addScaledVector(Qo,f.y).addScaledVector(tl,f.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,tl),h.uv1=new kt().addScaledVector(jo,f.x).addScaledVector(Qo,f.y).addScaledVector(tl,f.z)),a&&(i.getVertexAttribute("normal",o,p0),i.getVertexAttribute("normal",l,m0),i.getVertexAttribute("normal",c,g0),h.normal=new V().addScaledVector(p0,f.x).addScaledVector(m0,f.y).addScaledVector(g0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Ea.getNormal(Zo,Ko,Jo,u.normal),h.face=u,h.barycoord=f}return h}var ca=new se,v0=new se,_0=new se,y0=new se,ha=new se,sl=new V,Mu=new ri,b0=new Kt,wu=new Er,Ta=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sl),this.boundingSphere.expandByPoint(sl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(s),t.ray.intersectsSphere(Mu)!==!1&&(b0.copy(s).invert(),wu.copy(t.ray).applyMatrix4(b0),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ha.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ha),n.x=ha.x,n.y=ha.y,n.z=ha.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;v0.fromBufferAttribute(s.attributes.skinIndex,t),_0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ca.copy(e),e.set(0,0,0,0)):(ca.set(e.x,e.y,e.z,1),e.set(0,0,0)),ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_0.getComponent(r);if(a!==0){let o=v0.getComponent(r);y0.copy(ca).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(y0,a)}}return e.isVector4&&(e.w=ca.w),e.applyMatrix4(this.bindMatrixInverse)}},Pl=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,h=Ee,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},M0=new Kt,Bx=new Kt,Aa=class i{constructor(t=[],e=[]){this.uuid=Hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Bx;M0.multiplyMatrices(o,e[r]),M0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new mn(e,t,t,Qe,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ie("Skeleton: No bone found with UUID:",r),a=new Pl),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Tn=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Kt,w0=new Kt,rl=[],S0=new si,Hx=new Kt,ua=new me,da=new ri,gn=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),S0.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(S0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),da.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),w0.multiplyMatrices(n,pr),ua.matrixWorld=w0,ua.raycast(t,rl);for(let a=0,o=rl.length;a<o;a++){let l=rl[a];l.instanceId=r,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,os,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ri,Vx=new kt(.5,.5),al=new V,ts=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],x=r[9],p=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,g-d,w-v).normalize(),s[1].setComponents(c+a,m+h,g+d,w+v).normalize(),s[2].setComponents(c+o,m+f,g+x,w+M).normalize(),s[3].setComponents(c-o,m-f,g-x,w-M).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,m-u,g-p,w-y).normalize();else if(s[4].setComponents(c-l,m-u,g-p,w-y).normalize(),e===Xn)s[5].setComponents(c+l,m+u,g+p,w+y).normalize();else if(e===br)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=Vx.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},E0=new Kt,Il=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];E0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(E0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Tr=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new V,Dl=new V,T0=new Kt,fa=new Er,ol=new ri,Su=new V,A0=new V,Nl=class extends Ze{constructor(t=new be,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new te(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;T0.copy(s).invert(),fa.copy(t.ray).applyMatrix4(T0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=m,p=d-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),M=ll(this,t,fa,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(d-1),p=h.getX(m),g=ll(this,t,fa,l,x,p,d-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=m,p=d-1;x<p;x+=c){let g=ll(this,t,fa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ll(this,t,fa,l,d-1,m,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ll(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),e.distanceSqToSegment(Ll,Dl,Su,A0)>n)return;Su.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Su);if(!(c<t.near||c>t.far))return{distance:c,point:A0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var R0=new V,C0=new V,Ra=class extends Nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)R0.fromBufferAttribute(e,s),C0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+R0.distanceTo(C0);t.setAttribute("lineDistance",new te(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends Rn{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ki=class extends Rn{constructor(t,e,n=ai,s,r,a,o=Ee,l=Ee,c,h=xi,f=1){if(h!==xi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends ki{constructor(t,e=ai,n=Bi,s,r,a=Ee,o=Ee,l,c=xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function d(x,p,g,v,M,y,w,b,_,S,E){let T=y/_,A=w/S,R=y/2,C=w/2,N=b/2,L=_+1,F=S+1,P=0,D=0,k=new V;for(let O=0;O<F;O++){let W=O*A-C;for(let q=0;q<L;q++){let X=q*T-R;k[x]=X*v,k[p]=W*M,k[g]=N,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=b>0?1:-1,h.push(k.x,k.y,k.z),f.push(q/_),f.push(1-O/S),P+=1}}for(let O=0;O<S;O++)for(let W=0;W<_;W++){let q=u+W+L*O,X=u+W+L*(O+1),H=u+(W+1)+L*(O+1),Y=u+(W+1)+L*O;l.push(q,X,Y),l.push(X,H,Y),D+=6}o.addGroup(m,D,E),m+=D,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fl=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],d=0,x=[],p=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(m,2));function v(){let y=new V,w=new V,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let E=[],T=S/r,A=T*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,N=C*l+o,L=Math.sin(N),F=Math.cos(N);w.x=A*L,w.y=-T*n+p,w.z=A*F,f.push(w.x,w.y,w.z),y.set(L,_,F).normalize(),u.push(y.x,y.y,y.z),m.push(C,1-T),E.push(d++)}x.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let T=x[E][S],A=x[E+1][S],R=x[E+1][S+1],C=x[E][S+1];(t>0||E!==0)&&(h.push(T,A,C),b+=3),(e>0||E!==r-1)&&(h.push(A,R,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=d,b=new kt,_=new V,S=0,E=y===!0?t:e,T=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),d++;let A=d;for(let R=0;R<=s;R++){let N=R/s*l+o,L=Math.cos(N),F=Math.sin(N);_.x=E*F,_.y=p*T,_.z=E*L,f.push(_.x,_.y,_.z),u.push(0,T,0),b.x=L*.5+.5,b.y=F*.5*T+.5,m.push(b.x,b.y),d++}for(let R=0;R<s;R++){let C=w+R,N=A+R;y===!0?h.push(N,N+1,C):h.push(N+1,N,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends Fl{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new V,y=new V,w=new V;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],y),m(e[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let E=v.clone().lerp(y,S/b),T=M.clone().lerp(y,S/b),A=b-S;for(let R=0;R<=A;R++)R===0&&S===b?_[S][R]=E:_[S][R]=E.clone().lerp(T,R/A)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let T=Math.floor(E/2);E%2===0?(u(_[S][T+1]),u(_[S+1][T]),u(_[S][T])):(u(_[S][T+1]),u(_[S+1][T+1]),u(_[S+1][T]))}}function c(v){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}d(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],b=Math.max(M,y,w),_=Math.min(M,y,w);b>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function d(){let v=new V,M=new V,y=new V,w=new V,b=new kt,_=new kt,S=new kt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(v).add(M).add(y).divideScalar(3);let A=p(w);x(b,T+0,v,A),x(_,T+2,M,A),x(S,T+4,y,A)}}function x(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new Kt;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(pe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,d))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],m*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Rr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var P0=new V,I0=new V,Eu=new ud,Tu=new ud,Au=new ud,Cr=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(I0.subVectors(s[0],s[1]).add(s[0]),c=I0);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(P0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=P0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),p<1e-4&&(p=x),Eu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,x,p),Tu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,x,p),Au.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,x,p)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Tu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Au.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Eu.calc(l),Tu.calc(l),Au.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function L0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gx(i,t){let e=1-i;return e*e*t}function Wx(i,t){return 2*(1-i)*i*t}function Xx(i,t){return i*i*t}function ma(i,t,e,n){return Gx(i,t)+Wx(i,e)+Xx(i,n)}function qx(i,t){let e=1-i;return e*e*e*t}function $x(i,t){let e=1-i;return 3*e*e*i*t}function Yx(i,t){return 3*(1-i)*i*i*t}function Zx(i,t){return i*i*i*t}function ga(i,t,e,n,s){return qx(i,t)+$x(i,e)+Yx(i,n)+Zx(i,s)}var Na=class extends kn{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends kn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y),ga(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends kn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends kn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends kn{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends kn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y),ma(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(L0(o,l.x,c.x,h.x,f.x),L0(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},D0=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Cr,CubicBezierCurve:Na,CubicBezierCurve3:kl,EllipseCurve:Rr,LineCurve:Fa,LineCurve3:zl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Ol,SplineCurve:ka}),Bl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new D0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new D0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},za=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Na(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Rr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class extends za{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new za().fromJSON(s))}return this}};function Kx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ap(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=e1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let m=i[u],d=i[u+1];m<o&&(o=m),d<l&&(l=d),m>h&&(h=m),d>f&&(f=d)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Oa(r,a,e,o,l,c,0),a}function Ap(i,t,e,n,s){let r;if(s===d1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=N0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=N0(a/n|0,i[a],i[a+1],r);return r&&Ir(r,r.next)&&(Ha(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||ke(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&a1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jx(i,n,s,r):Jx(i)){t.push(l.i,i.i,c.i),Ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qx(Us(i),t),Oa(i,t,e,n,s,r,2)):a===2&&t1(i,t,e,n,s,r):Oa(Us(i),t,e,n,s,r,1);break}}}function Jx(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=m&&pa(s,o,r,l,a,c,d.x,d.y)&&ke(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function jx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,m=Math.min(o,l,c),d=Math.min(h,f,u),x=Math.max(o,l,c),p=Math.max(h,f,u),g=Nu(m,d,t,e,n),v=Nu(x,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=d&&M.y<=p&&M!==s&&M!==a&&pa(o,h,l,f,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=x&&y.y>=d&&y.y<=p&&y!==s&&y!==a&&pa(o,h,l,f,c,u,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=d&&M.y<=p&&M!==s&&M!==a&&pa(o,h,l,f,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=d&&y.y<=p&&y!==s&&y!==a&&pa(o,h,l,f,c,u,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ir(n,s)&&Cp(n,e,e.next,s)&&Ba(n,s)&&Ba(s,n)&&(t.push(n.i,e.i,s.i),Ha(e),Ha(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function t1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c1(a,o)){let l=Pp(a,o);a=Us(a,a.next),l=Us(l,l.next),Oa(a,t,e,n,s,r,0),Oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function e1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ap(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(l1(c))}s.sort(n1);for(let r=0;r<s.length;r++)e=i1(s[r],e);return e}function n1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function i1(i,t){let e=s1(i,t);if(!e)return t;let n=Pp(e,i);return Us(n,n.next),Us(e,e.next)}function s1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ir(i,e))return e;do{if(Ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ba(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&r1(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function r1(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function a1(i,t,e,n){let s=i;do s.z===0&&(s.z=Nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o1(s)}function o1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function l1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rp(i,t,e,n,s,r,a,o)}function c1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!h1(i,t)&&(Ba(i,t)&&Ba(t,i)&&u1(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Ir(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ir(i,t){return i.x===t.x&&i.y===t.y}function Cp(i,t,e,n){let s=hl(ke(i,t,e)),r=hl(ke(i,t,n)),a=hl(ke(e,n,i)),o=hl(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&cl(i,e,t)||r===0&&cl(i,n,t)||a===0&&cl(e,i,n)||o===0&&cl(e,t,n))}function cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hl(i){return i>0?1:i<0?-1:0}function h1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ba(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function u1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function N0(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uu=class{static triangulate(t,e,n=2){return Kx(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];F0(t),U0(n,t);let a=t.length;e.forEach(F0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,U0(n,e[l]);let o=Uu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function F0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function U0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ks=class i extends Da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Va=class i extends Da{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},yi=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],d=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let y=M*f-r;d.push(y,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;m.push(M,y,b),m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ga=class i extends be{constructor(t=new Pr([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,d=u.holes;qn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=d.length;p<g;p++){let v=d[p];qn.isClockWise(v)===!0&&(d[p]=v.reverse())}let x=qn.triangulateShape(m,d);for(let p=0,g=d.length;p<g;p++){let v=d[p];m=m.concat(v)}for(let p=0,g=m.length;p<g;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],M=v[0]+f,y=v[1]+f,w=v[2]+f;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return f1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function f1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wa=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,m=[],d=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;f.x=-b*Math.cos(T),f.y=w,f.z=b*Math.sin(T),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(E+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(k0(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(k0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function k0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Ip={clone:Vs,merge:xn},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=p1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zs=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,o=2*e-n;break;case Du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:a=t,l=2*n-e;break;case Du:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,g=-u*p+2*u*x-u*d,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*d+1,M=(-1-m)*p+(1.5+m)*x+.5*d,y=m*p-m*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[f+w];return r}},Gl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Wl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*d;return r}let u=o*2,m=t-1;for(let d=0;d!==o;++d){let x=a[c+d],p=a[l+d],g=m*u+d*2,v=f[g],M=f[g+1],y=t*u+d*2,w=h[y],b=h[y+1],_=v1(n,e,v,w,s);r[d]=Lp(_,x,M,b,p)}return r}};function Lp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function x1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function v1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=x1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(O0(this.settings.inTangents,t),O0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function z0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function O0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Sl;var is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=xa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var $l=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="number";var Yl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=xa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dp=new Kl,Jl=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$a=class extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ru=new Kt,B0=new V,H0=new V,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;B0.setFromMatrixPosition(t.matrixWorld),e.position.copy(B0),H0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(H0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new V,fl=new Ve,mi=new V,Ya=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,fl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(dl,fl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new V,V0=new kt,G0=new kt,wn=class extends Ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,V0,G0),e.subVectors(G0,V0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Os=class extends Ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends jl{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var On=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ka=class extends Qi{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var gr=-90,xr=1,Dr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new wn(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new wn(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new wn(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new wn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new wn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ql=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fd="\\[\\]\\.:\\/",_1=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",y1="[^"+fd.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",pd),M1=/(WCOD+)?/.source.replace("WCOD",y1),w1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),E1=new RegExp("^"+b1+M1+w1+S1+"$"),T1=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],zu=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=E1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(n)||pl.includes(e.objectIndex)||pl.includes(s)||pl.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=zu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z2=new Float32Array(1);var Ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function md(i,t,e,n){let s=A1(n);switch(e){case sd:return i*t;case os:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case rd:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case ao:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A1(i){switch(i){case Ge:case td:return{byteLength:1,components:1};case Ur:case ed:case Bn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case ai:case ic:case Pn:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function em(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function C1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let d=1;d<u.length;d++){let x=u[m],p=u[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,u[m]=p)}u.length=m+1;for(let d=0,x=u.length;d<x;d++){let p=u[d];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
#endif`,O1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ov=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bv=`#ifdef USE_ANISOTROPY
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
#endif`,Mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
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
#endif`,Av=`uniform sampler2D dfgLUT;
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
}`,Rv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ov=`#if defined( USE_POINTS_UV )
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
#endif`,Bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform float backgroundBlurriness;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:L1,alphamap_pars_fragment:D1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:U1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:O1,begin_vertex:B1,beginnormal_vertex:H1,bsdfs:V1,iridescence_fragment:G1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:Y1,color_fragment:Z1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:j1,common:Q1,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:av,envmap_fragment:ov,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:bv,envmap_vertex:uv,fog_vertex:dv,fog_pars_vertex:fv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:_v,lights_pars_begin:yv,lights_toon_fragment:Mv,lights_toon_pars_fragment:wv,lights_phong_fragment:Sv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Tv,lights_physical_pars_fragment:Av,lights_fragment_begin:Rv,lights_fragment_maps:Cv,lights_fragment_end:Pv,lightprobes_pars_fragment:Iv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Fv,map_fragment:Uv,map_pars_fragment:kv,map_particle_fragment:zv,map_particle_pars_fragment:Ov,metalnessmap_fragment:Bv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Vv,morphcolor_vertex:Gv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:$v,normal_fragment_maps:Yv,normal_pars_fragment:Zv,normal_pars_vertex:Kv,normal_vertex:Jv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:e_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:d_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:v_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:b_,tonemapping_pars_fragment:M_,transmission_fragment:w_,transmission_pars_fragment:S_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:F_,depth_frag:U_,distance_vert:k_,distance_frag:z_,equirect_vert:O_,equirect_frag:B_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:$_,meshmatcap_frag:Y_,meshnormal_vert:Z_,meshnormal_frag:K_,meshphong_vert:J_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},uo=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:zi});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Le),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new me(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(i,t,e){return new uo(i,{minFilter:Cn,generateMipmaps:t,type:Bn,colorSpace:va,depthBuffer:e})}function Or(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:ln,blending:zi,depthTest:!1,depthWrite:!1})}function Np(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fp(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cy=256,Up=256,hy=512,vd=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oc(6/r),16),cy),o=Math.min(2*a,Up),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wc(a,!1,!1),n.texture.minFilter=Le);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Up),hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uy(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Si={basic:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:xn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:xn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:xn([Gt.points,Gt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:xn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:xn([Gt.common,Gt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:xn([Gt.sprite,Gt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:xn([Gt.common,Gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:xn([Gt.lights,Gt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Si.physical={uniforms:xn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Hc={r:0,b:0,g:0},dy=new Kt,nm=new oe;nm.set(-1,0,0,0,1,0,0,0,1);function fy(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,d=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Bi||_===as||_===to||_===eo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,_=m.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new vd(i)),_.renderTarget=d.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let b=!1,_=x(w);_===null?M(a,o):_&&_.isColor&&(M(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new me(new Ar(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Vs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nm),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new yi(2,2),new Ne({name:"BackgroundMaterial",uniforms:Vs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Hc,dd(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:y}}function py(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,R,C,N,L){let F=!1,P=f(A,N,C,R);r!==P&&(r=P,c(r.object)),F=m(A,N,C,L),F&&d(A,N,C,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(A,R,C,N),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,R,C,N){let L=N.wireframe===!0,F=n[R.id];F===void 0&&(F={},n[R.id]=F);let P=A.isInstancedMesh===!0?A.id:0,D=F[P];D===void 0&&(D={},F[P]=D);let k=D[C.id];k===void 0&&(k={},D[C.id]=k);let O=k[L];return O===void 0&&(O=u(l()),k[L]=O),O}function u(A){let R=[],C=[],N=[];for(let L=0;L<e;L++)R[L]=0,C[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:N,object:A,attributes:{},index:null}}function m(A,R,C,N){let L=r.attributes,F=R.attributes,P=0,D=C.getAttributes();for(let k in D)if(D[k].location>=0){let W=L[k],q=F[k];if(q===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;P++}return r.attributesNum!==P||r.index!==N}function d(A,R,C,N){let L={},F=R.attributes,P=0,D=C.getAttributes();for(let k in D)if(D[k].location>=0){let W=F[k];W===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(W=A.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),L[k]=q,P++}r.attributes=L,r.attributesNum=P,r.index=N}function x(){let A=r.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function p(A){g(A,0)}function g(A,R){let C=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;C[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),L[A]!==R&&(i.vertexAttribDivisor(A,R),L[A]=R)}function v(){let A=r.newAttributes,R=r.enabledAttributes;for(let C=0,N=R.length;C<N;C++)R[C]!==A[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(A,R,C,N,L,F,P){P===!0?i.vertexAttribIPointer(A,R,C,L,F):i.vertexAttribPointer(A,R,C,N,L,F)}function y(A,R,C,N){x();let L=N.attributes,F=C.getAttributes(),P=R.defaultAttributeValues;for(let D in F){let k=F[D];if(k.location>=0){let O=L[D];if(O===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let W=O.normalized,q=O.itemSize,X=t.get(O);if(X===void 0)continue;let H=X.buffer,Y=X.type,rt=X.bytesPerElement,dt=Y===i.INT||Y===i.UNSIGNED_INT||O.gpuType===ic;if(O.isInterleavedBufferAttribute){let ct=O.data,vt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Pt=O.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)g(k.location+ht,ct.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ht=0;ht<k.locationSize;ht++)M(k.location+ht,q/k.locationSize,Y,W,vt*rt,(Pt+q/k.locationSize*ht)*rt,dt)}else{if(O.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct,O.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ct=0;ct<k.locationSize;ct++)M(k.location+ct,q/k.locationSize,Y,W,q*rt,q/k.locationSize*ct*rt,dt)}}else if(P!==void 0){let W=P[D];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(k.location,W);break;case 3:i.vertexAttrib3fv(k.location,W);break;case 4:i.vertexAttrib4fv(k.location,W);break;default:i.vertexAttrib1fv(k.location,W)}}}}v()}function w(){E();for(let A in n){let R=n[A];for(let C in R){let N=R[C];for(let L in N){let F=N[L];for(let P in F)h(F[P].object),delete F[P];delete N[L]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let C in R){let N=R[C];for(let L in N){let F=N[L];for(let P in F)h(F[P].object),delete F[P];delete N[L]}}delete n[A.id]}function _(A){for(let R in n){let C=n[R];for(let N in C){let L=C[N];if(L[A.id]===void 0)continue;let F=L[A.id];for(let P in F)h(F[P].object),delete F[P];delete L[A.id]}}}function S(A){for(let R in n){let C=n[R],N=A.isInstancedMesh===!0?A.id:0,L=C[N];if(L!==void 0){for(let F in L){let P=L[F];for(let D in P)h(P[D].object),delete P[D];delete L[F]}delete C[N],Object.keys(C).length===0&&delete n[R]}}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function my(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Qe&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ge&&_!==Pn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function xy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(d,u,M,m);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,d!==!0||p===null){let g=m+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==x;++M,y+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var kp=256,vy=3,_y=20,im=256,sm=16,yy=3,by=new V,My=new Xt,Xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=by}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(My));let p=new Dr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kp,Oc(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===as?this._setSize(t.image.length===0?kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-vy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wy(),this._integrationMaterial=Sy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(im*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ey());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function wy(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${im}u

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
	`)}function Sy(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`)}function Ey(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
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
	`)}function Ty(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===to||m===eo)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new uo(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===to||m===eo,x=m===Bi||m===as;if(d||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Xc(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Xc(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===to?u.mapping=Bi:m===eo&&(u.mapping=as),u}function l(u){let m=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ay(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ry(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,M=p.count>=65535?Fs:Ns,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,E=0;S<v;S+=3){let T=_[S+0],A=_[S+1],R=_[S+2];w[E++]=T,w[E++]=A,w[E++]=A,w[E++]=R,w[E++]=R,w[E++]=T}}else{g=p.version;for(let _=0,S=0;_<v;_+=3){let E=_+0,T=_+1,A=_+2;w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=A,w[S++]=A,w[S++]=E}}y.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function u(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Cy(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Py(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Iy(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let E=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;m===!0&&(M=1),d===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*f),_=new Ma(b,y,w,f);_.type=Pn,_.needsUpdate=!0;let S=M*4;for(let T=0;T<f;T++){let A=p[T],R=g[T],C=v[T],N=y*w*4*T;for(let L=0;L<A.count;L++){let F=L*S;m===!0&&(s.fromBufferAttribute(A,L),b[N+F+0]=s.x,b[N+F+1]=s.y,b[N+F+2]=s.z,b[N+F+3]=0),d===!0&&(s.fromBufferAttribute(R,L),b[N+F+4]=s.x,b[N+F+5]=s.y,b[N+F+6]=s.z,b[N+F+7]=0),x===!0&&(s.fromBufferAttribute(C,L),b[N+F+8]=s.x,b[N+F+9]=s.y,b[N+F+10]=s.z,b[N+F+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new kt(y,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ly(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dy={[qu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function Ny(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new zs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,f),m=new Os(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=a.width,S=a.height;M.length>0&&o===null&&(o=new Sn(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ki(_,S),r===!0&&(c.format=Mi,c.type=Hs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let A=M[T];A.setSize&&A.setSize(_,S),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===bi&&M.length===0)return!1;if(v=_,_!==null){let S=_.width,E=_.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let E=a,T=o;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(b,T,E,S),R.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(d!==b.outputColorSpace||x!==b.toneMapping){d=b.outputColorSpace,x=b.toneMapping,f.defines={},xe.getTransfer(d)===we&&(f.defines.SRGB_TRANSFER="");let A=Dy[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var rm=new Rn,am=new ki(1,1),om=new Pa(1),lm=new Ma,cm=new Rl,hm=new Ca,zp=[],Op=[],Bp=new Float32Array(16),Hp=new Float32Array(9),Vp=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $c(i,t){let e=Op[t];e===void 0&&(e=new Int32Array(t),Op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Vp.set(n),i.uniformMatrix2fv(this.addr,!1,Vp),en(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Hp.set(n),i.uniformMatrix3fv(this.addr,!1,Hp),en(e,n)}}function Hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),en(e,n)}}function Vy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=cd,i.needsUpdate=!0),i}function Ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(am):r=rm,e.setTexture2D(t||r,s)}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cm,s)}function jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(om):r=hm,e.setTextureCube(t||r,s)}function Qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lm,s)}function tb(i){switch(i){case 5126:return Fy;case 35664:return Uy;case 35665:return ky;case 35666:return zy;case 35674:return Oy;case 35675:return By;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return $y;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function eb(i,t){i.uniform1fv(this.addr,t)}function nb(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function ib(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function sb(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function rb(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ab(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ob(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lb(i,t){i.uniform1iv(this.addr,t)}function cb(i,t){i.uniform2iv(this.addr,t)}function hb(i,t){i.uniform3iv(this.addr,t)}function ub(i,t){i.uniform4iv(this.addr,t)}function db(i,t){i.uniform1uiv(this.addr,t)}function fb(i,t){i.uniform2uiv(this.addr,t)}function pb(i,t){i.uniform3uiv(this.addr,t)}function mb(i,t){i.uniform4uiv(this.addr,t)}function gb(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(am):a=rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xb(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cm,r[a])}function vb(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(om):a=hm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _b(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lm,r[a])}function yb(i){switch(i){case 5126:return eb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}var _d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tb(e.type)}},yd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yb(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function Gp(i,t){i.seq.push(t),i.map[t.id]=t}function bb(i,t,e){let n=i.name,s=n.length;for(gd.lastIndex=0;;){let r=gd.exec(n),a=gd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(e,c===void 0?new _d(o,i,t):new yd(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new bd(o),Gp(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mb=37297,wb=0;function Sb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xp=new oe;function Eb(i){xe._getMatrix(Xp,xe.workingColorSpace,i);let t=`mat3( ${Xp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sb(i.getShaderSource(t),o)}else return r}function Tb(i,t){let e=Eb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ab={[qu]:"Linear",[$u]:"Reinhard",[Yu]:"Cineon",[Qa]:"ACESFilmic",[Ku]:"AgX",[Ju]:"Neutral",[Zu]:"Custom"};function Rb(i,t){let e=Ab[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new V;function Cb(){xe.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Ib(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ho(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(Db,Nb)}function Nb(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Md(e)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(i){return i.replace(Fb,Ub)}function Ub(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kb={[Bs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function zb(i){return kb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ob={[as]:"ENVMAP_MODE_REFRACTION"};function Bb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ob[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hb={[ec]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function Vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hb[i.combine]||"ENVMAP_BLENDING_NONE"}function Gb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bb(e),f=Vb(e),u=Pb(e),m=Ib(r),d=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ho).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(x=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?ue.tonemapping_pars_fragment:"",e.toneMapping!==bi?Rb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Tb("linearToOutputTexel",e.outputColorSpace),Cb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),a=Md(a),a=$p(a,e),a=Yp(a,e),o=Md(o),o=$p(o,e),o=Yp(o,e),a=Zp(a),o=Zp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===kr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+a,M=g+p+o,y=Wp(s,s.VERTEX_SHADER,v),w=Wp(s,s.FRAGMENT_SHADER,M);s.attachShader(d,y),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",R=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(w)||"",N=A.trim(),L=R.trim(),F=C.trim(),P=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,w);else{let k=qp(s,y,"vertex"),O=qp(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+k+`
`+O)}else N!==""?ie("WebGLProgram: Program Info Log:",N):(L===""||F==="")&&(D=!1);D&&(T.diagnostics={runnable:P,programLog:N,vertexShader:{log:L,prefix:x},fragmentShader:{log:F,prefix:p}})}s.deleteShader(y),s.deleteShader(w),_=new zr(s,d),S=Lb(s,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(d,Mb)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wb++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=w,this}var Wb=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sd(t),e.set(t,n)),n}},Sd=class{constructor(t){this.id=Wb++,this.code=t,this.usedTimes=0}};function Xb(i){return i===ls||i===ao||i===oo}function qb(i,t,e,n,s,r){let a=new wa,o=new wd,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,S,E,T,A,R){let C=T.fog,N=A.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=t.get(_.envMap||L,F),D=u[_.type],k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,W=O!==void 0?O.length:0,q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let X,H,Y,rt;if(D){let Ht=Si[D];X=Ht.vertexShader,H=Ht.fragmentShader}else{X=_.vertexShader,H=_.fragmentShader;let Ht=o.getVertexShaderStage(_),he=o.getFragmentShaderStage(_);o.update(_,Ht,he),Y=Ht.id,rt=he.id}let dt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),vt=A.isInstancedMesh===!0,Pt=A.isBatchedMesh===!0,ht=!!_.map,xt=!!_.matcap,It=!!P,Tt=It&&P.isPMREMTexture===!0,zt=!!_.aoMap,Dt=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,qt=!!_.normalMap,j=!!_.displacementMap,bt=!!_.emissiveMap,at=!!_.metalnessMap,_t=!!_.roughnessMap,pt=_.anisotropy>0,B=_.clearcoat>0,$=_.diffuseRoughness>0,et=_.dispersion>0,Q=_.retroreflectivity>0,tt=_.iridescence>0,Et=_.sheen>0,St=_.transmission>0,At=pt&&!!_.anisotropyMap,z=B&&!!_.clearcoatMap,I=B&&!!_.clearcoatNormalMap,Z=B&&!!_.clearcoatRoughnessMap,nt=$&&!!_.diffuseRoughnessMap,lt=tt&&!!_.iridescenceMap,yt=tt&&!!_.iridescenceThicknessMap,Mt=Et&&!!_.sheenColorMap,st=Et&&!!_.sheenRoughnessMap,it=!!_.specularMap,wt=!!_.specularColorMap,Ut=!!_.specularIntensityMap,G=St&&!!_.transmissionMap,ft=St&&!!_.thicknessMap,Rt=!!_.gradientMap,Lt=!!_.alphaMap,Nt=_.alphaTest>0,Ft=!!_.alphaHash,ee=!!_.extensions,Ct=bi;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let ce=Tt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,jt={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:H,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Pt,batchingColor:Pt&&A._colorsTexture!==null,instancing:vt,instancingColor:vt&&A.instanceColor!==null,instancingMorph:vt&&A.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:xt,envMap:It,envMapMode:It&&P.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?ce.length-1:null,envMapSize:Tt?ce[0].width:null,aoMap:zt,lightMap:Dt,bumpMap:Vt,normalMap:qt,displacementMap:j,emissiveMap:bt,normalMapObjectSpace:qt&&_.normalMapType===fp,normalMapTangentSpace:qt&&_.normalMapType===lo,packedNormalMap:qt&&_.normalMapType===lo&&Xb(_.normalMap.format),metalnessMap:at,roughnessMap:_t,anisotropy:pt,anisotropyMap:At,clearcoat:B,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:Z,diffuseRoughness:$,diffuseRoughnessMap:nt,dispersion:et,retroreflection:Q,iridescence:tt,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:Et,sheenColorMap:Mt,sheenRoughnessMap:st,specularMap:it,specularColorMap:wt,specularIntensityMap:Ut,transmission:St,transmissionMap:G,thicknessMap:ft,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Nt,alphaHash:Ft,combine:_.combine,mapUv:ht&&m(_.map.channel),aoMapUv:zt&&m(_.aoMap.channel),lightMapUv:Dt&&m(_.lightMap.channel),bumpMapUv:Vt&&m(_.bumpMap.channel),normalMapUv:qt&&m(_.normalMap.channel),displacementMapUv:j&&m(_.displacementMap.channel),emissiveMapUv:bt&&m(_.emissiveMap.channel),metalnessMapUv:at&&m(_.metalnessMap.channel),roughnessMapUv:_t&&m(_.roughnessMap.channel),anisotropyMapUv:At&&m(_.anisotropyMap.channel),clearcoatMapUv:z&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(_.sheenRoughnessMap.channel),specularMapUv:it&&m(_.specularMap.channel),specularColorMapUv:wt&&m(_.specularColorMap.channel),specularIntensityMapUv:Ut&&m(_.specularIntensityMap.channel),transmissionMapUv:G&&m(_.transmissionMap.channel),thicknessMapUv:ft&&m(_.thicknessMap.channel),alphaMapUv:Lt&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(qt||pt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(ht||Lt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:bt&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ve,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=u[_.type],E;if(S){let T=Si[S];E=Ip.clone(T.uniforms)}else E=_.uniforms;return E}function M(_,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new Gb(i,S,_,s),c.push(E),h.set(S,E)),E}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function $b(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,d,x,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:d,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=d,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,m,d,x,p,g,v){v.reversedDepth===!0&&(p=-p);let M=o(u,m,d,x,p,g);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(u,m,d,x,p,g){let v=o(u,m,d,x,p,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||Yb),n.length>1&&n.sort(m||Jp),s.length>1&&s.sort(m||Jp)}function f(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Zb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jp,i.set(n,[a])):s>=r.length?(a=new jp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Jb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jb=0;function Qb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tM(i){let t=new Kb,e=Jb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Kt,a=new Kt;function o(c){let h=0,f=0,u=0,m=0,d=0,x=0,p=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=0,E=0;c.sort(Qb);for(let A=0,R=c.length;A<R;A++){let C=c[A],N=C.color,L=C.intensity,F=C.distance,P=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ls?P=C.shadow.map.texture:P=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*L,f+=N.g*L,u+=N.b*L;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[d]=O,n.sunShadowMap[d]=P;let W=k.getViewportCount();for(let q=0;q<W;q++)n.sunShadowMatrix[x+q]=k.getMatrix(q),n.sunShadowCascade[x+q]=k._cascadeData[q];x+=W,d++}n.sun[m]=D,m++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=D,p++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(N).multiplyScalar(L),D.distance=F,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;let k=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,k.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=k.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=P,_++}v++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(N).multiplyScalar(L),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(L),D.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[y]=D,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==d||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=d,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=S,n.version=jb++)}function l(c,h){let f=0,u=0,m=0,d=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Qp(i){let t=new tM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qp(i),t.set(s,[o])):r>=a.length?(o=new Qp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],tm=new Kt,co=new V,xd=new V;function aM(i,t,e){let n=new ts,s=new kt,r=new kt,a=new se,o=new Lr,l=new Hl,c={},h=e.maxTextureSize,f={[rs]:ln,[ln]:rs,[ve]:ve},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new be;d.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let g=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===q0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(zi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(L=>L.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,L=b.length;N<L;N++){let F=b[N],P=F.shadow;if(P===void 0){ie("WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let D=P.getFrameExtents();s.multiply(D),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,P.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=k,P.map===null||C===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Nr){if(F.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Sn(s.x,s.y,{format:ls,type:Bn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),P.map.texture.name=F.name+".shadowMap",P.map.depthTexture=new ki(s.x,s.y,Pn),P.map.depthTexture.name=F.name+".shadowMapDepth",P.map.depthTexture.format=xi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ee,P.map.depthTexture.magFilter=Ee}else F.isPointLight?(P.map=new uo(s.x),P.map.depthTexture=new Pa(s.x,ai)):(P.map=new Sn(s.x,s.y),P.map.depthTexture=new ki(s.x,s.y,ai)),P.map.depthTexture.name=F.name+".shadowMap",P.map.depthTexture.format=xi,this.type===Bs?(P.map.depthTexture.compareFunction=k?ld:od,P.map.depthTexture.minFilter=Le,P.map.depthTexture.magFilter=Le):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ee,P.map.depthTexture.magFilter=Ee);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let O=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();F.isPointLight!==!0&&P.updateMatrices(F,S);let W=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:S.layers;for(let q=0;q<O;q++){let X=P.getCamera(q);if(F.isPointLight){let H=P.camera,Y=P.matrix,rt=F.distance||H.far;rt!==H.far&&(H.far=rt,H.updateProjectionMatrix()),co.setFromMatrixPosition(F.matrixWorld),H.position.copy(co),xd.copy(H.position),xd.add(sM[q]),H.up.copy(rM[q]),H.lookAt(xd),H.updateMatrixWorld(),Y.makeTranslation(-co.x,-co.y,-co.z),tm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P._frustum.setFromProjectionMatrix(tm,H.coordinateSystem,H.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,q),i.clear();else{q===0&&(i.setRenderTarget(P.map),i.clear());let H=P.getViewport(q);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(a)}n=P.getFrustum(q),y(_,S,X,F,W,this.type)}P.isPointLightShadow!==!0&&this.type===Nr&&v(P,S),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,A)};function v(b,_){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:ls,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,m,x,null)}function M(b,_,S,E){let T=null,A=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=T.uuid,C=_.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let L=N[C];L===void 0&&(L=T.clone(),N[C]=L,_.addEventListener("dispose",w)),T=L}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Nr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=S}return T}function y(b,_,S,E,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Nr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let N=t.update(b),L=b.material;if(Array.isArray(L)){let F=N.groups;for(let P=0,D=F.length;P<D;P++){let k=F[P],O=L[k.materialIndex];if(O&&O.visible){let W=M(b,O,E,A);b.onBeforeShadow(i,b,_,S,N,W,k),i.renderBufferDirect(S,null,N,W,b,k),b.onAfterShadow(i,b,_,S,N,W,k)}}}else if(L.visible){let F=M(b,L,E,A);b.onBeforeShadow(i,b,_,S,N,F,null),i.renderBufferDirect(S,null,N,F,b,null),b.onAfterShadow(i,b,_,S,N,F,null)}}let C=b.children;for(let N=0,L=C.length;N<L;N++)y(C[N],_,S,E,T,A)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function oM(i,t){function e(){let G=!1,ft=new se,Rt=null,Lt=new se(0,0,0,0);return{setMask:function(Nt){Rt!==Nt&&!G&&(i.colorMask(Nt,Nt,Nt,Nt),Rt=Nt)},setLocked:function(Nt){G=Nt},setClear:function(Nt,Ft,ee,Ct,ce){ce===!0&&(Nt*=Ct,Ft*=Ct,ee*=Ct),ft.set(Nt,Ft,ee,Ct),Lt.equals(ft)===!1&&(i.clearColor(Nt,Ft,ee,Ct),Lt.copy(ft))},reset:function(){G=!1,Rt=null,Lt.set(-1,0,0,0)}}}function n(){let G=!1,ft=!1,Rt=null,Lt=null,Nt=null;return{setReversed:function(Ft){if(ft!==Ft){let ee=t.get("EXT_clip_control");Ft?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ft=Ft;let Ct=Nt;Nt=null,this.setClear(Ct)}},getReversed:function(){return ft},setTest:function(Ft){Ft?ct(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Ft){Rt!==Ft&&!G&&(i.depthMask(Ft),Rt=Ft)},setFunc:function(Ft){if(ft&&(Ft=wp[Ft]),Lt!==Ft){switch(Ft){case xl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Ft}},setLocked:function(Ft){G=Ft},setClear:function(Ft){Nt!==Ft&&(Nt=Ft,ft&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){G=!1,Rt=null,Lt=null,Nt=null,ft=!1}}}function s(){let G=!1,ft=null,Rt=null,Lt=null,Nt=null,Ft=null,ee=null,Ct=null,ce=null;return{setTest:function(jt){G||(jt?ct(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(jt){ft!==jt&&!G&&(i.stencilMask(jt),ft=jt)},setFunc:function(jt,Ht,he){(Rt!==jt||Lt!==Ht||Nt!==he)&&(i.stencilFunc(jt,Ht,he),Rt=jt,Lt=Ht,Nt=he)},setOp:function(jt,Ht,he){(Ft!==jt||ee!==Ht||Ct!==he)&&(i.stencilOp(jt,Ht,he),Ft=jt,ee=Ht,Ct=he)},setLocked:function(jt){G=jt},setClear:function(jt){ce!==jt&&(i.clearStencil(jt),ce=jt)},reset:function(){G=!1,ft=null,Rt=null,Lt=null,Nt=null,Ft=null,ee=null,Ct=null,ce=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new Xt(0,0,0),E=0,T=!1,A=null,R=null,C=null,N=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,D=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=D>=2);let O=null,W={},q=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),H=new se().fromArray(q),Y=new se().fromArray(X);function rt(G,ft,Rt,Lt){let Nt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(G,Ft),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<Rt;ee++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ft+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ft}let dt={};dt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(yr),qt(!1),j(Bu),ct(i.CULL_FACE),Dt(zi);function ct(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function vt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Pt(G,ft){return G===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[G]===ft?!1:(i.bindFramebuffer(G,ft),u[G]=ft,!0)}function ht(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),u[G]||null}function xt(G,ft){let Rt=d,Lt=!1;if(G){Rt=m.get(ft),Rt===void 0&&(Rt=[],m.set(ft,Rt));let Nt=G.textures;if(Rt.length!==Nt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ee=Nt.length;Ft<ee;Ft++)Rt[Ft]=i.COLOR_ATTACHMENT0+Ft;Rt.length=Nt.length,Lt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(Rt)}function It(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let Tt={[Oi]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[Y0]:i.FUNC_REVERSE_SUBTRACT};Tt[Z0]=i.MIN,Tt[K0]=i.MAX;let zt={[J0]:i.ZERO,[j0]:i.ONE,[Q0]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[Ja]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Xu]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[ja]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(G,ft,Rt,Lt,Nt,Ft,ee,Ct,ce,jt){if(G===zi){p===!0&&(vt(i.BLEND),p=!1);return}if(p===!1&&(ct(i.BLEND),p=!0),G!==tc){if(G!==g||jt!==T){if((v!==Oi||w!==Oi)&&(i.blendEquation(i.FUNC_ADD),v=Oi,w=Oi),jt)switch(G){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",G);break}else switch(G){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",G);break}M=null,y=null,b=null,_=null,S.set(0,0,0),E=0,g=G,T=jt}return}Nt=Nt||ft,Ft=Ft||Rt,ee=ee||Lt,(ft!==v||Nt!==w)&&(i.blendEquationSeparate(Tt[ft],Tt[Nt]),v=ft,w=Nt),(Rt!==M||Lt!==y||Ft!==b||ee!==_)&&(i.blendFuncSeparate(zt[Rt],zt[Lt],zt[Ft],zt[ee]),M=Rt,y=Lt,b=Ft,_=ee),(Ct.equals(S)===!1||ce!==E)&&(i.blendColor(Ct.r,Ct.g,Ct.b,ce),S.copy(Ct),E=ce),g=G,T=!1}function Vt(G,ft){G.side===ve?vt(i.CULL_FACE):ct(i.CULL_FACE);let Rt=G.side===ln;ft&&(Rt=!Rt),qt(Rt),G.blending===Fr&&G.transparent===!1?Dt(zi):Dt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Lt=G.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),at(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function j(G){G!==W0?(ct(i.CULL_FACE),G!==R&&(G===Bu?i.cullFace(i.BACK):G===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=G}function bt(G){G!==C&&(P&&i.lineWidth(G),C=G)}function at(G,ft,Rt){G?(ct(i.POLYGON_OFFSET_FILL),(N!==ft||L!==Rt)&&(N=ft,L=Rt,a.getReversed()&&(ft=-ft,Rt=-Rt),i.polygonOffset(ft,Rt))):vt(i.POLYGON_OFFSET_FILL)}function _t(G){G?ct(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function pt(G){G===void 0&&(G=i.TEXTURE0+F-1),O!==G&&(i.activeTexture(G),O=G)}function B(G,ft,Rt){Rt===void 0&&(O===null?Rt=i.TEXTURE0+F-1:Rt=O);let Lt=W[Rt];Lt===void 0&&(Lt={type:void 0,texture:void 0},W[Rt]=Lt),(Lt.type!==G||Lt.texture!==ft)&&(O!==Rt&&(i.activeTexture(Rt),O=Rt),i.bindTexture(G,ft||dt[G]),Lt.type=G,Lt.texture=ft)}function $(){let G=W[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(G){re("WebGLState:",G)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(G){re("WebGLState:",G)}}function tt(){try{i.texSubImage2D(...arguments)}catch(G){re("WebGLState:",G)}}function Et(){try{i.texSubImage3D(...arguments)}catch(G){re("WebGLState:",G)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(G){re("WebGLState:",G)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(G){re("WebGLState:",G)}}function z(){try{i.texStorage2D(...arguments)}catch(G){re("WebGLState:",G)}}function I(){try{i.texStorage3D(...arguments)}catch(G){re("WebGLState:",G)}}function Z(){try{i.texImage2D(...arguments)}catch(G){re("WebGLState:",G)}}function nt(){try{i.texImage3D(...arguments)}catch(G){re("WebGLState:",G)}}function lt(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function yt(G,ft){f[G]!==ft&&(i.pixelStorei(G,ft),f[G]=ft)}function Mt(G){H.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function st(G){Y.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function it(G,ft){let Rt=c.get(ft);Rt===void 0&&(Rt=new WeakMap,c.set(ft,Rt));let Lt=Rt.get(G);Lt===void 0&&(Lt=i.getUniformBlockIndex(ft,G.name),i.uniformBlockBinding(ft,Lt,Lt),Rt.set(G,Lt))}function wt(G,ft,Rt){let Nt=c.get(ft).get(G);l[Nt]!==Rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,Rt),l[Nt]=Rt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},O=null,W={},u={},l={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new Xt(0,0,0),E=0,T=!1,A=null,R=null,C=null,N=null,L=null,H.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:vt,bindFramebuffer:Pt,getBoundFramebuffer:ht,drawBuffers:xt,useProgram:It,setBlending:Dt,setMaterial:Vt,setFlipSided:qt,setCullFace:j,setLineWidth:bt,setPolygonOffset:at,setScissorTest:_t,activeTexture:pt,bindTexture:B,unbindTexture:$,compressedTexImage2D:et,compressedTexImage3D:Q,texImage2D:Z,texImage3D:nt,pixelStorei:yt,getParameter:lt,updateUBOMapping:it,uniformBlockBinding:wt,texStorage2D:z,texStorage3D:I,texSubImage2D:tt,texSubImage3D:Et,compressedTexSubImage2D:St,compressedTexSubImage3D:At,scissor:Mt,viewport:st,reset:Ut}}function lM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,x=new FinalizationRegistry(z=>d.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,I){return p?new OffscreenCanvas(z,I):ya("canvas")}function v(z,I,Z){let nt=1,lt=At(z);if((lt.width>Z||lt.height>Z)&&(nt=Z/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let yt=Math.floor(nt*lt.width),Mt=Math.floor(nt*lt.height);u===void 0&&(u=g(yt,Mt));let st=I?g(yt,Mt):u;return st.width=yt,st.height=Mt,st.getContext("2d").drawImage(z,0,0,yt,Mt),ie("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+Mt+")."),st}else return"data"in z&&ie("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),z;return z}function M(z){return z.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function y(z){i.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,I,Z,nt,lt,yt=!1){if(z!==null){if(i[z]!==void 0)return i[z];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Mt;nt&&(Mt=t.get("EXT_texture_norm16"),Mt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=I;if(I===i.RED&&(Z===i.FLOAT&&(st=i.R32F),Z===i.HALF_FLOAT&&(st=i.R16F),Z===i.UNSIGNED_BYTE&&(st=i.R8),Z===i.UNSIGNED_SHORT&&Mt&&(st=Mt.R16_EXT),Z===i.SHORT&&Mt&&(st=Mt.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.R8UI),Z===i.UNSIGNED_SHORT&&(st=i.R16UI),Z===i.UNSIGNED_INT&&(st=i.R32UI),Z===i.BYTE&&(st=i.R8I),Z===i.SHORT&&(st=i.R16I),Z===i.INT&&(st=i.R32I)),I===i.RG&&(Z===i.FLOAT&&(st=i.RG32F),Z===i.HALF_FLOAT&&(st=i.RG16F),Z===i.UNSIGNED_BYTE&&(st=i.RG8),Z===i.UNSIGNED_SHORT&&Mt&&(st=Mt.RG16_EXT),Z===i.SHORT&&Mt&&(st=Mt.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RG8UI),Z===i.UNSIGNED_SHORT&&(st=i.RG16UI),Z===i.UNSIGNED_INT&&(st=i.RG32UI),Z===i.BYTE&&(st=i.RG8I),Z===i.SHORT&&(st=i.RG16I),Z===i.INT&&(st=i.RG32I)),I===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Z===i.UNSIGNED_INT&&(st=i.RGB32UI),Z===i.BYTE&&(st=i.RGB8I),Z===i.SHORT&&(st=i.RGB16I),Z===i.INT&&(st=i.RGB32I)),I===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Z===i.UNSIGNED_INT&&(st=i.RGBA32UI),Z===i.BYTE&&(st=i.RGBA8I),Z===i.SHORT&&(st=i.RGBA16I),Z===i.INT&&(st=i.RGBA32I)),I===i.RGB&&(Z===i.UNSIGNED_SHORT&&Mt&&(st=Mt.RGB16_EXT),Z===i.SHORT&&Mt&&(st=Mt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),I===i.RGBA){let it=yt?_a:xe.getTransfer(lt);Z===i.FLOAT&&(st=i.RGBA32F),Z===i.HALF_FLOAT&&(st=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(st=it===we?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Mt&&(st=Mt.RGBA16_EXT),Z===i.SHORT&&Mt&&(st=Mt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(z,I){let Z;return z?I===null||I===ai||I===Hs?Z=i.DEPTH24_STENCIL8:I===Pn?Z=i.DEPTH32F_STENCIL8:I===Ur&&(Z=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ai||I===Hs?Z=i.DEPTH_COMPONENT24:I===Pn?Z=i.DEPTH_COMPONENT32F:I===Ur&&(Z=i.DEPTH_COMPONENT16),Z}function S(z,I){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ee&&z.minFilter!==Le?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function E(z){let I=new WeakRef(z);n.get(z).__ref=I,d.add(I),x.register(z,I,I)}function T(z){let I=n.get(z).__ref;I!==void 0&&(d.delete(I),x.unregister(I))}function A(z){C(z.target)}function R(z){N(z.target)}function C(z){z.removeEventListener("dispose",A),T(z),F(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function N(z){z.removeEventListener("dispose",R),T(z),D(z)}function L(){for(let z of d){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?N(I):C(I))}d.clear(),f.clear()}function F(z){let I=n.get(z);if(I.__webglInit===void 0)return;let Z=z.source,nt=m.get(Z);if(nt){let lt=nt[I.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&P(z),Object.keys(nt).length===0&&m.delete(Z)}n.remove(z)}function P(z){let I=n.get(z);i.deleteTexture(I.__webglTexture);let Z=z.source,nt=m.get(Z);delete nt[I.__cacheKey],a.memory.textures--}function D(z){let I=n.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Z=z.depthTexture;if(Z&&Z.renderTarget===z&&C(Z),z.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(I.__webglFramebuffer[lt]))for(let yt=0;yt<I.__webglFramebuffer[lt].length;yt++)i.deleteFramebuffer(I.__webglFramebuffer[lt][yt]);else i.deleteFramebuffer(I.__webglFramebuffer[lt]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let lt=0;lt<I.__webglFramebuffer.length;lt++)i.deleteFramebuffer(I.__webglFramebuffer[lt]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let lt=0;lt<I.__webglColorRenderbuffer.length;lt++)I.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[lt]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let nt=z.textures;for(let lt=0,yt=nt.length;lt<yt;lt++){let Mt=n.get(nt[lt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(nt[lt])}n.remove(z)}let k=0;function O(){k=0}function W(){return k}function q(z){k=z}function X(){let z=k;return z>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,z}function H(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function Y(z,I){let Z=n.get(z);if(z.isVideoTexture&&Et(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){let nt=z.image;if(nt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Z,z,I);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+I)}function rt(z,I){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){Dt(Z,z,I);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+I)}function dt(z,I){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){Dt(Z,z,I);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+I)}function ct(z,I){let Z=n.get(z);if(z.version>0&&Z.__version!==z.version){Vt(Z,z,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+I)}let vt={[ji]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},Pt={[Ee]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[Qu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[up]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},ht={[mp]:i.NEVER,[cd]:i.ALWAYS,[gp]:i.LESS,[od]:i.LEQUAL,[xp]:i.EQUAL,[ld]:i.GEQUAL,[vp]:i.GREATER,[_p]:i.NOTEQUAL};function xt(z,I){let Z=I.magFilter,nt=I.minFilter;if(I.type===Pn&&I.format!==xi&&I.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((Z!==Ee||nt!==Ee&&nt!==nc)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ee,nt=nt!==Ee&&nt!==Le&&I.mipmaps.length>0?nc:Ee),i.texParameteri(z,i.TEXTURE_WRAP_S,vt[I.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,vt[I.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,vt[I.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Pt[Z]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Pt[nt]),I.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ht[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ee||I.minFilter!==Qu&&I.minFilter!==Cn||I.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function It(z,I){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",A),E(I));let nt=I.source,lt=m.get(nt);lt===void 0&&(lt={},m.set(nt,lt));let yt=H(I);if(yt!==z.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),lt[yt].usedTimes++;let Mt=lt[z.__cacheKey];Mt!==void 0&&(lt[z.__cacheKey].usedTimes--,Mt.usedTimes===0&&P(I)),z.__cacheKey=yt,z.__webglTexture=lt[yt].texture}return Z}function Tt(z,I,Z){return Math.floor(Math.floor(z/Z)/I)}function zt(z,I,Z,nt){let yt=z.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Z,nt,I.data);else{yt.sort((Ut,G)=>Ut.start-G.start);let Mt=0;for(let Ut=1;Ut<yt.length;Ut++){let G=yt[Mt],ft=yt[Ut],Rt=G.start+G.count,Lt=Tt(ft.start,I.width,4),Nt=Tt(G.start,I.width,4);ft.start<=Rt+1&&Lt===Nt&&Tt(ft.start+ft.count-1,I.width,4)===Lt?G.count=Math.max(G.count,ft.start+ft.count-G.start):(++Mt,yt[Mt]=ft)}yt.length=Mt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Ut=0,G=yt.length;Ut<G;Ut++){let ft=yt[Ut],Rt=Math.floor(ft.start/4),Lt=Math.ceil(ft.count/4),Nt=Rt%I.width,Ft=Math.floor(Rt/I.width),ee=Lt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ft,ee,Ct,Z,nt,I.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Dt(z,I,Z){let nt=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(nt=i.TEXTURE_3D);let lt=It(z,I),yt=I.source;e.bindTexture(nt,z.__webglTexture,i.TEXTURE0+Z);let Mt=n.get(yt);if(yt.version!==Mt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Ct=xe.getPrimaries(xe.workingColorSpace),ce=I.colorSpace===In?null:xe.getPrimaries(I.colorSpace),jt=I.colorSpace===In||Ct===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let it=v(I.image,!1,s.maxTextureSize);it=St(I,it);let wt=r.convert(I.format,I.colorSpace),Ut=r.convert(I.type),G=b(I.internalFormat,wt,Ut,I.normalized,I.colorSpace,I.isVideoTexture);xt(nt,I);let ft,Rt=I.mipmaps,Lt=I.isVideoTexture!==!0,Nt=Mt.__version===void 0||lt===!0,Ft=yt.dataReady,ee=S(I,it);if(I.isDepthTexture)G=_(I.format===Mi,I.type),Nt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,G,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,G,it.width,it.height,0,wt,Ut,null));else if(I.isDataTexture)if(Rt.length>0){Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ee,G,Rt[0].width,Rt[0].height);for(let Ct=0,ce=Rt.length;Ct<ce;Ct++)ft=Rt[Ct],Lt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,ft.width,ft.height,wt,Ut,ft.data):e.texImage2D(i.TEXTURE_2D,Ct,G,ft.width,ft.height,0,wt,Ut,ft.data);I.generateMipmaps=!1}else Lt?(Nt&&e.texStorage2D(i.TEXTURE_2D,ee,G,it.width,it.height),Ft&&zt(I,it,wt,Ut)):e.texImage2D(i.TEXTURE_2D,0,G,it.width,it.height,0,wt,Ut,it.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Lt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,G,Rt[0].width,Rt[0].height,it.depth);for(let Ct=0,ce=Rt.length;Ct<ce;Ct++)if(ft=Rt[Ct],I.format!==Qe)if(wt!==null)if(Lt){if(Ft)if(I.layerUpdates.size>0){let jt=md(ft.width,ft.height,I.format,I.type);for(let Ht of I.layerUpdates){let he=ft.data.subarray(Ht*jt/ft.data.BYTES_PER_ELEMENT,(Ht+1)*jt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Ht,ft.width,ft.height,1,wt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,ft.width,ft.height,it.depth,wt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,G,ft.width,ft.height,it.depth,0,ft.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,ft.width,ft.height,it.depth,wt,Ut,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,G,ft.width,ft.height,it.depth,0,wt,Ut,ft.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ee,G,Rt[0].width,Rt[0].height);for(let Ct=0,ce=Rt.length;Ct<ce;Ct++)ft=Rt[Ct],I.format!==Qe?wt!==null?Lt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,ft.width,ft.height,wt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,G,ft.width,ft.height,0,ft.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,ft.width,ft.height,wt,Ut,ft.data):e.texImage2D(i.TEXTURE_2D,Ct,G,ft.width,ft.height,0,wt,Ut,ft.data)}else if(I.isDataArrayTexture)if(Lt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,G,it.width,it.height,it.depth),Ft)if(I.layerUpdates.size>0){let Ct=md(it.width,it.height,I.format,I.type);for(let ce of I.layerUpdates){let jt=it.data.subarray(ce*Ct/it.data.BYTES_PER_ELEMENT,(ce+1)*Ct/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,it.width,it.height,1,wt,Ut,jt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,wt,Ut,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,it.width,it.height,it.depth,0,wt,Ut,it.data);else if(I.isData3DTexture)Lt?(Nt&&e.texStorage3D(i.TEXTURE_3D,ee,G,it.width,it.height,it.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,wt,Ut,it.data)):e.texImage3D(i.TEXTURE_3D,0,G,it.width,it.height,it.depth,0,wt,Ut,it.data);else if(I.isFramebufferTexture){if(Nt)if(Lt)e.texStorage2D(i.TEXTURE_2D,ee,G,it.width,it.height);else{let Ct=it.width,ce=it.height;for(let jt=0;jt<ee;jt++)e.texImage2D(i.TEXTURE_2D,jt,G,Ct,ce,0,wt,Ut,null),Ct>>=1,ce>>=1}}else if(I.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ct=i.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==Ct){Ct.appendChild(it),f.add(I),Ct.onpaint=he=>{let $e=he.changedElements;for(let Jn of f)$e.includes(Jn.image)&&(Jn.needsUpdate=!0)},Ct.requestPaint();return}let ce;try{ce=Ct.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;Ct.requestPaint();return}let jt=Math.ceil(ce.width),Ht=Math.ceil(ce.height);if(jt===0||Ht===0)return;(Nt||z.__width!==jt||z.__height!==Ht)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Ht,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=jt,z.__height=Ht),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:jt,height:Ht}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Lt&&Nt){let Ct=At(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ee,G,Ct.width,Ct.height)}for(let Ct=0,ce=Rt.length;Ct<ce;Ct++)ft=Rt[Ct],Lt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,wt,Ut,ft):e.texImage2D(i.TEXTURE_2D,Ct,G,wt,Ut,ft);I.generateMipmaps=!1}else if(Lt){if(Nt){let Ct=At(it);e.texStorage2D(i.TEXTURE_2D,ee,G,Ct.width,Ct.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ut,it)}else e.texImage2D(i.TEXTURE_2D,0,G,wt,Ut,it);M(I)&&I.mipmapsAutoUpdate===!0&&y(nt),Mt.__version=yt.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Vt(z,I,Z){if(I.image.length!==6)return;let nt=It(z,I),lt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Z);let yt=n.get(lt);if(lt.version!==yt.__version||nt===!0){e.activeTexture(i.TEXTURE0+Z);let Mt=xe.getPrimaries(xe.workingColorSpace),st=I.colorSpace===In?null:xe.getPrimaries(I.colorSpace),it=I.colorSpace===In||Mt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let wt=I.isCompressedTexture||I.image[0].isCompressedTexture,Ut=I.image[0]&&I.image[0].isDataTexture,G=[];for(let Ht=0;Ht<6;Ht++)!wt&&!Ut?G[Ht]=v(I.image[Ht],!0,s.maxCubemapSize):G[Ht]=Ut?I.image[Ht].image:I.image[Ht],G[Ht]=St(I,G[Ht]);let ft=G[0],Rt=r.convert(I.format,I.colorSpace),Lt=r.convert(I.type),Nt=b(I.internalFormat,Rt,Lt,I.normalized,I.colorSpace),Ft=I.isVideoTexture!==!0,ee=yt.__version===void 0||nt===!0,Ct=lt.dataReady,ce=S(I,ft);xt(i.TEXTURE_CUBE_MAP,I);let jt;if(I.isDepthTexture){if(Nt=_(I.format===Mi,I.type),ee)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ft.width,ft.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,ft.width,ft.height,0,Rt,Lt,null)}else if(wt){Ft&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Nt,ft.width,ft.height);for(let Ht=0;Ht<6;Ht++){jt=G[Ht].mipmaps;for(let he=0;he<jt.length;he++){let $e=jt[he];I.format!==Qe?Rt!==null?Ft?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he,0,0,$e.width,$e.height,Rt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he,Nt,$e.width,$e.height,0,$e.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he,0,0,$e.width,$e.height,Rt,Lt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he,Nt,$e.width,$e.height,0,Rt,Lt,$e.data)}}}else{if(jt=I.mipmaps,Ft&&ee){jt.length>0&&ce++;let Ht=At(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Nt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(Ut){Ft?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,G[Ht].width,G[Ht].height,Rt,Lt,G[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,G[Ht].width,G[Ht].height,0,Rt,Lt,G[Ht].data);for(let he=0;he<jt.length;he++){let Jn=jt[he].image[Ht].image;Ft?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he+1,0,0,Jn.width,Jn.height,Rt,Lt,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he+1,Nt,Jn.width,Jn.height,0,Rt,Lt,Jn.data)}}else{Ft?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Rt,Lt,G[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,Rt,Lt,G[Ht]);for(let he=0;he<jt.length;he++){let $e=jt[he];Ft?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he+1,0,0,Rt,Lt,$e.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,he+1,Nt,Rt,Lt,$e.image[Ht])}}}M(I)&&I.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=lt.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function qt(z,I,Z,nt,lt,yt){let Mt=r.convert(Z.format,Z.colorSpace),st=r.convert(Z.type),it=b(Z.internalFormat,Mt,st,Z.normalized,Z.colorSpace),wt=n.get(I),Ut=n.get(Z);if(Ut.__renderTarget=I,!wt.__hasExternalTextures){let G=Math.max(1,I.width>>yt),ft=Math.max(1,I.height>>yt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,it,G,ft,I.depth,0,Mt,st,null):e.texImage2D(lt,yt,it,G,ft,0,Mt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),tt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,lt,Ut.__webglTexture,0,Q(I)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,lt,Ut.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(z,I,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,z),I.depthBuffer){let nt=I.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,yt=_(I.stencilBuffer,lt),Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(I),yt,I.width,I.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(I),yt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,z)}else{let nt=I.textures;for(let lt=0;lt<nt.length;lt++){let yt=nt[lt],Mt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),it=b(yt.internalFormat,Mt,st,yt.normalized,yt.colorSpace);tt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(I),it,I.width,I.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(I),it,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,it,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(z,I,Z){let nt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(I.depthTexture);lt.__renderTarget=I;let yt=nt?I.depthTexture.image[0]:I.depthTexture.image;(!lt.__webglTexture||yt.width!==I.width||yt.height!==I.height)&&(yt.width=I.width,yt.height=I.height,I.depthTexture.needsUpdate=!0),nt?ct(I.depthTexture,0):Y(I.depthTexture,0);let Mt=lt.__webglTexture,st=Q(I),it=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,wt=I.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===xi)tt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,it,Mt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,wt,it,Mt,0);else if(I.depthTexture.format===Mi)tt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,it,Mt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,wt,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(z){let I=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let nt=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),nt){let lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),I.__depthDisposeCallback=lt}I.__boundDepthTexture=nt}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if(Z)for(let nt=0;nt<6;nt++)bt(I.__webglFramebuffer[nt],z,nt);else z.texture.mipmaps.length>0?bt(I.__webglFramebuffer[0],z,0):bt(I.__webglFramebuffer,z,0);else if(Z){I.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[nt]),I.__webglDepthbuffer[nt]===void 0)I.__webglDepthbuffer[nt]=i.createRenderbuffer(),j(I.__webglDepthbuffer[nt],z,!1);else{let lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=I.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,yt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),j(I.__webglDepthbuffer,z,!1);else{let lt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(z,I,Z){let nt=n.get(z);I!==void 0&&qt(nt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&at(z)}function pt(z){let I=z.texture,Z=n.get(z),nt=n.get(I);z.addEventListener("dispose",R),E(z);let lt=z.textures,yt=z.isWebGLCubeRenderTarget===!0,Mt=lt.length>1;if(Mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=I.version,a.memory.textures++),yt){Z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(I.mipmaps.length>0){Z.__webglFramebuffer[st]=[];for(let it=0;it<I.mipmaps.length;it++)Z.__webglFramebuffer[st][it]=i.createFramebuffer()}else Z.__webglFramebuffer[st]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Z.__webglFramebuffer=[];for(let st=0;st<I.mipmaps.length;st++)Z.__webglFramebuffer[st]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let st=0,it=lt.length;st<it;st++){let wt=n.get(lt[st]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&tt(z)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){let it=lt[st];Z.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[st]);let wt=r.convert(it.format,it.colorSpace),Ut=r.convert(it.type),G=b(it.internalFormat,wt,Ut,it.normalized,it.colorSpace,z.isXRRenderTarget===!0),ft=Q(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,G,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Z.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),j(Z.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,I);for(let st=0;st<6;st++)if(I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)qt(Z.__webglFramebuffer[st][it],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,it);else qt(Z.__webglFramebuffer[st],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(I)?y(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let st=0,it=lt.length;st<it;st++){let wt=lt[st],Ut=n.get(wt),G=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(G=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Ut.__webglTexture),xt(G,wt),qt(Z.__webglFramebuffer,z,wt,i.COLOR_ATTACHMENT0+st,G,0),M(wt)&&y(G)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(st=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,nt.__webglTexture),xt(st,I),I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)qt(Z.__webglFramebuffer[it],z,I,i.COLOR_ATTACHMENT0,st,it);else qt(Z.__webglFramebuffer,z,I,i.COLOR_ATTACHMENT0,st,0);M(I)?y(st):I.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&at(z)}function B(z){let I=z.textures;for(let Z=0,nt=I.length;Z<nt;Z++){let lt=I[Z];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let yt=w(z),Mt=n.get(lt).__webglTexture;e.bindTexture(yt,Mt),y(yt),e.unbindTexture()}}}let $=[];function et(z){if(z.samples>0){if(tt(z)===!1){let I=z.textures,Z=z.width,nt=z.height,lt=i.COLOR_BUFFER_BIT,yt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(z),st=I.length>1;if(st)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let Ut=n.get(I[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,lt,i.NEAREST),l===!0&&($.length=0,$.push(i.COLOR_ATTACHMENT0+wt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&$.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let Ut=n.get(I[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let I=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Q(z){return Math.min(s.maxSamples,z.samples)}function tt(z){let I=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Et(z){let I=a.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function St(z,I){let Z=z.colorSpace,nt=z.format,lt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==va&&Z!==In&&(xe.getTransfer(Z)===we?(nt!==Qe||lt!==Ge)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Z)),I}function At(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=rt,this.setTexture3D=dt,this.setTextureCube=ct,this.rebindTextures=_t,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=tt,this.dispose=L}function cM(i,t){function e(n,s=In){let r,a=xe.getTransfer(s);if(n===Ge)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return i.BYTE;if(n===ed)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===rd)return i.RGB;if(n===Qe)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===os)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===ao||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===yc||n===bc||n===Mc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===kc||n===oo||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,x=typeof XRWebGLBinding<"u",p=new Ed,g={},v=e.getContextAttributes(),M=null,y=null,w=[],b=[],_=new kt,S=null,E=null,T=new wn;T.viewport=new se;let A=new wn;A.viewport=new se;let R=[T,A],C=new Ql,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=w[H];return Y===void 0&&(Y=new Sr,w[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=w[H];return Y===void 0&&(Y=new Sr,w[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=w[H];return Y===void 0&&(Y=new Sr,w[H]=Y),Y.getHandSpace()};function F(H){let Y=b.indexOf(H.inputSource);if(Y===-1)return;let rt=w[Y];rt!==void 0&&(rt.update(H.inputSource,H.frame,c||a),rt.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",D);for(let H=0;H<w.length;H++){let Y=b[H];Y!==null&&(b[H]=null,w[H].disconnect(Y))}N=null,L=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(M),m=null,u=null,f=null,s=null,y=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),E!==null){let H=E.camera;H.fov=E.fov,H.zoom=E.zoom,H.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",P),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,dt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?Mi:xi,dt=v.stencil?Hs:ai);let vt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Sn(u.textureWidth,u.textureHeight,{format:Qe,type:Ge,depthTexture:new ki(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Sn(m.framebufferWidth,m.framebufferHeight,{format:Qe,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(H){for(let Y=0;Y<H.removed.length;Y++){let rt=H.removed[Y],dt=b.indexOf(rt);dt>=0&&(b[dt]=null,w[dt].disconnect(rt))}for(let Y=0;Y<H.added.length;Y++){let rt=H.added[Y],dt=b.indexOf(rt);if(dt===-1){for(let vt=0;vt<w.length;vt++)if(vt>=b.length){b.push(rt),dt=vt;break}else if(b[vt]===null){b[vt]=rt,dt=vt;break}if(dt===-1)break}let ct=w[dt];ct&&ct.connect(rt)}}function k(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Y=H.near,rt=H.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),C.near=A.near=T.near=Y,C.far=A.far=T.far=rt,(N!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,L=C.far),C.layers.mask=H.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let dt=H.parent,ct=C.cameras;k(C,dt);for(let vt=0;vt<ct.length;vt++)k(ct[vt],dt);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&H.isPerspectiveCamera&&(E={camera:H,fov:H.fov,zoom:H.zoom}),O(H,C,dt)};function O(H,Y,rt){rt===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(rt.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=El*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(H){return g[H]};let W=null;function q(H,Y){if(h=Y.getViewerPose(c||a),d=Y,h!==null){let rt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let dt=!1;rt.length!==C.cameras.length&&(C.cameras.length=0,dt=!0);for(let ht=0;ht<rt.length;ht++){let xt=rt[ht],It=null;if(m!==null)It=m.getViewport(xt);else{let zt=f.getViewSubImage(u,xt);It=zt.viewport,ht===0&&(t.setRenderTargetTextures(y,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(y))}let Tt=R[ht];Tt===void 0&&(Tt=new wn,Tt.layers.enable(ht),Tt.viewport=new se,R[ht]=Tt),Tt.matrix.fromArray(xt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(xt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(It.x,It.y,It.width,It.height),ht===0&&(C.matrix.copy(Tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),dt===!0&&C.cameras.push(Tt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ht=f.getDepthInformation(rt[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<rt.length;ht++){let xt=rt[ht].camera;if(xt){let It=g[xt];It||(It=new Ia,g[xt]=It);let Tt=f.getCameraImage(xt);It.sourceTexture=Tt}}}}for(let rt=0;rt<w.length;rt++){let dt=b[rt],ct=w[rt];dt!==null&&ct!==void 0&&ct.update(dt,Y,c||a)}W&&W(H,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),d=null}let X=new em;X.setAnimationLoop(q),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}},dM=new Kt,um=new oe;um.set(-1,0,0,0,1,0,0,0,1);function fM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(um),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pM(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],b,E,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(u(v,M,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let E=0;E<_.length;E++){let T=_[E],A=x(T,!0);f(T,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,w){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],E=!1;for(let T=0;T<b.length;T++)m(b[T],S,T)===!0&&(E=!0);return E}return m(b,w,_)}function m(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function d(v){let M=v.uniforms,y=0,w=16;for(let _=0,S=M.length;_<S;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,A=E.length;T<A;T++){let R=E[T],C=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(M[_])||Array.isArray(R.value),L=y;for(let P=0,D=C.length;P<D;P++){let k=C[P],O=x(k,N),W=y%w,q=W%O.boundary,X=W+q;y+=q,X!==0&&w-X<O.storage&&(y+=w-X),P===0&&(L=y),y+=O.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((y-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function gM(){return wi===null&&(wi=new mn(mM,16,16,ls,Bn),wi.name="DFG_LUT",wi.minFilter=Le,wi.magFilter=Le,wi.wrapS=pn,wi.wrapT=pn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var qc=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ge}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=m,p=new Set([lc,oc,ac]),g=new Set([Ge,ai,Ur,Hs,sc,rc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,R=null,C=null,N=null,L=null;this._outputColorSpace=Mn;let F=0,P=0,D=null,k=-1,O=null,W=new se,q=new se,X=null,H=new Xt(0),Y=0,rt=e.width,dt=e.height,ct=1,vt=null,Pt=null,ht=new se(0,0,rt,dt),xt=new se(0,0,rt,dt),It=!1,Tt=new ts,zt=new Il,Dt=!1,Vt=!1,qt=new Kt,j=new V,bt=new se,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function pt(){return D===null?ct:1}let B=n;function $(U,K){return e.getContext(U,K)}let et,Q,tt,Et,St,At,z,I,Z,nt,lt,yt,Mt,st,it,wt,Ut,G,ft,Rt,Lt,Nt,Ft;try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),B===null){let K="webgl2";if(B=$(K,U),B===null)throw $(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(U){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),re("WebGLRenderer: "+U.message),U}function ee(){et=new Ay(B),et.init(),Lt=new cM(B,et),Q=new gy(B,et,t,Lt),tt=new oM(B,et),Q.reversedDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),C=B.createFramebuffer(),N=B.createFramebuffer(),L=B.createFramebuffer(),Et=new Py(B),St=new $b,At=new lM(B,et,tt,St,Q,Lt,Et),z=new Ty(T),I=new C1(B),Nt=new py(B,I),Z=new Ry(B,I,Et,Nt),nt=new Ly(B,Z,I,Nt,Et),G=new Iy(B,Q,At),it=new xy(St),lt=new qb(T,z,et,Q,Nt,it),yt=new fM(T,St),Mt=new Zb,st=new eM(et),Ut=new fy(T,z,tt,nt,d,l),wt=new aM(T,nt,Q),Ft=new pM(B,Et,Q,tt),ft=new my(B,et,Et),Rt=new Cy(B,et,Et),Et.programs=lt.programs,T.capabilities=Q,T.extensions=et,T.properties=St,T.renderLists=Mt,T.shadowMap=wt,T.state=tt,T.info=Et}x!==Ge&&(E=new Ny(x,e.width,e.height,o,s,r));let Ct=new Td(T,B);this.xr=Ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=et.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=et.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(U){U===void 0||U===ct||(ct=U,this.setSize(rt,dt,!1))},this.getSize=function(U){return U.set(rt,dt)},this.setSize=function(U,K,mt=!0){if(Ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=U,dt=K,e.width=Math.floor(U*ct),e.height=Math.floor(K*ct),mt===!0&&(e.style.width=U+"px",e.style.height=K+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(rt*ct,dt*ct).floor()},this.setDrawingBufferSize=function(U,K,mt){rt=U,dt=K,ct=mt,e.width=Math.floor(U*mt),e.height=Math.floor(K*mt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,K)},this.setEffects=function(U){if(x===Ge){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let K=0;K<U.length;K++)if(U[K].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(W)},this.getViewport=function(U){return U.copy(ht)},this.setViewport=function(U,K,mt,ot){U.isVector4?ht.set(U.x,U.y,U.z,U.w):ht.set(U,K,mt,ot),tt.viewport(W.copy(ht).multiplyScalar(pt()).round())},this.getScissor=function(U){return U.copy(xt)},this.setScissor=function(U,K,mt,ot){U.isVector4?xt.set(U.x,U.y,U.z,U.w):xt.set(U,K,mt,ot),tt.scissor(q.copy(xt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(U){tt.setScissorTest(It=U)},this.setOpaqueSort=function(U){vt=U},this.setTransparentSort=function(U){Pt=U},this.getClearColor=function(U){return U.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,mt=!0){let ot=0;if(U){let ut=!1;if(D!==null){let Ot=D.texture.format;ut=p.has(Ot)}if(ut){let Ot=D.texture.type,Yt=g.has(Ot),Bt=Ut.getClearColor(),Wt=Ut.getClearAlpha(),ne=Bt.r,ae=Bt.g,ge=Bt.b;Yt?(v[0]=ne,v[1]=ae,v[2]=ge,v[3]=Wt,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=ne,M[1]=ae,M[2]=ge,M[3]=Wt,B.clearBufferiv(B.COLOR,0,M))}else ot|=B.COLOR_BUFFER_BIT}K&&(ot|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ot|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&B.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),R=U},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),E!==null&&E.dispose(),Ut.dispose(),Mt.dispose(),st.dispose(),At.dispose(),St.dispose(),z.dispose(),nt.dispose(),Z.dispose(),Nt.dispose(),Ft.dispose(),lt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Gf),Ct.removeEventListener("sessionend",Wf),Es.stop()};function ce(U){U.preventDefault(),ba("WebGLRenderer: Context Lost."),A=!0}function jt(){ba("WebGLRenderer: Context Restored."),A=!1;let U=Et.autoReset,K=wt.enabled,mt=wt.autoUpdate,ot=wt.needsUpdate,ut=wt.type;ee(),Et.autoReset=U,wt.enabled=K,wt.autoUpdate=mt,wt.needsUpdate=ot,wt.type=ut}function Ht(U){re("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function he(U){let K=U.target;K.removeEventListener("dispose",he),$e(K)}function $e(U){Jn(U),St.remove(U)}function Jn(U){let K=St.get(U).programs;K!==void 0&&(K.forEach(function(mt){lt.releaseProgram(mt)}),(U.isShaderMaterial||U.isNodeMaterial)&&lt.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,mt,ot,ut,Ot){K===null&&(K=at);let Yt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Bt=mx(U,K,mt,ot,ut);tt.setMaterial(ot,Yt);let Wt=mt.index,ne=1;if(ot.wireframe===!0){if(Wt=Z.getWireframeAttribute(mt),Wt===void 0)return;ne=2}let ae=mt.drawRange,ge=mt.attributes.position,Jt=ae.start*ne,fe=(ae.start+ae.count)*ne;Ot!==null&&(Jt=Math.max(Jt,Ot.start*ne),fe=Math.min(fe,(Ot.start+Ot.count)*ne)),Wt!==null?(Jt=Math.max(Jt,0),fe=Math.min(fe,Wt.count)):ge!=null&&(Jt=Math.max(Jt,0),fe=Math.min(fe,ge.count));let He=fe-Jt;if(He<0||He===1/0)return;Nt.setup(ut,ot,Bt,mt,Wt);let Ae,Te=ft;if(Wt!==null&&(Ae=I.get(Wt),Te=Rt,Te.setIndex(Ae)),ut.isMesh)ot.wireframe===!0?(tt.setLineWidth(ot.wireframeLinewidth*pt()),Te.setMode(B.LINES)):Te.setMode(B.TRIANGLES);else if(ut.isLine){let hn=ot.linewidth;hn===void 0&&(hn=1),tt.setLineWidth(hn*pt()),ut.isLineSegments?Te.setMode(B.LINES):ut.isLineLoop?Te.setMode(B.LINE_LOOP):Te.setMode(B.LINE_STRIP)}else ut.isPoints?Te.setMode(B.POINTS):ut.isSprite&&Te.setMode(B.TRIANGLES);if(ut.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Te.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let hn=ut._multiDrawStarts,Zt=ut._multiDrawCounts,yn=ut._multiDrawCount,Me=Wt?I.get(Wt).bytesPerElement:1,Ts=St.get(ot).currentProgram.getUniforms();for(let un=0;un<yn;un++)Ts.setValue(B,"_gl_DrawID",un),Te.render(hn[un]/Me,Zt[un])}else if(ut.isInstancedMesh)Te.renderInstances(Jt,He,ut.count);else if(mt.isInstancedBufferGeometry){let hn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Zt=Math.min(mt.instanceCount,hn);Te.renderInstances(Jt,He,Zt)}else Te.render(Jt,He)};function Vf(U,K,mt,ot){R!==null&&U.isNodeMaterial&&R.setObject(ot,U),Dt===!0&&it.setState(U,mt,!1),U.transparent===!0&&U.side===ve&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,sa(U,K,ot),U.side=rs,U.needsUpdate=!0,sa(U,K,ot),U.side=ve):sa(U,K,ot)}this.compile=function(U,K,mt=null){mt===null&&(mt=U),R!==null&&R.renderStart(U,K,mt),b=st.get(mt),b.init(K),S.push(b),mt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(K.layers)&&(b.pushLight(ut),ut.castShadow&&b.pushShadow(ut))}),U!==mt&&U.traverseVisible(function(ut){ut.isLight&&ut.layers.test(K.layers)&&(b.pushLight(ut),ut.castShadow&&b.pushShadow(ut))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Vt),Dt===!0&&it.setGlobalState(this.clippingPlanes,K),R!==null&&wt.render(b.state.shadowsArray,mt,K);let ot=new Set;return U.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Ot=ut.material;if(Ot)if(Array.isArray(Ot))for(let Yt=0;Yt<Ot.length;Yt++){let Bt=Ot[Yt];Vf(Bt,mt,K,ut),ot.add(Bt)}else Vf(Ot,mt,K,ut),ot.add(Ot)}),b=S.pop(),R!==null&&R.renderEnd(),ot},this.compileAsync=function(U,K,mt=null){let ot=this.compile(U,K,mt);return new Promise(ut=>{function Ot(){if(ot.forEach(function(Yt){let Wt=St.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&ot.delete(Yt)}),ot.size===0){ut(U);return}setTimeout(Ot,10)}et.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Jh=null;function fx(U){Jh&&Jh(U)}function Gf(){Es.stop()}function Wf(){Es.start()}let Es=new em;Es.setAnimationLoop(fx),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(U){Jh=U,Ct.setAnimationLoop(U),U===null?Es.stop():Es.start()},Ct.addEventListener("sessionstart",Gf),Ct.addEventListener("sessionend",Wf),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(U,K);let mt=Ct.enabled===!0&&Ct.isPresenting===!0,ot=E!==null&&(D===null||mt)&&E.begin(T,D);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(K),K=Ct.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,K,D),b=st.get(U,S.length),b.init(K),b.state.textureUnits=At.getTextureUnits(),S.push(b),qt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?zt.setFromArrayCamera(K):Tt.setFromProjectionMatrix(qt,Xn,K.reversedDepth),Vt=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Vt),w=Mt.get(U,_.length),w.init(),_.push(w),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Yt=T.xr.getDepthSensingMesh();Yt!==null&&jh(Yt,K,-1/0,T.sortObjects)}jh(U,K,0,T.sortObjects),w.finish(),R!==null&&R.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(vt,Pt),_t=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,_t&&Ut.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&it.beginShadows();let ut=b.state.shadowsArray;if(wt.render(ut,U,K),Dt===!0&&it.endShadows(),(ot&&E.hasRenderPass())===!1){let Yt=w.opaque,Bt=w.transmissive;if(b.setupLights(),K.isArrayCamera){let Wt=K.cameras;if(Bt.length>0)for(let ne=0,ae=Wt.length;ne<ae;ne++){let ge=Wt[ne];qf(Yt,Bt,U,ge)}_t&&Ut.render(U);for(let ne=0,ae=Wt.length;ne<ae;ne++){let ge=Wt[ne];Xf(w,U,ge,ge.viewport)}}else Bt.length>0&&qf(Yt,Bt,U,K),_t&&Ut.render(U),Xf(w,U,K)}D!==null&&P===0&&(At.updateMultisampleRenderTarget(D),At.updateRenderTargetMipmap(D)),ot&&E.end(T),U.isScene===!0&&U.onAfterRender(T,U,K),Nt.resetDefaultState(),k=-1,O=null,S.pop(),S.length>0?(b=S[S.length-1],At.setTextureUnits(b.state.textureUnits),Dt===!0&&it.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,R!==null&&R.renderEnd()};function jh(U,K,mt,ot){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)mt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let Yt=K.isArrayCamera?zt:Tt;if(!U.frustumCulled||U.intersectsFrustum(Yt)){ot&&bt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(qt);let Bt=nt.update(U),Wt=U.material;Wt.visible&&w.push(U,Bt,Wt,mt,bt.z,null,K)}}else if(U.isMesh||U.isLine||U.isPoints){let Yt=K.isArrayCamera?zt:Tt;if(!U.frustumCulled||U.intersectsFrustum(Yt)){let Bt=nt.update(U),Wt=U.material;if(ot&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),bt.copy(U.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),bt.copy(Bt.boundingSphere.center)),bt.applyMatrix4(U.matrixWorld).applyMatrix4(qt)),Array.isArray(Wt)){let ne=Bt.groups;for(let ae=0,ge=ne.length;ae<ge;ae++){let Jt=ne[ae],fe=Wt[Jt.materialIndex];fe&&fe.visible&&w.push(U,Bt,fe,mt,bt.z,Jt,K)}}else Wt.visible&&w.push(U,Bt,Wt,mt,bt.z,null,K)}}}let Ot=U.children;for(let Yt=0,Bt=Ot.length;Yt<Bt;Yt++)jh(Ot[Yt],K,mt,ot)}function Xf(U,K,mt,ot){let{opaque:ut,transmissive:Ot,transparent:Yt}=U;b.setupLightsView(mt),Dt===!0&&it.setGlobalState(T.clippingPlanes,mt),ot&&tt.viewport(W.copy(ot)),ut.length>0&&Uo(ut,K,mt),Ot.length>0&&Uo(Ot,K,mt),Yt.length>0&&Uo(Yt,K,mt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function qf(U,K,mt,ot){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ot.id]===void 0){let Jt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ot.id]=new Sn(1,1,{generateMipmaps:!0,type:Jt?Bn:Ge,minFilter:Cn,samples:Math.max(4,Q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ot=b.state.transmissionRenderTarget[ot.id],Yt=ot.viewport||W;Ot.setSize(Yt.z*T.transmissionResolutionScale,Yt.w*T.transmissionResolutionScale);let Bt=T.getRenderTarget(),Wt=T.getActiveCubeFace(),ne=T.getActiveMipmapLevel();T.setRenderTarget(Ot),T.getClearColor(H),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),_t&&Ut.render(mt);let ae=T.toneMapping;T.toneMapping=bi;let ge=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),b.setupLightsView(ot),Dt===!0&&it.setGlobalState(T.clippingPlanes,ot),Uo(U,mt,ot),At.updateMultisampleRenderTarget(Ot),At.updateRenderTargetMipmap(Ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let fe=0,He=K.length;fe<He;fe++){let Ae=K[fe],{object:Te,geometry:hn,material:Zt,group:yn}=Ae;if(Zt.side===ve&&Te.layers.test(ot.layers)){let Me=Zt.side;Zt.side=ln,Zt.needsUpdate=!0,$f(Te,mt,ot,hn,Zt,yn),Zt.side=Me,Zt.needsUpdate=!0,Jt=!0}}Jt===!0&&(At.updateMultisampleRenderTarget(Ot),At.updateRenderTargetMipmap(Ot))}T.setRenderTarget(Bt,Wt,ne),T.setClearColor(H,Y),ge!==void 0&&(ot.viewport=ge),T.toneMapping=ae}function Uo(U,K,mt){let ot=K.isScene===!0?K.overrideMaterial:null;for(let ut=0,Ot=U.length;ut<Ot;ut++){let Yt=U[ut],{object:Bt,geometry:Wt,group:ne}=Yt,ae=Yt.material;ae.allowOverride===!0&&ot!==null&&(ae=ot),Bt.layers.test(mt.layers)&&$f(Bt,K,mt,Wt,ae,ne)}}function $f(U,K,mt,ot,ut,Ot){R!==null&&ut.isNodeMaterial&&R.setObject(U,ut),U.onBeforeRender(T,K,mt,ot,ut,Ot),U.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ut.onBeforeRender(T,K,mt,ot,U,Ot),ut.transparent===!0&&ut.side===ve&&ut.forceSinglePass===!1?(ut.side=ln,ut.needsUpdate=!0,T.renderBufferDirect(mt,K,ot,ut,U,Ot),ut.side=rs,ut.needsUpdate=!0,T.renderBufferDirect(mt,K,ot,ut,U,Ot),ut.side=ve):T.renderBufferDirect(mt,K,ot,ut,U,Ot),U.onAfterRender(T,K,mt,ot,ut,Ot)}function Yf(U){let K=0;for(let mt of U)mt.texture!==null&&K++;return K}function sa(U,K,mt){K.isScene!==!0&&(K=at);let ot=St.get(U),ut=b.state.lights,Ot=b.state.shadowsArray,Yt=ut.state.version,Bt=lt.getParameters(U,ut.state,Ot,K,mt,b.state.lightProbeGridArray),Wt=lt.getProgramCacheKey(Bt),ne=ot.programs;ot.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let ae=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ot.envMap=z.get(U.envMap||ot.environment,ae),ot.envMapRotation=ot.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,ne===void 0&&(U.addEventListener("dispose",he),ne=new Map,ot.programs=ne,ot.programVariants=new Map);let ge=ne.get(Wt);if(ge!==void 0){if(ot.currentProgram===ge&&ot.lightsStateVersion===Yt)return Kf(U,Bt),ge}else Bt.uniforms=lt.getUniforms(U),R!==null&&U.isNodeMaterial&&R.build(U,mt,Bt),U.onBeforeCompile(Bt,T),ge=lt.acquireProgram(Bt,Wt),ne.set(Wt,ge),ot.uniforms=Bt.uniforms;let Jt=ot.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Jt.clippingPlanes=it.uniform),Kf(U,Bt),ot.needsLights=xx(U),ot.lightsStateVersion=Yt,ot.needsLights&&(Jt.ambientLightColor.value=ut.state.ambient,Jt.sunLights.value=ut.state.sun,Jt.sunLightShadows.value=ut.state.sunShadow,Jt.directionalLights.value=ut.state.directional,Jt.directionalLightShadows.value=ut.state.directionalShadow,Jt.spotLights.value=ut.state.spot,Jt.spotLightShadows.value=ut.state.spotShadow,Jt.rectAreaLights.value=ut.state.rectArea,Jt.ltc_1.value=ut.state.rectAreaLTC1,Jt.ltc_2.value=ut.state.rectAreaLTC2,Jt.pointLights.value=ut.state.point,Jt.pointLightShadows.value=ut.state.pointShadow,Jt.hemisphereLights.value=ut.state.hemi,Jt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Jt.sunShadowCascade.value=ut.state.sunShadowCascade,Jt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ut.state.spotLightMatrix,Jt.spotLightMap.value=ut.state.spotLightMap,Jt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ot.numLightProbeGrids=Yf(b.state.lightProbeGridArray),ot.currentProgram=ge,ot.uniformsList=null,ge}function px(U,K,mt,ot,ut){let Ot=St.get(U),Yt=Ot.currentProgram.id+","+ot+","+ut,Bt=Ot.programVariants.get(Yt);return Bt===void 0?(Bt=sa(U,K,mt),Ot.programVariants.set(Yt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=ot,Ot.toneMapping=ut),Bt}function Zf(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=zr.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function Kf(U,K){let mt=St.get(U);mt.outputColorSpace=K.outputColorSpace,mt.batching=K.batching,mt.batchingColor=K.batchingColor,mt.instancing=K.instancing,mt.instancingColor=K.instancingColor,mt.instancingMorph=K.instancingMorph,mt.skinning=K.skinning,mt.morphTargets=K.morphTargets,mt.morphNormals=K.morphNormals,mt.morphColors=K.morphColors,mt.morphTargetsCount=K.morphTargetsCount,mt.numClippingPlanes=K.numClippingPlanes,mt.numIntersection=K.numClipIntersection,mt.vertexAlphas=K.vertexAlphas,mt.vertexTangents=K.vertexTangents,mt.toneMapping=K.toneMapping}function mx(U,K,mt,ot,ut){K.isScene!==!0&&(K=at),At.resetTextureUnits();let Ot=K.fog,Yt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Bt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xe.workingColorSpace,Wt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,ne=z.get(ot.envMap||Yt,Wt),ae=ot.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ge=!!mt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!mt.morphAttributes.position,fe=!!mt.morphAttributes.normal,He=!!mt.morphAttributes.color,Ae=bi;ot.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let Te=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,hn=Te!==void 0?Te.length:0,Zt=St.get(ot),yn=b.state.lights;if(Dt===!0&&(Vt===!0||U!==O)){let Pe=U===O&&ot.id===k;it.setState(ot,U,Pe)}let Me=!1,Ts=!1;ot.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==yn.state.version||ut.isBatchedMesh&&Zt.batching===!1||!ut.isBatchedMesh&&Zt.batching===!0||ut.isBatchedMesh&&Zt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Zt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Zt.instancing===!1||!ut.isInstancedMesh&&Zt.instancing===!0||ut.isSkinnedMesh&&Zt.skinning===!1||!ut.isSkinnedMesh&&Zt.skinning===!0||ut.isInstancedMesh&&Zt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Zt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Zt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Zt.instancingMorph===!1&&ut.morphTexture!==null||Zt.envMap!==ne||ot.fog===!0&&Zt.fog!==Ot||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==it.numPlanes||Zt.numIntersection!==it.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==ge||Zt.morphTargets!==Jt||Zt.morphNormals!==fe||Zt.morphColors!==He||Zt.morphTargetsCount!==hn||Zt.numLightProbeGrids!==Yf(b.state.lightProbeGridArray)?Me=!0:(Zt.outputColorSpace!==Bt||Zt.toneMapping!==Ae)&&(Ts=!0):(Me=!0,Zt.__version=ot.version);let un=Zt.currentProgram;(Me===!0||Ts===!0)&&(un=Ts===!0?px(ot,K,ut,Bt,Ae):sa(ot,K,ut),R&&ot.isNodeMaterial&&R.onUpdateProgram(ot,un,Zt));let ko=!1,$i=!1,As=!1,ye=un.getUniforms(),nn=Zt.uniforms;if(tt.useProgram(un.program)&&(ko=!0,$i=!0,As=!0),ot.id!==k&&(k=ot.id,$i=!0),ko||O!==U){tt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ye.setValue(B,"projectionMatrix",U.projectionMatrix),ye.setValue(B,"viewMatrix",U.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(B,j.setFromMatrixPosition(U.matrixWorld)),Q.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ye.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),O!==U&&(O=U,$i=!0,As=!0)}if(Zt.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(B,"sunShadowMap",yn.state.sunShadowMap,At),yn.state.directionalShadowMap.length>0&&ye.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,At),yn.state.spotShadowMap.length>0&&ye.setValue(B,"spotShadowMap",yn.state.spotShadowMap,At),yn.state.pointShadowMap.length>0&&ye.setValue(B,"pointShadowMap",yn.state.pointShadowMap,At)),ut.isSkinnedMesh){ye.setOptional(B,ut,"bindMatrix"),ye.setOptional(B,ut,"bindMatrixInverse");let Pe=ut.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ye.setValue(B,"boneTexture",Pe.boneTexture,At))}ut.isBatchedMesh&&(ye.setOptional(B,ut,"batchingTexture"),ye.setValue(B,"batchingTexture",ut._matricesTexture,At),ye.setOptional(B,ut,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",ut._indirectTexture,At),ye.setOptional(B,ut,"batchingColorTexture"),ut._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",ut._colorsTexture,At));let jn=mt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&G.update(ut,mt,un),($i||Zt.receiveShadow!==ut.receiveShadow)&&(Zt.receiveShadow=ut.receiveShadow,ye.setValue(B,"receiveShadow",ut.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(nn.envMapIntensity.value=K.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=gM()),$i){if(ye.setValue(B,"toneMappingExposure",T.toneMappingExposure),Zt.needsLights&&gx(nn,As),Ot&&ot.fog===!0&&yt.refreshFogUniforms(nn,Ot),yt.refreshMaterialUniforms(nn,ot,ct,dt,b.state.transmissionRenderTarget[U.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Pe=y,je=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Pe.textures[je]=fi.texture,Pe.min[je]=fi.boundingBox.min,Pe.max[je]=fi.boundingBox.max,Pe.resolution[je]=fi.resolution,Pe.intensity[je]=fi.intensity,je++);for(let fi in Pe)Pe[fi].length=je;nn.probesSH.value=Pe.textures,nn.probesMin.value=Pe.min,nn.probesMax.value=Pe.max,nn.probesResolution.value=Pe.resolution,nn.probesIntensity.value=Pe.intensity}zr.upload(B,Zf(Zt),nn,At)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(zr.upload(B,Zf(Zt),nn,At),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ye.setValue(B,"center",ut.center),ye.setValue(B,"modelViewMatrix",ut.modelViewMatrix),ye.setValue(B,"normalMatrix",ut.normalMatrix),ye.setValue(B,"modelMatrix",ut.matrixWorld),ot.uniformsGroups!==void 0){let Pe=ot.uniformsGroups;for(let je=0,fi=Pe.length;je<fi;je++){let jf=Pe[je];Ft.update(jf,un),Ft.bind(jf,un)}}return un}function gx(U,K){U.ambientLightColor.needsUpdate=K,U.sunLights.needsUpdate=K,U.sunLightShadows.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function xx(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,K,mt){let ot=St.get(U);ot.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),St.get(U.texture).__webglTexture=K,St.get(U.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:mt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){let mt=St.get(U);mt.__webglFramebuffer=K,mt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,mt=0){D=U,F=K,P=mt;let ot=null,ut=!1,Ot=!1;if(U){let Bt=St.get(U);if(Bt.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(B.FRAMEBUFFER,Bt.__webglFramebuffer),W.copy(U.viewport),q.copy(U.scissor),X=U.scissorTest,tt.viewport(W),tt.scissor(q),tt.setScissorTest(X),k=-1;return}else if(Bt.__webglFramebuffer===void 0)At.setupRenderTarget(U);else if(Bt.__hasExternalTextures)At.rebindTextures(U,St.get(U.texture).__webglTexture,St.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ae=U.depthTexture;if(Bt.__boundDepthTexture!==ae){if(ae!==null&&St.has(ae)&&(U.width!==ae.image.width||U.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(U)}}let Wt=U.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let ne=St.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ne[K])?ot=ne[K][mt]:ot=ne[K],ut=!0):U.samples>0&&At.useMultisampledRTT(U)===!1?ot=St.get(U).__webglMultisampledFramebuffer:Array.isArray(ne)?ot=ne[mt]:ot=ne,W.copy(U.viewport),q.copy(U.scissor),X=U.scissorTest}else W.copy(ht).multiplyScalar(ct).round(),q.copy(xt).multiplyScalar(ct).round(),X=It;if(mt!==0&&(ot=C),tt.bindFramebuffer(B.FRAMEBUFFER,ot)&&tt.drawBuffers(U,ot),tt.viewport(W),tt.scissor(q),tt.setScissorTest(X),ut){let Bt=St.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+K,Bt.__webglTexture,mt)}else if(Ot){let Bt=K;for(let Wt=0;Wt<U.textures.length;Wt++){let ne=St.get(U.textures[Wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,mt,Bt)}}else if(U!==null&&mt!==0){let Bt=St.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,mt)}k=-1};function Jf(U){let K=St.get(U);return(K.__readFormat!==U.format||K.__readType!==U.type)&&(K.__readFormat=U.format,K.__readType=U.type,K.__formatReadable=Q.textureFormatReadable(U.format),K.__typeReadable=Q.textureTypeReadable(U.type)),K}this.readRenderTargetPixels=function(U,K,mt,ot,ut,Ot,Yt,Bt=0){if(!(U&&U.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let ne=tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);tt.bindFramebuffer(B.READ_FRAMEBUFFER,Wt);try{let ae=U.textures[Bt],ge=ae.format,Jt=ae.type;U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Bt);let fe=Jf(ae);if(fe.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-ot&&mt>=0&&mt<=U.height-ut&&B.readPixels(K,mt,ot,ut,Lt.convert(ge),Lt.convert(Jt),Ot)}finally{tt.bindFramebuffer(B.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(U,K,mt,ot,ut,Ot,Yt,Bt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(K>=0&&K<=U.width-ot&&mt>=0&&mt<=U.height-ut){let ne=tt.getBoundFramebuffer(B.READ_FRAMEBUFFER);tt.bindFramebuffer(B.READ_FRAMEBUFFER,Wt);let ae=U.textures[Bt],ge=ae.format,Jt=ae.type;U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Bt);let fe=Jf(ae);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,Ot.byteLength,B.STREAM_READ),B.readPixels(K,mt,ot,ut,Lt.convert(ge),Lt.convert(Jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),tt.bindFramebuffer(B.READ_FRAMEBUFFER,ne);let Ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Mp(B,Ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ot),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(He),B.deleteSync(Ae),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,mt=0){let ot=Math.pow(2,-mt),ut=Math.floor(U.image.width*ot),Ot=Math.floor(U.image.height*ot),Yt=K!==null?K.x:0,Bt=K!==null?K.y:0;At.setTexture2D(U,0),tt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,mt,0,0,Yt,Bt,ut,Ot),tt.unbindTexture()},this.copyTextureToTexture=function(U,K,mt=null,ot=null,ut=0,Ot=0){let Yt,Bt,Wt,ne,ae,ge,Jt,fe,He,Ae=U.isCompressedTexture?U.mipmaps[Ot]:U.image;if(mt!==null)Yt=mt.max.x-mt.min.x,Bt=mt.max.y-mt.min.y,Wt=mt.isBox3?mt.max.z-mt.min.z:1,ne=mt.min.x,ae=mt.min.y,ge=mt.isBox3?mt.min.z:0;else{let ye=Math.pow(2,-ut);Yt=Math.floor(U.width*ye),Bt=Math.floor(U.height*ye),U.isDataArrayTexture?Wt=Ae.depth:U.isData3DTexture?Wt=Math.floor(Ae.depth*ye):Wt=1,ne=0,ae=0,ge=0}ot!==null?(Jt=ot.x,fe=ot.y,He=ot.z):(Jt=0,fe=0,He=0);let Te=Lt.convert(K.format),hn=Lt.convert(K.type),Zt;K.isData3DTexture?(At.setTexture3D(K,0),Zt=B.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(At.setTexture2DArray(K,0),Zt=B.TEXTURE_2D_ARRAY):(At.setTexture2D(K,0),Zt=B.TEXTURE_2D),tt.activeTexture(B.TEXTURE0),tt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,K.flipY),tt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),tt.pixelStorei(B.UNPACK_ALIGNMENT,K.unpackAlignment);let yn=tt.getParameter(B.UNPACK_ROW_LENGTH),Me=tt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ts=tt.getParameter(B.UNPACK_SKIP_PIXELS),un=tt.getParameter(B.UNPACK_SKIP_ROWS),ko=tt.getParameter(B.UNPACK_SKIP_IMAGES);tt.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),tt.pixelStorei(B.UNPACK_SKIP_PIXELS,ne),tt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),tt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let $i=U.isDataArrayTexture||U.isData3DTexture,As=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){let ye=St.get(U),nn=St.get(K),jn=St.get(ye.__renderTarget),Pe=St.get(nn.__renderTarget);tt.bindFramebuffer(B.READ_FRAMEBUFFER,jn.__webglFramebuffer),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let je=0;je<Wt;je++)$i&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(U).__webglTexture,ut,ge+je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(K).__webglTexture,Ot,He+je)),B.blitFramebuffer(ne,ae,ne+Yt,ae+Bt,Jt,fe,Jt+Yt,fe+Bt,B.DEPTH_BUFFER_BIT,B.NEAREST);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ut!==0||U.isRenderTargetTexture||St.has(U)){let ye=St.get(U),nn=St.get(K);tt.bindFramebuffer(B.READ_FRAMEBUFFER,N),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let jn=0;jn<Wt;jn++)$i?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.__webglTexture,ut,ge+jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,ut),As?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,Ot,He+jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,Ot),ut!==0?B.blitFramebuffer(ne,ae,ne+Yt,ae+Bt,Jt,fe,Jt+Yt,fe+Bt,B.COLOR_BUFFER_BIT,B.NEAREST):As?B.copyTexSubImage3D(Zt,Ot,Jt,fe,He+jn,ne,ae,Yt,Bt):B.copyTexSubImage2D(Zt,Ot,Jt,fe,ne,ae,Yt,Bt);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else As?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Zt,Ot,Jt,fe,He,Yt,Bt,Wt,Te,hn,Ae.data):K.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,Ot,Jt,fe,He,Ae.width,Ae.height,Wt,Te,Ae.data):B.texSubImage3D(Zt,Ot,Jt,fe,He,Yt,Bt,Wt,Te,hn,Ae):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ot,Jt,fe,Yt,Bt,Te,hn,Ae.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ot,Jt,fe,Ae.width,Ae.height,Te,Ae.data):B.texSubImage2D(B.TEXTURE_2D,Ot,Jt,fe,Yt,Bt,Te,hn,Ae);tt.pixelStorei(B.UNPACK_ROW_LENGTH,yn),tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me),tt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ts),tt.pixelStorei(B.UNPACK_SKIP_ROWS,un),tt.pixelStorei(B.UNPACK_SKIP_IMAGES,ko),Ot===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&B.generateMipmap(Zt),tt.unbindTexture()},this.initRenderTarget=function(U){St.get(U).__webglFramebuffer===void 0&&At.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?At.setTextureCube(U,0):U.isData3DTexture?At.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?At.setTexture2DArray(U,0):At.setTexture2D(U,0),tt.unbindTexture()},this.resetState=function(){F=0,P=0,D=null,tt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ad=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.05,steerReturn:1.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.35,steerReturn:1.7}];var Rd=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var Zc=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((i,t)=>({type:"turbine",x:-30.5,z:i,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Cd=.008333333333333333,Vi=Math.PI*2,le=(i,t,e)=>i<t?t:i>e?e:i;var cs=(i,t,e)=>{let n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)};var sn=i=>(i=(i+Math.PI)%Vi,i<0&&(i+=Vi),i-Math.PI),Gs=(i,t)=>1-Math.exp(-i/t);var xM=9.81,Pd={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},De=Pd,fo=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*De.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?De.relaxLenTracks:De.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*cs(4,e.maxSpeed+1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let s=this.def,r=le(+t.throttle||0,-1,1),a=le(+t.steer||0,-1,1),o=le(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=a*c*(t.cap>0&&t.cap<1?t.cap:1),f=a>.05?1:a<-.05?-1:0;f!==0&&f===this._holdSign?this._hold=Math.min(1,this._hold+n/De.holdTime):f!==0?(this._holdSign=f,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let u=h-this.steer,m=this.steer;if(u!==0){let ht=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,xt;if(ht){let Tt=1/(1+l/15*(l/15)),zt=!t.analog&&Math.abs(a)>=.999;xt=s.steerRate*Tt*(zt?De.rate0+(1-De.rate0)*this._hold:1)}else{let Tt=.3+.7*Math.min(1,Math.abs(u)/.1);xt=s.steerReturn*(.55+.45*Math.min(1,l/3))*Tt}let It=xt*n;this.steer=Math.abs(u)<=It?h:this.steer+(u>0?It:-It)}this.articulated&&(this.artic=this.steer);let d=o,x=r>.02?1:r<-.02?-1:0;x!==0&&x!==this.gear?this.v*this.gear>.05?(d=Math.max(d,Math.abs(r)),this._beat=0):(d=Math.max(d,.6),this._beat+=n,this._beat>=De.shiftBeat&&(this.gear=x,this._beat=0)):this._beat=0;let p=this.gear,g=d<.02&&Math.abs(r)>.02&&r*p>0,v=this.v*p,M=p>0?t.boost?s.maxSpeed:s.workSpeed:s.reverseSpeed,y=g?Math.abs(r)*M:0,w=0,b=0;if(g){b=y-v;let ht=De.govKp*b;(ht<1||b<0)&&(this._gi=le(this._gi+De.govKi*b*n,0,1)),w=le(ht+this._gi,0,1)}else this._gi=0;this.demand=w,this.power+=(w-this.power)*Gs(n,w>this.power?De.tauUp:De.tauDown),this.power<1e-4&&w===0&&(this.power=0);let _=this.power,S=this.mu*xM,E=_*this.pm/Math.max(v,De.vPowerFloor);this._aDrive+=(Math.min(S,E)-this._aDrive)*Gs(n,De.thrustTau),_===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(d-this._brake)*Gs(n,De.brakeTau),d===0&&this._brake<.001&&(this._brake=0);let A=Math.abs(this.kappa),R=(this.tracked?.07:.028)*l*l*A,C=e*this.draftRef*(.45+.55*l/s.workSpeed),N=De.roll0+De.roll1*l+(De.eng0+De.eng1*l)*(1-_)+R+C+De.brake*this._brake;g&&b<-.3&&(N+=De.retard*le((-b-.3)/1.2,0,1));let L=this.v+p*T*n,F=N*n;L>F?L-=F:L<-F?L+=F:L=0,this.accel=(L-this.v)/n,this.v=L,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=le((E>S?.35+.65*cs(1,4,E/S):.35*E/S)*(this.tracked?.5:1)*(_>.02?1:0),0,1);let P=w>=1&&b>.4&&v>1.5?le((b-.4)/2.5,0,1):0,D=.22+.36*Math.abs(r)+.34*_+(t.boost&&g?.06:0)-.26*le(w-_,0,1)*Math.min(1,v/2+e)-.2*P;this.rpm+=(le(D,.16,1)-this.rpm)*Gs(n,.16);let k=this.curvatureFor(this.steer),O=Math.abs(this.v);this.kappa+=(k-this.kappa)*(1-Math.exp(-n*(O/this.relax+1/De.relaxTau0))),k===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let W=-this.v*this.kappa;if(this.articulated){let ht=(this.steer-m)/n,xt=this.L*.5;W+=.3*(xt*ht)/(xt*Math.cos(this.steer)+xt)}let q=W*n,X=q*.5,H=Math.abs(X)<1e-6?1-X*X/6:Math.sin(X)/X,Y=this.v*n*H,rt=this.yaw+X;this.x-=Math.sin(rt)*Y,this.z-=Math.cos(rt)*Y,this.yaw+=q,this.yawRate=W,this.dist+=O*n,this.wheelAngle+=this.v*n/this.wheelR;let dt=De.bodyW,ct=De.bodyZeta,vt=le(De.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),Pt=le(-De.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(dt*dt*(vt-this.pitch)-2*ct*dt*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(dt*dt*(Pt-this.roll)-2*ct*dt*this.rollV)*n,this.roll+=this.rollV*n}};var vM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},Ei=vM,dm=Object.freeze([]),Hr=128,Id=(()=>{let i=new Float64Array(Hr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Hr;n++)t+=.5*(e((n-1)/Hr)+e(n/Hr)),i[n]=t;for(let n=0;n<=Hr;n++)i[n]/=t;return i})();function _M(i){if(i<=0)return 0;if(i>=1)return 1;let t=i*Hr,e=t|0;return Id[e]+(Id[e+1]-Id[e])*(t-e)}var Ws=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=dm,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(s=>t&s.bit).map(s=>({a:Math.min(s.a,s.b),b:Math.max(s.a,s.b)})).sort((s,r)=>s.a-r.a);e=[];for(let s of n){let r=e[e.length-1];r&&s.a<=r.b+1e-6?r.b=Math.max(r.b,s.b):e.push({a:s.a,b:s.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=Ei.downAt&&this.flip>=1?this.flatSegments():dm}strokes(){return this._strokes}step(t,e,n,s){this._savePrev();let r=this.def,a=null;if(this.T>0){let S=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&S!==this.clock&&(T=S>this.clock?1:-1),T!==0&&this.clockV===0&&s){s.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let R of this.secs)R.hinged&&(this.wings[R.id].flexV+=T>0?-.5:.35)}let A=Ei.clockAccel*n;this.clockV+=le(T-this.clockV,-A,A),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,a="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,a="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let o=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=Ei.flexW,c=Ei.flexZeta,h=!1;for(let S of this.secs){let E=this.wings[S.id];if(S.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:le((this.clock-S.delay)/S.dur,0,1),A=S.foldAngle*(1-_M(T)),R=(A-E.ref)/n;E.flexV-=Ei.flexC*(R-E.refV),T!==E.t&&(T>=1?(h=!0,s&&s.push({type:"wing-down",x:this.x,z:this.z,section:S.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=A,E.refV=R}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*n,E.flex+=E.flexV*n,S.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),a&&s&&s.push({type:a,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,s&&s.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let f=t.v<-.15,u=this.targetLower&&!o&&this.flip>=1?f?.5:1:0,m=1.2/r.lowerTime,d=m/(.3*r.lowerTime),x=u-this.lower,p=x>0?m:Math.max(-m,x*9);this.lowerV+=le(p-this.lowerV,-d*n,d*n);let g=this.lower>=Ei.downAt;if(this.lower+=this.lowerV*n,this.lower>=u&&this.lowerV>0){let S=this.lowerV;if(this.lower=u,this.lowerV=0,u>=1){s&&s.push({type:"lower",x:this.x,z:this.z,speed:S});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<Ei.downAt&&(s&&s.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let v=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=v.x+Math.sin(this.yaw)*M,this.z=v.z+Math.cos(this.yaw)*M;else{let S=v.x-this.x,E=v.z-this.z;if(Math.hypot(S,E)>1e-9){let A=this.yaw+sn(Math.atan2(-S,-E)-this.yaw),R=sn(A-t.yaw);R>1.25?A=t.yaw+1.25+(A-t.yaw-R):R<-1.25&&(A=t.yaw-1.25+(A-t.yaw-R)),this.yaw=A,this.x=v.x+Math.sin(A)*M,this.z=v.z+Math.cos(A)*M}}let y=this.segments(),w=y.length>0&&t.v>Ei.minCutSpeed;this._strokes.length=0,w?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),w!==this.working&&(this.working=w,s&&s.push({type:w?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,_=this.flatSegments();for(let S=0;S<_.length;S++)b+=_[S].b-_[S].a;this.cutWidth=w?b:0,this.load=cs(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,s=this.z-this._lz,r=Math.hypot(n,s),a=Math.abs(this.yaw-this._lyaw);if(!t&&r<Ei.strokeDist&&a<Ei.strokeAngle||r<1e-5&&a<1e-5)return;let o=this._lyaw,l=this.yaw,c=Math.cos(o),h=-Math.sin(o),f=Math.cos(l),u=-Math.sin(l),m=(o+l)*.5,d=-Math.sin(m),x=-Math.cos(m),p=n*d+s*x,g=(f-c)*d+(u-h)*x,v=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,y=this.s+r,w=this._cutSegs;for(let b=0;b<w.length;b++){let _=w[b].a,S=w[b].b;v>_+.02&&v<S-.02?(this._push(_,v,c,h,f,u,M,y,e,p+_*g<0),this._push(v,S,c,h,f,u,M,y,e,p+S*g<0)):this._push(_,S,c,h,f,u,M,y,e,p+(_+S)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,s,r,a,o,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*s},r0:{x:this._lx+e*n,z:this._lz+e*s},l1:{x:this.x+t*r,z:this.z+t*a},r1:{x:this.x+e*r,z:this.z+e*a},a:t,b:e,s0:o,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var Jc=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,s,r,a){let o=this._last[e];if(this._lastPass[e]!==t&&(o=-1),o>=0){let c=n-this.px[o],h=s-this.pz[o];if(c*c+h*h<(a?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=s,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=o,o>=0){this.nxt[o]=l;let c=Math.floor(this.px[o]/4)+4096<<13|Math.floor(this.pz[o]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(o)}this._last[e]=l,this._lastPass[e]=t}};function fm(i,t,e,n,s){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4),c=n*n,h=!1;for(let f=r;f<=a;f++)for(let u=o;u<=l;u++){let m=i.buckets.get(f+4096<<13|u+4096);if(m)for(let d=0;d<m.length;d++){let x=m[d],p=i.nxt[x],g=i.px[p]-i.px[x],v=i.pz[p]-i.pz[x],M=g*g+v*v;if(M<1e-8)continue;let y=((t-i.px[x])*g+(e-i.pz[x])*v)/M;y=y<0?0:y>1?1:y;let w=i.px[x]+y*g,b=i.pz[x]+y*v,_=(t-w)*(t-w)+(e-b)*(e-b);if(_>=c)continue;let S=1/Math.sqrt(M);c=_,h=!0,s.x=w,s.z=b,s.nx=v*S,s.nz=-g*S}}return h}function Kc(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function pm(){return{L:{line:Kc(),orbit:Kc()},R:{line:Kc(),orbit:Kc()}}}var Ti={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function mm(i,t,e,n,s,r=-1,a=-1){let o=e.flatSegments(),l=o[0].a,c=o[o.length-1].b,h=t.yaw,f=t.x,u=t.z,m=-Math.sin(h),d=-Math.cos(h),x=Math.cos(h),p=-Math.sin(h),g=e.yaw,v=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),w=-Math.cos(g),b=t.def.rearAxleToHitch,_=e.def.hitchToWork,S=b+_,E=e.trailed,T=t.minRadius(0)*1.02,A=i.passEdges,R=e._cut?e.passId:-1,C=e.s;for(let N=0;N<2;N++){let L=N?c:l,F=N?1:-1,P=Math.abs(L),D=N?s.R:s.L,k=D.line,O=D.orbit;k.valid=!1,O.valid=!1;let W=e.x+L*v,q=e.z+L*M,X=F*v,H=F*M,Y=(ht,xt,It,Tt,zt,Dt,Vt,qt)=>{let j=It*x+Tt*p>=0?1:-1,bt=(f-zt)*It+(u-Dt)*Tt-(Vt-P);ht.valid=!0,ht.kind=xt,ht.eTip=qt,ht.ov=Vt,ht.dev=qt-Vt,ht.kff=0,ht.eR=bt*j,ht.sinPsi=j*(m*It+d*Tt),ht.c=0,ht.Ra=0,ht.pole=-1},rt=(ht,xt,It,Tt,zt,Dt,Vt,qt,j)=>{let bt=(It-f)*x+(Tt-u)*p>0?1:-1,at=zt-Vt*Dt,_t=F===bt,pt;if(E){let Q=_t?at+P:at-P,tt=Q*Q+_*_-b*b;if(Q<=0||tt<=0)return!1;pt=Math.sqrt(tt)}else{let Q=at*at-S*S;if(Q<=0)return!1;pt=_t?P+Math.sqrt(Q):Math.sqrt(Q)-P}if(!(pt>=T))return!1;let B=It-f,$=Tt-u,et=Math.hypot(B,$);return et<1e-6?!1:(ht.valid=!0,ht.kind=xt,ht.eTip=qt,ht.ov=Vt,ht.dev=qt-Vt,ht.kff=bt/pt,ht.eR=-bt*(et-pt),ht.sinPsi=bt*(m*B+d*$)/et,ht.c=bt,ht.Ra=pt,ht.pole=j,ht.r=et,ht.ahead=m*B+d*$,et>pt?(ht.dT=Math.sqrt(et*et-pt*pt),ht.sinT=Math.sin(Math.atan2(-B,-$)+bt*Math.asin(pt/et)-h)):(ht.dT=0,ht.sinT=ht.sinPsi),!0)},dt=n,ct=i.edges;for(let ht=0;ht<ct.length;ht++){let xt=ct[ht];if(X*xt.nx+H*xt.nz<.8)continue;let It=(W-xt.x0)*xt.dx+(q-xt.z0)*xt.dz;if(It<0||It>xt.len)continue;let Tt=(W-xt.x0)*xt.nx+(q-xt.z0)*xt.nz,zt=Math.abs(Tt-Ti.boundaryOverlap);zt<dt&&(dt=zt,Y(k,"edge",xt.nx,xt.nz,W-Tt*xt.nx,q-Tt*xt.nz,Ti.boundaryOverlap,Tt))}if(A.n>1){let ht=n+.6,xt=Math.floor((W-ht)/4),It=Math.floor((W+ht)/4),Tt=Math.floor((q-ht)/4),zt=Math.floor((q+ht)/4),Dt=-1,Vt=0,qt=0,j=0,bt=0,at=0,_t=Ti.overlap;for(let pt=xt;pt<=It;pt++)for(let B=Tt;B<=zt;B++){let $=A.buckets.get(pt+4096<<13|B+4096);if($)for(let et=0;et<$.length;et++){let Q=$[et],tt=A.nxt[Q];if(A.pass[Q]===R&&A.ps[Q]>C-8)continue;let Et=A.px[tt]-A.px[Q],St=A.pz[tt]-A.pz[Q],At=Et*Et+St*St;if(At<1e-8)continue;let z=((W-A.px[Q])*Et+(q-A.pz[Q])*St)/At;if(z<0||z>1)continue;let I=1/Math.sqrt(At),Z=St*I,nt=-Et*I,lt=Z*X+nt*H;if(lt<0&&(Z=-Z,nt=-nt,lt=-lt),lt<.85)continue;let yt=A.px[Q]+z*Et,Mt=A.pz[Q]+z*St,st=(W-yt)*Z+(q-Mt)*nt,it=Math.abs(st-_t);if(it>=dt)continue;let wt=(Et*y+St*w)*I>=0?I:-I,Ut=yt+Et*wt*1.2,G=Mt+St*wt*1.2,ft=i.stateAt(Ut+Z*.4,G+nt*.4);ft!==2&&ft!==4||i.stateAt(Ut-Z*.5,G-nt*.5)===1&&(dt=it,Dt=Q,Vt=Z,qt=nt,j=yt,bt=Mt,at=st)}}if(Dt>=0){let pt=Dt,B=Dt;for(let et=0;et<5;et++)A.prv[pt]>=0&&(pt=A.prv[pt]),A.nxt[B]>=0&&(B=A.nxt[B]);let $=!1;if(pt!==Dt&&B!==Dt){let et=A.px[pt],Q=A.pz[pt],tt=A.px[Dt],Et=A.pz[Dt],St=A.px[B],At=A.pz[B],z=(tt-et)*(At-Q)-(Et-Q)*(St-et),I=Math.hypot(tt-et,Et-Q),Z=Math.hypot(St-tt,At-Et),nt=Math.hypot(St-et,At-Q),lt=2*z/(I*Z*nt+1e-12);if(Math.abs(lt)>1/150){let yt=2*(et*(Et-At)+tt*(At-Q)+St*(Q-Et)),Mt=et*et+Q*Q,st=tt*tt+Et*Et,it=St*St+At*At,wt=(Mt*(Et-At)+st*(At-Q)+it*(Q-Et))/yt,Ut=(Mt*(St-tt)+st*(et-St)+it*(tt-et))/yt,G=Math.hypot(j-wt,bt-Ut),ft=Vt*(wt-j)+qt*(Ut-bt)>0?1:-1;$=rt(k,"line",wt,Ut,G,ft,_t,at,-1)}}$||Y(k,"line",Vt,qt,j,bt,_t,at)}}let vt=i.obstacles,Pt=24;for(let ht=0;ht<vt.length;ht++){let xt=vt[ht],It=xt.x-W,Tt=xt.z-q,zt=Math.hypot(It,Tt);if(zt<1e-6)continue;let Dt=xt.keepR-zt,Vt=Math.abs(Dt-Ti.ringOverlap);if(r===ht&&a===N){if(Vt<26&&rt(O,"orbit",xt.x,xt.z,xt.keepR,1,Ti.ringOverlap,Dt,ht))break;continue}zt>xt.keepR+Pt+1||X*It+H*Tt<=0||Vt<Pt&&rt(O,"orbit",xt.x,xt.z,xt.keepR,1,Ti.ringOverlap,Dt,ht)&&(Pt=Vt)}}return s}var Ld=0,An=1,Dd=2,Nd=3,yM=4,bM=5,_e=16,jc=.08,Je=1e-9,Qc=2,th=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,s=-1/0,r=1/0,a=-1/0;for(let[h,f]of e)h<n&&(n=h),h>s&&(s=h),f<r&&(r=f),f>a&&(a=f);this.bounds={minX:n,maxX:s,minZ:r,maxZ:a};let o=this.cell;this.minX=Math.floor(n/o)*o-o,this.minZ=Math.floor(r/o)*o-o,this.nx=Math.ceil((s-this.minX)/o)+1,this.nz=Math.ceil((a-this.minZ)/o)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/_e),this.bnz=Math.ceil(this.nz/_e),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let f=e[h],u=e[(h+1)%e.length];l+=f[0]*u[1]-u[0]*f[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let f=e[h],u=e[(h+1)%e.length],m=Math.hypot(u[0]-f[0],u[1]-f[1]),d=(u[0]-f[0])/m,x=(u[1]-f[1])/m;this.edges.push({x0:f[0],z0:f[1],x1:u[0],z1:u[1],dx:d,dz:x,len:m,nx:x*c,nz:-d*c})}this.obstacles=t.obstacles||[],this.passEdges=new Jc,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:s}=this;if(this._init)s.set(this._init);else{let o=this.def.polygon,l=o.length,c=[];for(let h=0;h<e;h++){let f=this.minZ+(h+.5)*n;c.length=0;for(let u=0;u<l;u++){let m=o[u],d=o[(u+1)%l];m[1]>f!=d[1]>f&&c.push(m[0]+(f-m[1])/(d[1]-m[1])*(d[0]-m[0]))}c.sort((u,m)=>u-m);for(let u=0;u+1<c.length;u+=2){let m=Math.max(0,Math.ceil((c[u]-this.minX)/n-.5)),d=Math.min(t-1,Math.floor((c[u+1]-this.minX)/n-.5-1e-12));for(let x=m;x<=d;x++)s[h*t+x]=An}}for(let h of this.obstacles){let f=h.keepR,u=Math.max(0,Math.floor((h.x-f-this.minX)/n)),m=Math.min(t-1,Math.ceil((h.x+f-this.minX)/n)),d=Math.max(0,Math.floor((h.z-f-this.minZ)/n)),x=Math.min(e-1,Math.ceil((h.z+f-this.minZ)/n));for(let p=d;p<=x;p++)for(let g=u;g<=m;g++){let v=this.minX+(g+.5)*n-h.x,M=this.minZ+(p+.5)*n-h.z,y=v*v+M*M,w=p*t+g;s[w]!==Ld&&(y<h.towerR*h.towerR?s[w]=bM:y<f*f&&(s[w]=Nd))}}this._init=s.slice()}this.blocks.fill(0);let r=0;for(let o=0;o<e;o++)for(let l=0;l<t;l++)s[o*t+l]===An&&(r++,this.blocks[(o/_e|0)*this.bnx+(l/_e|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let a=this.dirtyRegion;a.x0=0,a.z0=0,a.x1=t-1,a.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),s=Math.floor((e-this.minZ)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?Ld:this.state[s*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===An||n===Nd}inside(t,e){let n=this.def.polygon,s=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let o=n[r][0],l=n[r][1],c=n[a][0],h=n[a][1];l>e!=h>e&&t<(c-o)*(e-l)/(h-l)+o&&(s=!s)}return s}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,s=this.nx,r=this.nz,a=this.minX,o=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,f=t.r0.x,u=t.r0.z,m=t.r1.x,d=t.r1.z,x=t.l1.x,p=t.l1.z,g=f-c,v=u-h,M=Math.hypot(g,v);M>1e-9&&(g*=jc/M,v*=jc/M,c-=g,h-=v,f+=g,u+=v),g=m-x,v=d-p,M=Math.hypot(g,v),M>1e-9&&(g*=jc/M,v*=jc/M,x-=g,p-=v,m+=g,d+=v);let y=Math.min(h,u,d,p),w=Math.max(h,u,d,p),b=Math.ceil((y-o)/n-.5-Je),_=Math.floor((w-o)/n-.5+Je);b<0&&(b=0),_>r-1&&(_=r-1);let S=0,E=0,T=0,A=s,R=-1;for(let N=b;N<=_;N++){let L=o+(N+.5)*n,F=1/0,P=-1/0,D;if(h<=L+Je&&u>=L-Je||u<=L+Je&&h>=L-Je)if(Math.abs(u-h)<1e-12)c<F&&(F=c),c>P&&(P=c),f<F&&(F=f),f>P&&(P=f);else{let H=(L-h)/(u-h);H=H<0?0:H>1?1:H,D=c+H*(f-c),D<F&&(F=D),D>P&&(P=D)}if(u<=L+Je&&d>=L-Je||d<=L+Je&&u>=L-Je)if(Math.abs(d-u)<1e-12)f<F&&(F=f),f>P&&(P=f),m<F&&(F=m),m>P&&(P=m);else{let H=(L-u)/(d-u);H=H<0?0:H>1?1:H,D=f+H*(m-f),D<F&&(F=D),D>P&&(P=D)}if(d<=L+Je&&p>=L-Je||p<=L+Je&&d>=L-Je)if(Math.abs(p-d)<1e-12)m<F&&(F=m),m>P&&(P=m),x<F&&(F=x),x>P&&(P=x);else{let H=(L-d)/(p-d);H=H<0?0:H>1?1:H,D=m+H*(x-m),D<F&&(F=D),D>P&&(P=D)}if(p<=L+Je&&h>=L-Je||h<=L+Je&&p>=L-Je)if(Math.abs(h-p)<1e-12)x<F&&(F=x),x>P&&(P=x),c<F&&(F=c),c>P&&(P=c);else{let H=(L-p)/(h-p);H=H<0?0:H>1?1:H,D=x+H*(c-x),D<F&&(F=D),D>P&&(P=D)}if(P<F)continue;let k=Math.ceil((F-a)/n-.5-Je),O=Math.floor((P-a)/n-.5+Je);if(k<0&&(k=0),O>s-1&&(O=s-1),O<k)continue;let W=N*s,q=(N/_e|0)*this.bnx,X=!1;for(let H=k;H<=O;H++){let Y=l[W+H];Y===An?(l[W+H]=Dd,S++,this.blocks[q+(H/_e|0)]--,X=!0):Y===Dd?E++:Y===Nd&&(l[W+H]=yM,T++,X=!0)}if(X){k<A&&(A=k),O>R&&(R=O);let H=this.dirtyRegion;N<H.z0&&(H.z0=N),N>H.z1&&(H.z1=N)}}if(S||T){this.remaining-=S,this.version++,this.dirty=!0;let N=this.dirtyRegion;A<N.x0&&(N.x0=A),R>N.x1&&(N.x1=R)}let C=n*n;return e.fresh=S*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:s,nx:r,nz:a,state:o}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let f=r+1>>1,u=a+1>>1,m=this._occ||(this._occ=new Uint8Array(f*u));m.fill(0);for(let d=0;d<n.length;d++){if(!n[d])continue;let x=d%t,p=d/t|0,g=Math.min(r,(x+1)*_e),v=Math.min(a,(p+1)*_e);for(let M=p*_e;M<v;M++)for(let y=x*_e;y<g;y++)o[M*r+y]===An&&(m[(M>>1)*f+(y>>1)]=1)}for(let d=0;d<m.length;d++){if(m[d]!==1)continue;let x=0,p=0,g=0,v=1/0,M=-1/0,y=1/0,w=-1/0;for(h.push(d),m[d]=2;h.length;){let b=h.pop(),_=b%f,S=b/f|0;for(let E=S*2;E<S*2+2&&E<a;E++)for(let T=_*2;T<_*2+2&&T<r;T++)o[E*r+T]===An&&(x++,p+=T,g+=E,T<v&&(v=T),T>M&&(M=T),E<y&&(y=E),E>w&&(w=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let A=_+T,R=S+E;if(A<0||R<0||A>=f||R>=u)continue;let C=R*f+A;m[C]===1&&(m[C]=2,h.push(C))}}l.push({x:this.minX+(p/x+.5)*s,z:this.minZ+(g/x+.5)*s,area:x*s*s,minX:this.minX+v*s,maxX:this.minX+(M+1)*s,minZ:this.minZ+y*s,maxZ:this.minZ+(w+1)*s})}}else{let f=new Uint8Array(t*e);for(let u=0;u<n.length;u++){if(!n[u]||f[u])continue;let m=0,d=0,x=0,p=1/0,g=-1/0,v=1/0,M=-1/0;for(h.push(u),f[u]=1;h.length;){let y=h.pop(),w=y%t,b=y/t|0,_=n[y];m+=_,d+=_*(w*_e+_e/2-.5),x+=_*(b*_e+_e/2-.5),w*_e<p&&(p=w*_e),w*_e+_e-1>g&&(g=w*_e+_e-1),b*_e<v&&(v=b*_e),b*_e+_e-1>M&&(M=b*_e+_e-1);for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let T=w+E,A=b+S;if(T<0||A<0||T>=t||A>=e)continue;let R=A*t+T;n[R]&&!f[R]&&(f[R]=1,h.push(R))}}l.push({x:this.minX+(d/m+.5)*s,z:this.minZ+(x/m+.5)*s,area:m*s*s,minX:this.minX+p*s,maxX:this.minX+(g+1)*s,minZ:this.minZ+v*s,maxZ:this.minZ+(M+1)*s})}}l.sort((f,u)=>u.area-f.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:s,blocks:r}=this,a=!1;t:for(let o=0;o<r.length;o++){if(!r[o])continue;let l=o%s,c=o/s|0,h=Math.min(t,(l+1)*_e),f=Math.min(e,(c+1)*_e);for(let u=c*_e;u<f;u++)for(let m=l*_e;m<h;m++){if(n[u*t+m]!==An)continue;let d=!0;for(let x=-Qc;x<=Qc&&d;x++){let p=u+x;if(!(p<0||p>=e))for(let g=-Qc;g<=Qc;g++){let v=m+g;if(v<0||v>=t)continue;let M=n[p*t+v];if(M!==An&&M!==Ld){d=!1;break}}}if(d){a=!0;break t}}}return this._core=a,a}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:s,blocks:r,cell:a}=this,o=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%s,h=l/s|0,f=Math.min(t,(c+1)*_e),u=Math.min(e,(h+1)*_e);for(let m=h*_e;m<u;m++){let d=-1;for(let x=c*_e;x<=f;x++)if(x<f&&n[m*t+x]===An)n[m*t+x]=Dd,d<0&&(d=x);else if(d>=0){let g=this.minX+d*a,v=this.minX+x*a,M=this.minZ+m*a,y=M+a;o.push({l0:{x:g,z:y},r0:{x:v,z:y},l1:{x:g,z:M},r1:{x:v,z:M},a:0,b:v-g,s0:0,s1:a,passId:-1,side:1,def:null,v:0,sliver:!0}),d=-1}}r[l]=0}if(o.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return o}};var eh=Pd,zd={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},Ln=zd,rh=0,ah=0,vn=0,li=0,mo=0,hs=0,nh=0,Xs=0,qs=0,Ri=0,Ud=-1,gm=0,oh=0,Ai=0,vm=0,_m=0,ih=1,kd=!1,ym=1,bm=1,Mm=1,go=0,Gr=0,hh=!1,xo=0,vo=0;function Od(i,t,e){let n=i.def;rh=i.x,ah=i.z,vn=i.yaw,li=i.steer,mo=i.kappa,hs=i._hold,nh=i._holdSign,Xs=t.x,qs=t.z,Ri=t.yaw,oh=Math.max(i.v,e),Ai=Math.abs(oh),vm=i.lockAt(Ai),_m=1/(1+Ai/15*(Ai/15)),ih=i.L,kd=i.articulated,ym=n.steerRate,bm=n.steerReturn*(.55+.45*Math.min(1,Ai/3)),Mm=Ai/i.relax+1/eh.relaxTau0,go=n.rearAxleToHitch,Gr=t.def.hitchToWork,hh=t.trailed;let s=t.flatSegments();xo=s[0].a,vo=s[s.length-1].b,Ud=-1}function Vr(i,t,e,n=1){let s=i*vm*n,r=i>.05?1:i<-.05?-1:0;r!==0&&r===nh?hs=Math.min(1,hs+e/eh.holdTime):r!==0?(nh=r,hs=0):(hs=Math.max(0,hs-e/.15),hs===0&&(nh=0));let a=s-li,o=li;if(a!==0){let p=Math.abs(s)>Math.abs(li)&&s*li>=0,g;p?g=ym*_m*(!t&&Math.abs(i)>=.999?eh.rate0+(1-eh.rate0)*hs:1):g=bm*(.3+.7*Math.min(1,Math.abs(a)/.1));let v=g*e;li=Math.abs(a)<=v?s:li+(a>0?v:-v)}let l=(o+li)*.5,c=kd?Math.tan(l*.5)/(ih*.5):Math.tan(l)/ih;e!==Ud&&(Ud=e,gm=1-Math.exp(-e*Mm)),mo+=(c-mo)*gm;let h=-oh*mo;if(kd){let p=ih*.5;h+=.3*(p*(li-o)/e)/(p*Math.cos(li)+p)}let f=h*e,u=f*.5,m=Math.abs(u)<1e-6?1-u*u/6:Math.sin(u)/u,d=oh*e*m,x=vn+u;if(rh-=Math.sin(x)*d,ah-=Math.cos(x)*d,vn+=f,hh){let p=rh+Math.sin(vn)*go,g=ah+Math.cos(vn)*go,v=p-Xs,M=g-qs;if(v*v+M*M>1e-18){let y=Ri+sn(Math.atan2(-v,-M)-Ri),w=sn(y-vn);w>1.25?y=vn+1.25+(y-vn-w):w<-1.25&&(y=vn-1.25+(y-vn-w)),Ri=y,Xs=p+Math.sin(y)*Gr,qs=g+Math.cos(y)*Gr}}}function wm(){hh||(Ri=vn,Xs=rh+Math.sin(vn)*(go+Gr),qs=ah+Math.cos(vn)*(go+Gr))}var Sm=()=>Math.abs(li)<1e-4&&Math.abs(mo)<15e-5;function Em(i=64){return{n:0,cap:i,lx:new Float32Array(i),lz:new Float32Array(i),rx:new Float32Array(i),rz:new Float32Array(i),yaw:new Float32Array(i),s:new Float32Array(i),endYaw:0}}function xm(i,t){wm();let e=i.n++,n=Math.cos(Ri),s=-Math.sin(Ri);i.lx[e]=Xs+xo*n,i.lz[e]=qs+xo*s,i.rx[e]=Xs+vo*n,i.rz[e]=qs+vo*s,i.yaw[e]=Ri,i.s[e]=t}function Wr(i,t,e,n,s){let r=!!(s&&s.analog),a=s&&s.cap||1,o=s&&s.hold!==void 0?s.hold:1/0,l=s&&s.wait||0,c=s&&s.length||Ln.length,h=s&&s.step||Ln.step;Od(t,e,1.5),i.n=0,xm(i,0);let f=Math.min(Ln.dt,h*.5/Ai),u=0,m=h,d=0;for(;u<c&&i.n<i.cap;)Vr(d<l?0:d<l+o?n:0,r,f,a),d+=f,u+=Ai*f,u>=m&&(xm(i,u),m+=h);return i.endYaw=vn,i}var lh=0,ch=0,sh=0;function Fd(i,t,e,n,s,r){Od(i,t,1.5);let o=Ln.dt,l=0;for(;l<s-1e-9;l+=o)Vr(e,!1,Math.min(o,s-l),n);for(let h=0;h<240&&!(h>2&&Sm());h++)Vr(0,!1,o);if(hh)for(let h=0,f=Math.ceil(4*Gr/(Ai*o));h<f;h++)Vr(0,!1,o);let c=r>0?vo:xo;wm(),lh=Xs+c*Math.cos(Ri),ch=qs-c*Math.sin(Ri),sh=vn}function Bd(i,t,e,n,s,r,a){let o=Math.abs(sn(s-i.yaw)),l=0,c=.4;for(let f=0;f<6&&(Fd(i,t,e,n,c,a),!(-r*(sh-i.yaw)>=o));f++)l=c,c*=2;if(-r*(sh-i.yaw)<o)return-1;for(let f=0;f<8;f++){let u=(l+c)*.5;Fd(i,t,e,n,u,a),-r*(sh-i.yaw)>=o?c=u:l=u}let h=(l+c)*.5;return Fd(i,t,e,n,h,a),h}function Hd(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var po={x:0,z:0,nx:0,nz:0};function Vd(i,t,e,n){i.valid=!1;let s=n.x,r=n.z,a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=Ln.reach,c=null,h=t.edges;for(let f=0;f<h.length;f++){let u=h[f],m=a*u.nx+o*u.nz;if(m<.2)continue;let d=((u.x0-s)*u.nx+(u.z0-r)*u.nz)/m;if(d<-1||d>=l)continue;let x=(s+a*d-u.x0)*u.dx+(r+o*d-u.z0)*u.dz;x<-.5||x>u.len+.5||(l=d,c=u)}if(t.passEdges.n>1){let f=0;for(let u=1;u<l-.5;u+=.5){let m=t.stateAt(s+a*u,r+o*u);if(m===1)f+=.5;else if(m===2&&f>=2){if(fm(t.passEdges,s+a*(u-.25),r+o*(u-.25),1.2,po)){let d=po.nx,x=po.nz,p=a*d+o*x;if(p<0&&(d=-d,x=-x,p=-p),p>=.2)return i.valid=!0,i.kind="line",i.qx=po.x,i.qz=po.z,i.nx=d,i.nz=x,i.dist=(i.qx-s)*d+(i.qz-r)*x,i.x0=i.qx-x*60,i.z0=i.qz+d*60,i.x1=i.qx+x*60,i.z1=i.qz-d*60,!0}break}else f=0}}return c?(i.valid=!0,i.kind="edge",i.nx=c.nx,i.nz=c.nz,i.dist=(c.x0-s)*c.nx+(c.z0-r)*c.nz,i.qx=s+a*l,i.qz=r+o*l,i.x0=c.x0,i.z0=c.z0,i.x1=c.x1,i.z1=c.z1,!0):!1}function Gd(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:Hd()}}var Tm=i=>i==="edge"?Ti.boundaryOverlap:Ti.overlap;function Am(i,t){return t>0?Math.atan2(i.nz,-i.nx):Math.atan2(-i.nz,i.nx)}function Wd(i,t,e,n,s,r){i.valid=!1,i.dir=s;let a=r||(Vd(i.edge,t,e,n)?i.edge:null);if(!a||!a.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let o=Am(a,s),l=sn(o-e.yaw),c=Math.abs(l);if(l*s>0||c<Ln.minTurn||c>Ln.maxTurn)return!1;let h=Bd(e,n,s,1,o,s,-s);if(h<0)return!1;let f=-Math.sin(e.yaw),u=-Math.cos(e.yaw),m=f*a.nx+u*a.nz,x=-((lh-a.qx)*a.nx+(ch-a.qz)*a.nz-Tm(a.kind))/m;if(x>Ln.reach||x<-12)return!1;let p=s>0?xo:vo;return i.valid=!0,i.kind=a.kind,i.turn=c,i.hold=h,i.dist=x,i.early=x/Ai,i.yawT=o,i.tx=-Math.sin(o),i.tz=-Math.cos(o),i.markX=n.x+p*Math.cos(n.yaw)+f*x,i.markZ=n.z-p*Math.sin(n.yaw)+u*x,i.landX=lh+f*x,i.landZ=ch+u*x,r&&r!==i.edge&&Object.assign(i.edge,r),!0}function Rm(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function Cm(i,t,e,n,s){i.valid=!1;let r=Am(s,n),a=sn(r-t.yaw),o=Math.abs(a);if(a*n>0||o<.35||o>Ln.maxTurn)return!1;let l=Tm(s.kind),c=-n,h=x=>{let p=Bd(t,e,n,x,r,n,c);return p<0?NaN:(i.hold=p,(lh-s.qx)*s.nx+(ch-s.qz)*s.nz-l)},f=h(1);if(f!==f)return!1;if(i.err=f,i.yawT=r,i.lam=1,i.short=0,f>=0)return i.valid=!0,!0;let u=Ln.lamMin,m=1,d=h(u);if(d!==d)return!1;if(d<0)return i.lam=u,i.short=-d,i.valid=!0,!0;for(let x=0;x<9;x++){let p=(u+m)*.5;h(p)>=0?u=p:m=p}return i.lam=u,h(u),i.valid=!0,!0}function Pm(i,t,e,n,s=0,r=0,a=1){Od(i,t,1.5);for(let o=0;o<s-1e-9;o+=Ln.dt)Vr(r,!1,Ln.dt,a);for(let o=0;o<240&&!(o>2&&Sm());o++)Vr(0,!1,Ln.dt);return-n*sn(vn-e)>=0}function Im(i,t,e,n,s){return sn(s-i.yaw)*e>0?0:Bd(i,t,e,n,s,e,-e)}function Lm(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function Dm(i,t,e,n){i.valid=!1;let s=t.obstacles,r=e.yaw,a=-Math.sin(r),o=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=n.flatSegments(),f=e.def.rearAxleToHitch,u=n.def.hitchToWork,m=f+u,d=Math.max(Math.abs(e.v),1.5),x=Ln.reach;for(let p=0;p<s.length;p++){let g=s[p],v=g.x-e.x,M=g.z-e.z,y=v*a+M*o,w=v*l+M*c;if(y<-2||y>x)continue;let b=w>0?1:-1,_=Math.abs(b>0?h[h.length-1].b:h[0].a),S=g.keepR-Ti.ringOverlap,E;if(n.trailed){let R=S+_,C=R*R+u*u-f*f;if(C<=0)continue;E=Math.sqrt(C)}else{let R=S*S-m*m;if(R<=0)continue;E=_+Math.sqrt(R)}if(E<e.minRadius(0)*1.02||Math.abs(w)>E+6)continue;let T=e.def.steerRate/(1+d/15*(d/15)),A=d*(.1+.5*Math.abs(e.steerFor(1/E))/T);x=y,i.valid=!0,i.pole=p,i.side=b,i.Ra=E,i.off=Math.abs(w)-E,i.early=(y-A)/d,i.x=g.x,i.z=g.z,i.r=g.keepR}return i.valid}var Hn={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},uh=class{constructor(t){this.field=t,this.mode="soft",this.sense=pm(),this._edge=Hd(),this._shape=Rm(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,n,s,r){let a=Hn,o=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(o===0||o!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=o,this._tiHeld=0,this._ti=0,this._tiTried=o!==0&&o===this._tiLast&&this._tiAgo<a.tiInsist,o===0))return t;if(this._tiHeld+=r,!s||!n.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<a.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,f=Math.abs(h.dev);if(h.valid&&f>.35&&f<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!Vd(this._edge,this.field,e,n)||!Cm(l,e,n,o,this._edge)||l.err>a.tiLate||l.short>a.tiEarly)return t;this._ti=1,this._tiDir=o,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!Pm(e,n,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=a.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,n,s){let r=this.state,a=this.mode,o=a==="gps"?Hn.gps:Hn.soft,l=this._kind==="orbit"&&r.strength>.3,c=mm(this.field,e,n,Math.max(o.capE*Hn.hyst,o.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=le(+t.steer||0,-1,1),f=a!=="off"&&e.v>.5&&!t.pilot,u=Hn.turnIn?this._turnIn(h,e,n,f&&!l,s):h,m=Math.abs(u),d=null,x="",p=!1,g=!1,v=-1;for(let C=0;C<2;C++){let N=C?"R":"L",L=c[N].orbit;if(!L.valid)continue;let F=this._kind==="orbit"&&this._orbPole===L.pole&&r.strength>.3,P=Math.sqrt(Math.max(0,L.r*L.r-L.ahead*L.ahead))-L.Ra,D=L.ahead>0&&L.r>L.Ra,k=P>-o.orbIn&&P<o.orbOut,O=Math.abs(e.steer)<1.5*Math.abs(e.steerFor(L.kff))+.03,W=F?Math.abs(L.eR)<3.5&&Math.abs(L.sinPsi)<.5||D&&L.ahead<o.orbAhead*1.3&&P>-2.5&&P<4.5:(Math.abs(L.dev)<o.orbE||Math.abs(L.eR)<o.orbE)&&Math.abs(L.sinPsi)<o.orbPsi||D&&O&&k&&L.ahead<o.orbAhead;W&&f&&!F&&(v=L.pole);let q=u*L.c;q>.12&&(g=!0);let X=q>.12&&(F||this._orbHold>=Hn.orbitHold)||a==="gps"&&F&&this._orbLatch&&q>-.1;W&&X&&(!d||Math.abs(L.eR)<Math.abs(d.eR))&&(d=L,x=N,p=!0)}this._orbHold=g?this._orbHold+s:0;let M=null,y="",w=!1;m>.3?(this._inSign=u>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=s;for(let C=0;C<2;C++){let N=C?"R":"L",L=c[N].line;L.valid&&(!M||Math.abs(L.dev)<Math.abs(M.dev)*(this._side===y?.6:1))&&(M=L,y=N)}if(!d&&M){let C=this._kind!=="orbit"&&this._side===y&&r.strength>.3,N=C?Hn.hyst:1;Math.abs(M.eR)<o.capE*N&&Math.abs(M.sinPsi)<o.capPsi*N&&Math.abs(M.dev)<o.capE*N?(d=M,x=y):M.eR*M.sinPsi<0&&Math.abs(M.eR)<o.landE&&Math.abs(M.sinPsi)<o.landPsi&&Math.abs(M.sinPsi)>Math.abs(M.eR)/16&&(C||this._inT<Hn.landMemory&&this._inSign*M.eR<0)&&(d=M,x=y,w=!0)}m>o.inHi&&!p?this._lock=Hn.lockout:this._lock>0&&(this._lock-=s);let b=0;f&&d&&(p?b=1:(this._lock<=0||w)&&(b=1-cs(o.inLo,o.inHi,m)));let _=d?p?"orbit":d.kind:this._kind,S=d?x:this._side;d&&r.strength>0&&(_!==this._kind||S!==this._side)&&_==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let E=r.strength;r.strength+=(b-E)*Gs(s,b>E?p||w?.1:o.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&b===0&&(r.strength=0);let T=u;if(d){let C=o.Ld,N=(p?.3:.6)*C,L=le(d.eR,-N,N)/(C*C)+2*Hn.zeta*d.sinPsi/C,F=d.kff-(p?le(L,-Hn.orbitFb*Math.abs(d.kff),Hn.orbitFb*Math.abs(d.kff)):L);if(p){(this._kind!=="orbit"||this._orbPole!==d.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let O=Math.abs(e.v),W=e.def.steerRate/(1+O/15*(O/15)),q=O*(.1+.5*Math.abs(e.steerFor(d.kff))/W),X=Math.abs(d.sinT)*14>d.dT,H=X?d.ahead:d.dT;d.ahead>0&&d.r>d.Ra+.02&&H>.5*q||(this._orbJoined=!0),this._orbJoined||(F=d.kff*(1-cs(.5*q,1.5*q,H))-(X?0:le(2*Hn.zeta*d.sinT/C,-.07,.07)))}let P=e.lockAt(e.v),D=e.steerFor(F)/P,k=w?o.landTrim:o.trim;this._cmd=p?le(D,-1,1):le(D,-k,k),this._side=x,this._kind=p?"orbit":d.kind,p&&(this._orbPole=d.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!p&&this._kind==="orbit"&&a!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?T=u+(this._cmd-u)*r.strength:T=le(u+this._cmd*r.strength,-1,1),t.steer=T,t.analog=!0):this._ti===2&&(t.steer=T),this._ti===1&&!p&&(t.cap=this._cap),p&&(this._ti=0),r.turnIn=this._ti,r.key=h>.5?1:h<-.5?-1:0,r.ring=v;let A=C=>C.valid&&Math.abs(C.dev)<2,R=p?d:M||(A(c.L.orbit)?c.L.orbit:A(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=a!=="off"&&!!d,r.tracking=!!R&&Math.abs(R.dev)<1.5,R?(r.side=p?x:M?y:R===c.L.orbit?"L":"R",r.kind=R.kind,r.error=R.eTip,r.dev=R.dev):(r.error=0,r.dev=0),T}};var Xr={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},Xd=[.25,.5,.75,.9];var Nm=i=>i>=.92?"PERFECT":i>=.78?"GREAT":i>=.55?"GOOD":"OK",dh=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,s=Xr.cornerR,r=e.edges,a=r.length;this.corners=e.def.polygon.map(([o,l],c)=>{let h=r[c],f=r[(c+a-1)%a],u=[],m=Math.max(0,Math.floor((o-2*s-e.minX)/n)),d=Math.min(e.nx-1,Math.ceil((o+2*s-e.minX)/n)),x=Math.max(0,Math.floor((l-2*s-e.minZ)/n)),p=Math.min(e.nz-1,Math.ceil((l+2*s-e.minZ)/n));for(let g=x;g<=p;g++)for(let v=m;v<=d;v++){let M=e.minX+(v+.5)*n,y=e.minZ+(g+.5)*n,w=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-f.x0)*f.nx+(y-f.z0)*f.nz);w>0&&w<s&&b>0&&b<s&&e.state[g*e.nx+v]===An&&u.push(g*e.nx+v)}return{x:o,z:l,cells:u,eA:h,eB:f,done:u.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(o=>{let l=[],c=o.keepR+Xr.ringBand,h=Math.max(0,Math.floor((o.x-c-e.minX)/n)),f=Math.min(e.nx-1,Math.ceil((o.x+c-e.minX)/n)),u=Math.max(0,Math.floor((o.z-c-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((o.z+c-e.minZ)/n));for(let d=u;d<=m;d++)for(let x=h;x<=f;x++)Math.hypot(e.minX+(x+.5)*n-o.x,e.minZ+(d+.5)*n-o.z)<c&&e.state[d*e.nx+x]===An&&l.push(d*e.nx+x);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,s){let r=Xr,a=this.stats;if(this._lineD>=(s?r.lineLen*.5:r.lineLen)){let o=this._lineAbs/this._lineD,l=le(1-o/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,a.lineAccuracy=this._qSum/this._qLen,a.lines++,l>=r.streakAt?(a.streak++,a.streak>a.bestStreak&&(a.bestStreak=a.streak)):a.streak=0,a.multiplier=1+Math.min(a.streak,10)*.1,a.points+=Math.round(40*l*a.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:a.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else s&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let s=this.stats,r=this.field,a=t.vehicle,o=t.implement,l=Xr;s.time+=e;let c=Math.abs(a.v)*e;s.distance+=c,(t.fresh||t.overlap)&&(s.area+=t.fresh,s.overlapArea+=t.overlap,s.efficiency=s.area/(s.area+s.overlapArea||1),s.points+=t.fresh*s.multiplier);let h=o.working,f=t.assist.sense,u=null;if(h){let v=f.L.line,M=f.R.line;v.valid&&Math.abs(v.dev)<1&&(u=v),M.valid&&Math.abs(M.dev)<1&&(!u||Math.abs(M.dev)<Math.abs(u.dev))&&(u=M)}u?(this._lineD+=c,this._lineAbs+=Math.abs(u.dev)*c,this._lineSigned+=u.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,o.x,o.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,o.x,o.z,!0));let m=r.obstacles;for(let v=0;v<m.length;v++){let M=m[v],y=this.orb[v],w=a.x-M.x,b=a.z-M.z;if(!y.on&&w*w+b*b>1600)continue;let _=f.L.orbit.valid&&f.L.orbit.pole===v?f.L.orbit:f.R.orbit.valid&&f.R.orbit.pole===v?f.R.orbit:null,S=_?Math.abs(_.dev):1/0,E=y.on||(M.x-o.x)*-Math.sin(o.yaw)+(M.z-o.z)*-Math.cos(o.yaw)<a.def.rearAxleToHitch+o.def.hitchToWork+1,T=h&&E&&(y.on?S<l.orbitKeep:S<l.orbitTouch),A=Math.atan2(b,w);T?(y.on?y.ang+=sn(A-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=S),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:v})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(v,n)):y.on&&(y.gap+=e,y.ang+=sn(A-y.last),y.gap>.5&&this._endOrbit(v,n)),y.last=A}this._cornerT-=e;let d=this._cornerT<=0;d&&(this._cornerT=.25);let x=o.flatSegments(),p=Math.cos(o.yaw),g=-Math.sin(o.yaw);for(let v=0;v<this.corners.length;v++){let M=this.corners[v];if(M.done)continue;let y=o.x-M.x,w=o.z-M.z,b=y*y+w*w;if(b>1600){M.filled&&d&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let _=0;_<2;_++){let S=_?x[x.length-1].b:x[0].a,E=o.x+S*p,T=o.z+S*g;for(let A=0;A<2;A++){let R=A?M.eB:M.eA,C=A?R.len-((E-R.x0)*R.dx+(T-R.z0)*R.dz):(E-R.x0)*R.dx+(T-R.z0)*R.dz;if(C<-1.5||C>l.cornerRun)continue;let N=Math.abs((E-R.x0)*R.nx+(T-R.z0)*R.nz-.1);N<1.5&&(s.time-M.at[A]>1&&this._cornerVisit(M,A),M.sum[A]+=N*c,M.len[A]+=c,M.at[A]=s.time)}}if(d){if(!M.filled){let _=0;for(let S=0;S<M.cells.length;S++)r.state[M.cells[S]]===An&&_++;_<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<Xd.length&&r.progress>=Xd[this._mile];)n.push({type:"milestone",x:a.x,z:a.z,pct:Math.round(Xd[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let s=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),a=r===null?.25:le(1-(r-.05)/.45,0,1),o=e*(.3+.7*a);s.corners++,s.points+=Math.round(100*o*s.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:o,label:Nm(o),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let s=0;for(let a=0;a<n.cells.length;a++)e.state[n.cells[a]]===An&&s++;let r=1-s/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],s=this.field.obstacles[t],r=this.stats,a=this.field,o=Math.abs(n.ang)/(2*Math.PI);if(o>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,f=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<f&&(h+=l[y]*l[y]);let u=Math.sqrt(c/n.n),m=Math.sqrt(h/f),d=o>=.97,x=le(1-(m-.03)/.5,0,1),p=le(1-u/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let w=0;w<n.cells.length;w++)a.state[n.cells[w]]===An&&y++;g=1-y/n.cells.length}let v=le((g-.85)/.145,0,1),M=d?.45*x+.35*v+.2*p:.7*x+.3*p;d&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,o)*r.multiplier),e.push({type:"orbit",x:s.x,z:s.z,pole:t,quality:M,label:d?Nm(M):"ARC",turns:Math.min(1,o),rms:u,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var us=25,fh=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,s){let r=this.field.obstacles,a=t.def;this._cool>0&&(this._cool-=n);let o=!1,l=0,c=0,h=0,f=t.yaw,u=-Math.sin(f),m=-Math.cos(f),d=a.width*.5,x=a.wheelbase+a.frontOverhang-d,p=Math.min(0,d-a.rearAxleToHitch);for(let y=0;y<r.length;y++){let w=r[y],b=w.x-t.x,_=w.z-t.z;if(b*b+_*_>1600)continue;{let H=le(b*u+_*m,p,x),Y=t.x+u*H,rt=t.z+m*H,dt=Y-w.x,ct=rt-w.z,vt=Math.hypot(dt,ct),Pt=w.towerR+d-vt;if(Pt>0&&vt>1e-6){let ht=dt/vt,xt=ct/vt;t.x+=ht*Pt,t.z+=xt*Pt;let It=-(u*ht+m*xt)*t.v,Tt=H*(m*ht-u*xt);Math.abs(Tt)>.5&&(t.yaw+=le(.3*Pt/Tt,-.02,.02)),It>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,It/Math.max(.5,Math.abs(t.v))))),o=!0,l=Math.max(l,It),c=Y,h=rt}}let S=e.flatSegments(),E=S[0].a,T=S[S.length-1].b,A=e.def.transportWidth*.5;E>-A&&(E=-A),T<A&&(T=A);let R=e.trailed?e.yaw:t.yaw,C=Math.cos(R),N=-Math.sin(R),L,F;if(e.trailed)L=e.x,F=e.z;else{let H=a.rearAxleToHitch+e.def.hitchToWork;L=t.x-u*H,F=t.z-m*H}let P=le((w.x-L)*C+(w.z-F)*N,E,T),D=L+C*P,k=F+N*P,O=D-w.x,W=k-w.z,q=Math.hypot(O,W),X=w.towerR+.3-q;if(X>0&&q>1e-6){let H=O/q,Y=W/q,rt=D-t.x,dt=k-t.z,ct=t.yawRate,vt=u*t.v+ct*dt,Pt=m*t.v-ct*rt,ht=-(vt*H+Pt*Y),xt=dt*H-rt*Y,It=0;Math.abs(xt)>1.5&&(It=le(.6*X/xt,-.012,.012),t.yaw+=It);let Tt=X-It*xt;t.x+=H*Tt,t.z+=Y*Tt,e.trailed&&(e.x+=H*X,e.z+=Y*X),ht>0&&(t.v*=Math.max(0,1-3*n)),o=!0,l=Math.max(l,ht),c=D,h=k}}o&&!this.contact&&this._cool<=0&&l>.3&&(s.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=o;let g=this.field.bounds,v=0,M=0;if(t.x<g.minX-us?v=g.minX-us-t.x:t.x>g.maxX+us&&(v=g.maxX+us-t.x),t.z<g.minZ-us?M=g.minZ-us-t.z:t.z>g.maxZ+us&&(M=g.maxZ+us-t.z),v!==0||M!==0){let y=1-Math.exp(-5*n),w=Math.hypot(v,M);t.x+=v*y,t.z+=M*y;let b=-(u*v+m*M)/w*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,w/4)*5*n*b))}}};var Fm=["off","soft","gps"],MM=1.1,qd=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Cd,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,s){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==s){if(this.n>=this.cap){let o=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(o);c.set(this[l]),this[l]=c}this.cap=o}let a=this.n++;this.at[a]=this.steps,this.thr[a]=t,this.steer[a]=e,this.brake[a]=n,this.flags[a]=s}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},_o=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:s=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new fo(e),this.implement=new Ws(n),this.field=new th(t),this.assist=new uh(this.field),this.score=new dh(this.field),this.collider=new fh(this.field),this.events=[],this.strokes=[],this.recorder=s?new qd:null,this.loadScale=le(n.minPower/e.power*MM,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,a=this.implement,o=this.vehicle,l=Ws.prototype,c=fo.prototype;a.toggleFold=()=>{r._pendFold=!r._pendFold},a.toggleLower=()=>{r._pendLower=!r._pendLower},a.setFold=h=>{!!h!=!!(a.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},a.setLower=h=>{!!h!=!!(a.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},o.reset=h=>{c.reset.call(o,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},a.reset=h=>{l.reset.call(a,h||o),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Cd){let n=this._c,s=this.implement,r=this.vehicle,a=this.events;n.throttle=Math.fround(le(+t.throttle||0,-1,1)),n.steer=Math.fround(le(+t.steer||0,-1,1)),n.brake=Math.fround(le(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot,n.cap=1;let o=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(o?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,Fm.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),o&&Ws.prototype.toggleFold.call(s),l&&Ws.prototype.toggleLower.call(s),this.assist.step(n,r,s,e),r.step(n,s.load*this.loadScale,e),this.collider.step(r,s,e,a),s.step(r,n,e,a);let c=0,h=0,f=s.strokes();if(f.length){let m=s._cutSegs,d=m[0].a,x=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<f.length;g++){let v=f[g],M=this.field.paint(v);c+=M.fresh,h+=M.overlap,v.a===d&&(v.s0===0&&p.add(v.passId,0,v.l0.x,v.l0.z,0,!0),p.add(v.passId,0,v.l1.x,v.l1.z,v.s1,!1)),v.b===x&&(v.s0===0&&p.add(v.passId,1,v.r0.x,v.r0.z,0,!0),p.add(v.passId,1,v.r1.x,v.r1.z,v.s1,!1)),this.strokes.push(v)}}let u=this._ctx;if(u.fresh=c,u.overlap=h,!this.finished){this.score.step(u,e,a);for(let m=a.length-1;m>=0&&a[m].type==="bump"&&!a[m]._n;m--)a[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(a);let d=this.field.finishSlivers();for(let x=0;x<d.length;x++)d[x].def=this.implementDef,this.strokes.push(d[x]);this.score.stats.area+=m,this.finished=!0,a.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new $d(this)}},$d=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new _o({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,s=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,a=e.flags[r],o=e.at[r]===this._i;s.throttle=e.thr[r],s.steer=e.steer[r],s.brake=e.brake[r],s.boost=!!(a&1),s.fold=!!(a&2),s.lower=!!(a&4),s.analog=!!(a&8),s.pilot=!!(a&64),n.assist.mode=Fm[a>>4&3],n.step(s,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var rn=i=>(i%=Vi,i<0?i+Vi:i);function wM(i,t,e){let n=Math.sin(t),s=Math.sin(e),r=Math.cos(t),a=Math.cos(e),o=Math.cos(t-e),l=[],c=2+i*i-2*o+2*i*(n-s);if(c>=0){let f=Math.atan2(a-r,i+n-s);l.push(["L",rn(-t+f),"S",Math.sqrt(c),"L",rn(e-f)])}if(c=2+i*i-2*o+2*i*(s-n),c>=0){let f=Math.atan2(r-a,i-n+s);l.push(["R",rn(t-f),"S",Math.sqrt(c),"R",rn(-e+f)])}if(c=-2+i*i+2*o+2*i*(n+s),c>=0){let f=Math.sqrt(c),u=Math.atan2(-r-a,i+n+s)-Math.atan2(-2,f);l.push(["L",rn(-t+u),"S",f,"R",rn(-rn(e)+u)])}if(c=i*i-2+2*o-2*i*(n+s),c>=0){let f=Math.sqrt(c),u=Math.atan2(r+a,i-n-s)-Math.atan2(2,f);l.push(["R",rn(t-u),"S",f,"L",rn(e-u)])}let h=(6-i*i+2*o+2*i*(n-s))/8;if(Math.abs(h)<=1){let f=rn(Vi-Math.acos(h)),u=rn(t-Math.atan2(r-a,i-n+s)+f/2);l.push(["R",u,"L",f,"R",rn(t-e-u+f)])}if(h=(6-i*i+2*o+2*i*(s-n))/8,Math.abs(h)<=1){let f=rn(Vi-Math.acos(h)),u=rn(-t-Math.atan2(r-a,i+n-s)+f/2);l.push(["L",u,"R",f,"L",rn(rn(e)-t-u+f)])}return l}var ph=class i{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,s=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),a=-Math.sin(this.yaw),o=this.x+t*e*r,l=this.z+t*e*a;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:o,cz:l,phi0:Math.atan2(this.z-l,this.x-o),work:s}),this.yaw-=t*n,this.x=o-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,s,r){let a=this.x,o=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,f=n+Math.PI/2,u=c-a,m=h-o,d=Math.hypot(u,m),x=Math.atan2(m,u),p=wM(d/s,rn(l-x),rn(f-x)),g=null,v=1/0;for(let M of p){let y=new i(this.x,this.z,this.yaw),w=0;for(let _=0;_<6;_+=2){let S=M[_],E=M[_+1];w+=E*s,S==="S"?y.line(E*s):y.arc(S==="R"?1:-1,s,E)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(sn(y.yaw-n))>.01)continue;let b=w+(r?r(y.prims):0);b<v&&(v=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=v,!0}};function SM(i,t,e){if(i.dir===0)e.x=i.x0-Math.sin(i.yaw0)*t,e.z=i.z0-Math.cos(i.yaw0)*t;else{let n=i.phi0+i.dir*t/i.r;e.x=i.cx+i.r*Math.cos(n),e.z=i.cz+i.r*Math.sin(n)}return e}function mh(i,t={}){return new Yd(i,t)}var Yd=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,s=t.implement,r=n.def,a=s.def;this.half=a.width/2,this.h=r.rearAxleToHitch,this.d=a.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*a.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),s=this._tmp,r=0;for(let a of t)for(let o=0;o<=a.len;o+=1.5){SM(a,o,s);for(let l of e)Math.hypot(s.x-l.x,s.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,s){let r=this.sim.fieldDef.polygon,a=1/0,o=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],f=r[(c+1)%r.length],u=s?h[0]:h[1],m=s?f[0]:f[1],d=s?h[1]:h[0],x=s?f[1]:f[0];if(u<=l&&m>=l||m<=l&&u>=l)if(Math.abs(m-u)<1e-9)a=Math.min(a,d,x),o=Math.max(o,d,x);else{let p=d+(l-u)/(m-u)*(x-d);a=Math.min(a,p),o=Math.max(o,p)}}return[a,o]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,s=t.vehicle,r=this.half*2,a=.15,o=r-.12,l=n.maxX-n.minX+2*a-r,c=l<=0?1:Math.ceil(l/o-1e-6)+1,h=o,f=[];for(let v=0;v<c;v++)f.push(c>1?Math.min(n.minX-a+this.half+v*h,n.maxX+a-this.half):(n.minX+n.maxX)/2);Math.abs(s.x-f[c-1])<Math.abs(s.x-f[0])&&f.reverse();let u=s.z>(n.minZ+n.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,s.minRadius(this.vWork)*1.3)),d=t.implement.trailed?10:this.slowSteer?9:5,x=new ph(s.x,s.z,s.yaw),p=new Set,g=v=>v.keepR-.1;for(let v=0;v<c;v++){let M=f[v],[y,w]=this.spanAt(M,M-this.half,M+this.half,!0),b=u?-1:1,_=u?0:Math.PI,S=(u?w:y)-b*(this.D+1.2),E=(u?y:w)+b*(this.D+1),T=(x.z-S)*b,A=Math.abs(x.x-M),R=S;v===0&&A<2&&Math.abs(sn(x.yaw-_))<.2&&T>-40&&(x.z-(u?w:y))*b<this.D-.3?(R=x.z,x.x=M,x.yaw=_):(x.dubinsTo(M,S-b*d,_,m,N=>this.avoidCost(N))||(x.x=M,x.z=S-b*d,x.yaw=_),x.line(d)),this.buildLane(x,M,R,E,b,p,g),u=!u}return x.prims}buildLane(t,e,n,s,r,a,o){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,f=0,u=(s-n)*r,m=l.map((d,x)=>({o:d,k:x,tp:(d.z-n)*r,yp:(d.x-e)*h})).sort((d,x)=>d.tp-x.tp);for(let d of m){let x=d.o,p=this.orbitRadius(o(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),v=p>=g;if(v||(p=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(d.yp)<Math.min(p,this.half+x.keepR-.05))||d.tp<0||d.tp>u)continue;let y=Math.abs(d.yp),w=d.yp<=0?1:-1,b=this.Rfillet;if(v)for(;b>this.Rslow+.5;b-=.5){let L=p+1,F=Math.sqrt(Math.max(0,(L+b)*(L+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,F)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let _=L=>L+b-Math.hypot(b+this.half,this.D),S=v?le(x.towerR+1-_(p),0,2):0,E=p+S,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(y+b)*(y+b))),A=Math.atan2(T,y+b);if(d.tp-T<f+.5||d.tp+T>u-.5)continue;let R=a.has(d.k)?0:1;a.add(d.k);let C=2*A+R*Vi;t.line(d.tp-T-f,!0);let N=t.prims.length;if(t.arc(w,b,A,!0),S>.05&&R){let L=Math.min(.2,C*.1),F=Math.min(A,8/E);t.arc(-w,E,L,!0),t.x+=(t.x-x.x)*(p/E-1),t.z+=(t.z-x.z)*(p/E-1),t.arc(-w,p,C-L-F,!0),t.x+=(t.x-x.x)*(E/p-1),t.z+=(t.z-x.z)*(E/p-1),t.arc(-w,E,F,!0)}else t.arc(-w,E,C,!0);t.arc(w,b,A,!0),this.slowSteer&&(t.prims[N].vmax=5.5,t.prims[N+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),f=d.tp+T}t.line(u-f,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let s=e.remainingPatches().filter(m=>!this.skip.some(d=>Math.hypot(d.x-m.x,d.z-m.z)<2.5));if(!s.length)return null;let r=s[0],a=this.half*2,o=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let d=m?r.minX:r.minZ,x=m?r.maxX:r.maxZ,p=(d+x)/2,g=x-d<=a-.6?[p,x-this.half+.3,d+this.half-.3]:[d+this.half-.3,x-this.half+.3];for(let v of e.obstacles){let M=m?v.x:v.z;g.push(M+l(v),M-l(v))}for(let v of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-v)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:v})};h(!0),h(!1);let f=null;for(let m of c){let d=0,x=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/o)),v=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/o)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/o)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/o));for(let S=M;S<=y;S++)for(let E=g;E<=v;E++){if(e.state[S*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*o,A=e.minZ+(S+.5)*o,R=m.axisZ?T:A,C=m.axisZ?A:T;Math.abs(R-m.u)>this.half-.1||(d++,C<x&&(x=C),C>p&&(p=C))}if(!d)continue;let w=!0,b=this.D+this.lowerLead+1,_=this.D+2.5;for(let S of e.obstacles){let E=Math.abs((m.axisZ?S.x:S.z)-m.u),T=m.axisZ?S.z:S.x;E<this.half+S.towerR+.7&&T>x-b-3&&T<p+b+3&&(w=!1)}w&&(!f||d>f.n)&&(f={...m,n:d,a0:x,a1:p,lead:b,tail:_})}if(this._target={x:r.x,z:r.z,area:r.area},!f)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let u=null;for(let m of[1,-1]){let d=new ph(n.x,n.z,n.yaw),x=f.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?f.a0-f.lead:f.a1+f.lead,g=f.a1-f.a0+f.lead+f.tail,v=f.axisZ?f.u:p,M=f.axisZ?p:f.u;if(!d.dubinsTo(v,M,x,this.Rslow*1.15,w=>this.avoidCost(w)))continue;let y=d.cost;d.line(this.lowerLead,!1),d.line(g-this.lowerLead,!0),(!u||y<u.cost)&&(u={prims:d.prims,cost:y})}return u?(this.cleanups++,this.tried.push({axisZ:f.axisZ,u:f.u,x:r.x,z:r.z}),u.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,s=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!s.unfolded)return s.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return s.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let a=this.route[this.idx],o=a?this.measure(a):null;for(;a&&this.s>=a.len;)this.idx++,this.s=0,a=this.route[this.idx],o=a?this.measure(a):null;if(!a){if(this._target){let y=this._target,w=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return s.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=a.dir===0?0:a.dir/a.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),w=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;a.len-this.s<l*w&&(c=M)}let f=this.Ld+Math.max(0,l-6)*.25,u=c-le(o.eR,-.6*f,.6*f)/(f*f)-2*o.sinPsi/f;r.steer=le(n.steerFor(u)/n.lockAt(n.v),-1,1);let m=this.vWork,d=0,x=this.idx,p=this.s,g=3+l*l/6;for(;x<this.route.length&&d<g;){let M=this.route[x];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),d+=M.len-p,p=0,x++}(Math.abs(o.eR)>2.5||Math.abs(o.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=le(m/this.vWork,0,1),r.brake=l>m+.4?le((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let v=a.work;if(!v){let M=a.len-this.s,y=this.idx+1,w=l*s.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<w;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<w&&(v=!0)}return!!s.targetLower!==v&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),s=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let a=-Math.sin(t.yaw0),o=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,f=e.z-t.z0;this.s=h*a+f*o,n.eR=h*l+f*c,n.sinPsi=s*l+r*c}else{let a=e.x-t.cx,o=e.z-t.cz,l=Math.hypot(a,o)||1e-6,c=t.dir*(Math.atan2(o,a)-t.phi0),h=this.s/t.r;c=h+sn(c-h),c<-1&&(c+=Vi),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(s*a+r*o)/l}return n}};var ds=16,fs=8;function EM(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Um(i=256){let t=EM(1337),e=d=>{let x=new Float32Array(d*d);for(let p=0;p<x.length;p++)x[p]=t();return{g:x,freq:d}},n=(d,x,p)=>{let g=d.freq,v=x*g,M=p*g,y=Math.floor(v),w=Math.floor(M),b=v-y,_=M-w,S=b*b*(3-2*b),E=_*_*(3-2*_),T=(y%g+g)%g,A=(w%g+g)%g,R=(T+1)%g,C=(A+1)%g,N=d.g[A*g+T],L=d.g[A*g+R],F=d.g[C*g+T],P=d.g[C*g+R];return(N+(L-N)*S)*(1-E)+(F+(P-F)*S)*E},s=[4,8,16,32].map(e),r=[24,48,96].map(e),a=[64,128].map(e),o=(d,x,p)=>{let g=0,v=.5,M=0;for(let y of d)g+=n(y,x,p)*v,M+=v,v*=.5;return g/M},l=new Float32Array(i*i),c=new Float32Array(i*i),h=new Float32Array(i*i);for(let d=0;d<i;d++)for(let x=0;x<i;x++){let p=(x+.5)/i,g=(d+.5)/i,v=d*i+x,M=o(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[v]=M,c[v]=o(s,p,g),h[v]=o(a,p,g)}let f=d=>{let x=1e9,p=-1e9;for(let g of d)x=Math.min(x,g),p=Math.max(p,g);for(let g=0;g<d.length;g++)d[g]=(d[g]-x)/(p-x)};f(l),f(c),f(h);let u=new Uint8Array(i*i*4);for(let d=0;d<i;d++)for(let x=0;x<i;x++){let p=d*i+x,g=d*i+(x+i-1)%i,v=d*i+(x+1)%i,M=(d+i-1)%i*i+x,y=(d+1)%i*i+x;u[p*4]=Math.max(0,Math.min(255,127.5+(l[v]-l[g])*420)),u[p*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),u[p*4+2]=c[p]*255,u[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new mn(u,i,i,Qe,Ge);return m.wrapS=m.wrapT=ji,m.minFilter=Cn,m.magFilter=Le,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=In,m.needsUpdate=!0,m}function TM(i,t,e,n,s,r){let a=s-e,o=r-n,l=a*a+o*o,c=l>0?((i-e)*a+(t-n)*o)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(i-e-a*c,t-n-o*c)}function AM(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[l,c]=i[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}var Zd=4,RM=4,Kd=8;function km(i,t,e=5){let n=Math.ceil(t.sizeX*e),s=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*s*4),a=i.polygon,o=i.obstacles??[];for(let c=0;c<s;c++)for(let h=0;h<n;h++){let f=t.minX+(h+.5)/n*t.sizeX,u=t.minZ+(c+.5)/s*t.sizeZ,m=(c*n+h)*4,d=1e9;for(let M=0,y=a.length-1;M<a.length;y=M++)d=Math.min(d,TM(f,u,a[y][0],a[y][1],a[M][0],a[M][1]));let x=AM(a,f,u),p=-1e9,g=0,v=1e9;for(let M of o){let y=(M.pad??0)-Math.max(Math.abs(f-M.x),Math.abs(u-M.z));y>p&&(p=y,g=M.bushy?1:0),v=Math.min(v,Math.hypot(f-M.x,u-M.z))}r[m]=x?Math.max(1,Math.min(255,d/Zd*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/RM)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,v/Kd*255)}let l=new mn(r,n,s,Qe,Ge);return l.minFilter=Cn,l.magFilter=Le,l.generateMipmaps=!0,l.wrapS=l.wrapT=pn,l.colorSpace=In,l.needsUpdate=!0,l}function zm(i,t=2){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let[a,o]of i.polygon)e=Math.min(e,a),s=Math.max(s,a),n=Math.min(n,o),r=Math.max(r,o);return e-=t,n-=t,s+=t,r+=t,{minX:e,minZ:n,maxX:s,maxZ:r,sizeX:s-e,sizeZ:r-n}}var qr=i=>{let t=new Xt(i);return new V(t.r,t.g,t.b)},Jd={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function Om(){let i=t=>Array.from({length:t},()=>new se);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new se},uMapPx:{value:new kt},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:i(ds)},uImplB:{value:i(ds)},uHi:{value:i(fs)},uCropP:{value:new se(.5,1,0,0)},uCropGrid:{value:new se(0,0,100,50)},uCrop3D:{value:new V},uCropShape:{value:new se(1,1,.3,.05)},uCropFarA:{value:new V},uCropFarB:{value:new V},uCropUnder:{value:new V},uCropTop:{value:new V},uCropBase:{value:new V},uTune:{value:new se(1.25,1,1,1)},uTune2:{value:new se(.13,2.4,1,1)}}}var $r=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${fs}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var yo=10,gh=6,jd={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},xh=class{constructor(t,e,n,s,r=4096){this.renderer=t,this.bounds=e,this.uniforms=s,this.capacity=r;let a=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,a/e.sizeX,a/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let o=this.rt=new Sn(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:Qe,type:Ge,minFilter:Cn,magFilter:Le,generateMipmaps:!0,colorSpace:In});this.mask=o.textures[0],this.data=o.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Bn,this.data.minFilter=this.data.magFilter=Ee,this.data.generateMipmaps=!1,this.data.name="surface.data",s.uMask.value=this.mask,s.uData.value=this.data,s.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),s.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*gh*yo),this.n=0;let l=this.ib=new Qi(this.buf,yo);l.setUsage(oi);let c=this.geo=new be;c.setAttribute("aPos",new En(l,2,0)),c.setAttribute("aU",new En(l,1,2)),c.setAttribute("aAcross",new En(l,2,3)),c.setAttribute("aExt",new En(l,2,5)),c.setAttribute("aMeta",new En(l,3,7)),this.mat=new zs({glslVersion:kr,depthTest:!1,depthWrite:!1,side:ve,blending:zi,uniforms:{uMap:s.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new me(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Ds,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Os(-1,1,1,-1,0,1),this.fillMat=new zs({glslVersion:kr,depthTest:!1,depthWrite:!1,blending:tc,blendEquation:Oi,blendSrc:ja,blendDst:Ja,blendSrcAlpha:ja,blendDstAlpha:Ja,uniforms:{uState:{value:null},uRect:{value:new se},uMap:s.uMap,uGen:{value:new se},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new me(new yi(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new Xt,this._setSlot(0,jd,0),this.clear()}_setSlot(t,e,n){let s=new Xt(e.tint??jd.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(s.r,s.g,s.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",s=this.slots.get(n);if(s===void 0){s=this.nSlots<ds?this.nSlots++:ds-1,this.slots.set(n,s);let r=t?.kind;this._setSlot(s,t?.furrow??jd,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=s}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,s=t.r0,r=t.l1,a=t.r1,o=t.a??-.5*Math.hypot(s.x-n.x,s.z-n.z),l=t.b??-o,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,f=s.x-n.x,u=s.z-n.z,m=a.x-r.x,d=a.z-r.z,x=Math.hypot(f,u)||1,p=Math.hypot(m,d)||1;f/=x,u/=x,m/=p,d/=p;let g=this.buf,v=this.n*gh*yo,M=(A,R,C,N,L)=>{g[v]=A,g[v+1]=R,g[v+2]=C,g[v+3]=N,g[v+4]=L,g[v+5]=o,g[v+6]=l,g[v+7]=e,g[v+8]=c,g[v+9]=h,v+=yo},y=s.x-n.x,w=s.z-n.z,b=a.x-r.x,_=a.z-r.z,S=y*_-w*b,E=-1,T=-1;if(Math.abs(S)>1e-12){let A=r.x-n.x,R=r.z-n.z;E=(A*_-R*b)/S,T=(A*w-R*y)/S}if(E>0&&E<1&&T>0&&T<1){let A=n.x+y*E,R=n.z+w*E,C=o+(l-o)*(E+T)*.5,N=(f+m)*.5,L=(u+d)*.5,F=.15;M(n.x,n.z,o,f,u),M(r.x,r.z,o,m,d),M(A+N*F,R+L*F,C+F,N,L),M(s.x,s.z,l,f,u),M(a.x,a.z,l,m,d),M(A-N*F,R-L*F,C-F,N,L)}else M(n.x,n.z,o,f,u),M(s.x,s.z,l,f,u),M(r.x,r.z,o,m,d),M(s.x,s.z,l,f,u),M(a.x,a.z,l,m,d),M(r.x,r.z,o,m,d);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),s=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=s,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*gh*yo;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*gh),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,s,r,a,o=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new mn(new Uint8Array(e*n),e,n,os,Ge),this.stateTex.minFilter=this.stateTex.magFilter=Ee,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(s,r,1/(e*a),1/(n*a)),c.uGen.value.set(o,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),s=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||s<0||n>=this.w||s>=this.h)return null;let r=new Uint8Array(4),a=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,a,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:a[0],angle:a[1],time:a[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var CM=`
varying vec3 vFsWorld;
${$r}
uniform vec4 uImplA[${ds}]; uniform vec4 uImplB[${ds}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,PM=`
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
    float vd = fC.r * ${Zd.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${Kd.toFixed(1)};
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
`;function Bm(i,t){let e=new Pr(i.polygon.map(([c,h])=>new kt(c,h))),n=new Ga(e),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getX(c),f=s.getY(c);s.setXYZ(c,h,0,f)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let a=n.index;if(a){let c=a.getX(0),h=a.getX(1),f=a.getX(2);if((s.getZ(h)-s.getZ(c))*(s.getX(f)-s.getX(c))-(s.getX(h)-s.getX(c))*(s.getZ(f)-s.getZ(c))<0)for(let m=0;m<a.count;m+=3){let d=a.getX(m+1);a.setX(m+1,a.getX(m+2)),a.setX(m+2,d)}}n.computeBoundingSphere(),n.computeBoundingBox();let o=new es({color:16777215,roughness:1,metalness:0});o.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+CM).replace("#include <map_fragment>",PM).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},o.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new me(n,o);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),o.dispose()}}}function Hm(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function IM(i,t=7){let e=Hm(t),n=[],s=[],r=[];for(let o=0;o<i;o++){let l=(o+.2+.6*e())/i*Math.PI*2,c=i>1?.2+.3*e():0,h=Math.cos(l)*c,f=Math.sin(l)*c,u=e()*Math.PI*2,m=Math.cos(u),d=Math.sin(u),x=u+1.2+e()*.8,p=Math.cos(x),g=Math.sin(x),v=.68+.32*e(),M=.16+.26*e(),y=.07,w=.1+.05*e(),b=n.length/3,_=.8+.4*e(),S=(E,T,A,R)=>{n.push(h+m*E+p*A*R,T,f+d*E+g*A*R),r.push(_,1,0)};S(0,0,-1,y),S(0,0,1,y),S(M,v,-1,w),S(M,v,1,w),s.push(b,b+1,b+2,b+1,b+3,b+2)}let a=new be;return a.setAttribute("position",new te(n,3)),a.setIndex(s),a.setAttribute("normal",new te(r,3)),a}var LM=`
attribute vec2 iPos; attribute vec4 iRnd;
${$r}
varying vec3 vCropCol;
`,DM=`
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
`;function Vm(i,{spacing:t,grid:e,blades:n}){let s=Math.round(e/t),r=s*t,a=s*s,o=Hm(99),l=new On,c=IM(n);l.setAttribute("position",c.attributes.position),l.setAttribute("normal",c.attributes.normal),l.setIndex(c.index);let h=new Float32Array(a*2),f=new Float32Array(a*4);for(let d=0,x=0;d<s;d++)for(let p=0;p<s;p++,x++)h[x*2]=(p+.5+(o()-.5)*.22)*t,h[x*2+1]=(d+.5+(o()-.5)*.7)*t,f[x*4]=o(),f[x*4+1]=o(),f[x*4+2]=o(),f[x*4+3]=o();l.setAttribute("iPos",new Tn(h,2)),l.setAttribute("iRnd",new Tn(f,4)),l.instanceCount=a;let u=new Ke({color:16777215,side:ve});u.onBeforeCompile=d=>{Object.assign(d.uniforms,i),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
`+LM).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",DM),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},u.customProgramCacheKey=()=>"fauramin-crop-v1";let m=new me(l,u);return m.frustumCulled=!1,m.receiveShadow=!0,m.castShadow=!1,m.name="surface.crop",m.matrixAutoUpdate=!1,{mesh:m,G:r,radius:r/2,count:a,tris:a*n*2,dispose(){l.dispose(),c.dispose(),u.dispose()}}}function Qd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function vh(i,t,{depth:e=!1,grow:n=.3,tuft:s=!1,leaf:r=!1}={}){return i.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),(s||r)&&(a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"));let o=`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(.5-n/4).toFixed(4)}) discard;`;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;
`+$r),e?a.fragmentShader=a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+o):a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${o}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${s?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${s||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(s||r)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},i.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+s+r,i}function Gm(i,t,e){let n=new ze;n.name="surface.pads";let s=Qd(4242),r=i.obstacles??[],a=[],o=[];for(let u of r){if(!u.bushy||!u.pad)continue;let m=e==="low"?.95:.72,d=Math.ceil(u.pad*2/m);for(let x=0;x<d;x++)for(let p=0;p<d;p++){let g=u.x-u.pad+(p+.5+(s()-.5)*.7)*m,v=u.z-u.pad+(x+.5+(s()-.5)*.7)*m,M=Math.hypot(g-u.x,v-u.z),y=(.5+.3*s())*(e==="low"?1.2:1);M<(u.towerR??1.5)+y*.55||o.push({x:g,z:v,rad:y,sy:.85+.6*s(),rot:s()*6.283,tone:s(),lift:.25+.3*s()})}}let l=0,c=0;if(o.length){let u=new ks(1,2),m=u.attributes.position,d=Qd(5),x=new Map;for(let O=0;O<m.count;O++){let W=m.getX(O).toFixed(3)+m.getY(O).toFixed(3)+m.getZ(O).toFixed(3),q=x.get(W);q===void 0&&(q=.86+.28*d(),x.set(W,q)),m.setXYZ(O,m.getX(O)*q,m.getY(O)*q,m.getZ(O)*q)}for(let O=0;O<m.count;O++){let W=Math.hypot(m.getX(O),m.getY(O),m.getZ(O));u.attributes.normal.setXYZ(O,m.getX(O)/W,m.getY(O)/W,m.getZ(O)/W)}let p=vh(new Ke({color:16777215,side:ve}),t),g=new gn(u,p,o.length),v=new Kt,M=new Ve,y=new on,w=new Xt,b=new V,_=new V;o.forEach((O,W)=>{y.set((s()-.5)*.6,O.rot,(s()-.5)*.6),M.setFromEuler(y),b.set(O.rad,O.rad*O.sy,O.rad),_.set(O.x,O.rad*O.sy*O.lift+.12,O.z),v.compose(_,M,b),g.setMatrixAt(W,v),w.setRGB(.022+.02*O.tone,.075+.05*O.tone,.012+.01*O.tone),g.setColorAt(W,w),O.q=M.clone(),O.cy=_.y}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,g.name="surface.bushes",g.customDepthMaterial=vh(new Lr({depthPacking:ad,side:ve}),t,{depth:!0}),n.add(g),l=o.length,a.push(u,p,g.customDepthMaterial,g);let S=e==="low"?26:60,E=[],T=[],A=Qd(77);for(let O=0;O<4;O++){let W=O/4*Math.PI*2+A(),q=Math.cos(W),X=Math.sin(W),H=E.length/3,Y=.8+.4*A(),rt=.35+.5*A(),dt=.26;E.push(0,0,0,q*Y*.5-X*dt,rt*.6,X*Y*.5+q*dt,q*Y*.5+X*dt,rt*.6,X*Y*.5-q*dt,q*Y,rt,X*Y),T.push(H,H+1,H+2,H+1,H+3,H+2)}let R=new be;R.setAttribute("position",new te(E,3)),R.setIndex(T),R.computeVertexNormals();let C=vh(new Ke({color:16777215,side:ve}),t,{leaf:!0}),N=new gn(R,C,o.length*S),L=new V,F=new V(0,1,0),P=new Ve,D=new Ve,k=0;for(let O of o)for(let W=0;W<S;W++){let q=A()*1.25-.25,X=A()*Math.PI*2,H=Math.sqrt(Math.max(0,1-q*q));L.set(H*Math.cos(X),q,H*Math.sin(X)),_.set(L.x*O.rad,L.y*O.rad*O.sy,L.z*O.rad).multiplyScalar(.97).applyQuaternion(O.q),_.x+=O.x,_.y+=O.cy,_.z+=O.z,_.y<.03&&(_.y=.03),L.applyQuaternion(O.q),L.y+=.9,L.normalize(),P.setFromUnitVectors(F,L),D.setFromAxisAngle(F,A()*6.283),P.multiply(D);let Y=.15+.12*A();b.set(Y,Y,Y),v.compose(_,P,b),N.setMatrixAt(k,v);let rt=A(),dt=A()<.22?1:0;w.setRGB(.05+.06*rt+.07*dt,.15+.15*rt+.13*dt,.024+.014*rt+.02*dt),N.setColorAt(k++,w)}N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0,N.receiveShadow=!0,N.frustumCulled=!1,N.name="surface.leaves",n.add(N),c=k,a.push(R,C,N)}let h=[];for(let u of r){if(u.bushy||!u.pad)continue;let m=e==="low"?.5:.3,d=Math.ceil(u.pad*2/m);for(let x=0;x<d;x++)for(let p=0;p<d;p++){let g=u.x-u.pad+(p+s())*m,v=u.z-u.pad+(x+s())*m;Math.hypot(g-u.x,v-u.z)<(u.towerR??1.5)+1||h.push({x:g,z:v,s:.22+.2*s(),h:.16+.2*s(),rot:s()*6.283,tone:s()})}}let f=0;if(h.length){let u=new La(1,1,5,1,!0);u.translate(0,.5,0),u.rotateX(Math.PI),u.translate(0,1,0);let m=vh(new Ke({color:16777215,side:ve}),t,{grow:.05,tuft:!0}),d=new gn(u,m,h.length),x=new Kt,p=new Ve,g=new on,v=new Xt,M=new V,y=new V;h.forEach((w,b)=>{g.set(0,w.rot,0),p.setFromEuler(g),M.set(w.s,w.h,w.s),y.set(w.x,0,w.z),x.compose(y,p,M),d.setMatrixAt(b,x),v.setRGB(.1+.09*w.tone,.36+.16*w.tone,.03+.03*w.tone),d.setColorAt(b,v)}),d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.receiveShadow=!0,d.frustumCulled=!1,d.name="surface.padgrass",n.add(d),f=h.length,a.push(u,m,d)}return{group:n,bushCount:l,leafCount:c,tuftCount:f,dispose(){for(let u of a)u.dispose?.()}}}var Wm={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,coverPpm:6},low:{ppm:8,cropSpacing:.6,cropGrid:90,blades:6,coverPpm:4}};function Xm({renderer:i,scene:t,fieldSim:e=null,fieldDef:n,quality:s="high"}){let r=Wm[s]??Wm.high,a=Om(),o=zm(n,2),l=Um(256),c=km(n,o,r.coverPpm);a.uNoise.value=l,a.uCover.value=c;let h=new xh(i,o,r.ppm,a),f=Jd[n.crop]??Jd.wheat,u=n.cropAngle??0,m=Math.cos(u),d=Math.sin(u);a.uCropP.value.set(f.row,m,d,1),a.uCropShape.value.set(f.height,f.size*r.cropSpacing/.37,f.lean,f.wind),a.uCropFarA.value.copy(qr(f.farA)),a.uCropFarB.value.copy(qr(f.farB)),a.uCropUnder.value.copy(qr(f.under)),a.uCropTop.value.copy(qr(f.top)),a.uCropBase.value.copy(qr(f.base)),a.uTune2.value.x=f.rowContrast;let x=Math.max(1.2,...(n.obstacles??[]).map(E=>E.towerR??1.5));a.uTune2.value.y=x+.9;let p=new ze;p.name="surface";let g=Bm(n,a);p.add(g.mesh);let v=r.cropSpacing;a.uCropP.value.x=v;let M=Vm(a,{spacing:v,grid:r.cropGrid,blades:r.blades});p.add(M.mesh),a.uCropGrid.value.set(0,0,M.G,M.radius),a.uCrop3D.value.set(0,0,M.radius);let y=Gm(n,a,s);p.add(y.group),t.add(p);let w=new V,b=new V,_=0,S={group:p,map:h,quality:s,paint(E){h.add(E)},paintMany(E,{dry:T=!1}={}){let A=T?-1e3:h.time;for(let R=0;R<E.length;R++)h.add(E[R],A)},update({dt:E=0,time:T=0,camera:A,focus:R}={}){_++,h.time=T,a.uTime.value=T,h.flush(!0);let C=performance.now()*.001;a.uWind.value=C%3600,a.uPulse.value=.5+.5*Math.sin(C*5.2);let N=R?.x??0,L=R?.z??0;if(A){A.getWorldPosition(b),A.getWorldDirection(w);let F=Math.hypot(w.x,w.z),D=M.radius*.6;w.y<-.001&&F>.001?D=Math.min(D,Math.max(0,b.y)*F/-w.y):F<=.001&&(D=0),N=b.x+(F>.001?w.x/F:0)*D,L=b.z+(F>.001?w.z/F:0)*D}a.uCrop3D.value.set(N,L,M.radius),a.uCropGrid.value.x=m*N+d*L,a.uCropGrid.value.y=-d*N+m*L},reset(){h.clear(),S.setHighlight(null)},syncFromSim(){let E=e;E?.state&&h.fillFromGrid(E.state,E.nx,E.nz,E.minX,E.minZ,E.cell??.25,Math.atan2(d,m))},fillAll(){h.fillAll(Math.atan2(d,m))},setHighlight(E){let T=a.uHi.value;for(let A=0;A<fs;A++){let R=E?.[A];R?T[A].set(R.x,R.z,Math.min(7,Math.max(1.6,Math.sqrt((R.area??1)/Math.PI)*1.5+1.3)),0):T[A].set(0,0,0,0)}},tune(E={}){let T=a.uTune.value,A=a.uTune2.value;E.soilGain!==void 0&&(T.x=E.soilGain),E.cropGain!==void 0&&(T.y=E.cropGain),E.wet!==void 0&&(T.z=E.wet),E.relief!==void 0&&(T.w=E.relief),E.rowContrast!==void 0&&(A.x=E.rowContrast),E.grassGain!==void 0&&(A.z=E.grassGain),E.crop3D!==void 0&&(a.uCropP.value.w=E.crop3D?1:0,M.mesh.visible=!!E.crop3D)},stats(){return{quality:s,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.tris,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(E,T){try{return h.sample(E,T)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return S}var tf=70*Math.PI/180,sf=[.62,-.785],qm=Math.hypot(...sf),$n=new V(sf[0]/qm*Math.cos(tf),Math.sin(tf),sf[1]/qm*Math.cos(tf)).normalize(),rf=new Xt("#fff2df"),af=3,of=new Xt("#d5e0ff"),$m=new Xt("#a8896c"),lf=1,bo="#a5afda",Ym="#2f74d6",Zm=i=>new oe().set(...i).invert(),NM=Zm([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),FM=Zm([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),ps=new V,ef=i=>{i=Math.min(Math.max(i,0),.98);let t=1-.983729*i,e=.0245786-.432951*i,n=-90537e-9-.238081*i;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function Km(i,t=new Xt){return t.set(i),ps.set(t.r,t.g,t.b).applyMatrix3(FM),ps.set(ef(ps.x),ef(ps.y),ef(ps.z)).applyMatrix3(NM).multiplyScalar(.6),t.setRGB(Math.max(ps.x,4e-4),Math.max(ps.y,4e-4),Math.max(ps.z,4e-4))}var nf=["r","g","b"].map(i=>(rf[i]*af*$n.y+of[i]*lf)/Math.PI);function Qt(i,t=1){let e=Km(i);return e.setRGB(e.r/nf[0]*t,e.g/nf[1]*t,e.b/nf[2]*t)}function an(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var UM={},_h=(i,t)=>UM[i]??=t();function kM(i,t){let e=an(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return n}function $s(i,t,e,n=.5){let s=[],r=1,a=0;for(let o=0;o<t;o++)s.push({n:i<<o,a:kM(i<<o,e+o*17),amp:r}),a+=r,r*=n;return(o,l)=>{let c=0;for(let{n:h,a:f,amp:u}of s){let m=(o-Math.floor(o))*h,d=(l-Math.floor(l))*h,x=Math.floor(m)%h,p=Math.floor(d)%h,g=m-Math.floor(m),v=d-Math.floor(d);g=g*g*(3-2*g),v=v*v*(3-2*v);let M=(x+1)%h,y=(p+1)%h;c+=u*((f[p*h+x]*(1-g)+f[p*h+M]*g)*(1-v)+(f[y*h+x]*(1-g)+f[y*h+M]*g)*v)}return c/a}}function yh(i,t,e,{wrap:n=ji,aniso:s=8,mips:r=!0}={}){let a=new mn(i,t,e,Qe,Ge);return a.wrapS=a.wrapT=n,a.magFilter=Le,a.minFilter=r?Cn:Le,a.generateMipmaps=r,a.anisotropy=s,a.needsUpdate=!0,a}function Jm(){let t=_h("noise",()=>{let e=new Uint8Array(1048576),n=52,s=an(5),r=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n);for(let p=0;p<n*n;p++)r[p]=s(),a[p]=s(),o[p]=s();let l=$s(8,5,11,.6),c=$s(110,2,23,.7),h=$s(4,5,37,.5),f=new Float32Array(512*512),u=new Float32Array(512*512),m=new Float32Array(512*512),d=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let v=g/512,M=p/512,y=p*512+g,w=v*n,b=M*n,_=Math.floor(w),S=Math.floor(b),E=9,T=0;for(let A=-1;A<2;A++)for(let R=-1;R<2;R++){let C=(S+A+n)%n*n+(_+R+n)%n,N=_+R+r[C]-w,L=S+A+a[C]-b,F=N*N+L*L;F<E&&(E=F,T=o[C])}f[y]=l(v,M),u[y]=c(v,M),m[y]=h(v,M),d[y]=(1-Math.sqrt(E))*.62+T*.28+u[y]*.35}let x=(p,g)=>{let v=0,M=0;for(let y of p)v+=y;v/=p.length;for(let y of p)M+=(y-v)**2;M=Math.sqrt(M/p.length);for(let y=0;y<p.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(p[y]-v)/M*48))};return x(d,0),x(f,1),x(u,2),x(m,3),e});return yh(t,512,512)}function jm(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,i,t),n(r);let a=r.getImageData(0,0,i,t).data,o=new Uint8Array(i*t*4);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=((t-1-l)*i+c)*4,f=(l*i+c)*4;o[h]=o[h+1]=o[h+2]=a[f],o[h+3]=a[f+1]}return o}var Mo=i=>`rgb(${Math.max(0,Math.min(255,i|0))},255,0)`;function Qm(){let i=_h("leaf",()=>jm(512,256,150,t=>{let e=an(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let s=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(s*5+1)),a=128+Math.cos(s)*r,o=128+Math.sin(s)*r;t.save(),t.translate(a,o),t.rotate(e()*6.283),t.fillStyle=Mo(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return yh(i,512,256,{wrap:pn,aniso:4})}function tg(){let i=_h("tuft",()=>jm(512,512,140,t=>{let e=an(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let s=n>200,r=s?11:10;for(let a=0;a<r;a++){let o=a*2.4+e()*.5,l=Math.sqrt((a+.3)/r)*88,c=n+Math.cos(o)*l,h=128+Math.sin(o)*l,f=e()*90,u=(s?20:25)+e()*14;for(let m=0;m<17;m++){let d=m/17,x=e()*6.283,p=s?u*(.55+e()*.75)*(1-d*.4):13+e()*14,g=s?0:u*Math.sqrt(e())*1.15,v=e()*6.283,M=c+Math.cos(v)*g,y=h+Math.sin(v)*g;t.strokeStyle=Mo(40+f+d*95+e()*45),t.lineWidth=s?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(x)*p,y+Math.sin(x)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let s=34+e()*188,r=120+e()*100,a=(e()-.5)*60+(s-128)*.22,o=n/74;t.strokeStyle=Mo(70+o*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(s,256),t.quadraticCurveTo(s,256-r*.6,s+a,256-r),t.stroke(),t.strokeStyle=Mo(135+o*80+e()*50),t.lineWidth=8+e()*5;let l=s+a,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+a*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let s=300+e()*168,r=70+e()*150,a=(e()-.5)*120+(s-384)*.4,o=n/80;t.fillStyle=Mo(90+o*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(s-l,256),t.quadraticCurveTo(s-l*.5,256-r*.7,s+a,256-r),t.quadraticCurveTo(s+l,256-r*.6,s+l,256),t.fill()}t.restore()}));return yh(i,512,512,{wrap:pn,aniso:4})}function eg(){let s=_h("cloud",()=>{let r=new Uint8Array(1310720),a=$s(4,5,91,.6),o=$s(4,5,191,.6),l=an(1234);for(let c=0;c<8;c++){let h=c>=5,f=h?12:17,u=[],m=c%4*256,d=(c>>2)*160;for(let x=0;x<f;x++){let p=l()*2-1,g=1-Math.abs(p)**1.7,v=(h?9:12)+g*(h?14:24)*(.5+l()*.6);u.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),v])}for(let x=0;x<160;x++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,v=x/160*.5+c*.31,M=p+(a(g,v)-.5)*46,y=x+(o(g,v)-.5)*38,w=0,b=0,_=0;for(let[N,L,F]of u){let P=(M-N)/F,D=(y-L)/F,k=1-P*P-D*D;if(k>-.35){let O=Math.max(0,k+.35);w=Math.max(w,O);let W=O*O*O;b+=W*(.5+.5*Math.max(-1,Math.min(1,D*1.1-P*.25))),_+=W}}let S=Math.max(0,Math.min(1,(y-34)/16)),E=Math.max(0,Math.min(1,w*1.9-.12))*S,T=Math.max(0,Math.min(1,(y-40)/60)),A=_>0?.55*(b/_)+.45*T:0,R=Math.min(1,p/12,(255-p)/12,x/8,(159-x)/8),C=((d+x)*1024+m+p)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(A*1.05+(o(g*2.3,v*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(A*1.05+(o(g*2.3,v*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*R*255}}return r});return yh(s,1024,320,{wrap:pn,aniso:1})}var Yr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Re=1536,Yn=1024,ng=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function zM(i,t,e){let n=1e12,s=1;for(let r=0,a=i.length-1;r<i.length;a=r++){let o=i[a][0]-i[r][0],l=i[a][1]-i[r][1],c=t-i[r][0],h=e-i[r][1],f=Math.max(0,Math.min(1,(c*o+h*l)/(o*o+l*l))),u=c-o*f,m=h-l*f;n=Math.min(n,u*u+m*m);let d=e>=i[r][1],x=e<i[a][1],p=o*h>l*c;(d&&x&&p||!d&&!x&&!p)&&(s=-s)}return s*Math.sqrt(n)}function ig(i){let t=i.polygon,e=t.map(L=>L[0]),n=t.map(L=>L[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=i.scenery,c=l.neighbours,h=an([...i.id].reduce((L,F)=>L*31+F.charCodeAt(0),7)),f=[],u=(s+r)/2,m=9,d=(L,F,P,D,k)=>{let O=[];for(let W=0;W<L.length;W++){let q=L[W],X=L[(W+1)%L.length],H=(q[0]*F+q[1]*P-D)*k,Y=(X[0]*F+X[1]*P-D)*k;if(H<=0&&O.push(q),H*Y<0){let rt=H/(H-Y);O.push([q[0]+(X[0]-q[0])*rt,q[1]+(X[1]-q[1])*rt])}}return O},x=L=>F=>{let P={type:Yr[L]??0,tint:h(),ang:h(),poly:F};return f.push(P),{leaf:P}},p=(L,F,P,D,k,O=!1)=>W=>{let q=d(W,L,F,P,1),X=d(W,L,F,P,-1);return{nx:L,nz:F,d:P,hid:O,a:D(q),b:k(X)}},g=(L,F,P,D)=>p(1,0,L,F,P,D),v=(L,F,P,D)=>p(0,1,L,F,P,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=L=>F=>{let P=1e9,D=-1e9,k=1e9,O=-1e9,W=0,q=0;for(let[Tt,zt]of F)P=Math.min(P,Tt),D=Math.max(D,Tt),k=Math.min(k,zt),O=Math.max(O,zt),W+=Tt,q+=zt;if(F.length<3)return x("grass")(F);W/=F.length,q/=F.length;let X=D-P,H=O-k,Y=Math.hypot(W,q),rt=150+Y*.22+h()*130;if(Math.max(X,H)<rt)return x(L??M[h()*M.length|0])(F);let dt=(h()-.5)*.34,ct=Math.cos(dt),vt=Math.sin(dt),Pt=.36+h()*.28,ht,xt,It;return X>H?(ht=ct,xt=vt,It=(P+X*Pt)*ct+q*vt):(ht=-vt,xt=ct,It=-W*vt+(k+H*Pt)*ct),p(ht,xt,It,y(),y())(F)},w=[],b,_=(L,F,P,D,k)=>w.push({axis:L,pos:F,a:P,b:D,w:k}),S=c.north,E=c.south,T=g(r+130,v(a-215,y(),x(S)),y()),A=g(r+185,x(c.east),y());if(l.trackSide==="west"){let L=s-3,F=o+m+6;_(0,L,-Re,Re,2),_(1,F,-Re,L,2.7),_(1,a-232,-Re,Re,2.6),_(1,o+190,L,Re,2.4),b=g(L,v(a-62,v(a-150,y(),g(L-90,x("grass"),x("wood"))),v(F,g(s-290,y(),x(c.west)),g(L-170,y(),v(o+190,x(E==="grass"?"wheat":"soil"),y())))),v(a-2.4,T,v(o+m-1.5,A,v(o+190,g(r+70,x(E),y()),g(r+160,x("soil"),y())))))}else{let L=o+m+3;_(1,L,-Re,Re,2),_(0,s-16,L,Re,2.5),_(0,r+200,-Re,Re,2.4),_(1,a-240,-Re,Re,2.6),b=v(L,v(a-2.4,g(s-40,y(),T),v(o+2,g(u,g(s-210,y(),x(c.west)),g(r+200,x(c.east),y()),!0),x("grass"))),g(s-16,g(s-220,y(),x("ripe")),v(L+180,g(r+90,x(E),x("soil")),y())))}let R=b([[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]]),C=(L,F)=>{let P=R,D=1e9;for(;!P.leaf;){let k=P.nx*L+P.nz*F-P.d;P.hid||(D=Math.min(D,Math.abs(k))),P=k<0?P.a:P.b}return C.d=D,P.leaf};return{def:i,poly:t,x0:s,x1:r,z0:a,z1:o,headZ:o,H:m,leaves:f,roads:w,find:C,roadDist:(L,F)=>{let P=1e9;for(let D of w){let k=D.axis?F:L,O=D.axis?L:F,W=Math.max(D.a-O,O-D.b,0);P=Math.min(P,Math.hypot(k-D.pos,W)-D.w)}return P},dist:(L,F)=>zM(t,L,F)}}var sg=i=>`
#define NP ${i.poly.length}
#define NR ${i.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Re).toFixed(1)}+.5; }
`,OM=`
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
`;function rg({layout:i,tex:t,quality:e,shared:n}){let s=new Uint8Array(Yn*Yn*4),r=new Uint8Array(Yn*Yn),a=2*Re/Yn;for(let _=0;_<Yn;_++)for(let S=0;S<Yn;S++){let E=(S+.5)*a-Re,T=(_+.5)*a-Re,A=i.find(E,T),R=_*Yn+S;s[R*4]=A.type,s[R*4+1]=A.tint*255,s[R*4+2]=A.ang*255,s[R*4+3]=255,r[R]=Math.min(255,i.find.d*10)}let o=new mn(s,Yn,Yn),l=new mn(r,Yn,Yn,os);o.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=Le,o.minFilter=o.magFilter=Ee;let c={uLandA:{value:o},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:i.poly.map(_=>new kt(..._))},uRoad:{value:i.roads.map(_=>new se(_.axis,_.pos,_.a,_.b))},uRoadW:{value:i.roads.map(_=>_.w)},uHead:{value:new se(i.headZ,i.H,i.x0-1.5,0)},uLo:{value:ng.map(_=>Qt(_[0]))},uHi:{value:ng.map(_=>Qt(_[1]))},uTime:n.uTime,uDirt:{value:Qt("#d2b6ae")},uDirtLo:{value:Qt("#9b7f78")},uVerge:{value:Qt("#b4b47c")},uVergeLo:{value:Qt("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(_,S)=>new kt(_,S),f=420,u=3400,m=[],d=[],x=-.06,p=i.poly.map((_,S)=>{let E=i.poly.length,T=i.poly[(S+E-1)%E],A=i.poly[(S+1)%E],R=T[0]-_[0],C=T[1]-_[1],N=A[0]-_[0],L=A[1]-_[1],F=Math.hypot(R,C),P=Math.hypot(N,L);return h(_[0]+(R/F+N/P)*.3,_[1]+(C/F+L/P)*.3)}),g=(_,S)=>{let E=m.length/3,T=qn.triangulateShape(_,[S]);for(let R of[..._,...S])m.push(R.x,x,R.y);let A=[..._,...S];for(let[R,C,N]of T)(A[C].x-A[R].x)*(A[N].y-A[R].y)-(A[C].y-A[R].y)*(A[N].x-A[R].x)>0?d.push(E+R,E+N,E+C):d.push(E+R,E+C,E+N)},v=_=>[h(-_,-_),h(_,-_),h(_,_),h(-_,_)],M=qn.isClockWise(p)?p:p.slice().reverse();g(v(f),M),g(v(u),v(f).reverse());let y=new be;y.setAttribute("position",new te(m,3)),y.setAttribute("normal",new te(m.map((_,S)=>S%3===1?1:0),3)),y.setIndex(d);let w=new Ke;w.userData.u=c,w.onBeforeCompile=_=>{Object.assign(_.uniforms,c),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
`+sg(i)+OM).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},w.customProgramCacheKey=()=>"land"+i.poly.length+"_"+i.roads.length;let b=new me(y,w);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),w.dispose(),o.dispose(),l.dispose()}}}function ag({layout:i,tex:t,quality:e,shared:n,land:s}){let r=e==="high",a=r?12e4:3e4,o=r?104:88,l=an(99),c=new Float32Array(a*4);for(let p=0;p<c.length;p++)c[p]=l();let h=new On,f=[],u=[],m=[];for(let p=0;p<2;p++){let g=p?0:1,v=p?1:0,M=p*4;for(let[y,w]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(y*g,w,y*v),u.push(y*.5+.5,w);m.push(M,M+1,M+2,M,M+2,M+3)}for(let[p,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(p*1.2,.72+p*.2+g*.14,g*1.2),u.push(p*.5+.5,g*.5+1.5);m.push(8,10,9,8,11,10),h.setAttribute("position",new te(f,3)),h.setAttribute("normal",new te(f.map((p,g)=>g%3===1?1:0),3)),h.setAttribute("uv",new te(u,2)),h.setIndex(m),h.setAttribute("aO",new Tn(c,4)),h.instanceCount=a,n.uTuftC.value.z=o;let d=new Ke({map:t.tuft,alphaTest:.4,side:ve});d.onBeforeCompile=p=>{Object.assign(p.uniforms,s.uniforms),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+sg(i)+`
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
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},d.customProgramCacheKey=()=>"tufts"+e+i.poly.length+"_"+i.roads.length;let x=new me(h,d);return x.frustumCulled=!1,x.receiveShadow=!0,x.name="world-tufts",{mesh:x,dispose(){h.dispose(),d.dispose()}}}var Ys=i=>{let t=new Xt(i);return t.convertLinearToSRGB(),t};function og({tex:i,quality:t,shared:e}){let n=new ze;n.name="world-sky";let s=new Wa(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new Ne({side:ln,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:Ys(bo)},uL:{value:Ys("#7fa6ea")},uM:{value:Ys("#4f92e6")},uZ:{value:Ys(Ym)},uNoise:{value:i.noise},uTime:e.uTime,uSun:{value:$n}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),a=new me(s,r);a.frustumCulled=!1,a.renderOrder=5,n.add(a);let o=t==="high"?150:96,l=an(4242),c=new Float32Array(o*4),h=new Float32Array(o*4);for(let d=0;d<o;d++){let x=d/o,p=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=p<.13,v=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,v,g?5+(l()*3|0):l()*5|0],d*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],d*4)}let f=new On;f.setAttribute("position",new te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aA",new Tn(c,4)),f.setAttribute("aB",new Tn(h,4)),f.instanceCount=o;let u=new Ne({transparent:!0,side:ve,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:i.cloud},uTime:e.uTime,uTop:{value:Ys("#f3edf6")},uBase:{value:Ys("#a7a2cf")},uHaze:{value:Ys("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new me(f,u);return m.frustumCulled=!1,m.renderOrder=-5,n.add(m),{group:n,dispose(){s.dispose(),r.dispose(),f.dispose(),u.dispose()}}}var Fe=new V,Zn=new V,Ci=new V,Ce=new V,bh=new V,Mh=[.75,.5],Dn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,s,r,a,o,l=Mh[0],c=Mh[1],h=0){return this.p.push(t,e,n),this.n.push(s,r,a),this.c.push(o.r,o.g,o.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,s,r){Fe.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),Ce.crossVectors(Fe,Zn).normalize();let a=this.count;for(let o of[t,e,n,s])this.vert(...o,Ce.x,Ce.y,Ce.z,r);this.i.push(a,a+1,a+2,a,a+2,a+3)}tri(t,e,n,s){Fe.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ce.crossVectors(Fe,Zn).normalize();let r=this.count;for(let a of[t,e,n])this.vert(...a,Ce.x,Ce.y,Ce.z,s);this.i.push(r,r+1,r+2)}box(t,e,n,s,r,a,o,l=0,c=o){let h=Math.cos(l),f=Math.sin(l),u=(m,d,x)=>{let p=m*s/2,g=x*a/2;return[t+p*h+g*f,e+d*r,n-p*f+g*h]};this.quad(u(-1,0,1),u(1,0,1),u(1,1,1),u(-1,1,1),o),this.quad(u(1,0,-1),u(-1,0,-1),u(-1,1,-1),u(1,1,-1),o),this.quad(u(1,0,1),u(1,0,-1),u(1,1,-1),u(1,1,1),o),this.quad(u(-1,0,-1),u(-1,0,1),u(-1,1,1),u(-1,1,-1),o),this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),c)}house(t,e,n,s,r,a,o,l,c,h=0){let f=Math.cos(h),u=Math.sin(h),m=.5,d=(v,M,y)=>[t+v*f+y*u,e+M,n-v*u+y*f],x=s/2,p=a/2;this.quad(d(-x,0,p),d(x,0,p),d(x,r,p),d(-x,r,p),l),this.quad(d(x,0,-p),d(-x,0,-p),d(-x,r,-p),d(x,r,-p),l),this.quad(d(x,0,p),d(x,0,-p),d(x,r,-p),d(x,r,p),l),this.quad(d(-x,0,-p),d(-x,0,p),d(-x,r,p),d(-x,r,-p),l),this.tri(d(x,r,p),d(x,r,-p),d(x,r+o,0),l),this.tri(d(-x,r,-p),d(-x,r,p),d(-x,r+o,0),l);let g=o/p*m;this.quad(d(-x-m,r-g,p+m),d(x+m,r-g,p+m),d(x+m,r+o+.05,0),d(-x-m,r+o+.05,0),c),this.quad(d(x+m,r-g,-p-m),d(-x-m,r-g,-p-m),d(-x-m,r+o+.05,0),d(x+m,r+o+.05,0),c)}lathe(t,e,n,s,r=16,a=!0){for(let o=0;o<s.length-1;o++){let[l,c]=s[o],[h,f]=s[o+1],u=s[o][2],m=l-h,d=f-c,x=Math.hypot(m,d)||1,p=m/x,g=d/x,v=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,w=Math.cos(y),b=Math.sin(y);this.vert(t+w*l,e+c,n+b*l,w*g,p,b*g,u),this.vert(t+w*h,e+f,n+b*h,w*g,p,b*g,u)}for(let M=0;M<r;M++){let y=v+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(a){let[o,l,c]=s[s.length-1];if(o>.01){let h=this.vert(t,e+l,n,0,1,0,c??s[s.length-2][2]);for(let f=0;f<=r;f++){let u=f/r*Math.PI*2;this.vert(t+Math.cos(u)*o,e+l,n+Math.sin(u)*o,0,1,0,c??s[s.length-2][2])}for(let f=0;f<r;f++)this.i.push(h,h+2+f,h+1+f)}}}tube(t,e,n,s,r,a=5){Ci.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),bh.set(Math.abs(Ci.y)>.9?1:0,Math.abs(Ci.y)>.9?0:1,0),Fe.crossVectors(bh,Ci).normalize(),Zn.crossVectors(Ci,Fe);let o=this.count;for(let l=0;l<=a;l++){let c=l/a*Math.PI*2,h=Math.cos(c),f=Math.sin(c);Ce.set(Fe.x*h+Zn.x*f,Fe.y*h+Zn.y*f,Fe.z*h+Zn.z*f),this.vert(t[0]+Ce.x*n,t[1]+Ce.y*n,t[2]+Ce.z*n,Ce.x,Ce.y,Ce.z,r),this.vert(e[0]+Ce.x*s,e[1]+Ce.y*s,e[2]+Ce.z*s,Ce.x,Ce.y,Ce.z,r)}for(let l=0;l<a;l++){let c=o+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,s,r,a,o,l,c=1,h=.12,f=Math.random,u=0){let m=new ks(1,c),d=m.attributes.position,x=new Map,p=new Xt;for(let g=0;g<d.count;g++){Fe.fromBufferAttribute(d,g);let v=`${Fe.x.toFixed(3)},${Fe.y.toFixed(3)},${Fe.z.toFixed(3)}`,M=x.get(v);if(M===void 0){let y=1+(f()-.5)*2*h;Ce.set(Fe.x/s,Fe.y/r,Fe.z/a).normalize(),p.copy(o).lerp(l,Math.max(0,Math.min(1,Ce.y*.5+.5))),M=this.vert(t+Fe.x*s*y,e+Fe.y*r*y,n+Fe.z*a*y,Ce.x,Ce.y,Ce.z,p,Mh[0],Mh[1],u),x.set(v,M)}this.i.push(M)}m.dispose()}card(t,e,n,s,r,a,o,l,c,h,f,u,m,d,x){Ci.set(s,r,a).normalize(),bh.set(Math.abs(Ci.y)>.9?1:0,Math.abs(Ci.y)>.9?0:1,0),Fe.crossVectors(bh,Ci).normalize(),Zn.crossVectors(Ci,Fe);let p=Math.cos(l)*o,g=Math.sin(l)*o,v=this.count;for(let[M,y,w,b]of[[-1,-1,f,u],[1,-1,m,u],[1,1,m,d],[-1,1,f,d]]){let _=M*p-y*g,S=M*g+y*p;this.vert(t+Fe.x*_+Zn.x*S,e+Fe.y*_+Zn.y*S,n+Fe.z*_+Zn.z*S,c[0],c[1],c[2],h,w,b,x)}this.i.push(v,v+1,v+2,v,v+2,v+3)}build(){let t=new be;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("color",new te(this.c,3)),t.setAttribute("uv",new te(this.u,2)),t.setAttribute("aFlag",new te(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var Zr=Qt("#7a5c4c",1.1),hf=Qt("#4b382f"),cg=[.004,.004,.496,.996];function wh(i,t,e,n,s,r,a,o=1,l=.72,c=0){let h=e.reduce((m,d)=>m+d[3]*d[4],0),f=new Xt,u=new V;for(let[m,d,x,p,g]of e){i.blob(m,d,x,p*l,g*l,p*l,r,a,c,.1,t,o);let v=Math.max(3,Math.round(n*p*g/h));for(let M=0;M<v;M++){let y=(M+.5)/v*2-1,w=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),_=b*Math.cos(w),S=b*Math.sin(w),E=y,T=s*(.75+t()*.5);u.set(_/p,E/g,S/p).normalize();let A=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));f.copy(r).lerp(a,A).multiplyScalar(1.45),u.y+=.35,u.normalize(),i.card(m+_*p*.84,d+E*g*.84,x+S*p*.84,_+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,S+(t()-.5)*1.1,T,t()*6.28,[u.x,u.y,u.z],f,...cg,o)}}}var uf=(i,t,e=.1)=>{let n=Qt("#1e2a18",.55);for(let s=0;s<2;s++)i.card(s*.8,e+s*.01,s*.5,0,1,0,t,s*1.1,[0,1,0],n,...cg,2)};function cf(i,t){let e=an(i),n=new Dn,s=Qt("#26381a"),r=Qt("#6d8238");if(t==="far")return n.tube([0,-.2,0],[.2,5,0],.34,.2,hf,3),wh(n,e,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,s,r,1,.8),uf(n,6.2,.22),n.build();let a=[],o=6,l=[.25,2.7,.1];n.tube([0,-.2,0],l,.42,.3,Zr,6);for(let c=0;c<o;c++){let h=c/o*6.283+e()*.7,f=c===0?.6:2.5+e()*1.5,u=Math.cos(h)*f,m=Math.sin(h)*f,d=5.7+e()*1.1+(c===0?.9:0);a.push([u,d,m,2.1+e()*.8,1.05+e()*.4]),n.tube(l,[u*.8,d-.5,m*.8],.2,.07,hf,4)}return wh(n,e,a,130,1.25,s,r),uf(n,5.6),n.build()}function lg(i,t){let e=an(i),n=new Dn,s=Qt("#1f431c"),r=Qt("#568a3a"),a=[],o=t?7:3;for(let l=0;l<o;l++){let c=l/o*6.283,h=l?.75+e()*.35:0;a.push([Math.cos(c)*h,.42+e()*.3+(l?0:.22),Math.sin(c)*h*.8,.72+e()*.28,.55+e()*.25])}return wh(n,e,a,t?360:22,t?.19:.6,s,r,1,.86,t?1:0),t||uf(n,1.7,.08),n.build()}function BM(){let i=an(8),t=new Dn,e=Qt("#2c481d"),n=Qt("#7d9c40"),s=[];t.lathe(0,-.2,0,[[1.35,0,Zr],[.85,.7,Zr],[.68,2,Zr],[.74,3.3,Zr]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[a,o,l]of r){let c=[a*.45,3.1+(o-3.1)*.5,l*.45];t.tube([a*.06,2.7,l*.06],c,.5,.3,Zr,6),t.tube(c,[a,o,l],.3,.12,hf,5)}for(let a=0;a<15;a++){let o=a*2.4,l=a/15,c=a<9?3.6+i()*1.3:1.9+i()*1.2,h=a<9?6.3+i()*1.7:9+i()*1.7;s.push([Math.cos(o)*c,h,Math.sin(o)*c,2+i()*.7,1.45+i()*.5])}return s.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),wh(t,i,s,1050,.72,e,n,1,.74,1),t.build()}function hg({layout:i,tex:t,quality:e,shared:n}){let s=new ze;s.name="world-flora";let r=e==="high",a=[],o=R=>{let C=new Ke({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ve});return a.push(C),C.onBeforeCompile=N=>{N.uniforms.uTime=n.uTime,N.uniforms.uCam=n.uCam,N.uniforms.uFoc=n.uFoc,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${R?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},C.customProgramCacheKey=()=>"leaf"+R,C},l=o(!1),c=new Kt,h=new Ve,f=new V,u=new V,m=new V(0,1,0),d=new Xt,x=(R,C,N=l,L=!1,F=!1)=>{if(a.push(R),!C.length)return;let P=F?[[],[],[],[],[],[]]:[C];if(F)for(let D of C)P[Math.floor((Math.atan2(D[2],D[0])/6.2832+.5)*5.999)].push(D);for(let D of P){if(!D.length)continue;let k=new gn(R,N,D.length);D.forEach(([O,W,q,X,H,Y,rt,dt,ct,vt],Pt)=>{c.compose(f.set(O,W,q),h.setFromAxisAngle(m,rt),u.set(X,H,Y)),k.setMatrixAt(Pt,c),k.setColorAt(Pt,d.setRGB(dt,ct,vt))}),k.castShadow=L,k.receiveShadow=L,k.computeBoundingSphere(),k.frustumCulled=!L,s.add(k),a.push(k)}},p=an(i.def.id.length*977+3),g=[[],[]],v=[],M=[],y=()=>{let R=p();return R<.12?[1.7,.8,.66]:R<.3?[1.35,.98,.8]:R<.6?[.72,.9,.72]:[1,1,1]},w=(R,C,N=1)=>{let L=i.dist(R,C);if(L<75||i.roadDist(R,C)<5||Math.max(Math.abs(R),Math.abs(C))>1500)return;N*=.85+p()*.5;let F=y(),P=.8+p()*.4,D=[R,-.06,C,N*(.9+p()*.25),N*(.9+p()*.3),N,p()*6.28,F[0]*P,F[1]*P,F[2]*P];(L<240?g[p()*2|0]:v).push(D)},b=(R,C,N)=>{if(i.dist(R,C)<9||i.roadDist(R,C)<2.4)return;let F=.75+p()*.5;M.push([R,-.1,C,N*(1.2+p()*.5),N*(.8+p()*.4),N,p()*6.28,F*(p()<.15?1.35:1),F,F])};for(let R of i.leaves){let C=R.poly,N=0,L=0;for(let P of C)N+=P[0]/C.length,L+=P[1]/C.length;let F=i.dist(N,L);if(R.type===Yr.wood){let P=C.map(O=>O[0]),D=C.map(O=>O[1]),k=F<400?8.5:14;for(let O=Math.min(...P);O<Math.max(...P);O+=k)for(let W=Math.min(...D);W<Math.max(...D);W+=k){let q=O+(p()-.5)*k,X=W+(p()-.5)*k;i.find(q,X)===R&&p()<.85&&w(q,X,1.05)}}if(R.type===Yr.soil||R.type===Yr.grass||R.type===Yr.wheat)for(let P=0,D=p()*3|0;P<D;P++){let k=p()*C.length|0,O=.25+p()*.5;w(N+(C[k][0]-N)*O,L+(C[k][1]-L)*O,1.15)}for(let P=0;P<C.length;P++){let D=C[P],k=C[(P+1)%C.length],O=k[0]-D[0],W=k[1]-D[1],q=Math.hypot(O,W);if(q<24||Math.hypot((D[0]+k[0])/2,(D[1]+k[1])/2)>1480)continue;let X=i.dist((D[0]+k[0])/2,(D[1]+k[1])/2),H=p();if(H<.3&&X<620)for(let Y=0;Y<q;Y+=2.6+p()*1.4)p()<.12&&(Y+=5+p()*14),b(D[0]+O*Y/q+(p()-.5),D[1]+W*Y/q+(p()-.5),.8+p()*.7);else if(H<.72){let Y=1+(p()*2.4|0),rt=X>600?12:8;for(let dt=0;dt<Y;dt++)for(let ct=0;ct<q;ct+=rt*(.7+p()*.7)){let vt=(dt-(Y-1)/2)*8+(p()-.5)*4;w(D[0]+O*ct/q-W/q*vt,D[1]+W*ct/q+O/q*vt)}}else if(H<.86)for(let Y=p()*40;Y<q;Y+=25+p()*50)w(D[0]+O*Y/q,D[1]+W*Y/q,1.1)}}for(let R=0;R<(r?900:420);R++){let C=R*2.39996,N=620+640*Math.sqrt(R*.618%1),L=N+90*Math.sin(C*3),F=Math.round(C*14)/14;w(Math.cos(F+(p()-.5)*.06)*L,Math.sin(F+(p()-.5)*.06)*L,1.25)}if(i.def.scenery.neighbours.north==="village")for(let R=0;R<230;R++){let C=i.x0-3+p()*180,N=i.z0-76-p()**1.5*130;!n.blocked(C,N,7)&&(p()<.62||N>i.z0-105)&&w(C,N)}let _=(R,C)=>{for(;R.length>C;)R[p()*R.length|0]=R[R.length-1],R.pop()};g.forEach(R=>_(R,r?300:130)),_(v,r?2600:1100),_(M,r?1500:700),x(cf(1,"near"),g[0]),x(cf(2,"near"),g[1]),x(cf(3,"far"),v,l,!1,!0),x(lg(4,!1),M);let S=[],E=i.def.start,T=(R,C=1)=>{let N=i.z1+6.6+(p()-.5)*.5;for(let L=0;L<2;L++)S.push([R+(L-.5)*2.1*C,-.05,N+(p()-.5)*.8,1.45*C,(1.05+p()*.25)*C,1.15*C,p()*6.28,.95+p()*.1,1,.9])};T(E.x-1.2),T(E.x+4.6,1.05),T(E.x+7.6,1);for(let R=E.x+17;R<i.x1-4;R+=9+p()*22)T(R,.75+p()*.4),p()<.5&&T(R+3.4,.8+p()*.3);x(lg(6,!0),S,l,!0);let A=i.def.obstacles.filter(R=>R.type==="oak");if(A.length){let R=BM();x(R,A.map(C=>[C.x,0,C.z,1,1,1,.6,1,1,1]),o(!0),!0)}return{group:s,counts:{near:g[0].length+g[1].length,far:v.length,hedge:M.length},dispose(){a.forEach(R=>R.dispose())}}}var Kr=36,Zs=13.5,HM=1.42;function VM(){let i=new Dn,t=Qt("#e4e8f4"),e=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(x=>Qt(x,2.2)),n=Qt("#b7b2b0");i.lathe(0,-.1,0,[[2.35,0,n],[2.3,.3,n],[1.9,.42,n],[1.5,.44,n]],28,!1);let s=x=>1.5+(.8-1.5)*Math.pow(x/Kr,.85),r=[],a=.3;for(let x of e)r.push([s(a),a,x]),a+=.8;for(let x of[a,12,20,28,Kr-1.2])r.push([s(x),x,t]);i.lathe(0,0,0,r,28);let o=Qt("#dbdfee");for(let x of[13,25])i.lathe(0,x,0,[[s(x)+.03,0,o],[s(x)+.03,.16,o]],28,!1);let l=Qt("#7d8794",1.6);i.box(-1.44,.55,0,.16,2.1,.95,l),i.box(-1.75,-.1,0,.9,.62,1.3,n),i.box(-2.3,-.1,0,.5,.32,1.3,n);let c=Qt("#eceefc"),h=Qt("#c3c9ea"),f=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],u=14,m=i.count,d=new V;f.forEach(([x,p])=>{for(let g=0;g<=u;g++){let v=g/u*6.28318,M=Math.cos(v),y=Math.sin(v),w=1/Math.pow(Math.abs(M)**4+Math.abs(y)**4,.25);d.set(Math.sign(M)*Math.abs(M)**2,Math.sign(y)*Math.abs(y)**2,0).normalize(),i.vert(M*x*w,Kr+y*x*w,p,d.x,d.y,d.z,y<-.2?h:c)}});for(let x=0;x<f.length-1;x++)for(let p=0;p<u;p++){let g=m+x*(u+1)+p;i.i.push(g,g+1,g+u+2,g,g+u+2,g+u+1)}return i.box(0,Kr+1,-1.6,.8,.5,1,h),i.build()}function GM(){let i=new Dn,t=Qt("#eef0fc"),e=Qt("#e0202c",1.15),n=Qt("#dfe3f6"),s=new V,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],a=14,o=i.count;r.forEach(([f,u])=>{for(let m=0;m<=a;m++){let d=m/a*6.28318;s.set(Math.cos(d)*.9,Math.sin(d)*.9,u>0?u*.7:0).normalize(),i.vert(Math.cos(d)*f,Math.sin(d)*f,u,s.x,s.y,s.z,n)}});for(let f=0;f<r.length-1;f++)for(let u=0;u<a;u++){let m=o+f*(a+1)+u;i.i.push(m,m+1,m+a+2,m,m+a+2,m+a+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Zs-.35,Zs],c=f=>f<1.6?.7:f<3.2?.7+(f-1.6)/1.6*.65:f>Zs-.2?.14:1.35-(f-3.2)/(Zs-3.2)*.85,h=f=>f===6||f>=10?e:t;for(let f=0;f<3;f++){let u=f*2.0943951,m=Math.cos(u),d=Math.sin(u);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let p=h(x),g=y=>{let w=c(y),b=y<1.6?.6:.42*(1-y/Zs)+.1,_=.5*(1-y/Zs)**1.5+.06,S=Math.cos(_),E=Math.sin(_);return[[-.32*w,0],[0,b*.5],[.68*w,0],[0,-b*.5]].map(([T,A])=>{let R=T*S-A*E,C=T*E+A*S;return[R*m-y*d,R*d+y*m,C]})},v=g(l[x]),M=g(l[x+1]);for(let y=0;y<4;y++){let w=(y+1)%4;i.quad(v[w],v[y],M[y],M[w],p)}}}return i.build()}function WM(){let i=new Dn,t=Qt("#b3bccb",1.1),e=Qt("#8f99ab"),n=Qt("#5c7d76"),s=Qt("#b1aca8"),r=38,a=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.box(l*1.45,-.1,c*1.45,.55,.5,.55,s);let h=[0,26,r];for(let f=0;f<2;f++)i.tube([l*a(h[f]),h[f],c*a(h[f])],[l*a(h[f+1]),h[f+1],c*a(h[f+1])],.1,.085,t,4)}let o=.4;for(;o<r-1;){let l=Math.max(1.3,a(o)*1.9),c=Math.min(r,o+l),h=a(o),f=a(c),u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let d=u[m],x=u[(m+1)%4];i.tube([d[0]*h,o,d[1]*h],[x[0]*f,c,x[1]*f],.05,.05,e,3),i.tube([x[0]*h,o,x[1]*h],[d[0]*f,c,d[1]*f],.05,.05,e,3),i.tube([d[0]*f,c,d[1]*f],[x[0]*f,c,x[1]*f],.05,.05,e,3)}o=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let f=a(l);for(let u of[-1,1])i.tube([h*f,l,u*f],[h*c,l+.15,0],.07,.05,t,3),i.tube([h*f,l+1.5,u*f],[h*c,l+.2,0],.06,.05,t,3);for(let u=1;u<4;u++){let m=h*(f+(c-f)*u/4);i.tube([m,l+.05,f*(1-u/4)],[m,l+1.4*(1-u/4)+.1,0],.04,.04,e,3)}i.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return i.build()}var XM=[[28,4.6],[32,5.8],[35.8,3.8]];function df(i,t,e,n,s,r){let a=Math.cos(n),o=Math.sin(n),l=[],c=(w,b)=>[t+w*a+b*o,e-w*o+b*a],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(w=>Qt(w)),f=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(w=>Qt(w)),u=Qt("#6f89b4",1.3),m=Qt("#56698f",1.5),d=Qt("#c9d2e4"),x=Qt("#e6e9f2"),p=Qt("#33415a"),g=(w,b,_)=>{let S=c(w,b);return l.push([S[0],S[1],_]),S};for(let w=0;w<(r?13:8);w++){let b=w%2,_=-70+w*11.5+s()*4,S=24-b*26-s()*8,E=g(_,S,8),T=n+(s()<.3?Math.PI/2:0)+(s()-.5)*.2,A=9+s()*4,R=3.4+(s()<.4?2.6:0);i.house(E[0],0,E[1],A,R,7+s()*2,2.8+s(),h[s()*5|0],f[s()*5|0],T);let C=c(_+2,S);i.box(C[0],R+1.6,C[1],.8,2.3,.8,f[1],T);for(let N=-1;N<2;N+=2){let L=c(_+N*A*.22,S+4.2);i.box(L[0],1.1,L[1],1.4,1.3,.3,p,n)}}for(let[w,b,_,S,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(w,b,_*.55);i.house(T[0],0,T[1],_,E,S,3,Qt("#a9b4c9"),u,n+.05)}for(let w=0;w<8;w++){let b=g(74+w%4*7.6,-52-(w>>2)*8,5);i.lathe(b[0],0,b[1],[[3.6,0,d],[3.6,13,x],[.5,15.6,x]],14)}let v=g(62,-58,9);i.box(v[0],0,v[1],13,21,10,m,n,u),v=c(62,-58),i.box(v[0],21,v[1],6,9,6,m,n,u),v=g(118,-66,8),i.box(v[0],0,v[1],20,11,12,u,n,Qt("#8396bd"));for(let[w,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _=c(118+w*5,-66+b*4),S=c(118+w*2.4,-66+b*2.4);i.tube([_[0],11,_[1]],[S[0],36,S[1]],.4,.35,m,4)}for(let w=14;w<36;w+=5){let b=c(118,-66),_=9.5-(w-11)*.19;i.box(b[0],w,b[1],_,.5,_*.85,m,n)}v=c(118,-66),i.box(v[0],36,v[1],7,2.6,6,m,n);let M=c(66,-58),y=c(88,-52);if(i.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,u,4),v=c(62,-58),i.tube([v[0],30,v[1]],[v[0],44,v[1]],.18,.06,m,4),r)for(let w=0;w<14;w++){let b=c(-30+w%7*4.2,-10-(w>6?9:0));i.box(b[0],.1,b[1],1.9,1.3,4.2,Qt(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][w&3]),n)}return l}function ug(i){return i.def.scenery.neighbours.north==="village"?{x:i.x0+78,z:i.z0-128,rot:.06,full:!0}:{x:i.x1+250,z:i.z0-380,rot:-.4,full:!1}}function dg({layout:i,quality:t,shared:e}){let n=new ze;n.name="world-structures";let s=[],r=t==="high",a=an(51),o=new Kt,l=new Kt,c=new Kt,h=new Ke({vertexColors:!0});s.push(h);let f=new Ke({vertexColors:!0,emissive:new Xt("#8ea6e6"),emissiveIntensity:.24});s.push(f),f.onBeforeCompile=X=>{X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let u=i.def.obstacles.filter(X=>X.type==="turbine").map(X=>({x:X.x,z:X.z,s:1})),m=u.length;for(let[X,H]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])i.roadDist(X,H)>6&&u.push({x:X,z:H,s:1.05});u.forEach((X,H)=>{X.yaw=HM+Math.sin(H*2.7)*.09,X.ph=(H*1.37+.4)%2.0944,X.w=.8+.16*Math.sin(H*4.1)});let d=VM(),x=GM();s.push(d,x);let p=new gn(d,f,u.length),g=new gn(x,f,u.length);s.push(p,g),u.forEach((X,H)=>{o.makeRotationY(X.yaw).scale(new V(X.s,X.s,X.s)).setPosition(X.x,0,X.z),p.setMatrixAt(H,o),X.base=o.clone().multiply(l.makeTranslation(0,Kr,2.6)).multiply(c.makeRotationX(-.07))});let v=X=>{for(let H=0;H<u.length;H++){let Y=u[H];o.makeRotationZ(Y.ph-X*Y.w),l.multiplyMatrices(Y.base,o),l.toArray(g.instanceMatrix.array,H*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(oi),v(0);for(let X of[p,g])X.castShadow=!0,X.receiveShadow=!1,X.frustumCulled=!1,n.add(X);let M=new Ne({transparent:!0,side:ve,depthFunc:_r,uniforms:{uSun:{value:$n},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});s.push(M);for(let X of[p,g]){let H=X.geometry,Y=new gn(H,M,0);Y.instanceMatrix=X.instanceMatrix,Y.count=m,Y.frustumCulled=!1,Y.renderOrder=-8,m&&n.add(Y)}let y=i.def.obstacles.filter(X=>X.type==="pylon");if(y.length){let X=y[0],H=y[1]??{x:X.x+100,z:X.z},Y=H.x-X.x,rt=H.z-X.z,dt=Math.hypot(Y,rt),ct=Y/dt,vt=rt/dt,Pt=[[X.x-ct*420,X.z-vt*420],[X.x-ct*285,X.z-vt*285],[X.x-ct*145,X.z-vt*145],[X.x,X.z],[H.x,H.z],[H.x+ct*150,H.z+vt*150],[H.x+ct*300,H.z+vt*300],[H.x+ct*450,H.z+vt*450]],ht=WM();s.push(ht);let xt=Math.atan2(-vt,ct)+Math.PI/2,It=new gn(ht,h,Pt.length);s.push(It),Pt.forEach(([bt,at],_t)=>It.setMatrixAt(_t,o.makeRotationY(xt).setPosition(bt,0,at))),It.castShadow=!0,It.frustumCulled=!1,n.add(It);let Tt=[],zt=Math.cos(xt),Dt=-Math.sin(xt);for(let bt=0;bt<Pt.length-1;bt++)for(let[at,_t]of XM)for(let pt of[-1,1]){let B=Pt[bt],$=Pt[bt+1],et=Math.hypot($[0]-B[0],$[1]-B[1]),Q=Math.min(4.5,et*et/5200),tt=14;for(let Et=0;Et<tt;Et++)for(let St of[Et/tt,(Et+1)/tt])Tt.push(B[0]+($[0]-B[0])*St+zt*_t*pt,at-1.5-Q*4*St*(1-St),B[1]+($[1]-B[1])*St+Dt*_t*pt)}let Vt=new be;Vt.setAttribute("position",new te(Tt,3));let qt=new Tr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});s.push(Vt,qt);let j=new Ra(Vt,qt);j.frustumCulled=!1,n.add(j)}let w=new Dn,b=e.village,_=df(w,b.x,b.z,b.rot,a,b.full);e.foot.push(..._),b.full?df(w,640,520,2.2,a,!1):df(w,-560,420,1.1,a,!1);for(let[X,H]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(i.roadDist(X,H)<16)continue;let Y=a()*3;w.house(X,0,H,12,4.5,8,3,Qt("#ece3d8"),Qt("#a5523a"),Y),w.house(X+20,0,H+9,26,5.5,13,3.4,Qt("#a8715a"),Qt("#6b6f86"),Y);for(let rt=0;rt<2;rt++)w.lathe(X-14-rt*6,0,H+6,[[2.6,0,Qt("#c9d2e4")],[2.6,11,Qt("#e6e9f2")],[.3,13,Qt("#e6e9f2")]],12)}let S=w.build();s.push(S);let E=new me(S,h);E.name="world-village",n.add(E);let T=260,A=13,R=[],C=[],N=[],L=Qt("#7d564b"),F=Qt("#b28672"),P=Qt("#6d6a42"),D=new Xt,k=e.fbm;for(let X=0;X<=A;X++)for(let H=0;H<=T;H++){let Y=X/A,rt=H/T*6.28318,dt=1560+1750*Y,ct=H/T,vt=Math.cos(rt)*dt,Pt=Math.sin(rt)*dt,ht=Math.max(0,k(ct*2,.17)-.5)*2.6,xt=Math.max(0,k(ct*5,Y*.7+.2)-.42),It=Math.sin(Math.min(1,Y*1.25)*Math.PI*.5),Tt=Math.exp(-(((Y-.28)/.16)**2)),zt=-3+It*20+Tt*(ht*165+xt*130)+It*xt*120*(.5+ht);R.push(vt,zt,Pt);let Dt=k(ct*9+.3,Y*3);D.copy(L).lerp(F,Math.min(1,Math.max(0,(Dt-.3)*2.2))),zt<16?D.lerp(P,.75):Dt>.62&&D.lerp(P,.5),C.push(D.r,D.g,D.b)}for(let X=0;X<A;X++)for(let H=0;H<T;H++){let Y=X*(T+1)+H,rt=Y+T+1;N.push(Y,Y+1,rt,Y+1,rt+1,rt)}let O=new be;O.setAttribute("position",new te(R,3)),O.setAttribute("color",new te(C,3)),O.setIndex(N),O.computeVertexNormals();let W=new Ke({vertexColors:!0,side:ve});s.push(O,W),W.onBeforeCompile=X=>{X.uniforms.uNoise={value:e.noise},X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let q=new me(O,W);return q.frustumCulled=!1,q.name="world-hills",q.renderOrder=1,n.add(q),{group:n,spin:v,turbines:u,dispose(){s.forEach(X=>X.dispose())}}}function fg({layout:i,shared:t}){let e=new ze;e.name="world-life";let n=9,s=new On;s.setAttribute("position",new te([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),s.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),s.setAttribute("aS",new Tn(new Float32Array(Array.from({length:n*4},(b,_)=>(_*.6180339+.13)%1)),4)),s.instanceCount=n;let r=new Ne({side:ve,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new V(i.x1*.3,0,(i.z0+i.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),a=new me(s,r);a.frustumCulled=!1,e.add(a);let o=new Dn,l=Qt("#1a1a1f"),c=Qt("#2f6fe0"),h=Qt("#c8362c"),f=Qt("#eef0f6");o.box(0,.9,-1.2,1.2,1.1,2.4,c),o.box(0,.9,.7,1.5,2,1.5,l),o.box(0,2.9,.7,1.7,.2,1.7,f);for(let b of[-1,1])o.box(b,0,.8,.55,1.8,1.8,l),o.box(b*.9,0,-1.8,.4,1.1,1.1,l);o.box(0,.9,5.2,2.3,1.7,5.4,h),o.box(0,0,6.2,2.1,.9,1,l);let u=o.build(),m=new Dn;m.box(0,.35,0,1.8,.75,4.3,f),m.box(0,1.1,.2,1.6,.6,2.3,l,0,f);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let d=m.build(),x=new Ke({vertexColors:!0}),p=new me(u,x),g=new me(d,x);e.add(p,g);let v=i.roads.filter(b=>b.axis===1).sort((b,_)=>b.pos-_.pos),M=v[0],y=i.roads[i.roads.length-1]===M?i.roads[0]:i.roads[i.roads.length-1],w=(b,_,S,E,T)=>{let A=(S%(E*2)+E*2)%(E*2),R=A<E?1:-1,C=(A<E?A:E*2-A)-E/2+(Math.max(-1200,_.a)+Math.min(1200,_.b))/2;_.axis?(b.position.set(C,-.05,_.pos+T*R),b.rotation.y=R>0?-Math.PI/2:Math.PI/2):(b.position.set(_.pos+T*R,-.05,C),b.rotation.y=R>0?Math.PI:0)};return{group:e,update(b){w(p,M,420+b*5,700,1.1),w(g,y,90+b*17,1200,1.1)},dispose(){s.dispose(),r.dispose(),u.dispose(),d.dispose(),x.dispose()}}}function pg({renderer:i,scene:t,fieldDef:e,quality:n="high"}){let s=n==="high";i.outputColorSpace=Mn,i.toneMapping=Qa,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Bs;let r={fog:t.fog,bg:t.background};t.fog=new Sa(bo,34e-5),t.background=new Xt(bo);let a=new ze;a.name="world",t.add(a);let o=s?86:78,l=s?4096:2048,c=190,h=new Za(rf,af);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=s?.05:.09,h.shadow.radius=s?1.6:1.2;let f=new $a(of,$m,lf);a.add(h,h.target,f);let u={noise:Jm(),leaf:Qm(),tuft:tg(),cloud:eg()},m=new V().crossVectors(new V(0,1,0),$n).normalize(),d=new V().crossVectors($n,m).normalize(),x=ig(e),p=[],g={uTime:{value:0},uTuftC:{value:new V(0,0,100)},uCam:{value:new V},uFoc:{value:new V},uBoxC:{value:new V},uBoxR:{value:m},uBoxU:{value:d},uBoxH:{value:o*.995},noise:u.noise,fbm:$s(6,5,401,.5),village:ug(x),foot:p,blocked:(N,L,F)=>p.some(([P,D,k])=>Math.hypot(P-N,D-L)<k+F)},v={layout:x,tex:u,quality:n,shared:g},M=rg(v),y=ag({...v,land:M}),w=dg(v),b=hg(v),_=og(v),S=fg(v);a.add(M.mesh,y.mesh,w.group,b.group,_.group,S.group),a.traverse(N=>{N!==h&&N!==h.target&&!N.isLight&&(N.updateMatrix(),N.matrixAutoUpdate=N.parent===S.group)});let E=new V,T=new V,A=2*o/l,R=0;function C({dt:N=0,time:L,camera:F,focus:P}){R=L??R+N,g.uTime.value=R,F.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let k=34*D;g.uCam.value.copy(F.position),g.uFoc.value.set(P.x,0,P.z),g.uTuftC.value.x=F.position.x+E.x*k,g.uTuftC.value.y=F.position.z+E.z*k,T.set(P.x+E.x*24,0,P.z+E.z*24);let O=Math.round(T.dot(m)/A)*A,W=Math.round(T.dot(d)/A)*A,q=T.dot($n);T.set(0,0,0).addScaledVector(m,O).addScaledVector(d,W).addScaledVector($n,q),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector($n,c),w.spin(R),S.update(R)}return{sun:h,hemi:f,group:a,layout:x,turbines:w.turbines,counts:b.counts,update:C,dispose(){t.remove(a);for(let N of[M,y,w,b,_,S])N.dispose();for(let N in u)u[N].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),f.dispose(),t.fog=r.fog,t.background=r.bg}}}var mg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,gg=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,xg=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,vg=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Sh(i){let t=new es({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:i},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+mg).replace("#include <fog_vertex>","#include <fog_vertex>"+gg),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+xg+vg).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function _g(){let i=new es({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+mg).replace("#include <fog_vertex>","#include <fog_vertex>"+gg),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+xg+vg).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fauramin-glass-1",i}var Gi=Math.PI,qM=i=>{let t=new Xt(i);return[t.r,t.g,t.b]},de=(i,t=.5,e=0,n=.5,s=0)=>({c:qM(i),r:t,m:e,d:n,l:s,glass:!1}),$M={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},Js=(i,...t)=>de($M[i]??i,...t),J={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};J.glass={...de("#0d1a1e",.06,0,0),glass:!0};var ff=4e3,YM=131072;function Eo(i,t,e=.95){{let d=0,x=0,p=0,g=0,v=i.length/3;for(let M=0;M<i.length;M+=3)d+=i[M]/v,x+=i[M+1]/v,p+=i[M+2]/v;for(let M=0;M<t.length;M+=3){let y=t[M]*3,w=t[M+1]*3,b=t[M+2]*3,_=i[y]-d,S=i[y+1]-x,E=i[y+2]-p,T=i[w]-d,A=i[w+1]-x,R=i[w+2]-p,C=i[b]-d,N=i[b+1]-x,L=i[b+2]-p;g+=_*(A*L-R*N)+S*(R*C-T*L)+E*(T*N-A*C)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,s=new Float64Array(n*3),r=new Float64Array(n*3),a=new Map,o=Math.cos(e),l=d=>((Math.round(i[d*3]*ff)+65536)*YM+Math.round(i[d*3+1]*ff)+65536)*131072+Math.round(i[d*3+2]*ff)+65536,c=new Array(i.length/3);for(let d=0;d<c.length;d++)c[d]=l(d);for(let d=0;d<n;d++){let x=t[d*3]*3,p=t[d*3+1]*3,g=t[d*3+2]*3,v=i[p]-i[x],M=i[p+1]-i[x+1],y=i[p+2]-i[x+2],w=i[g]-i[x],b=i[g+1]-i[x+1],_=i[g+2]-i[x+2],S=M*_-y*b,E=y*w-v*_,T=v*b-M*w,A=Math.hypot(S,E,T)||1e-12;if(s[d*3]=S,s[d*3+1]=E,s[d*3+2]=T,r[d*3]=S/A,r[d*3+1]=E/A,r[d*3+2]=T/A,!(A<1e-10))for(let R=0;R<3;R++){let C=c[t[d*3+R]],N=a.get(C);N?N.push(d):a.set(C,[d])}}let h=[],f=[],u=[],m=new Map;for(let d=0;d<n;d++)if(!(Math.hypot(s[d*3],s[d*3+1],s[d*3+2])<1e-10))for(let x=0;x<3;x++){let p=t[d*3+x],g=c[p],v=0,M=0,y=0;for(let S of a.get(g))(S===d||r[d*3]*r[S*3]+r[d*3+1]*r[S*3+1]+r[d*3+2]*r[S*3+2]>=o)&&(v+=s[S*3],M+=s[S*3+1],y+=s[S*3+2]);let w=Math.hypot(v,M,y)||1;v/=w,M/=w,y/=w;let b=m.get(g),_=-1;b||m.set(g,b=[]);for(let S of b)if(f[S*3]*v+f[S*3+1]*M+f[S*3+2]*y>.9995){_=S;break}_<0&&(_=h.length/3,h.push(i[p*3],i[p*3+1],i[p*3+2]),f.push(v,M,y),b.push(_)),u.push(_)}return{p:h,n:f,i:u}}var yg=new Map,Sg=(i,t)=>{let e=yg.get(i);return e||yg.set(i,e=t()),e};function ms(i,t,e,n={}){let s=Math.min(n.b??.02,i*.45,t*.45,e*.45),{tx:r=1,tz:a=1,sx:o=0,sz:l=0,fy:c=0}=n;return Sg(`b${i.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${s.toFixed(4)},${r},${a},${o},${l},${c}`,()=>{let h=[],f=[],u=(p,g,v,M)=>{let y=p*(i/2-(M===0?0:s)),w=g*(t/2-(M===1?0:s)),b=v*(e/2-(M===2?0:s)),_=w/t+.5;return h.push(y*(1+(r-1)*_)+o*_,w-(b<0?c*_*(-b/e*2):0),b*(1+(a-1)*_)+l*_),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let v of[-1,1])for(let M of[0,1,2])m[`${p}${g}${v}${M}`]=u(p,g,v,M);let d=(p,g,v,M)=>m[`${p}${g}${v}${M}`],x=(p,g,v,M,y,w,b)=>{let _=D=>[h[D*3],h[D*3+1],h[D*3+2]],S=_(p),E=_(g),T=_(v),A=E[0]-S[0],R=E[1]-S[1],C=E[2]-S[2],N=T[0]-S[0],L=T[1]-S[1],F=T[2]-S[2],P=(R*F-C*L)*y+(C*N-A*F)*w+(A*L-R*N)*b;P>=0?f.push(p,g,v):f.push(p,v,g),M!==null&&(P>=0?f.push(p,v,M):f.push(p,M,v))};for(let p of[-1,1]){x(d(p,-1,-1,0),d(p,1,-1,0),d(p,1,1,0),d(p,-1,1,0),p,0,0),x(d(-1,p,-1,1),d(1,p,-1,1),d(1,p,1,1),d(-1,p,1,1),0,p,0),x(d(-1,-1,p,2),d(1,-1,p,2),d(1,1,p,2),d(-1,1,p,2),0,0,p);for(let g of[-1,1]){x(d(p,g,-1,0),d(p,g,1,0),d(p,g,1,1),d(p,g,-1,1),p,g,0),x(d(p,-1,g,0),d(p,1,g,0),d(p,1,g,2),d(p,-1,g,2),p,0,g),x(d(-1,p,g,1),d(1,p,g,1),d(1,p,g,2),d(-1,p,g,2),0,p,g);for(let v of[-1,1])x(d(p,g,v,0),d(p,g,v,1),d(p,g,v,2),null,p,g,v)}}return Eo(h,f,.98)})}function We(i,{closed:t=!0,caps:e=!0,crease:n=.75,loop:s=!1,flip:r=!1}={}){let a=i[0].length,o=[],l=[];for(let f of i)for(let u of f)o.push(u[0],u[1],u[2]);let c=i.length,h=(f,u,m)=>r?l.push(f,m,u):l.push(f,u,m);for(let f=0;f<(s?c:c-1);f++)for(let u=0;u<(t?a:a-1);u++){let m=f*a+u,d=f*a+(u+1)%a,x=(f+1)%c*a+(u+1)%a,p=(f+1)%c*a+u;h(m,d,x),h(m,x,p)}if(e&&!s)for(let[f,u]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let x of i[f])m[0]+=x[0]/a,m[1]+=x[1]/a,m[2]+=x[2]/a;let d=o.length/3;o.push(...m);for(let x=0;x<a;x++){let p=f*a+x,g=f*a+(x+1)%a;u?h(d,g,p):h(d,p,g)}}return Eo(o,l,n)}function Se(i,t=24,{a0:e=0,a1:n=Gi*2,closed:s=!1,crease:r=.6,scallop:a=0}={}){let o=Math.abs(n-e)>Gi*2-1e-6,l=[],c=o?t:t+1;for(let h=0;h<c;h++){let f=e+(n-e)*h/t,u=Math.cos(f),m=Math.sin(f),d=a&&h%2?1-a:1;l.push(i.map(([x,p],g)=>{let v=g===0||!a||p<.05?p:p*d;return[x,v*u,v*m]}))}return We(l,{closed:s,caps:s&&!o,loop:o,crease:r})}var gs=(i,t,e=12,n=.12)=>Sg(`cx${i},${t},${e},${n}`,()=>{let s=Math.min(n*i,t*.3),r=t/2;return Se([[-r,0],[-r,i-s],[-r+s,i],[r-s,i],[r,i-s],[r,0]],e)});function xs(i,t,{up:e=[0,1,0],caps:n=!0,crease:s=.7,scale:r=null}={}){let a=i.map(d=>new V(...d)),o=e?new V(...e):null,l=new V(1,0,0),c=new V,h=new V,f=new V,u=new V,m=a.map((d,x)=>{c.set(0,0,0),x>0&&c.add(u.subVectors(d,a[x-1]).normalize()),x<a.length-1&&c.add(u.subVectors(a[x+1],d).normalize()),c.normalize(),o?(h.crossVectors(c,o),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),f.crossVectors(h,c).normalize();let p=r?r[x]:1;return t.map(([g,v])=>[d.x+h.x*g*p+f.x*v*p,d.y+h.y*g*p+f.y*v*p,d.z+h.z*g*p+f.z*v*p])});return We(m,{caps:n,crease:s,flip:!0})}var xf=(i,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Gi*2)*i,Math.sin(n/t*Gi*2)*i]),To=(i,t,e=0)=>e?[[i/2-e,t/2],[-i/2+e,t/2],[-i/2,t/2-e],[-i/2,-t/2+e],[-i/2+e,-t/2],[i/2-e,-t/2],[i/2,-t/2+e],[i/2,t/2-e]]:[[i/2,t/2],[-i/2,t/2],[-i/2,-t/2],[i/2,-t/2]];function js(i,t){return new Cr(i.map(n=>new V(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function qe(i,t,e,n,s,r,a="xy",o=4,l=0){let c=[],h=(f,u,m,d)=>{for(let x=0;x<=o;x++){let p=d+x/o*Gi/2;c.push([l+f+Math.cos(p)*m,u+Math.sin(p)*m])}};return h(i-n,e-n,n,0),h(-i+n,e-n,n,Gi/2),h(-i+s,t+s,s,Gi),h(i-s,t+s,s,Gi*1.5),c.map(([f,u])=>a==="xy"?[f,u,r]:[f,r,u])}function ci(i,t,e=.012){let n=i.map(m=>new kt(m[0],m[1]));qn.area(n)<0&&n.reverse();let s=n.length,r=n.map((m,d)=>{let x=n[(d+s-1)%s],p=n[(d+1)%s],g=m.clone().sub(x).normalize(),v=p.clone().sub(m).normalize(),M=-(g.y+v.y),y=g.x+v.x,w=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(v))/2));return new kt(m.x+M/w*b,m.y+y/w*b)}),a=[],o=[],l=qn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),f=(m,d)=>{let x=a.length/3;for(let p of m)a.push(d,p.y,p.x);return x},u=[f(r,c),f(n,c-h),f(n,-c+h),f(r,-c)];for(let m of l)o.push(u[0]+m[0],u[0]+m[2],u[0]+m[1]),o.push(u[3]+m[0],u[3]+m[1],u[3]+m[2]);for(let m=0;m<3;m++)for(let d=0;d<s;d++){let x=u[m]+d,p=u[m]+(d+1)%s,g=u[m+1]+(d+1)%s,v=u[m+1]+d;o.push(x,p,g,x,g,v)}return Eo(a,o,.9)}var ZM=new Kt,pf=new Kt,bg=new Ve,Eh=new on,Th=new V,Mg=new V(1,1,1),Vn=new V,mf=new V(0,0,1),wo=new V,So=new V,gf=class{constructor(t,e,n,s){this.rig=t,this.obj=e,this.index=n,this.base=s,this.pre=s.clone()}add(t,e,n=[0,0,0],s=null,r=null){return Eh.set(s?.[0]??0,s?.[1]??0,s?.[2]??0),bg.setFromEuler(Eh),Th.set(n[0],n[1],n[2]),Mg.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,ZM.compose(Th,bg,Mg))}addM(t,e,n){pf.multiplyMatrices(this.pre,n);let s=pf.elements,r=e.glass?this.rig.glass:this.rig.solid,a=r.pos.length/3,o=pf.determinant()<0,{p:l,n:c,i:h}=t,f=s[5]*s[10]-s[9]*s[6],u=s[8]*s[6]-s[4]*s[10],m=s[4]*s[9]-s[8]*s[5],d=s[9]*s[2]-s[1]*s[10],x=s[0]*s[10]-s[8]*s[2],p=s[8]*s[1]-s[0]*s[9],g=s[1]*s[6]-s[5]*s[2],v=s[4]*s[2]-s[0]*s[6],M=s[0]*s[5]-s[4]*s[1],y=o?-1:1;for(let w=0;w<l.length;w+=3){let b=l[w],_=l[w+1],S=l[w+2],E=c[w],T=c[w+1],A=c[w+2];r.pos.push(s[0]*b+s[4]*_+s[8]*S+s[12],s[1]*b+s[5]*_+s[9]*S+s[13],s[2]*b+s[6]*_+s[10]*S+s[14]);let R=(f*E+d*T+g*A)*y,C=(u*E+x*T+v*A)*y,N=(m*E+p*T+M*A)*y,L=Math.hypot(R,C,N)||1;r.nor.push(R/L,C/L,N/L),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(o)for(let w=0;w<h.length;w+=3)r.idx.push(a+h[w],a+h[w+2],a+h[w+1]);else for(let w=0;w<h.length;w++)r.idx.push(a+h[w]);return this}box(t,e,n,s,r,a,o){return this.add(ms(t,e,n,o),s,r,a)}cyl(t,e,n,s,r,a=12){return this.add(gs(t,e,a),n,s,r)}bar(t,e,n,s,r={}){wo.set(...t),So.set(...e),Vn.subVectors(So,wo);let a=Vn.length();Vn.normalize();let o=Math.abs(Vn.y)>.98?Th.set(0,0,1):Th.set(0,1,0),l=new V().crossVectors(o,Vn).normalize(),c=new V().crossVectors(Vn,l),h=new Kt().makeBasis(l,c,Vn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let f=gs(n,a,r.seg??8,.2);return this.addM(f,s,h.multiply(new Kt().makeRotationY(-Gi/2)))}return this.addM(ms(n[0],n[1],a,{b:r.b??Math.min(n[0],n[1])*.14}),s,h)}hose(t,e,n=J.hose,s=10,r=6){return this.add(xs(js(t,s),xf(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let s=this.pre;return Eh.set(...e??[0,0,0]),this.pre=s.clone().multiply(new Kt().compose(new V(...t),new Ve().setFromEuler(Eh),new V(1,1,1))),n(),this.pre=s,this}},wg=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),Ks=class{constructor(t){this.group=new ze,this.group.name=t,this.bones=[],this.solid=wg(),this.glass=wg(),this.meshes=[],this.lamps=new se(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],s=!1){let r=new Ze;if(r.name=t,r.position.set(...n),e&&s){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let a=new Kt;s&&a.makeTranslation(-n[0],-n[1],-n[2]);let o=new gf(this,r,this.bones.length,a);return this.bones.push(r),o}ram(t,e,n,s,r,a=.045,o=J.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],a,o,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],a*1.18,J.black,{seg:10}),l.cyl(a*.9,a*3,J.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],a*.52,J.chrome,{seg:8}),c.cyl(a*.85,a*3,J.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new V(...e),pb:n.obj,b:new V(...s),barrel:l.obj,rod:c.obj})}link(t,e,n,s=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let a=this.bone(t+"E"),o=this.bone(t+"F");return s&&(a.cyl(s,s*1.5,J.iron,[0,0,0],null,10),o.cyl(s,s*1.5,J.iron,[0,0,0],null,10)),{bar:r.obj,e1:a.obj,e2:o.obj}}placeLink(t,e,n){Vn.subVectors(n,e);let s=Vn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(mf,Vn.multiplyScalar(1/s)),t.bar.scale.set(1,1,s),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,wo),this.toGroup(t.pb,t.b,So),Vn.subVectors(So,wo).normalize(),t.barrel.position.copy(wo),t.barrel.quaternion.setFromUnitVectors(mf,Vn),t.rod.position.copy(So),t.rod.quaternion.setFromUnitVectors(mf,Vn.negate())}build(){let t=this.bones.map(()=>new Kt);this.skeleton=new Aa(this.bones,t),this.material=Sh(this.lamps),this.glassMaterial=this.glass.idx.length?_g():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let s=new be,r=e.pos.length/3,a=new Uint8Array(r*4);for(let h=0;h<r;h++)a[h*4]=255;s.setAttribute("position",new te(e.pos,3));let o=new Int8Array(r*4);for(let h=0;h<r;h++)o[h*4]=Math.round(e.nor[h*3]*127),o[h*4+1]=Math.round(e.nor[h*3+1]*127),o[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new Qi(o,4);s.setAttribute("normal",new En(l,3,0,!0)),s.setAttribute("color",new te(e.col,3)),s.setAttribute("aSurf",new Xe(new Uint8Array(e.surf.map(Math.round)),4)),s.setAttribute("skinIndex",new Xe(new Uint8Array(e.bone),4)),s.setAttribute("skinWeight",new Xe(a,4,!0)),s.setIndex(r>65535?new Fs(e.idx,1):new Ns(e.idx,1));let c=new Ta(s,n);c.bind(this.skeleton,new Kt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var Qs=Math.PI;function Ao(i,t,e=0){let{R:n,w:s,rim:r,lugs:a=21,lugH:o=.055,rimMat:l,dish:c=.1,seg:h=40,hub:f=.13,nuts:u=10,inner:m=!0}=t,d=s/2,x=n-o,p=x-r;i.add(Se([[-d*.74,r-.03],[-d*.8,r+p*.1],[-d*.99,r+p*.42],[-d*.98,r+p*.68],[-d*.84,x-.022],[-d*.4,x-.002],[0,x+.004],[d*.4,x-.002],[d*.84,x-.022],[d*.98,r+p*.68],[d*.99,r+p*.42],[d*.8,r+p*.1],[d*.74,r-.03]],h,{crease:.9}),J.rubber,[e,0,0]);let g=d*1.05/n,v=Math.min(.036*n/1.02,Qs*n/a*.24)/n,M=[[-.02,x-.01,n-.004,0,.9],[d*.45,x-.012,n,.5,1],[d*.93,x-.04,n-.014,1,1.15],[d*1.02,r+p*.72,r+p*.8,1.08,1]];for(let _ of[1,-1])for(let S=0;S<a;S++){let E=(S+(_>0?0:.5))/a*Qs*2;i.add(We(M.map(([T,A,R,C,N],L)=>{let F=E+C*g,P=v*N,D=L===3?.03:0,k=(O,W,q)=>[q*_+e,W*Math.cos(O),W*Math.sin(O)];return[k(F-P*1.25,A,T),k(F-P*.8,R,T+D),k(F+P*.8,R,T+D),k(F+P*1.25,A,T)]}),{crease:.5}),J.tread)}let y=c,w=d*.74;i.add(Se([[w-y-.07,r-.075],[w-y-.07,r-.02],[w,r+.02],[w+.02,r+.035],[w+.05,r+.03],[w+.05,r-.01],[w+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),i.add(Se([[-w-.045,r-.02],[-w-.045,r+.03],[-w,r+.02],[-w+.1,r-.02],[-w+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),i.add(Se([[-w+.06,0],[-w+.06,r-.03],[-w+.1,r-.03],[-w+.1,0]],24,{crease:.5}),J.chassis,[e,0,0]),i.add(Se([[w-y-.12,0],[w-y-.12,r*.96],[w-y-.05,r-.05],[w-y-.03,r*.78],[w-y+.05,r*.6],[w-y+.06,r*.42],[w-y+.02,f*1.25],[w-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let _=0;_<b;_++){let S=(_+.5)/b*Qs*2,E=r*.79;i.add(ms(.03,r*.13,r*.24,{b:.012}),J.black,[e+w-y-.024,E*Math.cos(S),E*Math.sin(S)],[S,0,0])}for(let _=0;_<u;_++){let S=_/u*Qs*2,E=r*.36;i.add(gs(.021,.05,6,.2),J.steel,[e+w-y+.06,E*Math.cos(S),E*Math.sin(S)])}i.add(gs(f,.22,16,.25),t.hubMat??l,[e+w-y+.08,0,0]),i.add(gs(f*.55,.06,12,.3),J.iron,[e+w-y+.2,0,0]),m&&i.add(gs(f*1.5,.12,14),J.chassis,[e-w+.02,0,0])}function Rh(i,t,e,n,s=0,r=0,a=0,o=!0){let l=e/2;i.within([s,r,a],null,()=>{if(i.add(Se([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),J.rubber),i.add(Se([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),i.add(gs(t*.16,e*1.05,8),J.iron),o)for(let c=0;c<14;c++){let h=c/14*Qs*2;i.add(ms(e*.86,.022,.035,{b:.006}),J.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Ah=class{constructor(t,e,n,s,r,a){let o=t-s,l=e-r,c=Math.hypot(o,l),h=Math.atan2(l,o),f=Math.asin((n-a)/c);this.at=-(h+f),this.ab=-(h-f)+0,this.c=[t,e,n,s,r,a];let u=Math.sqrt(c*c-(n-a)**2);this.run=u,this.T=this.at,this.B=Qs-(h-f),this.l0=n*(this.B-this.T),this.l1=a*(Qs*2-(this.B-this.T)),this.len=this.l0+this.l1+u*2}at_(t,e){let[n,s,r,a,o,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,f,u;if(t<this.l0)c=this.T+t/r,h=n,f=s,u=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=n+(a-n)*m,f=s+(o-s)*m,u=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=a,f=o,u=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=a+(n-a)*m,f=o+(s-o)*m,u=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*u,e.y=f+Math.cos(c)*u,e}};var Ue=Math.PI,KM=i=>{let t=i.colors;return{body:Js(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:Js(t.accent,.34,0,.3),rim:Js(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Ih(i,t,e){let{z0:n,z1:s,y0:r,y1:a,wb:o,wt:l,rf:c=.12,rr:h=-.1,pr:f=.035,mid:u=.5}=e,m=n+(s-n)*u,d=(E,T,A)=>[o+(l-o)*E,r+(a-r)*E,T+A*E],x=.012,p=E=>{let T=o+(l-o)*E-x,A=r+(a-r)*E,R=n+c*E+x,C=s+h*E-x,N=.07;return[[-T,A,C],[-T,A,R],[-T*.5,A,R-N],[T*.5,A,R-N],[T,A,R],[T,A,C],[T*.5,A,C+.03],[-T*.5,A,C+.03]]};i.add(We([p(.02),p(.98)],{caps:!1,crease:.3}),J.glass),i.sym(()=>{i.bar(d(0,n,c),d(1,n,c),[.065,.09],t.cab),i.bar(d(0,s,h),d(1,s,h),[.075,.1],t.cab),i.bar(d(0,m,0),d(1,m,0),[.05,.06],t.cab),i.bar(d(0,n,0),d(0,s,0),[.07,.08],t.cab),i.bar(d(.985,n,c),d(.985,s,h),[.06,.06],t.cab),i.bar([o*1.02,r+.62,m-.1],[o*1.04,r+.62,m-.34],.014,J.steel)});let g=d(0,n,0),v=d(0,s,0);i.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),i.bar([-v[0],r,s],[v[0],r,s],[.07,.08],t.cab);let M=.42,y=d(M,s,h);i.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),i.bar([-.08,y[1]+.55,s+h*.85+.05],[.28,y[1]+.15,s+h*.6+.05],.009,J.black);let w=m+.18,b=r+.5;i.box(o*1.86,.05,s-n-.06,J.black,[0,r+.02,(n+s)/2]),i.box(.5,.42,.44,J.black,[0,r+.24,w]),i.box(.52,.12,.5,J.seat,[0,b,w],null,{b:.05}),i.box(.48,.62,.12,J.seat,[0,b+.36,w+.26],[.14,0,0],{b:.05}),i.box(.2,.32,.6,J.plastic,[.4,b+.03,w-.05],null,{b:.04}),i.box(.26,.2,.03,J.gloss,[.5,b+.42,w-.4],[-.3,-.35,0]),i.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],J.plastic),i.add(Se([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),J.black,[0,r+.72,n+.46],[0,0,Ue/2-0].map((E,T)=>T===0?0:E));let _=e.shirt??de("#b8452f",.9,0,0),S=e.hat??t.body;i.add(We([qe(.17,-.1,.1,.08,.08,b+.05,"xz"),qe(.2,-.12,.12,.1,.1,b+.34,"xz"),qe(.19,-.1,.1,.09,.09,b+.5,"xz"),qe(.07,-.06,.06,.05,.05,b+.58,"xz")]),_,[0,0,w+.06]),i.add(Se([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),J.skin,[0,b+.68,w+.04],[0,0,Ue/2]),i.add(Se([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),S,[0,b+.69,w+.04],[0,0,Ue/2]),i.box(.16,.018,.14,S,[0,b+.72,w-.12],[.12,0,0]),i.sym(()=>{i.bar([.2,b+.44,w+.04],[.25,b+.2,w-.14],.05,_),i.bar([.25,b+.2,w-.14],[.13,b+.24,n+.5],.04,J.skin),i.bar([.1,b+.08,w],[.12,b+.06,w-.38],.075,J.denim),i.bar([.12,b+.06,w-.38],[.12,r+.06,w-.44],.06,J.denim)})}function Lh(i,t,e,{z0:n,z1:s,w:r,y:a,h:o,r:l=.16,crown:c=.3}){let h=(n+s)/2,f=(s-n)/2,u=(m,d,x)=>qe(r*m,h-f*m-(x??0),h+f*m,l*m,l*m,d,"xz",4);i.add(We([u(.9,a-.05),u(.94,a)],{crease:.5}),e),i.add(We([u(.95,a-.005),u(1,a+o*.16),u(1.005,a+o*.42),u(.96,a+o*.68),u(.82,a+o*.88),u(.5,a+o*.985),u(.2,a+o)],{crease:.95}),t)}var Ro=(i,t,e,n,s,r,a,o=.045,l=.07,c=16)=>i.add(Se([[e,s-l*.2],[e,s+o],[n-.05,s+o],[n,s+o*.5],[n+.01,s-l],[n-.025,s-l],[n-.05,s]],c,{a0:r,a1:a,closed:!0,crease:.7}),t);function Dh(i,t,e,n,s,r=.42){i.sym(()=>{i.hose([[e,n,s],[e+r*.6,n+.04,s-.1],[e+r,n-.06,s-.12]],.018,J.black,6),i.box(.2,.36,.06,J.black,[e+r+.02,n-.24,s-.12],[0,.18,0],{b:.03}),i.box(.16,.3,.012,J.chrome,[e+r+.02,n-.24,s-.086],[0,.18,0],{b:.004})})}var Co=(i,t,e,n)=>{i.cyl(.05,.06,J.black,[t,e,n],[0,0,Ue/2],10),i.add(Se([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),J.amber,[t,e+.02,n],[0,0,Ue/2])},Wi=(i,t,e,n,s=1,r=J.lamp,a=0)=>{i.box(.17,.11,.07,J.black,[t,e,n],[0,a,0],{b:.02}),i.box(.14,.08,.02,r,[t,e,n+.035*s],[0,a,0],{b:.008})};function vf(i,t,e,n,s,r=.065){i.bar([t,n,e],[t,n+(s-n)*.62,e],r*1.45,J.black,{seg:14});for(let a=0;a<6;a++)i.box(.018,(s-n)*.075,.012,J.gloss,[t,n+(s-n)*(.1+a*.09),e+r*1.45],null,{b:.003});i.add(xs(js([[t,n+(s-n)*.55,e],[t,s-.14,e],[t,s-.03,e+.03],[t,s+.03,e+.12]],8),xf(r*.8,12),{up:null}),J.chrome),i.cyl(r*.62,.02,J.gloss,[t,s+.034,e+.128],[0,Ue/2,.55],10)}function Nh(i,t,{zb:e,y:n=.95,w:s=.46,zh:r}){i.box(s*1.55,.62,.5,J.chassis,[0,n-.08,e-.22],null,{b:.05}),i.box(.3,.34,.12,J.iron,[0,n+.24,e+.04],null,{b:.03}),i.sym(()=>{i.box(.07,.16,.5,J.iron,[s*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),i.bar([s*.88,.62,e-.25],[s*.88,.62,e+.02],[.08,.14],J.iron)}),i.box(.34,.12,.1,J.black,[.26,n+.2,e+.07],null,{b:.02});for(let a=0;a<4;a++)i.cyl(.028,.06,[J.redRef,J.amberRef,J.hydr,J.steel][a],[.14+a*.075,n+.2,e+.13],[0,Ue/2,0],8);i.cyl(.035,.24,J.steel,[0,n-.22,e+.1],[0,Ue/2,0],8),i.box(.26,.2,.18,J.black,[0,n-.1,e+.1],null,{b:.03}),i.box(.14,.05,Math.max(.3,r-e+.35),J.iron,[0,.46,(e+r)/2-.12])}var _f=(i,t,e,n,s=1)=>{i.box(.24*s,.13,.07,J.black,[t,e,n],null,{b:.02}),i.box(.12*s,.09,.02,J.red,[t+.05*s,e,n+.034],null,{b:.006}),i.box(.07*s,.09,.02,J.amberRef,[t-.06*s,e,n+.034],null,{b:.006})},Fh=(i,t,e,n,s,r,a,o=J.gloss)=>{for(let l=0;l<r;l++){let c=n+(s-n)*(l+.5)/r;i.box(.02,a,Math.abs(s-n)/r*.55,o,[t,e,c],[0,0,0],{b:.006})}};function Eg(i,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},s=t.wheelbase,r=i.bone("chassis"),a=i.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,J.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,J.chassis,{seg:14}),r.box(.46,.34,1.7,J.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-s],[.62,.72,-s],[.2,.2],e.dark),r.cyl(.05,1.5,J.steel,[0,.62,-s+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,J.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],J.black)}),Nh(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let o=(c,h,f,u,m)=>qe(h,f,u,m,.05,c,"xy",4);a.add(We([o(-1.42,.44,1.3,2.24,.18),o(-2.2,.45,1.28,2.21,.2),o(-3,.44,1.25,2.12,.21),o(-3.55,.41,1.2,1.99,.22),o(-3.84,.37,1.16,1.84,.22),o(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),a.add(We([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,f])=>[[-f,h-.03,c],[f,h-.03,c],[f-.05,h+.035,c],[-f+.05,h+.035,c]]),{crease:.5}),e.body),a.box(.24,.02,.5,J.black,[0,2.245,-1.85],[-.02,0,0]),a.box(.74,.6,2.35,J.black,[0,1.08,-2.65],null,{b:.06}),a.add(We([qe(.31,.86,1.46,.12,.08,-3.98),qe(.34,.84,1.5,.13,.08,-3.86),qe(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),J.black);for(let c=0;c<6;c++)a.box(.5,.018,.03,J.gloss,[0,.96+c*.075,-3.99]);a.sym(()=>{Fh(a,.432,1.55,-2.1,-3.35,9,.3),a.add(ci([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),a.box(.2,.1,.05,J.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),a.box(.12,.09,.05,J.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?J.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,J.iron,[0,.74,-3.86]),a.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Ih(a,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Lh(a,e.body,J.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])Wi(a,c,2.93,.4),Wi(a,c,2.93,-1.55,-1);for(let c of[-.28,.28])Wi(a,c,2.93,-1.57,-1);Co(a,-.52,3.22,.1),Dh(a,e,.7,2.72,-1.36,.5),vf(a,.58,-1.7,1.5,3.12),a.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,J.black,{seg:12}),a.cyl(.1,.12,J.black,[-.58,2.4,-1.7],[0,0,Ue/2]),a.within([0,1.03,0],null,()=>a.sym(()=>{Ro(a,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),Ro(a,J.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),a.add(ci([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),a.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),a.sym(()=>{_f(a,.74,1.7,1)}),a.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),a.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=Tg(i,r,n,{xr:1,xf:.97,wb:s,fender:c=>Ro(c,J.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:a,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function Tg(i,t,e,{xr:n,xf:s,wb:r,fender:a}){let o=[];for(let l of[1,-1]){let c=i.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Ue,0],()=>Ao(c,e.rear)),o.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=i.bone("k"+l,null,[l*s,e.front.R-.015,-r]);h.box(.2,.4,.24,J.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,J.chassis,[-l*.18,0,0],null,14),a&&(h.within([0,0,0],null,()=>{if(l<0){let u=h.pre;h.pre=u.clone().multiply(new Kt().makeScale(-1,1,1)),a(h),h.pre=u}else a(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],J.black));let f=i.bone("wf"+l,h,[0,0,0]);f.within([0,0,0],[0,l>0?0:Ue,0],()=>Ao(f,e.front)),o.push({o:f.obj,R:e.front.R,x:l*s,z:-r,k:h.obj})}return o}function JM(i,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},s=t.wheelbase,r=de("#f3f1e6",.34,0,.3),a=i.bone("chassis"),o=i.bone("body",null,[0,.8,-1.1],!0);a.box(.5,.5,2,J.chassis,[0,.82,-.75],null,{b:.09}),a.bar([-.62,.86,0],[.62,.86,0],.13,J.chassis,{seg:14}),a.box(.34,.26,1.4,J.chassis,[0,.66,-2.2],null,{b:.05}),a.bar([-.6,.54,-s],[.6,.54,-s],[.14,.14],e.dark),Nh(a,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),a.sym(()=>{a.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)a.box(.28,.035,.34,J.iron,[.66,.42+h*.27,-1.02])});let l=(h,f,u,m,d,x=.1)=>qe(f,u,m,d,x,h,"xy",6);o.add(We([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),o.add(We([qe(.27,.84,1.24,.17,.09,-3.2,"xy",5),qe(.29,.82,1.26,.18,.1,-3.1,"xy",5),qe(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),o.add(We([qe(.21,.89,1.19,.13,.06,-3.215,"xy",5),qe(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),J.black);for(let h=-3;h<=3;h++)o.box(.018,.26,.02,J.chrome,[h*.052,1.03,-3.22]);o.sym(()=>{o.add(Se([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Ue/2,0]),o.cyl(.118,.03,J.chrome,[.33,1.38,-3.13],[0,Ue/2,0],18),o.cyl(.095,.03,J.head,[.33,1.38,-3.145],[0,Ue/2,0],16),Fh(o,.397,1.24,-1.75,-2.6,7,.2),o.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)a.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});a.box(.32,.1,.5,J.iron,[0,.66,-2.95]),o.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Ih(o,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Lh(o,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])Wi(o,h,2.57,.3);for(let h of[-.46,.46])Wi(o,h,2.57,-1.32,-1);Co(o,.4,2.85,.02),Dh(o,e,.62,2.4,-1.1,.34),o.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,J.black,{seg:12}),o.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,J.chrome,{seg:10}),o.box(.09,.012,.09,J.chrome,[.26,2.63,-1.88],[.5,0,0]),o.within([0,.86,0],null,()=>o.sym(()=>{Ro(o,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),o.add(ci([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),o.sym(()=>{o.add(Se([[0,0],[0,.07],[.05,.06],[.07,0]],12),J.red,[.8,1.36,.89],[0,-Ue/2,0]),o.cyl(.085,.05,J.chrome,[.8,1.36,.875],[0,Ue/2,0],14)}),o.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=Tg(i,a,n,{xr:.8,xf:.74,wb:s,fender:h=>Ro(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:o,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function jM(i,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},s=t.wheelbase,r=-s/2,a=i.bone("chassis"),o=i.bone("front",null,[0,0,r],!0),l=i.bone("bodyR",null,[0,1,-.4],!0),c=i.bone("body",o,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,d]of[[a,0],[o,-s]])m.bar([-1.7,1.02,d],[1.7,1.02,d],.19,J.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,J.chassis,[.4,1.02,d],null,18)),m.box(.62,.52,1.5,J.chassis,[0,1,d],null,{b:.08});a.sym(()=>a.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),o.sym(()=>o.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),a.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),a.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),o.box(.44,.1,.7,J.iron,[0,1.18,r-.22],null,{b:.03}),o.box(.44,.1,.7,J.iron,[0,.84,r-.22],null,{b:.03}),a.cyl(.11,.78,J.steel,[0,1,r],[0,0,Ue/2],14);for(let m of[1,-1])i.ram(a,[m*.52,1,-1],o,[m*.52,1,-.72+0],.95,.06,J.black);Nh(a,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,J.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,J.chassis,[0,1.78,-1+m*.27]);l.add(Se([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,J.chrome,[.3,2.31,-.82],[0,0,Ue/2]),l.sym(()=>l.box(.06,.6,.08,J.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,J.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,J.black,[1.2,2.235,-.42]),_f(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,J.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,J.black,[0,1.62,.71]);let f=(m,d,x,p,g)=>qe(d,x,p,g,.04,m,"xy",3);c.add(We([f(-3.1,.56,1.3,2.5,.12),f(-4.3,.56,1.28,2.44,.12),f(-5.3,.54,1.26,2.34,.13),f(-5.72,.52,1.24,2.24,.14),f(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,J.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,J.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,J.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,J.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,J.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,J.black,[.562,2.2,-4.4],[-.045,0,0]),Fh(c,.555,1.75,-3.5,-5.2,10,.42)}),o.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),o.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,J.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,J.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],J.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],J.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,J.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Ih(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Lh(c,e.body,J.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,J.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])Wi(c,m,3.52,-1.68),Wi(c,m,3.52,-3.56,-1);Co(c,-.8,3.78,-1.85),Co(c,.8,3.78,-1.85),Dh(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])vf(c,m*.74,-3.66,2.25,3.95,.085);let u=[];for(let[m,d]of[[a,0],[o,-s]])for(let x of[1,-1]){let p=i.bone("w",m===o?o:null,[0,n.R-.02,d],m===o),g=p.pre;p.pre=new Kt,p.within([0,0,0],[0,x>0?0:Ue,0],()=>{Ao(p,{...n,dish:.26,inner:!1,hub:.1},h[0]),Ao(p,n,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),u.push({o:p.obj,R:n.R,x:x*1.22,z:d})}return{body:c,bodyR:l,front:o,wheels:u,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function QM(i,t,e){let n=i.bone("chassis"),s=i.bone("body",null,[0,1,-1.5],!0),r=1.14,a=.66,o=e.accent,l=new Ah(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],f=72,u=[[-a/2,0],[-a/2,.035],[a/2,.035],[a/2,0]];for(let p=0;p<f;p++){l.at_(p/f*l.len,c);let g=Math.cos(c.a),v=Math.sin(c.a);h.push(u.map(([M,y])=>[M,c.y+g*y,c.z+v*y]))}let m=We(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,J.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,J.chassis,{seg:14}),n.box(1.7,.26,.4,J.chassis,[0,.82,-2],null,{b:.05}),Nh(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let d=[];n.sym(()=>{n.add(m,J.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,J.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(v,M,y,w)=>{let b=i.bone("tw",null,[p*r,M,v]);b.within([0,0,0],[0,p>0?0:Ue,0],()=>{if(w){b.add(Se([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),J.black),b.add(Se([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let _=0;_<10;_++){let S=_/10*Ue*2,E=y*.74;b.box(.06,y*.24,y*.2,J.gloss,[.165,E*Math.cos(S),E*Math.sin(S)],[S,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let _=0;_<8;_++){let S=_/8*Ue*2;b.cyl(.022,.05,J.steel,[.3,y*.19*Math.cos(S),y*.19*Math.sin(S)],null,6)}}else{b.add(Se([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),J.black),b.add(Se([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),J.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let _=0;_<5;_++){let S=_/5*Ue*2;b.box(.02,y*.2,y*.16,J.steel,[.265,y*.66*Math.cos(S),y*.66*Math.sin(S)],[S,0,0])}}}),d.push({o:b.obj,R:y,x:p*r,z:v})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let v of[-.95,-1.5,-2.05])g(v,.33,.235,!1)}let x=(p,g,v,M,y)=>qe(g,v,M,y,.03,p,"xy",2);s.add(We([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),s.add(We([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),J.gloss),s.box(.8,.66,2.3,J.black,[0,1.16,-3],null,{b:.06}),s.add(We([qe(.34,.84,1.5,.1,.06,-4.27,"xy",2),qe(.39,.82,1.56,.1,.06,-4.1,"xy",2),qe(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),J.black);for(let p=0;p<5;p++)s.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);s.sym(()=>{s.add(ci([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),o,[.498,0,0],[0,-.03,0]),Fh(s,.487,1.62,-2.2,-3.4,7,.3),s.box(.24,.07,.06,J.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),s.box(.14,.06,.05,J.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),s.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Ih(s,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Lh(s,e.body,J.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),s.sym(()=>s.box(.13,.05,1.7,o,[.74,3.31,-.75],[0,0,-.1],{b:.02})),s.box(.9,.08,.7,J.black,[0,3.34,-.5],null,{b:.03}),s.box(1.7,.07,.16,J.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])Wi(s,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])Wi(s,p,3.12,-1.68,-1);return Co(s,.7,3.33,.02),Dh(s,e,.86,2.95,-1.5,.52),vf(s,.68,-1.98,1.7,3.35,.075),s.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,J.black,{seg:12}),s.sym(()=>{s.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),s.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),s.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),s.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),s.box(.5,.02,1.2,J.black,[r,1.96,-.2]),_f(s,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)s.box(.42,.035,.2,J.iron,[r+.1,1+p*.28,-1.72+p*.06])}),s.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),s.box(.66,.18,.03,J.black,[0,1.64,.4],[-.08,0,0]),{body:s,wheels:d,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:a}}}var t2={verdant:Eg,bluebell:JM,goliath:jM,rustler:QM},Ch=new Ze,Jr={},Ph=(i,t,e)=>i<t?t:i>e?e:i,hi=i=>Number.isFinite(i)?i:0;function yf(i){let t=new Ks("tractor-"+i.id),e=KM(i),n=(t2[i.id]??Eg)(t,i,e);t.build();let s=null,r=null;if(n.track){let{path:C,bw:N}=n.track,L=Math.round(C.len/.17),F=new Ks("lug"),P=F.bone("b");for(let k of[1,-1])P.box(N*.52,.055,.062,J.tread,[k*N*.235,.03,k>0?0:.03],[0,k*.32,0],{b:.012});P.box(.07,.09,.07,J.tread,[0,-.07,0],null,{b:.015}),F.build();let D=F.meshes[0].geometry;D.deleteAttribute("skinIndex"),D.deleteAttribute("skinWeight"),r=Sh(t.lamps),s=new gn(D,r,L*2),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(oi),t.group.add(s),t.tris+=D.index.count/3*L*2,n.lugN=L,F.material.dispose()}let a=n.body.obj.position.clone(),o=n.bodyR?.obj.position.clone(),l=n.wheels.map((C,N)=>N*.7),c=[0,0],h=Math.max(...n.wheels.map(C=>Math.abs(C.x))),f=NaN,u=0,m=0,d=0,x=0,p=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=new V(...n.exhaust);function E(){let{path:C,x:N}=n.track,L=n.lugN,F=C.len/L;for(let P=0;P<2;P++)for(let D=0;D<L;D++){C.at_(D*F+c[P],Jr);let k=.035;Ch.position.set(P?-N:N,Jr.y+Math.cos(Jr.a)*k,Jr.z+Math.sin(Jr.a)*k),Ch.rotation.set(Jr.a,0,0),Ch.updateMatrix(),s.setMatrixAt(P*L+D,Ch.matrix)}s.instanceMatrix.needsUpdate=!0}let T={group:t.group,rig:t,drawCalls:t.meshes.length+(s?1:0),tris:t.tris,exhaustPoint(C){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,A.copy(S).sub(R),C),C.applyMatrix4(t.group.matrixWorld)},jolt(C,N=0,L=0){v-=C,y+=N,b-=L},update(C,N){let L=hi(C.x),F=hi(C.z),P=hi(C.yaw),D=hi(C.v),k=hi(C.rpm),O=hi(C.load);d+=N;let W=0,q=0;f===f&&(W=-(Math.sin(P)*(L-f)+Math.cos(P)*(F-u)),q=Math.atan2(Math.sin(P-m),Math.cos(P-m)),Math.hypot(L-f,F-u)>15&&(W=q=0)),f=L,u=F,m=P;let X=1/(1-Ph(hi(C.slip),0,.5)*.8),H=hi(C.steer),Y=hi(C.artic);for(let Dt=0;Dt<n.wheels.length;Dt++){let Vt=n.wheels[Dt],qt=W+q*Vt.x;Vt.k&&(qt/=Math.max(.6,Math.cos(H))),l[Dt]=(l[Dt]-qt*X/Vt.R)%(Ue*2),Vt.o.rotation.x=l[Dt]}if(s&&(c[0]-=(W+q*n.track.x)*X,c[1]-=(W-q*n.track.x)*X,E()),Math.abs(H)>1e-4){let Dt=i.wheelbase/Math.tan(H);for(let Vt of n.wheels)Vt.k&&(Vt.k.rotation.y=-Math.atan(i.wheelbase/(Dt-Vt.x)))}else for(let Dt of n.wheels)Dt.k&&(Dt.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-Y,t.updateRams());let rt=.25+k*.75,dt=1+O*.8,ct=-.012*O,vt=Math.min(N,.033);v+=((ct-g)*160-v*12)*vt,g+=v*vt,g=Math.max(-.1,g),y+=(-130*M-9*y)*vt,M+=y*vt,b+=(-110*w-7*b)*vt,w+=b*vt;let Pt=Math.sin(d*71.3)*.0011*dt*rt,ht=Math.sin(d*83.1+1)*.0016*dt*rt+g,xt=Math.sin(d*59.7+2)*.0013*dt*rt,It=Ph(hi(C.pitch)+M,-.2,.2),Tt=-Ph(hi(C.roll),-.2,.2)+w;if(n.body.obj.position.set(a.x+Pt,a.y+ht,a.z),n.body.obj.rotation.set(It,0,Tt+xt),n.bodyR&&(n.bodyR.obj.position.set(o.x,o.y+ht*.6,o.z),n.bodyR.obj.rotation.set(It*.5,0,Tt*.8+xt*.5)),N>0){let Dt=(D-p)/Math.max(N,.001);p=D;let Vt=C.brake>.05||Math.abs(D)>.3&&Dt*Math.sign(D)<-2.2?1:0;x+=(Vt-x)*Math.min(1,N*14),_+=(Ph(O*2,0,1)-_)*Math.min(1,N*3)}let zt=d*1.5%1;t.lamps.set(.12+x*2.6,.25+_*.9,.25+2.4*Math.max(0,1-Math.abs(zt-.2)*9)+1.6*Math.max(0,1-Math.abs(zt-.42)*10),.7)},dispose(){s&&(s.geometry.dispose(),r.dispose(),s.dispose()),t.dispose()}},A=new V,R=new V;{let C=n.body.obj;for(;C!==t.group;)R.add(C.position),C=C.parent}return T.update({rpm:.2},0),f=NaN,T}var Nn=Math.PI,Ag={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},kh=i=>({body:Js(i.color,.34,0,.2),dark:de(i.dark,.42,.05,.5),hi:Js(i.color,.28,0,.12)}),wf=(i,t)=>{let e=i.pre;i.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(),i.pre=e},vs=i=>(i.pre=new Kt,i),bf=new Map;function e2(i,t=.27,e=.05,n=.026){let s=`${i.toFixed(3)},${t},${e},${n}`;if(bf.has(s))return bf.get(s);let r=(l,c)=>[0,-c*i,l*t/.27],a=js([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),o=xs(a,To(n,e),{up:[1,0,0],crease:.8});return bf.set(s,o),o}function n2(i,t,e,n,s,r,a={}){i.add(e2(s,a.back,a.w),J.tine,[t,e,n]),i.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),i.add(ms(a.share??.1,.022,.2,{b:.006}),J.worn,[t,e-s+.035,n-.055*((a.back??.27)/.27)],[.62,0,0]),a.spring&&i.add(Se([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),J.iron,[t,e-.01,n+.09])}function Rg(i,t,e,n,s,r,a,{t:o=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),f=(r+a)/2;i.box(h,o,o,t.body,[c,s,r],null,{b:.018}),i.box(h,o,o,t.body,[c,s,a],null,{b:.018}),i.box(h,o*.62,o*.62,t.dark,[c,s-.02,f],null,{b:.012});for(let u=0;u<=l;u++){let m=x=>e+(n-e)*(.03+.94*x/l),d=m(u);i.box(.09,o*.72,a-r,t.body,[d,s,f],null,{b:.014}),u<l&&i.bar([u%2?d:m(u+1),s+.005,r+.04],[u%2?m(u+1):d,s+.005,a-.04],[.07,.07],t.hi)}}function Sf(i,t,e,n,s,{w:r=.46,low:a=.62,top:o=1.24,back:l=n+.55}={}){i.sym(()=>{i.add(ci([[e-.07,a-.1],[e+.09,a-.1],[e+.24,o-.05],[e+.2,o+.07],[e+.06,o+.07],[e-.05,a+.16]],.05),t.body,[r-.06,0,0]),i.cyl(.03,.2,J.steel,[r,a,e],null,10),i.bar([r-.06,a+.04,e+.05],[r-.02,s,n],[.09,.12],t.body),i.bar([r-.1,o-.02,e+.14],[r-.02,s+.05,l],[.07,.09],t.body)}),i.box(r*2-.06,.1,.1,t.body,[0,o,e+.13],null,{b:.02}),i.box(r*2-.06,.1,.1,t.dark,[0,a+.02,e+.06],null,{b:.02}),i.box(.16,.16,.14,t.dark,[0,o+.02,e+.05],null,{b:.03}),i.cyl(.028,.2,J.steel,[0,o+.03,e+.02],null,10)}var tr=(i,t,e,n,s,r)=>{for(let a of s){for(let o of r?[0]:[-.06,.06])i.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,a+o],null,{b:.02});r||i.cyl(.042,.24,J.steel,[e,n,a],[0,Nn/2,0],10)}},zh=(i,t,e,n)=>{i.box(.22,.1,.05,J.black,[t,e,n],null,{b:.015}),i.box(.09,.07,.02,J.red,[t+.05,e,n+.028],null,{b:.006}),i.box(.08,.07,.02,J.amberRef,[t-.055,e,n+.028],null,{b:.006})},Ig=(i,t,e,n)=>{i.box(.26,.26,.02,J.white,[t,e,n],null,{b:.005});for(let s=-1;s<=1;s++)i.box(.055,s?.14:.3,.012,J.redRef,[t+s*.075,e-s*.075,n+.01],[0,0,.785],{b:.003})},Lg=(i,t,e,n)=>{i.box(.24,.12,.14,J.hydr,[t,e,n],null,{b:.02});for(let s=0;s<4;s++)i.cyl(.018,.05,J.steel,[t-.08+s*.053,e+.08,n],[0,0,Nn/2],6)};function Cg(i,t,e,n){let s=kh(t),r=Object.fromEntries(t.sections.map(R=>[R.id,R])),a=-t.hitchToWork,o=n?.86:.8,l=o+.17,c=n?.17:.15,h=n?-.62:-.46,f=n?.66:.5,u=(h+f)/2,m=[h,u,f],d=o-.05+.1,x=[],p=[],g=t.furrow.spacing/2,v=Math.floor(t.width/g/2)*2,M=-(v-1)/2*g,y=(R,C,N)=>{for(let L=0;L<v;L++){let F=M+L*g;F<C||F>=N||n2(R,F,o-.05,m[[0,2,1,2][L%4]],d,s,{back:n?.3:.27,w:n?.06:.05,spring:L%2===0,share:n?.13:.1})}},w=de("#6f6c6a",.42,.85,.5),b=(R,C,N)=>{let L=N-C-.16,F=.21,P=(C+N)/2,D=vs(i.bone("roller",R,[P,.19,1.2],!0));for(let k of[-.5,-.17,.17,.5])D.add(Se([[-.012,.03],[-.012,F],[.012,F],[.012,.03]],18,{closed:!0}),s.dark,[k*L,0,0]);for(let k=0;k<10;k++){let O=[];for(let W=0;W<=6;W++){let q=k/10*Nn*2+W/6*1.1;O.push([(W/6-.5)*L,Math.cos(q)*F,Math.sin(q)*F])}D.add(xs(O,To(.03,.03)),w)}D.cyl(.03,L+.1,J.iron,[0,0,0],null,8),x.push({o:D.obj,R:F,x:P});for(let k of[-1,1])R.bar([P+k*(L/2+.05),.19,1.2],[P+k*(L/2+.05),o,f],[.03,.09],s.body);R.bar([C+.1,.5,1.02],[N-.1,.5,1.02],[.07,.07],s.body)},_=(R,C,N,L=.31)=>{let F=vs(i.bone("gauge",R,[C,L,N],!0)),P=N>0?N-.22:N+.22;Rh(F,L,.2,s.body),x.push({o:F.obj,R:L,x:C});for(let D of[-1,1])R.bar([C+D*.15,L,N],[C+D*.15,o-.02,P],[.03,.09],s.dark);R.bar([C-.17,o-.02,P],[C+.17,o-.02,P],[.09,.09],s.dark),R.bar([C,o-.02,P],[C,o-.02,N>0?f:h],[.09,.09],s.dark)},S=r.C.a,E=r.C.b;Rg(e,s,S+.14,E-.14,o,h,f,{t:c,rungs:8}),y(e,S,E),Sf(e,s,a,h,o,{w:.46,top:n?1.34:1.24,back:f}),e.sym(()=>{tr(e,s,E,l,[h,f],!1),e.bar([E-.14,o,h],[E-.14,o,f],[.1,c],s.body)}),n&&(b(e,S,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,o+.04,h],[.36,1.34,a+.14],[.08,.08],s.body))),e.within([0,o+.02,f+.02],[.5,0,0],()=>{let R=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,R],[.085,.085],s.hi),zh(e,.24,.09,R+.03)}),e.bar([-.4,0,R],[.4,0,R],[.085,.085],s.hi)}),Lg(e,0,o+.13,u);for(let R of[1,-1])_(e,R*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,o+.2,.02],[.6,o+.26,.06],[1.3,o+.12,.12],[1.7,o+.13,.1]],.016));for(let R of[1,-1])e.hose([[R*.04,o+.15,0],[R*.07,o+.17,-.36],[R*.08,1.36,a+.1],[.06+R*.05,1.2,a-.35]],.018,J.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},A={};for(let R of n?["R","R2","L","L2"]:["R","L"]){let C=r[R],N=C.hinge>0?1:-1,L=C.parent?A[C.parent]:e,F=A[R]=i.bone(R,L,[C.hinge,l,0],!0),P=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),k=R.length===1,O=k?c:c*.9,W=n&&k?D-.14:D-.06,q=()=>{Rg(F,s,P+.14,W,o,h,f,{t:O,rungs:k?5:4});for(let dt of[P+.14,W-.02])F.bar([dt,o,h],[dt,o,f],[.1,O],s.body);tr(F,s,P,l,[h,f],!0),F.add(ci([[-.1,o],[.1,o],[.06,l+.1],[-.06,l+.1]],.14),s.dark,[P+.42,0,u]),n&&k&&tr(F,s,D,l,[h,f],!1),(!n||!k)&&(F.box(.03,.12,.12,J.amberRef,[D-.03,o,f-.2]),Ig(F,D-.24,o+.17,f+.09),F.box(.03,.4,.04,s.dark,[D-.24,o+.1,f+.06])),F.hose([[P-.12,o+.12,f-.14],[P+.05,l+.1,f-.14],[P+.35,o+.1,f-.14],[P+1.6,o+.08,f-.14]],.014)};N<0?wf(F,q):q();let X=N>0?P:-D,H=N>0?D:-P;y(F,X,H),n&&b(F,X,H),(!n||!k)&&_(F,N*(D-.95),n?-1.1:-.96,.29);let Y=N*(P-(k?1.75:1.6)),rt=C.parent?r[C.parent].hinge:0;L.box(.14,.14,.16,s.dark,[Y,o+.08,u],null,{b:.03}),i.ram(L,[Y-rt,o+.1-(C.parent?l:0),u],F,[N*.42,.07,u],k?1.3:1.15,k?.062:.052),p.push({id:R,o:F.obj,k:T[R]*N})}return{wings:p,spins:x,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function i2(i,t,e){let n=kh(t),s=.74,r=t.furrow.spacing,a=[],o=[],l=.31,c=l-.09,h=-.78,f=.8,u=.22,m=[-.98,.34,1],d=Se([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=Se([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=xs(js([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),To(.026,.06),{up:[1,0,0]}),g=(_,S,E,T,A)=>{let R=(S+E)/2,C=E-S,N=Math.round(C/r),L=P=>(P-(N-1)/2)*(C/N),F=vs(i.bone("gang",_,[R,c,T],!0));F.obj.rotation.order="YXZ",F.obj.rotation.y=A*u;for(let P=0;P<N;P++)F.add(d,P%2?J.worn:J.steel,[L(P),0,0],null,[A,1,1]),P<N-1&&F.add(x,J.iron,[L(P)+C/N/2,0,0]),F.box(.012,.05,.12,J.iron,[L(P)-A*.04,.09,0],[P,0,0],{b:.003});F.cyl(.024,C*.98,J.iron,[0,0,0],null,6);for(let P of[-1,1])F.cyl(.05,.05,J.steel,[P*C*.485,0,0],null,6);a.push({o:F.obj,R:l,x:R}),_.within([R,0,T],[0,A*u,0],()=>{_.box(C*.98,.13,.13,n.body,[0,s-.06,0],null,{b:.018});for(let P of[-.36,.36])_.add(p,n.dark,[P*C,s-.09,0]),_.box(.09,.09,.11,J.iron,[P*C,c,0],null,{b:.02});for(let P=0;P<N;P++)_.bar([L(P)+A*.09,s-.1,.09],[L(P)+A*.03,l+.02,.17],[.045,.012],n.dark)})},v=(_,S,E)=>{let T=(S+E)/2,A=E-S,R=Math.max(2,Math.round(A/.95));for(let C of[-.98,-.3,.34,1])_.box(A,.11,.11,n.body,[T,s+.06,C],null,{b:.016});for(let C=0;C<=R;C++)_.box(.1,.1,2.05,n.body,[S+A*(.03+.94*C/R),s+.04,.01],null,{b:.016})};v(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,f,-1),g(e,.04,2.12,f,1);let M=s+.2;e.sym(()=>{tr(e,n,2.2,M,m,!1),e.bar([1,s+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,s+.1,.34],[.07,.07],n.body),zh(e,1.5,s+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),Lg(e,0,1.63,-.62);for(let _ of["R","L"]){let S=t.sections.find(N=>N.id===_),E=S.hinge>0?1:-1,T=i.bone(_,e,[S.hinge,M,0],!0),A=E>0?2.24:-4.98,R=E>0?4.98:-2.24,C=()=>{v(T,2.34,4.94),tr(T,n,2.2,M,m,!0),T.add(ci([[-.1,s],[.1,s],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,J.amberRef,[4.96,s+.05,.6]),Ig(T,4.7,s+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,s+.16,1.05])};E<0?wf(T,C):C(),g(T,A,R,h,-E),g(T,A,R,f,E),i.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),o.push({id:_,o:T.obj,k:E})}let y=vs(i.bone("axle",e,[0,s,-.52],!0));y.cyl(.07,2.6,J.chassis,[0,0,0],null,12),y.sym(()=>{for(let _ of[.62,1.12])y.bar([_,0,0],[_,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,J.iron,[.87,0,.8],null,8)});for(let _ of[1,-1]){let S=i.bone("tw",y,[_*.87,0,.8]);Rh(S,.38,.32,n.hi),a.push({o:S.obj,R:.38,x:_*.87,road:!0})}let w=Math.hypot(t.hitchToWork-.98,.26),b=vs(i.bone("drawbar",e,[0,s,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-w+.42],[.13,.16],n.body),b.cyl(.05,.24,J.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-w*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-w+.3],null,{b:.03}),b.add(Se([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),J.iron,[0,0,-w],[0,0,Nn/2]),b.bar([.2,-.36,-w+.75],[.2,.34,-w+.75],.04,J.iron),b.box(.18,.02,.18,J.iron,[.2,-.36,-w+.75]),b.box(.3,.2,.36,J.plastic,[0,.17,-w+1],null,{b:.04});for(let _ of[1,-1])b.hose([[_*.05,.1,-w+1],[_*.05,.42,-w+.5],[_*.05,.55,-w],[.1+_*.05,.6,-w-.45]],.018);return{wings:o,spins:a,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:s,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,s,-.98],pin:.48}}function s2(){let e=(o,l,c)=>[.05+.5*Math.pow(o,1.25)+l*(-.13+.46*o*o)+.1*l*l*o-c*.8,.02+l*(.62-.1*o)+.16*o*o*(1-l)-c*.15,-.02+1.02*o-l*.03*(1-o)+.1*l*o+c*.4],n=[],s=[],r=(o,l,c)=>o*13*8+l*8+c;for(let o of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,o*.022));let a=(o,l,c,h)=>s.push(o,l,c,o,c,h);for(let o=0;o<12;o++)for(let l=0;l<7;l++)a(r(0,o,l),r(0,o,l+1),r(0,o+1,l+1),r(0,o+1,l)),a(r(1,o,l),r(1,o+1,l),r(1,o+1,l+1),r(1,o,l+1));for(let o=0;o<12;o++)a(r(0,o,0),r(0,o+1,0),r(1,o+1,0),r(1,o,0)),a(r(0,o,7),r(1,o,7),r(1,o+1,7),r(0,o+1,7));for(let o=0;o<7;o++)a(r(0,0,o),r(1,0,o),r(1,0,o+1),r(0,0,o+1)),a(r(0,12,o),r(0,12,o+1),r(1,12,o+1),r(1,12,o));return Eo(n,s,.7)}function r2(i,t,e){let n=kh(t),s=-t.hitchToWork,r=1,a=.2,o=[],l=s2();Sf(e,n,s,s+.5,r,{w:.42,top:1.3,back:s+.6}),e.box(.56,.5,.34,n.dark,[0,r,s+.52],null,{b:.06}),e.cyl(.17,.36,J.iron,[0,r,s+.78],[0,Nn/2,0],18);let c=vs(i.bone("roll",e,[0,r,0],!0));c.bar([0,0,s+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,s+.96],[0,Nn/2,0],18);let h=v=>[1.6-.8*v,-1.42+.74*v],[f,u]=h(-.45),[m,d]=h(4.5);c.bar([f,0,u],[m,0,d],[.2,.2],n.body),c.bar([.02,0,s+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let x=()=>{for(let v=0;v<5;v++){let[M,y]=h(v),w=-r-a,b=r+a;c.within([M-.36,w,y-.42],null,()=>{c.add(l,J.worn),c.box(.07,.09,.42,J.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,J.steel,[-.02,.1,.46],null,{b:.01}),c.add(xs(js([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),To(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,w+.36,y-.86],null,()=>c.add(l,J.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,w+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};x(),c.mirrorY(x);let p=i.bone("pend",c,[m+.1,0,d-.05]);p.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=i.bone("dw",p,[.18,-r+.36,.42]);Rh(g,.36,.24,n.hi),o.push({o:g.obj,R:.36,x:0}),zh(c,m,0,d+.14);for(let v of[1,-1])i.ram(e,[v*.3,r+.42,s+.66],c,[-v*.13,.02,s+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[v*.3,r+.34,s+.58],null,{b:.02}),e.hose([[v*.1,r+.4,s+.6],[v*.09,1.52,s+.2],[.08+v*.06,1.25,s-.4]],.018);return{wings:[],spins:o,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function a2(i,t,e){let n=kh(t),s=-t.hitchToWork,r=[],a=[],o=[],l=.42,c=.25,h=.72,f=l+.3,u=(d,x,p)=>{let g=p-x-.06,v=vs(i.bone("packer",d,[(x+p)/2,c-.02,h],!0)),M=Math.round(g/.115);v.cyl(c*.78,g,J.iron,[0,0,0],null,22);let y=Se([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),w=ms(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let _=(b-(M-1)/2)*g/M;v.add(y,J.steel,[_,0,0]);for(let S=0;S<8;S++){let E=(S/8+b%4/32)*Nn*2;v.add(w,J.worn,[_,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:v.obj,R:c,x:(x+p)/2})},m=(d,x,p)=>{let g=(x+p)/2,v=p-x,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];d.add(We([M(x+.02),M(p-.02)],{crease:.3}),n.body),d.box(v-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)d.box(.05,.14,.42,n.dark,[x+.08+(v-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(v/.25);for(let b=0;b<y;b++)d.cyl(.05,.03,J.iron,[x+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Nn/2],8);for(let b of[x+.03,p-.03])d.add(ci([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),d.add(ci([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);d.box(v-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[x+.2,p-.2])d.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);d.box(v-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let w=Math.round(v/.12);for(let b=0;b<w;b++)d.box(.055,.17,.016,n.dark,[x+.08+b*(v-.16)/(w-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let _=vs(i.bone("rotor",d,[x+v*(b+.5)/y,l-.1,0],!0));_.box(.2,.05,.07,J.iron,[0,0,0],null,{b:.012});for(let S of[-1,1])_.box(.07,.38,.018,J.worn,[S*.085,-.2,0],null,{b:.005});a.push({o:_.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),u(e,-1.5,1.5),Sf(e,n,s,-.12,f,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,J.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,J.iron,[0,l+.42,-.32],[0,Nn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,J.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),tr(e,n,1.5,f,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),zh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,s+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let d of["R","L"]){let x=t.sections.find(w=>w.id===d),p=x.hinge>0?1:-1,g=i.bone(d,e,[x.hinge,f,0],!0),v=p>0?1.5:-3,M=p>0?3:-1.5;m(g,v,M),u(g,v,M);let y=()=>{tr(g,n,1.5,f,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,J.amberRef,[2.99,l+.05,.2])};p<0?wf(g,y):y(),i.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[p*.62,l+.4,.17],null,{b:.02}),o.push({id:d,o:g.obj,k:p})}return{wings:o,spins:r,rotors:a,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var Pg={talon16:(i,t,e)=>Cg(i,t,e,!1),leviathan24:(i,t,e)=>Cg(i,t,e,!0),ripsaw10:i2,heritage5:r2,featherbed6:a2},o2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},Mf=()=>new V,Uh=(i,t,e)=>i<t?t:i>e?e:i,Kn=(i,t=0)=>Number.isFinite(i)?i:t;function Ef(i,t){let e=new Ks("implement-"+i.id),n=e.bone("frame"),s=(Pg[i.id]??Pg[o2[i.kind]])(e,i,n),r=Ag[t?.id]??Ag.verdant,a=t?.rearAxleToHitch??1.25,o=s.trailed?null:{r:e.link("low",[.06,.1],J.iron,.05),l:e.link("low",[.06,.1],J.iron,.05),t:e.link("top",.032,J.steel,.045),tb:e.link("topb",.048,J.redRef,0),rr:e.link("rod",.024,J.steel,.03),rl:e.link("rod",.024,J.steel,.03)},l=s.pto?e.link("pto",.06,J.black,0):null;e.build();let c=Mf(),h=Mf(),f=Mf(),u={x:0,z:0,c:1,s:0},m=new V(0,0,-1),d=e.lamps,x=s.spins.map((P,D)=>D*.9);d.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],v=NaN,M=0,y=0,w=0,b=NaN,_=0,S=0,E=0,T=0,A=0,R=0,C=(P,D,k)=>{let O=P[0]*D,W=P[2];return k.set(u.x+O*u.c+W*u.s,P[1],u.z-O*u.s+W*u.c)},N=(P,D,k)=>e.toGroup(n.obj,k.set(P[0]*D,P[1],-i.hitchToWork+P[2]),k),L={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,jolt(P,D=0){R-=P,_-=D},update(P,D,k){w+=k;let O=Math.min(k,.033),W=Kn(P.x),q=Kn(P.z),X=Kn(P.yaw),H=Kn(D?.v),Y=Uh(Kn(P.lower),0,1),rt=1-Y,dt=0,ct=0;v===v&&(dt=-(Math.sin(X)*(W-v)+Math.cos(X)*(q-M)),ct=Math.atan2(Math.sin(X-y),Math.cos(X-y)),Math.hypot(W-v,q-M)>15&&(dt=ct=0)),v=W,M=q,y=X;let vt=Kn(D?.x)-W,Pt=Kn(D?.z)-q,ht=Math.cos(X),xt=Math.sin(X),It=Kn(D?.yaw)-X,Tt=-(i.hitchToWork+a);u.x=vt*ht-Pt*xt,u.z=vt*xt+Pt*ht,u.c=Math.cos(It),u.s=Math.sin(It),(!D||Math.hypot(u.x,u.z)>i.hitchToWork+a+1)&&(u.x=0,u.z=Tt,u.c=1,u.s=0);let zt=0;if(s.roll){let j=Uh(Kn(P.flip,1),0,1),bt=Nn*F(P.side===-1?-1:1,j);zt=Math.sin(Math.abs(Math.sin(bt))*Nn/2)*s.flipLift,s.roll.rotation.z=bt,s.pend.rotation.z=-bt}let Dt=rt*(.65+.35*rt*(3-2*rt))*s.lift+zt;b!==b||k===0?(b=Dt,_=0):(_+=((Dt-b)*900-_*34)*O,b+=_*O),R+=(-170*A-7*R)*O,A+=R*O;let Vt=P.working?Math.min(1,Math.abs(H)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(w*47)+Math.sin(w*29.3))*.004*Vt,n.obj.rotation.set(-rt*s.tilt+Math.sin(w*37)*.0016*Vt,0,Math.sin(w*23.7)*.0012*Vt+A*(.25+.75*rt));for(let j of s.wings){let bt=P.wings?.[j.id];bt&&(j.o.rotation.z=j.k*Kn(bt.ref??bt.angle)+Math.sign(j.k)*(Kn(bt.flex)+Math.sin(w*33+j.k)*.0018*Vt))}let qt=Uh(1-rt*2.2,0,1);for(let j=0;j<s.spins.length;j++){let bt=s.spins[j];x[j]=(x[j]-(dt+ct*bt.x)*(bt.road?1:qt)/bt.R)%(Nn*2),bt.o.rotation.x=x[j]}if(s.rotors){T=(T+k*(3+15*Y)*(.3+Kn(D?.rpm)*.9))%(Nn*2);for(let j=0;j<s.rotors.length;j++)s.rotors[j].o.rotation.y=T*s.rotors[j].d+j%2*Nn/2}if(s.trailed){let j=n.obj.position.y;s.axle.rotation.x=Math.asin(Uh((s.axleY+j-s.wheelR)/s.axleL,-1,1)),c.set(u.x+a*u.s,s.pin,u.z+a*u.c),f.set(s.dbAt[0],s.dbAt[1]+j,s.dbAt[2]),s.drawbar.quaternion.setFromUnitVectors(m,c.sub(f).normalize())}else{for(let j=-1;j<=1;j+=2)C(r.low,j,c),N(s.low,j,h),e.placeLink(j>0?o.r:o.l,c,h),f.lerpVectors(c,h,.6),C(r.arm,j,c),e.placeLink(j>0?o.rr:o.rl,c,f);C(p,1,c),N(s.top,1,h),e.placeLink(o.t,c,h),f.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(o.tb,c,f),l&&(C(g,1,c),e.toGroup(n.obj,h.set(s.pto[0],s.pto[1],s.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),k>0){let j=(H-S)/Math.max(k,.001);S=H;let bt=Math.abs(H)>.3&&j*Math.sign(H)<-2.2?1:0;E+=(bt-E)*Math.min(1,k*14),d.x=.12+E*2.4}},dispose(){e.dispose()}};function F(P,D){let k=D*D*(3-2*D);return P>0?1-k:k}return L.update({wings:Object.fromEntries(i.sections.filter(P=>P.hinge!=null).map(P=>[P.id,{angle:P.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),v=NaN,L}var er=12,l2=0,Po=1,Oh=2,c2=0,h2=1,Af=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,u2=Af+`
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
}`,d2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,f2=Af+`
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
}`,p2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,m2=`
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
}`,g2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,x2=Af+`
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
}`,v2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Io=class{constructor(t,e,n,s){this.cap=e,this.data=new Float32Array(e*er),this.buf=new Ka(this.data,er,1),this.buf.setUsage(oi);let r=this.geo=new On;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new En(this.buf,4,0)),r.setAttribute("iB",new En(this.buf,4,4)),r.setAttribute("iC",new En(this.buf,4,8)),r.instanceCount=0,this.mesh=new me(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=s,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*er+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,s,r,a,o,l,c,h,f,u){let m=this.data,d=this.head*er;m[d]=t,m[d+1]=e,m[d+2]=n,m[d+3]=s,m[d+4]=r,m[d+5]=a,m[d+6]=o,m[d+7]=l,m[d+8]=c,m[d+9]=h,m[d+10]=f,m[d+11]=u,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,s+l>this.dieAt&&(this.dieAt=s+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*er,this.r0.count=(Math.min(n,this.cap)-this.from)*er,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*er,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Tf={v:9,base:.14,gain:.32},_2=()=>{let i=new be;return i.setAttribute("position",new te([0,.02,-.42,0,.02,.36,-.62,.08,-.06,-1.25,0,.14,.62,.08,-.06,1.25,0,.14,-.13,0,.62,.13,0,.62],3)),i.setIndex([0,1,2,1,3,2,0,4,1,1,4,5,1,7,6]),i},y2=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};function Dg({scene:i,quality:t="high"}){let e=t!=="low",n=e?1:.45,s=Math.random,r={uTime:{value:0},uWind:{value:new kt(2.6,1)},uSun:{value:new V(.25,.93,-.27)},uSunCol:{value:new Xt(3,2.85,2.6)},uSky:{value:new Xt(.75,.85,1)},uGnd:{value:new Xt(.4,.3,.2)}},a=new Va(.62,0);{let j=a.attributes.position;for(let bt=0;bt<j.count;bt++){let at=j.getX(bt),_t=j.getY(bt),pt=j.getZ(bt);j.setXYZ(bt,at*(1+_t*.25),_t*(1-at*.3),pt*(1+at*.35))}a.computeVertexNormals()}let o=new yi(1,1),l=_2(),c=new Io(a,e?4096:1500,new Ne({uniforms:r,vertexShader:u2,fragmentShader:d2}),1),h=new Io(o,e?640:220,new Ne({uniforms:r,vertexShader:f2,fragmentShader:p2,transparent:!0,depthWrite:!1}),6),f=new Io(l,e?48:24,new Ne({uniforms:r,vertexShader:x2,fragmentShader:v2,side:ve}),1),u={...r,uPose:{value:new se(0,0,1,0)},uSeg:{value:new se},uW:{value:8},uAmp:{value:0},uHeave:{value:0},uRoll:{value:0},uSp:{value:.6},uTurn:{value:0}},m=new yi(2,1,e?260:130,e?9:6);m.translate(0,.5,0);let d=new me(m,new Ne({uniforms:u,vertexShader:m2,fragmentShader:g2,side:ve}));d.frustumCulled=!1,d.visible=!1,d.renderOrder=1,d.name="fx-curl",i.add(c.mesh,h.mesh,f.mesh,d);let x=0,p=1/60,g=NaN,v=0,M=0,y=-9,w=0,b=0,_=0,S=0,E=0,T=0,A=0,R=null,C=null,N=0,L=null,F=0,P=0,D=0,k=-9,O=-9,W=0,q=0,X=0,H=0,Y=0,rt=8,dt=Array.from({length:6},()=>({kind:"",t:0,dur:0,x:0,z:0,carry:0,r:0,a0:0,e:null,poly:null,flocks:0,side:1,yaw:0}));function ct(){N++,i.traverse(j=>{j.isDirectionalLight&&(!R||j.intensity>R.intensity)&&(R=j),j.isHemisphereLight&&(C=j)})}let vt=(j,bt,at,_t,pt,B,$=1,et=.35+s()*.4)=>{let Q=s();c.add(j,bt,at,x-s()*p,_t,pt,B,et,(.028+.075*Q*Q*Q)*$,l2,s(),s())},Pt=(j,bt,at,_t,pt,B,$,et,Q=1)=>c.add(j,bt,at,x-s()*p,_t,pt,B,et,(.07+s()*.09)*Q,$,s(),s()),ht=(j,bt,at,_t,pt,B,$,et,Q)=>h.add(j,bt,at,x-s()*p,_t,pt,B,$,et,c2,s(),Q),xt=(j,bt,at,_t,pt)=>{let B=Math.atan2(_t,at)+(s()-.5)*1.3,$=6.5+s()*4.5;f.add(j+(s()-.5)*5,.4,bt+(s()-.5)*5,x+pt+s()*.45,Math.cos(B)*$,6.5+s()*5,Math.sin(B)*$,4.2+s()*1.6,.62+s()*.16,0,s(),0)},It=(j,bt,at,_t,pt,B=0)=>{for(let $=0;$<pt;$++)xt(j,bt,at,_t,B)},Tt=(j,bt,at,_t)=>{let pt=dt[0];for(let B of dt)if(B.t>=B.dur){pt=B;break}return pt.kind=j,pt.t=0,pt.dur=_t,pt.x=bt,pt.z=at,pt.carry=0,pt.flocks=0,pt.e=pt.poly=null,pt},zt=(j,bt,at,_t,pt)=>{let B=j+s()*bt;return s()*Math.max(.001,Math.abs(at)+Math.abs(_t)*pt*.5)<=Math.max(0,at+_t*B)?B:j+s()*bt},Dt=(j,bt)=>{if(!L)return!0;let at=L.matrixWorldInverse.elements,_t=L.projectionMatrix.elements,pt=-(at[2]*j+at[10]*bt+at[14]);return pt>5&&Math.abs(_t[0]*(at[0]*j+at[8]*bt+at[12])-_t[8]*pt)<pt*1.05&&Math.abs(_t[5]*(at[1]*j+at[9]*bt+at[13])-_t[9]*pt)<pt*1.05};function Vt(j,bt){let at=j.t/j.dur;if(j.t+=bt,j.kind==="ring"){j.carry+=bt*420*n;let _t=Math.min(j.carry|0,60);for(j.carry-=j.carry|0;_t-- >0;){let pt=j.a0+(s()<.5?-1:1)*Math.PI*Math.min(1,at*1.35)*Math.sqrt(s()),B=j.r+.1+s()*.9,$=Math.cos(pt),et=Math.sin(pt),Q=1.6+s()*1.4;Pt(j.x+$*B,.25,j.z+et*B,$*.9-et*Q,3.2+s()*3.6,et*.9+$*Q,s()<.7?Oh:Po,1.5+s()*1.1,1.4)}}else if(j.kind==="edges"){j.carry+=bt*380*n;let _t=Math.min(j.carry|0,60);for(j.carry-=j.carry|0;_t-- >0;){let pt=j.e[s()<.5?0:1],B=9*Math.min(1,.12+at*1.2)*Math.sqrt(s());Pt(j.x+pt[0]*B+(s()-.5)*.5,.2,j.z+pt[1]*B+(s()-.5)*.5,pt[0]*1.2+(s()-.5)*.7,3+s()*3.4,pt[1]*1.2+(s()-.5)*.7,s()<.7?Oh:Po,1.4+s()*1,1.4)}}else if(j.kind==="tip"){j.carry+=bt*170*n;let _t=Math.min(j.carry|0,40);j.carry-=j.carry|0;let pt=Math.cos(X),B=Math.sin(X);for(;_t-- >0;){let $=j.side*(rt/2-s()*1.6),et=j.side*(.6+s()*1.6);Pt(W+pt*$,.4,q-B*$,pt*et-B*H*.35,2.8+s()*3.2,-B*et-pt*H*.35,s()<.6?Oh:Po,1.2+s()*.8,1.3)}}else{let _t=4+62*at;j.carry+=bt*950*Math.max(.36,n*n)*(.45+at);let pt=Math.min(j.carry|0,200);for(j.carry-=j.carry|0;pt-- >0;){let B=!1,$=0,et=0,Q=0;for(let tt=0;tt<7&&!B;tt++){$=s()*6.283;let Et=s()<.8?_t*(.86+.14*s()):_t*Math.sqrt(s());et=j.x+Math.cos($)*Et,Q=j.z+Math.sin($)*Et,B=Dt(et,Q)&&(!j.poly||y2(j.poly,et,Q))}B&&(Pt(et,.2,Q,Math.cos($)*2.4+.8,3+s()*4.2,Math.sin($)*2.4+.4,s()<.35?Oh:Po,1.6+s()*1.4,1.25),s()<.045&&ht(et,.5,Q,Math.cos($)*5,.8,Math.sin($)*5,1.1+s()*.8,2.2+s()*1.6,.3))}for(;j.flocks<4&&at>j.flocks*.2;){let B=L?.matrixWorld.elements,$=B&&Math.hypot(B[8],B[10])||1,et=B?-B[8]/$:0,Q=B?-B[10]/$:-1,tt=(j.flocks%2?1:-1)*(5+9*s()),Et=22+9*j.flocks,St=L?L.position.x:j.x,At=L?L.position.z:j.z;It(St+et*Et-Q*tt,At+Q*Et+et*tt,et-Q*tt*.05,Q+et*tt*.05,e?10:6),j.flocks++}}}let qt={pose(j,bt,at,_t,pt,B){W=j,q=bt,X=at,H=_t,Y=pt,rt=B.def.width,u.uPose.value.set(j,bt,Math.cos(at),Math.sin(at)),u.uW.value=rt/2,u.uSp.value=Math.max(.4,B.def.furrow.spacing);let $=B.flatSegments(),et=u.uSeg.value;$.length?et.set($[0].a,$[0].b,$.length>1?$[1].a:9e3,$.length>1?$[1].b:9001):et.set(9e3,9001,9e3,9001),P=B.working?(Tf.base+Tf.gain*Math.min(1.25,Math.abs(_t)/Tf.v))*(.8+.4*Math.min(1,pt))*(.62+2.6*B.def.furrow.depth):0;let Q=x-O;if(Q<.75){let tt=1-Q/.75;E+=p*rt*85*n*tt;let Et=Math.min(E|0,130);E-=E|0;let St=Math.cos(at),At=Math.sin(at),z=.7+Math.min(.6,Q*1.3);for(;Et-- >0;){let I=(s()-.5)*rt,Z=(s()-.4)*.8;vt(j+St*I+At*Z,z*(.5+.5*s()),bt-At*I+St*Z,-At*_t*.4+(s()-.5)*.7,s()*.9,-St*_t*.4+(s()-.5)*.7,2.3,.55+s()*.4),s()<.08&&ht(j+St*I,z*.6,bt-At*I,-At*_t*.5,-.1,-St*_t*.5,1+s()*.8,.8+s()*.6,.3)}}},emitSoil(j,bt,at,_t,pt,B,$=.6){let et=-Math.sin(at),Q=-Math.cos(at),tt=Math.cos(at),Et=-Math.sin(at),St=g===g&&x-y<.25,At=St?(j-g)*et+(bt-v)*Q:pt*p,z=St?Math.atan2(Math.sin(at-M),Math.cos(at-M)):0;Math.abs(At)>8&&(At=0,z=0),g=j,v=bt,M=at,y=x;let I=B?B.length:0,Z=Math.min(1.25,Math.abs(pt)/9),nt=(.25+.75*Z)*(.8+.4*Math.min(1,Y));if(At<=0&&z===0)return;u.uRoll.value=(u.uRoll.value+At*1.5)%512;let lt=Math.max(-.9,Math.min(.9,z*_t*.5/Math.max(.02,Math.abs(At))));D+=(lt-D)*Math.min(1,p*7);for(let Mt=0;Mt<(I||1);Mt++){let st=I?B[Mt].a:-_t/2,it=I?B[Mt].b:_t/2,wt=it-st,Ut=(st+it)/2,G=Math.max(0,At+z*Ut)*wt;w+=G*9*n*nt,b+=G*.62*n*nt*(.35+.65*$),_+=G*1.7*n*$*nt;let ft=Math.min(w|0,160*n+20);for(w=w>ft+1?0:w-ft;ft-- >0;){let Lt=zt(st,wt,At,z,_t),Nt=s()*.5-.1,Ft=s()*At,ee=(.9+s()*s()*2.8)*nt,Ct=(s()-.5)*1.6*nt,ce=pt*(.12+s()*.3);vt(j+tt*Lt-et*(Nt+Ft),.06+s()*.12,bt+Et*Lt-Q*(Nt+Ft),et*ce+tt*Ct,ee,Q*ce+Et*Ct)}ft=Math.min(b|0,14),b=b>ft+1?0:b-ft;let Rt=(r.uWind.value.x*tt+r.uWind.value.y*Et)/2.8;for(;ft-- >0;){let Lt=s()*(s()<Math.abs(Rt)?.4*s():1),Nt=Rt>0?it-Lt*wt:st+Lt*wt,Ft=.6+s()*1+s()*At,ee=pt*.12;ht(j+tt*Nt-et*Ft,.15+s()*.2,bt+Et*Nt-Q*Ft,et*ee+(s()-.5)*.6,.35+s()*.5*nt,Q*ee+(s()-.5)*.6,1.3+s()*1.5,.9+s()*1.1,(.05+s()*.06)*nt*(1-.5*Math.min(1,Math.abs(D))))}for(ft=Math.min(_|0,60),_=_>ft+1?0:_-ft;ft-- >0;){let Lt=zt(st,wt,At,z,_t),Nt=-.5+s()*.5,Ft=pt*(.1+s()*.25);Pt(j+tt*Lt-et*Nt,.25+s()*.4,bt+Et*Lt-Q*Nt,et*Ft+(s()-.5)*1.6,.8+s()*2*nt,Q*Ft+(s()-.5)*1.6,Po,.5+s()*.6,.85)}}let yt=Math.abs(D)-.22;if(yt>0&&I){let Mt=D>0?1:-1,st=Mt>0?B[I-1].b:B[0].a;T+=p*420*n*Math.min(1,yt*1.8)*nt;let it=Math.min(T|0,40);for(T-=T|0;it-- >0;){let wt=st-Mt*s()*s()*2.6,Ut=Mt*(1.2+s()*2.8)*nt,G=pt*(.1+s()*.3),ft=s()*.4;vt(j+tt*wt-et*ft,.1,bt+Et*wt-Q*ft,et*G+tt*Ut,(2+s()*3)*nt,Q*G+Et*Ut,2.1,.5+s()*.5),s()<.11&&ht(j+tt*st-et*.5,.2,bt+Et*st-Q*.5,et*G+tt*Ut*.8,.5+s()*.5,Q*G+Et*Ut*.8,1.2+s()*1.2,.9+s()*.8,.24+s()*.12)}}},emitExhaust(j,bt,at,_t=0,pt=1){let B=Math.max(0,_t-A);A+=(_t-A)*Math.min(1,p*2.2);let $=Math.min(1,_t*.5*pt+B+.95*Math.exp((k-x)*3.6));S+=p*(6+30*$)*(e?1:.6);let et=Math.min(S|0,4);for(S-=S|0;et-- >0;)h.add(j+(s()-.5)*.05,bt,at+(s()-.5)*.05,x-s()*p,(s()-.5)*.35,1.2+2.6*$+s()*.5,(s()-.5)*.35,.5+.5*s()+.5*$,.17+.13*$,h2,s(),.035+.27*$*$)},burst(j,bt,at,_t){let pt=_t?.yaw??0,B=Math.cos(pt),$=-Math.sin(pt),et=-Math.sin(pt),Q=-Math.cos(pt);if(j==="drop"){k=x;let tt=_t&&_t.width,Et=tt?_t.width:5,St=Math.round((40+Et*26)*n),At=Math.round((6+Et*3.6)*n);for(let z=0;z<St;z++){let I=(s()-.5)*Et,Z=s()<.62?-1:1,nt=Z*(.6+s()*2.2);vt(bt+B*I,.1,at+$*I,et*(nt+H*.4)+B*(s()-.5)*1.4,2.2+s()*3.6,Q*(nt+H*.4)+$*(s()-.5)*1.4,1.7,.6+s()*.5)}for(let z=0;z<At;z++){let I=(s()-.5)*Et*1.04,Z=z&1?-1:1,nt=Z*(1.6+s()*2.2);ht(bt+B*I+et*Z*.4,.18,at+$*I+Q*Z*.4,et*(nt+H*.3),.3+s()*.5,Q*(nt+H*.3),1+s()*1.1,1.1+s()*1,.42+s()*.22)}}else if(j==="lift")O=x;else if(j==="shake"){let tt=_t.b-_t.a,Et=Math.round(tt*30*n),St=Math.round(tt*4.5*n)+2;for(let At=0;At<Et;At++){let z=_t.a+s()*tt,I=(s()-.5)*.9;vt(bt+B*z+et*I,.7+s()*.9,at+$*z+Q*I,(s()-.5)*1.2,s()*1.1-.4,(s()-.5)*1.2,1.3,.55+s()*.4)}for(let At=0;At<St;At++){let z=_t.a+s()*tt,I=(s()-.5)*1.2;ht(bt+B*z+et*I,.5+s()*.6,at+$*z+Q*I,(s()-.5)*1.6,-.25+s()*.3,(s()-.5)*1.6,.9+s()*.9,.9+s()*.8,.42+s()*.2)}}else if(j==="perfect"){let tt=_t?.tipX??bt,Et=_t?.tipZ??at,St=_t?.side??1;if(_t?.radius){let z=Tt("ring",bt,at,.9);z.r=_t.radius,z.a0=Math.atan2(Et-at,tt-bt)}else _t?.edges&&(Tt("edges",bt,at,.8).e=_t.edges);let At=Tt("tip",bt,at,.55);At.side=St,It(tt+et*9+B*St*4,Et+Q*9+$*St*4,et+B*St*.8,Q+$*St*.8,e?9:6)}else j==="complete"&&(Tt("field",bt,at,1.7).poly=_t?.polygon??null)},update(j,bt){L=bt,j=Math.min(j,.5),x+=j,j>0&&(p=Math.min(j,.1)),x>2e3&&qt.reset(),!R&&N<20&&ct(),R&&(r.uSun.value.copy(R.position).sub(R.target.position).normalize(),r.uSunCol.value.copy(R.color).multiplyScalar(R.intensity)),C&&(r.uSky.value.copy(C.color).multiplyScalar(C.intensity),r.uGnd.value.copy(C.groundColor).multiplyScalar(C.intensity));for(let _t of dt)_t.t<_t.dur&&Vt(_t,j);F+=(P-F)*Math.min(1,j*(P>F?9:14)),P||(D*=Math.exp(-j*6));let at=x-k;u.uAmp.value=F,u.uTurn.value=D,u.uHeave.value=at<1.4?1*Math.min(1,at/.07+.25)*Math.exp(-Math.max(0,at-.07)*4.2):0,d.visible=F>.012||u.uHeave.value>.02,r.uTime.value=x,c.flush(x),h.flush(x),f.flush(x)},reset(){x=0,g=NaN,y=k=O=-9,F=P=D=0,w=b=_=S=E=T=A=0;for(let j of dt)j.t=j.dur=0;c.clear(),h.clear(),f.clear()},stats(){return{solids:c.high,soft:h.high,birds:f.high,drawCalls:4}},dispose(){c.dispose(),h.dispose(),f.dispose(),m.dispose(),d.material.dispose(),d.removeFromParent(),a.dispose(),o.dispose(),l.dispose()}};return qt}var b2={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Gn=b2,Bh=zd,jr=420,M2=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,w2=`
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
}`,Qr=(i,t,e,n,s)=>i+(t-i)*(1-Math.exp(-e/(t>i?n:s))),Xi=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ng({scene:i,quality:t="high"}){let e=new Float32Array(jr*12),n=new Float32Array(jr*8),s=new Float32Array(jr*12),r=new Uint16Array(jr*6);for(let Y=0;Y<jr;Y++)r.set([Y*4,Y*4+1,Y*4+2,Y*4+2,Y*4+1,Y*4+3],Y*6);let a=new be,o=new Xe(e,3),l=new Xe(n,2),c=new Xe(s,3);for(let Y of[o,l,c])Y.setUsage(oi);a.setAttribute("position",o),a.setAttribute("aUv",l),a.setAttribute("aP",c),a.setIndex(new Xe(r,1));let h=new Ne({vertexShader:M2,fragmentShader:w2,transparent:!0,depthWrite:!1,side:ve,uniforms:{uAlpha:{value:0},uLift:{value:Gn.lift},uDash:{value:Gn.dash},uDuty:{value:Gn.duty}}}),f=new me(a,h);f.frustumCulled=!1,f.renderOrder=12,f.visible=!1,f.name="guide";let u={x:0,y:18,z:0,on:!1};f.onBeforeRender=(Y,rt,dt)=>{let ct=dt.matrixWorld.elements;u.x=ct[12],u.y=ct[13],u.z=ct[14],u.on=!0},i.add(f);let m=Em(t==="low"?48:64),d=Gd(),x=Gd(),p=Lm(),g=72,v=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),w=new Float32Array(g),b=new Float32Array(g),_=0,S=0,E=0,T=0,A=0,R=0,C=0,N=0,L=!1,F=!1,P={analog:!1,cap:1,hold:1/0,wait:0},D=(Y,rt,dt,ct)=>(P.analog=Y,P.cap=rt,P.hold=dt,P.wait=ct,P),k={x:0,z:0,tx:0,tz:1,on:!1},O={x:0,z:0,r:0,a0:0,on:!1},W=.06;function q(Y,rt,dt){for(let ct=0;ct+1<Y&&_<jr;ct++){if(w[ct]<=.004&&w[ct+1]<=.004)continue;let vt=_*12,Pt=_*8;for(let ht=0;ht<2;ht++){let xt=ct+ht,It=xt>0?xt-1:xt,Tt=xt+1<Y?xt+1:xt,zt=v[Tt]-v[It],Dt=M[Tt]-M[It],Vt=Math.hypot(zt,Dt)||1;zt/=Vt,Dt/=Vt;let qt=y[xt]*.5,j=vt+ht*6,bt=Pt+ht*4;if(u.on){let at=v[xt]-u.x,_t=M[xt]-u.z,pt=at*at+_t*_t,B=pt+u.y*u.y,$=pt>1e-6?(-Dt*at+zt*_t)**2/pt:0;qt/=Math.max(.34,Math.sqrt($*(u.y*u.y/B)+1-$))}e[j]=v[xt]-Dt*qt,e[j+1]=W,e[j+2]=M[xt]+zt*qt,e[j+3]=v[xt]+Dt*qt,e[j+4]=W,e[j+5]=M[xt]-zt*qt,n[bt]=-1,n[bt+1]=b[xt],n[bt+2]=1,n[bt+3]=b[xt],s[j]=rt,s[j+1]=w[xt],s[j+2]=dt,s[j+3]=rt,s[j+4]=w[xt],s[j+5]=dt}_++}}function X(Y,rt,dt){let ct=Y.edge,vt=Y.landX-ct.nx*dt,Pt=Y.landZ-ct.nz*dt;return rt.inside(vt+Y.tx*5,Pt+Y.tz*5)?rt.stateAt(vt+Y.tx*4,Pt+Y.tz*4)===1||rt.stateAt(vt+Y.tx*11,Pt+Y.tz*11)===1:!1}function H({dt:Y,sim:rt,visible:dt}){let ct=rt.sim||rt,vt=ct.vehicle,Pt=ct.implement,ht=ct.assist,xt=ht.state,It=ct._c,Tt=ct.field,zt=Math.min(.1,Math.max(Y,1/240)),Dt=xt.key,Vt=xt.turnIn,qt=xt.kind==="orbit"&&xt.strength>.5,j=dt&&ht.mode!=="off"&&Pt.unfolded&&Pt.targetLower===1?Xi(.6,2,vt.v):0;if(S=Qr(S,j,zt,.25,.18),S<.01&&j===0){f.visible=!1,E=0,T=0,A=0,R=0,C=0,k.on=!1;return}if(Dt===0&&Vt===0&&Math.abs(vt.steer)<.05&&!qt)if((N&3)===0){let nt=Pt.def.width*.5;L=Wd(d,Tt,vt,Pt,1)&&X(d,Tt,nt),F=Wd(x,Tt,vt,Pt,-1,d.edge.valid?d.edge:null)&&X(x,Tt,nt)}else d.early-=zt,x.early-=zt,d.dist=d.early*vt.v,x.dist=x.early*vt.v;else L=!1,F=!1;N++;let at=L!==F?L?d:x:null,_t=nt=>nt.early<Gn.cueFrom&&nt.early>-.4,pt=L&&_t(d)||F&&_t(x),B=nt=>nt.early<=Bh.cueLead&&nt.early>-.15;Vt===1?Wr(m,vt,Pt,ht._tiDir,D(!1,ht._tiLam,Math.max(0,Im(vt,Pt,ht._tiDir,ht._tiLam,ht._tiYaw)),0)):Vt===2?Wr(m,vt,Pt,0,D(!1,1,0,0)):Dt!==0&&!qt?Wr(m,vt,Pt,Dt,D(!1,1,Bh.react,0)):at&&_t(at)?Wr(m,vt,Pt,at.dir,D(!1,1,at.hold,Math.max(0,at.early))):Wr(m,vt,Pt,It?It.steer:0,D(It?It.analog:!0,It?It.cap:1,1/0,0));let $=xt.tracking&&Math.abs(xt.dev)<.35&&Dt===0&&Math.abs(vt.steer)<.04||qt&&Math.abs(xt.dev)<.6,et=Dt!==0||Vt!==0||Math.abs(vt.steer)>.05,Q=pt||et&&!qt?Gn.alpha:$?Gn.calm:Gn.open;E=Qr(E,Q,zt,.18,.45);let tt=0,Et=L&&_t(d)&&(!F||d.early<=x.early)?d:F&&_t(x)?x:null;Et?(k.x=Et.landX,k.z=Et.landZ,k.tx=Et.tx,k.tz=Et.tz,k.on=!0,B(Et)&&(tt=1)):k.on&&(Vt!==0||Dt!==0&&T>.3)?tt=1:k.on&&T<.03&&(k.on=!1),T=Qr(T,tt,zt,.05,.4),A=Qr(A,k.on&&(Et||T>.03)?1:0,zt,.2,.3);let St=!qt&&Dm(p,Tt,vt,Pt)&&p.early<Gn.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;St&&(O.x=p.x,O.z=p.z,O.r=p.r,O.a0=Math.atan2(Pt.z-p.z,Pt.x-p.x),O.on=!0),R=Qr(R,St?1:0,zt,.2,.35),C=Qr(C,St&&xt.ring===p.pole?1:0,zt,.06,.35),R<.02&&(O.on=!1),_=0;let At=-Math.sin(Pt.yaw),z=-Math.cos(Pt.yaw),I=m.n,Z=m.s[I-1]||1;for(let nt=0;nt<2&&E>.01;nt++){let lt=nt?m.rx:m.lx,yt=nt?m.rz:m.lz,Mt=0,st=0;for(let it=0;it<I&&Mt<g;it++){let wt=m.s[it],Ut=it?Math.hypot(lt[it]-lt[it-1],yt[it]-yt[it-1]):Bh.step;st+=it?Ut:0;let G=(lt[it]-Pt.x)*At+(yt[it]-Pt.z)*z<-.05;v[Mt]=lt[it],M[Mt]=yt[it],b[Mt]=st,y[Mt]=Gn.width+(Gn.widthFar-Gn.width)*(wt/Z),w[Mt]=G?0:E*Xi(.6,2.2,wt)*(1-Xi(Z*.6,Z,wt))*Xi(.35,.8,Ut/Bh.step),Mt++}q(Mt,0,1)}for(let nt=0;nt<2;nt++){let lt=nt?x:d;if(!(nt?F:L)||!_t(lt)||lt.dist<.3)continue;let yt=S*Xi(Gn.cueFrom,Gn.cueFrom-.8,lt.early),Mt=Math.cos(vt.yaw),st=-Math.sin(vt.yaw),it=1.7;v[0]=lt.markX-Mt*it,M[0]=lt.markZ-st*it,v[1]=lt.markX+Mt*it,M[1]=lt.markZ+st*it,y[0]=y[1]=.6,w[0]=w[1]=yt,b[0]=0,b[1]=2*it,q(2,B(lt)?1:0,0)}if(k.on&&A>.01){for(let yt=0;yt<7;yt++){let Mt=yt/6,st=-1.5+Mt*15;v[yt]=k.x+k.tx*st,M[yt]=k.z+k.tz*st,b[yt]=st,y[yt]=.9-.35*Mt,w[yt]=S*A*(.4+.6*T)*Xi(0,.12,Mt)*(1-Xi(.45,1,Mt))}q(7,T,0)}if(O.on&&R>.01){for(let yt=0;yt<21;yt++){let Mt=yt/20,st=O.a0+(Mt-.5)*2.5;v[yt]=O.x+Math.cos(st)*O.r,M[yt]=O.z+Math.sin(st)*O.r,b[yt]=Mt*2.5*O.r,y[yt]=.6,w[yt]=S*R*(.4+.6*C)*Xi(0,.25,Mt)*(1-Xi(.75,1,Mt))}q(21,C,0)}a.setDrawRange(0,_*6),o.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=S,f.visible=_>0}return{update:H,reset(){S=0,E=0,T=0,A=0,R=0,C=0,k.on=!1,O.on=!1,L=F=!1,f.visible=!1},dispose(){i.remove(f),a.dispose(),h.dispose()},get debug(){return{show:S,track:E,gold:T,landA:A,ringA:R,ringGold:C,quads:_,okR:L,okL:F,earlyR:d.early,earlyL:x.early}}}}var Fg=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;\r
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
`;function gt(i,t,...e){let n=document.createElement(i);for(let s in t){let r=t[s];r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&n.append(s);return n}function Be(i,t){i._t!==t&&(i._t=t,i.textContent=t)}function cn(i,t,e){let n=i._c??={};e=!!e,n[t]!==e&&(n[t]=e,i.classList.toggle(t,e))}function Ug(i,t,e){let n=i._v??={};n[t]!==e&&(n[t]=e,i.style.setProperty(t,e))}var Rf=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Cf=i=>{let t=parseInt(i.slice(1),16);return .2126*Rf((t>>16)/255)+.7152*Rf((t>>8&255)/255)+.0722*Rf((t&255)/255)};function Hh(i){let t=Cf(i);return(Cf("#f6ead0")+.05)/(t+.05)>(t+.05)/(Cf("#211610")+.05)?"#f6ead0":"#211610"}var ta={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin.ui."+i,JSON.stringify(t))}catch{}}},ui=(i,t,e)=>i<t?t:i>e?e:i;function Lo(i,t,...e){let n=gt("div",{class:"bar","aria-hidden":"true"},gt("i",{class:"wing l"}),gt("i",{class:"mid"}),gt("i",{class:"wing r"}));return gt("section",{class:`shelf ${i}`,"aria-label":t},n,gt("div",{class:"soil","data-scroll":!0},...e))}function Pf(i,t,e,n="btn"){let s=0,r=gt("button",{type:"button",class:n},i),a=()=>{clearTimeout(s),s=0,r.textContent=i,r.classList.remove("armed")};return r.addEventListener("click",()=>{s?(a(),e()):(r.textContent=t,r.classList.add("armed"),s=setTimeout(a,3500))}),r.addEventListener("blur",()=>s&&a()),r.disarm=a,r}function Vh(i,t,e){let n=gt("div",{class:"seg",role:"radiogroup","aria-label":i}),s=t.map(([a,o])=>{let l=gt("button",{type:"button",role:"radio","data-v":a,onclick:()=>{r(a),e(a)}},o);return n.append(l),l});function r(a){for(let o of s){let l=o.dataset.v===String(a);o.setAttribute("aria-checked",l),o.tabIndex=l?0:-1}}return If(n),{el:gt("div",{class:"setting"},gt("span",{class:"setting-name"},i),n),set:r}}function If(i){i.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...i.querySelectorAll("[role=radio]")],s=n.indexOf(document.activeElement);if(s<0)return;let r=n[(s+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var nr='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',$t=i=>Math.round(i*100)/100,E2=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function zg(){let i=16,t="",e="";E2.forEach(([s,...r],a)=>{let o=`transform="translate(${i} 10)"`;t+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,a===6&&(t+=`<circle cx="${i}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${i}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),i+=s+26});let n=i-26+16;return`<svg ${nr} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function Og(i,t){let e={orbit:s=>`M${22+s} 22A${s} ${s} 0 1 1 ${22+s-.01} 21.9`,corner:s=>`M${44-s*2} 42V${44-s*2}H42`,line:s=>`M${s*2-1} 42V2`}[i]??(s=>`M2 ${s*2-1}H42`),n=i==="orbit"?[6,12,18]:i==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${nr} viewBox="0 0 44 44" fill="none">${n.map(s=>`<path d="${e(s)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((s,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(s)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Lf(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,a]of i.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,a),s=Math.max(s,a);return{minX:t,minZ:e,maxX:n,maxZ:s,w:n-t,h:s-e}}function Bg(i){let t=0,e=i.polygon;return e.forEach(([n,s],r)=>{let[a,o]=e[(r+1)%e.length];t+=n*o-a*s}),Math.abs(t)/2/1e4}function Hg(i){let t=Lf(i),e=46/Math.max(t.w,t.h),n=o=>$t(32+(o-t.minX-t.w/2)*e),s=o=>$t(27+(o-t.minZ-t.h/2)*e),r=i.polygon.map(([o,l])=>`${n(o)},${s(l)}`).join(" "),a=i.obstacles.map(o=>`<circle cx="${n(o.x)}" cy="${s(o.z)}" r="${Math.max(1.9,$t(o.keepR*e))}" fill="${o.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${nr} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${a}</svg>`}function Vg(i){let n=i.length*7,s=i.colors,r=i.mass/25500,a=i.articulated?6.6:i.drive==="tracks"?6:5.4+r*2.4,o=32-n/2,l=o+a*.95,c=i.wheelbase*7,h=l+c,f=i.articulated?a:a*.72,u=46-a*1.15,m=6+r*3.4,d=10+r*3,x=10+r*2,p=o+n,g=i.articulated?l+c*.42:l-d*.32,v=(w,b)=>`<circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b*.46)}" fill="${s.rim}"/>`,M=`<path d="M${$t(l-4)} 46H${$t(h+4)}Q${$t(h+8)} 46 ${$t(h+6)} 41L${$t(h+2)} 37L${$t(l+1)} 33Q${$t(l-5)} 32 ${$t(l-7)} 40Q${$t(l-8)} 46 ${$t(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(l)}" cy="${46-7.5}" r="3.6" fill="${s.rim}"/><circle cx="${$t(h+2)}" cy="${46-4.5}" r="2.6" fill="${s.rim}"/>`,y=i.articulated?`<path d="M${$t(o+1)} ${$t(u+1)}h${$t(c*.55)}v4h${$t(-c*.55)}z" fill="${s.dark}"/><path d="M${$t(g)} ${$t(u+4)}V${$t(u-m)}H${$t(p-2)}q2 0 2 3V${$t(u+4)}z" fill="${s.body}"/>`:`<path d="M${$t(l-a*.9)} ${$t(u+4)}q1-6 6-6H${$t(g+d)}V${$t(u-m+1)}L${$t(p-3)} ${$t(u-m+2.5)}q3 0 3 4V${$t(u+4)}z" fill="${s.body}"/>`;return`<svg ${nr} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${$t(g)} ${$t(u-1)}V${$t(u-m-x+2)}H${$t(g+d-1.5)}L${$t(g+d+1)} ${$t(u-1)}Z" fill="${s.cab}" stroke="${s.body}" stroke-width="1.3"/><path d="M${$t(g-1.4)} ${$t(u-m-x+1.2)}h${$t(d+1.6)}" stroke="${s.body}" stroke-width="2.4"/>
    <path d="M${$t(g+d+3)} ${$t(u-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${$t(g+d+1.5)} ${$t(u-m*.35)}H${$t(p-1)}" stroke="${s.accent}" stroke-width="1.3"/>
    ${i.drive==="tracks"?M:v(l,a)+v(h,f)}</svg>`}function kg(i,t,e,n,s){let r=i.furrow.spacing,a=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),o=(e-t)/a,l="";for(let c=0;c<a;c++){let h=$t((t+(c+.5)*o)*n);if(i.kind==="disc")l+=`<ellipse cx="${h}" cy="${s+5}" rx="1" ry="4"/>`;else if(i.kind==="plow"){let f=Math.min(5,o*n*.72);l+=`<path d="M${$t(h-f/2)} ${s}l${$t(f*.3)} 8.5h${$t(f)}l${$t(-f*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${s}v${i.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${i.kind==="cultivator"||i.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Df(i,t,e,n){let s=t.a*e,r=(t.b-t.a)*e,a=i.sections.filter(h=>h.parent===t.id).map(h=>Df(i,h,e,n)).join(""),o=`<rect x="${$t(s)}" y="-3" width="${$t(r)}" height="5.4" rx="1" fill="${i.color}" stroke="#211610" stroke-width=".6"/><path d="M${$t(s+1)} -.3h${$t(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=i.kind==="tiller"?`<rect x="${$t(s+.6)}" y="6.6" width="${$t(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=i.reversible?`<g transform="scale(1 -1)">${kg(i,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${$t(t.hinge*e)}"`:""}>${kg(i,t.a,t.b,e,2.4)}${c}${o}${l}${t.hinge!=null?`<circle cx="${$t(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${a}</g>`}var Gg=i=>i.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function Wg(i){let t=2.4166666666666665;return`<svg ${nr} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${$t(32-i.width/2*t)} 41v4M${$t(32+i.width/2*t)} 41v4M${$t(32-i.width/2*t)} 43H${$t(32+i.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${Gg(i).map(e=>Df(i,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${i.color}" stroke-width="1.6"/></g></svg>`}function Xg(i,t=188,e=74){let n=Math.max(i.width,10),s=(t-12)/n,r=e-12,a=document.createElement("div");a.className="rig",a.innerHTML=`<svg ${nr} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,d)=>`<path d="M${d*5+3} ${r+9}v${-7-d*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${$t(t/2-i.width/2*s)}" y="${r-3}" width="${$t(i.width*s)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${Gg(i).map(m=>Df(i,m,s)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${i.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let o=a.querySelector(".rig-frame"),l=a.querySelector(".rig-soil"),c=[...a.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(i.sections.map(m=>[m.id,m])),f="",u="";return{el:a,update(m){let d=m.lower??0,x=r-25+d*17,p=i.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${$t(x)})${p?` rotate(${Math.round(p)})`:""}`;g!==f&&(f=g,o.setAttribute("transform",g));let v=m.working?"1":"0";v!==u&&(u=v,l.style.opacity=v);for(let M of c){let y=m.wings?.[M.id];if(!y)continue;let w=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(w*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function qg(i,t){let e=t?i.color:"#8a6b4c",n=Hh(e),s="";for(let r=0;r<20;r++){let a=r/20*360;s+=`<path transform="rotate(${a} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${nr} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${i.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${s}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var _s=(i,t)=>i.find(e=>e.id===t)??i[0],ea=(i,t,e,n)=>gt("div",{class:"spec"},gt("dt",{},i),gt("dd",{},gt("span",{class:"meter",style:`--f:${ui(e,.03,1).toFixed(3)}`},n?gt("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),gt("b",{},t))),T2={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Nf=i=>i.wheelbase/Math.tan(i.maxSteer)*(i.articulated?.8:1);function $g(i,t){let e={fieldId:_s(i.fields,i.choice?.fieldId).id,tractorId:_s(i.tractors,i.choice?.tractorId).id,implementId:_s(i.implements,i.choice?.implementId).id},n=0,s=[],r=Math.max(...i.tractors.map(v=>v.power)),a=Math.max(...i.tractors.map(v=>v.mass)),o=Math.max(...i.implements.map(v=>v.width)),l=Math.max(...i.tractors.map(Nf));function c(v,M,y,w,b){let _=gt("div",{class:"tiles",role:"radiogroup","aria-label":v}),S=gt("h2"),E=gt("div",{class:"more"});for(let C of y)_.append(gt("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:w(C),onclick:()=>R(C.id)}));If(_);let T=gt("div",{class:"group"},gt("div",{class:"group-head"},gt("span",{class:"kind"},v),S),_,E),A={el:T,sync(){let C=_s(y,e[M]);Be(S,C.name);for(let N of _.children){let L=N.dataset.id===C.id;N.setAttribute("aria-checked",L),N.tabIndex=L?0:-1}E.replaceChildren(...[gt("p",{class:"blurb"},C.blurb),M==="fieldId"?null:gt("p",{class:"blurb short"},d()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!d())}};function R(C){for(let N of s)N.el.classList.toggle("open",N===A);e[M]!==C&&(e[M]=C,x(),clearTimeout(n),n=setTimeout(()=>i.preview?.({...e}),260))}return s.push(A),T}let h=gt("p",{class:"warn",role:"status"}),f=gt("button",{type:"button",class:"btn go",onclick:u},"Start");function u(){clearTimeout(n),i.start({...e})}let m=()=>({t:_s(i.tractors,e.tractorId),i:_s(i.implements,e.implementId),f:_s(i.fields,e.fieldId)});function d(){let{t:v,i:M}=m();return v.power<M.minPower?`${v.name} makes ${v.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let v of s)v.sync();t(m().i),Be(h,d())}let p=Lo("garage","Choose your field and machine",c("Field","fieldId",i.fields,Hg,v=>{let M={};for(let y of v.obstacles)M[y.type]=(M[y.type]??0)+1;return gt("dl",{class:"facts"},gt("div",{},gt("dt",{},"Area"),gt("dd",{},`${Bg(v).toFixed(1)} ha`)),gt("div",{},gt("dt",{},"Obstacles"),gt("dd",{},Object.entries(M).map(([y,w])=>`${w} ${T2[y]?.[w>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",i.tractors,Vg,v=>gt("dl",{},ea("Power",`${v.power} kW`,v.power/r,_s(i.implements,e.implementId).minPower/r),ea("Agility",`${Nf(v).toFixed(1)} m turn`,1.25-Nf(v)/l),ea("Weight",`${(v.mass/1e3).toFixed(1)} t`,v.mass/a))),c("Implement","implementId",i.implements,Wg,v=>gt("dl",{},ea("Width",`${v.width} m`,v.width/o),ea("Pull",`${v.minPower} kW`,v.minPower/r),ea("Depth",`${Math.round(v.furrow.depth*100)} cm`,v.furrow.depth/.26))),gt("div",{class:"launch"},f,h));s[2].el.classList.add("open");let g=gt("div",{class:"screen title"},gt("h1",{class:"mark","aria-label":"Fauramin",html:zg()}),p);return g.addEventListener("keydown",v=>{v.code==="Enter"&&!v.repeat&&v.target.getAttribute("role")==="radio"&&(v.preventDefault(),u())}),x(),{el:g,first:f,sync(){Object.assign(e,Object.fromEntries(Object.entries(i.choice??{}).filter(([v,M])=>M&&v in e))),x()},get choice(){return{...e}},selected:m,stop(){clearTimeout(n)}}}var A2=[221,170,84],R2=[196,143,66],Ff=[48,33,25],Uf=[104,146,66],na=class{constructor(t,e,n){this.def=t;let s=this.b=Lf(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/s.w,n/s.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(s.w*this.k),this.cssH=Math.round(s.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let a=this.pad*r;this.top=this._cv(this.W+2*a,this.H+2*a,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,s){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-s}px;top:${-s}px;width:${this.cssW+2*s}px;height:${this.cssH+2*s}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,s=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/s)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/s)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,s,r){let a=t.state,o=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],f=Math.max(h+1,this.cz[c+1]);for(let u=e;u<s;u++){let m=this.cx[u],d=Math.max(m+1,this.cx[u+1]),x=0,p=0,g=0,v=0;for(let E=h;E<f&&E<t.nz;E++)for(let T=m;T<d&&T<o;T++){let A=a[E*o+T];x++,A===0?p++:A===2||A===4?g++:(A===3||A===5)&&v++}let M=(c*this.W+u)*4;if(!x||p===x){l[M+3]=0;continue}let y=x-p,w=g/y,b=v/y,_=1-w-b,S=(u+c)%Math.round(5*this.dpr)<this.dpr?R2:A2;l[M]=S[0]*_+Ff[0]*w+Uf[0]*b,l[M+1]=S[1]*_+Ff[1]*w+Uf[1]*b,l[M+2]=S[2]*_+Ff[2]*w+Uf[2]*b,l[M+3]=255*y/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:s,S:r}=this,a=n+2,o=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(o,e.x)-a-s.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(o,e.x)+a-s.minX)*r)),f=Math.max(0,Math.floor((Math.min(l,e.z)-a-s.minZ)*r)),u=Math.min(this.H,Math.ceil((Math.max(l,e.z)+a-s.minZ)*r));e.working&&h>c&&u>f&&(this._scan(t,c,f,h,u),this.g.putImageData(this.img,0,0,c,f,h-c,u-f));let m=Math.max(2,Math.ceil(this.H/60)),d=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,d),this.g.putImageData(this.img,0,0,0,this.row,this.W,d-this.row),this.row=d>=this.H?0:d}passes(t,e){let n=this.g,s=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,a=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let o=[[a,"#8a6a4c"],[a-1.6*this.dpr,"#2d1f17"],[a*.62,"#5d4635"],[a*.62-1.4*this.dpr,"#2d1f17"],[a*.22,"#5d4635"],[a*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of o){n.beginPath();let f=!1;for(let u=l;u<=Math.min(l+6,t.length-1);u++){let m=t[u];if(!m){f=!1;continue}f?n.lineTo(s(m),r(m)):n.moveTo(s(m),r(m)),f=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,s){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let a=this.t,o=this.dpr,l=this.pad*o,c=f=>l+(f-this.b.minX)*this.S,h=f=>l+(f-this.b.minZ)*this.S;a.clearRect(0,0,this.top.width,this.top.height),a.lineJoin="round",a.beginPath(),this.def.polygon.forEach(([f,u],m)=>m?a.lineTo(c(f),h(u)):a.moveTo(c(f),h(u))),a.closePath(),a.strokeStyle="#211610",a.lineWidth=5*o,a.stroke(),a.strokeStyle="#f6ead0",a.lineWidth=2*o,a.stroke();for(let f of this.def.obstacles)a.beginPath(),a.arc(c(f.x),h(f.z),2.1*o,0,7),a.fillStyle="#f6ead0",a.fill(),a.lineWidth=o,a.strokeStyle="#211610",a.stroke();if(e)for(let f=0;f<Math.min(6,e.length);f++){let u=e[f],m=Math.max(4,Math.sqrt(u.area??4)*this.k*.7)+n*3.5;a.beginPath(),a.arc(c(u.x),h(u.z),m*o,0,7),a.strokeStyle="#211610",a.lineWidth=4*o,a.stroke(),a.strokeStyle="#ffd166",a.lineWidth=2*o,a.stroke()}t&&(a.save(),a.translate(c(t.x),h(t.z)),a.rotate(-t.yaw),a.scale(o,o),a.beginPath(),a.moveTo(0,-8),a.lineTo(5.4,5.5),a.lineTo(0,2.6),a.lineTo(-5.4,5.5),a.closePath(),a.fillStyle=s,a.strokeStyle="#f6ead0",a.lineWidth=3.4,a.stroke(),a.lineWidth=1.2,a.fill(),a.restore())}};var Do=92,C2=i=>{let t=ui(Math.abs(i)-3,0,Do)/Do;return Math.sign(i)*(.42*t+.58*t*t)};function Yg(i){let t=i.touch,n=gt("div",{class:"t-wheel",html:'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>'}),s=gt("div",{class:"t-zone","aria-hidden":"true"},n),r=null,a=0,o=A=>{t.steer=A,n.firstChild.style.transform=`rotate(${(A*110).toFixed(1)}deg)`};s.addEventListener("pointerdown",A=>{r===null&&(r=A.pointerId,a=A.clientX,s.setPointerCapture(r),n.classList.add("on"),A.preventDefault())}),s.addEventListener("pointermove",A=>{if(A.pointerId!==r)return;let R=A.clientX-a;Math.abs(R)>Do+3&&(a=A.clientX-Math.sign(R)*(Do+3),R=Math.sign(R)*(Do+3)),o(C2(R))});let l=A=>{A&&A.pointerId!==r||(r=null,o(0),n.classList.remove("on"))};for(let A of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(A,l);let c=gt("i"),h=gt("b"),f=gt("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},h,c,gt("span",{},"Throttle")),u=null,m=0,d=0,x=0;function p(A){x=A<.06?0:A>.94?1:A,g||(t.throttle=x),f.style.setProperty("--v",x.toFixed(3)),f.setAttribute("aria-valuenow",Math.round(x*100))}f.addEventListener("pointerdown",A=>{if(u!==null)return;u=A.pointerId,f.setPointerCapture(u),A.preventDefault();let R=f.getBoundingClientRect(),C=ui(1-(A.clientY-R.top-24)/(R.height-48),0,1);Math.abs(C-x)>.2&&p(C),m=A.clientY,d=x}),f.addEventListener("pointermove",A=>{A.pointerId===u&&p(ui(d-(A.clientY-m)/(f.clientHeight-48),0,1))});for(let A of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(A,R=>{R.pointerId===u&&(u=null)});let g=!1;function v(A,R,C){let N=null;A.addEventListener("pointerdown",F=>{N===null&&(N=F.pointerId,A.setPointerCapture(N),A.classList.add("on"),R(),F.preventDefault())});let L=F=>{F.pointerId===N&&(N=null,A.classList.remove("on"),C())};for(let F of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(F,L);return()=>{N=null,A.classList.remove("on")}}let M=gt("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},gt("span",{},"Brake")),y=gt("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},gt("span",{},"Time",gt("br"),"lapse")),w=gt("button",{class:"t-btn t-lower",type:"button"},gt("span",{},"Lower")),b=gt("button",{class:"t-btn t-fold",type:"button"},gt("span",{},"Unfold")),_=v(M,()=>{g=!0,p(0),t.throttle=-1},()=>{g=!1,t.throttle=0}),S=v(y,()=>{t.boost=!0},()=>{t.boost=!1});for(let[A,R]of[[w,"lower"],[b,"fold"]])A.addEventListener("click",()=>{i.fire(R),navigator.vibrate?.(12)});function E(){r!==null&&(r=null,n.classList.remove("on")),g=!1,u=null,_(),S(),o(0),p(0),t.boost=!1}return i.on("touchrelease",E),{el:gt("div",{class:"touch"},s,b,gt("div",{class:"t-right"},gt("div",{class:"t-acts"},y,w),gt("div",{class:"t-pedals"},f,M))),reset:E,update(A){let R=A.targetUnfold??1,C=A.targetLower??A.lower>.5;Be(w.firstChild,C?"Lift":"Lower"),Be(b.firstChild,R?"Fold":"Unfold"),b.hidden=!A.def?.sections?.some(N=>N.hinge!=null),w.classList.toggle("ready",!!R&&!C),b.classList.toggle("ready",!R)}}}var Gh=i=>i===5||i===10||i===25||i>=50&&i%50===0,ir=i=>(i.turns??1)>=.97&&i.label!=="ARC",Wh=i=>i>=.92?3:i>=.75?2:i>=.5?1:0,Zg=i=>(1-i)*Xr.lineTol;var Kg={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},Jg={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},P2={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function jg(i){let t=i.input,e=gt("b",{class:"pct"},"0"),n=gt("span",{class:"left-note"}),s=gt("div",{class:"map-slot"}),r=gt("div",{class:"streak"},gt("span"),gt("b")),a=gt("div",{class:"plan"},gt("div",{class:"progress",role:"img","aria-label":"Field progress"},e,gt("span",{class:"unit"},"%"),gt("span",{class:"tilled"},"tilled")),s,n,r),o=Array.from({length:21},(at,_t)=>{let pt=10+_t*10,B=_t%5===0;return`<path d="M${pt} 6v${_t===10?0:B?13:7}"/>`}).join(""),l=gt("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${o}</g></svg><i class="needle"></i>`}),c=gt("div",{class:"gauge-read"}),h=gt("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function f(at){P=q+.8,F=Math.max(F,P),cn(h,"best",at===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let u=gt("div",{class:"say",role:"status","aria-live":"polite"}),m=gt("div",{class:"prompt"}),d=gt("div",{class:"centre"},l,gt("div",{class:"slot"},u,m)),x=gt("b",{class:"num"},"0"),p=gt("span",{class:"lapse","aria-hidden":"true"}),g=gt("div",{class:"rig-slot"}),v=gt("span",{class:"rig-state"}),M=gt("span",{class:"lamp"},"Cruise"),y=gt("span",{class:"lamp on"}),w=gt("div",{class:"dash"},gt("div",{class:"dash-rig"},g,v),gt("div",{class:"dash-row"},gt("span",{class:"speed"},x,gt("small",{},"km/h")),p),gt("div",{class:"dash-row lamps"},y,M)),b=gt("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),i.pause?i.pause():t?.fire("pause")}}),_=t?.touch?Yg(t):null,S=gt("div",{class:"screen hud"},a,d,w,b,_?.el),E=null,T=null,A=null,R=null,C=0,N=0,L=0,F=0,P=0,D=0,k=!1,O=ta.get("longest",0),W=ta.get("longest",0),q=0,X=performance.now(),H=null,Y="",rt=null,dt=ta.get("learnt",{}),ct=null,vt=0,Pt=0,ht=0,xt=0,It=0;function Tt(at){let _t=innerWidth<700||innerHeight<520;at.field&&(A!==(at.field.def??at.fieldDef)||_t!==rt)&&(A=at.field.def??at.fieldDef,E=A?new na(A,_t?96:150,innerHeight<520?150:_t?128:196):null,s.replaceChildren(...E?[E.el]:[])),(R!==at.implement.def||_t!==rt)&&(R=at.implement.def,T=R?Xg(R,_t?132:188,_t?60:74):null,g.replaceChildren(...T?[T.el]:[])),rt=_t}function zt(at,_t="",{rank:pt=1,glyph:B=null,lit:$=3,ms:et=1700,perfect:Q=!1,small:tt=!1}={}){C>q&&pt<L&&q-N<.9||(L=pt,N=q,C=q+et/1e3,u.replaceChildren(gt("div",{class:`decal${Q?" perfect":""}${tt?" small":""}`},B?gt("span",{class:"glyph",html:Og(B,$)}):null,gt("span",{class:"words"},gt("strong",{},at),_t?gt("span",{class:"sub"},_t):null))),cn(S,"talking",!0))}let Dt=()=>{let at=Vt?.multiplier;return at>1.01?`${+at.toFixed(1)}\xD7 streak`:""},Vt=null;function qt(at,_t,pt){let B=at.implement,$=B.targetUnfold??1,et=_t>4,Q=B.def?.sections?.some(At=>At.hinge!=null);$&&Q&&j("unfold"),(B.working||B.targetLower)&&j("lower"),et&&(ht+=pt),ht>1.5&&j("drive"),B.working&&et&&(Pt+=pt),Math.abs(at.vehicle.steer??0)>.08&&et&&(xt+=pt),xt>1&&j("steer"),t?.sample&&Y!==""&&(It+=pt),It>1&&j("lapse");let Et=Q&&Object.values(B.wings??{}).some(At=>At.t>.002&&At.t<.998)?null:!$&&Q?dt.unfold&&q<20?null:"unfold":B.targetLower??B.working?dt.drive?!dt.steer&&Pt>3?"steer":!dt.lapse&&Pt>7?"lapse":null:"drive":dt.lower?null:"lower",St=Et&&`${Et}/${t?.device??"keyboard"}`;St!==ct&&(ct=St,vt=q,bt(Et)),cn(m,"on",!!Et&&q-vt>.35&&C<=q)}function j(at){dt[at]||(dt[at]=1,ta.set("learnt",dt))}function bt(at){if(!at)return;let _t=t?.device??"keyboard",pt=P2[_t]?.[at],B=pt?pt.split(" ").map(Q=>gt("kbd",{},Q)):[],$=R?.name??"implement",et={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${$}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[pt==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"]}[at];m.replaceChildren(...B.length?[et[0],...B,et[1]]:[et[2]])}return{el:S,first:null,reset(){E=null,A=null,C=0,u.replaceChildren(),cn(S,"talking",!1),Pt=ht=xt=It=0,ct=null,H=null,q=0,F=P=0,W=O,h.classList.remove("pop"),_?.reset()},releaseTouch(){_?.reset()},frame(at){let _t=performance.now(),pt=Math.min(.25,(_t-X)/1e3);X=_t,q+=pt;let{sim:B}=at;if(!B)return;Tt(B);let $=B.implement,et=B.vehicle,Q=B.field.progress??0;Vt=B.score?.stats,Be(e,B.finished||Q>=.99995?"100":Q>.99?(Math.floor(Q*1e3)/10).toFixed(1):String(Math.floor(Q*100)));let tt=Q>.9&&Q<1&&!B.finished?B.field.remainingPatches?.():null;E?.update(B.field,$,($.def?.width??8)/2),E?.markers(et,tt,.5+.5*Math.sin(q*4),R?.color??"#c81e5a"),Be(n,tt?.length?`${tt.length} ${tt.length===1?"patch":"patches"} left`:"");let Et=Vt?.streak??0;cn(r,"on",Et>=2),Et>=2&&(Be(r.firstChild,`${Et} in a row`),Be(r.lastChild,`${+(Vt.multiplier??1).toFixed(1)}\xD7`)),T?.update($);let St=$.wings?Object.values($.wings):[],At=St.some(lt=>lt.t>.002&&lt.t<.998),z=$.targetUnfold??1;Be(v,At?z?"Unfolding":"Folding":!z&&St.length?"Folded":$.working?"Working":$.targetLower?"Lowered":"Raised"),cn(v,"live",$.working),Be(x,String(Math.round(at.speedKmh??0)));let I=at.timeScale??1,Z=I>1.06?`${I.toFixed(1)}\xD7`:"";Y=Z,cn(p,"on",!!Z),Z&&Be(p,Z),cn(S,"boosting",I>1.5),Be(y,Jg[at.assist]??"Assist off"),cn(y,"on",at.assist!=="off"),cn(M,"on",at.cruise),H!==null&&H!==at.assist&&zt(Jg[at.assist]??"","",{rank:1,ms:1100,small:!0}),H=at.assist;let nt=B.assist?.state;if(nt?.tracking&&$.working&&Math.abs(nt.dev)<.9){D=F>q?D+(nt.dev-D)*(1-Math.exp(-pt/.07)):nt.dev,F=Math.max(F,q+.5);let lt=Math.round(Math.abs(D)*100);k=lt<=(k?4:3),Ug(l,"--x",`${Math.round(ui(nt.side==="L"?-D:D,-.5,.5)*400)/2}px`),Be(c,k?"Spot on":`${lt} cm ${D>0?"overlap":"gap"}`),cn(l,"perfect",k)}cn(l,"on",F>q),C&&C<=q&&(C=0,L=0,cn(S,"talking",!1)),qt(B,at.speedKmh??0,pt),_&&_.update($)},event(at){let _t=ui(at.quality??0,0,1),pt=Wh(_t),B=pt===3&&(at.type==="corner"||at.type==="orbit"&&ir(at));if(at.type==="line"){let $=at.streak??Vt?.streak??0,et=W>=5&&$===W+1;(et||Gh($))&&(B=!0,zt(et?"Your longest streak":`${$} good lines`,`Last one ${Math.round(Zg(_t)*100)} cm off, ${Dt()}`,{rank:2,glyph:"line",lit:pt,perfect:pt===3})),$<2&&(W=O),$>O&&ta.set("longest",O=$),pt>=2&&f(pt)}else at.type==="corner"?pt===3?zt("Square corner",Dt(),{rank:3,glyph:"corner",perfect:!0}):zt(pt===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:pt,small:!0,ms:1300}):at.type==="orbit"?ir(at)?pt===3?zt("Perfect orbit",Dt(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):zt(pt===2?"Clean orbit":pt===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:pt,small:!0,ms:1500}):pt>=2&&f(pt):at.type==="bump"&&(at.speed??1)>.6?zt("Mind the pole","",{rank:1,ms:1200,small:!0}):at.type==="milestone"&&Kg[at.pct]?zt(Kg[at.pct],"",{rank:2,ms:1800}):at.type==="complete"&&zt("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(B||at.type==="wing-down"||at.type==="lower")&&navigator.vibrate?.(B?[10,40,18]:14)}}}var I2=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],L2=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],D2=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]];function tx(i){let t=gt("button",{type:"button",class:"btn go",onclick:()=>i.resume()},"Resume"),e=Pf("Restart field","Lose this field?",()=>i.restart()),n=Pf("Change machine","Leave this field?",()=>i.menu()),s=Vh("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],h=>i.setAssist(h)),r=Vh("Graphics",[["low","Fast"],["high","Fine"]],h=>{i.setQuality(h),Be(o,"Graphics change when you next start a field.")}),a=Vh("Sound",[["on","On"],["off","Off"]],h=>i.setMuted(h==="off")),o=gt("p",{class:"note",role:"status"}),l=gt("dl",{class:"keys"});return{el:gt("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},Lo("three","Paused",gt("div",{class:"col acts"},gt("h1",{},"Paused"),t,e,n),gt("div",{class:"col settings"},s.el,r.el,a.el,o),gt("div",{class:"col"},gt("h2",{class:"kind"},"Controls"),l))),first:t,sync(h){e.disarm(),n.disarm(),s.set(h?.assist??i.assist??"soft"),r.set(i.quality??"high"),this.sound(i.muted),Be(o,"");let f=i.input?.device,u=f==="touch"?D2:f==="gamepad"?L2:I2;l.replaceChildren(...u.map(([m,d])=>gt("div",{},gt("dt",{},f==="touch"?m:m.split(" ").map(x=>gt("kbd",{},x))),gt("dd",{},d))))},sound(h){a.set(h?"off":"on")}}}var Qg=i=>Array.isArray(i)?i.length:typeof i=="object"&&i?i.count??i.n??0:i??0,qh=i=>i==null||!Number.isFinite(i)?null:ui(i>1.5?i/100:i,0,1),Xh=i=>i==null?"n/a":`${Math.round(i*100)}%`,N2=i=>{i=Math.max(0,Math.round(i||0));let t=Math.floor(i/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`:`${t}:${String(i%60).padStart(2,"0")}`};function F2(i,t){let e=qh(i.lineAccuracy)??.8,n=qh(i.efficiency)??.8,s=[...t.orbits,...t.corners].sort((o,l)=>l-o).slice(0,8),r=s.length?s.reduce((o,l)=>o+l,0)/s.length:e,a=.45*e+.35*n+.2*r;return{score:a,place:a>=.9?1:a>=.8?2:a>=.66?3:0}}function ex(i){let t=gt("h1"),e=gt("p",{class:"blurb"}),n=gt("div",{class:"rosette"}),s=gt("dl",{class:"stats"}),r=gt("div",{class:"plot"}),a=gt("button",{type:"button",class:"btn go"}),o=gt("button",{type:"button",class:"btn",onclick:()=>i.restart()},"Till again"),l=gt("button",{type:"button",class:"btn",onclick:()=>i.replay()},"Watch timelapse"),c=gt("button",{type:"button",class:"btn quiet",onclick:()=>i.menu()},"Change machine"),h=null;return a.addEventListener("click",()=>i.start({fieldId:h})),{el:gt("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},Lo("finish","Field finished",r,gt("div",{class:"col award"},n,gt("div",{},t,e)),s,gt("div",{class:"col acts"},a,l,o,c))),first:a,sync(u,m){let d=u?.sim,x=m.stats??d?.score?.stats??{},p=d?.implement?.def,g=d?.field?.def??d?.fieldDef??i.fields[0],{place:v}=F2(x,m);n.innerHTML=qg(p??{color:"#c81e5a",dark:"#6d0f31"},v),Be(t,["Field finished","First prize","Second prize","Third prize"][v]),Be(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][v]);let M=i.fields.findIndex(E=>E.id===g.id),y=i.fields[(M+1)%i.fields.length];h=y.id,Be(a,`Next: ${y.name}`);let w=[...m.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(Qg(x.orbits),m.orbits.length),_=Math.max(Qg(x.corners),m.corners.length),S=[["Time",N2(x.time??d?.time)],["Line accuracy",Xh(qh(x.lineAccuracy))],["Efficiency",Xh(qh(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(_)],[w.length?"Best orbits":"Orbits",w.length?[Xh(w[0]),...w.slice(1).map(E=>gt("span",{class:"extra"},`  ${Xh(E)}`))]:String(b)]];if(s.replaceChildren(...S.map(([E,T])=>gt("div",{},gt("dt",{},E),gt("dd",{},T)))),d?.field?.state){let E=new na(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(d.field),m.track.length>2&&E.passes(m.track,p?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function nx(i){let t=gt("button",{type:"button",class:"btn small",onclick:()=>(i.endReplay??i.menu)()},"Skip"),e=gt("i"),n=gt("b"),s=gt("div",{class:"screen replay"},gt("div",{class:"reel"},gt("span",{},"Timelapse "),n,gt("div",{class:"reel-bar"},e)),t),r=-1;return{el:s,first:t,frame(a){let o=Math.round((a.sim?.field?.progress??0)*200)/200;o!==r&&(r=o,e.style.transform=`scaleX(${o})`),Be(n,`${Math.round(a.timeScale??1)}\xD7`)}}}var ix={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},U2={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},k2=new Set(["pause","mute"]),sx={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},z2=i=>i<-1?-1:i>1?1:i;function O2(i,t=.09){let e=Math.abs(i);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(i)*(.38*n+.62*n*n*n)}function kf(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function B2(i){let t=i.target;return!t||t.nodeType!==1||!t.closest||i.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(i.code==="Space"||i.code==="Enter"||i.code.startsWith("Arrow"))}function rx(i=window){let t=new Set,e=new Map,n={},s=[],r={steer:0,throttle:0,boost:!1},a={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:"keyboard"},o=!0,l=!0,c=!1,h=!0,f=i.document??i.ownerDocument??document,u=f.defaultView??window,m=(b,_)=>{let S=e.get(b);if(S)for(let E of[...S])E(_)},d=(b,_)=>{(o||k2.has(b))&&m(b,_)};function x(b){a.device!==b&&(a.device=b,m("device",b))}let p=b=>{for(let _ of t)if(ix[_]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=!1,m("touchrelease")}function v(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let y=(b,_,S,E)=>{b.addEventListener(_,S,E),s.push(()=>b.removeEventListener(_,S,E))};y(i,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||B2(b))return;let _=ix[b.code],S=U2[b.code];!_&&!S||(o&&b.preventDefault(),!b.repeat&&(x("keyboard"),_?o&&t.add(b.code):d(S)))}),y(i,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(u,"blur",v),y(f,"visibilitychange",()=>{f.hidden&&v()}),y(i,"wheel",b=>{!o||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),d("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(i,"pointerdown",b=>{b.pointerType==="touch"&&x("touch")},{passive:!0}),y(i,"contextmenu",b=>{o&&b.preventDefault()});function w(){let b=kf(),_=null;for(let N of b)if(N&&N.connected&&(!_||N.mapping==="standard")&&(_=N,N.mapping==="standard"))break;if(!_)return null;let S=N=>_.buttons[N]?.value??0;for(let N in sx){let L=S(N)>.5;L&&!n[N]&&!h&&(x("gamepad"),d(sx[N])),n[N]=L}h=!1;let E=O2(_.axes[0]??0),T=S(15)>.5?.22:S(14)>.5?-.22:0,A=S(7),R=S(6),C=Math.abs(_.axes[3]??0)>.25?_.axes[3]:0;return(E||T||A>.05||R>.05)&&x("gamepad"),C&&d("zoom",C*.02),{steer:E||T,throttle:(A>.04?A:0)-(R>.04?R:0),boost:S(5)>.5||S(4)>.5}}return{touch:r,get enabled(){return o},get device(){return a.device},sample(){let b=w();if(!o)return a.throttle=a.steer=a.brake=0,a.boost=!1,a;let _=(p("right")?1:0)-(p("left")?1:0),S=(p("go")?1:0)-(p("back")?1:0),E=l?r:null;return _||p("left")?(a.steer=_,a.analog=!1):b?.steer?(a.steer=b.steer,a.analog=!0):E?.steer?(a.steer=E.steer,a.analog=!0):(a.steer=0,a.analog=a.device!=="keyboard"),a.throttle=z2(S||b?.throttle||E?.throttle||0),a.brake=0,a.boost=p("boost")||!!b?.boost||!!E?.boost,M(a.boost),a},on(b,_){return e.has(b)||e.set(b,new Set),e.get(b).add(_),()=>e.get(b).delete(_)},fire:d,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==o&&(b||v(),o=b,h=!0)},releaseAll:v,dispose(){v();for(let b of s)b();e.clear()}}}function ax(i,t){let e=0,n=null,s=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function a(l,c){let h=[...i().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let f=document.activeElement;if(!h.includes(f)){h[0].focus();return}let u=f.getBoundingClientRect(),m=u.left+u.width/2,d=u.top+u.height/2,x=null,p=1e9;for(let g of h){if(g===f)continue;let v=g.getBoundingClientRect(),M=v.left+v.width/2-m,y=v.top+v.height/2-d,w=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(w<6)continue;let _=w+b*2.4;_<p&&(p=_,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===f.parentElement&&x.click())}function o(l){e=requestAnimationFrame(o);let c=null;for(let d of kf())if(d?.connected){c=d;break}if(!c)return;let h=d=>c.buttons[d]?.pressed,f=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),u=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:f||u?`${f},${u}`:""};if(n){if(m.a&&!n.a){let d=document.activeElement;d&&i().contains(d)?d.click():a(0,0)}(m.b&&!n.b||m.m&&!n.m)&&t(m.m&&!n.m),m.d&&(m.d!==n.d||l>s)&&(s=l+(m.d!==n.d?380:130),Math.abs(f)>Math.abs(u)||!u?a(f,0):a(0,u))}n=m}return{start(){n=null,e||(e=requestAnimationFrame(o))},stop(){cancelAnimationFrame(e),e=0}}}function ox(i,t){let e=gt("style",{id:"fauramin-ui"});e.textContent=Fg,document.getElementById(e.id)||document.head.append(e);let n=gt("div",{class:"fm"});i.append(n);let s=T=>{T&&(n.style.setProperty("--paint",T.color),n.style.setProperty("--paint-dark",T.dark),n.style.setProperty("--paint-ink",Hh(T.color)))},r=$g(t,s),a=jg(t),o=tx(t),l=ex(t),c=nx(t),h={title:r,hud:a,pause:o,complete:l,replay:c};for(let T in h)h[T].el.inert=!0,n.append(h[T].el);let f=gt("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),y()}});r.el.append(f);let u=window.FAURAMIN_VERSIONS_URL;u&&window.top===window&&r.el.append(gt("a",{class:"past",href:u},"Versions"));let m='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',d=null,x=null,p=null,g=v();function v(){return{orbits:[],corners:[],stats:null,track:[]}}function M(T){let A=g.track,R=A[A.length-1];if(!T?.working){R&&A.push(null);return}(!R||Math.hypot(T.x-R.x,T.z-R.z)>1.5)&&A.length<12e3&&A.push({x:T.x,z:T.z})}function y(){let T=!!t.muted;T!==d&&(d=T,f.innerHTML=`${m}${T?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,f.setAttribute("aria-label",T?"Turn sound on":"Turn sound off"),o.sound(T))}let w=ax(()=>h[x].el,T=>{x==="pause"?t.resume():x==="replay"?t.endReplay?.():x==="title"&&T&&r.first.click()}),b=matchMedia("(pointer: coarse)").matches;cn(n,"touching",b),t.input?.on?.("device",T=>cn(n,"touching",T==="touch")),addEventListener("keydown",T=>{T.code==="Enter"&&!T.repeat&&x&&x!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(T.preventDefault(),h[x].first?.click())});let _={el:n,get inset(){return h[x]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return x},get choice(){return r.choice},show(T){if(!h[T])return;let A=x;x=T,T==="hud"&&(A!=="pause"&&(g=v(),a.reset()),s(p?.sim?.implement?.def??r.selected().i)),A==="hud"&&T!=="hud"&&a.releaseTouch(),T==="title"?r.sync():r.stop(),T==="pause"&&o.sync(p),T==="complete"&&l.sync(p,g);for(let R in h){let C=R===T;h[R].el.classList.toggle("show",C),h[R].el.inert=!C}t.input?.setEnabled?.(T==="hud"),T==="hud"?document.activeElement?.blur?.():h[T].first?.focus({preventScroll:!0}),T==="hud"?w.stop():w.start(),y()},frame(T){p=T,y(),x==="hud"?(T.sim?.implement?.def&&E(T.sim.implement.def),M(T.sim?.implement),a.frame(T)):x==="replay"&&c.frame(T)},event(T){T.type==="orbit"&&ir(T)?g.orbits.push(T.quality??0):T.type==="corner"?g.corners.push(T.quality??0):T.type==="complete"&&(g.stats=T.stats?{...T.stats}:null),x==="hud"&&a.event(T)}},S=null;function E(T){T!==S&&(S=T,s(T))}return _}function $h(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var zf=(i,t)=>{let e=i.createBuffer(1,t.length,i.sampleRate);return e.copyToChannel(t,0),e};function Of(i,t){let e=0,n=0;for(let r of i)n+=r;n/=i.length;for(let r=0;r<i.length;r++)i[r]-=n,e+=i[r]*i[r];let s=t/Math.sqrt(e/i.length||1);for(let r=0;r<i.length;r++)i[r]*=s;return i}function lx(i,t,e,n){let s=i.sampleRate,r=$h(n),a=120/t,o=Math.max(4,Math.round(1.7/a)),l=Math.round(o*a*s),c=new Float32Array(l),h=Math.round(.11*s),f=[];for(let x=0;x<6;x++){let p=new Float32Array(h),g=1+(r()-.5)*.07,v=r()*.3,M=0,y=0,w=0;for(let b=0;b<h;b++){let _=b/s,S=1-Math.exp(-_/.0012),E=0;E+=.5*Math.exp(-_/.026)*Math.sin(6.2832*58*g*_+v),E+=(.6+.2*e)*Math.exp(-_/.017)*Math.sin(6.2832*104*g*_),E+=(.75+.5*e)*Math.exp(-_/.0105)*Math.sin(6.2832*193*g*_),E+=(.5+.75*e)*Math.exp(-_/.0075)*Math.sin(6.2832*371*g*_+1),E+=(.16+.5*e)*Math.exp(-_/.0048)*Math.sin(6.2832*720*g*_);let T=r()*2-1;M+=.32*(T-M);let A=2*Math.sin(3.1416*1900/s);y+=A*w,w+=A*(T-y-.35*w),E+=(.5-.1*e)*Math.exp(-_/.0034)*w*.9+(.06+.22*e)*Math.exp(-_/.02)*M,p[b]=E*S}f.push(p)}let u=[1,.9,1.06,.86,1.03,.95],m=o*6,d=l/m;for(let x=0;x<m;x++){let p=u[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*d+(r()-.5)*d*.03+(x%6-2.5)*d*.008),v=f[x*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=v[M]*p}}return zf(i,Of(c,.2))}function Yh(i,t,e,n){let s=Math.round(t*i.sampleRate),r=Math.round(.12*i.sampleRate),a=$h(n),o=new Float32Array(s+r),l=0,c=0,h=0;for(let u=0;u<s+r;u++){let m=a()*2-1;e==="white"?o[u]=m:e==="brown"?(l=l*.996+m*.06,o[u]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,o[u]=l+c+h+m*.1848)}let f=o.slice(0,s);for(let u=0;u<r;u++){let m=u/r;f[u]=o[u]*Math.sqrt(m)+o[s+u]*Math.sqrt(1-m)}return zf(i,Of(f,.2))}function cx(i,t,e){let n=i.sampleRate,s=Math.round(t*n),r=$h(e),a=new Float32Array(s);for(let o=0;o<t*330;o++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,f=(l?1.5:.75)*r()**1.6,u=Math.floor(r()*s),m=Math.round(h*6*n),d=r();for(let x=0;x<m;x++){let p=x/n;a[(u+x)%s]+=f*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-d*.6)+(r()*2-1)*d)}}return zf(i,Of(a,.2))}function hx(i){let t=i.sampleRate,e=Math.round(1.5*t),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=$h(91+s),a=n.getChannelData(s),o=0;for(let l=0;l<e;l++){let c=l/t;o+=(.34-.2*(c/1.5))*(r()*2-1-o),a[l]=c<.012?0:o*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])a[Math.round((l+s*.004)*t)]+=.22}return n}var H2=750,V2=2150,ys=[800,1300,2e3],_n=(i,t=0,e=1)=>i<t?t:i>e?e:i,G2=(i,t,e)=>i+(t-i)*e,W2=[0,2,4,7,9],Pi=i=>293.66*2**((W2[(i%5+5)%5]+12*Math.floor(i/5))/12);function ux(i={}){let t=i.ctx??null,e=null,n=!1,s=!1,r=0,a=0,o=0,l=.5,c=0,h=0,f=0,u=0,m=0,d=-1,x=new WeakMap;function p(P,D,k=.06){let O=x.get(P);O!==void 0&&Math.abs(O-D)<Math.max(1e-4,Math.abs(D)*.004)||(x.set(P,D),P.setTargetAtTime(D,t.currentTime,k))}let g=(P,D)=>{let k=t.createGain();return k.gain.value=P,D&&k.connect(D),k},v=(P,D,k,O,W)=>{let q=t.createBiquadFilter();return q.type=P,q.frequency.value=D,q.Q.value=k,W!=null&&(q.gain.value=W),O&&q.connect(O),q},M=(P,D,k=0)=>{let O=t.createBufferSource();return O.buffer=P,O.loop=!0,O.connect(D),O.start(0,k),O};function y(){let P=t.createWaveShaper(),D=new Float32Array(1025);for(let st=0;st<=1024;st++){let it=st/512-1,wt=Math.abs(it);D[st]=Math.sign(it)*(wt<.7?wt:.7+.22*Math.tanh((wt-.7)/.22))}P.curve=D,P.connect(t.destination);let k=t.createDynamicsCompressor();k.threshold.value=-12,k.knee.value=9,k.ratio.value=10,k.attack.value=.004,k.release.value=.22,k.connect(P);let O=v("highpass",42,.7,k),W=g(0,O),q=t.createConvolver();q.normalize=!1,q.buffer=hx(t),q.connect(g(.16,W));let X=g(0,W),H=g(1,W),Y=g(1,W),rt=g(.62,W),dt=g(.42,W),ct=g(1,W);rt.connect(g(.35,q)),dt.connect(g(.9,q)),X.connect(g(.12,q));let vt=v("lowpass",900,.5,X),Pt=v("peaking",260,.9,vt,4),ht=v("lowshelf",110,.7,Pt,0),xt=[];ys.forEach((st,it)=>{for(let wt of[0,1]){let Ut=g(0,ht);xt.push({r:st,i:it,L:wt,g:Ut,s:M(lx(t,st,wt?.95:.12,11+it*7+wt*3),Ut,it*.13)})}});let It=Yh(t,2.3,"white",5),Tt=Yh(t,3.7,"pink",6),zt=Yh(t,4.3,"brown",7),Dt=cx(t,3.1,8),Vt=g(0,X),qt=t.createOscillator();qt.type="sine",qt.connect(Vt),qt.start();let j=v("bandpass",2400,9,g(1.4,Vt));M(It,j);let bt=g(0,X),at=v("bandpass",700,.8,bt);M(Tt,at,1.1);let _t=g(0,H),pt=v("lowpass",130,.8,_t);M(zt,pt);let B=g(0,H),$=v("lowpass",1500,.4,v("highpass",170,.4,B)),et=M(Dt,$),Q=g(0,H),tt=v("bandpass",620,.7,Q);M(Tt,tt,.6);let Et=g(0,H),St=v("bandpass",4300,.6,Et);M(It,St,.9);let At=g(0,Y),z=v("bandpass",520,1.3,At),I=[1,2.004,3.01].map((st,it)=>{let wt=t.createOscillator();return wt.type=it?"triangle":"sawtooth",wt.frequency.value=220*st,wt.connect(g([.5,.45,.2][it],z)),wt.start(),{o:wt,m:st}}),Z=g(0,Y),nt=v("bandpass",2900,1.2,Z);M(It,nt,1.4);let lt=g(0,ct),yt=v("lowpass",420,.3,v("highpass",90,.4,lt));M(Tt,yt,2);let Mt=g(0,ct);M(Tt,v("bandpass",2600,.5,Mt),.3),e={master:W,engine:X,tone:vt,chest:ht,layers:xt,whG:Vt,whistle:qt,whB:j,intakeG:bt,intake:at,rumG:_t,rum:pt,tearG:B,tear:$,crumb:et,ripG:Q,rip:tt,strawG:Et,pumpG:At,pumpF:z,pump:I,hissG:Z,windG:lt,wind:yt,leafG:Mt,fx:rt,bells:dt,amb:ct,white:It,pink:Tt},W.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),o=t.currentTime+1.5}let w=(P,D,k,O,W)=>{P.gain.setValueAtTime(1e-4,D),P.gain.linearRampToValueAtTime(O,D+k),P.gain.exponentialRampToValueAtTime(1e-4,D+k+W)};function b(P,D,k,O,W,{type:q="sine",to:X,a:H=.002,glide:Y=W}={}){let rt=t.createOscillator(),dt=g(0,P);rt.type=q,rt.frequency.setValueAtTime(k,D),X&&rt.frequency.exponentialRampToValueAtTime(X,D+Y),w(dt,D,H,O,W),rt.connect(dt),rt.start(D),rt.stop(D+H+W+.05)}function _(P,D,k,O,W,q,X,{to:H,a:Y=.001,src:rt=e.white}={}){let dt=t.createBufferSource(),ct=g(0,P),vt=v(k,O,W,ct);dt.buffer=rt,dt.loop=!0,H&&(vt.frequency.setValueAtTime(O,D),vt.frequency.exponentialRampToValueAtTime(H,D+X)),w(ct,D,Y,q,X),dt.connect(vt),dt.start(D,Math.random()*1.5),dt.stop(D+Y+X+.05)}let S=(P,D,k=1)=>[187,331,524,811,1290,2070].forEach((O,W)=>b(e.fx,P,O*k*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][W],[.5,.42,.3,.22,.15,.09][W]));function E(P,D=1){b(e.fx,P,128,.85*D,.24,{to:44,glide:.12}),_(e.fx,P,"lowpass",1100,.7,.5*D,.07),S(P,D),_(e.fx,P+.075,"bandpass",1500,2,.13*D,.05),S(P+.082,D*.3,1.13),_(e.fx,P+.15,"bandpass",1900,3,.06*D,.04)}function T(P){b(e.fx,P,86,.95,.3,{to:36,glide:.16}),_(e.fx,P,"lowpass",340,.6,.75,.16,{src:e.pink}),_(e.fx,P+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),S(P,.16,.8)}function A(P,D,k=1,O=.7){b(e.bells,P,D,.34*k,O),b(e.bells,P,D*2.001,.07*k,O*1.5,{a:.006}),b(e.bells,P,D*3.93,.1*k,O*.28),b(e.bells,P,D*9.2,.03*k,.05),_(e.bells,P,"bandpass",1300,1.5,.12*k,.018)}function R(P){let D=2+Math.floor(Math.random()*4),k=2500+Math.random()*1900,O=Math.random()>.5,W=.006+Math.random()*.009,q=t.createStereoPanner();q.pan.value=Math.random()*1.6-.8,q.connect(e.amb),C(q,D*.2+1);for(let X=0;X<D;X++)b(q,P+X*(.09+Math.random()*.05),k*(1+.05*X),W,.06+Math.random()*.05,{to:k*(O?1.28:.78),a:.012})}let C=(P,D)=>{i.ctx||setTimeout(()=>P.disconnect(),D*1e3)};function N(P,D){let k=t.currentTime,O=Wh(D),W=P.type;if(W==="line"&&(r=P.streak??(O>=2?r+1:0)),W==="line"||W==="orbit"&&!ir(P)){if(W==="line"&&Gh(r)){[0,2,4].forEach((H,Y)=>A(k+Y*.085,Pi(H+2),.75)),A(k+.27,Pi(7),.5,1.3);return}O>=2&&k-d>.9&&(d=k,A(k,Pi(a++%5),O===3?.26:.17,.4));return}if(!O)return;let q=Math.min(4,Math.floor(r/5)),X=O===3?1:.5;A(k,Pi(q),X),O>=2&&A(k+.085,Pi(q+2),X),W==="orbit"&&O>=2&&A(k+.18,Pi(q+4),X,1),O===3&&A(k+(W==="corner"?.17:.3),Pi(q+5),.5,1.3)}function L(P){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,k],O)=>A(P+D,Pi(k),O===6?1.05:.85,O===6?2:.8));for(let[D,k]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,P+D,k,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let F={get context(){return t},unlock(){if(!t){let P=globalThis.AudioContext??globalThis.webkitAudioContext;if(!P)return;try{t=new P({latencyHint:"interactive"})}catch{return}}e||y(),!s&&t.state==="suspended"&&t.resume&&!i.ctx&&t.resume().catch(()=>{})},frame(P){if(!e||s)return;let D=t.currentTime,k=_n(D-m,0,.1);if(k<.012)return;m=D;let O=P.mode==="title"||P.mode==="complete",W=P.mode==="complete",q=W?0:Math.abs(P.v||0),X=_n(((P.timeScale||1)-1)/3),H=P.working&&!W&&q>.15,Y=(Dt,Vt,qt)=>Dt+(Vt-Dt)*(1-Math.exp(-k/qt));f=Y(f,W?0:_n(P.rpm||0),.07),h=Y(h,W?0:_n(P.load||0,0,1.4),.1),c=Y(c,_n(f*(.35+.75*h)),h>c?.55:.3),u=Y(u,P.unfolding&&!W?1:0,P.unfolding?.12:.06);let rt=G2(H2,V2,f)*(1+.04*X),dt=_n(h),ct=rt<=ys[1]?_n((rt-ys[0])/(ys[1]-ys[0])):1+_n((rt-ys[1])/(ys[2]-ys[1]));for(let Dt of e.layers){let Vt=_n(1-Math.abs(ct-Dt.i)),qt=Math.sin(Vt*1.5708)*(Dt.L?Math.sin(dt*1.5708):Math.cos(dt*1.5708));p(Dt.g.gain,qt,.05),p(Dt.s.playbackRate,rt/Dt.r,.04)}let vt=_n(h-.55,0,.6)*_n(1.15-f);p(e.engine.gain,(O?.4:1)*(.17+.12*f+.13*dt+.03*X)),p(e.tone.frequency,900+700*f+1900*dt+600*X),p(e.chest.gain,8*vt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*f),p(e.intakeG.gain,.05+.16*f*(.4+.6*dt));let Pt=_n(q/9.5,0,1.3),ht=Math.sqrt(_n((P.width||10)/16,.2,1.5)),xt=H?Pt**.7*ht:0,It=1+.45*X,Tt=O?.45:1;p(e.rumG.gain,Tt*((H?.42*xt:.12*Pt)*It),.09),p(e.rum.frequency,95+70*Pt+40*X),p(e.tearG.gain,Tt*.76*xt*It,.05),p(e.tear.frequency,900+1500*Pt+1600*X),p(e.crumb.playbackRate,.72+.36*Math.min(1,Pt)+.14*X),p(e.ripG.gain,Tt*.36*xt*It,.06),p(e.rip.frequency,420+330*Pt+220*X),p(e.strawG.gain,Tt*(.05*xt+.012*Pt)*(1+X),.06);let zt=205+120*f+46*u;for(let Dt of e.pump)p(Dt.o.frequency,zt*Dt.m,.09);p(e.pumpF.frequency,zt*2.3,.09),p(e.pumpG.gain,Tt*.26*u,.04),p(e.hissG.gain,Tt*.06*u,.04),l+=(Math.random()-.5)*k*.9+(.5-l)*k*.25,l=_n(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*X+.3*Pt),.3),p(e.wind.frequency,260+330*l+420*X,.3),p(e.leafG.gain,.012+.02*l*l,.4),D>o&&(o=D+1.8+Math.random()*5.5,X<.3&&R(D+.02))},event(P){if(!e||s||!P)return;let D=t.currentTime,k=_n(P.quality??0);switch(P.type){case"unfold-start":_(e.fx,D,"bandpass",2300,2,.3,.03),S(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":_(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),S(D+.36,.12,.9);break;case"soil-enter":_(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":_(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":N(P,k);break;case"bump":{r=0;let O=_n((P.speed??2)/5,.2,1);E(D,.55*O),_(e.fx,D+.02,"bandpass",2700,9,.9*O,.42,{to:1250,a:.03}),_(e.fx,D+.05,"bandpass",3900,14,.6*O,.3,{to:2300,a:.04});break}case"flip":_(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":A(D,Pi(0),.8,1),A(D+.14,Pi(3),.8,1.2);break;case"complete":L(D+.25);break}},setMuted(P){n=!!P,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){s=!0,t&&!i.ctx&&t.suspend().catch(()=>{})},resume(){s=!1,e&&t&&!i.ctx&&t.resume().catch(()=>{})},dispose(){t&&!i.ctx&&t.close().catch(()=>{}),t=e=null}};if(!i.ctx&&typeof addEventListener=="function"){let P=()=>{if(F.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,P,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,P,!0)}return F}var Fo=Math.PI/180;function X2({vfov:i,horizon:t,line:e,frac:n,aspect:s}){let r=Math.tan(i*Fo/2),a=Math.atan((.5-t)*2*r),o=16/(n*2*r*s),l=Math.atan((e-.5)*2*r),c=o/Math.cos(l);return{up:c*Math.sin(a+l),back:c*Math.cos(a+l)+2.4,pitch:a/Fo,fov:i}}var bs=(i,t,e)=>i+(t-i)*e;function q2(i){let t=Math.min(1,Math.max(0,(i-.6)/.9));return X2({vfov:bs(110,84,t),horizon:bs(.2,.17,t),line:.53,frac:bs(.405,.215,t),aspect:i})}var No=[{id:"clip",lag:.055,rig:q2},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],ia={w:11,zeta:.5,kick:9,max:9},qi=(i,t,e,n)=>e<=0?t:t+(i-t)*Math.exp(-n/e),Bf=i=>Math.atan2(Math.sin(i),Math.cos(i)),Zh=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.dip=0,this.dipV=0,this.dodge=new kt,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0,this.reveal=0,this.revealT=0,this.revealGoal=null,this.revealYaw=0,this.bounds=null,this.revealPos=new V,this.revealQ=new Ve,this.e=new on(0,0,0,"YXZ")}cycle(){return this.mode=(this.mode+1)%No.length,No[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=No[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}setField(t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let[a,o]of t)e=Math.min(e,a),n=Math.max(n,a),s=Math.min(s,o),r=Math.max(r,o);this.bounds={x:(e+n)/2,z:(s+r)/2,hx:(n-e)/2,hz:(r-s)/2},this.reveal=this.revealT=0}startReveal(){this.revealT||(this.revealT=1,this.revealGoal=null)}endReveal(t){this.revealT=0,t&&(this.reveal=0)}thump(t){this.dipV=Math.max(-ia.max,this.dipV-t*ia.kick)}update(t,e,{boost:n=0,aspect:s=1,reduced:r=!1,visible:a=1}={}){this.t+=e;let o=this.camera,l=No[this.mode].lag;this.aspect=s;let c=No[this.mode].rig(s);this.back=qi(this.back,c.back,.25,e),this.up=qi(this.up,c.up,.25,e),this.fov=qi(this.fov,c.fov,.25,e),this.pitch=qi(this.pitch,c.pitch,.25,e),this.zoom=qi(this.zoom,this.zoomT,.12,e),this.kick=qi(this.kick,n,.3,e),this.yaw=this.yaw+Bf(t.yaw-this.yaw)*(1-Math.exp(-e/(l/(1+n*3)))),this.cine=qi(this.cine,this.cineT,.9,e);let h=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),f=bs(this.back*this.zoom,19,this.cine),u=bs(this.up*this.zoom,7,this.cine),m=t.x+Math.sin(h)*f,d=t.z+Math.cos(h)*f,x=0,p=0;for(let w of this.obstacles){let b=m-w.x,_=d-w.z,S=Math.hypot(b,_)||.001,E=5;if(S<E){let T=(1-S/E)**2*E,A=Math.cos(h),R=-Math.sin(h),C=b*A+_*R>=0?1:-1;x+=A*C*T,p+=R*C*T}}this.dodge.x=qi(this.dodge.x,x,.12,e),this.dodge.y=qi(this.dodge.y,p,.12,e),m+=this.dodge.x,d+=this.dodge.y;for(let w=Math.min(e,.1);w>1e-6;w-=1/120){let b=Math.min(w,.008333333333333333);this.dipV+=(-ia.w*ia.w*this.dip-2*ia.zeta*ia.w*this.dipV)*b,this.dip+=this.dipV*b}let g=r?0:this.dip*(1-this.cine);o.position.set(m,u+g*u/17,d);let v=(bs(this.pitch,13,this.cine)-g*.9)*Fo;o.rotation.set(-v,h,0,"YXZ");let M=bs(this.fov,s>1?58:74,this.cine)+this.kick*3;this.reveal=this.revealT?Math.min(1,this.reveal+e/(r?.01:3.6)):Math.max(0,this.reveal-e/.9);let y=M;if(this.reveal>0&&this.bounds){let w=this.bounds,b=this.reveal*this.reveal*this.reveal*(this.reveal*(6*this.reveal-15)+10),_=50*Fo,S=50,E=Math.tan(S*Fo/2),T=(P,D)=>Math.max(P/(E*s)+D*Math.cos(_),D*Math.sin(_)/(E*a)+D*Math.cos(_)*.35)*1.05+6;if(this.revealGoal===null){let P=1e9;for(let D=-2;D<2;D++){let k=D*Math.PI/2+.2,O=Math.abs(D%2)===1,W=(O?T(w.hz,w.hx):T(w.hx,w.hz))+Math.abs(Bf(k-this.yaw))*6;W<P&&(P=W,this.revealGoal=k)}}r||(this.revealGoal+=e*.02),this.revealYaw=this.yaw+Bf(this.revealGoal-this.yaw);let A=this.revealYaw,R=Math.sin(A),C=Math.cos(A),N=Math.abs(C)*w.hx+Math.abs(R)*w.hz,L=Math.abs(R)*w.hx+Math.abs(C)*w.hz,F=T(N,L);this.revealPos.set(w.x+R*F*Math.cos(_),F*Math.sin(_),w.z+C*F*Math.cos(_)),this.revealQ.setFromEuler(this.e.set(-_,A,0)),o.position.lerp(this.revealPos,b),o.quaternion.slerp(this.revealQ,b),y=bs(M,S,b)}(Math.abs(o.fov-y)>.001||o.aspect!==s)&&(o.fov=y,o.aspect=s,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var di=1/120,Hf=4,$2=24,Ms=new URLSearchParams(location.search),Kh=(i,t)=>i.find(e=>e.id===t)??i[0],ws={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin."+i,JSON.stringify(t))}catch{}}},Ss=(i,t,e)=>i+(t-i)*e,dx=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function Y2(){let i=document.getElementById("view"),t;try{t=new qc({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new wn(62,1,.5,6e3),s=new Zh(n),r=rx(window),a=ux(),o=Ms.get("quality")??ws.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=ws.get("muted",!1),c=ws.get("assist","soft"),h={fieldId:Ms.get("field")??ws.get("field","windrow"),tractorId:Ms.get("tractor")??"verdant",implementId:Ms.get("implement")??"talon16"},f,u,m,d,x,p,g,v,M=null,y=null,w="title",b=0,_=0,S=1,E=!1,T=60,A=1,R=0,C=!1,N=null,L=0,F=0,P=new V,D={x:0,z:0,yaw:0,v:0};function k(){for(let $ of[m,u,p,g,d,x])$?.dispose?.()}function O(){k();let $=Kh(Zc,h.fieldId),et=Kh(Ad,h.tractorId),Q=Kh(Rd,h.implementId);v=new _o({fieldDef:$,tractorDef:et,implementDef:Q}),v.assist.mode=c,f=new Ds,u=pg({renderer:t,scene:f,fieldDef:$,quality:o}),m=Xm({renderer:t,scene:f,fieldSim:v.field,fieldDef:$,quality:o}),d=Dg({scene:f,quality:o}),x=Ng({scene:f,quality:o}),p=yf(et),g=Ef(Q,et),f.add(p.group,g.group),s.obstacles=$.obstacles,s.setField($.polygon),y=null,b=0,q()}function W(){return y??v}function q(){let $=W().vehicle;s.snap({x:$.x,z:$.z,yaw:$.yaw})}function X($){w=$,s.cineT=$==="title"?1:0,Y.show($==="play"?"hud":$),r.setTouch?.($==="play"),$==="pause"?a.suspend():a.resume()}let H={tractors:Ad,implements:Rd,fields:Zc,input:r,choice:h,get quality(){return o},get muted(){return l},get assist(){return c},preview($){h={...h,...$},H.choice=h,O(),M=mh(v),s.cine=1},start($={}){h={...h,...$},H.choice=h,ws.set("field",h.fieldId),a.unlock(),O(),M=Ms.has("auto")?mh(v):null,E=!1,S=1,X("play"),s.cine=e?0:.7,i.focus?.()},resume(){w==="pause"&&X("play")},pause(){w==="play"&&X("pause")},restart(){H.start()},menu(){E=!1,H.preview({}),X("title")},setAssist($){c=$,ws.set("assist",$),v.assist.mode=$},setQuality($){o=$,ws.set("quality",$)},setMuted($){l=$,ws.set("muted",$),a.setMuted($)},replay(){s.endReveal(!0),y=v.makeReplay(),m.reset(),d.reset(),b=0,q(),X("replay")},endReplay(){rt()}},Y=ox(document.getElementById("ui"),H);a.setMuted(l);function rt(){if(y){for(;!y.finished;)y.step(di),y.strokes.length>2e3&&dt(y,!0);dt(y,!0),m.syncFromSim?.(),y=null,s.startReveal(),X("complete")}}function dt($,et){if($.strokes.length){if(et)m.paintMany($.strokes,{dry:!0});else for(let Q of $.strokes)m.paint(Q);$.strokes.length=0}}let ct=()=>w==="play";r.on("fold",()=>ct()&&v.implement.toggleFold()),r.on("lower",()=>ct()&&v.implement.toggleLower()),r.on("cruise",()=>{ct()&&(E=!E)}),r.on("camera",()=>{(w==="play"||w==="replay")&&s.cycle()}),r.on("assist",()=>{ct()&&H.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{ct()&&(v.vehicle.reset(v.field.def?.start??Kh(Zc,h.fieldId).start),v.implement.reset(v.vehicle),q())}),r.on("pause",()=>{w==="play"?H.pause():w==="pause"?H.resume():w==="replay"&&rt()}),r.on("mute",()=>H.setMuted(!l)),r.on("zoom",$=>{(w==="play"||w==="replay")&&s.addZoom($)}),addEventListener("blur",()=>{w==="play"&&!C&&H.pause()});let vt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function Pt($){if(N)return Object.assign(vt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},N);if(M&&!y)return Object.assign(vt,{boost:!1,brake:0,analog:!0},M.controls($));let et=r.sample();return Object.assign(vt,et),E&&(et.throttle<-.1||et.brake>.1?E=!1:vt.throttle=1),vt}function ht($){let et=W(),Q=1;w==="replay"?Q=Math.max(6,v.time/$2):M?Q=w==="play"?Number(Ms.get("speed")??1):1:w==="play"&&(Q=Pt(0).boost?Hf:1),S=Ss(S,Q,1-Math.exp(-$/.18)),b+=$*S;let tt=Math.min(Math.floor(b/di),w==="replay"?2400:240);for(b-=tt*di,b>di*4&&(b=0);tt-- >0&&!et.finished;)y?y.step(di):(M&&Pt(di),v.step(vt,di));dt(et);for(let Et of et.events)qt(Et,et);et.events.length=0,y?.finished&&(s.revealT?s.reveal>=1&&rt():(dt(y,!0),m.syncFromSim?.(),s.startReveal()))}function xt($,et,Q){if($.type==="lower")s.thump(.55*Q),p.jolt(.95*Q,.42*Q);else if($.type==="lift")s.thump(-.12*Q),p.jolt(-.3*Q,-.25*Q);else if($.type==="wing-down"){let tt=$.section[0]==="R"?1:-1,Et=Q*Math.min(1.2,.5+($.speed??1)*.25);s.thump(.4*Et),p.jolt(.35*Et,0,tt*.3*Et),g.jolt(tt*.5*Et,.5*Et)}}function It($,et){let Q=et.implement,tt=Q.flatSegments(),Et=Math.cos(Q.yaw),St=-Math.sin(Q.yaw),At=($.x-Q.x)*Et+($.z-Q.z)*St>=0?1:-1,z=At>0?tt[tt.length-1].b:tt[0].a,I={yaw:Q.yaw,tipX:Q.x+Et*z,tipZ:Q.z+St*z,side:At,quality:$.quality};if($.type==="orbit")return I.radius=v.fieldDef.obstacles[$.pole].keepR,I;let Z=v.fieldDef.polygon,nt=Z.findIndex(([lt,yt])=>Math.hypot(lt-$.x,yt-$.z)<.1);return nt<0||(I.edges=[Z[(nt+1)%Z.length],Z[(nt+Z.length-1)%Z.length]].map(([lt,yt])=>{let Mt=Math.hypot(lt-$.x,yt-$.z);return[(lt-$.x)/Mt,(yt-$.z)/Mt]})),I}let Tt=1,zt=0,Dt=0;function Vt($){let et=$.score.stats,Q=et.area-zt,tt=et.overlapArea-Dt;return zt=et.area,Dt=et.overlapArea,Q<0||tt<0?Tt=1:Q+tt>0&&(Tt=Ss(Tt,Q/(Q+tt),.3)),Tt}function qt($,et){if(w==="title")return;y||(Y.event($),a.event($));let Q=et.implement,tt=Math.min(1.25,.55+Q.def.width/32);if(y||xt($,Q,tt),$.type==="lower")d.burst("drop",Q.x,Q.z,{yaw:Q.yaw,width:Q.def.width});else if($.type==="lift")d.burst("lift",Q.x,Q.z);else if($.type==="wing-down"){let Et=Q.def.sections.find(St=>St.id===$.section);Et&&d.burst("shake",Q.x,Q.z,{yaw:Q.yaw,a:Et.a,b:Et.b})}else $.type==="bump"?s.thump(Math.min(1,$.speed/6)):($.type==="corner"||$.type==="orbit")&&$.quality>.85?d.burst("perfect",$.x,$.z,It($,et)):$.type==="complete"&&!y&&(m.syncFromSim?.(),d.burst("complete",et.vehicle.x,et.vehicle.z,{polygon:v.fieldDef.polygon}),m.setHighlight?.(null),setTimeout(()=>{w==="play"&&s.startReveal()},C?0:900),setTimeout(()=>{w==="play"&&X("complete")},C?0:6400))}function j($){_+=$,w!=="pause"&&w!=="complete"&&ht($);let et=W(),Q=et.vehicle,tt=et.implement,Et=Math.min(1,b/di),St=Q.prev??Q,At=tt.prev??tt;D.x=Ss(St.x,Q.x,Et),D.z=Ss(St.z,Q.z,Et),D.yaw=dx(St.yaw,Q.yaw,Et),D.v=Q.v,p.group.position.set(D.x,0,D.z),p.group.rotation.y=D.yaw;let z=Ss(At.x,tt.x,Et),I=Ss(At.z,tt.z,Et),Z=dx(At.yaw,tt.yaw,Et);g.group.position.set(z,0,I),g.group.rotation.y=Z;let nt=w==="pause"?0:$*S;p.update(Q,nt),g.update(tt,Q,nt),s.update(D,$,{boost:Math.min(1,(S-1)/(Hf-1)),aspect:n.aspect0??1,reduced:e,visible:1-F/innerHeight}),F=Ss(F,Y.inset??0,1-Math.exp(-$/.2)),F>1?n.setViewOffset(innerWidth,innerHeight,0,F/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),d.pose(z,I,Z,Q.v,Q.load,tt),tt.working&&d.emitSoil(z,I,Z,tt.def?.width??10,Q.v,tt.segments(),Vt(et)),p.exhaustPoint&&(p.exhaustPoint(P),d.emitExhaust(P.x,P.y,P.z,Q.load,Q.power));let lt={dt:nt,time:_,camera:n,focus:D};u.update(lt),lt.time=et.time,m.update(lt),d.update(nt,n),x.update({dt:$,sim:et,visible:w==="play"&&!y&&!M&&S<1.5}),v.field.progress>.9&&!y&&w==="play"&&(L&31)===0&&m.setHighlight?.(v.field.remainingPatches()),Y.frame({sim:et,speedKmh:Math.abs(Q.v)*3.6,timeScale:S,paused:w==="pause",assist:c,cruise:E,fps:T,mode:w}),a.frame({rpm:Q.rpm,load:Q.load,v:Q.v,working:tt.working,width:tt.def?.width??10,unfolding:Object.values(tt.wings).some(yt=>yt.t>.001&&yt.t<.999),timeScale:w==="replay"?Math.min(S,Hf):S,mode:w}),t.render(f,n),L++}function bt(){let $=innerWidth,et=innerHeight;n.aspect0=$/et,A=Math.min(devicePixelRatio||1,o==="low"?1.25:2)*at,t.setPixelRatio(A),t.setSize($,et,!1)}let at=1;function _t($){T=Ss(T,1/Math.max($,.001),.05),R=T<45?R+$:0,R>2.5&&at>.55&&(at*=.82,R=0,bt())}addEventListener("resize",bt),H.preview({}),X("title"),bt(),(Ms.has("play")||Ms.has("auto"))&&H.start();let pt=performance.now();function B($){if(requestAnimationFrame(B),C)return;let et=Math.min(.05,($-pt)/1e3);pt=$,!document.hidden&&(_t(et),j(et))}requestAnimationFrame(B),window.__game={api:H,rig:s,renderer:t,get fx(){return d},get sim(){return v},get mode(){return w},get surface(){return m},get guide(){return x},get fps(){return T},get timeScale(){return S},get replaying(){return y},manual($){C=$,pt=performance.now()},frame:j,setForced($){N=$},setPilot($){M=$?mh(v):null},run($,et=1/60){for(let Q=0;Q<$;Q+=et)j(et)},fastForward($){for(let et=0;et<$/di&&!v.finished;et++)Pt(di),v.step(vt,di),(et&4095)===0&&dt(v,!0);dt(v,!0);for(let et of v.events)qt(et,v);v.events.length=0,q()}}}Y2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
