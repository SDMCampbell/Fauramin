(()=>{var tp=0,Zu=1,ep=2;var Vs=1,np=2,Fr=3,cs=0,un=1,ve=2,Gi=0,Ur=1,Ku=2,Ju=3,ju=4,oc=5;var Wi=100,ip=101,sp=102,rp=103,op=104,ap=200,lp=201,cp=202,hp=203,Qu=204,td=205,ia=206,sa=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,wl=0,Sl=1,br=2,Mr=3,El=4,Tl=5,Al=6,Rl=7,ac=0,vp=1,_p=2,Ei=0,ed=1,nd=2,id=3,ra=4,sd=5,rd=6,od=7,zu="attached",yp="detached",ad=300,Xi=301,hs=302,oa=303,aa=304,is=1e3,xn=1001,Cl=1002,Te=1003,lc=1004;var ld=1005;var De=1006,bp=1007;var In=1008;var Ge=1009,cd=1010,hd=1011,zr=1012,cc=1013,ci=1014,Ln=1015,Vn=1016,hc=1017,uc=1018,Gs=1020,ud=35902,dd=35899,fd=1021,pd=1022,en=1023,yi=1026,Ti=1027,us=1028,dc=1029,ds=1030,fc=1031;var pc=1033,la=33776,ca=33777,ha=33778,ua=33779,mc=35840,gc=35841,xc=35842,vc=35843,_c=36196,yc=37492,bc=37496,Mc=37488,wc=37489,da=37490,Sc=37491,Ec=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,kc=37817,Nc=37818,Fc=37819,Uc=37820,zc=37821,Oc=36492,Bc=36494,Hc=36495,Vc=36283,Gc=36284,fa=36285,Wc=36286;var wo=2300,Pl=2301,bl=2302,Ou=2303,Bu=2400,Hu=2401,Vu=2402;var Mp=3200,md=3201;var pa=0,wp=1,Dn="",Tn="srgb",So="srgb-linear",Eo="linear",we="srgb";var Ml=7680;var Sp=519,Ep=512,Tp=513,Ap=514,gd=515,Rp=516,Cp=517,xd=518,vd=519,_d=35044,hi=35048;var Or="300 es",$n=2e3,wr=2001;function kx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Nx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nx.Float16Array=Float16Array);function Fx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function To(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pp(){let s=To("canvas");return s.style.display="block",s}var c0={},Sr=null;function Ao(...s){let t="THREE."+s.shift();Sr?Sr("log",t,...s):console.log(t,...s)}function Ip(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=Ip(s);let t="THREE."+s.shift();if(Sr)Sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=Ip(s);let t="THREE."+s.shift();if(Sr)Sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _i(...s){let t=s.join(" ");t in c0||(c0[t]=!0,se(...s))}function Lp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dp={[wl]:wl,[br]:Al,[El]:El,[Mr]:Tl,[Sl]:Sl,[Al]:br,[Rl]:Rl,[Tl]:Mr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,Il=180/Math.PI;function qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Ux(s,t){return(s%t+t)%t}function cu(s,t,e){return(1-e)*s+e*t}function Xc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function qc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Np(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],m=r[o+1],u=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==m||h!==u){let p=l*d+c*m+h*u+f*v;p<0&&(d=-d,m=-m,u=-u,v=-v,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+m*a,h=h*g+u*a,f=f*g+v*a}else{l=l*g+d*a,c=c*g+m*a,h=h*g+u*a,f=f*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],d=r[o+1],m=r[o+2],u=r[o+3];return t[e]=a*u+h*f+l*m-c*d,t[e+1]=l*u+h*d+c*f-a*m,t[e+2]=c*u+h*m+a*d-l*f,t[e+3]=h*u-a*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),d=l(n/2),m=l(i/2),u=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*m*u,this._y=c*m*f-d*h*u,this._z=c*h*u+d*m*f,this._w=c*h*f-d*m*u;break;case"YXZ":this._x=d*h*f+c*m*u,this._y=c*m*f-d*h*u,this._z=c*h*u-d*m*f,this._w=c*h*f+d*m*u;break;case"ZXY":this._x=d*h*f-c*m*u,this._y=c*m*f+d*h*u,this._z=c*h*u+d*m*f,this._w=c*h*f-d*m*u;break;case"ZYX":this._x=d*h*f-c*m*u,this._y=c*m*f+d*h*u,this._z=c*h*u-d*m*f,this._w=c*h*f+d*m*u;break;case"YZX":this._x=d*h*f+c*m*u,this._y=c*m*f+d*h*u,this._z=c*h*u-d*m*f,this._w=c*h*f-d*m*u;break;case"XZY":this._x=d*h*f-c*m*u,this._y=c*m*f-d*h*u,this._z=c*h*u+d*m*f,this._w=c*h*f+d*m*u;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(h0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(h0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new X,h0=new Ve,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],u=n[8],v=i[0],p=i[3],g=i[6],_=i[1],M=i[4],y=i[7],w=i[2],b=i[5],x=i[8];return r[0]=o*v+a*_+l*w,r[3]=o*p+a*M+l*b,r[6]=o*g+a*y+l*x,r[1]=c*v+h*_+f*w,r[4]=c*p+h*M+f*b,r[7]=c*g+h*y+f*x,r[2]=d*v+m*_+u*w,r[5]=d*p+m*M+u*b,r[8]=d*g+m*y+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,m=c*r-o*l,u=e*f+n*d+i*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uu.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new le,u0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zx(){let s={enabled:!0,workingColorSpace:So,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?Eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[So]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),s}var xe=zx();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var or,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=To("canvas")),or.width=t.width,or.height=t.height;let i=or.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ox=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(du(i[o].image)):r.push(du(i[o]))}else r=du(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ll.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Bx=0,fu=new X,Pn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xn,i=xn,r=De,o=In,a=en,l=Ge,c=s.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=qi(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ad;Pn.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],u=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(u-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(u+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,w=(g+1)/2,b=(h+d)/4,x=(f+v)/4,S=(u+p)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-u)*(p-u)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-u)/_,this.y=(f-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends Pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,f,d,m,u,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,d,m,u,v,p)}set(t,e,n,i,r,o,a,l,c,h,f,d,m,u,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=m,g[7]=u,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*f,u=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+u*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=u+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*f,u=c*h,v=c*f;e[0]=d+v*a,e[4]=u*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-u,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*f,u=c*h,v=c*f;e[0]=d-v*a,e[4]=-o*f,e[8]=u+m*a,e[1]=m+u*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*f,u=a*h,v=a*f;e[0]=l*h,e[4]=u*c-m,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=m*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,u=a*l,v=a*c;e[0]=l*h,e[4]=v-d*f,e[8]=u*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+u,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*l,m=o*c,u=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=o*h,e[9]=m*f-u,e[2]=u*f-m,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hx,t,Vx)}lookAt(t,e,n){let i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),Wa.crossVectors(Un,Qi),i[0]=Qi.x,i[4]=Wa.x,i[8]=Un.x,i[1]=Qi.y,i[5]=Wa.y,i[9]=Un.y,i[2]=Qi.z,i[6]=Wa.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],u=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],w=n[15],b=i[0],x=i[4],S=i[8],E=i[12],T=i[1],R=i[5],I=i[9],C=i[13],F=i[2],P=i[6],k=i[10],A=i[14],D=i[3],B=i[7],W=i[11],V=i[15];return r[0]=o*b+a*T+l*F+c*D,r[4]=o*x+a*R+l*P+c*B,r[8]=o*S+a*I+l*k+c*W,r[12]=o*E+a*C+l*A+c*V,r[1]=h*b+f*T+d*F+m*D,r[5]=h*x+f*R+d*P+m*B,r[9]=h*S+f*I+d*k+m*W,r[13]=h*E+f*C+d*A+m*V,r[2]=u*b+v*T+p*F+g*D,r[6]=u*x+v*R+p*P+g*B,r[10]=u*S+v*I+p*k+g*W,r[14]=u*E+v*C+p*A+g*V,r[3]=_*b+M*T+y*F+w*D,r[7]=_*x+M*R+y*P+w*B,r[11]=_*S+M*I+y*k+w*W,r[15]=_*E+M*C+y*A+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],m=t[14],u=t[3],v=t[7],p=t[11],g=t[15],_=l*m-c*d,M=a*m-c*f,y=a*d-l*f,w=o*m-c*h,b=o*d-l*h,x=o*f-a*h;return e*(v*_-p*M+g*y)-n*(u*_-p*w+g*b)+i*(u*M-v*w+g*x)-r*(u*y-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],m=t[11],u=t[12],v=t[13],p=t[14],g=t[15],_=e*a-n*o,M=e*l-i*o,y=e*c-r*o,w=n*l-i*a,b=n*c-r*a,x=i*c-r*l,S=h*v-f*u,E=h*p-d*u,T=h*g-m*u,R=f*p-d*v,I=f*g-m*v,C=d*g-m*p,F=_*C-M*I+y*R+w*T-b*E+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return t[0]=(a*C-l*I+c*R)*P,t[1]=(i*I-n*C-r*R)*P,t[2]=(v*x-p*b+g*w)*P,t[3]=(d*b-f*x-m*w)*P,t[4]=(l*T-o*C-c*E)*P,t[5]=(e*C-i*T+r*E)*P,t[6]=(p*y-u*x-g*M)*P,t[7]=(h*x-d*y+m*M)*P,t[8]=(o*I-a*T+c*S)*P,t[9]=(n*T-e*I-r*S)*P,t[10]=(u*b-v*y+g*_)*P,t[11]=(f*y-h*b-m*_)*P,t[12]=(a*E-o*R-l*S)*P,t[13]=(e*R-n*E+i*S)*P,t[14]=(v*M-u*w-p*_)*P,t[15]=(h*w-f*M+d*_)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,m=r*h,u=r*f,v=o*h,p=o*f,g=a*f,_=l*c,M=l*h,y=l*f,w=n.x,b=n.y,x=n.z;return i[0]=(1-(v+g))*w,i[1]=(m+y)*w,i[2]=(u-M)*w,i[3]=0,i[4]=(m-y)*b,i[5]=(1-(d+g))*b,i[6]=(p+_)*b,i[7]=0,i[8]=(u+M)*x,i[9]=(p-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ar.set(i[0],i[1],i[2]).length(),a=ar.set(i[4],i[5],i[6]).length(),l=ar.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,f=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),m=(n+i)/(n-i),u,v;if(l)u=r/(o-r),v=o*r/(o-r);else if(a===$n)u=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wr)u=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),m=-(n+i)/(n-i),u,v;if(l)u=1/(o-r),v=o/(o-r);else if(a===$n)u=-2/(o-r),v=-(o+r)/(o-r);else if(a===wr)u=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new X,ii=new Yt,Hx=new X(0,0,0),Vx=new X(1,1,1),Qi=new X,Wa=new X,Un=new X,f0=new Yt,p0=new Ve,cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return f0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(f0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return p0.setFromEuler(this),this.setFromQuaternion(p0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gx=0,m0=new X,lr=new Ve,Fi=new Yt,Xa=new X,ho=new X,Wx=new X,Xx=new Ve,g0=new X(1,0,0),x0=new X(0,1,0),v0=new X(0,0,1),_0={type:"added"},qx={type:"removed"},cr={type:"childadded",child:null},pu={type:"childremoved",child:null},mu=!0,gu=!0,Ke=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new cn,n=new Ve,i=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new le}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=mu,this.matrixWorldAutoUpdate=gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(g0,t)}rotateY(t){return this.rotateOnAxis(x0,t)}rotateZ(t){return this.rotateOnAxis(v0,t)}translateOnAxis(t,e){return m0.copy(t).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(g0,t)}translateY(t){return this.translateOnAxis(x0,t)}translateZ(t){return this.translateOnAxis(v0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ho,Xa,this.up):Fi.lookAt(Xa,ho,this.up),this.quaternion.setFromRotationMatrix(Fi),i&&(Fi.extractRotation(i.matrixWorld),lr.setFromRotationMatrix(Fi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_0),cr.child=t,this.dispatchEvent(cr),cr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qx),pu.child=t,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_0),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,Wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Xx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu=t}};Ke.DEFAULT_UP=new X(0,1,0);var Oe=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,u=.005;c.inputState.pinching&&d>m+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($x)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function xu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Ux(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xu(o,r,t+1/3),this.g=xu(o,r,t),this.b=xu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return xe.workingToColorSpace(gn.copy(this),t),Math.round(pe(gn.r*255,0,255))*65536+Math.round(pe(gn.g*255,0,255))*256+Math.round(pe(gn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Tn){xe.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ps),si.s===0&&(si.h=Ps.h),Ps.s===0&&(Ps.h=si.h);let n=cu(si.h,Ps.h,e),i=cu(si.s,Ps.s,e),r=cu(si.l,Ps.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qt;qt.NAMES=Fp;var Po=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new X,Ui=new X,vu=new X,zi=new X,hr=new X,ur=new X,y0=new X,_u=new X,yu=new X,bu=new X,Mu=new ne,wu=new ne,Su=new ne,Io=class s{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ri.subVectors(i,e),Ui.subVectors(n,e),vu.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Ui),l=ri.dot(vu),c=Ui.dot(Ui),h=Ui.dot(vu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-a*h)*d,u=(o*h-a*l)*d;return r.set(1-m-u,u,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Mu.setScalar(0),wu.setScalar(0),Su.setScalar(0),Mu.fromBufferAttribute(t,e),wu.fromBufferAttribute(t,n),Su.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Mu,r.x),o.addScaledVector(wu,r.y),o.addScaledVector(Su,r.z),o}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),Ui.subVectors(t,e),ri.cross(Ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ri.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;hr.subVectors(i,n),ur.subVectors(r,n),_u.subVectors(t,n);let l=hr.dot(_u),c=ur.dot(_u);if(l<=0&&c<=0)return e.copy(n);yu.subVectors(t,i);let h=hr.dot(yu),f=ur.dot(yu);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(hr,o);bu.subVectors(t,r);let m=hr.dot(bu),u=ur.dot(bu);if(u>=0&&m<=u)return e.copy(r);let v=m*c-l*u;if(v<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ur,a);let p=h*u-m*f;if(p<=0&&f-h>=0&&m-u>=0)return y0.subVectors(r,i),a=(f-h)/(f-h+(m-u)),e.copy(i).addScaledVector(y0,a);let g=1/(p+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(uo),$a.subVectors(this.max,uo),dr.subVectors(t.a,uo),fr.subVectors(t.b,uo),pr.subVectors(t.c,uo),!Eu(Yx,dr,fr,pr,$a)))return!1;ts.subVectors(fr,dr),es.subVectors(pr,fr),Is.subVectors(dr,pr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Is.z,Is.y,ts.z,0,-ts.x,es.z,0,-es.x,Is.z,0,-Is.x,-ts.y,ts.x,0,-es.y,es.x,0,-Is.y,Is.x,0];return Eu(e,dr,fr,pr,$a)?(Ya.crossVectors(ts,es),e=[Ya.x,Ya.y,Ya.z],Eu(e,dr,fr,pr,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new X,new X,new X,new X,new X,new X,new X,new X],oi=new X,qa=new li,dr=new X,fr=new X,pr=new X,ts=new X,es=new X,Is=new X,uo=new X,$a=new X,Ya=new X,Ls=new X,Yx=[1,0,0,0,1,0,0,0,1];function Eu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new X,Za=new Ut,Zx=0,qe=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_d,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.array)}};var Fs=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kx=new li,fo=new X,Tu=new X,hn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Tu)),this.expandByPoint(fo.copy(t.center).sub(Tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jx=0,qn=new Yt,Au=new Ke,mr=new X,zn=new li,po=new li,xi=new X,Ka=new X,Ja=new X,_e=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kx(t)?Us:Fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,zn.min),Ja.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Ka.addVectors(zn.min,po.min),Ja.addVectors(zn.max,po.max),zn.expandByPoint(Ka),zn.expandByPoint(Ja)):(zn.expandByPoint(po.min),zn.expandByPoint(po.max))}zn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),xi.add(mr)),i=Math.max(i,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new X,l[E]=new X;let h=new X,f=new X,d=new X,m=new Ut,u=new Ut,v=new Ut,p=new X,g=new X;function _(E,T,R){c[E]=c[T]=c[R]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),m.fromBufferAttribute(r,E),u.fromBufferAttribute(r,T),v.fromBufferAttribute(r,R),f.sub(h),d.sub(h),u.sub(m),v.sub(m);let I=1/(u.x*v.y-v.x*u.y);isFinite(I)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(I),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-v.x).multiplyScalar(I),a[E].add(p),a[T].add(p),a[R].add(p),l[E].add(g),l[T].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let R=M[E],I=R.start,C=R.count;for(let F=I,P=Math.min(t.count,I+C);F<P;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new X,w=new X,b=new X,x=new X;function S(E){b.fromBufferAttribute(i,E),x.copy(b);let T=a[E];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,T);let I=w.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,I)}for(let E=0,T=n.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let d=0,m=t.count;d<m;d+=3){let u=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),m=0,u=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let g=0;g<h;g++)d[u++]=c[m++]}return new qe(d,h,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_d,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=b0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=b0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function b0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var En=new X,Cn=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.data.array)}},Ru=new X,jx=new X,Qx=new le,ai=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ru.subVectors(n,e).cross(jx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ru),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qx.getNormalMatrix(t),i=this.coplanarPoint(Ru).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t1=0,Mi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Ur,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=td,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new X,Cu=new X,ja=new X,Qa=new X,Ar=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cu.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(Cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-o*o),f,d,m,u;if(h>0)if(f=o*l-a,d=o*a-l,u=r*h,f>=0)if(d>=-u)if(d<=u){let v=1/h;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-u?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=u?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Cu).addScaledVector(ja,d),m}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,m=t.z-o.z,u=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,E,T,R,I,C,F,P,k,A,D;if(y>=w&&y>=b?(E=l,I=f,P=u,D=g,l>=0?(x=c,S=h,T=d,R=m,C=v,F=p,k=_,A=M):(x=h,S=c,T=m,R=d,C=p,F=v,k=M,A=_)):w>=b?(E=c,I=d,P=v,D=_,c>=0?(x=h,S=l,T=m,R=f,C=p,F=u,k=M,A=g):(x=l,S=h,T=f,R=m,C=u,F=p,k=g,A=M)):(E=h,I=m,P=p,D=M,h>=0?(x=l,S=c,T=f,R=d,C=u,F=v,k=g,A=_):(x=c,S=l,T=d,R=f,C=v,F=u,k=_,A=g)),E===0)return null;let B=x/E,W=S/E,V=1/E,O=T-B*I,H=R-W*I,z=C-B*P,Y=F-W*P,it=k-B*D,j=A-W*D,rt=it*Y-j*z,mt=O*j-H*it,Mt=z*H-Y*O;if(i){if(rt<0||mt<0||Mt<0)return null}else if((rt<0||mt<0||Mt<0)&&(rt>0||mt>0||Mt>0))return null;let st=rt+mt+Mt;if(st===0)return null;let lt=V*(rt*I+mt*P+Mt*D);return(st>0?lt<0:lt>0)?null:this.at(lt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},M0=new Yt,Ds=new Ar,tl=new hn,w0=new X,el=new X,nl=new X,il=new X,S0=new X,E0=new X,T0=new X,sl=new Ut,rl=new Ut,ol=new Ut,Pu=new ne,al=new ne,A0=new X,ll=new X,me=class extends Ke{constructor(t=new _e,e=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){al.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Pu.fromBufferAttribute(o[c],e),a?al.addScaledVector(Pu,f):al.addScaledVector(Pu.sub(n),f))}n.add(al)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(tl.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(tl,w0)===null||Ds.origin.distanceToSquared(w0)>(t.far-t.near)**2))&&(M0.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(M0),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,v=d.length;u<v;u++){let p=d[u],g=o[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=M;y<w;y+=3){let b=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=cl(this,g,t,n,c,h,f,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=u,g=v;p<g;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);i=cl(this,o,t,n,c,h,f,_,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,v=d.length;u<v;u++){let p=d[u],g=o[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=M;y<w;y+=3){let b=y,x=y+1,S=y+2;i=cl(this,g,t,n,c,h,f,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=u,g=v;p<g;p+=3){let _=p,M=p+1,y=p+2;i=cl(this,o,t,n,c,h,f,_,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function e1(s,t,e,n,i,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===cs,a),l===null)return null;ll.copy(a),ll.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:s}}function cl(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,el),s.getVertexAttribute("position",l,nl),s.getVertexAttribute("position",c,il);let h=e1(s,t,e,n,el,nl,il,A0);if(h){let f=new X;Io.getBarycoord(A0,el,nl,il,f),i&&(s.getVertexAttribute("uv",a,sl),s.getVertexAttribute("uv",l,rl),s.getVertexAttribute("uv",c,ol),h.uv=new Ut().addScaledVector(sl,f.x).addScaledVector(rl,f.y).addScaledVector(ol,f.z)),r&&(s.getVertexAttribute("uv1",a,sl),s.getVertexAttribute("uv1",l,rl),s.getVertexAttribute("uv1",c,ol),h.uv1=new Ut().addScaledVector(sl,f.x).addScaledVector(rl,f.y).addScaledVector(ol,f.z)),o&&(s.getVertexAttribute("normal",a,S0),s.getVertexAttribute("normal",l,E0),s.getVertexAttribute("normal",c,T0),h.normal=new X().addScaledVector(S0,f.x).addScaledVector(E0,f.y).addScaledVector(T0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};Io.getNormal(el,nl,il,d.normal),h.face=d,h.barycoord=f}return h}var mo=new ne,R0=new ne,C0=new ne,P0=new ne,go=new ne,hl=new X,Iu=new hn,I0=new Yt,Lu=new Ar,Lo=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hl),this.boundingBox.expandByPoint(hl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,hl),this.boundingSphere.expandByPoint(hl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Iu.copy(this.boundingSphere),Iu.applyMatrix4(i),t.ray.intersectsSphere(Iu)!==!1&&(I0.copy(i).invert(),Lu.copy(t.ray).applyMatrix4(I0),!(this.boundingBox!==null&&Lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(go.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,go),n.x=go.x,n.y=go.y,n.z=go.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;R0.fromBufferAttribute(i.attributes.skinIndex,t),C0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(mo.copy(e),e.set(0,0,0,0)):(mo.set(e.x,e.y,e.z,1),e.set(0,0,0)),mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=C0.getComponent(r);if(o!==0){let a=R0.getComponent(r);P0.copy(mo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(P0,o)}}return e.isVector4&&(e.w=mo.w),e.applyMatrix4(this.bindMatrixInverse)}},Fl=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends Pn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Te,h=Te,f,d){super(null,o,a,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},L0=new Yt,n1=new Yt,Do=class s{constructor(t=[],e=[]){this.uuid=qi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:n1;L0.multiplyMatrices(a,e[r]),L0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vn(e,t,t,en,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(se("Skeleton: No bone found with UUID:",r),o=new Fl),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},wi=class extends qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Yt,D0=new Yt,ul=[],k0=new li,i1=new Yt,xo=new me,vo=new hn,_n=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),k0.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(k0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),vo.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gr),D0.multiplyMatrices(n,gr),xo.matrixWorld=D0,xo.raycast(t,ul);for(let o=0,a=ul.length;o<a;o++){let l=ul[o];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,us,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new hn,s1=new Ut(.5,.5),dl=new X,Zn=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],m=r[7],u=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,m-h,g-u,w-_).normalize(),i[1].setComponents(c+o,m+h,g+u,w+_).normalize(),i[2].setComponents(c+a,m+f,g+v,w+M).normalize(),i[3].setComponents(c-a,m-f,g-v,w-M).normalize(),n)i[4].setComponents(l,d,p,y).normalize(),i[5].setComponents(c-l,m-d,g-p,w-y).normalize();else if(i[4].setComponents(c-l,m-d,g-p,w-y).normalize(),e===$n)i[5].setComponents(c+l,m+d,g+p,w+y).normalize();else if(e===wr)i[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=s1.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(dl.x=i.normal.x>0?t.max.x:t.min.x,dl.y=i.normal.y>0?t.max.y:t.min.y,dl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},N0=new Yt,Ul=class s{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];N0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zn),n[i].setFromProjectionMatrix(N0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zn),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Rr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zl=new X,Ol=new X,F0=new Yt,_o=new Ar,fl=new hn,Du=new X,U0=new X,Bl=class extends Ke{constructor(t=new _e,e=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zl.fromBufferAttribute(e,i-1),Ol.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zl.distanceTo(Ol);t.setAttribute("lineDistance",new ee(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;F0.copy(i).invert(),_o.copy(t.ray).applyMatrix4(F0);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let v=m,p=u-1;v<p;v+=c){let g=h.getX(v),_=h.getX(v+1),M=pl(this,t,_o,l,g,_,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(u-1),p=h.getX(m),g=pl(this,t,_o,l,v,p,u-1);g&&e.push(g)}}else{let m=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let v=m,p=u-1;v<p;v+=c){let g=pl(this,t,_o,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=pl(this,t,_o,l,u-1,m,u-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pl(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(zl.fromBufferAttribute(a,i),Ol.fromBufferAttribute(a,r),e.distanceSqToSegment(zl,Ol,Du,U0)>n)return;Du.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Du);if(!(c<t.near||c>t.far))return{distance:c,point:U0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var z0=new X,O0=new X,ko=class extends Bl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)z0.fromBufferAttribute(e,i),O0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+z0.distanceTo(O0);t.setAttribute("lineDistance",new ee(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var No=class extends Pn{constructor(t=[],e=Xi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vi=class extends Pn{constructor(t,e,n=ci,i,r,o,a=Te,l=Te,c,h=yi,f=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends Vi{constructor(t,e=ci,n=Xi,i,r,o=Te,a=Te,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Uo=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cr=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,m=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,i,o,2),u("x","z","y",1,-1,t,n,-e,i,o,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function u(v,p,g,_,M,y,w,b,x,S,E){let T=y/x,R=w/S,I=y/2,C=w/2,F=b/2,P=x+1,k=S+1,A=0,D=0,B=new X;for(let W=0;W<k;W++){let V=W*R-C;for(let O=0;O<P;O++){let H=O*T-I;B[v]=H*_,B[p]=V*M,B[g]=F,c.push(B.x,B.y,B.z),B[v]=0,B[p]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(O/x),f.push(1-W/S),A+=1}}for(let W=0;W<S;W++)for(let V=0;V<x;V++){let O=d+V+P*W,H=d+V+P*(W+1),z=d+(V+1)+P*(W+1),Y=d+(V+1)+P*W;l.push(O,H,Y),l.push(H,z,Y),D+=6}a.addGroup(m,D,E),m+=D,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hl=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],m=[],u=0,v=[],p=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(m,2));function _(){let y=new X,w=new X,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let E=[],T=S/r,R=T*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,F=C*l+a,P=Math.sin(F),k=Math.cos(F);w.x=R*P,w.y=-T*n+p,w.z=R*k,f.push(w.x,w.y,w.z),y.set(P,x,k).normalize(),d.push(y.x,y.y,y.z),m.push(C,1-T),E.push(u++)}v.push(E)}for(let S=0;S<i;S++)for(let E=0;E<r;E++){let T=v[E][S],R=v[E+1][S],I=v[E+1][S+1],C=v[E][S+1];(t>0||E!==0)&&(h.push(T,R,C),b+=3),(e>0||E!==r-1)&&(h.push(R,I,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=u,b=new Ut,x=new X,S=0,E=y===!0?t:e,T=y===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,p*T,0),d.push(0,T,0),m.push(.5,.5),u++;let R=u;for(let I=0;I<=i;I++){let F=I/i*l+a,P=Math.cos(F),k=Math.sin(F);x.x=E*k,x.y=p*T,x.z=E*P,f.push(x.x,x.y,x.z),d.push(0,T,0),b.x=P*.5+.5,b.y=k*.5*T+.5,m.push(b.x,b.y),u++}for(let I=0;I<i;I++){let C=w+I,F=R+I;y===!0?h.push(F,F+1,C):h.push(F+1,F,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class s extends Hl{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new X,y=new X,w=new X;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],y),m(e[b+2],w),l(M,y,w,_)}function l(_,M,y,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let E=_.clone().lerp(y,S/b),T=M.clone().lerp(y,S/b),R=b-S;for(let I=0;I<=R;I++)I===0&&S===b?x[S][I]=E:x[S][I]=E.clone().lerp(T,I/R)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let T=Math.floor(E/2);E%2===0?(d(x[S][T+1]),d(x[S+1][T]),d(x[S][T])):(d(x[S][T+1]),d(x[S+1][T+1]),d(x[S+1][T]))}}function c(_){let M=new X;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new X;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(y,1-w)}u(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],w=o[_+4],b=Math.max(M,y,w),x=Math.min(M,y,w);b>.9&&x<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function m(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function u(){let _=new X,M=new X,y=new X,w=new X,b=new Ut,x=new Ut,S=new Ut;for(let E=0,T=0;E<r.length;E+=9,T+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),w.copy(_).add(M).add(y).divideScalar(3);let R=p(w);v(b,T+0,_,R),v(x,T+2,M,R),v(S,T+4,y,R)}}function v(_,M,y,w){w<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,i=[],r=[],o=[],a=new X,l=new Yt;for(let m=0;m<=t;m++){let u=m/t;i[m]=this.getTangentAt(u,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(pe(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,u))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],m*u)),o[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends On{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*f+this.aX,c=d*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends Pr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var B0=new X,H0=new X,ku=new yd,Nu=new yd,Fu=new yd,Ir=class extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new X){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(H0.subVectors(i[0],i[1]).add(i[0]),c=H0);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(B0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=B0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),u<1e-4&&(u=v),p<1e-4&&(p=v),ku.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,u,v,p),Nu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,u,v,p),Fu.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,u,v,p)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Nu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Fu.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(ku.calc(l),Nu.calc(l),Fu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new X().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function V0(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function r1(s,t){let e=1-s;return e*e*t}function o1(s,t){return 2*(1-s)*s*t}function a1(s,t){return s*s*t}function bo(s,t,e,n){return r1(s,t)+o1(s,e)+a1(s,n)}function l1(s,t){let e=1-s;return e*e*e*t}function c1(s,t){let e=1-s;return 3*e*e*s*t}function h1(s,t){return 3*(1-s)*s*s*t}function u1(s,t){return s*s*s*t}function Mo(s,t,e,n,i){return l1(s,t)+c1(s,e)+h1(s,n)+u1(s,i)}var Bo=class extends On{constructor(t=new Ut,e=new Ut,n=new Ut,i=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,i.x,r.x,o.x,a.x),Mo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends On{constructor(t=new X,e=new X,n=new X,i=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,i.x,r.x,o.x,a.x),Mo(t,i.y,r.y,o.y,a.y),Mo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends On{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends On{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends On{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(bo(t,i.x,r.x,o.x),bo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends On{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(bo(t,i.x,r.x,o.x),bo(t,i.y,r.y,o.y),bo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(V0(a,l.x,c.x,h.x,f.x),V0(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ut().fromArray(i))}return this}},G0=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Ir,CubicBezierCurve:Bo,CubicBezierCurve3:Gl,EllipseCurve:Pr,LineCurve:Ho,LineCurve3:Wl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Xl,SplineCurve:Go}),ql=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new G0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new G0[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Wo=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Vo(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Bo(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Pr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class extends Wo{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wo().fromJSON(i))}return this}};function d1(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Up(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x1(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,f=l;for(let d=e;d<i;d+=e){let m=s[d],u=s[d+1];m<a&&(a=m),u<l&&(l=u),m>h&&(h=m),u>f&&(f=u)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Xo(r,o,e,a,l,c,0),o}function Up(s,t,e,n,i){let r;if(i===R1(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=W0(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=W0(o/n|0,s[o],s[o+1],r);return r&&Dr(r,r.next)&&($o(r),r=r.next),r}function zs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||ze(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&M1(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p1(s,n,i,r):f1(s)){t.push(l.i,s.i,c.i),$o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m1(zs(s),t),Xo(s,t,e,n,i,r,2)):o===2&&g1(s,t,e,n,i,r):Xo(zs(s),t,e,n,i,r,1);break}}}function f1(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),f=Math.min(a,l,c),d=Math.max(i,r,o),m=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=f&&u.y<=m&&yo(i,a,r,l,o,c,u.x,u.y)&&ze(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function p1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ze(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,d=o.y,m=Math.min(a,l,c),u=Math.min(h,f,d),v=Math.max(a,l,c),p=Math.max(h,f,d),g=Gu(m,u,t,e,n),_=Gu(v,p,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=m&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==o&&yo(a,h,l,f,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=v&&y.y>=u&&y.y<=p&&y!==i&&y!==o&&yo(a,h,l,f,c,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==o&&yo(a,h,l,f,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=v&&y.y>=u&&y.y<=p&&y!==i&&y!==o&&yo(a,h,l,f,c,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m1(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Dr(n,i)&&Op(n,e,e.next,i)&&qo(n,i)&&qo(i,n)&&(t.push(n.i,e.i,i.i),$o(e),$o(e.next),e=s=i),e=e.next}while(e!==s);return zs(e)}function g1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E1(o,a)){let l=Bp(o,a);o=zs(o,o.next),l=zs(l,l.next),Xo(o,t,e,n,i,r,0),Xo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x1(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Up(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(S1(c))}i.sort(v1);for(let r=0;r<i.length;r++)e=_1(i[r],e);return e}function v1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _1(s,t){let e=y1(s,t);if(!e)return t;let n=Bp(e,s);return zs(n,n.next),zs(e,e.next)}function y1(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Dr(s,e))return e;do{if(Dr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);qo(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&b1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function b1(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function M1(s,t,e,n){let i=s;do i.z===0&&(i.z=Gu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,w1(i)}function w1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Gu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function S1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function zp(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function yo(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&zp(s,t,e,n,i,r,o,a)}function E1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!T1(s,t)&&(qo(s,t)&&qo(t,s)&&A1(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Dr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Dr(s,t){return s.x===t.x&&s.y===t.y}function Op(s,t,e,n){let i=gl(ze(s,t,e)),r=gl(ze(s,t,n)),o=gl(ze(e,n,s)),a=gl(ze(e,n,t));return!!(i!==r&&o!==a||i===0&&ml(s,e,t)||r===0&&ml(s,n,t)||o===0&&ml(e,s,n)||a===0&&ml(e,t,n))}function ml(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gl(s){return s>0?1:s<0?-1:0}function T1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Op(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qo(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function A1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Bp(s,t){let e=Wu(s.i,s.x,s.y),n=Wu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function W0(s,t,e,n){let i=Wu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Xu=class{static triangulate(t,e,n=2){return d1(t,e,n)}},Yn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];X0(t),q0(n,t);let o=t.length;e.forEach(X0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,q0(n,e[l]);let a=Xu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function X0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function q0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Os=class s extends Oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Yo=class s extends Oo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Si=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,m=[],u=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*d-o;for(let M=0;M<c;M++){let y=M*f-r;u.push(y,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;m.push(M,y,b),m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zo=class s extends _e{constructor(t=new Lr([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(h){let f=i.length/3,d=h.extractPoints(e),m=d.shape,u=d.holes;Yn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=u.length;p<g;p++){let _=u[p];Yn.isClockWise(_)===!0&&(u[p]=_.reverse())}let v=Yn.triangulateShape(m,u);for(let p=0,g=u.length;p<g;p++){let _=u[p];m=m.concat(_)}for(let p=0,g=m.length;p<g;p++){let _=m[p];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){let _=v[p],M=_[0]+f,y=_[1]+f,w=_[2]+f;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return C1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function C1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ko=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,d=new X,m=[],u=[],v=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=o+M*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=i+E*r;f.x=-b*Math.cos(T),f.y=w,f.z=b*Math.sin(T),u.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(E+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],w=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ws(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if($0(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($0(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=Ws(s[e]);for(let i in n)t[i]=n[i]}return t}function $0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function P1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Hp={clone:Ws,merge:yn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=P1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bs=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kr=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hu:r=t,a=2*e-n;break;case Vu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:o=t,l=2*n-e;break;case Vu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,u=(n-e)/(i-e),v=u*u,p=v*u,g=-d*p+2*d*v-d*u,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*u+1,M=(-1-m)*p+(1.5+m)*v+.5*u,y=m*p-m*v;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[c+w]+M*o[l+w]+y*o[f+w];return r}},Zl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Kl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends os{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(n-e)/(i-e),v=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*u;return r}let d=a*2,m=t-1;for(let u=0;u!==a;++u){let v=o[c+u],p=o[l+u],g=m*d+u*2,_=f[g],M=f[g+1],y=t*d+u*2,w=h[y],b=h[y+1],x=k1(n,e,_,w,i);r[u]=Vp(x,v,M,b,p)}return r}};function Vp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function D1(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function k1(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Vp(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=D1(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),xl(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case Ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;xl(this.settings)&&(Y0(this.settings.inTangents,t),Y0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;xl(this.settings)&&(Z0(this.settings.inTangents,t),Z0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Fx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let u=0;u!==n;++u){let v=e[f+u];if(v!==e[d+u]||v!==e[m+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,xl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Y0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Z0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Pl;var as=class extends Bn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=wo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};jl.prototype.ValueTypeName="color";var Ql=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Ql.prototype.ValueTypeName="number";var tc=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jo=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Bn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=wo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],u=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qo=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uu=new Yt,K0=new X,J0=new X,sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;K0.setFromMatrixPosition(t.matrixWorld),e.position.copy(K0),J0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(J0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new X,_l=new Ve,vi=new X,ta=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,_l,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vl,_l,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ns=new X,j0=new Ut,Q0=new Ut,An=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,j0,Q0),e.subVectors(Q0,j0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qu=class extends sc{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new qu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hn=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},na=class extends ss{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var vr=-90,_r=1,Nr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new An(vr,_r,t,e);i.layers=this.layers,this.add(i);let r=new An(vr,_r,t,e);r.layers=this.layers,this.add(r);let o=new An(vr,_r,t,e);o.layers=this.layers,this.add(o);let a=new An(vr,_r,t,e);a.layers=this.layers,this.add(a);let l=new An(vr,_r,t,e);l.layers=this.layers,this.add(l);let c=new An(vr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},rc=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",N1=new RegExp("["+Md+"]","g"),wd="[^"+Md+"]",F1="[^"+Md.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",wd),z1=/(WCOD+)?/.source.replace("WCOD",F1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),H1=new RegExp("^"+U1+z1+O1+B1+"$"),V1=["material","materials","bones","map"],yl=["__proto__","constructor","prototype"],$u=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(t){let e=H1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);V1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(yl.includes(n)||yl.includes(e.objectIndex)||yl.includes(i)||yl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=$u;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vw=new Float32Array(1);var Yu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Sd(s,t,e,n){let i=G1(n);switch(e){case fd:return s*t;case us:return s*t/i.components*i.byteLength;case dc:return s*t/i.components*i.byteLength;case ds:return s*t*2/i.components*i.byteLength;case fc:return s*t*2/i.components*i.byteLength;case pd:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case pc:return s*t*4/i.components*i.byteLength;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:case vc:return Math.max(s,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(s,8)*Math.max(t,8)/2;case _c:case yc:case Mc:case wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bc:case da:case Sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Bc:case Hc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vc:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fa:case Wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(s){switch(s){case Ge:case cd:return{byteLength:1,components:1};case zr:case hd:case Vn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ci:case cc:case Ln:return{byteLength:4,components:1};case ud:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function X1(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,f),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,f);else{d.sort(i);let m=0;for(let u=1;u<d.length;u++){let v=d[m],p=d[u];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,d[m]=p)}d.length=m+1;for(let u=0,v=d.length;u<v;u++){let p=d[u];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uv=`#ifdef USE_ANISOTROPY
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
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
#endif`,Gv=`uniform sampler2D dfgLUT;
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
}`,Wv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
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
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform float backgroundBlurriness;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,fy=`#define PHONG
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
}`,py=`#define PHONG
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
}`,my=`#define STANDARD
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
}`,gy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,vy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,yy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:q1,alphahash_pars_fragment:$1,alphamap_fragment:Y1,alphamap_pars_fragment:Z1,alphatest_fragment:K1,alphatest_pars_fragment:J1,aomap_fragment:j1,aomap_pars_fragment:Q1,batching_pars_vertex:tv,batching_vertex:ev,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:xv,displacementmap_vertex:vv,emissivemap_fragment:_v,emissivemap_pars_fragment:yv,colorspace_fragment:bv,colorspace_pars_fragment:Mv,envmap_fragment:wv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:Ev,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Uv,envmap_vertex:Av,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Pv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Fv,lights_toon_fragment:zv,lights_toon_pars_fragment:Ov,lights_phong_fragment:Bv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:qv,lightprobes_pars_fragment:$v,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Jv,map_fragment:jv,map_pars_fragment:Qv,map_particle_fragment:t_,map_particle_pars_fragment:e_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:o_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:h_,normal_pars_fragment:u_,normal_pars_vertex:d_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:v_,opaque_fragment:__,packing:y_,premultiplied_alpha_fragment:b_,project_vertex:M_,dithering_fragment:w_,dithering_pars_fragment:S_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:R_,shadowmap_vertex:C_,shadowmask_pars_fragment:P_,skinbase_vertex:I_,skinning_pars_vertex:L_,skinning_vertex:D_,skinnormal_vertex:k_,specularmap_fragment:N_,specularmap_pars_fragment:F_,tonemapping_fragment:U_,tonemapping_pars_fragment:z_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:H_,uv_pars_vertex:V_,uv_vertex:G_,worldpos_vertex:W_,background_vert:X_,background_frag:q_,backgroundCube_vert:$_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:K_,depth_vert:J_,depth_frag:j_,distance_vert:Q_,distance_frag:ty,equirect_vert:ey,equirect_frag:ny,linedashed_vert:iy,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:oy,meshlambert_vert:ay,meshlambert_frag:ly,meshmatcap_vert:cy,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:fy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:vy,points_vert:_y,points_frag:yy,shadow_vert:by,shadow_frag:My,sprite_vert:wy,sprite_frag:Sy},xa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new No(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cr(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Gi});r.uniforms.tEquirect.value=e;let o=new me(i,r),a=e.minFilter;return e.minFilter===In&&(e.minFilter=De),new Nr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new me(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(s,t,e){return new xa(s,{minFilter:In,generateMipmaps:t,type:Vn,colorSpace:So,depthBuffer:e})}function Hr(s,t,e){return new ke({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:un,blending:Gi,depthTest:!1,depthWrite:!1})}function Wp(s){return Hr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(s){return Hr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ey=256,qp=256,Ty=512,Ad=class{constructor(t){this._cubeMapGenerator=new Zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Xc(6/r),16),Ey),a=Math.min(2*o,qp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Kc(o,!1,!1),n.texture.minFilter=De);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ay());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Xi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xc(i),qp),Ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ay(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ri={basic:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Wt.points,Wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Wt.common,Wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Wt.sprite,Wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:yn([Wt.common,Wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:yn([Wt.lights,Wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ri.physical={uniforms:yn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var $c={r:0,b:0,g:0},Ry=new Yt,dm=new le;dm.set(-1,0,0,0,1,0,0,0,1);function Cy(s,t,e,n,i,r){let o=new qt(0),a=i===!0?0:1,l,c,h=null,f=0,d=null,m=new WeakMap,u=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Xi||x===hs||x===oa||x===aa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,x=m.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;u===null&&(u=new Ad(s)),x.renderTarget=u.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let b=!1,x=v(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new me(new Cr(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Ws(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dm),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,(h!==x||f!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new Si(2,2),new ke({name:"BackgroundMaterial",uniforms:Ws(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB($c,bd(s)),e.buffers.color.setClear($c.r,$c.g,$c.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:_,dispose:y}}function Py(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(R,I,C,F,P){let k=!1,A=f(R,F,C,I);r!==A&&(r=A,c(r.object)),k=m(R,F,C,P),k&&u(R,F,C,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(R,I,C,F),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function f(R,I,C,F){let P=F.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let A=R.isInstancedMesh===!0?R.id:0,D=k[A];D===void 0&&(D={},k[A]=D);let B=D[C.id];B===void 0&&(B={},D[C.id]=B);let W=B[P];return W===void 0&&(W=d(l()),B[P]=W),W}function d(R){let I=[],C=[],F=[];for(let P=0;P<e;P++)I[P]=0,C[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:F,object:R,attributes:{},index:null}}function m(R,I,C,F){let P=r.attributes,k=I.attributes,A=0,D=C.getAttributes();for(let B in D)if(D[B].location>=0){let V=P[B],O=k[B];if(O===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),V===void 0||V.attribute!==O||O&&V.data!==O.data)return!0;A++}return r.attributesNum!==A||r.index!==F}function u(R,I,C,F){let P={},k=I.attributes,A=0,D=C.getAttributes();for(let B in D)if(D[B].location>=0){let V=k[B];V===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let O={};O.attribute=V,V&&V.data&&(O.data=V.data),P[B]=O,A++}r.attributes=P,r.attributesNum=A,r.index=F}function v(){let R=r.newAttributes;for(let I=0,C=R.length;I<C;I++)R[I]=0}function p(R){g(R,0)}function g(R,I){let C=r.newAttributes,F=r.enabledAttributes,P=r.attributeDivisors;C[R]=1,F[R]===0&&(s.enableVertexAttribArray(R),F[R]=1),P[R]!==I&&(s.vertexAttribDivisor(R,I),P[R]=I)}function _(){let R=r.newAttributes,I=r.enabledAttributes;for(let C=0,F=I.length;C<F;C++)I[C]!==R[C]&&(s.disableVertexAttribArray(C),I[C]=0)}function M(R,I,C,F,P,k,A){A===!0?s.vertexAttribIPointer(R,I,C,P,k):s.vertexAttribPointer(R,I,C,F,P,k)}function y(R,I,C,F){v();let P=F.attributes,k=C.getAttributes(),A=I.defaultAttributeValues;for(let D in k){let B=k[D];if(B.location>=0){let W=P[D];if(W===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let V=W.normalized,O=W.itemSize,H=t.get(W);if(H===void 0)continue;let z=H.buffer,Y=H.type,it=H.bytesPerElement,j=Y===s.INT||Y===s.UNSIGNED_INT||W.gpuType===cc;if(W.isInterleavedBufferAttribute){let rt=W.data,mt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Mt=W.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)g(B.location+st,rt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let st=0;st<B.locationSize;st++)p(B.location+st);s.bindBuffer(s.ARRAY_BUFFER,z);for(let st=0;st<B.locationSize;st++)M(B.location+st,O/B.locationSize,Y,V,mt*it,(Mt+O/B.locationSize*st)*it,j)}else{if(W.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)g(B.location+rt,W.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let rt=0;rt<B.locationSize;rt++)p(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,z);for(let rt=0;rt<B.locationSize;rt++)M(B.location+rt,O/B.locationSize,Y,V,O*it,O/B.locationSize*rt*it,j)}}else if(A!==void 0){let V=A[D];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(B.location,V);break;case 3:s.vertexAttrib3fv(B.location,V);break;case 4:s.vertexAttrib4fv(B.location,V);break;default:s.vertexAttrib1fv(B.location,V)}}}}_()}function w(){E();for(let R in n){let I=n[R];for(let C in I){let F=I[C];for(let P in F){let k=F[P];for(let A in k)h(k[A].object),delete k[A];delete F[P]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let C in I){let F=I[C];for(let P in F){let k=F[P];for(let A in k)h(k[A].object),delete k[A];delete F[P]}}delete n[R.id]}function x(R){for(let I in n){let C=n[I];for(let F in C){let P=C[F];if(P[R.id]===void 0)continue;let k=P[R.id];for(let A in k)h(k[A].object),delete k[A];delete P[R.id]}}}function S(R){for(let I in n){let C=n[I],F=R.isInstancedMesh===!0?R.id:0,P=C[F];if(P!==void 0){for(let k in P){let A=P[k];for(let D in A)h(A[D].object),delete A[D];delete P[k]}delete C[F],Object.keys(C).length===0&&delete n[I]}}}function E(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Iy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ly(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==en&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ge&&x!==Ln&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Dy(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ai,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let u=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||u===null||u.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(u,d,M,m);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,u){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,u!==!0||p===null){let g=m+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var $p=256,ky=3,Ny=20,fm=256,pm=16,Fy=3,Uy=new X,zy=new qt,Jc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(zy));let p=new Nr(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=u,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($p,Xc(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===hs?this._setSize(t.image.length===0?$p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kc(t,!1,!1),n=Math.log2(t)-ky;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Oy(),this._integrationMaterial=By());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Fy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(fm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Oy(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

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
	`)}function By(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function Hy(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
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
	`)}function Vy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===oa||m===aa)if(t.has(d)){let u=t.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let v=new xa(u.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,u=m===oa||m===aa,v=m===Xi||m===hs;if(u||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Jc(s)),p=u?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return u&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Jc(s)),p=u?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,m){return m===oa?d.mapping=Xi:m===aa&&(d.mapping=hs),d}function l(d){let m=0,u=6;for(let v=0;v<u;v++)d[v]!==void 0&&m++;return m===u}function c(d){let m=d.target;m.removeEventListener("dispose",c);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let u=e.get(m);u!==void 0&&(e.delete(m),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Gy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&_i("WebGLRenderer: "+n+" extension not supported."),i}}}function Wy(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(u=>delete i[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete i[u.id],o.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(u){let v=u.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function f(u){let v=u.index,p=u.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,M=p.count>=65535?Us:Fs,y=new M(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,E=0;S<_;S+=3){let T=x[S+0],R=x[S+1],I=x[S+2];w[E++]=T,w[E++]=R,w[E++]=R,w[E++]=I,w[E++]=I,w[E++]=T}}else{g=p.version;for(let x=0,S=0;x<_;x+=3){let E=x+0,T=x+1,R=x+2;w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=R,w[S++]=R,w[S++]=E}}y.version=g;let b=r.get(u);b&&t.remove(b),r.set(u,y)}function d(u){let v=r.get(u);if(v){let p=u.index;p!==null&&v.version<p.version&&f(u)}else f(u);return r.get(u)}function m(){for(let u in i){let v=i[u].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Xy(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=d[p];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $y(s,t,e){let n=new WeakMap,i=new ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;m===!0&&(M=1),u===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*f),x=new Ro(b,y,w,f);x.type=Ln,x.needsUpdate=!0;let S=M*4;for(let T=0;T<f;T++){let R=p[T],I=g[T],C=_[T],F=y*w*4*T;for(let P=0;P<R.count;P++){let k=P*S;m===!0&&(i.fromBufferAttribute(R,P),b[F+k+0]=i.x,b[F+k+1]=i.y,b[F+k+2]=i.z,b[F+k+3]=0),u===!0&&(i.fromBufferAttribute(I,P),b[F+k+4]=i.x,b[F+k+5]=i.y,b[F+k+6]=i.z,b[F+k+7]=0),v===!0&&(i.fromBufferAttribute(C,P),b[F+k+8]=i.x,b[F+k+9]=i.y,b[F+k+10]=i.z,b[F+k+11]=C.itemSize===4?i.w:1)}}d={count:f,texture:x,size:new Ut(y,w)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let u=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yy(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zy={[ed]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[od]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function Ky(s,t,e,n,i,r){let o=new Rn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let f=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,f),m=new Hs(-1,1,1,-1,0,1),u=null,v=null,p=!1,g,_=null,M=[],y=!1,w=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new Rn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Vi(x,S),r===!0&&(c.format=Ti,c.type=Gs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(x,S),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Ei&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,E=x.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let E=o,T=a;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(b,T,E,S),I.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(u!==b.outputColorSpace||v!==b.toneMapping){u=b.outputColorSpace,v=b.toneMapping,f.defines={},xe.getTransfer(u)===we&&(f.defines.SRGB_TRANSFER="");let R=Zy[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(d,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var mm=new Pn,gm=new Vi(1,1),xm=new Fo(1),vm=new Ro,_m=new kl,ym=new No,Yp=[],Zp=[],Kp=new Float32Array(16),Jp=new Float32Array(9),jp=new Float32Array(4);function Vr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yp[i];if(r===void 0&&(r=new Float32Array(i),Yp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qc(s,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function eb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;jp.set(n),s.uniformMatrix2fv(this.addr,!1,jp),sn(e,n)}}function nb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Jp.set(n),s.uniformMatrix3fv(this.addr,!1,Jp),sn(e,n)}}function ib(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Kp.set(n),s.uniformMatrix4fv(this.addr,!1,Kp),sn(e,n)}}function sb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function lb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function hb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function ub(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function th(s){return s.version===0&&(s.compareFunction=vd,s.needsUpdate=!0),s}function db(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=th(gm):r=mm,e.setTexture2D(t||r,i)}function fb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_m,i)}function pb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=th(xm):r=ym,e.setTextureCube(t||r,i)}function mb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vm,i)}function gb(s){switch(s){case 5126:return Jy;case 35664:return jy;case 35665:return Qy;case 35666:return tb;case 35674:return eb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return sb;case 35667:case 35671:return rb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return lb;case 36294:return cb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function xb(s,t){s.uniform1fv(this.addr,t)}function vb(s,t){let e=Vr(t,this.size,2);s.uniform2fv(this.addr,e)}function _b(s,t){let e=Vr(t,this.size,3);s.uniform3fv(this.addr,e)}function yb(s,t){let e=Vr(t,this.size,4);s.uniform4fv(this.addr,e)}function bb(s,t){let e=Vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mb(s,t){let e=Vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wb(s,t){let e=Vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sb(s,t){s.uniform1iv(this.addr,t)}function Eb(s,t){s.uniform2iv(this.addr,t)}function Tb(s,t){s.uniform3iv(this.addr,t)}function Ab(s,t){s.uniform4iv(this.addr,t)}function Rb(s,t){s.uniform1uiv(this.addr,t)}function Cb(s,t){s.uniform2uiv(this.addr,t)}function Pb(s,t){s.uniform3uiv(this.addr,t)}function Ib(s,t){s.uniform4uiv(this.addr,t)}function Lb(s,t,e){let n=this.cache,i=t.length,r=Qc(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=th(gm):o=mm;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Db(s,t,e){let n=this.cache,i=t.length,r=Qc(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_m,r[o])}function kb(s,t,e){let n=this.cache,i=t.length,r=Qc(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=th(xm):o=ym;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Nb(s,t,e){let n=this.cache,i=t.length,r=Qc(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vm,r[o])}function Fb(s){switch(s){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return bb;case 35675:return Mb;case 35676:return wb;case 5124:case 35670:return Sb;case 35667:case 35671:return Eb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Rb;case 36294:return Cb;case 36295:return Pb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return Nb}}var Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gb(e.type)}},Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fb(e.type)}},Pd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function Qp(s,t){s.seq.push(t),s.map[t.id]=t}function Ub(s,t,e){let n=s.name,i=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qp(e,c===void 0?new Rd(a,s,t):new Cd(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Pd(a),Qp(e,f)),e=f}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ub(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function tm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var zb=37297,Ob=0;function Bb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var em=new le;function Hb(s){xe._getMatrix(em,xe.workingColorSpace,s);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Eo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bb(s.getShaderSource(t),a)}else return r}function Vb(s,t){let e=Hb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gb={[ed]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[ra]:"ACESFilmic",[rd]:"AgX",[od]:"Neutral",[sd]:"Custom"};function Wb(s,t){let e=Gb[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yc=new X;function Xb(){xe.getLuminanceCoefficients(Yc);let s=Yc.x.toFixed(4),t=Yc.y.toFixed(4),e=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function $b(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ga(s){return s!==""}function im(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(s){return s.replace(Zb,Kb)}function Kb(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Id(e)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(s){return s.replace(Jb,jb)}function jb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function om(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Qb={[Vs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function tM(s){return Qb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eM={[hs]:"ENVMAP_MODE_REFRACTION"};function nM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[ac]:"ENVMAP_BLENDING_MULTIPLY",[vp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function sM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iM[s.combine]||"ENVMAP_BLENDING_NONE"}function rM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nM(e),f=sM(e),d=qb(e),m=$b(r),u=i.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ga).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(v=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),Xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Id(o),o=im(o,e),o=sm(o,e),a=Id(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Or?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Or?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+o,M=g+p+a,y=tm(i,i.VERTEX_SHADER,_),w=tm(i,i.FRAGMENT_SHADER,M);i.attachShader(u,y),i.attachShader(u,w),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function b(T){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(u)||"",I=i.getShaderInfoLog(y)||"",C=i.getShaderInfoLog(w)||"",F=R.trim(),P=I.trim(),k=C.trim(),A=!0,D=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,y,w);else{let B=nm(i,y,"vertex"),W=nm(i,w,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+B+`
`+W)}else F!==""?se("WebGLProgram: Program Info Log:",F):(P===""||k==="")&&(D=!1);D&&(T.diagnostics={runnable:A,programLog:F,vertexShader:{log:P,prefix:v},fragmentShader:{log:k,prefix:p}})}i.deleteShader(y),i.deleteShader(w),x=new Br(i,u),S=Yb(i,u)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(u,zb)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ob++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=w,this}var oM=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=oM++,this.code=t,this.usedTimes=0}};function aM(s){return s===ds||s===da||s===fa}function lM(s,t,e,n,i,r){let o=new Co,a=new Ld,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,S,E,T,R,I){let C=T.fog,F=R.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,A=t.get(x.envMap||P,k),D=d[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=W!==void 0?W.length:0,O=0;F.morphAttributes.position!==void 0&&(O=1),F.morphAttributes.normal!==void 0&&(O=2),F.morphAttributes.color!==void 0&&(O=3);let H,z,Y,it;if(D){let Gt=Ri[D];H=Gt.vertexShader,z=Gt.fragmentShader}else{H=x.vertexShader,z=x.fragmentShader;let Gt=a.getVertexShaderStage(x),he=a.getFragmentShaderStage(x);a.update(x,Gt,he),Y=Gt.id,it=he.id}let j=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),mt=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,st=!!x.map,lt=!!x.matcap,Et=!!A,yt=Et&&A.isPMREMTexture===!0,zt=!!x.aoMap,Lt=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,Bt=!!x.normalMap,nt=!!x.displacementMap,ft=!!x.emissiveMap,St=!!x.metalnessMap,vt=!!x.roughnessMap,_t=x.anisotropy>0,G=x.clearcoat>0,Dt=x.diffuseRoughness>0,Ct=x.dispersion>0,Rt=x.retroreflectivity>0,gt=x.iridescence>0,Ot=x.sheen>0,Pt=x.transmission>0,kt=_t&&!!x.anisotropyMap,N=G&&!!x.clearcoatMap,L=G&&!!x.clearcoatNormalMap,J=G&&!!x.clearcoatRoughnessMap,at=Dt&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,xt=gt&&!!x.iridescenceThicknessMap,q=Ot&&!!x.sheenColorMap,Z=Ot&&!!x.sheenRoughnessMap,K=!!x.specularMap,ot=!!x.specularColorMap,wt=!!x.specularIntensityMap,$=Pt&&!!x.transmissionMap,ct=Pt&&!!x.thicknessMap,bt=!!x.gradientMap,Tt=!!x.alphaMap,It=x.alphaTest>0,Nt=!!x.alphaHash,Zt=!!x.extensions,At=Ei;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(At=s.toneMapping);let ce=yt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Qt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:z,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:mt,instancingColor:mt&&R.instanceColor!==null,instancingMorph:mt&&R.morphTexture!==null,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:lt,envMap:Et,envMapMode:Et&&A.mapping,envMapPMREM:yt,envMapMaxLod:yt?ce.length-1:null,envMapSize:yt?ce[0].width:null,aoMap:zt,lightMap:Lt,bumpMap:Ft,normalMap:Bt,displacementMap:nt,emissiveMap:ft,normalMapObjectSpace:Bt&&x.normalMapType===wp,normalMapTangentSpace:Bt&&x.normalMapType===pa,packedNormalMap:Bt&&x.normalMapType===pa&&aM(x.normalMap.format),metalnessMap:St,roughnessMap:vt,anisotropy:_t,anisotropyMap:kt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:L,clearcoatRoughnessMap:J,diffuseRoughness:Dt,diffuseRoughnessMap:at,dispersion:Ct,retroreflection:Rt,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:xt,sheen:Ot,sheenColorMap:q,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ot,specularIntensityMap:wt,transmission:Pt,transmissionMap:$,thicknessMap:ct,gradientMap:bt,opaque:x.transparent===!1&&x.blending===Ur&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Nt,combine:x.combine,mapUv:st&&m(x.map.channel),aoMapUv:zt&&m(x.aoMap.channel),lightMapUv:Lt&&m(x.lightMap.channel),bumpMapUv:Ft&&m(x.bumpMap.channel),normalMapUv:Bt&&m(x.normalMap.channel),displacementMapUv:nt&&m(x.displacementMap.channel),emissiveMapUv:ft&&m(x.emissiveMap.channel),metalnessMapUv:St&&m(x.metalnessMap.channel),roughnessMapUv:vt&&m(x.roughnessMap.channel),anisotropyMapUv:kt&&m(x.anisotropyMap.channel),clearcoatMapUv:N&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(x.sheenRoughnessMap.channel),specularMapUv:K&&m(x.specularMap.channel),specularColorMapUv:ot&&m(x.specularColorMap.channel),specularIntensityMapUv:wt&&m(x.specularIntensityMap.channel),transmissionMapUv:$&&m(x.transmissionMap.channel),thicknessMapUv:ct&&m(x.thicknessMap.channel),alphaMapUv:Tt&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Bt||_t),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(st||Tt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:O,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ve,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)S.push(E),S.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=d[x.type],E;if(S){let T=Ri[S];E=Hp.clone(T.uniforms)}else E=x.uniforms;return E}function M(x,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new rM(s,S,x,i),c.push(E),h.set(S,E)),E}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function cM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function am(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,u,v,p,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:m,material:u,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=m,_.material=u,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=g),t++,_}function l(d,m,u,v,p,g,_){_.reversedDepth===!0&&(p=-p);let M=a(d,m,u,v,p,g);u.transmission>0?n.push(M):u.transparent===!0?i.push(M):e.push(M)}function c(d,m,u,v,p,g){let _=a(d,m,u,v,p,g);u.transmission>0?n.unshift(_):u.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,m){e.length>1&&e.sort(d||hM),n.length>1&&n.sort(m||am),i.length>1&&i.sort(m||am)}function f(){for(let d=t,m=s.length;d<m;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function uM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new lm,s.set(n,[o])):i>=r.length?(o=new lm,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function dM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new qt};break;case"SpotLight":e={position:new X,direction:new X,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function fM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var pM=0;function mM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gM(s){let t=new dM,e=fM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,r=new Yt,o=new Yt;function a(c){let h=0,f=0,d=0,m=0,u=0,v=0,p=0,g=0,_=0,M=0,y=0,w=0,b=0,x=0,S=0,E=0;c.sort(mM);for(let R=0,I=c.length;R<I;R++){let C=c[R],F=C.color,P=C.intensity,k=C.distance,A=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ds?A=C.shadow.map.texture:A=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*P,f+=F.g*P,d+=F.b*P;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,W=e.get(C);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[u]=W,n.sunShadowMap[u]=A;let V=B.getViewportCount();for(let O=0;O<V;O++)n.sunShadowMatrix[v+O]=B.getMatrix(O),n.sunShadowCascade[v+O]=B._cascadeData[O];v+=V,u++}n.sun[m]=D,m++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,W=e.get(C);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=A,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=D,p++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(F).multiplyScalar(P),D.distance=k,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;let B=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,B.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=B.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=A,x++}_++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(F).multiplyScalar(P),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let B=C.shadow,W=e.get(C);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(P),D.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[y]=D,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==u||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=u,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=S,n.version=pM++)}function l(c,h){let f=0,d=0,m=0,u=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function cm(s){let t=new gM(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new cm(s),t.set(i,[a])):r>=o.length?(a=new cm(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`,yM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],bM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],hm=new Yt,ma=new X,Td=new X;function MM(s,t,e){let n=new Zn,i=new Ut,r=new Ut,o=new ne,a=new kr,l=new $l,c={},h=e.maxTextureSize,f={[cs]:un,[un]:cs,[ve]:ve},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:vM,fragmentShader:_M}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let u=new _e;u.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(u,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let g=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===np&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let E=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Gi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=b.length;F<P;F++){let k=b[F],A=k.shadow;if(A===void 0){se("WebGLShadowMap:",k,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let D=A.getFrameExtents();i.multiply(D),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/D.x),i.x=r.x*D.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/D.y),i.y=r.y*D.y,A.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||C===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Fr){if(k.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Rn(i.x,i.y,{format:ds,type:Vn,minFilter:De,magFilter:De,generateMipmaps:!1}),A.map.texture.name=k.name+".shadowMap",A.map.depthTexture=new Vi(i.x,i.y,Ln),A.map.depthTexture.name=k.name+".shadowMapDepth",A.map.depthTexture.format=yi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te}else k.isPointLight?(A.map=new xa(i.x),A.map.depthTexture=new Fo(i.x,ci)):(A.map=new Rn(i.x,i.y),A.map.depthTexture=new Vi(i.x,i.y,ci)),A.map.depthTexture.name=k.name+".shadowMap",A.map.depthTexture.format=yi,this.type===Vs?(A.map.depthTexture.compareFunction=B?xd:gd,A.map.depthTexture.minFilter=De,A.map.depthTexture.magFilter=De):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==i.x||A.map.height!==i.y)&&A.map.setSize(i.x,i.y);let W=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();k.isPointLight!==!0&&A.updateMatrices(k,S);let V=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let O=0;O<W;O++){let H=A.getCamera(O);if(k.isPointLight){let z=A.camera,Y=A.matrix,it=k.distance||z.far;it!==z.far&&(z.far=it,z.updateProjectionMatrix()),ma.setFromMatrixPosition(k.matrixWorld),z.position.copy(ma),Td.copy(z.position),Td.add(yM[O]),z.up.copy(bM[O]),z.lookAt(Td),z.updateMatrixWorld(),Y.makeTranslation(-ma.x,-ma.y,-ma.z),hm.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),A._frustum.setFromProjectionMatrix(hm,z.coordinateSystem,z.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,O),s.clear();else{O===0&&(s.setRenderTarget(A.map),s.clear());let z=A.getViewport(O);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),I.viewport(o)}n=A.getFrustum(O),y(x,S,H,k,V,this.type)}A.isPointLightShadow!==!0&&this.type===Fr&&_(A,S),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,T,R)};function _(b,x){let S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Rn(i.x,i.y,{format:ds,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,m,v,null)}function M(b,x,S,E){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,C=x.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let P=F[C];P===void 0&&(P=T.clone(),F[C]=P,x.addEventListener("dispose",w)),T=P}if(T.visible=x.visible,T.wireframe=x.wireframe,E===Fr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=s.properties.get(T);I.light=S}return T}function y(b,x,S,E,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Fr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let F=t.update(b),P=b.material;if(Array.isArray(P)){let k=F.groups;for(let A=0,D=k.length;A<D;A++){let B=k[A],W=P[B.materialIndex];if(W&&W.visible){let V=M(b,W,E,R);b.onBeforeShadow(s,b,x,S,F,V,B),s.renderBufferDirect(S,null,F,V,b,B),b.onAfterShadow(s,b,x,S,F,V,B)}}}else if(P.visible){let k=M(b,P,E,R);b.onBeforeShadow(s,b,x,S,F,k,null),s.renderBufferDirect(S,null,F,k,b,null),b.onAfterShadow(s,b,x,S,F,k,null)}}let C=b.children;for(let F=0,P=C.length;F<P;F++)y(C[F],x,S,E,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function wM(s,t){function e(){let $=!1,ct=new ne,bt=null,Tt=new ne(0,0,0,0);return{setMask:function(It){bt!==It&&!$&&(s.colorMask(It,It,It,It),bt=It)},setLocked:function(It){$=It},setClear:function(It,Nt,Zt,At,ce){ce===!0&&(It*=At,Nt*=At,Zt*=At),ct.set(It,Nt,Zt,At),Tt.equals(ct)===!1&&(s.clearColor(It,Nt,Zt,At),Tt.copy(ct))},reset:function(){$=!1,bt=null,Tt.set(-1,0,0,0)}}}function n(){let $=!1,ct=!1,bt=null,Tt=null,It=null;return{setReversed:function(Nt){if(ct!==Nt){let Zt=t.get("EXT_clip_control");Nt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ct=Nt;let At=It;It=null,this.setClear(At)}},getReversed:function(){return ct},setTest:function(Nt){Nt?rt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Nt){bt!==Nt&&!$&&(s.depthMask(Nt),bt=Nt)},setFunc:function(Nt){if(ct&&(Nt=Dp[Nt]),Tt!==Nt){switch(Nt){case wl:s.depthFunc(s.NEVER);break;case Sl:s.depthFunc(s.ALWAYS);break;case br:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case El:s.depthFunc(s.EQUAL);break;case Tl:s.depthFunc(s.GEQUAL);break;case Al:s.depthFunc(s.GREATER);break;case Rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Nt}},setLocked:function(Nt){$=Nt},setClear:function(Nt){It!==Nt&&(It=Nt,ct&&(Nt=1-Nt),s.clearDepth(Nt))},reset:function(){$=!1,bt=null,Tt=null,It=null,ct=!1}}}function i(){let $=!1,ct=null,bt=null,Tt=null,It=null,Nt=null,Zt=null,At=null,ce=null;return{setTest:function(Qt){$||(Qt?rt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!$&&(s.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,Gt,he){(bt!==Qt||Tt!==Gt||It!==he)&&(s.stencilFunc(Qt,Gt,he),bt=Qt,Tt=Gt,It=he)},setOp:function(Qt,Gt,he){(Nt!==Qt||Zt!==Gt||At!==he)&&(s.stencilOp(Qt,Gt,he),Nt=Qt,Zt=Gt,At=he)},setLocked:function(Qt){$=Qt},setClear:function(Qt){ce!==Qt&&(s.clearStencil(Qt),ce=Qt)},reset:function(){$=!1,ct=null,bt=null,Tt=null,It=null,Nt=null,Zt=null,At=null,ce=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},d={},m=new WeakMap,u=[],v=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,x=null,S=new qt(0,0,0),E=0,T=!1,R=null,I=null,C=null,F=null,P=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,D=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=D>=2);let W=null,V={},O=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),z=new ne().fromArray(O),Y=new ne().fromArray(H);function it($,ct,bt,Tt){let It=new Uint8Array(4),Nt=s.createTexture();s.bindTexture($,Nt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<bt;Zt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(ct+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Nt}let j={};j[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Mr),Bt(!1),nt(Zu),rt(s.CULL_FACE),Lt(Gi);function rt($){h[$]!==!0&&(s.enable($),h[$]=!0)}function mt($){h[$]!==!1&&(s.disable($),h[$]=!1)}function Mt($,ct){return $===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ct&&d[s.READ_FRAMEBUFFER]===ct?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ct),d[s.DRAW_FRAMEBUFFER]=ct,d[s.READ_FRAMEBUFFER]=ct,!0):d[$]===ct?!1:(s.bindFramebuffer($,ct),d[$]=ct,!0)}function st($){return $===s.FRAMEBUFFER&&($=s.DRAW_FRAMEBUFFER),d[$]||null}function lt($,ct){let bt=u,Tt=!1;if($){bt=m.get(ct),bt===void 0&&(bt=[],m.set(ct,bt));let It=$.textures;if(bt.length!==It.length||bt[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,Zt=It.length;Nt<Zt;Nt++)bt[Nt]=s.COLOR_ATTACHMENT0+Nt;bt.length=It.length,Tt=!0}}else bt[0]!==s.BACK&&(bt[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(bt)}function Et($){return v!==$?(s.useProgram($),v=$,!0):!1}let yt={[Wi]:s.FUNC_ADD,[ip]:s.FUNC_SUBTRACT,[sp]:s.FUNC_REVERSE_SUBTRACT};yt[rp]=s.MIN,yt[op]=s.MAX;let zt={[ap]:s.ZERO,[lp]:s.ONE,[cp]:s.SRC_COLOR,[Qu]:s.SRC_ALPHA,[fp]:s.SRC_ALPHA_SATURATE,[up]:s.DST_COLOR,[ia]:s.DST_ALPHA,[hp]:s.ONE_MINUS_SRC_COLOR,[td]:s.ONE_MINUS_SRC_ALPHA,[dp]:s.ONE_MINUS_DST_COLOR,[sa]:s.ONE_MINUS_DST_ALPHA,[pp]:s.CONSTANT_COLOR,[mp]:s.ONE_MINUS_CONSTANT_COLOR,[gp]:s.CONSTANT_ALPHA,[xp]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt($,ct,bt,Tt,It,Nt,Zt,At,ce,Qt){if($===Gi){p===!0&&(mt(s.BLEND),p=!1);return}if(p===!1&&(rt(s.BLEND),p=!0),$!==oc){if($!==g||Qt!==T){if((_!==Wi||w!==Wi)&&(s.blendEquation(s.FUNC_ADD),_=Wi,w=Wi),Qt)switch($){case Ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ku:s.blendFunc(s.ONE,s.ONE);break;case Ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ju:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",$);break}else switch($){case Ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ku:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ju:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",$);break}M=null,y=null,b=null,x=null,S.set(0,0,0),E=0,g=$,T=Qt}return}It=It||ct,Nt=Nt||bt,Zt=Zt||Tt,(ct!==_||It!==w)&&(s.blendEquationSeparate(yt[ct],yt[It]),_=ct,w=It),(bt!==M||Tt!==y||Nt!==b||Zt!==x)&&(s.blendFuncSeparate(zt[bt],zt[Tt],zt[Nt],zt[Zt]),M=bt,y=Tt,b=Nt,x=Zt),(At.equals(S)===!1||ce!==E)&&(s.blendColor(At.r,At.g,At.b,ce),S.copy(At),E=ce),g=$,T=!1}function Ft($,ct){$.side===ve?mt(s.CULL_FACE):rt(s.CULL_FACE);let bt=$.side===un;ct&&(bt=!bt),Bt(bt),$.blending===Ur&&$.transparent===!1?Lt(Gi):Lt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Tt=$.stencilWrite;a.setTest(Tt),Tt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),St($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt($){R!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),R=$)}function nt($){$!==tp?(rt(s.CULL_FACE),$!==I&&($===Zu?s.cullFace(s.BACK):$===ep?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),I=$}function ft($){$!==C&&(A&&s.lineWidth($),C=$)}function St($,ct,bt){$?(rt(s.POLYGON_OFFSET_FILL),(F!==ct||P!==bt)&&(F=ct,P=bt,o.getReversed()&&(ct=-ct,bt=-bt),s.polygonOffset(ct,bt))):mt(s.POLYGON_OFFSET_FILL)}function vt($){$?rt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function _t($){$===void 0&&($=s.TEXTURE0+k-1),W!==$&&(s.activeTexture($),W=$)}function G($,ct,bt){bt===void 0&&(W===null?bt=s.TEXTURE0+k-1:bt=W);let Tt=V[bt];Tt===void 0&&(Tt={type:void 0,texture:void 0},V[bt]=Tt),(Tt.type!==$||Tt.texture!==ct)&&(W!==bt&&(s.activeTexture(bt),W=bt),s.bindTexture($,ct||j[$]),Tt.type=$,Tt.texture=ct)}function Dt(){let $=V[W];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Ct(){try{s.compressedTexImage2D(...arguments)}catch($){oe("WebGLState:",$)}}function Rt(){try{s.compressedTexImage3D(...arguments)}catch($){oe("WebGLState:",$)}}function gt(){try{s.texSubImage2D(...arguments)}catch($){oe("WebGLState:",$)}}function Ot(){try{s.texSubImage3D(...arguments)}catch($){oe("WebGLState:",$)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch($){oe("WebGLState:",$)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch($){oe("WebGLState:",$)}}function N(){try{s.texStorage2D(...arguments)}catch($){oe("WebGLState:",$)}}function L(){try{s.texStorage3D(...arguments)}catch($){oe("WebGLState:",$)}}function J(){try{s.texImage2D(...arguments)}catch($){oe("WebGLState:",$)}}function at(){try{s.texImage3D(...arguments)}catch($){oe("WebGLState:",$)}}function et($){return f[$]!==void 0?f[$]:s.getParameter($)}function xt($,ct){f[$]!==ct&&(s.pixelStorei($,ct),f[$]=ct)}function q($){z.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),z.copy($))}function Z($){Y.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),Y.copy($))}function K($,ct){let bt=c.get(ct);bt===void 0&&(bt=new WeakMap,c.set(ct,bt));let Tt=bt.get($);Tt===void 0&&(Tt=s.getUniformBlockIndex(ct,$.name),s.uniformBlockBinding(ct,Tt,Tt),bt.set($,Tt))}function ot($,ct,bt){let It=c.get(ct).get($);l[It]!==bt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,bt),l[It]=bt)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,V={},d={},l={},m=new WeakMap,u=[],v=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,x=null,S=new qt(0,0,0),E=0,T=!1,R=null,I=null,C=null,F=null,P=null,z.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:mt,bindFramebuffer:Mt,getBoundFramebuffer:st,drawBuffers:lt,useProgram:Et,setBlending:Lt,setMaterial:Ft,setFlipSided:Bt,setCullFace:nt,setLineWidth:ft,setPolygonOffset:St,setScissorTest:vt,activeTexture:_t,bindTexture:G,unbindTexture:Dt,compressedTexImage2D:Ct,compressedTexImage3D:Rt,texImage2D:J,texImage3D:at,pixelStorei:xt,getParameter:et,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:N,texStorage3D:L,texSubImage2D:gt,texSubImage3D:Ot,compressedTexSubImage2D:Pt,compressedTexSubImage3D:kt,scissor:q,viewport:Z,reset:wt}}function SM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f=new Set,d,m=new WeakMap,u=new Set,v=new FinalizationRegistry(N=>u.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,L){return p?new OffscreenCanvas(N,L):To("canvas")}function _(N,L,J){let at=1,et=kt(N);if((et.width>J||et.height>J)&&(at=J/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(at*et.width),q=Math.floor(at*et.height);d===void 0&&(d=g(xt,q));let Z=L?g(xt,q):d;return Z.width=xt,Z.height=q,Z.getContext("2d").drawImage(N,0,0,xt,q),se("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+xt+"x"+q+")."),Z}else return"data"in N&&se("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),N;return N}function M(N){return N.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,L,J,at,et,xt=!1){if(N!==null){if(s[N]!==void 0)return s[N];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let q;at&&(q=t.get("EXT_texture_norm16"),q||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=L;if(L===s.RED&&(J===s.FLOAT&&(Z=s.R32F),J===s.HALF_FLOAT&&(Z=s.R16F),J===s.UNSIGNED_BYTE&&(Z=s.R8),J===s.UNSIGNED_SHORT&&q&&(Z=q.R16_EXT),J===s.SHORT&&q&&(Z=q.R16_SNORM_EXT)),L===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(Z=s.R8UI),J===s.UNSIGNED_SHORT&&(Z=s.R16UI),J===s.UNSIGNED_INT&&(Z=s.R32UI),J===s.BYTE&&(Z=s.R8I),J===s.SHORT&&(Z=s.R16I),J===s.INT&&(Z=s.R32I)),L===s.RG&&(J===s.FLOAT&&(Z=s.RG32F),J===s.HALF_FLOAT&&(Z=s.RG16F),J===s.UNSIGNED_BYTE&&(Z=s.RG8),J===s.UNSIGNED_SHORT&&q&&(Z=q.RG16_EXT),J===s.SHORT&&q&&(Z=q.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(Z=s.RG8UI),J===s.UNSIGNED_SHORT&&(Z=s.RG16UI),J===s.UNSIGNED_INT&&(Z=s.RG32UI),J===s.BYTE&&(Z=s.RG8I),J===s.SHORT&&(Z=s.RG16I),J===s.INT&&(Z=s.RG32I)),L===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),J===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),J===s.UNSIGNED_INT&&(Z=s.RGB32UI),J===s.BYTE&&(Z=s.RGB8I),J===s.SHORT&&(Z=s.RGB16I),J===s.INT&&(Z=s.RGB32I)),L===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),J===s.UNSIGNED_INT&&(Z=s.RGBA32UI),J===s.BYTE&&(Z=s.RGBA8I),J===s.SHORT&&(Z=s.RGBA16I),J===s.INT&&(Z=s.RGBA32I)),L===s.RGB&&(J===s.UNSIGNED_SHORT&&q&&(Z=q.RGB16_EXT),J===s.SHORT&&q&&(Z=q.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),L===s.RGBA){let K=xt?Eo:xe.getTransfer(et);J===s.FLOAT&&(Z=s.RGBA32F),J===s.HALF_FLOAT&&(Z=s.RGBA16F),J===s.UNSIGNED_BYTE&&(Z=K===we?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&q&&(Z=q.RGBA16_EXT),J===s.SHORT&&q&&(Z=q.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(N,L){let J;return N?L===null||L===ci||L===Gs?J=s.DEPTH24_STENCIL8:L===Ln?J=s.DEPTH32F_STENCIL8:L===zr&&(J=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ci||L===Gs?J=s.DEPTH_COMPONENT24:L===Ln?J=s.DEPTH_COMPONENT32F:L===zr&&(J=s.DEPTH_COMPONENT16),J}function S(N,L){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Te&&N.minFilter!==De?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function E(N){let L=new WeakRef(N);n.get(N).__ref=L,u.add(L),v.register(N,L,L)}function T(N){let L=n.get(N).__ref;L!==void 0&&(u.delete(L),v.unregister(L))}function R(N){C(N.target)}function I(N){F(N.target)}function C(N){N.removeEventListener("dispose",R),T(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function F(N){N.removeEventListener("dispose",I),T(N),D(N)}function P(){for(let N of u){let L=N.deref();L!==void 0&&(L.isRenderTarget===!0?F(L):C(L))}u.clear(),f.clear()}function k(N){let L=n.get(N);if(L.__webglInit===void 0)return;let J=N.source,at=m.get(J);if(at){let et=at[L.__cacheKey];et.usedTimes--,et.usedTimes===0&&A(N),Object.keys(at).length===0&&m.delete(J)}n.remove(N)}function A(N){let L=n.get(N);s.deleteTexture(L.__webglTexture);let J=N.source,at=m.get(J);delete at[L.__cacheKey],o.memory.textures--}function D(N){let L=n.get(N);L.__depthDisposeCallback&&L.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&C(J),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(L.__webglFramebuffer[et]))for(let xt=0;xt<L.__webglFramebuffer[et].length;xt++)s.deleteFramebuffer(L.__webglFramebuffer[et][xt]);else s.deleteFramebuffer(L.__webglFramebuffer[et]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[et])}else{if(Array.isArray(L.__webglFramebuffer))for(let et=0;et<L.__webglFramebuffer.length;et++)s.deleteFramebuffer(L.__webglFramebuffer[et]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let et=0;et<L.__webglColorRenderbuffer.length;et++)L.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[et]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let at=N.textures;for(let et=0,xt=at.length;et<xt;et++){let q=n.get(at[et]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(at[et])}n.remove(N)}let B=0;function W(){B=0}function V(){return B}function O(N){B=N}function H(){let N=B;return N>=i.maxTextures&&se("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,N}function z(N){let L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.mipmapsAutoUpdate),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function Y(N,L){let J=n.get(N);if(N.isVideoTexture&&Ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let at=N.image;if(at===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(J,N,L);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+L)}function it(N,L){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Lt(J,N,L);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+L)}function j(N,L){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Lt(J,N,L);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+L)}function rt(N,L){let J=n.get(N);if(N.version>0&&J.__version!==N.version){Ft(J,N,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+L)}let mt={[is]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[Cl]:s.MIRRORED_REPEAT},Mt={[Te]:s.NEAREST,[lc]:s.NEAREST_MIPMAP_NEAREST,[ld]:s.NEAREST_MIPMAP_LINEAR,[De]:s.LINEAR,[bp]:s.LINEAR_MIPMAP_NEAREST,[In]:s.LINEAR_MIPMAP_LINEAR},st={[Ep]:s.NEVER,[vd]:s.ALWAYS,[Tp]:s.LESS,[gd]:s.LEQUAL,[Ap]:s.EQUAL,[xd]:s.GEQUAL,[Rp]:s.GREATER,[Cp]:s.NOTEQUAL};function lt(N,L){let J=L.magFilter,at=L.minFilter;if(L.type===Ln&&L.format!==yi&&L.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((J!==Te||at!==Te&&at!==lc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Te,at=at!==Te&&at!==De&&L.mipmaps.length>0?lc:Te),s.texParameteri(N,s.TEXTURE_WRAP_S,mt[L.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,mt[L.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,mt[L.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Mt[J]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Mt[at]),L.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,st[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Te||L.minFilter!==ld&&L.minFilter!==In||L.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Et(N,L){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",R),E(L));let at=L.source,et=m.get(at);et===void 0&&(et={},m.set(at,et));let xt=z(L);if(xt!==N.__cacheKey){et[xt]===void 0&&(et[xt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),et[xt].usedTimes++;let q=et[N.__cacheKey];q!==void 0&&(et[N.__cacheKey].usedTimes--,q.usedTimes===0&&A(L)),N.__cacheKey=xt,N.__webglTexture=et[xt].texture}return J}function yt(N,L,J){return Math.floor(Math.floor(N/J)/L)}function zt(N,L,J,at){let xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,J,at,L.data);else{xt.sort((wt,$)=>wt.start-$.start);let q=0;for(let wt=1;wt<xt.length;wt++){let $=xt[q],ct=xt[wt],bt=$.start+$.count,Tt=yt(ct.start,L.width,4),It=yt($.start,L.width,4);ct.start<=bt+1&&Tt===It&&yt(ct.start+ct.count-1,L.width,4)===Tt?$.count=Math.max($.count,ct.start+ct.count-$.start):(++q,xt[q]=ct)}xt.length=q+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let wt=0,$=xt.length;wt<$;wt++){let ct=xt[wt],bt=Math.floor(ct.start/4),Tt=Math.ceil(ct.count/4),It=bt%L.width,Nt=Math.floor(bt/L.width),Zt=Tt,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,It,Nt,Zt,At,J,at,L.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Lt(N,L,J){let at=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(at=s.TEXTURE_3D);let et=Et(N,L),xt=L.source;e.bindTexture(at,N.__webglTexture,s.TEXTURE0+J);let q=n.get(xt);if(xt.version!==q.__version||et===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let At=xe.getPrimaries(xe.workingColorSpace),ce=L.colorSpace===Dn?null:xe.getPrimaries(L.colorSpace),Qt=L.colorSpace===Dn||At===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let K=_(L.image,!1,i.maxTextureSize);K=Pt(L,K);let ot=r.convert(L.format,L.colorSpace),wt=r.convert(L.type),$=b(L.internalFormat,ot,wt,L.normalized,L.colorSpace,L.isVideoTexture);lt(at,L);let ct,bt=L.mipmaps,Tt=L.isVideoTexture!==!0,It=q.__version===void 0||et===!0,Nt=xt.dataReady,Zt=S(L,K);if(L.isDepthTexture)$=x(L.format===Ti,L.type),It&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,$,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,$,K.width,K.height,0,ot,wt,null));else if(L.isDataTexture)if(bt.length>0){Tt&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,bt[0].width,bt[0].height);for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,ot,wt,ct.data):e.texImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,ot,wt,ct.data);L.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,K.width,K.height),Nt&&zt(L,K,ot,wt)):e.texImage2D(s.TEXTURE_2D,0,$,K.width,K.height,0,ot,wt,K.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,bt[0].width,bt[0].height,K.depth);for(let At=0,ce=bt.length;At<ce;At++)if(ct=bt[At],L.format!==en)if(ot!==null)if(Tt){if(Nt)if(L.layerUpdates.size>0){let Qt=Sd(ct.width,ct.height,L.format,L.type);for(let Gt of L.layerUpdates){let he=ct.data.subarray(Gt*Qt/ct.data.BYTES_PER_ELEMENT,(Gt+1)*Qt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Gt,ct.width,ct.height,1,ot,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,K.depth,ot,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,$,ct.width,ct.height,K.depth,0,ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,K.depth,ot,wt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,$,ct.width,ct.height,K.depth,0,ot,wt,ct.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,bt[0].width,bt[0].height);for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],L.format!==en?ot!==null?Tt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,ot,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,ot,wt,ct.data):e.texImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,ot,wt,ct.data)}else if(L.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,K.width,K.height,K.depth),Nt)if(L.layerUpdates.size>0){let At=Sd(K.width,K.height,L.format,L.type);for(let ce of L.layerUpdates){let Qt=K.data.subarray(ce*At/K.data.BYTES_PER_ELEMENT,(ce+1)*At/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,K.width,K.height,1,ot,wt,Qt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,wt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,K.width,K.height,K.depth,0,ot,wt,K.data);else if(L.isData3DTexture)Tt?(It&&e.texStorage3D(s.TEXTURE_3D,Zt,$,K.width,K.height,K.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,wt,K.data)):e.texImage3D(s.TEXTURE_3D,0,$,K.width,K.height,K.depth,0,ot,wt,K.data);else if(L.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(s.TEXTURE_2D,Zt,$,K.width,K.height);else{let At=K.width,ce=K.height;for(let Qt=0;Qt<Zt;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,$,At,ce,0,ot,wt,null),At>>=1,ce>>=1}}else if(L.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let At=s.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==At){At.appendChild(K),f.add(L),At.onpaint=he=>{let Ye=he.changedElements;for(let ei of f)Ye.includes(ei.image)&&(ei.needsUpdate=!0)},At.requestPaint();return}let ce;try{ce=At.getElementImageDefaultSize(K)}catch(he){if(he.name!=="InvalidStateError")throw he;At.requestPaint();return}let Qt=Math.ceil(ce.width),Gt=Math.ceil(ce.height);if(Qt===0||Gt===0)return;(It||N.__width!==Qt||N.__height!==Gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qt,Gt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Qt,N.__height=Gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Qt,height:Gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Tt&&It){let At=kt(bt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,$,At.width,At.height)}for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ot,wt,ct):e.texImage2D(s.TEXTURE_2D,At,$,ot,wt,ct);L.generateMipmaps=!1}else if(Tt){if(It){let At=kt(K);e.texStorage2D(s.TEXTURE_2D,Zt,$,At.width,At.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,wt,K)}else e.texImage2D(s.TEXTURE_2D,0,$,ot,wt,K);M(L)&&L.mipmapsAutoUpdate===!0&&y(at),q.__version=xt.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Ft(N,L,J){if(L.image.length!==6)return;let at=Et(N,L),et=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);let xt=n.get(et);if(et.version!==xt.__version||at===!0){e.activeTexture(s.TEXTURE0+J);let q=xe.getPrimaries(xe.workingColorSpace),Z=L.colorSpace===Dn?null:xe.getPrimaries(L.colorSpace),K=L.colorSpace===Dn||q===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=L.isCompressedTexture||L.image[0].isCompressedTexture,wt=L.image[0]&&L.image[0].isDataTexture,$=[];for(let Gt=0;Gt<6;Gt++)!ot&&!wt?$[Gt]=_(L.image[Gt],!0,i.maxCubemapSize):$[Gt]=wt?L.image[Gt].image:L.image[Gt],$[Gt]=Pt(L,$[Gt]);let ct=$[0],bt=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type),It=b(L.internalFormat,bt,Tt,L.normalized,L.colorSpace),Nt=L.isVideoTexture!==!0,Zt=xt.__version===void 0||at===!0,At=et.dataReady,ce=S(L,ct);lt(s.TEXTURE_CUBE_MAP,L);let Qt;if(L.isDepthTexture){if(It=x(L.format===Ti,L.type),Zt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,ct.width,ct.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,ct.width,ct.height,0,bt,Tt,null)}else if(ot){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,ct.width,ct.height);for(let Gt=0;Gt<6;Gt++){Qt=$[Gt].mipmaps;for(let he=0;he<Qt.length;he++){let Ye=Qt[he];L.format!==en?bt!==null?Nt?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Ye.width,Ye.height,bt,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,It,Ye.width,Ye.height,0,Ye.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Ye.width,Ye.height,bt,Tt,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,It,Ye.width,Ye.height,0,bt,Tt,Ye.data)}}}else{if(Qt=L.mipmaps,Nt&&Zt){Qt.length>0&&ce++;let Gt=kt($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(wt){Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,$[Gt].width,$[Gt].height,bt,Tt,$[Gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,$[Gt].width,$[Gt].height,0,bt,Tt,$[Gt].data);for(let he=0;he<Qt.length;he++){let ei=Qt[he].image[Gt].image;Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,ei.width,ei.height,bt,Tt,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,It,ei.width,ei.height,0,bt,Tt,ei.data)}}else{Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,bt,Tt,$[Gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,bt,Tt,$[Gt]);for(let he=0;he<Qt.length;he++){let Ye=Qt[he];Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,bt,Tt,Ye.image[Gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,It,bt,Tt,Ye.image[Gt])}}}M(L)&&L.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),xt.__version=et.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Bt(N,L,J,at,et,xt){let q=r.convert(J.format,J.colorSpace),Z=r.convert(J.type),K=b(J.internalFormat,q,Z,J.normalized,J.colorSpace),ot=n.get(L),wt=n.get(J);if(wt.__renderTarget=L,!ot.__hasExternalTextures){let $=Math.max(1,L.width>>xt),ct=Math.max(1,L.height>>xt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,xt,K,$,ct,L.depth,0,q,Z,null):e.texImage2D(et,xt,K,$,ct,0,q,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),gt(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,et,wt.__webglTexture,0,Rt(L)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,et,wt.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(N,L,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),L.depthBuffer){let at=L.depthTexture,et=at&&at.isDepthTexture?at.type:null,xt=x(L.stencilBuffer,et),q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(L),xt,L.width,L.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(L),xt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,xt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,N)}else{let at=L.textures;for(let et=0;et<at.length;et++){let xt=at[et],q=r.convert(xt.format,xt.colorSpace),Z=r.convert(xt.type),K=b(xt.internalFormat,q,Z,xt.normalized,xt.colorSpace);gt(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(L),K,L.width,L.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(L),K,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,K,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(N,L,J){let at=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(L.depthTexture);et.__renderTarget=L;let xt=at?L.depthTexture.image[0]:L.depthTexture.image;(!et.__webglTexture||xt.width!==L.width||xt.height!==L.height)&&(xt.width=L.width,xt.height=L.height,L.depthTexture.needsUpdate=!0),at?rt(L.depthTexture,0):Y(L.depthTexture,0);let q=et.__webglTexture,Z=Rt(L),K=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,ot=L.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===yi)gt(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,q,0);else if(L.depthTexture.format===Ti)gt(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(N){let L=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){let at=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),at){let et=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),L.__depthDisposeCallback=et}L.__boundDepthTexture=at}if(N.depthTexture&&!L.__autoAllocateDepthBuffer)if(J)for(let at=0;at<6;at++)ft(L.__webglFramebuffer[at],N,at);else N.texture.mipmaps.length>0?ft(L.__webglFramebuffer[0],N,0):ft(L.__webglFramebuffer,N,0);else if(J){L.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[at]),L.__webglDepthbuffer[at]===void 0)L.__webglDepthbuffer[at]=s.createRenderbuffer(),nt(L.__webglDepthbuffer[at],N,!1);else{let et=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),nt(L.__webglDepthbuffer,N,!1);else{let et=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(N,L,J){let at=n.get(N);L!==void 0&&Bt(at.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&St(N)}function _t(N){let L=N.texture,J=n.get(N),at=n.get(L);N.addEventListener("dispose",I),E(N);let et=N.textures,xt=N.isWebGLCubeRenderTarget===!0,q=et.length>1;if(q||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=L.version,o.memory.textures++),xt){J.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(L.mipmaps.length>0){J.__webglFramebuffer[Z]=[];for(let K=0;K<L.mipmaps.length;K++)J.__webglFramebuffer[Z][K]=s.createFramebuffer()}else J.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(L.mipmaps.length>0){J.__webglFramebuffer=[];for(let Z=0;Z<L.mipmaps.length;Z++)J.__webglFramebuffer[Z]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(q)for(let Z=0,K=et.length;Z<K;Z++){let ot=n.get(et[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&gt(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Z=0;Z<et.length;Z++){let K=et[Z];J.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Z]);let ot=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),$=b(K.internalFormat,ot,wt,K.normalized,K.colorSpace,N.isXRRenderTarget===!0),ct=Rt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,$,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,J.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),lt(s.TEXTURE_CUBE_MAP,L);for(let Z=0;Z<6;Z++)if(L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)Bt(J.__webglFramebuffer[Z][K],N,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Bt(J.__webglFramebuffer[Z],N,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(L)?y(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(q){for(let Z=0,K=et.length;Z<K;Z++){let ot=et[Z],wt=n.get(ot),$=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,wt.__webglTexture),lt($,ot),Bt(J.__webglFramebuffer,N,ot,s.COLOR_ATTACHMENT0+Z,$,0),M(ot)&&y($)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,at.__webglTexture),lt(Z,L),L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)Bt(J.__webglFramebuffer[K],N,L,s.COLOR_ATTACHMENT0,Z,K);else Bt(J.__webglFramebuffer,N,L,s.COLOR_ATTACHMENT0,Z,0);M(L)?y(Z):L.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&St(N)}function G(N){let L=N.textures;for(let J=0,at=L.length;J<at;J++){let et=L[J];if(M(et)&&et.mipmapsAutoUpdate===!0){let xt=w(N),q=n.get(et).__webglTexture;e.bindTexture(xt,q),y(xt),e.unbindTexture()}}}let Dt=[];function Ct(N){if(N.samples>0){if(gt(N)===!1){let L=N.textures,J=N.width,at=N.height,et=s.COLOR_BUFFER_BIT,xt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=n.get(N),Z=L.length>1;if(Z)for(let ot=0;ot<L.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ot=0;ot<L.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let wt=n.get(L[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,J,at,0,0,J,at,et,s.NEAREST),l===!0&&(Dt.length=0,Dt.push(s.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Dt.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<L.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let wt=n.get(L[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let L=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Rt(N){return Math.min(i.maxSamples,N.samples)}function gt(N){let L=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ot(N){let L=o.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())}function Pt(N,L){let J=N.colorSpace,at=N.format,et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==So&&J!==Dn&&(xe.getTransfer(J)===we?(at!==en||et!==Ge)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",J)),L}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.getTextureUnits=V,this.setTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=it,this.setTexture3D=j,this.setTextureCube=rt,this.rebindTextures=vt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=gt,this.dispose=P}function EM(s,t){function e(n,i=Dn){let r,o=xe.getTransfer(i);if(n===Ge)return s.UNSIGNED_BYTE;if(n===hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return s.BYTE;if(n===hd)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===cc)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===fd)return s.ALPHA;if(n===pd)return s.RGB;if(n===en)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===us)return s.RED;if(n===dc)return s.RED_INTEGER;if(n===ds)return s.RG;if(n===fc)return s.RG_INTEGER;if(n===pc)return s.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===bc||n===Mc||n===wc||n===da||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===kc||n===Nc||n===Fc||n===Uc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Bc||n===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Gc||n===fa||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,u=null,v=typeof XRWebGLBinding<"u",p=new kd,g={},_=e.getContextAttributes(),M=null,y=null,w=[],b=[],x=new Ut,S=null,E=null,T=new An;T.viewport=new ne;let R=new An;R.viewport=new ne;let I=[T,R],C=new rc,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=w[z];return Y===void 0&&(Y=new Tr,w[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=w[z];return Y===void 0&&(Y=new Tr,w[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=w[z];return Y===void 0&&(Y=new Tr,w[z]=Y),Y.getHandSpace()};function k(z){let Y=b.indexOf(z.inputSource);if(Y===-1)return;let it=w[Y];it!==void 0&&(it.update(z.inputSource,z.frame,c||o),it.dispatchEvent({type:z.type,data:z.inputSource}))}function A(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",D);for(let z=0;z<w.length;z++){let Y=b[z];Y!==null&&(b[z]=null,w[z].disconnect(Y))}F=null,P=null,p.reset();for(let z in g)delete g[z];if(t.setRenderTarget(M),m=null,d=null,f=null,i=null,y=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",A),i.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,j=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?Ti:yi,j=_.stencil?Gs:ci);let mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Rn(d.textureWidth,d.textureHeight,{format:en,type:Ge,depthTexture:new Vi(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Rn(m.framebufferWidth,m.framebufferHeight,{format:en,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),H.setContext(i),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(z){for(let Y=0;Y<z.removed.length;Y++){let it=z.removed[Y],j=b.indexOf(it);j>=0&&(b[j]=null,w[j].disconnect(it))}for(let Y=0;Y<z.added.length;Y++){let it=z.added[Y],j=b.indexOf(it);if(j===-1){for(let mt=0;mt<w.length;mt++)if(mt>=b.length){b.push(it),j=mt;break}else if(b[mt]===null){b[mt]=it,j=mt;break}if(j===-1)break}let rt=w[j];rt&&rt.connect(it)}}function B(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let Y=z.near,it=z.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(it=p.depthFar)),C.near=R.near=T.near=Y,C.far=R.far=T.far=it,(F!==C.near||P!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,P=C.far),C.layers.mask=z.layers.mask|6,T.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let j=z.parent,rt=C.cameras;B(C,j);for(let mt=0;mt<rt.length;mt++)B(rt[mt],j);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),W(z,C,j)};function W(z,Y,it){it===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(it.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Il*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(z){return g[z]};let V=null;function O(z,Y){if(h=Y.getViewerPose(c||o),u=Y,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let j=!1;it.length!==C.cameras.length&&(C.cameras.length=0,j=!0);for(let st=0;st<it.length;st++){let lt=it[st],Et=null;if(m!==null)Et=m.getViewport(lt);else{let zt=f.getViewSubImage(d,lt);Et=zt.viewport,st===0&&(t.setRenderTargetTextures(y,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(y))}let yt=I[st];yt===void 0&&(yt=new An,yt.layers.enable(st),yt.viewport=new ne,I[st]=yt),yt.matrix.fromArray(lt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(lt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Et.x,Et.y,Et.width,Et.height),st===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),j===!0&&C.cameras.push(yt)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let st=f.getDepthInformation(it[0]);st&&st.isValid&&st.texture&&p.init(st,i.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let st=0;st<it.length;st++){let lt=it[st].camera;if(lt){let Et=g[lt];Et||(Et=new Uo,g[lt]=Et);let yt=f.getCameraImage(lt);Et.sourceTexture=yt}}}}for(let it=0;it<w.length;it++){let j=b[it],rt=w[it];j!==null&&rt!==void 0&&rt.update(j,Y,c||o)}V&&V(z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),u=null}let H=new um;H.setAnimationLoop(O),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},RM=new Yt,bm=new le;bm.set(-1,0,0,0,1,0,0,0,1);function CM(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,bd(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),u(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===un&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===un&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function PM(s,t,e,n){let i={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function a(_,M){let y=i[_.id];y===void 0&&(u(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),y=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],b,E,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,w){if(d(_,M,y,w)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let E=0;E<x.length;E++){let T=x[E],R=v(T,!0);f(T,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,w){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],E=!1;for(let T=0;T<b.length;T++)m(b[T],S,T)===!0&&(E=!0);return E}return m(b,w,x)}function m(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let w=M[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function u(_){let M=_.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,R=E.length;T<R;T++){let I=E[T],C=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(M[x])||Array.isArray(I.value),P=y;for(let A=0,D=C.length;A<D;A++){let B=C[A],W=v(B,F),V=y%w,O=V%W.boundary,H=V+O;y+=O,H!==0&&w-H<W.storage&&(y+=w-H),A===0&&(P=y),y+=W.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((y-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:g}}var IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function LM(){return Ai===null&&(Ai=new vn(IM,16,16,ds,Vn),Ai.name="DFG_LUT",Ai.minFilter=De,Ai.magFilter=De,Ai.wrapS=xn,Ai.wrapT=xn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var jc=class{constructor(t={}){let{canvas:e=Pp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Ge}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let v=m,p=new Set([pc,fc,dc]),g=new Set([Ge,ci,zr,Gs,hc,uc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,C=null,F=null,P=null;this._outputColorSpace=Tn;let k=0,A=0,D=null,B=-1,W=null,V=new ne,O=new ne,H=null,z=new qt(0),Y=0,it=e.width,j=e.height,rt=1,mt=null,Mt=null,st=new ne(0,0,it,j),lt=new ne(0,0,it,j),Et=!1,yt=new Zn,zt=new Ul,Lt=!1,Ft=!1,Bt=new Yt,nt=new X,ft=new ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function _t(){return D===null?rt:1}let G=n;function Dt(U,Q){return e.getContext(U,Q)}let Ct,Rt,gt,Ot,Pt,kt,N,L,J,at,et,xt,q,Z,K,ot,wt,$,ct,bt,Tt,It,Nt;try{let U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),G===null){let Q="webgl2";if(G=Dt(Q,U),G===null)throw Dt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(U){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),oe("WebGLRenderer: "+U.message),U}function Zt(){Ct=new Gy(G),Ct.init(),Tt=new EM(G,Ct),Rt=new Ly(G,Ct,t,Tt),gt=new wM(G,Ct),Rt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),C=G.createFramebuffer(),F=G.createFramebuffer(),P=G.createFramebuffer(),Ot=new qy(G),Pt=new cM,kt=new SM(G,Ct,gt,Pt,Rt,Tt,Ot),N=new Vy(T),L=new X1(G),It=new Py(G,L),J=new Wy(G,L,Ot,It),at=new Yy(G,J,L,It,Ot),$=new $y(G,Rt,kt),K=new Dy(Pt),et=new lM(T,N,Ct,Rt,It,K),xt=new CM(T,Pt),q=new uM,Z=new xM(Ct),wt=new Cy(T,N,gt,at,u,l),ot=new MM(T,at,Rt),Nt=new PM(G,Ot,Rt,gt),ct=new Iy(G,Ct,Ot),bt=new Xy(G,Ct,Ot),Ot.programs=et.programs,T.capabilities=Rt,T.extensions=Ct,T.properties=Pt,T.renderLists=q,T.shadowMap=ot,T.state=gt,T.info=Ot}v!==Ge&&(E=new Ky(v,e.width,e.height,a,i,r));let At=new Nd(T,G);this.xr=At,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let U=Ct.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ct.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(U){U===void 0||U===rt||(rt=U,this.setSize(it,j,!1))},this.getSize=function(U){return U.set(it,j)},this.setSize=function(U,Q,pt=!0){if(At.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}it=U,j=Q,e.width=Math.floor(U*rt),e.height=Math.floor(Q*rt),pt===!0&&(e.style.width=U+"px",e.style.height=Q+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,Q)},this.getDrawingBufferSize=function(U){return U.set(it*rt,j*rt).floor()},this.setDrawingBufferSize=function(U,Q,pt){it=U,j=Q,rt=pt,e.width=Math.floor(U*pt),e.height=Math.floor(Q*pt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,Q)},this.setEffects=function(U){if(v===Ge){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Q=0;Q<U.length;Q++)if(U[Q].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(V)},this.getViewport=function(U){return U.copy(st)},this.setViewport=function(U,Q,pt,ht){U.isVector4?st.set(U.x,U.y,U.z,U.w):st.set(U,Q,pt,ht),gt.viewport(V.copy(st).multiplyScalar(_t()).round())},this.getScissor=function(U){return U.copy(lt)},this.setScissor=function(U,Q,pt,ht){U.isVector4?lt.set(U.x,U.y,U.z,U.w):lt.set(U,Q,pt,ht),gt.scissor(O.copy(lt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(U){gt.setScissorTest(Et=U)},this.setOpaqueSort=function(U){mt=U},this.setTransparentSort=function(U){Mt=U},this.getClearColor=function(U){return U.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(U=!0,Q=!0,pt=!0){let ht=0;if(U){let dt=!1;if(D!==null){let Ht=D.texture.format;dt=p.has(Ht)}if(dt){let Ht=D.texture.type,Kt=g.has(Ht),Vt=wt.getClearColor(),Xt=wt.getClearAlpha(),ie=Vt.r,ae=Vt.g,ge=Vt.b;Kt?(_[0]=ie,_[1]=ae,_[2]=ge,_[3]=Xt,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=ie,M[1]=ae,M[2]=ge,M[3]=Xt,G.clearBufferiv(G.COLOR,0,M))}else ht|=G.COLOR_BUFFER_BIT}Q&&(ht|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),I=U},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),E!==null&&E.dispose(),wt.dispose(),q.dispose(),Z.dispose(),kt.dispose(),Pt.dispose(),N.dispose(),at.dispose(),J.dispose(),It.dispose(),Nt.dispose(),et.dispose(),At.dispose(),At.removeEventListener("sessionstart",Qf),At.removeEventListener("sessionend",t0),As.stop()};function ce(U){U.preventDefault(),Ao("WebGLRenderer: Context Lost."),R=!0}function Qt(){Ao("WebGLRenderer: Context Restored."),R=!1;let U=Ot.autoReset,Q=ot.enabled,pt=ot.autoUpdate,ht=ot.needsUpdate,dt=ot.type;Zt(),Ot.autoReset=U,ot.enabled=Q,ot.autoUpdate=pt,ot.needsUpdate=ht,ot.type=dt}function Gt(U){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function he(U){let Q=U.target;Q.removeEventListener("dispose",he),Ye(Q)}function Ye(U){ei(U),Pt.remove(U)}function ei(U){let Q=Pt.get(U).programs;Q!==void 0&&(Q.forEach(function(pt){et.releaseProgram(pt)}),(U.isShaderMaterial||U.isNodeMaterial)&&et.releaseShaderCache(U))}this.renderBufferDirect=function(U,Q,pt,ht,dt,Ht){Q===null&&(Q=St);let Kt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Vt=Ix(U,Q,pt,ht,dt);gt.setMaterial(ht,Kt);let Xt=pt.index,ie=1;if(ht.wireframe===!0){if(Xt=J.getWireframeAttribute(pt),Xt===void 0)return;ie=2}let ae=pt.drawRange,ge=pt.attributes.position,jt=ae.start*ie,fe=(ae.start+ae.count)*ie;Ht!==null&&(jt=Math.max(jt,Ht.start*ie),fe=Math.min(fe,(Ht.start+Ht.count)*ie)),Xt!==null?(jt=Math.max(jt,0),fe=Math.min(fe,Xt.count)):ge!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,ge.count));let He=fe-jt;if(He<0||He===1/0)return;It.setup(dt,ht,Vt,pt,Xt);let Re,Ae=ct;if(Xt!==null&&(Re=L.get(Xt),Ae=bt,Ae.setIndex(Re)),dt.isMesh)ht.wireframe===!0?(gt.setLineWidth(ht.wireframeLinewidth*_t()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(dt.isLine){let fn=ht.linewidth;fn===void 0&&(fn=1),gt.setLineWidth(fn*_t()),dt.isLineSegments?Ae.setMode(G.LINES):dt.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else dt.isPoints?Ae.setMode(G.POINTS):dt.isSprite&&Ae.setMode(G.TRIANGLES);if(dt.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Ae.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let fn=dt._multiDrawStarts,Jt=dt._multiDrawCounts,Sn=dt._multiDrawCount,Me=Xt?L.get(Xt).bytesPerElement:1,Rs=Pt.get(ht).currentProgram.getUniforms();for(let pn=0;pn<Sn;pn++)Rs.setValue(G,"_gl_DrawID",pn),Ae.render(fn[pn]/Me,Jt[pn])}else if(dt.isInstancedMesh)Ae.renderInstances(jt,He,dt.count);else if(pt.isInstancedBufferGeometry){let fn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Jt=Math.min(pt.instanceCount,fn);Ae.renderInstances(jt,He,Jt)}else Ae.render(jt,He)};function jf(U,Q,pt,ht){I!==null&&U.isNodeMaterial&&I.setObject(ht,U),Lt===!0&&K.setState(U,pt,!1),U.transparent===!0&&U.side===ve&&U.forceSinglePass===!1?(U.side=un,U.needsUpdate=!0,co(U,Q,ht),U.side=cs,U.needsUpdate=!0,co(U,Q,ht),U.side=ve):co(U,Q,ht)}this.compile=function(U,Q,pt=null){pt===null&&(pt=U),I!==null&&I.renderStart(U,Q,pt),b=Z.get(pt),b.init(Q),S.push(b),pt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Q.layers)&&(b.pushLight(dt),dt.castShadow&&b.pushShadow(dt))}),U!==pt&&U.traverseVisible(function(dt){dt.isLight&&dt.layers.test(Q.layers)&&(b.pushLight(dt),dt.castShadow&&b.pushShadow(dt))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Ft=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Ft),Lt===!0&&K.setGlobalState(this.clippingPlanes,Q),I!==null&&ot.render(b.state.shadowsArray,pt,Q);let ht=new Set;return U.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Ht=dt.material;if(Ht)if(Array.isArray(Ht))for(let Kt=0;Kt<Ht.length;Kt++){let Vt=Ht[Kt];jf(Vt,pt,Q,dt),ht.add(Vt)}else jf(Ht,pt,Q,dt),ht.add(Ht)}),b=S.pop(),I!==null&&I.renderEnd(),ht},this.compileAsync=function(U,Q,pt=null){let ht=this.compile(U,Q,pt);return new Promise(dt=>{function Ht(){if(ht.forEach(function(Kt){let Xt=Pt.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&ht.delete(Kt)}),ht.size===0){dt(U);return}setTimeout(Ht,10)}Ct.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let ou=null;function Cx(U){ou&&ou(U)}function Qf(){As.stop()}function t0(){As.start()}let As=new um;As.setAnimationLoop(Cx),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(U){ou=U,At.setAnimationLoop(U),U===null?As.stop():As.start()},At.addEventListener("sessionstart",Qf),At.addEventListener("sessionend",t0),this.render=function(U,Q){if(Q!==void 0&&Q.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(U,Q);let pt=At.enabled===!0&&At.isPresenting===!0,ht=E!==null&&(D===null||pt)&&E.begin(T,D);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(Q),Q=At.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,Q,D),b=Z.get(U,S.length),b.init(Q),b.state.textureUnits=kt.getTextureUnits(),S.push(b),Bt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?zt.setFromArrayCamera(Q):yt.setFromProjectionMatrix(Bt,$n,Q.reversedDepth),Ft=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Ft),w=q.get(U,x.length),w.init(),x.push(w),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Kt=T.xr.getDepthSensingMesh();Kt!==null&&au(Kt,Q,-1/0,T.sortObjects)}au(U,Q,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(mt,Mt),vt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,vt&&wt.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&K.beginShadows();let dt=b.state.shadowsArray;if(ot.render(dt,U,Q),Lt===!0&&K.endShadows(),(ht&&E.hasRenderPass())===!1){let Kt=w.opaque,Vt=w.transmissive;if(b.setupLights(),Q.isArrayCamera){let Xt=Q.cameras;if(Vt.length>0)for(let ie=0,ae=Xt.length;ie<ae;ie++){let ge=Xt[ie];n0(Kt,Vt,U,ge)}vt&&wt.render(U);for(let ie=0,ae=Xt.length;ie<ae;ie++){let ge=Xt[ie];e0(w,U,ge,ge.viewport)}}else Vt.length>0&&n0(Kt,Vt,U,Q),vt&&wt.render(U),e0(w,U,Q)}D!==null&&A===0&&(kt.updateMultisampleRenderTarget(D),kt.updateRenderTargetMipmap(D)),ht&&E.end(T),U.isScene===!0&&U.onAfterRender(T,U,Q),It.resetDefaultState(),B=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],kt.setTextureUnits(b.state.textureUnits),Lt===!0&&K.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function au(U,Q,pt,ht){if(U.visible===!1)return;if(U.layers.test(Q.layers)){if(U.isGroup)pt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Q);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let Kt=Q.isArrayCamera?zt:yt;if(!U.frustumCulled||U.intersectsFrustum(Kt)){ht&&ft.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Bt);let Vt=at.update(U),Xt=U.material;Xt.visible&&w.push(U,Vt,Xt,pt,ft.z,null,Q)}}else if(U.isMesh||U.isLine||U.isPoints){let Kt=Q.isArrayCamera?zt:yt;if(!U.frustumCulled||U.intersectsFrustum(Kt)){let Vt=at.update(U),Xt=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ft.copy(U.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ft.copy(Vt.boundingSphere.center)),ft.applyMatrix4(U.matrixWorld).applyMatrix4(Bt)),Array.isArray(Xt)){let ie=Vt.groups;for(let ae=0,ge=ie.length;ae<ge;ae++){let jt=ie[ae],fe=Xt[jt.materialIndex];fe&&fe.visible&&w.push(U,Vt,fe,pt,ft.z,jt,Q)}}else Xt.visible&&w.push(U,Vt,Xt,pt,ft.z,null,Q)}}}let Ht=U.children;for(let Kt=0,Vt=Ht.length;Kt<Vt;Kt++)au(Ht[Kt],Q,pt,ht)}function e0(U,Q,pt,ht){let{opaque:dt,transmissive:Ht,transparent:Kt}=U;b.setupLightsView(pt),Lt===!0&&K.setGlobalState(T.clippingPlanes,pt),ht&&gt.viewport(V.copy(ht)),dt.length>0&&Va(dt,Q,pt),Ht.length>0&&Va(Ht,Q,pt),Kt.length>0&&Va(Kt,Q,pt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function n0(U,Q,pt,ht){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ht.id]===void 0){let jt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ht.id]=new Rn(1,1,{generateMipmaps:!0,type:jt?Vn:Ge,minFilter:In,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ht=b.state.transmissionRenderTarget[ht.id],Kt=ht.viewport||V;Ht.setSize(Kt.z*T.transmissionResolutionScale,Kt.w*T.transmissionResolutionScale);let Vt=T.getRenderTarget(),Xt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Ht),T.getClearColor(z),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),vt&&wt.render(pt);let ae=T.toneMapping;T.toneMapping=Ei;let ge=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),b.setupLightsView(ht),Lt===!0&&K.setGlobalState(T.clippingPlanes,ht),Va(U,pt,ht),kt.updateMultisampleRenderTarget(Ht),kt.updateRenderTargetMipmap(Ht),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let fe=0,He=Q.length;fe<He;fe++){let Re=Q[fe],{object:Ae,geometry:fn,material:Jt,group:Sn}=Re;if(Jt.side===ve&&Ae.layers.test(ht.layers)){let Me=Jt.side;Jt.side=un,Jt.needsUpdate=!0,i0(Ae,pt,ht,fn,Jt,Sn),Jt.side=Me,Jt.needsUpdate=!0,jt=!0}}jt===!0&&(kt.updateMultisampleRenderTarget(Ht),kt.updateRenderTargetMipmap(Ht))}T.setRenderTarget(Vt,Xt,ie),T.setClearColor(z,Y),ge!==void 0&&(ht.viewport=ge),T.toneMapping=ae}function Va(U,Q,pt){let ht=Q.isScene===!0?Q.overrideMaterial:null;for(let dt=0,Ht=U.length;dt<Ht;dt++){let Kt=U[dt],{object:Vt,geometry:Xt,group:ie}=Kt,ae=Kt.material;ae.allowOverride===!0&&ht!==null&&(ae=ht),Vt.layers.test(pt.layers)&&i0(Vt,Q,pt,Xt,ae,ie)}}function i0(U,Q,pt,ht,dt,Ht){I!==null&&dt.isNodeMaterial&&I.setObject(U,dt),U.onBeforeRender(T,Q,pt,ht,dt,Ht),U.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),dt.onBeforeRender(T,Q,pt,ht,U,Ht),dt.transparent===!0&&dt.side===ve&&dt.forceSinglePass===!1?(dt.side=un,dt.needsUpdate=!0,T.renderBufferDirect(pt,Q,ht,dt,U,Ht),dt.side=cs,dt.needsUpdate=!0,T.renderBufferDirect(pt,Q,ht,dt,U,Ht),dt.side=ve):T.renderBufferDirect(pt,Q,ht,dt,U,Ht),U.onAfterRender(T,Q,pt,ht,dt,Ht)}function s0(U){let Q=0;for(let pt of U)pt.texture!==null&&Q++;return Q}function co(U,Q,pt){Q.isScene!==!0&&(Q=St);let ht=Pt.get(U),dt=b.state.lights,Ht=b.state.shadowsArray,Kt=dt.state.version,Vt=et.getParameters(U,dt.state,Ht,Q,pt,b.state.lightProbeGridArray),Xt=et.getProgramCacheKey(Vt),ie=ht.programs;ht.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Q.environment:null,ht.fog=Q.fog;let ae=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ht.envMap=N.get(U.envMap||ht.environment,ae),ht.envMapRotation=ht.environment!==null&&U.envMap===null?Q.environmentRotation:U.envMapRotation,ie===void 0&&(U.addEventListener("dispose",he),ie=new Map,ht.programs=ie,ht.programVariants=new Map);let ge=ie.get(Xt);if(ge!==void 0){if(ht.currentProgram===ge&&ht.lightsStateVersion===Kt)return o0(U,Vt),ge}else Vt.uniforms=et.getUniforms(U),I!==null&&U.isNodeMaterial&&I.build(U,pt,Vt),U.onBeforeCompile(Vt,T),ge=et.acquireProgram(Vt,Xt),ie.set(Xt,ge),ht.uniforms=Vt.uniforms;let jt=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(jt.clippingPlanes=K.uniform),o0(U,Vt),ht.needsLights=Dx(U),ht.lightsStateVersion=Kt,ht.needsLights&&(jt.ambientLightColor.value=dt.state.ambient,jt.sunLights.value=dt.state.sun,jt.sunLightShadows.value=dt.state.sunShadow,jt.directionalLights.value=dt.state.directional,jt.directionalLightShadows.value=dt.state.directionalShadow,jt.spotLights.value=dt.state.spot,jt.spotLightShadows.value=dt.state.spotShadow,jt.rectAreaLights.value=dt.state.rectArea,jt.ltc_1.value=dt.state.rectAreaLTC1,jt.ltc_2.value=dt.state.rectAreaLTC2,jt.pointLights.value=dt.state.point,jt.pointLightShadows.value=dt.state.pointShadow,jt.hemisphereLights.value=dt.state.hemi,jt.sunShadowMatrix.value=dt.state.sunShadowMatrix,jt.sunShadowCascade.value=dt.state.sunShadowCascade,jt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,jt.spotLightMatrix.value=dt.state.spotLightMatrix,jt.spotLightMap.value=dt.state.spotLightMap,jt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ht.numLightProbeGrids=s0(b.state.lightProbeGridArray),ht.currentProgram=ge,ht.uniformsList=null,ge}function Px(U,Q,pt,ht,dt){let Ht=Pt.get(U),Kt=Ht.currentProgram.id+","+ht+","+dt,Vt=Ht.programVariants.get(Kt);return Vt===void 0?(Vt=co(U,Q,pt),Ht.programVariants.set(Kt,Vt)):(Ht.currentProgram=Vt,Ht.uniformsList=null,Ht.outputColorSpace=ht,Ht.toneMapping=dt),Vt}function r0(U){if(U.uniformsList===null){let Q=U.currentProgram.getUniforms();U.uniformsList=Br.seqWithValue(Q.seq,U.uniforms)}return U.uniformsList}function o0(U,Q){let pt=Pt.get(U);pt.outputColorSpace=Q.outputColorSpace,pt.batching=Q.batching,pt.batchingColor=Q.batchingColor,pt.instancing=Q.instancing,pt.instancingColor=Q.instancingColor,pt.instancingMorph=Q.instancingMorph,pt.skinning=Q.skinning,pt.morphTargets=Q.morphTargets,pt.morphNormals=Q.morphNormals,pt.morphColors=Q.morphColors,pt.morphTargetsCount=Q.morphTargetsCount,pt.numClippingPlanes=Q.numClippingPlanes,pt.numIntersection=Q.numClipIntersection,pt.vertexAlphas=Q.vertexAlphas,pt.vertexTangents=Q.vertexTangents,pt.toneMapping=Q.toneMapping}function Ix(U,Q,pt,ht,dt){Q.isScene!==!0&&(Q=St),kt.resetTextureUnits();let Ht=Q.fog,Kt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?Q.environment:null,Vt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xe.workingColorSpace,Xt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ie=N.get(ht.envMap||Kt,Xt),ae=ht.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ge=!!pt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),jt=!!pt.morphAttributes.position,fe=!!pt.morphAttributes.normal,He=!!pt.morphAttributes.color,Re=Ei;ht.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=T.toneMapping);let Ae=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,fn=Ae!==void 0?Ae.length:0,Jt=Pt.get(ht),Sn=b.state.lights;if(Lt===!0&&(Ft===!0||U!==W)){let Ie=U===W&&ht.id===B;K.setState(ht,U,Ie)}let Me=!1,Rs=!1;ht.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Sn.state.version||dt.isBatchedMesh&&Jt.batching===!1||!dt.isBatchedMesh&&Jt.batching===!0||dt.isBatchedMesh&&Jt.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Jt.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Jt.instancing===!1||!dt.isInstancedMesh&&Jt.instancing===!0||dt.isSkinnedMesh&&Jt.skinning===!1||!dt.isSkinnedMesh&&Jt.skinning===!0||dt.isInstancedMesh&&Jt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Jt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Jt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Jt.instancingMorph===!1&&dt.morphTexture!==null||Jt.envMap!==ie||ht.fog===!0&&Jt.fog!==Ht||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==K.numPlanes||Jt.numIntersection!==K.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==ge||Jt.morphTargets!==jt||Jt.morphNormals!==fe||Jt.morphColors!==He||Jt.morphTargetsCount!==fn||Jt.numLightProbeGrids!==s0(b.state.lightProbeGridArray)?Me=!0:(Jt.outputColorSpace!==Vt||Jt.toneMapping!==Re)&&(Rs=!0):(Me=!0,Jt.__version=ht.version);let pn=Jt.currentProgram;(Me===!0||Rs===!0)&&(pn=Rs===!0?Px(ht,Q,dt,Vt,Re):co(ht,Q,dt),I&&ht.isNodeMaterial&&I.onUpdateProgram(ht,pn,Jt));let Ga=!1,ji=!1,Cs=!1,be=pn.getUniforms(),on=Jt.uniforms;if(gt.useProgram(pn.program)&&(Ga=!0,ji=!0,Cs=!0),ht.id!==B&&(B=ht.id,ji=!0),Ga||W!==U){gt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",U.projectionMatrix),be.setValue(G,"viewMatrix",U.matrixWorldInverse);let tn=be.map.cameraPosition;tn!==void 0&&tn.setValue(G,nt.setFromMatrixPosition(U.matrixWorld)),Rt.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&be.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),W!==U&&(W=U,ji=!0,Cs=!0)}if(Jt.needsLights&&(Sn.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",Sn.state.sunShadowMap,kt),Sn.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",Sn.state.directionalShadowMap,kt),Sn.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",Sn.state.spotShadowMap,kt),Sn.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",Sn.state.pointShadowMap,kt)),dt.isSkinnedMesh){be.setOptional(G,dt,"bindMatrix"),be.setOptional(G,dt,"bindMatrixInverse");let Ie=dt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),be.setValue(G,"boneTexture",Ie.boneTexture,kt))}dt.isBatchedMesh&&(be.setOptional(G,dt,"batchingTexture"),be.setValue(G,"batchingTexture",dt._matricesTexture,kt),be.setOptional(G,dt,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",dt._indirectTexture,kt),be.setOptional(G,dt,"batchingColorTexture"),dt._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",dt._colorsTexture,kt));let ni=pt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&$.update(dt,pt,pn),(ji||Jt.receiveShadow!==dt.receiveShadow)&&(Jt.receiveShadow=dt.receiveShadow,be.setValue(G,"receiveShadow",dt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&Q.environment!==null&&(on.envMapIntensity.value=Q.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=LM()),ji){if(be.setValue(G,"toneMappingExposure",T.toneMappingExposure),Jt.needsLights&&Lx(on,Cs),Ht&&ht.fog===!0&&xt.refreshFogUniforms(on,Ht),xt.refreshMaterialUniforms(on,ht,rt,j,b.state.transmissionRenderTarget[U.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ie=y,tn=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(Ie.textures[tn]=gi.texture,Ie.min[tn]=gi.boundingBox.min,Ie.max[tn]=gi.boundingBox.max,Ie.resolution[tn]=gi.resolution,Ie.intensity[tn]=gi.intensity,tn++);for(let gi in Ie)Ie[gi].length=tn;on.probesSH.value=Ie.textures,on.probesMin.value=Ie.min,on.probesMax.value=Ie.max,on.probesResolution.value=Ie.resolution,on.probesIntensity.value=Ie.intensity}Br.upload(G,r0(Jt),on,kt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Br.upload(G,r0(Jt),on,kt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&be.setValue(G,"center",dt.center),be.setValue(G,"modelViewMatrix",dt.modelViewMatrix),be.setValue(G,"normalMatrix",dt.normalMatrix),be.setValue(G,"modelMatrix",dt.matrixWorld),ht.uniformsGroups!==void 0){let Ie=ht.uniformsGroups;for(let tn=0,gi=Ie.length;tn<gi;tn++){let l0=Ie[tn];Nt.update(l0,pn),Nt.bind(l0,pn)}}return pn}function Lx(U,Q){U.ambientLightColor.needsUpdate=Q,U.sunLights.needsUpdate=Q,U.sunLightShadows.needsUpdate=Q,U.directionalLights.needsUpdate=Q,U.directionalLightShadows.needsUpdate=Q,U.pointLights.needsUpdate=Q,U.pointLightShadows.needsUpdate=Q,U.spotLights.needsUpdate=Q,U.spotLightShadows.needsUpdate=Q,U.rectAreaLights.needsUpdate=Q,U.hemisphereLights.needsUpdate=Q}function Dx(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,Q,pt){let ht=Pt.get(U);ht.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Pt.get(U.texture).__webglTexture=Q,Pt.get(U.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:pt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Q){let pt=Pt.get(U);pt.__webglFramebuffer=Q,pt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(U,Q=0,pt=0){D=U,k=Q,A=pt;let ht=null,dt=!1,Ht=!1;if(U){let Vt=Pt.get(U);if(Vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(G.FRAMEBUFFER,Vt.__webglFramebuffer),V.copy(U.viewport),O.copy(U.scissor),H=U.scissorTest,gt.viewport(V),gt.scissor(O),gt.setScissorTest(H),B=-1;return}else if(Vt.__webglFramebuffer===void 0)kt.setupRenderTarget(U);else if(Vt.__hasExternalTextures)kt.rebindTextures(U,Pt.get(U.texture).__webglTexture,Pt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ae=U.depthTexture;if(Vt.__boundDepthTexture!==ae){if(ae!==null&&Pt.has(ae)&&(U.width!==ae.image.width||U.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(U)}}let Xt=U.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ht=!0);let ie=Pt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ie[Q])?ht=ie[Q][pt]:ht=ie[Q],dt=!0):U.samples>0&&kt.useMultisampledRTT(U)===!1?ht=Pt.get(U).__webglMultisampledFramebuffer:Array.isArray(ie)?ht=ie[pt]:ht=ie,V.copy(U.viewport),O.copy(U.scissor),H=U.scissorTest}else V.copy(st).multiplyScalar(rt).round(),O.copy(lt).multiplyScalar(rt).round(),H=Et;if(pt!==0&&(ht=C),gt.bindFramebuffer(G.FRAMEBUFFER,ht)&&gt.drawBuffers(U,ht),gt.viewport(V),gt.scissor(O),gt.setScissorTest(H),dt){let Vt=Pt.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,pt)}else if(Ht){let Vt=Q;for(let Xt=0;Xt<U.textures.length;Xt++){let ie=Pt.get(U.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,ie.__webglTexture,pt,Vt)}}else if(U!==null&&pt!==0){let Vt=Pt.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vt.__webglTexture,pt)}B=-1};function a0(U){let Q=Pt.get(U);return(Q.__readFormat!==U.format||Q.__readType!==U.type)&&(Q.__readFormat=U.format,Q.__readType=U.type,Q.__formatReadable=Rt.textureFormatReadable(U.format),Q.__typeReadable=Rt.textureTypeReadable(U.type)),Q}this.readRenderTargetPixels=function(U,Q,pt,ht,dt,Ht,Kt,Vt=0){if(!(U&&U.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let ie=gt.getBoundFramebuffer(G.READ_FRAMEBUFFER);gt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let ae=U.textures[Vt],ge=ae.format,jt=ae.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt);let fe=a0(ae);if(fe.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=U.width-ht&&pt>=0&&pt<=U.height-dt&&G.readPixels(Q,pt,ht,dt,Tt.convert(ge),Tt.convert(jt),Ht)}finally{gt.bindFramebuffer(G.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(U,Q,pt,ht,dt,Ht,Kt,Vt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(Q>=0&&Q<=U.width-ht&&pt>=0&&pt<=U.height-dt){let ie=gt.getBoundFramebuffer(G.READ_FRAMEBUFFER);gt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let ae=U.textures[Vt],ge=ae.format,jt=ae.type;U.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt);let fe=a0(ae);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,He),G.bufferData(G.PIXEL_PACK_BUFFER,Ht.byteLength,G.STREAM_READ),G.readPixels(Q,pt,ht,dt,Tt.convert(ge),Tt.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(G.READ_FRAMEBUFFER,ie);let Re=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lp(G,Re,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,He),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ht),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(He),G.deleteSync(Re),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Q=null,pt=0){let ht=Math.pow(2,-pt),dt=Math.floor(U.image.width*ht),Ht=Math.floor(U.image.height*ht),Kt=Q!==null?Q.x:0,Vt=Q!==null?Q.y:0;kt.setTexture2D(U,0),gt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,pt,0,0,Kt,Vt,dt,Ht),gt.unbindTexture()},this.copyTextureToTexture=function(U,Q,pt=null,ht=null,dt=0,Ht=0){let Kt,Vt,Xt,ie,ae,ge,jt,fe,He,Re=U.isCompressedTexture?U.mipmaps[Ht]:U.image;if(pt!==null)Kt=pt.max.x-pt.min.x,Vt=pt.max.y-pt.min.y,Xt=pt.isBox3?pt.max.z-pt.min.z:1,ie=pt.min.x,ae=pt.min.y,ge=pt.isBox3?pt.min.z:0;else{let be=Math.pow(2,-dt);Kt=Math.floor(U.width*be),Vt=Math.floor(U.height*be),U.isDataArrayTexture?Xt=Re.depth:U.isData3DTexture?Xt=Math.floor(Re.depth*be):Xt=1,ie=0,ae=0,ge=0}ht!==null?(jt=ht.x,fe=ht.y,He=ht.z):(jt=0,fe=0,He=0);let Ae=Tt.convert(Q.format),fn=Tt.convert(Q.type),Jt;Q.isData3DTexture?(kt.setTexture3D(Q,0),Jt=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(kt.setTexture2DArray(Q,0),Jt=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(Q,0),Jt=G.TEXTURE_2D),gt.activeTexture(G.TEXTURE0),gt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),gt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),gt.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let Sn=gt.getParameter(G.UNPACK_ROW_LENGTH),Me=gt.getParameter(G.UNPACK_IMAGE_HEIGHT),Rs=gt.getParameter(G.UNPACK_SKIP_PIXELS),pn=gt.getParameter(G.UNPACK_SKIP_ROWS),Ga=gt.getParameter(G.UNPACK_SKIP_IMAGES);gt.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),gt.pixelStorei(G.UNPACK_SKIP_ROWS,ae),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let ji=U.isDataArrayTexture||U.isData3DTexture,Cs=Q.isDataArrayTexture||Q.isData3DTexture;if(U.isDepthTexture){let be=Pt.get(U),on=Pt.get(Q),ni=Pt.get(be.__renderTarget),Ie=Pt.get(on.__renderTarget);gt.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let tn=0;tn<Xt;tn++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,dt,ge+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(Q).__webglTexture,Ht,He+tn)),G.blitFramebuffer(ie,ae,ie+Kt,ae+Vt,jt,fe,jt+Kt,fe+Vt,G.DEPTH_BUFFER_BIT,G.NEAREST);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(dt!==0||U.isRenderTargetTexture||Pt.has(U)){let be=Pt.get(U),on=Pt.get(Q);gt.bindFramebuffer(G.READ_FRAMEBUFFER,F),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let ni=0;ni<Xt;ni++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,dt,ge+ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,dt),Cs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,on.__webglTexture,Ht,He+ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,on.__webglTexture,Ht),dt!==0?G.blitFramebuffer(ie,ae,ie+Kt,ae+Vt,jt,fe,jt+Kt,fe+Vt,G.COLOR_BUFFER_BIT,G.NEAREST):Cs?G.copyTexSubImage3D(Jt,Ht,jt,fe,He+ni,ie,ae,Kt,Vt):G.copyTexSubImage2D(Jt,Ht,jt,fe,ie,ae,Kt,Vt);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cs?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(Jt,Ht,jt,fe,He,Kt,Vt,Xt,Ae,fn,Re.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,Ht,jt,fe,He,Re.width,Re.height,Xt,Ae,Re.data):G.texSubImage3D(Jt,Ht,jt,fe,He,Kt,Vt,Xt,Ae,fn,Re):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Kt,Vt,Ae,fn,Re.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Re.width,Re.height,Ae,Re.data):G.texSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Kt,Vt,Ae,fn,Re);gt.pixelStorei(G.UNPACK_ROW_LENGTH,Sn),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,Rs),gt.pixelStorei(G.UNPACK_SKIP_ROWS,pn),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ga),Ht===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&G.generateMipmap(Jt),gt.unbindTexture()},this.initRenderTarget=function(U){Pt.get(U).__webglFramebuffer===void 0&&kt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?kt.setTextureCube(U,0):U.isData3DTexture?kt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?kt.setTexture2DArray(U,0):kt.setTexture2D(U,0),gt.unbindTexture()},this.resetState=function(){k=0,A=0,D=null,gt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Fd=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.6,steerReturn:2.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.65,steerReturn:2.3}];var Ud=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var eh=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((s,t)=>({type:"turbine",x:-30.5,z:s,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var zd=.008333333333333333,$i=Math.PI*2,re=(s,t,e)=>s<t?t:s>e?e:s;var Kn=(s,t,e)=>{let n=re((e-s)/(t-s),0,1);return n*n*(3-2*n)};var an=s=>(s=(s+Math.PI)%$i,s<0&&(s+=$i),s-Math.PI),Xs=(s,t)=>1-Math.exp(-s/t);var DM=9.81,Od={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,soilLock:.28,swing:.3,swingV0:.4,swingV1:3.5,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},Se=Od,va=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*Se.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?Se.relaxLenTracks:Se.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.soil=0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}soilFactor(){return 1-Se.soilLock*this.soil}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*Kn(4,e.maxSpeed+1,Math.abs(t)))*this.soilFactor()}swingAt(t){return Se.swing*(1-Kn(Se.swingV0,Se.swingV1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let i=this.def,r=re(+t.throttle||0,-1,1),o=re(+t.steer||0,-1,1),a=re(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=o*c*(t.cap>0&&t.cap<1?t.cap:1),f=o>.05?1:o<-.05?-1:0;f!==0&&f===this._holdSign?this._hold=Math.min(1,this._hold+n/Se.holdTime):f!==0?(this._holdSign=f,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let d=h-this.steer,m=this.steer;if(d!==0){let st=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,lt;if(st){let yt=1/(1+l/15*(l/15)),zt=!t.analog&&Math.abs(o)>=.999;lt=i.steerRate*yt*(zt?Se.rate0+(1-Se.rate0)*this._hold:1)}else{let yt=.3+.7*Math.min(1,Math.abs(d)/.1);lt=i.steerReturn*(.55+.45*Math.min(1,l/3))*yt}let Et=lt*n;this.steer=Math.abs(d)<=Et?h:this.steer+(d>0?Et:-Et)}this.articulated&&(this.artic=this.steer);let u=a,v=r>.02?1:r<-.02?-1:0;v!==0&&v!==this.gear?this.v*this.gear>.05?(u=Math.max(u,Math.abs(r)),this._beat=0):(u=Math.max(u,.6),this._beat+=n,this._beat>=Se.shiftBeat&&(this.gear=v,this._beat=0)):this._beat=0;let p=this.gear,g=u<.02&&Math.abs(r)>.02&&r*p>0,_=this.v*p,M=p>0?t.boost?i.maxSpeed:i.workSpeed:i.reverseSpeed,y=g?Math.abs(r)*M:0,w=0,b=0;if(g){b=y-_;let st=Se.govKp*b;(st<1||b<0)&&(this._gi=re(this._gi+Se.govKi*b*n,0,1)),w=re(st+this._gi,0,1)}else this._gi=0;this.demand=w,this.power+=(w-this.power)*Xs(n,w>this.power?Se.tauUp:Se.tauDown),this.power<1e-4&&w===0&&(this.power=0);let x=this.power,S=this.mu*DM,E=x*this.pm/Math.max(_,Se.vPowerFloor);this._aDrive+=(Math.min(S,E)-this._aDrive)*Xs(n,Se.thrustTau),x===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(u-this._brake)*Xs(n,Se.brakeTau),u===0&&this._brake<.001&&(this._brake=0);let R=Math.abs(this.kappa),I=(this.tracked?.07:.028)*l*l*R,C=e*this.draftRef*(.45+.55*l/i.workSpeed),F=Se.roll0+Se.roll1*l+(Se.eng0+Se.eng1*l)*(1-x)+I+C+Se.brake*this._brake;g&&b<-.3&&(F+=Se.retard*re((-b-.3)/1.2,0,1));let P=this.v+p*T*n,k=F*n;P>k?P-=k:P<-k?P+=k:P=0,this.accel=(P-this.v)/n,this.v=P,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=re((E>S?.35+.65*Kn(1,4,E/S):.35*E/S)*(this.tracked?.5:1)*(x>.02?1:0),0,1);let A=w>=1&&b>.4&&_>1.5?re((b-.4)/2.5,0,1):0,D=.22+.36*Math.abs(r)+.34*x+(t.boost&&g?.06:0)-.26*re(w-x,0,1)*Math.min(1,_/2+e)-.2*A;this.rpm+=(re(D,.16,1)-this.rpm)*Xs(n,.16);let B=this.curvatureFor(this.steer),W=Math.abs(this.v);this.kappa+=(B-this.kappa)*(1-Math.exp(-n*(W/this.relax+1/Se.relaxTau0))),B===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let V=-this.v*this.kappa;if(this.articulated){let st=(this.steer-m)/n,lt=this.L*.5;V+=this.swingAt(this.v)*(lt*st)/(lt*Math.cos(this.steer)+lt)}let O=V*n,H=O*.5,z=Math.abs(H)<1e-6?1-H*H/6:Math.sin(H)/H,Y=this.v*n*z,it=this.yaw+H;this.x-=Math.sin(it)*Y,this.z-=Math.cos(it)*Y,this.yaw+=O,this.yawRate=V,this.dist+=W*n,this.wheelAngle+=this.v*n/this.wheelR;let j=Se.bodyW,rt=Se.bodyZeta,mt=re(Se.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),Mt=re(-Se.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(j*j*(mt-this.pitch)-2*rt*j*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(j*j*(Mt-this.roll)-2*rt*j*this.rollV)*n,this.roll+=this.rollV*n}};var kM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},Ci=kM,Mm=Object.freeze([]),Gr=128,Bd=(()=>{let s=new Float64Array(Gr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Gr;n++)t+=.5*(e((n-1)/Gr)+e(n/Gr)),s[n]=t;for(let n=0;n<=Gr;n++)s[n]/=t;return s})();function NM(s){if(s<=0)return 0;if(s>=1)return 1;let t=s*Gr,e=t|0;return Bd[e]+(Bd[e+1]-Bd[e])*(t-e)}var qs=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=Mm,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(i=>t&i.bit).map(i=>({a:Math.min(i.a,i.b),b:Math.max(i.a,i.b)})).sort((i,r)=>i.a-r.a);e=[];for(let i of n){let r=e[e.length-1];r&&i.a<=r.b+1e-6?r.b=Math.max(r.b,i.b):e.push({a:i.a,b:i.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=Ci.downAt&&this.flip>=1?this.flatSegments():Mm}strokes(){return this._strokes}step(t,e,n,i){this._savePrev();let r=this.def,o=null;if(this.T>0){let S=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&S!==this.clock&&(T=S>this.clock?1:-1),T!==0&&this.clockV===0&&i){i.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let I of this.secs)I.hinged&&(this.wings[I.id].flexV+=T>0?-.5:.35)}let R=Ci.clockAccel*n;this.clockV+=re(T-this.clockV,-R,R),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,o="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,o="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let a=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=Ci.flexW,c=Ci.flexZeta,h=!1;for(let S of this.secs){let E=this.wings[S.id];if(S.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:re((this.clock-S.delay)/S.dur,0,1),R=S.foldAngle*(1-NM(T)),I=(R-E.ref)/n;E.flexV-=Ci.flexC*(I-E.refV),T!==E.t&&(T>=1?(h=!0,i&&i.push({type:"wing-down",x:this.x,z:this.z,section:S.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=R,E.refV=I}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*n,E.flex+=E.flexV*n,S.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),o&&i&&i.push({type:o,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,i&&i.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let f=t.v<-.15,d=this.targetLower&&!a&&this.flip>=1?f?.5:1:0,m=1.2/r.lowerTime,u=m/(.3*r.lowerTime),v=d-this.lower,p=v>0?m:Math.max(-m,v*9);this.lowerV+=re(p-this.lowerV,-u*n,u*n);let g=this.lower>=Ci.downAt;if(this.lower+=this.lowerV*n,this.lower>=d&&this.lowerV>0){let S=this.lowerV;if(this.lower=d,this.lowerV=0,d>=1){i&&i.push({type:"lower",x:this.x,z:this.z,speed:S});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<Ci.downAt&&(i&&i.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let _=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=_.x+Math.sin(this.yaw)*M,this.z=_.z+Math.cos(this.yaw)*M;else{let S=_.x-this.x,E=_.z-this.z;if(Math.hypot(S,E)>1e-9){let R=this.yaw+an(Math.atan2(-S,-E)-this.yaw),I=an(R-t.yaw);I>1.25?R=t.yaw+1.25+(R-t.yaw-I):I<-1.25&&(R=t.yaw-1.25+(R-t.yaw-I)),this.yaw=R,this.x=_.x+Math.sin(R)*M,this.z=_.z+Math.cos(R)*M}}let y=this.segments(),w=y.length>0&&t.v>Ci.minCutSpeed;this._strokes.length=0,w?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),w!==this.working&&(this.working=w,i&&i.push({type:w?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,x=this.flatSegments();for(let S=0;S<x.length;S++)b+=x[S].b-x[S].a;this.cutWidth=w?b:0,this.load=Kn(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,i=this.z-this._lz,r=Math.hypot(n,i),o=Math.abs(this.yaw-this._lyaw);if(!t&&r<Ci.strokeDist&&o<Ci.strokeAngle||r<1e-5&&o<1e-5)return;let a=this._lyaw,l=this.yaw,c=Math.cos(a),h=-Math.sin(a),f=Math.cos(l),d=-Math.sin(l),m=(a+l)*.5,u=-Math.sin(m),v=-Math.cos(m),p=n*u+i*v,g=(f-c)*u+(d-h)*v,_=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,y=this.s+r,w=this._cutSegs;for(let b=0;b<w.length;b++){let x=w[b].a,S=w[b].b;_>x+.02&&_<S-.02?(this._push(x,_,c,h,f,d,M,y,e,p+x*g<0),this._push(_,S,c,h,f,d,M,y,e,p+S*g<0)):this._push(x,S,c,h,f,d,M,y,e,p+(x+S)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,i,r,o,a,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*i},r0:{x:this._lx+e*n,z:this._lz+e*i},l1:{x:this.x+t*r,z:this.z+t*o},r1:{x:this.x+e*r,z:this.z+e*o},a:t,b:e,s0:a,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var ih=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,i,r,o){let a=this._last[e];if(this._lastPass[e]!==t&&(a=-1),a>=0){let c=n-this.px[a],h=i-this.pz[a];if(c*c+h*h<(o?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=i,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=a,a>=0){this.nxt[a]=l;let c=Math.floor(this.px[a]/4)+4096<<13|Math.floor(this.pz[a]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(a)}this._last[e]=l,this._lastPass[e]=t}};function wm(s,t,e,n,i){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4),c=n*n,h=!1;for(let f=r;f<=o;f++)for(let d=a;d<=l;d++){let m=s.buckets.get(f+4096<<13|d+4096);if(m)for(let u=0;u<m.length;u++){let v=m[u],p=s.nxt[v],g=s.px[p]-s.px[v],_=s.pz[p]-s.pz[v],M=g*g+_*_;if(M<1e-8)continue;let y=((t-s.px[v])*g+(e-s.pz[v])*_)/M;y=y<0?0:y>1?1:y;let w=s.px[v]+y*g,b=s.pz[v]+y*_,x=(t-w)*(t-w)+(e-b)*(e-b);if(x>=c)continue;let S=1/Math.sqrt(M);c=x,h=!0,i.x=w,i.z=b,i.nx=_*S,i.nz=-g*S}}return h}function nh(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function Sm(){return{L:{line:nh(),orbit:nh()},R:{line:nh(),orbit:nh()}}}var Pi={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function Em(s,t,e,n,i,r=-1,o=-1){let a=e.flatSegments(),l=a[0].a,c=a[a.length-1].b,h=t.yaw,f=t.x,d=t.z,m=-Math.sin(h),u=-Math.cos(h),v=Math.cos(h),p=-Math.sin(h),g=e.yaw,_=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),w=-Math.cos(g),b=t.def.rearAxleToHitch,x=e.def.hitchToWork,S=b+x,E=e.trailed,T=t.minRadius(0)*1.02,R=s.passEdges,I=e._cut?e.passId:-1,C=e.s;for(let F=0;F<2;F++){let P=F?c:l,k=F?1:-1,A=Math.abs(P),D=F?i.R:i.L,B=D.line,W=D.orbit;B.valid=!1,W.valid=!1;let V=e.x+P*_,O=e.z+P*M,H=k*_,z=k*M,Y=(st,lt,Et,yt,zt,Lt,Ft,Bt)=>{let nt=Et*v+yt*p>=0?1:-1,ft=(f-zt)*Et+(d-Lt)*yt-(Ft-A);st.valid=!0,st.kind=lt,st.eTip=Bt,st.ov=Ft,st.dev=Bt-Ft,st.kff=0,st.eR=ft*nt,st.sinPsi=nt*(m*Et+u*yt),st.c=0,st.Ra=0,st.pole=-1},it=(st,lt,Et,yt,zt,Lt,Ft,Bt,nt)=>{let ft=(Et-f)*v+(yt-d)*p>0?1:-1,St=zt-Ft*Lt,vt=k===ft,_t;if(E){let Rt=vt?St+A:St-A,gt=Rt*Rt+x*x-b*b;if(Rt<=0||gt<=0)return!1;_t=Math.sqrt(gt)}else{let Rt=St*St-S*S;if(Rt<=0)return!1;_t=vt?A+Math.sqrt(Rt):Math.sqrt(Rt)-A}if(!(_t>=T))return!1;let G=Et-f,Dt=yt-d,Ct=Math.hypot(G,Dt);return Ct<1e-6?!1:(st.valid=!0,st.kind=lt,st.eTip=Bt,st.ov=Ft,st.dev=Bt-Ft,st.kff=ft/_t,st.eR=-ft*(Ct-_t),st.sinPsi=ft*(m*G+u*Dt)/Ct,st.c=ft,st.Ra=_t,st.pole=nt,st.r=Ct,st.ahead=m*G+u*Dt,Ct>_t?(st.dT=Math.sqrt(Ct*Ct-_t*_t),st.sinT=Math.sin(Math.atan2(-G,-Dt)+ft*Math.asin(_t/Ct)-h)):(st.dT=0,st.sinT=st.sinPsi),!0)},j=n,rt=s.edges;for(let st=0;st<rt.length;st++){let lt=rt[st];if(H*lt.nx+z*lt.nz<.8)continue;let Et=(V-lt.x0)*lt.dx+(O-lt.z0)*lt.dz;if(Et<0||Et>lt.len)continue;let yt=(V-lt.x0)*lt.nx+(O-lt.z0)*lt.nz,zt=Math.abs(yt-Pi.boundaryOverlap);zt<j&&(j=zt,Y(B,"edge",lt.nx,lt.nz,V-yt*lt.nx,O-yt*lt.nz,Pi.boundaryOverlap,yt))}if(R.n>1){let st=n+.6,lt=Math.floor((V-st)/4),Et=Math.floor((V+st)/4),yt=Math.floor((O-st)/4),zt=Math.floor((O+st)/4),Lt=-1,Ft=0,Bt=0,nt=0,ft=0,St=0,vt=Pi.overlap;for(let _t=lt;_t<=Et;_t++)for(let G=yt;G<=zt;G++){let Dt=R.buckets.get(_t+4096<<13|G+4096);if(Dt)for(let Ct=0;Ct<Dt.length;Ct++){let Rt=Dt[Ct],gt=R.nxt[Rt];if(R.pass[Rt]===I&&R.ps[Rt]>C-8)continue;let Ot=R.px[gt]-R.px[Rt],Pt=R.pz[gt]-R.pz[Rt],kt=Ot*Ot+Pt*Pt;if(kt<1e-8)continue;let N=((V-R.px[Rt])*Ot+(O-R.pz[Rt])*Pt)/kt;if(N<0||N>1)continue;let L=1/Math.sqrt(kt),J=Pt*L,at=-Ot*L,et=J*H+at*z;if(et<0&&(J=-J,at=-at,et=-et),et<.85)continue;let xt=R.px[Rt]+N*Ot,q=R.pz[Rt]+N*Pt,Z=(V-xt)*J+(O-q)*at,K=Math.abs(Z-vt);if(K>=j)continue;let ot=(Ot*y+Pt*w)*L>=0?L:-L,wt=xt+Ot*ot*1.2,$=q+Pt*ot*1.2,ct=s.stateAt(wt+J*.4,$+at*.4);ct!==2&&ct!==4||s.stateAt(wt-J*.5,$-at*.5)===1&&(j=K,Lt=Rt,Ft=J,Bt=at,nt=xt,ft=q,St=Z)}}if(Lt>=0){let _t=Lt,G=Lt;for(let Ct=0;Ct<5;Ct++)R.prv[_t]>=0&&(_t=R.prv[_t]),R.nxt[G]>=0&&(G=R.nxt[G]);let Dt=!1;if(_t!==Lt&&G!==Lt){let Ct=R.px[_t],Rt=R.pz[_t],gt=R.px[Lt],Ot=R.pz[Lt],Pt=R.px[G],kt=R.pz[G],N=(gt-Ct)*(kt-Rt)-(Ot-Rt)*(Pt-Ct),L=Math.hypot(gt-Ct,Ot-Rt),J=Math.hypot(Pt-gt,kt-Ot),at=Math.hypot(Pt-Ct,kt-Rt),et=2*N/(L*J*at+1e-12);if(Math.abs(et)>1/150){let xt=2*(Ct*(Ot-kt)+gt*(kt-Rt)+Pt*(Rt-Ot)),q=Ct*Ct+Rt*Rt,Z=gt*gt+Ot*Ot,K=Pt*Pt+kt*kt,ot=(q*(Ot-kt)+Z*(kt-Rt)+K*(Rt-Ot))/xt,wt=(q*(Pt-gt)+Z*(Ct-Pt)+K*(gt-Ct))/xt,$=Math.hypot(nt-ot,ft-wt),ct=Ft*(ot-nt)+Bt*(wt-ft)>0?1:-1;Dt=it(B,"line",ot,wt,$,ct,vt,St,-1)}}Dt||Y(B,"line",Ft,Bt,nt,ft,vt,St)}}let mt=s.obstacles,Mt=24;for(let st=0;st<mt.length;st++){let lt=mt[st],Et=lt.x-V,yt=lt.z-O,zt=Math.hypot(Et,yt);if(zt<1e-6)continue;let Lt=lt.keepR-zt,Ft=Math.abs(Lt-Pi.ringOverlap);if(r===st&&o===F){if(Ft<26&&it(W,"orbit",lt.x,lt.z,lt.keepR,1,Pi.ringOverlap,Lt,st))break;continue}zt>lt.keepR+Mt+1||H*Et+z*yt<=0||Ft<Mt&&it(W,"orbit",lt.x,lt.z,lt.keepR,1,Pi.ringOverlap,Lt,st)&&(Mt=Ft)}}return i}var Hd=0,rn=1,Vd=2,Gd=3,FM=4,UM=5,ye=16,sh=.08,je=1e-9,rh=2,oh=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,i=-1/0,r=1/0,o=-1/0;for(let[h,f]of e)h<n&&(n=h),h>i&&(i=h),f<r&&(r=f),f>o&&(o=f);this.bounds={minX:n,maxX:i,minZ:r,maxZ:o};let a=this.cell;this.minX=Math.floor(n/a)*a-a,this.minZ=Math.floor(r/a)*a-a,this.nx=Math.ceil((i-this.minX)/a)+1,this.nz=Math.ceil((o-this.minZ)/a)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ye),this.bnz=Math.ceil(this.nz/ye),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let f=e[h],d=e[(h+1)%e.length];l+=f[0]*d[1]-d[0]*f[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let f=e[h],d=e[(h+1)%e.length],m=Math.hypot(d[0]-f[0],d[1]-f[1]),u=(d[0]-f[0])/m,v=(d[1]-f[1])/m;this.edges.push({x0:f[0],z0:f[1],x1:d[0],z1:d[1],dx:u,dz:v,len:m,nx:v*c,nz:-u*c})}this.obstacles=t.obstacles||[],this.passEdges=new ih,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:i}=this;if(this._init)i.set(this._init);else{let a=this.def.polygon,l=a.length,c=[];for(let h=0;h<e;h++){let f=this.minZ+(h+.5)*n;c.length=0;for(let d=0;d<l;d++){let m=a[d],u=a[(d+1)%l];m[1]>f!=u[1]>f&&c.push(m[0]+(f-m[1])/(u[1]-m[1])*(u[0]-m[0]))}c.sort((d,m)=>d-m);for(let d=0;d+1<c.length;d+=2){let m=Math.max(0,Math.ceil((c[d]-this.minX)/n-.5)),u=Math.min(t-1,Math.floor((c[d+1]-this.minX)/n-.5-1e-12));for(let v=m;v<=u;v++)i[h*t+v]=rn}}for(let h of this.obstacles){let f=h.keepR,d=Math.max(0,Math.floor((h.x-f-this.minX)/n)),m=Math.min(t-1,Math.ceil((h.x+f-this.minX)/n)),u=Math.max(0,Math.floor((h.z-f-this.minZ)/n)),v=Math.min(e-1,Math.ceil((h.z+f-this.minZ)/n));for(let p=u;p<=v;p++)for(let g=d;g<=m;g++){let _=this.minX+(g+.5)*n-h.x,M=this.minZ+(p+.5)*n-h.z,y=_*_+M*M,w=p*t+g;i[w]!==Hd&&(y<h.towerR*h.towerR?i[w]=UM:y<f*f&&(i[w]=Gd))}}this._init=i.slice()}this.blocks.fill(0);let r=0;for(let a=0;a<e;a++)for(let l=0;l<t;l++)i[a*t+l]===rn&&(r++,this.blocks[(a/ye|0)*this.bnx+(l/ye|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let o=this.dirtyRegion;o.x0=0,o.z0=0,o.x1=t-1,o.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),i=Math.floor((e-this.minZ)/this.cell);return n<0||i<0||n>=this.nx||i>=this.nz?Hd:this.state[i*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===rn||n===Gd}inside(t,e){let n=this.def.polygon,i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r][0],l=n[r][1],c=n[o][0],h=n[o][1];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(i=!i)}return i}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,i=this.nx,r=this.nz,o=this.minX,a=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,f=t.r0.x,d=t.r0.z,m=t.r1.x,u=t.r1.z,v=t.l1.x,p=t.l1.z,g=f-c,_=d-h,M=Math.hypot(g,_);M>1e-9&&(g*=sh/M,_*=sh/M,c-=g,h-=_,f+=g,d+=_),g=m-v,_=u-p,M=Math.hypot(g,_),M>1e-9&&(g*=sh/M,_*=sh/M,v-=g,p-=_,m+=g,u+=_);let y=Math.min(h,d,u,p),w=Math.max(h,d,u,p),b=Math.ceil((y-a)/n-.5-je),x=Math.floor((w-a)/n-.5+je);b<0&&(b=0),x>r-1&&(x=r-1);let S=0,E=0,T=0,R=i,I=-1;for(let F=b;F<=x;F++){let P=a+(F+.5)*n,k=1/0,A=-1/0,D;if(h<=P+je&&d>=P-je||d<=P+je&&h>=P-je)if(Math.abs(d-h)<1e-12)c<k&&(k=c),c>A&&(A=c),f<k&&(k=f),f>A&&(A=f);else{let z=(P-h)/(d-h);z=z<0?0:z>1?1:z,D=c+z*(f-c),D<k&&(k=D),D>A&&(A=D)}if(d<=P+je&&u>=P-je||u<=P+je&&d>=P-je)if(Math.abs(u-d)<1e-12)f<k&&(k=f),f>A&&(A=f),m<k&&(k=m),m>A&&(A=m);else{let z=(P-d)/(u-d);z=z<0?0:z>1?1:z,D=f+z*(m-f),D<k&&(k=D),D>A&&(A=D)}if(u<=P+je&&p>=P-je||p<=P+je&&u>=P-je)if(Math.abs(p-u)<1e-12)m<k&&(k=m),m>A&&(A=m),v<k&&(k=v),v>A&&(A=v);else{let z=(P-u)/(p-u);z=z<0?0:z>1?1:z,D=m+z*(v-m),D<k&&(k=D),D>A&&(A=D)}if(p<=P+je&&h>=P-je||h<=P+je&&p>=P-je)if(Math.abs(h-p)<1e-12)v<k&&(k=v),v>A&&(A=v),c<k&&(k=c),c>A&&(A=c);else{let z=(P-p)/(h-p);z=z<0?0:z>1?1:z,D=v+z*(c-v),D<k&&(k=D),D>A&&(A=D)}if(A<k)continue;let B=Math.ceil((k-o)/n-.5-je),W=Math.floor((A-o)/n-.5+je);if(B<0&&(B=0),W>i-1&&(W=i-1),W<B)continue;let V=F*i,O=(F/ye|0)*this.bnx,H=!1;for(let z=B;z<=W;z++){let Y=l[V+z];Y===rn?(l[V+z]=Vd,S++,this.blocks[O+(z/ye|0)]--,H=!0):Y===Vd?E++:Y===Gd&&(l[V+z]=FM,T++,H=!0)}if(H){B<R&&(R=B),W>I&&(I=W);let z=this.dirtyRegion;F<z.z0&&(z.z0=F),F>z.z1&&(z.z1=F)}}if(S||T){this.remaining-=S,this.version++,this.dirty=!0;let F=this.dirtyRegion;R<F.x0&&(F.x0=R),I>F.x1&&(F.x1=I)}let C=n*n;return e.fresh=S*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:i,nx:r,nz:o,state:a}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let f=r+1>>1,d=o+1>>1,m=this._occ||(this._occ=new Uint8Array(f*d));m.fill(0);for(let u=0;u<n.length;u++){if(!n[u])continue;let v=u%t,p=u/t|0,g=Math.min(r,(v+1)*ye),_=Math.min(o,(p+1)*ye);for(let M=p*ye;M<_;M++)for(let y=v*ye;y<g;y++)a[M*r+y]===rn&&(m[(M>>1)*f+(y>>1)]=1)}for(let u=0;u<m.length;u++){if(m[u]!==1)continue;let v=0,p=0,g=0,_=1/0,M=-1/0,y=1/0,w=-1/0;for(h.push(u),m[u]=2;h.length;){let b=h.pop(),x=b%f,S=b/f|0;for(let E=S*2;E<S*2+2&&E<o;E++)for(let T=x*2;T<x*2+2&&T<r;T++)a[E*r+T]===rn&&(v++,p+=T,g+=E,T<_&&(_=T),T>M&&(M=T),E<y&&(y=E),E>w&&(w=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let R=x+T,I=S+E;if(R<0||I<0||R>=f||I>=d)continue;let C=I*f+R;m[C]===1&&(m[C]=2,h.push(C))}}l.push({x:this.minX+(p/v+.5)*i,z:this.minZ+(g/v+.5)*i,area:v*i*i,minX:this.minX+_*i,maxX:this.minX+(M+1)*i,minZ:this.minZ+y*i,maxZ:this.minZ+(w+1)*i})}}else{let f=new Uint8Array(t*e);for(let d=0;d<n.length;d++){if(!n[d]||f[d])continue;let m=0,u=0,v=0,p=1/0,g=-1/0,_=1/0,M=-1/0;for(h.push(d),f[d]=1;h.length;){let y=h.pop(),w=y%t,b=y/t|0,x=n[y];m+=x,u+=x*(w*ye+ye/2-.5),v+=x*(b*ye+ye/2-.5),w*ye<p&&(p=w*ye),w*ye+ye-1>g&&(g=w*ye+ye-1),b*ye<_&&(_=b*ye),b*ye+ye-1>M&&(M=b*ye+ye-1);for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let T=w+E,R=b+S;if(T<0||R<0||T>=t||R>=e)continue;let I=R*t+T;n[I]&&!f[I]&&(f[I]=1,h.push(I))}}l.push({x:this.minX+(u/m+.5)*i,z:this.minZ+(v/m+.5)*i,area:m*i*i,minX:this.minX+p*i,maxX:this.minX+(g+1)*i,minZ:this.minZ+_*i,maxZ:this.minZ+(M+1)*i})}}l.sort((f,d)=>d.area-f.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:i,blocks:r}=this,o=!1;t:for(let a=0;a<r.length;a++){if(!r[a])continue;let l=a%i,c=a/i|0,h=Math.min(t,(l+1)*ye),f=Math.min(e,(c+1)*ye);for(let d=c*ye;d<f;d++)for(let m=l*ye;m<h;m++){if(n[d*t+m]!==rn)continue;let u=!0;for(let v=-rh;v<=rh&&u;v++){let p=d+v;if(!(p<0||p>=e))for(let g=-rh;g<=rh;g++){let _=m+g;if(_<0||_>=t)continue;let M=n[p*t+_];if(M!==rn&&M!==Hd){u=!1;break}}}if(u){o=!0;break t}}}return this._core=o,o}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:i,blocks:r,cell:o}=this,a=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%i,h=l/i|0,f=Math.min(t,(c+1)*ye),d=Math.min(e,(h+1)*ye);for(let m=h*ye;m<d;m++){let u=-1;for(let v=c*ye;v<=f;v++)if(v<f&&n[m*t+v]===rn)n[m*t+v]=Vd,u<0&&(u=v);else if(u>=0){let g=this.minX+u*o,_=this.minX+v*o,M=this.minZ+m*o,y=M+o;a.push({l0:{x:g,z:y},r0:{x:_,z:y},l1:{x:g,z:M},r1:{x:_,z:M},a:0,b:_-g,s0:0,s1:o,passId:-1,side:1,def:null,v:0,sliver:!0}),u=-1}}r[l]=0}if(a.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return a}};var ah=Od,$d={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},kn=$d,uh=0,dh=0,bn=0,ui=0,ya=0,fs=0,lh=0,$s=0,Ys=0,Ii=0,Xd=-1,Tm=0,fh=0,di=0,Rm=0,Cm=0,ch=1,qd=!1,Pm=0,Im=1,Lm=1,Dm=1,ba=0,Xr=0,gh=!1,Ma=0,wa=0;function Yd(s,t,e){let n=s.def;uh=s.x,dh=s.z,bn=s.yaw,ui=s.steer,ya=s.kappa,fs=s._hold,lh=s._holdSign,$s=t.x,Ys=t.z,Ii=t.yaw,fh=Math.max(s.v,e),di=Math.abs(fh),Rm=s.lockAt(di),Cm=1/(1+di/15*(di/15)),ch=s.L,qd=s.articulated,Pm=s.swingAt(di),Im=n.steerRate,Lm=n.steerReturn*(.55+.45*Math.min(1,di/3)),Dm=di/s.relax+1/ah.relaxTau0,ba=n.rearAxleToHitch,Xr=t.def.hitchToWork,gh=t.trailed;let i=t.flatSegments();Ma=i[0].a,wa=i[i.length-1].b,Xd=-1}function Wr(s,t,e,n=1){let i=s*Rm*n,r=s>.05?1:s<-.05?-1:0;r!==0&&r===lh?fs=Math.min(1,fs+e/ah.holdTime):r!==0?(lh=r,fs=0):(fs=Math.max(0,fs-e/.15),fs===0&&(lh=0));let o=i-ui,a=ui;if(o!==0){let p=Math.abs(i)>Math.abs(ui)&&i*ui>=0,g;p?g=Im*Cm*(!t&&Math.abs(s)>=.999?ah.rate0+(1-ah.rate0)*fs:1):g=Lm*(.3+.7*Math.min(1,Math.abs(o)/.1));let _=g*e;ui=Math.abs(o)<=_?i:ui+(o>0?_:-_)}let l=(a+ui)*.5,c=qd?Math.tan(l*.5)/(ch*.5):Math.tan(l)/ch;e!==Xd&&(Xd=e,Tm=1-Math.exp(-e*Dm)),ya+=(c-ya)*Tm;let h=-fh*ya;if(qd){let p=ch*.5;h+=Pm*(p*(ui-a)/e)/(p*Math.cos(ui)+p)}let f=h*e,d=f*.5,m=Math.abs(d)<1e-6?1-d*d/6:Math.sin(d)/d,u=fh*e*m,v=bn+d;if(uh-=Math.sin(v)*u,dh-=Math.cos(v)*u,bn+=f,gh){let p=uh+Math.sin(bn)*ba,g=dh+Math.cos(bn)*ba,_=p-$s,M=g-Ys;if(_*_+M*M>1e-18){let y=Ii+an(Math.atan2(-_,-M)-Ii),w=an(y-bn);w>1.25?y=bn+1.25+(y-bn-w):w<-1.25&&(y=bn-1.25+(y-bn-w)),Ii=y,$s=p+Math.sin(y)*Xr,Ys=g+Math.cos(y)*Xr}}}function km(){gh||(Ii=bn,$s=uh+Math.sin(bn)*(ba+Xr),Ys=dh+Math.cos(bn)*(ba+Xr))}var Nm=()=>Math.abs(ui)<1e-4&&Math.abs(ya)<15e-5;function Fm(s=64){return{n:0,cap:s,lx:new Float32Array(s),lz:new Float32Array(s),rx:new Float32Array(s),rz:new Float32Array(s),yaw:new Float32Array(s),s:new Float32Array(s),endYaw:0}}function Am(s,t){km();let e=s.n++,n=Math.cos(Ii),i=-Math.sin(Ii);s.lx[e]=$s+Ma*n,s.lz[e]=Ys+Ma*i,s.rx[e]=$s+wa*n,s.rz[e]=Ys+wa*i,s.yaw[e]=Ii,s.s[e]=t}function qr(s,t,e,n,i){let r=!!(i&&i.analog),o=i&&i.cap||1,a=i&&i.hold!==void 0?i.hold:1/0,l=i&&i.wait||0,c=i&&i.length||kn.length,h=i&&i.step||kn.step;Yd(t,e,1.5),s.n=0,Am(s,0);let f=Math.min(kn.dt,h*.5/di),d=0,m=h,u=0;for(;d<c&&s.n<s.cap;)Wr(u<l?0:u<l+a?n:0,r,f,o),u+=f,d+=di*f,d>=m&&(Am(s,d),m+=h);return s.endYaw=bn,s}var ph=0,mh=0,hh=0;function Wd(s,t,e,n,i,r){Yd(s,t,1.5);let a=kn.dt,l=0;for(;l<i-1e-9;l+=a)Wr(e,!1,Math.min(a,i-l),n);for(let h=0;h<240&&!(h>2&&Nm());h++)Wr(0,!1,a);if(gh)for(let h=0,f=Math.ceil(4*Xr/(di*a));h<f;h++)Wr(0,!1,a);let c=r>0?wa:Ma;km(),ph=$s+c*Math.cos(Ii),mh=Ys-c*Math.sin(Ii),hh=bn}function Zd(s,t,e,n,i,r,o){let a=Math.abs(an(i-s.yaw)),l=0,c=.4;for(let f=0;f<6&&(Wd(s,t,e,n,c,o),!(-r*(hh-s.yaw)>=a));f++)l=c,c*=2;if(-r*(hh-s.yaw)<a)return-1;for(let f=0;f<8;f++){let d=(l+c)*.5;Wd(s,t,e,n,d,o),-r*(hh-s.yaw)>=a?c=d:l=d}let h=(l+c)*.5;return Wd(s,t,e,n,h,o),h}function Kd(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var _a={x:0,z:0,nx:0,nz:0};function Jd(s,t,e,n){s.valid=!1;let i=n.x,r=n.z,o=-Math.sin(e.yaw),a=-Math.cos(e.yaw),l=kn.reach,c=null,h=t.edges;for(let f=0;f<h.length;f++){let d=h[f],m=o*d.nx+a*d.nz;if(m<.2)continue;let u=((d.x0-i)*d.nx+(d.z0-r)*d.nz)/m;if(u<-1||u>=l)continue;let v=(i+o*u-d.x0)*d.dx+(r+a*u-d.z0)*d.dz;v<-.5||v>d.len+.5||(l=u,c=d)}if(t.passEdges.n>1){let f=0;for(let d=1;d<l-.5;d+=.5){let m=t.stateAt(i+o*d,r+a*d);if(m===1)f+=.5;else if(m===2&&f>=2){if(wm(t.passEdges,i+o*(d-.25),r+a*(d-.25),1.2,_a)){let u=_a.nx,v=_a.nz,p=o*u+a*v;if(p<0&&(u=-u,v=-v,p=-p),p>=.2)return s.valid=!0,s.kind="line",s.qx=_a.x,s.qz=_a.z,s.nx=u,s.nz=v,s.dist=(s.qx-i)*u+(s.qz-r)*v,s.x0=s.qx-v*60,s.z0=s.qz+u*60,s.x1=s.qx+v*60,s.z1=s.qz-u*60,!0}break}else f=0}}return c?(s.valid=!0,s.kind="edge",s.nx=c.nx,s.nz=c.nz,s.dist=(c.x0-i)*c.nx+(c.z0-r)*c.nz,s.qx=i+o*l,s.qz=r+a*l,s.x0=c.x0,s.z0=c.z0,s.x1=c.x1,s.z1=c.z1,!0):!1}function jd(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:Kd()}}var Um=s=>s==="edge"?Pi.boundaryOverlap:Pi.overlap;function zm(s,t){return t>0?Math.atan2(s.nz,-s.nx):Math.atan2(-s.nz,s.nx)}function Qd(s,t,e,n,i,r){s.valid=!1,s.dir=i;let o=r||(Jd(s.edge,t,e,n)?s.edge:null);if(!o||!o.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let a=zm(o,i),l=an(a-e.yaw),c=Math.abs(l);if(l*i>0||c<kn.minTurn||c>kn.maxTurn)return!1;let h=Zd(e,n,i,1,a,i,-i);if(h<0)return!1;let f=-Math.sin(e.yaw),d=-Math.cos(e.yaw),m=f*o.nx+d*o.nz,v=-((ph-o.qx)*o.nx+(mh-o.qz)*o.nz-Um(o.kind))/m;if(v>kn.reach||v<-12)return!1;let p=i>0?Ma:wa;return s.valid=!0,s.kind=o.kind,s.turn=c,s.hold=h,s.dist=v,s.early=v/di,s.yawT=a,s.tx=-Math.sin(a),s.tz=-Math.cos(a),s.markX=n.x+p*Math.cos(n.yaw)+f*v,s.markZ=n.z-p*Math.sin(n.yaw)+d*v,s.landX=ph+f*v,s.landZ=mh+d*v,r&&r!==s.edge&&Object.assign(s.edge,r),!0}function Om(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function Bm(s,t,e,n,i){s.valid=!1;let r=zm(i,n),o=an(r-t.yaw),a=Math.abs(o);if(o*n>0||a<.35||a>kn.maxTurn)return!1;let l=Um(i.kind),c=-n,h=v=>{let p=Zd(t,e,n,v,r,n,c);return p<0?NaN:(s.hold=p,(ph-i.qx)*i.nx+(mh-i.qz)*i.nz-l)},f=h(1);if(f!==f)return!1;if(s.err=f,s.yawT=r,s.lam=1,s.short=0,f>=0)return s.valid=!0,!0;let d=kn.lamMin,m=1,u=h(d);if(u!==u)return!1;if(u<0)return s.lam=d,s.short=-u,s.valid=!0,!0;for(let v=0;v<9;v++){let p=(d+m)*.5;h(p)>=0?d=p:m=p}return s.lam=d,h(d),s.valid=!0,!0}function Hm(s,t,e,n,i=0,r=0,o=1){Yd(s,t,1.5);for(let a=0;a<i-1e-9;a+=kn.dt)Wr(r,!1,kn.dt,o);for(let a=0;a<240&&!(a>2&&Nm());a++)Wr(0,!1,kn.dt);return-n*an(bn-e)>=0}function Vm(s,t,e,n,i){return an(i-s.yaw)*e>0?0:Zd(s,t,e,n,i,e,-e)}function Gm(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function Wm(s,t,e,n){s.valid=!1;let i=t.obstacles,r=e.yaw,o=-Math.sin(r),a=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=n.flatSegments(),f=e.def.rearAxleToHitch,d=n.def.hitchToWork,m=f+d,u=Math.max(Math.abs(e.v),1.5),v=kn.reach;for(let p=0;p<i.length;p++){let g=i[p],_=g.x-e.x,M=g.z-e.z,y=_*o+M*a,w=_*l+M*c;if(y<-2||y>v)continue;let b=w>0?1:-1,x=Math.abs(b>0?h[h.length-1].b:h[0].a),S=g.keepR-Pi.ringOverlap,E;if(n.trailed){let I=S+x,C=I*I+d*d-f*f;if(C<=0)continue;E=Math.sqrt(C)}else{let I=S*S-m*m;if(I<=0)continue;E=x+Math.sqrt(I)}if(E<e.minRadius(0)*1.02||Math.abs(w)>E+6)continue;let T=e.def.steerRate/(1+u/15*(u/15)),R=u*(.1+.5*Math.abs(e.steerFor(1/E))/T);v=y,s.valid=!0,s.pole=p,s.side=b,s.Ra=E,s.off=Math.abs(w)-E,s.early=(y-R)/u,s.x=g.x,s.z=g.z,s.r=g.keepR}return s.valid}var Gn={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},xh=class{constructor(t){this.field=t,this.mode="soft",this.sense=Sm(),this._edge=Kd(),this._shape=Om(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,n,i,r){let o=Gn,a=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(a===0||a!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=a,this._tiHeld=0,this._ti=0,this._tiTried=a!==0&&a===this._tiLast&&this._tiAgo<o.tiInsist,a===0))return t;if(this._tiHeld+=r,!i||!n.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<o.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,f=Math.abs(h.dev);if(h.valid&&f>.35&&f<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!Jd(this._edge,this.field,e,n)||!Bm(l,e,n,a,this._edge)||l.err>o.tiLate||l.short>o.tiEarly)return t;this._ti=1,this._tiDir=a,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!Hm(e,n,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=o.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,n,i){let r=this.state,o=this.mode,a=o==="gps"?Gn.gps:Gn.soft,l=this._kind==="orbit"&&r.strength>.3,c=Em(this.field,e,n,Math.max(a.capE*Gn.hyst,a.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=re(+t.steer||0,-1,1),f=o!=="off"&&e.v>.5&&!t.pilot,d=Gn.turnIn?this._turnIn(h,e,n,f&&!l,i):h,m=Math.abs(d),u=null,v="",p=!1,g=!1,_=-1;for(let C=0;C<2;C++){let F=C?"R":"L",P=c[F].orbit;if(!P.valid)continue;let k=this._kind==="orbit"&&this._orbPole===P.pole&&r.strength>.3,A=Math.sqrt(Math.max(0,P.r*P.r-P.ahead*P.ahead))-P.Ra,D=P.ahead>0&&P.r>P.Ra,B=A>-a.orbIn&&A<a.orbOut,W=Math.abs(e.steer)/e.soilFactor()<1.5*Math.abs(e.steerFor(P.kff))+.03,V=k?Math.abs(P.eR)<3.5&&Math.abs(P.sinPsi)<.5||D&&P.ahead<a.orbAhead*1.3&&A>-2.5&&A<4.5:(Math.abs(P.dev)<a.orbE||Math.abs(P.eR)<a.orbE)&&Math.abs(P.sinPsi)<a.orbPsi||D&&W&&B&&P.ahead<a.orbAhead;V&&f&&!k&&(_=P.pole);let O=d*P.c;O>.12&&(g=!0);let H=O>.12&&(k||this._orbHold>=Gn.orbitHold)||o==="gps"&&k&&this._orbLatch&&O>-.1;V&&H&&(!u||Math.abs(P.eR)<Math.abs(u.eR))&&(u=P,v=F,p=!0)}this._orbHold=g?this._orbHold+i:0;let M=null,y="",w=!1;m>.3?(this._inSign=d>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=i;for(let C=0;C<2;C++){let F=C?"R":"L",P=c[F].line;P.valid&&(!M||Math.abs(P.dev)<Math.abs(M.dev)*(this._side===y?.6:1))&&(M=P,y=F)}if(!u&&M){let C=this._kind!=="orbit"&&this._side===y&&r.strength>.3,F=C?Gn.hyst:1;Math.abs(M.eR)<a.capE*F&&Math.abs(M.sinPsi)<a.capPsi*F&&Math.abs(M.dev)<a.capE*F?(u=M,v=y):M.eR*M.sinPsi<0&&Math.abs(M.eR)<a.landE&&Math.abs(M.sinPsi)<a.landPsi&&Math.abs(M.sinPsi)>Math.abs(M.eR)/16&&(C||this._inT<Gn.landMemory&&this._inSign*M.eR<0)&&(u=M,v=y,w=!0)}m>a.inHi&&!p?this._lock=Gn.lockout:this._lock>0&&(this._lock-=i);let b=0;f&&u&&(p?b=1:(this._lock<=0||w)&&(b=1-Kn(a.inLo,a.inHi,m)));let x=u?p?"orbit":u.kind:this._kind,S=u?v:this._side;u&&r.strength>0&&(x!==this._kind||S!==this._side)&&x==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let E=r.strength;r.strength+=(b-E)*Xs(i,b>E?p||w?.1:a.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&b===0&&(r.strength=0);let T=d;if(u){let C=a.Ld,F=(p?.3:.6)*C,P=re(u.eR,-F,F)/(C*C)+2*Gn.zeta*u.sinPsi/C,k=u.kff-(p?re(P,-Gn.orbitFb*Math.abs(u.kff),Gn.orbitFb*Math.abs(u.kff)):P);if(p){(this._kind!=="orbit"||this._orbPole!==u.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let W=Math.abs(e.v),V=e.def.steerRate/(1+W/15*(W/15)),O=W*(.1+.5*Math.abs(e.steerFor(u.kff))/V),H=Math.abs(u.sinT)*14>u.dT,z=H?u.ahead:u.dT;u.ahead>0&&u.r>u.Ra+.02&&z>.5*O||(this._orbJoined=!0),this._orbJoined||(k=u.kff*(1-Kn(.5*O,1.5*O,z))-(H?0:re(2*Gn.zeta*u.sinT/C,-.07,.07)))}let A=e.lockAt(e.v),D=e.steerFor(k)/A,B=w?a.landTrim:a.trim;this._cmd=p?re(D,-1,1):re(D,-B,B),this._side=v,this._kind=p?"orbit":u.kind,p&&(this._orbPole=u.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!p&&this._kind==="orbit"&&o!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?T=d+(this._cmd-d)*r.strength:T=re(d+this._cmd*r.strength,-1,1),t.steer=T,t.analog=!0):this._ti===2&&(t.steer=T),this._ti===1&&!p&&(t.cap=this._cap),p&&(this._ti=0),r.turnIn=this._ti,r.key=h>.5?1:h<-.5?-1:0,r.ring=_;let R=C=>C.valid&&Math.abs(C.dev)<2,I=p?u:M||(R(c.L.orbit)?c.L.orbit:R(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=o!=="off"&&!!u,r.tracking=!!I&&Math.abs(I.dev)<1.5,I?(r.side=p?v:M?y:I===c.L.orbit?"L":"R",r.kind=I.kind,r.error=I.eTip,r.dev=I.dev):(r.error=0,r.dev=0),T}};var $r={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},tf=[.25,.5,.75,.9];var Xm=s=>s>=.92?"PERFECT":s>=.78?"GREAT":s>=.55?"GOOD":"OK",vh=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,i=$r.cornerR,r=e.edges,o=r.length;this.corners=e.def.polygon.map(([a,l],c)=>{let h=r[c],f=r[(c+o-1)%o],d=[],m=Math.max(0,Math.floor((a-2*i-e.minX)/n)),u=Math.min(e.nx-1,Math.ceil((a+2*i-e.minX)/n)),v=Math.max(0,Math.floor((l-2*i-e.minZ)/n)),p=Math.min(e.nz-1,Math.ceil((l+2*i-e.minZ)/n));for(let g=v;g<=p;g++)for(let _=m;_<=u;_++){let M=e.minX+(_+.5)*n,y=e.minZ+(g+.5)*n,w=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-f.x0)*f.nx+(y-f.z0)*f.nz);w>0&&w<i&&b>0&&b<i&&e.state[g*e.nx+_]===rn&&d.push(g*e.nx+_)}return{x:a,z:l,cells:d,eA:h,eB:f,done:d.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(a=>{let l=[],c=a.keepR+$r.ringBand,h=Math.max(0,Math.floor((a.x-c-e.minX)/n)),f=Math.min(e.nx-1,Math.ceil((a.x+c-e.minX)/n)),d=Math.max(0,Math.floor((a.z-c-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((a.z+c-e.minZ)/n));for(let u=d;u<=m;u++)for(let v=h;v<=f;v++)Math.hypot(e.minX+(v+.5)*n-a.x,e.minZ+(u+.5)*n-a.z)<c&&e.state[u*e.nx+v]===rn&&l.push(u*e.nx+v);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,i){let r=$r,o=this.stats;if(this._lineD>=(i?r.lineLen*.5:r.lineLen)){let a=this._lineAbs/this._lineD,l=re(1-a/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,o.lineAccuracy=this._qSum/this._qLen,o.lines++,l>=r.streakAt?(o.streak++,o.streak>o.bestStreak&&(o.bestStreak=o.streak)):o.streak=0,o.multiplier=1+Math.min(o.streak,10)*.1,o.points+=Math.round(40*l*o.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:o.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else i&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let i=this.stats,r=this.field,o=t.vehicle,a=t.implement,l=$r;i.time+=e;let c=Math.abs(o.v)*e;i.distance+=c,(t.fresh||t.overlap)&&(i.area+=t.fresh,i.overlapArea+=t.overlap,i.efficiency=i.area/(i.area+i.overlapArea||1),i.points+=t.fresh*i.multiplier);let h=a.working,f=t.assist.sense,d=null;if(h){let _=f.L.line,M=f.R.line;_.valid&&Math.abs(_.dev)<1&&(d=_),M.valid&&Math.abs(M.dev)<1&&(!d||Math.abs(M.dev)<Math.abs(d.dev))&&(d=M)}d?(this._lineD+=c,this._lineAbs+=Math.abs(d.dev)*c,this._lineSigned+=d.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,a.x,a.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,a.x,a.z,!0));let m=r.obstacles;for(let _=0;_<m.length;_++){let M=m[_],y=this.orb[_],w=o.x-M.x,b=o.z-M.z;if(!y.on&&w*w+b*b>1600)continue;let x=f.L.orbit.valid&&f.L.orbit.pole===_?f.L.orbit:f.R.orbit.valid&&f.R.orbit.pole===_?f.R.orbit:null,S=x?Math.abs(x.dev):1/0,E=y.on||(M.x-a.x)*-Math.sin(a.yaw)+(M.z-a.z)*-Math.cos(a.yaw)<o.def.rearAxleToHitch+a.def.hitchToWork+1,T=h&&E&&(y.on?S<l.orbitKeep:S<l.orbitTouch),R=Math.atan2(b,w);T?(y.on?y.ang+=an(R-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=S),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:_})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(_,n)):y.on&&(y.gap+=e,y.ang+=an(R-y.last),y.gap>.5&&this._endOrbit(_,n)),y.last=R}this._cornerT-=e;let u=this._cornerT<=0;u&&(this._cornerT=.25);let v=a.flatSegments(),p=Math.cos(a.yaw),g=-Math.sin(a.yaw);for(let _=0;_<this.corners.length;_++){let M=this.corners[_];if(M.done)continue;let y=a.x-M.x,w=a.z-M.z,b=y*y+w*w;if(b>1600){M.filled&&u&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let x=0;x<2;x++){let S=x?v[v.length-1].b:v[0].a,E=a.x+S*p,T=a.z+S*g;for(let R=0;R<2;R++){let I=R?M.eB:M.eA,C=R?I.len-((E-I.x0)*I.dx+(T-I.z0)*I.dz):(E-I.x0)*I.dx+(T-I.z0)*I.dz;if(C<-1.5||C>l.cornerRun)continue;let F=Math.abs((E-I.x0)*I.nx+(T-I.z0)*I.nz-.1);F<1.5&&(i.time-M.at[R]>1&&this._cornerVisit(M,R),M.sum[R]+=F*c,M.len[R]+=c,M.at[R]=i.time)}}if(u){if(!M.filled){let x=0;for(let S=0;S<M.cells.length;S++)r.state[M.cells[S]]===rn&&x++;x<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<tf.length&&r.progress>=tf[this._mile];)n.push({type:"milestone",x:o.x,z:o.z,pct:Math.round(tf[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let i=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),o=r===null?.25:re(1-(r-.05)/.45,0,1),a=e*(.3+.7*o);i.corners++,i.points+=Math.round(100*a*i.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:a,label:Xm(a),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let i=0;for(let o=0;o<n.cells.length;o++)e.state[n.cells[o]]===rn&&i++;let r=1-i/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],i=this.field.obstacles[t],r=this.stats,o=this.field,a=Math.abs(n.ang)/(2*Math.PI);if(a>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,f=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<f&&(h+=l[y]*l[y]);let d=Math.sqrt(c/n.n),m=Math.sqrt(h/f),u=a>=.97,v=re(1-(m-.03)/.5,0,1),p=re(1-d/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let w=0;w<n.cells.length;w++)o.state[n.cells[w]]===rn&&y++;g=1-y/n.cells.length}let _=re((g-.85)/.145,0,1),M=u?.45*v+.35*_+.2*p:.7*v+.3*p;u&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,a)*r.multiplier),e.push({type:"orbit",x:i.x,z:i.z,pole:t,quality:M,label:u?Xm(M):"ARC",turns:Math.min(1,a),rms:d,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var ps=25,_h=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,i){let r=this.field.obstacles,o=t.def;this._cool>0&&(this._cool-=n);let a=!1,l=0,c=0,h=0,f=t.yaw,d=-Math.sin(f),m=-Math.cos(f),u=o.width*.5,v=o.wheelbase+o.frontOverhang-u,p=Math.min(0,u-o.rearAxleToHitch);for(let y=0;y<r.length;y++){let w=r[y],b=w.x-t.x,x=w.z-t.z;if(b*b+x*x>1600)continue;{let z=re(b*d+x*m,p,v),Y=t.x+d*z,it=t.z+m*z,j=Y-w.x,rt=it-w.z,mt=Math.hypot(j,rt),Mt=w.towerR+u-mt;if(Mt>0&&mt>1e-6){let st=j/mt,lt=rt/mt;t.x+=st*Mt,t.z+=lt*Mt;let Et=-(d*st+m*lt)*t.v,yt=z*(m*st-d*lt);Math.abs(yt)>.5&&(t.yaw+=re(.3*Mt/yt,-.02,.02)),Et>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,Et/Math.max(.5,Math.abs(t.v))))),a=!0,l=Math.max(l,Et),c=Y,h=it}}let S=e.flatSegments(),E=S[0].a,T=S[S.length-1].b,R=e.def.transportWidth*.5;E>-R&&(E=-R),T<R&&(T=R);let I=e.trailed?e.yaw:t.yaw,C=Math.cos(I),F=-Math.sin(I),P,k;if(e.trailed)P=e.x,k=e.z;else{let z=o.rearAxleToHitch+e.def.hitchToWork;P=t.x-d*z,k=t.z-m*z}let A=re((w.x-P)*C+(w.z-k)*F,E,T),D=P+C*A,B=k+F*A,W=D-w.x,V=B-w.z,O=Math.hypot(W,V),H=w.towerR+.3-O;if(H>0&&O>1e-6){let z=W/O,Y=V/O,it=D-t.x,j=B-t.z,rt=t.yawRate,mt=d*t.v+rt*j,Mt=m*t.v-rt*it,st=-(mt*z+Mt*Y),lt=j*z-it*Y,Et=0;Math.abs(lt)>1.5&&(Et=re(.6*H/lt,-.012,.012),t.yaw+=Et);let yt=H-Et*lt;t.x+=z*yt,t.z+=Y*yt,e.trailed&&(e.x+=z*H,e.z+=Y*H),st>0&&(t.v*=Math.max(0,1-3*n)),a=!0,l=Math.max(l,st),c=D,h=B}}a&&!this.contact&&this._cool<=0&&l>.3&&(i.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=a;let g=this.field.bounds,_=0,M=0;if(t.x<g.minX-ps?_=g.minX-ps-t.x:t.x>g.maxX+ps&&(_=g.maxX+ps-t.x),t.z<g.minZ-ps?M=g.minZ-ps-t.z:t.z>g.maxZ+ps&&(M=g.maxZ+ps-t.z),_!==0||M!==0){let y=1-Math.exp(-5*n),w=Math.hypot(_,M);t.x+=_*y,t.z+=M*y;let b=-(d*_+m*M)/w*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,w/4)*5*n*b))}}};var qm=["off","soft","gps"],zM=1.1,ef=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=zd,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,i){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==i){if(this.n>=this.cap){let a=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(a);c.set(this[l]),this[l]=c}this.cap=a}let o=this.n++;this.at[o]=this.steps,this.thr[o]=t,this.steer[o]=e,this.brake[o]=n,this.flags[o]=i}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},Sa=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:i=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new va(e),this.implement=new qs(n),this.field=new oh(t),this.assist=new xh(this.field),this.score=new vh(this.field),this.collider=new _h(this.field),this.events=[],this.strokes=[],this.recorder=i?new ef:null,this.loadScale=re(n.minPower/e.power*zM,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,o=this.implement,a=this.vehicle,l=qs.prototype,c=va.prototype;o.toggleFold=()=>{r._pendFold=!r._pendFold},o.toggleLower=()=>{r._pendLower=!r._pendLower},o.setFold=h=>{!!h!=!!(o.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},o.setLower=h=>{!!h!=!!(o.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},a.reset=h=>{c.reset.call(a,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},o.reset=h=>{l.reset.call(o,h||a),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=zd){let n=this._c,i=this.implement,r=this.vehicle,o=this.events;n.throttle=Math.fround(re(+t.throttle||0,-1,1)),n.steer=Math.fround(re(+t.steer||0,-1,1)),n.brake=Math.fround(re(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot,n.cap=1;let a=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(a?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,qm.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),a&&qs.prototype.toggleFold.call(i),l&&qs.prototype.toggleLower.call(i),r.soil=Math.min(1,i.load*this.loadScale)*Math.min(1,i.def.width/12),this.assist.step(n,r,i,e),r.step(n,i.load*this.loadScale,e),this.collider.step(r,i,e,o),i.step(r,n,e,o);let c=0,h=0,f=i.strokes();if(f.length){let m=i._cutSegs,u=m[0].a,v=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<f.length;g++){let _=f[g],M=this.field.paint(_);c+=M.fresh,h+=M.overlap,_.a===u&&(_.s0===0&&p.add(_.passId,0,_.l0.x,_.l0.z,0,!0),p.add(_.passId,0,_.l1.x,_.l1.z,_.s1,!1)),_.b===v&&(_.s0===0&&p.add(_.passId,1,_.r0.x,_.r0.z,0,!0),p.add(_.passId,1,_.r1.x,_.r1.z,_.s1,!1)),this.strokes.push(_)}}let d=this._ctx;if(d.fresh=c,d.overlap=h,!this.finished){this.score.step(d,e,o);for(let m=o.length-1;m>=0&&o[m].type==="bump"&&!o[m]._n;m--)o[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(o);let u=this.field.finishSlivers();for(let v=0;v<u.length;v++)u[v].def=this.implementDef,this.strokes.push(u[v]);this.score.stats.area+=m,this.finished=!0,o.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new nf(this)}},nf=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new Sa({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,i=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,o=e.flags[r],a=e.at[r]===this._i;i.throttle=e.thr[r],i.steer=e.steer[r],i.brake=e.brake[r],i.boost=!!(o&1),i.fold=!!(o&2),i.lower=!!(o&4),i.analog=!!(o&8),i.pilot=!!(o&64),n.assist.mode=qm[o>>4&3],n.step(i,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var ln=s=>(s%=$i,s<0?s+$i:s);function OM(s,t,e){let n=Math.sin(t),i=Math.sin(e),r=Math.cos(t),o=Math.cos(e),a=Math.cos(t-e),l=[],c=2+s*s-2*a+2*s*(n-i);if(c>=0){let f=Math.atan2(o-r,s+n-i);l.push(["L",ln(-t+f),"S",Math.sqrt(c),"L",ln(e-f)])}if(c=2+s*s-2*a+2*s*(i-n),c>=0){let f=Math.atan2(r-o,s-n+i);l.push(["R",ln(t-f),"S",Math.sqrt(c),"R",ln(-e+f)])}if(c=-2+s*s+2*a+2*s*(n+i),c>=0){let f=Math.sqrt(c),d=Math.atan2(-r-o,s+n+i)-Math.atan2(-2,f);l.push(["L",ln(-t+d),"S",f,"R",ln(-ln(e)+d)])}if(c=s*s-2+2*a-2*s*(n+i),c>=0){let f=Math.sqrt(c),d=Math.atan2(r+o,s-n-i)-Math.atan2(2,f);l.push(["R",ln(t-d),"S",f,"L",ln(e-d)])}let h=(6-s*s+2*a+2*s*(n-i))/8;if(Math.abs(h)<=1){let f=ln($i-Math.acos(h)),d=ln(t-Math.atan2(r-o,s-n+i)+f/2);l.push(["R",d,"L",f,"R",ln(t-e-d+f)])}if(h=(6-s*s+2*a+2*s*(i-n))/8,Math.abs(h)<=1){let f=ln($i-Math.acos(h)),d=ln(-t-Math.atan2(r-o,s+n-i)+f/2);l.push(["L",d,"R",f,"L",ln(ln(e)-t-d+f)])}return l}var yh=class s{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,i=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),o=-Math.sin(this.yaw),a=this.x+t*e*r,l=this.z+t*e*o;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:a,cz:l,phi0:Math.atan2(this.z-l,this.x-a),work:i}),this.yaw-=t*n,this.x=a-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,i,r){let o=this.x,a=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,f=n+Math.PI/2,d=c-o,m=h-a,u=Math.hypot(d,m),v=Math.atan2(m,d),p=OM(u/i,ln(l-v),ln(f-v)),g=null,_=1/0;for(let M of p){let y=new s(this.x,this.z,this.yaw),w=0;for(let x=0;x<6;x+=2){let S=M[x],E=M[x+1];w+=E*i,S==="S"?y.line(E*i):y.arc(S==="R"?1:-1,i,E)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(an(y.yaw-n))>.01)continue;let b=w+(r?r(y.prims):0);b<_&&(_=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=_,!0}};function BM(s,t,e){if(s.dir===0)e.x=s.x0-Math.sin(s.yaw0)*t,e.z=s.z0-Math.cos(s.yaw0)*t;else{let n=s.phi0+s.dir*t/s.r;e.x=s.cx+s.r*Math.cos(n),e.z=s.cz+s.r*Math.sin(n)}return e}function Ea(s,t={}){return new sf(s,t)}var sf=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,i=t.implement,r=n.def,o=i.def;this.half=o.width/2,this.h=r.rearAxleToHitch,this.d=o.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*o.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),i=this._tmp,r=0;for(let o of t)for(let a=0;a<=o.len;a+=1.5){BM(o,a,i);for(let l of e)Math.hypot(i.x-l.x,i.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,i){let r=this.sim.fieldDef.polygon,o=1/0,a=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],f=r[(c+1)%r.length],d=i?h[0]:h[1],m=i?f[0]:f[1],u=i?h[1]:h[0],v=i?f[1]:f[0];if(d<=l&&m>=l||m<=l&&d>=l)if(Math.abs(m-d)<1e-9)o=Math.min(o,u,v),a=Math.max(a,u,v);else{let p=u+(l-d)/(m-d)*(v-u);o=Math.min(o,p),a=Math.max(a,p)}}return[o,a]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,i=t.vehicle,r=this.half*2,o=.15,a=r-.12,l=n.maxX-n.minX+2*o-r,c=l<=0?1:Math.ceil(l/a-1e-6)+1,h=a,f=[];for(let _=0;_<c;_++)f.push(c>1?Math.min(n.minX-o+this.half+_*h,n.maxX+o-this.half):(n.minX+n.maxX)/2);Math.abs(i.x-f[c-1])<Math.abs(i.x-f[0])&&f.reverse();let d=i.z>(n.minZ+n.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,i.minRadius(this.vWork)*1.3)),u=t.implement.trailed?10:this.slowSteer?9:5,v=new yh(i.x,i.z,i.yaw),p=new Set,g=_=>_.keepR-.1;for(let _=0;_<c;_++){let M=f[_],[y,w]=this.spanAt(M,M-this.half,M+this.half,!0),b=d?-1:1,x=d?0:Math.PI,S=(d?w:y)-b*(this.D+1.2),E=(d?y:w)+b*(this.D+1),T=(v.z-S)*b,R=Math.abs(v.x-M),I=S;_===0&&R<2&&Math.abs(an(v.yaw-x))<.2&&T>-40&&(v.z-(d?w:y))*b<this.D-.3?(I=v.z,v.x=M,v.yaw=x):(v.dubinsTo(M,S-b*u,x,m,F=>this.avoidCost(F))||(v.x=M,v.z=S-b*u,v.yaw=x),v.line(u)),this.buildLane(v,M,I,E,b,p,g),d=!d}return v.prims}buildLane(t,e,n,i,r,o,a){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,f=0,d=(i-n)*r,m=l.map((u,v)=>({o:u,k:v,tp:(u.z-n)*r,yp:(u.x-e)*h})).sort((u,v)=>u.tp-v.tp);for(let u of m){let v=u.o,p=this.orbitRadius(a(v)),g=Math.max(this.Rslow,v.towerR+c.def.width/2+.9),_=p>=g;if(_||(p=Math.max(g,v.towerR+this.half+2.2)),!(Math.abs(u.yp)<Math.min(p,this.half+v.keepR-.05))||u.tp<0||u.tp>d)continue;let y=Math.abs(u.yp),w=u.yp<=0?1:-1,b=this.Rfillet;if(_)for(;b>this.Rslow+.5;b-=.5){let P=p+1,k=Math.sqrt(Math.max(0,(P+b)*(P+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,k)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let x=P=>P+b-Math.hypot(b+this.half,this.D),S=_?re(v.towerR+1-x(p),0,2):0,E=p+S,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(y+b)*(y+b))),R=Math.atan2(T,y+b);if(u.tp-T<f+.5||u.tp+T>d-.5)continue;let I=o.has(u.k)?0:1;o.add(u.k);let C=2*R+I*$i;t.line(u.tp-T-f,!0);let F=t.prims.length;if(t.arc(w,b,R,!0),S>.05&&I){let P=Math.min(.2,C*.1),k=Math.min(R,8/E);t.arc(-w,E,P,!0),t.x+=(t.x-v.x)*(p/E-1),t.z+=(t.z-v.z)*(p/E-1),t.arc(-w,p,C-P-k,!0),t.x+=(t.x-v.x)*(E/p-1),t.z+=(t.z-v.z)*(E/p-1),t.arc(-w,E,k,!0)}else t.arc(-w,E,C,!0);t.arc(w,b,R,!0),this.slowSteer&&(t.prims[F].vmax=5.5,t.prims[F+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),f=u.tp+T}t.line(d-f,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let i=e.remainingPatches().filter(m=>!this.skip.some(u=>Math.hypot(u.x-m.x,u.z-m.z)<2.5));if(!i.length)return null;let r=i[0],o=this.half*2,a=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let u=m?r.minX:r.minZ,v=m?r.maxX:r.maxZ,p=(u+v)/2,g=v-u<=o-.6?[p,v-this.half+.3,u+this.half-.3]:[u+this.half-.3,v-this.half+.3];for(let _ of e.obstacles){let M=m?_.x:_.z;g.push(M+l(_),M-l(_))}for(let _ of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-_)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:_})};h(!0),h(!1);let f=null;for(let m of c){let u=0,v=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/a)),_=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/a)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/a)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/a));for(let S=M;S<=y;S++)for(let E=g;E<=_;E++){if(e.state[S*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*a,R=e.minZ+(S+.5)*a,I=m.axisZ?T:R,C=m.axisZ?R:T;Math.abs(I-m.u)>this.half-.1||(u++,C<v&&(v=C),C>p&&(p=C))}if(!u)continue;let w=!0,b=this.D+this.lowerLead+1,x=this.D+2.5;for(let S of e.obstacles){let E=Math.abs((m.axisZ?S.x:S.z)-m.u),T=m.axisZ?S.z:S.x;E<this.half+S.towerR+.7&&T>v-b-3&&T<p+b+3&&(w=!1)}w&&(!f||u>f.n)&&(f={...m,n:u,a0:v,a1:p,lead:b,tail:x})}if(this._target={x:r.x,z:r.z,area:r.area},!f)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let d=null;for(let m of[1,-1]){let u=new yh(n.x,n.z,n.yaw),v=f.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?f.a0-f.lead:f.a1+f.lead,g=f.a1-f.a0+f.lead+f.tail,_=f.axisZ?f.u:p,M=f.axisZ?p:f.u;if(!u.dubinsTo(_,M,v,this.Rslow*1.15,w=>this.avoidCost(w)))continue;let y=u.cost;u.line(this.lowerLead,!1),u.line(g-this.lowerLead,!0),(!d||y<d.cost)&&(d={prims:u.prims,cost:y})}return d?(this.cleanups++,this.tried.push({axisZ:f.axisZ,u:f.u,x:r.x,z:r.z}),d.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,i=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!i.unfolded)return i.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return i.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let o=this.route[this.idx],a=o?this.measure(o):null;for(;o&&this.s>=o.len;)this.idx++,this.s=0,o=this.route[this.idx],a=o?this.measure(o):null;if(!o){if(this._target){let y=this._target,w=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return i.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=o.dir===0?0:o.dir/o.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),w=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;o.len-this.s<l*w&&(c=M)}let f=this.Ld+Math.max(0,l-6)*.25,d=c-re(a.eR,-.6*f,.6*f)/(f*f)-2*a.sinPsi/f;r.steer=re(n.steerFor(d)/n.lockAt(n.v),-1,1);let m=this.vWork,u=0,v=this.idx,p=this.s,g=3+l*l/6;for(;v<this.route.length&&u<g;){let M=this.route[v];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(v>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),u+=M.len-p,p=0,v++}(Math.abs(a.eR)>2.5||Math.abs(a.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=re(m/this.vWork,0,1),r.brake=l>m+.4?re((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let _=o.work;if(!_){let M=o.len-this.s,y=this.idx+1,w=l*i.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<w;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<w&&(_=!0)}return!!i.targetLower!==_&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),i=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let o=-Math.sin(t.yaw0),a=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,f=e.z-t.z0;this.s=h*o+f*a,n.eR=h*l+f*c,n.sinPsi=i*l+r*c}else{let o=e.x-t.cx,a=e.z-t.cz,l=Math.hypot(o,a)||1e-6,c=t.dir*(Math.atan2(a,o)-t.phi0),h=this.s/t.r;c=h+an(c-h),c<-1&&(c+=$i),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(i*o+r*a)/l}return n}};var HM={turnEase:.38,nearEase:.3,nearIn:16,dropLead:1.2,dropMin:2.5,liftLook:1.3,liftWait:.2,hardTurn:.5,paceMax:3,paceT:1.4,paceWait:.45,ringWait:.45,lookMax:80,turnRoom:8,parkWait:1.4,handPace:1.5},Qe=HM,Li=.6,Yr=.07;function $m(s,t,e=1){if(t<0)return Math.max(-1,t/s.reverseSpeed);let n=t/s.workSpeed,i=n*e;return i<=1?i*Li:Math.min(1,Li+(1-Li)*(i-1)/(Qe.paceMax-1))}var bh=class{constructor(){this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0},this.reset()}reset(){this.started=!1,this.parked=!1,this.pace=1,this.clear=0,this.stalled=!1,this._idle=0,this._away=0,this._lift=0,this._stall=0,this._slide=0,this._sx=0,this._sz=0,this._scan=0}_crop(t,e){let n=t.vehicle,i=t.implement,r=i.flatSegments(),o=r[0].a,a=r[r.length-1].b,l=n.kappa*.6,c=i.yaw-l*e,h=i.yaw-l*e*.5,f=i.x-Math.sin(h)*e,d=i.z-Math.cos(h)*e,m=Math.cos(c),u=-Math.sin(c),v=Math.max(4,Math.round((a-o)/.5)),p=0;for(let g=0;g<v;g++){let _=o+.3+(a-o-.6)*g/(v-1);t.field.stateAt(f+m*_,d+u*_)===rn&&p++}return p/v}_implement(t,e){let n=t.implement,i=t.vehicle,r=Math.max(0,i.v);if(n.targetLower){let h=Math.max(2.5,r*Qe.liftLook),f=!1;for(let d=.2;d<=h&&!f;d+=1)f=this._crop(t,d)>0;this._lift=f?0:this._lift+e,this._lift>Qe.liftWait&&(t.toggleLower(),this._lift=0);return}if(i.v<-.1)return;let o=Math.max(Qe.dropMin,r*n.def.lowerTime*Qe.dropLead+.6),a=Math.abs(i.steer)/i.lockAt(i.v)>Qe.hardTurn,l=t.field.progress>.9,c=0;for(let h=0;h<=o;h+=.8)c=Math.max(c,this._crop(t,h));c>(a?l?.12:.6:0)&&t.toggleLower()}_look(t){let e=t.vehicle,n=t.implement,i=t.field,r=-Math.sin(e.yaw),o=-Math.cos(e.yaw),a=n.def.width/2,l=Qe.lookMax,c=0;for(let h=1;h<Qe.lookMax;h+=1)if(c=this._cropAhead(i,n,r,o,h,a)?0:c+1,c>=6){l=h-6;break}l-=a+Qe.turnRoom;for(let h of i.obstacles){let f=h.x-e.x,d=h.z-e.z,m=f*r+d*o,u=Math.abs(f*o-d*r);if(m<-4||u>a+h.keepR+7)continue;let v=u<a+h.towerR+1;for(let p=0;p<10&&!v;p++){let g=p*.6283;v=i.stateAt(h.x+Math.cos(g)*(h.keepR+.6),h.z+Math.sin(g)*(h.keepR+.6))===rn}v&&(l=Math.min(l,m-8))}return Math.max(0,l)}_cropAhead(t,e,n,i,r,o){for(let a=-2;a<=2;a++){let l=a*.45*o;if(t.stateAt(e.x+n*r-i*l,e.z+i*r+n*l)===rn)return!0}return!1}_away_(t){let e=t.vehicle,n=-Math.sin(e.yaw),i=-Math.cos(e.yaw);for(let r=0;r<=60;r+=3)if(t.field.inside(e.x+n*r,e.z+i*r))return!1;return!0}controls(t,e,n){let i=this.out,r=e.implement,o=e.vehicle,a=t.speed??null,l=t.held||a!==null||!!t.tap;if(i.throttle=0,i.brake=0,i.steer=t.steer,i.analog=!0,e.finished)return this.pace=1,i.brake=1,i.steer=0,i;if(!this.started){if(!l)return this.pace=1,i;this.started=!0,r.T>0&&!r.targetUnfold&&e.toggleFold()}if(this._idle=l?0:this._idle+n/this.pace,!r.unfolded)return this.pace=1,i.brake=Math.abs(o.v)>.05?1:0,i;if(n>0&&this._implement(e,n),a!==null&&a<Yr)return this.pace=1,this.parked=!1,this._stall=0,this.stalled=!1,a>-Yr||o.v>.05?i.brake=1:i.throttle=-re((-a-Yr)/(.9-Yr),.2,1),i;if(this._away=!l&&this._away_(e)?this._away+n:0,l?this.parked=!1:this._away>Qe.parkWait&&(this.parked=!0),this.parked)return this.pace=1,i.brake=.5,i;if(o.v<.2&&r.targetLower&&r.lower<.9)return this.pace=1,i;(this._scan-=n)<=0&&(this._scan=.05,this.clear=this._look(e));let c=e.assist.state,h=c.kind==="orbit"&&c.strength>.3,f=Math.abs(t.steer),d=r.working&&!h?1-Kn(0,Qe.nearIn,this.clear):0;if(a!==null?i.throttle=re(a/Li,.12,1):i.throttle=1-(h?0:Math.max(Qe.turnEase*Kn(.45,.95,f),Qe.nearEase*d)),c.turnIn===1&&f>.5&&(i.steer=Math.sign(t.steer)),this._slide=f>.12?this._slide+n:0,c.ring>=0&&!h&&f>.12&&this._slide<Qe.ringWait){let u=e.field.obstacles[c.ring];if(((u.x-o.x)*Math.cos(o.yaw)-(u.z-o.z)*Math.sin(o.yaw))*i.steer>0){let p=1.25*o.steerFor(1/(r.def.width/2+u.keepR-1))*o.soilFactor()/o.lockAt(o.v);i.steer=re(i.steer,-p,p)}}i.analog=Math.abs(i.steer)<.999;let m=this._idle>Qe.paceWait&&r.working&&Math.abs(o.steer)<.05&&o.v>.6*o.def.workSpeed*i.throttle;return a!==null?this.pace=Math.min(1+(Qe.paceMax-1)*re((a-Li)/(1-Li),0,1),f>.3&&!c.engaged?Qe.handPace:Qe.paceMax):this.pace=m?re(this.clear/(Math.max(3,o.v)*Qe.paceT),1,Qe.paceMax):1,Math.hypot(o.x-this._sx,o.z-this._sz)>.8?(this._sx=o.x,this._sz=o.z,this._stall=0):this._stall+=n,this.stalled=this._stall>1.5,i}};var ms=16,gs=8;function VM(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ym(s=256){let t=VM(1337),e=u=>{let v=new Float32Array(u*u);for(let p=0;p<v.length;p++)v[p]=t();return{g:v,freq:u}},n=(u,v,p)=>{let g=u.freq,_=v*g,M=p*g,y=Math.floor(_),w=Math.floor(M),b=_-y,x=M-w,S=b*b*(3-2*b),E=x*x*(3-2*x),T=(y%g+g)%g,R=(w%g+g)%g,I=(T+1)%g,C=(R+1)%g,F=u.g[R*g+T],P=u.g[R*g+I],k=u.g[C*g+T],A=u.g[C*g+I];return(F+(P-F)*S)*(1-E)+(k+(A-k)*S)*E},i=[4,8,16,32].map(e),r=[24,48,96].map(e),o=[64,128].map(e),a=(u,v,p)=>{let g=0,_=.5,M=0;for(let y of u)g+=n(y,v,p)*_,M+=_,_*=.5;return g/M},l=new Float32Array(s*s),c=new Float32Array(s*s),h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let v=0;v<s;v++){let p=(v+.5)/s,g=(u+.5)/s,_=u*s+v,M=a(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[_]=M,c[_]=a(i,p,g),h[_]=a(o,p,g)}let f=u=>{let v=1e9,p=-1e9;for(let g of u)v=Math.min(v,g),p=Math.max(p,g);for(let g=0;g<u.length;g++)u[g]=(u[g]-v)/(p-v)};f(l),f(c),f(h);let d=new Uint8Array(s*s*4);for(let u=0;u<s;u++)for(let v=0;v<s;v++){let p=u*s+v,g=u*s+(v+s-1)%s,_=u*s+(v+1)%s,M=(u+s-1)%s*s+v,y=(u+1)%s*s+v;d[p*4]=Math.max(0,Math.min(255,127.5+(l[_]-l[g])*420)),d[p*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),d[p*4+2]=c[p]*255,d[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new vn(d,s,s,en,Ge);return m.wrapS=m.wrapT=is,m.minFilter=In,m.magFilter=De,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=Dn,m.needsUpdate=!0,m}function GM(s,t,e,n,i,r){let o=i-e,a=r-n,l=o*o+a*a,c=l>0?((s-e)*o+(t-n)*a)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(s-e-o*c,t-n-a*c)}function WM(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let[o,a]=s[i],[l,c]=s[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var rf=4,XM=4,of=8;function Zm(s,t,e=5){let n=Math.ceil(t.sizeX*e),i=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*i*4),o=s.polygon,a=s.obstacles??[];for(let c=0;c<i;c++)for(let h=0;h<n;h++){let f=t.minX+(h+.5)/n*t.sizeX,d=t.minZ+(c+.5)/i*t.sizeZ,m=(c*n+h)*4,u=1e9;for(let M=0,y=o.length-1;M<o.length;y=M++)u=Math.min(u,GM(f,d,o[y][0],o[y][1],o[M][0],o[M][1]));let v=WM(o,f,d),p=-1e9,g=0,_=1e9;for(let M of a){let y=(M.pad??0)-Math.max(Math.abs(f-M.x),Math.abs(d-M.z));y>p&&(p=y,g=M.bushy?1:0),_=Math.min(_,Math.hypot(f-M.x,d-M.z))}r[m]=v?Math.max(1,Math.min(255,u/rf*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/XM)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,_/of*255)}let l=new vn(r,n,i,en,Ge);return l.minFilter=In,l.magFilter=De,l.generateMipmaps=!0,l.wrapS=l.wrapT=xn,l.colorSpace=Dn,l.needsUpdate=!0,l}function Km(s,t=2){let e=1e9,n=1e9,i=-1e9,r=-1e9;for(let[o,a]of s.polygon)e=Math.min(e,o),i=Math.max(i,o),n=Math.min(n,a),r=Math.max(r,a);return e-=t,n-=t,i+=t,r+=t,{minX:e,minZ:n,maxX:i,maxZ:r,sizeX:i-e,sizeZ:r-n}}var Zr=s=>{let t=new qt(s);return new X(t.r,t.g,t.b)},af={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function Jm(){let s=t=>Array.from({length:t},()=>new ne);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new ne},uMapPx:{value:new Ut},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:s(ms)},uImplB:{value:s(ms)},uHi:{value:s(gs)},uCropP:{value:new ne(.5,1,0,0)},uCropGrid:{value:new ne(0,0,100,50)},uCrop3D:{value:new X},uCropShape:{value:new ne(1,1,.3,.05)},uCropLod:{value:new X(26,42,1)},uCropFarA:{value:new X},uCropFarB:{value:new X},uCropUnder:{value:new X},uCropTop:{value:new X},uCropBase:{value:new X},uTune:{value:new ne(1.25,1,1,1)},uTune2:{value:new ne(.13,2.4,1,1)}}}var Kr=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${gs}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape; uniform vec3 uCropLod;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var Ta=10,Mh=6,lf={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},wh=class{constructor(t,e,n,i,r=4096){this.renderer=t,this.bounds=e,this.uniforms=i,this.capacity=r;let o=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,o/e.sizeX,o/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let a=this.rt=new Rn(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:en,type:Ge,minFilter:In,magFilter:De,generateMipmaps:!0,colorSpace:Dn});this.mask=a.textures[0],this.data=a.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Vn,this.data.minFilter=this.data.magFilter=Te,this.data.generateMipmaps=!1,this.data.name="surface.data",i.uMask.value=this.mask,i.uData.value=this.data,i.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),i.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*Mh*Ta),this.n=0;let l=this.ib=new ss(this.buf,Ta);l.setUsage(hi);let c=this.geo=new _e;c.setAttribute("aPos",new Cn(l,2,0)),c.setAttribute("aU",new Cn(l,1,2)),c.setAttribute("aAcross",new Cn(l,2,3)),c.setAttribute("aExt",new Cn(l,2,5)),c.setAttribute("aMeta",new Cn(l,3,7)),this.mat=new Bs({glslVersion:Or,depthTest:!1,depthWrite:!1,side:ve,blending:Gi,uniforms:{uMap:i.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new me(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Ns,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Hs(-1,1,1,-1,0,1),this.fillMat=new Bs({glslVersion:Or,depthTest:!1,depthWrite:!1,blending:oc,blendEquation:Wi,blendSrc:sa,blendDst:ia,blendSrcAlpha:sa,blendDstAlpha:ia,uniforms:{uState:{value:null},uRect:{value:new ne},uMap:i.uMap,uGen:{value:new ne},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new me(new Si(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new qt,this._setSlot(0,lf,0),this.clear()}_setSlot(t,e,n){let i=new qt(e.tint??lf.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(i.r,i.g,i.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",i=this.slots.get(n);if(i===void 0){i=this.nSlots<ms?this.nSlots++:ms-1,this.slots.set(n,i);let r=t?.kind;this._setSlot(i,t?.furrow??lf,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=i}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,i=t.r0,r=t.l1,o=t.r1,a=t.a??-.5*Math.hypot(i.x-n.x,i.z-n.z),l=t.b??-a,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,f=i.x-n.x,d=i.z-n.z,m=o.x-r.x,u=o.z-r.z,v=Math.hypot(f,d)||1,p=Math.hypot(m,u)||1;f/=v,d/=v,m/=p,u/=p;let g=this.buf,_=this.n*Mh*Ta,M=(R,I,C,F,P)=>{g[_]=R,g[_+1]=I,g[_+2]=C,g[_+3]=F,g[_+4]=P,g[_+5]=a,g[_+6]=l,g[_+7]=e,g[_+8]=c,g[_+9]=h,_+=Ta},y=i.x-n.x,w=i.z-n.z,b=o.x-r.x,x=o.z-r.z,S=y*x-w*b,E=-1,T=-1;if(Math.abs(S)>1e-12){let R=r.x-n.x,I=r.z-n.z;E=(R*x-I*b)/S,T=(R*w-I*y)/S}if(E>0&&E<1&&T>0&&T<1){let R=n.x+y*E,I=n.z+w*E,C=a+(l-a)*(E+T)*.5,F=(f+m)*.5,P=(d+u)*.5,k=.15;M(n.x,n.z,a,f,d),M(r.x,r.z,a,m,u),M(R+F*k,I+P*k,C+k,F,P),M(i.x,i.z,l,f,d),M(o.x,o.z,l,m,u),M(R-F*k,I-P*k,C-k,F,P)}else M(n.x,n.z,a,f,d),M(i.x,i.z,l,f,d),M(r.x,r.z,a,m,u),M(i.x,i.z,l,f,d),M(o.x,o.z,l,m,u),M(r.x,r.z,a,m,u);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),i=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=i,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*Mh*Ta;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*Mh),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,i,r,o,a=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new vn(new Uint8Array(e*n),e,n,us,Ge),this.stateTex.minFilter=this.stateTex.magFilter=Te,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(i,r,1/(e*o),1/(n*o)),c.uGen.value.set(a,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),i=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||i<0||n>=this.w||i>=this.h)return null;let r=new Uint8Array(4),o=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,i,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,i,1,1,o,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:o[0],angle:o[1],time:o[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var qM=`
varying vec3 vFsWorld;
${Kr}
uniform vec4 uImplA[${ms}]; uniform vec4 uImplB[${ms}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,$M=`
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
    float vd = fC.r * ${rf.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${of.toFixed(1)};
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
`;function jm(s,t){let e=new Lr(s.polygon.map(([c,h])=>new Ut(c,h))),n=new Zo(e),i=n.attributes.position;for(let c=0;c<i.count;c++){let h=i.getX(c),f=i.getY(c);i.setXYZ(c,h,0,f)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let o=n.index;if(o){let c=o.getX(0),h=o.getX(1),f=o.getX(2);if((i.getZ(h)-i.getZ(c))*(i.getX(f)-i.getX(c))-(i.getX(h)-i.getX(c))*(i.getZ(f)-i.getZ(c))<0)for(let m=0;m<o.count;m+=3){let u=o.getX(m+1);o.setX(m+1,o.getX(m+2)),o.setX(m+2,u)}}n.computeBoundingSphere(),n.computeBoundingBox();let a=new rs({color:16777215,roughness:1,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+qM).replace("#include <map_fragment>",$M).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},a.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new me(n,a);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),a.dispose()}}}function YM(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ZM(s,t,e=7){let n=YM(e),i=[],r=[],o=[],a=[],l=[];for(let u=0;u<s;u++)l.push(u);let c=[];for(let u=0;u<t;u++)c.push(Math.floor(u*s/t));let h=l.filter(u=>!c.includes(u)),f=[...c,...h],d=[];for(let u=0;u<s;u++){let v=(u+.2+.6*n())/s*Math.PI*2,p=s>1?.2+.3*n():0,g=n()*Math.PI*2,_=g+1.2+n()*.8;d.push({ox:Math.cos(v)*p,oz:Math.sin(v)*p,ca:Math.cos(g),sa:Math.sin(g),tx:Math.cos(_),tz:Math.sin(_),top:.68+.32*n(),lean:.16+.26*n(),w1:.1+.05*n(),sh:.8+.4*n()})}f.forEach((u,v)=>{let{ox:p,oz:g,ca:_,sa:M,tx:y,tz:w,top:b,lean:x,w1:S,sh:E}=d[u],T=.07,R=i.length/3,I=v>=t?1:0,C=(F,P,k,A)=>{i.push(p+_*F+y*k*A,P,g+M*F+w*k*A),o.push(E,1,I),a.push(p,g)};C(0,0,-1,T),C(0,0,1,T),C(x,b,-1,S),C(x,b,1,S),r.push(R,R+1,R+2,R+1,R+3,R+2)});let m=new _e;return m.setAttribute("position",new ee(i,3)),m.setIndex(r),m.setAttribute("normal",new ee(o,3)),m.setAttribute("uv",new ee(a,2)),m}var hf=196,KM=`
uniform float uTiles[${hf}]; uniform vec4 uTileP; uniform vec4 uTileQ; // per-slot tile ids (ti + tj*T) | instances per tile, per tile side, tiles per side, lattice spacing | near instances, near slots, instances kept per far tile
${Kr}
varying vec3 vCropCol;
float cRnd(uint i){ i = i * 747796405u + 2891336453u; i = ((i >> ((i >> 28u) + 4u)) ^ i) * 277803737u; i ^= i >> 22u; return float(i >> 8u) * (1.0 / 16777216.0); }
`,JM=`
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
`,Qm=new Zn,cf=new Yt,Sh=new hn,tg=new X,eg=(s,t)=>s-t*Math.floor(s/t+.5);function jM(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let o=s[i][0],a=s[i][1],l=s[r][0],c=s[r][1];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function ng(s,{spacing:t,grid:e,blades:n,core:i,tiles:r,lod:o,polygon:a=null}){let l=r,c=Math.max(1,Math.round(e/t/l)),h=c*l,f=h*t,d=h*h,m=c*c,u=ZM(n,n);s.uCropLod.value.set(o[0],o[1],n/i*.8-1);let v=Math.max(1,Math.round(m*i/n)),p={value:new ne(m,c,l,t)},g={value:new ne(0,0,v,0)},_=new Float32Array(hf),M=new Float32Array(hf),y=new Je({color:16777215,side:ve});y.onBeforeCompile=C=>{Object.assign(C.uniforms,s),C.uniforms.uTiles={value:_},C.uniforms.uTileP=p,C.uniforms.uTileQ=g,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
`+KM).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",JM),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},y.customProgramCacheKey=()=>"fauramin-crop-v4";let w=new Hn;w.setAttribute("position",u.attributes.position),w.setAttribute("normal",u.attributes.normal),w.setAttribute("uv",u.attributes.uv),w.setIndex(u.index),w.instanceCount=0;let b=new me(w,y);b.frustumCulled=!1,b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,b.visible=!1,b.name="surface.crop";let x=[];for(let C=0;C<l;C++)for(let F=0;F<l;F++)x.push({id:F+C*l,x0:F*c*t,x1:(F+1)*c*t,y0:C*c*t,y1:(C+1)*c*t});let S=f/2,E=n*2,T=.5*s.uCropShape.value.y+.6,R={tris:0,tiles:0,noCull:!1};function I(C,F,P,k,A){C.updateMatrixWorld(),cf.copy(C.matrixWorld).invert(),cf.premultiply(C.projectionMatrix),Qm.setFromProjectionMatrix(cf),C.getWorldPosition(tg);let D=0,B=0,W=s.uCropLod.value.y;for(let V=0;V<x.length;V++){let O=x[V],H=O.x1-O.x0,z=O.y1-O.y0,Y=eg(O.x0-F,f),it=eg(O.y0-P,f),j=!1,rt=1e9;for(let mt=0;mt<2;mt++)for(let Mt=0;Mt<2;Mt++){let st=Math.max(Y-mt*f,-S),lt=Math.min(Y-mt*f+H,S),Et=Math.max(it-Mt*f,-S),yt=Math.min(it-Mt*f+z,S);if(lt<=st||yt<=Et)continue;let zt=Math.max(st,Math.min(0,lt)),Lt=Math.max(Et,Math.min(0,yt));if(zt*zt+Lt*Lt>S*S*.97)continue;let Ft=F+(st+lt)/2,Bt=P+(Et+yt)/2,nt=Math.hypot(lt-st,yt-Et)/2+T;if(Sh.center.set(k*Ft-A*Bt,.45,A*Ft+k*Bt),Sh.radius=nt,!!Qm.intersectsSphere(Sh)){if(a){let ft=!0;for(let St=0;St<4&&ft;St++){let vt=F+(St&1?lt:st),_t=P+(St&2?yt:Et);jM(a,k*vt-A*_t,A*vt+k*_t)&&(ft=!1)}for(let St=0;St<a.length&&ft;St++){let vt=a[St][0],_t=a[St][1],G=k*vt+A*_t-F,Dt=-A*vt+k*_t-P;G>st&&G<lt&&Dt>Et&&Dt<yt&&(ft=!1)}if(ft)continue}j=!0,rt=Math.min(rt,Sh.center.distanceTo(tg)-nt)}}R.noCull&&(j=!0,rt=0),j&&(rt>W?M[B++]=O.id:_[D++]=O.id)}for(let V=0;V<B;V++)_[D+V]=M[V];g.value.x=D*m,g.value.y=D,w.instanceCount=D*m+B*v,b.visible=w.instanceCount>0,R.tris=w.instanceCount*E,R.tiles=D+B}return{mesh:b,G:f,radius:S,count:d,state:R,update:I,dispose(){w.dispose(),y.dispose(),u.dispose()}}}function uf(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Eh(s,t,{depth:e=!1,grow:n=.3,tuft:i=!1,leaf:r=!1}={}){return s.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),(i||r)&&(o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"));let a=`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(.5-n/4).toFixed(4)}) discard;`;o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;
`+Kr),e?o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+a):o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${i?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${i||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(i||r)&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},s.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+i+r,s}function ig(s,t,e){let n=new Oe;n.name="surface.pads";let i=uf(4242),r=s.obstacles??[],o=[],a=0,l=0,c=[],h=[],f=new Os(1,e==="low"?0:1),d=f.attributes.position,m=uf(5),u=new Map;for(let V=0;V<d.count;V++){let O=d.getX(V).toFixed(3)+d.getY(V).toFixed(3)+d.getZ(V).toFixed(3),H=u.get(O);H===void 0&&(H=.86+.28*m(),u.set(O,H)),d.setXYZ(V,d.getX(V)*H,d.getY(V)*H,d.getZ(V)*H)}for(let V=0;V<d.count;V++){let O=Math.hypot(d.getX(V),d.getY(V),d.getZ(V));f.attributes.normal.setXYZ(V,d.getX(V)/O,d.getY(V)/O,d.getZ(V)/O)}let v=Eh(new Je({color:16777215,side:ve}),t),p=Eh(new kr({depthPacking:md,side:ve}),t,{depth:!0}),g=e==="low"?12:34,_=[],M=[],y=uf(77);for(let V=0;V<3;V++){let O=V/3*Math.PI*2+y(),H=Math.cos(O),z=Math.sin(O),Y=_.length/3,it=.8+.4*y(),j=.35+.5*y(),rt=.3;_.push(0,0,0,H*it*.5-z*rt,j*.6,z*it*.5+H*rt,H*it*.5+z*rt,j*.6,z*it*.5-H*rt,H*it,j,z*it),M.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}let w=new _e;w.setAttribute("position",new ee(_,3)),w.setIndex(M),w.computeVertexNormals();let b=Eh(new Je({color:16777215,side:ve}),t,{leaf:!0});o.push(f,v,p,w,b);let x=new Yt,S=new Ve,E=new cn,T=new qt,R=new X,I=new X,C=new X,F=new X(0,1,0),P=new Ve,k=new Ve;for(let V of r){if(!V.bushy||!V.pad)continue;let O=[],H=e==="low"?.95:.72,z=Math.ceil(V.pad*2/H);for(let j=0;j<z;j++)for(let rt=0;rt<z;rt++){let mt=V.x-V.pad+(rt+.5+(i()-.5)*.7)*H,Mt=V.z-V.pad+(j+.5+(i()-.5)*.7)*H,st=Math.hypot(mt-V.x,Mt-V.z),lt=(.5+.3*i())*(e==="low"?1.2:1);st<(V.towerR??1.5)+lt*.55||O.push({x:mt,z:Mt,rad:lt,sy:.85+.6*i(),rot:i()*6.283,tone:i(),lift:.25+.3*i()})}if(!O.length)continue;let Y=new hn(new X(V.x,.6,V.z),V.pad*1.42+1.2);O.forEach((j,rt)=>{E.set((i()-.5)*.6,j.rot,(i()-.5)*.6),S.setFromEuler(E),R.set(j.rad,j.rad*j.sy,j.rad),I.set(j.x,j.rad*j.sy*j.lift+.12,j.z),x.compose(I,S,R),c.push({m:x.clone(),c:[.022+.02*j.tone,.075+.05*j.tone,.012+.01*j.tone]}),j.q=S.clone(),j.cy=I.y}),a+=O.length;let it=[];for(let j of O)for(let rt=0;rt<g;rt++){let mt=y()*1.25-.25,Mt=y()*Math.PI*2,st=Math.sqrt(Math.max(0,1-mt*mt));C.set(st*Math.cos(Mt),mt,st*Math.sin(Mt)),I.set(C.x*j.rad,C.y*j.rad*j.sy,C.z*j.rad).multiplyScalar(.97).applyQuaternion(j.q),I.x+=j.x,I.y+=j.cy,I.z+=j.z,I.y<.03&&(I.y=.03),C.applyQuaternion(j.q),C.y+=.9,C.normalize(),P.setFromUnitVectors(F,C),k.setFromAxisAngle(F,y()*6.283),P.multiply(k);let lt=(.15+.12*y())*(e==="low"?1.5:1.3);R.set(lt,lt,lt),x.compose(I,P,R);let Et=y(),yt=y()<.22?1:0;it.push({m:x.clone(),c:[.05+.06*Et+.07*yt,.15+.15*Et+.13*yt,.024+.014*Et+.02*yt],k:y()})}for(let j of it)h.push(j)}let A=[];for(let V of r){if(V.bushy||!V.pad)continue;let O=e==="low"?.5:.3,H=Math.ceil(V.pad*2/O);for(let z=0;z<H;z++)for(let Y=0;Y<H;Y++){let it=V.x-V.pad+(Y+i())*O,j=V.z-V.pad+(z+i())*O;Math.hypot(it-V.x,j-V.z)<(V.towerR??1.5)+1||A.push({x:it,z:j,s:.22+.2*i(),h:.16+.2*i(),rot:i()*6.283,tone:i()})}}let D=0;if(A.length){let V=new zo(1,1,5,1,!0);V.translate(0,.5,0),V.rotateX(Math.PI),V.translate(0,1,0);let O=Eh(new Je({color:16777215,side:ve}),t,{grow:.05,tuft:!0}),H=new _n(V,O,A.length),z=new Yt,Y=new Ve,it=new cn,j=new qt,rt=new X,mt=new X;A.forEach((Mt,st)=>{it.set(0,Mt.rot,0),Y.setFromEuler(it),rt.set(Mt.s,Mt.h,Mt.s),mt.set(Mt.x,0,Mt.z),z.compose(mt,Y,rt),H.setMatrixAt(st,z),j.setRGB(.1+.09*Mt.tone,.36+.16*Mt.tone,.03+.03*Mt.tone),H.setColorAt(st,j)}),H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.name="surface.padgrass",n.add(H),D=A.length,o.push(V,O,H)}if(c.length){let V=new _n(f,v,c.length);c.forEach((O,H)=>{V.setMatrixAt(H,O.m),V.setColorAt(H,T.setRGB(O.c[0],O.c[1],O.c[2]))}),V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0,V.castShadow=!0,V.receiveShadow=!0,V.frustumCulled=!1,V.name="surface.bushes",V.customDepthMaterial=p,n.add(V),o.push(V)}if(h.length){let V=new _n(w,b,h.length);h.forEach((O,H)=>{V.setMatrixAt(H,O.m),V.setColorAt(H,T.setRGB(O.c[0],O.c[1],O.c[2]))}),V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0,V.receiveShadow=!0,V.frustumCulled=!1,V.name="surface.leaves",n.add(V),l=h.length,o.push(V)}let B={leaves:l,noCull:!1};function W(){}return{group:n,bushCount:a,leafCount:l,tuftCount:D,state:B,update:W,dispose(){for(let V of o)V.dispose?.()}}}var sg={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,core:3,tiles:11,lod:[22,35],coverPpm:6},low:{ppm:8,cropSpacing:.54,cropGrid:86,blades:5,core:3,tiles:8,lod:[24,38],coverPpm:4}};function rg({renderer:s,scene:t,fieldSim:e=null,fieldDef:n,quality:i="high"}){let r=sg[i]??sg.high,o=Jm(),a=Km(n,2),l=Ym(256),c=Zm(n,a,r.coverPpm);o.uNoise.value=l,o.uCover.value=c;let h=new wh(s,a,r.ppm,o),f=af[n.crop]??af.wheat,d=n.cropAngle??0,m=Math.cos(d),u=Math.sin(d);o.uCropP.value.set(f.row,m,u,1),o.uCropShape.value.set(f.height,f.size*r.cropSpacing/.37,f.lean,f.wind),o.uCropFarA.value.copy(Zr(f.farA)),o.uCropFarB.value.copy(Zr(f.farB)),o.uCropUnder.value.copy(Zr(f.under)),o.uCropTop.value.copy(Zr(f.top)),o.uCropBase.value.copy(Zr(f.base)),o.uTune2.value.x=f.rowContrast;let v=Math.max(1.2,...(n.obstacles??[]).map(T=>T.towerR??1.5));o.uTune2.value.y=v+.9;let p=new Oe;p.name="surface";let g=jm(n,o);p.add(g.mesh);let _=r.cropSpacing;o.uCropP.value.x=_;let M=ng(o,{spacing:_,grid:r.cropGrid,blades:r.blades,core:r.core,tiles:r.tiles,lod:r.lod,polygon:n.polygon});p.add(M.mesh),o.uCropGrid.value.set(0,0,M.G,M.radius),o.uCrop3D.value.set(0,0,M.radius);let y=ig(n,o,i);p.add(y.group),t.add(p);let w=new X,b=new X,x=0,S=!0,E={group:p,map:h,quality:i,debug:{crop:M.state,pads:y.state},paint(T){h.add(T)},paintMany(T,{dry:R=!1}={}){let I=R?-1e3:h.time;for(let C=0;C<T.length;C++)h.add(T[C],I)},update({dt:T=0,time:R=0,camera:I,focus:C}={}){x++,h.time=R,o.uTime.value=R,h.flush(!0);let F=performance.now()*.001;o.uWind.value=F%3600,o.uPulse.value=.5+.5*Math.sin(F*5.2);let P=C?.x??0,k=C?.z??0;if(I){I.getWorldPosition(b),I.getWorldDirection(w);let A=Math.hypot(w.x,w.z),B=M.radius*.6;w.y<-.001&&A>.001?B=Math.min(B,Math.max(0,b.y)*A/-w.y):A<=.001&&(B=0),P=b.x+(A>.001?w.x/A:0)*B,k=b.z+(A>.001?w.z/A:0)*B}o.uCrop3D.value.set(P,k,M.radius),o.uCropGrid.value.x=m*P+u*k,o.uCropGrid.value.y=-u*P+m*k,I&&y.update(b),I&&S&&M.update(I,o.uCropGrid.value.x,o.uCropGrid.value.y,m,u)},reset(){h.clear(),E.setHighlight(null)},syncFromSim(){let T=e;T?.state&&h.fillFromGrid(T.state,T.nx,T.nz,T.minX,T.minZ,T.cell??.25,Math.atan2(u,m))},fillAll(){h.fillAll(Math.atan2(u,m))},setHighlight(T){let R=o.uHi.value;for(let I=0;I<gs;I++){let C=T?.[I];C?R[I].set(C.x,C.z,Math.min(7,Math.max(1.6,Math.sqrt((C.area??1)/Math.PI)*1.5+1.3)),0):R[I].set(0,0,0,0)}},tune(T={}){let R=o.uTune.value,I=o.uTune2.value;T.soilGain!==void 0&&(R.x=T.soilGain),T.cropGain!==void 0&&(R.y=T.cropGain),T.wet!==void 0&&(R.z=T.wet),T.relief!==void 0&&(R.w=T.relief),T.rowContrast!==void 0&&(I.x=T.rowContrast),T.grassGain!==void 0&&(I.z=T.grassGain),T.crop3D!==void 0&&(o.uCropP.value.w=T.crop3D?1:0,S=!!T.crop3D,S||(M.mesh.visible=!1))},stats(){return{quality:i,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.state.tris,cropTiles:M.state.tiles,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(T,R){try{return h.sample(T,R)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return E}var df=70*Math.PI/180,mf=[.62,-.785],og=Math.hypot(...mf),Jn=new X(mf[0]/og*Math.cos(df),Math.sin(df),mf[1]/og*Math.cos(df)).normalize(),gf=new qt("#fff2df"),xf=3,vf=new qt("#d5e0ff"),ag=new qt("#a8896c"),_f=1,Aa="#a5afda",lg="#2f74d6",cg=s=>new le().set(...s).invert(),QM=cg([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),t2=cg([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),xs=new X,ff=s=>{s=Math.min(Math.max(s,0),.98);let t=1-.983729*s,e=.0245786-.432951*s,n=-90537e-9-.238081*s;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function hg(s,t=new qt){return t.set(s),xs.set(t.r,t.g,t.b).applyMatrix3(t2),xs.set(ff(xs.x),ff(xs.y),ff(xs.z)).applyMatrix3(QM).multiplyScalar(.6),t.setRGB(Math.max(xs.x,4e-4),Math.max(xs.y,4e-4),Math.max(xs.z,4e-4))}var pf=["r","g","b"].map(s=>(gf[s]*xf*Jn.y+vf[s]*_f)/Math.PI);function te(s,t=1){let e=hg(s);return e.setRGB(e.r/pf[0]*t,e.g/pf[1]*t,e.b/pf[2]*t)}function dn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var e2={},Th=(s,t)=>e2[s]??=t();function n2(s,t){let e=dn(t),n=new Float32Array(s*s);for(let i=0;i<n.length;i++)n[i]=e();return n}function Zs(s,t,e,n=.5){let i=[],r=1,o=0;for(let a=0;a<t;a++)i.push({n:s<<a,a:n2(s<<a,e+a*17),amp:r}),o+=r,r*=n;return(a,l)=>{let c=0;for(let{n:h,a:f,amp:d}of i){let m=(a-Math.floor(a))*h,u=(l-Math.floor(l))*h,v=Math.floor(m)%h,p=Math.floor(u)%h,g=m-Math.floor(m),_=u-Math.floor(u);g=g*g*(3-2*g),_=_*_*(3-2*_);let M=(v+1)%h,y=(p+1)%h;c+=d*((f[p*h+v]*(1-g)+f[p*h+M]*g)*(1-_)+(f[y*h+v]*(1-g)+f[y*h+M]*g)*_)}return c/o}}function Ah(s,t,e,{wrap:n=is,aniso:i=8,mips:r=!0}={}){let o=new vn(s,t,e,en,Ge);return o.wrapS=o.wrapT=n,o.magFilter=De,o.minFilter=r?In:De,o.generateMipmaps=r,o.anisotropy=i,o.needsUpdate=!0,o}function ug(){let t=Th("noise",()=>{let e=new Uint8Array(1048576),n=52,i=dn(5),r=new Float32Array(n*n),o=new Float32Array(n*n),a=new Float32Array(n*n);for(let p=0;p<n*n;p++)r[p]=i(),o[p]=i(),a[p]=i();let l=Zs(8,5,11,.6),c=Zs(110,2,23,.7),h=Zs(4,5,37,.5),f=new Float32Array(512*512),d=new Float32Array(512*512),m=new Float32Array(512*512),u=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let _=g/512,M=p/512,y=p*512+g,w=_*n,b=M*n,x=Math.floor(w),S=Math.floor(b),E=9,T=0;for(let R=-1;R<2;R++)for(let I=-1;I<2;I++){let C=(S+R+n)%n*n+(x+I+n)%n,F=x+I+r[C]-w,P=S+R+o[C]-b,k=F*F+P*P;k<E&&(E=k,T=a[C])}f[y]=l(_,M),d[y]=c(_,M),m[y]=h(_,M),u[y]=(1-Math.sqrt(E))*.62+T*.28+d[y]*.35}let v=(p,g)=>{let _=0,M=0;for(let y of p)_+=y;_/=p.length;for(let y of p)M+=(y-_)**2;M=Math.sqrt(M/p.length);for(let y=0;y<p.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(p[y]-_)/M*48))};return v(u,0),v(f,1),v(d,2),v(m,3),e});return Ah(t,512,512)}function dg(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,s,t),n(r);let o=r.getImageData(0,0,s,t).data,a=new Uint8Array(s*t*4);for(let l=0;l<t;l++)for(let c=0;c<s;c++){let h=((t-1-l)*s+c)*4,f=(l*s+c)*4;a[h]=a[h+1]=a[h+2]=o[f],a[h+3]=o[f+1]}return a}var Ra=s=>`rgb(${Math.max(0,Math.min(255,s|0))},255,0)`;function fg(){let s=Th("leaf",()=>dg(512,256,150,t=>{let e=dn(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let i=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(i*5+1)),o=128+Math.cos(i)*r,a=128+Math.sin(i)*r;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=Ra(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return Ah(s,512,256,{wrap:xn,aniso:4})}function pg(){let s=Th("tuft",()=>dg(512,512,140,t=>{let e=dn(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let i=n>200,r=i?11:10;for(let o=0;o<r;o++){let a=o*2.4+e()*.5,l=Math.sqrt((o+.3)/r)*88,c=n+Math.cos(a)*l,h=128+Math.sin(a)*l,f=e()*90,d=(i?20:25)+e()*14;for(let m=0;m<17;m++){let u=m/17,v=e()*6.283,p=i?d*(.55+e()*.75)*(1-u*.4):13+e()*14,g=i?0:d*Math.sqrt(e())*1.15,_=e()*6.283,M=c+Math.cos(_)*g,y=h+Math.sin(_)*g;t.strokeStyle=Ra(40+f+u*95+e()*45),t.lineWidth=i?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(v)*p,y+Math.sin(v)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let i=34+e()*188,r=120+e()*100,o=(e()-.5)*60+(i-128)*.22,a=n/74;t.strokeStyle=Ra(70+a*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(i,256),t.quadraticCurveTo(i,256-r*.6,i+o,256-r),t.stroke(),t.strokeStyle=Ra(135+a*80+e()*50),t.lineWidth=8+e()*5;let l=i+o,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+o*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let i=300+e()*168,r=70+e()*150,o=(e()-.5)*120+(i-384)*.4,a=n/80;t.fillStyle=Ra(90+a*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(i-l,256),t.quadraticCurveTo(i-l*.5,256-r*.7,i+o,256-r),t.quadraticCurveTo(i+l,256-r*.6,i+l,256),t.fill()}t.restore()}));return Ah(s,512,512,{wrap:xn,aniso:4})}function mg(){let i=Th("cloud",()=>{let r=new Uint8Array(1310720),o=Zs(4,5,91,.6),a=Zs(4,5,191,.6),l=dn(1234);for(let c=0;c<8;c++){let h=c>=5,f=h?12:17,d=[],m=c%4*256,u=(c>>2)*160;for(let v=0;v<f;v++){let p=l()*2-1,g=1-Math.abs(p)**1.7,_=(h?9:12)+g*(h?14:24)*(.5+l()*.6);d.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),_])}for(let v=0;v<160;v++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,_=v/160*.5+c*.31,M=p+(o(g,_)-.5)*46,y=v+(a(g,_)-.5)*38,w=0,b=0,x=0;for(let[F,P,k]of d){let A=(M-F)/k,D=(y-P)/k,B=1-A*A-D*D;if(B>-.35){let W=Math.max(0,B+.35);w=Math.max(w,W);let V=W*W*W;b+=V*(.5+.5*Math.max(-1,Math.min(1,D*1.1-A*.25))),x+=V}}let S=Math.max(0,Math.min(1,(y-34)/16)),E=Math.max(0,Math.min(1,w*1.9-.12))*S,T=Math.max(0,Math.min(1,(y-40)/60)),R=x>0?.55*(b/x)+.45*T:0,I=Math.min(1,p/12,(255-p)/12,v/8,(159-v)/8),C=((u+v)*1024+m+p)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(R*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(R*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*I*255}}return r});return Ah(i,1024,320,{wrap:xn,aniso:1})}var Jr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Ce=1536,jn=1024,gg=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function i2(s,t,e){let n=1e12,i=1;for(let r=0,o=s.length-1;r<s.length;o=r++){let a=s[o][0]-s[r][0],l=s[o][1]-s[r][1],c=t-s[r][0],h=e-s[r][1],f=Math.max(0,Math.min(1,(c*a+h*l)/(a*a+l*l))),d=c-a*f,m=h-l*f;n=Math.min(n,d*d+m*m);let u=e>=s[r][1],v=e<s[o][1],p=a*h>l*c;(u&&v&&p||!u&&!v&&!p)&&(i=-i)}return i*Math.sqrt(n)}function xg(s){let t=s.polygon,e=t.map(P=>P[0]),n=t.map(P=>P[1]),i=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=s.scenery,c=l.neighbours,h=dn([...s.id].reduce((P,k)=>P*31+k.charCodeAt(0),7)),f=[],d=(i+r)/2,m=9,u=(P,k,A,D,B)=>{let W=[];for(let V=0;V<P.length;V++){let O=P[V],H=P[(V+1)%P.length],z=(O[0]*k+O[1]*A-D)*B,Y=(H[0]*k+H[1]*A-D)*B;if(z<=0&&W.push(O),z*Y<0){let it=z/(z-Y);W.push([O[0]+(H[0]-O[0])*it,O[1]+(H[1]-O[1])*it])}}return W},v=P=>k=>{let A={type:Jr[P]??0,tint:h(),ang:h(),poly:k};return f.push(A),{leaf:A}},p=(P,k,A,D,B,W=!1)=>V=>{let O=u(V,P,k,A,1),H=u(V,P,k,A,-1);return{nx:P,nz:k,d:A,hid:W,a:D(O),b:B(H)}},g=(P,k,A,D)=>p(1,0,P,k,A,D),_=(P,k,A,D)=>p(0,1,P,k,A,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=P=>k=>{let A=1e9,D=-1e9,B=1e9,W=-1e9,V=0,O=0;for(let[yt,zt]of k)A=Math.min(A,yt),D=Math.max(D,yt),B=Math.min(B,zt),W=Math.max(W,zt),V+=yt,O+=zt;if(k.length<3)return v("grass")(k);V/=k.length,O/=k.length;let H=D-A,z=W-B,Y=Math.hypot(V,O),it=150+Y*.22+h()*130;if(Math.max(H,z)<it)return v(P??M[h()*M.length|0])(k);let j=(h()-.5)*.34,rt=Math.cos(j),mt=Math.sin(j),Mt=.36+h()*.28,st,lt,Et;return H>z?(st=rt,lt=mt,Et=(A+H*Mt)*rt+O*mt):(st=-mt,lt=rt,Et=-V*mt+(B+z*Mt)*rt),p(st,lt,Et,y(),y())(k)},w=[],b,x=(P,k,A,D,B)=>w.push({axis:P,pos:k,a:A,b:D,w:B}),S=c.north,E=c.south,T=g(r+130,_(o-215,y(),v(S)),y()),R=g(r+185,v(c.east),y());if(l.trackSide==="west"){let P=i-3,k=a+m+6;x(0,P,-Ce,Ce,2),x(1,k,-Ce,P,2.7),x(1,o-232,-Ce,Ce,2.6),x(1,a+190,P,Ce,2.4),b=g(P,_(o-62,_(o-150,y(),g(P-90,v("grass"),v("wood"))),_(k,g(i-290,y(),v(c.west)),g(P-170,y(),_(a+190,v(E==="grass"?"wheat":"soil"),y())))),_(o-2.4,T,_(a+m-1.5,R,_(a+190,g(r+70,v(E),y()),g(r+160,v("soil"),y())))))}else{let P=a+m+3;x(1,P,-Ce,Ce,2),x(0,i-16,P,Ce,2.5),x(0,r+200,-Ce,Ce,2.4),x(1,o-240,-Ce,Ce,2.6),b=_(P,_(o-2.4,g(i-40,y(),T),_(a+2,g(d,g(i-210,y(),v(c.west)),g(r+200,v(c.east),y()),!0),v("grass"))),g(i-16,g(i-220,y(),v("ripe")),_(P+180,g(r+90,v(E),v("soil")),y())))}let I=b([[-Ce,-Ce],[Ce,-Ce],[Ce,Ce],[-Ce,Ce]]),C=(P,k)=>{let A=I,D=1e9;for(;!A.leaf;){let B=A.nx*P+A.nz*k-A.d;A.hid||(D=Math.min(D,Math.abs(B))),A=B<0?A.a:A.b}return C.d=D,A.leaf};return{def:s,poly:t,x0:i,x1:r,z0:o,z1:a,headZ:a,H:m,leaves:f,roads:w,find:C,roadDist:(P,k)=>{let A=1e9;for(let D of w){let B=D.axis?k:P,W=D.axis?P:k,V=Math.max(D.a-W,W-D.b,0);A=Math.min(A,Math.hypot(B-D.pos,V)-D.w)}return A},dist:(P,k)=>i2(t,P,k)}}var vg=s=>`
#define NP ${s.poly.length}
#define NR ${s.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Ce).toFixed(1)}+.5; }
`,s2=`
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
`;function _g({layout:s,tex:t,quality:e,shared:n}){let i=new Uint8Array(jn*jn*4),r=new Uint8Array(jn*jn),o=2*Ce/jn;for(let x=0;x<jn;x++)for(let S=0;S<jn;S++){let E=(S+.5)*o-Ce,T=(x+.5)*o-Ce,R=s.find(E,T),I=x*jn+S;i[I*4]=R.type,i[I*4+1]=R.tint*255,i[I*4+2]=R.ang*255,i[I*4+3]=255,r[I]=Math.min(255,s.find.d*10)}let a=new vn(i,jn,jn),l=new vn(r,jn,jn,us);a.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=De,a.minFilter=a.magFilter=Te;let c={uLandA:{value:a},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:s.poly.map(x=>new Ut(...x))},uRoad:{value:s.roads.map(x=>new ne(x.axis,x.pos,x.a,x.b))},uRoadW:{value:s.roads.map(x=>x.w)},uHead:{value:new ne(s.headZ,s.H,s.x0-1.5,0)},uLo:{value:gg.map(x=>te(x[0]))},uHi:{value:gg.map(x=>te(x[1]))},uTime:n.uTime,uDirt:{value:te("#d2b6ae")},uDirtLo:{value:te("#9b7f78")},uVerge:{value:te("#b4b47c")},uVergeLo:{value:te("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(x,S)=>new Ut(x,S),f=420,d=3400,m=[],u=[],v=-.06,p=s.poly.map((x,S)=>{let E=s.poly.length,T=s.poly[(S+E-1)%E],R=s.poly[(S+1)%E],I=T[0]-x[0],C=T[1]-x[1],F=R[0]-x[0],P=R[1]-x[1],k=Math.hypot(I,C),A=Math.hypot(F,P);return h(x[0]+(I/k+F/A)*.3,x[1]+(C/k+P/A)*.3)}),g=(x,S)=>{let E=m.length/3,T=Yn.triangulateShape(x,[S]);for(let I of[...x,...S])m.push(I.x,v,I.y);let R=[...x,...S];for(let[I,C,F]of T)(R[C].x-R[I].x)*(R[F].y-R[I].y)-(R[C].y-R[I].y)*(R[F].x-R[I].x)>0?u.push(E+I,E+F,E+C):u.push(E+I,E+C,E+F)},_=x=>[h(-x,-x),h(x,-x),h(x,x),h(-x,x)],M=Yn.isClockWise(p)?p:p.slice().reverse();g(_(f),M),g(_(d),_(f).reverse());let y=new _e;y.setAttribute("position",new ee(m,3)),y.setAttribute("normal",new ee(m.map((x,S)=>S%3===1?1:0),3)),y.setIndex(u);let w=new Je;w.userData.u=c,w.onBeforeCompile=x=>{Object.assign(x.uniforms,c),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+vg(s)+s2).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},w.customProgramCacheKey=()=>"land"+s.poly.length+"_"+s.roads.length;let b=new me(y,w);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),w.dispose(),a.dispose(),l.dispose()}}}function yg({layout:s,tex:t,quality:e,shared:n,land:i}){let r=e==="high",o=r?106e3:23e3,a=r?104:88,l=new _e,c=[],h=[],f=[];for(let O=0;O<2;O++){let H=O?0:1,z=O?1:0,Y=O*4;for(let[it,j]of[[-1,0],[1,0],[1,1],[-1,1]])c.push(it*H,j,it*z),h.push(it*.5+.5,j);f.push(Y,Y+1,Y+2,Y,Y+2,Y+3)}for(let[O,H]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.push(O*1.2,.72+O*.2+H*.14,H*1.2),h.push(O*.5+.5,H*.5+1.5);f.push(8,10,9,8,11,10),l.setAttribute("position",new ee(c,3)),l.setAttribute("normal",new ee(c.map((O,H)=>H%3===1?1:0),3)),l.setAttribute("uv",new ee(h,2)),l.setIndex(f),n.uTuftC.value.z=a;let m=(()=>{let O=new Je({map:t.tuft,alphaTest:.4,side:ve});return O.onBeforeCompile=H=>{Object.assign(H.uniforms,i.uniforms,O.userData.tiles),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
`+vg(s)+`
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
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},O.customProgramCacheKey=()=>"tufts2"+e+s.poly.length+"_"+s.roads.length,O})(),u=r?11:8,v=.45,p=r?[24,40]:[20,32];i.uniforms.uTuftLod={value:new X(p[0],p[1],v)};let g=Math.floor(o/(u*u)),_=Math.floor(g*v);i.uniforms.uTuftLod.value.z=_/g;let M=new Float32Array(196),y=new Float32Array(196),w={value:new ne(_,g,u,0)},b=new Hn;for(let O of["position","normal","uv"])b.setAttribute(O,l.attributes[O]);b.setIndex(l.index),b.instanceCount=0,m.userData.tiles={uTiles:{value:M},uTileP:w};let x=new me(b,m);x.frustumCulled=!1,x.receiveShadow=!0,x.matrixAutoUpdate=!1,x.visible=!1,x.name="world-tufts";let S=[];for(let O=0;O<u*u;O++)S.push({id:O,x0:O%u/u*a,y0:Math.floor(O/u)/u*a});let E=new Zn,T=new Yt,R=new hn,I=new X,C=O=>O-a*Math.floor(O/a+.5),F=a/u,P=a*.5,k={tris:0,tiles:0,noCull:!1},A=[Math.min(...s.poly.map(O=>O[0])),Math.min(...s.poly.map(O=>O[1])),Math.max(...s.poly.map(O=>O[0])),Math.max(...s.poly.map(O=>O[1]))],D=(O,H,z,Y)=>{for(let it=0;it<s.poly.length;it++){let j=s.poly[it];if(j[0]>O&&j[0]<H&&j[1]>z&&j[1]<Y)return!0}return!1},B=s.poly,W=(O,H)=>{let z=!1;for(let Y=0,it=B.length-1;Y<B.length;it=Y++){let[j,rt]=B[Y],[mt,Mt]=B[it];rt>H!=Mt>H&&O<(mt-j)*(H-rt)/(Mt-rt)+j&&(z=!z)}return z};function V(O){O.updateMatrixWorld(),T.copy(O.matrixWorld).invert().premultiply(O.projectionMatrix),E.setFromProjectionMatrix(T),O.getWorldPosition(I);let H=n.uTuftC.value.x,z=n.uTuftC.value.y,Y=0,it=0;for(let j of S){let rt=C(j.x0-H),mt=C(j.y0-z),Mt=!1,st=1e9;for(let lt=0;lt<2;lt++)for(let Et=0;Et<2;Et++){let yt=Math.max(rt-lt*a,-P),zt=Math.min(rt-lt*a+F,P),Lt=Math.max(mt-Et*a,-P),Ft=Math.min(mt-Et*a+F,P);if(zt<=yt||Ft<=Lt)continue;let Bt=Math.max(yt,Math.min(0,zt)),nt=Math.max(Lt,Math.min(0,Ft));if(Bt*Bt+nt*nt>P*P)continue;let ft=H+yt,St=H+zt,vt=z+Lt,_t=z+Ft,G=.8;R.center.set((ft+St)/2,.4,(vt+_t)/2),R.radius=Math.hypot(St-ft,_t-vt)/2+1.8,E.intersectsSphere(R)&&(ft-G>A[0]&&St+G<A[2]&&vt-G>A[1]&&_t+G<A[3]&&W(ft-G,vt-G)&&W(St+G,vt-G)&&W(St+G,_t+G)&&W(ft-G,_t+G)&&!D(ft-G,St+G,vt-G,_t+G)||(Mt=!0,st=Math.min(st,R.center.distanceTo(I)-R.radius)))}k.noCull&&(Mt=!0,st=0),Mt&&(st>p[1]?y[it++]=j.id:M[Y++]=j.id)}for(let j=0;j<it;j++)M[Y+j]=y[j];w.value.w=Y,b.instanceCount=Y*g+it*_,x.visible=b.instanceCount>0,k.tris=b.instanceCount*6,k.tiles=Y+it}return{mesh:x,state:k,update:V,dispose(){b.dispose(),l.dispose(),m.dispose()}}}var Ks=s=>{let t=new qt(s);return t.convertLinearToSRGB(),t};function bg({tex:s,quality:t,shared:e}){let n=new Oe;n.name="world-sky";let i=new Ko(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new ke({side:un,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:Ks(Aa)},uL:{value:Ks("#7fa6ea")},uM:{value:Ks("#4f92e6")},uZ:{value:Ks(lg)},uNoise:{value:s.noise},uTime:e.uTime,uSun:{value:Jn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),o=new me(i,r);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let a=t==="high"?150:96,l=dn(4242),c=new Float32Array(a*4),h=new Float32Array(a*4);for(let u=0;u<a;u++){let v=u/a,p=v<.42?.03+l()*.09:v<.86?.1+l()*.24:.4+l()*.75,g=p<.13,_=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,_,g?5+(l()*3|0):l()*5|0],u*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],u*4)}let f=new Hn;f.setAttribute("position",new ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aA",new wi(c,4)),f.setAttribute("aB",new wi(h,4)),f.instanceCount=a;let d=new ke({transparent:!0,side:ve,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:s.cloud},uTime:e.uTime,uTop:{value:Ks("#f3edf6")},uBase:{value:Ks("#a7a2cf")},uHaze:{value:Ks("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new me(f,d);return m.frustumCulled=!1,m.renderOrder=-5,n.add(m),{group:n,dispose(){i.dispose(),r.dispose(),f.dispose(),d.dispose()}}}var Ne=new X,Qn=new X,Di=new X,Pe=new X,Rh=new X,Ch=[.75,.5],Nn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,i,r,o,a,l=Ch[0],c=Ch[1],h=0){return this.p.push(t,e,n),this.n.push(i,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,i,r){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Qn.set(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Pe.crossVectors(Ne,Qn).normalize();let o=this.count;for(let a of[t,e,n,i])this.vert(...a,Pe.x,Pe.y,Pe.z,r);this.i.push(o,o+1,o+2,o,o+2,o+3)}tri(t,e,n,i){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Qn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Pe.crossVectors(Ne,Qn).normalize();let r=this.count;for(let o of[t,e,n])this.vert(...o,Pe.x,Pe.y,Pe.z,i);this.i.push(r,r+1,r+2)}box(t,e,n,i,r,o,a,l=0,c=a){let h=Math.cos(l),f=Math.sin(l),d=(m,u,v)=>{let p=m*i/2,g=v*o/2;return[t+p*h+g*f,e+u*r,n-p*f+g*h]};this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),a),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),a),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),a),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),a),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),c)}house(t,e,n,i,r,o,a,l,c,h=0){let f=Math.cos(h),d=Math.sin(h),m=.5,u=(_,M,y)=>[t+_*f+y*d,e+M,n-_*d+y*f],v=i/2,p=o/2;this.quad(u(-v,0,p),u(v,0,p),u(v,r,p),u(-v,r,p),l),this.quad(u(v,0,-p),u(-v,0,-p),u(-v,r,-p),u(v,r,-p),l),this.quad(u(v,0,p),u(v,0,-p),u(v,r,-p),u(v,r,p),l),this.quad(u(-v,0,-p),u(-v,0,p),u(-v,r,p),u(-v,r,-p),l),this.tri(u(v,r,p),u(v,r,-p),u(v,r+a,0),l),this.tri(u(-v,r,-p),u(-v,r,p),u(-v,r+a,0),l);let g=a/p*m;this.quad(u(-v-m,r-g,p+m),u(v+m,r-g,p+m),u(v+m,r+a+.05,0),u(-v-m,r+a+.05,0),c),this.quad(u(v+m,r-g,-p-m),u(-v-m,r-g,-p-m),u(-v-m,r+a+.05,0),u(v+m,r+a+.05,0),c)}lathe(t,e,n,i,r=16,o=!0){for(let a=0;a<i.length-1;a++){let[l,c]=i[a],[h,f]=i[a+1],d=i[a][2],m=l-h,u=f-c,v=Math.hypot(m,u)||1,p=m/v,g=u/v,_=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,w=Math.cos(y),b=Math.sin(y);this.vert(t+w*l,e+c,n+b*l,w*g,p,b*g,d),this.vert(t+w*h,e+f,n+b*h,w*g,p,b*g,d)}for(let M=0;M<r;M++){let y=_+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(o){let[a,l,c]=i[i.length-1];if(a>.01){let h=this.vert(t,e+l,n,0,1,0,c??i[i.length-2][2]);for(let f=0;f<=r;f++){let d=f/r*Math.PI*2;this.vert(t+Math.cos(d)*a,e+l,n+Math.sin(d)*a,0,1,0,c??i[i.length-2][2])}for(let f=0;f<r;f++)this.i.push(h,h+2+f,h+1+f)}}}tube(t,e,n,i,r,o=5){Di.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),Rh.set(Math.abs(Di.y)>.9?1:0,Math.abs(Di.y)>.9?0:1,0),Ne.crossVectors(Rh,Di).normalize(),Qn.crossVectors(Di,Ne);let a=this.count;for(let l=0;l<=o;l++){let c=l/o*Math.PI*2,h=Math.cos(c),f=Math.sin(c);Pe.set(Ne.x*h+Qn.x*f,Ne.y*h+Qn.y*f,Ne.z*h+Qn.z*f),this.vert(t[0]+Pe.x*n,t[1]+Pe.y*n,t[2]+Pe.z*n,Pe.x,Pe.y,Pe.z,r),this.vert(e[0]+Pe.x*i,e[1]+Pe.y*i,e[2]+Pe.z*i,Pe.x,Pe.y,Pe.z,r)}for(let l=0;l<o;l++){let c=a+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,i,r,o,a,l,c=1,h=.12,f=Math.random,d=0){let m=new Os(1,c),u=m.attributes.position,v=new Map,p=new qt;for(let g=0;g<u.count;g++){Ne.fromBufferAttribute(u,g);let _=`${Ne.x.toFixed(3)},${Ne.y.toFixed(3)},${Ne.z.toFixed(3)}`,M=v.get(_);if(M===void 0){let y=1+(f()-.5)*2*h;Pe.set(Ne.x/i,Ne.y/r,Ne.z/o).normalize(),p.copy(a).lerp(l,Math.max(0,Math.min(1,Pe.y*.5+.5))),M=this.vert(t+Ne.x*i*y,e+Ne.y*r*y,n+Ne.z*o*y,Pe.x,Pe.y,Pe.z,p,Ch[0],Ch[1],d),v.set(_,M)}this.i.push(M)}m.dispose()}card(t,e,n,i,r,o,a,l,c,h,f,d,m,u,v){Di.set(i,r,o).normalize(),Rh.set(Math.abs(Di.y)>.9?1:0,Math.abs(Di.y)>.9?0:1,0),Ne.crossVectors(Rh,Di).normalize(),Qn.crossVectors(Di,Ne);let p=Math.cos(l)*a,g=Math.sin(l)*a,_=this.count;for(let[M,y,w,b]of[[-1,-1,f,d],[1,-1,m,d],[1,1,m,u],[-1,1,f,u]]){let x=M*p-y*g,S=M*g+y*p;this.vert(t+Ne.x*x+Qn.x*S,e+Ne.y*x+Qn.y*S,n+Ne.z*x+Qn.z*S,c[0],c[1],c[2],h,w,b,v)}this.i.push(_,_+1,_+2,_,_+2,_+3)}build(){let t=new _e;return t.setAttribute("position",new ee(this.p,3)),t.setAttribute("normal",new ee(this.n,3)),t.setAttribute("color",new ee(this.c,3)),t.setAttribute("uv",new ee(this.u,2)),t.setAttribute("aFlag",new ee(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var jr=te("#7a5c4c",1.1),Ph=te("#4b382f"),wg=[.004,.004,.496,.996];function Qr(s,t,e,n,i,r,o,a=1,l=.72,c=0){let h=e.reduce((m,u)=>m+u[3]*u[4],0),f=new qt,d=new X;for(let[m,u,v,p,g]of e){s.blob(m,u,v,p*l,g*l,p*l,r,o,c,.1,t,a);let _=Math.max(3,Math.round(n*p*g/h));for(let M=0;M<_;M++){let y=(M+.5)/_*2-1,w=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),x=b*Math.cos(w),S=b*Math.sin(w),E=y,T=i*(.75+t()*.5);d.set(x/p,E/g,S/p).normalize();let R=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));f.copy(r).lerp(o,R).multiplyScalar(1.45),d.y+=.35,d.normalize(),s.card(m+x*p*.84,u+E*g*.84,v+S*p*.84,x+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,S+(t()-.5)*1.1,T,t()*6.28,[d.x,d.y,d.z],f,...wg,a)}}}var Ih=(s,t,e=.1)=>{let n=te("#1e2a18",.55);for(let i=0;i<2;i++)s.card(i*.8,e+i*.01,i*.5,0,1,0,t,i*1.1,[0,1,0],n,...wg,2)};function yf(s,t,e=0){let n=dn(s),i=new Nn,r=te("#26381a"),o=te("#6d8238");if(t==="vfar")return i.tube([0,-.2,0],[.2,5,0],.34,.2,Ph,3),Qr(i,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],7,3.4,r,o,1,.8),Ih(i,6.2,.22),i.build();if(t==="far")return i.tube([0,-.2,0],[.2,5,0],.34,.2,Ph,3),Qr(i,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,r,o,1,.8),Ih(i,6.2,.22),i.build();let a=[],l=6,c=[.25,2.7,.1];i.tube([0,-.2,0],c,.42,.3,jr,6);for(let h=0;h<l;h++){let f=h/l*6.283+n()*.7,d=h===0?.6:2.5+n()*1.5,m=Math.cos(f)*d,u=Math.sin(f)*d,v=5.7+n()*1.1+(h===0?.9:0);a.push([m,v,u,2.1+n()*.8,1.05+n()*.4]),i.tube(c,[m*.8,v-.5,u*.8],.2,.07,Ph,4)}if(e===2){let h=[a[0],a[1],a[3],a[5]].map(([f,d,m,u,v])=>[f,d,m,u*1.22,v*1.12]);Qr(i,n,h,44,1.95,r,o)}else Qr(i,n,a,e?78:130,e?1.6:1.25,r,o);return Ih(i,5.6),i.build()}function Mg(s,t,e=!1){let n=dn(s),i=new Nn,r=te("#1f431c"),o=te("#568a3a"),a=[],l=t?7:3;for(let c=0;c<l;c++){let h=c/l*6.283,f=c?.75+n()*.35:0;a.push([Math.cos(h)*f,.42+n()*.3+(c?0:.22),Math.sin(h)*f*.8,.72+n()*.28,.55+n()*.25])}return Qr(i,n,a,t?e?150:250:e?12:15,t?e?.29:.225:e?.8:.72,r,o,1,.86,t&&!e?1:0),t||Ih(i,1.7,.08),i.build()}function r2(){let s=dn(8),t=new Nn,e=te("#2c481d"),n=te("#7d9c40"),i=[];t.lathe(0,-.2,0,[[1.35,0,jr],[.85,.7,jr],[.68,2,jr],[.74,3.3,jr]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[o,a,l]of r){let c=[o*.45,3.1+(a-3.1)*.5,l*.45];t.tube([o*.06,2.7,l*.06],c,.5,.3,jr,6),t.tube(c,[o,a,l],.3,.12,Ph,5)}for(let o=0;o<15;o++){let a=o*2.4,l=o/15,c=o<9?3.6+s()*1.3:1.9+s()*1.2,h=o<9?6.3+s()*1.7:9+s()*1.7;i.push([Math.cos(a)*c,h,Math.sin(a)*c,2+s()*.7,1.45+s()*.5])}return i.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),Qr(t,s,i,1050,.72,e,n,1,.74,1),t.build()}function Sg({layout:s,tex:t,quality:e,shared:n}){let i=new Oe;i.name="world-flora";let r=e==="high",o=[],a=P=>{let k=new Je({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ve});return o.push(k),k.onBeforeCompile=A=>{A.uniforms.uTime=n.uTime,A.uniforms.uCam=n.uCam,A.uniforms.uFoc=n.uFoc,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${P?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},k.customProgramCacheKey=()=>"leaf"+P,k},l=a(!1),c=new Yt,h=new Ve,f=new X,d=new X,m=new X(0,1,0),u=new qt,v=(P,k,A=l,D=!1,B=!1)=>{if(o.push(P),!k.length)return;let W=new Map;for(let O of k){let H=B?Math.floor((Math.atan2(O[2],O[0])/6.2832+.5)*B*.9999):0;(W.get(H)??W.set(H,[]).get(H)).push(O)}let V=[...W.values()];for(let O of V){if(!O.length)continue;let H=new _n(P,A,O.length);O.forEach(([z,Y,it,j,rt,mt,Mt,st,lt,Et],yt)=>{c.compose(f.set(z,Y,it),h.setFromAxisAngle(m,Mt),d.set(j,rt,mt)),H.setMatrixAt(yt,c),H.setColorAt(yt,u.setRGB(st,lt,Et))}),H.castShadow=D,H.receiveShadow=D,H.computeBoundingSphere(),H.frustumCulled=!0,i.add(H),o.push(H)}},p=dn(s.def.id.length*977+3),g=[[],[]],_=[],M=[],y=500,w=()=>{let P=p();return P<.12?[1.7,.8,.66]:P<.3?[1.35,.98,.8]:P<.6?[.72,.9,.72]:[1,1,1]},b=(P,k,A=1)=>{let D=s.dist(P,k);if(D<75||s.roadDist(P,k)<5||Math.max(Math.abs(P),Math.abs(k))>1500)return;A*=.85+p()*.5;let B=w(),W=.8+p()*.4,V=[P,-.06,k,A*(.9+p()*.25),A*(.9+p()*.3),A,p()*6.28,B[0]*W,B[1]*W,B[2]*W,D];(D<240?g[p()*2|0]:_).push(V)},x=(P,k,A)=>{if(s.dist(P,k)<9||s.roadDist(P,k)<2.4)return;let B=.75+p()*.5;M.push([P,-.1,k,A*(1.2+p()*.5),A*(.8+p()*.4),A,p()*6.28,B*(p()<.15?1.35:1),B,B])};for(let P of s.leaves){let k=P.poly,A=0,D=0;for(let W of k)A+=W[0]/k.length,D+=W[1]/k.length;let B=s.dist(A,D);if(P.type===Jr.wood){let W=k.map(H=>H[0]),V=k.map(H=>H[1]),O=B<400?8.5:14;for(let H=Math.min(...W);H<Math.max(...W);H+=O)for(let z=Math.min(...V);z<Math.max(...V);z+=O){let Y=H+(p()-.5)*O,it=z+(p()-.5)*O;s.find(Y,it)===P&&p()<.85&&b(Y,it,1.05)}}if(P.type===Jr.soil||P.type===Jr.grass||P.type===Jr.wheat)for(let W=0,V=p()*3|0;W<V;W++){let O=p()*k.length|0,H=.25+p()*.5;b(A+(k[O][0]-A)*H,D+(k[O][1]-D)*H,1.15)}for(let W=0;W<k.length;W++){let V=k[W],O=k[(W+1)%k.length],H=O[0]-V[0],z=O[1]-V[1],Y=Math.hypot(H,z);if(Y<24||Math.hypot((V[0]+O[0])/2,(V[1]+O[1])/2)>1480)continue;let it=s.dist((V[0]+O[0])/2,(V[1]+O[1])/2),j=p();if(j<.3&&it<620)for(let rt=0;rt<Y;rt+=2.6+p()*1.4)p()<.12&&(rt+=5+p()*14),x(V[0]+H*rt/Y+(p()-.5),V[1]+z*rt/Y+(p()-.5),.8+p()*.7);else if(j<.72){let rt=1+(p()*2.4|0),mt=it>600?12:8;for(let Mt=0;Mt<rt;Mt++)for(let st=0;st<Y;st+=mt*(.7+p()*.7)){let lt=(Mt-(rt-1)/2)*8+(p()-.5)*4;b(V[0]+H*st/Y-z/Y*lt,V[1]+z*st/Y+H/Y*lt)}}else if(j<.86)for(let rt=p()*40;rt<Y;rt+=25+p()*50)b(V[0]+H*rt/Y,V[1]+z*rt/Y,1.1)}}for(let P=0;P<(r?900:420);P++){let k=P*2.39996,A=620+640*Math.sqrt(P*.618%1),D=A+90*Math.sin(k*3),B=Math.round(k*14)/14;b(Math.cos(B+(p()-.5)*.06)*D,Math.sin(B+(p()-.5)*.06)*D,1.25)}if(s.def.scenery.neighbours.north==="village")for(let P=0;P<230;P++){let k=s.x0-3+p()*180,A=s.z0-76-p()**1.5*130;!n.blocked(k,A,7)&&(p()<.62||A>s.z0-105)&&b(k,A)}let S=(P,k)=>{for(;P.length>k;)P[p()*P.length|0]=P[P.length-1],P.pop()};g.forEach(P=>S(P,r?300:90)),S(_,r?2600:540),S(M,r?1500:400);let E=r?105:60,T=[...g[0],...g[1]];v(yf(1,"near",r?0:1),T.filter(P=>P[10]<E)),v(yf(2,"near",r?1:2),T.filter(P=>P[10]>=E)),v(yf(3,"vfar"),_,l,!1,5),v(Mg(4,!1,!r),M,l,!1,2);let R=[],I=s.def.start,C=(P,k=1)=>{let A=s.z1+6.6+(p()-.5)*.5;for(let D=0;D<2;D++)R.push([P+(D-.5)*2.1*k,-.05,A+(p()-.5)*.8,1.45*k,(1.05+p()*.25)*k,1.15*k,p()*6.28,.95+p()*.1,1,.9])};C(I.x-1.2),C(I.x+4.6,1.05),C(I.x+7.6,1);for(let P=I.x+17;P<s.x1-4;P+=9+p()*22)C(P,.75+p()*.4),p()<.5&&C(P+3.4,.8+p()*.3);v(Mg(6,!0,!r),R,l,!0);let F=s.def.obstacles.filter(P=>P.type==="oak");if(F.length){let P=r2();v(P,F.map(k=>[k.x,0,k.z,1,1,1,.6,1,1,1]),a(!0),!0)}return{group:i,counts:{near:g[0].length+g[1].length,far:_.length,hedge:M.length},dispose(){o.forEach(P=>P.dispose())}}}var to=36,Js=13.5,o2=1.42;function a2(s=28){let t=new Nn,e=te("#e4e8f4"),n=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(p=>te(p,2.2)),i=te("#b7b2b0");t.lathe(0,-.1,0,[[2.35,0,i],[2.3,.3,i],[1.9,.42,i],[1.5,.44,i]],s,!1);let r=p=>1.5+(.8-1.5)*Math.pow(p/to,.85),o=[],a=.3;for(let p of n)o.push([r(a),a,p]),a+=.8;for(let p of[a,12,20,28,to-1.2])o.push([r(p),p,e]);t.lathe(0,0,0,o,s);let l=te("#dbdfee");for(let p of[13,25])t.lathe(0,p,0,[[r(p)+.03,0,l],[r(p)+.03,.16,l]],s,!1);let c=te("#7d8794",1.6);t.box(-1.44,.55,0,.16,2.1,.95,c),t.box(-1.75,-.1,0,.9,.62,1.3,i),t.box(-2.3,-.1,0,.5,.32,1.3,i);let h=te("#eceefc"),f=te("#c3c9ea"),d=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],m=14,u=t.count,v=new X;d.forEach(([p,g])=>{for(let _=0;_<=m;_++){let M=_/m*6.28318,y=Math.cos(M),w=Math.sin(M),b=1/Math.pow(Math.abs(y)**4+Math.abs(w)**4,.25);v.set(Math.sign(y)*Math.abs(y)**2,Math.sign(w)*Math.abs(w)**2,0).normalize(),t.vert(y*p*b,to+w*p*b,g,v.x,v.y,v.z,w<-.2?f:h)}});for(let p=0;p<d.length-1;p++)for(let g=0;g<m;g++){let _=u+p*(m+1)+g;t.i.push(_,_+1,_+m+2,_,_+m+2,_+m+1)}return t.box(0,to+1,-1.6,.8,.5,1,f),t.build()}function l2(){let s=new Nn,t=te("#eef0fc"),e=te("#e0202c",1.15),n=te("#dfe3f6"),i=new X,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],o=14,a=s.count;r.forEach(([f,d])=>{for(let m=0;m<=o;m++){let u=m/o*6.28318;i.set(Math.cos(u)*.9,Math.sin(u)*.9,d>0?d*.7:0).normalize(),s.vert(Math.cos(u)*f,Math.sin(u)*f,d,i.x,i.y,i.z,n)}});for(let f=0;f<r.length-1;f++)for(let d=0;d<o;d++){let m=a+f*(o+1)+d;s.i.push(m,m+1,m+o+2,m,m+o+2,m+o+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Js-.35,Js],c=f=>f<1.6?.7:f<3.2?.7+(f-1.6)/1.6*.65:f>Js-.2?.14:1.35-(f-3.2)/(Js-3.2)*.85,h=f=>f===6||f>=10?e:t;for(let f=0;f<3;f++){let d=f*2.0943951,m=Math.cos(d),u=Math.sin(d);for(let v=0;v<l.length-1;v++){if(l[v]===l[v+1])continue;let p=h(v),g=y=>{let w=c(y),b=y<1.6?.6:.42*(1-y/Js)+.1,x=.5*(1-y/Js)**1.5+.06,S=Math.cos(x),E=Math.sin(x);return[[-.32*w,0],[0,b*.5],[.68*w,0],[0,-b*.5]].map(([T,R])=>{let I=T*S-R*E,C=T*E+R*S;return[I*m-y*u,I*u+y*m,C]})},_=g(l[v]),M=g(l[v+1]);for(let y=0;y<4;y++){let w=(y+1)%4;s.quad(_[w],_[y],M[y],M[w],p)}}}return s.build()}function c2(){let s=new Nn,t=te("#b3bccb",1.1),e=te("#8f99ab"),n=te("#5c7d76"),i=te("#b1aca8"),r=38,o=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.box(l*1.45,-.1,c*1.45,.55,.5,.55,i);let h=[0,26,r];for(let f=0;f<2;f++)s.tube([l*o(h[f]),h[f],c*o(h[f])],[l*o(h[f+1]),h[f+1],c*o(h[f+1])],.1,.085,t,4)}let a=.4;for(;a<r-1;){let l=Math.max(1.3,o(a)*1.9),c=Math.min(r,a+l),h=o(a),f=o(c),d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let u=d[m],v=d[(m+1)%4];s.tube([u[0]*h,a,u[1]*h],[v[0]*f,c,v[1]*f],.05,.05,e,3),s.tube([v[0]*h,a,v[1]*h],[u[0]*f,c,u[1]*f],.05,.05,e,3),s.tube([u[0]*f,c,u[1]*f],[v[0]*f,c,v[1]*f],.05,.05,e,3)}a=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let f=o(l);for(let d of[-1,1])s.tube([h*f,l,d*f],[h*c,l+.15,0],.07,.05,t,3),s.tube([h*f,l+1.5,d*f],[h*c,l+.2,0],.06,.05,t,3);for(let d=1;d<4;d++){let m=h*(f+(c-f)*d/4);s.tube([m,l+.05,f*(1-d/4)],[m,l+1.4*(1-d/4)+.1,0],.04,.04,e,3)}s.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return s.build()}var h2=[[28,4.6],[32,5.8],[35.8,3.8]];function bf(s,t,e,n,i,r){let o=Math.cos(n),a=Math.sin(n),l=[],c=(w,b)=>[t+w*o+b*a,e-w*a+b*o],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(w=>te(w)),f=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(w=>te(w)),d=te("#6f89b4",1.3),m=te("#56698f",1.5),u=te("#c9d2e4"),v=te("#e6e9f2"),p=te("#33415a"),g=(w,b,x)=>{let S=c(w,b);return l.push([S[0],S[1],x]),S};for(let w=0;w<(r?13:8);w++){let b=w%2,x=-70+w*11.5+i()*4,S=24-b*26-i()*8,E=g(x,S,8),T=n+(i()<.3?Math.PI/2:0)+(i()-.5)*.2,R=9+i()*4,I=3.4+(i()<.4?2.6:0);s.house(E[0],0,E[1],R,I,7+i()*2,2.8+i(),h[i()*5|0],f[i()*5|0],T);let C=c(x+2,S);s.box(C[0],I+1.6,C[1],.8,2.3,.8,f[1],T);for(let F=-1;F<2;F+=2){let P=c(x+F*R*.22,S+4.2);s.box(P[0],1.1,P[1],1.4,1.3,.3,p,n)}}for(let[w,b,x,S,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(w,b,x*.55);s.house(T[0],0,T[1],x,E,S,3,te("#a9b4c9"),d,n+.05)}for(let w=0;w<8;w++){let b=g(74+w%4*7.6,-52-(w>>2)*8,5);s.lathe(b[0],0,b[1],[[3.6,0,u],[3.6,13,v],[.5,15.6,v]],14)}let _=g(62,-58,9);s.box(_[0],0,_[1],13,21,10,m,n,d),_=c(62,-58),s.box(_[0],21,_[1],6,9,6,m,n,d),_=g(118,-66,8),s.box(_[0],0,_[1],20,11,12,d,n,te("#8396bd"));for(let[w,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=c(118+w*5,-66+b*4),S=c(118+w*2.4,-66+b*2.4);s.tube([x[0],11,x[1]],[S[0],36,S[1]],.4,.35,m,4)}for(let w=14;w<36;w+=5){let b=c(118,-66),x=9.5-(w-11)*.19;s.box(b[0],w,b[1],x,.5,x*.85,m,n)}_=c(118,-66),s.box(_[0],36,_[1],7,2.6,6,m,n);let M=c(66,-58),y=c(88,-52);if(s.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,d,4),_=c(62,-58),s.tube([_[0],30,_[1]],[_[0],44,_[1]],.18,.06,m,4),r)for(let w=0;w<14;w++){let b=c(-30+w%7*4.2,-10-(w>6?9:0));s.box(b[0],.1,b[1],1.9,1.3,4.2,te(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][w&3]),n)}return l}function Eg(s){return s.def.scenery.neighbours.north==="village"?{x:s.x0+78,z:s.z0-128,rot:.06,full:!0}:{x:s.x1+250,z:s.z0-380,rot:-.4,full:!1}}function Tg({layout:s,quality:t,shared:e}){let n=new Oe;n.name="world-structures";let i=[],r=t==="high",o=dn(51),a=new Yt,l=new Yt,c=new Yt,h=new Je({vertexColors:!0});i.push(h);let f=new Je({vertexColors:!0,emissive:new qt("#8ea6e6"),emissiveIntensity:.24});i.push(f),f.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let d=s.def.obstacles.filter(H=>H.type==="turbine").map(H=>({x:H.x,z:H.z,s:1})),m=d.length;for(let[H,z]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])s.roadDist(H,z)>6&&d.push({x:H,z,s:1.05});d.forEach((H,z)=>{H.yaw=o2+Math.sin(z*2.7)*.09,H.ph=(z*1.37+.4)%2.0944,H.w=.8+.16*Math.sin(z*4.1)});let u=a2(r?28:14),v=l2();i.push(u,v);let p=new _n(u,f,d.length),g=new _n(v,f,d.length);i.push(p,g),d.forEach((H,z)=>{a.makeRotationY(H.yaw).scale(new X(H.s,H.s,H.s)).setPosition(H.x,0,H.z),p.setMatrixAt(z,a),H.base=a.clone().multiply(l.makeTranslation(0,to,2.6)).multiply(c.makeRotationX(-.07))});let _=H=>{for(let z=0;z<d.length;z++){let Y=d[z];a.makeRotationZ(Y.ph-H*Y.w),l.multiplyMatrices(Y.base,a),l.toArray(g.instanceMatrix.array,z*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(hi),_(0);for(let H of[p,g])H.castShadow=!0,H.receiveShadow=!1,H.frustumCulled=!1,n.add(H);let M=new ke({transparent:!0,side:ve,depthFunc:br,uniforms:{uSun:{value:Jn},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});i.push(M);for(let H of[p,g]){let z=H.geometry,Y=new _n(z,M,0);Y.instanceMatrix=H.instanceMatrix,Y.count=m,Y.frustumCulled=!1,Y.renderOrder=-8,m&&n.add(Y)}let y=s.def.obstacles.filter(H=>H.type==="pylon");if(y.length){let H=y[0],z=y[1]??{x:H.x+100,z:H.z},Y=z.x-H.x,it=z.z-H.z,j=Math.hypot(Y,it),rt=Y/j,mt=it/j,Mt=[[H.x-rt*420,H.z-mt*420],[H.x-rt*285,H.z-mt*285],[H.x-rt*145,H.z-mt*145],[H.x,H.z],[z.x,z.z],[z.x+rt*150,z.z+mt*150],[z.x+rt*300,z.z+mt*300],[z.x+rt*450,z.z+mt*450]],st=c2();i.push(st);let lt=Math.atan2(-mt,rt)+Math.PI/2,Et=new _n(st,h,Mt.length);i.push(Et),Mt.forEach(([ft,St],vt)=>Et.setMatrixAt(vt,a.makeRotationY(lt).setPosition(ft,0,St))),Et.castShadow=!0,Et.frustumCulled=!1,n.add(Et);let yt=[],zt=Math.cos(lt),Lt=-Math.sin(lt);for(let ft=0;ft<Mt.length-1;ft++)for(let[St,vt]of h2)for(let _t of[-1,1]){let G=Mt[ft],Dt=Mt[ft+1],Ct=Math.hypot(Dt[0]-G[0],Dt[1]-G[1]),Rt=Math.min(4.5,Ct*Ct/5200),gt=14;for(let Ot=0;Ot<gt;Ot++)for(let Pt of[Ot/gt,(Ot+1)/gt])yt.push(G[0]+(Dt[0]-G[0])*Pt+zt*vt*_t,St-1.5-Rt*4*Pt*(1-Pt),G[1]+(Dt[1]-G[1])*Pt+Lt*vt*_t)}let Ft=new _e;Ft.setAttribute("position",new ee(yt,3));let Bt=new Rr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});i.push(Ft,Bt);let nt=new ko(Ft,Bt);nt.frustumCulled=!1,n.add(nt)}let w=new Nn,b=e.village,x=bf(w,b.x,b.z,b.rot,o,b.full);e.foot.push(...x),b.full?bf(w,640,520,2.2,o,!1):bf(w,-560,420,1.1,o,!1);for(let[H,z]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(s.roadDist(H,z)<16)continue;let Y=o()*3;w.house(H,0,z,12,4.5,8,3,te("#ece3d8"),te("#a5523a"),Y),w.house(H+20,0,z+9,26,5.5,13,3.4,te("#a8715a"),te("#6b6f86"),Y);for(let it=0;it<2;it++)w.lathe(H-14-it*6,0,z+6,[[2.6,0,te("#c9d2e4")],[2.6,11,te("#e6e9f2")],[.3,13,te("#e6e9f2")]],12)}let S=w.build();i.push(S);let E=new me(S,h);E.name="world-village",n.add(E);let T=260,R=13,I=[],C=[],F=[],P=te("#7d564b"),k=te("#b28672"),A=te("#6d6a42"),D=new qt,B=e.fbm;for(let H=0;H<=R;H++)for(let z=0;z<=T;z++){let Y=H/R,it=z/T*6.28318,j=1560+1750*Y,rt=z/T,mt=Math.cos(it)*j,Mt=Math.sin(it)*j,st=Math.max(0,B(rt*2,.17)-.5)*2.6,lt=Math.max(0,B(rt*5,Y*.7+.2)-.42),Et=Math.sin(Math.min(1,Y*1.25)*Math.PI*.5),yt=Math.exp(-(((Y-.28)/.16)**2)),zt=-3+Et*20+yt*(st*165+lt*130)+Et*lt*120*(.5+st);I.push(mt,zt,Mt);let Lt=B(rt*9+.3,Y*3);D.copy(P).lerp(k,Math.min(1,Math.max(0,(Lt-.3)*2.2))),zt<16?D.lerp(A,.75):Lt>.62&&D.lerp(A,.5),C.push(D.r,D.g,D.b)}for(let H=0;H<R;H++)for(let z=0;z<T;z++){let Y=H*(T+1)+z,it=Y+T+1;F.push(Y,Y+1,it,Y+1,it+1,it)}let W=new _e;W.setAttribute("position",new ee(I,3)),W.setAttribute("color",new ee(C,3)),W.setIndex(F),W.computeVertexNormals();let V=new Je({vertexColors:!0,side:ve});i.push(W,V),V.onBeforeCompile=H=>{H.uniforms.uNoise={value:e.noise},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let O=new me(W,V);return O.frustumCulled=!1,O.name="world-hills",O.renderOrder=1,n.add(O),{group:n,spin:_,turbines:d,dispose(){i.forEach(H=>H.dispose())}}}function Ag({layout:s,shared:t}){let e=new Oe;e.name="world-life";let n=9,i=new Hn;i.setAttribute("position",new ee([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),i.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),i.setAttribute("aS",new wi(new Float32Array(Array.from({length:n*4},(b,x)=>(x*.6180339+.13)%1)),4)),i.instanceCount=n;let r=new ke({side:ve,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new X(s.x1*.3,0,(s.z0+s.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),o=new me(i,r);o.frustumCulled=!1,e.add(o);let a=new Nn,l=te("#1a1a1f"),c=te("#2f6fe0"),h=te("#c8362c"),f=te("#eef0f6");a.box(0,.9,-1.2,1.2,1.1,2.4,c),a.box(0,.9,.7,1.5,2,1.5,l),a.box(0,2.9,.7,1.7,.2,1.7,f);for(let b of[-1,1])a.box(b,0,.8,.55,1.8,1.8,l),a.box(b*.9,0,-1.8,.4,1.1,1.1,l);a.box(0,.9,5.2,2.3,1.7,5.4,h),a.box(0,0,6.2,2.1,.9,1,l);let d=a.build(),m=new Nn;m.box(0,.35,0,1.8,.75,4.3,f),m.box(0,1.1,.2,1.6,.6,2.3,l,0,f);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let u=m.build(),v=new Je({vertexColors:!0}),p=new me(d,v),g=new me(u,v);e.add(p,g);let _=s.roads.filter(b=>b.axis===1).sort((b,x)=>b.pos-x.pos),M=_[0],y=s.roads[s.roads.length-1]===M?s.roads[0]:s.roads[s.roads.length-1],w=(b,x,S,E,T)=>{let R=(S%(E*2)+E*2)%(E*2),I=R<E?1:-1,C=(R<E?R:E*2-R)-E/2+(Math.max(-1200,x.a)+Math.min(1200,x.b))/2;x.axis?(b.position.set(C,-.05,x.pos+T*I),b.rotation.y=I>0?-Math.PI/2:Math.PI/2):(b.position.set(x.pos+T*I,-.05,C),b.rotation.y=I>0?Math.PI:0)};return{group:e,update(b){w(p,M,420+b*5,700,1.1),w(g,y,90+b*17,1200,1.1)},dispose(){i.dispose(),r.dispose(),d.dispose(),u.dispose(),v.dispose()}}}function Rg({renderer:s,scene:t,fieldDef:e,quality:n="high"}){let i=n==="high";s.outputColorSpace=Tn,s.toneMapping=ra,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=Vs;let r={fog:t.fog,bg:t.background};t.fog=new Po(Aa,34e-5),t.background=new qt(Aa);let o=new Oe;o.name="world",t.add(o);let a=i?86:78,l=i?4096:2048,c=190,h=new ea(gf,xf);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=i?.05:.09,h.shadow.radius=i?1.6:1.2;let f=new Qo(vf,ag,_f);o.add(h,h.target,f);let d={noise:ug(),leaf:fg(),tuft:pg(),cloud:mg()},m=new X().crossVectors(new X(0,1,0),Jn).normalize(),u=new X().crossVectors(Jn,m).normalize(),v=xg(e),p=[],g={uTime:{value:0},uTuftC:{value:new X(0,0,100)},uCam:{value:new X},uFoc:{value:new X},uBoxC:{value:new X},uBoxR:{value:m},uBoxU:{value:u},uBoxH:{value:a*.995},noise:d.noise,fbm:Zs(6,5,401,.5),village:Eg(v),foot:p,blocked:(F,P,k)=>p.some(([A,D,B])=>Math.hypot(A-F,D-P)<B+k)},_={layout:v,tex:d,quality:n,shared:g},M=_g(_),y=yg({..._,land:M}),w=Tg(_),b=Sg(_),x=bg(_),S=Ag(_);o.add(M.mesh,y.mesh,w.group,b.group,x.group,S.group),o.traverse(F=>{F!==h&&F!==h.target&&!F.isLight&&(F.updateMatrix(),F.matrixAutoUpdate=F.parent===S.group)});let E=new X,T=new X,R=2*a/l,I=0;function C({dt:F=0,time:P,camera:k,focus:A}){I=P??I+F,g.uTime.value=I,k.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let B=34*D;g.uCam.value.copy(k.position),g.uFoc.value.set(A.x,0,A.z),g.uTuftC.value.x=k.position.x+E.x*B,g.uTuftC.value.y=k.position.z+E.z*B,T.set(A.x+E.x*24,0,A.z+E.z*24);let W=Math.round(T.dot(m)/R)*R,V=Math.round(T.dot(u)/R)*R,O=T.dot(Jn);T.set(0,0,0).addScaledVector(m,W).addScaledVector(u,V).addScaledVector(Jn,O),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector(Jn,c),y.update(k),w.spin(I),S.update(I)}return{sun:h,hemi:f,group:o,layout:v,debug:{tufts:y.state},turbines:w.turbines,counts:b.counts,update:C,dispose(){t.remove(o);for(let F of[M,y,w,b,x,S])F.dispose();for(let F in d)d[F].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),f.dispose(),t.fog=r.fog,t.background=r.bg}}}var Cg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,Pg=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,Ig=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Lg=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Lh(s){let t=new rs({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:s},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+Cg).replace("#include <fog_vertex>","#include <fog_vertex>"+Pg),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+Ig+Lg).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function Dg(){let s=new rs({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+Cg).replace("#include <fog_vertex>","#include <fog_vertex>"+Pg),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+Ig+Lg).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fauramin-glass-1",s}var Yi=Math.PI,u2=s=>{let t=new qt(s);return[t.r,t.g,t.b]},de=(s,t=.5,e=0,n=.5,i=0)=>({c:u2(s),r:t,m:e,d:n,l:i,glass:!1}),d2={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},Qs=(s,...t)=>de(d2[s]??s,...t),tt={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};tt.glass={...de("#0d1a1e",.06,0,0),glass:!0};var Mf=4e3,f2=131072;function Ia(s,t,e=.95){{let u=0,v=0,p=0,g=0,_=s.length/3;for(let M=0;M<s.length;M+=3)u+=s[M]/_,v+=s[M+1]/_,p+=s[M+2]/_;for(let M=0;M<t.length;M+=3){let y=t[M]*3,w=t[M+1]*3,b=t[M+2]*3,x=s[y]-u,S=s[y+1]-v,E=s[y+2]-p,T=s[w]-u,R=s[w+1]-v,I=s[w+2]-p,C=s[b]-u,F=s[b+1]-v,P=s[b+2]-p;g+=x*(R*P-I*F)+S*(I*C-T*P)+E*(T*F-R*C)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,i=new Float64Array(n*3),r=new Float64Array(n*3),o=new Map,a=Math.cos(e),l=u=>((Math.round(s[u*3]*Mf)+65536)*f2+Math.round(s[u*3+1]*Mf)+65536)*131072+Math.round(s[u*3+2]*Mf)+65536,c=new Array(s.length/3);for(let u=0;u<c.length;u++)c[u]=l(u);for(let u=0;u<n;u++){let v=t[u*3]*3,p=t[u*3+1]*3,g=t[u*3+2]*3,_=s[p]-s[v],M=s[p+1]-s[v+1],y=s[p+2]-s[v+2],w=s[g]-s[v],b=s[g+1]-s[v+1],x=s[g+2]-s[v+2],S=M*x-y*b,E=y*w-_*x,T=_*b-M*w,R=Math.hypot(S,E,T)||1e-12;if(i[u*3]=S,i[u*3+1]=E,i[u*3+2]=T,r[u*3]=S/R,r[u*3+1]=E/R,r[u*3+2]=T/R,!(R<1e-10))for(let I=0;I<3;I++){let C=c[t[u*3+I]],F=o.get(C);F?F.push(u):o.set(C,[u])}}let h=[],f=[],d=[],m=new Map;for(let u=0;u<n;u++)if(!(Math.hypot(i[u*3],i[u*3+1],i[u*3+2])<1e-10))for(let v=0;v<3;v++){let p=t[u*3+v],g=c[p],_=0,M=0,y=0;for(let S of o.get(g))(S===u||r[u*3]*r[S*3]+r[u*3+1]*r[S*3+1]+r[u*3+2]*r[S*3+2]>=a)&&(_+=i[S*3],M+=i[S*3+1],y+=i[S*3+2]);let w=Math.hypot(_,M,y)||1;_/=w,M/=w,y/=w;let b=m.get(g),x=-1;b||m.set(g,b=[]);for(let S of b)if(f[S*3]*_+f[S*3+1]*M+f[S*3+2]*y>.9995){x=S;break}x<0&&(x=h.length/3,h.push(s[p*3],s[p*3+1],s[p*3+2]),f.push(_,M,y),b.push(x)),d.push(x)}return{p:h,n:f,i:d}}var kg=new Map,zg=(s,t)=>{let e=kg.get(s);return e||kg.set(s,e=t()),e};function vs(s,t,e,n={}){let i=Math.min(n.b??.02,s*.45,t*.45,e*.45),{tx:r=1,tz:o=1,sx:a=0,sz:l=0,fy:c=0}=n;return zg(`b${s.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${i.toFixed(4)},${r},${o},${a},${l},${c}`,()=>{let h=[],f=[],d=(p,g,_,M)=>{let y=p*(s/2-(M===0?0:i)),w=g*(t/2-(M===1?0:i)),b=_*(e/2-(M===2?0:i)),x=w/t+.5;return h.push(y*(1+(r-1)*x)+a*x,w-(b<0?c*x*(-b/e*2):0),b*(1+(o-1)*x)+l*x),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let _ of[-1,1])for(let M of[0,1,2])m[`${p}${g}${_}${M}`]=d(p,g,_,M);let u=(p,g,_,M)=>m[`${p}${g}${_}${M}`],v=(p,g,_,M,y,w,b)=>{let x=D=>[h[D*3],h[D*3+1],h[D*3+2]],S=x(p),E=x(g),T=x(_),R=E[0]-S[0],I=E[1]-S[1],C=E[2]-S[2],F=T[0]-S[0],P=T[1]-S[1],k=T[2]-S[2],A=(I*k-C*P)*y+(C*F-R*k)*w+(R*P-I*F)*b;A>=0?f.push(p,g,_):f.push(p,_,g),M!==null&&(A>=0?f.push(p,_,M):f.push(p,M,_))};for(let p of[-1,1]){v(u(p,-1,-1,0),u(p,1,-1,0),u(p,1,1,0),u(p,-1,1,0),p,0,0),v(u(-1,p,-1,1),u(1,p,-1,1),u(1,p,1,1),u(-1,p,1,1),0,p,0),v(u(-1,-1,p,2),u(1,-1,p,2),u(1,1,p,2),u(-1,1,p,2),0,0,p);for(let g of[-1,1]){v(u(p,g,-1,0),u(p,g,1,0),u(p,g,1,1),u(p,g,-1,1),p,g,0),v(u(p,-1,g,0),u(p,1,g,0),u(p,1,g,2),u(p,-1,g,2),p,0,g),v(u(-1,p,g,1),u(1,p,g,1),u(1,p,g,2),u(-1,p,g,2),0,p,g);for(let _ of[-1,1])v(u(p,g,_,0),u(p,g,_,1),u(p,g,_,2),null,p,g,_)}}return Ia(h,f,.98)})}function We(s,{closed:t=!0,caps:e=!0,crease:n=.75,loop:i=!1,flip:r=!1}={}){let o=s[0].length,a=[],l=[];for(let f of s)for(let d of f)a.push(d[0],d[1],d[2]);let c=s.length,h=(f,d,m)=>r?l.push(f,m,d):l.push(f,d,m);for(let f=0;f<(i?c:c-1);f++)for(let d=0;d<(t?o:o-1);d++){let m=f*o+d,u=f*o+(d+1)%o,v=(f+1)%c*o+(d+1)%o,p=(f+1)%c*o+d;h(m,u,v),h(m,v,p)}if(e&&!i)for(let[f,d]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let v of s[f])m[0]+=v[0]/o,m[1]+=v[1]/o,m[2]+=v[2]/o;let u=a.length/3;a.push(...m);for(let v=0;v<o;v++){let p=f*o+v,g=f*o+(v+1)%o;d?h(u,g,p):h(u,p,g)}}return Ia(a,l,n)}function Ee(s,t=24,{a0:e=0,a1:n=Yi*2,closed:i=!1,crease:r=.6,scallop:o=0}={}){let a=Math.abs(n-e)>Yi*2-1e-6,l=[],c=a?t:t+1;for(let h=0;h<c;h++){let f=e+(n-e)*h/t,d=Math.cos(f),m=Math.sin(f),u=o&&h%2?1-o:1;l.push(s.map(([v,p],g)=>{let _=g===0||!o||p<.05?p:p*u;return[v,_*d,_*m]}))}return We(l,{closed:i,caps:i&&!a,loop:a,crease:r})}var _s=(s,t,e=12,n=.12)=>zg(`cx${s},${t},${e},${n}`,()=>{let i=Math.min(n*s,t*.3),r=t/2;return Ee([[-r,0],[-r,s-i],[-r+i,s],[r-i,s],[r,s-i],[r,0]],e)});function ys(s,t,{up:e=[0,1,0],caps:n=!0,crease:i=.7,scale:r=null}={}){let o=s.map(u=>new X(...u)),a=e?new X(...e):null,l=new X(1,0,0),c=new X,h=new X,f=new X,d=new X,m=o.map((u,v)=>{c.set(0,0,0),v>0&&c.add(d.subVectors(u,o[v-1]).normalize()),v<o.length-1&&c.add(d.subVectors(o[v+1],u).normalize()),c.normalize(),a?(h.crossVectors(c,a),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),f.crossVectors(h,c).normalize();let p=r?r[v]:1;return t.map(([g,_])=>[u.x+h.x*g*p+f.x*_*p,u.y+h.y*g*p+f.y*_*p,u.z+h.z*g*p+f.z*_*p])});return We(m,{caps:n,crease:i,flip:!0})}var Tf=(s,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Yi*2)*s,Math.sin(n/t*Yi*2)*s]),La=(s,t,e=0)=>e?[[s/2-e,t/2],[-s/2+e,t/2],[-s/2,t/2-e],[-s/2,-t/2+e],[-s/2+e,-t/2],[s/2-e,-t/2],[s/2,-t/2+e],[s/2,t/2-e]]:[[s/2,t/2],[-s/2,t/2],[-s/2,-t/2],[s/2,-t/2]];function tr(s,t){return new Ir(s.map(n=>new X(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function $e(s,t,e,n,i,r,o="xy",a=4,l=0){let c=[],h=(f,d,m,u)=>{for(let v=0;v<=a;v++){let p=u+v/a*Yi/2;c.push([l+f+Math.cos(p)*m,d+Math.sin(p)*m])}};return h(s-n,e-n,n,0),h(-s+n,e-n,n,Yi/2),h(-s+i,t+i,i,Yi),h(s-i,t+i,i,Yi*1.5),c.map(([f,d])=>o==="xy"?[f,d,r]:[f,r,d])}function fi(s,t,e=.012){let n=s.map(m=>new Ut(m[0],m[1]));Yn.area(n)<0&&n.reverse();let i=n.length,r=n.map((m,u)=>{let v=n[(u+i-1)%i],p=n[(u+1)%i],g=m.clone().sub(v).normalize(),_=p.clone().sub(m).normalize(),M=-(g.y+_.y),y=g.x+_.x,w=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(_))/2));return new Ut(m.x+M/w*b,m.y+y/w*b)}),o=[],a=[],l=Yn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),f=(m,u)=>{let v=o.length/3;for(let p of m)o.push(u,p.y,p.x);return v},d=[f(r,c),f(n,c-h),f(n,-c+h),f(r,-c)];for(let m of l)a.push(d[0]+m[0],d[0]+m[2],d[0]+m[1]),a.push(d[3]+m[0],d[3]+m[1],d[3]+m[2]);for(let m=0;m<3;m++)for(let u=0;u<i;u++){let v=d[m]+u,p=d[m]+(u+1)%i,g=d[m+1]+(u+1)%i,_=d[m+1]+u;a.push(v,p,g,v,g,_)}return Ia(o,a,.9)}var p2=new Yt,wf=new Yt,Ng=new Ve,Dh=new cn,kh=new X,Fg=new X(1,1,1),Wn=new X,Sf=new X(0,0,1),Ca=new X,Pa=new X,Ef=class{constructor(t,e,n,i){this.rig=t,this.obj=e,this.index=n,this.base=i,this.pre=i.clone()}add(t,e,n=[0,0,0],i=null,r=null){return Dh.set(i?.[0]??0,i?.[1]??0,i?.[2]??0),Ng.setFromEuler(Dh),kh.set(n[0],n[1],n[2]),Fg.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,p2.compose(kh,Ng,Fg))}addM(t,e,n){wf.multiplyMatrices(this.pre,n);let i=wf.elements,r=e.glass?this.rig.glass:this.rig.solid,o=r.pos.length/3,a=wf.determinant()<0,{p:l,n:c,i:h}=t,f=i[5]*i[10]-i[9]*i[6],d=i[8]*i[6]-i[4]*i[10],m=i[4]*i[9]-i[8]*i[5],u=i[9]*i[2]-i[1]*i[10],v=i[0]*i[10]-i[8]*i[2],p=i[8]*i[1]-i[0]*i[9],g=i[1]*i[6]-i[5]*i[2],_=i[4]*i[2]-i[0]*i[6],M=i[0]*i[5]-i[4]*i[1],y=a?-1:1;for(let w=0;w<l.length;w+=3){let b=l[w],x=l[w+1],S=l[w+2],E=c[w],T=c[w+1],R=c[w+2];r.pos.push(i[0]*b+i[4]*x+i[8]*S+i[12],i[1]*b+i[5]*x+i[9]*S+i[13],i[2]*b+i[6]*x+i[10]*S+i[14]);let I=(f*E+u*T+g*R)*y,C=(d*E+v*T+_*R)*y,F=(m*E+p*T+M*R)*y,P=Math.hypot(I,C,F)||1;r.nor.push(I/P,C/P,F/P),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(a)for(let w=0;w<h.length;w+=3)r.idx.push(o+h[w],o+h[w+2],o+h[w+1]);else for(let w=0;w<h.length;w++)r.idx.push(o+h[w]);return this}box(t,e,n,i,r,o,a){return this.add(vs(t,e,n,a),i,r,o)}cyl(t,e,n,i,r,o=12){return this.add(_s(t,e,o),n,i,r)}bar(t,e,n,i,r={}){Ca.set(...t),Pa.set(...e),Wn.subVectors(Pa,Ca);let o=Wn.length();Wn.normalize();let a=Math.abs(Wn.y)>.98?kh.set(0,0,1):kh.set(0,1,0),l=new X().crossVectors(a,Wn).normalize(),c=new X().crossVectors(Wn,l),h=new Yt().makeBasis(l,c,Wn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let f=_s(n,o,r.seg??8,.2);return this.addM(f,i,h.multiply(new Yt().makeRotationY(-Yi/2)))}return this.addM(vs(n[0],n[1],o,{b:r.b??Math.min(n[0],n[1])*.14}),i,h)}hose(t,e,n=tt.hose,i=10,r=6){return this.add(ys(tr(t,i),Tf(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let i=this.pre;return Dh.set(...e??[0,0,0]),this.pre=i.clone().multiply(new Yt().compose(new X(...t),new Ve().setFromEuler(Dh),new X(1,1,1))),n(),this.pre=i,this}},Ug=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),js=class{constructor(t){this.group=new Oe,this.group.name=t,this.bones=[],this.solid=Ug(),this.glass=Ug(),this.meshes=[],this.lamps=new ne(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],i=!1){let r=new Ke;if(r.name=t,r.position.set(...n),e&&i){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let o=new Yt;i&&o.makeTranslation(-n[0],-n[1],-n[2]);let a=new Ef(this,r,this.bones.length,o);return this.bones.push(r),a}ram(t,e,n,i,r,o=.045,a=tt.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],o,a,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],o*1.18,tt.black,{seg:10}),l.cyl(o*.9,o*3,tt.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],o*.52,tt.chrome,{seg:8}),c.cyl(o*.85,o*3,tt.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new X(...e),pb:n.obj,b:new X(...i),barrel:l.obj,rod:c.obj})}link(t,e,n,i=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let o=this.bone(t+"E"),a=this.bone(t+"F");return i&&(o.cyl(i,i*1.5,tt.iron,[0,0,0],null,10),a.cyl(i,i*1.5,tt.iron,[0,0,0],null,10)),{bar:r.obj,e1:o.obj,e2:a.obj}}placeLink(t,e,n){Wn.subVectors(n,e);let i=Wn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(Sf,Wn.multiplyScalar(1/i)),t.bar.scale.set(1,1,i),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,Ca),this.toGroup(t.pb,t.b,Pa),Wn.subVectors(Pa,Ca).normalize(),t.barrel.position.copy(Ca),t.barrel.quaternion.setFromUnitVectors(Sf,Wn),t.rod.position.copy(Pa),t.rod.quaternion.setFromUnitVectors(Sf,Wn.negate())}build(){let t=this.bones.map(()=>new Yt);this.skeleton=new Do(this.bones,t),this.material=Lh(this.lamps),this.glassMaterial=this.glass.idx.length?Dg():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let i=new _e,r=e.pos.length/3,o=new Uint8Array(r*4);for(let h=0;h<r;h++)o[h*4]=255;i.setAttribute("position",new ee(e.pos,3));let a=new Int8Array(r*4);for(let h=0;h<r;h++)a[h*4]=Math.round(e.nor[h*3]*127),a[h*4+1]=Math.round(e.nor[h*3+1]*127),a[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new ss(a,4);i.setAttribute("normal",new Cn(l,3,0,!0)),i.setAttribute("color",new ee(e.col,3)),i.setAttribute("aSurf",new qe(new Uint8Array(e.surf.map(Math.round)),4)),i.setAttribute("skinIndex",new qe(new Uint8Array(e.bone),4)),i.setAttribute("skinWeight",new qe(o,4,!0)),i.setIndex(r>65535?new Us(e.idx,1):new Fs(e.idx,1));let c=new Lo(i,n);c.bind(this.skeleton,new Yt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var er=Math.PI;function Da(s,t,e=0){let{R:n,w:i,rim:r,lugs:o=21,lugH:a=.055,rimMat:l,dish:c=.1,seg:h=40,hub:f=.13,nuts:d=10,inner:m=!0}=t,u=i/2,v=n-a,p=v-r;s.add(Ee([[-u*.74,r-.03],[-u*.8,r+p*.1],[-u*.99,r+p*.42],[-u*.98,r+p*.68],[-u*.84,v-.022],[-u*.4,v-.002],[0,v+.004],[u*.4,v-.002],[u*.84,v-.022],[u*.98,r+p*.68],[u*.99,r+p*.42],[u*.8,r+p*.1],[u*.74,r-.03]],h,{crease:.9}),tt.rubber,[e,0,0]);let g=u*1.05/n,_=Math.min(.036*n/1.02,er*n/o*.24)/n,M=[[-.02,v-.01,n-.004,0,.9],[u*.45,v-.012,n,.5,1],[u*.93,v-.04,n-.014,1,1.15],[u*1.02,r+p*.72,r+p*.8,1.08,1]];for(let x of[1,-1])for(let S=0;S<o;S++){let E=(S+(x>0?0:.5))/o*er*2;s.add(We(M.map(([T,R,I,C,F],P)=>{let k=E+C*g,A=_*F,D=P===3?.03:0,B=(W,V,O)=>[O*x+e,V*Math.cos(W),V*Math.sin(W)];return[B(k-A*1.25,R,T),B(k-A*.8,I,T+D),B(k+A*.8,I,T+D),B(k+A*1.25,R,T)]}),{crease:.5}),tt.tread)}let y=c,w=u*.74;s.add(Ee([[w-y-.07,r-.075],[w-y-.07,r-.02],[w,r+.02],[w+.02,r+.035],[w+.05,r+.03],[w+.05,r-.01],[w+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w-.045,r-.02],[-w-.045,r+.03],[-w,r+.02],[-w+.1,r-.02],[-w+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w+.06,0],[-w+.06,r-.03],[-w+.1,r-.03],[-w+.1,0]],24,{crease:.5}),tt.chassis,[e,0,0]),s.add(Ee([[w-y-.12,0],[w-y-.12,r*.96],[w-y-.05,r-.05],[w-y-.03,r*.78],[w-y+.05,r*.6],[w-y+.06,r*.42],[w-y+.02,f*1.25],[w-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let x=0;x<b;x++){let S=(x+.5)/b*er*2,E=r*.79;s.add(vs(.03,r*.13,r*.24,{b:.012}),tt.black,[e+w-y-.024,E*Math.cos(S),E*Math.sin(S)],[S,0,0])}for(let x=0;x<d;x++){let S=x/d*er*2,E=r*.36;s.add(_s(.021,.05,6,.2),tt.steel,[e+w-y+.06,E*Math.cos(S),E*Math.sin(S)])}s.add(_s(f,.22,16,.25),t.hubMat??l,[e+w-y+.08,0,0]),s.add(_s(f*.55,.06,12,.3),tt.iron,[e+w-y+.2,0,0]),m&&s.add(_s(f*1.5,.12,14),tt.chassis,[e-w+.02,0,0])}function Fh(s,t,e,n,i=0,r=0,o=0,a=!0){let l=e/2;s.within([i,r,o],null,()=>{if(s.add(Ee([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),tt.rubber),s.add(Ee([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),s.add(_s(t*.16,e*1.05,8),tt.iron),a)for(let c=0;c<14;c++){let h=c/14*er*2;s.add(vs(e*.86,.022,.035,{b:.006}),tt.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Nh=class{constructor(t,e,n,i,r,o){let a=t-i,l=e-r,c=Math.hypot(a,l),h=Math.atan2(l,a),f=Math.asin((n-o)/c);this.at=-(h+f),this.ab=-(h-f)+0,this.c=[t,e,n,i,r,o];let d=Math.sqrt(c*c-(n-o)**2);this.run=d,this.T=this.at,this.B=er-(h-f),this.l0=n*(this.B-this.T),this.l1=o*(er*2-(this.B-this.T)),this.len=this.l0+this.l1+d*2}at_(t,e){let[n,i,r,o,a,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,f,d;if(t<this.l0)c=this.T+t/r,h=n,f=i,d=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=n+(o-n)*m,f=i+(a-i)*m,d=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=o,f=a,d=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=o+(n-o)*m,f=a+(i-a)*m,d=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*d,e.y=f+Math.cos(c)*d,e}};var Fe=Math.PI,m2=s=>{let t=s.colors;return{body:Qs(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:Qs(t.accent,.34,0,.3),rim:Qs(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Oh(s,t,e){let{z0:n,z1:i,y0:r,y1:o,wb:a,wt:l,rf:c=.12,rr:h=-.1,pr:f=.035,mid:d=.5}=e,m=n+(i-n)*d,u=(E,T,R)=>[a+(l-a)*E,r+(o-r)*E,T+R*E],v=.012,p=E=>{let T=a+(l-a)*E-v,R=r+(o-r)*E,I=n+c*E+v,C=i+h*E-v,F=.07;return[[-T,R,C],[-T,R,I],[-T*.5,R,I-F],[T*.5,R,I-F],[T,R,I],[T,R,C],[T*.5,R,C+.03],[-T*.5,R,C+.03]]};s.add(We([p(.02),p(.98)],{caps:!1,crease:.3}),tt.glass),s.sym(()=>{s.bar(u(0,n,c),u(1,n,c),[.065,.09],t.cab),s.bar(u(0,i,h),u(1,i,h),[.075,.1],t.cab),s.bar(u(0,m,0),u(1,m,0),[.05,.06],t.cab),s.bar(u(0,n,0),u(0,i,0),[.07,.08],t.cab),s.bar(u(.985,n,c),u(.985,i,h),[.06,.06],t.cab),s.bar([a*1.02,r+.62,m-.1],[a*1.04,r+.62,m-.34],.014,tt.steel)});let g=u(0,n,0),_=u(0,i,0);s.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),s.bar([-_[0],r,i],[_[0],r,i],[.07,.08],t.cab);let M=.42,y=u(M,i,h);s.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),s.bar([-.08,y[1]+.55,i+h*.85+.05],[.28,y[1]+.15,i+h*.6+.05],.009,tt.black);let w=m+.18,b=r+.5;s.box(a*1.86,.05,i-n-.06,tt.black,[0,r+.02,(n+i)/2]),s.box(.5,.42,.44,tt.black,[0,r+.24,w]),s.box(.52,.12,.5,tt.seat,[0,b,w],null,{b:.05}),s.box(.48,.62,.12,tt.seat,[0,b+.36,w+.26],[.14,0,0],{b:.05}),s.box(.2,.32,.6,tt.plastic,[.4,b+.03,w-.05],null,{b:.04}),s.box(.26,.2,.03,tt.gloss,[.5,b+.42,w-.4],[-.3,-.35,0]),s.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],tt.plastic),s.add(Ee([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),tt.black,[0,r+.72,n+.46],[0,0,Fe/2-0].map((E,T)=>T===0?0:E));let x=e.shirt??de("#b8452f",.9,0,0),S=e.hat??t.body;s.add(We([$e(.17,-.1,.1,.08,.08,b+.05,"xz"),$e(.2,-.12,.12,.1,.1,b+.34,"xz"),$e(.19,-.1,.1,.09,.09,b+.5,"xz"),$e(.07,-.06,.06,.05,.05,b+.58,"xz")]),x,[0,0,w+.06]),s.add(Ee([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),tt.skin,[0,b+.68,w+.04],[0,0,Fe/2]),s.add(Ee([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),S,[0,b+.69,w+.04],[0,0,Fe/2]),s.box(.16,.018,.14,S,[0,b+.72,w-.12],[.12,0,0]),s.sym(()=>{s.bar([.2,b+.44,w+.04],[.25,b+.2,w-.14],.05,x),s.bar([.25,b+.2,w-.14],[.13,b+.24,n+.5],.04,tt.skin),s.bar([.1,b+.08,w],[.12,b+.06,w-.38],.075,tt.denim),s.bar([.12,b+.06,w-.38],[.12,r+.06,w-.44],.06,tt.denim)})}function Bh(s,t,e,{z0:n,z1:i,w:r,y:o,h:a,r:l=.16,crown:c=.3}){let h=(n+i)/2,f=(i-n)/2,d=(m,u,v)=>$e(r*m,h-f*m-(v??0),h+f*m,l*m,l*m,u,"xz",4);s.add(We([d(.9,o-.05),d(.94,o)],{crease:.5}),e),s.add(We([d(.95,o-.005),d(1,o+a*.16),d(1.005,o+a*.42),d(.96,o+a*.68),d(.82,o+a*.88),d(.5,o+a*.985),d(.2,o+a)],{crease:.95}),t)}var ka=(s,t,e,n,i,r,o,a=.045,l=.07,c=16)=>s.add(Ee([[e,i-l*.2],[e,i+a],[n-.05,i+a],[n,i+a*.5],[n+.01,i-l],[n-.025,i-l],[n-.05,i]],c,{a0:r,a1:o,closed:!0,crease:.7}),t);function Hh(s,t,e,n,i,r=.42){s.sym(()=>{s.hose([[e,n,i],[e+r*.6,n+.04,i-.1],[e+r,n-.06,i-.12]],.018,tt.black,6),s.box(.2,.36,.06,tt.black,[e+r+.02,n-.24,i-.12],[0,.18,0],{b:.03}),s.box(.16,.3,.012,tt.chrome,[e+r+.02,n-.24,i-.086],[0,.18,0],{b:.004})})}var Na=(s,t,e,n)=>{s.cyl(.05,.06,tt.black,[t,e,n],[0,0,Fe/2],10),s.add(Ee([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),tt.amber,[t,e+.02,n],[0,0,Fe/2])},Zi=(s,t,e,n,i=1,r=tt.lamp,o=0)=>{s.box(.17,.11,.07,tt.black,[t,e,n],[0,o,0],{b:.02}),s.box(.14,.08,.02,r,[t,e,n+.035*i],[0,o,0],{b:.008})};function Af(s,t,e,n,i,r=.065){s.bar([t,n,e],[t,n+(i-n)*.62,e],r*1.45,tt.black,{seg:14});for(let o=0;o<6;o++)s.box(.018,(i-n)*.075,.012,tt.gloss,[t,n+(i-n)*(.1+o*.09),e+r*1.45],null,{b:.003});s.add(ys(tr([[t,n+(i-n)*.55,e],[t,i-.14,e],[t,i-.03,e+.03],[t,i+.03,e+.12]],8),Tf(r*.8,12),{up:null}),tt.chrome),s.cyl(r*.62,.02,tt.gloss,[t,i+.034,e+.128],[0,Fe/2,.55],10)}function Vh(s,t,{zb:e,y:n=.95,w:i=.46,zh:r}){s.box(i*1.55,.62,.5,tt.chassis,[0,n-.08,e-.22],null,{b:.05}),s.box(.3,.34,.12,tt.iron,[0,n+.24,e+.04],null,{b:.03}),s.sym(()=>{s.box(.07,.16,.5,tt.iron,[i*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),s.bar([i*.88,.62,e-.25],[i*.88,.62,e+.02],[.08,.14],tt.iron)}),s.box(.34,.12,.1,tt.black,[.26,n+.2,e+.07],null,{b:.02});for(let o=0;o<4;o++)s.cyl(.028,.06,[tt.redRef,tt.amberRef,tt.hydr,tt.steel][o],[.14+o*.075,n+.2,e+.13],[0,Fe/2,0],8);s.cyl(.035,.24,tt.steel,[0,n-.22,e+.1],[0,Fe/2,0],8),s.box(.26,.2,.18,tt.black,[0,n-.1,e+.1],null,{b:.03}),s.box(.14,.05,Math.max(.3,r-e+.35),tt.iron,[0,.46,(e+r)/2-.12])}var Rf=(s,t,e,n,i=1)=>{s.box(.24*i,.13,.07,tt.black,[t,e,n],null,{b:.02}),s.box(.12*i,.09,.02,tt.red,[t+.05*i,e,n+.034],null,{b:.006}),s.box(.07*i,.09,.02,tt.amberRef,[t-.06*i,e,n+.034],null,{b:.006})},Gh=(s,t,e,n,i,r,o,a=tt.gloss)=>{for(let l=0;l<r;l++){let c=n+(i-n)*(l+.5)/r;s.box(.02,o,Math.abs(i-n)/r*.55,a,[t,e,c],[0,0,0],{b:.006})}};function Og(s,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},i=t.wheelbase,r=s.bone("chassis"),o=s.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,tt.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,tt.chassis,{seg:14}),r.box(.46,.34,1.7,tt.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-i],[.62,.72,-i],[.2,.2],e.dark),r.cyl(.05,1.5,tt.steel,[0,.62,-i+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,tt.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],tt.black)}),Vh(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let a=(c,h,f,d,m)=>$e(h,f,d,m,.05,c,"xy",4);o.add(We([a(-1.42,.44,1.3,2.24,.18),a(-2.2,.45,1.28,2.21,.2),a(-3,.44,1.25,2.12,.21),a(-3.55,.41,1.2,1.99,.22),a(-3.84,.37,1.16,1.84,.22),a(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),o.add(We([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,f])=>[[-f,h-.03,c],[f,h-.03,c],[f-.05,h+.035,c],[-f+.05,h+.035,c]]),{crease:.5}),e.body),o.box(.24,.02,.5,tt.black,[0,2.245,-1.85],[-.02,0,0]),o.box(.74,.6,2.35,tt.black,[0,1.08,-2.65],null,{b:.06}),o.add(We([$e(.31,.86,1.46,.12,.08,-3.98),$e(.34,.84,1.5,.13,.08,-3.86),$e(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),tt.black);for(let c=0;c<6;c++)o.box(.5,.018,.03,tt.gloss,[0,.96+c*.075,-3.99]);o.sym(()=>{Gh(o,.432,1.55,-2.1,-3.35,9,.3),o.add(fi([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),o.box(.2,.1,.05,tt.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),o.box(.12,.09,.05,tt.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?tt.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,tt.iron,[0,.74,-3.86]),o.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Oh(o,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Bh(o,e.body,tt.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])Zi(o,c,2.93,.4),Zi(o,c,2.93,-1.55,-1);for(let c of[-.28,.28])Zi(o,c,2.93,-1.57,-1);Na(o,-.52,3.22,.1),Hh(o,e,.7,2.72,-1.36,.5),Af(o,.58,-1.7,1.5,3.12),o.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,tt.black,{seg:12}),o.cyl(.1,.12,tt.black,[-.58,2.4,-1.7],[0,0,Fe/2]),o.within([0,1.03,0],null,()=>o.sym(()=>{ka(o,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),ka(o,tt.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),o.add(fi([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),o.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),o.sym(()=>{Rf(o,.74,1.7,1)}),o.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),o.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=Bg(s,r,n,{xr:1,xf:.97,wb:i,fender:c=>ka(c,tt.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:o,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function Bg(s,t,e,{xr:n,xf:i,wb:r,fender:o}){let a=[];for(let l of[1,-1]){let c=s.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Fe,0],()=>Da(c,e.rear)),a.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=s.bone("k"+l,null,[l*i,e.front.R-.015,-r]);h.box(.2,.4,.24,tt.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,tt.chassis,[-l*.18,0,0],null,14),o&&(h.within([0,0,0],null,()=>{if(l<0){let d=h.pre;h.pre=d.clone().multiply(new Yt().makeScale(-1,1,1)),o(h),h.pre=d}else o(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],tt.black));let f=s.bone("wf"+l,h,[0,0,0]);f.within([0,0,0],[0,l>0?0:Fe,0],()=>Da(f,e.front)),a.push({o:f.obj,R:e.front.R,x:l*i,z:-r,k:h.obj})}return a}function g2(s,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},i=t.wheelbase,r=de("#f3f1e6",.34,0,.3),o=s.bone("chassis"),a=s.bone("body",null,[0,.8,-1.1],!0);o.box(.5,.5,2,tt.chassis,[0,.82,-.75],null,{b:.09}),o.bar([-.62,.86,0],[.62,.86,0],.13,tt.chassis,{seg:14}),o.box(.34,.26,1.4,tt.chassis,[0,.66,-2.2],null,{b:.05}),o.bar([-.6,.54,-i],[.6,.54,-i],[.14,.14],e.dark),Vh(o,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),o.sym(()=>{o.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)o.box(.28,.035,.34,tt.iron,[.66,.42+h*.27,-1.02])});let l=(h,f,d,m,u,v=.1)=>$e(f,d,m,u,v,h,"xy",6);a.add(We([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),a.add(We([$e(.27,.84,1.24,.17,.09,-3.2,"xy",5),$e(.29,.82,1.26,.18,.1,-3.1,"xy",5),$e(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),a.add(We([$e(.21,.89,1.19,.13,.06,-3.215,"xy",5),$e(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),tt.black);for(let h=-3;h<=3;h++)a.box(.018,.26,.02,tt.chrome,[h*.052,1.03,-3.22]);a.sym(()=>{a.add(Ee([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Fe/2,0]),a.cyl(.118,.03,tt.chrome,[.33,1.38,-3.13],[0,Fe/2,0],18),a.cyl(.095,.03,tt.head,[.33,1.38,-3.145],[0,Fe/2,0],16),Gh(a,.397,1.24,-1.75,-2.6,7,.2),a.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)o.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});o.box(.32,.1,.5,tt.iron,[0,.66,-2.95]),a.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Oh(a,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Bh(a,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])Zi(a,h,2.57,.3);for(let h of[-.46,.46])Zi(a,h,2.57,-1.32,-1);Na(a,.4,2.85,.02),Hh(a,e,.62,2.4,-1.1,.34),a.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,tt.black,{seg:12}),a.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,tt.chrome,{seg:10}),a.box(.09,.012,.09,tt.chrome,[.26,2.63,-1.88],[.5,0,0]),a.within([0,.86,0],null,()=>a.sym(()=>{ka(a,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),a.add(fi([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),a.sym(()=>{a.add(Ee([[0,0],[0,.07],[.05,.06],[.07,0]],12),tt.red,[.8,1.36,.89],[0,-Fe/2,0]),a.cyl(.085,.05,tt.chrome,[.8,1.36,.875],[0,Fe/2,0],14)}),a.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=Bg(s,o,n,{xr:.8,xf:.74,wb:i,fender:h=>ka(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:a,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function x2(s,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},i=t.wheelbase,r=-i/2,o=s.bone("chassis"),a=s.bone("front",null,[0,0,r],!0),l=s.bone("bodyR",null,[0,1,-.4],!0),c=s.bone("body",a,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,u]of[[o,0],[a,-i]])m.bar([-1.7,1.02,u],[1.7,1.02,u],.19,tt.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,tt.chassis,[.4,1.02,u],null,18)),m.box(.62,.52,1.5,tt.chassis,[0,1,u],null,{b:.08});o.sym(()=>o.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),a.sym(()=>a.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),o.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),o.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),a.box(.44,.1,.7,tt.iron,[0,1.18,r-.22],null,{b:.03}),a.box(.44,.1,.7,tt.iron,[0,.84,r-.22],null,{b:.03}),o.cyl(.11,.78,tt.steel,[0,1,r],[0,0,Fe/2],14);for(let m of[1,-1])s.ram(o,[m*.52,1,-1],a,[m*.52,1,-.72+0],.95,.06,tt.black);Vh(o,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,tt.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,tt.chassis,[0,1.78,-1+m*.27]);l.add(Ee([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,tt.chrome,[.3,2.31,-.82],[0,0,Fe/2]),l.sym(()=>l.box(.06,.6,.08,tt.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,tt.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,tt.black,[1.2,2.235,-.42]),Rf(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,tt.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,tt.black,[0,1.62,.71]);let f=(m,u,v,p,g)=>$e(u,v,p,g,.04,m,"xy",3);c.add(We([f(-3.1,.56,1.3,2.5,.12),f(-4.3,.56,1.28,2.44,.12),f(-5.3,.54,1.26,2.34,.13),f(-5.72,.52,1.24,2.24,.14),f(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,tt.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,tt.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,tt.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,tt.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,tt.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,tt.black,[.562,2.2,-4.4],[-.045,0,0]),Gh(c,.555,1.75,-3.5,-5.2,10,.42)}),a.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),a.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,tt.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,tt.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],tt.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],tt.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,tt.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Oh(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Bh(c,e.body,tt.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,tt.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])Zi(c,m,3.52,-1.68),Zi(c,m,3.52,-3.56,-1);Na(c,-.8,3.78,-1.85),Na(c,.8,3.78,-1.85),Hh(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])Af(c,m*.74,-3.66,2.25,3.95,.085);let d=[];for(let[m,u]of[[o,0],[a,-i]])for(let v of[1,-1]){let p=s.bone("w",m===a?a:null,[0,n.R-.02,u],m===a),g=p.pre;p.pre=new Yt,p.within([0,0,0],[0,v>0?0:Fe,0],()=>{Da(p,{...n,dish:.26,inner:!1,hub:.1},h[0]),Da(p,n,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),d.push({o:p.obj,R:n.R,x:v*1.22,z:u})}return{body:c,bodyR:l,front:a,wheels:d,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function v2(s,t,e){let n=s.bone("chassis"),i=s.bone("body",null,[0,1,-1.5],!0),r=1.14,o=.66,a=e.accent,l=new Nh(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],f=72,d=[[-o/2,0],[-o/2,.035],[o/2,.035],[o/2,0]];for(let p=0;p<f;p++){l.at_(p/f*l.len,c);let g=Math.cos(c.a),_=Math.sin(c.a);h.push(d.map(([M,y])=>[M,c.y+g*y,c.z+_*y]))}let m=We(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,tt.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,tt.chassis,{seg:14}),n.box(1.7,.26,.4,tt.chassis,[0,.82,-2],null,{b:.05}),Vh(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let u=[];n.sym(()=>{n.add(m,tt.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,tt.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(_,M,y,w)=>{let b=s.bone("tw",null,[p*r,M,_]);b.within([0,0,0],[0,p>0?0:Fe,0],()=>{if(w){b.add(Ee([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),tt.black),b.add(Ee([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let x=0;x<10;x++){let S=x/10*Fe*2,E=y*.74;b.box(.06,y*.24,y*.2,tt.gloss,[.165,E*Math.cos(S),E*Math.sin(S)],[S,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let x=0;x<8;x++){let S=x/8*Fe*2;b.cyl(.022,.05,tt.steel,[.3,y*.19*Math.cos(S),y*.19*Math.sin(S)],null,6)}}else{b.add(Ee([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),tt.black),b.add(Ee([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),tt.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let x=0;x<5;x++){let S=x/5*Fe*2;b.box(.02,y*.2,y*.16,tt.steel,[.265,y*.66*Math.cos(S),y*.66*Math.sin(S)],[S,0,0])}}}),u.push({o:b.obj,R:y,x:p*r,z:_})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let _ of[-.95,-1.5,-2.05])g(_,.33,.235,!1)}let v=(p,g,_,M,y)=>$e(g,_,M,y,.03,p,"xy",2);i.add(We([v(-1.75,.5,1.4,2.32,.1),v(-2.7,.5,1.36,2.2,.11),v(-3.6,.46,1.28,2,.12),v(-4.05,.41,1.2,1.82,.13),v(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),i.add(We([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),tt.gloss),i.box(.8,.66,2.3,tt.black,[0,1.16,-3],null,{b:.06}),i.add(We([$e(.34,.84,1.5,.1,.06,-4.27,"xy",2),$e(.39,.82,1.56,.1,.06,-4.1,"xy",2),$e(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),tt.black);for(let p=0;p<5;p++)i.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);i.sym(()=>{i.add(fi([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),a,[.498,0,0],[0,-.03,0]),Gh(i,.487,1.62,-2.2,-3.4,7,.3),i.box(.24,.07,.06,tt.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),i.box(.14,.06,.05,tt.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),i.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Oh(i,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Bh(i,e.body,tt.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),i.sym(()=>i.box(.13,.05,1.7,a,[.74,3.31,-.75],[0,0,-.1],{b:.02})),i.box(.9,.08,.7,tt.black,[0,3.34,-.5],null,{b:.03}),i.box(1.7,.07,.16,tt.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])Zi(i,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])Zi(i,p,3.12,-1.68,-1);return Na(i,.7,3.33,.02),Hh(i,e,.86,2.95,-1.5,.52),Af(i,.68,-1.98,1.7,3.35,.075),i.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,tt.black,{seg:12}),i.sym(()=>{i.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),i.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),i.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),i.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),i.box(.5,.02,1.2,tt.black,[r,1.96,-.2]),Rf(i,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)i.box(.42,.035,.2,tt.iron,[r+.1,1+p*.28,-1.72+p*.06])}),i.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),i.box(.66,.18,.03,tt.black,[0,1.64,.4],[-.08,0,0]),{body:i,wheels:u,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:o}}}var _2={verdant:Og,bluebell:g2,goliath:x2,rustler:v2},Uh=new Ke,eo={},zh=(s,t,e)=>s<t?t:s>e?e:s,pi=s=>Number.isFinite(s)?s:0;function Cf(s){let t=new js("tractor-"+s.id),e=m2(s),n=(_2[s.id]??Og)(t,s,e);t.build();let i=null,r=null;if(n.track){let{path:C,bw:F}=n.track,P=Math.round(C.len/.17),k=new js("lug"),A=k.bone("b");for(let B of[1,-1])A.box(F*.52,.055,.062,tt.tread,[B*F*.235,.03,B>0?0:.03],[0,B*.32,0],{b:.012});A.box(.07,.09,.07,tt.tread,[0,-.07,0],null,{b:.015}),k.build();let D=k.meshes[0].geometry;D.deleteAttribute("skinIndex"),D.deleteAttribute("skinWeight"),r=Lh(t.lamps),i=new _n(D,r,P*2),i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.instanceMatrix.setUsage(hi),t.group.add(i),t.tris+=D.index.count/3*P*2,n.lugN=P,k.material.dispose()}let o=n.body.obj.position.clone(),a=n.bodyR?.obj.position.clone(),l=n.wheels.map((C,F)=>F*.7),c=[0,0],h=Math.max(...n.wheels.map(C=>Math.abs(C.x))),f=NaN,d=0,m=0,u=0,v=0,p=0,g=0,_=0,M=0,y=0,w=0,b=0,x=0,S=new X(...n.exhaust);function E(){let{path:C,x:F}=n.track,P=n.lugN,k=C.len/P;for(let A=0;A<2;A++)for(let D=0;D<P;D++){C.at_(D*k+c[A],eo);let B=.035;Uh.position.set(A?-F:F,eo.y+Math.cos(eo.a)*B,eo.z+Math.sin(eo.a)*B),Uh.rotation.set(eo.a,0,0),Uh.updateMatrix(),i.setMatrixAt(A*P+D,Uh.matrix)}i.instanceMatrix.needsUpdate=!0}let T={group:t.group,rig:t,drawCalls:t.meshes.length+(i?1:0),tris:t.tris,exhaustPoint(C){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,R.copy(S).sub(I),C),C.applyMatrix4(t.group.matrixWorld)},jolt(C,F=0,P=0){_-=C,y+=F,b-=P},update(C,F){let P=pi(C.x),k=pi(C.z),A=pi(C.yaw),D=pi(C.v),B=pi(C.rpm),W=pi(C.load);u+=F;let V=0,O=0;f===f&&(V=-(Math.sin(A)*(P-f)+Math.cos(A)*(k-d)),O=Math.atan2(Math.sin(A-m),Math.cos(A-m)),Math.hypot(P-f,k-d)>15&&(V=O=0)),f=P,d=k,m=A;let H=1/(1-zh(pi(C.slip),0,.5)*.8),z=pi(C.steer),Y=pi(C.artic);for(let Lt=0;Lt<n.wheels.length;Lt++){let Ft=n.wheels[Lt],Bt=V+O*Ft.x;Ft.k&&(Bt/=Math.max(.6,Math.cos(z))),l[Lt]=(l[Lt]-Bt*H/Ft.R)%(Fe*2),Ft.o.rotation.x=l[Lt]}if(i&&(c[0]-=(V+O*n.track.x)*H,c[1]-=(V-O*n.track.x)*H,E()),Math.abs(z)>1e-4){let Lt=s.wheelbase/Math.tan(z);for(let Ft of n.wheels)Ft.k&&(Ft.k.rotation.y=-Math.atan(s.wheelbase/(Lt-Ft.x)))}else for(let Lt of n.wheels)Lt.k&&(Lt.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-Y,t.updateRams());let it=.25+B*.75,j=1+W*.8,rt=-.012*W,mt=Math.min(F,.033);_+=((rt-g)*160-_*12)*mt,g+=_*mt,g=Math.max(-.1,g),y+=(-130*M-9*y)*mt,M+=y*mt,b+=(-110*w-7*b)*mt,w+=b*mt;let Mt=Math.sin(u*71.3)*.0011*j*it,st=Math.sin(u*83.1+1)*.0016*j*it+g,lt=Math.sin(u*59.7+2)*.0013*j*it,Et=zh(pi(C.pitch)+M,-.2,.2),yt=-zh(pi(C.roll),-.2,.2)+w;if(n.body.obj.position.set(o.x+Mt,o.y+st,o.z),n.body.obj.rotation.set(Et,0,yt+lt),n.bodyR&&(n.bodyR.obj.position.set(a.x,a.y+st*.6,a.z),n.bodyR.obj.rotation.set(Et*.5,0,yt*.8+lt*.5)),F>0){let Lt=(D-p)/Math.max(F,.001);p=D;let Ft=C.brake>.05||Math.abs(D)>.3&&Lt*Math.sign(D)<-2.2?1:0;v+=(Ft-v)*Math.min(1,F*14),x+=(zh(W*2,0,1)-x)*Math.min(1,F*3)}let zt=u*1.5%1;t.lamps.set(.12+v*2.6,.25+x*.9,.25+2.4*Math.max(0,1-Math.abs(zt-.2)*9)+1.6*Math.max(0,1-Math.abs(zt-.42)*10),.7)},dispose(){i&&(i.geometry.dispose(),r.dispose(),i.dispose()),t.dispose()}},R=new X,I=new X;{let C=n.body.obj;for(;C!==t.group;)I.add(C.position),C=C.parent}return T.update({rpm:.2},0),f=NaN,T}var Fn=Math.PI,Hg={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},Xh=s=>({body:Qs(s.color,.34,0,.2),dark:de(s.dark,.42,.05,.5),hi:Qs(s.color,.28,0,.12)}),Lf=(s,t)=>{let e=s.pre;s.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(),s.pre=e},bs=s=>(s.pre=new Yt,s),Pf=new Map;function y2(s,t=.27,e=.05,n=.026){let i=`${s.toFixed(3)},${t},${e},${n}`;if(Pf.has(i))return Pf.get(i);let r=(l,c)=>[0,-c*s,l*t/.27],o=tr([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),a=ys(o,La(n,e),{up:[1,0,0],crease:.8});return Pf.set(i,a),a}function b2(s,t,e,n,i,r,o={}){s.add(y2(i,o.back,o.w),tt.tine,[t,e,n]),s.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),s.add(vs(o.share??.1,.022,.2,{b:.006}),tt.worn,[t,e-i+.035,n-.055*((o.back??.27)/.27)],[.62,0,0]),o.spring&&s.add(Ee([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),tt.iron,[t,e-.01,n+.09])}function Vg(s,t,e,n,i,r,o,{t:a=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),f=(r+o)/2;s.box(h,a,a,t.body,[c,i,r],null,{b:.018}),s.box(h,a,a,t.body,[c,i,o],null,{b:.018}),s.box(h,a*.62,a*.62,t.dark,[c,i-.02,f],null,{b:.012});for(let d=0;d<=l;d++){let m=v=>e+(n-e)*(.03+.94*v/l),u=m(d);s.box(.09,a*.72,o-r,t.body,[u,i,f],null,{b:.014}),d<l&&s.bar([d%2?u:m(d+1),i+.005,r+.04],[d%2?m(d+1):u,i+.005,o-.04],[.07,.07],t.hi)}}function Df(s,t,e,n,i,{w:r=.46,low:o=.62,top:a=1.24,back:l=n+.55}={}){s.sym(()=>{s.add(fi([[e-.07,o-.1],[e+.09,o-.1],[e+.24,a-.05],[e+.2,a+.07],[e+.06,a+.07],[e-.05,o+.16]],.05),t.body,[r-.06,0,0]),s.cyl(.03,.2,tt.steel,[r,o,e],null,10),s.bar([r-.06,o+.04,e+.05],[r-.02,i,n],[.09,.12],t.body),s.bar([r-.1,a-.02,e+.14],[r-.02,i+.05,l],[.07,.09],t.body)}),s.box(r*2-.06,.1,.1,t.body,[0,a,e+.13],null,{b:.02}),s.box(r*2-.06,.1,.1,t.dark,[0,o+.02,e+.06],null,{b:.02}),s.box(.16,.16,.14,t.dark,[0,a+.02,e+.05],null,{b:.03}),s.cyl(.028,.2,tt.steel,[0,a+.03,e+.02],null,10)}var nr=(s,t,e,n,i,r)=>{for(let o of i){for(let a of r?[0]:[-.06,.06])s.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,o+a],null,{b:.02});r||s.cyl(.042,.24,tt.steel,[e,n,o],[0,Fn/2,0],10)}},qh=(s,t,e,n)=>{s.box(.22,.1,.05,tt.black,[t,e,n],null,{b:.015}),s.box(.09,.07,.02,tt.red,[t+.05,e,n+.028],null,{b:.006}),s.box(.08,.07,.02,tt.amberRef,[t-.055,e,n+.028],null,{b:.006})},Xg=(s,t,e,n)=>{s.box(.26,.26,.02,tt.white,[t,e,n],null,{b:.005});for(let i=-1;i<=1;i++)s.box(.055,i?.14:.3,.012,tt.redRef,[t+i*.075,e-i*.075,n+.01],[0,0,.785],{b:.003})},qg=(s,t,e,n)=>{s.box(.24,.12,.14,tt.hydr,[t,e,n],null,{b:.02});for(let i=0;i<4;i++)s.cyl(.018,.05,tt.steel,[t-.08+i*.053,e+.08,n],[0,0,Fn/2],6)};function Gg(s,t,e,n){let i=Xh(t),r=Object.fromEntries(t.sections.map(I=>[I.id,I])),o=-t.hitchToWork,a=n?.86:.8,l=a+.17,c=n?.17:.15,h=n?-.62:-.46,f=n?.66:.5,d=(h+f)/2,m=[h,d,f],u=a-.05+.1,v=[],p=[],g=t.furrow.spacing/2,_=Math.floor(t.width/g/2)*2,M=-(_-1)/2*g,y=(I,C,F)=>{for(let P=0;P<_;P++){let k=M+P*g;k<C||k>=F||b2(I,k,a-.05,m[[0,2,1,2][P%4]],u,i,{back:n?.3:.27,w:n?.06:.05,spring:P%2===0,share:n?.13:.1})}},w=de("#6f6c6a",.42,.85,.5),b=(I,C,F)=>{let P=F-C-.16,k=.21,A=(C+F)/2,D=bs(s.bone("roller",I,[A,.19,1.2],!0));for(let B of[-.5,-.17,.17,.5])D.add(Ee([[-.012,.03],[-.012,k],[.012,k],[.012,.03]],18,{closed:!0}),i.dark,[B*P,0,0]);for(let B=0;B<10;B++){let W=[];for(let V=0;V<=6;V++){let O=B/10*Fn*2+V/6*1.1;W.push([(V/6-.5)*P,Math.cos(O)*k,Math.sin(O)*k])}D.add(ys(W,La(.03,.03)),w)}D.cyl(.03,P+.1,tt.iron,[0,0,0],null,8),v.push({o:D.obj,R:k,x:A});for(let B of[-1,1])I.bar([A+B*(P/2+.05),.19,1.2],[A+B*(P/2+.05),a,f],[.03,.09],i.body);I.bar([C+.1,.5,1.02],[F-.1,.5,1.02],[.07,.07],i.body)},x=(I,C,F,P=.31)=>{let k=bs(s.bone("gauge",I,[C,P,F],!0)),A=F>0?F-.22:F+.22;Fh(k,P,.2,i.body),v.push({o:k.obj,R:P,x:C});for(let D of[-1,1])I.bar([C+D*.15,P,F],[C+D*.15,a-.02,A],[.03,.09],i.dark);I.bar([C-.17,a-.02,A],[C+.17,a-.02,A],[.09,.09],i.dark),I.bar([C,a-.02,A],[C,a-.02,F>0?f:h],[.09,.09],i.dark)},S=r.C.a,E=r.C.b;Vg(e,i,S+.14,E-.14,a,h,f,{t:c,rungs:8}),y(e,S,E),Df(e,i,o,h,a,{w:.46,top:n?1.34:1.24,back:f}),e.sym(()=>{nr(e,i,E,l,[h,f],!1),e.bar([E-.14,a,h],[E-.14,a,f],[.1,c],i.body)}),n&&(b(e,S,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,a+.04,h],[.36,1.34,o+.14],[.08,.08],i.body))),e.within([0,a+.02,f+.02],[.5,0,0],()=>{let I=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,I],[.085,.085],i.hi),qh(e,.24,.09,I+.03)}),e.bar([-.4,0,I],[.4,0,I],[.085,.085],i.hi)}),qg(e,0,a+.13,d);for(let I of[1,-1])x(e,I*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,a+.2,.02],[.6,a+.26,.06],[1.3,a+.12,.12],[1.7,a+.13,.1]],.016));for(let I of[1,-1])e.hose([[I*.04,a+.15,0],[I*.07,a+.17,-.36],[I*.08,1.36,o+.1],[.06+I*.05,1.2,o-.35]],.018,tt.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},R={};for(let I of n?["R","R2","L","L2"]:["R","L"]){let C=r[I],F=C.hinge>0?1:-1,P=C.parent?R[C.parent]:e,k=R[I]=s.bone(I,P,[C.hinge,l,0],!0),A=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),B=I.length===1,W=B?c:c*.9,V=n&&B?D-.14:D-.06,O=()=>{Vg(k,i,A+.14,V,a,h,f,{t:W,rungs:B?5:4});for(let j of[A+.14,V-.02])k.bar([j,a,h],[j,a,f],[.1,W],i.body);nr(k,i,A,l,[h,f],!0),k.add(fi([[-.1,a],[.1,a],[.06,l+.1],[-.06,l+.1]],.14),i.dark,[A+.42,0,d]),n&&B&&nr(k,i,D,l,[h,f],!1),(!n||!B)&&(k.box(.03,.12,.12,tt.amberRef,[D-.03,a,f-.2]),Xg(k,D-.24,a+.17,f+.09),k.box(.03,.4,.04,i.dark,[D-.24,a+.1,f+.06])),k.hose([[A-.12,a+.12,f-.14],[A+.05,l+.1,f-.14],[A+.35,a+.1,f-.14],[A+1.6,a+.08,f-.14]],.014)};F<0?Lf(k,O):O();let H=F>0?A:-D,z=F>0?D:-A;y(k,H,z),n&&b(k,H,z),(!n||!B)&&x(k,F*(D-.95),n?-1.1:-.96,.29);let Y=F*(A-(B?1.75:1.6)),it=C.parent?r[C.parent].hinge:0;P.box(.14,.14,.16,i.dark,[Y,a+.08,d],null,{b:.03}),s.ram(P,[Y-it,a+.1-(C.parent?l:0),d],k,[F*.42,.07,d],B?1.3:1.15,B?.062:.052),p.push({id:I,o:k.obj,k:T[I]*F})}return{wings:p,spins:v,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function M2(s,t,e){let n=Xh(t),i=.74,r=t.furrow.spacing,o=[],a=[],l=.31,c=l-.09,h=-.78,f=.8,d=.22,m=[-.98,.34,1],u=Ee([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),v=Ee([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=ys(tr([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),La(.026,.06),{up:[1,0,0]}),g=(x,S,E,T,R)=>{let I=(S+E)/2,C=E-S,F=Math.round(C/r),P=A=>(A-(F-1)/2)*(C/F),k=bs(s.bone("gang",x,[I,c,T],!0));k.obj.rotation.order="YXZ",k.obj.rotation.y=R*d;for(let A=0;A<F;A++)k.add(u,A%2?tt.worn:tt.steel,[P(A),0,0],null,[R,1,1]),A<F-1&&k.add(v,tt.iron,[P(A)+C/F/2,0,0]),k.box(.012,.05,.12,tt.iron,[P(A)-R*.04,.09,0],[A,0,0],{b:.003});k.cyl(.024,C*.98,tt.iron,[0,0,0],null,6);for(let A of[-1,1])k.cyl(.05,.05,tt.steel,[A*C*.485,0,0],null,6);o.push({o:k.obj,R:l,x:I}),x.within([I,0,T],[0,R*d,0],()=>{x.box(C*.98,.13,.13,n.body,[0,i-.06,0],null,{b:.018});for(let A of[-.36,.36])x.add(p,n.dark,[A*C,i-.09,0]),x.box(.09,.09,.11,tt.iron,[A*C,c,0],null,{b:.02});for(let A=0;A<F;A++)x.bar([P(A)+R*.09,i-.1,.09],[P(A)+R*.03,l+.02,.17],[.045,.012],n.dark)})},_=(x,S,E)=>{let T=(S+E)/2,R=E-S,I=Math.max(2,Math.round(R/.95));for(let C of[-.98,-.3,.34,1])x.box(R,.11,.11,n.body,[T,i+.06,C],null,{b:.016});for(let C=0;C<=I;C++)x.box(.1,.1,2.05,n.body,[S+R*(.03+.94*C/I),i+.04,.01],null,{b:.016})};_(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,f,-1),g(e,.04,2.12,f,1);let M=i+.2;e.sym(()=>{nr(e,n,2.2,M,m,!1),e.bar([1,i+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,i+.1,.34],[.07,.07],n.body),qh(e,1.5,i+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),qg(e,0,1.63,-.62);for(let x of["R","L"]){let S=t.sections.find(F=>F.id===x),E=S.hinge>0?1:-1,T=s.bone(x,e,[S.hinge,M,0],!0),R=E>0?2.24:-4.98,I=E>0?4.98:-2.24,C=()=>{_(T,2.34,4.94),nr(T,n,2.2,M,m,!0),T.add(fi([[-.1,i],[.1,i],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,tt.amberRef,[4.96,i+.05,.6]),Xg(T,4.7,i+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,i+.16,1.05])};E<0?Lf(T,C):C(),g(T,R,I,h,-E),g(T,R,I,f,E),s.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),a.push({id:x,o:T.obj,k:E})}let y=bs(s.bone("axle",e,[0,i,-.52],!0));y.cyl(.07,2.6,tt.chassis,[0,0,0],null,12),y.sym(()=>{for(let x of[.62,1.12])y.bar([x,0,0],[x,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,tt.iron,[.87,0,.8],null,8)});for(let x of[1,-1]){let S=s.bone("tw",y,[x*.87,0,.8]);Fh(S,.38,.32,n.hi),o.push({o:S.obj,R:.38,x:x*.87,road:!0})}let w=Math.hypot(t.hitchToWork-.98,.26),b=bs(s.bone("drawbar",e,[0,i,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-w+.42],[.13,.16],n.body),b.cyl(.05,.24,tt.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-w*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-w+.3],null,{b:.03}),b.add(Ee([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),tt.iron,[0,0,-w],[0,0,Fn/2]),b.bar([.2,-.36,-w+.75],[.2,.34,-w+.75],.04,tt.iron),b.box(.18,.02,.18,tt.iron,[.2,-.36,-w+.75]),b.box(.3,.2,.36,tt.plastic,[0,.17,-w+1],null,{b:.04});for(let x of[1,-1])b.hose([[x*.05,.1,-w+1],[x*.05,.42,-w+.5],[x*.05,.55,-w],[.1+x*.05,.6,-w-.45]],.018);return{wings:a,spins:o,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:i,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,i,-.98],pin:.48}}function w2(){let e=(a,l,c)=>[.05+.5*Math.pow(a,1.25)+l*(-.13+.46*a*a)+.1*l*l*a-c*.8,.02+l*(.62-.1*a)+.16*a*a*(1-l)-c*.15,-.02+1.02*a-l*.03*(1-a)+.1*l*a+c*.4],n=[],i=[],r=(a,l,c)=>a*13*8+l*8+c;for(let a of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,a*.022));let o=(a,l,c,h)=>i.push(a,l,c,a,c,h);for(let a=0;a<12;a++)for(let l=0;l<7;l++)o(r(0,a,l),r(0,a,l+1),r(0,a+1,l+1),r(0,a+1,l)),o(r(1,a,l),r(1,a+1,l),r(1,a+1,l+1),r(1,a,l+1));for(let a=0;a<12;a++)o(r(0,a,0),r(0,a+1,0),r(1,a+1,0),r(1,a,0)),o(r(0,a,7),r(1,a,7),r(1,a+1,7),r(0,a+1,7));for(let a=0;a<7;a++)o(r(0,0,a),r(1,0,a),r(1,0,a+1),r(0,0,a+1)),o(r(0,12,a),r(0,12,a+1),r(1,12,a+1),r(1,12,a));return Ia(n,i,.7)}function S2(s,t,e){let n=Xh(t),i=-t.hitchToWork,r=1,o=.2,a=[],l=w2();Df(e,n,i,i+.5,r,{w:.42,top:1.3,back:i+.6}),e.box(.56,.5,.34,n.dark,[0,r,i+.52],null,{b:.06}),e.cyl(.17,.36,tt.iron,[0,r,i+.78],[0,Fn/2,0],18);let c=bs(s.bone("roll",e,[0,r,0],!0));c.bar([0,0,i+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,i+.96],[0,Fn/2,0],18);let h=_=>[1.6-.8*_,-1.42+.74*_],[f,d]=h(-.45),[m,u]=h(4.5);c.bar([f,0,d],[m,0,u],[.2,.2],n.body),c.bar([.02,0,i+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let v=()=>{for(let _=0;_<5;_++){let[M,y]=h(_),w=-r-o,b=r+o;c.within([M-.36,w,y-.42],null,()=>{c.add(l,tt.worn),c.box(.07,.09,.42,tt.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,tt.steel,[-.02,.1,.46],null,{b:.01}),c.add(ys(tr([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),La(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,w+.36,y-.86],null,()=>c.add(l,tt.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,w+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};v(),c.mirrorY(v);let p=s.bone("pend",c,[m+.1,0,u-.05]);p.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=s.bone("dw",p,[.18,-r+.36,.42]);Fh(g,.36,.24,n.hi),a.push({o:g.obj,R:.36,x:0}),qh(c,m,0,u+.14);for(let _ of[1,-1])s.ram(e,[_*.3,r+.42,i+.66],c,[-_*.13,.02,i+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[_*.3,r+.34,i+.58],null,{b:.02}),e.hose([[_*.1,r+.4,i+.6],[_*.09,1.52,i+.2],[.08+_*.06,1.25,i-.4]],.018);return{wings:[],spins:a,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function E2(s,t,e){let n=Xh(t),i=-t.hitchToWork,r=[],o=[],a=[],l=.42,c=.25,h=.72,f=l+.3,d=(u,v,p)=>{let g=p-v-.06,_=bs(s.bone("packer",u,[(v+p)/2,c-.02,h],!0)),M=Math.round(g/.115);_.cyl(c*.78,g,tt.iron,[0,0,0],null,22);let y=Ee([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),w=vs(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let x=(b-(M-1)/2)*g/M;_.add(y,tt.steel,[x,0,0]);for(let S=0;S<8;S++){let E=(S/8+b%4/32)*Fn*2;_.add(w,tt.worn,[x,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:_.obj,R:c,x:(v+p)/2})},m=(u,v,p)=>{let g=(v+p)/2,_=p-v,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];u.add(We([M(v+.02),M(p-.02)],{crease:.3}),n.body),u.box(_-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)u.box(.05,.14,.42,n.dark,[v+.08+(_-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(_/.25);for(let b=0;b<y;b++)u.cyl(.05,.03,tt.iron,[v+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Fn/2],8);for(let b of[v+.03,p-.03])u.add(fi([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),u.add(fi([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);u.box(_-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[v+.2,p-.2])u.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);u.box(_-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let w=Math.round(_/.12);for(let b=0;b<w;b++)u.box(.055,.17,.016,n.dark,[v+.08+b*(_-.16)/(w-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let x=bs(s.bone("rotor",u,[v+_*(b+.5)/y,l-.1,0],!0));x.box(.2,.05,.07,tt.iron,[0,0,0],null,{b:.012});for(let S of[-1,1])x.box(.07,.38,.018,tt.worn,[S*.085,-.2,0],null,{b:.005});o.push({o:x.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),d(e,-1.5,1.5),Df(e,n,i,-.12,f,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,tt.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,tt.iron,[0,l+.42,-.32],[0,Fn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,tt.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),nr(e,n,1.5,f,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),qh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,i+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let u of["R","L"]){let v=t.sections.find(w=>w.id===u),p=v.hinge>0?1:-1,g=s.bone(u,e,[v.hinge,f,0],!0),_=p>0?1.5:-3,M=p>0?3:-1.5;m(g,_,M),d(g,_,M);let y=()=>{nr(g,n,1.5,f,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,tt.amberRef,[2.99,l+.05,.2])};p<0?Lf(g,y):y(),s.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[p*.62,l+.4,.17],null,{b:.02}),a.push({id:u,o:g.obj,k:p})}return{wings:a,spins:r,rotors:o,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var Wg={talon16:(s,t,e)=>Gg(s,t,e,!1),leviathan24:(s,t,e)=>Gg(s,t,e,!0),ripsaw10:M2,heritage5:S2,featherbed6:E2},T2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},If=()=>new X,Wh=(s,t,e)=>s<t?t:s>e?e:s,ti=(s,t=0)=>Number.isFinite(s)?s:t;function kf(s,t){let e=new js("implement-"+s.id),n=e.bone("frame"),i=(Wg[s.id]??Wg[T2[s.kind]])(e,s,n),r=Hg[t?.id]??Hg.verdant,o=t?.rearAxleToHitch??1.25,a=i.trailed?null:{r:e.link("low",[.06,.1],tt.iron,.05),l:e.link("low",[.06,.1],tt.iron,.05),t:e.link("top",.032,tt.steel,.045),tb:e.link("topb",.048,tt.redRef,0),rr:e.link("rod",.024,tt.steel,.03),rl:e.link("rod",.024,tt.steel,.03)},l=i.pto?e.link("pto",.06,tt.black,0):null;e.build();let c=If(),h=If(),f=If(),d={x:0,z:0,c:1,s:0},m=new X(0,0,-1),u=e.lamps,v=i.spins.map((A,D)=>D*.9);u.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],_=NaN,M=0,y=0,w=0,b=NaN,x=0,S=0,E=0,T=0,R=0,I=0,C=(A,D,B)=>{let W=A[0]*D,V=A[2];return B.set(d.x+W*d.c+V*d.s,A[1],d.z-W*d.s+V*d.c)},F=(A,D,B)=>e.toGroup(n.obj,B.set(A[0]*D,A[1],-s.hitchToWork+A[2]),B),P={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,jolt(A,D=0){I-=A,x-=D},update(A,D,B){w+=B;let W=Math.min(B,.033),V=ti(A.x),O=ti(A.z),H=ti(A.yaw),z=ti(D?.v),Y=Wh(ti(A.lower),0,1),it=1-Y,j=0,rt=0;_===_&&(j=-(Math.sin(H)*(V-_)+Math.cos(H)*(O-M)),rt=Math.atan2(Math.sin(H-y),Math.cos(H-y)),Math.hypot(V-_,O-M)>15&&(j=rt=0)),_=V,M=O,y=H;let mt=ti(D?.x)-V,Mt=ti(D?.z)-O,st=Math.cos(H),lt=Math.sin(H),Et=ti(D?.yaw)-H,yt=-(s.hitchToWork+o);d.x=mt*st-Mt*lt,d.z=mt*lt+Mt*st,d.c=Math.cos(Et),d.s=Math.sin(Et),(!D||Math.hypot(d.x,d.z)>s.hitchToWork+o+1)&&(d.x=0,d.z=yt,d.c=1,d.s=0);let zt=0;if(i.roll){let nt=Wh(ti(A.flip,1),0,1),ft=Fn*k(A.side===-1?-1:1,nt);zt=Math.sin(Math.abs(Math.sin(ft))*Fn/2)*i.flipLift,i.roll.rotation.z=ft,i.pend.rotation.z=-ft}let Lt=it*(.65+.35*it*(3-2*it))*i.lift+zt;b!==b||B===0?(b=Lt,x=0):(x+=((Lt-b)*900-x*34)*W,b+=x*W),I+=(-170*R-7*I)*W,R+=I*W;let Ft=A.working?Math.min(1,Math.abs(z)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(w*47)+Math.sin(w*29.3))*.004*Ft,n.obj.rotation.set(-it*i.tilt+Math.sin(w*37)*.0016*Ft,0,Math.sin(w*23.7)*.0012*Ft+R*(.25+.75*it));for(let nt of i.wings){let ft=A.wings?.[nt.id];ft&&(nt.o.rotation.z=nt.k*ti(ft.ref??ft.angle)+Math.sign(nt.k)*(ti(ft.flex)+Math.sin(w*33+nt.k)*.0018*Ft))}let Bt=Wh(1-it*2.2,0,1);for(let nt=0;nt<i.spins.length;nt++){let ft=i.spins[nt];v[nt]=(v[nt]-(j+rt*ft.x)*(ft.road?1:Bt)/ft.R)%(Fn*2),ft.o.rotation.x=v[nt]}if(i.rotors){T=(T+B*(3+15*Y)*(.3+ti(D?.rpm)*.9))%(Fn*2);for(let nt=0;nt<i.rotors.length;nt++)i.rotors[nt].o.rotation.y=T*i.rotors[nt].d+nt%2*Fn/2}if(i.trailed){let nt=n.obj.position.y;i.axle.rotation.x=Math.asin(Wh((i.axleY+nt-i.wheelR)/i.axleL,-1,1)),c.set(d.x+o*d.s,i.pin,d.z+o*d.c),f.set(i.dbAt[0],i.dbAt[1]+nt,i.dbAt[2]),i.drawbar.quaternion.setFromUnitVectors(m,c.sub(f).normalize())}else{for(let nt=-1;nt<=1;nt+=2)C(r.low,nt,c),F(i.low,nt,h),e.placeLink(nt>0?a.r:a.l,c,h),f.lerpVectors(c,h,.6),C(r.arm,nt,c),e.placeLink(nt>0?a.rr:a.rl,c,f);C(p,1,c),F(i.top,1,h),e.placeLink(a.t,c,h),f.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(a.tb,c,f),l&&(C(g,1,c),e.toGroup(n.obj,h.set(i.pto[0],i.pto[1],i.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),B>0){let nt=(z-S)/Math.max(B,.001);S=z;let ft=Math.abs(z)>.3&&nt*Math.sign(z)<-2.2?1:0;E+=(ft-E)*Math.min(1,B*14),u.x=.12+E*2.4}},dispose(){e.dispose()}};function k(A,D){let B=D*D*(3-2*D);return A>0?1-B:B}return P.update({wings:Object.fromEntries(s.sections.filter(A=>A.hinge!=null).map(A=>[A.id,{angle:A.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),_=NaN,P}var ir=12,A2=0,Fa=1,$h=2,R2=0,C2=1,Ff=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,P2=Ff+`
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
}`,I2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,L2=Ff+`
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
}`,D2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,k2=`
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
}`,N2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,F2=Ff+`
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
}`,U2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ua=class{constructor(t,e,n,i){this.cap=e,this.data=new Float32Array(e*ir),this.buf=new na(this.data,ir,1),this.buf.setUsage(hi);let r=this.geo=new Hn;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Cn(this.buf,4,0)),r.setAttribute("iB",new Cn(this.buf,4,4)),r.setAttribute("iC",new Cn(this.buf,4,8)),r.instanceCount=0,this.mesh=new me(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=i,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*ir+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,i,r,o,a,l,c,h,f,d){let m=this.data,u=this.head*ir;m[u]=t,m[u+1]=e,m[u+2]=n,m[u+3]=i,m[u+4]=r,m[u+5]=o,m[u+6]=a,m[u+7]=l,m[u+8]=c,m[u+9]=h,m[u+10]=f,m[u+11]=d,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,i+l>this.dieAt&&(this.dieAt=i+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*ir,this.r0.count=(Math.min(n,this.cap)-this.from)*ir,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*ir,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Nf={v:9,base:.14,gain:.32},z2=()=>{let s=new _e;return s.setAttribute("position",new ee([0,.02,-.42,0,.02,.36,-.62,.08,-.06,-1.25,0,.14,.62,.08,-.06,1.25,0,.14,-.13,0,.62,.13,0,.62],3)),s.setIndex([0,1,2,1,3,2,0,4,1,1,4,5,1,7,6]),s},O2=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n};function $g({scene:s,quality:t="high"}){let e=t!=="low",n=e?1:.45,i=Math.random,r={uTime:{value:0},uWind:{value:new Ut(2.6,1)},uSun:{value:new X(.25,.93,-.27)},uSunCol:{value:new qt(3,2.85,2.6)},uSky:{value:new qt(.75,.85,1)},uGnd:{value:new qt(.4,.3,.2)}},o=new Yo(.62,0);{let nt=o.attributes.position;for(let ft=0;ft<nt.count;ft++){let St=nt.getX(ft),vt=nt.getY(ft),_t=nt.getZ(ft);nt.setXYZ(ft,St*(1+vt*.25),vt*(1-St*.3),_t*(1+St*.35))}o.computeVertexNormals()}let a=new Si(1,1),l=z2(),c=new Ua(o,e?4096:1500,new ke({uniforms:r,vertexShader:P2,fragmentShader:I2}),1),h=new Ua(a,e?640:220,new ke({uniforms:r,vertexShader:L2,fragmentShader:D2,transparent:!0,depthWrite:!1}),6),f=new Ua(l,e?48:24,new ke({uniforms:r,vertexShader:F2,fragmentShader:U2,side:ve}),1),d={...r,uPose:{value:new ne(0,0,1,0)},uSeg:{value:new ne},uW:{value:8},uAmp:{value:0},uHeave:{value:0},uRoll:{value:0},uSp:{value:.6},uTurn:{value:0}},m=new Si(2,1,e?260:130,e?9:6);m.translate(0,.5,0);let u=new me(m,new ke({uniforms:d,vertexShader:k2,fragmentShader:N2,side:ve}));u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,u.name="fx-curl",s.add(c.mesh,h.mesh,f.mesh,u);let v=0,p=1/60,g=NaN,_=0,M=0,y=-9,w=0,b=0,x=0,S=0,E=0,T=0,R=0,I=null,C=null,F=0,P=null,k=0,A=0,D=0,B=-9,W=-9,V=0,O=0,H=0,z=0,Y=0,it=8,j=Array.from({length:6},()=>({kind:"",t:0,dur:0,x:0,z:0,carry:0,r:0,a0:0,e:null,poly:null,flocks:0,side:1,yaw:0}));function rt(){F++,s.traverse(nt=>{nt.isDirectionalLight&&(!I||nt.intensity>I.intensity)&&(I=nt),nt.isHemisphereLight&&(C=nt)})}let mt=(nt,ft,St,vt,_t,G,Dt=1,Ct=.35+i()*.4)=>{let Rt=i();c.add(nt,ft,St,v-i()*p,vt,_t,G,Ct,(.028+.075*Rt*Rt*Rt)*Dt,A2,i(),i())},Mt=(nt,ft,St,vt,_t,G,Dt,Ct,Rt=1)=>c.add(nt,ft,St,v-i()*p,vt,_t,G,Ct,(.07+i()*.09)*Rt,Dt,i(),i()),st=(nt,ft,St,vt,_t,G,Dt,Ct,Rt)=>h.add(nt,ft,St,v-i()*p,vt,_t,G,Dt,Ct,R2,i(),Rt),lt=(nt,ft,St,vt,_t)=>{let G=Math.atan2(vt,St)+(i()-.5)*1.3,Dt=6.5+i()*4.5;f.add(nt+(i()-.5)*5,.4,ft+(i()-.5)*5,v+_t+i()*.45,Math.cos(G)*Dt,6.5+i()*5,Math.sin(G)*Dt,4.2+i()*1.6,.62+i()*.16,0,i(),0)},Et=(nt,ft,St,vt,_t,G=0)=>{for(let Dt=0;Dt<_t;Dt++)lt(nt,ft,St,vt,G)},yt=(nt,ft,St,vt)=>{let _t=j[0];for(let G of j)if(G.t>=G.dur){_t=G;break}return _t.kind=nt,_t.t=0,_t.dur=vt,_t.x=ft,_t.z=St,_t.carry=0,_t.flocks=0,_t.e=_t.poly=null,_t},zt=(nt,ft,St,vt,_t)=>{let G=nt+i()*ft;return i()*Math.max(.001,Math.abs(St)+Math.abs(vt)*_t*.5)<=Math.max(0,St+vt*G)?G:nt+i()*ft},Lt=(nt,ft)=>{if(!P)return!0;let St=P.matrixWorldInverse.elements,vt=P.projectionMatrix.elements,_t=-(St[2]*nt+St[10]*ft+St[14]);return _t>5&&Math.abs(vt[0]*(St[0]*nt+St[8]*ft+St[12])-vt[8]*_t)<_t*1.05&&Math.abs(vt[5]*(St[1]*nt+St[9]*ft+St[13])-vt[9]*_t)<_t*1.05};function Ft(nt,ft){let St=nt.t/nt.dur;if(nt.t+=ft,nt.kind==="ring"){nt.carry+=ft*420*n;let vt=Math.min(nt.carry|0,60);for(nt.carry-=nt.carry|0;vt-- >0;){let _t=nt.a0+(i()<.5?-1:1)*Math.PI*Math.min(1,St*1.35)*Math.sqrt(i()),G=nt.r+.1+i()*.9,Dt=Math.cos(_t),Ct=Math.sin(_t),Rt=1.6+i()*1.4;Mt(nt.x+Dt*G,.25,nt.z+Ct*G,Dt*.9-Ct*Rt,3.2+i()*3.6,Ct*.9+Dt*Rt,i()<.7?$h:Fa,1.5+i()*1.1,1.4)}}else if(nt.kind==="edges"){nt.carry+=ft*380*n;let vt=Math.min(nt.carry|0,60);for(nt.carry-=nt.carry|0;vt-- >0;){let _t=nt.e[i()<.5?0:1],G=9*Math.min(1,.12+St*1.2)*Math.sqrt(i());Mt(nt.x+_t[0]*G+(i()-.5)*.5,.2,nt.z+_t[1]*G+(i()-.5)*.5,_t[0]*1.2+(i()-.5)*.7,3+i()*3.4,_t[1]*1.2+(i()-.5)*.7,i()<.7?$h:Fa,1.4+i()*1,1.4)}}else if(nt.kind==="tip"){nt.carry+=ft*170*n;let vt=Math.min(nt.carry|0,40);nt.carry-=nt.carry|0;let _t=Math.cos(H),G=Math.sin(H);for(;vt-- >0;){let Dt=nt.side*(it/2-i()*1.6),Ct=nt.side*(.6+i()*1.6);Mt(V+_t*Dt,.4,O-G*Dt,_t*Ct-G*z*.35,2.8+i()*3.2,-G*Ct-_t*z*.35,i()<.6?$h:Fa,1.2+i()*.8,1.3)}}else{let vt=4+62*St;nt.carry+=ft*950*Math.max(.36,n*n)*(.45+St);let _t=Math.min(nt.carry|0,200);for(nt.carry-=nt.carry|0;_t-- >0;){let G=!1,Dt=0,Ct=0,Rt=0;for(let gt=0;gt<7&&!G;gt++){Dt=i()*6.283;let Ot=i()<.8?vt*(.86+.14*i()):vt*Math.sqrt(i());Ct=nt.x+Math.cos(Dt)*Ot,Rt=nt.z+Math.sin(Dt)*Ot,G=Lt(Ct,Rt)&&(!nt.poly||O2(nt.poly,Ct,Rt))}G&&(Mt(Ct,.2,Rt,Math.cos(Dt)*2.4+.8,3+i()*4.2,Math.sin(Dt)*2.4+.4,i()<.35?$h:Fa,1.6+i()*1.4,1.25),i()<.045&&st(Ct,.5,Rt,Math.cos(Dt)*5,.8,Math.sin(Dt)*5,1.1+i()*.8,2.2+i()*1.6,.3))}for(;nt.flocks<4&&St>nt.flocks*.2;){let G=P?.matrixWorld.elements,Dt=G&&Math.hypot(G[8],G[10])||1,Ct=G?-G[8]/Dt:0,Rt=G?-G[10]/Dt:-1,gt=(nt.flocks%2?1:-1)*(5+9*i()),Ot=22+9*nt.flocks,Pt=P?P.position.x:nt.x,kt=P?P.position.z:nt.z;Et(Pt+Ct*Ot-Rt*gt,kt+Rt*Ot+Ct*gt,Ct-Rt*gt*.05,Rt+Ct*gt*.05,e?10:6),nt.flocks++}}}let Bt={pose(nt,ft,St,vt,_t,G){V=nt,O=ft,H=St,z=vt,Y=_t,it=G.def.width,d.uPose.value.set(nt,ft,Math.cos(St),Math.sin(St)),d.uW.value=it/2,d.uSp.value=Math.max(.4,G.def.furrow.spacing);let Dt=G.flatSegments(),Ct=d.uSeg.value;Dt.length?Ct.set(Dt[0].a,Dt[0].b,Dt.length>1?Dt[1].a:9e3,Dt.length>1?Dt[1].b:9001):Ct.set(9e3,9001,9e3,9001),A=G.working?(Nf.base+Nf.gain*Math.min(1.25,Math.abs(vt)/Nf.v))*(.8+.4*Math.min(1,_t))*(.62+2.6*G.def.furrow.depth):0;let Rt=v-W;if(Rt<.75){let gt=1-Rt/.75;E+=p*it*85*n*gt;let Ot=Math.min(E|0,130);E-=E|0;let Pt=Math.cos(St),kt=Math.sin(St),N=.7+Math.min(.6,Rt*1.3);for(;Ot-- >0;){let L=(i()-.5)*it,J=(i()-.4)*.8;mt(nt+Pt*L+kt*J,N*(.5+.5*i()),ft-kt*L+Pt*J,-kt*vt*.4+(i()-.5)*.7,i()*.9,-Pt*vt*.4+(i()-.5)*.7,2.3,.55+i()*.4),i()<.08&&st(nt+Pt*L,N*.6,ft-kt*L,-kt*vt*.5,-.1,-Pt*vt*.5,1+i()*.8,.8+i()*.6,.3)}}},emitSoil(nt,ft,St,vt,_t,G,Dt=.6){let Ct=-Math.sin(St),Rt=-Math.cos(St),gt=Math.cos(St),Ot=-Math.sin(St),Pt=g===g&&v-y<.25,kt=Pt?(nt-g)*Ct+(ft-_)*Rt:_t*p,N=Pt?Math.atan2(Math.sin(St-M),Math.cos(St-M)):0;Math.abs(kt)>8&&(kt=0,N=0),g=nt,_=ft,M=St,y=v;let L=G?G.length:0,J=Math.min(1.25,Math.abs(_t)/9),at=(.25+.75*J)*(.8+.4*Math.min(1,Y));if(kt<=0&&N===0)return;d.uRoll.value=(d.uRoll.value+kt*1.5)%512;let et=Math.max(-.9,Math.min(.9,N*vt*.5/Math.max(.02,Math.abs(kt))));D+=(et-D)*Math.min(1,p*7);for(let q=0;q<(L||1);q++){let Z=L?G[q].a:-vt/2,K=L?G[q].b:vt/2,ot=K-Z,wt=(Z+K)/2,$=Math.max(0,kt+N*wt)*ot;w+=$*9*n*at,b+=$*.62*n*at*(.35+.65*Dt),x+=$*1.7*n*Dt*at;let ct=Math.min(w|0,160*n+20);for(w=w>ct+1?0:w-ct;ct-- >0;){let Tt=zt(Z,ot,kt,N,vt),It=i()*.5-.1,Nt=i()*kt,Zt=(.9+i()*i()*2.8)*at,At=(i()-.5)*1.6*at,ce=_t*(.12+i()*.3);mt(nt+gt*Tt-Ct*(It+Nt),.06+i()*.12,ft+Ot*Tt-Rt*(It+Nt),Ct*ce+gt*At,Zt,Rt*ce+Ot*At)}ct=Math.min(b|0,14),b=b>ct+1?0:b-ct;let bt=(r.uWind.value.x*gt+r.uWind.value.y*Ot)/2.8;for(;ct-- >0;){let Tt=i()*(i()<Math.abs(bt)?.4*i():1),It=bt>0?K-Tt*ot:Z+Tt*ot,Nt=.6+i()*1+i()*kt,Zt=_t*.12;st(nt+gt*It-Ct*Nt,.15+i()*.2,ft+Ot*It-Rt*Nt,Ct*Zt+(i()-.5)*.6,.35+i()*.5*at,Rt*Zt+(i()-.5)*.6,1.3+i()*1.5,.9+i()*1.1,(.05+i()*.06)*at*(1-.5*Math.min(1,Math.abs(D))))}for(ct=Math.min(x|0,60),x=x>ct+1?0:x-ct;ct-- >0;){let Tt=zt(Z,ot,kt,N,vt),It=-.5+i()*.5,Nt=_t*(.1+i()*.25);Mt(nt+gt*Tt-Ct*It,.25+i()*.4,ft+Ot*Tt-Rt*It,Ct*Nt+(i()-.5)*1.6,.8+i()*2*at,Rt*Nt+(i()-.5)*1.6,Fa,.5+i()*.6,.85)}}let xt=Math.abs(D)-.22;if(xt>0&&L){let q=D>0?1:-1,Z=q>0?G[L-1].b:G[0].a;T+=p*420*n*Math.min(1,xt*1.8)*at;let K=Math.min(T|0,40);for(T-=T|0;K-- >0;){let ot=Z-q*i()*i()*2.6,wt=q*(1.2+i()*2.8)*at,$=_t*(.1+i()*.3),ct=i()*.4;mt(nt+gt*ot-Ct*ct,.1,ft+Ot*ot-Rt*ct,Ct*$+gt*wt,(2+i()*3)*at,Rt*$+Ot*wt,2.1,.5+i()*.5),i()<.11&&st(nt+gt*Z-Ct*.5,.2,ft+Ot*Z-Rt*.5,Ct*$+gt*wt*.8,.5+i()*.5,Rt*$+Ot*wt*.8,1.2+i()*1.2,.9+i()*.8,.24+i()*.12)}}},emitExhaust(nt,ft,St,vt=0,_t=1){let G=Math.max(0,vt-R);R+=(vt-R)*Math.min(1,p*2.2);let Dt=Math.min(1,vt*.5*_t+G+.95*Math.exp((B-v)*3.6));S+=p*(6+30*Dt)*(e?1:.6);let Ct=Math.min(S|0,4);for(S-=S|0;Ct-- >0;)h.add(nt+(i()-.5)*.05,ft,St+(i()-.5)*.05,v-i()*p,(i()-.5)*.35,1.2+2.6*Dt+i()*.5,(i()-.5)*.35,.5+.5*i()+.5*Dt,.17+.13*Dt,C2,i(),.035+.27*Dt*Dt)},burst(nt,ft,St,vt){let _t=vt?.yaw??0,G=Math.cos(_t),Dt=-Math.sin(_t),Ct=-Math.sin(_t),Rt=-Math.cos(_t);if(nt==="drop"){B=v;let gt=vt&&vt.width,Ot=gt?vt.width:5,Pt=Math.round((40+Ot*26)*n),kt=Math.round((6+Ot*3.6)*n);for(let N=0;N<Pt;N++){let L=(i()-.5)*Ot,J=i()<.62?-1:1,at=J*(.6+i()*2.2);mt(ft+G*L,.1,St+Dt*L,Ct*(at+z*.4)+G*(i()-.5)*1.4,2.2+i()*3.6,Rt*(at+z*.4)+Dt*(i()-.5)*1.4,1.7,.6+i()*.5)}for(let N=0;N<kt;N++){let L=(i()-.5)*Ot*1.04,J=N&1?-1:1,at=J*(1.6+i()*2.2);st(ft+G*L+Ct*J*.4,.18,St+Dt*L+Rt*J*.4,Ct*(at+z*.3),.3+i()*.5,Rt*(at+z*.3),1+i()*1.1,1.1+i()*1,.42+i()*.22)}}else if(nt==="lift")W=v;else if(nt==="shake"){let gt=vt.b-vt.a,Ot=Math.round(gt*30*n),Pt=Math.round(gt*4.5*n)+2;for(let kt=0;kt<Ot;kt++){let N=vt.a+i()*gt,L=(i()-.5)*.9;mt(ft+G*N+Ct*L,.7+i()*.9,St+Dt*N+Rt*L,(i()-.5)*1.2,i()*1.1-.4,(i()-.5)*1.2,1.3,.55+i()*.4)}for(let kt=0;kt<Pt;kt++){let N=vt.a+i()*gt,L=(i()-.5)*1.2;st(ft+G*N+Ct*L,.5+i()*.6,St+Dt*N+Rt*L,(i()-.5)*1.6,-.25+i()*.3,(i()-.5)*1.6,.9+i()*.9,.9+i()*.8,.42+i()*.2)}}else if(nt==="perfect"){let gt=vt?.tipX??ft,Ot=vt?.tipZ??St,Pt=vt?.side??1;if(vt?.radius){let N=yt("ring",ft,St,.9);N.r=vt.radius,N.a0=Math.atan2(Ot-St,gt-ft)}else vt?.edges&&(yt("edges",ft,St,.8).e=vt.edges);let kt=yt("tip",ft,St,.55);kt.side=Pt,Et(gt+Ct*9+G*Pt*4,Ot+Rt*9+Dt*Pt*4,Ct+G*Pt*.8,Rt+Dt*Pt*.8,e?9:6)}else nt==="complete"&&(yt("field",ft,St,1.7).poly=vt?.polygon??null)},update(nt,ft){P=ft,nt=Math.min(nt,.5),v+=nt,nt>0&&(p=Math.min(nt,.1)),v>2e3&&Bt.reset(),!I&&F<20&&rt(),I&&(r.uSun.value.copy(I.position).sub(I.target.position).normalize(),r.uSunCol.value.copy(I.color).multiplyScalar(I.intensity)),C&&(r.uSky.value.copy(C.color).multiplyScalar(C.intensity),r.uGnd.value.copy(C.groundColor).multiplyScalar(C.intensity));for(let vt of j)vt.t<vt.dur&&Ft(vt,nt);k+=(A-k)*Math.min(1,nt*(A>k?9:14)),A||(D*=Math.exp(-nt*6));let St=v-B;d.uAmp.value=k,d.uTurn.value=D,d.uHeave.value=St<1.4?1*Math.min(1,St/.07+.25)*Math.exp(-Math.max(0,St-.07)*4.2):0,u.visible=k>.012||d.uHeave.value>.02,r.uTime.value=v,c.flush(v),h.flush(v),f.flush(v)},reset(){v=0,g=NaN,y=B=W=-9,k=A=D=0,w=b=x=S=E=T=R=0;for(let nt of j)nt.t=nt.dur=0;c.clear(),h.clear(),f.clear()},stats(){return{solids:c.high,soft:h.high,birds:f.high,drawCalls:4}},dispose(){c.dispose(),h.dispose(),f.dispose(),m.dispose(),u.material.dispose(),u.removeFromParent(),o.dispose(),a.dispose(),l.dispose()}};return Bt}var B2={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Xn=B2,Yh=$d,no=420,H2=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,V2=`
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
}`,io=(s,t,e,n,i)=>s+(t-s)*(1-Math.exp(-e/(t>s?n:i))),Ki=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function Yg({scene:s,quality:t="high"}){let e=new Float32Array(no*12),n=new Float32Array(no*8),i=new Float32Array(no*12),r=new Uint16Array(no*6);for(let Y=0;Y<no;Y++)r.set([Y*4,Y*4+1,Y*4+2,Y*4+2,Y*4+1,Y*4+3],Y*6);let o=new _e,a=new qe(e,3),l=new qe(n,2),c=new qe(i,3);for(let Y of[a,l,c])Y.setUsage(hi);o.setAttribute("position",a),o.setAttribute("aUv",l),o.setAttribute("aP",c),o.setIndex(new qe(r,1));let h=new ke({vertexShader:H2,fragmentShader:V2,transparent:!0,depthWrite:!1,side:ve,uniforms:{uAlpha:{value:0},uLift:{value:Xn.lift},uDash:{value:Xn.dash},uDuty:{value:Xn.duty}}}),f=new me(o,h);f.frustumCulled=!1,f.renderOrder=12,f.visible=!1,f.name="guide";let d={x:0,y:18,z:0,on:!1};f.onBeforeRender=(Y,it,j)=>{let rt=j.matrixWorld.elements;d.x=rt[12],d.y=rt[13],d.z=rt[14],d.on=!0},s.add(f);let m=Fm(t==="low"?48:64),u=jd(),v=jd(),p=Gm(),g=72,_=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),w=new Float32Array(g),b=new Float32Array(g),x=0,S=0,E=0,T=0,R=0,I=0,C=0,F=0,P=!1,k=!1,A={analog:!1,cap:1,hold:1/0,wait:0},D=(Y,it,j,rt)=>(A.analog=Y,A.cap=it,A.hold=j,A.wait=rt,A),B={x:0,z:0,tx:0,tz:1,on:!1},W={x:0,z:0,r:0,a0:0,on:!1},V=.06;function O(Y,it,j){for(let rt=0;rt+1<Y&&x<no;rt++){if(w[rt]<=.004&&w[rt+1]<=.004)continue;let mt=x*12,Mt=x*8;for(let st=0;st<2;st++){let lt=rt+st,Et=lt>0?lt-1:lt,yt=lt+1<Y?lt+1:lt,zt=_[yt]-_[Et],Lt=M[yt]-M[Et],Ft=Math.hypot(zt,Lt)||1;zt/=Ft,Lt/=Ft;let Bt=y[lt]*.5,nt=mt+st*6,ft=Mt+st*4;if(d.on){let St=_[lt]-d.x,vt=M[lt]-d.z,_t=St*St+vt*vt,G=_t+d.y*d.y,Dt=_t>1e-6?(-Lt*St+zt*vt)**2/_t:0;Bt/=Math.max(.34,Math.sqrt(Dt*(d.y*d.y/G)+1-Dt))}e[nt]=_[lt]-Lt*Bt,e[nt+1]=V,e[nt+2]=M[lt]+zt*Bt,e[nt+3]=_[lt]+Lt*Bt,e[nt+4]=V,e[nt+5]=M[lt]-zt*Bt,n[ft]=-1,n[ft+1]=b[lt],n[ft+2]=1,n[ft+3]=b[lt],i[nt]=it,i[nt+1]=w[lt],i[nt+2]=j,i[nt+3]=it,i[nt+4]=w[lt],i[nt+5]=j}x++}}function H(Y,it,j){let rt=Y.edge,mt=Y.landX-rt.nx*j,Mt=Y.landZ-rt.nz*j;return it.inside(mt+Y.tx*5,Mt+Y.tz*5)?it.stateAt(mt+Y.tx*4,Mt+Y.tz*4)===1||it.stateAt(mt+Y.tx*11,Mt+Y.tz*11)===1:!1}function z({dt:Y,sim:it,visible:j,raised:rt=!1}){let mt=it.sim||it,Mt=mt.vehicle,st=mt.implement,lt=mt.assist,Et=lt.state,yt=mt._c,zt=mt.field,Lt=Math.min(.1,Math.max(Y,1/240)),Ft=Et.key,Bt=Et.turnIn,nt=Et.kind==="orbit"&&Et.strength>.5,ft=j&&lt.mode!=="off"&&st.unfolded&&(rt||st.targetLower===1)?Ki(.6,2,Mt.v):0;if(S=io(S,ft,Lt,.25,.18),S<.01&&ft===0){f.visible=!1,E=0,T=0,R=0,I=0,C=0,B.on=!1;return}if(Ft===0&&Bt===0&&Math.abs(Mt.steer)<.05&&!nt)if((F&3)===0){let et=st.def.width*.5;P=Qd(u,zt,Mt,st,1)&&H(u,zt,et),k=Qd(v,zt,Mt,st,-1,u.edge.valid?u.edge:null)&&H(v,zt,et)}else u.early-=Lt,v.early-=Lt,u.dist=u.early*Mt.v,v.dist=v.early*Mt.v;else P=!1,k=!1;F++;let vt=P!==k?P?u:v:null,_t=et=>et.early<Xn.cueFrom&&et.early>-.4,G=P&&_t(u)||k&&_t(v),Dt=et=>et.early<=Yh.cueLead&&et.early>-.15;Bt===1?qr(m,Mt,st,lt._tiDir,D(!1,lt._tiLam,Math.max(0,Vm(Mt,st,lt._tiDir,lt._tiLam,lt._tiYaw)),0)):Bt===2?qr(m,Mt,st,0,D(!1,1,0,0)):Ft!==0&&!nt?qr(m,Mt,st,Ft,D(!1,1,Yh.react,0)):vt&&_t(vt)?qr(m,Mt,st,vt.dir,D(!1,1,vt.hold,Math.max(0,vt.early))):qr(m,Mt,st,yt?yt.steer:0,D(yt?yt.analog:!0,yt?yt.cap:1,1/0,0));let Ct=Et.tracking&&Math.abs(Et.dev)<.35&&Ft===0&&Math.abs(Mt.steer)<.04||nt&&Math.abs(Et.dev)<.6,Rt=Ft!==0||Bt!==0||Math.abs(Mt.steer)>.05,gt=G||Rt&&!nt?Xn.alpha:Ct?Xn.calm:Xn.open;E=io(E,gt,Lt,.18,.45);let Ot=0,Pt=P&&_t(u)&&(!k||u.early<=v.early)?u:k&&_t(v)?v:null;Pt?(B.x=Pt.landX,B.z=Pt.landZ,B.tx=Pt.tx,B.tz=Pt.tz,B.on=!0,Dt(Pt)&&(Ot=1)):B.on&&(Bt!==0||Ft!==0&&T>.3)?Ot=1:B.on&&T<.03&&(B.on=!1),T=io(T,Ot,Lt,.05,.4),R=io(R,B.on&&(Pt||T>.03)?1:0,Lt,.2,.3);let kt=!nt&&Wm(p,zt,Mt,st)&&p.early<Xn.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;kt&&(W.x=p.x,W.z=p.z,W.r=p.r,W.a0=Math.atan2(st.z-p.z,st.x-p.x),W.on=!0),I=io(I,kt?1:0,Lt,.2,.35),C=io(C,kt&&Et.ring===p.pole?1:0,Lt,.06,.35),I<.02&&(W.on=!1),x=0;let N=-Math.sin(st.yaw),L=-Math.cos(st.yaw),J=m.n,at=m.s[J-1]||1;for(let et=0;et<2&&E>.01;et++){let xt=et?m.rx:m.lx,q=et?m.rz:m.lz,Z=0,K=0;for(let ot=0;ot<J&&Z<g;ot++){let wt=m.s[ot],$=ot?Math.hypot(xt[ot]-xt[ot-1],q[ot]-q[ot-1]):Yh.step;K+=ot?$:0;let ct=(xt[ot]-st.x)*N+(q[ot]-st.z)*L<-.05;_[Z]=xt[ot],M[Z]=q[ot],b[Z]=K,y[Z]=Xn.width+(Xn.widthFar-Xn.width)*(wt/at),w[Z]=ct?0:E*Ki(.6,2.2,wt)*(1-Ki(at*.6,at,wt))*Ki(.35,.8,$/Yh.step),Z++}O(Z,0,1)}for(let et=0;et<2;et++){let xt=et?v:u;if(!(et?k:P)||!_t(xt)||xt.dist<.3)continue;let q=S*Ki(Xn.cueFrom,Xn.cueFrom-.8,xt.early),Z=Math.cos(Mt.yaw),K=-Math.sin(Mt.yaw),ot=1.7;_[0]=xt.markX-Z*ot,M[0]=xt.markZ-K*ot,_[1]=xt.markX+Z*ot,M[1]=xt.markZ+K*ot,y[0]=y[1]=.6,w[0]=w[1]=q,b[0]=0,b[1]=2*ot,O(2,Dt(xt)?1:0,0)}if(B.on&&R>.01){for(let q=0;q<7;q++){let Z=q/6,K=-1.5+Z*15;_[q]=B.x+B.tx*K,M[q]=B.z+B.tz*K,b[q]=K,y[q]=.9-.35*Z,w[q]=S*R*(.4+.6*T)*Ki(0,.12,Z)*(1-Ki(.45,1,Z))}O(7,T,0)}if(W.on&&I>.01){for(let q=0;q<21;q++){let Z=q/20,K=W.a0+(Z-.5)*2.5;_[q]=W.x+Math.cos(K)*W.r,M[q]=W.z+Math.sin(K)*W.r,b[q]=Z*2.5*W.r,y[q]=.6,w[q]=S*I*(.4+.6*C)*Ki(0,.25,Z)*(1-Ki(.75,1,Z))}O(21,C,0)}o.setDrawRange(0,x*6),a.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=S,f.visible=x>0}return{update:z,reset(){S=0,E=0,T=0,R=0,I=0,C=0,B.on=!1,W.on=!1,P=k=!1,f.visible=!1},dispose(){s.remove(f),o.dispose(),h.dispose()},get debug(){return{show:S,track:E,gold:T,landA:R,ringA:I,ringGold:C,quads:x,okR:P,okL:k,earlyR:u.early,earlyL:v.early}}}}var Zg=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;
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
.s-track b{position:absolute;left:calc(var(--l) - 13px);width:calc(var(--w) + 26px);top:-71px;height:26px;border-radius:13px;background:rgba(33,22,16,.55);box-shadow:inset 0 0 0 2px var(--cream)}
.s-track b:after{content:"";position:absolute;left:calc(12px - var(--l));top:7px;width:2px;height:12px;background:var(--cream)}
.s-track i{position:absolute;left:-10px;top:-68px;width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil)}
.simple{--sw:64px;--sh:144px;--sb:max(24px,calc(env(safe-area-inset-bottom) + 8px))}
.s-speed{position:absolute;left:calc(var(--edge) - 10px);bottom:calc(var(--sb) - 14px);width:var(--sw);padding:14px 0;display:flex;flex-direction:column;align-items:center;touch-action:none;pointer-events:none;color:var(--cream)}.hud.show .s-speed{pointer-events:auto}
.s-speed:before{content:"";position:absolute;left:calc(50% - 15px);width:30px;top:14px;bottom:14px;border-radius:15px;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--cream)}
.s-speed>span,.s-rest>span{position:relative;width:12px;height:12px;margin:7px;opacity:.85}.s-speed>span:first-child{margin-bottom:12px}.s-speed>span:last-child{margin-top:12px}.s-speed svg,.s-rest svg{display:block;width:12px}
.s-rail{position:relative;width:30px;height:var(--sh);--k:.28;--lo:.28;--n:0}
.s-rail em{position:absolute;left:13px;width:4px;top:0;bottom:0;background:var(--gold);transform-origin:50% 100%;transform:translateY(calc(var(--lo)*-100%)) scaleY(var(--n))}
.s-rail u,.s-rail s{position:absolute;height:2px;background:var(--cream)}.s-rail u{left:5px;right:5px;bottom:calc(28% - 1px)}.s-rail s{left:10px;right:10px;bottom:calc(71.2% - 1px);opacity:.6}
.s-rail i{position:absolute;left:5px;bottom:-10px;width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil);transform:translateY(calc(var(--k)*var(--sh)*-1))}
.s-speed.on:before{background:rgba(33,22,16,.8);box-shadow:inset 0 0 0 2px var(--cream),0 0 0 3px var(--gold)}.s-speed.ready:before{box-shadow:inset 0 0 0 2px var(--cream),0 0 0 4px var(--gold)}
.s-rest{position:absolute;left:calc(var(--edge) + var(--sw) + 6px);bottom:var(--sb);width:162px;height:30px;border-radius:15px;display:flex;justify-content:space-between;align-items:center;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--cream);color:var(--cream);pointer-events:none;transition:opacity .2s}.s-rest.off{opacity:0;transition-duration:.06s}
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
  .simple{--sh:100px;--sb:max(16px,env(safe-area-inset-bottom))}
  .three .soil{grid-template-columns:190px 250px 1fr;gap:0 26px;padding-top:24px}.fm .col h1{font-size:24px;margin:0}.col{gap:7px}.btn{min-height:42px}.btn.go{min-height:48px}.setting{gap:3px;margin:0}.seg button{min-height:38px}.keys{gap:6px}
  .finish .soil{grid-template-columns:auto 170px 1fr 190px;gap:0 22px;padding-top:24px}.finish .acts{grid-column:auto;flex-direction:column;flex-wrap:nowrap}.rosette svg{width:88px}.fm .award h1{font-size:22px}.stats div{padding:5px 0}.stats dd{font-size:18px}.finish .btn.go{font-size:16px!important}
}
@media (prefers-reduced-motion:reduce){.fm *,.fm *:before{animation:none!important;transition-duration:.01ms!important}.tick.pop{opacity:1}}
`;function ut(s,t,...e){let n=document.createElement(s);for(let i in t){let r=t[i];r==null||r===!1||(i==="class"?n.className=r:i==="html"?n.innerHTML=r:i.startsWith("on")?n.addEventListener(i.slice(2),r):n.setAttribute(i,r===!0?"":r))}for(let i of e.flat())i!=null&&i!==!1&&n.append(i);return n}function Ue(s,t){s._t!==t&&(s._t=t,s.textContent=t)}function Of(s,t,e){let n=s._a??={};n[t]!==e&&(n[t]=e,e==null?s.removeAttribute(t):s.setAttribute(t,e))}function Xe(s,t,e){let n=s._c??={};e=!!e,n[t]!==e&&(n[t]=e,s.classList.toggle(t,e))}function so(s,t,e){let n=s._v??={};n[t]!==e&&(n[t]=e,s.style.setProperty(t,e))}var Uf=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4,zf=s=>{let t=parseInt(s.slice(1),16);return .2126*Uf((t>>16)/255)+.7152*Uf((t>>8&255)/255)+.0722*Uf((t&255)/255)};function Zh(s){let t=zf(s);return(zf("#f6ead0")+.05)/(t+.05)>(t+.05)/(zf("#211610")+.05)?"#f6ead0":"#211610"}var ro={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin.ui."+s,JSON.stringify(t))}catch{}}},Mn=(s,t,e)=>s<t?t:s>e?e:s;function za(s,t,...e){let n=ut("div",{class:"bar","aria-hidden":"true"},ut("i",{class:"wing l"}),ut("i",{class:"mid"}),ut("i",{class:"wing r"}));return ut("section",{class:`shelf ${s}`,"aria-label":t},n,ut("div",{class:"soil","data-scroll":!0},...e))}function Bf(s,t,e,n="btn"){let i=0,r=ut("button",{type:"button",class:n},s),o=()=>{clearTimeout(i),i=0,r.textContent=s,r.classList.remove("armed")};return r.addEventListener("click",()=>{i?(o(),e()):(r.textContent=t,r.classList.add("armed"),i=setTimeout(o,3500))}),r.addEventListener("blur",()=>i&&o()),r.disarm=o,r}function Oa(s,t,e){let n=ut("div",{class:"seg",role:"radiogroup","aria-label":s}),i=t.map(([o,a])=>{let l=ut("button",{type:"button",role:"radio","data-v":o,onclick:()=>{r(o),e(o)}},a);return n.append(l),l});function r(o){for(let a of i){let l=a.dataset.v===String(o);a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}}return Hf(n),{el:ut("div",{class:"setting"},ut("span",{class:"setting-name"},s),n),set:r}}function Hf(s){s.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...s.querySelectorAll("[role=radio]")],i=n.indexOf(document.activeElement);if(i<0)return;let r=n[(i+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var sr='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',$t=s=>Math.round(s*100)/100,W2=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function Jg(){let s=16,t="",e="";W2.forEach(([i,...r],o)=>{let a=`transform="translate(${s} 10)"`;t+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,o===6&&(t+=`<circle cx="${s}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${s}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),s+=i+26});let n=s-26+16;return`<svg ${sr} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function jg(s,t){let e={orbit:i=>`M${22+i} 22A${i} ${i} 0 1 1 ${22+i-.01} 21.9`,corner:i=>`M${44-i*2} 42V${44-i*2}H42`,line:i=>`M${i*2-1} 42V2`}[s]??(i=>`M2 ${i*2-1}H42`),n=s==="orbit"?[6,12,18]:s==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${sr} viewBox="0 0 44 44" fill="none">${n.map(i=>`<path d="${e(i)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((i,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(i)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Vf(s){let t=1e9,e=1e9,n=-1e9,i=-1e9;for(let[r,o]of s.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,o),i=Math.max(i,o);return{minX:t,minZ:e,maxX:n,maxZ:i,w:n-t,h:i-e}}function Qg(s){let t=0,e=s.polygon;return e.forEach(([n,i],r)=>{let[o,a]=e[(r+1)%e.length];t+=n*a-o*i}),Math.abs(t)/2/1e4}function tx(s){let t=Vf(s),e=46/Math.max(t.w,t.h),n=a=>$t(32+(a-t.minX-t.w/2)*e),i=a=>$t(27+(a-t.minZ-t.h/2)*e),r=s.polygon.map(([a,l])=>`${n(a)},${i(l)}`).join(" "),o=s.obstacles.map(a=>`<circle cx="${n(a.x)}" cy="${i(a.z)}" r="${Math.max(1.9,$t(a.keepR*e))}" fill="${a.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${sr} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${o}</svg>`}function ex(s){let n=s.length*7,i=s.colors,r=s.mass/25500,o=s.articulated?6.6:s.drive==="tracks"?6:5.4+r*2.4,a=32-n/2,l=a+o*.95,c=s.wheelbase*7,h=l+c,f=s.articulated?o:o*.72,d=46-o*1.15,m=6+r*3.4,u=10+r*3,v=10+r*2,p=a+n,g=s.articulated?l+c*.42:l-u*.32,_=(w,b)=>`<circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b*.46)}" fill="${i.rim}"/>`,M=`<path d="M${$t(l-4)} 46H${$t(h+4)}Q${$t(h+8)} 46 ${$t(h+6)} 41L${$t(h+2)} 37L${$t(l+1)} 33Q${$t(l-5)} 32 ${$t(l-7)} 40Q${$t(l-8)} 46 ${$t(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(l)}" cy="${46-7.5}" r="3.6" fill="${i.rim}"/><circle cx="${$t(h+2)}" cy="${46-4.5}" r="2.6" fill="${i.rim}"/>`,y=s.articulated?`<path d="M${$t(a+1)} ${$t(d+1)}h${$t(c*.55)}v4h${$t(-c*.55)}z" fill="${i.dark}"/><path d="M${$t(g)} ${$t(d+4)}V${$t(d-m)}H${$t(p-2)}q2 0 2 3V${$t(d+4)}z" fill="${i.body}"/>`:`<path d="M${$t(l-o*.9)} ${$t(d+4)}q1-6 6-6H${$t(g+u)}V${$t(d-m+1)}L${$t(p-3)} ${$t(d-m+2.5)}q3 0 3 4V${$t(d+4)}z" fill="${i.body}"/>`;return`<svg ${sr} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${$t(g)} ${$t(d-1)}V${$t(d-m-v+2)}H${$t(g+u-1.5)}L${$t(g+u+1)} ${$t(d-1)}Z" fill="${i.cab}" stroke="${i.body}" stroke-width="1.3"/><path d="M${$t(g-1.4)} ${$t(d-m-v+1.2)}h${$t(u+1.6)}" stroke="${i.body}" stroke-width="2.4"/>
    <path d="M${$t(g+u+3)} ${$t(d-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${$t(g+u+1.5)} ${$t(d-m*.35)}H${$t(p-1)}" stroke="${i.accent}" stroke-width="1.3"/>
    ${s.drive==="tracks"?M:_(l,o)+_(h,f)}</svg>`}function Kg(s,t,e,n,i){let r=s.furrow.spacing,o=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),a=(e-t)/o,l="";for(let c=0;c<o;c++){let h=$t((t+(c+.5)*a)*n);if(s.kind==="disc")l+=`<ellipse cx="${h}" cy="${i+5}" rx="1" ry="4"/>`;else if(s.kind==="plow"){let f=Math.min(5,a*n*.72);l+=`<path d="M${$t(h-f/2)} ${i}l${$t(f*.3)} 8.5h${$t(f)}l${$t(-f*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${i}v${s.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${s.kind==="cultivator"||s.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Gf(s,t,e,n){let i=t.a*e,r=(t.b-t.a)*e,o=s.sections.filter(h=>h.parent===t.id).map(h=>Gf(s,h,e,n)).join(""),a=`<rect x="${$t(i)}" y="-3" width="${$t(r)}" height="5.4" rx="1" fill="${s.color}" stroke="#211610" stroke-width=".6"/><path d="M${$t(i+1)} -.3h${$t(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=s.kind==="tiller"?`<rect x="${$t(i+.6)}" y="6.6" width="${$t(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=s.reversible?`<g transform="scale(1 -1)">${Kg(s,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${$t(t.hinge*e)}"`:""}>${Kg(s,t.a,t.b,e,2.4)}${c}${a}${l}${t.hinge!=null?`<circle cx="${$t(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${o}</g>`}var nx=s=>s.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function ix(s){let t=2.4166666666666665;return`<svg ${sr} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${$t(32-s.width/2*t)} 41v4M${$t(32+s.width/2*t)} 41v4M${$t(32-s.width/2*t)} 43H${$t(32+s.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${nx(s).map(e=>Gf(s,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${s.color}" stroke-width="1.6"/></g></svg>`}function sx(s,t=188,e=74){let n=Math.max(s.width,10),i=(t-12)/n,r=e-12,o=document.createElement("div");o.className="rig",o.innerHTML=`<svg ${sr} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,u)=>`<path d="M${u*5+3} ${r+9}v${-7-u*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${$t(t/2-s.width/2*i)}" y="${r-3}" width="${$t(s.width*i)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${nx(s).map(m=>Gf(s,m,i)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let a=o.querySelector(".rig-frame"),l=o.querySelector(".rig-soil"),c=[...o.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(s.sections.map(m=>[m.id,m])),f="",d="";return{el:o,update(m){let u=m.lower??0,v=r-25+u*17,p=s.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${$t(v)})${p?` rotate(${Math.round(p)})`:""}`;g!==f&&(f=g,a.setAttribute("transform",g));let _=m.working?"1":"0";_!==d&&(d=_,l.style.opacity=_);for(let M of c){let y=m.wings?.[M.id];if(!y)continue;let w=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(w*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function rx(s,t){let e=t?s.color:"#8a6b4c",n=Zh(e),i="";for(let r=0;r<20;r++){let o=r/20*360;i+=`<path transform="rotate(${o} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${sr} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${s.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${i}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var Ms=(s,t)=>s.find(e=>e.id===t)??s[0],oo=(s,t,e,n)=>ut("div",{class:"spec"},ut("dt",{},s),ut("dd",{},ut("span",{class:"meter",style:`--f:${Mn(e,.03,1).toFixed(3)}`},n?ut("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),ut("b",{},t))),X2={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Wf=s=>s.wheelbase/Math.tan(s.maxSteer)*(s.articulated?.8:1);function ox(s,t){let e={fieldId:Ms(s.fields,s.choice?.fieldId).id,tractorId:Ms(s.tractors,s.choice?.tractorId).id,implementId:Ms(s.implements,s.choice?.implementId).id},n=0,i=[],r=Math.max(...s.tractors.map(_=>_.power)),o=Math.max(...s.tractors.map(_=>_.mass)),a=Math.max(...s.implements.map(_=>_.width)),l=Math.max(...s.tractors.map(Wf));function c(_,M,y,w,b){let x=ut("div",{class:"tiles",role:"radiogroup","aria-label":_}),S=ut("h2"),E=ut("div",{class:"more"});for(let C of y)x.append(ut("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:w(C),onclick:()=>I(C.id)}));Hf(x);let T=ut("div",{class:"group"},ut("div",{class:"group-head"},ut("span",{class:"kind"},_),S),x,E),R={el:T,sync(){let C=Ms(y,e[M]);Ue(S,C.name);for(let F of x.children){let P=F.dataset.id===C.id;F.setAttribute("aria-checked",P),F.tabIndex=P?0:-1}E.replaceChildren(...[ut("p",{class:"blurb"},C.blurb),M==="fieldId"?null:ut("p",{class:"blurb short"},u()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!u())}};function I(C){for(let F of i)F.el.classList.toggle("open",F===R);e[M]!==C&&(e[M]=C,v(),clearTimeout(n),n=setTimeout(()=>s.preview?.({...e}),260))}return i.push(R),T}let h=ut("p",{class:"warn",role:"status"}),f=ut("button",{type:"button",class:"btn go",onclick:d},"Start");function d(){clearTimeout(n),s.start({...e})}let m=()=>({t:Ms(s.tractors,e.tractorId),i:Ms(s.implements,e.implementId),f:Ms(s.fields,e.fieldId)});function u(){let{t:_,i:M}=m();return _.power<M.minPower?`${_.name} makes ${_.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function v(){for(let _ of i)_.sync();t(m().i),Ue(h,u())}let p=za("garage","Choose your field and machine",c("Field","fieldId",s.fields,tx,_=>{let M={};for(let y of _.obstacles)M[y.type]=(M[y.type]??0)+1;return ut("dl",{class:"facts"},ut("div",{},ut("dt",{},"Area"),ut("dd",{},`${Qg(_).toFixed(1)} ha`)),ut("div",{},ut("dt",{},"Obstacles"),ut("dd",{},Object.entries(M).map(([y,w])=>`${w} ${X2[y]?.[w>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",s.tractors,ex,_=>ut("dl",{},oo("Power",`${_.power} kW`,_.power/r,Ms(s.implements,e.implementId).minPower/r),oo("Agility",`${Wf(_).toFixed(1)} m turn`,1.25-Wf(_)/l),oo("Weight",`${(_.mass/1e3).toFixed(1)} t`,_.mass/o))),c("Implement","implementId",s.implements,ix,_=>ut("dl",{},oo("Width",`${_.width} m`,_.width/a),oo("Pull",`${_.minPower} kW`,_.minPower/r),oo("Depth",`${Math.round(_.furrow.depth*100)} cm`,_.furrow.depth/.26))),ut("div",{class:"launch"},f,h));i[2].el.classList.add("open");let g=ut("div",{class:"screen title"},ut("h1",{class:"mark","aria-label":"Fauramin",html:Jg()}),p);return g.addEventListener("keydown",_=>{_.code==="Enter"&&!_.repeat&&_.target.getAttribute("role")==="radio"&&(_.preventDefault(),d())}),v(),{el:g,first:f,sync(){Object.assign(e,Object.fromEntries(Object.entries(s.choice??{}).filter(([_,M])=>M&&_ in e))),v()},get choice(){return{...e}},selected:m,stop(){clearTimeout(n)}}}var q2=[221,170,84],$2=[196,143,66],Xf=[48,33,25],qf=[104,146,66],ao=class{constructor(t,e,n){this.def=t;let i=this.b=Vf(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/i.w,n/i.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(i.w*this.k),this.cssH=Math.round(i.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let o=this.pad*r;this.top=this._cv(this.W+2*o,this.H+2*o,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,i){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-i}px;top:${-i}px;width:${this.cssW+2*i}px;height:${this.cssH+2*i}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,i=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/i)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/i)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,i,r){let o=t.state,a=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],f=Math.max(h+1,this.cz[c+1]);for(let d=e;d<i;d++){let m=this.cx[d],u=Math.max(m+1,this.cx[d+1]),v=0,p=0,g=0,_=0;for(let E=h;E<f&&E<t.nz;E++)for(let T=m;T<u&&T<a;T++){let R=o[E*a+T];v++,R===0?p++:R===2||R===4?g++:(R===3||R===5)&&_++}let M=(c*this.W+d)*4;if(!v||p===v){l[M+3]=0;continue}let y=v-p,w=g/y,b=_/y,x=1-w-b,S=(d+c)%Math.round(5*this.dpr)<this.dpr?$2:q2;l[M]=S[0]*x+Xf[0]*w+qf[0]*b,l[M+1]=S[1]*x+Xf[1]*w+qf[1]*b,l[M+2]=S[2]*x+Xf[2]*w+qf[2]*b,l[M+3]=255*y/v}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:i,S:r}=this,o=n+2,a=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(a,e.x)-o-i.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(a,e.x)+o-i.minX)*r)),f=Math.max(0,Math.floor((Math.min(l,e.z)-o-i.minZ)*r)),d=Math.min(this.H,Math.ceil((Math.max(l,e.z)+o-i.minZ)*r));e.working&&h>c&&d>f&&(this._scan(t,c,f,h,d),this.g.putImageData(this.img,0,0,c,f,h-c,d-f));let m=Math.max(2,Math.ceil(this.H/60)),u=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,u),this.g.putImageData(this.img,0,0,0,this.row,this.W,u-this.row),this.row=u>=this.H?0:u}passes(t,e){let n=this.g,i=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,o=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let a=[[o,"#8a6a4c"],[o-1.6*this.dpr,"#2d1f17"],[o*.62,"#5d4635"],[o*.62-1.4*this.dpr,"#2d1f17"],[o*.22,"#5d4635"],[o*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of a){n.beginPath();let f=!1;for(let d=l;d<=Math.min(l+6,t.length-1);d++){let m=t[d];if(!m){f=!1;continue}f?n.lineTo(i(m),r(m)):n.moveTo(i(m),r(m)),f=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,i){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let o=this.t,a=this.dpr,l=this.pad*a,c=f=>l+(f-this.b.minX)*this.S,h=f=>l+(f-this.b.minZ)*this.S;o.clearRect(0,0,this.top.width,this.top.height),o.lineJoin="round",o.beginPath(),this.def.polygon.forEach(([f,d],m)=>m?o.lineTo(c(f),h(d)):o.moveTo(c(f),h(d))),o.closePath(),o.strokeStyle="#211610",o.lineWidth=5*a,o.stroke(),o.strokeStyle="#f6ead0",o.lineWidth=2*a,o.stroke();for(let f of this.def.obstacles)o.beginPath(),o.arc(c(f.x),h(f.z),2.1*a,0,7),o.fillStyle="#f6ead0",o.fill(),o.lineWidth=a,o.strokeStyle="#211610",o.stroke();if(e)for(let f=0;f<Math.min(6,e.length);f++){let d=e[f],m=Math.max(4,Math.sqrt(d.area??4)*this.k*.7)+n*3.5;o.beginPath(),o.arc(c(d.x),h(d.z),m*a,0,7),o.strokeStyle="#211610",o.lineWidth=4*a,o.stroke(),o.strokeStyle="#ffd166",o.lineWidth=2*a,o.stroke()}t&&(o.save(),o.translate(c(t.x),h(t.z)),o.rotate(-t.yaw),o.scale(a,a),o.beginPath(),o.moveTo(0,-8),o.lineTo(5.4,5.5),o.lineTo(0,2.6),o.lineTo(-5.4,5.5),o.closePath(),o.fillStyle=i,o.strokeStyle="#f6ead0",o.lineWidth=3.4,o.stroke(),o.lineWidth=1.2,o.fill(),o.restore())}};var Jh=92,Kh=68,lx=(s,t=Jh)=>{let e=Mn(Math.abs(s)-3,0,t)/t;return Math.sign(s)*(.42*e+.58*e*e)},cx='xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';function ax(s,t,e){let n=null;s.addEventListener("pointerdown",r=>{n===null&&(n=r.pointerId,s.setPointerCapture(n),s.classList.add("on"),t(r),r.preventDefault())});let i=r=>{r.pointerId===n&&(n=null,s.classList.remove("on"),e())};for(let r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,i);return()=>{n=null,s.classList.remove("on")}}function Y2(s){let t=s.touch,e=O=>ut("span",{html:`<svg ${cx} viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="${O}"/></svg>`}),n=ut("i"),i=ut("div",{class:"s-track"},ut("b"),n),r=ut("div",{class:"s-zone","aria-hidden":"true"},i),o=ut("div",{class:"s-rest","aria-hidden":"true"},e("M8 2L4 6l4 4"),ut("i"),e("M4 2l4 4-4 4")),a=null,l=0,c=Kh,h=Kh,f=O=>{t.steer=O};function d(O){l=O,h=Mn(innerWidth-O-6,18,Kh),c=Mn(O-6,18,Kh)}function m(O){n.style.transform=`translateX(${O.toFixed(1)}px)`,i.style.setProperty("--l",`${-c}px`),i.style.setProperty("--w",`${c+h}px`)}let u=0,v=0;function p(){let O=S.getBoundingClientRect(),H=v-58;u=H>O.top-16&&H<O.bottom+16?Math.max(0,O.right+4-(l-c-13)):0,i.style.left=`${l+u}px`,i.style.top=`${v}px`}function g(O){a=O.pointerId,r.setPointerCapture(a),d(O.clientX),v=O.clientY,t.held=t.tap=!0,f(0),s.fire("thumb"),p(),m(0),i.classList.add("on"),o.classList.add("off")}function _(O){let H=O.clientX-l,z=H>0?h:c;if(Math.abs(H)>z+3){let Y=Math.sign(H);l=O.clientX-Y*(z+3),H=Y*(z+3),i.style.left=`${l+u}px`}f(lx(H,z)),m(Mn(H,-c,h))}function M(){a=null,t.held=!1,f(0),i.classList.remove("on"),o.classList.remove("off")}let y=.28,w=10,b=ut("i"),x=ut("div",{class:"s-rail"},ut("u"),ut("em"),ut("s"),b),S=ut("div",{class:"s-speed","aria-hidden":"true"},e("M2 8l4-4 4 4"),x,e("M2 4l4 4 4-4")),E=null,T=0,R=0,I=!1,C=1,F=0,P=O=>O<0?y*(1+O):y+(1-y)*O,k=O=>Mn(O<y?O/y-1:(O-y)/(1-y),-1,1),A=O=>Math.abs(O)<Yr?0:Math.abs(O-Li)<.05?Li:O;function D(O){O=A(O),O!==t.speed&&(O===0||O===Li)&&t.speed!==null&&navigator.vibrate?.(8),t.speed=O}function B(O,H){E=O.pointerId,T=O.clientY,R=F,I=H;let z=x.getBoundingClientRect();if(C=z.height,H){let Y=(z.bottom-O.clientY)/C;Math.abs(Y-P(F))>.16&&(R=k(Y)),t.tap=!0,D(R),S.classList.add("on"),s.fire("thumb")}}function W(O){if(!I){if(Math.abs(O.clientY-T)<w)return;I=!0,T=O.clientY,R=F,S.classList.add("on")}let H=P(R)-(O.clientY-T)/C;(H>1||H<0)&&(H=Mn(H,0,1),R=k(H),T=O.clientY),D(k(H))}function V(){E=null,I=!1,t.speed=null,S.classList.remove("on")}r.addEventListener("pointerdown",O=>{O.preventDefault(),a===null?g(O):E===null&&(r.setPointerCapture(O.pointerId),B(O,!1))}),S.addEventListener("pointerdown",O=>{O.preventDefault(),E===null&&(S.setPointerCapture(O.pointerId),B(O,!0))});for(let O of[r,S]){O.addEventListener("pointermove",H=>{H.pointerId===a?_(H):H.pointerId===E&&W(H)});for(let H of["pointerup","pointercancel","lostpointercapture"])O.addEventListener(H,z=>{z.pointerId===a?M():z.pointerId===E&&V()})}return{el:ut("div",{class:"simple"},r,o,S),reset(){M(),V()},update(O,H,z){Xe(S,"ready",!!O?.stalled),F=O?$m(H.def,H.v,z):0;let Y=P(F),it=Math.min(Y,y);so(x,"--k",P(t.speed??F).toFixed(3)),so(x,"--lo",it.toFixed(3)),so(x,"--n",(Math.max(Y,y)-it).toFixed(3))}}}function Z2(s){let t=s.touch,e=ut("div",{class:"t-wheel",html:`<svg ${cx} viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>`}),n=ut("div",{class:"t-zone","aria-hidden":"true"},e),i=null,r=0,o=x=>{t.steer=x,e.firstChild.style.transform=`rotate(${(x*110).toFixed(1)}deg)`};n.addEventListener("pointerdown",x=>{i===null&&(i=x.pointerId,r=x.clientX,n.setPointerCapture(i),e.classList.add("on"),x.preventDefault())}),n.addEventListener("pointermove",x=>{if(x.pointerId!==i)return;let S=x.clientX-r;Math.abs(S)>Jh+3&&(r=x.clientX-Math.sign(S)*(Jh+3),S=Math.sign(S)*(Jh+3)),o(lx(S))});let a=x=>{x&&x.pointerId!==i||(i=null,o(0),e.classList.remove("on"))};for(let x of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(x,a);let l=ut("i"),c=ut("b"),h=ut("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},c,l,ut("span",{},"Throttle")),f=null,d=0,m=0,u=0,v=!1;function p(x){u=x<.06?0:x>.94?1:x,v||(t.throttle=u),h.style.setProperty("--v",u.toFixed(3)),h.setAttribute("aria-valuenow",Math.round(u*100))}h.addEventListener("pointerdown",x=>{if(f!==null)return;f=x.pointerId,h.setPointerCapture(f),x.preventDefault();let S=h.getBoundingClientRect(),E=Mn(1-(x.clientY-S.top-24)/(S.height-48),0,1);Math.abs(E-u)>.2&&p(E),d=x.clientY,m=u}),h.addEventListener("pointermove",x=>{x.pointerId===f&&p(Mn(m-(x.clientY-d)/(h.clientHeight-48),0,1))});for(let x of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(x,S=>{S.pointerId===f&&(f=null)});let g=ut("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},ut("span",{},"Brake")),_=ut("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},ut("span",{},"Time",ut("br"),"lapse")),M=ut("button",{class:"t-btn t-lower",type:"button"},ut("span",{},"Lower")),y=ut("button",{class:"t-btn t-fold",type:"button"},ut("span",{},"Unfold")),w=ax(g,()=>{v=!0,p(0),t.throttle=-1},()=>{v=!1,t.throttle=0}),b=ax(_,()=>{t.boost=!0},()=>{t.boost=!1});for(let[x,S]of[[M,"lower"],[y,"fold"]])x.addEventListener("click",()=>{s.fire(S),navigator.vibrate?.(12)});return{el:ut("div",{class:"full"},n,y,ut("div",{class:"t-right"},ut("div",{class:"t-acts"},_,M),ut("div",{class:"t-pedals"},h,g))),reset(){i!==null&&(i=null,e.classList.remove("on")),v=!1,f=null,w(),b(),o(0),p(0),t.boost=!1},update(x){let S=x.targetUnfold??1,E=x.targetLower??x.lower>.5;Ue(M.firstChild,E?"Lift":"Lower"),Ue(y.firstChild,S?"Fold":"Unfold"),y.hidden=!x.def?.sections?.some(T=>T.hinge!=null),M.classList.toggle("ready",!!S&&!E),y.classList.toggle("ready",!S)}}}function hx(s){let t=Y2(s),e=Z2(s),n=ut("div",{class:"touch"},t.el,e.el),i=()=>{t.reset(),e.reset()};return s.on("touchrelease",i),{el:n,reset:i,update(r,o,a,l,c){let h=o!=="full";Of(t.el,"hidden",h?null:""),Of(e.el,"hidden",h?"":null),h?t.update(a,l,c):e.update(r)}}}var jh=s=>s===5||s===10||s===25||s>=50&&s%50===0,rr=s=>(s.turns??1)>=.97&&s.label!=="ARC",Qh=s=>s>=.92?3:s>=.75?2:s>=.5?1:0,ux=s=>(1-s)*$r.lineTol;var dx={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},fx={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},K2={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function px(s){let t=s.input,e=ut("b",{class:"pct"},"0"),n=ut("span",{class:"left-note"}),i=ut("div",{class:"map-slot"}),r=ut("div",{class:"streak"},ut("span"),ut("b")),o=ut("div",{class:"plan"},ut("div",{class:"progress",role:"img","aria-label":"Field progress"},e,ut("span",{class:"unit"},"%"),ut("span",{class:"tilled"},"tilled")),i,n,r),a=Array.from({length:21},(N,L)=>{let J=10+L*10,at=L%5===0;return`<path d="M${J} 6v${L===10?0:at?13:7}"/>`}).join(""),l=ut("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${a}</g></svg><i class="needle"></i>`}),c=ut("div",{class:"gauge-read"}),h=ut("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function f(N){O=j+.8,V=Math.max(V,O),Xe(h,"best",N===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let d=ut("div",{class:"say",role:"status","aria-live":"polite"}),m=ut("div",{class:"prompt"}),u=ut("div",{class:"centre"},l,ut("div",{class:"slot"},d,m)),v=ut("b",{class:"num"},"0"),p=ut("span",{class:"lapse","aria-hidden":"true"}),g=ut("div",{class:"rig-slot"}),_=ut("span",{class:"rig-state"}),M=ut("span",{class:"lamp"},"Cruise"),y=ut("span",{class:"lamp on"}),w=ut("div",{class:"dash"},ut("div",{class:"dash-rig"},g,_),ut("div",{class:"dash-row"},ut("span",{class:"speed"},v,ut("small",{},"km/h")),p),ut("div",{class:"dash-row lamps"},y,M)),b=ut("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),s.pause?s.pause():t?.fire("pause")}}),x=t?.touch?hx(t):null,S=ut("i",{html:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 18-9-4.5L3 20z" fill="var(--gold)" stroke="var(--soil)" stroke-width="2.4" stroke-linejoin="round"/></svg>'}),E=ut("b"),T=ut("div",{class:"finder","aria-hidden":"true"},S,E),R=0,I=0,C=ut("div",{class:"screen hud"},o,u,w,b,x?.el,T),F=null,P=null,k=null,A=null,D=0,B=0,W=0,V=0,O=0,H=0,z=!1,Y=ro.get("longest",0),it=ro.get("longest",0),j=0,rt=performance.now(),mt=null,Mt="",st=null,lt=ro.get("learnt",{}),Et=null,yt=0,zt=0,Lt=0,Ft=0,Bt=0;function nt(N){let L=innerWidth<700||innerHeight<520;N.field&&(k!==(N.field.def??N.fieldDef)||L!==st)&&(k=N.field.def??N.fieldDef,F=k?new ao(k,L?96:150,innerHeight<520?118:L?128:196):null,i.replaceChildren(...F?[F.el]:[])),(A!==N.implement.def||L!==st)&&(A=N.implement.def,P=A?sx(A,L?132:188,L?60:74):null,g.replaceChildren(...P?[P.el]:[])),st=L}function ft(N,L="",{rank:J=1,glyph:at=null,lit:et=3,ms:xt=1700,perfect:q=!1,small:Z=!1}={}){D>j&&J<W&&j-B<.9||(W=J,B=j,D=j+xt/1e3,d.replaceChildren(ut("div",{class:`decal${q?" perfect":""}${Z?" small":""}`},at?ut("span",{class:"glyph",html:jg(at,et)}):null,ut("span",{class:"words"},ut("strong",{},N),L?ut("span",{class:"sub"},L):null))),Xe(C,"talking",!0))}let St=()=>{let N=vt?.multiplier;return N>1.01?`${+N.toFixed(1)}\xD7 streak`:""},vt=null,_t=0,G=0,Dt=0,Ct=0;function Rt(N,L,J,at){let et=t.touch;return L.finished?null:N.stalled?"stuck":N.started?N.parked?"parked":!L.implement.unfolded||!J?null:(Math.abs(et.steer)>.15&&(_t+=at),_t>.8&&Pt("slide"),lt.slide&&!et.held&&(G+=at),G>2.5&&Pt("letgo"),et.speed!==null&&(Dt+=at),Dt>.6&&Pt("speed"),lt.slide&&L.implement.working&&(Ct+=at),!lt.slide&&!et.held?"slide":!lt.letgo&&et.held&&_t>2.5&&Math.abs(et.steer)<.15?"letgo":!lt.speed&&lt.letgo&&et.speed===null&&Ct>5&&Ct<14?"speed":null):L.implement.def?.sections?.some(xt=>xt.hinge!=null)?"open":"go"}function gt(N,L,J,at){let et=L.implement,xt=et.targetUnfold??1,q=J>4,Z=et.def?.sections?.some($=>$.hinge!=null);xt&&Z&&Pt("unfold"),(et.working||et.targetLower)&&Pt("lower"),q&&(Lt+=at),Lt>1.5&&Pt("drive"),et.working&&q&&(zt+=at),Math.abs(L.vehicle.steer??0)>.08&&q&&(Ft+=at),Ft>1&&Pt("steer"),t?.sample&&Mt!==""&&(Bt+=at),Bt>1&&Pt("lapse");let K=Z&&Object.values(et.wings??{}).some($=>$.t>.002&&$.t<.998),ot=N.easy?Rt(N.easy,L,q,at):K?null:!xt&&Z?lt.unfold&&j<20?null:"unfold":et.targetLower??et.working?lt.drive?!lt.steer&&zt>3?"steer":!lt.lapse&&zt>7?"lapse":null:"drive":lt.lower?null:"lower",wt=ot&&`${ot}/${t?.device??"keyboard"}`;wt!==Et&&(Et=wt,yt=j,kt(ot)),Xe(m,"on",!!ot&&j-yt>(ot==="slide"?1:.35)&&D<=j)}function Ot(N,L){let J=!!N?.on,at=T.classList.contains("on");if(Xe(T,"on",J),!J)return;let et=innerWidth,xt=innerHeight,q=xt>et,Z=N.seen?N.sx*et:et*(.5+.36*Math.sin(N.angle)),K=N.seen?Math.max(N.sy*xt-34,xt*(q?.31:.16)):xt*(.48-(q?.2:.27)*Math.cos(N.angle)),ot=at?1-Math.exp(-L/.09):1;R+=(Z-R)*ot,I+=(K-I)*ot,T.style.transform=`translate(${R.toFixed(1)}px,${I.toFixed(1)}px)`,S.style.transform=`rotate(${N.seen?180:(N.angle*57.2958).toFixed(1)}deg)`,Ue(E,`${Math.round(N.dist)} m`)}function Pt(N){lt[N]||(lt[N]=1,ro.set("learnt",lt))}function kt(N){if(!N)return;let L=t?.device??"keyboard",J=K2[L]?.[N],at=J?J.split(" ").map(q=>ut("kbd",{},q)):[],et=A?.name??"implement",xt={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${et}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[J==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"],open:["","",`Tap to unfold the ${et}`],go:["","","Tap to set off"],slide:["","","Slide a thumb to steer"],letgo:["","","Let go to run straight"],parked:["","","Tap to drive on"],speed:["","","Slide the tall bar for speed"],stuck:["","","Slide the tall bar down"]}[N];m.replaceChildren(...at.length?[xt[0],...at,xt[1]]:[xt[2]])}return{el:C,first:null,reset(){F=null,k=null,D=0,d.replaceChildren(),Xe(C,"talking",!1),zt=Lt=Ft=Bt=_t=G=Dt=Ct=0,Et=null,mt=null,j=0,V=O=0,it=Y,h.classList.remove("pop"),x?.reset()},releaseTouch(){x?.reset()},frame(N){let L=performance.now(),J=Math.min(.25,(L-rt)/1e3);rt=L,j+=J;let{sim:at}=N;if(!at)return;nt(at);let et=at.implement,xt=at.vehicle,q=at.field.progress??0;vt=at.score?.stats,Ue(e,at.finished||q>=.99995?"100":q>.99?(Math.floor(q*1e3)/10).toFixed(1):String(Math.floor(q*100)));let Z=q>.9&&q<1&&!at.finished?at.field.remainingPatches?.():null;F?.update(at.field,et,(et.def?.width??8)/2),F?.markers(xt,Z,.5+.5*Math.sin(j*4),A?.color??"#c81e5a"),Ue(n,Z?.length?`${Z.length} ${Z.length===1?"patch":"patches"} left`:"");let K=vt?.streak??0;Xe(r,"on",K>=2),K>=2&&(Ue(r.firstChild,`${K} in a row`),Ue(r.lastChild,`${+(vt.multiplier??1).toFixed(1)}\xD7`)),P?.update(et);let ot=et.wings?Object.values(et.wings):[],wt=ot.some(It=>It.t>.002&&It.t<.998),$=et.targetUnfold??1;Ue(_,wt?$?"Unfolding":"Folding":!$&&ot.length?"Folded":et.working?"Working":et.targetLower?"Lowered":"Raised"),Xe(_,"live",et.working),Ue(v,String(Math.round(N.speedKmh??0)));let ct=N.timeScale??1,bt=ct>1.06?`${ct.toFixed(1)}\xD7`:"";Mt=bt,Xe(p,"on",!!bt),bt&&Ue(p,bt),Xe(C,"boosting",ct>1.5),Ue(y,fx[N.assist]??"Assist off"),Xe(y,"on",N.assist!=="off"),Xe(M,"on",N.cruise),mt!==null&&mt!==N.assist&&ft(fx[N.assist]??"","",{rank:1,ms:1100,small:!0}),mt=N.assist;let Tt=at.assist?.state;if(Tt?.tracking&&et.working&&Math.abs(Tt.dev)<.9){H=V>j?H+(Tt.dev-H)*(1-Math.exp(-J/.07)):Tt.dev,V=Math.max(V,j+.5);let It=Math.round(Math.abs(H)*100);z=It<=(z?4:3),so(l,"--x",`${Math.round(Mn(Tt.side==="L"?-H:H,-.5,.5)*400)/2}px`),Ue(c,z?"Spot on":`${It} cm ${H>0?"overlap":"gap"}`),Xe(l,"perfect",z)}Xe(l,"on",V>j),D&&D<=j&&(D=0,W=0,Xe(C,"talking",!1)),Xe(C,"aside",!!N.finale),Ot(N.finder,J),gt(N,at,N.speedKmh??0,J),Xe(C,"easy",!!N.easy),x&&x.update(et,s.touchMode,N.easy,xt,ct)},event(N){let L=Mn(N.quality??0,0,1),J=Qh(L),at=J===3&&(N.type==="corner"||N.type==="orbit"&&rr(N));if(N.type==="line"){let et=N.streak??vt?.streak??0,xt=it>=5&&et===it+1;(xt||jh(et))&&(at=!0,ft(xt?"Your longest streak":`${et} good lines`,`Last one ${Math.round(ux(L)*100)} cm off, ${St()}`,{rank:2,glyph:"line",lit:J,perfect:J===3})),et<2&&(it=Y),et>Y&&ro.set("longest",Y=et),J>=2&&f(J)}else N.type==="corner"?J===3?ft("Square corner",St(),{rank:3,glyph:"corner",perfect:!0}):ft(J===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:J,small:!0,ms:1300}):N.type==="orbit"?rr(N)?J===3?ft("Perfect orbit",St(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):ft(J===2?"Clean orbit":J===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:J,small:!0,ms:1500}):J>=2&&f(J):N.type==="bump"&&(N.speed??1)>.6?ft("Mind the pole","",{rank:1,ms:1200,small:!0}):N.type==="milestone"&&dx[N.pct]?ft(dx[N.pct],"",{rank:2,ms:1800}):N.type==="complete"&&ft("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(at||N.type==="wing-down"||N.type==="lower")&&navigator.vibrate?.(at?[10,40,18]:14)}}}var J2=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],j2=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],Q2=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]],tw=[["Slide","Steer, from anywhere on the screen"],["Tall bar","Up for faster, down to stop and reverse"],["Let go","Runs straight and sets its own speed"],["The till","Drops and lifts by itself"]];function gx(s){let t=ut("button",{type:"button",class:"btn go",onclick:()=>s.resume()},"Resume"),e=Bf("Restart field","Lose this field?",()=>s.restart()),n=Bf("Change machine","Leave this field?",()=>s.menu()),i=Oa("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],d=>s.setAssist(d)),r=Oa("Controls",[["simple","Simple"],["full","Full"]],d=>{s.setTouchMode?.(d),f()}),o=Oa("Graphics",[["low","Fast"],["high","Fine"]],d=>{s.setQuality(d),Ue(l,"Graphics change when you next start a field.")}),a=Oa("Sound",[["on","On"],["off","Off"]],d=>s.setMuted(d==="off")),l=ut("p",{class:"note",role:"status"}),c=ut("dl",{class:"keys"}),h=ut("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},za("three","Paused",ut("div",{class:"col acts"},ut("h1",{},"Paused"),t,e,n),ut("div",{class:"col settings"},r.el,i.el,o.el,a.el,l),ut("div",{class:"col"},ut("h2",{class:"kind"},"How to drive"),c)));function f(){let d=s.input?.device,m=d==="touch"?s.touchMode==="full"?Q2:tw:d==="gamepad"?j2:J2;c.replaceChildren(...m.map(([u,v])=>ut("div",{},ut("dt",{},d==="touch"?u:u.split(" ").map(p=>ut("kbd",{},p))),ut("dd",{},v))))}return{el:h,first:t,sync(d){r.el.hidden=s.input?.device!=="touch",r.set(s.touchMode??"simple"),e.disarm(),n.disarm(),i.set(d?.assist??s.assist??"soft"),o.set(s.quality??"high"),this.sound(s.muted),Ue(l,""),f()},sound(d){a.set(d?"off":"on")}}}var mx=s=>Array.isArray(s)?s.length:typeof s=="object"&&s?s.count??s.n??0:s??0,eu=s=>s==null||!Number.isFinite(s)?null:Mn(s>1.5?s/100:s,0,1),tu=s=>s==null?"n/a":`${Math.round(s*100)}%`,ew=s=>{s=Math.max(0,Math.round(s||0));let t=Math.floor(s/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`:`${t}:${String(s%60).padStart(2,"0")}`};function nw(s,t){let e=eu(s.lineAccuracy)??.8,n=eu(s.efficiency)??.8,i=[...t.orbits,...t.corners].sort((a,l)=>l-a).slice(0,8),r=i.length?i.reduce((a,l)=>a+l,0)/i.length:e,o=.45*e+.35*n+.2*r;return{score:o,place:o>=.9?1:o>=.8?2:o>=.66?3:0}}function xx(s){let t=ut("h1"),e=ut("p",{class:"blurb"}),n=ut("div",{class:"rosette"}),i=ut("dl",{class:"stats"}),r=ut("div",{class:"plot"}),o=ut("button",{type:"button",class:"btn go"}),a=ut("button",{type:"button",class:"btn",onclick:()=>s.restart()},"Till again"),l=ut("button",{type:"button",class:"btn",onclick:()=>s.replay()},"Watch timelapse"),c=ut("button",{type:"button",class:"btn quiet",onclick:()=>s.menu()},"Change machine"),h=null;return o.addEventListener("click",()=>s.start({fieldId:h})),{el:ut("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},za("finish","Field finished",r,ut("div",{class:"col award"},n,ut("div",{},t,e)),i,ut("div",{class:"col acts"},o,l,a,c))),first:o,sync(d,m){let u=d?.sim,v=m.stats??u?.score?.stats??{},p=u?.implement?.def,g=u?.field?.def??u?.fieldDef??s.fields[0],{place:_}=nw(v,m);n.innerHTML=rx(p??{color:"#c81e5a",dark:"#6d0f31"},_),Ue(t,["Field finished","First prize","Second prize","Third prize"][_]),Ue(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][_]);let M=s.fields.findIndex(E=>E.id===g.id),y=s.fields[(M+1)%s.fields.length];h=y.id,Ue(o,`Next: ${y.name}`);let w=[...m.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(mx(v.orbits),m.orbits.length),x=Math.max(mx(v.corners),m.corners.length),S=[["Time",ew(v.time??u?.time)],["Line accuracy",tu(eu(v.lineAccuracy))],["Efficiency",tu(eu(v.efficiency))],["Overlap",v.overlapArea==null?"n/a":`${(v.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(x)],[w.length?"Best orbits":"Orbits",w.length?[tu(w[0]),...w.slice(1).map(E=>ut("span",{class:"extra"},`  ${tu(E)}`))]:String(b)]];if(i.replaceChildren(...S.map(([E,T])=>ut("div",{},ut("dt",{},E),ut("dd",{},T)))),u?.field?.state){let E=new ao(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(u.field),m.track.length>2&&E.passes(m.track,p?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function vx(s){let t=ut("button",{type:"button",class:"btn small",onclick:()=>(s.endReplay??s.menu)()},"Skip"),e=ut("i"),n=ut("b"),i=ut("div",{class:"screen replay"},ut("div",{class:"reel"},ut("span",{},"Timelapse "),n,ut("div",{class:"reel-bar"},e)),t),r=-1;return{el:i,first:t,frame(o){let a=Math.round((o.sim?.field?.progress??0)*200)/200;a!==r&&(r=a,e.style.transform=`scaleX(${a})`),Ue(n,`${Math.round(o.timeScale??1)}\xD7`)}}}var _x={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},iw={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},sw=new Set(["pause","mute"]),yx={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},rw=s=>s<-1?-1:s>1?1:s;function ow(s,t=.09){let e=Math.abs(s);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(s)*(.38*n+.62*n*n*n)}function $f(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function aw(s){let t=s.target;return!t||t.nodeType!==1||!t.closest||s.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(s.code==="Space"||s.code==="Enter"||s.code.startsWith("Arrow"))}function bx(s=window){let t=new Set,e=new Map,n={},i=[],r={steer:0,throttle:0,boost:!1,held:!1,tap:!1,speed:null},o={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:matchMedia("(pointer: coarse)").matches?"touch":"keyboard"},a=!0,l=!0,c=!1,h=!0,f=s.document??s.ownerDocument??document,d=f.defaultView??window,m=(b,x)=>{let S=e.get(b);if(S)for(let E of[...S])E(x)},u=(b,x)=>{(a||sw.has(b))&&m(b,x)};function v(b){o.device!==b&&(o.device=b,m("device",b))}let p=b=>{for(let x of t)if(_x[x]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=r.held=r.tap=!1,r.speed=null,m("touchrelease")}function _(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let y=(b,x,S,E)=>{b.addEventListener(x,S,E),i.push(()=>b.removeEventListener(x,S,E))};y(s,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||aw(b))return;let x=_x[b.code],S=iw[b.code];!x&&!S||(a&&b.preventDefault(),!b.repeat&&(v("keyboard"),x?a&&t.add(b.code):u(S)))}),y(s,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(d,"blur",_),y(f,"visibilitychange",()=>{f.hidden&&_()}),y(s,"wheel",b=>{!a||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),u("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(s,"pointerdown",b=>{b.pointerType==="touch"&&v("touch")},{passive:!0}),y(s,"contextmenu",b=>{a&&b.preventDefault()});function w(){let b=$f(),x=null;for(let F of b)if(F&&F.connected&&(!x||F.mapping==="standard")&&(x=F,F.mapping==="standard"))break;if(!x)return null;let S=F=>x.buttons[F]?.value??0;for(let F in yx){let P=S(F)>.5;P&&!n[F]&&!h&&(v("gamepad"),u(yx[F])),n[F]=P}h=!1;let E=ow(x.axes[0]??0),T=S(15)>.5?.22:S(14)>.5?-.22:0,R=S(7),I=S(6),C=Math.abs(x.axes[3]??0)>.25?x.axes[3]:0;return(E||T||R>.05||I>.05)&&v("gamepad"),C&&u("zoom",C*.02),{steer:E||T,throttle:(R>.04?R:0)-(I>.04?I:0),boost:S(5)>.5||S(4)>.5}}return{touch:r,get enabled(){return a},get device(){return o.device},sample(){let b=w();if(!a)return o.throttle=o.steer=o.brake=0,o.boost=!1,o;let x=(p("right")?1:0)-(p("left")?1:0),S=(p("go")?1:0)-(p("back")?1:0),E=l?r:null;return x||p("left")?(o.steer=x,o.analog=!1):b?.steer?(o.steer=b.steer,o.analog=!0):E?.steer?(o.steer=E.steer,o.analog=!0):(o.steer=0,o.analog=o.device!=="keyboard"),o.throttle=rw(S||b?.throttle||E?.throttle||0),o.brake=0,o.boost=p("boost")||!!b?.boost||!!E?.boost,M(o.boost),o},on(b,x){return e.has(b)||e.set(b,new Set),e.get(b).add(x),()=>e.get(b).delete(x)},fire:u,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==a&&(b||_(),a=b,h=!0)},releaseAll:_,dispose(){_();for(let b of i)b();e.clear()}}}function Mx(s,t){let e=0,n=null,i=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function o(l,c){let h=[...s().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let f=document.activeElement;if(!h.includes(f)){h[0].focus();return}let d=f.getBoundingClientRect(),m=d.left+d.width/2,u=d.top+d.height/2,v=null,p=1e9;for(let g of h){if(g===f)continue;let _=g.getBoundingClientRect(),M=_.left+_.width/2-m,y=_.top+_.height/2-u,w=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(w<6)continue;let x=w+b*2.4;x<p&&(p=x,v=g)}v&&(v.focus(),v.scrollIntoView({block:"nearest"}),v.getAttribute("role")==="radio"&&v.parentElement===f.parentElement&&v.click())}function a(l){e=requestAnimationFrame(a);let c=null;for(let u of $f())if(u?.connected){c=u;break}if(!c)return;let h=u=>c.buttons[u]?.pressed,f=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),d=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:f||d?`${f},${d}`:""};if(n){if(m.a&&!n.a){let u=document.activeElement;u&&s().contains(u)?u.click():o(0,0)}(m.b&&!n.b||m.m&&!n.m)&&t(m.m&&!n.m),m.d&&(m.d!==n.d||l>i)&&(i=l+(m.d!==n.d?380:130),Math.abs(f)>Math.abs(d)||!d?o(f,0):o(0,d))}n=m}return{start(){n=null,e||(e=requestAnimationFrame(a))},stop(){cancelAnimationFrame(e),e=0}}}function wx(s,t){let e=ut("style",{id:"fauramin-ui"});e.textContent=Zg,document.getElementById(e.id)||document.head.append(e);let n=ut("div",{class:"fm"});s.append(n);let i=E=>{E&&(n.style.setProperty("--paint",E.color),n.style.setProperty("--paint-dark",E.dark),n.style.setProperty("--paint-ink",Zh(E.color)))},r=ox(t,i),o=px(t),a=gx(t),l=xx(t),c=vx(t),h={title:r,hud:o,pause:a,complete:l,replay:c};for(let E in h)h[E].el.inert=!0,n.append(h[E].el);let f=ut("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),M()}});r.el.append(f);let d='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',m=null,u=null,v=null,p=g();function g(){return{orbits:[],corners:[],stats:null,track:[]}}function _(E){let T=p.track,R=T[T.length-1];if(!E?.working){R&&T.push(null);return}(!R||Math.hypot(E.x-R.x,E.z-R.z)>1.5)&&T.length<12e3&&T.push({x:E.x,z:E.z})}function M(){let E=!!t.muted;E!==m&&(m=E,f.innerHTML=`${d}${E?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,f.setAttribute("aria-label",E?"Turn sound on":"Turn sound off"),a.sound(E))}let y=Mx(()=>h[u].el,E=>{u==="pause"?t.resume():u==="replay"?t.endReplay?.():u==="title"&&E&&r.first.click()}),w=matchMedia("(pointer: coarse)").matches;Xe(n,"touching",w),t.input?.on?.("device",E=>Xe(n,"touching",E==="touch")),addEventListener("keydown",E=>{E.code==="Enter"&&!E.repeat&&u&&u!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(E.preventDefault(),h[u].first?.click())});let b={el:n,get inset(){return h[u]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return u},get choice(){return r.choice},show(E){if(!h[E])return;let T=u;u=E,E==="hud"&&(T!=="pause"&&(p=g(),o.reset()),i(v?.sim?.implement?.def??r.selected().i)),T==="hud"&&E!=="hud"&&o.releaseTouch(),E==="title"?r.sync():r.stop(),E==="pause"&&a.sync(v),E==="complete"&&l.sync(v,p);for(let R in h){let I=R===E;h[R].el.classList.toggle("show",I),h[R].el.inert=!I}t.input?.setEnabled?.(E==="hud"),E==="hud"?document.activeElement?.blur?.():h[E].first?.focus({preventScroll:!0}),E==="hud"?y.stop():y.start(),M()},frame(E){v=E,M(),u==="hud"?(E.sim?.implement?.def&&S(E.sim.implement.def),_(E.sim?.implement),o.frame(E)):u==="replay"&&c.frame(E)},event(E){E.type==="orbit"&&rr(E)?p.orbits.push(E.quality??0):E.type==="corner"?p.corners.push(E.quality??0):E.type==="complete"&&(p.stats=E.stats?{...E.stats}:null),u==="hud"&&o.event(E)}},x=null;function S(E){E!==x&&(x=E,i(E))}return b}function nu(s){let t=s>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Yf=(s,t)=>{let e=s.createBuffer(1,t.length,s.sampleRate);return e.copyToChannel(t,0),e};function Zf(s,t){let e=0,n=0;for(let r of s)n+=r;n/=s.length;for(let r=0;r<s.length;r++)s[r]-=n,e+=s[r]*s[r];let i=t/Math.sqrt(e/s.length||1);for(let r=0;r<s.length;r++)s[r]*=i;return s}function Sx(s,t,e,n){let i=s.sampleRate,r=nu(n),o=120/t,a=Math.max(4,Math.round(1.7/o)),l=Math.round(a*o*i),c=new Float32Array(l),h=Math.round(.11*i),f=[];for(let v=0;v<6;v++){let p=new Float32Array(h),g=1+(r()-.5)*.07,_=r()*.3,M=0,y=0,w=0;for(let b=0;b<h;b++){let x=b/i,S=1-Math.exp(-x/.0012),E=0;E+=.5*Math.exp(-x/.026)*Math.sin(6.2832*58*g*x+_),E+=(.6+.2*e)*Math.exp(-x/.017)*Math.sin(6.2832*104*g*x),E+=(.75+.5*e)*Math.exp(-x/.0105)*Math.sin(6.2832*193*g*x),E+=(.5+.75*e)*Math.exp(-x/.0075)*Math.sin(6.2832*371*g*x+1),E+=(.16+.5*e)*Math.exp(-x/.0048)*Math.sin(6.2832*720*g*x);let T=r()*2-1;M+=.32*(T-M);let R=2*Math.sin(3.1416*1900/i);y+=R*w,w+=R*(T-y-.35*w),E+=(.5-.1*e)*Math.exp(-x/.0034)*w*.9+(.06+.22*e)*Math.exp(-x/.02)*M,p[b]=E*S}f.push(p)}let d=[1,.9,1.06,.86,1.03,.95],m=a*6,u=l/m;for(let v=0;v<m;v++){let p=d[v%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(v*u+(r()-.5)*u*.03+(v%6-2.5)*u*.008),_=f[v*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=_[M]*p}}return Yf(s,Zf(c,.2))}function iu(s,t,e,n){let i=Math.round(t*s.sampleRate),r=Math.round(.12*s.sampleRate),o=nu(n),a=new Float32Array(i+r),l=0,c=0,h=0;for(let d=0;d<i+r;d++){let m=o()*2-1;e==="white"?a[d]=m:e==="brown"?(l=l*.996+m*.06,a[d]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,a[d]=l+c+h+m*.1848)}let f=a.slice(0,i);for(let d=0;d<r;d++){let m=d/r;f[d]=a[d]*Math.sqrt(m)+a[i+d]*Math.sqrt(1-m)}return Yf(s,Zf(f,.2))}function Ex(s,t,e){let n=s.sampleRate,i=Math.round(t*n),r=nu(e),o=new Float32Array(i);for(let a=0;a<t*330;a++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,f=(l?1.5:.75)*r()**1.6,d=Math.floor(r()*i),m=Math.round(h*6*n),u=r();for(let v=0;v<m;v++){let p=v/n;o[(d+v)%i]+=f*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-u*.6)+(r()*2-1)*u)}}return Yf(s,Zf(o,.2))}function Tx(s){let t=s.sampleRate,e=Math.round(1.5*t),n=s.createBuffer(2,e,t);for(let i=0;i<2;i++){let r=nu(91+i),o=n.getChannelData(i),a=0;for(let l=0;l<e;l++){let c=l/t;a+=(.34-.2*(c/1.5))*(r()*2-1-a),o[l]=c<.012?0:a*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])o[Math.round((l+i*.004)*t)]+=.22}return n}var lw=750,cw=2150,ws=[800,1300,2e3],wn=(s,t=0,e=1)=>s<t?t:s>e?e:s,hw=(s,t,e)=>s+(t-s)*e,uw=[0,2,4,7,9],ki=s=>293.66*2**((uw[(s%5+5)%5]+12*Math.floor(s/5))/12);function Ax(s={}){let t=s.ctx??null,e=null,n=!1,i=!1,r=0,o=0,a=0,l=.5,c=0,h=0,f=0,d=0,m=0,u=-1,v=new WeakMap;function p(A,D,B=.06){let W=v.get(A);W!==void 0&&Math.abs(W-D)<Math.max(1e-4,Math.abs(D)*.004)||(v.set(A,D),A.setTargetAtTime(D,t.currentTime,B))}let g=(A,D)=>{let B=t.createGain();return B.gain.value=A,D&&B.connect(D),B},_=(A,D,B,W,V)=>{let O=t.createBiquadFilter();return O.type=A,O.frequency.value=D,O.Q.value=B,V!=null&&(O.gain.value=V),W&&O.connect(W),O},M=(A,D,B=0)=>{let W=t.createBufferSource();return W.buffer=A,W.loop=!0,W.connect(D),W.start(0,B),W};function y(){let A=t.createWaveShaper(),D=new Float32Array(1025);for(let Z=0;Z<=1024;Z++){let K=Z/512-1,ot=Math.abs(K);D[Z]=Math.sign(K)*(ot<.7?ot:.7+.22*Math.tanh((ot-.7)/.22))}A.curve=D,A.connect(t.destination);let B=t.createDynamicsCompressor();B.threshold.value=-12,B.knee.value=9,B.ratio.value=10,B.attack.value=.004,B.release.value=.22,B.connect(A);let W=_("highpass",42,.7,B),V=g(0,W),O=t.createConvolver();O.normalize=!1,O.buffer=Tx(t),O.connect(g(.16,V));let H=g(0,V),z=g(1,V),Y=g(1,V),it=g(.62,V),j=g(.42,V),rt=g(1,V);it.connect(g(.35,O)),j.connect(g(.9,O)),H.connect(g(.12,O));let mt=_("lowpass",900,.5,H),Mt=_("peaking",260,.9,mt,4),st=_("lowshelf",110,.7,Mt,0),lt=[];ws.forEach((Z,K)=>{for(let ot of[0,1]){let wt=g(0,st);lt.push({r:Z,i:K,L:ot,g:wt,s:M(Sx(t,Z,ot?.95:.12,11+K*7+ot*3),wt,K*.13)})}});let Et=iu(t,2.3,"white",5),yt=iu(t,3.7,"pink",6),zt=iu(t,4.3,"brown",7),Lt=Ex(t,3.1,8),Ft=g(0,H),Bt=t.createOscillator();Bt.type="sine",Bt.connect(Ft),Bt.start();let nt=_("bandpass",2400,9,g(1.4,Ft));M(Et,nt);let ft=g(0,H),St=_("bandpass",700,.8,ft);M(yt,St,1.1);let vt=g(0,z),_t=_("lowpass",130,.8,vt);M(zt,_t);let G=g(0,z),Dt=_("lowpass",1500,.4,_("highpass",170,.4,G)),Ct=M(Lt,Dt),Rt=g(0,z),gt=_("bandpass",620,.7,Rt);M(yt,gt,.6);let Ot=g(0,z),Pt=_("bandpass",4300,.6,Ot);M(Et,Pt,.9);let kt=g(0,Y),N=_("bandpass",520,1.3,kt),L=[1,2.004,3.01].map((Z,K)=>{let ot=t.createOscillator();return ot.type=K?"triangle":"sawtooth",ot.frequency.value=220*Z,ot.connect(g([.5,.45,.2][K],N)),ot.start(),{o:ot,m:Z}}),J=g(0,Y),at=_("bandpass",2900,1.2,J);M(Et,at,1.4);let et=g(0,rt),xt=_("lowpass",420,.3,_("highpass",90,.4,et));M(yt,xt,2);let q=g(0,rt);M(yt,_("bandpass",2600,.5,q),.3),e={master:V,engine:H,tone:mt,chest:st,layers:lt,whG:Ft,whistle:Bt,whB:nt,intakeG:ft,intake:St,rumG:vt,rum:_t,tearG:G,tear:Dt,crumb:Ct,ripG:Rt,rip:gt,strawG:Ot,pumpG:kt,pumpF:N,pump:L,hissG:J,windG:et,wind:xt,leafG:q,fx:it,bells:j,amb:rt,white:Et,pink:yt},V.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),a=t.currentTime+1.5}let w=(A,D,B,W,V)=>{A.gain.setValueAtTime(1e-4,D),A.gain.linearRampToValueAtTime(W,D+B),A.gain.exponentialRampToValueAtTime(1e-4,D+B+V)};function b(A,D,B,W,V,{type:O="sine",to:H,a:z=.002,glide:Y=V}={}){let it=t.createOscillator(),j=g(0,A);it.type=O,it.frequency.setValueAtTime(B,D),H&&it.frequency.exponentialRampToValueAtTime(H,D+Y),w(j,D,z,W,V),it.connect(j),it.start(D),it.stop(D+z+V+.05)}function x(A,D,B,W,V,O,H,{to:z,a:Y=.001,src:it=e.white}={}){let j=t.createBufferSource(),rt=g(0,A),mt=_(B,W,V,rt);j.buffer=it,j.loop=!0,z&&(mt.frequency.setValueAtTime(W,D),mt.frequency.exponentialRampToValueAtTime(z,D+H)),w(rt,D,Y,O,H),j.connect(mt),j.start(D,Math.random()*1.5),j.stop(D+Y+H+.05)}let S=(A,D,B=1)=>[187,331,524,811,1290,2070].forEach((W,V)=>b(e.fx,A,W*B*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][V],[.5,.42,.3,.22,.15,.09][V]));function E(A,D=1){b(e.fx,A,128,.85*D,.24,{to:44,glide:.12}),x(e.fx,A,"lowpass",1100,.7,.5*D,.07),S(A,D),x(e.fx,A+.075,"bandpass",1500,2,.13*D,.05),S(A+.082,D*.3,1.13),x(e.fx,A+.15,"bandpass",1900,3,.06*D,.04)}function T(A){b(e.fx,A,86,.95,.3,{to:36,glide:.16}),x(e.fx,A,"lowpass",340,.6,.75,.16,{src:e.pink}),x(e.fx,A+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),S(A,.16,.8)}function R(A,D,B=1,W=.7){b(e.bells,A,D,.34*B,W),b(e.bells,A,D*2.001,.07*B,W*1.5,{a:.006}),b(e.bells,A,D*3.93,.1*B,W*.28),b(e.bells,A,D*9.2,.03*B,.05),x(e.bells,A,"bandpass",1300,1.5,.12*B,.018)}function I(A){let D=2+Math.floor(Math.random()*4),B=2500+Math.random()*1900,W=Math.random()>.5,V=.006+Math.random()*.009,O=t.createStereoPanner();O.pan.value=Math.random()*1.6-.8,O.connect(e.amb),C(O,D*.2+1);for(let H=0;H<D;H++)b(O,A+H*(.09+Math.random()*.05),B*(1+.05*H),V,.06+Math.random()*.05,{to:B*(W?1.28:.78),a:.012})}let C=(A,D)=>{s.ctx||setTimeout(()=>A.disconnect(),D*1e3)};function F(A,D){let B=t.currentTime,W=Qh(D),V=A.type;if(V==="line"&&(r=A.streak??(W>=2?r+1:0)),V==="line"||V==="orbit"&&!rr(A)){if(V==="line"&&jh(r)){[0,2,4].forEach((z,Y)=>R(B+Y*.085,ki(z+2),.75)),R(B+.27,ki(7),.5,1.3);return}W>=2&&B-u>.9&&(u=B,R(B,ki(o++%5),W===3?.26:.17,.4));return}if(!W)return;let O=Math.min(4,Math.floor(r/5)),H=W===3?1:.5;R(B,ki(O),H),W>=2&&R(B+.085,ki(O+2),H),V==="orbit"&&W>=2&&R(B+.18,ki(O+4),H,1),W===3&&R(B+(V==="corner"?.17:.3),ki(O+5),.5,1.3)}function P(A){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,B],W)=>R(A+D,ki(B),W===6?1.05:.85,W===6?2:.8));for(let[D,B]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,A+D,B,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let k={get context(){return t},unlock(){if(!t){let A=globalThis.AudioContext??globalThis.webkitAudioContext;if(!A)return;try{t=new A({latencyHint:"interactive"})}catch{return}}e||y(),!i&&t.state==="suspended"&&t.resume&&!s.ctx&&t.resume().catch(()=>{})},frame(A){if(!e||i)return;let D=t.currentTime,B=wn(D-m,0,.1);if(B<.012)return;m=D;let W=A.mode==="title"||A.mode==="complete",V=A.mode==="complete",O=V?0:Math.abs(A.v||0),H=wn(((A.timeScale||1)-1)/3),z=A.working&&!V&&O>.15,Y=(Lt,Ft,Bt)=>Lt+(Ft-Lt)*(1-Math.exp(-B/Bt));f=Y(f,V?0:wn(A.rpm||0),.07),h=Y(h,V?0:wn(A.load||0,0,1.4),.1),c=Y(c,wn(f*(.35+.75*h)),h>c?.55:.3),d=Y(d,A.unfolding&&!V?1:0,A.unfolding?.12:.06);let it=hw(lw,cw,f)*(1+.04*H),j=wn(h),rt=it<=ws[1]?wn((it-ws[0])/(ws[1]-ws[0])):1+wn((it-ws[1])/(ws[2]-ws[1]));for(let Lt of e.layers){let Ft=wn(1-Math.abs(rt-Lt.i)),Bt=Math.sin(Ft*1.5708)*(Lt.L?Math.sin(j*1.5708):Math.cos(j*1.5708));p(Lt.g.gain,Bt,.05),p(Lt.s.playbackRate,it/Lt.r,.04)}let mt=wn(h-.55,0,.6)*wn(1.15-f);p(e.engine.gain,(W?.4:1)*(.17+.12*f+.13*j+.03*H)),p(e.tone.frequency,900+700*f+1900*j+600*H),p(e.chest.gain,8*mt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*f),p(e.intakeG.gain,.05+.16*f*(.4+.6*j));let Mt=wn(O/9.5,0,1.3),st=Math.sqrt(wn((A.width||10)/16,.2,1.5)),lt=z?Mt**.7*st:0,Et=1+.45*H,yt=W?.45:1;p(e.rumG.gain,yt*((z?.42*lt:.12*Mt)*Et),.09),p(e.rum.frequency,95+70*Mt+40*H),p(e.tearG.gain,yt*.76*lt*Et,.05),p(e.tear.frequency,900+1500*Mt+1600*H),p(e.crumb.playbackRate,.72+.36*Math.min(1,Mt)+.14*H),p(e.ripG.gain,yt*.36*lt*Et,.06),p(e.rip.frequency,420+330*Mt+220*H),p(e.strawG.gain,yt*(.05*lt+.012*Mt)*(1+H),.06);let zt=205+120*f+46*d;for(let Lt of e.pump)p(Lt.o.frequency,zt*Lt.m,.09);p(e.pumpF.frequency,zt*2.3,.09),p(e.pumpG.gain,yt*.26*d,.04),p(e.hissG.gain,yt*.06*d,.04),l+=(Math.random()-.5)*B*.9+(.5-l)*B*.25,l=wn(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*H+.3*Mt),.3),p(e.wind.frequency,260+330*l+420*H,.3),p(e.leafG.gain,.012+.02*l*l,.4),D>a&&(a=D+1.8+Math.random()*5.5,H<.3&&I(D+.02))},event(A){if(!e||i||!A)return;let D=t.currentTime,B=wn(A.quality??0);switch(A.type){case"unfold-start":x(e.fx,D,"bandpass",2300,2,.3,.03),S(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":x(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),S(D+.36,.12,.9);break;case"soil-enter":x(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":x(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":F(A,B);break;case"bump":{r=0;let W=wn((A.speed??2)/5,.2,1);E(D,.55*W),x(e.fx,D+.02,"bandpass",2700,9,.9*W,.42,{to:1250,a:.03}),x(e.fx,D+.05,"bandpass",3900,14,.6*W,.3,{to:2300,a:.04});break}case"flip":x(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":R(D,ki(0),.8,1),R(D+.14,ki(3),.8,1.2);break;case"complete":P(D+.25);break}},setMuted(A){n=!!A,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){i=!0,t&&!s.ctx&&t.suspend().catch(()=>{})},resume(){i=!1,e&&t&&!s.ctx&&t.resume().catch(()=>{})},dispose(){t&&!s.ctx&&t.close().catch(()=>{}),t=e=null}};if(!s.ctx&&typeof addEventListener=="function"){let A=()=>{if(k.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,A,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,A,!0)}return k}var Ha=Math.PI/180;function dw({vfov:s,horizon:t,line:e,frac:n,aspect:i}){let r=Math.tan(s*Ha/2),o=Math.atan((.5-t)*2*r),a=16/(n*2*r*i),l=Math.atan((e-.5)*2*r),c=a/Math.cos(l);return{up:c*Math.sin(o+l),back:c*Math.cos(o+l)+2.4,pitch:o/Ha,fov:s}}var Ss=(s,t,e)=>s+(t-s)*e;function fw(s){let t=Math.min(1,Math.max(0,(s-.6)/.9));return dw({vfov:Ss(110,84,t),horizon:Ss(.2,.17,t),line:.53,frac:Ss(.405,.215,t),aspect:s})}var Ba=[{id:"clip",lag:.055,rig:fw},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],lo={w:11,zeta:.5,kick:9,max:9},Ji=(s,t,e,n)=>e<=0?t:t+(s-t)*Math.exp(-n/e),Kf=s=>Math.atan2(Math.sin(s),Math.cos(s)),su=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.dip=0,this.dipV=0,this.dodge=new Ut,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0,this.reveal=0,this.revealT=0,this.revealGoal=null,this.revealYaw=0,this.bounds=null,this.revealPos=new X,this.revealQ=new Ve,this.e=new cn(0,0,0,"YXZ")}cycle(){return this.mode=(this.mode+1)%Ba.length,Ba[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=Ba[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}setField(t){let e=1/0,n=-1/0,i=1/0,r=-1/0;for(let[o,a]of t)e=Math.min(e,o),n=Math.max(n,o),i=Math.min(i,a),r=Math.max(r,a);this.bounds={x:(e+n)/2,z:(i+r)/2,hx:(n-e)/2,hz:(r-i)/2},this.reveal=this.revealT=0}startReveal(){this.revealT||(this.revealT=1,this.revealGoal=null)}endReveal(t){this.revealT=0,t&&(this.reveal=0)}thump(t){this.dipV=Math.max(-lo.max,this.dipV-t*lo.kick)}update(t,e,{boost:n=0,aspect:i=1,reduced:r=!1,visible:o=1}={}){this.t+=e;let a=this.camera,l=Ba[this.mode].lag;this.aspect=i;let c=Ba[this.mode].rig(i);this.back=Ji(this.back,c.back,.25,e),this.up=Ji(this.up,c.up,.25,e),this.fov=Ji(this.fov,c.fov,.25,e),this.pitch=Ji(this.pitch,c.pitch,.25,e),this.zoom=Ji(this.zoom,this.zoomT,.12,e),this.kick=Ji(this.kick,n,.3,e),this.yaw=this.yaw+Kf(t.yaw-this.yaw)*(1-Math.exp(-e/(l/(1+n*3)))),this.cine=Ji(this.cine,this.cineT,.9,e);let h=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),f=Ss(this.back*this.zoom,19,this.cine),d=Ss(this.up*this.zoom,7,this.cine),m=t.x+Math.sin(h)*f,u=t.z+Math.cos(h)*f,v=0,p=0;for(let w of this.obstacles){let b=m-w.x,x=u-w.z,S=Math.hypot(b,x)||.001,E=5;if(S<E){let T=(1-S/E)**2*E,R=Math.cos(h),I=-Math.sin(h),C=b*R+x*I>=0?1:-1;v+=R*C*T,p+=I*C*T}}this.dodge.x=Ji(this.dodge.x,v,.12,e),this.dodge.y=Ji(this.dodge.y,p,.12,e),m+=this.dodge.x,u+=this.dodge.y;for(let w=Math.min(e,.1);w>1e-6;w-=1/120){let b=Math.min(w,.008333333333333333);this.dipV+=(-lo.w*lo.w*this.dip-2*lo.zeta*lo.w*this.dipV)*b,this.dip+=this.dipV*b}let g=r?0:this.dip*(1-this.cine);a.position.set(m,d+g*d/17,u);let _=(Ss(this.pitch,13,this.cine)-g*.9)*Ha;a.rotation.set(-_,h,0,"YXZ");let M=Ss(this.fov,i>1?58:74,this.cine)+this.kick*3;this.reveal=this.revealT?Math.min(1,this.reveal+e/(r?.01:3.6)):Math.max(0,this.reveal-e/.9);let y=M;if(this.reveal>0&&this.bounds){let w=this.bounds,b=this.reveal*this.reveal*this.reveal*(this.reveal*(6*this.reveal-15)+10),x=50*Ha,S=50,E=Math.tan(S*Ha/2),T=(A,D)=>Math.max(A/(E*i)+D*Math.cos(x),D*Math.sin(x)/(E*o)+D*Math.cos(x)*.35)*1.05+6;if(this.revealGoal===null){let A=1e9;for(let D=-2;D<2;D++){let B=D*Math.PI/2+.2,W=Math.abs(D%2)===1,V=(W?T(w.hz,w.hx):T(w.hx,w.hz))+Math.abs(Kf(B-this.yaw))*6;V<A&&(A=V,this.revealGoal=B)}}r||(this.revealGoal+=e*.02),this.revealYaw=this.yaw+Kf(this.revealGoal-this.yaw);let R=this.revealYaw,I=Math.sin(R),C=Math.cos(R),F=Math.abs(C)*w.hx+Math.abs(I)*w.hz,P=Math.abs(I)*w.hx+Math.abs(C)*w.hz,k=T(F,P);this.revealPos.set(w.x+I*k*Math.cos(x),k*Math.sin(x),w.z+C*k*Math.cos(x)),this.revealQ.setFromEuler(this.e.set(-x,R,0)),a.position.lerp(this.revealPos,b),a.quaternion.slerp(this.revealQ,b),y=Ss(M,S,b)}(Math.abs(a.fov-y)>.001||a.aspect!==i)&&(a.fov=y,a.aspect=i,a.updateProjectionMatrix()),a.updateMatrixWorld()}};var mi=1/120,Jf=4,pw=1.25,mw=.35,gw=24,Es=new URLSearchParams(location.search),ru=(s,t)=>s.find(e=>e.id===t)??s[0],Ni={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin."+s,JSON.stringify(t))}catch{}}},Ts=(s,t,e)=>s+(t-s)*e,Rx=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e;function xw(){let s=document.getElementById("view"),t;try{t=new jc({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new An(62,1,.5,6e3),i=new su(n),r=bx(window),o=Ax(),a=Es.get("quality")??Ni.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=Ni.get("muted",!1),c=Ni.get("assist","soft"),h=Ni.get("touch","simple"),f=new bh,d=()=>h==="simple"&&r.device==="touch"&&!b&&!x&&!D,m={fieldId:Es.get("field")??Ni.get("field","windrow"),tractorId:Es.get("tractor")??"verdant",implementId:Es.get("implement")??"talon16"},u,v,p,g,_,M,y,w,b=null,x=null,S="title",E=0,T=0,R=1,I=!1,C=0,F=60,P=1,k=0,A=!1,D=null,B=0,W=0,V=new X,O={x:0,z:0,yaw:0,v:0},H=-1,z={on:!1,seen:!1,id:null,idle:0,area:0,dist:0,angle:0,sx:.5,sy:.5,p:new X,v:new X};function Y(){for(let q of[p,v,M,y,g,_])q?.dispose?.()}function it(){Y();let q=ru(eh,m.fieldId),Z=ru(Fd,m.tractorId),K=ru(Ud,m.implementId);w=new Sa({fieldDef:q,tractorDef:Z,implementDef:K}),w.assist.mode=c,u=new Ns,v=Rg({renderer:t,scene:u,fieldDef:q,quality:a}),p=rg({renderer:t,scene:u,fieldSim:w.field,fieldDef:q,quality:a}),g=$g({scene:u,quality:a}),_=Yg({scene:u,quality:a}),M=Cf(Z),y=kf(K,Z),u.add(M.group,y.group),i.obstacles=q.obstacles,i.setField(q.polygon),x=null,H=-1,z.id=null,E=0,f.reset(),lt()}function j(q){H<0||S!=="play"||(H+=q,(A||H>.9)&&i.startReveal(),(A||H>6.4)&&rt())}function rt(){H=-1,i.startReveal(),Et("complete")}let mt=()=>{S==="play"&&H>1.2&&rt()};function Mt(q,Z){let K=q.field,ot=q.implement;if(z.on=!1,z.idle=q.score.stats.area>z.area+.001?0:z.idle+Z,z.area=q.score.stats.area,S!=="play"||x||q.finished||K.progress<.9||z.idle<1)return z;let wt=null,$=1e9;for(let bt of K.remainingPatches()){let Tt=(bt.maxX-bt.minX)*(bt.maxZ-bt.minZ),It=Tt<bt.area*3+4,Nt=It?Math.max(bt.minX,Math.min(bt.maxX,ot.x)):bt.x,Zt=It?Math.max(bt.minZ,Math.min(bt.maxZ,ot.z)):bt.z,At=Math.hypot(Nt-ot.x,Zt-ot.z)*(z.id&&Math.hypot(bt.x-z.id.x,bt.z-z.id.z)<3?.7:1);At<$&&($=At,wt={x:Nt,z:Zt,id:bt})}if(!wt)return z;z.id={x:wt.id.x,z:wt.id.z},z.dist=Math.hypot(wt.x-ot.x,wt.z-ot.z),z.on=z.dist>ot.def.width*.75,z.p.set(wt.x,1.2,wt.z).project(n),z.v.set(wt.x,1.2,wt.z).applyMatrix4(n.matrixWorldInverse);let ct=z.v.z<0&&Math.abs(z.p.x)<.88&&z.p.y<.62&&z.p.y>-.6;return n.getWorldDirection(z.v),z.angle=Math.atan2(wt.x-O.x,-(wt.z-O.z))-Math.atan2(z.v.x,-z.v.z),z.seen=ct,z.sx=(z.p.x+1)/2,z.sy=(1-z.p.y)/2,z}function st(){return x??w}function lt(){let q=st().vehicle;i.snap({x:q.x,z:q.z,yaw:q.yaw})}function Et(q){S=q,i.cineT=q==="title"?1:0,Bt.show(q==="play"?"hud":q),r.setTouch?.(q==="play"),q==="pause"?o.suspend():o.resume(),Lt(q==="play"||q==="replay")}let yt=null,zt=!1;function Lt(q){zt=q,q?!yt&&navigator.wakeLock&&r.device==="touch"&&!document.hidden&&navigator.wakeLock.request("screen").then(Z=>{if(!zt)return Z.release();yt=Z,Z.addEventListener("release",()=>{yt===Z&&(yt=null)})}).catch(()=>{}):(yt?.release?.().catch(()=>{}),yt=null)}let Ft={tractors:Fd,implements:Ud,fields:eh,input:r,choice:m,get quality(){return a},get muted(){return l},get assist(){return c},get touchMode(){return h},preview(q){m={...m,...q},Ft.choice=m,it(),b=Ea(w),i.cine=1},start(q={}){m={...m,...q},Ft.choice=m,Ni.set("field",m.fieldId),o.unlock(),it(),b=Es.has("auto")?Ea(w):null,I=!1,R=1,Et("play"),i.cine=e?0:.7,s.focus?.()},resume(){S==="pause"&&Et("play")},pause(){S==="play"&&Et("pause")},restart(){Ft.start()},menu(){I=!1,Ft.preview({}),Et("title")},setAssist(q){c=q,Ni.set("assist",q),w.assist.mode=q},setTouchMode(q){h=q,Ni.set("touch",q),r.releaseAll(),w.implement.targetUnfold&&w.vehicle.dist>1&&(f.started=!0)},setQuality(q){a=q,Ni.set("quality",q)},setMuted(q){l=q,Ni.set("muted",q),o.setMuted(q)},replay(){i.endReveal(!0),x=w.makeReplay(),p.reset(),g.reset(),E=0,lt(),Et("replay")},endReplay(){nt()}},Bt=wx(document.getElementById("ui"),Ft);o.setMuted(l);function nt(){if(x){for(;!x.finished;)x.step(mi),x.strokes.length>2e3&&ft(x,!0);ft(x,!0),p.syncFromSim?.(),x=null,i.startReveal(),Et("complete")}}function ft(q,Z){if(q.strokes.length){if(Z)p.paintMany(q.strokes,{dry:!0});else for(let K of q.strokes)p.paint(K);q.strokes.length=0}}let St=()=>S==="play";r.on("fold",()=>St()&&w.implement.toggleFold()),r.on("lower",()=>St()&&w.implement.toggleLower()),r.on("lower",mt),r.on("thumb",mt),s.addEventListener("pointerdown",mt),addEventListener("keydown",q=>{q.code!=="Enter"||q.repeat||S!=="play"||H<=1.2||(q.preventDefault(),q.stopImmediatePropagation(),mt())}),r.on("cruise",()=>{St()&&(I=!I)}),r.on("camera",()=>{(S==="play"||S==="replay")&&i.cycle()}),r.on("assist",()=>{St()&&Ft.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{St()&&(w.vehicle.reset(w.field.def?.start??ru(eh,m.fieldId).start),w.implement.reset(w.vehicle),lt())}),r.on("pause",()=>{S==="play"?Ft.pause():S==="pause"?Ft.resume():S==="replay"&&nt()}),r.on("mute",()=>Ft.setMuted(!l)),r.on("zoom",q=>{(S==="play"||S==="replay")&&i.addZoom(q)}),addEventListener("blur",()=>{S==="play"&&!A&&Ft.pause()});let vt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function _t(q){if(vt.pilot=!1,D)return Object.assign(vt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},D);if(b&&!x)return Object.assign(vt,{boost:!1,brake:0,analog:!0},b.controls(q));if(d())return r.sample(),I=!1,Object.assign(vt,f.controls(r.touch,w,q)),r.touch.tap=!1,vt;let Z=r.sample();return Object.assign(vt,Z),I&&(Z.throttle<-.1||Z.brake>.1?I=!1:vt.throttle=1),vt}function G(q){let Z=st(),K=1;if(S==="replay")K=Math.max(6,w.time/gw);else if(b)K=S==="play"?Number(Es.get("speed")??1):1;else if(S==="play"){let wt=_t(q*R);C=Math.abs(wt.steer)>.3&&!w.assist.state.engaged?mw:C-q,K=d()?f.pace:wt.boost?C>0?pw:Jf:1}R=Ts(R,K,1-Math.exp(-q/(K<R?.09:.18))),E+=q*R;let ot=Math.min(Math.floor(E/mi),S==="replay"?2400:240);for(E-=ot*mi,E>mi*4&&(E=0);ot-- >0&&!Z.finished;)x?x.step(mi):(b&&_t(mi),w.step(vt,mi));ft(Z);for(let wt of Z.events)kt(wt,Z);Z.events.length=0,x?.finished&&(i.revealT?i.reveal>=1&&nt():(ft(x,!0),p.syncFromSim?.(),i.startReveal()))}function Dt(q,Z,K){if(q.type==="lower")i.thump(.55*K),M.jolt(.95*K,.42*K);else if(q.type==="lift")i.thump(-.12*K),M.jolt(-.3*K,-.25*K);else if(q.type==="wing-down"){let ot=q.section[0]==="R"?1:-1,wt=K*Math.min(1.2,.5+(q.speed??1)*.25);i.thump(.4*wt),M.jolt(.35*wt,0,ot*.3*wt),y.jolt(ot*.5*wt,.5*wt)}}function Ct(q,Z){let K=Z.implement,ot=K.flatSegments(),wt=Math.cos(K.yaw),$=-Math.sin(K.yaw),ct=(q.x-K.x)*wt+(q.z-K.z)*$>=0?1:-1,bt=ct>0?ot[ot.length-1].b:ot[0].a,Tt={yaw:K.yaw,tipX:K.x+wt*bt,tipZ:K.z+$*bt,side:ct,quality:q.quality};if(q.type==="orbit")return Tt.radius=w.fieldDef.obstacles[q.pole].keepR,Tt;let It=w.fieldDef.polygon,Nt=It.findIndex(([Zt,At])=>Math.hypot(Zt-q.x,At-q.z)<.1);return Nt<0||(Tt.edges=[It[(Nt+1)%It.length],It[(Nt+It.length-1)%It.length]].map(([Zt,At])=>{let ce=Math.hypot(Zt-q.x,At-q.z);return[(Zt-q.x)/ce,(At-q.z)/ce]})),Tt}let Rt=1,gt=0,Ot=0;function Pt(q){let Z=q.score.stats,K=Z.area-gt,ot=Z.overlapArea-Ot;return gt=Z.area,Ot=Z.overlapArea,K<0||ot<0?Rt=1:K+ot>0&&(Rt=Ts(Rt,K/(K+ot),.3)),Rt}function kt(q,Z){if(S==="title")return;x||(Bt.event(q),o.event(q));let K=Z.implement,ot=Math.min(1.25,.55+K.def.width/32);if(x||Dt(q,K,ot),q.type==="lower")g.burst("drop",K.x,K.z,{yaw:K.yaw,width:K.def.width});else if(q.type==="lift")g.burst("lift",K.x,K.z);else if(q.type==="wing-down"){let wt=K.def.sections.find($=>$.id===q.section);wt&&g.burst("shake",K.x,K.z,{yaw:K.yaw,a:wt.a,b:wt.b})}else q.type==="bump"?i.thump(Math.min(1,q.speed/6)):(q.type==="corner"||q.type==="orbit")&&q.quality>.85?g.burst("perfect",q.x,q.z,Ct(q,Z)):q.type==="complete"&&!x&&(p.syncFromSim?.(),g.burst("complete",Z.vehicle.x,Z.vehicle.z,{polygon:w.fieldDef.polygon}),p.setHighlight?.(null),H=0)}function N(q){T+=q,j(q),S!=="pause"&&S!=="complete"&&G(q);let Z=st(),K=Z.vehicle,ot=Z.implement,wt=Math.min(1,E/mi),$=K.prev??K,ct=ot.prev??ot;O.x=Ts($.x,K.x,wt),O.z=Ts($.z,K.z,wt),O.yaw=Rx($.yaw,K.yaw,wt),O.v=K.v,M.group.position.set(O.x,0,O.z),M.group.rotation.y=O.yaw;let bt=Ts(ct.x,ot.x,wt),Tt=Ts(ct.z,ot.z,wt),It=Rx(ct.yaw,ot.yaw,wt);y.group.position.set(bt,0,Tt),y.group.rotation.y=It;let Nt=S==="pause"?0:q*R;M.update(K,Nt),y.update(ot,K,Nt),i.update(O,q,{boost:Math.min(1,(R-1)/(Jf-1)),aspect:n.aspect0??1,reduced:e,visible:1-W/innerHeight}),W=Ts(W,Bt.inset??0,1-Math.exp(-q/.2)),W>1?n.setViewOffset(innerWidth,innerHeight,0,W/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),g.pose(bt,Tt,It,K.v,K.load,ot),ot.working&&g.emitSoil(bt,Tt,It,ot.def?.width??10,K.v,ot.segments(),Pt(Z)),M.exhaustPoint&&(M.exhaustPoint(V),g.emitExhaust(V.x,V.y,V.z,K.load,K.power));let Zt={dt:Nt,time:T,camera:n,focus:O};v.update(Zt),Zt.time=Z.time,p.update(Zt),g.update(Nt,n),_.update({dt:q,sim:Z,visible:S==="play"&&!x&&!b&&R<1.5,raised:d()}),w.field.progress>.9&&!x&&S==="play"&&(B&31)===0&&p.setHighlight?.(w.field.remainingPatches()),Bt.frame({sim:Z,speedKmh:Math.abs(K.v)*3.6,timeScale:R,paused:S==="pause",assist:c,cruise:I,fps:F,mode:S,finale:H>.6,finder:Mt(Z,Nt),easy:d()?f:null}),o.frame({rpm:K.rpm,load:K.load,v:K.v,working:ot.working,width:ot.def?.width??10,unfolding:Object.values(ot.wings).some(At=>At.t>.001&&At.t<.999),timeScale:S==="replay"?Math.min(R,Jf):R,mode:S}),t.render(u,n),B++}function L(){let q=innerWidth,Z=innerHeight;n.aspect0=q/Z,P=Math.min(devicePixelRatio||1,a==="low"?1.25:2)*J,t.setPixelRatio(P),t.setSize(q,Z,!1)}let J=1;function at(q){F=Ts(F,1/Math.max(q,.001),.05),k=F<45?k+q:0,k>2.5&&J>.55&&(J*=.82,k=0,L())}addEventListener("resize",L),Ft.preview({}),Et("title"),L(),(Es.has("play")||Es.has("auto"))&&Ft.start();let et=performance.now();function xt(q){if(requestAnimationFrame(xt),A)return;let Z=Math.min(.05,(q-et)/1e3);et=q,!document.hidden&&(at(Z),N(Z))}requestAnimationFrame(xt),window.__game={api:Ft,rig:i,renderer:t,finder:z,easy:f,input:r,get fx(){return g},get sim(){return w},get mode(){return S},get surface(){return p},get guide(){return _},get fps(){return F},get timeScale(){return R},get replaying(){return x},manual(q){A=q,et=performance.now()},frame:N,setForced(q){D=q},setPilot(q){b=q?Ea(w):null},pilotFor:Ea,run(q,Z=1/60){for(let K=0;K<q;K+=Z)N(Z)},fastForward(q){for(let Z=0;Z<q/mi&&!w.finished;Z++)_t(mi),w.step(vt,mi),(Z&4095)===0&&ft(w,!0);ft(w,!0);for(let Z of w.events)kt(Z,w);w.events.length=0,lt()}}}xw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
