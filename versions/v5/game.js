(()=>{var $0=0,Gu=1,Y0=2;var Bs=1,Z0=2,Nr=3,rs=0,ln=1,ve=2,Oi=0,Fr=1,Wu=2,Xu=3,qu=4,ec=5;var Bi=100,K0=101,J0=102,j0=103,Q0=104,tp=200,ep=201,np=202,ip=203,$u=204,Yu=205,Qo=206,ta=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,vl=0,_l=1,_r=2,yr=3,yl=4,bl=5,Ml=6,wl=7,nc=0,up=1,dp=2,Mi=0,Zu=1,Ku=2,Ju=3,ea=4,ju=5,Qu=6,td=7,Lu="attached",fp="detached",ed=300,Hi=301,os=302,na=303,ia=304,Qi=1e3,mn=1001,Sl=1002,Ee=1003,ic=1004;var nd=1005;var Le=1006,pp=1007;var Cn=1008;var Ge=1009,id=1010,sd=1011,kr=1012,sc=1013,oi=1014,Pn=1015,Bn=1016,rc=1017,oc=1018,Hs=1020,rd=35902,od=35899,ad=1021,ld=1022,Qe=1023,xi=1026,wi=1027,as=1028,ac=1029,ls=1030,lc=1031;var cc=1033,sa=33776,ra=33777,oa=33778,aa=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,vc=37489,la=37490,_c=37491,yc=37808,bc=37809,Mc=37810,wc=37811,Sc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Fc=36494,kc=36495,Uc=36283,zc=36284,ca=36285,Oc=36286;var _o=2300,El=2301,gl=2302,Du=2303,Nu=2400,Fu=2401,ku=2402;var mp=3200,cd=3201;var ha=0,gp=1,In="",wn="srgb",yo="srgb-linear",bo="linear",we="srgb";var xl=7680;var xp=519,vp=512,_p=513,yp=514,hd=515,bp=516,Mp=517,ud=518,dd=519,fd=35044,ai=35048;var Ur="300 es",Xn=2e3,br=2001;function wx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sx.Float16Array=Float16Array);function Ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=Mo("canvas");return i.style.display="block",i}var n0={},Mr=null;function wo(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function Sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Sp(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Sp(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in n0||(n0[t]=!0,se(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[vl]:vl,[_r]:Ml,[yl]:yl,[yr]:bl,[_l]:_l,[Ml]:_r,[wl]:wl,[bl]:yr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,Tl=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Tx(i,t){return(i%t+t)%t}function iu(i,t,e){return(1-e)*i+e*t}function Bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],u=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==m||h!==u){let p=l*f+c*m+h*u+d*x;p<0&&(f=-f,m=-m,u=-u,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+f*a,c=c*g+m*a,h=h*g+u*a,d=d*g+x*a}else{l=l*g+f*a,c=c*g+m*a,h=h*g+u*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],u=r[o+3];return t[e]=a*u+h*d+l*m-c*f,t[e+1]=l*u+h*f+c*d-a*m,t[e+2]=c*u+h*m+a*f-l*d,t[e+3]=h*u-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d-f*m*u;break;case"YXZ":this._x=f*h*d+c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d+f*m*u;break;case"ZXY":this._x=f*h*d-c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d-f*m*u;break;case"ZYX":this._x=f*h*d-c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d+f*m*u;break;case"YZX":this._x=f*h*d+c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d-f*m*u;break;case"XZY":this._x=f*h*d-c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d+f*m*u;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new X,i0=new Ve,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],u=n[8],x=s[0],p=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*p+a*M+l*b,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+d*w,r[4]=c*p+h*M+d*b,r[7]=c*g+h*y+d*_,r[2]=f*x+m*v+u*w,r[5]=f*p+m*M+u*b,r[8]=f*g+m*y+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,u=e*d+n*f+s*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new ae,s0=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var xe=Ax();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Mo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Cx=0,au=new X,Rn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mn,s=mn,r=Le,o=Cn,a=Qe,l=Ge,c=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Vi(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=ed;Rn.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],u=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(u-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(u+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,w=(g+1)/2,b=(h+f)/4,_=(d+x)/4,S=(u+p)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-u)*(p-u)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-u)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},So=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,m,u,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,m,u,x,p)}set(t,e,n,s,r,o,a,l,c,h,d,f,m,u,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=m,g[7]=u,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,u=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+u*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=u+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*d,u=c*h,x=c*d;e[0]=f+x*a,e[4]=u*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-u,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*d,u=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=u+m*a,e[1]=m+u*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*d,u=a*h,x=a*d;e[0]=l*h,e[4]=u*c-m,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=m*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,u=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=u*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+u,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,m=o*c,u=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=m*d-u,e[2]=u*d-m,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Px,t,Ix)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Zi.crossVectors(n,Fn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Zi.crossVectors(n,Fn)),Zi.normalize(),Oa.crossVectors(Fn,Zi),s[0]=Zi.x,s[4]=Oa.x,s[8]=Fn.x,s[1]=Zi.y,s[5]=Oa.y,s[9]=Fn.y,s[2]=Zi.z,s[6]=Oa.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],u=n[2],x=n[6],p=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=s[0],_=s[4],S=s[8],T=s[12],E=s[1],A=s[5],P=s[9],R=s[13],F=s[2],I=s[6],D=s[10],C=s[14],N=s[3],U=s[7],W=s[11],H=s[15];return r[0]=o*b+a*E+l*F+c*N,r[4]=o*_+a*A+l*I+c*U,r[8]=o*S+a*P+l*D+c*W,r[12]=o*T+a*R+l*C+c*H,r[1]=h*b+d*E+f*F+m*N,r[5]=h*_+d*A+f*I+m*U,r[9]=h*S+d*P+f*D+m*W,r[13]=h*T+d*R+f*C+m*H,r[2]=u*b+x*E+p*F+g*N,r[6]=u*_+x*A+p*I+g*U,r[10]=u*S+x*P+p*D+g*W,r[14]=u*T+x*R+p*C+g*H,r[3]=v*b+M*E+y*F+w*N,r[7]=v*_+M*A+y*I+w*U,r[11]=v*S+M*P+y*D+w*W,r[15]=v*T+M*R+y*C+w*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],u=t[3],x=t[7],p=t[11],g=t[15],v=l*m-c*f,M=a*m-c*d,y=a*f-l*d,w=o*m-c*h,b=o*f-l*h,_=o*d-a*h;return e*(x*v-p*M+g*y)-n*(u*v-p*w+g*b)+s*(u*M-x*w+g*_)-r*(u*y-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],u=t[12],x=t[13],p=t[14],g=t[15],v=e*a-n*o,M=e*l-s*o,y=e*c-r*o,w=n*l-s*a,b=n*c-r*a,_=s*c-r*l,S=h*x-d*u,T=h*p-f*u,E=h*g-m*u,A=d*p-f*x,P=d*g-m*x,R=f*g-m*p,F=v*R-M*P+y*A+w*E-b*T+_*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/F;return t[0]=(a*R-l*P+c*A)*I,t[1]=(s*P-n*R-r*A)*I,t[2]=(x*_-p*b+g*w)*I,t[3]=(f*b-d*_-m*w)*I,t[4]=(l*E-o*R-c*T)*I,t[5]=(e*R-s*E+r*T)*I,t[6]=(p*y-u*_-g*M)*I,t[7]=(h*_-f*y+m*M)*I,t[8]=(o*P-a*E+c*S)*I,t[9]=(n*E-e*P-r*S)*I,t[10]=(u*b-x*y+g*v)*I,t[11]=(d*y-h*b-m*v)*I,t[12]=(a*T-o*A-l*S)*I,t[13]=(e*A-n*T+s*S)*I,t[14]=(x*M-u*w-p*v)*I,t[15]=(h*w-d*M+f*v)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,u=r*d,x=o*h,p=o*d,g=a*d,v=l*c,M=l*h,y=l*d,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(m+y)*w,s[2]=(u-M)*w,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(u+M)*_,s[9]=(p-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,d=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),u,x;if(l)u=r/(o-r),x=o*r/(o-r);else if(a===Xn)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),u,x;if(l)u=1/(o-r),x=o/(o-r);else if(a===Xn)u=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)u=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new X,ti=new Yt,Px=new X(0,0,0),Ix=new X(1,1,1),Zi=new X,Oa=new X,Fn=new X,o0=new Yt,a0=new Ve,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return o0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lx=0,l0=new X,or=new Ve,Li=new Yt,Ba=new X,oo=new X,Dx=new X,Nx=new Ve,c0=new X(1,0,0),h0=new X(0,1,0),u0=new X(0,0,1),d0={type:"added"},Fx={type:"removed"},ar={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,Ze=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new on,n=new Ve,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ae}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(c0,t)}rotateY(t){return this.rotateOnAxis(h0,t)}rotateZ(t){return this.rotateOnAxis(u0,t)}translateOnAxis(t,e){return l0.copy(t).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(c0,t)}translateY(t){return this.translateOnAxis(h0,t)}translateZ(t){return this.translateOnAxis(u0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(oo,Ba,this.up):Li.lookAt(Ba,oo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Li),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(d0),ar.child=t,this.dispatchEvent(ar),ar.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fx),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(d0),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,Dx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};Ze.DEFAULT_UP=new X(0,1,0);var ze=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,u=.005;c.inputState.pinching&&f>m+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function uu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Tx(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uu(o,r,t+1/3),this.g=uu(o,r,t),this.b=uu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return xe.workingToColorSpace(pn.copy(this),t),Math.round(pe(pn.r*255,0,255))*65536+Math.round(pe(pn.g*255,0,255))*256+Math.round(pe(pn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=wn){xe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Rs),ei.s===0&&(ei.h=Rs.h),Rs.s===0&&(Rs.h=ei.h);let n=iu(ei.h,Rs.h,e),s=iu(ei.s,Rs.s,e),r=iu(ei.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qt;qt.NAMES=Cp;var To=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new X,Di=new X,du=new X,Ni=new X,lr=new X,cr=new X,f0=new X,fu=new X,pu=new X,mu=new X,gu=new ee,xu=new ee,vu=new ee,Ao=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Di.subVectors(n,e),du.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Di),l=ni.dot(du),c=Di.dot(Di),h=Di.dot(du),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,u=(o*h-a*l)*f;return r.set(1-m-u,u,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),vu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(xu,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Di.subVectors(t,e),ni.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),fu.subVectors(t,n);let l=lr.dot(fu),c=cr.dot(fu);if(l<=0&&c<=0)return e.copy(n);pu.subVectors(t,s);let h=lr.dot(pu),d=cr.dot(pu);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(lr,o);mu.subVectors(t,r);let m=lr.dot(mu),u=cr.dot(mu);if(u>=0&&m<=u)return e.copy(r);let x=m*c-l*u;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(cr,a);let p=h*u-m*d;if(p<=0&&d-h>=0&&m-u>=0)return f0.subVectors(r,s),a=(d-h)/(d-h+(m-u)),e.copy(s).addScaledVector(f0,a);let g=1/(p+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ao),Va.subVectors(this.max,ao),hr.subVectors(t.a,ao),ur.subVectors(t.b,ao),dr.subVectors(t.c,ao),!_u(Ux,hr,ur,dr,Va)))return!1;Ki.subVectors(ur,hr),Ji.subVectors(dr,ur),Cs.subVectors(hr,dr);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-Cs.z,Cs.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,Cs.z,0,-Cs.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-Cs.y,Cs.x,0];return _u(e,hr,ur,dr,Va)?(Ga.crossVectors(Ki,Ji),e=[Ga.x,Ga.y,Ga.z],_u(e,hr,ur,dr,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new X,new X,new X,new X,new X,new X,new X,new X],ii=new X,Ha=new ri,hr=new X,ur=new X,dr=new X,Ki=new X,Ji=new X,Cs=new X,ao=new X,Va=new X,Ga=new X,Ps=new X,Ux=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new X,Wa=new zt,zx=0,Xe=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Ns=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ox=new ri,lo=new X,yu=new X,an=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ox.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(yu)),this.expandByPoint(lo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bx=0,Wn=new Yt,bu=new Ze,fr=new X,kn=new ri,co=new ri,pi=new X,Xa=new X,qa=new X,_e=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wx(t)?Fs:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,kn.min),qa.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Xa.addVectors(kn.min,co.min),qa.addVectors(kn.max,co.max),kn.expandByPoint(Xa),kn.expandByPoint(qa)):(kn.expandByPoint(co.min),kn.expandByPoint(co.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),pi.add(fr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let h=new X,d=new X,f=new X,m=new zt,u=new zt,x=new zt,p=new X,g=new X;function v(T,E,A){c[T]=c[E]=c[A]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),m.fromBufferAttribute(r,T),u.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),d.sub(h),f.sub(h),u.sub(m),x.sub(m);let P=1/(u.x*x.y-x.x*u.y);isFinite(P)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(P),a[T].add(p),a[E].add(p),a[A].add(p),l[T].add(g),l[E].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,E=M.length;T<E;++T){let A=M[T],P=A.start,R=A.count;for(let F=P,I=Math.min(t.count,P+R);F<I;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new X,w=new X,b=new X,_=new X;function S(T){b.fromBufferAttribute(s,T),_.copy(b);let E=a[T];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,E);let P=w.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,E=n.count;T<E;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,u=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)f[u++]=c[m++]}return new Xe(f,h,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fd,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function p0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new X,Tn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ap(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.data.array)}},Mu=new X,Hx=new X,Vx=new ae,si=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mu.subVectors(n,e).cross(Hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vx.getNormalMatrix(t),s=this.coplanarPoint(Mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gx=0,_i=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Yu,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new X,wu=new X,$a=new X,Ya=new X,Er=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wu.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=Ya.dot(this.direction),l=-Ya.dot($a),c=Ya.lengthSq(),h=Math.abs(1-o*o),d,f,m,u;if(h>0)if(d=o*l-a,f=o*a-l,u=r*h,d>=0)if(f>=-u)if(f<=u){let x=1/h;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wu).addScaledVector($a,f),m}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,m=t.z-o.z,u=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,T,E,A,P,R,F,I,D,C,N;if(y>=w&&y>=b?(T=l,P=d,I=u,N=g,l>=0?(_=c,S=h,E=f,A=m,R=x,F=p,D=v,C=M):(_=h,S=c,E=m,A=f,R=p,F=x,D=M,C=v)):w>=b?(T=c,P=f,I=x,N=v,c>=0?(_=h,S=l,E=m,A=d,R=p,F=u,D=M,C=g):(_=l,S=h,E=d,A=m,R=u,F=p,D=g,C=M)):(T=h,P=m,I=p,N=M,h>=0?(_=l,S=c,E=d,A=f,R=u,F=x,D=g,C=v):(_=c,S=l,E=f,A=d,R=x,F=u,D=v,C=g)),T===0)return null;let U=_/T,W=S/T,H=1/T,G=E-U*P,V=A-W*P,B=R-U*I,$=F-W*I,et=D-U*N,Z=C-W*N,tt=et*$-Z*B,mt=G*Z-V*et,bt=B*V-$*G;if(s){if(tt<0||mt<0||bt<0)return null}else if((tt<0||mt<0||bt<0)&&(tt>0||mt>0||bt>0))return null;let it=tt+mt+bt;if(it===0)return null;let ut=H*(tt*P+mt*I+bt*N);return(it>0?ut<0:ut>0)?null:this.at(ut/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pl=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},m0=new Yt,Is=new Er,Za=new an,g0=new X,Ka=new X,Ja=new X,ja=new X,x0=new X,v0=new X,_0=new X,Qa=new zt,tl=new zt,el=new zt,Su=new ee,nl=new ee,y0=new X,il=new X,me=class extends Ze{constructor(t=new _e,e=new Pl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){nl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Su.fromBufferAttribute(o[c],e),a?nl.addScaledVector(Su,d):nl.addScaledVector(Su.sub(n),d))}n.add(nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Za.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Za,g0)===null||Is.origin.distanceToSquared(g0)>(t.far-t.near)**2))&&(m0.copy(r).invert(),Is.copy(t.ray).applyMatrix4(m0),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,x=f.length;u<x;u++){let p=f[u],g=o[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,w=M;y<w;y+=3){let b=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=sl(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=u,g=x;p<g;p+=3){let v=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=sl(this,o,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,x=f.length;u<x;u++){let p=f[u],g=o[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,w=M;y<w;y+=3){let b=y,_=y+1,S=y+2;s=sl(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=u,g=x;p<g;p+=3){let v=p,M=p+1,y=p+2;s=sl(this,o,t,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wx(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,ja);let h=Wx(i,t,e,n,Ka,Ja,ja,y0);if(h){let d=new X;Ao.getBarycoord(y0,Ka,Ja,ja,d),s&&(i.getVertexAttribute("uv",a,Qa),i.getVertexAttribute("uv",l,tl),i.getVertexAttribute("uv",c,el),h.uv=new zt().addScaledVector(Qa,d.x).addScaledVector(tl,d.y).addScaledVector(el,d.z)),r&&(i.getVertexAttribute("uv1",a,Qa),i.getVertexAttribute("uv1",l,tl),i.getVertexAttribute("uv1",c,el),h.uv1=new zt().addScaledVector(Qa,d.x).addScaledVector(tl,d.y).addScaledVector(el,d.z)),o&&(i.getVertexAttribute("normal",a,x0),i.getVertexAttribute("normal",l,v0),i.getVertexAttribute("normal",c,_0),h.normal=new X().addScaledVector(x0,d.x).addScaledVector(v0,d.y).addScaledVector(_0,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};Ao.getNormal(Ka,Ja,ja,f.normal),h.face=f,h.barycoord=d}return h}var ho=new ee,b0=new ee,M0=new ee,w0=new ee,uo=new ee,rl=new X,Eu=new an,S0=new Yt,Tu=new Er,Ro=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(s),t.ray.intersectsSphere(Eu)!==!1&&(S0.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(S0),!(this.boundingBox!==null&&Tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Tu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(uo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,uo),n.x=uo.x,n.y=uo.y,n.z=uo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;b0.fromBufferAttribute(s.attributes.skinIndex,t),M0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ho.copy(e),e.set(0,0,0,0)):(ho.set(e.x,e.y,e.z,1),e.set(0,0,0)),ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=M0.getComponent(r);if(o!==0){let a=b0.getComponent(r);w0.copy(ho).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(w0,o)}}return e.isVector4&&(e.w=ho.w),e.applyMatrix4(this.bindMatrixInverse)}},Il=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},gn=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},E0=new Yt,Xx=new Yt,Co=class i{constructor(t=[],e=[]){this.uuid=Vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Xx;E0.multiplyMatrices(a,e[r]),E0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new gn(e,t,t,Qe,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(se("Skeleton: No bone found with UUID:",r),o=new Il),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},yi=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Yt,T0=new Yt,ol=[],A0=new ri,qx=new Yt,fo=new me,po=new an,xn=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),A0.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(A0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),po.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),T0.multiplyMatrices(n,pr),fo.matrixWorld=T0,fo.raycast(t,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(s*this.count),s,this.count,as,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new an,$x=new zt(.5,.5),al=new X,$n=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],m=r[7],u=r[8],x=r[9],p=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,g-u,w-v).normalize(),s[1].setComponents(c+o,m+h,g+u,w+v).normalize(),s[2].setComponents(c+a,m+d,g+x,w+M).normalize(),s[3].setComponents(c-a,m-d,g-x,w-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,m-f,g-p,w-y).normalize();else if(s[4].setComponents(c-l,m-f,g-p,w-y).normalize(),e===Xn)s[5].setComponents(c+l,m+f,g+p,w+y).normalize();else if(e===br)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=$x.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R0=new Yt,Ll=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];R0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $n),n[s].setFromProjectionMatrix(R0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Tr=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new X,Nl=new X,C0=new Yt,mo=new Er,ll=new an,Au=new X,P0=new X,Fl=class extends Ze{constructor(t=new _e,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Nl);t.setAttribute("lineDistance",new te(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;C0.copy(s).invert(),mo.copy(t.ray).applyMatrix4(C0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let x=m,p=u-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),M=cl(this,t,mo,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(u-1),p=h.getX(m),g=cl(this,t,mo,l,x,p,u-1);g&&e.push(g)}}else{let m=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let x=m,p=u-1;x<p;x+=c){let g=cl(this,t,mo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=cl(this,t,mo,l,u-1,m,u-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Nl,Au,P0)>n)return;Au.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Au);if(!(c<t.near||c>t.far))return{distance:c,point:P0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var I0=new X,L0=new X,Po=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)I0.fromBufferAttribute(e,s),L0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+I0.distanceTo(L0);t.setAttribute("lineDistance",new te(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Io=class extends Rn{constructor(t=[],e=Hi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var zi=class extends Rn{constructor(t,e,n=oi,s,r,o,a=Ee,l=Ee,c,h=xi,d=1){if(h!==xi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lo=class extends zi{constructor(t,e=oi,n=Hi,s,r,o=Ee,a=Ee,l,c=xi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Do=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function u(x,p,g,v,M,y,w,b,_,S,T){let E=y/_,A=w/S,P=y/2,R=w/2,F=b/2,I=_+1,D=S+1,C=0,N=0,U=new X;for(let W=0;W<D;W++){let H=W*A-R;for(let G=0;G<I;G++){let V=G*E-P;U[x]=V*v,U[p]=H*M,U[g]=F,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),d.push(G/_),d.push(1-W/S),C+=1}}for(let W=0;W<S;W++)for(let H=0;H<_;H++){let G=f+H+I*W,V=f+H+I*(W+1),B=f+(H+1)+I*(W+1),$=f+(H+1)+I*W;l.push(G,V,$),l.push(V,B,$),N+=6}a.addGroup(m,N,T),m+=N,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kl=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],u=0,x=[],p=n/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(m,2));function v(){let y=new X,w=new X,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let T=[],E=S/r,A=E*(e-t)+t;for(let P=0;P<=s;P++){let R=P/s,F=R*l+a,I=Math.sin(F),D=Math.cos(F);w.x=A*I,w.y=-E*n+p,w.z=A*D,d.push(w.x,w.y,w.z),y.set(I,_,D).normalize(),f.push(y.x,y.y,y.z),m.push(R,1-E),T.push(u++)}x.push(T)}for(let S=0;S<s;S++)for(let T=0;T<r;T++){let E=x[T][S],A=x[T+1][S],P=x[T+1][S+1],R=x[T][S+1];(t>0||T!==0)&&(h.push(E,A,R),b+=3),(e>0||T!==r-1)&&(h.push(A,P,R),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=u,b=new zt,_=new X,S=0,T=y===!0?t:e,E=y===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),u++;let A=u;for(let P=0;P<=s;P++){let F=P/s*l+a,I=Math.cos(F),D=Math.sin(F);_.x=T*D,_.y=p*E,_.z=T*I,d.push(_.x,_.y,_.z),f.push(0,E,0),b.x=I*.5+.5,b.y=D*.5*E+.5,m.push(b.x,b.y),u++}for(let P=0;P<s;P++){let R=w+P,F=A+P;y===!0?h.push(F,F+1,R):h.push(F+1,F,R),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends kl{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new X,y=new X,w=new X;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],y),m(e[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let T=v.clone().lerp(y,S/b),E=M.clone().lerp(y,S/b),A=b-S;for(let P=0;P<=A;P++)P===0&&S===b?_[S][P]=T:_[S][P]=T.clone().lerp(E,P/A)}for(let S=0;S<b;S++)for(let T=0;T<2*(b-S)-1;T++){let E=Math.floor(T/2);T%2===0?(f(_[S][E+1]),f(_[S+1][E]),f(_[S][E])):(f(_[S][E+1]),f(_[S+1][E+1]),f(_[S+1][E]))}}function c(v){let M=new X;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new X;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}u(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],w=o[v+4],b=Math.max(M,y,w),_=Math.min(M,y,w);b>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function u(){let v=new X,M=new X,y=new X,w=new X,b=new zt,_=new zt,S=new zt;for(let T=0,E=0;T<r.length;T+=9,E+=6){v.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),w.copy(v).add(M).add(y).divideScalar(3);let A=p(w);x(b,E+0,v,A),x(_,E+2,M,A),x(S,E+4,y,A)}}function x(v,M,y,w){w<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new Yt;for(let m=0;m<=t;m++){let u=m/t;s[m]=this.getTangentAt(u,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(pe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,u))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],m*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var D0=new X,N0=new X,Ru=new pd,Cu=new pd,Pu=new pd,Cr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),c=N0);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(D0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=D0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),u<1e-4&&(u=x),p<1e-4&&(p=x),Ru.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,u,x,p),Cu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,u,x,p),Pu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,u,x,p)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Cu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Pu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ru.calc(l),Cu.calc(l),Pu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function F0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Yx(i,t){let e=1-i;return e*e*t}function Zx(i,t){return 2*(1-i)*i*t}function Kx(i,t){return i*i*t}function xo(i,t,e,n){return Yx(i,t)+Zx(i,e)+Kx(i,n)}function Jx(i,t){let e=1-i;return e*e*e*t}function jx(i,t){let e=1-i;return 3*e*e*i*t}function Qx(i,t){return 3*(1-i)*i*i*t}function t1(i,t){return i*i*i*t}function vo(i,t,e,n,s){return Jx(i,t)+jx(i,e)+Qx(i,n)+t1(i,s)}var ko=class extends Un{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends Un{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y),vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends Un{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Un{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Un{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(t,s.x,r.x,o.x),xo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends Un{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(t,s.x,r.x,o.x),xo(t,s.y,r.y,o.y),xo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(F0(a,l.x,c.x,h.x,d.x),F0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},k0=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Cr,CubicBezierCurve:ko,CubicBezierCurve3:zl,EllipseCurve:Rr,LineCurve:Uo,LineCurve3:Ol,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Bl,SplineCurve:Oo}),Hl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new k0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new k0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bo=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Uo(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ko(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Rr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class extends Bo{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}};function e1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=o1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let m=i[f],u=i[f+1];m<a&&(a=m),u<l&&(l=u),m>h&&(h=m),u>d&&(d=u)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ho(r,o,e,a,l,c,0),o}function Pp(i,t,e,n,s){let r;if(s===x1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=U0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=U0(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(Go(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&u1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?i1(i,n,s,r):n1(i)){t.push(l.i,i.i,c.i),Go(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=s1(ks(i),t),Ho(i,t,e,n,s,r,2)):o===2&&r1(i,t,e,n,s,r):Ho(ks(i),t,e,n,s,r,1);break}}}function n1(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=m&&go(s,a,r,l,o,c,u.x,u.y)&&Ue(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function i1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,m=Math.min(a,l,c),u=Math.min(h,d,f),x=Math.max(a,l,c),p=Math.max(h,d,f),g=Uu(m,u,t,e,n),v=Uu(x,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=u&&M.y<=p&&M!==s&&M!==o&&go(a,h,l,d,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=x&&y.y>=u&&y.y<=p&&y!==s&&y!==o&&go(a,h,l,d,c,f,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=u&&M.y<=p&&M!==s&&M!==o&&go(a,h,l,d,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=u&&y.y<=p&&y!==s&&y!==o&&go(a,h,l,d,c,f,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function s1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ir(n,s)&&Lp(n,e,e.next,s)&&Vo(n,s)&&Vo(s,n)&&(t.push(n.i,e.i,s.i),Go(e),Go(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function r1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p1(o,a)){let l=Dp(o,a);o=ks(o,o.next),l=ks(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function o1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(f1(c))}s.sort(a1);for(let r=0;r<s.length;r++)e=l1(s[r],e);return e}function a1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function l1(i,t){let e=c1(i,t);if(!e)return t;let n=Dp(e,i);return ks(n,n.next),ks(e,e.next)}function c1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,e))return e;do{if(Ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Vo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&h1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function h1(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function u1(i,t,e,n){let s=i;do s.z===0&&(s.z=Uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d1(s)}function d1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function f1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function go(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ip(i,t,e,n,s,r,o,a)}function p1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!m1(i,t)&&(Vo(i,t)&&Vo(t,i)&&g1(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Ir(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ir(i,t){return i.x===t.x&&i.y===t.y}function Lp(i,t,e,n){let s=ul(Ue(i,t,e)),r=ul(Ue(i,t,n)),o=ul(Ue(e,n,i)),a=ul(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||o===0&&hl(e,i,n)||a===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function m1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vo(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function g1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=zu(i.i,i.x,i.y),n=zu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function U0(i,t,e,n){let s=zu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ou=class{static triangulate(t,e,n=2){return e1(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];z0(t),O0(n,t);let o=t.length;e.forEach(z0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,O0(n,e[l]);let a=Ou.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function z0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function O0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Us=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wo=class i extends Fo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bi=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],u=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*f-o;for(let M=0;M<c;M++){let y=M*d-r;u.push(y,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;m.push(M,y,b),m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xo=class i extends _e{constructor(t=new Pr([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),m=f.shape,u=f.holes;qn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=u.length;p<g;p++){let v=u[p];qn.isClockWise(v)===!0&&(u[p]=v.reverse())}let x=qn.triangulateShape(m,u);for(let p=0,g=u.length;p<g;p++){let v=u[p];m=m.concat(v)}for(let p=0,g=m.length;p<g;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],M=v[0]+d,y=v[1]+d,w=v[2]+d;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return v1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function v1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qo=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new X,f=new X,m=[],u=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let T=S/e,E=s+T*r;d.x=-b*Math.cos(E),d.y=w,d.z=b*Math.sin(E),u.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(T+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(B0(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(B0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function B0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Np={clone:Vs,merge:vn},y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=_1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zs=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,l=2*n-e;break;case ku:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,u=(n-e)/(s-e),x=u*u,p=x*u,g=-f*p+2*f*x-f*u,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*u+1,M=(-1-m)*p+(1.5+m)*x+.5*u,y=m*p-m*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+M*o[l+w]+y*o[d+w];return r}},Wl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Xl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(s-e),x=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*u;return r}let f=a*2,m=t-1;for(let u=0;u!==a;++u){let x=o[c+u],p=o[l+u],g=m*f+u*2,v=d[g],M=d[g+1],y=t*f+u*2,w=h[y],b=h[y+1],_=w1(n,e,v,w,s);r[u]=Fp(_,x,M,b,p)}return r}};function Fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function M1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function w1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=M1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case Du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(H0(this.settings.inTangents,t),H0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(V0(this.settings.inTangents,t),V0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ex(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let u=0;u!==n;++u){let x=e[d+u];if(x!==e[f+u]||x!==e[m+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function H0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function V0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=El;var is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=_o;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var Yl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},$o=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=_o;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],u=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Jl,jl=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yo=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zo=class extends Yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Iu=new Yt,G0=new X,W0=new X,Ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;G0.setFromMatrixPosition(t.matrixWorld),e.position.copy(G0),W0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(W0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new X,pl=new Ve,mi=new X,Ko=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,pl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new X,X0=new zt,q0=new zt,Sn=class extends Ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,X0,q0),e.subVectors(q0,X0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Os=class extends Ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bu=class extends Ql{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var On=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},jo=class extends ts{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var gr=-90,xr=1,Dr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new Sn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Sn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},tc=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gd="\\[\\]\\.:\\/",S1=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",E1="[^"+gd.replace("\\.","")+"]",T1=/((?:WC+[\/:])*)/.source.replace("WC",xd),A1=/(WCOD+)?/.source.replace("WCOD",E1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),P1=new RegExp("^"+T1+A1+R1+C1+"$"),I1=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(t){let e=P1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(n)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Hu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nw=new Float32Array(1);var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vd(i,t,e,n){let s=L1(n);switch(e){case ad:return i*t;case as:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case ld:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case pc:case mc:case xc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case la:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Fc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L1(i){switch(i){case Ge:case id:return{byteLength:1,components:1};case kr:case sd:case Bn:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case oi:case sc:case Pn:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N1(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let m=0;for(let u=1;u<f.length;u++){let x=f[m],p=f[u];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,f[m]=p)}f.length=m+1;for(let u=0,x=f.length;u<x;u++){let p=f[u];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,Z1=`#ifdef USE_BUMPMAP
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,Mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tv=`#ifdef USE_ANISOTROPY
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
#endif`,Av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Lv=`uniform sampler2D dfgLUT;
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
}`,Dv=`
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,H_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,G_=`#define DISTANCE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,j_=`#define MATCAP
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
}`,Q_=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ey=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ay=`#define TOON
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
}`,ly=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,uy=`uniform vec3 color;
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
}`,dy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:F1,alphahash_pars_fragment:k1,alphamap_fragment:U1,alphamap_pars_fragment:z1,alphatest_fragment:O1,alphatest_pars_fragment:B1,aomap_fragment:H1,aomap_pars_fragment:V1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:$1,iridescence_fragment:Y1,bumpmap_pars_fragment:Z1,clipping_planes_fragment:K1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:j1,clipping_planes_vertex:Q1,color_fragment:tv,color_pars_fragment:ev,color_pars_vertex:nv,color_vertex:iv,common:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:ov,displacementmap_vertex:av,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:dv,envmap_common_pars_fragment:fv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Tv,envmap_vertex:gv,fog_vertex:xv,fog_pars_vertex:vv,fog_fragment:_v,fog_pars_fragment:yv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:Mv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Sv,lights_pars_begin:Ev,lights_toon_fragment:Av,lights_toon_pars_fragment:Rv,lights_phong_fragment:Cv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Nv,lights_fragment_end:Fv,lightprobes_pars_fragment:kv,logdepthbuf_fragment:Uv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Ov,logdepthbuf_vertex:Bv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:$v,morphcolor_vertex:Yv,morphnormal_vertex:Zv,morphtarget_pars_vertex:Kv,morphtarget_vertex:Jv,normal_fragment_begin:jv,normal_fragment_maps:Qv,normal_pars_fragment:t_,normal_pars_vertex:e_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:d_,dithering_pars_fragment:f_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:x_,shadowmap_vertex:v_,shadowmask_pars_fragment:__,skinbase_vertex:y_,skinning_pars_vertex:b_,skinning_vertex:M_,skinnormal_vertex:w_,specularmap_fragment:S_,specularmap_pars_fragment:E_,tonemapping_fragment:T_,tonemapping_pars_fragment:A_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:P_,uv_pars_vertex:I_,uv_vertex:L_,worldpos_vertex:D_,background_vert:N_,background_frag:F_,backgroundCube_vert:k_,backgroundCube_frag:U_,cube_vert:z_,cube_frag:O_,depth_vert:B_,depth_frag:H_,distance_vert:V_,distance_frag:G_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:$_,meshbasic_vert:Y_,meshbasic_frag:Z_,meshlambert_vert:K_,meshlambert_frag:J_,meshmatcap_vert:j_,meshmatcap_frag:Q_,meshnormal_vert:ty,meshnormal_frag:ey,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:oy,meshtoon_frag:ay,points_vert:ly,points_frag:cy,shadow_vert:hy,shadow_frag:uy,sprite_vert:dy,sprite_frag:fy},fa=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Oi});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Le),new Dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new me(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(i,t,e){return new fa(i,{minFilter:Cn,generateMipmaps:t,type:Bn,colorSpace:yo,depthBuffer:e})}function Or(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:ln,blending:Oi,depthTest:!1,depthWrite:!1})}function Up(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var py=256,Op=256,my=512,bd=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bc(6/r),16),py),a=Math.min(2*o,Op),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xc(o,!1,!1),n.texture.minFilter=Le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gy());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bc(s),Op),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gy(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ei={basic:{uniforms:vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:vn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:vn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:vn([Wt.points,Wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:vn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:vn([Wt.common,Wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:vn([Wt.sprite,Wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:vn([Wt.common,Wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:vn([Wt.lights,Wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ei.physical={uniforms:vn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Vc={r:0,b:0,g:0},xy=new Yt,rm=new ae;rm.set(-1,0,0,0,1,0,0,0,1);function vy(i,t,e,n,s,r){let o=new qt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,m=new WeakMap,u=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Hi||_===os||_===na||_===ia)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,_=m.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;u===null&&(u=new bd(i)),_.renderTarget=u.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let b=!1,_=x(w);_===null?M(o,a):_&&_.isColor&&(M(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new me(new Ar(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Vs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new bi(2,2),new Ne({name:"BackgroundMaterial",uniforms:Vs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Vc,md(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:v,dispose:y}}function _y(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,P,R,F,I){let D=!1,C=d(A,F,R,P);r!==C&&(r=C,c(r.object)),D=m(A,F,R,I),D&&u(A,F,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(A,P,R,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,P,R,F){let I=F.wireframe===!0,D=n[P.id];D===void 0&&(D={},n[P.id]=D);let C=A.isInstancedMesh===!0?A.id:0,N=D[C];N===void 0&&(N={},D[C]=N);let U=N[R.id];U===void 0&&(U={},N[R.id]=U);let W=U[I];return W===void 0&&(W=f(l()),U[I]=W),W}function f(A){let P=[],R=[],F=[];for(let I=0;I<e;I++)P[I]=0,R[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:F,object:A,attributes:{},index:null}}function m(A,P,R,F){let I=r.attributes,D=P.attributes,C=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let H=I[U],G=D[U];if(G===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),H===void 0||H.attribute!==G||G&&H.data!==G.data)return!0;C++}return r.attributesNum!==C||r.index!==F}function u(A,P,R,F){let I={},D=P.attributes,C=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let H=D[U];H===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(H=A.instanceColor));let G={};G.attribute=H,H&&H.data&&(G.data=H.data),I[U]=G,C++}r.attributes=I,r.attributesNum=C,r.index=F}function x(){let A=r.newAttributes;for(let P=0,R=A.length;P<R;P++)A[P]=0}function p(A){g(A,0)}function g(A,P){let R=r.newAttributes,F=r.enabledAttributes,I=r.attributeDivisors;R[A]=1,F[A]===0&&(i.enableVertexAttribArray(A),F[A]=1),I[A]!==P&&(i.vertexAttribDivisor(A,P),I[A]=P)}function v(){let A=r.newAttributes,P=r.enabledAttributes;for(let R=0,F=P.length;R<F;R++)P[R]!==A[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function M(A,P,R,F,I,D,C){C===!0?i.vertexAttribIPointer(A,P,R,I,D):i.vertexAttribPointer(A,P,R,F,I,D)}function y(A,P,R,F){x();let I=F.attributes,D=R.getAttributes(),C=P.defaultAttributeValues;for(let N in D){let U=D[N];if(U.location>=0){let W=I[N];if(W===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let H=W.normalized,G=W.itemSize,V=t.get(W);if(V===void 0)continue;let B=V.buffer,$=V.type,et=V.bytesPerElement,Z=$===i.INT||$===i.UNSIGNED_INT||W.gpuType===sc;if(W.isInterleavedBufferAttribute){let tt=W.data,mt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,bt=W.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let it=0;it<U.locationSize;it++)g(U.location+it,tt.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<U.locationSize;it++)p(U.location+it);i.bindBuffer(i.ARRAY_BUFFER,B);for(let it=0;it<U.locationSize;it++)M(U.location+it,G/U.locationSize,$,H,mt*et,(bt+G/U.locationSize*it)*et,Z)}else{if(W.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)g(U.location+tt,W.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let tt=0;tt<U.locationSize;tt++)p(U.location+tt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let tt=0;tt<U.locationSize;tt++)M(U.location+tt,G/U.locationSize,$,H,G*et,G/U.locationSize*tt*et,Z)}}else if(C!==void 0){let H=C[N];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(U.location,H);break;case 3:i.vertexAttrib3fv(U.location,H);break;case 4:i.vertexAttrib4fv(U.location,H);break;default:i.vertexAttrib1fv(U.location,H)}}}}v()}function w(){T();for(let A in n){let P=n[A];for(let R in P){let F=P[R];for(let I in F){let D=F[I];for(let C in D)h(D[C].object),delete D[C];delete F[I]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let R in P){let F=P[R];for(let I in F){let D=F[I];for(let C in D)h(D[C].object),delete D[C];delete F[I]}}delete n[A.id]}function _(A){for(let P in n){let R=n[P];for(let F in R){let I=R[F];if(I[A.id]===void 0)continue;let D=I[A.id];for(let C in D)h(D[C].object),delete D[C];delete I[A.id]}}}function S(A){for(let P in n){let R=n[P],F=A.isInstancedMesh===!0?A.id:0,I=R[F];if(I!==void 0){for(let D in I){let C=I[D];for(let N in C)h(C[N].object),delete C[N];delete I[D]}delete R[F],Object.keys(R).length===0&&delete n[P]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function yy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function by(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qe&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ge&&_!==Pn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function My(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let u=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||u===null||u.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(u,f,M,m);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,u){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,u!==!0||p===null){let g=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Bp=256,wy=3,Sy=20,om=256,am=16,Ey=3,Ty=new X,Ay=new qt,qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ty}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ay));let p=new Dr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bp,Bc(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===os?this._setSize(t.image.length===0?Bp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),n=Math.log2(t)-wy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ry(),this._integrationMaterial=Cy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/am);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ey)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(om*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ry(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`)}function Cy(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function Py(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sy}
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
	`)}function Iy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?o(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===na||m===ia)if(t.has(f)){let u=t.get(f).texture;return a(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let x=new fa(u.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===na||m===ia,x=m===Hi||m===os;if(u||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new qc(i)),p=u?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return u&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new qc(i)),p=u?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,m){return m===na?f.mapping=Hi:m===ia&&(f.mapping=os),f}function l(f){let m=0,u=6;for(let x=0;x<u;x++)f[x]!==void 0&&m++;return m===u}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=e.get(m);u!==void 0&&(e.delete(m),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Dy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(u){let x=u.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function d(u){let x=u.index,p=u.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,M=p.count>=65535?Fs:Ns,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,T=0;S<v;S+=3){let E=_[S+0],A=_[S+1],P=_[S+2];w[T++]=E,w[T++]=A,w[T++]=A,w[T++]=P,w[T++]=P,w[T++]=E}}else{g=p.version;for(let _=0,S=0;_<v;_+=3){let T=_+0,E=_+1,A=_+2;w[S++]=T,w[S++]=E,w[S++]=E,w[S++]=A,w[S++]=A,w[S++]=T}}y.version=g;let b=r.get(u);b&&t.remove(b),r.set(u,y)}function f(u){let x=r.get(u);if(x){let p=u.index;p!==null&&x.version<p.version&&d(u)}else d(u);return r.get(u)}function m(){for(let u in s){let x=s[u].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function Ny(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ky(i,t,e){let n=new WeakMap,s=new ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;m===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*d),_=new So(b,y,w,d);_.type=Pn,_.needsUpdate=!0;let S=M*4;for(let E=0;E<d;E++){let A=p[E],P=g[E],R=v[E],F=y*w*4*E;for(let I=0;I<A.count;I++){let D=I*S;m===!0&&(s.fromBufferAttribute(A,I),b[F+D+0]=s.x,b[F+D+1]=s.y,b[F+D+2]=s.z,b[F+D+3]=0),u===!0&&(s.fromBufferAttribute(P,I),b[F+D+4]=s.x,b[F+D+5]=s.y,b[F+D+6]=s.z,b[F+D+7]=0),x===!0&&(s.fromBufferAttribute(R,I),b[F+D+8]=s.x,b[F+D+9]=s.y,b[F+D+10]=s.z,b[F+D+11]=R.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new zt(y,w)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let u=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Uy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var zy={[Zu]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function Oy(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new zs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(h,d),m=new Os(-1,1,1,-1,0,1),u=null,x=null,p=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<M.length;S++){let T=M[S];T.setSize&&T.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=o.width,S=o.height;M.length>0&&a===null&&(a=new En(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new En(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new zi(_,S),r===!0&&(c.format=wi,c.type=Hs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<M.length;E++){let A=M[E];A.setSize&&A.setSize(_,S),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Mi&&M.length===0)return!1;if(v=_,_!==null){let S=_.width,T=_.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let T=o,E=a;for(let A=0;A<M.length;A++){let P=M[A];P.enabled!==!1&&(P.render(b,E,T,S),P.needsSwap!==!1&&(T=E,E=E===a?l:a))}if(u!==b.outputColorSpace||x!==b.toneMapping){u=b.outputColorSpace,x=b.toneMapping,d.defines={},xe.getTransfer(u)===we&&(d.defines.SRGB_TRANSFER="");let A=zy[x];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(f,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lm=new Rn,cm=new zi(1,1),hm=new Lo(1),um=new So,dm=new Cl,fm=new Io,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yc(i,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),en(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),en(e,n)}}function qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),en(e,n)}}function $y(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Zc(i){return i.version===0&&(i.compareFunction=dd,i.needsUpdate=!0),i}function eb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zc(cm):r=lm,e.setTexture2D(t||r,s)}function nb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dm,s)}function ib(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zc(hm):r=fm,e.setTextureCube(t||r,s)}function sb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||um,s)}function rb(i){switch(i){case 5126:return By;case 35664:return Hy;case 35665:return Vy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return $y;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return jy;case 36295:return Qy;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(i,t){i.uniform1fv(this.addr,t)}function ab(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function lb(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function cb(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function hb(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ub(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function db(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fb(i,t){i.uniform1iv(this.addr,t)}function pb(i,t){i.uniform2iv(this.addr,t)}function mb(i,t){i.uniform3iv(this.addr,t)}function gb(i,t){i.uniform4iv(this.addr,t)}function xb(i,t){i.uniform1uiv(this.addr,t)}function vb(i,t){i.uniform2uiv(this.addr,t)}function _b(i,t){i.uniform3uiv(this.addr,t)}function yb(i,t){i.uniform4uiv(this.addr,t)}function bb(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zc(cm):o=lm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Mb(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dm,r[o])}function wb(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zc(hm):o=fm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Sb(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||um,r[o])}function Eb(i){switch(i){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return vb;case 36295:return _b;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return wb;case 36289:case 36303:case 36311:case 36292:return Sb}}var Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rb(e.type)}},wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eb(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_d=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function Tb(i,t,e){let n=i.name,s=n.length;for(_d.lastIndex=0;;){let r=_d.exec(n),o=_d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(e,c===void 0?new Md(a,i,t):new wd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Sd(a),qp(e,d)),e=d}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Tb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ab=37297,Rb=0;function Cb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new ae;function Pb(i){xe._getMatrix(Yp,xe.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cb(i.getShaderSource(t),a)}else return r}function Ib(i,t){let e=Pb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[Zu]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[ea]:"ACESFilmic",[Qu]:"AgX",[td]:"Neutral",[ju]:"Custom"};function Db(i,t){let e=Lb[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gc=new X;function Nb(){xe.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),t=Gc.y.toFixed(4),e=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function kb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ub(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function da(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(zb,Ob)}function Ob(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ed(e)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(Bb,Hb)}function Hb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vb={[Bs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Gb(i){return Vb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[os]:"ENVMAP_MODE_REFRACTION"};function Xb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[nc]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function $b(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qb[i.combine]||"ENVMAP_BLENDING_NONE"}function Yb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xb(e),d=$b(e),f=Fb(e),m=kb(r),u=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),p.length>0&&(p+=`
`)):(x=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Db("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Ib("linearToOutputTexel",e.outputColorSpace),Nb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=Ed(o),o=Kp(o,e),o=Jp(o,e),a=Ed(a),a=Kp(a,e),a=Jp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,M=g+p+a,y=$p(s,s.VERTEX_SHADER,v),w=$p(s,s.FRAGMENT_SHADER,M);s.attachShader(u,y),s.attachShader(u,w),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function b(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(u)||"",P=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(w)||"",F=A.trim(),I=P.trim(),D=R.trim(),C=!0,N=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,y,w);else{let U=Zp(s,y,"vertex"),W=Zp(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+U+`
`+W)}else F!==""?se("WebGLProgram: Program Info Log:",F):(I===""||D==="")&&(N=!1);N&&(E.diagnostics={runnable:C,programLog:F,vertexShader:{log:I,prefix:x},fragmentShader:{log:D,prefix:p}})}s.deleteShader(y),s.deleteShader(w),_=new zr(s,u),S=Ub(s,u)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(u,Ab)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rb++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=w,this}var Zb=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ad(t),e.set(t,n)),n}},Ad=class{constructor(t){this.id=Zb++,this.code=t,this.usedTimes=0}};function Kb(i){return i===ls||i===la||i===ca}function Jb(i,t,e,n,s,r){let o=new Eo,a=new Td,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,S,T,E,A,P){let R=E.fog,F=A.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=t.get(_.envMap||I,D),N=f[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=W!==void 0?W.length:0,G=0;F.morphAttributes.position!==void 0&&(G=1),F.morphAttributes.normal!==void 0&&(G=2),F.morphAttributes.color!==void 0&&(G=3);let V,B,$,et;if(N){let Gt=Ei[N];V=Gt.vertexShader,B=Gt.fragmentShader}else{V=_.vertexShader,B=_.fragmentShader;let Gt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Gt,he),$=Gt.id,et=he.id}let Z=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),mt=A.isInstancedMesh===!0,bt=A.isBatchedMesh===!0,it=!!_.map,ut=!!_.matcap,Tt=!!C,wt=Tt&&C.isPMREMTexture===!0,Nt=!!_.aoMap,Lt=!!_.lightMap,Ot=!!_.bumpMap&&_.wireframe===!1,Vt=!!_.normalMap,Q=!!_.displacementMap,yt=!!_.emissiveMap,st=!!_.metalnessMap,xt=!!_.roughnessMap,ft=_.anisotropy>0,z=_.clearcoat>0,Y=_.diffuseRoughness>0,ot=_.dispersion>0,nt=_.retroreflectivity>0,rt=_.iridescence>0,Rt=_.sheen>0,At=_.transmission>0,Ct=ft&&!!_.anisotropyMap,O=z&&!!_.clearcoatMap,L=z&&!!_.clearcoatNormalMap,K=z&&!!_.clearcoatRoughnessMap,at=Y&&!!_.diffuseRoughnessMap,dt=rt&&!!_.iridescenceMap,Mt=rt&&!!_.iridescenceThicknessMap,St=Rt&&!!_.sheenColorMap,ct=Rt&&!!_.sheenRoughnessMap,lt=!!_.specularMap,Et=!!_.specularColorMap,Ut=!!_.specularIntensityMap,q=At&&!!_.transmissionMap,gt=At&&!!_.thicknessMap,Pt=!!_.gradientMap,Dt=!!_.alphaMap,Ft=_.alphaTest>0,kt=!!_.alphaHash,ne=!!_.extensions,It=Mi;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(It=i.toneMapping);let ce=wt?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,jt={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:B,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:bt,batchingColor:bt&&A._colorsTexture!==null,instancing:mt,instancingColor:mt&&A.instanceColor!==null,instancingMorph:mt&&A.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:ut,envMap:Tt,envMapMode:Tt&&C.mapping,envMapPMREM:wt,envMapMaxLod:wt?ce.length-1:null,envMapSize:wt?ce[0].width:null,aoMap:Nt,lightMap:Lt,bumpMap:Ot,normalMap:Vt,displacementMap:Q,emissiveMap:yt,normalMapObjectSpace:Vt&&_.normalMapType===gp,normalMapTangentSpace:Vt&&_.normalMapType===ha,packedNormalMap:Vt&&_.normalMapType===ha&&Kb(_.normalMap.format),metalnessMap:st,roughnessMap:xt,anisotropy:ft,anisotropyMap:Ct,clearcoat:z,clearcoatMap:O,clearcoatNormalMap:L,clearcoatRoughnessMap:K,diffuseRoughness:Y,diffuseRoughnessMap:at,dispersion:ot,retroreflection:nt,iridescence:rt,iridescenceMap:dt,iridescenceThicknessMap:Mt,sheen:Rt,sheenColorMap:St,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:Et,specularIntensityMap:Ut,transmission:At,transmissionMap:q,thicknessMap:gt,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ft,alphaHash:kt,combine:_.combine,mapUv:it&&m(_.map.channel),aoMapUv:Nt&&m(_.aoMap.channel),lightMapUv:Lt&&m(_.lightMap.channel),bumpMapUv:Ot&&m(_.bumpMap.channel),normalMapUv:Vt&&m(_.normalMap.channel),displacementMapUv:Q&&m(_.displacementMap.channel),emissiveMapUv:yt&&m(_.emissiveMap.channel),metalnessMapUv:st&&m(_.metalnessMap.channel),roughnessMapUv:xt&&m(_.roughnessMap.channel),anisotropyMapUv:Ct&&m(_.anisotropyMap.channel),clearcoatMapUv:O&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(_.sheenRoughnessMap.channel),specularMapUv:lt&&m(_.specularMap.channel),specularColorMapUv:Et&&m(_.specularColorMap.channel),specularIntensityMapUv:Ut&&m(_.specularIntensityMap.channel),transmissionMapUv:q&&m(_.transmissionMap.channel),thicknessMapUv:gt&&m(_.thicknessMap.channel),alphaMapUv:Dt&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Vt||ft),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(it||Dt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:tt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:G,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ve,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=f[_.type],T;if(S){let E=Ei[S];T=Np.clone(E.uniforms)}else T=_.uniforms;return T}function M(_,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new Yb(i,S,_,s),c.push(T),h.set(S,T)),T}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function b(){a.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function jb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,u,x,p,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:m,material:u,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=u,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=g),t++,v}function l(f,m,u,x,p,g,v){v.reversedDepth===!0&&(p=-p);let M=a(f,m,u,x,p,g);u.transmission>0?n.push(M):u.transparent===!0?s.push(M):e.push(M)}function c(f,m,u,x,p,g){let v=a(f,m,u,x,p,g);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,m){e.length>1&&e.sort(f||Qb),n.length>1&&n.sort(m||tm),s.length>1&&s.sort(m||tm)}function d(){for(let f=t,m=i.length;f<m;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function tM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function eM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new qt};break;case"SpotLight":e={position:new X,direction:new X,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function nM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iM=0;function sM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rM(i){let t=new eM,e=nM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Yt,o=new Yt;function a(c){let h=0,d=0,f=0,m=0,u=0,x=0,p=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=0,T=0;c.sort(sM);for(let A=0,P=c.length;A<P;A++){let R=c[A],F=R.color,I=R.intensity,D=R.distance,C=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ls?C=R.shadow.map.texture:C=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*I,d+=F.g*I,f+=F.b*I;else if(R.isSunLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,W=e.get(R);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[u]=W,n.sunShadowMap[u]=C;let H=U.getViewportCount();for(let G=0;G<H;G++)n.sunShadowMatrix[x+G]=U.getMatrix(G),n.sunShadowCascade[x+G]=U._cascadeData[G];x+=H,u++}n.sun[m]=N,m++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,W=e.get(R);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=C,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=N,p++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(F).multiplyScalar(I),N.distance=D,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[v]=N;let U=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,U.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=U.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=C,_++}v++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy(F).multiplyScalar(I),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=N,M++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let U=R.shadow,W=e.get(R);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=N,g++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(I),N.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[y]=N,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==m||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==u||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,E.sunLength=m,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=u,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=S,n.version=iM++)}function l(c,h){let d=0,f=0,m=0,u=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function nm(i){let t=new rM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`,cM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],hM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],im=new Yt,ua=new X,yd=new X;function uM(i,t,e){let n=new $n,s=new zt,r=new zt,o=new ee,a=new Lr,l=new Vl,c={},h=e.maxTextureSize,d={[rs]:ln,[ln]:rs,[ve]:ve},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:aM,fragmentShader:lM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new _e;u.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(u,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let g=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Z0&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Oi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(I=>I.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,I=b.length;F<I;F++){let D=b[F],C=D.shadow;if(C===void 0){se("WebGLShadowMap:",D,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let N=C.getFrameExtents();s.multiply(N),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,C.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=U,C.map===null||R===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Nr){if(D.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new En(s.x,s.y,{format:ls,type:Bn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),C.map.texture.name=D.name+".shadowMap",C.map.depthTexture=new zi(s.x,s.y,Pn),C.map.depthTexture.name=D.name+".shadowMapDepth",C.map.depthTexture.format=xi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ee,C.map.depthTexture.magFilter=Ee}else D.isPointLight?(C.map=new fa(s.x),C.map.depthTexture=new Lo(s.x,oi)):(C.map=new En(s.x,s.y),C.map.depthTexture=new zi(s.x,s.y,oi)),C.map.depthTexture.name=D.name+".shadowMap",C.map.depthTexture.format=xi,this.type===Bs?(C.map.depthTexture.compareFunction=U?ud:hd,C.map.depthTexture.minFilter=Le,C.map.depthTexture.magFilter=Le):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Ee,C.map.depthTexture.magFilter=Ee);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let W=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();D.isPointLight!==!0&&C.updateMatrices(D,S);let H=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let G=0;G<W;G++){let V=C.getCamera(G);if(D.isPointLight){let B=C.camera,$=C.matrix,et=D.distance||B.far;et!==B.far&&(B.far=et,B.updateProjectionMatrix()),ua.setFromMatrixPosition(D.matrixWorld),B.position.copy(ua),yd.copy(B.position),yd.add(cM[G]),B.up.copy(hM[G]),B.lookAt(yd),B.updateMatrixWorld(),$.makeTranslation(-ua.x,-ua.y,-ua.z),im.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),C._frustum.setFromProjectionMatrix(im,B.coordinateSystem,B.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,G),i.clear();else{G===0&&(i.setRenderTarget(C.map),i.clear());let B=C.getViewport(G);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(o)}n=C.getFrustum(G),y(_,S,V,D,H,this.type)}C.isPointLightShadow!==!0&&this.type===Nr&&v(C,S),C.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,E,A)};function v(b,_){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new En(s.x,s.y,{format:ls,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,m,x,null)}function M(b,_,S,T){let E=null,A=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,R=_.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let I=F[R];I===void 0&&(I=E.clone(),F[R]=I,_.addEventListener("dispose",w)),E=I}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Nr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=S}return E}function y(b,_,S,T,E,A){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Nr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let F=t.update(b),I=b.material;if(Array.isArray(I)){let D=F.groups;for(let C=0,N=D.length;C<N;C++){let U=D[C],W=I[U.materialIndex];if(W&&W.visible){let H=M(b,W,T,A);b.onBeforeShadow(i,b,_,S,F,H,U),i.renderBufferDirect(S,null,F,H,b,U),b.onAfterShadow(i,b,_,S,F,H,U)}}}else if(I.visible){let D=M(b,I,T,A);b.onBeforeShadow(i,b,_,S,F,D,null),i.renderBufferDirect(S,null,F,D,b,null),b.onAfterShadow(i,b,_,S,F,D,null)}}let R=b.children;for(let F=0,I=R.length;F<I;F++)y(R[F],_,S,T,E,A)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let T=c[S],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function dM(i,t){function e(){let q=!1,gt=new ee,Pt=null,Dt=new ee(0,0,0,0);return{setMask:function(Ft){Pt!==Ft&&!q&&(i.colorMask(Ft,Ft,Ft,Ft),Pt=Ft)},setLocked:function(Ft){q=Ft},setClear:function(Ft,kt,ne,It,ce){ce===!0&&(Ft*=It,kt*=It,ne*=It),gt.set(Ft,kt,ne,It),Dt.equals(gt)===!1&&(i.clearColor(Ft,kt,ne,It),Dt.copy(gt))},reset:function(){q=!1,Pt=null,Dt.set(-1,0,0,0)}}}function n(){let q=!1,gt=!1,Pt=null,Dt=null,Ft=null;return{setReversed:function(kt){if(gt!==kt){let ne=t.get("EXT_clip_control");kt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),gt=kt;let It=Ft;Ft=null,this.setClear(It)}},getReversed:function(){return gt},setTest:function(kt){kt?tt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(kt){Pt!==kt&&!q&&(i.depthMask(kt),Pt=kt)},setFunc:function(kt){if(gt&&(kt=Tp[kt]),Dt!==kt){switch(kt){case vl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=kt}},setLocked:function(kt){q=kt},setClear:function(kt){Ft!==kt&&(Ft=kt,gt&&(kt=1-kt),i.clearDepth(kt))},reset:function(){q=!1,Pt=null,Dt=null,Ft=null,gt=!1}}}function s(){let q=!1,gt=null,Pt=null,Dt=null,Ft=null,kt=null,ne=null,It=null,ce=null;return{setTest:function(jt){q||(jt?tt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!q&&(i.stencilMask(jt),gt=jt)},setFunc:function(jt,Gt,he){(Pt!==jt||Dt!==Gt||Ft!==he)&&(i.stencilFunc(jt,Gt,he),Pt=jt,Dt=Gt,Ft=he)},setOp:function(jt,Gt,he){(kt!==jt||ne!==Gt||It!==he)&&(i.stencilOp(jt,Gt,he),kt=jt,ne=Gt,It=he)},setLocked:function(jt){q=jt},setClear:function(jt){ce!==jt&&(i.clearStencil(jt),ce=jt)},reset:function(){q=!1,gt=null,Pt=null,Dt=null,Ft=null,kt=null,ne=null,It=null,ce=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},m=new WeakMap,u=[],x=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new qt(0,0,0),T=0,E=!1,A=null,P=null,R=null,F=null,I=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,N=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),C=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),C=N>=2);let W=null,H={},G=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),B=new ee().fromArray(G),$=new ee().fromArray(V);function et(q,gt,Pt,Dt){let Ft=new Uint8Array(4),kt=i.createTexture();i.bindTexture(q,kt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Pt;ne++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(gt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return kt}let Z={};Z[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(yr),Vt(!1),Q(Gu),tt(i.CULL_FACE),Lt(Oi);function tt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function mt(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function bt(q,gt){return q===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===gt&&f[i.READ_FRAMEBUFFER]===gt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,gt),f[i.DRAW_FRAMEBUFFER]=gt,f[i.READ_FRAMEBUFFER]=gt,!0):f[q]===gt?!1:(i.bindFramebuffer(q,gt),f[q]=gt,!0)}function it(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),f[q]||null}function ut(q,gt){let Pt=u,Dt=!1;if(q){Pt=m.get(gt),Pt===void 0&&(Pt=[],m.set(gt,Pt));let Ft=q.textures;if(Pt.length!==Ft.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ne=Ft.length;kt<ne;kt++)Pt[kt]=i.COLOR_ATTACHMENT0+kt;Pt.length=Ft.length,Dt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Pt)}function Tt(q){return x!==q?(i.useProgram(q),x=q,!0):!1}let wt={[Bi]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};wt[j0]=i.MIN,wt[Q0]=i.MAX;let Nt={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[Qo]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ta]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(q,gt,Pt,Dt,Ft,kt,ne,It,ce,jt){if(q===Oi){p===!0&&(mt(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),q!==ec){if(q!==g||jt!==E){if((v!==Bi||w!==Bi)&&(i.blendEquation(i.FUNC_ADD),v=Bi,w=Bi),jt)switch(q){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",q);break}else switch(q){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",q);break}M=null,y=null,b=null,_=null,S.set(0,0,0),T=0,g=q,E=jt}return}Ft=Ft||gt,kt=kt||Pt,ne=ne||Dt,(gt!==v||Ft!==w)&&(i.blendEquationSeparate(wt[gt],wt[Ft]),v=gt,w=Ft),(Pt!==M||Dt!==y||kt!==b||ne!==_)&&(i.blendFuncSeparate(Nt[Pt],Nt[Dt],Nt[kt],Nt[ne]),M=Pt,y=Dt,b=kt,_=ne),(It.equals(S)===!1||ce!==T)&&(i.blendColor(It.r,It.g,It.b,ce),S.copy(It),T=ce),g=q,E=!1}function Ot(q,gt){q.side===ve?mt(i.CULL_FACE):tt(i.CULL_FACE);let Pt=q.side===ln;gt&&(Pt=!Pt),Vt(Pt),q.blending===Fr&&q.transparent===!1?Lt(Oi):Lt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Dt=q.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),st(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(q){A!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),A=q)}function Q(q){q!==$0?(tt(i.CULL_FACE),q!==P&&(q===Gu?i.cullFace(i.BACK):q===Y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),P=q}function yt(q){q!==R&&(C&&i.lineWidth(q),R=q)}function st(q,gt,Pt){q?(tt(i.POLYGON_OFFSET_FILL),(F!==gt||I!==Pt)&&(F=gt,I=Pt,o.getReversed()&&(gt=-gt,Pt=-Pt),i.polygonOffset(gt,Pt))):mt(i.POLYGON_OFFSET_FILL)}function xt(q){q?tt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function ft(q){q===void 0&&(q=i.TEXTURE0+D-1),W!==q&&(i.activeTexture(q),W=q)}function z(q,gt,Pt){Pt===void 0&&(W===null?Pt=i.TEXTURE0+D-1:Pt=W);let Dt=H[Pt];Dt===void 0&&(Dt={type:void 0,texture:void 0},H[Pt]=Dt),(Dt.type!==q||Dt.texture!==gt)&&(W!==Pt&&(i.activeTexture(Pt),W=Pt),i.bindTexture(q,gt||Z[q]),Dt.type=q,Dt.texture=gt)}function Y(){let q=H[W];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function rt(){try{i.texSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function O(){try{i.texStorage2D(...arguments)}catch(q){re("WebGLState:",q)}}function L(){try{i.texStorage3D(...arguments)}catch(q){re("WebGLState:",q)}}function K(){try{i.texImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function at(){try{i.texImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function dt(q){return d[q]!==void 0?d[q]:i.getParameter(q)}function Mt(q,gt){d[q]!==gt&&(i.pixelStorei(q,gt),d[q]=gt)}function St(q){B.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),B.copy(q))}function ct(q){$.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),$.copy(q))}function lt(q,gt){let Pt=c.get(gt);Pt===void 0&&(Pt=new WeakMap,c.set(gt,Pt));let Dt=Pt.get(q);Dt===void 0&&(Dt=i.getUniformBlockIndex(gt,q.name),i.uniformBlockBinding(gt,Dt,Dt),Pt.set(q,Dt))}function Et(q,gt,Pt){let Ft=c.get(gt).get(q);l[Ft]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Pt),l[Ft]=Pt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,H={},f={},l={},m=new WeakMap,u=[],x=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new qt(0,0,0),T=0,E=!1,A=null,P=null,R=null,F=null,I=null,B.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:mt,bindFramebuffer:bt,getBoundFramebuffer:it,drawBuffers:ut,useProgram:Tt,setBlending:Lt,setMaterial:Ot,setFlipSided:Vt,setCullFace:Q,setLineWidth:yt,setPolygonOffset:st,setScissorTest:xt,activeTexture:ft,bindTexture:z,unbindTexture:Y,compressedTexImage2D:ot,compressedTexImage3D:nt,texImage2D:K,texImage3D:at,pixelStorei:Mt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:Et,texStorage2D:O,texStorage3D:L,texSubImage2D:rt,texSubImage3D:Rt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ct,scissor:St,viewport:ct,reset:Ut}}function fM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,f,m=new WeakMap,u=new Set,x=new FinalizationRegistry(O=>u.delete(O)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,L){return p?new OffscreenCanvas(O,L):Mo("canvas")}function v(O,L,K){let at=1,dt=Ct(O);if((dt.width>K||dt.height>K)&&(at=K/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Mt=Math.floor(at*dt.width),St=Math.floor(at*dt.height);f===void 0&&(f=g(Mt,St));let ct=L?g(Mt,St):f;return ct.width=Mt,ct.height=St,ct.getContext("2d").drawImage(O,0,0,Mt,St),se("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Mt+"x"+St+")."),ct}else return"data"in O&&se("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function M(O){return O.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(O,L,K,at,dt,Mt=!1){if(O!==null){if(i[O]!==void 0)return i[O];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let St;at&&(St=t.get("EXT_texture_norm16"),St||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=L;if(L===i.RED&&(K===i.FLOAT&&(ct=i.R32F),K===i.HALF_FLOAT&&(ct=i.R16F),K===i.UNSIGNED_BYTE&&(ct=i.R8),K===i.UNSIGNED_SHORT&&St&&(ct=St.R16_EXT),K===i.SHORT&&St&&(ct=St.R16_SNORM_EXT)),L===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.R8UI),K===i.UNSIGNED_SHORT&&(ct=i.R16UI),K===i.UNSIGNED_INT&&(ct=i.R32UI),K===i.BYTE&&(ct=i.R8I),K===i.SHORT&&(ct=i.R16I),K===i.INT&&(ct=i.R32I)),L===i.RG&&(K===i.FLOAT&&(ct=i.RG32F),K===i.HALF_FLOAT&&(ct=i.RG16F),K===i.UNSIGNED_BYTE&&(ct=i.RG8),K===i.UNSIGNED_SHORT&&St&&(ct=St.RG16_EXT),K===i.SHORT&&St&&(ct=St.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RG8UI),K===i.UNSIGNED_SHORT&&(ct=i.RG16UI),K===i.UNSIGNED_INT&&(ct=i.RG32UI),K===i.BYTE&&(ct=i.RG8I),K===i.SHORT&&(ct=i.RG16I),K===i.INT&&(ct=i.RG32I)),L===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),K===i.UNSIGNED_INT&&(ct=i.RGB32UI),K===i.BYTE&&(ct=i.RGB8I),K===i.SHORT&&(ct=i.RGB16I),K===i.INT&&(ct=i.RGB32I)),L===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),K===i.UNSIGNED_INT&&(ct=i.RGBA32UI),K===i.BYTE&&(ct=i.RGBA8I),K===i.SHORT&&(ct=i.RGBA16I),K===i.INT&&(ct=i.RGBA32I)),L===i.RGB&&(K===i.UNSIGNED_SHORT&&St&&(ct=St.RGB16_EXT),K===i.SHORT&&St&&(ct=St.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),L===i.RGBA){let lt=Mt?bo:xe.getTransfer(dt);K===i.FLOAT&&(ct=i.RGBA32F),K===i.HALF_FLOAT&&(ct=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ct=lt===we?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&St&&(ct=St.RGBA16_EXT),K===i.SHORT&&St&&(ct=St.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,L){let K;return O?L===null||L===oi||L===Hs?K=i.DEPTH24_STENCIL8:L===Pn?K=i.DEPTH32F_STENCIL8:L===kr&&(K=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===oi||L===Hs?K=i.DEPTH_COMPONENT24:L===Pn?K=i.DEPTH_COMPONENT32F:L===kr&&(K=i.DEPTH_COMPONENT16),K}function S(O,L){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ee&&O.minFilter!==Le?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function T(O){let L=new WeakRef(O);n.get(O).__ref=L,u.add(L),x.register(O,L,L)}function E(O){let L=n.get(O).__ref;L!==void 0&&(u.delete(L),x.unregister(L))}function A(O){R(O.target)}function P(O){F(O.target)}function R(O){O.removeEventListener("dispose",A),E(O),D(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&d.delete(O)}function F(O){O.removeEventListener("dispose",P),E(O),N(O)}function I(){for(let O of u){let L=O.deref();L!==void 0&&(L.isRenderTarget===!0?F(L):R(L))}u.clear(),d.clear()}function D(O){let L=n.get(O);if(L.__webglInit===void 0)return;let K=O.source,at=m.get(K);if(at){let dt=at[L.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&C(O),Object.keys(at).length===0&&m.delete(K)}n.remove(O)}function C(O){let L=n.get(O);i.deleteTexture(L.__webglTexture);let K=O.source,at=m.get(K);delete at[L.__cacheKey],o.memory.textures--}function N(O){let L=n.get(O);L.__depthDisposeCallback&&L.__depthDisposeCallback();let K=O.depthTexture;if(K&&K.renderTarget===O&&R(K),O.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(L.__webglFramebuffer[dt]))for(let Mt=0;Mt<L.__webglFramebuffer[dt].length;Mt++)i.deleteFramebuffer(L.__webglFramebuffer[dt][Mt]);else i.deleteFramebuffer(L.__webglFramebuffer[dt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[dt])}else{if(Array.isArray(L.__webglFramebuffer))for(let dt=0;dt<L.__webglFramebuffer.length;dt++)i.deleteFramebuffer(L.__webglFramebuffer[dt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let dt=0;dt<L.__webglColorRenderbuffer.length;dt++)L.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[dt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let at=O.textures;for(let dt=0,Mt=at.length;dt<Mt;dt++){let St=n.get(at[dt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(at[dt])}n.remove(O)}let U=0;function W(){U=0}function H(){return U}function G(O){U=O}function V(){let O=U;return O>=s.maxTextures&&se("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,O}function B(O){let L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.mipmapsAutoUpdate),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function $(O,L){let K=n.get(O);if(O.isVideoTexture&&Rt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let at=O.image;if(at===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(K,O,L);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+L)}function et(O,L){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){Lt(K,O,L);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+L)}function Z(O,L){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){Lt(K,O,L);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+L)}function tt(O,L){let K=n.get(O);if(O.version>0&&K.__version!==O.version){Ot(K,O,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+L)}let mt={[Qi]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},bt={[Ee]:i.NEAREST,[ic]:i.NEAREST_MIPMAP_NEAREST,[nd]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[pp]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},it={[vp]:i.NEVER,[dd]:i.ALWAYS,[_p]:i.LESS,[hd]:i.LEQUAL,[yp]:i.EQUAL,[ud]:i.GEQUAL,[bp]:i.GREATER,[Mp]:i.NOTEQUAL};function ut(O,L){let K=L.magFilter,at=L.minFilter;if(L.type===Pn&&L.format!==xi&&L.format!==wi&&t.has("OES_texture_float_linear")===!1&&((K!==Ee||at!==Ee&&at!==ic)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ee,at=at!==Ee&&at!==Le&&L.mipmaps.length>0?ic:Ee),i.texParameteri(O,i.TEXTURE_WRAP_S,mt[L.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,mt[L.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,mt[L.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,bt[K]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,bt[at]),L.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,it[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ee||L.minFilter!==nd&&L.minFilter!==Cn||L.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Tt(O,L){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",A),T(L));let at=L.source,dt=m.get(at);dt===void 0&&(dt={},m.set(at,dt));let Mt=B(L);if(Mt!==O.__cacheKey){dt[Mt]===void 0&&(dt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),dt[Mt].usedTimes++;let St=dt[O.__cacheKey];St!==void 0&&(dt[O.__cacheKey].usedTimes--,St.usedTimes===0&&C(L)),O.__cacheKey=Mt,O.__webglTexture=dt[Mt].texture}return K}function wt(O,L,K){return Math.floor(Math.floor(O/K)/L)}function Nt(O,L,K,at){let Mt=O.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,K,at,L.data);else{Mt.sort((Ut,q)=>Ut.start-q.start);let St=0;for(let Ut=1;Ut<Mt.length;Ut++){let q=Mt[St],gt=Mt[Ut],Pt=q.start+q.count,Dt=wt(gt.start,L.width,4),Ft=wt(q.start,L.width,4);gt.start<=Pt+1&&Dt===Ft&&wt(gt.start+gt.count-1,L.width,4)===Dt?q.count=Math.max(q.count,gt.start+gt.count-q.start):(++St,Mt[St]=gt)}Mt.length=St+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Ut=0,q=Mt.length;Ut<q;Ut++){let gt=Mt[Ut],Pt=Math.floor(gt.start/4),Dt=Math.ceil(gt.count/4),Ft=Pt%L.width,kt=Math.floor(Pt/L.width),ne=Dt,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,kt,ne,It,K,at,L.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Lt(O,L,K){let at=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(at=i.TEXTURE_3D);let dt=Tt(O,L),Mt=L.source;e.bindTexture(at,O.__webglTexture,i.TEXTURE0+K);let St=n.get(Mt);if(Mt.version!==St.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let It=xe.getPrimaries(xe.workingColorSpace),ce=L.colorSpace===In?null:xe.getPrimaries(L.colorSpace),jt=L.colorSpace===In||It===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let lt=v(L.image,!1,s.maxTextureSize);lt=At(L,lt);let Et=r.convert(L.format,L.colorSpace),Ut=r.convert(L.type),q=b(L.internalFormat,Et,Ut,L.normalized,L.colorSpace,L.isVideoTexture);ut(at,L);let gt,Pt=L.mipmaps,Dt=L.isVideoTexture!==!0,Ft=St.__version===void 0||dt===!0,kt=Mt.dataReady,ne=S(L,lt);if(L.isDepthTexture)q=_(L.format===wi,L.type),Ft&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,q,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,q,lt.width,lt.height,0,Et,Ut,null));else if(L.isDataTexture)if(Pt.length>0){Dt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ne,q,Pt[0].width,Pt[0].height);for(let It=0,ce=Pt.length;It<ce;It++)gt=Pt[It],Dt?kt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,gt.width,gt.height,Et,Ut,gt.data):e.texImage2D(i.TEXTURE_2D,It,q,gt.width,gt.height,0,Et,Ut,gt.data);L.generateMipmaps=!1}else Dt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ne,q,lt.width,lt.height),kt&&Nt(L,lt,Et,Ut)):e.texImage2D(i.TEXTURE_2D,0,q,lt.width,lt.height,0,Et,Ut,lt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Dt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,q,Pt[0].width,Pt[0].height,lt.depth);for(let It=0,ce=Pt.length;It<ce;It++)if(gt=Pt[It],L.format!==Qe)if(Et!==null)if(Dt){if(kt)if(L.layerUpdates.size>0){let jt=vd(gt.width,gt.height,L.format,L.type);for(let Gt of L.layerUpdates){let he=gt.data.subarray(Gt*jt/gt.data.BYTES_PER_ELEMENT,(Gt+1)*jt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,Gt,gt.width,gt.height,1,Et,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,gt.width,gt.height,lt.depth,Et,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,q,gt.width,gt.height,lt.depth,0,gt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,gt.width,gt.height,lt.depth,Et,Ut,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,q,gt.width,gt.height,lt.depth,0,Et,Ut,gt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Dt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ne,q,Pt[0].width,Pt[0].height);for(let It=0,ce=Pt.length;It<ce;It++)gt=Pt[It],L.format!==Qe?Et!==null?Dt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,gt.width,gt.height,Et,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,q,gt.width,gt.height,0,gt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?kt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,gt.width,gt.height,Et,Ut,gt.data):e.texImage2D(i.TEXTURE_2D,It,q,gt.width,gt.height,0,Et,Ut,gt.data)}else if(L.isDataArrayTexture)if(Dt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,q,lt.width,lt.height,lt.depth),kt)if(L.layerUpdates.size>0){let It=vd(lt.width,lt.height,L.format,L.type);for(let ce of L.layerUpdates){let jt=lt.data.subarray(ce*It/lt.data.BYTES_PER_ELEMENT,(ce+1)*It/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,lt.width,lt.height,1,Et,Ut,jt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,Ut,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,lt.width,lt.height,lt.depth,0,Et,Ut,lt.data);else if(L.isData3DTexture)Dt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ne,q,lt.width,lt.height,lt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,Ut,lt.data)):e.texImage3D(i.TEXTURE_3D,0,q,lt.width,lt.height,lt.depth,0,Et,Ut,lt.data);else if(L.isFramebufferTexture){if(Ft)if(Dt)e.texStorage2D(i.TEXTURE_2D,ne,q,lt.width,lt.height);else{let It=lt.width,ce=lt.height;for(let jt=0;jt<ne;jt++)e.texImage2D(i.TEXTURE_2D,jt,q,It,ce,0,Et,Ut,null),It>>=1,ce>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let It=i.canvas;if(It.getAttribute("content")!=="drawable"&&It.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==It){It.appendChild(lt),d.add(L),It.onpaint=he=>{let $e=he.changedElements;for(let jn of d)$e.includes(jn.image)&&(jn.needsUpdate=!0)},It.requestPaint();return}let ce;try{ce=It.getElementImageDefaultSize(lt)}catch(he){if(he.name!=="InvalidStateError")throw he;It.requestPaint();return}let jt=Math.ceil(ce.width),Gt=Math.ceil(ce.height);if(jt===0||Gt===0)return;(Ft||O.__width!==jt||O.__height!==Gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Gt,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=jt,O.__height=Gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:jt,height:Gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Dt&&Ft){let It=Ct(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ne,q,It.width,It.height)}for(let It=0,ce=Pt.length;It<ce;It++)gt=Pt[It],Dt?kt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Et,Ut,gt):e.texImage2D(i.TEXTURE_2D,It,q,Et,Ut,gt);L.generateMipmaps=!1}else if(Dt){if(Ft){let It=Ct(lt);e.texStorage2D(i.TEXTURE_2D,ne,q,It.width,It.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ut,lt)}else e.texImage2D(i.TEXTURE_2D,0,q,Et,Ut,lt);M(L)&&L.mipmapsAutoUpdate===!0&&y(at),St.__version=Mt.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function Ot(O,L,K){if(L.image.length!==6)return;let at=Tt(O,L),dt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let Mt=n.get(dt);if(dt.version!==Mt.__version||at===!0){e.activeTexture(i.TEXTURE0+K);let St=xe.getPrimaries(xe.workingColorSpace),ct=L.colorSpace===In?null:xe.getPrimaries(L.colorSpace),lt=L.colorSpace===In||St===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Et=L.isCompressedTexture||L.image[0].isCompressedTexture,Ut=L.image[0]&&L.image[0].isDataTexture,q=[];for(let Gt=0;Gt<6;Gt++)!Et&&!Ut?q[Gt]=v(L.image[Gt],!0,s.maxCubemapSize):q[Gt]=Ut?L.image[Gt].image:L.image[Gt],q[Gt]=At(L,q[Gt]);let gt=q[0],Pt=r.convert(L.format,L.colorSpace),Dt=r.convert(L.type),Ft=b(L.internalFormat,Pt,Dt,L.normalized,L.colorSpace),kt=L.isVideoTexture!==!0,ne=Mt.__version===void 0||at===!0,It=dt.dataReady,ce=S(L,gt);ut(i.TEXTURE_CUBE_MAP,L);let jt;if(L.isDepthTexture){if(Ft=_(L.format===wi,L.type),ne)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,gt.width,gt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,gt.width,gt.height,0,Pt,Dt,null)}else if(Et){kt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ft,gt.width,gt.height);for(let Gt=0;Gt<6;Gt++){jt=q[Gt].mipmaps;for(let he=0;he<jt.length;he++){let $e=jt[he];L.format!==Qe?Pt!==null?kt?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,$e.width,$e.height,Pt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,Ft,$e.width,$e.height,0,$e.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,$e.width,$e.height,Pt,Dt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,Ft,$e.width,$e.height,0,Pt,Dt,$e.data)}}}else{if(jt=L.mipmaps,kt&&ne){jt.length>0&&ce++;let Gt=Ct(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ft,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Ut){kt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,q[Gt].width,q[Gt].height,Pt,Dt,q[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,q[Gt].width,q[Gt].height,0,Pt,Dt,q[Gt].data);for(let he=0;he<jt.length;he++){let jn=jt[he].image[Gt].image;kt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,jn.width,jn.height,Pt,Dt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,Ft,jn.width,jn.height,0,Pt,Dt,jn.data)}}else{kt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Pt,Dt,q[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ft,Pt,Dt,q[Gt]);for(let he=0;he<jt.length;he++){let $e=jt[he];kt?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,Pt,Dt,$e.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,Ft,Pt,Dt,$e.image[Gt])}}}M(L)&&L.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=dt.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function Vt(O,L,K,at,dt,Mt){let St=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),lt=b(K.internalFormat,St,ct,K.normalized,K.colorSpace),Et=n.get(L),Ut=n.get(K);if(Ut.__renderTarget=L,!Et.__hasExternalTextures){let q=Math.max(1,L.width>>Mt),gt=Math.max(1,L.height>>Mt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Mt,lt,q,gt,L.depth,0,St,ct,null):e.texImage2D(dt,Mt,lt,q,gt,0,St,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),rt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,Ut.__webglTexture,0,nt(L)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,Ut.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(O,L,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),L.depthBuffer){let at=L.depthTexture,dt=at&&at.isDepthTexture?at.type:null,Mt=_(L.stencilBuffer,dt),St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(L),Mt,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(L),Mt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,O)}else{let at=L.textures;for(let dt=0;dt<at.length;dt++){let Mt=at[dt],St=r.convert(Mt.format,Mt.colorSpace),ct=r.convert(Mt.type),lt=b(Mt.internalFormat,St,ct,Mt.normalized,Mt.colorSpace);rt(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(L),lt,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(L),lt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,lt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(O,L,K){let at=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(L.depthTexture);dt.__renderTarget=L;let Mt=at?L.depthTexture.image[0]:L.depthTexture.image;(!dt.__webglTexture||Mt.width!==L.width||Mt.height!==L.height)&&(Mt.width=L.width,Mt.height=L.height,L.depthTexture.needsUpdate=!0),at?tt(L.depthTexture,0):$(L.depthTexture,0);let St=dt.__webglTexture,ct=nt(L),lt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Et=L.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===xi)rt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,lt,St,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Et,lt,St,0);else if(L.depthTexture.format===wi)rt(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,lt,St,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Et,lt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(O){let L=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==O.depthTexture){let at=O.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),at){let dt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),L.__depthDisposeCallback=dt}L.__boundDepthTexture=at}if(O.depthTexture&&!L.__autoAllocateDepthBuffer)if(K)for(let at=0;at<6;at++)yt(L.__webglFramebuffer[at],O,at);else O.texture.mipmaps.length>0?yt(L.__webglFramebuffer[0],O,0):yt(L.__webglFramebuffer,O,0);else if(K){L.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[at]),L.__webglDepthbuffer[at]===void 0)L.__webglDepthbuffer[at]=i.createRenderbuffer(),Q(L.__webglDepthbuffer[at],O,!1);else{let dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=L.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Q(L.__webglDepthbuffer,O,!1);else{let dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(O,L,K){let at=n.get(O);L!==void 0&&Vt(at.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&st(O)}function ft(O){let L=O.texture,K=n.get(O),at=n.get(L);O.addEventListener("dispose",P),T(O);let dt=O.textures,Mt=O.isWebGLCubeRenderTarget===!0,St=dt.length>1;if(St||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=L.version,o.memory.textures++),Mt){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let lt=0;lt<L.mipmaps.length;lt++)K.__webglFramebuffer[ct][lt]=i.createFramebuffer()}else K.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(L.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<L.mipmaps.length;ct++)K.__webglFramebuffer[ct]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(St)for(let ct=0,lt=dt.length;ct<lt;ct++){let Et=n.get(dt[ct]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&rt(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let lt=dt[ct];K.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let Et=r.convert(lt.format,lt.colorSpace),Ut=r.convert(lt.type),q=b(lt.internalFormat,Et,Ut,lt.normalized,lt.colorSpace,O.isXRRenderTarget===!0),gt=nt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,q,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ut(i.TEXTURE_CUBE_MAP,L);for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0)for(let lt=0;lt<L.mipmaps.length;lt++)Vt(K.__webglFramebuffer[ct][lt],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,lt);else Vt(K.__webglFramebuffer[ct],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);M(L)?y(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ct=0,lt=dt.length;ct<lt;ct++){let Et=dt[ct],Ut=n.get(Et),q=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(q=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,Ut.__webglTexture),ut(q,Et),Vt(K.__webglFramebuffer,O,Et,i.COLOR_ATTACHMENT0+ct,q,0),M(Et)&&y(q)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ct=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,at.__webglTexture),ut(ct,L),L.mipmaps.length>0)for(let lt=0;lt<L.mipmaps.length;lt++)Vt(K.__webglFramebuffer[lt],O,L,i.COLOR_ATTACHMENT0,ct,lt);else Vt(K.__webglFramebuffer,O,L,i.COLOR_ATTACHMENT0,ct,0);M(L)?y(ct):L.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&st(O)}function z(O){let L=O.textures;for(let K=0,at=L.length;K<at;K++){let dt=L[K];if(M(dt)&&dt.mipmapsAutoUpdate===!0){let Mt=w(O),St=n.get(dt).__webglTexture;e.bindTexture(Mt,St),y(Mt),e.unbindTexture()}}}let Y=[];function ot(O){if(O.samples>0){if(rt(O)===!1){let L=O.textures,K=O.width,at=O.height,dt=i.COLOR_BUFFER_BIT,Mt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(O),ct=L.length>1;if(ct)for(let Et=0;Et<L.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Et=0;Et<L.length;Et++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Ut=n.get(L[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,K,at,0,0,K,at,dt,i.NEAREST),l===!0&&(Y.length=0,Y.push(i.COLOR_ATTACHMENT0+Et),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Y.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Et=0;Et<L.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Ut=n.get(L[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function nt(O){return Math.min(s.maxSamples,O.samples)}function rt(O){let L=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Rt(O){let L=o.render.frame;h.get(O)!==L&&(h.set(O,L),O.update())}function At(O,L){let K=O.colorSpace,at=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==yo&&K!==In&&(xe.getTransfer(K)===we?(at!==Qe||dt!==Ge)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",K)),L}function Ct(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=W,this.getTextureUnits=H,this.setTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=et,this.setTexture3D=Z,this.setTextureCube=tt,this.rebindTextures=xt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=rt,this.dispose=I}function pM(i,t){function e(n,s=In){let r,o=xe.getTransfer(s);if(n===Ge)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===ld)return i.RGB;if(n===Qe)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===as)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===vc||n===la||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===bc||n===Mc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Fc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===zc||n===ca||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Do(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,u=null,x=typeof XRWebGLBinding<"u",p=new Rd,g={},v=e.getContextAttributes(),M=null,y=null,w=[],b=[],_=new zt,S=null,T=null,E=new Sn;E.viewport=new ee;let A=new Sn;A.viewport=new ee;let P=[E,A],R=new tc,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=w[B];return $===void 0&&($=new Sr,w[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=w[B];return $===void 0&&($=new Sr,w[B]=$),$.getGripSpace()},this.getHand=function(B){let $=w[B];return $===void 0&&($=new Sr,w[B]=$),$.getHandSpace()};function D(B){let $=b.indexOf(B.inputSource);if($===-1)return;let et=w[$];et!==void 0&&(et.update(B.inputSource,B.frame,c||o),et.dispatchEvent({type:B.type,data:B.inputSource}))}function C(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",N);for(let B=0;B<w.length;B++){let $=b[B];$!==null&&(b[B]=null,w[B].disconnect($))}F=null,I=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(M),m=null,f=null,d=null,s=null,y=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),T!==null){let B=T.camera;B.fov=T.fov,B.zoom=T.zoom,B.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",C),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Z=null,tt=null;v.depth&&(tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?wi:xi,Z=v.stencil?Hs:oi);let mt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new En(f.textureWidth,f.textureHeight,{format:Qe,type:Ge,depthTexture:new zi(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new En(m.framebufferWidth,m.framebufferHeight,{format:Qe,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(B){for(let $=0;$<B.removed.length;$++){let et=B.removed[$],Z=b.indexOf(et);Z>=0&&(b[Z]=null,w[Z].disconnect(et))}for(let $=0;$<B.added.length;$++){let et=B.added[$],Z=b.indexOf(et);if(Z===-1){for(let mt=0;mt<w.length;mt++)if(mt>=b.length){b.push(et),Z=mt;break}else if(b[mt]===null){b[mt]=et,Z=mt;break}if(Z===-1)break}let tt=w[Z];tt&&tt.connect(et)}}function U(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let $=B.near,et=B.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(et=p.depthFar)),R.near=A.near=E.near=$,R.far=A.far=E.far=et,(F!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,I=R.far),R.layers.mask=B.layers.mask|6,E.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Z=B.parent,tt=R.cameras;U(R,Z);for(let mt=0;mt<tt.length;mt++)U(tt[mt],Z);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&B.isPerspectiveCamera&&(T={camera:B,fov:B.fov,zoom:B.zoom}),W(B,R,Z)};function W(B,$,et){et===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(et.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Tl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(B){return g[B]};let H=null;function G(B,$){if(h=$.getViewerPose(c||o),u=$,h!==null){let et=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Z=!1;et.length!==R.cameras.length&&(R.cameras.length=0,Z=!0);for(let it=0;it<et.length;it++){let ut=et[it],Tt=null;if(m!==null)Tt=m.getViewport(ut);else{let Nt=d.getViewSubImage(f,ut);Tt=Nt.viewport,it===0&&(t.setRenderTargetTextures(y,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(y))}let wt=P[it];wt===void 0&&(wt=new Sn,wt.layers.enable(it),wt.viewport=new ee,P[it]=wt),wt.matrix.fromArray(ut.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ut.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),it===0&&(R.matrix.copy(wt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Z===!0&&R.cameras.push(wt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let it=d.getDepthInformation(et[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let it=0;it<et.length;it++){let ut=et[it].camera;if(ut){let Tt=g[ut];Tt||(Tt=new Do,g[ut]=Tt);let wt=d.getCameraImage(ut);Tt.sourceTexture=wt}}}}for(let et=0;et<w.length;et++){let Z=b[et],tt=w[et];Z!==null&&tt!==void 0&&tt.update(Z,$,c||o)}H&&H(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),u=null}let V=new sm;V.setAnimationLoop(G),this.setAnimationLoop=function(B){H=B},this.dispose=function(){}}},xM=new Yt,pm=new ae;pm.set(-1,0,0,0,1,0,0,0,1);function vM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,md(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),u(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _M(i,t,e,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(u(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let T=0,E=S.length;T<E;T++)h(S[T],b,T,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(f(v,M,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let T=0;T<_.length;T++){let E=_[T],A=x(E,!0);d(E,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,w){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],T=!1;for(let E=0;E<b.length;E++)m(b[E],S,E)===!0&&(T=!0);return T}return m(b,w,_)}function m(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function u(v){let M=v.uniforms,y=0,w=16;for(let _=0,S=M.length;_<S;_++){let T=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,A=T.length;E<A;E++){let P=T[E],R=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(M[_])||Array.isArray(P.value),I=y;for(let C=0,N=R.length;C<N;C++){let U=R[C],W=x(U,F),H=y%w,G=H%W.boundary,V=H+G;y+=G,V!==0&&w-V<W.storage&&(y+=w-V),C===0&&(I=y),y+=W.storage}let D=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new D((y-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):se("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function bM(){return Si===null&&(Si=new gn(yM,16,16,ls,Bn),Si.name="DFG_LUT",Si.minFilter=Le,Si.magFilter=Le,Si.wrapS=mn,Si.wrapT=mn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var $c=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Ge}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let x=m,p=new Set([cc,lc,ac]),g=new Set([Ge,oi,kr,Hs,rc,oc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,P=null,R=null,F=null,I=null;this._outputColorSpace=wn;let D=0,C=0,N=null,U=-1,W=null,H=new ee,G=new ee,V=null,B=new qt(0),$=0,et=e.width,Z=e.height,tt=1,mt=null,bt=null,it=new ee(0,0,et,Z),ut=new ee(0,0,et,Z),Tt=!1,wt=new $n,Nt=new Ll,Lt=!1,Ot=!1,Vt=new Yt,Q=new X,yt=new ee,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function ft(){return N===null?tt:1}let z=n;function Y(k,J){return e.getContext(k,J)}let ot,nt,rt,Rt,At,Ct,O,L,K,at,dt,Mt,St,ct,lt,Et,Ut,q,gt,Pt,Dt,Ft,kt;try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),z===null){let J="webgl2";if(z=Y(J,k),z===null)throw Y(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(k){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),re("WebGLRenderer: "+k.message),k}function ne(){ot=new Ly(z),ot.init(),Dt=new pM(z,ot),nt=new by(z,ot,t,Dt),rt=new dM(z,ot),nt.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),R=z.createFramebuffer(),F=z.createFramebuffer(),I=z.createFramebuffer(),Rt=new Fy(z),At=new jb,Ct=new fM(z,ot,rt,At,nt,Dt,Rt),O=new Iy(E),L=new N1(z),Ft=new _y(z,L),K=new Dy(z,L,Rt,Ft),at=new Uy(z,K,L,Ft,Rt),q=new ky(z,nt,Ct),lt=new My(At),dt=new Jb(E,O,ot,nt,Ft,lt),Mt=new vM(E,At),St=new tM,ct=new oM(ot),Ut=new vy(E,O,rt,at,u,l),Et=new uM(E,at,nt),kt=new _M(z,Rt,nt,rt),gt=new yy(z,ot,Rt),Pt=new Ny(z,ot,Rt),Rt.programs=dt.programs,E.capabilities=nt,E.extensions=ot,E.properties=At,E.renderLists=St,E.shadowMap=Et,E.state=rt,E.info=Rt}x!==Ge&&(T=new Oy(x,e.width,e.height,a,s,r));let It=new Cd(E,z);this.xr=It,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let k=ot.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ot.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(k){k===void 0||k===tt||(tt=k,this.setSize(et,Z,!1))},this.getSize=function(k){return k.set(et,Z)},this.setSize=function(k,J,vt=!0){if(It.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}et=k,Z=J,e.width=Math.floor(k*tt),e.height=Math.floor(J*tt),vt===!0&&(e.style.width=k+"px",e.style.height=J+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,k,J)},this.getDrawingBufferSize=function(k){return k.set(et*tt,Z*tt).floor()},this.setDrawingBufferSize=function(k,J,vt){et=k,Z=J,tt=vt,e.width=Math.floor(k*vt),e.height=Math.floor(J*vt),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,k,J)},this.setEffects=function(k){if(x===Ge){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let J=0;J<k.length;J++)if(k[J].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(H)},this.getViewport=function(k){return k.copy(it)},this.setViewport=function(k,J,vt,ht){k.isVector4?it.set(k.x,k.y,k.z,k.w):it.set(k,J,vt,ht),rt.viewport(H.copy(it).multiplyScalar(ft()).round())},this.getScissor=function(k){return k.copy(ut)},this.setScissor=function(k,J,vt,ht){k.isVector4?ut.set(k.x,k.y,k.z,k.w):ut.set(k,J,vt,ht),rt.scissor(G.copy(ut).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(k){rt.setScissorTest(Tt=k)},this.setOpaqueSort=function(k){mt=k},this.setTransparentSort=function(k){bt=k},this.getClearColor=function(k){return k.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(k=!0,J=!0,vt=!0){let ht=0;if(k){let pt=!1;if(N!==null){let Bt=N.texture.format;pt=p.has(Bt)}if(pt){let Bt=N.texture.type,Zt=g.has(Bt),Ht=Ut.getClearColor(),Xt=Ut.getClearAlpha(),ie=Ht.r,oe=Ht.g,ge=Ht.b;Zt?(v[0]=ie,v[1]=oe,v[2]=ge,v[3]=Xt,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=ie,M[1]=oe,M[2]=ge,M[3]=Xt,z.clearBufferiv(z.COLOR,0,M))}else ht|=z.COLOR_BUFFER_BIT}J&&(ht|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ht|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&z.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),P=k},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),T!==null&&T.dispose(),Ut.dispose(),St.dispose(),ct.dispose(),Ct.dispose(),At.dispose(),O.dispose(),at.dispose(),K.dispose(),Ft.dispose(),kt.dispose(),dt.dispose(),It.dispose(),It.removeEventListener("sessionstart",qf),It.removeEventListener("sessionend",$f),Es.stop()};function ce(k){k.preventDefault(),wo("WebGLRenderer: Context Lost."),A=!0}function jt(){wo("WebGLRenderer: Context Restored."),A=!1;let k=Rt.autoReset,J=Et.enabled,vt=Et.autoUpdate,ht=Et.needsUpdate,pt=Et.type;ne(),Rt.autoReset=k,Et.enabled=J,Et.autoUpdate=vt,Et.needsUpdate=ht,Et.type=pt}function Gt(k){re("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function he(k){let J=k.target;J.removeEventListener("dispose",he),$e(J)}function $e(k){jn(k),At.remove(k)}function jn(k){let J=At.get(k).programs;J!==void 0&&(J.forEach(function(vt){dt.releaseProgram(vt)}),(k.isShaderMaterial||k.isNodeMaterial)&&dt.releaseShaderCache(k))}this.renderBufferDirect=function(k,J,vt,ht,pt,Bt){J===null&&(J=st);let Zt=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Ht=yx(k,J,vt,ht,pt);rt.setMaterial(ht,Zt);let Xt=vt.index,ie=1;if(ht.wireframe===!0){if(Xt=K.getWireframeAttribute(vt),Xt===void 0)return;ie=2}let oe=vt.drawRange,ge=vt.attributes.position,Jt=oe.start*ie,fe=(oe.start+oe.count)*ie;Bt!==null&&(Jt=Math.max(Jt,Bt.start*ie),fe=Math.min(fe,(Bt.start+Bt.count)*ie)),Xt!==null?(Jt=Math.max(Jt,0),fe=Math.min(fe,Xt.count)):ge!=null&&(Jt=Math.max(Jt,0),fe=Math.min(fe,ge.count));let He=fe-Jt;if(He<0||He===1/0)return;Ft.setup(pt,ht,Ht,vt,Xt);let Ae,Te=gt;if(Xt!==null&&(Ae=L.get(Xt),Te=Pt,Te.setIndex(Ae)),pt.isMesh)ht.wireframe===!0?(rt.setLineWidth(ht.wireframeLinewidth*ft()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(pt.isLine){let un=ht.linewidth;un===void 0&&(un=1),rt.setLineWidth(un*ft()),pt.isLineSegments?Te.setMode(z.LINES):pt.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else pt.isPoints?Te.setMode(z.POINTS):pt.isSprite&&Te.setMode(z.TRIANGLES);if(pt.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Te.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let un=pt._multiDrawStarts,Kt=pt._multiDrawCounts,bn=pt._multiDrawCount,Me=Xt?L.get(Xt).bytesPerElement:1,Ts=At.get(ht).currentProgram.getUniforms();for(let dn=0;dn<bn;dn++)Ts.setValue(z,"_gl_DrawID",dn),Te.render(un[dn]/Me,Kt[dn])}else if(pt.isInstancedMesh)Te.renderInstances(Jt,He,pt.count);else if(vt.isInstancedBufferGeometry){let un=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Kt=Math.min(vt.instanceCount,un);Te.renderInstances(Jt,He,Kt)}else Te.render(Jt,He)};function Xf(k,J,vt,ht){P!==null&&k.isNodeMaterial&&P.setObject(ht,k),Lt===!0&&lt.setState(k,vt,!1),k.transparent===!0&&k.side===ve&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,ro(k,J,ht),k.side=rs,k.needsUpdate=!0,ro(k,J,ht),k.side=ve):ro(k,J,ht)}this.compile=function(k,J,vt=null){vt===null&&(vt=k),P!==null&&P.renderStart(k,J,vt),b=ct.get(vt),b.init(J),S.push(b),vt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(J.layers)&&(b.pushLight(pt),pt.castShadow&&b.pushShadow(pt))}),k!==vt&&k.traverseVisible(function(pt){pt.isLight&&pt.layers.test(J.layers)&&(b.pushLight(pt),pt.castShadow&&b.pushShadow(pt))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),Ot=this.localClippingEnabled,Lt=lt.init(this.clippingPlanes,Ot),Lt===!0&&lt.setGlobalState(this.clippingPlanes,J),P!==null&&Et.render(b.state.shadowsArray,vt,J);let ht=new Set;return k.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Bt=pt.material;if(Bt)if(Array.isArray(Bt))for(let Zt=0;Zt<Bt.length;Zt++){let Ht=Bt[Zt];Xf(Ht,vt,J,pt),ht.add(Ht)}else Xf(Bt,vt,J,pt),ht.add(Bt)}),b=S.pop(),P!==null&&P.renderEnd(),ht},this.compileAsync=function(k,J,vt=null){let ht=this.compile(k,J,vt);return new Promise(pt=>{function Bt(){if(ht.forEach(function(Zt){let Xt=At.get(Zt).currentProgram;(Xt===void 0||Xt.isReady())&&ht.delete(Zt)}),ht.size===0){pt(k);return}setTimeout(Bt,10)}ot.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let tu=null;function vx(k){tu&&tu(k)}function qf(){Es.stop()}function $f(){Es.start()}let Es=new sm;Es.setAnimationLoop(vx),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(k){tu=k,It.setAnimationLoop(k),k===null?Es.stop():Es.start()},It.addEventListener("sessionstart",qf),It.addEventListener("sessionend",$f),this.render=function(k,J){if(J!==void 0&&J.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(k,J);let vt=It.enabled===!0&&It.isPresenting===!0,ht=T!==null&&(N===null||vt)&&T.begin(E,N);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(J),J=It.getCamera()),k.isScene===!0&&k.onBeforeRender(E,k,J,N),b=ct.get(k,S.length),b.init(J),b.state.textureUnits=Ct.getTextureUnits(),S.push(b),Vt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Nt.setFromArrayCamera(J):wt.setFromProjectionMatrix(Vt,Xn,J.reversedDepth),Ot=this.localClippingEnabled,Lt=lt.init(this.clippingPlanes,Ot),w=St.get(k,_.length),w.init(),_.push(w),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Zt=E.xr.getDepthSensingMesh();Zt!==null&&eu(Zt,J,-1/0,E.sortObjects)}eu(k,J,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(mt,bt),xt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,xt&&Ut.addToRenderList(w,k),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&lt.beginShadows();let pt=b.state.shadowsArray;if(Et.render(pt,k,J),Lt===!0&&lt.endShadows(),(ht&&T.hasRenderPass())===!1){let Zt=w.opaque,Ht=w.transmissive;if(b.setupLights(),J.isArrayCamera){let Xt=J.cameras;if(Ht.length>0)for(let ie=0,oe=Xt.length;ie<oe;ie++){let ge=Xt[ie];Zf(Zt,Ht,k,ge)}xt&&Ut.render(k);for(let ie=0,oe=Xt.length;ie<oe;ie++){let ge=Xt[ie];Yf(w,k,ge,ge.viewport)}}else Ht.length>0&&Zf(Zt,Ht,k,J),xt&&Ut.render(k),Yf(w,k,J)}N!==null&&C===0&&(Ct.updateMultisampleRenderTarget(N),Ct.updateRenderTargetMipmap(N)),ht&&T.end(E),k.isScene===!0&&k.onAfterRender(E,k,J),Ft.resetDefaultState(),U=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],Ct.setTextureUnits(b.state.textureUnits),Lt===!0&&lt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,P!==null&&P.renderEnd()};function eu(k,J,vt,ht){if(k.visible===!1)return;if(k.layers.test(J.layers)){if(k.isGroup)vt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(J);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){let Zt=J.isArrayCamera?Nt:wt;if(!k.frustumCulled||k.intersectsFrustum(Zt)){ht&&yt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Vt);let Ht=at.update(k),Xt=k.material;Xt.visible&&w.push(k,Ht,Xt,vt,yt.z,null,J)}}else if(k.isMesh||k.isLine||k.isPoints){let Zt=J.isArrayCamera?Nt:wt;if(!k.frustumCulled||k.intersectsFrustum(Zt)){let Ht=at.update(k),Xt=k.material;if(ht&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),yt.copy(k.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),yt.copy(Ht.boundingSphere.center)),yt.applyMatrix4(k.matrixWorld).applyMatrix4(Vt)),Array.isArray(Xt)){let ie=Ht.groups;for(let oe=0,ge=ie.length;oe<ge;oe++){let Jt=ie[oe],fe=Xt[Jt.materialIndex];fe&&fe.visible&&w.push(k,Ht,fe,vt,yt.z,Jt,J)}}else Xt.visible&&w.push(k,Ht,Xt,vt,yt.z,null,J)}}}let Bt=k.children;for(let Zt=0,Ht=Bt.length;Zt<Ht;Zt++)eu(Bt[Zt],J,vt,ht)}function Yf(k,J,vt,ht){let{opaque:pt,transmissive:Bt,transparent:Zt}=k;b.setupLightsView(vt),Lt===!0&&lt.setGlobalState(E.clippingPlanes,vt),ht&&rt.viewport(H.copy(ht)),pt.length>0&&Ua(pt,J,vt),Bt.length>0&&Ua(Bt,J,vt),Zt.length>0&&Ua(Zt,J,vt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Zf(k,J,vt,ht){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ht.id]===void 0){let Jt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ht.id]=new En(1,1,{generateMipmaps:!0,type:Jt?Bn:Ge,minFilter:Cn,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[ht.id],Zt=ht.viewport||H;Bt.setSize(Zt.z*E.transmissionResolutionScale,Zt.w*E.transmissionResolutionScale);let Ht=E.getRenderTarget(),Xt=E.getActiveCubeFace(),ie=E.getActiveMipmapLevel();E.setRenderTarget(Bt),E.getClearColor(B),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),xt&&Ut.render(vt);let oe=E.toneMapping;E.toneMapping=Mi;let ge=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),b.setupLightsView(ht),Lt===!0&&lt.setGlobalState(E.clippingPlanes,ht),Ua(k,vt,ht),Ct.updateMultisampleRenderTarget(Bt),Ct.updateRenderTargetMipmap(Bt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let fe=0,He=J.length;fe<He;fe++){let Ae=J[fe],{object:Te,geometry:un,material:Kt,group:bn}=Ae;if(Kt.side===ve&&Te.layers.test(ht.layers)){let Me=Kt.side;Kt.side=ln,Kt.needsUpdate=!0,Kf(Te,vt,ht,un,Kt,bn),Kt.side=Me,Kt.needsUpdate=!0,Jt=!0}}Jt===!0&&(Ct.updateMultisampleRenderTarget(Bt),Ct.updateRenderTargetMipmap(Bt))}E.setRenderTarget(Ht,Xt,ie),E.setClearColor(B,$),ge!==void 0&&(ht.viewport=ge),E.toneMapping=oe}function Ua(k,J,vt){let ht=J.isScene===!0?J.overrideMaterial:null;for(let pt=0,Bt=k.length;pt<Bt;pt++){let Zt=k[pt],{object:Ht,geometry:Xt,group:ie}=Zt,oe=Zt.material;oe.allowOverride===!0&&ht!==null&&(oe=ht),Ht.layers.test(vt.layers)&&Kf(Ht,J,vt,Xt,oe,ie)}}function Kf(k,J,vt,ht,pt,Bt){P!==null&&pt.isNodeMaterial&&P.setObject(k,pt),k.onBeforeRender(E,J,vt,ht,pt,Bt),k.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),pt.onBeforeRender(E,J,vt,ht,k,Bt),pt.transparent===!0&&pt.side===ve&&pt.forceSinglePass===!1?(pt.side=ln,pt.needsUpdate=!0,E.renderBufferDirect(vt,J,ht,pt,k,Bt),pt.side=rs,pt.needsUpdate=!0,E.renderBufferDirect(vt,J,ht,pt,k,Bt),pt.side=ve):E.renderBufferDirect(vt,J,ht,pt,k,Bt),k.onAfterRender(E,J,vt,ht,pt,Bt)}function Jf(k){let J=0;for(let vt of k)vt.texture!==null&&J++;return J}function ro(k,J,vt){J.isScene!==!0&&(J=st);let ht=At.get(k),pt=b.state.lights,Bt=b.state.shadowsArray,Zt=pt.state.version,Ht=dt.getParameters(k,pt.state,Bt,J,vt,b.state.lightProbeGridArray),Xt=dt.getProgramCacheKey(Ht),ie=ht.programs;ht.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?J.environment:null,ht.fog=J.fog;let oe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;ht.envMap=O.get(k.envMap||ht.environment,oe),ht.envMapRotation=ht.environment!==null&&k.envMap===null?J.environmentRotation:k.envMapRotation,ie===void 0&&(k.addEventListener("dispose",he),ie=new Map,ht.programs=ie,ht.programVariants=new Map);let ge=ie.get(Xt);if(ge!==void 0){if(ht.currentProgram===ge&&ht.lightsStateVersion===Zt)return Qf(k,Ht),ge}else Ht.uniforms=dt.getUniforms(k),P!==null&&k.isNodeMaterial&&P.build(k,vt,Ht),k.onBeforeCompile(Ht,E),ge=dt.acquireProgram(Ht,Xt),ie.set(Xt,ge),ht.uniforms=Ht.uniforms;let Jt=ht.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Jt.clippingPlanes=lt.uniform),Qf(k,Ht),ht.needsLights=Mx(k),ht.lightsStateVersion=Zt,ht.needsLights&&(Jt.ambientLightColor.value=pt.state.ambient,Jt.sunLights.value=pt.state.sun,Jt.sunLightShadows.value=pt.state.sunShadow,Jt.directionalLights.value=pt.state.directional,Jt.directionalLightShadows.value=pt.state.directionalShadow,Jt.spotLights.value=pt.state.spot,Jt.spotLightShadows.value=pt.state.spotShadow,Jt.rectAreaLights.value=pt.state.rectArea,Jt.ltc_1.value=pt.state.rectAreaLTC1,Jt.ltc_2.value=pt.state.rectAreaLTC2,Jt.pointLights.value=pt.state.point,Jt.pointLightShadows.value=pt.state.pointShadow,Jt.hemisphereLights.value=pt.state.hemi,Jt.sunShadowMatrix.value=pt.state.sunShadowMatrix,Jt.sunShadowCascade.value=pt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=pt.state.spotLightMatrix,Jt.spotLightMap.value=pt.state.spotLightMap,Jt.pointShadowMatrix.value=pt.state.pointShadowMatrix),ht.numLightProbeGrids=Jf(b.state.lightProbeGridArray),ht.currentProgram=ge,ht.uniformsList=null,ge}function _x(k,J,vt,ht,pt){let Bt=At.get(k),Zt=Bt.currentProgram.id+","+ht+","+pt,Ht=Bt.programVariants.get(Zt);return Ht===void 0?(Ht=ro(k,J,vt),Bt.programVariants.set(Zt,Ht)):(Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=ht,Bt.toneMapping=pt),Ht}function jf(k){if(k.uniformsList===null){let J=k.currentProgram.getUniforms();k.uniformsList=zr.seqWithValue(J.seq,k.uniforms)}return k.uniformsList}function Qf(k,J){let vt=At.get(k);vt.outputColorSpace=J.outputColorSpace,vt.batching=J.batching,vt.batchingColor=J.batchingColor,vt.instancing=J.instancing,vt.instancingColor=J.instancingColor,vt.instancingMorph=J.instancingMorph,vt.skinning=J.skinning,vt.morphTargets=J.morphTargets,vt.morphNormals=J.morphNormals,vt.morphColors=J.morphColors,vt.morphTargetsCount=J.morphTargetsCount,vt.numClippingPlanes=J.numClippingPlanes,vt.numIntersection=J.numClipIntersection,vt.vertexAlphas=J.vertexAlphas,vt.vertexTangents=J.vertexTangents,vt.toneMapping=J.toneMapping}function yx(k,J,vt,ht,pt){J.isScene!==!0&&(J=st),Ct.resetTextureUnits();let Bt=J.fog,Zt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?J.environment:null,Ht=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xe.workingColorSpace,Xt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ie=O.get(ht.envMap||Zt,Xt),oe=ht.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,ge=!!vt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Jt=!!vt.morphAttributes.position,fe=!!vt.morphAttributes.normal,He=!!vt.morphAttributes.color,Ae=Mi;ht.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ae=E.toneMapping);let Te=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,un=Te!==void 0?Te.length:0,Kt=At.get(ht),bn=b.state.lights;if(Lt===!0&&(Ot===!0||k!==W)){let Pe=k===W&&ht.id===U;lt.setState(ht,k,Pe)}let Me=!1,Ts=!1;ht.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==bn.state.version||pt.isBatchedMesh&&Kt.batching===!1||!pt.isBatchedMesh&&Kt.batching===!0||pt.isBatchedMesh&&Kt.batchingColor===!0&&pt._colorsTexture===null||pt.isBatchedMesh&&Kt.batchingColor===!1&&pt._colorsTexture!==null||pt.isInstancedMesh&&Kt.instancing===!1||!pt.isInstancedMesh&&Kt.instancing===!0||pt.isSkinnedMesh&&Kt.skinning===!1||!pt.isSkinnedMesh&&Kt.skinning===!0||pt.isInstancedMesh&&Kt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&Kt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&Kt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&Kt.instancingMorph===!1&&pt.morphTexture!==null||Kt.envMap!==ie||ht.fog===!0&&Kt.fog!==Bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==lt.numPlanes||Kt.numIntersection!==lt.numIntersection)||Kt.vertexAlphas!==oe||Kt.vertexTangents!==ge||Kt.morphTargets!==Jt||Kt.morphNormals!==fe||Kt.morphColors!==He||Kt.morphTargetsCount!==un||Kt.numLightProbeGrids!==Jf(b.state.lightProbeGridArray)?Me=!0:(Kt.outputColorSpace!==Ht||Kt.toneMapping!==Ae)&&(Ts=!0):(Me=!0,Kt.__version=ht.version);let dn=Kt.currentProgram;(Me===!0||Ts===!0)&&(dn=Ts===!0?_x(ht,J,pt,Ht,Ae):ro(ht,J,pt),P&&ht.isNodeMaterial&&P.onUpdateProgram(ht,dn,Kt));let za=!1,Yi=!1,As=!1,be=dn.getUniforms(),nn=Kt.uniforms;if(rt.useProgram(dn.program)&&(za=!0,Yi=!0,As=!0),ht.id!==U&&(U=ht.id,Yi=!0),za||W!==k){rt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),be.setValue(z,"projectionMatrix",k.projectionMatrix),be.setValue(z,"viewMatrix",k.matrixWorldInverse);let je=be.map.cameraPosition;je!==void 0&&je.setValue(z,Q.setFromMatrixPosition(k.matrixWorld)),nt.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&be.setValue(z,"isOrthographic",k.isOrthographicCamera===!0),W!==k&&(W=k,Yi=!0,As=!0)}if(Kt.needsLights&&(bn.state.sunShadowMap.length>0&&be.setValue(z,"sunShadowMap",bn.state.sunShadowMap,Ct),bn.state.directionalShadowMap.length>0&&be.setValue(z,"directionalShadowMap",bn.state.directionalShadowMap,Ct),bn.state.spotShadowMap.length>0&&be.setValue(z,"spotShadowMap",bn.state.spotShadowMap,Ct),bn.state.pointShadowMap.length>0&&be.setValue(z,"pointShadowMap",bn.state.pointShadowMap,Ct)),pt.isSkinnedMesh){be.setOptional(z,pt,"bindMatrix"),be.setOptional(z,pt,"bindMatrixInverse");let Pe=pt.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),be.setValue(z,"boneTexture",Pe.boneTexture,Ct))}pt.isBatchedMesh&&(be.setOptional(z,pt,"batchingTexture"),be.setValue(z,"batchingTexture",pt._matricesTexture,Ct),be.setOptional(z,pt,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",pt._indirectTexture,Ct),be.setOptional(z,pt,"batchingColorTexture"),pt._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",pt._colorsTexture,Ct));let Qn=vt.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&q.update(pt,vt,dn),(Yi||Kt.receiveShadow!==pt.receiveShadow)&&(Kt.receiveShadow=pt.receiveShadow,be.setValue(z,"receiveShadow",pt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&J.environment!==null&&(nn.envMapIntensity.value=J.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=bM()),Yi){if(be.setValue(z,"toneMappingExposure",E.toneMappingExposure),Kt.needsLights&&bx(nn,As),Bt&&ht.fog===!0&&Mt.refreshFogUniforms(nn,Bt),Mt.refreshMaterialUniforms(nn,ht,tt,Z,b.state.transmissionRenderTarget[k.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Pe=y,je=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Pe.textures[je]=fi.texture,Pe.min[je]=fi.boundingBox.min,Pe.max[je]=fi.boundingBox.max,Pe.resolution[je]=fi.resolution,Pe.intensity[je]=fi.intensity,je++);for(let fi in Pe)Pe[fi].length=je;nn.probesSH.value=Pe.textures,nn.probesMin.value=Pe.min,nn.probesMax.value=Pe.max,nn.probesResolution.value=Pe.resolution,nn.probesIntensity.value=Pe.intensity}zr.upload(z,jf(Kt),nn,Ct)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(zr.upload(z,jf(Kt),nn,Ct),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&be.setValue(z,"center",pt.center),be.setValue(z,"modelViewMatrix",pt.modelViewMatrix),be.setValue(z,"normalMatrix",pt.normalMatrix),be.setValue(z,"modelMatrix",pt.matrixWorld),ht.uniformsGroups!==void 0){let Pe=ht.uniformsGroups;for(let je=0,fi=Pe.length;je<fi;je++){let e0=Pe[je];kt.update(e0,dn),kt.bind(e0,dn)}}return dn}function bx(k,J){k.ambientLightColor.needsUpdate=J,k.sunLights.needsUpdate=J,k.sunLightShadows.needsUpdate=J,k.directionalLights.needsUpdate=J,k.directionalLightShadows.needsUpdate=J,k.pointLights.needsUpdate=J,k.pointLightShadows.needsUpdate=J,k.spotLights.needsUpdate=J,k.spotLightShadows.needsUpdate=J,k.rectAreaLights.needsUpdate=J,k.hemisphereLights.needsUpdate=J}function Mx(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(k,J,vt){let ht=At.get(k);ht.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),At.get(k.texture).__webglTexture=J,At.get(k.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:vt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,J){let vt=At.get(k);vt.__webglFramebuffer=J,vt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(k,J=0,vt=0){N=k,D=J,C=vt;let ht=null,pt=!1,Bt=!1;if(k){let Ht=At.get(k);if(Ht.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(z.FRAMEBUFFER,Ht.__webglFramebuffer),H.copy(k.viewport),G.copy(k.scissor),V=k.scissorTest,rt.viewport(H),rt.scissor(G),rt.setScissorTest(V),U=-1;return}else if(Ht.__webglFramebuffer===void 0)Ct.setupRenderTarget(k);else if(Ht.__hasExternalTextures)Ct.rebindTextures(k,At.get(k.texture).__webglTexture,At.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let oe=k.depthTexture;if(Ht.__boundDepthTexture!==oe){if(oe!==null&&At.has(oe)&&(k.width!==oe.image.width||k.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(k)}}let Xt=k.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Bt=!0);let ie=At.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(ie[J])?ht=ie[J][vt]:ht=ie[J],pt=!0):k.samples>0&&Ct.useMultisampledRTT(k)===!1?ht=At.get(k).__webglMultisampledFramebuffer:Array.isArray(ie)?ht=ie[vt]:ht=ie,H.copy(k.viewport),G.copy(k.scissor),V=k.scissorTest}else H.copy(it).multiplyScalar(tt).round(),G.copy(ut).multiplyScalar(tt).round(),V=Tt;if(vt!==0&&(ht=R),rt.bindFramebuffer(z.FRAMEBUFFER,ht)&&rt.drawBuffers(k,ht),rt.viewport(H),rt.scissor(G),rt.setScissorTest(V),pt){let Ht=At.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ht.__webglTexture,vt)}else if(Bt){let Ht=J;for(let Xt=0;Xt<k.textures.length;Xt++){let ie=At.get(k.textures[Xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xt,ie.__webglTexture,vt,Ht)}}else if(k!==null&&vt!==0){let Ht=At.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ht.__webglTexture,vt)}U=-1};function t0(k){let J=At.get(k);return(J.__readFormat!==k.format||J.__readType!==k.type)&&(J.__readFormat=k.format,J.__readType=k.type,J.__formatReadable=nt.textureFormatReadable(k.format),J.__typeReadable=nt.textureTypeReadable(k.type)),J}this.readRenderTargetPixels=function(k,J,vt,ht,pt,Bt,Zt,Ht=0){if(!(k&&k.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=At.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let ie=rt.getBoundFramebuffer(z.READ_FRAMEBUFFER);rt.bindFramebuffer(z.READ_FRAMEBUFFER,Xt);try{let oe=k.textures[Ht],ge=oe.format,Jt=oe.type;k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht);let fe=t0(oe);if(fe.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=k.width-ht&&vt>=0&&vt<=k.height-pt&&z.readPixels(J,vt,ht,pt,Dt.convert(ge),Dt.convert(Jt),Bt)}finally{rt.bindFramebuffer(z.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(k,J,vt,ht,pt,Bt,Zt,Ht=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=At.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(J>=0&&J<=k.width-ht&&vt>=0&&vt<=k.height-pt){let ie=rt.getBoundFramebuffer(z.READ_FRAMEBUFFER);rt.bindFramebuffer(z.READ_FRAMEBUFFER,Xt);let oe=k.textures[Ht],ge=oe.format,Jt=oe.type;k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht);let fe=t0(oe);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,He),z.bufferData(z.PIXEL_PACK_BUFFER,Bt.byteLength,z.STREAM_READ),z.readPixels(J,vt,ht,pt,Dt.convert(ge),Dt.convert(Jt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(z.READ_FRAMEBUFFER,ie);let Ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ep(z,Ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,He),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(He),z.deleteSync(Ae),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,J=null,vt=0){let ht=Math.pow(2,-vt),pt=Math.floor(k.image.width*ht),Bt=Math.floor(k.image.height*ht),Zt=J!==null?J.x:0,Ht=J!==null?J.y:0;Ct.setTexture2D(k,0),rt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,vt,0,0,Zt,Ht,pt,Bt),rt.unbindTexture()},this.copyTextureToTexture=function(k,J,vt=null,ht=null,pt=0,Bt=0){let Zt,Ht,Xt,ie,oe,ge,Jt,fe,He,Ae=k.isCompressedTexture?k.mipmaps[Bt]:k.image;if(vt!==null)Zt=vt.max.x-vt.min.x,Ht=vt.max.y-vt.min.y,Xt=vt.isBox3?vt.max.z-vt.min.z:1,ie=vt.min.x,oe=vt.min.y,ge=vt.isBox3?vt.min.z:0;else{let be=Math.pow(2,-pt);Zt=Math.floor(k.width*be),Ht=Math.floor(k.height*be),k.isDataArrayTexture?Xt=Ae.depth:k.isData3DTexture?Xt=Math.floor(Ae.depth*be):Xt=1,ie=0,oe=0,ge=0}ht!==null?(Jt=ht.x,fe=ht.y,He=ht.z):(Jt=0,fe=0,He=0);let Te=Dt.convert(J.format),un=Dt.convert(J.type),Kt;J.isData3DTexture?(Ct.setTexture3D(J,0),Kt=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ct.setTexture2DArray(J,0),Kt=z.TEXTURE_2D_ARRAY):(Ct.setTexture2D(J,0),Kt=z.TEXTURE_2D),rt.activeTexture(z.TEXTURE0),rt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),rt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),rt.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);let bn=rt.getParameter(z.UNPACK_ROW_LENGTH),Me=rt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ts=rt.getParameter(z.UNPACK_SKIP_PIXELS),dn=rt.getParameter(z.UNPACK_SKIP_ROWS),za=rt.getParameter(z.UNPACK_SKIP_IMAGES);rt.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),rt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),rt.pixelStorei(z.UNPACK_SKIP_PIXELS,ie),rt.pixelStorei(z.UNPACK_SKIP_ROWS,oe),rt.pixelStorei(z.UNPACK_SKIP_IMAGES,ge);let Yi=k.isDataArrayTexture||k.isData3DTexture,As=J.isDataArrayTexture||J.isData3DTexture;if(k.isDepthTexture){let be=At.get(k),nn=At.get(J),Qn=At.get(be.__renderTarget),Pe=At.get(nn.__renderTarget);rt.bindFramebuffer(z.READ_FRAMEBUFFER,Qn.__webglFramebuffer),rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let je=0;je<Xt;je++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(k).__webglTexture,pt,ge+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(J).__webglTexture,Bt,He+je)),z.blitFramebuffer(ie,oe,ie+Zt,oe+Ht,Jt,fe,Jt+Zt,fe+Ht,z.DEPTH_BUFFER_BIT,z.NEAREST);rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(pt!==0||k.isRenderTargetTexture||At.has(k)){let be=At.get(k),nn=At.get(J);rt.bindFramebuffer(z.READ_FRAMEBUFFER,F),rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let Qn=0;Qn<Xt;Qn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.__webglTexture,pt,ge+Qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,pt),As?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Bt,He+Qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Bt),pt!==0?z.blitFramebuffer(ie,oe,ie+Zt,oe+Ht,Jt,fe,Jt+Zt,fe+Ht,z.COLOR_BUFFER_BIT,z.NEAREST):As?z.copyTexSubImage3D(Kt,Bt,Jt,fe,He+Qn,ie,oe,Zt,Ht):z.copyTexSubImage2D(Kt,Bt,Jt,fe,ie,oe,Zt,Ht);rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else As?k.isDataTexture||k.isData3DTexture?z.texSubImage3D(Kt,Bt,Jt,fe,He,Zt,Ht,Xt,Te,un,Ae.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(Kt,Bt,Jt,fe,He,Ae.width,Ae.height,Xt,Te,Ae.data):z.texSubImage3D(Kt,Bt,Jt,fe,He,Zt,Ht,Xt,Te,un,Ae):k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Bt,Jt,fe,Zt,Ht,Te,un,Ae.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Bt,Jt,fe,Ae.width,Ae.height,Te,Ae.data):z.texSubImage2D(z.TEXTURE_2D,Bt,Jt,fe,Zt,Ht,Te,un,Ae);rt.pixelStorei(z.UNPACK_ROW_LENGTH,bn),rt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),rt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ts),rt.pixelStorei(z.UNPACK_SKIP_ROWS,dn),rt.pixelStorei(z.UNPACK_SKIP_IMAGES,za),Bt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&z.generateMipmap(Kt),rt.unbindTexture()},this.initRenderTarget=function(k){At.get(k).__webglFramebuffer===void 0&&Ct.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Ct.setTextureCube(k,0):k.isData3DTexture?Ct.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Ct.setTexture2DArray(k,0):Ct.setTexture2D(k,0),rt.unbindTexture()},this.resetState=function(){D=0,C=0,N=null,rt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Pd=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.05,steerReturn:1.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.35,steerReturn:1.7}];var Id=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var Kc=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((i,t)=>({type:"turbine",x:-30.5,z:i,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Ld=.008333333333333333,Gi=Math.PI*2,le=(i,t,e)=>i<t?t:i>e?e:i;var cs=(i,t,e)=>{let n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)};var sn=i=>(i=(i+Math.PI)%Gi,i<0&&(i+=Gi),i-Math.PI),Gs=(i,t)=>1-Math.exp(-i/t);var MM=9.81,Dd={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},De=Dd,pa=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*De.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?De.relaxLenTracks:De.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*cs(4,e.maxSpeed+1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let s=this.def,r=le(+t.throttle||0,-1,1),o=le(+t.steer||0,-1,1),a=le(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=o*c*(t.cap>0&&t.cap<1?t.cap:1),d=o>.05?1:o<-.05?-1:0;d!==0&&d===this._holdSign?this._hold=Math.min(1,this._hold+n/De.holdTime):d!==0?(this._holdSign=d,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let f=h-this.steer,m=this.steer;if(f!==0){let it=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,ut;if(it){let wt=1/(1+l/15*(l/15)),Nt=!t.analog&&Math.abs(o)>=.999;ut=s.steerRate*wt*(Nt?De.rate0+(1-De.rate0)*this._hold:1)}else{let wt=.3+.7*Math.min(1,Math.abs(f)/.1);ut=s.steerReturn*(.55+.45*Math.min(1,l/3))*wt}let Tt=ut*n;this.steer=Math.abs(f)<=Tt?h:this.steer+(f>0?Tt:-Tt)}this.articulated&&(this.artic=this.steer);let u=a,x=r>.02?1:r<-.02?-1:0;x!==0&&x!==this.gear?this.v*this.gear>.05?(u=Math.max(u,Math.abs(r)),this._beat=0):(u=Math.max(u,.6),this._beat+=n,this._beat>=De.shiftBeat&&(this.gear=x,this._beat=0)):this._beat=0;let p=this.gear,g=u<.02&&Math.abs(r)>.02&&r*p>0,v=this.v*p,M=p>0?t.boost?s.maxSpeed:s.workSpeed:s.reverseSpeed,y=g?Math.abs(r)*M:0,w=0,b=0;if(g){b=y-v;let it=De.govKp*b;(it<1||b<0)&&(this._gi=le(this._gi+De.govKi*b*n,0,1)),w=le(it+this._gi,0,1)}else this._gi=0;this.demand=w,this.power+=(w-this.power)*Gs(n,w>this.power?De.tauUp:De.tauDown),this.power<1e-4&&w===0&&(this.power=0);let _=this.power,S=this.mu*MM,T=_*this.pm/Math.max(v,De.vPowerFloor);this._aDrive+=(Math.min(S,T)-this._aDrive)*Gs(n,De.thrustTau),_===0&&this._aDrive<1e-4&&(this._aDrive=0);let E=this._aDrive;this._brake+=(u-this._brake)*Gs(n,De.brakeTau),u===0&&this._brake<.001&&(this._brake=0);let A=Math.abs(this.kappa),P=(this.tracked?.07:.028)*l*l*A,R=e*this.draftRef*(.45+.55*l/s.workSpeed),F=De.roll0+De.roll1*l+(De.eng0+De.eng1*l)*(1-_)+P+R+De.brake*this._brake;g&&b<-.3&&(F+=De.retard*le((-b-.3)/1.2,0,1));let I=this.v+p*E*n,D=F*n;I>D?I-=D:I<-D?I+=D:I=0,this.accel=(I-this.v)/n,this.v=I,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=le((T>S?.35+.65*cs(1,4,T/S):.35*T/S)*(this.tracked?.5:1)*(_>.02?1:0),0,1);let C=w>=1&&b>.4&&v>1.5?le((b-.4)/2.5,0,1):0,N=.22+.36*Math.abs(r)+.34*_+(t.boost&&g?.06:0)-.26*le(w-_,0,1)*Math.min(1,v/2+e)-.2*C;this.rpm+=(le(N,.16,1)-this.rpm)*Gs(n,.16);let U=this.curvatureFor(this.steer),W=Math.abs(this.v);this.kappa+=(U-this.kappa)*(1-Math.exp(-n*(W/this.relax+1/De.relaxTau0))),U===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let H=-this.v*this.kappa;if(this.articulated){let it=(this.steer-m)/n,ut=this.L*.5;H+=.3*(ut*it)/(ut*Math.cos(this.steer)+ut)}let G=H*n,V=G*.5,B=Math.abs(V)<1e-6?1-V*V/6:Math.sin(V)/V,$=this.v*n*B,et=this.yaw+V;this.x-=Math.sin(et)*$,this.z-=Math.cos(et)*$,this.yaw+=G,this.yawRate=H,this.dist+=W*n,this.wheelAngle+=this.v*n/this.wheelR;let Z=De.bodyW,tt=De.bodyZeta,mt=le(De.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),bt=le(-De.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(Z*Z*(mt-this.pitch)-2*tt*Z*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(Z*Z*(bt-this.roll)-2*tt*Z*this.rollV)*n,this.roll+=this.rollV*n}};var wM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},Ti=wM,mm=Object.freeze([]),Hr=128,Nd=(()=>{let i=new Float64Array(Hr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Hr;n++)t+=.5*(e((n-1)/Hr)+e(n/Hr)),i[n]=t;for(let n=0;n<=Hr;n++)i[n]/=t;return i})();function SM(i){if(i<=0)return 0;if(i>=1)return 1;let t=i*Hr,e=t|0;return Nd[e]+(Nd[e+1]-Nd[e])*(t-e)}var Ws=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=mm,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(s=>t&s.bit).map(s=>({a:Math.min(s.a,s.b),b:Math.max(s.a,s.b)})).sort((s,r)=>s.a-r.a);e=[];for(let s of n){let r=e[e.length-1];r&&s.a<=r.b+1e-6?r.b=Math.max(r.b,s.b):e.push({a:s.a,b:s.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=Ti.downAt&&this.flip>=1?this.flatSegments():mm}strokes(){return this._strokes}step(t,e,n,s){this._savePrev();let r=this.def,o=null;if(this.T>0){let S=this.targetUnfold*this.T,T=this.lower<=.02,E=0;if(T&&S!==this.clock&&(E=S>this.clock?1:-1),E!==0&&this.clockV===0&&s){s.push({type:"unfold-start",x:this.x,z:this.z,dir:E});for(let P of this.secs)P.hinged&&(this.wings[P.id].flexV+=E>0?-.5:.35)}let A=Ti.clockAccel*n;this.clockV+=le(E-this.clockV,-A,A),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,o="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,o="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let a=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=Ti.flexW,c=Ti.flexZeta,h=!1;for(let S of this.secs){let T=this.wings[S.id];if(S.hinged){let E=this.clock>=this.T?1:this.clock<=0?0:le((this.clock-S.delay)/S.dur,0,1),A=S.foldAngle*(1-SM(E)),P=(A-T.ref)/n;T.flexV-=Ti.flexC*(P-T.refV),E!==T.t&&(E>=1?(h=!0,s&&s.push({type:"wing-down",x:this.x,z:this.z,section:S.id,speed:Math.abs(T.refV)})):T.t>=1&&(h=!0)),T.t=E,T.ref=A,T.refV=P}T.flexV+=(-l*l*T.flex-2*c*l*T.flexV)*n,T.flex+=T.flexV*n,S.hinged&&T.t<=0&&T.flex>.015&&(T.flex=.015,T.flexV>0&&(T.flexV*=-.25)),T.flex>.22?T.flex=.22:T.flex<-.22&&(T.flex=-.22),T.angle=T.ref+T.flex}h&&this._updateFlatKey(),o&&s&&s.push({type:o,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,s&&s.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let d=t.v<-.15,f=this.targetLower&&!a&&this.flip>=1?d?.5:1:0,m=1.2/r.lowerTime,u=m/(.3*r.lowerTime),x=f-this.lower,p=x>0?m:Math.max(-m,x*9);this.lowerV+=le(p-this.lowerV,-u*n,u*n);let g=this.lower>=Ti.downAt;if(this.lower+=this.lowerV*n,this.lower>=f&&this.lowerV>0){let S=this.lowerV;if(this.lower=f,this.lowerV=0,f>=1){s&&s.push({type:"lower",x:this.x,z:this.z,speed:S});for(let T of this.secs)this.wings[T.id].flexV-=.35*(T.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<Ti.downAt&&(s&&s.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let v=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=v.x+Math.sin(this.yaw)*M,this.z=v.z+Math.cos(this.yaw)*M;else{let S=v.x-this.x,T=v.z-this.z;if(Math.hypot(S,T)>1e-9){let A=this.yaw+sn(Math.atan2(-S,-T)-this.yaw),P=sn(A-t.yaw);P>1.25?A=t.yaw+1.25+(A-t.yaw-P):P<-1.25&&(A=t.yaw-1.25+(A-t.yaw-P)),this.yaw=A,this.x=v.x+Math.sin(A)*M,this.z=v.z+Math.cos(A)*M}}let y=this.segments(),w=y.length>0&&t.v>Ti.minCutSpeed;this._strokes.length=0,w?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),w!==this.working&&(this.working=w,s&&s.push({type:w?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,_=this.flatSegments();for(let S=0;S<_.length;S++)b+=_[S].b-_[S].a;this.cutWidth=w?b:0,this.load=cs(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,s=this.z-this._lz,r=Math.hypot(n,s),o=Math.abs(this.yaw-this._lyaw);if(!t&&r<Ti.strokeDist&&o<Ti.strokeAngle||r<1e-5&&o<1e-5)return;let a=this._lyaw,l=this.yaw,c=Math.cos(a),h=-Math.sin(a),d=Math.cos(l),f=-Math.sin(l),m=(a+l)*.5,u=-Math.sin(m),x=-Math.cos(m),p=n*u+s*x,g=(d-c)*u+(f-h)*x,v=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,y=this.s+r,w=this._cutSegs;for(let b=0;b<w.length;b++){let _=w[b].a,S=w[b].b;v>_+.02&&v<S-.02?(this._push(_,v,c,h,d,f,M,y,e,p+_*g<0),this._push(v,S,c,h,d,f,M,y,e,p+S*g<0)):this._push(_,S,c,h,d,f,M,y,e,p+(_+S)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,s,r,o,a,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*s},r0:{x:this._lx+e*n,z:this._lz+e*s},l1:{x:this.x+t*r,z:this.z+t*o},r1:{x:this.x+e*r,z:this.z+e*o},a:t,b:e,s0:a,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var jc=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,s,r,o){let a=this._last[e];if(this._lastPass[e]!==t&&(a=-1),a>=0){let c=n-this.px[a],h=s-this.pz[a];if(c*c+h*h<(o?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=s,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=a,a>=0){this.nxt[a]=l;let c=Math.floor(this.px[a]/4)+4096<<13|Math.floor(this.pz[a]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(a)}this._last[e]=l,this._lastPass[e]=t}};function gm(i,t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4),c=n*n,h=!1;for(let d=r;d<=o;d++)for(let f=a;f<=l;f++){let m=i.buckets.get(d+4096<<13|f+4096);if(m)for(let u=0;u<m.length;u++){let x=m[u],p=i.nxt[x],g=i.px[p]-i.px[x],v=i.pz[p]-i.pz[x],M=g*g+v*v;if(M<1e-8)continue;let y=((t-i.px[x])*g+(e-i.pz[x])*v)/M;y=y<0?0:y>1?1:y;let w=i.px[x]+y*g,b=i.pz[x]+y*v,_=(t-w)*(t-w)+(e-b)*(e-b);if(_>=c)continue;let S=1/Math.sqrt(M);c=_,h=!0,s.x=w,s.z=b,s.nx=v*S,s.nz=-g*S}}return h}function Jc(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function xm(){return{L:{line:Jc(),orbit:Jc()},R:{line:Jc(),orbit:Jc()}}}var Ai={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function vm(i,t,e,n,s,r=-1,o=-1){let a=e.flatSegments(),l=a[0].a,c=a[a.length-1].b,h=t.yaw,d=t.x,f=t.z,m=-Math.sin(h),u=-Math.cos(h),x=Math.cos(h),p=-Math.sin(h),g=e.yaw,v=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),w=-Math.cos(g),b=t.def.rearAxleToHitch,_=e.def.hitchToWork,S=b+_,T=e.trailed,E=t.minRadius(0)*1.02,A=i.passEdges,P=e._cut?e.passId:-1,R=e.s;for(let F=0;F<2;F++){let I=F?c:l,D=F?1:-1,C=Math.abs(I),N=F?s.R:s.L,U=N.line,W=N.orbit;U.valid=!1,W.valid=!1;let H=e.x+I*v,G=e.z+I*M,V=D*v,B=D*M,$=(it,ut,Tt,wt,Nt,Lt,Ot,Vt)=>{let Q=Tt*x+wt*p>=0?1:-1,yt=(d-Nt)*Tt+(f-Lt)*wt-(Ot-C);it.valid=!0,it.kind=ut,it.eTip=Vt,it.ov=Ot,it.dev=Vt-Ot,it.kff=0,it.eR=yt*Q,it.sinPsi=Q*(m*Tt+u*wt),it.c=0,it.Ra=0,it.pole=-1},et=(it,ut,Tt,wt,Nt,Lt,Ot,Vt,Q)=>{let yt=(Tt-d)*x+(wt-f)*p>0?1:-1,st=Nt-Ot*Lt,xt=D===yt,ft;if(T){let nt=xt?st+C:st-C,rt=nt*nt+_*_-b*b;if(nt<=0||rt<=0)return!1;ft=Math.sqrt(rt)}else{let nt=st*st-S*S;if(nt<=0)return!1;ft=xt?C+Math.sqrt(nt):Math.sqrt(nt)-C}if(!(ft>=E))return!1;let z=Tt-d,Y=wt-f,ot=Math.hypot(z,Y);return ot<1e-6?!1:(it.valid=!0,it.kind=ut,it.eTip=Vt,it.ov=Ot,it.dev=Vt-Ot,it.kff=yt/ft,it.eR=-yt*(ot-ft),it.sinPsi=yt*(m*z+u*Y)/ot,it.c=yt,it.Ra=ft,it.pole=Q,it.r=ot,it.ahead=m*z+u*Y,ot>ft?(it.dT=Math.sqrt(ot*ot-ft*ft),it.sinT=Math.sin(Math.atan2(-z,-Y)+yt*Math.asin(ft/ot)-h)):(it.dT=0,it.sinT=it.sinPsi),!0)},Z=n,tt=i.edges;for(let it=0;it<tt.length;it++){let ut=tt[it];if(V*ut.nx+B*ut.nz<.8)continue;let Tt=(H-ut.x0)*ut.dx+(G-ut.z0)*ut.dz;if(Tt<0||Tt>ut.len)continue;let wt=(H-ut.x0)*ut.nx+(G-ut.z0)*ut.nz,Nt=Math.abs(wt-Ai.boundaryOverlap);Nt<Z&&(Z=Nt,$(U,"edge",ut.nx,ut.nz,H-wt*ut.nx,G-wt*ut.nz,Ai.boundaryOverlap,wt))}if(A.n>1){let it=n+.6,ut=Math.floor((H-it)/4),Tt=Math.floor((H+it)/4),wt=Math.floor((G-it)/4),Nt=Math.floor((G+it)/4),Lt=-1,Ot=0,Vt=0,Q=0,yt=0,st=0,xt=Ai.overlap;for(let ft=ut;ft<=Tt;ft++)for(let z=wt;z<=Nt;z++){let Y=A.buckets.get(ft+4096<<13|z+4096);if(Y)for(let ot=0;ot<Y.length;ot++){let nt=Y[ot],rt=A.nxt[nt];if(A.pass[nt]===P&&A.ps[nt]>R-8)continue;let Rt=A.px[rt]-A.px[nt],At=A.pz[rt]-A.pz[nt],Ct=Rt*Rt+At*At;if(Ct<1e-8)continue;let O=((H-A.px[nt])*Rt+(G-A.pz[nt])*At)/Ct;if(O<0||O>1)continue;let L=1/Math.sqrt(Ct),K=At*L,at=-Rt*L,dt=K*V+at*B;if(dt<0&&(K=-K,at=-at,dt=-dt),dt<.85)continue;let Mt=A.px[nt]+O*Rt,St=A.pz[nt]+O*At,ct=(H-Mt)*K+(G-St)*at,lt=Math.abs(ct-xt);if(lt>=Z)continue;let Et=(Rt*y+At*w)*L>=0?L:-L,Ut=Mt+Rt*Et*1.2,q=St+At*Et*1.2,gt=i.stateAt(Ut+K*.4,q+at*.4);gt!==2&&gt!==4||i.stateAt(Ut-K*.5,q-at*.5)===1&&(Z=lt,Lt=nt,Ot=K,Vt=at,Q=Mt,yt=St,st=ct)}}if(Lt>=0){let ft=Lt,z=Lt;for(let ot=0;ot<5;ot++)A.prv[ft]>=0&&(ft=A.prv[ft]),A.nxt[z]>=0&&(z=A.nxt[z]);let Y=!1;if(ft!==Lt&&z!==Lt){let ot=A.px[ft],nt=A.pz[ft],rt=A.px[Lt],Rt=A.pz[Lt],At=A.px[z],Ct=A.pz[z],O=(rt-ot)*(Ct-nt)-(Rt-nt)*(At-ot),L=Math.hypot(rt-ot,Rt-nt),K=Math.hypot(At-rt,Ct-Rt),at=Math.hypot(At-ot,Ct-nt),dt=2*O/(L*K*at+1e-12);if(Math.abs(dt)>1/150){let Mt=2*(ot*(Rt-Ct)+rt*(Ct-nt)+At*(nt-Rt)),St=ot*ot+nt*nt,ct=rt*rt+Rt*Rt,lt=At*At+Ct*Ct,Et=(St*(Rt-Ct)+ct*(Ct-nt)+lt*(nt-Rt))/Mt,Ut=(St*(At-rt)+ct*(ot-At)+lt*(rt-ot))/Mt,q=Math.hypot(Q-Et,yt-Ut),gt=Ot*(Et-Q)+Vt*(Ut-yt)>0?1:-1;Y=et(U,"line",Et,Ut,q,gt,xt,st,-1)}}Y||$(U,"line",Ot,Vt,Q,yt,xt,st)}}let mt=i.obstacles,bt=24;for(let it=0;it<mt.length;it++){let ut=mt[it],Tt=ut.x-H,wt=ut.z-G,Nt=Math.hypot(Tt,wt);if(Nt<1e-6)continue;let Lt=ut.keepR-Nt,Ot=Math.abs(Lt-Ai.ringOverlap);if(r===it&&o===F){if(Ot<26&&et(W,"orbit",ut.x,ut.z,ut.keepR,1,Ai.ringOverlap,Lt,it))break;continue}Nt>ut.keepR+bt+1||V*Tt+B*wt<=0||Ot<bt&&et(W,"orbit",ut.x,ut.z,ut.keepR,1,Ai.ringOverlap,Lt,it)&&(bt=Ot)}}return s}var Fd=0,An=1,kd=2,Ud=3,EM=4,TM=5,ye=16,Qc=.08,Je=1e-9,th=2,eh=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,d]of e)h<n&&(n=h),h>s&&(s=h),d<r&&(r=d),d>o&&(o=d);this.bounds={minX:n,maxX:s,minZ:r,maxZ:o};let a=this.cell;this.minX=Math.floor(n/a)*a-a,this.minZ=Math.floor(r/a)*a-a,this.nx=Math.ceil((s-this.minX)/a)+1,this.nz=Math.ceil((o-this.minZ)/a)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ye),this.bnz=Math.ceil(this.nz/ye),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let d=e[h],f=e[(h+1)%e.length];l+=d[0]*f[1]-f[0]*d[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let d=e[h],f=e[(h+1)%e.length],m=Math.hypot(f[0]-d[0],f[1]-d[1]),u=(f[0]-d[0])/m,x=(f[1]-d[1])/m;this.edges.push({x0:d[0],z0:d[1],x1:f[0],z1:f[1],dx:u,dz:x,len:m,nx:x*c,nz:-u*c})}this.obstacles=t.obstacles||[],this.passEdges=new jc,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:s}=this;if(this._init)s.set(this._init);else{let a=this.def.polygon,l=a.length,c=[];for(let h=0;h<e;h++){let d=this.minZ+(h+.5)*n;c.length=0;for(let f=0;f<l;f++){let m=a[f],u=a[(f+1)%l];m[1]>d!=u[1]>d&&c.push(m[0]+(d-m[1])/(u[1]-m[1])*(u[0]-m[0]))}c.sort((f,m)=>f-m);for(let f=0;f+1<c.length;f+=2){let m=Math.max(0,Math.ceil((c[f]-this.minX)/n-.5)),u=Math.min(t-1,Math.floor((c[f+1]-this.minX)/n-.5-1e-12));for(let x=m;x<=u;x++)s[h*t+x]=An}}for(let h of this.obstacles){let d=h.keepR,f=Math.max(0,Math.floor((h.x-d-this.minX)/n)),m=Math.min(t-1,Math.ceil((h.x+d-this.minX)/n)),u=Math.max(0,Math.floor((h.z-d-this.minZ)/n)),x=Math.min(e-1,Math.ceil((h.z+d-this.minZ)/n));for(let p=u;p<=x;p++)for(let g=f;g<=m;g++){let v=this.minX+(g+.5)*n-h.x,M=this.minZ+(p+.5)*n-h.z,y=v*v+M*M,w=p*t+g;s[w]!==Fd&&(y<h.towerR*h.towerR?s[w]=TM:y<d*d&&(s[w]=Ud))}}this._init=s.slice()}this.blocks.fill(0);let r=0;for(let a=0;a<e;a++)for(let l=0;l<t;l++)s[a*t+l]===An&&(r++,this.blocks[(a/ye|0)*this.bnx+(l/ye|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let o=this.dirtyRegion;o.x0=0,o.z0=0,o.x1=t-1,o.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),s=Math.floor((e-this.minZ)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?Fd:this.state[s*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===An||n===Ud}inside(t,e){let n=this.def.polygon,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r][0],l=n[r][1],c=n[o][0],h=n[o][1];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s)}return s}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,s=this.nx,r=this.nz,o=this.minX,a=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,d=t.r0.x,f=t.r0.z,m=t.r1.x,u=t.r1.z,x=t.l1.x,p=t.l1.z,g=d-c,v=f-h,M=Math.hypot(g,v);M>1e-9&&(g*=Qc/M,v*=Qc/M,c-=g,h-=v,d+=g,f+=v),g=m-x,v=u-p,M=Math.hypot(g,v),M>1e-9&&(g*=Qc/M,v*=Qc/M,x-=g,p-=v,m+=g,u+=v);let y=Math.min(h,f,u,p),w=Math.max(h,f,u,p),b=Math.ceil((y-a)/n-.5-Je),_=Math.floor((w-a)/n-.5+Je);b<0&&(b=0),_>r-1&&(_=r-1);let S=0,T=0,E=0,A=s,P=-1;for(let F=b;F<=_;F++){let I=a+(F+.5)*n,D=1/0,C=-1/0,N;if(h<=I+Je&&f>=I-Je||f<=I+Je&&h>=I-Je)if(Math.abs(f-h)<1e-12)c<D&&(D=c),c>C&&(C=c),d<D&&(D=d),d>C&&(C=d);else{let B=(I-h)/(f-h);B=B<0?0:B>1?1:B,N=c+B*(d-c),N<D&&(D=N),N>C&&(C=N)}if(f<=I+Je&&u>=I-Je||u<=I+Je&&f>=I-Je)if(Math.abs(u-f)<1e-12)d<D&&(D=d),d>C&&(C=d),m<D&&(D=m),m>C&&(C=m);else{let B=(I-f)/(u-f);B=B<0?0:B>1?1:B,N=d+B*(m-d),N<D&&(D=N),N>C&&(C=N)}if(u<=I+Je&&p>=I-Je||p<=I+Je&&u>=I-Je)if(Math.abs(p-u)<1e-12)m<D&&(D=m),m>C&&(C=m),x<D&&(D=x),x>C&&(C=x);else{let B=(I-u)/(p-u);B=B<0?0:B>1?1:B,N=m+B*(x-m),N<D&&(D=N),N>C&&(C=N)}if(p<=I+Je&&h>=I-Je||h<=I+Je&&p>=I-Je)if(Math.abs(h-p)<1e-12)x<D&&(D=x),x>C&&(C=x),c<D&&(D=c),c>C&&(C=c);else{let B=(I-p)/(h-p);B=B<0?0:B>1?1:B,N=x+B*(c-x),N<D&&(D=N),N>C&&(C=N)}if(C<D)continue;let U=Math.ceil((D-o)/n-.5-Je),W=Math.floor((C-o)/n-.5+Je);if(U<0&&(U=0),W>s-1&&(W=s-1),W<U)continue;let H=F*s,G=(F/ye|0)*this.bnx,V=!1;for(let B=U;B<=W;B++){let $=l[H+B];$===An?(l[H+B]=kd,S++,this.blocks[G+(B/ye|0)]--,V=!0):$===kd?T++:$===Ud&&(l[H+B]=EM,E++,V=!0)}if(V){U<A&&(A=U),W>P&&(P=W);let B=this.dirtyRegion;F<B.z0&&(B.z0=F),F>B.z1&&(B.z1=F)}}if(S||E){this.remaining-=S,this.version++,this.dirty=!0;let F=this.dirtyRegion;A<F.x0&&(F.x0=A),P>F.x1&&(F.x1=P)}let R=n*n;return e.fresh=S*R,e.overlap=T*R,e.optional=E*R,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:s,nx:r,nz:o,state:a}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let d=r+1>>1,f=o+1>>1,m=this._occ||(this._occ=new Uint8Array(d*f));m.fill(0);for(let u=0;u<n.length;u++){if(!n[u])continue;let x=u%t,p=u/t|0,g=Math.min(r,(x+1)*ye),v=Math.min(o,(p+1)*ye);for(let M=p*ye;M<v;M++)for(let y=x*ye;y<g;y++)a[M*r+y]===An&&(m[(M>>1)*d+(y>>1)]=1)}for(let u=0;u<m.length;u++){if(m[u]!==1)continue;let x=0,p=0,g=0,v=1/0,M=-1/0,y=1/0,w=-1/0;for(h.push(u),m[u]=2;h.length;){let b=h.pop(),_=b%d,S=b/d|0;for(let T=S*2;T<S*2+2&&T<o;T++)for(let E=_*2;E<_*2+2&&E<r;E++)a[T*r+E]===An&&(x++,p+=E,g+=T,E<v&&(v=E),E>M&&(M=E),T<y&&(y=T),T>w&&(w=T));for(let T=-1;T<=1;T++)for(let E=-1;E<=1;E++){let A=_+E,P=S+T;if(A<0||P<0||A>=d||P>=f)continue;let R=P*d+A;m[R]===1&&(m[R]=2,h.push(R))}}l.push({x:this.minX+(p/x+.5)*s,z:this.minZ+(g/x+.5)*s,area:x*s*s,minX:this.minX+v*s,maxX:this.minX+(M+1)*s,minZ:this.minZ+y*s,maxZ:this.minZ+(w+1)*s})}}else{let d=new Uint8Array(t*e);for(let f=0;f<n.length;f++){if(!n[f]||d[f])continue;let m=0,u=0,x=0,p=1/0,g=-1/0,v=1/0,M=-1/0;for(h.push(f),d[f]=1;h.length;){let y=h.pop(),w=y%t,b=y/t|0,_=n[y];m+=_,u+=_*(w*ye+ye/2-.5),x+=_*(b*ye+ye/2-.5),w*ye<p&&(p=w*ye),w*ye+ye-1>g&&(g=w*ye+ye-1),b*ye<v&&(v=b*ye),b*ye+ye-1>M&&(M=b*ye+ye-1);for(let S=-1;S<=1;S++)for(let T=-1;T<=1;T++){let E=w+T,A=b+S;if(E<0||A<0||E>=t||A>=e)continue;let P=A*t+E;n[P]&&!d[P]&&(d[P]=1,h.push(P))}}l.push({x:this.minX+(u/m+.5)*s,z:this.minZ+(x/m+.5)*s,area:m*s*s,minX:this.minX+p*s,maxX:this.minX+(g+1)*s,minZ:this.minZ+v*s,maxZ:this.minZ+(M+1)*s})}}l.sort((d,f)=>f.area-d.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:s,blocks:r}=this,o=!1;t:for(let a=0;a<r.length;a++){if(!r[a])continue;let l=a%s,c=a/s|0,h=Math.min(t,(l+1)*ye),d=Math.min(e,(c+1)*ye);for(let f=c*ye;f<d;f++)for(let m=l*ye;m<h;m++){if(n[f*t+m]!==An)continue;let u=!0;for(let x=-th;x<=th&&u;x++){let p=f+x;if(!(p<0||p>=e))for(let g=-th;g<=th;g++){let v=m+g;if(v<0||v>=t)continue;let M=n[p*t+v];if(M!==An&&M!==Fd){u=!1;break}}}if(u){o=!0;break t}}}return this._core=o,o}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:s,blocks:r,cell:o}=this,a=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%s,h=l/s|0,d=Math.min(t,(c+1)*ye),f=Math.min(e,(h+1)*ye);for(let m=h*ye;m<f;m++){let u=-1;for(let x=c*ye;x<=d;x++)if(x<d&&n[m*t+x]===An)n[m*t+x]=kd,u<0&&(u=x);else if(u>=0){let g=this.minX+u*o,v=this.minX+x*o,M=this.minZ+m*o,y=M+o;a.push({l0:{x:g,z:y},r0:{x:v,z:y},l1:{x:g,z:M},r1:{x:v,z:M},a:0,b:v-g,s0:0,s1:o,passId:-1,side:1,def:null,v:0,sliver:!0}),u=-1}}r[l]=0}if(a.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return a}};var nh=Dd,Hd={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},Ln=Hd,oh=0,ah=0,_n=0,li=0,ga=0,hs=0,ih=0,Xs=0,qs=0,Ci=0,Od=-1,_m=0,lh=0,Ri=0,bm=0,Mm=0,sh=1,Bd=!1,wm=1,Sm=1,Em=1,xa=0,Gr=0,uh=!1,va=0,_a=0;function Vd(i,t,e){let n=i.def;oh=i.x,ah=i.z,_n=i.yaw,li=i.steer,ga=i.kappa,hs=i._hold,ih=i._holdSign,Xs=t.x,qs=t.z,Ci=t.yaw,lh=Math.max(i.v,e),Ri=Math.abs(lh),bm=i.lockAt(Ri),Mm=1/(1+Ri/15*(Ri/15)),sh=i.L,Bd=i.articulated,wm=n.steerRate,Sm=n.steerReturn*(.55+.45*Math.min(1,Ri/3)),Em=Ri/i.relax+1/nh.relaxTau0,xa=n.rearAxleToHitch,Gr=t.def.hitchToWork,uh=t.trailed;let s=t.flatSegments();va=s[0].a,_a=s[s.length-1].b,Od=-1}function Vr(i,t,e,n=1){let s=i*bm*n,r=i>.05?1:i<-.05?-1:0;r!==0&&r===ih?hs=Math.min(1,hs+e/nh.holdTime):r!==0?(ih=r,hs=0):(hs=Math.max(0,hs-e/.15),hs===0&&(ih=0));let o=s-li,a=li;if(o!==0){let p=Math.abs(s)>Math.abs(li)&&s*li>=0,g;p?g=wm*Mm*(!t&&Math.abs(i)>=.999?nh.rate0+(1-nh.rate0)*hs:1):g=Sm*(.3+.7*Math.min(1,Math.abs(o)/.1));let v=g*e;li=Math.abs(o)<=v?s:li+(o>0?v:-v)}let l=(a+li)*.5,c=Bd?Math.tan(l*.5)/(sh*.5):Math.tan(l)/sh;e!==Od&&(Od=e,_m=1-Math.exp(-e*Em)),ga+=(c-ga)*_m;let h=-lh*ga;if(Bd){let p=sh*.5;h+=.3*(p*(li-a)/e)/(p*Math.cos(li)+p)}let d=h*e,f=d*.5,m=Math.abs(f)<1e-6?1-f*f/6:Math.sin(f)/f,u=lh*e*m,x=_n+f;if(oh-=Math.sin(x)*u,ah-=Math.cos(x)*u,_n+=d,uh){let p=oh+Math.sin(_n)*xa,g=ah+Math.cos(_n)*xa,v=p-Xs,M=g-qs;if(v*v+M*M>1e-18){let y=Ci+sn(Math.atan2(-v,-M)-Ci),w=sn(y-_n);w>1.25?y=_n+1.25+(y-_n-w):w<-1.25&&(y=_n-1.25+(y-_n-w)),Ci=y,Xs=p+Math.sin(y)*Gr,qs=g+Math.cos(y)*Gr}}}function Tm(){uh||(Ci=_n,Xs=oh+Math.sin(_n)*(xa+Gr),qs=ah+Math.cos(_n)*(xa+Gr))}var Am=()=>Math.abs(li)<1e-4&&Math.abs(ga)<15e-5;function Rm(i=64){return{n:0,cap:i,lx:new Float32Array(i),lz:new Float32Array(i),rx:new Float32Array(i),rz:new Float32Array(i),yaw:new Float32Array(i),s:new Float32Array(i),endYaw:0}}function ym(i,t){Tm();let e=i.n++,n=Math.cos(Ci),s=-Math.sin(Ci);i.lx[e]=Xs+va*n,i.lz[e]=qs+va*s,i.rx[e]=Xs+_a*n,i.rz[e]=qs+_a*s,i.yaw[e]=Ci,i.s[e]=t}function Wr(i,t,e,n,s){let r=!!(s&&s.analog),o=s&&s.cap||1,a=s&&s.hold!==void 0?s.hold:1/0,l=s&&s.wait||0,c=s&&s.length||Ln.length,h=s&&s.step||Ln.step;Vd(t,e,1.5),i.n=0,ym(i,0);let d=Math.min(Ln.dt,h*.5/Ri),f=0,m=h,u=0;for(;f<c&&i.n<i.cap;)Vr(u<l?0:u<l+a?n:0,r,d,o),u+=d,f+=Ri*d,f>=m&&(ym(i,f),m+=h);return i.endYaw=_n,i}var ch=0,hh=0,rh=0;function zd(i,t,e,n,s,r){Vd(i,t,1.5);let a=Ln.dt,l=0;for(;l<s-1e-9;l+=a)Vr(e,!1,Math.min(a,s-l),n);for(let h=0;h<240&&!(h>2&&Am());h++)Vr(0,!1,a);if(uh)for(let h=0,d=Math.ceil(4*Gr/(Ri*a));h<d;h++)Vr(0,!1,a);let c=r>0?_a:va;Tm(),ch=Xs+c*Math.cos(Ci),hh=qs-c*Math.sin(Ci),rh=_n}function Gd(i,t,e,n,s,r,o){let a=Math.abs(sn(s-i.yaw)),l=0,c=.4;for(let d=0;d<6&&(zd(i,t,e,n,c,o),!(-r*(rh-i.yaw)>=a));d++)l=c,c*=2;if(-r*(rh-i.yaw)<a)return-1;for(let d=0;d<8;d++){let f=(l+c)*.5;zd(i,t,e,n,f,o),-r*(rh-i.yaw)>=a?c=f:l=f}let h=(l+c)*.5;return zd(i,t,e,n,h,o),h}function Wd(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var ma={x:0,z:0,nx:0,nz:0};function Xd(i,t,e,n){i.valid=!1;let s=n.x,r=n.z,o=-Math.sin(e.yaw),a=-Math.cos(e.yaw),l=Ln.reach,c=null,h=t.edges;for(let d=0;d<h.length;d++){let f=h[d],m=o*f.nx+a*f.nz;if(m<.2)continue;let u=((f.x0-s)*f.nx+(f.z0-r)*f.nz)/m;if(u<-1||u>=l)continue;let x=(s+o*u-f.x0)*f.dx+(r+a*u-f.z0)*f.dz;x<-.5||x>f.len+.5||(l=u,c=f)}if(t.passEdges.n>1){let d=0;for(let f=1;f<l-.5;f+=.5){let m=t.stateAt(s+o*f,r+a*f);if(m===1)d+=.5;else if(m===2&&d>=2){if(gm(t.passEdges,s+o*(f-.25),r+a*(f-.25),1.2,ma)){let u=ma.nx,x=ma.nz,p=o*u+a*x;if(p<0&&(u=-u,x=-x,p=-p),p>=.2)return i.valid=!0,i.kind="line",i.qx=ma.x,i.qz=ma.z,i.nx=u,i.nz=x,i.dist=(i.qx-s)*u+(i.qz-r)*x,i.x0=i.qx-x*60,i.z0=i.qz+u*60,i.x1=i.qx+x*60,i.z1=i.qz-u*60,!0}break}else d=0}}return c?(i.valid=!0,i.kind="edge",i.nx=c.nx,i.nz=c.nz,i.dist=(c.x0-s)*c.nx+(c.z0-r)*c.nz,i.qx=s+o*l,i.qz=r+a*l,i.x0=c.x0,i.z0=c.z0,i.x1=c.x1,i.z1=c.z1,!0):!1}function qd(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:Wd()}}var Cm=i=>i==="edge"?Ai.boundaryOverlap:Ai.overlap;function Pm(i,t){return t>0?Math.atan2(i.nz,-i.nx):Math.atan2(-i.nz,i.nx)}function $d(i,t,e,n,s,r){i.valid=!1,i.dir=s;let o=r||(Xd(i.edge,t,e,n)?i.edge:null);if(!o||!o.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let a=Pm(o,s),l=sn(a-e.yaw),c=Math.abs(l);if(l*s>0||c<Ln.minTurn||c>Ln.maxTurn)return!1;let h=Gd(e,n,s,1,a,s,-s);if(h<0)return!1;let d=-Math.sin(e.yaw),f=-Math.cos(e.yaw),m=d*o.nx+f*o.nz,x=-((ch-o.qx)*o.nx+(hh-o.qz)*o.nz-Cm(o.kind))/m;if(x>Ln.reach||x<-12)return!1;let p=s>0?va:_a;return i.valid=!0,i.kind=o.kind,i.turn=c,i.hold=h,i.dist=x,i.early=x/Ri,i.yawT=a,i.tx=-Math.sin(a),i.tz=-Math.cos(a),i.markX=n.x+p*Math.cos(n.yaw)+d*x,i.markZ=n.z-p*Math.sin(n.yaw)+f*x,i.landX=ch+d*x,i.landZ=hh+f*x,r&&r!==i.edge&&Object.assign(i.edge,r),!0}function Im(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function Lm(i,t,e,n,s){i.valid=!1;let r=Pm(s,n),o=sn(r-t.yaw),a=Math.abs(o);if(o*n>0||a<.35||a>Ln.maxTurn)return!1;let l=Cm(s.kind),c=-n,h=x=>{let p=Gd(t,e,n,x,r,n,c);return p<0?NaN:(i.hold=p,(ch-s.qx)*s.nx+(hh-s.qz)*s.nz-l)},d=h(1);if(d!==d)return!1;if(i.err=d,i.yawT=r,i.lam=1,i.short=0,d>=0)return i.valid=!0,!0;let f=Ln.lamMin,m=1,u=h(f);if(u!==u)return!1;if(u<0)return i.lam=f,i.short=-u,i.valid=!0,!0;for(let x=0;x<9;x++){let p=(f+m)*.5;h(p)>=0?f=p:m=p}return i.lam=f,h(f),i.valid=!0,!0}function Dm(i,t,e,n,s=0,r=0,o=1){Vd(i,t,1.5);for(let a=0;a<s-1e-9;a+=Ln.dt)Vr(r,!1,Ln.dt,o);for(let a=0;a<240&&!(a>2&&Am());a++)Vr(0,!1,Ln.dt);return-n*sn(_n-e)>=0}function Nm(i,t,e,n,s){return sn(s-i.yaw)*e>0?0:Gd(i,t,e,n,s,e,-e)}function Fm(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function km(i,t,e,n){i.valid=!1;let s=t.obstacles,r=e.yaw,o=-Math.sin(r),a=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=n.flatSegments(),d=e.def.rearAxleToHitch,f=n.def.hitchToWork,m=d+f,u=Math.max(Math.abs(e.v),1.5),x=Ln.reach;for(let p=0;p<s.length;p++){let g=s[p],v=g.x-e.x,M=g.z-e.z,y=v*o+M*a,w=v*l+M*c;if(y<-2||y>x)continue;let b=w>0?1:-1,_=Math.abs(b>0?h[h.length-1].b:h[0].a),S=g.keepR-Ai.ringOverlap,T;if(n.trailed){let P=S+_,R=P*P+f*f-d*d;if(R<=0)continue;T=Math.sqrt(R)}else{let P=S*S-m*m;if(P<=0)continue;T=_+Math.sqrt(P)}if(T<e.minRadius(0)*1.02||Math.abs(w)>T+6)continue;let E=e.def.steerRate/(1+u/15*(u/15)),A=u*(.1+.5*Math.abs(e.steerFor(1/T))/E);x=y,i.valid=!0,i.pole=p,i.side=b,i.Ra=T,i.off=Math.abs(w)-T,i.early=(y-A)/u,i.x=g.x,i.z=g.z,i.r=g.keepR}return i.valid}var Hn={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},dh=class{constructor(t){this.field=t,this.mode="soft",this.sense=xm(),this._edge=Wd(),this._shape=Im(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,n,s,r){let o=Hn,a=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(a===0||a!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=a,this._tiHeld=0,this._ti=0,this._tiTried=a!==0&&a===this._tiLast&&this._tiAgo<o.tiInsist,a===0))return t;if(this._tiHeld+=r,!s||!n.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<o.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,d=Math.abs(h.dev);if(h.valid&&d>.35&&d<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!Xd(this._edge,this.field,e,n)||!Lm(l,e,n,a,this._edge)||l.err>o.tiLate||l.short>o.tiEarly)return t;this._ti=1,this._tiDir=a,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!Dm(e,n,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=o.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,n,s){let r=this.state,o=this.mode,a=o==="gps"?Hn.gps:Hn.soft,l=this._kind==="orbit"&&r.strength>.3,c=vm(this.field,e,n,Math.max(a.capE*Hn.hyst,a.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=le(+t.steer||0,-1,1),d=o!=="off"&&e.v>.5&&!t.pilot,f=Hn.turnIn?this._turnIn(h,e,n,d&&!l,s):h,m=Math.abs(f),u=null,x="",p=!1,g=!1,v=-1;for(let R=0;R<2;R++){let F=R?"R":"L",I=c[F].orbit;if(!I.valid)continue;let D=this._kind==="orbit"&&this._orbPole===I.pole&&r.strength>.3,C=Math.sqrt(Math.max(0,I.r*I.r-I.ahead*I.ahead))-I.Ra,N=I.ahead>0&&I.r>I.Ra,U=C>-a.orbIn&&C<a.orbOut,W=Math.abs(e.steer)<1.5*Math.abs(e.steerFor(I.kff))+.03,H=D?Math.abs(I.eR)<3.5&&Math.abs(I.sinPsi)<.5||N&&I.ahead<a.orbAhead*1.3&&C>-2.5&&C<4.5:(Math.abs(I.dev)<a.orbE||Math.abs(I.eR)<a.orbE)&&Math.abs(I.sinPsi)<a.orbPsi||N&&W&&U&&I.ahead<a.orbAhead;H&&d&&!D&&(v=I.pole);let G=f*I.c;G>.12&&(g=!0);let V=G>.12&&(D||this._orbHold>=Hn.orbitHold)||o==="gps"&&D&&this._orbLatch&&G>-.1;H&&V&&(!u||Math.abs(I.eR)<Math.abs(u.eR))&&(u=I,x=F,p=!0)}this._orbHold=g?this._orbHold+s:0;let M=null,y="",w=!1;m>.3?(this._inSign=f>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=s;for(let R=0;R<2;R++){let F=R?"R":"L",I=c[F].line;I.valid&&(!M||Math.abs(I.dev)<Math.abs(M.dev)*(this._side===y?.6:1))&&(M=I,y=F)}if(!u&&M){let R=this._kind!=="orbit"&&this._side===y&&r.strength>.3,F=R?Hn.hyst:1;Math.abs(M.eR)<a.capE*F&&Math.abs(M.sinPsi)<a.capPsi*F&&Math.abs(M.dev)<a.capE*F?(u=M,x=y):M.eR*M.sinPsi<0&&Math.abs(M.eR)<a.landE&&Math.abs(M.sinPsi)<a.landPsi&&Math.abs(M.sinPsi)>Math.abs(M.eR)/16&&(R||this._inT<Hn.landMemory&&this._inSign*M.eR<0)&&(u=M,x=y,w=!0)}m>a.inHi&&!p?this._lock=Hn.lockout:this._lock>0&&(this._lock-=s);let b=0;d&&u&&(p?b=1:(this._lock<=0||w)&&(b=1-cs(a.inLo,a.inHi,m)));let _=u?p?"orbit":u.kind:this._kind,S=u?x:this._side;u&&r.strength>0&&(_!==this._kind||S!==this._side)&&_==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let T=r.strength;r.strength+=(b-T)*Gs(s,b>T?p||w?.1:a.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&b===0&&(r.strength=0);let E=f;if(u){let R=a.Ld,F=(p?.3:.6)*R,I=le(u.eR,-F,F)/(R*R)+2*Hn.zeta*u.sinPsi/R,D=u.kff-(p?le(I,-Hn.orbitFb*Math.abs(u.kff),Hn.orbitFb*Math.abs(u.kff)):I);if(p){(this._kind!=="orbit"||this._orbPole!==u.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let W=Math.abs(e.v),H=e.def.steerRate/(1+W/15*(W/15)),G=W*(.1+.5*Math.abs(e.steerFor(u.kff))/H),V=Math.abs(u.sinT)*14>u.dT,B=V?u.ahead:u.dT;u.ahead>0&&u.r>u.Ra+.02&&B>.5*G||(this._orbJoined=!0),this._orbJoined||(D=u.kff*(1-cs(.5*G,1.5*G,B))-(V?0:le(2*Hn.zeta*u.sinT/R,-.07,.07)))}let C=e.lockAt(e.v),N=e.steerFor(D)/C,U=w?a.landTrim:a.trim;this._cmd=p?le(N,-1,1):le(N,-U,U),this._side=x,this._kind=p?"orbit":u.kind,p&&(this._orbPole=u.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!p&&this._kind==="orbit"&&o!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?E=f+(this._cmd-f)*r.strength:E=le(f+this._cmd*r.strength,-1,1),t.steer=E,t.analog=!0):this._ti===2&&(t.steer=E),this._ti===1&&!p&&(t.cap=this._cap),p&&(this._ti=0),r.turnIn=this._ti,r.key=h>.5?1:h<-.5?-1:0,r.ring=v;let A=R=>R.valid&&Math.abs(R.dev)<2,P=p?u:M||(A(c.L.orbit)?c.L.orbit:A(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=o!=="off"&&!!u,r.tracking=!!P&&Math.abs(P.dev)<1.5,P?(r.side=p?x:M?y:P===c.L.orbit?"L":"R",r.kind=P.kind,r.error=P.eTip,r.dev=P.dev):(r.error=0,r.dev=0),E}};var Xr={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},Yd=[.25,.5,.75,.9];var Um=i=>i>=.92?"PERFECT":i>=.78?"GREAT":i>=.55?"GOOD":"OK",fh=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,s=Xr.cornerR,r=e.edges,o=r.length;this.corners=e.def.polygon.map(([a,l],c)=>{let h=r[c],d=r[(c+o-1)%o],f=[],m=Math.max(0,Math.floor((a-2*s-e.minX)/n)),u=Math.min(e.nx-1,Math.ceil((a+2*s-e.minX)/n)),x=Math.max(0,Math.floor((l-2*s-e.minZ)/n)),p=Math.min(e.nz-1,Math.ceil((l+2*s-e.minZ)/n));for(let g=x;g<=p;g++)for(let v=m;v<=u;v++){let M=e.minX+(v+.5)*n,y=e.minZ+(g+.5)*n,w=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-d.x0)*d.nx+(y-d.z0)*d.nz);w>0&&w<s&&b>0&&b<s&&e.state[g*e.nx+v]===An&&f.push(g*e.nx+v)}return{x:a,z:l,cells:f,eA:h,eB:d,done:f.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(a=>{let l=[],c=a.keepR+Xr.ringBand,h=Math.max(0,Math.floor((a.x-c-e.minX)/n)),d=Math.min(e.nx-1,Math.ceil((a.x+c-e.minX)/n)),f=Math.max(0,Math.floor((a.z-c-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((a.z+c-e.minZ)/n));for(let u=f;u<=m;u++)for(let x=h;x<=d;x++)Math.hypot(e.minX+(x+.5)*n-a.x,e.minZ+(u+.5)*n-a.z)<c&&e.state[u*e.nx+x]===An&&l.push(u*e.nx+x);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,s){let r=Xr,o=this.stats;if(this._lineD>=(s?r.lineLen*.5:r.lineLen)){let a=this._lineAbs/this._lineD,l=le(1-a/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,o.lineAccuracy=this._qSum/this._qLen,o.lines++,l>=r.streakAt?(o.streak++,o.streak>o.bestStreak&&(o.bestStreak=o.streak)):o.streak=0,o.multiplier=1+Math.min(o.streak,10)*.1,o.points+=Math.round(40*l*o.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:o.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else s&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let s=this.stats,r=this.field,o=t.vehicle,a=t.implement,l=Xr;s.time+=e;let c=Math.abs(o.v)*e;s.distance+=c,(t.fresh||t.overlap)&&(s.area+=t.fresh,s.overlapArea+=t.overlap,s.efficiency=s.area/(s.area+s.overlapArea||1),s.points+=t.fresh*s.multiplier);let h=a.working,d=t.assist.sense,f=null;if(h){let v=d.L.line,M=d.R.line;v.valid&&Math.abs(v.dev)<1&&(f=v),M.valid&&Math.abs(M.dev)<1&&(!f||Math.abs(M.dev)<Math.abs(f.dev))&&(f=M)}f?(this._lineD+=c,this._lineAbs+=Math.abs(f.dev)*c,this._lineSigned+=f.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,a.x,a.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,a.x,a.z,!0));let m=r.obstacles;for(let v=0;v<m.length;v++){let M=m[v],y=this.orb[v],w=o.x-M.x,b=o.z-M.z;if(!y.on&&w*w+b*b>1600)continue;let _=d.L.orbit.valid&&d.L.orbit.pole===v?d.L.orbit:d.R.orbit.valid&&d.R.orbit.pole===v?d.R.orbit:null,S=_?Math.abs(_.dev):1/0,T=y.on||(M.x-a.x)*-Math.sin(a.yaw)+(M.z-a.z)*-Math.cos(a.yaw)<o.def.rearAxleToHitch+a.def.hitchToWork+1,E=h&&T&&(y.on?S<l.orbitKeep:S<l.orbitTouch),A=Math.atan2(b,w);E?(y.on?y.ang+=sn(A-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=S),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:v})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(v,n)):y.on&&(y.gap+=e,y.ang+=sn(A-y.last),y.gap>.5&&this._endOrbit(v,n)),y.last=A}this._cornerT-=e;let u=this._cornerT<=0;u&&(this._cornerT=.25);let x=a.flatSegments(),p=Math.cos(a.yaw),g=-Math.sin(a.yaw);for(let v=0;v<this.corners.length;v++){let M=this.corners[v];if(M.done)continue;let y=a.x-M.x,w=a.z-M.z,b=y*y+w*w;if(b>1600){M.filled&&u&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let _=0;_<2;_++){let S=_?x[x.length-1].b:x[0].a,T=a.x+S*p,E=a.z+S*g;for(let A=0;A<2;A++){let P=A?M.eB:M.eA,R=A?P.len-((T-P.x0)*P.dx+(E-P.z0)*P.dz):(T-P.x0)*P.dx+(E-P.z0)*P.dz;if(R<-1.5||R>l.cornerRun)continue;let F=Math.abs((T-P.x0)*P.nx+(E-P.z0)*P.nz-.1);F<1.5&&(s.time-M.at[A]>1&&this._cornerVisit(M,A),M.sum[A]+=F*c,M.len[A]+=c,M.at[A]=s.time)}}if(u){if(!M.filled){let _=0;for(let S=0;S<M.cells.length;S++)r.state[M.cells[S]]===An&&_++;_<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<Yd.length&&r.progress>=Yd[this._mile];)n.push({type:"milestone",x:o.x,z:o.z,pct:Math.round(Yd[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let s=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),o=r===null?.25:le(1-(r-.05)/.45,0,1),a=e*(.3+.7*o);s.corners++,s.points+=Math.round(100*a*s.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:a,label:Um(a),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let s=0;for(let o=0;o<n.cells.length;o++)e.state[n.cells[o]]===An&&s++;let r=1-s/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],s=this.field.obstacles[t],r=this.stats,o=this.field,a=Math.abs(n.ang)/(2*Math.PI);if(a>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,d=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<d&&(h+=l[y]*l[y]);let f=Math.sqrt(c/n.n),m=Math.sqrt(h/d),u=a>=.97,x=le(1-(m-.03)/.5,0,1),p=le(1-f/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let w=0;w<n.cells.length;w++)o.state[n.cells[w]]===An&&y++;g=1-y/n.cells.length}let v=le((g-.85)/.145,0,1),M=u?.45*x+.35*v+.2*p:.7*x+.3*p;u&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,a)*r.multiplier),e.push({type:"orbit",x:s.x,z:s.z,pole:t,quality:M,label:u?Um(M):"ARC",turns:Math.min(1,a),rms:f,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var us=25,ph=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,s){let r=this.field.obstacles,o=t.def;this._cool>0&&(this._cool-=n);let a=!1,l=0,c=0,h=0,d=t.yaw,f=-Math.sin(d),m=-Math.cos(d),u=o.width*.5,x=o.wheelbase+o.frontOverhang-u,p=Math.min(0,u-o.rearAxleToHitch);for(let y=0;y<r.length;y++){let w=r[y],b=w.x-t.x,_=w.z-t.z;if(b*b+_*_>1600)continue;{let B=le(b*f+_*m,p,x),$=t.x+f*B,et=t.z+m*B,Z=$-w.x,tt=et-w.z,mt=Math.hypot(Z,tt),bt=w.towerR+u-mt;if(bt>0&&mt>1e-6){let it=Z/mt,ut=tt/mt;t.x+=it*bt,t.z+=ut*bt;let Tt=-(f*it+m*ut)*t.v,wt=B*(m*it-f*ut);Math.abs(wt)>.5&&(t.yaw+=le(.3*bt/wt,-.02,.02)),Tt>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,Tt/Math.max(.5,Math.abs(t.v))))),a=!0,l=Math.max(l,Tt),c=$,h=et}}let S=e.flatSegments(),T=S[0].a,E=S[S.length-1].b,A=e.def.transportWidth*.5;T>-A&&(T=-A),E<A&&(E=A);let P=e.trailed?e.yaw:t.yaw,R=Math.cos(P),F=-Math.sin(P),I,D;if(e.trailed)I=e.x,D=e.z;else{let B=o.rearAxleToHitch+e.def.hitchToWork;I=t.x-f*B,D=t.z-m*B}let C=le((w.x-I)*R+(w.z-D)*F,T,E),N=I+R*C,U=D+F*C,W=N-w.x,H=U-w.z,G=Math.hypot(W,H),V=w.towerR+.3-G;if(V>0&&G>1e-6){let B=W/G,$=H/G,et=N-t.x,Z=U-t.z,tt=t.yawRate,mt=f*t.v+tt*Z,bt=m*t.v-tt*et,it=-(mt*B+bt*$),ut=Z*B-et*$,Tt=0;Math.abs(ut)>1.5&&(Tt=le(.6*V/ut,-.012,.012),t.yaw+=Tt);let wt=V-Tt*ut;t.x+=B*wt,t.z+=$*wt,e.trailed&&(e.x+=B*V,e.z+=$*V),it>0&&(t.v*=Math.max(0,1-3*n)),a=!0,l=Math.max(l,it),c=N,h=U}}a&&!this.contact&&this._cool<=0&&l>.3&&(s.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=a;let g=this.field.bounds,v=0,M=0;if(t.x<g.minX-us?v=g.minX-us-t.x:t.x>g.maxX+us&&(v=g.maxX+us-t.x),t.z<g.minZ-us?M=g.minZ-us-t.z:t.z>g.maxZ+us&&(M=g.maxZ+us-t.z),v!==0||M!==0){let y=1-Math.exp(-5*n),w=Math.hypot(v,M);t.x+=v*y,t.z+=M*y;let b=-(f*v+m*M)/w*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,w/4)*5*n*b))}}};var zm=["off","soft","gps"],AM=1.1,Zd=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Ld,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,s){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==s){if(this.n>=this.cap){let a=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(a);c.set(this[l]),this[l]=c}this.cap=a}let o=this.n++;this.at[o]=this.steps,this.thr[o]=t,this.steer[o]=e,this.brake[o]=n,this.flags[o]=s}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},ya=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:s=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new pa(e),this.implement=new Ws(n),this.field=new eh(t),this.assist=new dh(this.field),this.score=new fh(this.field),this.collider=new ph(this.field),this.events=[],this.strokes=[],this.recorder=s?new Zd:null,this.loadScale=le(n.minPower/e.power*AM,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,o=this.implement,a=this.vehicle,l=Ws.prototype,c=pa.prototype;o.toggleFold=()=>{r._pendFold=!r._pendFold},o.toggleLower=()=>{r._pendLower=!r._pendLower},o.setFold=h=>{!!h!=!!(o.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},o.setLower=h=>{!!h!=!!(o.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},a.reset=h=>{c.reset.call(a,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},o.reset=h=>{l.reset.call(o,h||a),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Ld){let n=this._c,s=this.implement,r=this.vehicle,o=this.events;n.throttle=Math.fround(le(+t.throttle||0,-1,1)),n.steer=Math.fround(le(+t.steer||0,-1,1)),n.brake=Math.fround(le(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot,n.cap=1;let a=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(a?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,zm.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),a&&Ws.prototype.toggleFold.call(s),l&&Ws.prototype.toggleLower.call(s),this.assist.step(n,r,s,e),r.step(n,s.load*this.loadScale,e),this.collider.step(r,s,e,o),s.step(r,n,e,o);let c=0,h=0,d=s.strokes();if(d.length){let m=s._cutSegs,u=m[0].a,x=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<d.length;g++){let v=d[g],M=this.field.paint(v);c+=M.fresh,h+=M.overlap,v.a===u&&(v.s0===0&&p.add(v.passId,0,v.l0.x,v.l0.z,0,!0),p.add(v.passId,0,v.l1.x,v.l1.z,v.s1,!1)),v.b===x&&(v.s0===0&&p.add(v.passId,1,v.r0.x,v.r0.z,0,!0),p.add(v.passId,1,v.r1.x,v.r1.z,v.s1,!1)),this.strokes.push(v)}}let f=this._ctx;if(f.fresh=c,f.overlap=h,!this.finished){this.score.step(f,e,o);for(let m=o.length-1;m>=0&&o[m].type==="bump"&&!o[m]._n;m--)o[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(o);let u=this.field.finishSlivers();for(let x=0;x<u.length;x++)u[x].def=this.implementDef,this.strokes.push(u[x]);this.score.stats.area+=m,this.finished=!0,o.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new Kd(this)}},Kd=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new ya({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,s=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,o=e.flags[r],a=e.at[r]===this._i;s.throttle=e.thr[r],s.steer=e.steer[r],s.brake=e.brake[r],s.boost=!!(o&1),s.fold=!!(o&2),s.lower=!!(o&4),s.analog=!!(o&8),s.pilot=!!(o&64),n.assist.mode=zm[o>>4&3],n.step(s,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var rn=i=>(i%=Gi,i<0?i+Gi:i);function RM(i,t,e){let n=Math.sin(t),s=Math.sin(e),r=Math.cos(t),o=Math.cos(e),a=Math.cos(t-e),l=[],c=2+i*i-2*a+2*i*(n-s);if(c>=0){let d=Math.atan2(o-r,i+n-s);l.push(["L",rn(-t+d),"S",Math.sqrt(c),"L",rn(e-d)])}if(c=2+i*i-2*a+2*i*(s-n),c>=0){let d=Math.atan2(r-o,i-n+s);l.push(["R",rn(t-d),"S",Math.sqrt(c),"R",rn(-e+d)])}if(c=-2+i*i+2*a+2*i*(n+s),c>=0){let d=Math.sqrt(c),f=Math.atan2(-r-o,i+n+s)-Math.atan2(-2,d);l.push(["L",rn(-t+f),"S",d,"R",rn(-rn(e)+f)])}if(c=i*i-2+2*a-2*i*(n+s),c>=0){let d=Math.sqrt(c),f=Math.atan2(r+o,i-n-s)-Math.atan2(2,d);l.push(["R",rn(t-f),"S",d,"L",rn(e-f)])}let h=(6-i*i+2*a+2*i*(n-s))/8;if(Math.abs(h)<=1){let d=rn(Gi-Math.acos(h)),f=rn(t-Math.atan2(r-o,i-n+s)+d/2);l.push(["R",f,"L",d,"R",rn(t-e-f+d)])}if(h=(6-i*i+2*a+2*i*(s-n))/8,Math.abs(h)<=1){let d=rn(Gi-Math.acos(h)),f=rn(-t-Math.atan2(r-o,i+n-s)+d/2);l.push(["L",f,"R",d,"L",rn(rn(e)-t-f+d)])}return l}var mh=class i{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,s=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),o=-Math.sin(this.yaw),a=this.x+t*e*r,l=this.z+t*e*o;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:a,cz:l,phi0:Math.atan2(this.z-l,this.x-a),work:s}),this.yaw-=t*n,this.x=a-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,s,r){let o=this.x,a=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,d=n+Math.PI/2,f=c-o,m=h-a,u=Math.hypot(f,m),x=Math.atan2(m,f),p=RM(u/s,rn(l-x),rn(d-x)),g=null,v=1/0;for(let M of p){let y=new i(this.x,this.z,this.yaw),w=0;for(let _=0;_<6;_+=2){let S=M[_],T=M[_+1];w+=T*s,S==="S"?y.line(T*s):y.arc(S==="R"?1:-1,s,T)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(sn(y.yaw-n))>.01)continue;let b=w+(r?r(y.prims):0);b<v&&(v=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=v,!0}};function CM(i,t,e){if(i.dir===0)e.x=i.x0-Math.sin(i.yaw0)*t,e.z=i.z0-Math.cos(i.yaw0)*t;else{let n=i.phi0+i.dir*t/i.r;e.x=i.cx+i.r*Math.cos(n),e.z=i.cz+i.r*Math.sin(n)}return e}function gh(i,t={}){return new Jd(i,t)}var Jd=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,s=t.implement,r=n.def,o=s.def;this.half=o.width/2,this.h=r.rearAxleToHitch,this.d=o.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*o.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),s=this._tmp,r=0;for(let o of t)for(let a=0;a<=o.len;a+=1.5){CM(o,a,s);for(let l of e)Math.hypot(s.x-l.x,s.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,s){let r=this.sim.fieldDef.polygon,o=1/0,a=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],d=r[(c+1)%r.length],f=s?h[0]:h[1],m=s?d[0]:d[1],u=s?h[1]:h[0],x=s?d[1]:d[0];if(f<=l&&m>=l||m<=l&&f>=l)if(Math.abs(m-f)<1e-9)o=Math.min(o,u,x),a=Math.max(a,u,x);else{let p=u+(l-f)/(m-f)*(x-u);o=Math.min(o,p),a=Math.max(a,p)}}return[o,a]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,s=t.vehicle,r=this.half*2,o=.15,a=r-.12,l=n.maxX-n.minX+2*o-r,c=l<=0?1:Math.ceil(l/a-1e-6)+1,h=a,d=[];for(let v=0;v<c;v++)d.push(c>1?Math.min(n.minX-o+this.half+v*h,n.maxX+o-this.half):(n.minX+n.maxX)/2);Math.abs(s.x-d[c-1])<Math.abs(s.x-d[0])&&d.reverse();let f=s.z>(n.minZ+n.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,s.minRadius(this.vWork)*1.3)),u=t.implement.trailed?10:this.slowSteer?9:5,x=new mh(s.x,s.z,s.yaw),p=new Set,g=v=>v.keepR-.1;for(let v=0;v<c;v++){let M=d[v],[y,w]=this.spanAt(M,M-this.half,M+this.half,!0),b=f?-1:1,_=f?0:Math.PI,S=(f?w:y)-b*(this.D+1.2),T=(f?y:w)+b*(this.D+1),E=(x.z-S)*b,A=Math.abs(x.x-M),P=S;v===0&&A<2&&Math.abs(sn(x.yaw-_))<.2&&E>-40&&(x.z-(f?w:y))*b<this.D-.3?(P=x.z,x.x=M,x.yaw=_):(x.dubinsTo(M,S-b*u,_,m,F=>this.avoidCost(F))||(x.x=M,x.z=S-b*u,x.yaw=_),x.line(u)),this.buildLane(x,M,P,T,b,p,g),f=!f}return x.prims}buildLane(t,e,n,s,r,o,a){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,d=0,f=(s-n)*r,m=l.map((u,x)=>({o:u,k:x,tp:(u.z-n)*r,yp:(u.x-e)*h})).sort((u,x)=>u.tp-x.tp);for(let u of m){let x=u.o,p=this.orbitRadius(a(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),v=p>=g;if(v||(p=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(u.yp)<Math.min(p,this.half+x.keepR-.05))||u.tp<0||u.tp>f)continue;let y=Math.abs(u.yp),w=u.yp<=0?1:-1,b=this.Rfillet;if(v)for(;b>this.Rslow+.5;b-=.5){let I=p+1,D=Math.sqrt(Math.max(0,(I+b)*(I+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,D)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let _=I=>I+b-Math.hypot(b+this.half,this.D),S=v?le(x.towerR+1-_(p),0,2):0,T=p+S,E=Math.sqrt(Math.max(0,(T+b)*(T+b)-(y+b)*(y+b))),A=Math.atan2(E,y+b);if(u.tp-E<d+.5||u.tp+E>f-.5)continue;let P=o.has(u.k)?0:1;o.add(u.k);let R=2*A+P*Gi;t.line(u.tp-E-d,!0);let F=t.prims.length;if(t.arc(w,b,A,!0),S>.05&&P){let I=Math.min(.2,R*.1),D=Math.min(A,8/T);t.arc(-w,T,I,!0),t.x+=(t.x-x.x)*(p/T-1),t.z+=(t.z-x.z)*(p/T-1),t.arc(-w,p,R-I-D,!0),t.x+=(t.x-x.x)*(T/p-1),t.z+=(t.z-x.z)*(T/p-1),t.arc(-w,T,D,!0)}else t.arc(-w,T,R,!0);t.arc(w,b,A,!0),this.slowSteer&&(t.prims[F].vmax=5.5,t.prims[F+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),d=u.tp+E}t.line(f-d,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let s=e.remainingPatches().filter(m=>!this.skip.some(u=>Math.hypot(u.x-m.x,u.z-m.z)<2.5));if(!s.length)return null;let r=s[0],o=this.half*2,a=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let u=m?r.minX:r.minZ,x=m?r.maxX:r.maxZ,p=(u+x)/2,g=x-u<=o-.6?[p,x-this.half+.3,u+this.half-.3]:[u+this.half-.3,x-this.half+.3];for(let v of e.obstacles){let M=m?v.x:v.z;g.push(M+l(v),M-l(v))}for(let v of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-v)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:v})};h(!0),h(!1);let d=null;for(let m of c){let u=0,x=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/a)),v=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/a)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/a)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/a));for(let S=M;S<=y;S++)for(let T=g;T<=v;T++){if(e.state[S*e.nx+T]!==1)continue;let E=e.minX+(T+.5)*a,A=e.minZ+(S+.5)*a,P=m.axisZ?E:A,R=m.axisZ?A:E;Math.abs(P-m.u)>this.half-.1||(u++,R<x&&(x=R),R>p&&(p=R))}if(!u)continue;let w=!0,b=this.D+this.lowerLead+1,_=this.D+2.5;for(let S of e.obstacles){let T=Math.abs((m.axisZ?S.x:S.z)-m.u),E=m.axisZ?S.z:S.x;T<this.half+S.towerR+.7&&E>x-b-3&&E<p+b+3&&(w=!1)}w&&(!d||u>d.n)&&(d={...m,n:u,a0:x,a1:p,lead:b,tail:_})}if(this._target={x:r.x,z:r.z,area:r.area},!d)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let f=null;for(let m of[1,-1]){let u=new mh(n.x,n.z,n.yaw),x=d.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?d.a0-d.lead:d.a1+d.lead,g=d.a1-d.a0+d.lead+d.tail,v=d.axisZ?d.u:p,M=d.axisZ?p:d.u;if(!u.dubinsTo(v,M,x,this.Rslow*1.15,w=>this.avoidCost(w)))continue;let y=u.cost;u.line(this.lowerLead,!1),u.line(g-this.lowerLead,!0),(!f||y<f.cost)&&(f={prims:u.prims,cost:y})}return f?(this.cleanups++,this.tried.push({axisZ:d.axisZ,u:d.u,x:r.x,z:r.z}),f.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,s=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!s.unfolded)return s.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return s.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let o=this.route[this.idx],a=o?this.measure(o):null;for(;o&&this.s>=o.len;)this.idx++,this.s=0,o=this.route[this.idx],a=o?this.measure(o):null;if(!o){if(this._target){let y=this._target,w=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return s.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=o.dir===0?0:o.dir/o.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),w=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;o.len-this.s<l*w&&(c=M)}let d=this.Ld+Math.max(0,l-6)*.25,f=c-le(a.eR,-.6*d,.6*d)/(d*d)-2*a.sinPsi/d;r.steer=le(n.steerFor(f)/n.lockAt(n.v),-1,1);let m=this.vWork,u=0,x=this.idx,p=this.s,g=3+l*l/6;for(;x<this.route.length&&u<g;){let M=this.route[x];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),u+=M.len-p,p=0,x++}(Math.abs(a.eR)>2.5||Math.abs(a.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=le(m/this.vWork,0,1),r.brake=l>m+.4?le((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let v=o.work;if(!v){let M=o.len-this.s,y=this.idx+1,w=l*s.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<w;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<w&&(v=!0)}return!!s.targetLower!==v&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),s=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let o=-Math.sin(t.yaw0),a=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,d=e.z-t.z0;this.s=h*o+d*a,n.eR=h*l+d*c,n.sinPsi=s*l+r*c}else{let o=e.x-t.cx,a=e.z-t.cz,l=Math.hypot(o,a)||1e-6,c=t.dir*(Math.atan2(a,o)-t.phi0),h=this.s/t.r;c=h+sn(c-h),c<-1&&(c+=Gi),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(s*o+r*a)/l}return n}};var ds=16,fs=8;function PM(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Om(i=256){let t=PM(1337),e=u=>{let x=new Float32Array(u*u);for(let p=0;p<x.length;p++)x[p]=t();return{g:x,freq:u}},n=(u,x,p)=>{let g=u.freq,v=x*g,M=p*g,y=Math.floor(v),w=Math.floor(M),b=v-y,_=M-w,S=b*b*(3-2*b),T=_*_*(3-2*_),E=(y%g+g)%g,A=(w%g+g)%g,P=(E+1)%g,R=(A+1)%g,F=u.g[A*g+E],I=u.g[A*g+P],D=u.g[R*g+E],C=u.g[R*g+P];return(F+(I-F)*S)*(1-T)+(D+(C-D)*S)*T},s=[4,8,16,32].map(e),r=[24,48,96].map(e),o=[64,128].map(e),a=(u,x,p)=>{let g=0,v=.5,M=0;for(let y of u)g+=n(y,x,p)*v,M+=v,v*=.5;return g/M},l=new Float32Array(i*i),c=new Float32Array(i*i),h=new Float32Array(i*i);for(let u=0;u<i;u++)for(let x=0;x<i;x++){let p=(x+.5)/i,g=(u+.5)/i,v=u*i+x,M=a(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[v]=M,c[v]=a(s,p,g),h[v]=a(o,p,g)}let d=u=>{let x=1e9,p=-1e9;for(let g of u)x=Math.min(x,g),p=Math.max(p,g);for(let g=0;g<u.length;g++)u[g]=(u[g]-x)/(p-x)};d(l),d(c),d(h);let f=new Uint8Array(i*i*4);for(let u=0;u<i;u++)for(let x=0;x<i;x++){let p=u*i+x,g=u*i+(x+i-1)%i,v=u*i+(x+1)%i,M=(u+i-1)%i*i+x,y=(u+1)%i*i+x;f[p*4]=Math.max(0,Math.min(255,127.5+(l[v]-l[g])*420)),f[p*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),f[p*4+2]=c[p]*255,f[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new gn(f,i,i,Qe,Ge);return m.wrapS=m.wrapT=Qi,m.minFilter=Cn,m.magFilter=Le,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=In,m.needsUpdate=!0,m}function IM(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l>0?((i-e)*o+(t-n)*a)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(i-e-o*c,t-n-a*c)}function LM(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var jd=4,DM=4,Qd=8;function Bm(i,t,e=5){let n=Math.ceil(t.sizeX*e),s=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*s*4),o=i.polygon,a=i.obstacles??[];for(let c=0;c<s;c++)for(let h=0;h<n;h++){let d=t.minX+(h+.5)/n*t.sizeX,f=t.minZ+(c+.5)/s*t.sizeZ,m=(c*n+h)*4,u=1e9;for(let M=0,y=o.length-1;M<o.length;y=M++)u=Math.min(u,IM(d,f,o[y][0],o[y][1],o[M][0],o[M][1]));let x=LM(o,d,f),p=-1e9,g=0,v=1e9;for(let M of a){let y=(M.pad??0)-Math.max(Math.abs(d-M.x),Math.abs(f-M.z));y>p&&(p=y,g=M.bushy?1:0),v=Math.min(v,Math.hypot(d-M.x,f-M.z))}r[m]=x?Math.max(1,Math.min(255,u/jd*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/DM)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,v/Qd*255)}let l=new gn(r,n,s,Qe,Ge);return l.minFilter=Cn,l.magFilter=Le,l.generateMipmaps=!0,l.wrapS=l.wrapT=mn,l.colorSpace=In,l.needsUpdate=!0,l}function Hm(i,t=2){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let[o,a]of i.polygon)e=Math.min(e,o),s=Math.max(s,o),n=Math.min(n,a),r=Math.max(r,a);return e-=t,n-=t,s+=t,r+=t,{minX:e,minZ:n,maxX:s,maxZ:r,sizeX:s-e,sizeZ:r-n}}var qr=i=>{let t=new qt(i);return new X(t.r,t.g,t.b)},tf={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function Vm(){let i=t=>Array.from({length:t},()=>new ee);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new ee},uMapPx:{value:new zt},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:i(ds)},uImplB:{value:i(ds)},uHi:{value:i(fs)},uCropP:{value:new ee(.5,1,0,0)},uCropGrid:{value:new ee(0,0,100,50)},uCrop3D:{value:new X},uCropShape:{value:new ee(1,1,.3,.05)},uCropLod:{value:new X(26,42,1)},uCropFarA:{value:new X},uCropFarB:{value:new X},uCropUnder:{value:new X},uCropTop:{value:new X},uCropBase:{value:new X},uTune:{value:new ee(1.25,1,1,1)},uTune2:{value:new ee(.13,2.4,1,1)}}}var $r=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${fs}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape; uniform vec3 uCropLod;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var ba=10,xh=6,ef={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},vh=class{constructor(t,e,n,s,r=4096){this.renderer=t,this.bounds=e,this.uniforms=s,this.capacity=r;let o=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,o/e.sizeX,o/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let a=this.rt=new En(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:Qe,type:Ge,minFilter:Cn,magFilter:Le,generateMipmaps:!0,colorSpace:In});this.mask=a.textures[0],this.data=a.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Bn,this.data.minFilter=this.data.magFilter=Ee,this.data.generateMipmaps=!1,this.data.name="surface.data",s.uMask.value=this.mask,s.uData.value=this.data,s.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),s.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*xh*ba),this.n=0;let l=this.ib=new ts(this.buf,ba);l.setUsage(ai);let c=this.geo=new _e;c.setAttribute("aPos",new Tn(l,2,0)),c.setAttribute("aU",new Tn(l,1,2)),c.setAttribute("aAcross",new Tn(l,2,3)),c.setAttribute("aExt",new Tn(l,2,5)),c.setAttribute("aMeta",new Tn(l,3,7)),this.mat=new zs({glslVersion:Ur,depthTest:!1,depthWrite:!1,side:ve,blending:Oi,uniforms:{uMap:s.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new me(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Ds,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Os(-1,1,1,-1,0,1),this.fillMat=new zs({glslVersion:Ur,depthTest:!1,depthWrite:!1,blending:ec,blendEquation:Bi,blendSrc:ta,blendDst:Qo,blendSrcAlpha:ta,blendDstAlpha:Qo,uniforms:{uState:{value:null},uRect:{value:new ee},uMap:s.uMap,uGen:{value:new ee},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new me(new bi(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new qt,this._setSlot(0,ef,0),this.clear()}_setSlot(t,e,n){let s=new qt(e.tint??ef.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(s.r,s.g,s.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",s=this.slots.get(n);if(s===void 0){s=this.nSlots<ds?this.nSlots++:ds-1,this.slots.set(n,s);let r=t?.kind;this._setSlot(s,t?.furrow??ef,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=s}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,s=t.r0,r=t.l1,o=t.r1,a=t.a??-.5*Math.hypot(s.x-n.x,s.z-n.z),l=t.b??-a,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,d=s.x-n.x,f=s.z-n.z,m=o.x-r.x,u=o.z-r.z,x=Math.hypot(d,f)||1,p=Math.hypot(m,u)||1;d/=x,f/=x,m/=p,u/=p;let g=this.buf,v=this.n*xh*ba,M=(A,P,R,F,I)=>{g[v]=A,g[v+1]=P,g[v+2]=R,g[v+3]=F,g[v+4]=I,g[v+5]=a,g[v+6]=l,g[v+7]=e,g[v+8]=c,g[v+9]=h,v+=ba},y=s.x-n.x,w=s.z-n.z,b=o.x-r.x,_=o.z-r.z,S=y*_-w*b,T=-1,E=-1;if(Math.abs(S)>1e-12){let A=r.x-n.x,P=r.z-n.z;T=(A*_-P*b)/S,E=(A*w-P*y)/S}if(T>0&&T<1&&E>0&&E<1){let A=n.x+y*T,P=n.z+w*T,R=a+(l-a)*(T+E)*.5,F=(d+m)*.5,I=(f+u)*.5,D=.15;M(n.x,n.z,a,d,f),M(r.x,r.z,a,m,u),M(A+F*D,P+I*D,R+D,F,I),M(s.x,s.z,l,d,f),M(o.x,o.z,l,m,u),M(A-F*D,P-I*D,R-D,F,I)}else M(n.x,n.z,a,d,f),M(s.x,s.z,l,d,f),M(r.x,r.z,a,m,u),M(s.x,s.z,l,d,f),M(o.x,o.z,l,m,u),M(r.x,r.z,a,m,u);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),s=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=s,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*xh*ba;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*xh),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,s,r,o,a=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new gn(new Uint8Array(e*n),e,n,as,Ge),this.stateTex.minFilter=this.stateTex.magFilter=Ee,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(s,r,1/(e*o),1/(n*o)),c.uGen.value.set(a,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),s=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||s<0||n>=this.w||s>=this.h)return null;let r=new Uint8Array(4),o=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,o,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:o[0],angle:o[1],time:o[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var NM=`
varying vec3 vFsWorld;
${$r}
uniform vec4 uImplA[${ds}]; uniform vec4 uImplB[${ds}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,FM=`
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
    float vd = fC.r * ${jd.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${Qd.toFixed(1)};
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
`;function Gm(i,t){let e=new Pr(i.polygon.map(([c,h])=>new zt(c,h))),n=new Xo(e),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getX(c),d=s.getY(c);s.setXYZ(c,h,0,d)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let o=n.index;if(o){let c=o.getX(0),h=o.getX(1),d=o.getX(2);if((s.getZ(h)-s.getZ(c))*(s.getX(d)-s.getX(c))-(s.getX(h)-s.getX(c))*(s.getZ(d)-s.getZ(c))<0)for(let m=0;m<o.count;m+=3){let u=o.getX(m+1);o.setX(m+1,o.getX(m+2)),o.setX(m+2,u)}}n.computeBoundingSphere(),n.computeBoundingBox();let a=new es({color:16777215,roughness:1,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+NM).replace("#include <map_fragment>",FM).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},a.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new me(n,a);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),a.dispose()}}}function kM(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function UM(i,t,e=7){let n=kM(e),s=[],r=[],o=[],a=[],l=[];for(let u=0;u<i;u++)l.push(u);let c=[];for(let u=0;u<t;u++)c.push(Math.floor(u*i/t));let h=l.filter(u=>!c.includes(u)),d=[...c,...h],f=[];for(let u=0;u<i;u++){let x=(u+.2+.6*n())/i*Math.PI*2,p=i>1?.2+.3*n():0,g=n()*Math.PI*2,v=g+1.2+n()*.8;f.push({ox:Math.cos(x)*p,oz:Math.sin(x)*p,ca:Math.cos(g),sa:Math.sin(g),tx:Math.cos(v),tz:Math.sin(v),top:.68+.32*n(),lean:.16+.26*n(),w1:.1+.05*n(),sh:.8+.4*n()})}d.forEach((u,x)=>{let{ox:p,oz:g,ca:v,sa:M,tx:y,tz:w,top:b,lean:_,w1:S,sh:T}=f[u],E=.07,A=s.length/3,P=x>=t?1:0,R=(F,I,D,C)=>{s.push(p+v*F+y*D*C,I,g+M*F+w*D*C),o.push(T,1,P),a.push(p,g)};R(0,0,-1,E),R(0,0,1,E),R(_,b,-1,S),R(_,b,1,S),r.push(A,A+1,A+2,A+1,A+3,A+2)});let m=new _e;return m.setAttribute("position",new te(s,3)),m.setIndex(r),m.setAttribute("normal",new te(o,3)),m.setAttribute("uv",new te(a,2)),m}var sf=196,zM=`
uniform float uTiles[${sf}]; uniform vec4 uTileP; uniform vec4 uTileQ; // per-slot tile ids (ti + tj*T) | instances per tile, per tile side, tiles per side, lattice spacing | near instances, near slots, instances kept per far tile
${$r}
varying vec3 vCropCol;
float cRnd(uint i){ i = i * 747796405u + 2891336453u; i = ((i >> ((i >> 28u) + 4u)) ^ i) * 277803737u; i ^= i >> 22u; return float(i >> 8u) * (1.0 / 16777216.0); }
`,OM=`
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
  for (int i = 0; i < ${fs}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`,Wm=new $n,nf=new Yt,_h=new an,Xm=new X,qm=(i,t)=>i-t*Math.floor(i/t+.5);function BM(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s][0],a=i[s][1],l=i[r][0],c=i[r][1];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function $m(i,{spacing:t,grid:e,blades:n,core:s,tiles:r,lod:o,polygon:a=null}){let l=r,c=Math.max(1,Math.round(e/t/l)),h=c*l,d=h*t,f=h*h,m=c*c,u=UM(n,n);i.uCropLod.value.set(o[0],o[1],n/s*.8-1);let x=Math.max(1,Math.round(m*s/n)),p={value:new ee(m,c,l,t)},g={value:new ee(0,0,x,0)},v=new Float32Array(sf),M=new Float32Array(sf),y=new Ke({color:16777215,side:ve});y.onBeforeCompile=R=>{Object.assign(R.uniforms,i),R.uniforms.uTiles={value:v},R.uniforms.uTileP=p,R.uniforms.uTileQ=g,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
`+zM).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",OM),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},y.customProgramCacheKey=()=>"fauramin-crop-v4";let w=new On;w.setAttribute("position",u.attributes.position),w.setAttribute("normal",u.attributes.normal),w.setAttribute("uv",u.attributes.uv),w.setIndex(u.index),w.instanceCount=0;let b=new me(w,y);b.frustumCulled=!1,b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,b.visible=!1,b.name="surface.crop";let _=[];for(let R=0;R<l;R++)for(let F=0;F<l;F++)_.push({id:F+R*l,x0:F*c*t,x1:(F+1)*c*t,y0:R*c*t,y1:(R+1)*c*t});let S=d/2,T=n*2,E=.5*i.uCropShape.value.y+.6,A={tris:0,tiles:0,noCull:!1};function P(R,F,I,D,C){R.updateMatrixWorld(),nf.copy(R.matrixWorld).invert(),nf.premultiply(R.projectionMatrix),Wm.setFromProjectionMatrix(nf),R.getWorldPosition(Xm);let N=0,U=0,W=i.uCropLod.value.y;for(let H=0;H<_.length;H++){let G=_[H],V=G.x1-G.x0,B=G.y1-G.y0,$=qm(G.x0-F,d),et=qm(G.y0-I,d),Z=!1,tt=1e9;for(let mt=0;mt<2;mt++)for(let bt=0;bt<2;bt++){let it=Math.max($-mt*d,-S),ut=Math.min($-mt*d+V,S),Tt=Math.max(et-bt*d,-S),wt=Math.min(et-bt*d+B,S);if(ut<=it||wt<=Tt)continue;let Nt=Math.max(it,Math.min(0,ut)),Lt=Math.max(Tt,Math.min(0,wt));if(Nt*Nt+Lt*Lt>S*S*.97)continue;let Ot=F+(it+ut)/2,Vt=I+(Tt+wt)/2,Q=Math.hypot(ut-it,wt-Tt)/2+E;if(_h.center.set(D*Ot-C*Vt,.45,C*Ot+D*Vt),_h.radius=Q,!!Wm.intersectsSphere(_h)){if(a){let yt=!0;for(let st=0;st<4&&yt;st++){let xt=F+(st&1?ut:it),ft=I+(st&2?wt:Tt);BM(a,D*xt-C*ft,C*xt+D*ft)&&(yt=!1)}for(let st=0;st<a.length&&yt;st++){let xt=a[st][0],ft=a[st][1],z=D*xt+C*ft-F,Y=-C*xt+D*ft-I;z>it&&z<ut&&Y>Tt&&Y<wt&&(yt=!1)}if(yt)continue}Z=!0,tt=Math.min(tt,_h.center.distanceTo(Xm)-Q)}}A.noCull&&(Z=!0,tt=0),Z&&(tt>W?M[U++]=G.id:v[N++]=G.id)}for(let H=0;H<U;H++)v[N+H]=M[H];g.value.x=N*m,g.value.y=N,w.instanceCount=N*m+U*x,b.visible=w.instanceCount>0,A.tris=w.instanceCount*T,A.tiles=N+U}return{mesh:b,G:d,radius:S,count:f,state:A,update:P,dispose(){w.dispose(),y.dispose(),u.dispose()}}}function rf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function yh(i,t,{depth:e=!1,grow:n=.3,tuft:s=!1,leaf:r=!1}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
normal = normalize(vNormal);`))},i.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+s+r,i}function Ym(i,t,e){let n=new ze;n.name="surface.pads";let s=rf(4242),r=i.obstacles??[],o=[],a=0,l=0,c=[],h=[],d=new Us(1,e==="low"?0:1),f=d.attributes.position,m=rf(5),u=new Map;for(let H=0;H<f.count;H++){let G=f.getX(H).toFixed(3)+f.getY(H).toFixed(3)+f.getZ(H).toFixed(3),V=u.get(G);V===void 0&&(V=.86+.28*m(),u.set(G,V)),f.setXYZ(H,f.getX(H)*V,f.getY(H)*V,f.getZ(H)*V)}for(let H=0;H<f.count;H++){let G=Math.hypot(f.getX(H),f.getY(H),f.getZ(H));d.attributes.normal.setXYZ(H,f.getX(H)/G,f.getY(H)/G,f.getZ(H)/G)}let x=yh(new Ke({color:16777215,side:ve}),t),p=yh(new Lr({depthPacking:cd,side:ve}),t,{depth:!0}),g=e==="low"?12:34,v=[],M=[],y=rf(77);for(let H=0;H<3;H++){let G=H/3*Math.PI*2+y(),V=Math.cos(G),B=Math.sin(G),$=v.length/3,et=.8+.4*y(),Z=.35+.5*y(),tt=.3;v.push(0,0,0,V*et*.5-B*tt,Z*.6,B*et*.5+V*tt,V*et*.5+B*tt,Z*.6,B*et*.5-V*tt,V*et,Z,B*et),M.push($,$+1,$+2,$+1,$+3,$+2)}let w=new _e;w.setAttribute("position",new te(v,3)),w.setIndex(M),w.computeVertexNormals();let b=yh(new Ke({color:16777215,side:ve}),t,{leaf:!0});o.push(d,x,p,w,b);let _=new Yt,S=new Ve,T=new on,E=new qt,A=new X,P=new X,R=new X,F=new X(0,1,0),I=new Ve,D=new Ve;for(let H of r){if(!H.bushy||!H.pad)continue;let G=[],V=e==="low"?.95:.72,B=Math.ceil(H.pad*2/V);for(let Z=0;Z<B;Z++)for(let tt=0;tt<B;tt++){let mt=H.x-H.pad+(tt+.5+(s()-.5)*.7)*V,bt=H.z-H.pad+(Z+.5+(s()-.5)*.7)*V,it=Math.hypot(mt-H.x,bt-H.z),ut=(.5+.3*s())*(e==="low"?1.2:1);it<(H.towerR??1.5)+ut*.55||G.push({x:mt,z:bt,rad:ut,sy:.85+.6*s(),rot:s()*6.283,tone:s(),lift:.25+.3*s()})}if(!G.length)continue;let $=new an(new X(H.x,.6,H.z),H.pad*1.42+1.2);G.forEach((Z,tt)=>{T.set((s()-.5)*.6,Z.rot,(s()-.5)*.6),S.setFromEuler(T),A.set(Z.rad,Z.rad*Z.sy,Z.rad),P.set(Z.x,Z.rad*Z.sy*Z.lift+.12,Z.z),_.compose(P,S,A),c.push({m:_.clone(),c:[.022+.02*Z.tone,.075+.05*Z.tone,.012+.01*Z.tone]}),Z.q=S.clone(),Z.cy=P.y}),a+=G.length;let et=[];for(let Z of G)for(let tt=0;tt<g;tt++){let mt=y()*1.25-.25,bt=y()*Math.PI*2,it=Math.sqrt(Math.max(0,1-mt*mt));R.set(it*Math.cos(bt),mt,it*Math.sin(bt)),P.set(R.x*Z.rad,R.y*Z.rad*Z.sy,R.z*Z.rad).multiplyScalar(.97).applyQuaternion(Z.q),P.x+=Z.x,P.y+=Z.cy,P.z+=Z.z,P.y<.03&&(P.y=.03),R.applyQuaternion(Z.q),R.y+=.9,R.normalize(),I.setFromUnitVectors(F,R),D.setFromAxisAngle(F,y()*6.283),I.multiply(D);let ut=(.15+.12*y())*(e==="low"?1.5:1.3);A.set(ut,ut,ut),_.compose(P,I,A);let Tt=y(),wt=y()<.22?1:0;et.push({m:_.clone(),c:[.05+.06*Tt+.07*wt,.15+.15*Tt+.13*wt,.024+.014*Tt+.02*wt],k:y()})}for(let Z of et)h.push(Z)}let C=[];for(let H of r){if(H.bushy||!H.pad)continue;let G=e==="low"?.5:.3,V=Math.ceil(H.pad*2/G);for(let B=0;B<V;B++)for(let $=0;$<V;$++){let et=H.x-H.pad+($+s())*G,Z=H.z-H.pad+(B+s())*G;Math.hypot(et-H.x,Z-H.z)<(H.towerR??1.5)+1||C.push({x:et,z:Z,s:.22+.2*s(),h:.16+.2*s(),rot:s()*6.283,tone:s()})}}let N=0;if(C.length){let H=new No(1,1,5,1,!0);H.translate(0,.5,0),H.rotateX(Math.PI),H.translate(0,1,0);let G=yh(new Ke({color:16777215,side:ve}),t,{grow:.05,tuft:!0}),V=new xn(H,G,C.length),B=new Yt,$=new Ve,et=new on,Z=new qt,tt=new X,mt=new X;C.forEach((bt,it)=>{et.set(0,bt.rot,0),$.setFromEuler(et),tt.set(bt.s,bt.h,bt.s),mt.set(bt.x,0,bt.z),B.compose(mt,$,tt),V.setMatrixAt(it,B),Z.setRGB(.1+.09*bt.tone,.36+.16*bt.tone,.03+.03*bt.tone),V.setColorAt(it,Z)}),V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0,V.receiveShadow=!0,V.frustumCulled=!1,V.name="surface.padgrass",n.add(V),N=C.length,o.push(H,G,V)}if(c.length){let H=new xn(d,x,c.length);c.forEach((G,V)=>{H.setMatrixAt(V,G.m),H.setColorAt(V,E.setRGB(G.c[0],G.c[1],G.c[2]))}),H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0,H.castShadow=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.name="surface.bushes",H.customDepthMaterial=p,n.add(H),o.push(H)}if(h.length){let H=new xn(w,b,h.length);h.forEach((G,V)=>{H.setMatrixAt(V,G.m),H.setColorAt(V,E.setRGB(G.c[0],G.c[1],G.c[2]))}),H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.name="surface.leaves",n.add(H),l=h.length,o.push(H)}let U={leaves:l,noCull:!1};function W(){}return{group:n,bushCount:a,leafCount:l,tuftCount:N,state:U,update:W,dispose(){for(let H of o)H.dispose?.()}}}var Zm={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,core:3,tiles:11,lod:[22,35],coverPpm:6},low:{ppm:8,cropSpacing:.54,cropGrid:86,blades:5,core:3,tiles:8,lod:[24,38],coverPpm:4}};function Km({renderer:i,scene:t,fieldSim:e=null,fieldDef:n,quality:s="high"}){let r=Zm[s]??Zm.high,o=Vm(),a=Hm(n,2),l=Om(256),c=Bm(n,a,r.coverPpm);o.uNoise.value=l,o.uCover.value=c;let h=new vh(i,a,r.ppm,o),d=tf[n.crop]??tf.wheat,f=n.cropAngle??0,m=Math.cos(f),u=Math.sin(f);o.uCropP.value.set(d.row,m,u,1),o.uCropShape.value.set(d.height,d.size*r.cropSpacing/.37,d.lean,d.wind),o.uCropFarA.value.copy(qr(d.farA)),o.uCropFarB.value.copy(qr(d.farB)),o.uCropUnder.value.copy(qr(d.under)),o.uCropTop.value.copy(qr(d.top)),o.uCropBase.value.copy(qr(d.base)),o.uTune2.value.x=d.rowContrast;let x=Math.max(1.2,...(n.obstacles??[]).map(E=>E.towerR??1.5));o.uTune2.value.y=x+.9;let p=new ze;p.name="surface";let g=Gm(n,o);p.add(g.mesh);let v=r.cropSpacing;o.uCropP.value.x=v;let M=$m(o,{spacing:v,grid:r.cropGrid,blades:r.blades,core:r.core,tiles:r.tiles,lod:r.lod,polygon:n.polygon});p.add(M.mesh),o.uCropGrid.value.set(0,0,M.G,M.radius),o.uCrop3D.value.set(0,0,M.radius);let y=Ym(n,o,s);p.add(y.group),t.add(p);let w=new X,b=new X,_=0,S=!0,T={group:p,map:h,quality:s,debug:{crop:M.state,pads:y.state},paint(E){h.add(E)},paintMany(E,{dry:A=!1}={}){let P=A?-1e3:h.time;for(let R=0;R<E.length;R++)h.add(E[R],P)},update({dt:E=0,time:A=0,camera:P,focus:R}={}){_++,h.time=A,o.uTime.value=A,h.flush(!0);let F=performance.now()*.001;o.uWind.value=F%3600,o.uPulse.value=.5+.5*Math.sin(F*5.2);let I=R?.x??0,D=R?.z??0;if(P){P.getWorldPosition(b),P.getWorldDirection(w);let C=Math.hypot(w.x,w.z),U=M.radius*.6;w.y<-.001&&C>.001?U=Math.min(U,Math.max(0,b.y)*C/-w.y):C<=.001&&(U=0),I=b.x+(C>.001?w.x/C:0)*U,D=b.z+(C>.001?w.z/C:0)*U}o.uCrop3D.value.set(I,D,M.radius),o.uCropGrid.value.x=m*I+u*D,o.uCropGrid.value.y=-u*I+m*D,P&&y.update(b),P&&S&&M.update(P,o.uCropGrid.value.x,o.uCropGrid.value.y,m,u)},reset(){h.clear(),T.setHighlight(null)},syncFromSim(){let E=e;E?.state&&h.fillFromGrid(E.state,E.nx,E.nz,E.minX,E.minZ,E.cell??.25,Math.atan2(u,m))},fillAll(){h.fillAll(Math.atan2(u,m))},setHighlight(E){let A=o.uHi.value;for(let P=0;P<fs;P++){let R=E?.[P];R?A[P].set(R.x,R.z,Math.min(7,Math.max(1.6,Math.sqrt((R.area??1)/Math.PI)*1.5+1.3)),0):A[P].set(0,0,0,0)}},tune(E={}){let A=o.uTune.value,P=o.uTune2.value;E.soilGain!==void 0&&(A.x=E.soilGain),E.cropGain!==void 0&&(A.y=E.cropGain),E.wet!==void 0&&(A.z=E.wet),E.relief!==void 0&&(A.w=E.relief),E.rowContrast!==void 0&&(P.x=E.rowContrast),E.grassGain!==void 0&&(P.z=E.grassGain),E.crop3D!==void 0&&(o.uCropP.value.w=E.crop3D?1:0,S=!!E.crop3D,S||(M.mesh.visible=!1))},stats(){return{quality:s,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.state.tris,cropTiles:M.state.tiles,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(E,A){try{return h.sample(E,A)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return T}var of=70*Math.PI/180,cf=[.62,-.785],Jm=Math.hypot(...cf),Yn=new X(cf[0]/Jm*Math.cos(of),Math.sin(of),cf[1]/Jm*Math.cos(of)).normalize(),hf=new qt("#fff2df"),uf=3,df=new qt("#d5e0ff"),jm=new qt("#a8896c"),ff=1,Ma="#a5afda",Qm="#2f74d6",tg=i=>new ae().set(...i).invert(),HM=tg([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),VM=tg([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),ps=new X,af=i=>{i=Math.min(Math.max(i,0),.98);let t=1-.983729*i,e=.0245786-.432951*i,n=-90537e-9-.238081*i;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function eg(i,t=new qt){return t.set(i),ps.set(t.r,t.g,t.b).applyMatrix3(VM),ps.set(af(ps.x),af(ps.y),af(ps.z)).applyMatrix3(HM).multiplyScalar(.6),t.setRGB(Math.max(ps.x,4e-4),Math.max(ps.y,4e-4),Math.max(ps.z,4e-4))}var lf=["r","g","b"].map(i=>(hf[i]*uf*Yn.y+df[i]*ff)/Math.PI);function Qt(i,t=1){let e=eg(i);return e.setRGB(e.r/lf[0]*t,e.g/lf[1]*t,e.b/lf[2]*t)}function cn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var GM={},bh=(i,t)=>GM[i]??=t();function WM(i,t){let e=cn(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return n}function $s(i,t,e,n=.5){let s=[],r=1,o=0;for(let a=0;a<t;a++)s.push({n:i<<a,a:WM(i<<a,e+a*17),amp:r}),o+=r,r*=n;return(a,l)=>{let c=0;for(let{n:h,a:d,amp:f}of s){let m=(a-Math.floor(a))*h,u=(l-Math.floor(l))*h,x=Math.floor(m)%h,p=Math.floor(u)%h,g=m-Math.floor(m),v=u-Math.floor(u);g=g*g*(3-2*g),v=v*v*(3-2*v);let M=(x+1)%h,y=(p+1)%h;c+=f*((d[p*h+x]*(1-g)+d[p*h+M]*g)*(1-v)+(d[y*h+x]*(1-g)+d[y*h+M]*g)*v)}return c/o}}function Mh(i,t,e,{wrap:n=Qi,aniso:s=8,mips:r=!0}={}){let o=new gn(i,t,e,Qe,Ge);return o.wrapS=o.wrapT=n,o.magFilter=Le,o.minFilter=r?Cn:Le,o.generateMipmaps=r,o.anisotropy=s,o.needsUpdate=!0,o}function ng(){let t=bh("noise",()=>{let e=new Uint8Array(1048576),n=52,s=cn(5),r=new Float32Array(n*n),o=new Float32Array(n*n),a=new Float32Array(n*n);for(let p=0;p<n*n;p++)r[p]=s(),o[p]=s(),a[p]=s();let l=$s(8,5,11,.6),c=$s(110,2,23,.7),h=$s(4,5,37,.5),d=new Float32Array(512*512),f=new Float32Array(512*512),m=new Float32Array(512*512),u=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let v=g/512,M=p/512,y=p*512+g,w=v*n,b=M*n,_=Math.floor(w),S=Math.floor(b),T=9,E=0;for(let A=-1;A<2;A++)for(let P=-1;P<2;P++){let R=(S+A+n)%n*n+(_+P+n)%n,F=_+P+r[R]-w,I=S+A+o[R]-b,D=F*F+I*I;D<T&&(T=D,E=a[R])}d[y]=l(v,M),f[y]=c(v,M),m[y]=h(v,M),u[y]=(1-Math.sqrt(T))*.62+E*.28+f[y]*.35}let x=(p,g)=>{let v=0,M=0;for(let y of p)v+=y;v/=p.length;for(let y of p)M+=(y-v)**2;M=Math.sqrt(M/p.length);for(let y=0;y<p.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(p[y]-v)/M*48))};return x(u,0),x(d,1),x(f,2),x(m,3),e});return Mh(t,512,512)}function ig(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,i,t),n(r);let o=r.getImageData(0,0,i,t).data,a=new Uint8Array(i*t*4);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=((t-1-l)*i+c)*4,d=(l*i+c)*4;a[h]=a[h+1]=a[h+2]=o[d],a[h+3]=o[d+1]}return a}var wa=i=>`rgb(${Math.max(0,Math.min(255,i|0))},255,0)`;function sg(){let i=bh("leaf",()=>ig(512,256,150,t=>{let e=cn(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let s=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(s*5+1)),o=128+Math.cos(s)*r,a=128+Math.sin(s)*r;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=wa(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return Mh(i,512,256,{wrap:mn,aniso:4})}function rg(){let i=bh("tuft",()=>ig(512,512,140,t=>{let e=cn(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let s=n>200,r=s?11:10;for(let o=0;o<r;o++){let a=o*2.4+e()*.5,l=Math.sqrt((o+.3)/r)*88,c=n+Math.cos(a)*l,h=128+Math.sin(a)*l,d=e()*90,f=(s?20:25)+e()*14;for(let m=0;m<17;m++){let u=m/17,x=e()*6.283,p=s?f*(.55+e()*.75)*(1-u*.4):13+e()*14,g=s?0:f*Math.sqrt(e())*1.15,v=e()*6.283,M=c+Math.cos(v)*g,y=h+Math.sin(v)*g;t.strokeStyle=wa(40+d+u*95+e()*45),t.lineWidth=s?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(x)*p,y+Math.sin(x)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let s=34+e()*188,r=120+e()*100,o=(e()-.5)*60+(s-128)*.22,a=n/74;t.strokeStyle=wa(70+a*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(s,256),t.quadraticCurveTo(s,256-r*.6,s+o,256-r),t.stroke(),t.strokeStyle=wa(135+a*80+e()*50),t.lineWidth=8+e()*5;let l=s+o,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+o*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let s=300+e()*168,r=70+e()*150,o=(e()-.5)*120+(s-384)*.4,a=n/80;t.fillStyle=wa(90+a*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(s-l,256),t.quadraticCurveTo(s-l*.5,256-r*.7,s+o,256-r),t.quadraticCurveTo(s+l,256-r*.6,s+l,256),t.fill()}t.restore()}));return Mh(i,512,512,{wrap:mn,aniso:4})}function og(){let s=bh("cloud",()=>{let r=new Uint8Array(1310720),o=$s(4,5,91,.6),a=$s(4,5,191,.6),l=cn(1234);for(let c=0;c<8;c++){let h=c>=5,d=h?12:17,f=[],m=c%4*256,u=(c>>2)*160;for(let x=0;x<d;x++){let p=l()*2-1,g=1-Math.abs(p)**1.7,v=(h?9:12)+g*(h?14:24)*(.5+l()*.6);f.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),v])}for(let x=0;x<160;x++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,v=x/160*.5+c*.31,M=p+(o(g,v)-.5)*46,y=x+(a(g,v)-.5)*38,w=0,b=0,_=0;for(let[F,I,D]of f){let C=(M-F)/D,N=(y-I)/D,U=1-C*C-N*N;if(U>-.35){let W=Math.max(0,U+.35);w=Math.max(w,W);let H=W*W*W;b+=H*(.5+.5*Math.max(-1,Math.min(1,N*1.1-C*.25))),_+=H}}let S=Math.max(0,Math.min(1,(y-34)/16)),T=Math.max(0,Math.min(1,w*1.9-.12))*S,E=Math.max(0,Math.min(1,(y-40)/60)),A=_>0?.55*(b/_)+.45*E:0,P=Math.min(1,p/12,(255-p)/12,x/8,(159-x)/8),R=((u+x)*1024+m+p)*4;r[R]=r[R+1]=r[R+2]=Math.min(255,(A*1.05+(a(g*2.3,v*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(A*1.05+(a(g*2.3,v*2.3)-.5)*.35)*255)),r[R+3]=T*T*(3-2*T)*P*255}}return r});return Mh(s,1024,320,{wrap:mn,aniso:1})}var Yr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Re=1536,Zn=1024,ag=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function XM(i,t,e){let n=1e12,s=1;for(let r=0,o=i.length-1;r<i.length;o=r++){let a=i[o][0]-i[r][0],l=i[o][1]-i[r][1],c=t-i[r][0],h=e-i[r][1],d=Math.max(0,Math.min(1,(c*a+h*l)/(a*a+l*l))),f=c-a*d,m=h-l*d;n=Math.min(n,f*f+m*m);let u=e>=i[r][1],x=e<i[o][1],p=a*h>l*c;(u&&x&&p||!u&&!x&&!p)&&(s=-s)}return s*Math.sqrt(n)}function lg(i){let t=i.polygon,e=t.map(I=>I[0]),n=t.map(I=>I[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=i.scenery,c=l.neighbours,h=cn([...i.id].reduce((I,D)=>I*31+D.charCodeAt(0),7)),d=[],f=(s+r)/2,m=9,u=(I,D,C,N,U)=>{let W=[];for(let H=0;H<I.length;H++){let G=I[H],V=I[(H+1)%I.length],B=(G[0]*D+G[1]*C-N)*U,$=(V[0]*D+V[1]*C-N)*U;if(B<=0&&W.push(G),B*$<0){let et=B/(B-$);W.push([G[0]+(V[0]-G[0])*et,G[1]+(V[1]-G[1])*et])}}return W},x=I=>D=>{let C={type:Yr[I]??0,tint:h(),ang:h(),poly:D};return d.push(C),{leaf:C}},p=(I,D,C,N,U,W=!1)=>H=>{let G=u(H,I,D,C,1),V=u(H,I,D,C,-1);return{nx:I,nz:D,d:C,hid:W,a:N(G),b:U(V)}},g=(I,D,C,N)=>p(1,0,I,D,C,N),v=(I,D,C,N)=>p(0,1,I,D,C,N),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=I=>D=>{let C=1e9,N=-1e9,U=1e9,W=-1e9,H=0,G=0;for(let[wt,Nt]of D)C=Math.min(C,wt),N=Math.max(N,wt),U=Math.min(U,Nt),W=Math.max(W,Nt),H+=wt,G+=Nt;if(D.length<3)return x("grass")(D);H/=D.length,G/=D.length;let V=N-C,B=W-U,$=Math.hypot(H,G),et=150+$*.22+h()*130;if(Math.max(V,B)<et)return x(I??M[h()*M.length|0])(D);let Z=(h()-.5)*.34,tt=Math.cos(Z),mt=Math.sin(Z),bt=.36+h()*.28,it,ut,Tt;return V>B?(it=tt,ut=mt,Tt=(C+V*bt)*tt+G*mt):(it=-mt,ut=tt,Tt=-H*mt+(U+B*bt)*tt),p(it,ut,Tt,y(),y())(D)},w=[],b,_=(I,D,C,N,U)=>w.push({axis:I,pos:D,a:C,b:N,w:U}),S=c.north,T=c.south,E=g(r+130,v(o-215,y(),x(S)),y()),A=g(r+185,x(c.east),y());if(l.trackSide==="west"){let I=s-3,D=a+m+6;_(0,I,-Re,Re,2),_(1,D,-Re,I,2.7),_(1,o-232,-Re,Re,2.6),_(1,a+190,I,Re,2.4),b=g(I,v(o-62,v(o-150,y(),g(I-90,x("grass"),x("wood"))),v(D,g(s-290,y(),x(c.west)),g(I-170,y(),v(a+190,x(T==="grass"?"wheat":"soil"),y())))),v(o-2.4,E,v(a+m-1.5,A,v(a+190,g(r+70,x(T),y()),g(r+160,x("soil"),y())))))}else{let I=a+m+3;_(1,I,-Re,Re,2),_(0,s-16,I,Re,2.5),_(0,r+200,-Re,Re,2.4),_(1,o-240,-Re,Re,2.6),b=v(I,v(o-2.4,g(s-40,y(),E),v(a+2,g(f,g(s-210,y(),x(c.west)),g(r+200,x(c.east),y()),!0),x("grass"))),g(s-16,g(s-220,y(),x("ripe")),v(I+180,g(r+90,x(T),x("soil")),y())))}let P=b([[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]]),R=(I,D)=>{let C=P,N=1e9;for(;!C.leaf;){let U=C.nx*I+C.nz*D-C.d;C.hid||(N=Math.min(N,Math.abs(U))),C=U<0?C.a:C.b}return R.d=N,C.leaf};return{def:i,poly:t,x0:s,x1:r,z0:o,z1:a,headZ:a,H:m,leaves:d,roads:w,find:R,roadDist:(I,D)=>{let C=1e9;for(let N of w){let U=N.axis?D:I,W=N.axis?I:D,H=Math.max(N.a-W,W-N.b,0);C=Math.min(C,Math.hypot(U-N.pos,H)-N.w)}return C},dist:(I,D)=>XM(t,I,D)}}var cg=i=>`
#define NP ${i.poly.length}
#define NR ${i.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Re).toFixed(1)}+.5; }
`,qM=`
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
`;function hg({layout:i,tex:t,quality:e,shared:n}){let s=new Uint8Array(Zn*Zn*4),r=new Uint8Array(Zn*Zn),o=2*Re/Zn;for(let _=0;_<Zn;_++)for(let S=0;S<Zn;S++){let T=(S+.5)*o-Re,E=(_+.5)*o-Re,A=i.find(T,E),P=_*Zn+S;s[P*4]=A.type,s[P*4+1]=A.tint*255,s[P*4+2]=A.ang*255,s[P*4+3]=255,r[P]=Math.min(255,i.find.d*10)}let a=new gn(s,Zn,Zn),l=new gn(r,Zn,Zn,as);a.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=Le,a.minFilter=a.magFilter=Ee;let c={uLandA:{value:a},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:i.poly.map(_=>new zt(..._))},uRoad:{value:i.roads.map(_=>new ee(_.axis,_.pos,_.a,_.b))},uRoadW:{value:i.roads.map(_=>_.w)},uHead:{value:new ee(i.headZ,i.H,i.x0-1.5,0)},uLo:{value:ag.map(_=>Qt(_[0]))},uHi:{value:ag.map(_=>Qt(_[1]))},uTime:n.uTime,uDirt:{value:Qt("#d2b6ae")},uDirtLo:{value:Qt("#9b7f78")},uVerge:{value:Qt("#b4b47c")},uVergeLo:{value:Qt("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(_,S)=>new zt(_,S),d=420,f=3400,m=[],u=[],x=-.06,p=i.poly.map((_,S)=>{let T=i.poly.length,E=i.poly[(S+T-1)%T],A=i.poly[(S+1)%T],P=E[0]-_[0],R=E[1]-_[1],F=A[0]-_[0],I=A[1]-_[1],D=Math.hypot(P,R),C=Math.hypot(F,I);return h(_[0]+(P/D+F/C)*.3,_[1]+(R/D+I/C)*.3)}),g=(_,S)=>{let T=m.length/3,E=qn.triangulateShape(_,[S]);for(let P of[..._,...S])m.push(P.x,x,P.y);let A=[..._,...S];for(let[P,R,F]of E)(A[R].x-A[P].x)*(A[F].y-A[P].y)-(A[R].y-A[P].y)*(A[F].x-A[P].x)>0?u.push(T+P,T+F,T+R):u.push(T+P,T+R,T+F)},v=_=>[h(-_,-_),h(_,-_),h(_,_),h(-_,_)],M=qn.isClockWise(p)?p:p.slice().reverse();g(v(d),M),g(v(f),v(d).reverse());let y=new _e;y.setAttribute("position",new te(m,3)),y.setAttribute("normal",new te(m.map((_,S)=>S%3===1?1:0),3)),y.setIndex(u);let w=new Ke;w.userData.u=c,w.onBeforeCompile=_=>{Object.assign(_.uniforms,c),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
`+cg(i)+qM).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},w.customProgramCacheKey=()=>"land"+i.poly.length+"_"+i.roads.length;let b=new me(y,w);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),w.dispose(),a.dispose(),l.dispose()}}}function ug({layout:i,tex:t,quality:e,shared:n,land:s}){let r=e==="high",o=r?106e3:23e3,a=r?104:88,l=new _e,c=[],h=[],d=[];for(let G=0;G<2;G++){let V=G?0:1,B=G?1:0,$=G*4;for(let[et,Z]of[[-1,0],[1,0],[1,1],[-1,1]])c.push(et*V,Z,et*B),h.push(et*.5+.5,Z);d.push($,$+1,$+2,$,$+2,$+3)}for(let[G,V]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.push(G*1.2,.72+G*.2+V*.14,V*1.2),h.push(G*.5+.5,V*.5+1.5);d.push(8,10,9,8,11,10),l.setAttribute("position",new te(c,3)),l.setAttribute("normal",new te(c.map((G,V)=>V%3===1?1:0),3)),l.setAttribute("uv",new te(h,2)),l.setIndex(d),n.uTuftC.value.z=a;let m=(()=>{let G=new Ke({map:t.tuft,alphaTest:.4,side:ve});return G.onBeforeCompile=V=>{Object.assign(V.uniforms,s.uniforms,G.userData.tiles),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
`+cg(i)+`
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
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},G.customProgramCacheKey=()=>"tufts2"+e+i.poly.length+"_"+i.roads.length,G})(),u=r?11:8,x=.45,p=r?[24,40]:[20,32];s.uniforms.uTuftLod={value:new X(p[0],p[1],x)};let g=Math.floor(o/(u*u)),v=Math.floor(g*x);s.uniforms.uTuftLod.value.z=v/g;let M=new Float32Array(196),y=new Float32Array(196),w={value:new ee(v,g,u,0)},b=new On;for(let G of["position","normal","uv"])b.setAttribute(G,l.attributes[G]);b.setIndex(l.index),b.instanceCount=0,m.userData.tiles={uTiles:{value:M},uTileP:w};let _=new me(b,m);_.frustumCulled=!1,_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.visible=!1,_.name="world-tufts";let S=[];for(let G=0;G<u*u;G++)S.push({id:G,x0:G%u/u*a,y0:Math.floor(G/u)/u*a});let T=new $n,E=new Yt,A=new an,P=new X,R=G=>G-a*Math.floor(G/a+.5),F=a/u,I=a*.5,D={tris:0,tiles:0,noCull:!1},C=[Math.min(...i.poly.map(G=>G[0])),Math.min(...i.poly.map(G=>G[1])),Math.max(...i.poly.map(G=>G[0])),Math.max(...i.poly.map(G=>G[1]))],N=(G,V,B,$)=>{for(let et=0;et<i.poly.length;et++){let Z=i.poly[et];if(Z[0]>G&&Z[0]<V&&Z[1]>B&&Z[1]<$)return!0}return!1},U=i.poly,W=(G,V)=>{let B=!1;for(let $=0,et=U.length-1;$<U.length;et=$++){let[Z,tt]=U[$],[mt,bt]=U[et];tt>V!=bt>V&&G<(mt-Z)*(V-tt)/(bt-tt)+Z&&(B=!B)}return B};function H(G){G.updateMatrixWorld(),E.copy(G.matrixWorld).invert().premultiply(G.projectionMatrix),T.setFromProjectionMatrix(E),G.getWorldPosition(P);let V=n.uTuftC.value.x,B=n.uTuftC.value.y,$=0,et=0;for(let Z of S){let tt=R(Z.x0-V),mt=R(Z.y0-B),bt=!1,it=1e9;for(let ut=0;ut<2;ut++)for(let Tt=0;Tt<2;Tt++){let wt=Math.max(tt-ut*a,-I),Nt=Math.min(tt-ut*a+F,I),Lt=Math.max(mt-Tt*a,-I),Ot=Math.min(mt-Tt*a+F,I);if(Nt<=wt||Ot<=Lt)continue;let Vt=Math.max(wt,Math.min(0,Nt)),Q=Math.max(Lt,Math.min(0,Ot));if(Vt*Vt+Q*Q>I*I)continue;let yt=V+wt,st=V+Nt,xt=B+Lt,ft=B+Ot,z=.8;A.center.set((yt+st)/2,.4,(xt+ft)/2),A.radius=Math.hypot(st-yt,ft-xt)/2+1.8,T.intersectsSphere(A)&&(yt-z>C[0]&&st+z<C[2]&&xt-z>C[1]&&ft+z<C[3]&&W(yt-z,xt-z)&&W(st+z,xt-z)&&W(st+z,ft+z)&&W(yt-z,ft+z)&&!N(yt-z,st+z,xt-z,ft+z)||(bt=!0,it=Math.min(it,A.center.distanceTo(P)-A.radius)))}D.noCull&&(bt=!0,it=0),bt&&(it>p[1]?y[et++]=Z.id:M[$++]=Z.id)}for(let Z=0;Z<et;Z++)M[$+Z]=y[Z];w.value.w=$,b.instanceCount=$*g+et*v,_.visible=b.instanceCount>0,D.tris=b.instanceCount*6,D.tiles=$+et}return{mesh:_,state:D,update:H,dispose(){b.dispose(),l.dispose(),m.dispose()}}}var Ys=i=>{let t=new qt(i);return t.convertLinearToSRGB(),t};function dg({tex:i,quality:t,shared:e}){let n=new ze;n.name="world-sky";let s=new qo(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new Ne({side:ln,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:Ys(Ma)},uL:{value:Ys("#7fa6ea")},uM:{value:Ys("#4f92e6")},uZ:{value:Ys(Qm)},uNoise:{value:i.noise},uTime:e.uTime,uSun:{value:Yn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),o=new me(s,r);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let a=t==="high"?150:96,l=cn(4242),c=new Float32Array(a*4),h=new Float32Array(a*4);for(let u=0;u<a;u++){let x=u/a,p=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=p<.13,v=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,v,g?5+(l()*3|0):l()*5|0],u*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],u*4)}let d=new On;d.setAttribute("position",new te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute("aA",new yi(c,4)),d.setAttribute("aB",new yi(h,4)),d.instanceCount=a;let f=new Ne({transparent:!0,side:ve,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:i.cloud},uTime:e.uTime,uTop:{value:Ys("#f3edf6")},uBase:{value:Ys("#a7a2cf")},uHaze:{value:Ys("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new me(d,f);return m.frustumCulled=!1,m.renderOrder=-5,n.add(m),{group:n,dispose(){s.dispose(),r.dispose(),d.dispose(),f.dispose()}}}var Fe=new X,Kn=new X,Pi=new X,Ce=new X,wh=new X,Sh=[.75,.5],Dn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,s,r,o,a,l=Sh[0],c=Sh[1],h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,s,r){Fe.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Kn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),Ce.crossVectors(Fe,Kn).normalize();let o=this.count;for(let a of[t,e,n,s])this.vert(...a,Ce.x,Ce.y,Ce.z,r);this.i.push(o,o+1,o+2,o,o+2,o+3)}tri(t,e,n,s){Fe.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Kn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ce.crossVectors(Fe,Kn).normalize();let r=this.count;for(let o of[t,e,n])this.vert(...o,Ce.x,Ce.y,Ce.z,s);this.i.push(r,r+1,r+2)}box(t,e,n,s,r,o,a,l=0,c=a){let h=Math.cos(l),d=Math.sin(l),f=(m,u,x)=>{let p=m*s/2,g=x*o/2;return[t+p*h+g*d,e+u*r,n-p*d+g*h]};this.quad(f(-1,0,1),f(1,0,1),f(1,1,1),f(-1,1,1),a),this.quad(f(1,0,-1),f(-1,0,-1),f(-1,1,-1),f(1,1,-1),a),this.quad(f(1,0,1),f(1,0,-1),f(1,1,-1),f(1,1,1),a),this.quad(f(-1,0,-1),f(-1,0,1),f(-1,1,1),f(-1,1,-1),a),this.quad(f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1),c)}house(t,e,n,s,r,o,a,l,c,h=0){let d=Math.cos(h),f=Math.sin(h),m=.5,u=(v,M,y)=>[t+v*d+y*f,e+M,n-v*f+y*d],x=s/2,p=o/2;this.quad(u(-x,0,p),u(x,0,p),u(x,r,p),u(-x,r,p),l),this.quad(u(x,0,-p),u(-x,0,-p),u(-x,r,-p),u(x,r,-p),l),this.quad(u(x,0,p),u(x,0,-p),u(x,r,-p),u(x,r,p),l),this.quad(u(-x,0,-p),u(-x,0,p),u(-x,r,p),u(-x,r,-p),l),this.tri(u(x,r,p),u(x,r,-p),u(x,r+a,0),l),this.tri(u(-x,r,-p),u(-x,r,p),u(-x,r+a,0),l);let g=a/p*m;this.quad(u(-x-m,r-g,p+m),u(x+m,r-g,p+m),u(x+m,r+a+.05,0),u(-x-m,r+a+.05,0),c),this.quad(u(x+m,r-g,-p-m),u(-x-m,r-g,-p-m),u(-x-m,r+a+.05,0),u(x+m,r+a+.05,0),c)}lathe(t,e,n,s,r=16,o=!0){for(let a=0;a<s.length-1;a++){let[l,c]=s[a],[h,d]=s[a+1],f=s[a][2],m=l-h,u=d-c,x=Math.hypot(m,u)||1,p=m/x,g=u/x,v=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,w=Math.cos(y),b=Math.sin(y);this.vert(t+w*l,e+c,n+b*l,w*g,p,b*g,f),this.vert(t+w*h,e+d,n+b*h,w*g,p,b*g,f)}for(let M=0;M<r;M++){let y=v+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(o){let[a,l,c]=s[s.length-1];if(a>.01){let h=this.vert(t,e+l,n,0,1,0,c??s[s.length-2][2]);for(let d=0;d<=r;d++){let f=d/r*Math.PI*2;this.vert(t+Math.cos(f)*a,e+l,n+Math.sin(f)*a,0,1,0,c??s[s.length-2][2])}for(let d=0;d<r;d++)this.i.push(h,h+2+d,h+1+d)}}}tube(t,e,n,s,r,o=5){Pi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),wh.set(Math.abs(Pi.y)>.9?1:0,Math.abs(Pi.y)>.9?0:1,0),Fe.crossVectors(wh,Pi).normalize(),Kn.crossVectors(Pi,Fe);let a=this.count;for(let l=0;l<=o;l++){let c=l/o*Math.PI*2,h=Math.cos(c),d=Math.sin(c);Ce.set(Fe.x*h+Kn.x*d,Fe.y*h+Kn.y*d,Fe.z*h+Kn.z*d),this.vert(t[0]+Ce.x*n,t[1]+Ce.y*n,t[2]+Ce.z*n,Ce.x,Ce.y,Ce.z,r),this.vert(e[0]+Ce.x*s,e[1]+Ce.y*s,e[2]+Ce.z*s,Ce.x,Ce.y,Ce.z,r)}for(let l=0;l<o;l++){let c=a+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,s,r,o,a,l,c=1,h=.12,d=Math.random,f=0){let m=new Us(1,c),u=m.attributes.position,x=new Map,p=new qt;for(let g=0;g<u.count;g++){Fe.fromBufferAttribute(u,g);let v=`${Fe.x.toFixed(3)},${Fe.y.toFixed(3)},${Fe.z.toFixed(3)}`,M=x.get(v);if(M===void 0){let y=1+(d()-.5)*2*h;Ce.set(Fe.x/s,Fe.y/r,Fe.z/o).normalize(),p.copy(a).lerp(l,Math.max(0,Math.min(1,Ce.y*.5+.5))),M=this.vert(t+Fe.x*s*y,e+Fe.y*r*y,n+Fe.z*o*y,Ce.x,Ce.y,Ce.z,p,Sh[0],Sh[1],f),x.set(v,M)}this.i.push(M)}m.dispose()}card(t,e,n,s,r,o,a,l,c,h,d,f,m,u,x){Pi.set(s,r,o).normalize(),wh.set(Math.abs(Pi.y)>.9?1:0,Math.abs(Pi.y)>.9?0:1,0),Fe.crossVectors(wh,Pi).normalize(),Kn.crossVectors(Pi,Fe);let p=Math.cos(l)*a,g=Math.sin(l)*a,v=this.count;for(let[M,y,w,b]of[[-1,-1,d,f],[1,-1,m,f],[1,1,m,u],[-1,1,d,u]]){let _=M*p-y*g,S=M*g+y*p;this.vert(t+Fe.x*_+Kn.x*S,e+Fe.y*_+Kn.y*S,n+Fe.z*_+Kn.z*S,c[0],c[1],c[2],h,w,b,x)}this.i.push(v,v+1,v+2,v,v+2,v+3)}build(){let t=new _e;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("color",new te(this.c,3)),t.setAttribute("uv",new te(this.u,2)),t.setAttribute("aFlag",new te(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var Zr=Qt("#7a5c4c",1.1),Eh=Qt("#4b382f"),pg=[.004,.004,.496,.996];function Kr(i,t,e,n,s,r,o,a=1,l=.72,c=0){let h=e.reduce((m,u)=>m+u[3]*u[4],0),d=new qt,f=new X;for(let[m,u,x,p,g]of e){i.blob(m,u,x,p*l,g*l,p*l,r,o,c,.1,t,a);let v=Math.max(3,Math.round(n*p*g/h));for(let M=0;M<v;M++){let y=(M+.5)/v*2-1,w=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),_=b*Math.cos(w),S=b*Math.sin(w),T=y,E=s*(.75+t()*.5);f.set(_/p,T/g,S/p).normalize();let A=Math.max(0,Math.min(1,T*.55+.5+(t()-.5)*.3));d.copy(r).lerp(o,A).multiplyScalar(1.45),f.y+=.35,f.normalize(),i.card(m+_*p*.84,u+T*g*.84,x+S*p*.84,_+(t()-.5)*1.1,T+(t()-.5)*1.1+.25,S+(t()-.5)*1.1,E,t()*6.28,[f.x,f.y,f.z],d,...pg,a)}}}var Th=(i,t,e=.1)=>{let n=Qt("#1e2a18",.55);for(let s=0;s<2;s++)i.card(s*.8,e+s*.01,s*.5,0,1,0,t,s*1.1,[0,1,0],n,...pg,2)};function pf(i,t,e=0){let n=cn(i),s=new Dn,r=Qt("#26381a"),o=Qt("#6d8238");if(t==="vfar")return s.tube([0,-.2,0],[.2,5,0],.34,.2,Eh,3),Kr(s,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],7,3.4,r,o,1,.8),Th(s,6.2,.22),s.build();if(t==="far")return s.tube([0,-.2,0],[.2,5,0],.34,.2,Eh,3),Kr(s,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,r,o,1,.8),Th(s,6.2,.22),s.build();let a=[],l=6,c=[.25,2.7,.1];s.tube([0,-.2,0],c,.42,.3,Zr,6);for(let h=0;h<l;h++){let d=h/l*6.283+n()*.7,f=h===0?.6:2.5+n()*1.5,m=Math.cos(d)*f,u=Math.sin(d)*f,x=5.7+n()*1.1+(h===0?.9:0);a.push([m,x,u,2.1+n()*.8,1.05+n()*.4]),s.tube(c,[m*.8,x-.5,u*.8],.2,.07,Eh,4)}if(e===2){let h=[a[0],a[1],a[3],a[5]].map(([d,f,m,u,x])=>[d,f,m,u*1.22,x*1.12]);Kr(s,n,h,44,1.95,r,o)}else Kr(s,n,a,e?78:130,e?1.6:1.25,r,o);return Th(s,5.6),s.build()}function fg(i,t,e=!1){let n=cn(i),s=new Dn,r=Qt("#1f431c"),o=Qt("#568a3a"),a=[],l=t?7:3;for(let c=0;c<l;c++){let h=c/l*6.283,d=c?.75+n()*.35:0;a.push([Math.cos(h)*d,.42+n()*.3+(c?0:.22),Math.sin(h)*d*.8,.72+n()*.28,.55+n()*.25])}return Kr(s,n,a,t?e?150:250:e?12:15,t?e?.29:.225:e?.8:.72,r,o,1,.86,t&&!e?1:0),t||Th(s,1.7,.08),s.build()}function $M(){let i=cn(8),t=new Dn,e=Qt("#2c481d"),n=Qt("#7d9c40"),s=[];t.lathe(0,-.2,0,[[1.35,0,Zr],[.85,.7,Zr],[.68,2,Zr],[.74,3.3,Zr]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[o,a,l]of r){let c=[o*.45,3.1+(a-3.1)*.5,l*.45];t.tube([o*.06,2.7,l*.06],c,.5,.3,Zr,6),t.tube(c,[o,a,l],.3,.12,Eh,5)}for(let o=0;o<15;o++){let a=o*2.4,l=o/15,c=o<9?3.6+i()*1.3:1.9+i()*1.2,h=o<9?6.3+i()*1.7:9+i()*1.7;s.push([Math.cos(a)*c,h,Math.sin(a)*c,2+i()*.7,1.45+i()*.5])}return s.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),Kr(t,i,s,1050,.72,e,n,1,.74,1),t.build()}function mg({layout:i,tex:t,quality:e,shared:n}){let s=new ze;s.name="world-flora";let r=e==="high",o=[],a=I=>{let D=new Ke({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ve});return o.push(D),D.onBeforeCompile=C=>{C.uniforms.uTime=n.uTime,C.uniforms.uCam=n.uCam,C.uniforms.uFoc=n.uFoc,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${I?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},D.customProgramCacheKey=()=>"leaf"+I,D},l=a(!1),c=new Yt,h=new Ve,d=new X,f=new X,m=new X(0,1,0),u=new qt,x=(I,D,C=l,N=!1,U=!1)=>{if(o.push(I),!D.length)return;let W=new Map;for(let G of D){let V=U?Math.floor((Math.atan2(G[2],G[0])/6.2832+.5)*U*.9999):0;(W.get(V)??W.set(V,[]).get(V)).push(G)}let H=[...W.values()];for(let G of H){if(!G.length)continue;let V=new xn(I,C,G.length);G.forEach(([B,$,et,Z,tt,mt,bt,it,ut,Tt],wt)=>{c.compose(d.set(B,$,et),h.setFromAxisAngle(m,bt),f.set(Z,tt,mt)),V.setMatrixAt(wt,c),V.setColorAt(wt,u.setRGB(it,ut,Tt))}),V.castShadow=N,V.receiveShadow=N,V.computeBoundingSphere(),V.frustumCulled=!0,s.add(V),o.push(V)}},p=cn(i.def.id.length*977+3),g=[[],[]],v=[],M=[],y=500,w=()=>{let I=p();return I<.12?[1.7,.8,.66]:I<.3?[1.35,.98,.8]:I<.6?[.72,.9,.72]:[1,1,1]},b=(I,D,C=1)=>{let N=i.dist(I,D);if(N<75||i.roadDist(I,D)<5||Math.max(Math.abs(I),Math.abs(D))>1500)return;C*=.85+p()*.5;let U=w(),W=.8+p()*.4,H=[I,-.06,D,C*(.9+p()*.25),C*(.9+p()*.3),C,p()*6.28,U[0]*W,U[1]*W,U[2]*W,N];(N<240?g[p()*2|0]:v).push(H)},_=(I,D,C)=>{if(i.dist(I,D)<9||i.roadDist(I,D)<2.4)return;let U=.75+p()*.5;M.push([I,-.1,D,C*(1.2+p()*.5),C*(.8+p()*.4),C,p()*6.28,U*(p()<.15?1.35:1),U,U])};for(let I of i.leaves){let D=I.poly,C=0,N=0;for(let W of D)C+=W[0]/D.length,N+=W[1]/D.length;let U=i.dist(C,N);if(I.type===Yr.wood){let W=D.map(V=>V[0]),H=D.map(V=>V[1]),G=U<400?8.5:14;for(let V=Math.min(...W);V<Math.max(...W);V+=G)for(let B=Math.min(...H);B<Math.max(...H);B+=G){let $=V+(p()-.5)*G,et=B+(p()-.5)*G;i.find($,et)===I&&p()<.85&&b($,et,1.05)}}if(I.type===Yr.soil||I.type===Yr.grass||I.type===Yr.wheat)for(let W=0,H=p()*3|0;W<H;W++){let G=p()*D.length|0,V=.25+p()*.5;b(C+(D[G][0]-C)*V,N+(D[G][1]-N)*V,1.15)}for(let W=0;W<D.length;W++){let H=D[W],G=D[(W+1)%D.length],V=G[0]-H[0],B=G[1]-H[1],$=Math.hypot(V,B);if($<24||Math.hypot((H[0]+G[0])/2,(H[1]+G[1])/2)>1480)continue;let et=i.dist((H[0]+G[0])/2,(H[1]+G[1])/2),Z=p();if(Z<.3&&et<620)for(let tt=0;tt<$;tt+=2.6+p()*1.4)p()<.12&&(tt+=5+p()*14),_(H[0]+V*tt/$+(p()-.5),H[1]+B*tt/$+(p()-.5),.8+p()*.7);else if(Z<.72){let tt=1+(p()*2.4|0),mt=et>600?12:8;for(let bt=0;bt<tt;bt++)for(let it=0;it<$;it+=mt*(.7+p()*.7)){let ut=(bt-(tt-1)/2)*8+(p()-.5)*4;b(H[0]+V*it/$-B/$*ut,H[1]+B*it/$+V/$*ut)}}else if(Z<.86)for(let tt=p()*40;tt<$;tt+=25+p()*50)b(H[0]+V*tt/$,H[1]+B*tt/$,1.1)}}for(let I=0;I<(r?900:420);I++){let D=I*2.39996,C=620+640*Math.sqrt(I*.618%1),N=C+90*Math.sin(D*3),U=Math.round(D*14)/14;b(Math.cos(U+(p()-.5)*.06)*N,Math.sin(U+(p()-.5)*.06)*N,1.25)}if(i.def.scenery.neighbours.north==="village")for(let I=0;I<230;I++){let D=i.x0-3+p()*180,C=i.z0-76-p()**1.5*130;!n.blocked(D,C,7)&&(p()<.62||C>i.z0-105)&&b(D,C)}let S=(I,D)=>{for(;I.length>D;)I[p()*I.length|0]=I[I.length-1],I.pop()};g.forEach(I=>S(I,r?300:90)),S(v,r?2600:540),S(M,r?1500:400);let T=r?105:60,E=[...g[0],...g[1]];x(pf(1,"near",r?0:1),E.filter(I=>I[10]<T)),x(pf(2,"near",r?1:2),E.filter(I=>I[10]>=T)),x(pf(3,"vfar"),v,l,!1,5),x(fg(4,!1,!r),M,l,!1,2);let A=[],P=i.def.start,R=(I,D=1)=>{let C=i.z1+6.6+(p()-.5)*.5;for(let N=0;N<2;N++)A.push([I+(N-.5)*2.1*D,-.05,C+(p()-.5)*.8,1.45*D,(1.05+p()*.25)*D,1.15*D,p()*6.28,.95+p()*.1,1,.9])};R(P.x-1.2),R(P.x+4.6,1.05),R(P.x+7.6,1);for(let I=P.x+17;I<i.x1-4;I+=9+p()*22)R(I,.75+p()*.4),p()<.5&&R(I+3.4,.8+p()*.3);x(fg(6,!0,!r),A,l,!0);let F=i.def.obstacles.filter(I=>I.type==="oak");if(F.length){let I=$M();x(I,F.map(D=>[D.x,0,D.z,1,1,1,.6,1,1,1]),a(!0),!0)}return{group:s,counts:{near:g[0].length+g[1].length,far:v.length,hedge:M.length},dispose(){o.forEach(I=>I.dispose())}}}var Jr=36,Zs=13.5,YM=1.42;function ZM(i=28){let t=new Dn,e=Qt("#e4e8f4"),n=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(p=>Qt(p,2.2)),s=Qt("#b7b2b0");t.lathe(0,-.1,0,[[2.35,0,s],[2.3,.3,s],[1.9,.42,s],[1.5,.44,s]],i,!1);let r=p=>1.5+(.8-1.5)*Math.pow(p/Jr,.85),o=[],a=.3;for(let p of n)o.push([r(a),a,p]),a+=.8;for(let p of[a,12,20,28,Jr-1.2])o.push([r(p),p,e]);t.lathe(0,0,0,o,i);let l=Qt("#dbdfee");for(let p of[13,25])t.lathe(0,p,0,[[r(p)+.03,0,l],[r(p)+.03,.16,l]],i,!1);let c=Qt("#7d8794",1.6);t.box(-1.44,.55,0,.16,2.1,.95,c),t.box(-1.75,-.1,0,.9,.62,1.3,s),t.box(-2.3,-.1,0,.5,.32,1.3,s);let h=Qt("#eceefc"),d=Qt("#c3c9ea"),f=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],m=14,u=t.count,x=new X;f.forEach(([p,g])=>{for(let v=0;v<=m;v++){let M=v/m*6.28318,y=Math.cos(M),w=Math.sin(M),b=1/Math.pow(Math.abs(y)**4+Math.abs(w)**4,.25);x.set(Math.sign(y)*Math.abs(y)**2,Math.sign(w)*Math.abs(w)**2,0).normalize(),t.vert(y*p*b,Jr+w*p*b,g,x.x,x.y,x.z,w<-.2?d:h)}});for(let p=0;p<f.length-1;p++)for(let g=0;g<m;g++){let v=u+p*(m+1)+g;t.i.push(v,v+1,v+m+2,v,v+m+2,v+m+1)}return t.box(0,Jr+1,-1.6,.8,.5,1,d),t.build()}function KM(){let i=new Dn,t=Qt("#eef0fc"),e=Qt("#e0202c",1.15),n=Qt("#dfe3f6"),s=new X,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],o=14,a=i.count;r.forEach(([d,f])=>{for(let m=0;m<=o;m++){let u=m/o*6.28318;s.set(Math.cos(u)*.9,Math.sin(u)*.9,f>0?f*.7:0).normalize(),i.vert(Math.cos(u)*d,Math.sin(u)*d,f,s.x,s.y,s.z,n)}});for(let d=0;d<r.length-1;d++)for(let f=0;f<o;f++){let m=a+d*(o+1)+f;i.i.push(m,m+1,m+o+2,m,m+o+2,m+o+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Zs-.35,Zs],c=d=>d<1.6?.7:d<3.2?.7+(d-1.6)/1.6*.65:d>Zs-.2?.14:1.35-(d-3.2)/(Zs-3.2)*.85,h=d=>d===6||d>=10?e:t;for(let d=0;d<3;d++){let f=d*2.0943951,m=Math.cos(f),u=Math.sin(f);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let p=h(x),g=y=>{let w=c(y),b=y<1.6?.6:.42*(1-y/Zs)+.1,_=.5*(1-y/Zs)**1.5+.06,S=Math.cos(_),T=Math.sin(_);return[[-.32*w,0],[0,b*.5],[.68*w,0],[0,-b*.5]].map(([E,A])=>{let P=E*S-A*T,R=E*T+A*S;return[P*m-y*u,P*u+y*m,R]})},v=g(l[x]),M=g(l[x+1]);for(let y=0;y<4;y++){let w=(y+1)%4;i.quad(v[w],v[y],M[y],M[w],p)}}}return i.build()}function JM(){let i=new Dn,t=Qt("#b3bccb",1.1),e=Qt("#8f99ab"),n=Qt("#5c7d76"),s=Qt("#b1aca8"),r=38,o=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.box(l*1.45,-.1,c*1.45,.55,.5,.55,s);let h=[0,26,r];for(let d=0;d<2;d++)i.tube([l*o(h[d]),h[d],c*o(h[d])],[l*o(h[d+1]),h[d+1],c*o(h[d+1])],.1,.085,t,4)}let a=.4;for(;a<r-1;){let l=Math.max(1.3,o(a)*1.9),c=Math.min(r,a+l),h=o(a),d=o(c),f=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let u=f[m],x=f[(m+1)%4];i.tube([u[0]*h,a,u[1]*h],[x[0]*d,c,x[1]*d],.05,.05,e,3),i.tube([x[0]*h,a,x[1]*h],[u[0]*d,c,u[1]*d],.05,.05,e,3),i.tube([u[0]*d,c,u[1]*d],[x[0]*d,c,x[1]*d],.05,.05,e,3)}a=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let d=o(l);for(let f of[-1,1])i.tube([h*d,l,f*d],[h*c,l+.15,0],.07,.05,t,3),i.tube([h*d,l+1.5,f*d],[h*c,l+.2,0],.06,.05,t,3);for(let f=1;f<4;f++){let m=h*(d+(c-d)*f/4);i.tube([m,l+.05,d*(1-f/4)],[m,l+1.4*(1-f/4)+.1,0],.04,.04,e,3)}i.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return i.build()}var jM=[[28,4.6],[32,5.8],[35.8,3.8]];function mf(i,t,e,n,s,r){let o=Math.cos(n),a=Math.sin(n),l=[],c=(w,b)=>[t+w*o+b*a,e-w*a+b*o],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(w=>Qt(w)),d=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(w=>Qt(w)),f=Qt("#6f89b4",1.3),m=Qt("#56698f",1.5),u=Qt("#c9d2e4"),x=Qt("#e6e9f2"),p=Qt("#33415a"),g=(w,b,_)=>{let S=c(w,b);return l.push([S[0],S[1],_]),S};for(let w=0;w<(r?13:8);w++){let b=w%2,_=-70+w*11.5+s()*4,S=24-b*26-s()*8,T=g(_,S,8),E=n+(s()<.3?Math.PI/2:0)+(s()-.5)*.2,A=9+s()*4,P=3.4+(s()<.4?2.6:0);i.house(T[0],0,T[1],A,P,7+s()*2,2.8+s(),h[s()*5|0],d[s()*5|0],E);let R=c(_+2,S);i.box(R[0],P+1.6,R[1],.8,2.3,.8,d[1],E);for(let F=-1;F<2;F+=2){let I=c(_+F*A*.22,S+4.2);i.box(I[0],1.1,I[1],1.4,1.3,.3,p,n)}}for(let[w,b,_,S,T]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let E=g(w,b,_*.55);i.house(E[0],0,E[1],_,T,S,3,Qt("#a9b4c9"),f,n+.05)}for(let w=0;w<8;w++){let b=g(74+w%4*7.6,-52-(w>>2)*8,5);i.lathe(b[0],0,b[1],[[3.6,0,u],[3.6,13,x],[.5,15.6,x]],14)}let v=g(62,-58,9);i.box(v[0],0,v[1],13,21,10,m,n,f),v=c(62,-58),i.box(v[0],21,v[1],6,9,6,m,n,f),v=g(118,-66,8),i.box(v[0],0,v[1],20,11,12,f,n,Qt("#8396bd"));for(let[w,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _=c(118+w*5,-66+b*4),S=c(118+w*2.4,-66+b*2.4);i.tube([_[0],11,_[1]],[S[0],36,S[1]],.4,.35,m,4)}for(let w=14;w<36;w+=5){let b=c(118,-66),_=9.5-(w-11)*.19;i.box(b[0],w,b[1],_,.5,_*.85,m,n)}v=c(118,-66),i.box(v[0],36,v[1],7,2.6,6,m,n);let M=c(66,-58),y=c(88,-52);if(i.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,f,4),v=c(62,-58),i.tube([v[0],30,v[1]],[v[0],44,v[1]],.18,.06,m,4),r)for(let w=0;w<14;w++){let b=c(-30+w%7*4.2,-10-(w>6?9:0));i.box(b[0],.1,b[1],1.9,1.3,4.2,Qt(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][w&3]),n)}return l}function gg(i){return i.def.scenery.neighbours.north==="village"?{x:i.x0+78,z:i.z0-128,rot:.06,full:!0}:{x:i.x1+250,z:i.z0-380,rot:-.4,full:!1}}function xg({layout:i,quality:t,shared:e}){let n=new ze;n.name="world-structures";let s=[],r=t==="high",o=cn(51),a=new Yt,l=new Yt,c=new Yt,h=new Ke({vertexColors:!0});s.push(h);let d=new Ke({vertexColors:!0,emissive:new qt("#8ea6e6"),emissiveIntensity:.24});s.push(d),d.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let f=i.def.obstacles.filter(V=>V.type==="turbine").map(V=>({x:V.x,z:V.z,s:1})),m=f.length;for(let[V,B]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])i.roadDist(V,B)>6&&f.push({x:V,z:B,s:1.05});f.forEach((V,B)=>{V.yaw=YM+Math.sin(B*2.7)*.09,V.ph=(B*1.37+.4)%2.0944,V.w=.8+.16*Math.sin(B*4.1)});let u=ZM(r?28:14),x=KM();s.push(u,x);let p=new xn(u,d,f.length),g=new xn(x,d,f.length);s.push(p,g),f.forEach((V,B)=>{a.makeRotationY(V.yaw).scale(new X(V.s,V.s,V.s)).setPosition(V.x,0,V.z),p.setMatrixAt(B,a),V.base=a.clone().multiply(l.makeTranslation(0,Jr,2.6)).multiply(c.makeRotationX(-.07))});let v=V=>{for(let B=0;B<f.length;B++){let $=f[B];a.makeRotationZ($.ph-V*$.w),l.multiplyMatrices($.base,a),l.toArray(g.instanceMatrix.array,B*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(ai),v(0);for(let V of[p,g])V.castShadow=!0,V.receiveShadow=!1,V.frustumCulled=!1,n.add(V);let M=new Ne({transparent:!0,side:ve,depthFunc:_r,uniforms:{uSun:{value:Yn},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});s.push(M);for(let V of[p,g]){let B=V.geometry,$=new xn(B,M,0);$.instanceMatrix=V.instanceMatrix,$.count=m,$.frustumCulled=!1,$.renderOrder=-8,m&&n.add($)}let y=i.def.obstacles.filter(V=>V.type==="pylon");if(y.length){let V=y[0],B=y[1]??{x:V.x+100,z:V.z},$=B.x-V.x,et=B.z-V.z,Z=Math.hypot($,et),tt=$/Z,mt=et/Z,bt=[[V.x-tt*420,V.z-mt*420],[V.x-tt*285,V.z-mt*285],[V.x-tt*145,V.z-mt*145],[V.x,V.z],[B.x,B.z],[B.x+tt*150,B.z+mt*150],[B.x+tt*300,B.z+mt*300],[B.x+tt*450,B.z+mt*450]],it=JM();s.push(it);let ut=Math.atan2(-mt,tt)+Math.PI/2,Tt=new xn(it,h,bt.length);s.push(Tt),bt.forEach(([yt,st],xt)=>Tt.setMatrixAt(xt,a.makeRotationY(ut).setPosition(yt,0,st))),Tt.castShadow=!0,Tt.frustumCulled=!1,n.add(Tt);let wt=[],Nt=Math.cos(ut),Lt=-Math.sin(ut);for(let yt=0;yt<bt.length-1;yt++)for(let[st,xt]of jM)for(let ft of[-1,1]){let z=bt[yt],Y=bt[yt+1],ot=Math.hypot(Y[0]-z[0],Y[1]-z[1]),nt=Math.min(4.5,ot*ot/5200),rt=14;for(let Rt=0;Rt<rt;Rt++)for(let At of[Rt/rt,(Rt+1)/rt])wt.push(z[0]+(Y[0]-z[0])*At+Nt*xt*ft,st-1.5-nt*4*At*(1-At),z[1]+(Y[1]-z[1])*At+Lt*xt*ft)}let Ot=new _e;Ot.setAttribute("position",new te(wt,3));let Vt=new Tr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});s.push(Ot,Vt);let Q=new Po(Ot,Vt);Q.frustumCulled=!1,n.add(Q)}let w=new Dn,b=e.village,_=mf(w,b.x,b.z,b.rot,o,b.full);e.foot.push(..._),b.full?mf(w,640,520,2.2,o,!1):mf(w,-560,420,1.1,o,!1);for(let[V,B]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(i.roadDist(V,B)<16)continue;let $=o()*3;w.house(V,0,B,12,4.5,8,3,Qt("#ece3d8"),Qt("#a5523a"),$),w.house(V+20,0,B+9,26,5.5,13,3.4,Qt("#a8715a"),Qt("#6b6f86"),$);for(let et=0;et<2;et++)w.lathe(V-14-et*6,0,B+6,[[2.6,0,Qt("#c9d2e4")],[2.6,11,Qt("#e6e9f2")],[.3,13,Qt("#e6e9f2")]],12)}let S=w.build();s.push(S);let T=new me(S,h);T.name="world-village",n.add(T);let E=260,A=13,P=[],R=[],F=[],I=Qt("#7d564b"),D=Qt("#b28672"),C=Qt("#6d6a42"),N=new qt,U=e.fbm;for(let V=0;V<=A;V++)for(let B=0;B<=E;B++){let $=V/A,et=B/E*6.28318,Z=1560+1750*$,tt=B/E,mt=Math.cos(et)*Z,bt=Math.sin(et)*Z,it=Math.max(0,U(tt*2,.17)-.5)*2.6,ut=Math.max(0,U(tt*5,$*.7+.2)-.42),Tt=Math.sin(Math.min(1,$*1.25)*Math.PI*.5),wt=Math.exp(-((($-.28)/.16)**2)),Nt=-3+Tt*20+wt*(it*165+ut*130)+Tt*ut*120*(.5+it);P.push(mt,Nt,bt);let Lt=U(tt*9+.3,$*3);N.copy(I).lerp(D,Math.min(1,Math.max(0,(Lt-.3)*2.2))),Nt<16?N.lerp(C,.75):Lt>.62&&N.lerp(C,.5),R.push(N.r,N.g,N.b)}for(let V=0;V<A;V++)for(let B=0;B<E;B++){let $=V*(E+1)+B,et=$+E+1;F.push($,$+1,et,$+1,et+1,et)}let W=new _e;W.setAttribute("position",new te(P,3)),W.setAttribute("color",new te(R,3)),W.setIndex(F),W.computeVertexNormals();let H=new Ke({vertexColors:!0,side:ve});s.push(W,H),H.onBeforeCompile=V=>{V.uniforms.uNoise={value:e.noise},V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let G=new me(W,H);return G.frustumCulled=!1,G.name="world-hills",G.renderOrder=1,n.add(G),{group:n,spin:v,turbines:f,dispose(){s.forEach(V=>V.dispose())}}}function vg({layout:i,shared:t}){let e=new ze;e.name="world-life";let n=9,s=new On;s.setAttribute("position",new te([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),s.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),s.setAttribute("aS",new yi(new Float32Array(Array.from({length:n*4},(b,_)=>(_*.6180339+.13)%1)),4)),s.instanceCount=n;let r=new Ne({side:ve,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new X(i.x1*.3,0,(i.z0+i.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),o=new me(s,r);o.frustumCulled=!1,e.add(o);let a=new Dn,l=Qt("#1a1a1f"),c=Qt("#2f6fe0"),h=Qt("#c8362c"),d=Qt("#eef0f6");a.box(0,.9,-1.2,1.2,1.1,2.4,c),a.box(0,.9,.7,1.5,2,1.5,l),a.box(0,2.9,.7,1.7,.2,1.7,d);for(let b of[-1,1])a.box(b,0,.8,.55,1.8,1.8,l),a.box(b*.9,0,-1.8,.4,1.1,1.1,l);a.box(0,.9,5.2,2.3,1.7,5.4,h),a.box(0,0,6.2,2.1,.9,1,l);let f=a.build(),m=new Dn;m.box(0,.35,0,1.8,.75,4.3,d),m.box(0,1.1,.2,1.6,.6,2.3,l,0,d);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let u=m.build(),x=new Ke({vertexColors:!0}),p=new me(f,x),g=new me(u,x);e.add(p,g);let v=i.roads.filter(b=>b.axis===1).sort((b,_)=>b.pos-_.pos),M=v[0],y=i.roads[i.roads.length-1]===M?i.roads[0]:i.roads[i.roads.length-1],w=(b,_,S,T,E)=>{let A=(S%(T*2)+T*2)%(T*2),P=A<T?1:-1,R=(A<T?A:T*2-A)-T/2+(Math.max(-1200,_.a)+Math.min(1200,_.b))/2;_.axis?(b.position.set(R,-.05,_.pos+E*P),b.rotation.y=P>0?-Math.PI/2:Math.PI/2):(b.position.set(_.pos+E*P,-.05,R),b.rotation.y=P>0?Math.PI:0)};return{group:e,update(b){w(p,M,420+b*5,700,1.1),w(g,y,90+b*17,1200,1.1)},dispose(){s.dispose(),r.dispose(),f.dispose(),u.dispose(),x.dispose()}}}function _g({renderer:i,scene:t,fieldDef:e,quality:n="high"}){let s=n==="high";i.outputColorSpace=wn,i.toneMapping=ea,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Bs;let r={fog:t.fog,bg:t.background};t.fog=new To(Ma,34e-5),t.background=new qt(Ma);let o=new ze;o.name="world",t.add(o);let a=s?86:78,l=s?4096:2048,c=190,h=new Jo(hf,uf);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=s?.05:.09,h.shadow.radius=s?1.6:1.2;let d=new Zo(df,jm,ff);o.add(h,h.target,d);let f={noise:ng(),leaf:sg(),tuft:rg(),cloud:og()},m=new X().crossVectors(new X(0,1,0),Yn).normalize(),u=new X().crossVectors(Yn,m).normalize(),x=lg(e),p=[],g={uTime:{value:0},uTuftC:{value:new X(0,0,100)},uCam:{value:new X},uFoc:{value:new X},uBoxC:{value:new X},uBoxR:{value:m},uBoxU:{value:u},uBoxH:{value:a*.995},noise:f.noise,fbm:$s(6,5,401,.5),village:gg(x),foot:p,blocked:(F,I,D)=>p.some(([C,N,U])=>Math.hypot(C-F,N-I)<U+D)},v={layout:x,tex:f,quality:n,shared:g},M=hg(v),y=ug({...v,land:M}),w=xg(v),b=mg(v),_=dg(v),S=vg(v);o.add(M.mesh,y.mesh,w.group,b.group,_.group,S.group),o.traverse(F=>{F!==h&&F!==h.target&&!F.isLight&&(F.updateMatrix(),F.matrixAutoUpdate=F.parent===S.group)});let T=new X,E=new X,A=2*a/l,P=0;function R({dt:F=0,time:I,camera:D,focus:C}){P=I??P+F,g.uTime.value=P,D.getWorldDirection(T),T.y=0;let N=T.length();N>1e-4&&T.multiplyScalar(1/N);let U=34*N;g.uCam.value.copy(D.position),g.uFoc.value.set(C.x,0,C.z),g.uTuftC.value.x=D.position.x+T.x*U,g.uTuftC.value.y=D.position.z+T.z*U,E.set(C.x+T.x*24,0,C.z+T.z*24);let W=Math.round(E.dot(m)/A)*A,H=Math.round(E.dot(u)/A)*A,G=E.dot(Yn);E.set(0,0,0).addScaledVector(m,W).addScaledVector(u,H).addScaledVector(Yn,G),g.uBoxC.value.copy(E),h.target.position.copy(E),h.position.copy(E).addScaledVector(Yn,c),y.update(D),w.spin(P),S.update(P)}return{sun:h,hemi:d,group:o,layout:x,debug:{tufts:y.state},turbines:w.turbines,counts:b.counts,update:R,dispose(){t.remove(o);for(let F of[M,y,w,b,_,S])F.dispose();for(let F in f)f[F].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),d.dispose(),t.fog=r.fog,t.background=r.bg}}}var yg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,bg=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,Mg=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,wg=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Ah(i){let t=new es({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:i},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+yg).replace("#include <fog_vertex>","#include <fog_vertex>"+bg),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+Mg+wg).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function Sg(){let i=new es({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+yg).replace("#include <fog_vertex>","#include <fog_vertex>"+bg),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+Mg+wg).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fauramin-glass-1",i}var Wi=Math.PI,QM=i=>{let t=new qt(i);return[t.r,t.g,t.b]},de=(i,t=.5,e=0,n=.5,s=0)=>({c:QM(i),r:t,m:e,d:n,l:s,glass:!1}),t2={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},Js=(i,...t)=>de(t2[i]??i,...t),j={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};j.glass={...de("#0d1a1e",.06,0,0),glass:!0};var gf=4e3,e2=131072;function Ta(i,t,e=.95){{let u=0,x=0,p=0,g=0,v=i.length/3;for(let M=0;M<i.length;M+=3)u+=i[M]/v,x+=i[M+1]/v,p+=i[M+2]/v;for(let M=0;M<t.length;M+=3){let y=t[M]*3,w=t[M+1]*3,b=t[M+2]*3,_=i[y]-u,S=i[y+1]-x,T=i[y+2]-p,E=i[w]-u,A=i[w+1]-x,P=i[w+2]-p,R=i[b]-u,F=i[b+1]-x,I=i[b+2]-p;g+=_*(A*I-P*F)+S*(P*R-E*I)+T*(E*F-A*R)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,s=new Float64Array(n*3),r=new Float64Array(n*3),o=new Map,a=Math.cos(e),l=u=>((Math.round(i[u*3]*gf)+65536)*e2+Math.round(i[u*3+1]*gf)+65536)*131072+Math.round(i[u*3+2]*gf)+65536,c=new Array(i.length/3);for(let u=0;u<c.length;u++)c[u]=l(u);for(let u=0;u<n;u++){let x=t[u*3]*3,p=t[u*3+1]*3,g=t[u*3+2]*3,v=i[p]-i[x],M=i[p+1]-i[x+1],y=i[p+2]-i[x+2],w=i[g]-i[x],b=i[g+1]-i[x+1],_=i[g+2]-i[x+2],S=M*_-y*b,T=y*w-v*_,E=v*b-M*w,A=Math.hypot(S,T,E)||1e-12;if(s[u*3]=S,s[u*3+1]=T,s[u*3+2]=E,r[u*3]=S/A,r[u*3+1]=T/A,r[u*3+2]=E/A,!(A<1e-10))for(let P=0;P<3;P++){let R=c[t[u*3+P]],F=o.get(R);F?F.push(u):o.set(R,[u])}}let h=[],d=[],f=[],m=new Map;for(let u=0;u<n;u++)if(!(Math.hypot(s[u*3],s[u*3+1],s[u*3+2])<1e-10))for(let x=0;x<3;x++){let p=t[u*3+x],g=c[p],v=0,M=0,y=0;for(let S of o.get(g))(S===u||r[u*3]*r[S*3]+r[u*3+1]*r[S*3+1]+r[u*3+2]*r[S*3+2]>=a)&&(v+=s[S*3],M+=s[S*3+1],y+=s[S*3+2]);let w=Math.hypot(v,M,y)||1;v/=w,M/=w,y/=w;let b=m.get(g),_=-1;b||m.set(g,b=[]);for(let S of b)if(d[S*3]*v+d[S*3+1]*M+d[S*3+2]*y>.9995){_=S;break}_<0&&(_=h.length/3,h.push(i[p*3],i[p*3+1],i[p*3+2]),d.push(v,M,y),b.push(_)),f.push(_)}return{p:h,n:d,i:f}}var Eg=new Map,Cg=(i,t)=>{let e=Eg.get(i);return e||Eg.set(i,e=t()),e};function ms(i,t,e,n={}){let s=Math.min(n.b??.02,i*.45,t*.45,e*.45),{tx:r=1,tz:o=1,sx:a=0,sz:l=0,fy:c=0}=n;return Cg(`b${i.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${s.toFixed(4)},${r},${o},${a},${l},${c}`,()=>{let h=[],d=[],f=(p,g,v,M)=>{let y=p*(i/2-(M===0?0:s)),w=g*(t/2-(M===1?0:s)),b=v*(e/2-(M===2?0:s)),_=w/t+.5;return h.push(y*(1+(r-1)*_)+a*_,w-(b<0?c*_*(-b/e*2):0),b*(1+(o-1)*_)+l*_),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let v of[-1,1])for(let M of[0,1,2])m[`${p}${g}${v}${M}`]=f(p,g,v,M);let u=(p,g,v,M)=>m[`${p}${g}${v}${M}`],x=(p,g,v,M,y,w,b)=>{let _=N=>[h[N*3],h[N*3+1],h[N*3+2]],S=_(p),T=_(g),E=_(v),A=T[0]-S[0],P=T[1]-S[1],R=T[2]-S[2],F=E[0]-S[0],I=E[1]-S[1],D=E[2]-S[2],C=(P*D-R*I)*y+(R*F-A*D)*w+(A*I-P*F)*b;C>=0?d.push(p,g,v):d.push(p,v,g),M!==null&&(C>=0?d.push(p,v,M):d.push(p,M,v))};for(let p of[-1,1]){x(u(p,-1,-1,0),u(p,1,-1,0),u(p,1,1,0),u(p,-1,1,0),p,0,0),x(u(-1,p,-1,1),u(1,p,-1,1),u(1,p,1,1),u(-1,p,1,1),0,p,0),x(u(-1,-1,p,2),u(1,-1,p,2),u(1,1,p,2),u(-1,1,p,2),0,0,p);for(let g of[-1,1]){x(u(p,g,-1,0),u(p,g,1,0),u(p,g,1,1),u(p,g,-1,1),p,g,0),x(u(p,-1,g,0),u(p,1,g,0),u(p,1,g,2),u(p,-1,g,2),p,0,g),x(u(-1,p,g,1),u(1,p,g,1),u(1,p,g,2),u(-1,p,g,2),0,p,g);for(let v of[-1,1])x(u(p,g,v,0),u(p,g,v,1),u(p,g,v,2),null,p,g,v)}}return Ta(h,d,.98)})}function We(i,{closed:t=!0,caps:e=!0,crease:n=.75,loop:s=!1,flip:r=!1}={}){let o=i[0].length,a=[],l=[];for(let d of i)for(let f of d)a.push(f[0],f[1],f[2]);let c=i.length,h=(d,f,m)=>r?l.push(d,m,f):l.push(d,f,m);for(let d=0;d<(s?c:c-1);d++)for(let f=0;f<(t?o:o-1);f++){let m=d*o+f,u=d*o+(f+1)%o,x=(d+1)%c*o+(f+1)%o,p=(d+1)%c*o+f;h(m,u,x),h(m,x,p)}if(e&&!s)for(let[d,f]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let x of i[d])m[0]+=x[0]/o,m[1]+=x[1]/o,m[2]+=x[2]/o;let u=a.length/3;a.push(...m);for(let x=0;x<o;x++){let p=d*o+x,g=d*o+(x+1)%o;f?h(u,g,p):h(u,p,g)}}return Ta(a,l,n)}function Se(i,t=24,{a0:e=0,a1:n=Wi*2,closed:s=!1,crease:r=.6,scallop:o=0}={}){let a=Math.abs(n-e)>Wi*2-1e-6,l=[],c=a?t:t+1;for(let h=0;h<c;h++){let d=e+(n-e)*h/t,f=Math.cos(d),m=Math.sin(d),u=o&&h%2?1-o:1;l.push(i.map(([x,p],g)=>{let v=g===0||!o||p<.05?p:p*u;return[x,v*f,v*m]}))}return We(l,{closed:s,caps:s&&!a,loop:a,crease:r})}var gs=(i,t,e=12,n=.12)=>Cg(`cx${i},${t},${e},${n}`,()=>{let s=Math.min(n*i,t*.3),r=t/2;return Se([[-r,0],[-r,i-s],[-r+s,i],[r-s,i],[r,i-s],[r,0]],e)});function xs(i,t,{up:e=[0,1,0],caps:n=!0,crease:s=.7,scale:r=null}={}){let o=i.map(u=>new X(...u)),a=e?new X(...e):null,l=new X(1,0,0),c=new X,h=new X,d=new X,f=new X,m=o.map((u,x)=>{c.set(0,0,0),x>0&&c.add(f.subVectors(u,o[x-1]).normalize()),x<o.length-1&&c.add(f.subVectors(o[x+1],u).normalize()),c.normalize(),a?(h.crossVectors(c,a),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),d.crossVectors(h,c).normalize();let p=r?r[x]:1;return t.map(([g,v])=>[u.x+h.x*g*p+d.x*v*p,u.y+h.y*g*p+d.y*v*p,u.z+h.z*g*p+d.z*v*p])});return We(m,{caps:n,crease:s,flip:!0})}var yf=(i,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Wi*2)*i,Math.sin(n/t*Wi*2)*i]),Aa=(i,t,e=0)=>e?[[i/2-e,t/2],[-i/2+e,t/2],[-i/2,t/2-e],[-i/2,-t/2+e],[-i/2+e,-t/2],[i/2-e,-t/2],[i/2,-t/2+e],[i/2,t/2-e]]:[[i/2,t/2],[-i/2,t/2],[-i/2,-t/2],[i/2,-t/2]];function js(i,t){return new Cr(i.map(n=>new X(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function qe(i,t,e,n,s,r,o="xy",a=4,l=0){let c=[],h=(d,f,m,u)=>{for(let x=0;x<=a;x++){let p=u+x/a*Wi/2;c.push([l+d+Math.cos(p)*m,f+Math.sin(p)*m])}};return h(i-n,e-n,n,0),h(-i+n,e-n,n,Wi/2),h(-i+s,t+s,s,Wi),h(i-s,t+s,s,Wi*1.5),c.map(([d,f])=>o==="xy"?[d,f,r]:[d,r,f])}function ci(i,t,e=.012){let n=i.map(m=>new zt(m[0],m[1]));qn.area(n)<0&&n.reverse();let s=n.length,r=n.map((m,u)=>{let x=n[(u+s-1)%s],p=n[(u+1)%s],g=m.clone().sub(x).normalize(),v=p.clone().sub(m).normalize(),M=-(g.y+v.y),y=g.x+v.x,w=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(v))/2));return new zt(m.x+M/w*b,m.y+y/w*b)}),o=[],a=[],l=qn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),d=(m,u)=>{let x=o.length/3;for(let p of m)o.push(u,p.y,p.x);return x},f=[d(r,c),d(n,c-h),d(n,-c+h),d(r,-c)];for(let m of l)a.push(f[0]+m[0],f[0]+m[2],f[0]+m[1]),a.push(f[3]+m[0],f[3]+m[1],f[3]+m[2]);for(let m=0;m<3;m++)for(let u=0;u<s;u++){let x=f[m]+u,p=f[m]+(u+1)%s,g=f[m+1]+(u+1)%s,v=f[m+1]+u;a.push(x,p,g,x,g,v)}return Ta(o,a,.9)}var n2=new Yt,xf=new Yt,Tg=new Ve,Rh=new on,Ch=new X,Ag=new X(1,1,1),Vn=new X,vf=new X(0,0,1),Sa=new X,Ea=new X,_f=class{constructor(t,e,n,s){this.rig=t,this.obj=e,this.index=n,this.base=s,this.pre=s.clone()}add(t,e,n=[0,0,0],s=null,r=null){return Rh.set(s?.[0]??0,s?.[1]??0,s?.[2]??0),Tg.setFromEuler(Rh),Ch.set(n[0],n[1],n[2]),Ag.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,n2.compose(Ch,Tg,Ag))}addM(t,e,n){xf.multiplyMatrices(this.pre,n);let s=xf.elements,r=e.glass?this.rig.glass:this.rig.solid,o=r.pos.length/3,a=xf.determinant()<0,{p:l,n:c,i:h}=t,d=s[5]*s[10]-s[9]*s[6],f=s[8]*s[6]-s[4]*s[10],m=s[4]*s[9]-s[8]*s[5],u=s[9]*s[2]-s[1]*s[10],x=s[0]*s[10]-s[8]*s[2],p=s[8]*s[1]-s[0]*s[9],g=s[1]*s[6]-s[5]*s[2],v=s[4]*s[2]-s[0]*s[6],M=s[0]*s[5]-s[4]*s[1],y=a?-1:1;for(let w=0;w<l.length;w+=3){let b=l[w],_=l[w+1],S=l[w+2],T=c[w],E=c[w+1],A=c[w+2];r.pos.push(s[0]*b+s[4]*_+s[8]*S+s[12],s[1]*b+s[5]*_+s[9]*S+s[13],s[2]*b+s[6]*_+s[10]*S+s[14]);let P=(d*T+u*E+g*A)*y,R=(f*T+x*E+v*A)*y,F=(m*T+p*E+M*A)*y,I=Math.hypot(P,R,F)||1;r.nor.push(P/I,R/I,F/I),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(a)for(let w=0;w<h.length;w+=3)r.idx.push(o+h[w],o+h[w+2],o+h[w+1]);else for(let w=0;w<h.length;w++)r.idx.push(o+h[w]);return this}box(t,e,n,s,r,o,a){return this.add(ms(t,e,n,a),s,r,o)}cyl(t,e,n,s,r,o=12){return this.add(gs(t,e,o),n,s,r)}bar(t,e,n,s,r={}){Sa.set(...t),Ea.set(...e),Vn.subVectors(Ea,Sa);let o=Vn.length();Vn.normalize();let a=Math.abs(Vn.y)>.98?Ch.set(0,0,1):Ch.set(0,1,0),l=new X().crossVectors(a,Vn).normalize(),c=new X().crossVectors(Vn,l),h=new Yt().makeBasis(l,c,Vn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let d=gs(n,o,r.seg??8,.2);return this.addM(d,s,h.multiply(new Yt().makeRotationY(-Wi/2)))}return this.addM(ms(n[0],n[1],o,{b:r.b??Math.min(n[0],n[1])*.14}),s,h)}hose(t,e,n=j.hose,s=10,r=6){return this.add(xs(js(t,s),yf(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let s=this.pre;return Rh.set(...e??[0,0,0]),this.pre=s.clone().multiply(new Yt().compose(new X(...t),new Ve().setFromEuler(Rh),new X(1,1,1))),n(),this.pre=s,this}},Rg=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),Ks=class{constructor(t){this.group=new ze,this.group.name=t,this.bones=[],this.solid=Rg(),this.glass=Rg(),this.meshes=[],this.lamps=new ee(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],s=!1){let r=new Ze;if(r.name=t,r.position.set(...n),e&&s){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let o=new Yt;s&&o.makeTranslation(-n[0],-n[1],-n[2]);let a=new _f(this,r,this.bones.length,o);return this.bones.push(r),a}ram(t,e,n,s,r,o=.045,a=j.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],o,a,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],o*1.18,j.black,{seg:10}),l.cyl(o*.9,o*3,j.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],o*.52,j.chrome,{seg:8}),c.cyl(o*.85,o*3,j.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new X(...e),pb:n.obj,b:new X(...s),barrel:l.obj,rod:c.obj})}link(t,e,n,s=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let o=this.bone(t+"E"),a=this.bone(t+"F");return s&&(o.cyl(s,s*1.5,j.iron,[0,0,0],null,10),a.cyl(s,s*1.5,j.iron,[0,0,0],null,10)),{bar:r.obj,e1:o.obj,e2:a.obj}}placeLink(t,e,n){Vn.subVectors(n,e);let s=Vn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(vf,Vn.multiplyScalar(1/s)),t.bar.scale.set(1,1,s),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,Sa),this.toGroup(t.pb,t.b,Ea),Vn.subVectors(Ea,Sa).normalize(),t.barrel.position.copy(Sa),t.barrel.quaternion.setFromUnitVectors(vf,Vn),t.rod.position.copy(Ea),t.rod.quaternion.setFromUnitVectors(vf,Vn.negate())}build(){let t=this.bones.map(()=>new Yt);this.skeleton=new Co(this.bones,t),this.material=Ah(this.lamps),this.glassMaterial=this.glass.idx.length?Sg():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let s=new _e,r=e.pos.length/3,o=new Uint8Array(r*4);for(let h=0;h<r;h++)o[h*4]=255;s.setAttribute("position",new te(e.pos,3));let a=new Int8Array(r*4);for(let h=0;h<r;h++)a[h*4]=Math.round(e.nor[h*3]*127),a[h*4+1]=Math.round(e.nor[h*3+1]*127),a[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new ts(a,4);s.setAttribute("normal",new Tn(l,3,0,!0)),s.setAttribute("color",new te(e.col,3)),s.setAttribute("aSurf",new Xe(new Uint8Array(e.surf.map(Math.round)),4)),s.setAttribute("skinIndex",new Xe(new Uint8Array(e.bone),4)),s.setAttribute("skinWeight",new Xe(o,4,!0)),s.setIndex(r>65535?new Fs(e.idx,1):new Ns(e.idx,1));let c=new Ro(s,n);c.bind(this.skeleton,new Yt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var Qs=Math.PI;function Ra(i,t,e=0){let{R:n,w:s,rim:r,lugs:o=21,lugH:a=.055,rimMat:l,dish:c=.1,seg:h=40,hub:d=.13,nuts:f=10,inner:m=!0}=t,u=s/2,x=n-a,p=x-r;i.add(Se([[-u*.74,r-.03],[-u*.8,r+p*.1],[-u*.99,r+p*.42],[-u*.98,r+p*.68],[-u*.84,x-.022],[-u*.4,x-.002],[0,x+.004],[u*.4,x-.002],[u*.84,x-.022],[u*.98,r+p*.68],[u*.99,r+p*.42],[u*.8,r+p*.1],[u*.74,r-.03]],h,{crease:.9}),j.rubber,[e,0,0]);let g=u*1.05/n,v=Math.min(.036*n/1.02,Qs*n/o*.24)/n,M=[[-.02,x-.01,n-.004,0,.9],[u*.45,x-.012,n,.5,1],[u*.93,x-.04,n-.014,1,1.15],[u*1.02,r+p*.72,r+p*.8,1.08,1]];for(let _ of[1,-1])for(let S=0;S<o;S++){let T=(S+(_>0?0:.5))/o*Qs*2;i.add(We(M.map(([E,A,P,R,F],I)=>{let D=T+R*g,C=v*F,N=I===3?.03:0,U=(W,H,G)=>[G*_+e,H*Math.cos(W),H*Math.sin(W)];return[U(D-C*1.25,A,E),U(D-C*.8,P,E+N),U(D+C*.8,P,E+N),U(D+C*1.25,A,E)]}),{crease:.5}),j.tread)}let y=c,w=u*.74;i.add(Se([[w-y-.07,r-.075],[w-y-.07,r-.02],[w,r+.02],[w+.02,r+.035],[w+.05,r+.03],[w+.05,r-.01],[w+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),i.add(Se([[-w-.045,r-.02],[-w-.045,r+.03],[-w,r+.02],[-w+.1,r-.02],[-w+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),i.add(Se([[-w+.06,0],[-w+.06,r-.03],[-w+.1,r-.03],[-w+.1,0]],24,{crease:.5}),j.chassis,[e,0,0]),i.add(Se([[w-y-.12,0],[w-y-.12,r*.96],[w-y-.05,r-.05],[w-y-.03,r*.78],[w-y+.05,r*.6],[w-y+.06,r*.42],[w-y+.02,d*1.25],[w-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let _=0;_<b;_++){let S=(_+.5)/b*Qs*2,T=r*.79;i.add(ms(.03,r*.13,r*.24,{b:.012}),j.black,[e+w-y-.024,T*Math.cos(S),T*Math.sin(S)],[S,0,0])}for(let _=0;_<f;_++){let S=_/f*Qs*2,T=r*.36;i.add(gs(.021,.05,6,.2),j.steel,[e+w-y+.06,T*Math.cos(S),T*Math.sin(S)])}i.add(gs(d,.22,16,.25),t.hubMat??l,[e+w-y+.08,0,0]),i.add(gs(d*.55,.06,12,.3),j.iron,[e+w-y+.2,0,0]),m&&i.add(gs(d*1.5,.12,14),j.chassis,[e-w+.02,0,0])}function Ih(i,t,e,n,s=0,r=0,o=0,a=!0){let l=e/2;i.within([s,r,o],null,()=>{if(i.add(Se([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),j.rubber),i.add(Se([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),i.add(gs(t*.16,e*1.05,8),j.iron),a)for(let c=0;c<14;c++){let h=c/14*Qs*2;i.add(ms(e*.86,.022,.035,{b:.006}),j.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Ph=class{constructor(t,e,n,s,r,o){let a=t-s,l=e-r,c=Math.hypot(a,l),h=Math.atan2(l,a),d=Math.asin((n-o)/c);this.at=-(h+d),this.ab=-(h-d)+0,this.c=[t,e,n,s,r,o];let f=Math.sqrt(c*c-(n-o)**2);this.run=f,this.T=this.at,this.B=Qs-(h-d),this.l0=n*(this.B-this.T),this.l1=o*(Qs*2-(this.B-this.T)),this.len=this.l0+this.l1+f*2}at_(t,e){let[n,s,r,o,a,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,d,f;if(t<this.l0)c=this.T+t/r,h=n,d=s,f=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=n+(o-n)*m,d=s+(a-s)*m,f=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=o,d=a,f=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=o+(n-o)*m,d=a+(s-a)*m,f=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*f,e.y=d+Math.cos(c)*f,e}};var ke=Math.PI,i2=i=>{let t=i.colors;return{body:Js(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:Js(t.accent,.34,0,.3),rim:Js(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Nh(i,t,e){let{z0:n,z1:s,y0:r,y1:o,wb:a,wt:l,rf:c=.12,rr:h=-.1,pr:d=.035,mid:f=.5}=e,m=n+(s-n)*f,u=(T,E,A)=>[a+(l-a)*T,r+(o-r)*T,E+A*T],x=.012,p=T=>{let E=a+(l-a)*T-x,A=r+(o-r)*T,P=n+c*T+x,R=s+h*T-x,F=.07;return[[-E,A,R],[-E,A,P],[-E*.5,A,P-F],[E*.5,A,P-F],[E,A,P],[E,A,R],[E*.5,A,R+.03],[-E*.5,A,R+.03]]};i.add(We([p(.02),p(.98)],{caps:!1,crease:.3}),j.glass),i.sym(()=>{i.bar(u(0,n,c),u(1,n,c),[.065,.09],t.cab),i.bar(u(0,s,h),u(1,s,h),[.075,.1],t.cab),i.bar(u(0,m,0),u(1,m,0),[.05,.06],t.cab),i.bar(u(0,n,0),u(0,s,0),[.07,.08],t.cab),i.bar(u(.985,n,c),u(.985,s,h),[.06,.06],t.cab),i.bar([a*1.02,r+.62,m-.1],[a*1.04,r+.62,m-.34],.014,j.steel)});let g=u(0,n,0),v=u(0,s,0);i.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),i.bar([-v[0],r,s],[v[0],r,s],[.07,.08],t.cab);let M=.42,y=u(M,s,h);i.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),i.bar([-.08,y[1]+.55,s+h*.85+.05],[.28,y[1]+.15,s+h*.6+.05],.009,j.black);let w=m+.18,b=r+.5;i.box(a*1.86,.05,s-n-.06,j.black,[0,r+.02,(n+s)/2]),i.box(.5,.42,.44,j.black,[0,r+.24,w]),i.box(.52,.12,.5,j.seat,[0,b,w],null,{b:.05}),i.box(.48,.62,.12,j.seat,[0,b+.36,w+.26],[.14,0,0],{b:.05}),i.box(.2,.32,.6,j.plastic,[.4,b+.03,w-.05],null,{b:.04}),i.box(.26,.2,.03,j.gloss,[.5,b+.42,w-.4],[-.3,-.35,0]),i.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],j.plastic),i.add(Se([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),j.black,[0,r+.72,n+.46],[0,0,ke/2-0].map((T,E)=>E===0?0:T));let _=e.shirt??de("#b8452f",.9,0,0),S=e.hat??t.body;i.add(We([qe(.17,-.1,.1,.08,.08,b+.05,"xz"),qe(.2,-.12,.12,.1,.1,b+.34,"xz"),qe(.19,-.1,.1,.09,.09,b+.5,"xz"),qe(.07,-.06,.06,.05,.05,b+.58,"xz")]),_,[0,0,w+.06]),i.add(Se([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),j.skin,[0,b+.68,w+.04],[0,0,ke/2]),i.add(Se([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),S,[0,b+.69,w+.04],[0,0,ke/2]),i.box(.16,.018,.14,S,[0,b+.72,w-.12],[.12,0,0]),i.sym(()=>{i.bar([.2,b+.44,w+.04],[.25,b+.2,w-.14],.05,_),i.bar([.25,b+.2,w-.14],[.13,b+.24,n+.5],.04,j.skin),i.bar([.1,b+.08,w],[.12,b+.06,w-.38],.075,j.denim),i.bar([.12,b+.06,w-.38],[.12,r+.06,w-.44],.06,j.denim)})}function Fh(i,t,e,{z0:n,z1:s,w:r,y:o,h:a,r:l=.16,crown:c=.3}){let h=(n+s)/2,d=(s-n)/2,f=(m,u,x)=>qe(r*m,h-d*m-(x??0),h+d*m,l*m,l*m,u,"xz",4);i.add(We([f(.9,o-.05),f(.94,o)],{crease:.5}),e),i.add(We([f(.95,o-.005),f(1,o+a*.16),f(1.005,o+a*.42),f(.96,o+a*.68),f(.82,o+a*.88),f(.5,o+a*.985),f(.2,o+a)],{crease:.95}),t)}var Ca=(i,t,e,n,s,r,o,a=.045,l=.07,c=16)=>i.add(Se([[e,s-l*.2],[e,s+a],[n-.05,s+a],[n,s+a*.5],[n+.01,s-l],[n-.025,s-l],[n-.05,s]],c,{a0:r,a1:o,closed:!0,crease:.7}),t);function kh(i,t,e,n,s,r=.42){i.sym(()=>{i.hose([[e,n,s],[e+r*.6,n+.04,s-.1],[e+r,n-.06,s-.12]],.018,j.black,6),i.box(.2,.36,.06,j.black,[e+r+.02,n-.24,s-.12],[0,.18,0],{b:.03}),i.box(.16,.3,.012,j.chrome,[e+r+.02,n-.24,s-.086],[0,.18,0],{b:.004})})}var Pa=(i,t,e,n)=>{i.cyl(.05,.06,j.black,[t,e,n],[0,0,ke/2],10),i.add(Se([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),j.amber,[t,e+.02,n],[0,0,ke/2])},Xi=(i,t,e,n,s=1,r=j.lamp,o=0)=>{i.box(.17,.11,.07,j.black,[t,e,n],[0,o,0],{b:.02}),i.box(.14,.08,.02,r,[t,e,n+.035*s],[0,o,0],{b:.008})};function bf(i,t,e,n,s,r=.065){i.bar([t,n,e],[t,n+(s-n)*.62,e],r*1.45,j.black,{seg:14});for(let o=0;o<6;o++)i.box(.018,(s-n)*.075,.012,j.gloss,[t,n+(s-n)*(.1+o*.09),e+r*1.45],null,{b:.003});i.add(xs(js([[t,n+(s-n)*.55,e],[t,s-.14,e],[t,s-.03,e+.03],[t,s+.03,e+.12]],8),yf(r*.8,12),{up:null}),j.chrome),i.cyl(r*.62,.02,j.gloss,[t,s+.034,e+.128],[0,ke/2,.55],10)}function Uh(i,t,{zb:e,y:n=.95,w:s=.46,zh:r}){i.box(s*1.55,.62,.5,j.chassis,[0,n-.08,e-.22],null,{b:.05}),i.box(.3,.34,.12,j.iron,[0,n+.24,e+.04],null,{b:.03}),i.sym(()=>{i.box(.07,.16,.5,j.iron,[s*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),i.bar([s*.88,.62,e-.25],[s*.88,.62,e+.02],[.08,.14],j.iron)}),i.box(.34,.12,.1,j.black,[.26,n+.2,e+.07],null,{b:.02});for(let o=0;o<4;o++)i.cyl(.028,.06,[j.redRef,j.amberRef,j.hydr,j.steel][o],[.14+o*.075,n+.2,e+.13],[0,ke/2,0],8);i.cyl(.035,.24,j.steel,[0,n-.22,e+.1],[0,ke/2,0],8),i.box(.26,.2,.18,j.black,[0,n-.1,e+.1],null,{b:.03}),i.box(.14,.05,Math.max(.3,r-e+.35),j.iron,[0,.46,(e+r)/2-.12])}var Mf=(i,t,e,n,s=1)=>{i.box(.24*s,.13,.07,j.black,[t,e,n],null,{b:.02}),i.box(.12*s,.09,.02,j.red,[t+.05*s,e,n+.034],null,{b:.006}),i.box(.07*s,.09,.02,j.amberRef,[t-.06*s,e,n+.034],null,{b:.006})},zh=(i,t,e,n,s,r,o,a=j.gloss)=>{for(let l=0;l<r;l++){let c=n+(s-n)*(l+.5)/r;i.box(.02,o,Math.abs(s-n)/r*.55,a,[t,e,c],[0,0,0],{b:.006})}};function Pg(i,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},s=t.wheelbase,r=i.bone("chassis"),o=i.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,j.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,j.chassis,{seg:14}),r.box(.46,.34,1.7,j.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-s],[.62,.72,-s],[.2,.2],e.dark),r.cyl(.05,1.5,j.steel,[0,.62,-s+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,j.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],j.black)}),Uh(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let a=(c,h,d,f,m)=>qe(h,d,f,m,.05,c,"xy",4);o.add(We([a(-1.42,.44,1.3,2.24,.18),a(-2.2,.45,1.28,2.21,.2),a(-3,.44,1.25,2.12,.21),a(-3.55,.41,1.2,1.99,.22),a(-3.84,.37,1.16,1.84,.22),a(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),o.add(We([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,d])=>[[-d,h-.03,c],[d,h-.03,c],[d-.05,h+.035,c],[-d+.05,h+.035,c]]),{crease:.5}),e.body),o.box(.24,.02,.5,j.black,[0,2.245,-1.85],[-.02,0,0]),o.box(.74,.6,2.35,j.black,[0,1.08,-2.65],null,{b:.06}),o.add(We([qe(.31,.86,1.46,.12,.08,-3.98),qe(.34,.84,1.5,.13,.08,-3.86),qe(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),j.black);for(let c=0;c<6;c++)o.box(.5,.018,.03,j.gloss,[0,.96+c*.075,-3.99]);o.sym(()=>{zh(o,.432,1.55,-2.1,-3.35,9,.3),o.add(ci([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),o.box(.2,.1,.05,j.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),o.box(.12,.09,.05,j.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?j.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,j.iron,[0,.74,-3.86]),o.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Nh(o,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Fh(o,e.body,j.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])Xi(o,c,2.93,.4),Xi(o,c,2.93,-1.55,-1);for(let c of[-.28,.28])Xi(o,c,2.93,-1.57,-1);Pa(o,-.52,3.22,.1),kh(o,e,.7,2.72,-1.36,.5),bf(o,.58,-1.7,1.5,3.12),o.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,j.black,{seg:12}),o.cyl(.1,.12,j.black,[-.58,2.4,-1.7],[0,0,ke/2]),o.within([0,1.03,0],null,()=>o.sym(()=>{Ca(o,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),Ca(o,j.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),o.add(ci([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),o.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),o.sym(()=>{Mf(o,.74,1.7,1)}),o.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),o.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=Ig(i,r,n,{xr:1,xf:.97,wb:s,fender:c=>Ca(c,j.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:o,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function Ig(i,t,e,{xr:n,xf:s,wb:r,fender:o}){let a=[];for(let l of[1,-1]){let c=i.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:ke,0],()=>Ra(c,e.rear)),a.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=i.bone("k"+l,null,[l*s,e.front.R-.015,-r]);h.box(.2,.4,.24,j.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,j.chassis,[-l*.18,0,0],null,14),o&&(h.within([0,0,0],null,()=>{if(l<0){let f=h.pre;h.pre=f.clone().multiply(new Yt().makeScale(-1,1,1)),o(h),h.pre=f}else o(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],j.black));let d=i.bone("wf"+l,h,[0,0,0]);d.within([0,0,0],[0,l>0?0:ke,0],()=>Ra(d,e.front)),a.push({o:d.obj,R:e.front.R,x:l*s,z:-r,k:h.obj})}return a}function s2(i,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},s=t.wheelbase,r=de("#f3f1e6",.34,0,.3),o=i.bone("chassis"),a=i.bone("body",null,[0,.8,-1.1],!0);o.box(.5,.5,2,j.chassis,[0,.82,-.75],null,{b:.09}),o.bar([-.62,.86,0],[.62,.86,0],.13,j.chassis,{seg:14}),o.box(.34,.26,1.4,j.chassis,[0,.66,-2.2],null,{b:.05}),o.bar([-.6,.54,-s],[.6,.54,-s],[.14,.14],e.dark),Uh(o,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),o.sym(()=>{o.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)o.box(.28,.035,.34,j.iron,[.66,.42+h*.27,-1.02])});let l=(h,d,f,m,u,x=.1)=>qe(d,f,m,u,x,h,"xy",6);a.add(We([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),a.add(We([qe(.27,.84,1.24,.17,.09,-3.2,"xy",5),qe(.29,.82,1.26,.18,.1,-3.1,"xy",5),qe(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),a.add(We([qe(.21,.89,1.19,.13,.06,-3.215,"xy",5),qe(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),j.black);for(let h=-3;h<=3;h++)a.box(.018,.26,.02,j.chrome,[h*.052,1.03,-3.22]);a.sym(()=>{a.add(Se([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-ke/2,0]),a.cyl(.118,.03,j.chrome,[.33,1.38,-3.13],[0,ke/2,0],18),a.cyl(.095,.03,j.head,[.33,1.38,-3.145],[0,ke/2,0],16),zh(a,.397,1.24,-1.75,-2.6,7,.2),a.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)o.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});o.box(.32,.1,.5,j.iron,[0,.66,-2.95]),a.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Nh(a,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Fh(a,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])Xi(a,h,2.57,.3);for(let h of[-.46,.46])Xi(a,h,2.57,-1.32,-1);Pa(a,.4,2.85,.02),kh(a,e,.62,2.4,-1.1,.34),a.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,j.black,{seg:12}),a.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,j.chrome,{seg:10}),a.box(.09,.012,.09,j.chrome,[.26,2.63,-1.88],[.5,0,0]),a.within([0,.86,0],null,()=>a.sym(()=>{Ca(a,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),a.add(ci([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),a.sym(()=>{a.add(Se([[0,0],[0,.07],[.05,.06],[.07,0]],12),j.red,[.8,1.36,.89],[0,-ke/2,0]),a.cyl(.085,.05,j.chrome,[.8,1.36,.875],[0,ke/2,0],14)}),a.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=Ig(i,o,n,{xr:.8,xf:.74,wb:s,fender:h=>Ca(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:a,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function r2(i,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},s=t.wheelbase,r=-s/2,o=i.bone("chassis"),a=i.bone("front",null,[0,0,r],!0),l=i.bone("bodyR",null,[0,1,-.4],!0),c=i.bone("body",a,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,u]of[[o,0],[a,-s]])m.bar([-1.7,1.02,u],[1.7,1.02,u],.19,j.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,j.chassis,[.4,1.02,u],null,18)),m.box(.62,.52,1.5,j.chassis,[0,1,u],null,{b:.08});o.sym(()=>o.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),a.sym(()=>a.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),o.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),o.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),a.box(.44,.1,.7,j.iron,[0,1.18,r-.22],null,{b:.03}),a.box(.44,.1,.7,j.iron,[0,.84,r-.22],null,{b:.03}),o.cyl(.11,.78,j.steel,[0,1,r],[0,0,ke/2],14);for(let m of[1,-1])i.ram(o,[m*.52,1,-1],a,[m*.52,1,-.72+0],.95,.06,j.black);Uh(o,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,j.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,j.chassis,[0,1.78,-1+m*.27]);l.add(Se([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,j.chrome,[.3,2.31,-.82],[0,0,ke/2]),l.sym(()=>l.box(.06,.6,.08,j.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,j.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,j.black,[1.2,2.235,-.42]),Mf(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,j.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,j.black,[0,1.62,.71]);let d=(m,u,x,p,g)=>qe(u,x,p,g,.04,m,"xy",3);c.add(We([d(-3.1,.56,1.3,2.5,.12),d(-4.3,.56,1.28,2.44,.12),d(-5.3,.54,1.26,2.34,.13),d(-5.72,.52,1.24,2.24,.14),d(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,j.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,j.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,j.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,j.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,j.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,j.black,[.562,2.2,-4.4],[-.045,0,0]),zh(c,.555,1.75,-3.5,-5.2,10,.42)}),a.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),a.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,j.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,j.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],j.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],j.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,j.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Nh(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Fh(c,e.body,j.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,j.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])Xi(c,m,3.52,-1.68),Xi(c,m,3.52,-3.56,-1);Pa(c,-.8,3.78,-1.85),Pa(c,.8,3.78,-1.85),kh(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])bf(c,m*.74,-3.66,2.25,3.95,.085);let f=[];for(let[m,u]of[[o,0],[a,-s]])for(let x of[1,-1]){let p=i.bone("w",m===a?a:null,[0,n.R-.02,u],m===a),g=p.pre;p.pre=new Yt,p.within([0,0,0],[0,x>0?0:ke,0],()=>{Ra(p,{...n,dish:.26,inner:!1,hub:.1},h[0]),Ra(p,n,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),f.push({o:p.obj,R:n.R,x:x*1.22,z:u})}return{body:c,bodyR:l,front:a,wheels:f,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function o2(i,t,e){let n=i.bone("chassis"),s=i.bone("body",null,[0,1,-1.5],!0),r=1.14,o=.66,a=e.accent,l=new Ph(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],d=72,f=[[-o/2,0],[-o/2,.035],[o/2,.035],[o/2,0]];for(let p=0;p<d;p++){l.at_(p/d*l.len,c);let g=Math.cos(c.a),v=Math.sin(c.a);h.push(f.map(([M,y])=>[M,c.y+g*y,c.z+v*y]))}let m=We(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,j.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,j.chassis,{seg:14}),n.box(1.7,.26,.4,j.chassis,[0,.82,-2],null,{b:.05}),Uh(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let u=[];n.sym(()=>{n.add(m,j.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,j.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(v,M,y,w)=>{let b=i.bone("tw",null,[p*r,M,v]);b.within([0,0,0],[0,p>0?0:ke,0],()=>{if(w){b.add(Se([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),j.black),b.add(Se([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let _=0;_<10;_++){let S=_/10*ke*2,T=y*.74;b.box(.06,y*.24,y*.2,j.gloss,[.165,T*Math.cos(S),T*Math.sin(S)],[S,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let _=0;_<8;_++){let S=_/8*ke*2;b.cyl(.022,.05,j.steel,[.3,y*.19*Math.cos(S),y*.19*Math.sin(S)],null,6)}}else{b.add(Se([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),j.black),b.add(Se([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),j.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let _=0;_<5;_++){let S=_/5*ke*2;b.box(.02,y*.2,y*.16,j.steel,[.265,y*.66*Math.cos(S),y*.66*Math.sin(S)],[S,0,0])}}}),u.push({o:b.obj,R:y,x:p*r,z:v})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let v of[-.95,-1.5,-2.05])g(v,.33,.235,!1)}let x=(p,g,v,M,y)=>qe(g,v,M,y,.03,p,"xy",2);s.add(We([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),s.add(We([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),j.gloss),s.box(.8,.66,2.3,j.black,[0,1.16,-3],null,{b:.06}),s.add(We([qe(.34,.84,1.5,.1,.06,-4.27,"xy",2),qe(.39,.82,1.56,.1,.06,-4.1,"xy",2),qe(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),j.black);for(let p=0;p<5;p++)s.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);s.sym(()=>{s.add(ci([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),a,[.498,0,0],[0,-.03,0]),zh(s,.487,1.62,-2.2,-3.4,7,.3),s.box(.24,.07,.06,j.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),s.box(.14,.06,.05,j.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),s.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Nh(s,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Fh(s,e.body,j.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),s.sym(()=>s.box(.13,.05,1.7,a,[.74,3.31,-.75],[0,0,-.1],{b:.02})),s.box(.9,.08,.7,j.black,[0,3.34,-.5],null,{b:.03}),s.box(1.7,.07,.16,j.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])Xi(s,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])Xi(s,p,3.12,-1.68,-1);return Pa(s,.7,3.33,.02),kh(s,e,.86,2.95,-1.5,.52),bf(s,.68,-1.98,1.7,3.35,.075),s.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,j.black,{seg:12}),s.sym(()=>{s.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),s.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),s.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),s.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),s.box(.5,.02,1.2,j.black,[r,1.96,-.2]),Mf(s,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)s.box(.42,.035,.2,j.iron,[r+.1,1+p*.28,-1.72+p*.06])}),s.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),s.box(.66,.18,.03,j.black,[0,1.64,.4],[-.08,0,0]),{body:s,wheels:u,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:o}}}var a2={verdant:Pg,bluebell:s2,goliath:r2,rustler:o2},Lh=new Ze,jr={},Dh=(i,t,e)=>i<t?t:i>e?e:i,hi=i=>Number.isFinite(i)?i:0;function wf(i){let t=new Ks("tractor-"+i.id),e=i2(i),n=(a2[i.id]??Pg)(t,i,e);t.build();let s=null,r=null;if(n.track){let{path:R,bw:F}=n.track,I=Math.round(R.len/.17),D=new Ks("lug"),C=D.bone("b");for(let U of[1,-1])C.box(F*.52,.055,.062,j.tread,[U*F*.235,.03,U>0?0:.03],[0,U*.32,0],{b:.012});C.box(.07,.09,.07,j.tread,[0,-.07,0],null,{b:.015}),D.build();let N=D.meshes[0].geometry;N.deleteAttribute("skinIndex"),N.deleteAttribute("skinWeight"),r=Ah(t.lamps),s=new xn(N,r,I*2),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(ai),t.group.add(s),t.tris+=N.index.count/3*I*2,n.lugN=I,D.material.dispose()}let o=n.body.obj.position.clone(),a=n.bodyR?.obj.position.clone(),l=n.wheels.map((R,F)=>F*.7),c=[0,0],h=Math.max(...n.wheels.map(R=>Math.abs(R.x))),d=NaN,f=0,m=0,u=0,x=0,p=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=new X(...n.exhaust);function T(){let{path:R,x:F}=n.track,I=n.lugN,D=R.len/I;for(let C=0;C<2;C++)for(let N=0;N<I;N++){R.at_(N*D+c[C],jr);let U=.035;Lh.position.set(C?-F:F,jr.y+Math.cos(jr.a)*U,jr.z+Math.sin(jr.a)*U),Lh.rotation.set(jr.a,0,0),Lh.updateMatrix(),s.setMatrixAt(C*I+N,Lh.matrix)}s.instanceMatrix.needsUpdate=!0}let E={group:t.group,rig:t,drawCalls:t.meshes.length+(s?1:0),tris:t.tris,exhaustPoint(R){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,A.copy(S).sub(P),R),R.applyMatrix4(t.group.matrixWorld)},jolt(R,F=0,I=0){v-=R,y+=F,b-=I},update(R,F){let I=hi(R.x),D=hi(R.z),C=hi(R.yaw),N=hi(R.v),U=hi(R.rpm),W=hi(R.load);u+=F;let H=0,G=0;d===d&&(H=-(Math.sin(C)*(I-d)+Math.cos(C)*(D-f)),G=Math.atan2(Math.sin(C-m),Math.cos(C-m)),Math.hypot(I-d,D-f)>15&&(H=G=0)),d=I,f=D,m=C;let V=1/(1-Dh(hi(R.slip),0,.5)*.8),B=hi(R.steer),$=hi(R.artic);for(let Lt=0;Lt<n.wheels.length;Lt++){let Ot=n.wheels[Lt],Vt=H+G*Ot.x;Ot.k&&(Vt/=Math.max(.6,Math.cos(B))),l[Lt]=(l[Lt]-Vt*V/Ot.R)%(ke*2),Ot.o.rotation.x=l[Lt]}if(s&&(c[0]-=(H+G*n.track.x)*V,c[1]-=(H-G*n.track.x)*V,T()),Math.abs(B)>1e-4){let Lt=i.wheelbase/Math.tan(B);for(let Ot of n.wheels)Ot.k&&(Ot.k.rotation.y=-Math.atan(i.wheelbase/(Lt-Ot.x)))}else for(let Lt of n.wheels)Lt.k&&(Lt.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-$,t.updateRams());let et=.25+U*.75,Z=1+W*.8,tt=-.012*W,mt=Math.min(F,.033);v+=((tt-g)*160-v*12)*mt,g+=v*mt,g=Math.max(-.1,g),y+=(-130*M-9*y)*mt,M+=y*mt,b+=(-110*w-7*b)*mt,w+=b*mt;let bt=Math.sin(u*71.3)*.0011*Z*et,it=Math.sin(u*83.1+1)*.0016*Z*et+g,ut=Math.sin(u*59.7+2)*.0013*Z*et,Tt=Dh(hi(R.pitch)+M,-.2,.2),wt=-Dh(hi(R.roll),-.2,.2)+w;if(n.body.obj.position.set(o.x+bt,o.y+it,o.z),n.body.obj.rotation.set(Tt,0,wt+ut),n.bodyR&&(n.bodyR.obj.position.set(a.x,a.y+it*.6,a.z),n.bodyR.obj.rotation.set(Tt*.5,0,wt*.8+ut*.5)),F>0){let Lt=(N-p)/Math.max(F,.001);p=N;let Ot=R.brake>.05||Math.abs(N)>.3&&Lt*Math.sign(N)<-2.2?1:0;x+=(Ot-x)*Math.min(1,F*14),_+=(Dh(W*2,0,1)-_)*Math.min(1,F*3)}let Nt=u*1.5%1;t.lamps.set(.12+x*2.6,.25+_*.9,.25+2.4*Math.max(0,1-Math.abs(Nt-.2)*9)+1.6*Math.max(0,1-Math.abs(Nt-.42)*10),.7)},dispose(){s&&(s.geometry.dispose(),r.dispose(),s.dispose()),t.dispose()}},A=new X,P=new X;{let R=n.body.obj;for(;R!==t.group;)P.add(R.position),R=R.parent}return E.update({rpm:.2},0),d=NaN,E}var Nn=Math.PI,Lg={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},Bh=i=>({body:Js(i.color,.34,0,.2),dark:de(i.dark,.42,.05,.5),hi:Js(i.color,.28,0,.12)}),Tf=(i,t)=>{let e=i.pre;i.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(),i.pre=e},vs=i=>(i.pre=new Yt,i),Sf=new Map;function l2(i,t=.27,e=.05,n=.026){let s=`${i.toFixed(3)},${t},${e},${n}`;if(Sf.has(s))return Sf.get(s);let r=(l,c)=>[0,-c*i,l*t/.27],o=js([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),a=xs(o,Aa(n,e),{up:[1,0,0],crease:.8});return Sf.set(s,a),a}function c2(i,t,e,n,s,r,o={}){i.add(l2(s,o.back,o.w),j.tine,[t,e,n]),i.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),i.add(ms(o.share??.1,.022,.2,{b:.006}),j.worn,[t,e-s+.035,n-.055*((o.back??.27)/.27)],[.62,0,0]),o.spring&&i.add(Se([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),j.iron,[t,e-.01,n+.09])}function Dg(i,t,e,n,s,r,o,{t:a=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),d=(r+o)/2;i.box(h,a,a,t.body,[c,s,r],null,{b:.018}),i.box(h,a,a,t.body,[c,s,o],null,{b:.018}),i.box(h,a*.62,a*.62,t.dark,[c,s-.02,d],null,{b:.012});for(let f=0;f<=l;f++){let m=x=>e+(n-e)*(.03+.94*x/l),u=m(f);i.box(.09,a*.72,o-r,t.body,[u,s,d],null,{b:.014}),f<l&&i.bar([f%2?u:m(f+1),s+.005,r+.04],[f%2?m(f+1):u,s+.005,o-.04],[.07,.07],t.hi)}}function Af(i,t,e,n,s,{w:r=.46,low:o=.62,top:a=1.24,back:l=n+.55}={}){i.sym(()=>{i.add(ci([[e-.07,o-.1],[e+.09,o-.1],[e+.24,a-.05],[e+.2,a+.07],[e+.06,a+.07],[e-.05,o+.16]],.05),t.body,[r-.06,0,0]),i.cyl(.03,.2,j.steel,[r,o,e],null,10),i.bar([r-.06,o+.04,e+.05],[r-.02,s,n],[.09,.12],t.body),i.bar([r-.1,a-.02,e+.14],[r-.02,s+.05,l],[.07,.09],t.body)}),i.box(r*2-.06,.1,.1,t.body,[0,a,e+.13],null,{b:.02}),i.box(r*2-.06,.1,.1,t.dark,[0,o+.02,e+.06],null,{b:.02}),i.box(.16,.16,.14,t.dark,[0,a+.02,e+.05],null,{b:.03}),i.cyl(.028,.2,j.steel,[0,a+.03,e+.02],null,10)}var tr=(i,t,e,n,s,r)=>{for(let o of s){for(let a of r?[0]:[-.06,.06])i.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,o+a],null,{b:.02});r||i.cyl(.042,.24,j.steel,[e,n,o],[0,Nn/2,0],10)}},Hh=(i,t,e,n)=>{i.box(.22,.1,.05,j.black,[t,e,n],null,{b:.015}),i.box(.09,.07,.02,j.red,[t+.05,e,n+.028],null,{b:.006}),i.box(.08,.07,.02,j.amberRef,[t-.055,e,n+.028],null,{b:.006})},kg=(i,t,e,n)=>{i.box(.26,.26,.02,j.white,[t,e,n],null,{b:.005});for(let s=-1;s<=1;s++)i.box(.055,s?.14:.3,.012,j.redRef,[t+s*.075,e-s*.075,n+.01],[0,0,.785],{b:.003})},Ug=(i,t,e,n)=>{i.box(.24,.12,.14,j.hydr,[t,e,n],null,{b:.02});for(let s=0;s<4;s++)i.cyl(.018,.05,j.steel,[t-.08+s*.053,e+.08,n],[0,0,Nn/2],6)};function Ng(i,t,e,n){let s=Bh(t),r=Object.fromEntries(t.sections.map(P=>[P.id,P])),o=-t.hitchToWork,a=n?.86:.8,l=a+.17,c=n?.17:.15,h=n?-.62:-.46,d=n?.66:.5,f=(h+d)/2,m=[h,f,d],u=a-.05+.1,x=[],p=[],g=t.furrow.spacing/2,v=Math.floor(t.width/g/2)*2,M=-(v-1)/2*g,y=(P,R,F)=>{for(let I=0;I<v;I++){let D=M+I*g;D<R||D>=F||c2(P,D,a-.05,m[[0,2,1,2][I%4]],u,s,{back:n?.3:.27,w:n?.06:.05,spring:I%2===0,share:n?.13:.1})}},w=de("#6f6c6a",.42,.85,.5),b=(P,R,F)=>{let I=F-R-.16,D=.21,C=(R+F)/2,N=vs(i.bone("roller",P,[C,.19,1.2],!0));for(let U of[-.5,-.17,.17,.5])N.add(Se([[-.012,.03],[-.012,D],[.012,D],[.012,.03]],18,{closed:!0}),s.dark,[U*I,0,0]);for(let U=0;U<10;U++){let W=[];for(let H=0;H<=6;H++){let G=U/10*Nn*2+H/6*1.1;W.push([(H/6-.5)*I,Math.cos(G)*D,Math.sin(G)*D])}N.add(xs(W,Aa(.03,.03)),w)}N.cyl(.03,I+.1,j.iron,[0,0,0],null,8),x.push({o:N.obj,R:D,x:C});for(let U of[-1,1])P.bar([C+U*(I/2+.05),.19,1.2],[C+U*(I/2+.05),a,d],[.03,.09],s.body);P.bar([R+.1,.5,1.02],[F-.1,.5,1.02],[.07,.07],s.body)},_=(P,R,F,I=.31)=>{let D=vs(i.bone("gauge",P,[R,I,F],!0)),C=F>0?F-.22:F+.22;Ih(D,I,.2,s.body),x.push({o:D.obj,R:I,x:R});for(let N of[-1,1])P.bar([R+N*.15,I,F],[R+N*.15,a-.02,C],[.03,.09],s.dark);P.bar([R-.17,a-.02,C],[R+.17,a-.02,C],[.09,.09],s.dark),P.bar([R,a-.02,C],[R,a-.02,F>0?d:h],[.09,.09],s.dark)},S=r.C.a,T=r.C.b;Dg(e,s,S+.14,T-.14,a,h,d,{t:c,rungs:8}),y(e,S,T),Af(e,s,o,h,a,{w:.46,top:n?1.34:1.24,back:d}),e.sym(()=>{tr(e,s,T,l,[h,d],!1),e.bar([T-.14,a,h],[T-.14,a,d],[.1,c],s.body)}),n&&(b(e,S,-.02),b(e,.02,T),e.sym(()=>e.bar([1.3,a+.04,h],[.36,1.34,o+.14],[.08,.08],s.body))),e.within([0,a+.02,d+.02],[.5,0,0],()=>{let P=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,P],[.085,.085],s.hi),Hh(e,.24,.09,P+.03)}),e.bar([-.4,0,P],[.4,0,P],[.085,.085],s.hi)}),Ug(e,0,a+.13,f);for(let P of[1,-1])_(e,P*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,a+.2,.02],[.6,a+.26,.06],[1.3,a+.12,.12],[1.7,a+.13,.1]],.016));for(let P of[1,-1])e.hose([[P*.04,a+.15,0],[P*.07,a+.17,-.36],[P*.08,1.36,o+.1],[.06+P*.05,1.2,o-.35]],.018,j.hose,12);let E=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},A={};for(let P of n?["R","R2","L","L2"]:["R","L"]){let R=r[P],F=R.hinge>0?1:-1,I=R.parent?A[R.parent]:e,D=A[P]=i.bone(P,I,[R.hinge,l,0],!0),C=Math.min(Math.abs(R.a),Math.abs(R.b)),N=Math.max(Math.abs(R.a),Math.abs(R.b)),U=P.length===1,W=U?c:c*.9,H=n&&U?N-.14:N-.06,G=()=>{Dg(D,s,C+.14,H,a,h,d,{t:W,rungs:U?5:4});for(let Z of[C+.14,H-.02])D.bar([Z,a,h],[Z,a,d],[.1,W],s.body);tr(D,s,C,l,[h,d],!0),D.add(ci([[-.1,a],[.1,a],[.06,l+.1],[-.06,l+.1]],.14),s.dark,[C+.42,0,f]),n&&U&&tr(D,s,N,l,[h,d],!1),(!n||!U)&&(D.box(.03,.12,.12,j.amberRef,[N-.03,a,d-.2]),kg(D,N-.24,a+.17,d+.09),D.box(.03,.4,.04,s.dark,[N-.24,a+.1,d+.06])),D.hose([[C-.12,a+.12,d-.14],[C+.05,l+.1,d-.14],[C+.35,a+.1,d-.14],[C+1.6,a+.08,d-.14]],.014)};F<0?Tf(D,G):G();let V=F>0?C:-N,B=F>0?N:-C;y(D,V,B),n&&b(D,V,B),(!n||!U)&&_(D,F*(N-.95),n?-1.1:-.96,.29);let $=F*(C-(U?1.75:1.6)),et=R.parent?r[R.parent].hinge:0;I.box(.14,.14,.16,s.dark,[$,a+.08,f],null,{b:.03}),i.ram(I,[$-et,a+.1-(R.parent?l:0),f],D,[F*.42,.07,f],U?1.3:1.15,U?.062:.052),p.push({id:P,o:D.obj,k:E[P]*F})}return{wings:p,spins:x,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function h2(i,t,e){let n=Bh(t),s=.74,r=t.furrow.spacing,o=[],a=[],l=.31,c=l-.09,h=-.78,d=.8,f=.22,m=[-.98,.34,1],u=Se([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=Se([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=xs(js([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),Aa(.026,.06),{up:[1,0,0]}),g=(_,S,T,E,A)=>{let P=(S+T)/2,R=T-S,F=Math.round(R/r),I=C=>(C-(F-1)/2)*(R/F),D=vs(i.bone("gang",_,[P,c,E],!0));D.obj.rotation.order="YXZ",D.obj.rotation.y=A*f;for(let C=0;C<F;C++)D.add(u,C%2?j.worn:j.steel,[I(C),0,0],null,[A,1,1]),C<F-1&&D.add(x,j.iron,[I(C)+R/F/2,0,0]),D.box(.012,.05,.12,j.iron,[I(C)-A*.04,.09,0],[C,0,0],{b:.003});D.cyl(.024,R*.98,j.iron,[0,0,0],null,6);for(let C of[-1,1])D.cyl(.05,.05,j.steel,[C*R*.485,0,0],null,6);o.push({o:D.obj,R:l,x:P}),_.within([P,0,E],[0,A*f,0],()=>{_.box(R*.98,.13,.13,n.body,[0,s-.06,0],null,{b:.018});for(let C of[-.36,.36])_.add(p,n.dark,[C*R,s-.09,0]),_.box(.09,.09,.11,j.iron,[C*R,c,0],null,{b:.02});for(let C=0;C<F;C++)_.bar([I(C)+A*.09,s-.1,.09],[I(C)+A*.03,l+.02,.17],[.045,.012],n.dark)})},v=(_,S,T)=>{let E=(S+T)/2,A=T-S,P=Math.max(2,Math.round(A/.95));for(let R of[-.98,-.3,.34,1])_.box(A,.11,.11,n.body,[E,s+.06,R],null,{b:.016});for(let R=0;R<=P;R++)_.box(.1,.1,2.05,n.body,[S+A*(.03+.94*R/P),s+.04,.01],null,{b:.016})};v(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,d,-1),g(e,.04,2.12,d,1);let M=s+.2;e.sym(()=>{tr(e,n,2.2,M,m,!1),e.bar([1,s+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,s+.1,.34],[.07,.07],n.body),Hh(e,1.5,s+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),Ug(e,0,1.63,-.62);for(let _ of["R","L"]){let S=t.sections.find(F=>F.id===_),T=S.hinge>0?1:-1,E=i.bone(_,e,[S.hinge,M,0],!0),A=T>0?2.24:-4.98,P=T>0?4.98:-2.24,R=()=>{v(E,2.34,4.94),tr(E,n,2.2,M,m,!0),E.add(ci([[-.1,s],[.1,s],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),E.box(.03,.1,.14,j.amberRef,[4.96,s+.05,.6]),kg(E,4.7,s+.22,1.08),E.box(.03,.3,.04,n.dark,[4.7,s+.16,1.05])};T<0?Tf(E,R):R(),g(E,A,P,h,-T),g(E,A,P,d,T),i.ram(e,[T*.52,1.46,-.62],E,[T*.65,.2,-.62],1.5,.055),a.push({id:_,o:E.obj,k:T})}let y=vs(i.bone("axle",e,[0,s,-.52],!0));y.cyl(.07,2.6,j.chassis,[0,0,0],null,12),y.sym(()=>{for(let _ of[.62,1.12])y.bar([_,0,0],[_,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,j.iron,[.87,0,.8],null,8)});for(let _ of[1,-1]){let S=i.bone("tw",y,[_*.87,0,.8]);Ih(S,.38,.32,n.hi),o.push({o:S.obj,R:.38,x:_*.87,road:!0})}let w=Math.hypot(t.hitchToWork-.98,.26),b=vs(i.bone("drawbar",e,[0,s,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-w+.42],[.13,.16],n.body),b.cyl(.05,.24,j.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-w*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-w+.3],null,{b:.03}),b.add(Se([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),j.iron,[0,0,-w],[0,0,Nn/2]),b.bar([.2,-.36,-w+.75],[.2,.34,-w+.75],.04,j.iron),b.box(.18,.02,.18,j.iron,[.2,-.36,-w+.75]),b.box(.3,.2,.36,j.plastic,[0,.17,-w+1],null,{b:.04});for(let _ of[1,-1])b.hose([[_*.05,.1,-w+1],[_*.05,.42,-w+.5],[_*.05,.55,-w],[.1+_*.05,.6,-w-.45]],.018);return{wings:a,spins:o,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:s,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,s,-.98],pin:.48}}function u2(){let e=(a,l,c)=>[.05+.5*Math.pow(a,1.25)+l*(-.13+.46*a*a)+.1*l*l*a-c*.8,.02+l*(.62-.1*a)+.16*a*a*(1-l)-c*.15,-.02+1.02*a-l*.03*(1-a)+.1*l*a+c*.4],n=[],s=[],r=(a,l,c)=>a*13*8+l*8+c;for(let a of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,a*.022));let o=(a,l,c,h)=>s.push(a,l,c,a,c,h);for(let a=0;a<12;a++)for(let l=0;l<7;l++)o(r(0,a,l),r(0,a,l+1),r(0,a+1,l+1),r(0,a+1,l)),o(r(1,a,l),r(1,a+1,l),r(1,a+1,l+1),r(1,a,l+1));for(let a=0;a<12;a++)o(r(0,a,0),r(0,a+1,0),r(1,a+1,0),r(1,a,0)),o(r(0,a,7),r(1,a,7),r(1,a+1,7),r(0,a+1,7));for(let a=0;a<7;a++)o(r(0,0,a),r(1,0,a),r(1,0,a+1),r(0,0,a+1)),o(r(0,12,a),r(0,12,a+1),r(1,12,a+1),r(1,12,a));return Ta(n,s,.7)}function d2(i,t,e){let n=Bh(t),s=-t.hitchToWork,r=1,o=.2,a=[],l=u2();Af(e,n,s,s+.5,r,{w:.42,top:1.3,back:s+.6}),e.box(.56,.5,.34,n.dark,[0,r,s+.52],null,{b:.06}),e.cyl(.17,.36,j.iron,[0,r,s+.78],[0,Nn/2,0],18);let c=vs(i.bone("roll",e,[0,r,0],!0));c.bar([0,0,s+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,s+.96],[0,Nn/2,0],18);let h=v=>[1.6-.8*v,-1.42+.74*v],[d,f]=h(-.45),[m,u]=h(4.5);c.bar([d,0,f],[m,0,u],[.2,.2],n.body),c.bar([.02,0,s+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let x=()=>{for(let v=0;v<5;v++){let[M,y]=h(v),w=-r-o,b=r+o;c.within([M-.36,w,y-.42],null,()=>{c.add(l,j.worn),c.box(.07,.09,.42,j.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,j.steel,[-.02,.1,.46],null,{b:.01}),c.add(xs(js([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),Aa(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,w+.36,y-.86],null,()=>c.add(l,j.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,w+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};x(),c.mirrorY(x);let p=i.bone("pend",c,[m+.1,0,u-.05]);p.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=i.bone("dw",p,[.18,-r+.36,.42]);Ih(g,.36,.24,n.hi),a.push({o:g.obj,R:.36,x:0}),Hh(c,m,0,u+.14);for(let v of[1,-1])i.ram(e,[v*.3,r+.42,s+.66],c,[-v*.13,.02,s+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[v*.3,r+.34,s+.58],null,{b:.02}),e.hose([[v*.1,r+.4,s+.6],[v*.09,1.52,s+.2],[.08+v*.06,1.25,s-.4]],.018);return{wings:[],spins:a,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function f2(i,t,e){let n=Bh(t),s=-t.hitchToWork,r=[],o=[],a=[],l=.42,c=.25,h=.72,d=l+.3,f=(u,x,p)=>{let g=p-x-.06,v=vs(i.bone("packer",u,[(x+p)/2,c-.02,h],!0)),M=Math.round(g/.115);v.cyl(c*.78,g,j.iron,[0,0,0],null,22);let y=Se([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),w=ms(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let _=(b-(M-1)/2)*g/M;v.add(y,j.steel,[_,0,0]);for(let S=0;S<8;S++){let T=(S/8+b%4/32)*Nn*2;v.add(w,j.worn,[_,Math.cos(T)*c,Math.sin(T)*c],[T,0,0])}}r.push({o:v.obj,R:c,x:(x+p)/2})},m=(u,x,p)=>{let g=(x+p)/2,v=p-x,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];u.add(We([M(x+.02),M(p-.02)],{crease:.3}),n.body),u.box(v-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)u.box(.05,.14,.42,n.dark,[x+.08+(v-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(v/.25);for(let b=0;b<y;b++)u.cyl(.05,.03,j.iron,[x+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Nn/2],8);for(let b of[x+.03,p-.03])u.add(ci([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),u.add(ci([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);u.box(v-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[x+.2,p-.2])u.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);u.box(v-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let w=Math.round(v/.12);for(let b=0;b<w;b++)u.box(.055,.17,.016,n.dark,[x+.08+b*(v-.16)/(w-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let _=vs(i.bone("rotor",u,[x+v*(b+.5)/y,l-.1,0],!0));_.box(.2,.05,.07,j.iron,[0,0,0],null,{b:.012});for(let S of[-1,1])_.box(.07,.38,.018,j.worn,[S*.085,-.2,0],null,{b:.005});o.push({o:_.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),f(e,-1.5,1.5),Af(e,n,s,-.12,d,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,j.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,j.iron,[0,l+.42,-.32],[0,Nn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,j.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),tr(e,n,1.5,d,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),Hh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,s+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let u of["R","L"]){let x=t.sections.find(w=>w.id===u),p=x.hinge>0?1:-1,g=i.bone(u,e,[x.hinge,d,0],!0),v=p>0?1.5:-3,M=p>0?3:-1.5;m(g,v,M),f(g,v,M);let y=()=>{tr(g,n,1.5,d,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,j.amberRef,[2.99,l+.05,.2])};p<0?Tf(g,y):y(),i.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[p*.62,l+.4,.17],null,{b:.02}),a.push({id:u,o:g.obj,k:p})}return{wings:a,spins:r,rotors:o,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var Fg={talon16:(i,t,e)=>Ng(i,t,e,!1),leviathan24:(i,t,e)=>Ng(i,t,e,!0),ripsaw10:h2,heritage5:d2,featherbed6:f2},p2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},Ef=()=>new X,Oh=(i,t,e)=>i<t?t:i>e?e:i,Jn=(i,t=0)=>Number.isFinite(i)?i:t;function Rf(i,t){let e=new Ks("implement-"+i.id),n=e.bone("frame"),s=(Fg[i.id]??Fg[p2[i.kind]])(e,i,n),r=Lg[t?.id]??Lg.verdant,o=t?.rearAxleToHitch??1.25,a=s.trailed?null:{r:e.link("low",[.06,.1],j.iron,.05),l:e.link("low",[.06,.1],j.iron,.05),t:e.link("top",.032,j.steel,.045),tb:e.link("topb",.048,j.redRef,0),rr:e.link("rod",.024,j.steel,.03),rl:e.link("rod",.024,j.steel,.03)},l=s.pto?e.link("pto",.06,j.black,0):null;e.build();let c=Ef(),h=Ef(),d=Ef(),f={x:0,z:0,c:1,s:0},m=new X(0,0,-1),u=e.lamps,x=s.spins.map((C,N)=>N*.9);u.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],v=NaN,M=0,y=0,w=0,b=NaN,_=0,S=0,T=0,E=0,A=0,P=0,R=(C,N,U)=>{let W=C[0]*N,H=C[2];return U.set(f.x+W*f.c+H*f.s,C[1],f.z-W*f.s+H*f.c)},F=(C,N,U)=>e.toGroup(n.obj,U.set(C[0]*N,C[1],-i.hitchToWork+C[2]),U),I={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,jolt(C,N=0){P-=C,_-=N},update(C,N,U){w+=U;let W=Math.min(U,.033),H=Jn(C.x),G=Jn(C.z),V=Jn(C.yaw),B=Jn(N?.v),$=Oh(Jn(C.lower),0,1),et=1-$,Z=0,tt=0;v===v&&(Z=-(Math.sin(V)*(H-v)+Math.cos(V)*(G-M)),tt=Math.atan2(Math.sin(V-y),Math.cos(V-y)),Math.hypot(H-v,G-M)>15&&(Z=tt=0)),v=H,M=G,y=V;let mt=Jn(N?.x)-H,bt=Jn(N?.z)-G,it=Math.cos(V),ut=Math.sin(V),Tt=Jn(N?.yaw)-V,wt=-(i.hitchToWork+o);f.x=mt*it-bt*ut,f.z=mt*ut+bt*it,f.c=Math.cos(Tt),f.s=Math.sin(Tt),(!N||Math.hypot(f.x,f.z)>i.hitchToWork+o+1)&&(f.x=0,f.z=wt,f.c=1,f.s=0);let Nt=0;if(s.roll){let Q=Oh(Jn(C.flip,1),0,1),yt=Nn*D(C.side===-1?-1:1,Q);Nt=Math.sin(Math.abs(Math.sin(yt))*Nn/2)*s.flipLift,s.roll.rotation.z=yt,s.pend.rotation.z=-yt}let Lt=et*(.65+.35*et*(3-2*et))*s.lift+Nt;b!==b||U===0?(b=Lt,_=0):(_+=((Lt-b)*900-_*34)*W,b+=_*W),P+=(-170*A-7*P)*W,A+=P*W;let Ot=C.working?Math.min(1,Math.abs(B)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(w*47)+Math.sin(w*29.3))*.004*Ot,n.obj.rotation.set(-et*s.tilt+Math.sin(w*37)*.0016*Ot,0,Math.sin(w*23.7)*.0012*Ot+A*(.25+.75*et));for(let Q of s.wings){let yt=C.wings?.[Q.id];yt&&(Q.o.rotation.z=Q.k*Jn(yt.ref??yt.angle)+Math.sign(Q.k)*(Jn(yt.flex)+Math.sin(w*33+Q.k)*.0018*Ot))}let Vt=Oh(1-et*2.2,0,1);for(let Q=0;Q<s.spins.length;Q++){let yt=s.spins[Q];x[Q]=(x[Q]-(Z+tt*yt.x)*(yt.road?1:Vt)/yt.R)%(Nn*2),yt.o.rotation.x=x[Q]}if(s.rotors){E=(E+U*(3+15*$)*(.3+Jn(N?.rpm)*.9))%(Nn*2);for(let Q=0;Q<s.rotors.length;Q++)s.rotors[Q].o.rotation.y=E*s.rotors[Q].d+Q%2*Nn/2}if(s.trailed){let Q=n.obj.position.y;s.axle.rotation.x=Math.asin(Oh((s.axleY+Q-s.wheelR)/s.axleL,-1,1)),c.set(f.x+o*f.s,s.pin,f.z+o*f.c),d.set(s.dbAt[0],s.dbAt[1]+Q,s.dbAt[2]),s.drawbar.quaternion.setFromUnitVectors(m,c.sub(d).normalize())}else{for(let Q=-1;Q<=1;Q+=2)R(r.low,Q,c),F(s.low,Q,h),e.placeLink(Q>0?a.r:a.l,c,h),d.lerpVectors(c,h,.6),R(r.arm,Q,c),e.placeLink(Q>0?a.rr:a.rl,c,d);R(p,1,c),F(s.top,1,h),e.placeLink(a.t,c,h),d.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(a.tb,c,d),l&&(R(g,1,c),e.toGroup(n.obj,h.set(s.pto[0],s.pto[1],s.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),U>0){let Q=(B-S)/Math.max(U,.001);S=B;let yt=Math.abs(B)>.3&&Q*Math.sign(B)<-2.2?1:0;T+=(yt-T)*Math.min(1,U*14),u.x=.12+T*2.4}},dispose(){e.dispose()}};function D(C,N){let U=N*N*(3-2*N);return C>0?1-U:U}return I.update({wings:Object.fromEntries(i.sections.filter(C=>C.hinge!=null).map(C=>[C.id,{angle:C.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),v=NaN,I}var er=12,m2=0,Ia=1,Vh=2,g2=0,x2=1,Pf=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,v2=Pf+`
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
}`,_2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,y2=Pf+`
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
}`,b2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,M2=`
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
}`,w2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,S2=Pf+`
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
}`,E2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,La=class{constructor(t,e,n,s){this.cap=e,this.data=new Float32Array(e*er),this.buf=new jo(this.data,er,1),this.buf.setUsage(ai);let r=this.geo=new On;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Tn(this.buf,4,0)),r.setAttribute("iB",new Tn(this.buf,4,4)),r.setAttribute("iC",new Tn(this.buf,4,8)),r.instanceCount=0,this.mesh=new me(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=s,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*er+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,s,r,o,a,l,c,h,d,f){let m=this.data,u=this.head*er;m[u]=t,m[u+1]=e,m[u+2]=n,m[u+3]=s,m[u+4]=r,m[u+5]=o,m[u+6]=a,m[u+7]=l,m[u+8]=c,m[u+9]=h,m[u+10]=d,m[u+11]=f,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,s+l>this.dieAt&&(this.dieAt=s+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*er,this.r0.count=(Math.min(n,this.cap)-this.from)*er,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*er,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Cf={v:9,base:.14,gain:.32},T2=()=>{let i=new _e;return i.setAttribute("position",new te([0,.02,-.42,0,.02,.36,-.62,.08,-.06,-1.25,0,.14,.62,.08,-.06,1.25,0,.14,-.13,0,.62,.13,0,.62],3)),i.setIndex([0,1,2,1,3,2,0,4,1,1,4,5,1,7,6]),i},A2=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};function zg({scene:i,quality:t="high"}){let e=t!=="low",n=e?1:.45,s=Math.random,r={uTime:{value:0},uWind:{value:new zt(2.6,1)},uSun:{value:new X(.25,.93,-.27)},uSunCol:{value:new qt(3,2.85,2.6)},uSky:{value:new qt(.75,.85,1)},uGnd:{value:new qt(.4,.3,.2)}},o=new Wo(.62,0);{let Q=o.attributes.position;for(let yt=0;yt<Q.count;yt++){let st=Q.getX(yt),xt=Q.getY(yt),ft=Q.getZ(yt);Q.setXYZ(yt,st*(1+xt*.25),xt*(1-st*.3),ft*(1+st*.35))}o.computeVertexNormals()}let a=new bi(1,1),l=T2(),c=new La(o,e?4096:1500,new Ne({uniforms:r,vertexShader:v2,fragmentShader:_2}),1),h=new La(a,e?640:220,new Ne({uniforms:r,vertexShader:y2,fragmentShader:b2,transparent:!0,depthWrite:!1}),6),d=new La(l,e?48:24,new Ne({uniforms:r,vertexShader:S2,fragmentShader:E2,side:ve}),1),f={...r,uPose:{value:new ee(0,0,1,0)},uSeg:{value:new ee},uW:{value:8},uAmp:{value:0},uHeave:{value:0},uRoll:{value:0},uSp:{value:.6},uTurn:{value:0}},m=new bi(2,1,e?260:130,e?9:6);m.translate(0,.5,0);let u=new me(m,new Ne({uniforms:f,vertexShader:M2,fragmentShader:w2,side:ve}));u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,u.name="fx-curl",i.add(c.mesh,h.mesh,d.mesh,u);let x=0,p=1/60,g=NaN,v=0,M=0,y=-9,w=0,b=0,_=0,S=0,T=0,E=0,A=0,P=null,R=null,F=0,I=null,D=0,C=0,N=0,U=-9,W=-9,H=0,G=0,V=0,B=0,$=0,et=8,Z=Array.from({length:6},()=>({kind:"",t:0,dur:0,x:0,z:0,carry:0,r:0,a0:0,e:null,poly:null,flocks:0,side:1,yaw:0}));function tt(){F++,i.traverse(Q=>{Q.isDirectionalLight&&(!P||Q.intensity>P.intensity)&&(P=Q),Q.isHemisphereLight&&(R=Q)})}let mt=(Q,yt,st,xt,ft,z,Y=1,ot=.35+s()*.4)=>{let nt=s();c.add(Q,yt,st,x-s()*p,xt,ft,z,ot,(.028+.075*nt*nt*nt)*Y,m2,s(),s())},bt=(Q,yt,st,xt,ft,z,Y,ot,nt=1)=>c.add(Q,yt,st,x-s()*p,xt,ft,z,ot,(.07+s()*.09)*nt,Y,s(),s()),it=(Q,yt,st,xt,ft,z,Y,ot,nt)=>h.add(Q,yt,st,x-s()*p,xt,ft,z,Y,ot,g2,s(),nt),ut=(Q,yt,st,xt,ft)=>{let z=Math.atan2(xt,st)+(s()-.5)*1.3,Y=6.5+s()*4.5;d.add(Q+(s()-.5)*5,.4,yt+(s()-.5)*5,x+ft+s()*.45,Math.cos(z)*Y,6.5+s()*5,Math.sin(z)*Y,4.2+s()*1.6,.62+s()*.16,0,s(),0)},Tt=(Q,yt,st,xt,ft,z=0)=>{for(let Y=0;Y<ft;Y++)ut(Q,yt,st,xt,z)},wt=(Q,yt,st,xt)=>{let ft=Z[0];for(let z of Z)if(z.t>=z.dur){ft=z;break}return ft.kind=Q,ft.t=0,ft.dur=xt,ft.x=yt,ft.z=st,ft.carry=0,ft.flocks=0,ft.e=ft.poly=null,ft},Nt=(Q,yt,st,xt,ft)=>{let z=Q+s()*yt;return s()*Math.max(.001,Math.abs(st)+Math.abs(xt)*ft*.5)<=Math.max(0,st+xt*z)?z:Q+s()*yt},Lt=(Q,yt)=>{if(!I)return!0;let st=I.matrixWorldInverse.elements,xt=I.projectionMatrix.elements,ft=-(st[2]*Q+st[10]*yt+st[14]);return ft>5&&Math.abs(xt[0]*(st[0]*Q+st[8]*yt+st[12])-xt[8]*ft)<ft*1.05&&Math.abs(xt[5]*(st[1]*Q+st[9]*yt+st[13])-xt[9]*ft)<ft*1.05};function Ot(Q,yt){let st=Q.t/Q.dur;if(Q.t+=yt,Q.kind==="ring"){Q.carry+=yt*420*n;let xt=Math.min(Q.carry|0,60);for(Q.carry-=Q.carry|0;xt-- >0;){let ft=Q.a0+(s()<.5?-1:1)*Math.PI*Math.min(1,st*1.35)*Math.sqrt(s()),z=Q.r+.1+s()*.9,Y=Math.cos(ft),ot=Math.sin(ft),nt=1.6+s()*1.4;bt(Q.x+Y*z,.25,Q.z+ot*z,Y*.9-ot*nt,3.2+s()*3.6,ot*.9+Y*nt,s()<.7?Vh:Ia,1.5+s()*1.1,1.4)}}else if(Q.kind==="edges"){Q.carry+=yt*380*n;let xt=Math.min(Q.carry|0,60);for(Q.carry-=Q.carry|0;xt-- >0;){let ft=Q.e[s()<.5?0:1],z=9*Math.min(1,.12+st*1.2)*Math.sqrt(s());bt(Q.x+ft[0]*z+(s()-.5)*.5,.2,Q.z+ft[1]*z+(s()-.5)*.5,ft[0]*1.2+(s()-.5)*.7,3+s()*3.4,ft[1]*1.2+(s()-.5)*.7,s()<.7?Vh:Ia,1.4+s()*1,1.4)}}else if(Q.kind==="tip"){Q.carry+=yt*170*n;let xt=Math.min(Q.carry|0,40);Q.carry-=Q.carry|0;let ft=Math.cos(V),z=Math.sin(V);for(;xt-- >0;){let Y=Q.side*(et/2-s()*1.6),ot=Q.side*(.6+s()*1.6);bt(H+ft*Y,.4,G-z*Y,ft*ot-z*B*.35,2.8+s()*3.2,-z*ot-ft*B*.35,s()<.6?Vh:Ia,1.2+s()*.8,1.3)}}else{let xt=4+62*st;Q.carry+=yt*950*Math.max(.36,n*n)*(.45+st);let ft=Math.min(Q.carry|0,200);for(Q.carry-=Q.carry|0;ft-- >0;){let z=!1,Y=0,ot=0,nt=0;for(let rt=0;rt<7&&!z;rt++){Y=s()*6.283;let Rt=s()<.8?xt*(.86+.14*s()):xt*Math.sqrt(s());ot=Q.x+Math.cos(Y)*Rt,nt=Q.z+Math.sin(Y)*Rt,z=Lt(ot,nt)&&(!Q.poly||A2(Q.poly,ot,nt))}z&&(bt(ot,.2,nt,Math.cos(Y)*2.4+.8,3+s()*4.2,Math.sin(Y)*2.4+.4,s()<.35?Vh:Ia,1.6+s()*1.4,1.25),s()<.045&&it(ot,.5,nt,Math.cos(Y)*5,.8,Math.sin(Y)*5,1.1+s()*.8,2.2+s()*1.6,.3))}for(;Q.flocks<4&&st>Q.flocks*.2;){let z=I?.matrixWorld.elements,Y=z&&Math.hypot(z[8],z[10])||1,ot=z?-z[8]/Y:0,nt=z?-z[10]/Y:-1,rt=(Q.flocks%2?1:-1)*(5+9*s()),Rt=22+9*Q.flocks,At=I?I.position.x:Q.x,Ct=I?I.position.z:Q.z;Tt(At+ot*Rt-nt*rt,Ct+nt*Rt+ot*rt,ot-nt*rt*.05,nt+ot*rt*.05,e?10:6),Q.flocks++}}}let Vt={pose(Q,yt,st,xt,ft,z){H=Q,G=yt,V=st,B=xt,$=ft,et=z.def.width,f.uPose.value.set(Q,yt,Math.cos(st),Math.sin(st)),f.uW.value=et/2,f.uSp.value=Math.max(.4,z.def.furrow.spacing);let Y=z.flatSegments(),ot=f.uSeg.value;Y.length?ot.set(Y[0].a,Y[0].b,Y.length>1?Y[1].a:9e3,Y.length>1?Y[1].b:9001):ot.set(9e3,9001,9e3,9001),C=z.working?(Cf.base+Cf.gain*Math.min(1.25,Math.abs(xt)/Cf.v))*(.8+.4*Math.min(1,ft))*(.62+2.6*z.def.furrow.depth):0;let nt=x-W;if(nt<.75){let rt=1-nt/.75;T+=p*et*85*n*rt;let Rt=Math.min(T|0,130);T-=T|0;let At=Math.cos(st),Ct=Math.sin(st),O=.7+Math.min(.6,nt*1.3);for(;Rt-- >0;){let L=(s()-.5)*et,K=(s()-.4)*.8;mt(Q+At*L+Ct*K,O*(.5+.5*s()),yt-Ct*L+At*K,-Ct*xt*.4+(s()-.5)*.7,s()*.9,-At*xt*.4+(s()-.5)*.7,2.3,.55+s()*.4),s()<.08&&it(Q+At*L,O*.6,yt-Ct*L,-Ct*xt*.5,-.1,-At*xt*.5,1+s()*.8,.8+s()*.6,.3)}}},emitSoil(Q,yt,st,xt,ft,z,Y=.6){let ot=-Math.sin(st),nt=-Math.cos(st),rt=Math.cos(st),Rt=-Math.sin(st),At=g===g&&x-y<.25,Ct=At?(Q-g)*ot+(yt-v)*nt:ft*p,O=At?Math.atan2(Math.sin(st-M),Math.cos(st-M)):0;Math.abs(Ct)>8&&(Ct=0,O=0),g=Q,v=yt,M=st,y=x;let L=z?z.length:0,K=Math.min(1.25,Math.abs(ft)/9),at=(.25+.75*K)*(.8+.4*Math.min(1,$));if(Ct<=0&&O===0)return;f.uRoll.value=(f.uRoll.value+Ct*1.5)%512;let dt=Math.max(-.9,Math.min(.9,O*xt*.5/Math.max(.02,Math.abs(Ct))));N+=(dt-N)*Math.min(1,p*7);for(let St=0;St<(L||1);St++){let ct=L?z[St].a:-xt/2,lt=L?z[St].b:xt/2,Et=lt-ct,Ut=(ct+lt)/2,q=Math.max(0,Ct+O*Ut)*Et;w+=q*9*n*at,b+=q*.62*n*at*(.35+.65*Y),_+=q*1.7*n*Y*at;let gt=Math.min(w|0,160*n+20);for(w=w>gt+1?0:w-gt;gt-- >0;){let Dt=Nt(ct,Et,Ct,O,xt),Ft=s()*.5-.1,kt=s()*Ct,ne=(.9+s()*s()*2.8)*at,It=(s()-.5)*1.6*at,ce=ft*(.12+s()*.3);mt(Q+rt*Dt-ot*(Ft+kt),.06+s()*.12,yt+Rt*Dt-nt*(Ft+kt),ot*ce+rt*It,ne,nt*ce+Rt*It)}gt=Math.min(b|0,14),b=b>gt+1?0:b-gt;let Pt=(r.uWind.value.x*rt+r.uWind.value.y*Rt)/2.8;for(;gt-- >0;){let Dt=s()*(s()<Math.abs(Pt)?.4*s():1),Ft=Pt>0?lt-Dt*Et:ct+Dt*Et,kt=.6+s()*1+s()*Ct,ne=ft*.12;it(Q+rt*Ft-ot*kt,.15+s()*.2,yt+Rt*Ft-nt*kt,ot*ne+(s()-.5)*.6,.35+s()*.5*at,nt*ne+(s()-.5)*.6,1.3+s()*1.5,.9+s()*1.1,(.05+s()*.06)*at*(1-.5*Math.min(1,Math.abs(N))))}for(gt=Math.min(_|0,60),_=_>gt+1?0:_-gt;gt-- >0;){let Dt=Nt(ct,Et,Ct,O,xt),Ft=-.5+s()*.5,kt=ft*(.1+s()*.25);bt(Q+rt*Dt-ot*Ft,.25+s()*.4,yt+Rt*Dt-nt*Ft,ot*kt+(s()-.5)*1.6,.8+s()*2*at,nt*kt+(s()-.5)*1.6,Ia,.5+s()*.6,.85)}}let Mt=Math.abs(N)-.22;if(Mt>0&&L){let St=N>0?1:-1,ct=St>0?z[L-1].b:z[0].a;E+=p*420*n*Math.min(1,Mt*1.8)*at;let lt=Math.min(E|0,40);for(E-=E|0;lt-- >0;){let Et=ct-St*s()*s()*2.6,Ut=St*(1.2+s()*2.8)*at,q=ft*(.1+s()*.3),gt=s()*.4;mt(Q+rt*Et-ot*gt,.1,yt+Rt*Et-nt*gt,ot*q+rt*Ut,(2+s()*3)*at,nt*q+Rt*Ut,2.1,.5+s()*.5),s()<.11&&it(Q+rt*ct-ot*.5,.2,yt+Rt*ct-nt*.5,ot*q+rt*Ut*.8,.5+s()*.5,nt*q+Rt*Ut*.8,1.2+s()*1.2,.9+s()*.8,.24+s()*.12)}}},emitExhaust(Q,yt,st,xt=0,ft=1){let z=Math.max(0,xt-A);A+=(xt-A)*Math.min(1,p*2.2);let Y=Math.min(1,xt*.5*ft+z+.95*Math.exp((U-x)*3.6));S+=p*(6+30*Y)*(e?1:.6);let ot=Math.min(S|0,4);for(S-=S|0;ot-- >0;)h.add(Q+(s()-.5)*.05,yt,st+(s()-.5)*.05,x-s()*p,(s()-.5)*.35,1.2+2.6*Y+s()*.5,(s()-.5)*.35,.5+.5*s()+.5*Y,.17+.13*Y,x2,s(),.035+.27*Y*Y)},burst(Q,yt,st,xt){let ft=xt?.yaw??0,z=Math.cos(ft),Y=-Math.sin(ft),ot=-Math.sin(ft),nt=-Math.cos(ft);if(Q==="drop"){U=x;let rt=xt&&xt.width,Rt=rt?xt.width:5,At=Math.round((40+Rt*26)*n),Ct=Math.round((6+Rt*3.6)*n);for(let O=0;O<At;O++){let L=(s()-.5)*Rt,K=s()<.62?-1:1,at=K*(.6+s()*2.2);mt(yt+z*L,.1,st+Y*L,ot*(at+B*.4)+z*(s()-.5)*1.4,2.2+s()*3.6,nt*(at+B*.4)+Y*(s()-.5)*1.4,1.7,.6+s()*.5)}for(let O=0;O<Ct;O++){let L=(s()-.5)*Rt*1.04,K=O&1?-1:1,at=K*(1.6+s()*2.2);it(yt+z*L+ot*K*.4,.18,st+Y*L+nt*K*.4,ot*(at+B*.3),.3+s()*.5,nt*(at+B*.3),1+s()*1.1,1.1+s()*1,.42+s()*.22)}}else if(Q==="lift")W=x;else if(Q==="shake"){let rt=xt.b-xt.a,Rt=Math.round(rt*30*n),At=Math.round(rt*4.5*n)+2;for(let Ct=0;Ct<Rt;Ct++){let O=xt.a+s()*rt,L=(s()-.5)*.9;mt(yt+z*O+ot*L,.7+s()*.9,st+Y*O+nt*L,(s()-.5)*1.2,s()*1.1-.4,(s()-.5)*1.2,1.3,.55+s()*.4)}for(let Ct=0;Ct<At;Ct++){let O=xt.a+s()*rt,L=(s()-.5)*1.2;it(yt+z*O+ot*L,.5+s()*.6,st+Y*O+nt*L,(s()-.5)*1.6,-.25+s()*.3,(s()-.5)*1.6,.9+s()*.9,.9+s()*.8,.42+s()*.2)}}else if(Q==="perfect"){let rt=xt?.tipX??yt,Rt=xt?.tipZ??st,At=xt?.side??1;if(xt?.radius){let O=wt("ring",yt,st,.9);O.r=xt.radius,O.a0=Math.atan2(Rt-st,rt-yt)}else xt?.edges&&(wt("edges",yt,st,.8).e=xt.edges);let Ct=wt("tip",yt,st,.55);Ct.side=At,Tt(rt+ot*9+z*At*4,Rt+nt*9+Y*At*4,ot+z*At*.8,nt+Y*At*.8,e?9:6)}else Q==="complete"&&(wt("field",yt,st,1.7).poly=xt?.polygon??null)},update(Q,yt){I=yt,Q=Math.min(Q,.5),x+=Q,Q>0&&(p=Math.min(Q,.1)),x>2e3&&Vt.reset(),!P&&F<20&&tt(),P&&(r.uSun.value.copy(P.position).sub(P.target.position).normalize(),r.uSunCol.value.copy(P.color).multiplyScalar(P.intensity)),R&&(r.uSky.value.copy(R.color).multiplyScalar(R.intensity),r.uGnd.value.copy(R.groundColor).multiplyScalar(R.intensity));for(let xt of Z)xt.t<xt.dur&&Ot(xt,Q);D+=(C-D)*Math.min(1,Q*(C>D?9:14)),C||(N*=Math.exp(-Q*6));let st=x-U;f.uAmp.value=D,f.uTurn.value=N,f.uHeave.value=st<1.4?1*Math.min(1,st/.07+.25)*Math.exp(-Math.max(0,st-.07)*4.2):0,u.visible=D>.012||f.uHeave.value>.02,r.uTime.value=x,c.flush(x),h.flush(x),d.flush(x)},reset(){x=0,g=NaN,y=U=W=-9,D=C=N=0,w=b=_=S=T=E=A=0;for(let Q of Z)Q.t=Q.dur=0;c.clear(),h.clear(),d.clear()},stats(){return{solids:c.high,soft:h.high,birds:d.high,drawCalls:4}},dispose(){c.dispose(),h.dispose(),d.dispose(),m.dispose(),u.material.dispose(),u.removeFromParent(),o.dispose(),a.dispose(),l.dispose()}};return Vt}var R2={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Gn=R2,Gh=Hd,Qr=420,C2=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,P2=`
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
}`,to=(i,t,e,n,s)=>i+(t-i)*(1-Math.exp(-e/(t>i?n:s))),qi=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Og({scene:i,quality:t="high"}){let e=new Float32Array(Qr*12),n=new Float32Array(Qr*8),s=new Float32Array(Qr*12),r=new Uint16Array(Qr*6);for(let $=0;$<Qr;$++)r.set([$*4,$*4+1,$*4+2,$*4+2,$*4+1,$*4+3],$*6);let o=new _e,a=new Xe(e,3),l=new Xe(n,2),c=new Xe(s,3);for(let $ of[a,l,c])$.setUsage(ai);o.setAttribute("position",a),o.setAttribute("aUv",l),o.setAttribute("aP",c),o.setIndex(new Xe(r,1));let h=new Ne({vertexShader:C2,fragmentShader:P2,transparent:!0,depthWrite:!1,side:ve,uniforms:{uAlpha:{value:0},uLift:{value:Gn.lift},uDash:{value:Gn.dash},uDuty:{value:Gn.duty}}}),d=new me(o,h);d.frustumCulled=!1,d.renderOrder=12,d.visible=!1,d.name="guide";let f={x:0,y:18,z:0,on:!1};d.onBeforeRender=($,et,Z)=>{let tt=Z.matrixWorld.elements;f.x=tt[12],f.y=tt[13],f.z=tt[14],f.on=!0},i.add(d);let m=Rm(t==="low"?48:64),u=qd(),x=qd(),p=Fm(),g=72,v=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),w=new Float32Array(g),b=new Float32Array(g),_=0,S=0,T=0,E=0,A=0,P=0,R=0,F=0,I=!1,D=!1,C={analog:!1,cap:1,hold:1/0,wait:0},N=($,et,Z,tt)=>(C.analog=$,C.cap=et,C.hold=Z,C.wait=tt,C),U={x:0,z:0,tx:0,tz:1,on:!1},W={x:0,z:0,r:0,a0:0,on:!1},H=.06;function G($,et,Z){for(let tt=0;tt+1<$&&_<Qr;tt++){if(w[tt]<=.004&&w[tt+1]<=.004)continue;let mt=_*12,bt=_*8;for(let it=0;it<2;it++){let ut=tt+it,Tt=ut>0?ut-1:ut,wt=ut+1<$?ut+1:ut,Nt=v[wt]-v[Tt],Lt=M[wt]-M[Tt],Ot=Math.hypot(Nt,Lt)||1;Nt/=Ot,Lt/=Ot;let Vt=y[ut]*.5,Q=mt+it*6,yt=bt+it*4;if(f.on){let st=v[ut]-f.x,xt=M[ut]-f.z,ft=st*st+xt*xt,z=ft+f.y*f.y,Y=ft>1e-6?(-Lt*st+Nt*xt)**2/ft:0;Vt/=Math.max(.34,Math.sqrt(Y*(f.y*f.y/z)+1-Y))}e[Q]=v[ut]-Lt*Vt,e[Q+1]=H,e[Q+2]=M[ut]+Nt*Vt,e[Q+3]=v[ut]+Lt*Vt,e[Q+4]=H,e[Q+5]=M[ut]-Nt*Vt,n[yt]=-1,n[yt+1]=b[ut],n[yt+2]=1,n[yt+3]=b[ut],s[Q]=et,s[Q+1]=w[ut],s[Q+2]=Z,s[Q+3]=et,s[Q+4]=w[ut],s[Q+5]=Z}_++}}function V($,et,Z){let tt=$.edge,mt=$.landX-tt.nx*Z,bt=$.landZ-tt.nz*Z;return et.inside(mt+$.tx*5,bt+$.tz*5)?et.stateAt(mt+$.tx*4,bt+$.tz*4)===1||et.stateAt(mt+$.tx*11,bt+$.tz*11)===1:!1}function B({dt:$,sim:et,visible:Z}){let tt=et.sim||et,mt=tt.vehicle,bt=tt.implement,it=tt.assist,ut=it.state,Tt=tt._c,wt=tt.field,Nt=Math.min(.1,Math.max($,1/240)),Lt=ut.key,Ot=ut.turnIn,Vt=ut.kind==="orbit"&&ut.strength>.5,Q=Z&&it.mode!=="off"&&bt.unfolded&&bt.targetLower===1?qi(.6,2,mt.v):0;if(S=to(S,Q,Nt,.25,.18),S<.01&&Q===0){d.visible=!1,T=0,E=0,A=0,P=0,R=0,U.on=!1;return}if(Lt===0&&Ot===0&&Math.abs(mt.steer)<.05&&!Vt)if((F&3)===0){let at=bt.def.width*.5;I=$d(u,wt,mt,bt,1)&&V(u,wt,at),D=$d(x,wt,mt,bt,-1,u.edge.valid?u.edge:null)&&V(x,wt,at)}else u.early-=Nt,x.early-=Nt,u.dist=u.early*mt.v,x.dist=x.early*mt.v;else I=!1,D=!1;F++;let st=I!==D?I?u:x:null,xt=at=>at.early<Gn.cueFrom&&at.early>-.4,ft=I&&xt(u)||D&&xt(x),z=at=>at.early<=Gh.cueLead&&at.early>-.15;Ot===1?Wr(m,mt,bt,it._tiDir,N(!1,it._tiLam,Math.max(0,Nm(mt,bt,it._tiDir,it._tiLam,it._tiYaw)),0)):Ot===2?Wr(m,mt,bt,0,N(!1,1,0,0)):Lt!==0&&!Vt?Wr(m,mt,bt,Lt,N(!1,1,Gh.react,0)):st&&xt(st)?Wr(m,mt,bt,st.dir,N(!1,1,st.hold,Math.max(0,st.early))):Wr(m,mt,bt,Tt?Tt.steer:0,N(Tt?Tt.analog:!0,Tt?Tt.cap:1,1/0,0));let Y=ut.tracking&&Math.abs(ut.dev)<.35&&Lt===0&&Math.abs(mt.steer)<.04||Vt&&Math.abs(ut.dev)<.6,ot=Lt!==0||Ot!==0||Math.abs(mt.steer)>.05,nt=ft||ot&&!Vt?Gn.alpha:Y?Gn.calm:Gn.open;T=to(T,nt,Nt,.18,.45);let rt=0,Rt=I&&xt(u)&&(!D||u.early<=x.early)?u:D&&xt(x)?x:null;Rt?(U.x=Rt.landX,U.z=Rt.landZ,U.tx=Rt.tx,U.tz=Rt.tz,U.on=!0,z(Rt)&&(rt=1)):U.on&&(Ot!==0||Lt!==0&&E>.3)?rt=1:U.on&&E<.03&&(U.on=!1),E=to(E,rt,Nt,.05,.4),A=to(A,U.on&&(Rt||E>.03)?1:0,Nt,.2,.3);let At=!Vt&&km(p,wt,mt,bt)&&p.early<Gn.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;At&&(W.x=p.x,W.z=p.z,W.r=p.r,W.a0=Math.atan2(bt.z-p.z,bt.x-p.x),W.on=!0),P=to(P,At?1:0,Nt,.2,.35),R=to(R,At&&ut.ring===p.pole?1:0,Nt,.06,.35),P<.02&&(W.on=!1),_=0;let Ct=-Math.sin(bt.yaw),O=-Math.cos(bt.yaw),L=m.n,K=m.s[L-1]||1;for(let at=0;at<2&&T>.01;at++){let dt=at?m.rx:m.lx,Mt=at?m.rz:m.lz,St=0,ct=0;for(let lt=0;lt<L&&St<g;lt++){let Et=m.s[lt],Ut=lt?Math.hypot(dt[lt]-dt[lt-1],Mt[lt]-Mt[lt-1]):Gh.step;ct+=lt?Ut:0;let q=(dt[lt]-bt.x)*Ct+(Mt[lt]-bt.z)*O<-.05;v[St]=dt[lt],M[St]=Mt[lt],b[St]=ct,y[St]=Gn.width+(Gn.widthFar-Gn.width)*(Et/K),w[St]=q?0:T*qi(.6,2.2,Et)*(1-qi(K*.6,K,Et))*qi(.35,.8,Ut/Gh.step),St++}G(St,0,1)}for(let at=0;at<2;at++){let dt=at?x:u;if(!(at?D:I)||!xt(dt)||dt.dist<.3)continue;let Mt=S*qi(Gn.cueFrom,Gn.cueFrom-.8,dt.early),St=Math.cos(mt.yaw),ct=-Math.sin(mt.yaw),lt=1.7;v[0]=dt.markX-St*lt,M[0]=dt.markZ-ct*lt,v[1]=dt.markX+St*lt,M[1]=dt.markZ+ct*lt,y[0]=y[1]=.6,w[0]=w[1]=Mt,b[0]=0,b[1]=2*lt,G(2,z(dt)?1:0,0)}if(U.on&&A>.01){for(let Mt=0;Mt<7;Mt++){let St=Mt/6,ct=-1.5+St*15;v[Mt]=U.x+U.tx*ct,M[Mt]=U.z+U.tz*ct,b[Mt]=ct,y[Mt]=.9-.35*St,w[Mt]=S*A*(.4+.6*E)*qi(0,.12,St)*(1-qi(.45,1,St))}G(7,E,0)}if(W.on&&P>.01){for(let Mt=0;Mt<21;Mt++){let St=Mt/20,ct=W.a0+(St-.5)*2.5;v[Mt]=W.x+Math.cos(ct)*W.r,M[Mt]=W.z+Math.sin(ct)*W.r,b[Mt]=St*2.5*W.r,y[Mt]=.6,w[Mt]=S*P*(.4+.6*R)*qi(0,.25,St)*(1-qi(.75,1,St))}G(21,R,0)}o.setDrawRange(0,_*6),a.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=S,d.visible=_>0}return{update:B,reset(){S=0,T=0,E=0,A=0,P=0,R=0,U.on=!1,W.on=!1,I=D=!1,d.visible=!1},dispose(){i.remove(d),o.dispose(),h.dispose()},get debug(){return{show:S,track:T,gold:E,landA:A,ringA:P,ringGold:R,quads:_,okR:I,okL:D,earlyR:u.early,earlyL:x.early}}}}var Bg=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;\r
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
`;function _t(i,t,...e){let n=document.createElement(i);for(let s in t){let r=t[s];r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&n.append(s);return n}function Be(i,t){i._t!==t&&(i._t=t,i.textContent=t)}function hn(i,t,e){let n=i._c??={};e=!!e,n[t]!==e&&(n[t]=e,i.classList.toggle(t,e))}function Hg(i,t,e){let n=i._v??={};n[t]!==e&&(n[t]=e,i.style.setProperty(t,e))}var If=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Lf=i=>{let t=parseInt(i.slice(1),16);return .2126*If((t>>16)/255)+.7152*If((t>>8&255)/255)+.0722*If((t&255)/255)};function Wh(i){let t=Lf(i);return(Lf("#f6ead0")+.05)/(t+.05)>(t+.05)/(Lf("#211610")+.05)?"#f6ead0":"#211610"}var eo={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin.ui."+i,JSON.stringify(t))}catch{}}},ui=(i,t,e)=>i<t?t:i>e?e:i;function Da(i,t,...e){let n=_t("div",{class:"bar","aria-hidden":"true"},_t("i",{class:"wing l"}),_t("i",{class:"mid"}),_t("i",{class:"wing r"}));return _t("section",{class:`shelf ${i}`,"aria-label":t},n,_t("div",{class:"soil","data-scroll":!0},...e))}function Df(i,t,e,n="btn"){let s=0,r=_t("button",{type:"button",class:n},i),o=()=>{clearTimeout(s),s=0,r.textContent=i,r.classList.remove("armed")};return r.addEventListener("click",()=>{s?(o(),e()):(r.textContent=t,r.classList.add("armed"),s=setTimeout(o,3500))}),r.addEventListener("blur",()=>s&&o()),r.disarm=o,r}function Xh(i,t,e){let n=_t("div",{class:"seg",role:"radiogroup","aria-label":i}),s=t.map(([o,a])=>{let l=_t("button",{type:"button",role:"radio","data-v":o,onclick:()=>{r(o),e(o)}},a);return n.append(l),l});function r(o){for(let a of s){let l=a.dataset.v===String(o);a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}}return Nf(n),{el:_t("div",{class:"setting"},_t("span",{class:"setting-name"},i),n),set:r}}function Nf(i){i.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...i.querySelectorAll("[role=radio]")],s=n.indexOf(document.activeElement);if(s<0)return;let r=n[(s+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var nr='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',$t=i=>Math.round(i*100)/100,L2=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function Gg(){let i=16,t="",e="";L2.forEach(([s,...r],o)=>{let a=`transform="translate(${i} 10)"`;t+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,o===6&&(t+=`<circle cx="${i}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${i}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),i+=s+26});let n=i-26+16;return`<svg ${nr} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function Wg(i,t){let e={orbit:s=>`M${22+s} 22A${s} ${s} 0 1 1 ${22+s-.01} 21.9`,corner:s=>`M${44-s*2} 42V${44-s*2}H42`,line:s=>`M${s*2-1} 42V2`}[i]??(s=>`M2 ${s*2-1}H42`),n=i==="orbit"?[6,12,18]:i==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${nr} viewBox="0 0 44 44" fill="none">${n.map(s=>`<path d="${e(s)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((s,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(s)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Ff(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,o),s=Math.max(s,o);return{minX:t,minZ:e,maxX:n,maxZ:s,w:n-t,h:s-e}}function Xg(i){let t=0,e=i.polygon;return e.forEach(([n,s],r)=>{let[o,a]=e[(r+1)%e.length];t+=n*a-o*s}),Math.abs(t)/2/1e4}function qg(i){let t=Ff(i),e=46/Math.max(t.w,t.h),n=a=>$t(32+(a-t.minX-t.w/2)*e),s=a=>$t(27+(a-t.minZ-t.h/2)*e),r=i.polygon.map(([a,l])=>`${n(a)},${s(l)}`).join(" "),o=i.obstacles.map(a=>`<circle cx="${n(a.x)}" cy="${s(a.z)}" r="${Math.max(1.9,$t(a.keepR*e))}" fill="${a.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${nr} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${o}</svg>`}function $g(i){let n=i.length*7,s=i.colors,r=i.mass/25500,o=i.articulated?6.6:i.drive==="tracks"?6:5.4+r*2.4,a=32-n/2,l=a+o*.95,c=i.wheelbase*7,h=l+c,d=i.articulated?o:o*.72,f=46-o*1.15,m=6+r*3.4,u=10+r*3,x=10+r*2,p=a+n,g=i.articulated?l+c*.42:l-u*.32,v=(w,b)=>`<circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b*.46)}" fill="${s.rim}"/>`,M=`<path d="M${$t(l-4)} 46H${$t(h+4)}Q${$t(h+8)} 46 ${$t(h+6)} 41L${$t(h+2)} 37L${$t(l+1)} 33Q${$t(l-5)} 32 ${$t(l-7)} 40Q${$t(l-8)} 46 ${$t(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(l)}" cy="${46-7.5}" r="3.6" fill="${s.rim}"/><circle cx="${$t(h+2)}" cy="${46-4.5}" r="2.6" fill="${s.rim}"/>`,y=i.articulated?`<path d="M${$t(a+1)} ${$t(f+1)}h${$t(c*.55)}v4h${$t(-c*.55)}z" fill="${s.dark}"/><path d="M${$t(g)} ${$t(f+4)}V${$t(f-m)}H${$t(p-2)}q2 0 2 3V${$t(f+4)}z" fill="${s.body}"/>`:`<path d="M${$t(l-o*.9)} ${$t(f+4)}q1-6 6-6H${$t(g+u)}V${$t(f-m+1)}L${$t(p-3)} ${$t(f-m+2.5)}q3 0 3 4V${$t(f+4)}z" fill="${s.body}"/>`;return`<svg ${nr} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${$t(g)} ${$t(f-1)}V${$t(f-m-x+2)}H${$t(g+u-1.5)}L${$t(g+u+1)} ${$t(f-1)}Z" fill="${s.cab}" stroke="${s.body}" stroke-width="1.3"/><path d="M${$t(g-1.4)} ${$t(f-m-x+1.2)}h${$t(u+1.6)}" stroke="${s.body}" stroke-width="2.4"/>
    <path d="M${$t(g+u+3)} ${$t(f-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${$t(g+u+1.5)} ${$t(f-m*.35)}H${$t(p-1)}" stroke="${s.accent}" stroke-width="1.3"/>
    ${i.drive==="tracks"?M:v(l,o)+v(h,d)}</svg>`}function Vg(i,t,e,n,s){let r=i.furrow.spacing,o=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),a=(e-t)/o,l="";for(let c=0;c<o;c++){let h=$t((t+(c+.5)*a)*n);if(i.kind==="disc")l+=`<ellipse cx="${h}" cy="${s+5}" rx="1" ry="4"/>`;else if(i.kind==="plow"){let d=Math.min(5,a*n*.72);l+=`<path d="M${$t(h-d/2)} ${s}l${$t(d*.3)} 8.5h${$t(d)}l${$t(-d*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${s}v${i.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${i.kind==="cultivator"||i.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function kf(i,t,e,n){let s=t.a*e,r=(t.b-t.a)*e,o=i.sections.filter(h=>h.parent===t.id).map(h=>kf(i,h,e,n)).join(""),a=`<rect x="${$t(s)}" y="-3" width="${$t(r)}" height="5.4" rx="1" fill="${i.color}" stroke="#211610" stroke-width=".6"/><path d="M${$t(s+1)} -.3h${$t(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=i.kind==="tiller"?`<rect x="${$t(s+.6)}" y="6.6" width="${$t(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=i.reversible?`<g transform="scale(1 -1)">${Vg(i,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${$t(t.hinge*e)}"`:""}>${Vg(i,t.a,t.b,e,2.4)}${c}${a}${l}${t.hinge!=null?`<circle cx="${$t(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${o}</g>`}var Yg=i=>i.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function Zg(i){let t=2.4166666666666665;return`<svg ${nr} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${$t(32-i.width/2*t)} 41v4M${$t(32+i.width/2*t)} 41v4M${$t(32-i.width/2*t)} 43H${$t(32+i.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${Yg(i).map(e=>kf(i,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${i.color}" stroke-width="1.6"/></g></svg>`}function Kg(i,t=188,e=74){let n=Math.max(i.width,10),s=(t-12)/n,r=e-12,o=document.createElement("div");o.className="rig",o.innerHTML=`<svg ${nr} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,u)=>`<path d="M${u*5+3} ${r+9}v${-7-u*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${$t(t/2-i.width/2*s)}" y="${r-3}" width="${$t(i.width*s)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${Yg(i).map(m=>kf(i,m,s)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${i.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let a=o.querySelector(".rig-frame"),l=o.querySelector(".rig-soil"),c=[...o.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(i.sections.map(m=>[m.id,m])),d="",f="";return{el:o,update(m){let u=m.lower??0,x=r-25+u*17,p=i.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${$t(x)})${p?` rotate(${Math.round(p)})`:""}`;g!==d&&(d=g,a.setAttribute("transform",g));let v=m.working?"1":"0";v!==f&&(f=v,l.style.opacity=v);for(let M of c){let y=m.wings?.[M.id];if(!y)continue;let w=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(w*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function Jg(i,t){let e=t?i.color:"#8a6b4c",n=Wh(e),s="";for(let r=0;r<20;r++){let o=r/20*360;s+=`<path transform="rotate(${o} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${nr} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${i.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${s}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var _s=(i,t)=>i.find(e=>e.id===t)??i[0],no=(i,t,e,n)=>_t("div",{class:"spec"},_t("dt",{},i),_t("dd",{},_t("span",{class:"meter",style:`--f:${ui(e,.03,1).toFixed(3)}`},n?_t("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),_t("b",{},t))),D2={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Uf=i=>i.wheelbase/Math.tan(i.maxSteer)*(i.articulated?.8:1);function jg(i,t){let e={fieldId:_s(i.fields,i.choice?.fieldId).id,tractorId:_s(i.tractors,i.choice?.tractorId).id,implementId:_s(i.implements,i.choice?.implementId).id},n=0,s=[],r=Math.max(...i.tractors.map(v=>v.power)),o=Math.max(...i.tractors.map(v=>v.mass)),a=Math.max(...i.implements.map(v=>v.width)),l=Math.max(...i.tractors.map(Uf));function c(v,M,y,w,b){let _=_t("div",{class:"tiles",role:"radiogroup","aria-label":v}),S=_t("h2"),T=_t("div",{class:"more"});for(let R of y)_.append(_t("button",{type:"button",role:"radio",class:"tile","data-id":R.id,"aria-label":`${R.name}. ${R.blurb}`,html:w(R),onclick:()=>P(R.id)}));Nf(_);let E=_t("div",{class:"group"},_t("div",{class:"group-head"},_t("span",{class:"kind"},v),S),_,T),A={el:E,sync(){let R=_s(y,e[M]);Be(S,R.name);for(let F of _.children){let I=F.dataset.id===R.id;F.setAttribute("aria-checked",I),F.tabIndex=I?0:-1}T.replaceChildren(...[_t("p",{class:"blurb"},R.blurb),M==="fieldId"?null:_t("p",{class:"blurb short"},u()),b(R)].filter(Boolean)),T.classList.toggle("weak",M!=="fieldId"&&!!u())}};function P(R){for(let F of s)F.el.classList.toggle("open",F===A);e[M]!==R&&(e[M]=R,x(),clearTimeout(n),n=setTimeout(()=>i.preview?.({...e}),260))}return s.push(A),E}let h=_t("p",{class:"warn",role:"status"}),d=_t("button",{type:"button",class:"btn go",onclick:f},"Start");function f(){clearTimeout(n),i.start({...e})}let m=()=>({t:_s(i.tractors,e.tractorId),i:_s(i.implements,e.implementId),f:_s(i.fields,e.fieldId)});function u(){let{t:v,i:M}=m();return v.power<M.minPower?`${v.name} makes ${v.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let v of s)v.sync();t(m().i),Be(h,u())}let p=Da("garage","Choose your field and machine",c("Field","fieldId",i.fields,qg,v=>{let M={};for(let y of v.obstacles)M[y.type]=(M[y.type]??0)+1;return _t("dl",{class:"facts"},_t("div",{},_t("dt",{},"Area"),_t("dd",{},`${Xg(v).toFixed(1)} ha`)),_t("div",{},_t("dt",{},"Obstacles"),_t("dd",{},Object.entries(M).map(([y,w])=>`${w} ${D2[y]?.[w>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",i.tractors,$g,v=>_t("dl",{},no("Power",`${v.power} kW`,v.power/r,_s(i.implements,e.implementId).minPower/r),no("Agility",`${Uf(v).toFixed(1)} m turn`,1.25-Uf(v)/l),no("Weight",`${(v.mass/1e3).toFixed(1)} t`,v.mass/o))),c("Implement","implementId",i.implements,Zg,v=>_t("dl",{},no("Width",`${v.width} m`,v.width/a),no("Pull",`${v.minPower} kW`,v.minPower/r),no("Depth",`${Math.round(v.furrow.depth*100)} cm`,v.furrow.depth/.26))),_t("div",{class:"launch"},d,h));s[2].el.classList.add("open");let g=_t("div",{class:"screen title"},_t("h1",{class:"mark","aria-label":"Fauramin",html:Gg()}),p);return g.addEventListener("keydown",v=>{v.code==="Enter"&&!v.repeat&&v.target.getAttribute("role")==="radio"&&(v.preventDefault(),f())}),x(),{el:g,first:d,sync(){Object.assign(e,Object.fromEntries(Object.entries(i.choice??{}).filter(([v,M])=>M&&v in e))),x()},get choice(){return{...e}},selected:m,stop(){clearTimeout(n)}}}var N2=[221,170,84],F2=[196,143,66],zf=[48,33,25],Of=[104,146,66],io=class{constructor(t,e,n){this.def=t;let s=this.b=Ff(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/s.w,n/s.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(s.w*this.k),this.cssH=Math.round(s.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let o=this.pad*r;this.top=this._cv(this.W+2*o,this.H+2*o,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,s){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-s}px;top:${-s}px;width:${this.cssW+2*s}px;height:${this.cssH+2*s}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,s=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/s)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/s)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,s,r){let o=t.state,a=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],d=Math.max(h+1,this.cz[c+1]);for(let f=e;f<s;f++){let m=this.cx[f],u=Math.max(m+1,this.cx[f+1]),x=0,p=0,g=0,v=0;for(let T=h;T<d&&T<t.nz;T++)for(let E=m;E<u&&E<a;E++){let A=o[T*a+E];x++,A===0?p++:A===2||A===4?g++:(A===3||A===5)&&v++}let M=(c*this.W+f)*4;if(!x||p===x){l[M+3]=0;continue}let y=x-p,w=g/y,b=v/y,_=1-w-b,S=(f+c)%Math.round(5*this.dpr)<this.dpr?F2:N2;l[M]=S[0]*_+zf[0]*w+Of[0]*b,l[M+1]=S[1]*_+zf[1]*w+Of[1]*b,l[M+2]=S[2]*_+zf[2]*w+Of[2]*b,l[M+3]=255*y/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:s,S:r}=this,o=n+2,a=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(a,e.x)-o-s.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(a,e.x)+o-s.minX)*r)),d=Math.max(0,Math.floor((Math.min(l,e.z)-o-s.minZ)*r)),f=Math.min(this.H,Math.ceil((Math.max(l,e.z)+o-s.minZ)*r));e.working&&h>c&&f>d&&(this._scan(t,c,d,h,f),this.g.putImageData(this.img,0,0,c,d,h-c,f-d));let m=Math.max(2,Math.ceil(this.H/60)),u=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,u),this.g.putImageData(this.img,0,0,0,this.row,this.W,u-this.row),this.row=u>=this.H?0:u}passes(t,e){let n=this.g,s=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,o=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let a=[[o,"#8a6a4c"],[o-1.6*this.dpr,"#2d1f17"],[o*.62,"#5d4635"],[o*.62-1.4*this.dpr,"#2d1f17"],[o*.22,"#5d4635"],[o*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of a){n.beginPath();let d=!1;for(let f=l;f<=Math.min(l+6,t.length-1);f++){let m=t[f];if(!m){d=!1;continue}d?n.lineTo(s(m),r(m)):n.moveTo(s(m),r(m)),d=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,s){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let o=this.t,a=this.dpr,l=this.pad*a,c=d=>l+(d-this.b.minX)*this.S,h=d=>l+(d-this.b.minZ)*this.S;o.clearRect(0,0,this.top.width,this.top.height),o.lineJoin="round",o.beginPath(),this.def.polygon.forEach(([d,f],m)=>m?o.lineTo(c(d),h(f)):o.moveTo(c(d),h(f))),o.closePath(),o.strokeStyle="#211610",o.lineWidth=5*a,o.stroke(),o.strokeStyle="#f6ead0",o.lineWidth=2*a,o.stroke();for(let d of this.def.obstacles)o.beginPath(),o.arc(c(d.x),h(d.z),2.1*a,0,7),o.fillStyle="#f6ead0",o.fill(),o.lineWidth=a,o.strokeStyle="#211610",o.stroke();if(e)for(let d=0;d<Math.min(6,e.length);d++){let f=e[d],m=Math.max(4,Math.sqrt(f.area??4)*this.k*.7)+n*3.5;o.beginPath(),o.arc(c(f.x),h(f.z),m*a,0,7),o.strokeStyle="#211610",o.lineWidth=4*a,o.stroke(),o.strokeStyle="#ffd166",o.lineWidth=2*a,o.stroke()}t&&(o.save(),o.translate(c(t.x),h(t.z)),o.rotate(-t.yaw),o.scale(a,a),o.beginPath(),o.moveTo(0,-8),o.lineTo(5.4,5.5),o.lineTo(0,2.6),o.lineTo(-5.4,5.5),o.closePath(),o.fillStyle=s,o.strokeStyle="#f6ead0",o.lineWidth=3.4,o.stroke(),o.lineWidth=1.2,o.fill(),o.restore())}};var Na=92,k2=i=>{let t=ui(Math.abs(i)-3,0,Na)/Na;return Math.sign(i)*(.42*t+.58*t*t)};function Qg(i){let t=i.touch,n=_t("div",{class:"t-wheel",html:'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>'}),s=_t("div",{class:"t-zone","aria-hidden":"true"},n),r=null,o=0,a=A=>{t.steer=A,n.firstChild.style.transform=`rotate(${(A*110).toFixed(1)}deg)`};s.addEventListener("pointerdown",A=>{r===null&&(r=A.pointerId,o=A.clientX,s.setPointerCapture(r),n.classList.add("on"),A.preventDefault())}),s.addEventListener("pointermove",A=>{if(A.pointerId!==r)return;let P=A.clientX-o;Math.abs(P)>Na+3&&(o=A.clientX-Math.sign(P)*(Na+3),P=Math.sign(P)*(Na+3)),a(k2(P))});let l=A=>{A&&A.pointerId!==r||(r=null,a(0),n.classList.remove("on"))};for(let A of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(A,l);let c=_t("i"),h=_t("b"),d=_t("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},h,c,_t("span",{},"Throttle")),f=null,m=0,u=0,x=0;function p(A){x=A<.06?0:A>.94?1:A,g||(t.throttle=x),d.style.setProperty("--v",x.toFixed(3)),d.setAttribute("aria-valuenow",Math.round(x*100))}d.addEventListener("pointerdown",A=>{if(f!==null)return;f=A.pointerId,d.setPointerCapture(f),A.preventDefault();let P=d.getBoundingClientRect(),R=ui(1-(A.clientY-P.top-24)/(P.height-48),0,1);Math.abs(R-x)>.2&&p(R),m=A.clientY,u=x}),d.addEventListener("pointermove",A=>{A.pointerId===f&&p(ui(u-(A.clientY-m)/(d.clientHeight-48),0,1))});for(let A of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(A,P=>{P.pointerId===f&&(f=null)});let g=!1;function v(A,P,R){let F=null;A.addEventListener("pointerdown",D=>{F===null&&(F=D.pointerId,A.setPointerCapture(F),A.classList.add("on"),P(),D.preventDefault())});let I=D=>{D.pointerId===F&&(F=null,A.classList.remove("on"),R())};for(let D of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(D,I);return()=>{F=null,A.classList.remove("on")}}let M=_t("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},_t("span",{},"Brake")),y=_t("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},_t("span",{},"Time",_t("br"),"lapse")),w=_t("button",{class:"t-btn t-lower",type:"button"},_t("span",{},"Lower")),b=_t("button",{class:"t-btn t-fold",type:"button"},_t("span",{},"Unfold")),_=v(M,()=>{g=!0,p(0),t.throttle=-1},()=>{g=!1,t.throttle=0}),S=v(y,()=>{t.boost=!0},()=>{t.boost=!1});for(let[A,P]of[[w,"lower"],[b,"fold"]])A.addEventListener("click",()=>{i.fire(P),navigator.vibrate?.(12)});function T(){r!==null&&(r=null,n.classList.remove("on")),g=!1,f=null,_(),S(),a(0),p(0),t.boost=!1}return i.on("touchrelease",T),{el:_t("div",{class:"touch"},s,b,_t("div",{class:"t-right"},_t("div",{class:"t-acts"},y,w),_t("div",{class:"t-pedals"},d,M))),reset:T,update(A){let P=A.targetUnfold??1,R=A.targetLower??A.lower>.5;Be(w.firstChild,R?"Lift":"Lower"),Be(b.firstChild,P?"Fold":"Unfold"),b.hidden=!A.def?.sections?.some(F=>F.hinge!=null),w.classList.toggle("ready",!!P&&!R),b.classList.toggle("ready",!P)}}}var qh=i=>i===5||i===10||i===25||i>=50&&i%50===0,ir=i=>(i.turns??1)>=.97&&i.label!=="ARC",$h=i=>i>=.92?3:i>=.75?2:i>=.5?1:0,tx=i=>(1-i)*Xr.lineTol;var ex={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},nx={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},U2={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function ix(i){let t=i.input,e=_t("b",{class:"pct"},"0"),n=_t("span",{class:"left-note"}),s=_t("div",{class:"map-slot"}),r=_t("div",{class:"streak"},_t("span"),_t("b")),o=_t("div",{class:"plan"},_t("div",{class:"progress",role:"img","aria-label":"Field progress"},e,_t("span",{class:"unit"},"%"),_t("span",{class:"tilled"},"tilled")),s,n,r),a=Array.from({length:21},(st,xt)=>{let ft=10+xt*10,z=xt%5===0;return`<path d="M${ft} 6v${xt===10?0:z?13:7}"/>`}).join(""),l=_t("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${a}</g></svg><i class="needle"></i>`}),c=_t("div",{class:"gauge-read"}),h=_t("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function d(st){C=G+.8,D=Math.max(D,C),hn(h,"best",st===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let f=_t("div",{class:"say",role:"status","aria-live":"polite"}),m=_t("div",{class:"prompt"}),u=_t("div",{class:"centre"},l,_t("div",{class:"slot"},f,m)),x=_t("b",{class:"num"},"0"),p=_t("span",{class:"lapse","aria-hidden":"true"}),g=_t("div",{class:"rig-slot"}),v=_t("span",{class:"rig-state"}),M=_t("span",{class:"lamp"},"Cruise"),y=_t("span",{class:"lamp on"}),w=_t("div",{class:"dash"},_t("div",{class:"dash-rig"},g,v),_t("div",{class:"dash-row"},_t("span",{class:"speed"},x,_t("small",{},"km/h")),p),_t("div",{class:"dash-row lamps"},y,M)),b=_t("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),i.pause?i.pause():t?.fire("pause")}}),_=t?.touch?Qg(t):null,S=_t("div",{class:"screen hud"},o,u,w,b,_?.el),T=null,E=null,A=null,P=null,R=0,F=0,I=0,D=0,C=0,N=0,U=!1,W=eo.get("longest",0),H=eo.get("longest",0),G=0,V=performance.now(),B=null,$="",et=null,Z=eo.get("learnt",{}),tt=null,mt=0,bt=0,it=0,ut=0,Tt=0;function wt(st){let xt=innerWidth<700||innerHeight<520;st.field&&(A!==(st.field.def??st.fieldDef)||xt!==et)&&(A=st.field.def??st.fieldDef,T=A?new io(A,xt?96:150,innerHeight<520?150:xt?128:196):null,s.replaceChildren(...T?[T.el]:[])),(P!==st.implement.def||xt!==et)&&(P=st.implement.def,E=P?Kg(P,xt?132:188,xt?60:74):null,g.replaceChildren(...E?[E.el]:[])),et=xt}function Nt(st,xt="",{rank:ft=1,glyph:z=null,lit:Y=3,ms:ot=1700,perfect:nt=!1,small:rt=!1}={}){R>G&&ft<I&&G-F<.9||(I=ft,F=G,R=G+ot/1e3,f.replaceChildren(_t("div",{class:`decal${nt?" perfect":""}${rt?" small":""}`},z?_t("span",{class:"glyph",html:Wg(z,Y)}):null,_t("span",{class:"words"},_t("strong",{},st),xt?_t("span",{class:"sub"},xt):null))),hn(S,"talking",!0))}let Lt=()=>{let st=Ot?.multiplier;return st>1.01?`${+st.toFixed(1)}\xD7 streak`:""},Ot=null;function Vt(st,xt,ft){let z=st.implement,Y=z.targetUnfold??1,ot=xt>4,nt=z.def?.sections?.some(Ct=>Ct.hinge!=null);Y&&nt&&Q("unfold"),(z.working||z.targetLower)&&Q("lower"),ot&&(it+=ft),it>1.5&&Q("drive"),z.working&&ot&&(bt+=ft),Math.abs(st.vehicle.steer??0)>.08&&ot&&(ut+=ft),ut>1&&Q("steer"),t?.sample&&$!==""&&(Tt+=ft),Tt>1&&Q("lapse");let Rt=nt&&Object.values(z.wings??{}).some(Ct=>Ct.t>.002&&Ct.t<.998)?null:!Y&&nt?Z.unfold&&G<20?null:"unfold":z.targetLower??z.working?Z.drive?!Z.steer&&bt>3?"steer":!Z.lapse&&bt>7?"lapse":null:"drive":Z.lower?null:"lower",At=Rt&&`${Rt}/${t?.device??"keyboard"}`;At!==tt&&(tt=At,mt=G,yt(Rt)),hn(m,"on",!!Rt&&G-mt>.35&&R<=G)}function Q(st){Z[st]||(Z[st]=1,eo.set("learnt",Z))}function yt(st){if(!st)return;let xt=t?.device??"keyboard",ft=U2[xt]?.[st],z=ft?ft.split(" ").map(nt=>_t("kbd",{},nt)):[],Y=P?.name??"implement",ot={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${Y}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[ft==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"]}[st];m.replaceChildren(...z.length?[ot[0],...z,ot[1]]:[ot[2]])}return{el:S,first:null,reset(){T=null,A=null,R=0,f.replaceChildren(),hn(S,"talking",!1),bt=it=ut=Tt=0,tt=null,B=null,G=0,D=C=0,H=W,h.classList.remove("pop"),_?.reset()},releaseTouch(){_?.reset()},frame(st){let xt=performance.now(),ft=Math.min(.25,(xt-V)/1e3);V=xt,G+=ft;let{sim:z}=st;if(!z)return;wt(z);let Y=z.implement,ot=z.vehicle,nt=z.field.progress??0;Ot=z.score?.stats,Be(e,z.finished||nt>=.99995?"100":nt>.99?(Math.floor(nt*1e3)/10).toFixed(1):String(Math.floor(nt*100)));let rt=nt>.9&&nt<1&&!z.finished?z.field.remainingPatches?.():null;T?.update(z.field,Y,(Y.def?.width??8)/2),T?.markers(ot,rt,.5+.5*Math.sin(G*4),P?.color??"#c81e5a"),Be(n,rt?.length?`${rt.length} ${rt.length===1?"patch":"patches"} left`:"");let Rt=Ot?.streak??0;hn(r,"on",Rt>=2),Rt>=2&&(Be(r.firstChild,`${Rt} in a row`),Be(r.lastChild,`${+(Ot.multiplier??1).toFixed(1)}\xD7`)),E?.update(Y);let At=Y.wings?Object.values(Y.wings):[],Ct=At.some(dt=>dt.t>.002&&dt.t<.998),O=Y.targetUnfold??1;Be(v,Ct?O?"Unfolding":"Folding":!O&&At.length?"Folded":Y.working?"Working":Y.targetLower?"Lowered":"Raised"),hn(v,"live",Y.working),Be(x,String(Math.round(st.speedKmh??0)));let L=st.timeScale??1,K=L>1.06?`${L.toFixed(1)}\xD7`:"";$=K,hn(p,"on",!!K),K&&Be(p,K),hn(S,"boosting",L>1.5),Be(y,nx[st.assist]??"Assist off"),hn(y,"on",st.assist!=="off"),hn(M,"on",st.cruise),B!==null&&B!==st.assist&&Nt(nx[st.assist]??"","",{rank:1,ms:1100,small:!0}),B=st.assist;let at=z.assist?.state;if(at?.tracking&&Y.working&&Math.abs(at.dev)<.9){N=D>G?N+(at.dev-N)*(1-Math.exp(-ft/.07)):at.dev,D=Math.max(D,G+.5);let dt=Math.round(Math.abs(N)*100);U=dt<=(U?4:3),Hg(l,"--x",`${Math.round(ui(at.side==="L"?-N:N,-.5,.5)*400)/2}px`),Be(c,U?"Spot on":`${dt} cm ${N>0?"overlap":"gap"}`),hn(l,"perfect",U)}hn(l,"on",D>G),R&&R<=G&&(R=0,I=0,hn(S,"talking",!1)),Vt(z,st.speedKmh??0,ft),_&&_.update(Y)},event(st){let xt=ui(st.quality??0,0,1),ft=$h(xt),z=ft===3&&(st.type==="corner"||st.type==="orbit"&&ir(st));if(st.type==="line"){let Y=st.streak??Ot?.streak??0,ot=H>=5&&Y===H+1;(ot||qh(Y))&&(z=!0,Nt(ot?"Your longest streak":`${Y} good lines`,`Last one ${Math.round(tx(xt)*100)} cm off, ${Lt()}`,{rank:2,glyph:"line",lit:ft,perfect:ft===3})),Y<2&&(H=W),Y>W&&eo.set("longest",W=Y),ft>=2&&d(ft)}else st.type==="corner"?ft===3?Nt("Square corner",Lt(),{rank:3,glyph:"corner",perfect:!0}):Nt(ft===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:ft,small:!0,ms:1300}):st.type==="orbit"?ir(st)?ft===3?Nt("Perfect orbit",Lt(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):Nt(ft===2?"Clean orbit":ft===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:ft,small:!0,ms:1500}):ft>=2&&d(ft):st.type==="bump"&&(st.speed??1)>.6?Nt("Mind the pole","",{rank:1,ms:1200,small:!0}):st.type==="milestone"&&ex[st.pct]?Nt(ex[st.pct],"",{rank:2,ms:1800}):st.type==="complete"&&Nt("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(z||st.type==="wing-down"||st.type==="lower")&&navigator.vibrate?.(z?[10,40,18]:14)}}}var z2=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],O2=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],B2=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]];function rx(i){let t=_t("button",{type:"button",class:"btn go",onclick:()=>i.resume()},"Resume"),e=Df("Restart field","Lose this field?",()=>i.restart()),n=Df("Change machine","Leave this field?",()=>i.menu()),s=Xh("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],h=>i.setAssist(h)),r=Xh("Graphics",[["low","Fast"],["high","Fine"]],h=>{i.setQuality(h),Be(a,"Graphics change when you next start a field.")}),o=Xh("Sound",[["on","On"],["off","Off"]],h=>i.setMuted(h==="off")),a=_t("p",{class:"note",role:"status"}),l=_t("dl",{class:"keys"});return{el:_t("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},Da("three","Paused",_t("div",{class:"col acts"},_t("h1",{},"Paused"),t,e,n),_t("div",{class:"col settings"},s.el,r.el,o.el,a),_t("div",{class:"col"},_t("h2",{class:"kind"},"Controls"),l))),first:t,sync(h){e.disarm(),n.disarm(),s.set(h?.assist??i.assist??"soft"),r.set(i.quality??"high"),this.sound(i.muted),Be(a,"");let d=i.input?.device,f=d==="touch"?B2:d==="gamepad"?O2:z2;l.replaceChildren(...f.map(([m,u])=>_t("div",{},_t("dt",{},d==="touch"?m:m.split(" ").map(x=>_t("kbd",{},x))),_t("dd",{},u))))},sound(h){o.set(h?"off":"on")}}}var sx=i=>Array.isArray(i)?i.length:typeof i=="object"&&i?i.count??i.n??0:i??0,Zh=i=>i==null||!Number.isFinite(i)?null:ui(i>1.5?i/100:i,0,1),Yh=i=>i==null?"n/a":`${Math.round(i*100)}%`,H2=i=>{i=Math.max(0,Math.round(i||0));let t=Math.floor(i/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`:`${t}:${String(i%60).padStart(2,"0")}`};function V2(i,t){let e=Zh(i.lineAccuracy)??.8,n=Zh(i.efficiency)??.8,s=[...t.orbits,...t.corners].sort((a,l)=>l-a).slice(0,8),r=s.length?s.reduce((a,l)=>a+l,0)/s.length:e,o=.45*e+.35*n+.2*r;return{score:o,place:o>=.9?1:o>=.8?2:o>=.66?3:0}}function ox(i){let t=_t("h1"),e=_t("p",{class:"blurb"}),n=_t("div",{class:"rosette"}),s=_t("dl",{class:"stats"}),r=_t("div",{class:"plot"}),o=_t("button",{type:"button",class:"btn go"}),a=_t("button",{type:"button",class:"btn",onclick:()=>i.restart()},"Till again"),l=_t("button",{type:"button",class:"btn",onclick:()=>i.replay()},"Watch timelapse"),c=_t("button",{type:"button",class:"btn quiet",onclick:()=>i.menu()},"Change machine"),h=null;return o.addEventListener("click",()=>i.start({fieldId:h})),{el:_t("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},Da("finish","Field finished",r,_t("div",{class:"col award"},n,_t("div",{},t,e)),s,_t("div",{class:"col acts"},o,l,a,c))),first:o,sync(f,m){let u=f?.sim,x=m.stats??u?.score?.stats??{},p=u?.implement?.def,g=u?.field?.def??u?.fieldDef??i.fields[0],{place:v}=V2(x,m);n.innerHTML=Jg(p??{color:"#c81e5a",dark:"#6d0f31"},v),Be(t,["Field finished","First prize","Second prize","Third prize"][v]),Be(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][v]);let M=i.fields.findIndex(T=>T.id===g.id),y=i.fields[(M+1)%i.fields.length];h=y.id,Be(o,`Next: ${y.name}`);let w=[...m.orbits].sort((T,E)=>E-T).slice(0,3),b=Math.max(sx(x.orbits),m.orbits.length),_=Math.max(sx(x.corners),m.corners.length),S=[["Time",H2(x.time??u?.time)],["Line accuracy",Yh(Zh(x.lineAccuracy))],["Efficiency",Yh(Zh(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(_)],[w.length?"Best orbits":"Orbits",w.length?[Yh(w[0]),...w.slice(1).map(T=>_t("span",{class:"extra"},`  ${Yh(T)}`))]:String(b)]];if(s.replaceChildren(...S.map(([T,E])=>_t("div",{},_t("dt",{},T),_t("dd",{},E)))),u?.field?.state){let T=new io(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);T.refresh(u.field),m.track.length>2&&T.passes(m.track,p?.width??8),T.markers(null,null,0,""),r.replaceChildren(T.el)}}}}function ax(i){let t=_t("button",{type:"button",class:"btn small",onclick:()=>(i.endReplay??i.menu)()},"Skip"),e=_t("i"),n=_t("b"),s=_t("div",{class:"screen replay"},_t("div",{class:"reel"},_t("span",{},"Timelapse "),n,_t("div",{class:"reel-bar"},e)),t),r=-1;return{el:s,first:t,frame(o){let a=Math.round((o.sim?.field?.progress??0)*200)/200;a!==r&&(r=a,e.style.transform=`scaleX(${a})`),Be(n,`${Math.round(o.timeScale??1)}\xD7`)}}}var lx={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},G2={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},W2=new Set(["pause","mute"]),cx={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},X2=i=>i<-1?-1:i>1?1:i;function q2(i,t=.09){let e=Math.abs(i);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(i)*(.38*n+.62*n*n*n)}function Bf(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function $2(i){let t=i.target;return!t||t.nodeType!==1||!t.closest||i.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(i.code==="Space"||i.code==="Enter"||i.code.startsWith("Arrow"))}function hx(i=window){let t=new Set,e=new Map,n={},s=[],r={steer:0,throttle:0,boost:!1},o={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:"keyboard"},a=!0,l=!0,c=!1,h=!0,d=i.document??i.ownerDocument??document,f=d.defaultView??window,m=(b,_)=>{let S=e.get(b);if(S)for(let T of[...S])T(_)},u=(b,_)=>{(a||W2.has(b))&&m(b,_)};function x(b){o.device!==b&&(o.device=b,m("device",b))}let p=b=>{for(let _ of t)if(lx[_]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=!1,m("touchrelease")}function v(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let y=(b,_,S,T)=>{b.addEventListener(_,S,T),s.push(()=>b.removeEventListener(_,S,T))};y(i,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||$2(b))return;let _=lx[b.code],S=G2[b.code];!_&&!S||(a&&b.preventDefault(),!b.repeat&&(x("keyboard"),_?a&&t.add(b.code):u(S)))}),y(i,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(f,"blur",v),y(d,"visibilitychange",()=>{d.hidden&&v()}),y(i,"wheel",b=>{!a||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),u("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(i,"pointerdown",b=>{b.pointerType==="touch"&&x("touch")},{passive:!0}),y(i,"contextmenu",b=>{a&&b.preventDefault()});function w(){let b=Bf(),_=null;for(let F of b)if(F&&F.connected&&(!_||F.mapping==="standard")&&(_=F,F.mapping==="standard"))break;if(!_)return null;let S=F=>_.buttons[F]?.value??0;for(let F in cx){let I=S(F)>.5;I&&!n[F]&&!h&&(x("gamepad"),u(cx[F])),n[F]=I}h=!1;let T=q2(_.axes[0]??0),E=S(15)>.5?.22:S(14)>.5?-.22:0,A=S(7),P=S(6),R=Math.abs(_.axes[3]??0)>.25?_.axes[3]:0;return(T||E||A>.05||P>.05)&&x("gamepad"),R&&u("zoom",R*.02),{steer:T||E,throttle:(A>.04?A:0)-(P>.04?P:0),boost:S(5)>.5||S(4)>.5}}return{touch:r,get enabled(){return a},get device(){return o.device},sample(){let b=w();if(!a)return o.throttle=o.steer=o.brake=0,o.boost=!1,o;let _=(p("right")?1:0)-(p("left")?1:0),S=(p("go")?1:0)-(p("back")?1:0),T=l?r:null;return _||p("left")?(o.steer=_,o.analog=!1):b?.steer?(o.steer=b.steer,o.analog=!0):T?.steer?(o.steer=T.steer,o.analog=!0):(o.steer=0,o.analog=o.device!=="keyboard"),o.throttle=X2(S||b?.throttle||T?.throttle||0),o.brake=0,o.boost=p("boost")||!!b?.boost||!!T?.boost,M(o.boost),o},on(b,_){return e.has(b)||e.set(b,new Set),e.get(b).add(_),()=>e.get(b).delete(_)},fire:u,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==a&&(b||v(),a=b,h=!0)},releaseAll:v,dispose(){v();for(let b of s)b();e.clear()}}}function ux(i,t){let e=0,n=null,s=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function o(l,c){let h=[...i().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let d=document.activeElement;if(!h.includes(d)){h[0].focus();return}let f=d.getBoundingClientRect(),m=f.left+f.width/2,u=f.top+f.height/2,x=null,p=1e9;for(let g of h){if(g===d)continue;let v=g.getBoundingClientRect(),M=v.left+v.width/2-m,y=v.top+v.height/2-u,w=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(w<6)continue;let _=w+b*2.4;_<p&&(p=_,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===d.parentElement&&x.click())}function a(l){e=requestAnimationFrame(a);let c=null;for(let u of Bf())if(u?.connected){c=u;break}if(!c)return;let h=u=>c.buttons[u]?.pressed,d=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),f=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:d||f?`${d},${f}`:""};if(n){if(m.a&&!n.a){let u=document.activeElement;u&&i().contains(u)?u.click():o(0,0)}(m.b&&!n.b||m.m&&!n.m)&&t(m.m&&!n.m),m.d&&(m.d!==n.d||l>s)&&(s=l+(m.d!==n.d?380:130),Math.abs(d)>Math.abs(f)||!f?o(d,0):o(0,f))}n=m}return{start(){n=null,e||(e=requestAnimationFrame(a))},stop(){cancelAnimationFrame(e),e=0}}}function dx(i,t){let e=_t("style",{id:"fauramin-ui"});e.textContent=Bg,document.getElementById(e.id)||document.head.append(e);let n=_t("div",{class:"fm"});i.append(n);let s=E=>{E&&(n.style.setProperty("--paint",E.color),n.style.setProperty("--paint-dark",E.dark),n.style.setProperty("--paint-ink",Wh(E.color)))},r=jg(t,s),o=ix(t),a=rx(t),l=ox(t),c=ax(t),h={title:r,hud:o,pause:a,complete:l,replay:c};for(let E in h)h[E].el.inert=!0,n.append(h[E].el);let d=_t("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),y()}});r.el.append(d);let f=window.FAURAMIN_VERSIONS_URL;f&&window.top===window&&r.el.append(_t("a",{class:"past",href:f},"Versions"));let m='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',u=null,x=null,p=null,g=v();function v(){return{orbits:[],corners:[],stats:null,track:[]}}function M(E){let A=g.track,P=A[A.length-1];if(!E?.working){P&&A.push(null);return}(!P||Math.hypot(E.x-P.x,E.z-P.z)>1.5)&&A.length<12e3&&A.push({x:E.x,z:E.z})}function y(){let E=!!t.muted;E!==u&&(u=E,d.innerHTML=`${m}${E?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,d.setAttribute("aria-label",E?"Turn sound on":"Turn sound off"),a.sound(E))}let w=ux(()=>h[x].el,E=>{x==="pause"?t.resume():x==="replay"?t.endReplay?.():x==="title"&&E&&r.first.click()}),b=matchMedia("(pointer: coarse)").matches;hn(n,"touching",b),t.input?.on?.("device",E=>hn(n,"touching",E==="touch")),addEventListener("keydown",E=>{E.code==="Enter"&&!E.repeat&&x&&x!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(E.preventDefault(),h[x].first?.click())});let _={el:n,get inset(){return h[x]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return x},get choice(){return r.choice},show(E){if(!h[E])return;let A=x;x=E,E==="hud"&&(A!=="pause"&&(g=v(),o.reset()),s(p?.sim?.implement?.def??r.selected().i)),A==="hud"&&E!=="hud"&&o.releaseTouch(),E==="title"?r.sync():r.stop(),E==="pause"&&a.sync(p),E==="complete"&&l.sync(p,g);for(let P in h){let R=P===E;h[P].el.classList.toggle("show",R),h[P].el.inert=!R}t.input?.setEnabled?.(E==="hud"),E==="hud"?document.activeElement?.blur?.():h[E].first?.focus({preventScroll:!0}),E==="hud"?w.stop():w.start(),y()},frame(E){p=E,y(),x==="hud"?(E.sim?.implement?.def&&T(E.sim.implement.def),M(E.sim?.implement),o.frame(E)):x==="replay"&&c.frame(E)},event(E){E.type==="orbit"&&ir(E)?g.orbits.push(E.quality??0):E.type==="corner"?g.corners.push(E.quality??0):E.type==="complete"&&(g.stats=E.stats?{...E.stats}:null),x==="hud"&&o.event(E)}},S=null;function T(E){E!==S&&(S=E,s(E))}return _}function Kh(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Hf=(i,t)=>{let e=i.createBuffer(1,t.length,i.sampleRate);return e.copyToChannel(t,0),e};function Vf(i,t){let e=0,n=0;for(let r of i)n+=r;n/=i.length;for(let r=0;r<i.length;r++)i[r]-=n,e+=i[r]*i[r];let s=t/Math.sqrt(e/i.length||1);for(let r=0;r<i.length;r++)i[r]*=s;return i}function fx(i,t,e,n){let s=i.sampleRate,r=Kh(n),o=120/t,a=Math.max(4,Math.round(1.7/o)),l=Math.round(a*o*s),c=new Float32Array(l),h=Math.round(.11*s),d=[];for(let x=0;x<6;x++){let p=new Float32Array(h),g=1+(r()-.5)*.07,v=r()*.3,M=0,y=0,w=0;for(let b=0;b<h;b++){let _=b/s,S=1-Math.exp(-_/.0012),T=0;T+=.5*Math.exp(-_/.026)*Math.sin(6.2832*58*g*_+v),T+=(.6+.2*e)*Math.exp(-_/.017)*Math.sin(6.2832*104*g*_),T+=(.75+.5*e)*Math.exp(-_/.0105)*Math.sin(6.2832*193*g*_),T+=(.5+.75*e)*Math.exp(-_/.0075)*Math.sin(6.2832*371*g*_+1),T+=(.16+.5*e)*Math.exp(-_/.0048)*Math.sin(6.2832*720*g*_);let E=r()*2-1;M+=.32*(E-M);let A=2*Math.sin(3.1416*1900/s);y+=A*w,w+=A*(E-y-.35*w),T+=(.5-.1*e)*Math.exp(-_/.0034)*w*.9+(.06+.22*e)*Math.exp(-_/.02)*M,p[b]=T*S}d.push(p)}let f=[1,.9,1.06,.86,1.03,.95],m=a*6,u=l/m;for(let x=0;x<m;x++){let p=f[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*u+(r()-.5)*u*.03+(x%6-2.5)*u*.008),v=d[x*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=v[M]*p}}return Hf(i,Vf(c,.2))}function Jh(i,t,e,n){let s=Math.round(t*i.sampleRate),r=Math.round(.12*i.sampleRate),o=Kh(n),a=new Float32Array(s+r),l=0,c=0,h=0;for(let f=0;f<s+r;f++){let m=o()*2-1;e==="white"?a[f]=m:e==="brown"?(l=l*.996+m*.06,a[f]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,a[f]=l+c+h+m*.1848)}let d=a.slice(0,s);for(let f=0;f<r;f++){let m=f/r;d[f]=a[f]*Math.sqrt(m)+a[s+f]*Math.sqrt(1-m)}return Hf(i,Vf(d,.2))}function px(i,t,e){let n=i.sampleRate,s=Math.round(t*n),r=Kh(e),o=new Float32Array(s);for(let a=0;a<t*330;a++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,d=(l?1.5:.75)*r()**1.6,f=Math.floor(r()*s),m=Math.round(h*6*n),u=r();for(let x=0;x<m;x++){let p=x/n;o[(f+x)%s]+=d*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-u*.6)+(r()*2-1)*u)}}return Hf(i,Vf(o,.2))}function mx(i){let t=i.sampleRate,e=Math.round(1.5*t),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=Kh(91+s),o=n.getChannelData(s),a=0;for(let l=0;l<e;l++){let c=l/t;a+=(.34-.2*(c/1.5))*(r()*2-1-a),o[l]=c<.012?0:a*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])o[Math.round((l+s*.004)*t)]+=.22}return n}var Y2=750,Z2=2150,ys=[800,1300,2e3],yn=(i,t=0,e=1)=>i<t?t:i>e?e:i,K2=(i,t,e)=>i+(t-i)*e,J2=[0,2,4,7,9],Ii=i=>293.66*2**((J2[(i%5+5)%5]+12*Math.floor(i/5))/12);function gx(i={}){let t=i.ctx??null,e=null,n=!1,s=!1,r=0,o=0,a=0,l=.5,c=0,h=0,d=0,f=0,m=0,u=-1,x=new WeakMap;function p(C,N,U=.06){let W=x.get(C);W!==void 0&&Math.abs(W-N)<Math.max(1e-4,Math.abs(N)*.004)||(x.set(C,N),C.setTargetAtTime(N,t.currentTime,U))}let g=(C,N)=>{let U=t.createGain();return U.gain.value=C,N&&U.connect(N),U},v=(C,N,U,W,H)=>{let G=t.createBiquadFilter();return G.type=C,G.frequency.value=N,G.Q.value=U,H!=null&&(G.gain.value=H),W&&G.connect(W),G},M=(C,N,U=0)=>{let W=t.createBufferSource();return W.buffer=C,W.loop=!0,W.connect(N),W.start(0,U),W};function y(){let C=t.createWaveShaper(),N=new Float32Array(1025);for(let ct=0;ct<=1024;ct++){let lt=ct/512-1,Et=Math.abs(lt);N[ct]=Math.sign(lt)*(Et<.7?Et:.7+.22*Math.tanh((Et-.7)/.22))}C.curve=N,C.connect(t.destination);let U=t.createDynamicsCompressor();U.threshold.value=-12,U.knee.value=9,U.ratio.value=10,U.attack.value=.004,U.release.value=.22,U.connect(C);let W=v("highpass",42,.7,U),H=g(0,W),G=t.createConvolver();G.normalize=!1,G.buffer=mx(t),G.connect(g(.16,H));let V=g(0,H),B=g(1,H),$=g(1,H),et=g(.62,H),Z=g(.42,H),tt=g(1,H);et.connect(g(.35,G)),Z.connect(g(.9,G)),V.connect(g(.12,G));let mt=v("lowpass",900,.5,V),bt=v("peaking",260,.9,mt,4),it=v("lowshelf",110,.7,bt,0),ut=[];ys.forEach((ct,lt)=>{for(let Et of[0,1]){let Ut=g(0,it);ut.push({r:ct,i:lt,L:Et,g:Ut,s:M(fx(t,ct,Et?.95:.12,11+lt*7+Et*3),Ut,lt*.13)})}});let Tt=Jh(t,2.3,"white",5),wt=Jh(t,3.7,"pink",6),Nt=Jh(t,4.3,"brown",7),Lt=px(t,3.1,8),Ot=g(0,V),Vt=t.createOscillator();Vt.type="sine",Vt.connect(Ot),Vt.start();let Q=v("bandpass",2400,9,g(1.4,Ot));M(Tt,Q);let yt=g(0,V),st=v("bandpass",700,.8,yt);M(wt,st,1.1);let xt=g(0,B),ft=v("lowpass",130,.8,xt);M(Nt,ft);let z=g(0,B),Y=v("lowpass",1500,.4,v("highpass",170,.4,z)),ot=M(Lt,Y),nt=g(0,B),rt=v("bandpass",620,.7,nt);M(wt,rt,.6);let Rt=g(0,B),At=v("bandpass",4300,.6,Rt);M(Tt,At,.9);let Ct=g(0,$),O=v("bandpass",520,1.3,Ct),L=[1,2.004,3.01].map((ct,lt)=>{let Et=t.createOscillator();return Et.type=lt?"triangle":"sawtooth",Et.frequency.value=220*ct,Et.connect(g([.5,.45,.2][lt],O)),Et.start(),{o:Et,m:ct}}),K=g(0,$),at=v("bandpass",2900,1.2,K);M(Tt,at,1.4);let dt=g(0,tt),Mt=v("lowpass",420,.3,v("highpass",90,.4,dt));M(wt,Mt,2);let St=g(0,tt);M(wt,v("bandpass",2600,.5,St),.3),e={master:H,engine:V,tone:mt,chest:it,layers:ut,whG:Ot,whistle:Vt,whB:Q,intakeG:yt,intake:st,rumG:xt,rum:ft,tearG:z,tear:Y,crumb:ot,ripG:nt,rip:rt,strawG:Rt,pumpG:Ct,pumpF:O,pump:L,hissG:K,windG:dt,wind:Mt,leafG:St,fx:et,bells:Z,amb:tt,white:Tt,pink:wt},H.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),a=t.currentTime+1.5}let w=(C,N,U,W,H)=>{C.gain.setValueAtTime(1e-4,N),C.gain.linearRampToValueAtTime(W,N+U),C.gain.exponentialRampToValueAtTime(1e-4,N+U+H)};function b(C,N,U,W,H,{type:G="sine",to:V,a:B=.002,glide:$=H}={}){let et=t.createOscillator(),Z=g(0,C);et.type=G,et.frequency.setValueAtTime(U,N),V&&et.frequency.exponentialRampToValueAtTime(V,N+$),w(Z,N,B,W,H),et.connect(Z),et.start(N),et.stop(N+B+H+.05)}function _(C,N,U,W,H,G,V,{to:B,a:$=.001,src:et=e.white}={}){let Z=t.createBufferSource(),tt=g(0,C),mt=v(U,W,H,tt);Z.buffer=et,Z.loop=!0,B&&(mt.frequency.setValueAtTime(W,N),mt.frequency.exponentialRampToValueAtTime(B,N+V)),w(tt,N,$,G,V),Z.connect(mt),Z.start(N,Math.random()*1.5),Z.stop(N+$+V+.05)}let S=(C,N,U=1)=>[187,331,524,811,1290,2070].forEach((W,H)=>b(e.fx,C,W*U*(1+(Math.random()-.5)*.02),N*[.2,.17,.12,.08,.05,.03][H],[.5,.42,.3,.22,.15,.09][H]));function T(C,N=1){b(e.fx,C,128,.85*N,.24,{to:44,glide:.12}),_(e.fx,C,"lowpass",1100,.7,.5*N,.07),S(C,N),_(e.fx,C+.075,"bandpass",1500,2,.13*N,.05),S(C+.082,N*.3,1.13),_(e.fx,C+.15,"bandpass",1900,3,.06*N,.04)}function E(C){b(e.fx,C,86,.95,.3,{to:36,glide:.16}),_(e.fx,C,"lowpass",340,.6,.75,.16,{src:e.pink}),_(e.fx,C+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),S(C,.16,.8)}function A(C,N,U=1,W=.7){b(e.bells,C,N,.34*U,W),b(e.bells,C,N*2.001,.07*U,W*1.5,{a:.006}),b(e.bells,C,N*3.93,.1*U,W*.28),b(e.bells,C,N*9.2,.03*U,.05),_(e.bells,C,"bandpass",1300,1.5,.12*U,.018)}function P(C){let N=2+Math.floor(Math.random()*4),U=2500+Math.random()*1900,W=Math.random()>.5,H=.006+Math.random()*.009,G=t.createStereoPanner();G.pan.value=Math.random()*1.6-.8,G.connect(e.amb),R(G,N*.2+1);for(let V=0;V<N;V++)b(G,C+V*(.09+Math.random()*.05),U*(1+.05*V),H,.06+Math.random()*.05,{to:U*(W?1.28:.78),a:.012})}let R=(C,N)=>{i.ctx||setTimeout(()=>C.disconnect(),N*1e3)};function F(C,N){let U=t.currentTime,W=$h(N),H=C.type;if(H==="line"&&(r=C.streak??(W>=2?r+1:0)),H==="line"||H==="orbit"&&!ir(C)){if(H==="line"&&qh(r)){[0,2,4].forEach((B,$)=>A(U+$*.085,Ii(B+2),.75)),A(U+.27,Ii(7),.5,1.3);return}W>=2&&U-u>.9&&(u=U,A(U,Ii(o++%5),W===3?.26:.17,.4));return}if(!W)return;let G=Math.min(4,Math.floor(r/5)),V=W===3?1:.5;A(U,Ii(G),V),W>=2&&A(U+.085,Ii(G+2),V),H==="orbit"&&W>=2&&A(U+.18,Ii(G+4),V,1),W===3&&A(U+(H==="corner"?.17:.3),Ii(G+5),.5,1.3)}function I(C){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([N,U],W)=>A(C+N,Ii(U),W===6?1.05:.85,W===6?2:.8));for(let[N,U]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,C+N,U,.13,N>1?2.6:1.3,{a:.09,type:"triangle"})}let D={get context(){return t},unlock(){if(!t){let C=globalThis.AudioContext??globalThis.webkitAudioContext;if(!C)return;try{t=new C({latencyHint:"interactive"})}catch{return}}e||y(),!s&&t.state==="suspended"&&t.resume&&!i.ctx&&t.resume().catch(()=>{})},frame(C){if(!e||s)return;let N=t.currentTime,U=yn(N-m,0,.1);if(U<.012)return;m=N;let W=C.mode==="title"||C.mode==="complete",H=C.mode==="complete",G=H?0:Math.abs(C.v||0),V=yn(((C.timeScale||1)-1)/3),B=C.working&&!H&&G>.15,$=(Lt,Ot,Vt)=>Lt+(Ot-Lt)*(1-Math.exp(-U/Vt));d=$(d,H?0:yn(C.rpm||0),.07),h=$(h,H?0:yn(C.load||0,0,1.4),.1),c=$(c,yn(d*(.35+.75*h)),h>c?.55:.3),f=$(f,C.unfolding&&!H?1:0,C.unfolding?.12:.06);let et=K2(Y2,Z2,d)*(1+.04*V),Z=yn(h),tt=et<=ys[1]?yn((et-ys[0])/(ys[1]-ys[0])):1+yn((et-ys[1])/(ys[2]-ys[1]));for(let Lt of e.layers){let Ot=yn(1-Math.abs(tt-Lt.i)),Vt=Math.sin(Ot*1.5708)*(Lt.L?Math.sin(Z*1.5708):Math.cos(Z*1.5708));p(Lt.g.gain,Vt,.05),p(Lt.s.playbackRate,et/Lt.r,.04)}let mt=yn(h-.55,0,.6)*yn(1.15-d);p(e.engine.gain,(W?.4:1)*(.17+.12*d+.13*Z+.03*V)),p(e.tone.frequency,900+700*d+1900*Z+600*V),p(e.chest.gain,8*mt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*d),p(e.intakeG.gain,.05+.16*d*(.4+.6*Z));let bt=yn(G/9.5,0,1.3),it=Math.sqrt(yn((C.width||10)/16,.2,1.5)),ut=B?bt**.7*it:0,Tt=1+.45*V,wt=W?.45:1;p(e.rumG.gain,wt*((B?.42*ut:.12*bt)*Tt),.09),p(e.rum.frequency,95+70*bt+40*V),p(e.tearG.gain,wt*.76*ut*Tt,.05),p(e.tear.frequency,900+1500*bt+1600*V),p(e.crumb.playbackRate,.72+.36*Math.min(1,bt)+.14*V),p(e.ripG.gain,wt*.36*ut*Tt,.06),p(e.rip.frequency,420+330*bt+220*V),p(e.strawG.gain,wt*(.05*ut+.012*bt)*(1+V),.06);let Nt=205+120*d+46*f;for(let Lt of e.pump)p(Lt.o.frequency,Nt*Lt.m,.09);p(e.pumpF.frequency,Nt*2.3,.09),p(e.pumpG.gain,wt*.26*f,.04),p(e.hissG.gain,wt*.06*f,.04),l+=(Math.random()-.5)*U*.9+(.5-l)*U*.25,l=yn(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*V+.3*bt),.3),p(e.wind.frequency,260+330*l+420*V,.3),p(e.leafG.gain,.012+.02*l*l,.4),N>a&&(a=N+1.8+Math.random()*5.5,V<.3&&P(N+.02))},event(C){if(!e||s||!C)return;let N=t.currentTime,U=yn(C.quality??0);switch(C.type){case"unfold-start":_(e.fx,N,"bandpass",2300,2,.3,.03),S(N,.22,1.5);break;case"wing-down":T(N,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,N+.05,96,.4,.16,{to:60});break;case"fold-done":T(N,.5);break;case"lower":E(N);break;case"lift":_(e.hissG,N,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,N,190,.07,.38,{to:265,type:"triangle",a:.05}),S(N+.36,.12,.9);break;case"soil-enter":_(e.fx,N,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,N,64,.4,.22,{to:42});break;case"soil-exit":_(e.fx,N,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":F(C,U);break;case"bump":{r=0;let W=yn((C.speed??2)/5,.2,1);T(N,.55*W),_(e.fx,N+.02,"bandpass",2700,9,.9*W,.42,{to:1250,a:.03}),_(e.fx,N+.05,"bandpass",3900,14,.6*W,.3,{to:2300,a:.04});break}case"flip":_(e.fx,N,"bandpass",2100,2,.22,.04),T(N+1.45,.6);break;case"milestone":A(N,Ii(0),.8,1),A(N+.14,Ii(3),.8,1.2);break;case"complete":I(N+.25);break}},setMuted(C){n=!!C,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){s=!0,t&&!i.ctx&&t.suspend().catch(()=>{})},resume(){s=!1,e&&t&&!i.ctx&&t.resume().catch(()=>{})},dispose(){t&&!i.ctx&&t.close().catch(()=>{}),t=e=null}};if(!i.ctx&&typeof addEventListener=="function"){let C=()=>{if(D.unlock(),t?.state==="running"||e)for(let N of["pointerdown","keydown"])removeEventListener(N,C,!0)};for(let N of["pointerdown","keydown"])addEventListener(N,C,!0)}return D}var ka=Math.PI/180;function j2({vfov:i,horizon:t,line:e,frac:n,aspect:s}){let r=Math.tan(i*ka/2),o=Math.atan((.5-t)*2*r),a=16/(n*2*r*s),l=Math.atan((e-.5)*2*r),c=a/Math.cos(l);return{up:c*Math.sin(o+l),back:c*Math.cos(o+l)+2.4,pitch:o/ka,fov:i}}var bs=(i,t,e)=>i+(t-i)*e;function Q2(i){let t=Math.min(1,Math.max(0,(i-.6)/.9));return j2({vfov:bs(110,84,t),horizon:bs(.2,.17,t),line:.53,frac:bs(.405,.215,t),aspect:i})}var Fa=[{id:"clip",lag:.055,rig:Q2},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],so={w:11,zeta:.5,kick:9,max:9},$i=(i,t,e,n)=>e<=0?t:t+(i-t)*Math.exp(-n/e),Gf=i=>Math.atan2(Math.sin(i),Math.cos(i)),jh=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.dip=0,this.dipV=0,this.dodge=new zt,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0,this.reveal=0,this.revealT=0,this.revealGoal=null,this.revealYaw=0,this.bounds=null,this.revealPos=new X,this.revealQ=new Ve,this.e=new on(0,0,0,"YXZ")}cycle(){return this.mode=(this.mode+1)%Fa.length,Fa[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=Fa[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}setField(t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let[o,a]of t)e=Math.min(e,o),n=Math.max(n,o),s=Math.min(s,a),r=Math.max(r,a);this.bounds={x:(e+n)/2,z:(s+r)/2,hx:(n-e)/2,hz:(r-s)/2},this.reveal=this.revealT=0}startReveal(){this.revealT||(this.revealT=1,this.revealGoal=null)}endReveal(t){this.revealT=0,t&&(this.reveal=0)}thump(t){this.dipV=Math.max(-so.max,this.dipV-t*so.kick)}update(t,e,{boost:n=0,aspect:s=1,reduced:r=!1,visible:o=1}={}){this.t+=e;let a=this.camera,l=Fa[this.mode].lag;this.aspect=s;let c=Fa[this.mode].rig(s);this.back=$i(this.back,c.back,.25,e),this.up=$i(this.up,c.up,.25,e),this.fov=$i(this.fov,c.fov,.25,e),this.pitch=$i(this.pitch,c.pitch,.25,e),this.zoom=$i(this.zoom,this.zoomT,.12,e),this.kick=$i(this.kick,n,.3,e),this.yaw=this.yaw+Gf(t.yaw-this.yaw)*(1-Math.exp(-e/(l/(1+n*3)))),this.cine=$i(this.cine,this.cineT,.9,e);let h=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),d=bs(this.back*this.zoom,19,this.cine),f=bs(this.up*this.zoom,7,this.cine),m=t.x+Math.sin(h)*d,u=t.z+Math.cos(h)*d,x=0,p=0;for(let w of this.obstacles){let b=m-w.x,_=u-w.z,S=Math.hypot(b,_)||.001,T=5;if(S<T){let E=(1-S/T)**2*T,A=Math.cos(h),P=-Math.sin(h),R=b*A+_*P>=0?1:-1;x+=A*R*E,p+=P*R*E}}this.dodge.x=$i(this.dodge.x,x,.12,e),this.dodge.y=$i(this.dodge.y,p,.12,e),m+=this.dodge.x,u+=this.dodge.y;for(let w=Math.min(e,.1);w>1e-6;w-=1/120){let b=Math.min(w,.008333333333333333);this.dipV+=(-so.w*so.w*this.dip-2*so.zeta*so.w*this.dipV)*b,this.dip+=this.dipV*b}let g=r?0:this.dip*(1-this.cine);a.position.set(m,f+g*f/17,u);let v=(bs(this.pitch,13,this.cine)-g*.9)*ka;a.rotation.set(-v,h,0,"YXZ");let M=bs(this.fov,s>1?58:74,this.cine)+this.kick*3;this.reveal=this.revealT?Math.min(1,this.reveal+e/(r?.01:3.6)):Math.max(0,this.reveal-e/.9);let y=M;if(this.reveal>0&&this.bounds){let w=this.bounds,b=this.reveal*this.reveal*this.reveal*(this.reveal*(6*this.reveal-15)+10),_=50*ka,S=50,T=Math.tan(S*ka/2),E=(C,N)=>Math.max(C/(T*s)+N*Math.cos(_),N*Math.sin(_)/(T*o)+N*Math.cos(_)*.35)*1.05+6;if(this.revealGoal===null){let C=1e9;for(let N=-2;N<2;N++){let U=N*Math.PI/2+.2,W=Math.abs(N%2)===1,H=(W?E(w.hz,w.hx):E(w.hx,w.hz))+Math.abs(Gf(U-this.yaw))*6;H<C&&(C=H,this.revealGoal=U)}}r||(this.revealGoal+=e*.02),this.revealYaw=this.yaw+Gf(this.revealGoal-this.yaw);let A=this.revealYaw,P=Math.sin(A),R=Math.cos(A),F=Math.abs(R)*w.hx+Math.abs(P)*w.hz,I=Math.abs(P)*w.hx+Math.abs(R)*w.hz,D=E(F,I);this.revealPos.set(w.x+P*D*Math.cos(_),D*Math.sin(_),w.z+R*D*Math.cos(_)),this.revealQ.setFromEuler(this.e.set(-_,A,0)),a.position.lerp(this.revealPos,b),a.quaternion.slerp(this.revealQ,b),y=bs(M,S,b)}(Math.abs(a.fov-y)>.001||a.aspect!==s)&&(a.fov=y,a.aspect=s,a.updateProjectionMatrix()),a.updateMatrixWorld()}};var di=1/120,Wf=4,tw=24,Ms=new URLSearchParams(location.search),Qh=(i,t)=>i.find(e=>e.id===t)??i[0],ws={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin."+i,JSON.stringify(t))}catch{}}},Ss=(i,t,e)=>i+(t-i)*e,xx=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function ew(){let i=document.getElementById("view"),t;try{t=new $c({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new Sn(62,1,.5,6e3),s=new jh(n),r=hx(window),o=gx(),a=Ms.get("quality")??ws.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=ws.get("muted",!1),c=ws.get("assist","soft"),h={fieldId:Ms.get("field")??ws.get("field","windrow"),tractorId:Ms.get("tractor")??"verdant",implementId:Ms.get("implement")??"talon16"},d,f,m,u,x,p,g,v,M=null,y=null,w="title",b=0,_=0,S=1,T=!1,E=60,A=1,P=0,R=!1,F=null,I=0,D=0,C=new X,N={x:0,z:0,yaw:0,v:0};function U(){for(let Y of[m,f,p,g,u,x])Y?.dispose?.()}function W(){U();let Y=Qh(Kc,h.fieldId),ot=Qh(Pd,h.tractorId),nt=Qh(Id,h.implementId);v=new ya({fieldDef:Y,tractorDef:ot,implementDef:nt}),v.assist.mode=c,d=new Ds,f=_g({renderer:t,scene:d,fieldDef:Y,quality:a}),m=Km({renderer:t,scene:d,fieldSim:v.field,fieldDef:Y,quality:a}),u=zg({scene:d,quality:a}),x=Og({scene:d,quality:a}),p=wf(ot),g=Rf(nt,ot),d.add(p.group,g.group),s.obstacles=Y.obstacles,s.setField(Y.polygon),y=null,b=0,G()}function H(){return y??v}function G(){let Y=H().vehicle;s.snap({x:Y.x,z:Y.z,yaw:Y.yaw})}function V(Y){w=Y,s.cineT=Y==="title"?1:0,$.show(Y==="play"?"hud":Y),r.setTouch?.(Y==="play"),Y==="pause"?o.suspend():o.resume()}let B={tractors:Pd,implements:Id,fields:Kc,input:r,choice:h,get quality(){return a},get muted(){return l},get assist(){return c},preview(Y){h={...h,...Y},B.choice=h,W(),M=gh(v),s.cine=1},start(Y={}){h={...h,...Y},B.choice=h,ws.set("field",h.fieldId),o.unlock(),W(),M=Ms.has("auto")?gh(v):null,T=!1,S=1,V("play"),s.cine=e?0:.7,i.focus?.()},resume(){w==="pause"&&V("play")},pause(){w==="play"&&V("pause")},restart(){B.start()},menu(){T=!1,B.preview({}),V("title")},setAssist(Y){c=Y,ws.set("assist",Y),v.assist.mode=Y},setQuality(Y){a=Y,ws.set("quality",Y)},setMuted(Y){l=Y,ws.set("muted",Y),o.setMuted(Y)},replay(){s.endReveal(!0),y=v.makeReplay(),m.reset(),u.reset(),b=0,G(),V("replay")},endReplay(){et()}},$=dx(document.getElementById("ui"),B);o.setMuted(l);function et(){if(y){for(;!y.finished;)y.step(di),y.strokes.length>2e3&&Z(y,!0);Z(y,!0),m.syncFromSim?.(),y=null,s.startReveal(),V("complete")}}function Z(Y,ot){if(Y.strokes.length){if(ot)m.paintMany(Y.strokes,{dry:!0});else for(let nt of Y.strokes)m.paint(nt);Y.strokes.length=0}}let tt=()=>w==="play";r.on("fold",()=>tt()&&v.implement.toggleFold()),r.on("lower",()=>tt()&&v.implement.toggleLower()),r.on("cruise",()=>{tt()&&(T=!T)}),r.on("camera",()=>{(w==="play"||w==="replay")&&s.cycle()}),r.on("assist",()=>{tt()&&B.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{tt()&&(v.vehicle.reset(v.field.def?.start??Qh(Kc,h.fieldId).start),v.implement.reset(v.vehicle),G())}),r.on("pause",()=>{w==="play"?B.pause():w==="pause"?B.resume():w==="replay"&&et()}),r.on("mute",()=>B.setMuted(!l)),r.on("zoom",Y=>{(w==="play"||w==="replay")&&s.addZoom(Y)}),addEventListener("blur",()=>{w==="play"&&!R&&B.pause()});let mt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function bt(Y){if(F)return Object.assign(mt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},F);if(M&&!y)return Object.assign(mt,{boost:!1,brake:0,analog:!0},M.controls(Y));let ot=r.sample();return Object.assign(mt,ot),T&&(ot.throttle<-.1||ot.brake>.1?T=!1:mt.throttle=1),mt}function it(Y){let ot=H(),nt=1;w==="replay"?nt=Math.max(6,v.time/tw):M?nt=w==="play"?Number(Ms.get("speed")??1):1:w==="play"&&(nt=bt(0).boost?Wf:1),S=Ss(S,nt,1-Math.exp(-Y/.18)),b+=Y*S;let rt=Math.min(Math.floor(b/di),w==="replay"?2400:240);for(b-=rt*di,b>di*4&&(b=0);rt-- >0&&!ot.finished;)y?y.step(di):(M&&bt(di),v.step(mt,di));Z(ot);for(let Rt of ot.events)Vt(Rt,ot);ot.events.length=0,y?.finished&&(s.revealT?s.reveal>=1&&et():(Z(y,!0),m.syncFromSim?.(),s.startReveal()))}function ut(Y,ot,nt){if(Y.type==="lower")s.thump(.55*nt),p.jolt(.95*nt,.42*nt);else if(Y.type==="lift")s.thump(-.12*nt),p.jolt(-.3*nt,-.25*nt);else if(Y.type==="wing-down"){let rt=Y.section[0]==="R"?1:-1,Rt=nt*Math.min(1.2,.5+(Y.speed??1)*.25);s.thump(.4*Rt),p.jolt(.35*Rt,0,rt*.3*Rt),g.jolt(rt*.5*Rt,.5*Rt)}}function Tt(Y,ot){let nt=ot.implement,rt=nt.flatSegments(),Rt=Math.cos(nt.yaw),At=-Math.sin(nt.yaw),Ct=(Y.x-nt.x)*Rt+(Y.z-nt.z)*At>=0?1:-1,O=Ct>0?rt[rt.length-1].b:rt[0].a,L={yaw:nt.yaw,tipX:nt.x+Rt*O,tipZ:nt.z+At*O,side:Ct,quality:Y.quality};if(Y.type==="orbit")return L.radius=v.fieldDef.obstacles[Y.pole].keepR,L;let K=v.fieldDef.polygon,at=K.findIndex(([dt,Mt])=>Math.hypot(dt-Y.x,Mt-Y.z)<.1);return at<0||(L.edges=[K[(at+1)%K.length],K[(at+K.length-1)%K.length]].map(([dt,Mt])=>{let St=Math.hypot(dt-Y.x,Mt-Y.z);return[(dt-Y.x)/St,(Mt-Y.z)/St]})),L}let wt=1,Nt=0,Lt=0;function Ot(Y){let ot=Y.score.stats,nt=ot.area-Nt,rt=ot.overlapArea-Lt;return Nt=ot.area,Lt=ot.overlapArea,nt<0||rt<0?wt=1:nt+rt>0&&(wt=Ss(wt,nt/(nt+rt),.3)),wt}function Vt(Y,ot){if(w==="title")return;y||($.event(Y),o.event(Y));let nt=ot.implement,rt=Math.min(1.25,.55+nt.def.width/32);if(y||ut(Y,nt,rt),Y.type==="lower")u.burst("drop",nt.x,nt.z,{yaw:nt.yaw,width:nt.def.width});else if(Y.type==="lift")u.burst("lift",nt.x,nt.z);else if(Y.type==="wing-down"){let Rt=nt.def.sections.find(At=>At.id===Y.section);Rt&&u.burst("shake",nt.x,nt.z,{yaw:nt.yaw,a:Rt.a,b:Rt.b})}else Y.type==="bump"?s.thump(Math.min(1,Y.speed/6)):(Y.type==="corner"||Y.type==="orbit")&&Y.quality>.85?u.burst("perfect",Y.x,Y.z,Tt(Y,ot)):Y.type==="complete"&&!y&&(m.syncFromSim?.(),u.burst("complete",ot.vehicle.x,ot.vehicle.z,{polygon:v.fieldDef.polygon}),m.setHighlight?.(null),setTimeout(()=>{w==="play"&&s.startReveal()},R?0:900),setTimeout(()=>{w==="play"&&V("complete")},R?0:6400))}function Q(Y){_+=Y,w!=="pause"&&w!=="complete"&&it(Y);let ot=H(),nt=ot.vehicle,rt=ot.implement,Rt=Math.min(1,b/di),At=nt.prev??nt,Ct=rt.prev??rt;N.x=Ss(At.x,nt.x,Rt),N.z=Ss(At.z,nt.z,Rt),N.yaw=xx(At.yaw,nt.yaw,Rt),N.v=nt.v,p.group.position.set(N.x,0,N.z),p.group.rotation.y=N.yaw;let O=Ss(Ct.x,rt.x,Rt),L=Ss(Ct.z,rt.z,Rt),K=xx(Ct.yaw,rt.yaw,Rt);g.group.position.set(O,0,L),g.group.rotation.y=K;let at=w==="pause"?0:Y*S;p.update(nt,at),g.update(rt,nt,at),s.update(N,Y,{boost:Math.min(1,(S-1)/(Wf-1)),aspect:n.aspect0??1,reduced:e,visible:1-D/innerHeight}),D=Ss(D,$.inset??0,1-Math.exp(-Y/.2)),D>1?n.setViewOffset(innerWidth,innerHeight,0,D/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),u.pose(O,L,K,nt.v,nt.load,rt),rt.working&&u.emitSoil(O,L,K,rt.def?.width??10,nt.v,rt.segments(),Ot(ot)),p.exhaustPoint&&(p.exhaustPoint(C),u.emitExhaust(C.x,C.y,C.z,nt.load,nt.power));let dt={dt:at,time:_,camera:n,focus:N};f.update(dt),dt.time=ot.time,m.update(dt),u.update(at,n),x.update({dt:Y,sim:ot,visible:w==="play"&&!y&&!M&&S<1.5}),v.field.progress>.9&&!y&&w==="play"&&(I&31)===0&&m.setHighlight?.(v.field.remainingPatches()),$.frame({sim:ot,speedKmh:Math.abs(nt.v)*3.6,timeScale:S,paused:w==="pause",assist:c,cruise:T,fps:E,mode:w}),o.frame({rpm:nt.rpm,load:nt.load,v:nt.v,working:rt.working,width:rt.def?.width??10,unfolding:Object.values(rt.wings).some(Mt=>Mt.t>.001&&Mt.t<.999),timeScale:w==="replay"?Math.min(S,Wf):S,mode:w}),t.render(d,n),I++}function yt(){let Y=innerWidth,ot=innerHeight;n.aspect0=Y/ot,A=Math.min(devicePixelRatio||1,a==="low"?1.25:2)*st,t.setPixelRatio(A),t.setSize(Y,ot,!1)}let st=1;function xt(Y){E=Ss(E,1/Math.max(Y,.001),.05),P=E<45?P+Y:0,P>2.5&&st>.55&&(st*=.82,P=0,yt())}addEventListener("resize",yt),B.preview({}),V("title"),yt(),(Ms.has("play")||Ms.has("auto"))&&B.start();let ft=performance.now();function z(Y){if(requestAnimationFrame(z),R)return;let ot=Math.min(.05,(Y-ft)/1e3);ft=Y,!document.hidden&&(xt(ot),Q(ot))}requestAnimationFrame(z),window.__game={api:B,rig:s,renderer:t,get fx(){return u},get sim(){return v},get mode(){return w},get surface(){return m},get guide(){return x},get fps(){return E},get timeScale(){return S},get replaying(){return y},manual(Y){R=Y,ft=performance.now()},frame:Q,setForced(Y){F=Y},setPilot(Y){M=Y?gh(v):null},run(Y,ot=1/60){for(let nt=0;nt<Y;nt+=ot)Q(ot)},fastForward(Y){for(let ot=0;ot<Y/di&&!v.finished;ot++)bt(di),v.step(mt,di),(ot&4095)===0&&Z(v,!0);Z(v,!0);for(let ot of v.events)Vt(ot,v);v.events.length=0,G()}}}ew();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
