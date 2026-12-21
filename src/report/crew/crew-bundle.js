/*! NightProof Handover client bundle.
 * Contains: React 19.3.1 and react-dom (MIT, (c) Meta Platforms, Inc. and affiliates),
 * Three.js 0.188.0 (MIT, (c) Three.js authors),
 * @meowsora/bloub 2.0.1 flat entry BloubBot and shared engine (MIT).
 * No plush assets (PolyForm Noncommercial) are included.
 *
 * MIT License
 * 
 * Copyright (c) 2026 Jérémy Perret
 * Copyright (c) 2026 MeowSora
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
"use strict";(()=>{var DA=Object.create;var qp=Object.defineProperty;var LA=Object.getOwnPropertyDescriptor;var OA=Object.getOwnPropertyNames;var UA=Object.getPrototypeOf,IA=Object.prototype.hasOwnProperty;var PA=(e,t,n)=>t in e?qp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var rs=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var BA=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of OA(t))!IA.call(e,s)&&s!==n&&qp(e,s,{get:()=>t[s],enumerable:!(i=LA(t,s))||i.enumerable});return e};var da=(e,t,n)=>(n=e!=null?DA(UA(e)):{},BA(t||!e||!e.__esModule?qp(n,"default",{value:e,enumerable:!0}):n,e));var je=(e,t,n)=>PA(e,typeof t!="symbol"?t+"":t,n);var hv=rs(Zt=>{"use strict";var Jp=Symbol.for("react.transitional.element"),zA=Symbol.for("react.portal"),FA=Symbol.for("react.fragment"),HA=Symbol.for("react.strict_mode"),GA=Symbol.for("react.profiler"),VA=Symbol.for("react.consumer"),kA=Symbol.for("react.context"),XA=Symbol.for("react.forward_ref"),WA=Symbol.for("react.suspense"),qA=Symbol.for("react.memo"),sv=Symbol.for("react.lazy"),YA=Symbol.for("react.activity"),ZA=Symbol.for("react.view_transition"),tv=Symbol.iterator;function JA(e){return e===null||typeof e!="object"?null:(e=tv&&e[tv]||e["@@iterator"],typeof e=="function"?e:null)}var av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rv=Object.assign,ov={};function $r(e,t,n){this.props=e,this.context=t,this.refs=ov,this.updater=n||av}$r.prototype.isReactComponent={};$r.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};$r.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function lv(){}lv.prototype=$r.prototype;function Kp(e,t,n){this.props=e,this.context=t,this.refs=ov,this.updater=n||av}var Qp=Kp.prototype=new lv;Qp.constructor=Kp;rv(Qp,$r.prototype);Qp.isPureReactComponent=!0;var ev=Array.isArray;function Zp(){}var Le={H:null,A:null,T:null,S:null},cv=Object.prototype.hasOwnProperty;function jp(e,t,n){var i=n.ref;return{$$typeof:Jp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function KA(e,t){return jp(e.type,t,e.props)}function $p(e){return typeof e=="object"&&e!==null&&e.$$typeof===Jp}function QA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var nv=/\/+/g;function Yp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?QA(""+e.key):t.toString(36)}function jA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Zp,Zp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function jr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Jp:case zA:r=!0;break;case sv:return r=e._init,jr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Yp(e,0):i,ev(s)?(n="",r!=null&&(n=r.replace(nv,"$&/")+"/"),jr(s,t,n,"",function(c){return c})):s!=null&&($p(s)&&(s=KA(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(nv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(ev(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Yp(i,l),r+=jr(i,t,n,a,s);else if(l=JA(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Yp(i,l++),r+=jr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return jr(jA(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Vu(e,t,n){if(e==null)return e;var i=[],s=0;return jr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function $A(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var iv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function uv(e){var t=Le.T,n={};n.types=t!==null?t.types:null,Le.T=n;try{var i=e(),s=Le.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Zp,iv)}catch(a){iv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Le.T=t}}function fv(e){var t=Le.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else uv(fv.bind(null,e))}var tw={map:Vu,forEach:function(e,t,n){Vu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Vu(e,function(){t++}),t},toArray:function(e){return Vu(e,function(t){return t})||[]},only:function(e){if(!$p(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Zt.Activity=YA;Zt.Children=tw;Zt.Component=$r;Zt.Fragment=FA;Zt.Profiler=GA;Zt.PureComponent=Kp;Zt.StrictMode=HA;Zt.Suspense=WA;Zt.ViewTransition=ZA;Zt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;Zt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};Zt.addTransitionType=fv;Zt.cache=function(e){return function(){return e.apply(null,arguments)}};Zt.cacheSignal=function(){return null};Zt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=rv({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!cv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return jp(e.type,s,i)};Zt.createContext=function(e){return e={$$typeof:kA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:VA,_context:e},e};Zt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)cv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return jp(e,a,s)};Zt.createRef=function(){return{current:null}};Zt.forwardRef=function(e){return{$$typeof:XA,render:e}};Zt.isValidElement=$p;Zt.lazy=function(e){return{$$typeof:sv,_payload:{_status:-1,_result:e},_init:$A}};Zt.memo=function(e,t){return{$$typeof:qA,type:e,compare:t===void 0?null:t}};Zt.startTransition=uv;Zt.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};Zt.use=function(e){return Le.H.use(e)};Zt.useActionState=function(e,t,n){return Le.H.useActionState(e,t,n)};Zt.useCallback=function(e,t){return Le.H.useCallback(e,t)};Zt.useContext=function(e){return Le.H.useContext(e)};Zt.useDebugValue=function(){};Zt.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};Zt.useEffect=function(e,t){return Le.H.useEffect(e,t)};Zt.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};Zt.useId=function(){return Le.H.useId()};Zt.useImperativeHandle=function(e,t,n){return Le.H.useImperativeHandle(e,t,n)};Zt.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};Zt.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};Zt.useMemo=function(e,t){return Le.H.useMemo(e,t)};Zt.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};Zt.useReducer=function(e,t,n){return Le.H.useReducer(e,t,n)};Zt.useRef=function(e){return Le.H.useRef(e)};Zt.useState=function(e){return Le.H.useState(e)};Zt.useSyncExternalStore=function(e,t,n){return Le.H.useSyncExternalStore(e,t,n)};Zt.useTransition=function(){return Le.H.useTransition()};Zt.version="19.3.1"});var Bl=rs(($U,dv)=>{"use strict";dv.exports=hv()});var bv=rs(He=>{"use strict";function im(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<ku(s,t))e[i]=t,e[n]=s,n=i;else break t}}function os(e){return e.length===0?null:e[0]}function Wu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>ku(o,n))l<s&&0>ku(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>ku(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function ku(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}He.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(pv=performance,He.unstable_now=function(){return pv.now()}):(tm=Date,mv=tm.now(),He.unstable_now=function(){return tm.now()-mv});var pv,tm,mv,Ps=[],pa=[],ew=1,Ti=null,Nn=3,sm=!1,zl=!1,Fl=!1,am=!1,yv=typeof setTimeout=="function"?setTimeout:null,vv=typeof clearTimeout=="function"?clearTimeout:null,gv=typeof setImmediate<"u"?setImmediate:null;function Xu(e){for(var t=os(pa);t!==null;){if(t.callback===null)Wu(pa);else if(t.startTime<=e)Wu(pa),t.sortIndex=t.expirationTime,im(Ps,t);else break;t=os(pa)}}function rm(e){if(Fl=!1,Xu(e),!zl)if(os(Ps)!==null)zl=!0,eo||(eo=!0,to());else{var t=os(pa);t!==null&&om(rm,t.startTime-e)}}var eo=!1,Hl=-1,xv=5,Sv=-1;function Mv(){return am?!0:!(He.unstable_now()-Sv<xv)}function em(){if(am=!1,eo){var e=He.unstable_now();Sv=e;var t=!0;try{t:{zl=!1,Fl&&(Fl=!1,vv(Hl),Hl=-1),sm=!0;var n=Nn;try{e:{for(Xu(e),Ti=os(Ps);Ti!==null&&!(Ti.expirationTime>e&&Mv());){var i=Ti.callback;if(typeof i=="function"){Ti.callback=null,Nn=Ti.priorityLevel;var s=i(Ti.expirationTime<=e);if(e=He.unstable_now(),typeof s=="function"){Ti.callback=s,Xu(e),t=!0;break e}Ti===os(Ps)&&Wu(Ps),Xu(e)}else Wu(Ps);Ti=os(Ps)}if(Ti!==null)t=!0;else{var a=os(pa);a!==null&&om(rm,a.startTime-e),t=!1}}break t}finally{Ti=null,Nn=n,sm=!1}t=void 0}}finally{t?to():eo=!1}}}var to;typeof gv=="function"?to=function(){gv(em)}:typeof MessageChannel<"u"?(nm=new MessageChannel,_v=nm.port2,nm.port1.onmessage=em,to=function(){_v.postMessage(null)}):to=function(){yv(em,0)};var nm,_v;function om(e,t){Hl=yv(function(){e(He.unstable_now())},t)}He.unstable_IdlePriority=5;He.unstable_ImmediatePriority=1;He.unstable_LowPriority=4;He.unstable_NormalPriority=3;He.unstable_Profiling=null;He.unstable_UserBlockingPriority=2;He.unstable_cancelCallback=function(e){e.callback=null};He.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):xv=0<e?Math.floor(1e3/e):5};He.unstable_getCurrentPriorityLevel=function(){return Nn};He.unstable_next=function(e){switch(Nn){case 1:case 2:case 3:var t=3;break;default:t=Nn}var n=Nn;Nn=t;try{return e()}finally{Nn=n}};He.unstable_requestPaint=function(){am=!0};He.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Nn;Nn=e;try{return t()}finally{Nn=n}};He.unstable_scheduleCallback=function(e,t,n){var i=He.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:ew++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,im(pa,e),os(Ps)===null&&e===os(pa)&&(Fl?(vv(Hl),Hl=-1):Fl=!0,om(rm,n-i))):(e.sortIndex=s,im(Ps,e),zl||sm||(zl=!0,eo||(eo=!0,to()))),e};He.unstable_shouldYield=Mv;He.unstable_wrapCallback=function(e){var t=Nn;return function(){var n=Nn;Nn=t;try{return e.apply(this,arguments)}finally{Nn=n}}}});var Tv=rs((eI,Ev)=>{"use strict";Ev.exports=bv()});var Rv=rs(Dn=>{"use strict";var nw=Bl();function wv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ma(){}var Fn={d:{f:ma,r:function(){throw Error(wv(522))},D:ma,C:ma,L:ma,m:ma,X:ma,S:ma,M:ma},p:0,findDOMNode:null},iw=Symbol.for("react.portal"),sw=Symbol.for("react.recoverable"),Av=Symbol.for("react.optimistic_key");function aw(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:iw,key:i==null?null:i===Av?Av:""+i,children:e,containerInfo:t,implementation:n}}var Gl=nw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fn;Dn.browser=function(e){return{$$typeof:sw,_reason:e}};Dn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(wv(299));return aw(e,t,null,n)};Dn.flushSync=function(e){var t=Gl.T,n=Fn.p;try{if(Gl.T=null,Fn.p=2,e)return e()}finally{Gl.T=t,Fn.p=n,Fn.d.f()}};Dn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Fn.d.C(e,t))};Dn.prefetchDNS=function(e){typeof e=="string"&&Fn.d.D(e)};Dn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=qu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Fn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Dn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=qu(t.as,t.crossOrigin);Fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Fn.d.M(e)};Dn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=qu(n,t.crossOrigin);Fn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Dn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=qu(t.as,t.crossOrigin);Fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Fn.d.m(e)};Dn.requestFormReset=function(e){Fn.d.r(e)};Dn.unstable_batchedUpdates=function(e,t){return e(t)};Dn.useFormState=function(e,t,n){return Gl.H.useFormState(e,t,n)};Dn.useFormStatus=function(){return Gl.H.useHostTransitionStatus()};Dn.version="19.3.1"});var Dv=rs((iI,Nv)=>{"use strict";function Cv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cv)}catch(e){console.error(e)}}Cv(),Nv.exports=Rv()});var _b=rs(Rh=>{"use strict";var un=Tv(),gS=Bl(),rw=Dv();function $(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _S(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Rc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function yS(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function vS(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Lv(e){if(Rc(e)!==e)throw Error($(188))}function ow(e){var t=e.alternate;if(!t){if(t=Rc(e),t===null)throw Error($(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Lv(s),e;if(a===i)return Lv(s),t;a=a.sibling}throw Error($(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error($(189))}}if(n.alternate!==i)throw Error($(190))}if(n.tag!==3)throw Error($(188));return n.stateNode.current===n?e:t}function xS(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=xS(e),t!==null)return t;e=e.sibling}return null}function ei(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ei(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Nr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ov(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function SS(e){var t=[null,null],n=Nr(e);return n===null||MS(t,e,n.child,{foundSelf:!1}),t}function MS(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&MS(e,t,n.child,i))return!0;n=n.sibling}return!1}function cn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error($(559))}}var lo=null,Fm=null;function lw(e,t,n){return e===n?!0:e===t?(lo=e,!0):!1}function cw(e,t,n){return e===n?(Fm=e,!1):e===t?(Fm!==null&&(lo=e),!0):!1}function Uv(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Hm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ne=Object.assign,uw=Symbol.for("react.element"),Yu=Symbol.for("react.transitional.element"),Zl=Symbol.for("react.portal"),co=Symbol.for("react.fragment"),bS=Symbol.for("react.strict_mode"),Gm=Symbol.for("react.profiler"),ES=Symbol.for("react.consumer"),ds=Symbol.for("react.context"),K0=Symbol.for("react.forward_ref"),Vm=Symbol.for("react.suspense"),km=Symbol.for("react.suspense_list"),Q0=Symbol.for("react.memo"),va=Symbol.for("react.lazy"),Xm=Symbol.for("react.activity"),fw=Symbol.for("react.legacy_hidden"),hw=Symbol.for("react.memo_cache_sentinel"),Wm=Symbol.for("react.view_transition"),dw=Symbol.for("react.recoverable"),Iv=Symbol.iterator;function Vl(e){return e===null||typeof e!="object"?null:(e=Iv&&e[Iv]||e["@@iterator"],typeof e=="function"?e:null)}var pw=Symbol.for("react.client.reference");function qm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case co:return"Fragment";case Gm:return"Profiler";case bS:return"StrictMode";case Vm:return"Suspense";case km:return"SuspenseList";case Xm:return"Activity";case Wm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Zl:return"Portal";case ds:return e.displayName||"Context";case ES:return(e._context.displayName||"Context")+".Consumer";case K0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Q0:return t=e.displayName||null,t!==null?t:qm(e.type)||"Memo";case va:t=e._payload,e=e._init;try{return qm(e(t))}catch{}}return null}var Jl=Array.isArray,kt=gS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=rw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_r={pending:!1,data:null,method:null,action:null},Ym=[],uo=-1;function xs(e){return{current:e}}function Mn(e){0>uo||(e.current=Ym[uo],Ym[uo]=null,uo--)}function Ie(e,t){uo++,Ym[uo]=e.current,e.current=t}var _s=xs(null),hc=xs(null),Ra=xs(null),Uf=xs(null);function If(e,t){switch(Ie(Ra,t),Ie(hc,e),Ie(_s,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Jx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Jx(t),e=q1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Mn(_s),Ie(_s,e)}function Do(){Mn(_s),Mn(hc),Mn(Ra)}function Zm(e){var t=e.memoizedState;t!==null&&(Go._currentValue=t.memoizedState,Ie(Uf,e)),t=_s.current;var n=q1(t,e.type);t!==n&&(Ie(hc,e),Ie(_s,n))}function Pf(e){hc.current===e&&(Mn(_s),Mn(hc)),Uf.current===e&&(Mn(Uf),Go._currentValue=_r)}var lm,Pv;function _a(e){if(lm===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);lm=t&&t[1]||"",Pv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lm+e+Pv}var cm=!1;function um(e,t){if(!e||cm)return"";cm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(y){var u=y}Reflect.construct(e,[],p)}else{try{p.call()}catch(y){u=y}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(y){u=y}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(y){if(y&&u&&typeof y.stack=="string")return[y.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{cm=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?_a(n):""}function mw(e,t){switch(e.tag){case 26:case 27:case 5:return _a(e.type);case 16:return _a("Lazy");case 13:return e.child!==t&&t!==null?_a("Suspense Fallback"):_a("Suspense");case 19:return _a("SuspenseList");case 0:case 15:return um(e.type,!1);case 11:return um(e.type.render,!1);case 1:return um(e.type,!0);case 31:return _a("Activity");case 30:return _a("ViewTransition");default:return""}}function Bv(e){try{var t="",n=null;do t+=mw(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Jm=Object.prototype.hasOwnProperty,j0=un.unstable_scheduleCallback,fm=un.unstable_cancelCallback,gw=un.unstable_shouldYield,_w=un.unstable_requestPaint,di=un.unstable_now,yw=un.unstable_getCurrentPriorityLevel,TS=un.unstable_ImmediatePriority,AS=un.unstable_UserBlockingPriority,Bf=un.unstable_NormalPriority,vw=un.unstable_LowPriority,wS=un.unstable_IdlePriority,xw=un.log,Sw=un.unstable_setDisableYieldValue,Cc=null,pi=null;function Ma(e){if(typeof xw=="function"&&Sw(e),pi&&typeof pi.setStrictMode=="function")try{pi.setStrictMode(Cc,e)}catch{}}var mi=Math.clz32?Math.clz32:Ew,Mw=Math.log,bw=Math.LN2;function Ew(e){return e>>>=0,e===0?32:31-(Mw(e)/bw|0)|0}var Zu=256,Ju=262144,Ku=4194304;function hr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ch(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=hr(i):(r&=o,r!==0?s=hr(r):n||(n=o&~e,n!==0&&(s=hr(n))))):(o=i&~a,o!==0?s=hr(o):r!==0?s=hr(r):n||(n=i&~e,n!==0&&(s=hr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Nc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function RS(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-mi(n),s=1<<i;t|=e[i],n&=~s}return t}function Tw(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function CS(){var e=Ku;return Ku<<=1,(Ku&62914560)===0&&(Ku=4194304),e}function hm(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Dc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Aw(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-mi(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&NS(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function NS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-mi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function DS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-mi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function LS(e,t){var n=t&-t;return n=(n&42)!==0?1:$0(n),(n&(e.suspendedLanes|t))!==0?0:n}function $0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function OS(){var e=me.p;return e!==0?e:(e=window.event,e===void 0?32:pb(e.type))}function zv(e,t){var n=me.p;try{return me.p=e,t()}finally{me.p=n}}var Js=Math.random().toString(36).slice(2),xn="__reactFiber$"+Js,ni="__reactProps$"+Js,Xo="__reactContainer$"+Js,Fv="__reactEvents$"+Js,ww="__reactListeners$"+Js,Rw="__reactHandles$"+Js,Hv="__reactResources$"+Js,Lc="__reactMarker$"+Js,zf="__reactLoad$"+Js;function uh(e){delete e[xn],delete e[ni],delete e[ww],delete e[Rw]}function mr(e){var t;if(t=e[xn])return t;for(var n=e.parentNode;n;){if(t=n[Xo]||n[xn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=iS(e);e!==null;){if(n=e[xn])return n;e=iS(e)}return t}e=n,n=e.parentNode}return null}function Wo(e){if(e=e[xn]||e[Xo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Kl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error($(33))}function So(e){var t=e[Hv];return t||(t=e[Hv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function _n(e){e[Lc]=!0}function US(e){e[zf]=void 0}var IS=new Set,PS={};function Dr(e,t){Lo(e,t),Lo(e+"Capture",t)}function Lo(e,t){for(PS[e]=t,e=0;e<t.length;e++)IS.add(t[e])}var Cw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gv={},Vv={};function Nw(e){return Jm.call(Vv,e)?!0:Jm.call(Gv,e)?!1:Cw.test(e)?Vv[e]=!0:(Gv[e]=!0,!1)}var he=!1;function kv(){var e=he;return he=!1,e}function mf(e,t,n){if(Nw(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Qu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Bs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ci(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function BS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Dw(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Km(e){if(!e._valueTracker){var t=BS(e)?"checked":"value";e._valueTracker=Dw(e,t,""+e[t])}}function zS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=BS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var Lw=/[\n"\\]/g;function Ni(e){return e.replace(Lw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Qm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ci(t)):e.value!==""+ci(t)&&(e.value=""+ci(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?dm(e,ci(e.value)):dm(e,ci(t)):n!=null?dm(e,ci(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ci(o):e.removeAttribute("name")}function FS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Km(e);return}n=n!=null?""+ci(n):"",t=t!=null?""+ci(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Km(e)}function dm(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Mo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ci(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function HS(e,t,n){if(t!=null&&(t=""+ci(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ci(n):""}function GS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error($(92));if(Jl(i)){if(1<i.length)throw Error($(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ci(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Km(e)}function Oo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ow=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xv(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||Ow.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function VS(e,t,n){if(t!=null&&typeof t!="object")throw Error($(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",he=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Xv(e,s,i),he=!0)}else for(var a in t)t.hasOwnProperty(a)&&Xv(e,a,t[a])}function eg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Iw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gf(e){return Iw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ps(){}var jm=null;function ng(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fo=null,bo=null;function Wv(e){var t=Wo(e);if(t&&(e=t.stateNode)){var n=e[ni]||null;t:switch(e=t.stateNode,t.type){case"input":if(Qm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ni(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ni]||null;if(!s)throw Error($(90));Qm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&zS(i)}break t;case"textarea":HS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Mo(e,!!n.multiple,t,!1)}}}var pm=!1;function kS(e,t,n){if(pm)return e(t,n);pm=!0;try{var i=e(t);return i}finally{if(pm=!1,(fo!==null||bo!==null)&&(Eh(),fo&&(t=fo,e=bo,bo=fo=null,Wv(t),e)))for(t=0;t<e.length;t++)Wv(e[t])}}function dc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ni]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error($(231,t,typeof n));return n}var ks=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$m=!1;if(ks)try{no={},Object.defineProperty(no,"passive",{get:function(){$m=!0}}),window.addEventListener("test",no,no),window.removeEventListener("test",no,no)}catch{$m=!1}var no,ba=null,ig=null,_f=null;function XS(){if(_f)return _f;var e,t=ig,n=t.length,i,s="value"in ba?ba.value:ba.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return _f=s.slice(e,1<i?1-i:void 0)}function yf(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ju(){return!0}function qv(){return!1}function kn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ju:qv,this.isPropagationStopped=qv,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ju)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ju)},persist:function(){},isPersistent:ju}),t}var ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fh=kn(ka),Oc=Ne({},ka,{view:0,detail:0}),Pw=kn(Oc),mm,gm,kl,hh=Ne({},Oc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kl&&(kl&&e.type==="mousemove"?(mm=e.screenX-kl.screenX,gm=e.screenY-kl.screenY):gm=mm=0,kl=e),mm)},movementY:function(e){return"movementY"in e?e.movementY:gm}}),Yv=kn(hh),Bw=Ne({},hh,{dataTransfer:0}),zw=kn(Bw),Fw=Ne({},Oc,{relatedTarget:0}),_m=kn(Fw),Hw=Ne({},ka,{animationName:0,elapsedTime:0,pseudoElement:0}),Gw=kn(Hw),Vw=Ne({},ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),kw=kn(Vw),Xw=Ne({},ka,{data:0}),Zv=kn(Xw),Ww={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zw(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yw[e])?!!t[e]:!1}function sg(){return Zw}var Jw=Ne({},Oc,{key:function(e){if(e.key){var t=Ww[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=yf(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sg,charCode:function(e){return e.type==="keypress"?yf(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?yf(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Kw=kn(Jw),Qw=Ne({},hh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jv=kn(Qw),jw=Ne({},ka,{submitter:0}),$w=kn(jw),tR=Ne({},Oc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sg}),eR=kn(tR),nR=Ne({},ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),iR=kn(nR),sR=Ne({},hh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),aR=kn(sR),rR=Ne({},ka,{newState:0,oldState:0,source:0}),oR=kn(rR),lR=[9,13,27,32],ag=ks&&"CompositionEvent"in window,$l=null;ks&&"documentMode"in document&&($l=document.documentMode);var cR=ks&&"TextEvent"in window&&!$l,WS=ks&&(!ag||$l&&8<$l&&11>=$l),Kv=" ",Qv=!1;function qS(e,t){switch(e){case"keyup":return lR.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function YS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ho=!1;function uR(e,t){switch(e){case"compositionend":return YS(t);case"keypress":return t.which!==32?null:(Qv=!0,Kv);case"textInput":return e=t.data,e===Kv&&Qv?null:e;default:return null}}function fR(e,t){if(ho)return e==="compositionend"||!ag&&qS(e,t)?(e=XS(),_f=ig=ba=null,ho=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return WS&&t.locale!=="ko"?null:t.data;default:return null}}var hR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hR[e.type]:t==="textarea"}function ZS(e,t,n,i){fo?bo?bo.push(i):bo=[i]:fo=i,t=rh(t,"onChange"),0<t.length&&(n=new fh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var tc=null,pc=null;function dR(e){k1(e,0)}function dh(e){var t=Kl(e);if(zS(t))return e}function $v(e,t){if(e==="change")return t}var JS=!1;ks&&(ks?(tf="oninput"in document,tf||(ym=document.createElement("div"),ym.setAttribute("oninput","return;"),tf=typeof ym.oninput=="function"),$u=tf):$u=!1,JS=$u&&(!document.documentMode||9<document.documentMode));var $u,tf,ym;function tx(){tc&&(tc.detachEvent("onpropertychange",KS),pc=tc=null)}function KS(e){if(e.propertyName==="value"&&dh(pc)){var t=[];ZS(t,pc,e,ng(e)),kS(dR,t)}}function pR(e,t,n){e==="focusin"?(tx(),tc=t,pc=n,tc.attachEvent("onpropertychange",KS)):e==="focusout"&&tx()}function mR(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return dh(pc)}function gR(e,t){if(e==="click")return dh(t)}function _R(e,t){if(e==="input"||e==="change")return dh(t)}function yR(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var _i=typeof Object.is=="function"?Object.is:yR;function mc(e,t){if(_i(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Jm.call(t,s)||!_i(e[s],t[s]))return!1}return!0}function t0(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ex(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function nx(e,t){var n=ex(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ex(n)}}function QS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?QS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function jS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=t0(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=t0(e.document)}return t}function rg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var vR=ks&&"documentMode"in document&&11>=document.documentMode,po=null,e0=null,ec=null,n0=!1;function ix(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;n0||po==null||po!==t0(i)||(i=po,"selectionStart"in i&&rg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ec&&mc(ec,i)||(ec=i,i=rh(e0,"onSelect"),0<i.length&&(t=new fh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=po)))}function ur(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var mo={animationend:ur("Animation","AnimationEnd"),animationiteration:ur("Animation","AnimationIteration"),animationstart:ur("Animation","AnimationStart"),transitionrun:ur("Transition","TransitionRun"),transitionstart:ur("Transition","TransitionStart"),transitioncancel:ur("Transition","TransitionCancel"),transitionend:ur("Transition","TransitionEnd")},vm={},$S={};ks&&($S=document.createElement("div").style,"AnimationEvent"in window||(delete mo.animationend.animation,delete mo.animationiteration.animation,delete mo.animationstart.animation),"TransitionEvent"in window||delete mo.transitionend.transition);function Lr(e){if(vm[e])return vm[e];if(!mo[e])return e;var t=mo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in $S)return vm[e]=t[n];return e}var tM=Lr("animationend"),eM=Lr("animationiteration"),nM=Lr("animationstart"),xR=Lr("transitionrun"),SR=Lr("transitionstart"),MR=Lr("transitioncancel"),iM=Lr("transitionend"),sM=new Map,i0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");i0.push("scrollEnd");function Ki(e,t){sM.set(e,t),Dr(t,[e])}var bR=0;function Xs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ji.identifierPrefix;var n=bR++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function sx(e){if(e==null||typeof e=="string")return e;var t=null,n=No;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ks(e,t){return e=sx(e),t=sx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ff=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},wi=[],go=0,og=0;function ph(){for(var e=go,t=og=go=0;t<e;){var n=wi[t];wi[t++]=null;var i=wi[t];wi[t++]=null;var s=wi[t];wi[t++]=null;var a=wi[t];if(wi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&aM(n,s,a)}}function mh(e,t,n,i){wi[go++]=e,wi[go++]=t,wi[go++]=n,wi[go++]=i,og|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function lg(e,t,n,i){return mh(e,t,n,i),Hf(e)}function Or(e,t){return mh(e,null,null,t),Hf(e)}function aM(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-mi(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Hf(e){if(50<fc)throw fc=0,Rf=null,Error($(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var _o={};function ER(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(e,t,n,i){return new ER(e,t,n,i)}function cg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gs(e,t){var n=e.alternate;return n===null?(n=$n(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function rM(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vf(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")cg(i)&&(r=1);else if(typeof i=="string")r=KC(e,n,_s.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Xm:return e=$n(31,n,t,s),e.elementType=Xm,e.lanes=a,e;case co:return yr(n.children,s,a,t);case bS:r=8,s|=24;break;case Gm:return e=$n(12,n,t,s|2),e.elementType=Gm,e.lanes=a,e;case Vm:return e=$n(13,n,t,s),e.elementType=Vm,e.lanes=a,e;case km:return e=$n(19,n,t,s),e.elementType=km,e.lanes=a,e;case fw:case Wm:return e=s|32,e=$n(30,n,t,e),e.elementType=Wm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case ds:r=10;break t;case ES:r=9;break t;case K0:r=11;break t;case Q0:r=14;break t;case va:r=16,i=null;break t}r=29,n=Error($(130,e===null?"null":typeof e,"")),i=null}return t=$n(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function yr(e,t,n,i){return e=$n(7,e,i,t),e.lanes=n,e}function xm(e,t,n){return e=$n(6,e,null,t),e.lanes=n,e}function oM(e){var t=$n(18,null,null,0);return t.stateNode=e,t}function Sm(e,t,n){return t=$n(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ax=new WeakMap;function Di(e,t){if(typeof e=="object"&&e!==null){var n=ax.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Bv(t)},ax.set(e,t),t)}return{value:e,source:t,stack:Bv(t)}}var yo=[],vo=0,Gf=null,gc=0,Ri=[],Ci=0,za=null,ms=1,gs="";function Fs(e,t){yo[vo++]=gc,yo[vo++]=Gf,Gf=e,gc=t}function lM(e,t,n){Ri[Ci++]=ms,Ri[Ci++]=gs,Ri[Ci++]=za,za=e;var i=ms;e=gs;var s=32-mi(i)-1;i&=~(1<<s),n+=1;var a=32-mi(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ms=1<<32-mi(t)+s|n<<s|i,gs=a+e}else ms=1<<a|n<<s|i,gs=e}function gh(e){e.return!==null&&(Fs(e,1),lM(e,1,0))}function ug(e){for(;e===Gf;)Gf=yo[--vo],yo[vo]=null,gc=yo[--vo],yo[vo]=null;for(;e===za;)za=Ri[--Ci],Ri[Ci]=null,gs=Ri[--Ci],Ri[Ci]=null,ms=Ri[--Ci],Ri[Ci]=null}function cM(e,t){Ri[Ci++]=ms,Ri[Ci++]=gs,Ri[Ci++]=za,ms=t.id,gs=t.overflow,za=e}var yn=null,Ue=null,ee=!1,Ca=null,Li=!1,s0=Error($(519));function Fa(e){var t=Error($(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _c(Di(t,e)),s0}function rx(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[xn]=e,t[ni]=i,n){case"dialog":se("cancel",t),se("close",t);break;case"iframe":case"object":case"embed":se("load",t);break;case"video":case"audio":for(n=0;n<Sc.length;n++)se(Sc[n],t);break;case"source":se("error",t);break;case"img":case"image":case"link":se("error",t),se("load",t);break;case"details":se("toggle",t);break;case"input":se("invalid",t),FS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":se("invalid",t);break;case"textarea":se("invalid",t),GS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||W1(t.textContent,n)?(i.popover!=null&&(se("beforetoggle",t),se("toggle",t)),i.onScroll!=null&&se("scroll",t),i.onScrollEnd!=null&&se("scrollend",t),i.onClick!=null&&(t.onclick=ps),t=!0):t=!1,t||Fa(e,!0)}function Vf(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:yn=yn.return}}function io(e){if(e!==yn)return!1;if(!ee)return Vf(e),ee=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||V0(e.type,e.memoizedProps)),n=!n),n&&Ue&&Fa(e),Vf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));Ue=nS(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));Ue=nS(e)}else t===27?(t=Ue,Xa(e.type)?(e=q0,q0=null,Ue=e):Ue=t):Ue=yn?Oi(e.stateNode.nextSibling):null;return!0}function Mr(){Ue=yn=null,ee=!1}function Mm(){var e=Ca;return e!==null&&(Qn===null?Qn=e:Qn.push.apply(Qn,e),Ca=null),e}function _c(e){Ca===null?Ca=[e]:Ca.push(e)}var a0=xs(null),Ur=null,Hs=null;function Ea(e,t,n){Ie(a0,t._currentValue),t._currentValue=n}function Vs(e){e._currentValue=a0.current,Mn(a0)}function xf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function r0(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),xf(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error($(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),xf(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),xf(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function br(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error($(387));if(r=r.memoizedProps,r!==null){var o=s.type;_i(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Uf.current){if(r=s.alternate,r===null)throw Error($(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Go):e=[Go])}s=s.return}return e!==null&&r0(t,e,n,i),t.flags|=262144,e!==null}function kf(e){for(e=e.firstContext;e!==null;){if(!_i(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Er(e){Ur=e,Hs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return uM(Ur,e)}function ef(e,t){return Ur===null&&Er(e),uM(e,t)}function uM(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Hs===null){if(e===null)throw Error($(308));Hs=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Hs=Hs.next=t;return n}var TR=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},AR=un.unstable_scheduleCallback,wR=un.unstable_NormalPriority,sn={$$typeof:ds,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fg(){return{controller:new TR,data:new Map,refCount:0}}function Uc(e){e.refCount--,e.refCount===0&&AR(wR,function(){e.controller.abort()})}function ox(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Ql=null;function RR(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var nc=null,o0=0,Tr=0,Eo=null;function CR(e,t){if(nc===null){var n=nc=[];o0=0,Tr=Fg(),Eo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return o0++,t.then(lx,lx),t}function lx(){if(--o0===0&&(Ql=null,nc!==null)){Eo!==null&&(Eo.status="fulfilled");var e=nc;nc=null,Tr=0,Eo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function NR(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var cx=kt.S;kt.S=function(e,t){if(R1=di(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&CR(e,t),Ql!==null)for(var n=zo;n!==null;)ox(n,Ql),n=n.next;if(n=e.types,n!==null){for(var i=zo;i!==null;)ox(i,n),i=i.next;if(Tr!==0){i=Ql,i===null&&(i=Ql=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}cx!==null&&cx(e,t)};var vr=xs(null);function hg(){var e=vr.current;return e!==null?e:Ce.pooledCache}function Sf(e,t){t===null?Ie(vr,vr.current):Ie(vr,t.pool)}function fM(){var e=hg();return e===null?null:{parent:sn._currentValue,pool:e}}var qo=Error($(460)),dg=Error($(474)),_h=Error($(542)),Xf={then:function(){}};function ux(e){return e=e.status,e==="fulfilled"||e==="rejected"}function hM(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ps,ps),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hx(e),e===void 0&&!("reason"in t)?Error($(600)):e;default:if(typeof t.status=="string")t.then(ps,ps);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error($(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hx(e),e}throw xr=t,qo}}function dr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xr=n,qo):n}}var xr=null;function fx(){if(xr===null)throw Error($(459));var e=xr;return xr=null,e}function hx(e){if(e===qo||e===_h)throw Error($(483))}var To=null,yc=0;function nf(e){var t=yc;return yc+=1,To===null&&(To=[]),hM(To,e,t)}function ga(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function sf(e,t){throw t.$$typeof===uw?Error($(525)):(e=Object.prototype.toString.call(t),Error($(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function dM(e){function t(h,m){if(e){var v=h.deletions;v===null?(h.deletions=[m],h.flags|=16):v.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=Gs(h,m),h.index=0,h.sibling=null,h}function a(h,m,v){return h.index=v,e?(v=h.alternate,v!==null?(v=v.index,v<m?(h.flags|=2,m):v):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,v,S){return m===null||m.tag!==6?(m=xm(v,h.mode,S),m.return=h,m):(m=s(m,v),m.return=h,m)}function l(h,m,v,S){var T=v.type;return T===co?(h=f(h,m,v.props.children,S,v.key),ga(h,v),h):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===va&&dr(T)===m.type)?(m=s(m,v.props),ga(m,v),m.return=h,m):(m=vf(v.type,v.key,v.props,null,h.mode,S),ga(m,v),m.return=h,m)}function c(h,m,v,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=Sm(v,h.mode,S),m.return=h,m):(m=s(m,v.children||[]),m.return=h,m)}function f(h,m,v,S,T){return m===null||m.tag!==7?(m=yr(v,h.mode,S,T),m.return=h,m):(m=s(m,v),m.return=h,m)}function p(h,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=xm(""+m,h.mode,v),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Yu:return v=vf(m.type,m.key,m.props,null,h.mode,v),ga(v,m),v.return=h,v;case Zl:return m=Sm(m,h.mode,v),m.return=h,m;case va:return m=dr(m),p(h,m,v)}if(Jl(m)||Vl(m))return m=yr(m,h.mode,v,null),m.return=h,m;if(typeof m.then=="function")return p(h,nf(m),v);if(m.$$typeof===ds)return p(h,ef(h,m),v);sf(h,m)}return null}function u(h,m,v,S){var T=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return T!==null?null:o(h,m,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Yu:return v.key===T?l(h,m,v,S):null;case Zl:return v.key===T?c(h,m,v,S):null;case va:return v=dr(v),u(h,m,v,S)}if(Jl(v)||Vl(v))return T!==null?null:f(h,m,v,S,null);if(typeof v.then=="function")return u(h,m,nf(v),S);if(v.$$typeof===ds)return u(h,m,ef(h,v),S);sf(h,v)}return null}function d(h,m,v,S,T){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return h=h.get(v)||null,o(m,h,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Yu:return h=h.get(S.key===null?v:S.key)||null,l(m,h,S,T);case Zl:return h=h.get(S.key===null?v:S.key)||null,c(m,h,S,T);case va:return S=dr(S),d(h,m,v,S,T)}if(Jl(S)||Vl(S))return h=h.get(v)||null,f(m,h,S,T,null);if(typeof S.then=="function")return d(h,m,v,nf(S),T);if(S.$$typeof===ds)return d(h,m,v,ef(m,S),T);sf(m,S)}return null}function y(h,m,v,S){for(var T=null,b=null,g=m,M=m=0,R=null;g!==null&&M<v.length;M++){g.index>M?(R=g,g=null):R=g.sibling;var w=u(h,g,v[M],S);if(w===null){g===null&&(g=R);break}e&&g&&w.alternate===null&&t(h,g),m=a(w,m,M),b===null?T=w:b.sibling=w,b=w,g=R}if(M===v.length)return n(h,g),ee&&Fs(h,M),T;if(g===null){for(;M<v.length;M++)g=p(h,v[M],S),g!==null&&(m=a(g,m,M),b===null?T=g:b.sibling=g,b=g);return ee&&Fs(h,M),T}for(g=i(g);M<v.length;M++)R=d(g,h,M,v[M],S),R!==null&&(e&&(w=R.alternate,w!==null&&g.delete(w.key===null?M:w.key)),m=a(R,m,M),b===null?T=R:b.sibling=R,b=R);return e&&g.forEach(function(N){return t(h,N)}),ee&&Fs(h,M),T}function x(h,m,v,S){if(v==null)throw Error($(151));for(var T=null,b=null,g=m,M=m=0,R=null,w=v.next();g!==null&&!w.done;M++,w=v.next()){g.index>M?(R=g,g=null):R=g.sibling;var N=u(h,g,w.value,S);if(N===null){g===null&&(g=R);break}e&&g&&N.alternate===null&&t(h,g),m=a(N,m,M),b===null?T=N:b.sibling=N,b=N,g=R}if(w.done)return n(h,g),ee&&Fs(h,M),T;if(g===null){for(;!w.done;M++,w=v.next())w=p(h,w.value,S),w!==null&&(m=a(w,m,M),b===null?T=w:b.sibling=w,b=w);return ee&&Fs(h,M),T}for(g=i(g);!w.done;M++,w=v.next())w=d(g,h,M,w.value,S),w!==null&&(e&&(R=w.alternate,R!==null&&g.delete(R.key===null?M:R.key)),m=a(w,m,M),b===null?T=w:b.sibling=w,b=w);return e&&g.forEach(function(O){return t(h,O)}),ee&&Fs(h,M),T}function _(h,m,v,S){if(typeof v=="object"&&v!==null&&v.type===co&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Yu:t:{for(var T=v.key;m!==null;){if(m.key===T){if(T=v.type,T===co){if(m.tag===7){n(h,m.sibling),S=s(m,v.props.children),ga(S,v),S.return=h,h=S;break t}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===va&&dr(T)===m.type){n(h,m.sibling),S=s(m,v.props),ga(S,v),S.return=h,h=S;break t}n(h,m);break}else t(h,m);m=m.sibling}v.type===co?(S=yr(v.props.children,h.mode,S,v.key),ga(S,v),S.return=h,h=S):(S=vf(v.type,v.key,v.props,null,h.mode,S),ga(S,v),S.return=h,h=S)}return r(h);case Zl:t:{for(T=v.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){n(h,m.sibling),S=s(m,v.children||[]),S.return=h,h=S;break t}else{n(h,m);break}else t(h,m);m=m.sibling}S=Sm(v,h.mode,S),S.return=h,h=S}return r(h);case va:return v=dr(v),_(h,m,v,S)}if(Jl(v))return y(h,m,v,S);if(Vl(v)){if(T=Vl(v),typeof T!="function")throw Error($(150));return v=T.call(v),x(h,m,v,S)}if(typeof v.then=="function")return _(h,m,nf(v),S);if(v.$$typeof===ds)return _(h,m,ef(h,v),S);sf(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(n(h,m.sibling),S=s(m,v),S.return=h,h=S):(n(h,m),S=xm(v,h.mode,S),S.return=h,h=S),r(h)):n(h,m)}return function(h,m,v,S){try{yc=0;var T=_(h,m,v,S);return To=null,T}catch(g){if(g===qo||g===_h)throw g;var b=$n(29,g,null,h.mode);return b.lanes=S,b.return=h,b}}}var Ar=dM(!0),pM=dM(!1),xa=!1;function pg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function l0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Na(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Da(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(pe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Hf(e),aM(e,null,n),t}return mh(e,i,t,n),Hf(e)}function ic(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,DS(e,n)}}function bm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var c0=!1;function sc(){if(c0){var e=Eo;if(e!==null)throw e}}function ac(e,t,n,i){c0=!1;var s=e.updateQueue;xa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(le&u)===u:(i&u)===u){u!==0&&u===Tr&&(c0=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var y=e,x=o;u=t;var _=n;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){p=y.call(_,p,u);break t}p=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,u=typeof y=="function"?y.call(_,p,u):y,u==null)break t;p=Ne({},p,u);break t;case 2:xa=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Va|=r,e.lanes=r,e.memoizedState=p}}function mM(e,t){if(typeof e!="function")throw Error($(191,e));e.call(t)}function gM(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)mM(n[e],t)}var Ha=xs(null),Wf=xs(0);function dx(e,t){e=Zs,Ie(Wf,e),Ie(Ha,t),Zs=e|t.baseLanes}function u0(){Ie(Wf,Zs),Ie(Ha,Ha.current)}function mg(){Zs=Wf.current,Mn(Ha),Mn(Wf)}var Tn=xs(null),Ln=null;function La(e){var t=e.alternate;Ie(bn,bn.current&1),Ie(Tn,e),Ln===null&&(t===null||Ha.current!==null||t.memoizedState!==null)&&(Ln=e)}function f0(e){Ie(bn,bn.current),Ie(Tn,e),Ln===null&&(Ln=e)}function _M(e){e.tag===22?(Ie(bn,bn.current),Ie(Tn,e),Ln===null&&(Ln=e)):Oa()}function Oa(){Ie(bn,bn.current),Ie(Tn,Tn.current)}function ui(e){Mn(Tn),Ln===e&&(Ln=null),Mn(bn)}var bn=xs(0);function vc(e,t){Ie(Tn,Tn.current),Ie(bn,t)}function gg(e){Mn(bn),Mn(Tn),Ln===e&&(Ln=null)}function qf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||W0(n)||kg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ws=0,Jt=null,Ee=null,nn=null,Yf=!1,Ao=!1,wr=!1,Zf=0,xc=0,wo=null,DR=0;function Ze(){throw Error($(321))}function _g(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_i(e[n],t[n]))return!1;return!0}function yg(e,t,n,i,s,a){return Ws=a,Jt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,kt.H=e===null||e.memoizedState===null?ZM:JM,wr=!1,a=n(i,s),wr=!1,Ao&&(a=vM(t,n,i,s)),yM(e),a}function yM(e){kt.H=Jf;var t=Ee!==null&&Ee.next!==null;if(Ws=0,nn=Ee=Jt=null,Yf=!1,xc=0,wo=null,t)throw Error($(300));e===null||an||(e=e.dependencies,e!==null&&kf(e)&&(an=!0))}function vM(e,t,n,i){Jt=e;var s=0;do{if(Ao&&(wo=null),xc=0,Ao=!1,25<=s)throw Error($(301));if(s+=1,nn=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}kt.H=FR,a=t(n,i)}while(Ao);return a}function LR(){var e=kt.H,t=e.useState()[0];return t=typeof t.then=="function"?Ic(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(Jt.flags|=1024),t}function vg(){var e=Zf!==0;return Zf=0,e}function xg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Sg(e){if(Yf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yf=!1}Ws=0,nn=Ee=Jt=null,Ao=!1,xc=Zf=0,wo=null}function Vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Jt.memoizedState=nn=e:nn=nn.next=e,nn}function $e(){if(Ee===null){var e=Jt.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=nn===null?Jt.memoizedState:nn.next;if(t!==null)nn=t,Ee=e;else{if(e===null)throw Jt.alternate===null?Error($(467)):Error($(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},nn===null?Jt.memoizedState=nn=e:nn=nn.next=e}return nn}function yh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ic(e){var t=xc;return xc+=1,wo===null&&(wo=[]),e=hM(wo,e,t),t=Jt,(nn===null?t.memoizedState:nn.next)===null&&(t=t.alternate,kt.H=t===null||t.memoizedState===null?ZM:JM),e}function vh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ic(e);if(e.$$typeof===dw)return;if(e.$$typeof===ds)return Sn(e)}throw Error($(438,String(e)))}function Mg(e){var t=null,n=Jt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Jt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=yh(),Jt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=hw;return t.index++,n}function qs(e,t){return typeof t=="function"?t(e):t}function Mf(e){var t=$e();return bg(t,Ee,e)}function bg(e,t,n){var i=e.queue;if(i===null)throw Error($(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(le&p)===p:(Ws&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Tr&&(f=!0);else if((Ws&u)===u){c=c.next,u===Tr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Jt.lanes|=u,Va|=u;p=c.action,wr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Jt.lanes|=p,Va|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!_i(a,e.memoizedState)&&(an=!0,f&&(n=Eo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Em(e){var t=$e(),n=t.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);_i(a,t.memoizedState)||(an=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function xM(e,t,n){var i=Jt,s=$e(),a=ee;if(a){if(n===void 0)throw Error($(407));n=n()}else n=t();var r=!_i((Ee||s).memoizedState,n);if(r&&(s.memoizedState=n,an=!0),s=s.queue,Eg(bM.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||nn!==null&&(nn.memoizedState.tag&1)!==0,Uo(e?9:8,{destroy:void 0},MM.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Ce===null)throw Error($(349));a||(Ws&127)!==0||SM(i,t,n)}return n}function SM(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Jt.updateQueue,t===null?(t=yh(),Jt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function MM(e,t,n,i){t.value=n,t.getSnapshot=i,EM(t)&&TM(e)}function bM(e,t,n){return n(function(){EM(t)&&TM(e)})}function EM(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_i(e,n)}catch{return!0}}function TM(e){var t=Or(e,2);t!==null&&ti(t,e,2)}function h0(e){var t=Vn();if(typeof e=="function"){var n=e;if(e=n(),wr){Ma(!0);try{n()}finally{Ma(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qs,lastRenderedState:e},t}function AM(e,t,n,i){return e.baseState=n,bg(e,Ee,typeof i=="function"?i:qs)}function OR(e,t,n,i,s){if(Sh(e))throw Error($(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};kt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,wM(t,a)):(a.next=n.next,t.pending=n.next=a)}}function wM(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=kt.T,r={};r.types=a!==null?a.types:null,kt.T=r;try{var o=n(s,i),l=kt.S;l!==null&&l(r,o),px(e,t,o)}catch(c){d0(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),kt.T=a}}else try{a=n(s,i),px(e,t,a)}catch(c){d0(e,t,c)}}function px(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){mx(e,t,i)},function(i){return d0(e,t,i)}):mx(e,t,n)}function mx(e,t,n){t.status="fulfilled",t.value=n,RM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,wM(e,n)))}function d0(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,RM(t),t=t.next;while(t!==i)}e.action=null}function RM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function CM(e,t){return t}function gx(e,t){if(ee){var n=Ce.formState;if(n!==null){t:{var i=Jt;if(ee){if(Ue){e:{for(var s=Ue,a=Li;s.nodeType!==8;){if(!a){s=null;break e}if(s=Oi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ue=Oi(s.nextSibling),i=s.data==="F!";break t}}Fa(i)}i=!1}i&&(t=n[0])}}return n=Vn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:CM,lastRenderedState:t},n.queue=i,n=WM.bind(null,Jt,i),i.dispatch=n,i=h0(!1),a=Rg.bind(null,Jt,!1,i.queue),i=Vn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=OR.bind(null,Jt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function _x(e){var t=$e();return NM(t,Ee,e)}function NM(e,t,n){if(t=bg(e,t,CM)[0],e=Mf(qs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Ic(t)}catch(r){throw r===qo?_h:r}else i=t;t=$e();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Jt.flags|=2048,Uo(9,{destroy:void 0},UR.bind(null,s,n),null)),[i,a,e]}function UR(e,t){e.action=t}function yx(e){var t=$e(),n=Ee;if(n!==null)return NM(t,n,e);$e(),t=t.memoizedState,n=$e();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Uo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Jt.updateQueue,t===null&&(t=yh(),Jt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function DM(){return $e().memoizedState}function bf(e,t,n,i){var s=Vn();Jt.flags|=e,s.memoizedState=Uo(1|t,{destroy:void 0},n,i===void 0?null:i)}function xh(e,t,n,i){var s=$e();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&_g(i,Ee.memoizedState.deps)?s.memoizedState=Uo(t,a,n,i):(Jt.flags|=e,s.memoizedState=Uo(1|t,a,n,i))}function vx(e,t){bf(8390656,8,e,t)}function Eg(e,t){xh(2048,8,e,t)}function IR(e){Jt.flags|=4;var t=Jt.updateQueue;if(t===null)t=yh(),Jt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function LM(e){var t=$e().memoizedState;return IR({ref:t,nextImpl:e}),function(){if((pe&2)!==0)throw Error($(440));return t.impl.apply(void 0,arguments)}}function OM(e,t){return xh(4,2,e,t)}function UM(e,t){return xh(4,4,e,t)}function IM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function PM(e,t,n){n=n!=null?n.concat([e]):null,xh(4,4,IM.bind(null,t,e),n)}function Tg(){}function BM(e,t){var n=$e();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&_g(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function zM(e,t){var n=$e();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&_g(t,i[1]))return i[0];if(i=e(),wr){Ma(!0);try{e()}finally{Ma(!1)}}return n.memoizedState=[i,t],i}function Ag(e,t,n){return n===void 0||(Ws&1073741824)!==0&&(le&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=N1(),Jt.lanes|=e,Va|=e,n)}function FM(e,t,n,i){return _i(n,t)?n:Ha.current!==null?(e=Ag(e,n,i),_i(e,t)||(an=!0),e):(Ws&106)===0||(Ws&1073741824)!==0&&(le&261930)===0?(an=!0,e.memoizedState=n):(e=N1(),Jt.lanes|=e,Va|=e,t)}function HM(e,t,n,i,s){var a=me.p;me.p=a!==0&&8>a?a:8;var r=kt.T,o={};o.types=r!==null?r.types:null,kt.T=o,Rg(e,!1,t,n);try{var l=s(),c=kt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=NR(l,i);rc(e,t,f,gi(e))}else rc(e,t,i,gi(e))}catch(p){rc(e,t,{then:function(){},status:"rejected",reason:p},gi())}finally{me.p=a,r!==null&&o.types!==null&&(r.types=o.types),kt.T=r}}function PR(){}function p0(e,t,n,i){if(e.tag!==5)throw Error($(476));var s=GM(e).queue;HM(e,s,t,_r,n===null?PR:function(){return VM(e),n(i)})}function GM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:_r,baseState:_r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qs,lastRenderedState:_r},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function VM(e){var t=GM(e);t.next===null&&(t=e.alternate.memoizedState),rc(e,t.next.queue,{},gi())}function wg(){return Sn(Go)}function kM(){return $e().memoizedState}function XM(){return $e().memoizedState}function BR(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=gi();e=Na(n);var i=Da(t,e,n);i!==null&&(ti(i,t,n),ic(i,t,n)),t={cache:fg()},e.payload=t;return}t=t.return}}function zR(e,t,n){var i=gi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Sh(e)?qM(t,n):(n=lg(e,t,n,i),n!==null&&(ti(n,e,i),YM(n,t,i)))}function WM(e,t,n){var i=gi();rc(e,t,n,i)}function rc(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Sh(e))qM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,_i(o,r))return mh(e,t,s,0),Ce===null&&ph(),!1}catch{}if(n=lg(e,t,s,i),n!==null)return ti(n,e,i),YM(n,t,i),!0}return!1}function Rg(e,t,n,i){if(i={lane:2,revertLane:Fg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Sh(e)){if(t)throw Error($(479))}else t=lg(e,n,i,2),t!==null&&ti(t,e,2)}function Sh(e){var t=e.alternate;return e===Jt||t!==null&&t===Jt}function qM(e,t){Ao=Yf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function YM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,DS(e,n)}}var Jf={readContext:Sn,use:vh,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze,useEffectEvent:Ze},ZM={readContext:Sn,use:vh,useCallback:function(e,t){return Vn().memoizedState=[e,t===void 0?null:t],e},useContext:Sn,useEffect:vx,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,bf(4194308,4,IM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return bf(4194308,4,e,t)},useInsertionEffect:function(e,t){bf(4,2,e,t)},useMemo:function(e,t){var n=Vn();t=t===void 0?null:t;var i=e();if(wr){Ma(!0);try{e()}finally{Ma(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Vn();if(n!==void 0){var s=n(t);if(wr){Ma(!0);try{n(t)}finally{Ma(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=zR.bind(null,Jt,e),[i.memoizedState,e]},useRef:function(e){var t=Vn();return e={current:e},t.memoizedState=e},useState:function(e){e=h0(e);var t=e.queue,n=WM.bind(null,Jt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Tg,useDeferredValue:function(e,t){var n=Vn();return Ag(n,e,t)},useTransition:function(){var e=h0(!1);return e=HM.bind(null,Jt,e.queue,!0,!1),Vn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Jt,s=Vn();if(ee){if(n===void 0)throw Error($(407));n=n()}else{if(n=t(),Ce===null)throw Error($(349));(le&127)!==0||SM(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,vx(bM.bind(null,i,a,e),[e]),i.flags|=2048,Uo(9,{destroy:void 0},MM.bind(null,i,a,n,t),null),n},useId:function(){var e=Vn(),t=Ce.identifierPrefix;if(ee){var n=gs,i=ms;n=(i&~(1<<32-mi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Zf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=DR++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wg,useFormState:gx,useActionState:gx,useOptimistic:function(e){var t=Vn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Rg.bind(null,Jt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Mg,useCacheRefresh:function(){return Vn().memoizedState=BR.bind(null,Jt)},useEffectEvent:function(e){var t=Vn(),n={impl:e};return t.memoizedState=n,function(){if((pe&2)!==0)throw Error($(440));return n.impl.apply(void 0,arguments)}}},JM={readContext:Sn,use:vh,useCallback:BM,useContext:Sn,useEffect:Eg,useImperativeHandle:PM,useInsertionEffect:OM,useLayoutEffect:UM,useMemo:zM,useReducer:Mf,useRef:DM,useState:function(){return Mf(qs)},useDebugValue:Tg,useDeferredValue:function(e,t){var n=$e();return FM(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Mf(qs)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:Ic(e),t]},useSyncExternalStore:xM,useId:kM,useHostTransitionStatus:wg,useFormState:_x,useActionState:_x,useOptimistic:function(e,t){var n=$e();return AM(n,Ee,e,t)},useMemoCache:Mg,useCacheRefresh:XM,useEffectEvent:LM},FR={readContext:Sn,use:vh,useCallback:BM,useContext:Sn,useEffect:Eg,useImperativeHandle:PM,useInsertionEffect:OM,useLayoutEffect:UM,useMemo:zM,useReducer:Em,useRef:DM,useState:function(){return Em(qs)},useDebugValue:Tg,useDeferredValue:function(e,t){var n=$e();return Ee===null?Ag(n,e,t):FM(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Em(qs)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:Ic(e),t]},useSyncExternalStore:xM,useId:kM,useHostTransitionStatus:wg,useFormState:yx,useActionState:yx,useOptimistic:function(e,t){var n=$e();return Ee!==null?AM(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Mg,useCacheRefresh:XM,useEffectEvent:LM};function Tm(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var m0={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=gi(),s=Na(i);s.payload=t,n!=null&&(s.callback=n),t=Da(e,s,i),t!==null&&(ti(t,e,i),ic(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=gi(),s=Na(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Da(e,s,i),t!==null&&(ti(t,e,i),ic(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gi(),i=Na(n);i.tag=2,t!=null&&(i.callback=t),t=Da(e,i,n),t!==null&&(ti(t,e,n),ic(t,e,n))}};function xx(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!mc(n,i)||!mc(s,a):!0}function Sx(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&m0.enqueueReplaceState(t,t.state,null)}function Rr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ne({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function KM(e){Ff(e)}function QM(e){console.error(e)}function jM(e){Ff(e)}function Kf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Mx(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function g0(e,t,n){return n=Na(n),n.tag=3,n.payload={element:null},n.callback=function(){Kf(e,t)},n}function $M(e){return e=Na(e),e.tag=3,e}function t1(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Mx(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Mx(t,n,i),typeof s!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function HR(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&br(t,n,s,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ln===null?sh():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Xf?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Lm(e,i,s)),!1;case 22:return n.flags|=65536,i===Xf?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Lm(e,i,s)),!1}throw Error($(435,n.tag))}return Lm(e,i,s),sh(),!1}if(ee)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==s0&&(e=Error($(422),{cause:i}),_c(Di(e,n)))):(i!==s0&&(t=Error($(423),{cause:i}),_c(Di(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Di(i,n),s=g0(e.stateNode,i,s),bm(e,s),Je!==4&&(Je=2)),!1;var a=Error($(520),{cause:i});if(a=Di(a,n),uc===null?uc=[a]:uc.push(a),Je!==4&&(Je=2),t===null)return!0;i=Di(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=g0(n.stateNode,i,e),bm(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ua===null||!Ua.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=$M(s),t1(s,e,n,i),bm(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cg=Error($(461)),an=!1;function ln(e,t,n,i){t.child=e===null?pM(t,null,n,i):Ar(t,e.child,n,i)}function bx(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Er(t),i=yg(e,t,n,r,a,s),o=vg(),e!==null&&!an?(xg(e,t,s),Ys(e,t,s)):(ee&&o&&gh(t),t.flags|=1,ln(e,t,i,s),t.child)}function Ex(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!cg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,e1(e,t,a,i,s)):(e=vf(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Dg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:mc,n(r,i)&&e.ref===t.ref)return Ys(e,t,s)}return t.flags|=1,e=Gs(a,i),e.ref=t.ref,e.return=t,t.child=e}function e1(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(mc(a,i)&&e.ref===t.ref)if(an=!1,t.pendingProps=i=a,Dg(e,s))(e.flags&131072)!==0&&(an=!0);else return t.lanes=e.lanes,Ys(e,t,s)}return _0(e,t,n,i,s)}function n1(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return Tx(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sf(t,a!==null?a.cachePool:null),a!==null?dx(t,a):u0(),_M(t);else return i=t.lanes=536870912,Tx(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Sf(t,a.cachePool),dx(t,a),Oa(),t.memoizedState=null):(e!==null&&Sf(t,null),u0(),Oa());return ln(e,t,s,n),t.child}function oc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Tx(e,t,n,i,s){var a=hg();return a=a===null?null:{parent:sn._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sf(t,null),u0(),_M(t),e!==null&&br(e,t,i,!0),t.childLanes=s,null}function Ef(e,t){return t=Mh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ax(e,t,n){return Ar(t,e.child,null,n),e=Ef(t,t.pendingProps),e.flags|=2,ui(t),t.memoizedState=null,e}function GR(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ee){if(i.mode==="hidden")return e=Ef(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},oc(null,e);if(f0(t),(e=Ue)?(e=nb(e,Li),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:za!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=oM(e),n.return=t,t.child=n,yn=t,Ue=null)):e=null,e===null)throw Fa(t);return t.lanes=536870912,null}return Ef(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(f0(t),s)if(t.flags&256)t.flags&=-257,t=Ax(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error($(558));else if(an||br(e,t,n,!1),s=(n&e.childLanes)!==0,an||s){if(Ha.current===null){if(i=Ce,i!==null&&(r=LS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Or(e,r),ti(i,e,r),Cg;sh()}t=Ax(e,t,n)}else e=a.treeContext,Ue=Oi(r.nextSibling),yn=t,ee=!0,Ca=null,Li=!1,e!==null&&cM(t,e),t=Ef(t,i),t.flags|=134221824;return t}return e=Gs(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ao(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error($(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _0(e,t,n,i,s){return Er(t),n=yg(e,t,n,i,void 0,s),i=vg(),e!==null&&!an?(xg(e,t,s),Ys(e,t,s)):(ee&&i&&gh(t),t.flags|=1,ln(e,t,n,s),t.child)}function wx(e,t,n,i,s,a){return Er(t),t.updateQueue=null,n=vM(t,i,n,s),yM(e),i=vg(),e!==null&&!an?(xg(e,t,a),Ys(e,t,a)):(ee&&i&&gh(t),t.flags|=1,ln(e,t,n,a),t.child)}function Rx(e,t,n,i,s){if(Er(t),t.stateNode===null){var a=_o,r=n.contextType;typeof r=="object"&&r!==null&&(a=Sn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=m0,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},pg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Sn(r):_o,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Tm(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&m0.enqueueReplaceState(a,a.state,null),ac(t,i,a,s),sc(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Rr(n,o);a.props=l;var c=a.context,f=n.contextType;r=_o,typeof f=="object"&&f!==null&&(r=Sn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&Sx(t,a,i,r),xa=!1;var u=t.memoizedState;a.state=u,ac(t,i,a,s),sc(),c=t.memoizedState,o||u!==c||xa?(typeof p=="function"&&(Tm(t,n,p,i),c=t.memoizedState),(l=xa||xx(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,l0(e,t),r=t.memoizedProps,f=Rr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=_o,typeof c=="object"&&c!==null&&(l=Sn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&Sx(t,a,i,l),xa=!1,u=t.memoizedState,a.state=u,ac(t,i,a,s),sc();var d=t.memoizedState;r!==p||u!==d||xa||e!==null&&e.dependencies!==null&&kf(e.dependencies)?(typeof o=="function"&&(Tm(t,n,o,i),d=t.memoizedState),(f=xa||xx(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&kf(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,ao(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Ar(t,e.child,null,s),t.child=Ar(t,null,n,s)):ln(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Ys(e,t,s),e}function Cx(e,t,n,i){return Mr(),t.flags|=256,ln(e,t,n,i),t.child}var y0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function v0(e){return{baseLanes:e,cachePool:fM()}}function x0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=hi),e}function i1(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ee){if(s?La(t):Oa(),(e=Ue)?(e=nb(e,Li),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:za!==null?{id:ms,overflow:gs}:null,retryLane:536870912,hydrationErrors:null},n=oM(e),n.return=t,t.child=n,yn=t,Ue=null)):e=null,e===null)throw Fa(t);return kg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Oa(),s=t.mode,a=Mh({mode:"hidden",children:a},s),i=yr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=v0(n),i.childLanes=x0(e,r,n),t.memoizedState=y0,oc(null,i)):(La(t),Ng(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return VR(e,t,a,r,i,l,o,n)}return s?(Oa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Gs(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Gs(l,s):(s=yr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,oc(null,i),i=t.child,s=e.child.memoizedState,s===null?s=v0(n):(a=s.cachePool,a!==null?(o=sn._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=fM(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=x0(e,r,n),t.memoizedState=y0,oc(e.child,i)):(La(t),n=e.child,e=n.sibling,n=Gs(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Ng(e,t){return t=Mh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Mh(e,t){return e=$n(22,e,null,t),e.lanes=0,e}function af(e,t,n){return Ar(t,e.child,null,n),e=Ng(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function VR(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(La(t),t.flags&=-257,af(e,t,o)):t.memoizedState!==null?(Oa(),t.child=e.child,t.flags|=128,null):(Oa(),a=s.fallback,r=t.mode,s=Mh({mode:"visible",children:s.children},r),a=yr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,Ar(t,e.child,null,o),s=t.child,s.memoizedState=v0(o),s.childLanes=x0(e,i,o),t.memoizedState=y0,oc(null,s));if(La(t),kg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error($(419)),s.stack="",s.digest=i,_c({value:s,source:null,stack:null})),af(e,t,o)}if(an||br(e,t,o,!1),i=(o&e.childLanes)!==0,an||i){if(Ha.current!==null)return af(e,t,o);if(i=Ce,i!==null&&(s=LS(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Or(e,s),ti(i,e,s),Cg;return W0(a)||sh(),af(e,t,o)}return W0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ue=Oi(a.nextSibling),yn=t,ee=!0,Ca=null,Li=!1,e!==null&&cM(t,e),t=Ng(t,s.children),t.flags|=134221824,t)}function Nx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),xf(e.return,t,n)}function Dx(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qf(n)===null&&(t=e),e=e.sibling}return t}function rf(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Am(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function S0(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=bn.current;if(t.flags&128)return vc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,vc(t,r),s==="backwards"&&e!==null?(Am(e),ln(e,t,i,n),Am(e)):ln(e,t,i,n),i=ee?gc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Nx(e,n,t);else if(e.tag===19)Nx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Dx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Am(t)),rf(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&qf(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}rf(t,!0,n,null,a,i);break;case"together":rf(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Dx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),rf(t,!1,s,n,a,i)}return t.child}function Lx(e,t,n){var i=t.pendingProps;return Ea(t,t.type,i.value),ln(e,t,i.children,n),t.child}function Ys(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Va|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(br(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error($(153));if(t.child!==null){for(e=t.child,n=Gs(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gs(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Dg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&kf(e)))}function kR(e,t,n){switch(t.tag){case 3:If(t,t.stateNode.containerInfo),Ea(t,sn,e.memoizedState.cache),Mr();break;case 27:case 5:Zm(t);break;case 4:If(t,t.stateNode.containerInfo);break;case 10:Ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,f0(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return La(t),t.flags|=128,null;i=br(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?i1(e,t,n):(La(t),e=Ys(e,t,n),e!==null?e.sibling:null)}La(t);break;case 19:if(t.flags&128)return S0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(br(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return S0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),vc(t,bn.current),i)break;return null;case 22:return t.lanes=0,n1(e,t,n,t.pendingProps);case 24:Ea(t,sn,e.memoizedState.cache)}return Ys(e,t,n)}function s1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)an=!0;else{if(!Dg(e,n)&&(t.flags&128)===0)return an=!1,kR(e,t,n);an=(e.flags&131072)!==0}else an=!1,ee&&(t.flags&1048576)!==0&&lM(t,gc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=dr(t.elementType),t.type=e,typeof e=="function")cg(e)?(i=Rr(e,i),t.tag=1,t=Rx(null,t,e,i,n)):(t.tag=0,t=_0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===K0){t.tag=11,t=bx(null,t,e,i,n);break t}else if(s===Q0){t.tag=14,t=Ex(null,t,e,i,n);break t}else if(s===ds){t.tag=10,t.type=e,t=Lx(null,t,n);break t}}throw t=qm(e)||e,Error($(306,t,""))}}return t;case 0:return _0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Rr(i,t.pendingProps),Rx(e,t,i,s,n);case 3:t:{if(If(t,t.stateNode.containerInfo),e===null)throw Error($(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,l0(e,t),ac(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ea(t,sn,i),i!==a.cache&&r0(t,[sn],n,!0),sc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Cx(e,t,i,n);break t}else if(i!==s){s=Di(Error($(424)),t),_c(s),t=Cx(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=Oi(e.firstChild),yn=t,ee=!0,Ca=null,Li=!0,n=pM(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Mr(),i===s){t=Ys(e,t,n);break t}ln(e,t,i,n)}t=t.child}return t;case 26:return ao(e,t),e===null?(n=aS(t.type,null,t.pendingProps,null))?t.memoizedState=n:ee||(t.stateNode=Y1(t.type,t.pendingProps,Ra.current,t)):t.memoizedState=aS(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Zm(t),e===null&&ee&&(i=t.stateNode=ib(t.type,t.pendingProps,Ra.current),yn=t,Li=!0,s=Ue,Xa(t.type)?(q0=s,Ue=Oi(i.firstChild)):Ue=s),ln(e,t,t.pendingProps.children,n),ao(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ee&&((s=i=Ue)&&(i=IC(i,t.type,t.pendingProps,Li),i!==null?(t.stateNode=i,yn=t,Ue=Oi(i.firstChild),Li=!1,s=!0):s=!1),s||Fa(t)),Zm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,V0(s,a)?i=null:r!==null&&V0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=yg(e,t,LR,null,null,n),Go._currentValue=s),ao(e,t),ln(e,t,i,n),t.child;case 6:return e===null&&ee&&((e=n=Ue)&&(n=PC(n,t.pendingProps,Li),n!==null?(t.stateNode=n,yn=t,Ue=null,e=!0):e=!1),e||Fa(t)),null;case 13:return i1(e,t,n);case 4:return If(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ar(t,null,i,n):ln(e,t,i,n),t.child;case 11:return bx(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,ao(e,t),ln(e,t,i,n),t.child;case 8:return ln(e,t,t.pendingProps.children,n),t.child;case 12:return ln(e,t,t.pendingProps.children,n),t.child;case 10:return Lx(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,Er(t),s=Sn(s),i=i(s),t.flags|=1,ln(e,t,i,n),t.child;case 14:return Ex(e,t,t.type,t.pendingProps,n);case 15:return e1(e,t,t.type,t.pendingProps,n);case 19:return S0(e,t,n);case 31:return GR(e,t,n);case 22:return n1(e,t,n,t.pendingProps);case 24:return Er(t),i=Sn(sn),e===null?(s=hg(),s===null&&(s=Ce,a=fg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},pg(t),Ea(t,sn,s)):((e.lanes&n)!==0&&(l0(e,t),ac(t,null,null,n),sc()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Ea(t,sn,i)):(i=a.cache,Ea(t,sn,i),i!==s.cache&&r0(t,[sn],n,!0))),ln(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ee&&gh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:ao(e,t),ln(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error($(156,t.tag))}function zs(e){e.flags|=4}function wm(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?lS(t,i):lS(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(O1())e.flags|=8192;else throw xr=Xf,dg}else e.flags&=-16777217}function Ox(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ob(t))if(O1())e.flags|=8192;else throw xr=Xf,dg}function of(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?CS():536870912,e.lanes|=t,Io|=t)}function Xl(e,t){if(!ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function XR(e,t,n){var i=t.pendingProps;switch(ug(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Vs(sn),Do(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(io(t)?zs(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Mm())),Oe(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(zs(t),a!==null?(Oe(t),Ox(t,a)):(Oe(t),wm(t,s,null,i,n))):a?a!==e.memoizedState?(zs(t),Oe(t),Ox(t,a)):(Oe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&zs(t),Oe(t),wm(t,s,e,i,n)),null;case 27:if(Pf(t),n=Ra.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&zs(t);else{if(!i){if(t.stateNode===null)throw Error($(166));return Oe(t),t.subtreeFlags&=-33554433,null}e=_s.current,io(t)?rx(t,e):(e=ib(s,i,n),t.stateNode=e,zs(t))}return Oe(t),t.subtreeFlags&=-33554433,null;case 5:if(Pf(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&zs(t);else{if(!i){if(t.stateNode===null)throw Error($(166));return Oe(t),t.subtreeFlags&=-33554433,null}if(a=_s.current,io(t))rx(t,a);else{var r=bc(Ra.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[xn]=t,a[ni]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(En(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&zs(t)}}return Oe(t),t.subtreeFlags&=-33554433,wm(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&zs(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error($(166));if(e=Ra.current,io(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=yn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[xn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||W1(e.nodeValue,n)),e||Fa(t,!0)}else e=bc(e).createTextNode(i),e[xn]=t,t.stateNode=e}return Oe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=io(t),n!==null){if(e===null){if(!i)throw Error($(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(557));e[xn]=t}else Mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),e=!1}else n=Mm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ui(t),t):(ui(t),null);if((t.flags&128)!==0)throw Error($(558))}return Oe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=io(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error($(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error($(317));s[xn]=t}else Mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),s=!1}else s=Mm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ui(t),t):(ui(t),null)}return ui(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),of(t,t.updateQueue),Oe(t),null);case 4:return Do(),e===null&&Hg(t.stateNode.containerInfo),t.flags|=67108864,Oe(t),null;case 10:return Vs(t.type),Oe(t),null;case 19:if(gg(t),i=t.memoizedState,i===null)return Oe(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Xl(i,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=qf(e),a!==null){for(t.flags|=128,Xl(i,!1),e=a.updateQueue,t.updateQueue=e,of(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)rM(n,e),n=n.sibling;return vc(t,bn.current&1|2),ee&&Fs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&di()>nh&&(t.flags|=128,s=!0,Xl(i,!1),t.lanes=4194304)}else{if(!s)if(e=qf(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,of(t,e),Xl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ee)return Oe(t),null}else 2*di()-i.renderingStartTime>nh&&n!==536870912&&(t.flags|=128,s=!0,Xl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=di(),e.sibling=null,a=bn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ee?vc(t,a):(n=a,Ie(Tn,t),Ie(bn,n),Ln===null&&(Ln=t)),ee&&Fs(t,i.treeForkCount),e}return Oe(t),null;case 22:case 23:return ui(t),mg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),n=t.updateQueue,n!==null&&of(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Mn(vr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Vs(sn),Oe(t),null;case 25:return null;case 30:return t.flags|=33554432,Oe(t),null}throw Error($(156,t.tag))}function WR(e,t){switch(ug(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vs(sn),Do(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pf(t),null;case 31:if(t.memoizedState!==null){if(ui(t),t.alternate===null)throw Error($(340));Mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ui(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error($(340));Mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Do(),null;case 10:return Vs(t.type),null;case 22:case 23:return ui(t),mg(),e!==null&&Mn(vr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Vs(sn),null;case 25:return null;default:return null}}function a1(e,t){switch(ug(t),t.tag){case 3:Vs(sn),Do();break;case 26:case 27:case 5:Pf(t);break;case 4:Do();break;case 31:t.memoizedState!==null&&ui(t);break;case 13:ui(t);break;case 19:gg(t);break;case 10:Vs(t.type);break;case 22:case 23:ui(t),mg(),e!==null&&Mn(vr);break;case 24:Vs(sn)}}function Pc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){be(t,t.return,o)}}function Ga(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){be(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){be(t,t.return,f)}}function r1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{gM(t,n)}catch(i){be(e,e.return,i)}}}function o1(e,t,n){n.props=Rr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){be(e,t,i)}}function fs(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Xs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Q1(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new yi(e);ei(e.child,!1,OC,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){be(e,t,o)}}function vn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){be(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){be(e,t,s)}else n.current=null}function Qf(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)eb(e.stateNode,t[n])}function Ux(e){for(var t=e.return;t!==null&&(Og(t)&&eb(e.stateNode,t.stateNode),!Lg(t));)t=t.return}function lc(e){for(var t=e.return;t!==null&&(Og(t)&&UC(e.stateNode,t.stateNode),!Lg(t));)t=t.return}function Lg(e){return e.tag===5||e.tag===3||e.tag===27}function Og(e){return e&&e.tag===7&&e.stateNode!==null}function M0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){be(e,e.return,s)}}function Rm(e,t,n){try{var i=e.stateNode;mC(i,e.type,n,t),i[ni]=t}catch(s){be(e,e.return,s)}}function l1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Xa(e.type)||e.tag===4}function Cm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||l1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Xa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function b0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ps)),Qf(e,i),he=!0;else if(s!==4&&(s===27&&(Qf(e,i),i=null,Xa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(b0(e,t,n,i),e=e.sibling;e!==null;)b0(e,t,n,i),e=e.sibling}function jf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Qf(e,i),he=!0;else if(s!==4&&(s===27&&(Qf(e,i),i=null,Xa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(jf(e,t,n,i),e=e.sibling;e!==null;)jf(e,t,n,i),e=e.sibling}function c1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);En(t,i,n),t[xn]=e,t[ni]=n}catch(a){be(e,e.return,a)}}var $f=!1,fi=null;function Ix(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($f=!0)}var hs=null;function Px(){var e=hs;return hs=null,e}var jn=0;function Yo(e,t,n,i,s){return jn=0,u1(e.child,t,n,i,s)}function u1(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=k0(r);i.push(o),o.view&&(a=!0)}else a||k0(r).view&&(a=!0);$f=!0,Z1(r,jn===0?t:t+"_"+jn,n),jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||u1(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function vs(e,t){for(;e!==null;)e.tag===5?J1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||vs(e.child,t)),e=e.sibling}function Tf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Tf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error($(544));var n=t.name;t=Ks(t.default,t.share),t!=="none"&&(Yo(e,n,t,null,!1)||vs(e.child,!1))}e=e.sibling}}function E0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Xs(i,n),a=Ks(i.default,n.paired?i.share:i.enter);a!=="none"?Yo(e,s,a,null,!1)?(Tf(e),n.paired||t||Po(e,i.onEnter)):vs(e.child,!1):Tf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)E0(e,t),e=e.sibling;else Tf(e)}function T0(e){if(fi!==null&&fi.size!==0){var t=fi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ks(n.default,n.share);if(a!=="none"&&(Yo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Po(e,n.onShare)):vs(e.child,!1)),t.delete(i),t.size===0)break}}}T0(e)}e=e.sibling}}}function A0(e){if(e.tag===30){var t=e.memoizedProps,n=Xs(t,e.stateNode),i=fi!==null?fi.get(n):void 0,s=Ks(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Yo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,fi.delete(n),Po(e,t.onShare)):Po(e,t.onExit):vs(e.child,!1)),fi!==null&&T0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)A0(e),e=e.sibling;else fi!==null&&T0(e)}function f1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Xs(t,e.stateNode);t=Ks(t.default,t.update),e.flags&=-5,t!=="none"&&Yo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&f1(e);e=e.sibling}}function w0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,vs(e.child,!1))}w0(e)}e=e.sibling}}function Af(e){if(e.tag===30)e.stateNode.paired=null,vs(e.child,!1),w0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Af(e),e=e.sibling;else w0(e)}function h1(e){for(e=e.child;e!==null;)e.tag===30?vs(e.child,!1):(e.subtreeFlags&33554432)!==0&&h1(e),e=e.sibling}function Ug(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&jn<a.length){var c=a[jn],f=k0(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Z1(l,jn===0?n:n+"_"+jn,s),o&&(e.flags&4)!==0||(hs===null&&(hs=[]),hs.push(l,jn===0?i:i+"_"+jn,t.memoizedProps)),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Ug(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function d1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Xs(n,i),a=Ks(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(SC)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;jn=0,s=Ug(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Po(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&d1(e,t);e=e.sibling}}var mn=!1,_e=!1,ls=!1,Nm=!1,Bx=typeof WeakSet=="function"?WeakSet:Set,gn=null,cs=!1,jl=!1,th=!1,R0=!1;function qR(e,t,n){if(e=e.containerInfo,H0=Vo,e=jS(e),rg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var y;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(y=u.firstChild)!==null;)d=u,u=y;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(y=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=y}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(G0={focusedElem:e,selectionRange:i},Vo=!1,n=(n&335544064)===n,gn=t,t=n?9270:1024;gn!==null;){if(e=gn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&A0(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ix(e),lf(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&A0(i),lf(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Ix(e),lf(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,gn=i):(n&&f1(e),lf(n))}}fi=null}function lf(e){for(;gn!==null;){var t=gn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Rr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){be(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)X0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":X0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Xs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ks(s.default,s.update),s!=="none"&&Yo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error($(163))}if(i=t.sibling,i!==null){i.return=t.return,gn=i;break}gn=t.return}}function p1(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:us(e,n),i&4&&Pc(5,n);break;case 1:if(us(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){be(n,n.return,r)}else{var s=Rr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){be(n,n.return,r)}}i&64&&r1(n),i&512&&fs(n,n.return);break;case 3:if(us(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{gM(e,t)}catch(r){be(n,n.return,r)}}break;case 27:t===null&&i&4&&c1(n);case 26:case 5:us(e,n),t===null&&i&4&&M0(n),i&512&&fs(n,n.return);break;case 12:us(e,n);break;case 31:us(e,n),i&4&&y1(e,n);break;case 13:us(e,n),i&4&&v1(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=sC.bind(null,n),BC(e,n))));break;case 22:if(i=n.memoizedState!==null||mn,!i){var a=t!==null&&t.memoizedState!==null||_e;t=mn,s=_e,mn=i,(_e=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),qi(e,n,i)):us(e,n),mn=t,_e=s}break;case 30:us(e,n),i&512&&fs(n,n.return);break;case 7:i&512&&fs(n,n.return);default:us(e,n)}}function C0(e,t){for(e=e.child;e!==null;)m1(e,t),e=e.sibling}function m1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){be(e,e.return,l)}N0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,he=!0}catch(l){be(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?$x(o,!0):$x(e.stateNode,!1)}catch(l){be(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&C0(e,t);break;default:C0(e,t)}}function N0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:m1(n,i);break t;case 22:n.memoizedState===null&&N0(n,i);break t;default:N0(n,i)}}e=e.sibling}}function g1(e){var t=e.alternate;t!==null&&(e.alternate=null,g1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&uh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,Kn=!1;function Wi(e,t,n){for(n=n.child;n!==null;)_1(e,t,n),n=n.sibling}function _1(e,t,n){if(pi&&typeof pi.onCommitFiberUnmount=="function")try{pi.onCommitFiberUnmount(Cc,n)}catch{}switch(n.tag){case 26:_e||vn(n,t),Wi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!_e&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:_e||vn(n,t),lc(n);var i=Ge,s=Kn;Xa(n.type)&&(Ge=n.stateNode,Kn=!1),Wi(e,t,n),sb(n.stateNode,n.type,n.memoizedProps),Ge=i,Kn=s;break;case 5:_e||vn(n,t),lc(n);case 6:if(n.tag===6&&lc(n),i=Ge,s=Kn,Ge=null,Wi(e,t,n),Ge=i,Kn=s,Ge!==null)if(Kn)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),he=!0}catch(a){be(n,t,a)}else try{Ge.removeChild(n.stateNode),he=!0}catch(a){be(n,t,a)}break;case 18:Ge!==null&&(Kn?(e=Ge,jx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ko(e)):jx(Ge,n.stateNode));break;case 4:i=Ge,s=Kn,Ge=n.stateNode.containerInfo,Kn=!0,Wi(e,t,n),Ge=i,Kn=s;break;case 0:case 11:case 14:case 15:Ga(2,n,t),_e||Ga(4,n,t),Wi(e,t,n);break;case 1:_e||(vn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&o1(n,t,i)),Wi(e,t,n);break;case 21:Wi(e,t,n);break;case 22:_e=(i=_e)||n.memoizedState!==null,Wi(e,t,n),_e=i;break;case 30:vn(n,t),Wi(e,t,n);break;case 7:_e||vn(n,t),Wi(e,t,n);break;default:Wi(e,t,n)}}function y1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ko(e)}catch(n){be(t,t.return,n)}}}function v1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ko(e)}catch(n){be(t,t.return,n)}}function YR(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Bx),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Bx),t;default:throw Error($(435,e.tag))}}function cf(e,t){var n=YR(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=aC.bind(null,e,i);i.then(s,s)}})}function Hn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Xa(l.type)){Ge=l.stateNode,Kn=!1;break t}break;case 5:Ge=l.stateNode,Kn=!1;break t;case 3:case 4:Ge=l.stateNode.containerInfo,Kn=!0;break t}l=l.return}if(Ge===null)throw Error($(160));_1(r,o,a),Ge=null,Kn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)x1(t,e,n),t=t.sibling}var Yi=null;function x1(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Hn(t,e,n),Gn(e),s&4&&(Ga(3,e,e.return),Pc(3,e),Ga(5,e,e.return));break;case 1:Hn(t,e,n),Gn(e),s&512&&(_e||i===null||vn(i,i.return)),s&64&&mn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Yi,Hn(t,e,n),Gn(e),s&512&&(_e||i===null||vn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(mn)e.stateNode=Y1(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Lc]||i[xn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),En(i,t,n),i[xn]=e,_n(i),t=i;break t;case"link":if(a=oS("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),En(i,t,n),s.head.appendChild(i);break;case"meta":if(a=oS("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),En(i,t,n),s.head.appendChild(i);break;default:throw Error($(468,t))}i[xn]=e,_n(i),t=i}e.stateNode=t}else mn||Y0(a,e.type,e.stateNode);else e.stateNode=rS(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||_e||t.parentNode.removeChild(t)):s.count--,n===null?mn||Y0(a,e.type,e.stateNode):rS(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Rm(e,e.memoizedProps,i.memoizedProps);break;case 27:Hn(t,e,n),Gn(e),s&512&&(_e||i===null||vn(i,i.return)),i!==null&&s&4&&Rm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ls,ls=!1,Hn(t,e,n),ls=a,Gn(e),s&512&&(_e||i===null||vn(i,i.return)),e.flags&32){t=e.stateNode;try{Oo(t,""),he=!0}catch(f){be(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Rm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Nm=!0);break;case 6:if(Hn(t,e,n),Gn(e),s&4){if(e.stateNode===null)throw Error($(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,he=!0}catch(f){be(e,e.return,f)}}break;case 3:if(he=!1,Nf=null,a=Yi,Yi=Ec(t.containerInfo),Hn(t,e,n),Yi=a,Gn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{ko(t.containerInfo)}catch(f){be(e,e.return,f)}Nm&&(Nm=!1,S1(e)),he=!1;break;case 4:s=ls,ls=mn,i=kv(),a=Yi,Yi=Ec(e.stateNode.containerInfo),Hn(t,e,n),Gn(e),Yi=a,he&&jl&&(th=!0),he=i,ls=s;break;case 12:Hn(t,e,n),Gn(e);break;case 31:Hn(t,e,n),Gn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cf(e,t)));break;case 13:Hn(t,e,n),Gn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(bh=di()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cf(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=mn,l=_e,c=ls;mn=o||a,ls=c||a,_e=l||r,Hn(t,e,n),_e=l,ls=c,mn=o,Gn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||mn||_e||(t=r||_e,n=mn,i=_e,mn=a||mn,_e=t,ya(e,2),mn=n,_e=i),!a&&ls||C0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,cf(e,n))));break;case 19:Hn(t,e,n),Gn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cf(e,t)));break;case 30:s&512&&(_e||i===null||vn(i,i.return)),s=kv(),a=jl,r=(n&335544064)===n,o=e.memoizedProps,jl=r&&Ks(o.default,o.update)!=="none",Hn(t,e,n),Gn(e),r&&i!==null&&he&&(e.flags|=4),jl=a,he=s;break;case 21:break;case 7:s&512&&(_e||i===null||vn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Hn(t,e,n),Gn(e)}}function Gn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(l1(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Og(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Lg(s))break;s=s.return}var r=i;if(n==null)throw Error($(160));switch(n.tag){case 27:var o=n.stateNode,l=Cm(e);jf(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Oo(c,""),n.flags&=-33);var f=Cm(e);jf(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=Cm(e);b0(e,u,p,r);break;default:throw Error($(161))}}catch(d){be(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function S1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;S1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Vo=!0,t.reset(),Vo=!1),e=e.sibling}}function so(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)M1(t,e),t=t.sibling;else d1(t,!1)}function M1(e,t){var n=e.alternate;if(n===null)E0(e,!1);else switch(e.tag){case 3:if(R0=cs=!1,Px(),so(t,e),!cs&&!th){if(e=hs,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];J1(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),R0=!0}hs=null;break;case 5:so(t,e);break;case 4:i=cs,cs=!1,so(t,e),cs&&(th=!0),cs=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?E0(e,!1):so(t,e));break;case 30:i=cs,s=Px(),cs=!1,so(t,e),cs&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Xs(a,r),r=Xs(n.memoizedProps,r);var o=Ks(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,jn=0,t=Ug(e,n,t,r,o,a,!0),jn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Po(e,e.memoizedProps.onUpdate),hs=s):s!==null&&(s.push.apply(s,hs),hs=s),cs=(e.flags&32)!==0?!0:i;break;default:so(t,e)}}function us(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)p1(e,t.alternate,t),t=t.sibling}function ya(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ga(4,n,n.return),ya(n,i);break;case 1:vn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&o1(n,n.return,s),ya(n,i);break;case 27:(i&2)!==0&&sb(n.stateNode,n.type,n.memoizedProps);case 5:vn(n,n.return),n.tag!==5&&n.tag!==27||lc(n),ya(n,i);break;case 6:lc(n);break;case 26:vn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||_e||s.parentNode.removeChild(s),ya(n,i);break;case 22:n.memoizedState===null&&ya(n,i);break;case 30:vn(n,n.return),ya(n,i);break;case 7:vn(n,n.return);default:ya(n,i)}e=e.sibling}}function qi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:qi(s,a,n),Pc(4,a);break;case 1:if(qi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){be(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)mM(c[s],l)}catch(f){be(i,i.return,f)}}o&&r&64&&r1(a),fs(a,a.return);break;case 27:(n&2)!==0&&c1(a);case 5:a.tag!==5&&a.tag!==27||Ux(a),qi(s,a,n),o&&i===null&&r&4&&M0(a),fs(a,a.return);break;case 6:Ux(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||mn||Y0(Ec(l.ownerDocument),a.type,l),qi(s,a,n),o&&i===null&&r&4&&M0(a),fs(a,a.return);break;case 12:qi(s,a,n);break;case 31:qi(s,a,n),o&&r&4&&y1(s,a);break;case 13:qi(s,a,n),o&&r&4&&v1(s,a);break;case 22:a.memoizedState===null&&qi(s,a,n),fs(a,a.return);break;case 30:qi(s,a,n),fs(a,a.return);break;case 7:fs(a,a.return);default:qi(s,a,n)}t=t.sibling}}function Ig(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Uc(n))}function Pg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Uc(e))}function Ai(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)b1(e,t,n,i),t=t.sibling;else s&&h1(t)}function b1(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Af(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ai(e,t,n,i),a&2048&&Pc(9,t);break;case 1:Ai(e,t,n,i);break;case 3:Ai(e,t,n,i),s&&R0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Uc(a)));break;case 12:if(a&2048){Ai(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){be(t,t.return,c)}}else Ai(e,t,n,i);break;case 31:Ai(e,t,n,i);break;case 13:Ai(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Af(o),r._visibility&2?Ai(e,t,n,i):cc(e,t)):(s&&o!==null&&o.memoizedState!==null&&Af(t),r._visibility&2?Ai(e,t,n,i):(r._visibility|=2,ro(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Ig(o,t);break;case 24:Ai(e,t,n,i),a&2048&&Pg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(vs(a.child,!0),vs(t.child,!0))),Ai(e,t,n,i);break;default:Ai(e,t,n,i)}}function ro(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ro(a,r,o,l,s),Pc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?ro(a,r,o,l,s):cc(a,r):(f._visibility|=2,ro(a,r,o,l,s)),s&&c&2048&&Ig(r.alternate,r);break;case 24:ro(a,r,o,l,s),s&&c&2048&&Pg(r.alternate,r);break;default:ro(a,r,o,l,s)}t=t.sibling}}function cc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:cc(n,i),s&2048&&Ig(i.alternate,i);break;case 24:cc(n,i),s&2048&&Pg(i.alternate,i);break;default:cc(n,i)}t=t.sibling}}var pr=8192;function fr(e,t,n){if(e.subtreeFlags&pr)for(e=e.child;e!==null;)E1(e,t,n),e=e.sibling}function E1(e,t,n){switch(e.tag){case 26:fr(e,t,n),e.flags&pr&&(e.memoizedState!==null?QC(n,Yi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&cS(n,e)));break;case 5:fr(e,t,n),e.flags&pr&&(e=e.stateNode,(t&335544128)===t&&cS(n,e));break;case 3:case 4:var i=Yi;Yi=Ec(e.stateNode.containerInfo),fr(e,t,n),Yi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=pr,pr=16777216,fr(e,t,n),pr=i):fr(e,t,n));break;case 30:if((e.flags&pr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,fi===null&&(fi=new Map),fi.set(i,s)}fr(e,t,n);break;default:fr(e,t,n)}}function T1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Wl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];gn=i,w1(i,e)}T1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)A1(e),e=e.sibling}function A1(e){switch(e.tag){case 0:case 11:case 15:Wl(e),e.flags&2048&&Ga(9,e,e.return);break;case 3:Wl(e);break;case 12:Wl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wf(e)):Wl(e);break;default:Wl(e)}}function wf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];gn=i,w1(i,e)}T1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ga(8,t,t.return),wf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,wf(t));break;default:wf(t)}e=e.sibling}}function w1(e,t){for(;gn!==null;){var n=gn;switch(n.tag){case 0:case 11:case 15:Ga(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Uc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,gn=i;else t:for(n=e;gn!==null;){i=gn;var s=i.sibling,a=i.return;if(g1(i),i===n){gn=null;break t}if(s!==null){s.return=a,gn=s;break t}gn=a}}}var ZR={getCacheForType:function(e){var t=Sn(sn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Sn(sn).controller.signal}},JR=typeof WeakMap=="function"?WeakMap:Map,pe=0,Ce=null,ae=null,le=0,Se=0,li=null,Ta=!1,Zo=!1,Bg=!1,Zs=0,Je=0,Va=0,Sr=0,eh=0,hi=0,Io=0,uc=null,Qn=null,D0=!1,bh=0,R1=0,nh=1/0,ih=null,Ua=null,ke=0,Ji=null,Cr=null,ys=0,L0=0,O0=null,C1=null,Ro=null,Co=null,No=null,fc=0,Rf=null;function gi(){return(pe&2)!==0&&le!==0?le&-le:kt.T!==null?Fg():OS()}function N1(){if(hi===0)if((le&536870912)===0||ee){var e=Ju;Ju<<=1,(Ju&3932160)===0&&(Ju=262144),hi=e}else hi=536870912;return e=Tn.current,e!==null&&(e.flags|=32),hi}function Po(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Q1(Xs(e.memoizedProps,n))),Co===null&&(Co=[]),Co.push(t.bind(null,i))}}function ti(e,t,n){(e===Ce&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Bo(e,0),Aa(e,le,hi,!1)),Dc(e,n),((pe&2)===0||e!==Ce)&&(e===Ce&&((pe&2)===0&&(Sr|=n),Je===4&&Aa(e,le,hi,!1)),Ss(e))}function D1(e,t,n){if((pe&6)!==0)throw Error($(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Nc(e,t),s=i?jR(e,t):Dm(e,t,!0),a=i;do{if(s===0){Zo&&!i&&Aa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!KR(n)){s=Dm(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=uc;var l=o.current.memoizedState.isDehydrated;if(l&&(Bo(o,r).flags|=256),r=Dm(o,r,!1),r!==2&&r!==6){if(Bg&&!l){o.errorRecoveryDisabledLanes|=a,Sr|=a,s=4;break t}a=Qn,Qn=s,a!==null&&(Qn===null?Qn=a:Qn.push.apply(Qn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Bo(e,0),Aa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error($(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Aa(i,t,hi,!Ta);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error($(329))}if((t&62914560)===t&&(s=bh+300-di(),10<s)){if(Aa(i,t,hi,!Ta),ch(i,0,!0)!==0)break t;ys=t,i.timeoutHandle=Gg(zx.bind(null,i,n,Qn,ih,D0,t,hi,Sr,Io,Ta,a,"Throttled",-0,0),s);break t}zx(i,n,Qn,ih,D0,t,hi,Sr,Io,Ta,a,null,-0,0)}}break}while(!0);Ss(e)}function zx(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(a&335544064)===a;if(p=null,(x||y&8192||(y&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ps},fi=null,E1(t,a,p),x&&(y=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=Tc.bind(y),x.finished.then(y,y))),y=(a&62914560)===a?bh-di():(a&4194048)===a?R1-di():0,y=jC(p,y),y!==null)){ys=a,e.cancelPendingCommit=y(Hx.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),Aa(e,a,r,!c);return}Hx(e,t,a,n,i,s,r,o,l,c,f,p)}function KR(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!_i(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Aa(e,t,n,i){t=RS(e,t),t&=~eh,t&=~Sr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-mi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&NS(e,n,t)}function Eh(){return(pe&6)===0?(Bc(0,!1),!1):!0}function zg(){if(ae!==null){if(Se===0)var e=ae.return;else e=ae,Hs=Ur=null,Sg(e),To=null,yc=0,e=ae;for(;e!==null;)a1(e.alternate,e),e=e.return;ae=null}}function Bo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,yC(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ys=0,zg(),Ce=e,ae=n=Gs(e.current,null),le=t,Se=0,li=null,Ta=!1,Zo=Nc(e,t),Bg=!1,Io=hi=eh=Sr=Va=Je=0,Qn=uc=null,D0=!1,Zs=RS(e,t),ph(),n}function L1(e,t){Jt=null,kt.H=Jf,t===qo||t===_h?(t=fx(),Se=3):t===dg?(t=fx(),Se=4):Se=t===Cg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,li=t,ae===null&&(Je=1,Kf(e,Di(t,e.current)))}function O1(){var e=Tn.current;return e===null?!0:(le&4194048)===le?Ln===null:(le&62914560)===le||(le&536870912)!==0?e===Ln:!1}function U1(){var e=kt.H;return kt.H=Jf,e===null?Jf:e}function I1(){var e=kt.A;return kt.A=ZR,e}function sh(){Je=4,Ta||(le&4194048)!==le&&Tn.current!==null||(Zo=!0),(Va&134217727)===0&&(Sr&134217727)===0||Ce===null||Aa(Ce,le,hi,!1)}function Dm(e,t,n){var i=pe;pe|=2;var s=U1(),a=I1();(Ce!==e||le!==t)&&(ih=null,Bo(e,t)),t=!1;var r=Je;t:do try{if(Se!==0&&ae!==null){var o=ae,l=li;switch(Se){case 8:zg(),r=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var c=Se;if(Se=0,li=null,xo(e,o,l,c),n&&Zo){r=0;break t}break;default:c=Se,Se=0,li=null,xo(e,o,l,c)}}QR(),r=Je;break}catch(f){L1(e,f)}while(!0);return t&&e.shellSuspendCounter++,Hs=Ur=null,pe=i,kt.H=s,kt.A=a,ae===null&&(Ce=null,le=0,ph()),r}function QR(){for(;ae!==null;)P1(ae)}function jR(e,t){var n=pe;pe|=2;var i=U1(),s=I1();Ce!==e||le!==t?(ih=null,nh=di()+500,Bo(e,t)):Zo=Nc(e,t);t:do try{if(Se!==0&&ae!==null){t=ae;var a=li;e:switch(Se){case 1:Se=0,li=null,xo(e,t,a,1);break;case 2:case 9:if(ux(a)){Se=0,li=null,Fx(t);break}t=function(){Se!==2&&Se!==9||Ce!==e||(Se=7),Ss(e)},a.then(t,t);break t;case 3:Se=7;break t;case 4:Se=5;break t;case 7:ux(a)?(Se=0,li=null,Fx(t)):(Se=0,li=null,xo(e,t,a,7));break;case 5:var r=null;switch(ae.tag){case 26:r=ae.memoizedState;case 5:case 27:var o=ae;if(r?ob(r):o.stateNode.complete){Se=0,li=null;var l=o.sibling;if(l!==null)ae=l;else{var c=o.return;c!==null?(ae=c,Th(c)):ae=null}break e}}Se=0,li=null,xo(e,t,a,5);break;case 6:Se=0,li=null,xo(e,t,a,6);break;case 8:zg(),Je=6;break t;default:throw Error($(462))}}$R();break}catch(f){L1(e,f)}while(!0);return Hs=Ur=null,kt.H=i,kt.A=s,pe=n,ae!==null?0:(Ce=null,le=0,ph(),Je)}function $R(){for(;ae!==null&&!gw();)P1(ae)}function P1(e){var t=s1(e.alternate,e,Zs);e.memoizedProps=e.pendingProps,t===null?Th(e):ae=t}function Fx(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=wx(n,t,t.pendingProps,t.type,void 0,le);break;case 11:t=wx(n,t,t.pendingProps,t.type.render,t.ref,le);break;case 5:Sg(t);var i=t;i===yn&&(ee?(Vf(i),i.tag===5&&i.stateNode!=null&&(Ue=i.stateNode)):(Vf(i),ee=!0));default:a1(n,t),t=ae=rM(t,Zs),t=s1(n,t,Zs)}e.memoizedProps=e.pendingProps,t===null?Th(e):ae=t}function xo(e,t,n,i){Hs=Ur=null,Sg(t),To=null,yc=0;var s=t.return;try{if(HR(e,s,t,n,le)){Je=1,Kf(e,Di(n,e.current)),ae=null;return}}catch(a){if(s!==null)throw ae=s,a;Je=1,Kf(e,Di(n,e.current)),ae=null;return}t.flags&32768?(ee||i===1?e=!0:Zo||(le&536870912)!==0?e=!1:(Ta=e=!0,(i===2||i===9||i===3||i===6)&&(i=Tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),B1(t,e)):Th(t)}function Th(e){var t=e;do{if((t.flags&32768)!==0){B1(t,Ta);return}e=t.return;var n=XR(t.alternate,t,Zs);if(n!==null){ae=n;return}if(t=t.sibling,t!==null){ae=t;return}ae=t=e}while(t!==null);Je===0&&(Je=5)}function B1(e,t){do{var n=WR(e.alternate,e);if(n!==null){n.flags&=32767,ae=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ae=e;return}ae=e=n}while(e!==null);Je=6,ae=null}function Hx(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do Ah();while(ke!==0);if((pe&6)!==0)throw Error($(327));if(t!==null){if(t===e.current)throw Error($(177));e===Ce&&(ae=Ce=null,le=0),Cr=t,Ji=e,ys=n,O0=s,C1=i,tC(e,t,n,r,o,l,p)}}function tC(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(L0=o,o|=og,Aw(e,n,o,i,s,a),Co=null,(n&335544064)===n?(No=RR(e),i=10262):(No=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,rC(Bf,function(){return B0(),null})):(e.callbackNode=null,e.callbackPriority=0),$f=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null,s=me.p,me.p=2,a=pe,pe|=4;try{qR(e,t,n)}finally{pe=a,me.p=s,kt.T=i}}ke=1,$f?Ro=EC(r,e.containerInfo,No,U0,I0,nC,P0,B0,eC,null,null):(U0(),I0(),P0())}function eC(e){if(ke!==0){var t=Ji.onRecoverableError;t(e,{componentStack:null})}}function nC(){ke===3&&(ke=0,M1(Cr,Ji),ke=4)}function U0(){if(ke===1){ke=0;var e=Ji,t=Cr,n=ys,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null;var s=me.p;me.p=2;var a=pe;pe|=4;try{jl=th=!1,x1(t,e,n),n=G0;var r=jS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&QS(o.ownerDocument.documentElement,o)){if(l!==null&&rg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),y=o.textContent.length,x=Math.min(l.start,y),_=l.end===void 0?x:Math.min(l.end,y);!d.extend&&x>_&&(r=_,_=x,x=r);var h=nx(o,x),m=nx(o,_);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var v=p.createRange();v.setStart(h.node,h.offset),d.removeAllRanges(),x>_?(d.addRange(v),d.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),d.addRange(v))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var S=p[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}Vo=!!H0,G0=H0=null}finally{pe=a,me.p=s,kt.T=i}}e.current=t,ke=2}}function I0(){if(ke===2){ke=0;var e=Ji,t=Cr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=kt.T,kt.T=null;var i=me.p;me.p=2;var s=pe;pe|=4;try{p1(e,t.alternate,t)}finally{pe=s,me.p=i,kt.T=n}}ke=3}}function P0(){if(ke===4||ke===3){ke=0;var e=Ro;Ro=null,_w();var t=Ji,n=Cr,i=ys,s=C1,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?ke=5:(ke=0,Cr=Ji=null,z1(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ua=null),tg(i),n=n.stateNode,pi&&typeof pi.onCommitFiberRoot=="function")try{pi.onCommitFiberRoot(Cc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=kt.T,a=me.p,me.p=2,kt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{kt.T=n,me.p=a}}if(s=Co,r=No,No=null,s!==null&&(Co=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ys&3)!==0&&Ah(),Ss(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Rf?fc++:(fc=0,Rf=t):(fc=0,Rf=null),Bc(0,!1)}}function z1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Uc(t)))}function Ah(){return Ro!==null&&(Ro.skipTransition(),Ro=null),U0(),I0(),P0(),B0()}function B0(){if(ke!==5)return!1;var e=Ji,t=L0;L0=0;var n=tg(ys),i=kt.T,s=me.p;try{me.p=32>n?32:n,kt.T=null,n=O0,O0=null;var a=Ji,r=ys;if(ke=0,Cr=Ji=null,ys=0,(pe&6)!==0)throw Error($(331));var o=pe;if(pe|=4,A1(a.current),b1(a,a.current,r,n),pe=o,Bc(0,!1),pi&&typeof pi.onPostCommitFiberRoot=="function")try{pi.onPostCommitFiberRoot(Cc,a)}catch{}return!0}finally{me.p=s,kt.T=i,z1(e,t)}}function Gx(e,t,n){t=Di(n,t),t=g0(e.stateNode,t,2),e=Da(e,t,2),e!==null&&(Dc(e,2),Ss(e))}function be(e,t,n){if(e.tag===3)Gx(e,e,n);else for(;t!==null;){if(t.tag===3){Gx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ua===null||!Ua.has(i))){e=Di(n,e),n=$M(2),i=Da(t,n,2),i!==null&&(t1(n,i,t,e),Dc(i,2),Ss(i));break}}t=t.return}}function Lm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new JR;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Bg=!0,s.add(n),e=iC.bind(null,e,t,n),t.then(e,e))}function iC(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(le&n)===n&&((Je===4||Je===3&&(le&62914560)===le&&300>di()-bh)&&(pe&2)===0?Bo(e,0):eh|=n,Io===le&&(Io=0)),Ss(e)}function F1(e,t){t===0&&(t=CS()),e=Or(e,t),e!==null&&(Dc(e,t),Ss(e))}function sC(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),F1(e,n)}function aC(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error($(314))}i!==null&&i.delete(t),F1(e,n)}function rC(e,t){return j0(e,t)}var zo=null,oo=null,z0=!1,ah=!1,Om=!1,wa=0;function Ss(e){e!==oo&&e.next===null&&(oo===null?zo=oo=e:oo=oo.next=e),ah=!0,z0||(z0=!0,lC())}function Bc(e,t){if(!Om&&ah){Om=!0;do for(var n=!1,i=zo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-mi(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Vx(i,a))}else a=le,a=ch(i,i===Ce?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Nc(i,a)||(n=!0,Vx(i,a));i=i.next}while(n);Om=!1}}function oC(){H1()}function H1(){ah=z0=!1;var e=0;wa!==0&&_C()&&(e=wa);for(var t=di(),n=null,i=zo;i!==null;){var s=i.next,a=G1(i,t);a===0?(i.next=null,n===null?zo=s:n.next=s,s===null&&(oo=n)):(n=i,(e!==0||(a&3)!==0)&&(ah=!0)),i=s}ke!==0&&ke!==5||Bc(e,!1),wa!==0&&(wa=0)}function G1(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-mi(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=Tw(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ce,n=le,n=ch(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&fm(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Nc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&fm(i),tg(n)){case 2:case 8:n=AS;break;case 32:n=Bf;break;case 268435456:n=wS;break;default:n=Bf}return i=V1.bind(null,e),n=j0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&fm(i),e.callbackPriority=2,e.callbackNode=null,2}function V1(e,t){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ah()&&e.callbackNode!==n)return null;var i=le;return i=ch(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(D1(e,i,t),G1(e,di()),e.callbackNode!=null&&e.callbackNode===n?V1.bind(null,e):null)}function Vx(e,t){if(Ah())return null;D1(e,t,!0)}function lC(){vC(function(){(pe&6)!==0?j0(TS,oC):H1()})}function Fg(){if(wa===0){var e=Tr;e===0&&(e=Zu,Zu<<=1,(Zu&261888)===0&&(Zu=256)),wa=e}return wa}function kx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:gf(e)}function cC(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=kx((s[ni]||null).action),r=i.submitter;r&&(t=(t=r[ni]||null)?kx(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new fh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(wa!==0){var l=new FormData(s,r);p0(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),p0(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(uf=0;uf<i0.length;uf++)ff=i0[uf],Xx=ff.toLowerCase(),Wx=ff[0].toUpperCase()+ff.slice(1),Ki(Xx,"on"+Wx);var ff,Xx,Wx,uf;Ki(tM,"onAnimationEnd");Ki(eM,"onAnimationIteration");Ki(nM,"onAnimationStart");Ki("dblclick","onDoubleClick");Ki("focusin","onFocus");Ki("focusout","onBlur");Ki(xR,"onTransitionRun");Ki(SR,"onTransitionStart");Ki(MR,"onTransitionCancel");Ki(iM,"onTransitionEnd");Lo("onMouseEnter",["mouseout","mouseover"]);Lo("onMouseLeave",["mouseout","mouseover"]);Lo("onPointerEnter",["pointerout","pointerover"]);Lo("onPointerLeave",["pointerout","pointerover"]);Dr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sc));function k1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Ff(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Ff(f)}s.currentTarget=null,a=l}}}}function se(e,t){var n=t[Fv];n===void 0&&(n=t[Fv]=new Set);var i=e+"__bubble";n.has(i)||(X1(t,e,2,!1),n.add(i))}function Um(e,t,n){var i=0;t&&(i|=4),X1(n,e,i,t)}var hf="_reactListening"+Math.random().toString(36).slice(2);function Hg(e){if(!e[hf]){e[hf]=!0,IS.forEach(function(n){n!=="selectionchange"&&(uC.has(n)||Um(n,!1,e),Um(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hf]||(t[hf]=!0,Um("selectionchange",!1,t))}}function X1(e,t,n,i){switch(pb(t)){case 2:var s=n3;break;case 8:s=i3;break;default:s=Yg}n=s.bind(null,t,n,e),s=void 0,!$m||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Im(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=mr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}kS(function(){var c=a,f=ng(n),p=[];t:{var u=sM.get(e);if(u!==void 0){var d=fh,y=e;switch(e){case"keypress":if(yf(n)===0)break t;case"keydown":case"keyup":d=Kw;break;case"focusin":y="focus",d=_m;break;case"focusout":y="blur",d=_m;break;case"beforeblur":case"afterblur":d=_m;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Yv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=zw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=eR;break;case tM:case eM:case nM:d=Gw;break;case iM:d=iR;break;case"scroll":case"scrollend":d=Pw;break;case"wheel":d=aR;break;case"copy":case"cut":case"paste":d=kw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Jv;break;case"submit":d=$w;break;case"toggle":case"beforetoggle":d=oR}var x=(t&4)!==0,_=!x&&(e==="scroll"||e==="scrollend"),h=x?u!==null?u+"Capture":null:u;x=[];for(var m=c,v;m!==null;){var S=m;if(v=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||v===null||h===null||(S=dc(m,h),S!=null&&x.push(Mc(m,S,v))),_)break;m=m.return}0<x.length&&(u=new d(u,y,null,n,f),p.push({event:u,listeners:x}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==jm&&(y=n.relatedTarget||n.fromElement)&&(mr(y)||y[Xo]))break t;(u||d)&&(y=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?mr(d):null,d!==null&&(_=Rc(d),x=d.tag,d!==_||x!==5&&x!==27&&x!==6)&&(d=null)):(u=null,d=c),u!==d&&(x=Yv,S="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=Jv,S="onPointerLeave",h="onPointerEnter",m="pointer"),_=u==null?y:Kl(u),v=d==null?y:Kl(d),y=new x(S,m+"leave",u,n,f),y.target=_,y.relatedTarget=v,S=null,mr(f)===c&&(x=new x(h,m+"enter",d,n,f),x.target=v,x.relatedTarget=_,S=x),_=S,x=u&&d?Hm(u,d,fC):null,u!==null&&qx(p,y,u,x,!1),d!==null&&_!==null&&qx(p,_,d,x,!0)))}t:{if(u=c?Kl(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=$v;else if(jv(u))if(JS)T=_R;else{T=mR;var b=pR}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&eg(c.elementType)&&(T=$v):T=gR;if(T&&(T=T(e,c))){ZS(p,T,n,f);break t}b&&b(e,u,c)}switch(b=c?Kl(c):window,e){case"focusin":(jv(b)||b.contentEditable==="true")&&(po=b,e0=c,ec=null);break;case"focusout":ec=e0=po=null;break;case"mousedown":n0=!0;break;case"contextmenu":case"mouseup":case"dragend":n0=!1,ix(p,n,f);break;case"selectionchange":if(vR)break;case"keydown":case"keyup":ix(p,n,f)}var g;if(ag)t:{switch(e){case"compositionstart":var M="onCompositionStart";break t;case"compositionend":M="onCompositionEnd";break t;case"compositionupdate":M="onCompositionUpdate";break t}M=void 0}else ho?qS(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(WS&&n.locale!=="ko"&&(ho||M!=="onCompositionStart"?M==="onCompositionEnd"&&ho&&(g=XS()):(ba=f,ig="value"in ba?ba.value:ba.textContent,ho=!0)),b=rh(c,M),0<b.length&&(M=new Zv(M,e,null,n,f),p.push({event:M,listeners:b}),g?M.data=g:(g=YS(n),g!==null&&(M.data=g)))),(g=cR?uR(e,n):fR(e,n))&&(M=rh(c,"onBeforeInput"),0<M.length&&(b=new Zv("onBeforeInput","beforeinput",null,n,f),p.push({event:b,listeners:M}),b.data=g)),cC(p,e,c,n,f)}k1(p,t)})}function Mc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=dc(e,n),s!=null&&i.unshift(Mc(e,s,a)),s=dc(e,t),s!=null&&i.push(Mc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function fC(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function qx(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=dc(n,a),c!=null&&r.unshift(Mc(n,c,l))):s||(c=dc(n,a),c!=null&&r.push(Mc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var hC=/\r\n?/g,dC=/\u0000|\uFFFD/g;function Yx(e){return(typeof e=="string"?e:""+e).replace(hC,`
`).replace(dC,"")}function W1(e,t){return t=Yx(t),Yx(e)===t}function Me(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Oo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Oo(e,""+i);else return;break;case"className":Qu(e,"class",i);break;case"tabIndex":Qu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Qu(e,n,i);break;case"style":VS(e,i,a);return;case"data":if(t!=="object"){Qu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=gf(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Me(e,t,"name",s.name,s,null),Me(e,t,"formEncType",s.formEncType,s,null),Me(e,t,"formMethod",s.formMethod,s,null),Me(e,t,"formTarget",s.formTarget,s,null)):(Me(e,t,"encType",s.encType,s,null),Me(e,t,"method",s.method,s,null),Me(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=gf(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ps);return;case"onScroll":i!=null&&se("scroll",e);return;case"onScrollEnd":i!=null&&se("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error($(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error($(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=gf(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":se("beforetoggle",e),se("toggle",e),mf(e,"popover",i);break;case"xlinkActuate":Bs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Bs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Bs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Bs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Bs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Bs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Bs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Bs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Bs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":mf(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Uw.get(n)||n,mf(e,n,i);else return}he=!0}function F0(e,t,n,i,s,a){switch(n){case"style":VS(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error($(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error($(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Oo(e,i);else if(typeof i=="number"||typeof i=="bigint")Oo(e,""+i);else return;break;case"onScroll":i!=null&&se("scroll",e);return;case"onScrollEnd":i!=null&&se("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ps);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!PS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[ni]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}he=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):mf(e,n,i)}return}he=!0}function En(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":se("error",e),se("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Me(e,t,a,r,n,null)}}s&&Me(e,t,"srcSet",n.srcSet,n,null),i&&Me(e,t,"src",n.src,n,null);return;case"input":se("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error($(137,t));break;default:Me(e,t,i,f,n,null)}}FS(e,a,o,l,c,r,s,!1);return;case"select":se("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Me(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Mo(e,!!i,t,!1):n!=null&&Mo(e,!!i,n,!0);return;case"textarea":se("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error($(91));break;default:Me(e,t,r,o,n,null)}GS(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Me(e,t,l,i,n,null));return;case"dialog":se("beforetoggle",e),se("toggle",e),se("cancel",e),se("close",e);break;case"iframe":case"object":se("load",e);break;case"video":case"audio":for(i=0;i<Sc.length;i++)se(Sc[i],e);break;case"image":se("error",e),se("load",e);break;case"details":se("toggle",e);break;case"embed":case"source":case"link":se("error",e),se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Me(e,t,c,i,n,null)}return;default:if(eg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&F0(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Me(e,t,o,i,n,null))}var pC={};function mC(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||Me(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(he=!0),a=d;break;case"name":d!==p&&(he=!0),s=d;break;case"checked":d!==p&&(he=!0),c=d;break;case"defaultChecked":d!==p&&(he=!0),f=d;break;case"value":d!==p&&(he=!0),r=d;break;case"defaultValue":d!==p&&(he=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error($(137,t));break;default:d!==p&&Me(e,t,u,d,i,p)}}Qm(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||Me(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(he=!0),u=a;break;case"defaultValue":a!==l&&(he=!0),o=a;break;case"multiple":a!==l&&(he=!0),r=a;default:a!==l&&Me(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?Mo(e,!!n,u,!1):!!i!=!!n&&(t!=null?Mo(e,!!n,t,!0):Mo(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Me(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(he=!0),u=s;break;case"defaultValue":s!==a&&(he=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error($(91));break;default:s!==a&&Me(e,t,r,s,i,a)}HS(e,u,d);return;case"option":for(var y in n)u=n[y],n.hasOwnProperty(y)&&u!=null&&!i.hasOwnProperty(y)&&(y==="selected"?e.selected=!1:Me(e,t,y,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(he=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):Me(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)u=n[x],n.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x)&&Me(e,t,x,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error($(137,t));break;default:Me(e,t,c,u,i,d)}return;default:if(eg(t)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&F0(e,t,_,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||F0(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Me(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||Me(e,t,p,u,i,d)}function Zx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function gC(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Zx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&Zx(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var H0=null,G0=null;function bc(e){return e.nodeType===9?e:e.ownerDocument}function Jx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function q1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Y1(e,t,n,i){return n=bc(n).createElement(e),n[xn]=i,n[ni]=t,En(n,e,t),_n(n),n}function V0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pm=null;function _C(){var e=window.event;return e&&e.type==="popstate"?e===Pm?!1:(Pm=e,!0):(Pm=null,!1)}var Gg=typeof setTimeout=="function"?setTimeout:void 0,yC=typeof clearTimeout=="function"?clearTimeout:void 0,Kx=typeof Promise=="function"?Promise:void 0,Qx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gg,vC=typeof queueMicrotask=="function"?queueMicrotask:typeof Kx<"u"?function(e){return Kx.resolve(null).then(e).catch(xC)}:Gg;function xC(e){setTimeout(function(){throw e})}function Xa(e){return e==="head"}function jx(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),ko(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")zm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,zm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Lc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&zm(e.ownerDocument.body);n=s}while(n);ko(t)}function $x(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Z1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function J1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function K1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function k0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return K1(t,n,e)}function SC(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return K1(t,n,e)}function MC(e){return e.documentElement.clientHeight}function bC(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EC(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,y=c.fonts.status;i();var x=[];if(y==="loaded"&&(MC(c),c.fonts.status==="loading"&&x.push(c.fonts.ready)),y=x.length,e!==null)for(var _=e.suspenseyImages,h=0,m=0;m<_.length;m++){var v=_[m];if(!v.complete){var S=v.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<u.innerHeight&&S.left<u.innerWidth){if(h+=lb(v),h>Df){x.length=y;break}v=new Promise(bC.bind(v)),x.push(v)}}}if(0<x.length)return u=Promise.race([Promise.all(x),new Promise(function(T){return setTimeout(T,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var y=u[d],x=y.effect,_=x.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){p.push(y),y=x.getKeyframes();for(var h=_=void 0,m=!0,v=0;v<y.length;v++){var S=y[v],T=S.width;if(_===void 0)_=T;else if(_!==T){m=!1;break}if(T=S.height,h===void 0)h=T;else if(h!==T){m=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}m&&_!==void 0&&h!==void 0&&(x.setKeyframes(y),m=getComputedStyle(x.target,x.pseudoElement),m.width!==_||m.height!==h)&&(m=y[0],m.width=_,m.height=h,m=y[y.length-1],m.width=_,m.height=h,x.setKeyframes(y))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function gr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}gr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ne({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};gr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Q1(e){return{name:e,group:new gr("group",e),imagePair:new gr("image-pair",e),old:new gr("old",e),new:new gr("new",e)}}function yi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}yi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(j1(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Fo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),ei(this._fragmentFiber.child,!1,TC,e,o,i)}this._eventListeners=a}};function TC(e,t,n,i){return cn(e).addEventListener(t,n,i),!1}yi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=j1(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Fo(s.optionsOrUseCapture),ei(this._fragmentFiber.child,!1,AC,e,n,s),i.splice(t,1),a!==null&&a()}};function AC(e,t,n,i){return cn(e).removeEventListener(t,n,i),!1}function Fo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function tS(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function j1(e,t,n,i){if(e.length===0)return-1;i=tS(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&tS(a.optionsOrUseCapture)===i)return s}return-1}yi.prototype.dispatchEvent=function(e){var t=Nr(this._fragmentFiber);if(t===null)return!0;t=cn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Fo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Fo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};yi.prototype.focus=function(e){ei(this._fragmentFiber.child,!0,$1,e,void 0,void 0)};function $1(e,t){return e.tag===6?!1:(e=cn(e),zC(e,t))}yi.prototype.focusLast=function(e){var t=[];ei(this._fragmentFiber.child,!0,Vg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!$1(t[n],e);n--);};function Vg(e,t){return t.push(e),!1}yi.prototype.blur=function(){var e=Nr(this._fragmentFiber);e!==null&&(e=cn(e),e=bc(e).activeElement,e!==null&&ei(this._fragmentFiber.child,!1,wC,e,void 0,void 0))};function wC(e,t){return e.tag===6?!1:(e=cn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}yi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ei(this._fragmentFiber.child,!1,RC,e,void 0,void 0)};function RC(e,t){return e.tag===6||(e=cn(e),t.observe(e)),!1}yi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ei(this._fragmentFiber.child,!1,CC,e,void 0,void 0);for(var n=t=0;n<Zi.length;n++){var i=Zi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Zi[t++]=i}Zi.length=t}};function CC(e,t){return e.tag===6||(e=cn(e),t.unobserve(e)),!1}var Zi=[],Bm=!1;function NC(e,t,n){Zi.push({fragmentInstance:e,observer:t,instance:n}),Bm||(Bm=!0,FC(function(){Bm=!1;var i=Zi;Zi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}yi.prototype.getClientRects=function(){var e=[];return ei(this._fragmentFiber.child,!1,DC,e,void 0,void 0),e};function DC(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=cn(e),t.push.apply(t,e.getClientRects());return!1}yi.prototype.getRootNode=function(e){var t=Nr(this._fragmentFiber);return t===null?this:cn(t).getRootNode(e)};yi.prototype.compareDocumentPosition=function(e){var t=Nr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ei(this._fragmentFiber.child,!1,Vg,n,void 0,void 0);var i=cn(t);if(n.length===0){if(n=i,Ov(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=SS(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=cn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=cn(n[0]),s=cn(n[n.length-1]);var a=Ov(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||LC(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function LC(e,t,n,i,s){var a=mr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Nr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Hm(n,a,Uv),t===null?t=!1:(ei(t,!0,lw,a,n),a=lo,lo=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Hm(i,a,Uv),t===null?t=!1:(ei(t,!0,cw,a,i),a=lo,Fm=lo=null,t=a!==null)),t):!1}function eS(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}yi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error($(566));var t=[];ei(this._fragmentFiber.child,!1,Vg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=SS(this._fragmentFiber);if(i=n?i[1]||i[0]||Nr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=cn(i),eS(e,n);return}if(i=cn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=cn(s),eS(s,n)):cn(s).scrollIntoView(e),i+=n?-1:1}};function OC(e,t){return e=cn(e),tb(e,t),!1}function tb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function eb(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Fo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Zi.length;o++){var l=Zi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Zi[r++]=l)}Zi.length=r,a.observe(e)}),tb(e,t))}function UC(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Fo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?NC(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function X0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":X0(n),uh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function IC(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Lc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Oi(e.nextSibling),e===null)break}return null}function PC(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Oi(e.nextSibling),e===null))return null;return e}function nb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Oi(e.nextSibling),e===null))return null;return e}function W0(e){return e.data==="$?"||e.data==="$~"}function kg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function BC(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Oi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var q0=null;function nS(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Oi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function iS(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function zC(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function FC(e){Qx(function(){Qx(function(t){return e(t)})})}function ib(e,t,n){switch(t=bc(n),e){case"html":if(e=t.documentElement,!e)throw Error($(452));return e;case"head":if(e=t.head,!e)throw Error($(453));return e;case"body":if(e=t.body,!e)throw Error($(454));return e;default:throw Error($(451))}}function sb(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Me(e,t,i,null,pC,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ps&&(e.onclick=null),uh(e)}function zm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);uh(e)}var Ui=new Map,sS=new Set;function Ec(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Qs=me.d;me.d={f:HC,r:GC,D:VC,C:kC,L:XC,m:WC,X:YC,S:qC,M:ZC};function HC(){var e=Qs.f(),t=Eh();return e||t}function GC(e){var t=Wo(e);t!==null&&t.tag===5&&t.type==="form"?VM(t):Qs.r(e)}var Jo=typeof document>"u"?null:document;function ab(e,t,n){var i=Jo;if(i&&typeof t=="string"&&t){var s=Ni(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),sS.has(s)||(sS.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),En(t,"link",e),_n(t),i.head.appendChild(t)))}}function VC(e){Qs.D(e),ab("dns-prefetch",e,null)}function kC(e,t){Qs.C(e,t),ab("preconnect",e,t)}function XC(e,t,n){Qs.L(e,t,n);var i=Jo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ni(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ni(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ni(n.imageSizes)+'"]')):s+='[href="'+Ni(e)+'"]';var a=s;switch(t){case"style":a=Ho(e);break;case"script":a=Ko(e)}if(!(Ui.has(a)||(e=Ne({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ui.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(zc(a))||t==="script"&&i.querySelector(Fc(a))))){var r=i.createElement("link");En(r,"link",e),t==="style"&&(r[zf]=!0,r.onload=r.onerror=function(){US(r)}),_n(r),i.head.appendChild(r)}}}function WC(e,t){Qs.m(e,t);var n=Jo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ni(i)+'"][href="'+Ni(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Ko(e)}if(!Ui.has(a)&&(e=Ne({rel:"modulepreload",href:e},t),Ui.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Fc(a)))return}i=n.createElement("link"),En(i,"link",e),_n(i),n.head.appendChild(i)}}}function qC(e,t,n){Qs.S(e,t,n);var i=Jo;if(i&&e){var s=So(i).hoistableStyles,a=Ho(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(zc(a)))o.loading=5;else{e=Ne({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ui.get(a))&&Xg(e,n);var l=r=i.createElement("link");_n(l),En(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Cf(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function YC(e,t){Qs.X(e,t);var n=Jo;if(n&&e){var i=So(n).hoistableScripts,s=Ko(e),a=i.get(s);a||(a=n.querySelector(Fc(s)),a||(e=Ne({src:e,async:!0},t),(t=Ui.get(s))&&Wg(e,t),a=n.createElement("script"),_n(a),En(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function ZC(e,t){Qs.M(e,t);var n=Jo;if(n&&e){var i=So(n).hoistableScripts,s=Ko(e),a=i.get(s);a||(a=n.querySelector(Fc(s)),a||(e=Ne({src:e,async:!0,type:"module"},t),(t=Ui.get(s))&&Wg(e,t),a=n.createElement("script"),_n(a),En(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function aS(e,t,n,i){var s=(s=Ra.current)?Ec(s):null;if(!s)throw Error($(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ho(n.href),t=So(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ho(n.href);var a=So(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(zc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ui.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ui.set(e,a)),JC(s,e,a,r.state))),t&&i===null)throw Error($(528,""));return r}if(t&&i!==null)throw Error($(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ko(n),t=So(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error($(444,e))}}function Ho(e){return'href="'+Ni(e)+'"'}function zc(e){return'link[rel="stylesheet"]['+e+"]"}function rb(e){return Ne({},e,{"data-precedence":e.precedence,precedence:null})}function JC(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[zf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[zf]=!0,t.onload=t.onerror=US.bind(null,t),En(t,"link",n),_n(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ko(e){return'[src="'+Ni(e)+'"]'}function Fc(e){return"script[async]"+e}function rS(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ni(n.href)+'"]');if(i)return t.instance=i,_n(i),i;var s=Ne({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),_n(i),En(i,"style",s),Cf(i,n.precedence,e),t.instance=i;case"stylesheet":s=Ho(n.href);var a=e.querySelector(zc(s));if(a)return t.state.loading|=4,t.instance=a,_n(a),a;i=rb(n),(s=Ui.get(s))&&Xg(i,s),a=(e.ownerDocument||e).createElement("link"),_n(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),En(a,"link",i),t.state.loading|=4,Cf(a,n.precedence,e),t.instance=a;case"script":return a=Ko(n.src),(s=e.querySelector(Fc(a)))?(t.instance=s,_n(s),s):(i=n,(s=Ui.get(a))&&(i=Ne({},n),Wg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),_n(s),En(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error($(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Cf(i,n.precedence,e));return t.instance}function Cf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Wg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Nf=null;function oS(e,t,n){if(Nf===null){var i=new Map,s=Nf=new Map;s.set(n,i)}else s=Nf,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Lc]||a[xn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Y0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function KC(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function lS(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function ob(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function lb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cS(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=lb(t),e.suspenseyImages.push(t)),e=$C.bind(e),t.decode().then(e,e))}function QC(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ho(i.href),a=t.querySelector(zc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Tc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,_n(a);return}a=t.ownerDocument||t,i=rb(i),(s=Ui.get(s))&&Xg(i,s),a=a.createElement("link"),_n(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),En(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Tc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Df=0;function jC(e,t){return e.stylesheets&&e.count===0&&Lf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Lf(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Df===0&&(Df=62500*gC());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Lf(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Df?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function cb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Lf(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Tc(){this.count--,cb(this)}function $C(){this.imgCount--,cb(this)}var oh=null;function Lf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,oh=new Map,t.forEach(t3,e),oh=null,Tc.call(e))}function t3(e,t){if(!(t.state.loading&4)){var n=oh.get(e);if(n)var i=n.get(null);else{n=new Map,oh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Tc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Go={$$typeof:ds,Provider:null,Consumer:null,_currentValue:_r,_currentValue2:_r,_threadCount:0};function e3(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hm(0),this.hiddenUpdates=hm(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function ub(e,t,n,i,s,a,r,o,l,c,f,p){return e=new e3(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=$n(3,null,null,t),e.current=a,a.stateNode=e,t=fg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},pg(a),e}function fb(e){return e?(e=_o,e):_o}function hb(e,t,n,i,s,a){s=fb(s),i.context===null?i.context=s:i.pendingContext=s,i=Na(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Da(e,i,t),n!==null&&(ti(n,e,t),ic(n,e,t))}function uS(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function qg(e,t){uS(e,t),(e=e.alternate)&&uS(e,t)}function db(e){if(e.tag===13||e.tag===31){var t=Or(e,67108864);t!==null&&ti(t,e,67108864),qg(e,67108864)}}function fS(e){if(e.tag===13||e.tag===31){var t=gi();t=$0(t);var n=Or(e,t);n!==null&&ti(n,e,t),qg(e,t)}}var Vo=!0;function n3(e,t,n,i){var s=kt.T;kt.T=null;var a=me.p;try{me.p=2,Yg(e,t,n,i)}finally{me.p=a,kt.T=s}}function i3(e,t,n,i){var s=kt.T;kt.T=null;var a=me.p;try{me.p=8,Yg(e,t,n,i)}finally{me.p=a,kt.T=s}}function Yg(e,t,n,i){if(Vo){var s=Z0(i);if(s===null)Im(e,t,i,lh,n),hS(e,i);else if(a3(s,e,t,n,i))i.stopPropagation();else if(hS(e,i),t&4&&-1<s3.indexOf(e)){for(;s!==null;){var a=Wo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=hr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-mi(r);o.entanglements[1]|=l,r&=~l}Ss(a),(pe&6)===0&&(nh=di()+500,Bc(0,!1))}}break;case 31:case 13:o=Or(a,2),o!==null&&ti(o,a,2),Eh(),qg(a,2)}if(a=Z0(i),a===null&&Im(e,t,i,lh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Im(e,t,i,null,n)}}function Z0(e){return e=ng(e),Zg(e)}var lh=null;function Zg(e){if(lh=null,e=mr(e),e!==null){var t=Rc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=yS(t),e!==null)return e;e=null}else if(n===31){if(e=vS(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return lh=e,null}function pb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yw()){case TS:return 2;case AS:return 8;case Bf:case vw:return 32;case wS:return 268435456;default:return 32}default:return 32}}var J0=!1,Ia=null,Pa=null,Ba=null,Ac=new Map,wc=new Map,Sa=[],s3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hS(e,t){switch(e){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":Ac.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":wc.delete(t.pointerId)}}function ql(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Wo(t),t!==null&&db(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function a3(e,t,n,i,s){switch(t){case"focusin":return Ia=ql(Ia,e,t,n,i,s),!0;case"dragenter":return Pa=ql(Pa,e,t,n,i,s),!0;case"mouseover":return Ba=ql(Ba,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Ac.set(a,ql(Ac.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,wc.set(a,ql(wc.get(a)||null,e,t,n,i,s)),!0}return!1}function mb(e){var t=mr(e.target);if(t!==null){var n=Rc(t);if(n!==null){if(t=n.tag,t===13){if(t=yS(n),t!==null){e.blockedOn=t,zv(e.priority,function(){fS(n)});return}}else if(t===31){if(t=vS(n),t!==null){e.blockedOn=t,zv(e.priority,function(){fS(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Of(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Z0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);jm=i,n.target.dispatchEvent(i),jm=null}else return t=Wo(n),t!==null&&db(t),e.blockedOn=n,!1;t.shift()}return!0}function dS(e,t,n){Of(e)&&n.delete(t)}function r3(){J0=!1,Ia!==null&&Of(Ia)&&(Ia=null),Pa!==null&&Of(Pa)&&(Pa=null),Ba!==null&&Of(Ba)&&(Ba=null),Ac.forEach(dS),wc.forEach(dS)}function df(e,t){e.blockedOn===t&&(e.blockedOn=null,J0||(J0=!0,un.unstable_scheduleCallback(un.unstable_NormalPriority,r3)))}var pf=null;function pS(e){pf!==e&&(pf=e,un.unstable_scheduleCallback(un.unstable_NormalPriority,function(){pf===e&&(pf=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Zg(i||n)===null)continue;break}var a=Wo(n);a!==null&&(e.splice(t,3),t-=3,p0(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function ko(e){function t(l){return df(l,e)}Ia!==null&&df(Ia,e),Pa!==null&&df(Pa,e),Ba!==null&&df(Ba,e),Ac.forEach(t),wc.forEach(t);for(var n=0;n<Sa.length;n++){var i=Sa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Sa.length&&(n=Sa[0],n.blockedOn===null);)mb(n),n.blockedOn===null&&Sa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[ni]||null;if(typeof a=="function")r||pS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[ni]||null)o=r.formAction;else if(Zg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),pS(n)}}}function gb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Jg(e){this._internalRoot=e}wh.prototype.render=Jg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error($(409));var n=t.current,i=gi();hb(n,i,e,t,null,null)};wh.prototype.unmount=Jg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;hb(e.current,2,null,e,null,null),Eh(),t[Xo]=null}};function wh(e){this._internalRoot=e}wh.prototype.unstable_scheduleHydration=function(e){if(e){var t=OS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Sa.length&&t!==0&&t<Sa[n].priority;n++);Sa.splice(n,0,e),n===0&&mb(e)}};var mS=gS.version;if(mS!=="19.3.1")throw Error($(527,mS,"19.3.1"));me.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error($(188)):(e=Object.keys(e).join(","),Error($(268,e)));return e=ow(t),e=e!==null?xS(e):null,e=e===null?null:e.stateNode,e};var o3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:kt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Yl.isDisabled&&Yl.supportsFiber))try{Cc=Yl.inject(o3),pi=Yl}catch{}var Yl;Rh.createRoot=function(e,t){if(!_S(e))throw Error($(299));var n=!1,i="",s=KM,a=QM,r=jM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=ub(e,1,!1,null,null,n,i,null,s,a,r,gb),e[Xo]=t.current,Hg(e),new Jg(t)};Rh.hydrateRoot=function(e,t,n){if(!_S(e))throw Error($(299));var i=!1,s="",a=KM,r=QM,o=jM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=ub(e,1,!0,t,n??null,i,s,l,a,r,o,gb),t.context=fb(null),n=t.current,i=gi(),i=$0(i),s=Na(i),s.callback=null,Da(n,s,i),n=i,t.current.lanes=n,Dc(t,n),Ss(t),e[Xo]=t.current,Hg(e),new wh(t)};Rh.version="19.3.1"});var xb=rs((aI,vb)=>{"use strict";function yb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yb)}catch(e){console.error(e)}}yb(),vb.exports=_b()});var Mb=rs(Ch=>{"use strict";var l3=Symbol.for("react.transitional.element"),c3=Symbol.for("react.fragment");function Sb(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:l3,type:e,key:i,ref:t!==void 0?t:null,props:n}}Ch.Fragment=c3;Ch.jsx=Sb;Ch.jsxs=Sb});var Qo=rs((oI,bb)=>{"use strict";bb.exports=Mb()});var oi=da(Bl(),1),TA=da(xb(),1);var Xe=da(Qo(),1),ai=da(Bl(),1);var ze=Math.PI*2;function Wt(e,t=0,n=1){return e<t?t:e>n?n:e}function $t(e,t,n){return e+(t-e)*n}var On={easeOutCubic:e=>1-(1-e)**3,easeInOutCubic:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,easeOutQuint:e=>1-(1-e)**5};function Wa(e,t,n=0){let i=e/t*ze;return .55*Math.sin(i+n)+.3*Math.sin(2*i+n*1.7+1.1)+.15*Math.sin(3*i+n*2.3+2.4)}function jo(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function It(e){return Math.round(e*100)/100}function ii(e){return Math.round(e*1e4)/1e4}function Kg(e,t=.55,n=.62){let i=(e%360+360)%360,s=(1-Math.abs(2*n-1))*t,a=s*(1-Math.abs(i/60%2-1)),r=n-s/2,[o,l,c]=i<60?[s,a,0]:i<120?[a,s,0]:i<180?[0,s,a]:i<240?[0,a,s]:i<300?[a,0,s]:[s,0,a];function f(p){return Math.round((p+r)*255).toString(16).padStart(2,"0")}return`#${f(o)}${f(l)}${f(c)}`}function Ab(e,t,n,i,s=1){let a=e.a*n,r=a*e.k,o=e.cx*n,l=e.cy*n,c=Math.cos(e.tilt),f=Math.sin(e.tilt),p=`A${It(a)} ${It(r)} ${It(e.tilt*180/Math.PI)} 0 1 `;function u(S){let T=a*Math.cos(S),b=r*Math.sin(S);return`${It(o+T*c-b*f)} ${It(l+T*f+b*c)}`}let d=(e.phase+t*e.speed*ze)%ze,y=d+e.sweep*ze,x=u(d),_="",h="";for(let S=Math.floor(d/Math.PI);d<y;S++){let T=Math.min(y,(S+1)*Math.PI),b=u(T);if(x!==b){let g=T-d>Math.PI/2?p+u((d+T)/2):"",M=`M${x}${g}${p}${b}`;e.k<1&&S%2!==0?h+=M:_+=M}d=T,x=b}let m=c*a,v=f*a;return{id:i,front:_,back:h,width:e.width*n,opacity:s,grad:{x1:It(o-m),y1:It(l-v),x2:It(o+m),y2:It(l+v),stops:[Kg(e.hue),Kg(e.hue+e.hueSpan*.5),Kg(e.hue+e.hueSpan)]}}}var js=jo(659918),Qg=Array.from({length:6},(e,t)=>({a:1.3+js()*.1,k:.05+js()*.4,tilt:t/6*Math.PI+js()*.5,speed:3+js()*.7,phase:js()*ze,sweep:.6+js()*.25,hue:t*360/6+js()*30,hueSpan:60+js()*60,width:.05+js()*.012,cx:0,cy:.1})),wb=Array.from({length:4},(e,t)=>({a:.78+t*.2,k:.05+t*.02,tilt:-.62+t*.05,speed:.3,phase:.06*t,sweep:.4,hue:95+t*62,hueSpan:100,width:.05,cx:0,cy:-.12})),jg=[-.557,-.013,.532],$g=.165,t_=1.25,Eb=jo(48879),u3=Array.from({length:5},(e,t)=>({birth:t*.2,angle:Eb()*ze,rho:.58+Eb()*.18}));function Rb(e){let t=[];for(let n of u3){let i=e-n.birth;if(i<0||i>.62)continue;let s=n.rho*.75**(i*10),a=n.angle+i*100*Math.PI/180;t.push({x:Math.cos(a)*s,y:Math.sin(a)*s,r:.04+.028*Wt(i/.55),depth:Wt(1-s/.8),opacity:Wt(i/.06)*Wt((.62-i)/.08)})}return t}var Tb=jo(49383),Cb=Array.from({length:4},(e,t)=>{let n=t-1.5;return{a:.85*(1+n*.03),k:.15/.85*(1+n*.16),tilt:34*Math.PI/180+n*.035,speed:210/360,phase:-t*.045+Tb()*.012,sweep:.34,hue:t*85+Tb()*20,hueSpan:80,width:.095,cx:0,cy:0}}),Nb=.129,Db="#2496e8",Lb=-42,e_=1.003,Ob=.15,f3=1.14,h3=.45;function Ub(e){let t=Wt(e/h3);return t<1?1+(f3-1)*Math.sin(t*Math.PI)*(1-t*.35):1}var Ib=.054;var Pb={egg:[.8369,.8424,.8497,.8585,.8674,.8775,.8878,.8983,.9089,.9185,.9288,.9374,.9445,.9504,.9543,.9559,.9555,.9519,.9466,.9389,.9302,.9193,.9085,.8969,.8852,.8734,.8625,.8513,.8411,.8325,.8243,.8179,.8137,.8112,.8102,.8128,.8178,.8262,.8374,.8518,.8702,.8922,.9169,.9446,.9741,1.0023,1.0267,1.0433,1.0481,1.0393,1.0216,.997,.9697,.9418,.9169,.8949,.876,.8604,.849,.8394,.8337,.8314,.8305,.8326],hexagon:[.921,.9282,.9441,.9706,.9984,1.0059,.9896,.9562,.929,.9124,.9047,.9058,.9157,.9349,.9642,.9873,.9882,.9665,.9336,.9105,.8968,.8918,.8955,.908,.9293,.9611,.982,.9812,.959,.9282,.9089,.8978,.8964,.9026,.9189,.9439,.9778,.999,.9964,.9713,.9439,.9274,.9196,.9206,.9308,.9502,.9799,1.0121,1.0226,1.0071,.9752,.951,.9366,.9316,.9351,.9485,.9711,1.0026,1.0213,1.0155,.9863,.9547,.9347,.9232],triangle:[.7819,.8211,.8747,.944,1.0223,1.096,1.1401,1.134,1.0808,1.0047,.9265,.8603,.8104,.773,.745,.7273,.7151,.7118,.7148,.7245,.7427,.768,.8037,.8518,.9148,.9876,1.0583,1.1073,1.1109,1.0667,.994,.9164,.8482,.7948,.7555,.7261,.7056,.6925,.6859,.6869,.6938,.7084,.7305,.7615,.804,.8595,.9311,1.0092,1.0791,1.1171,1.1054,1.0501,.9779,.905,.845,.799,.7656,.7413,.7258,.716,.7146,.7204,.733,.7528]};var Nh=Array.from({length:64},(e,t)=>t/64*ze),Dh=Nh.map(Math.cos),Lh=Nh.map(Math.sin);function Oh(e,t={}){return{radii:[...Pb[e]],rot:0,cx:0,cy:0,sx:1,sy:1,...t}}function Ir(e,t={}){return{radii:Array.from({length:64},()=>e),rot:0,cx:0,cy:0,sx:1,sy:1,...t}}function Bb(e,t,n,i){return{radii:Nh.map((s,a)=>$t(e.radii[a]??1,t.radii[a]??1,n)),rot:$t(e.rot,t.rot+i,n),cx:$t(e.cx,t.cx,n),cy:$t(e.cy,t.cy,n),sx:$t(e.sx,t.sx,n),sy:$t(e.sy,t.sy,n)}}function zb(e,t,n=[]){let i=Math.cos(e.rot),s=Math.sin(e.rot);for(let a=0;a<64;a++){let r=e.radii[a]??1,o=r*(Dh[a]??0),l=r*(Lh[a]??0),c=o*i-l*s,f=o*s+l*i,p=n[a]??{x:0,y:0};p.x=(c*e.sx+e.cx)*t,p.y=(f*e.sy+e.cy)*t,n[a]=p}return n.length=64,n}function Fb(e,t=1/6){let n=e.length;if(n<3)return"";let i=e[0],s=`M${It(i.x)} ${It(i.y)}`;for(let a=0;a<n;a++){let r=e[(a-1+n)%n],o=e[a],l=e[(a+1)%n],c=e[(a+2)%n],f=o.x+(l.x-r.x)*t,p=o.y+(l.y-r.y)*t,u=l.x-(c.x-o.x)*t,d=l.y-(c.y-o.y)*t;s+=`C${It(f)} ${It(p)} ${It(u)} ${It(d)} ${It(l.x)} ${It(l.y)}`}return`${s}Z`}function $s(e,t,n){let i=Array.from({length:64},()=>0),s=e.length;for(let a=0;a<64;a++){let r=Dh[a]??0,o=Lh[a]??0,l=0;for(let c=0;c<s;c++){let f=e[c],p=e[(c+1)%s],u=p.x-f.x,d=p.y-f.y,y=r*d-o*u;if(Math.abs(y)<1e-9)continue;let x=f.x-t,_=f.y-n,h=(x*d-_*u)/y,m=(x*o-_*r)/y;h>l&&m>=0&&m<=1&&(l=h)}i[a]=l}return i}function Pr(e,t,n,i,s,a,r=96){let o=i-e,l=s-t,c=Math.hypot(o,l)||1e-6,f=Math.atan2(l,o),p=Math.acos(Math.max(-1,Math.min(1,(n-a)/c))),u=[];for(let d=0;d<=r/2;d++){let y=f+p+(ze-2*p)*d/(r/2);u.push({x:e+Math.cos(y)*n,y:t+Math.sin(y)*n})}for(let d=0;d<=r/2;d++){let y=f-p+2*p*d/(r/2);u.push({x:i+Math.cos(y)*a,y:s+Math.sin(y)*a})}return u}function Br(e,t){let n=e.length,i=(t/ze%1+1)%1*n,s=Math.floor(i);return $t(e[s%n]??1,e[(s+1)%n]??1,i-s)}function Hb(e,t=1,n=1){return Nh.map((i,s)=>{let a=Math.abs((Dh[s]??0)/t)**e,r=Math.abs((Lh[s]??0)/n)**e;return(a+r)**(-1/e)})}function zr(e){let t=Array.from({length:64},()=>0);for(let n=0;n<64;n++){let i=Dh[n]??0,s=Lh[n]??0,a=0;for(let r of e){let o=i*r.x+s*r.y,l=o*o-(r.x*r.x+r.y*r.y-r.r*r.r);if(l<0)continue;let c=o+Math.sqrt(l);c>a&&(a=c)}t[n]=a}return t}function d3(e,t,n=10){let i=e.length,s=[];function a(r,o){let l=o.x-r.x,c=o.y-r.y,f=Math.hypot(l,c)||1;return Math.atan2(-l/f,c/f)}for(let r=0;r<i;r++){let o=e[(r-1+i)%i],l=e[r],c=e[(r+1)%i],f=a(o,l),u=a(l,c)-f;for(;u>Math.PI;)u-=ze;for(;u<-Math.PI;)u+=ze;for(let d=0;d<=n;d++){let y=f+u*d/n;s.push({x:l.x+Math.cos(y)*t,y:l.y+Math.sin(y)*t})}}return s}function $o(e,t,n,i=0){let s=i*Math.PI/180,a=Array.from({length:e},(r,o)=>{let l=s+o/e*ze;return{x:Math.cos(l)*(t-n),y:Math.sin(l)*(t-n)}});return $s(d3(a,n),0,0)}function Gb(e,t=1){if(e.length<3)return"";let n="";for(let i=0;i<e.length;i++){let s=e[i];n+=`${i===0?"M":"L"}${It(s.x*t)} ${It(s.y*t)}`}return`${n}Z`}function Vb(e,t){let n=Math.max(e,.01)/2,i=Math.max(t,.01)/2,s=Math.min(n,i);return`M${It(-n)} ${It(-i+s)}A${It(s)} ${It(s)} 0 0 1 ${It(-n+s)} ${It(-i)}L${It(n-s)} ${It(-i)}A${It(s)} ${It(s)} 0 0 1 ${It(n)} ${It(-i+s)}L${It(n)} ${It(i-s)}A${It(s)} ${It(s)} 0 0 1 ${It(n-s)} ${It(i)}L${It(-n+s)} ${It(i)}A${It(s)} ${It(s)} 0 0 1 ${It(-n)} ${It(i-s)}Z`}function Fr(e,t=1){let n=Math.max(...e);if(n<=0)return e;let i=t/n;return e.map(s=>s*i)}var p3=Array.from({length:64},(e,t)=>t/64*Math.PI*2),m3=Fr(p3.map(e=>1+.075*Math.cos(2*e+.5)+.035*Math.cos(3*e+2.1)),1.02),g3=Fr(zr([{x:-.44,y:.2,r:.54},{x:.46,y:.2,r:.5},{x:.02,y:.3,r:.6},{x:-.24,y:-.3,r:.48},{x:.3,y:-.24,r:.44}]),1.02),_3=Fr($s(Pr(0,.28,.66,0,-.96,.05),0,0),1.04);function n_(...e){return e[0].map((t,n)=>Math.max(...e.map(i=>i[n])))}function i_(e,t,n,i){return $s([{x:e,y:t},{x:n,y:t},{x:n,y:i},{x:e,y:i}],0,0)}function s_(e,t,n,i,s=0){return Array.from({length:e},(a,r)=>{let o=r/(e-1)*2-1;return{x:o*t,y:n-s*o*o,r:i}})}var y3=Fr(n_(zr([{x:0,y:-.12,r:.8}]),i_(-.8,-.12,.8,.62),zr(s_(3,.54,.66,.27))),1.1),v3=Fr(n_($s(Array.from({length:41},(e,t)=>{let n=Math.PI+t/40*Math.PI;return{x:Math.cos(n)*.9,y:Math.sin(n)*.86+.18}}),0,0),i_(-.9,0,.9,.3),zr(s_(6,.72,.38,.17,.08))),1.1),x3=Fr(n_(zr([{x:0,y:-.18,r:.78}]),i_(-.66,-.1,.66,.5),zr(s_(4,.78,.6,.22,.16))),1.1),S3=$s(Pr(-.42,0,.62,.42,0,.62),0,0),M3=[{id:"circle",radii:Array.from({length:64},()=>1)},{id:"pebble",radii:m3},{id:"squircle",radii:Fr(Hb(4.2),1.15)},{id:"capsule",radii:S3},{id:"triangle",radii:$o(3,1.12,.34,-90)},{id:"hexagon",radii:$o(6,1.04,.26,0)},{id:"cloud",radii:g3},{id:"droplet",radii:_3},{id:"square",radii:$o(4,1.2,.24,45)},{id:"diamond",radii:$o(4,1.14,.3,-90)},{id:"pentagon",radii:$o(5,1.08,.28,-90)},{id:"ghost",radii:y3},{id:"jellyfish",radii:v3},{id:"octopus",radii:x3}],Uh=new Map(M3.map(e=>[e.id,e])),Ih="circle",b3=[{id:"ink",hex:"#0a0a0c"},{id:"brown",hex:"#8b5e3c"},{id:"red",hex:"#e8483f"},{id:"orange",hex:"#f08a24"},{id:"amber",hex:"#f0b429"},{id:"green",hex:"#3ecf8e"},{id:"turquoise",hex:"#2fbfa0"},{id:"blue",hex:"#3b93f0"},{id:"purple",hex:"#8b5cf6"},{id:"pink",hex:"#e152b0"},{id:"gray",hex:"#a3a3a3"},{id:"cream",hex:"#f1efe9"}],kb=new Map(b3.map(e=>[e.id,e])),Xb="ink";function Wb(e=Xb){return kb.get(e)?.hex??(/^#[0-9a-f]{6}$/i.test(e)?e:kb.get(Xb).hex)}var Gc=15.46,Vc=.186,kc=.412,Xc={yaw:28.49,pitch:28.62,roll:-13};function Ph(e){return e*Math.PI/180}function Bh(e,t,n){let i=Math.cos(n),s=Math.sin(n);return[[e[0]*i+t[0]*s,e[1]*i+t[1]*s,e[2]*i+t[2]*s],[t[0]*i-e[0]*s,t[1]*i-e[1]*s,t[2]*i-e[2]*s]]}function Zb(e,t,n=Gc){let i=[0,0,1],s=[1,0,0],a=[0,1,0];[i,s]=Bh(i,s,Ph(e.yaw)),[a,i]=Bh(a,i,Ph(e.pitch)),[s,a]=Bh(s,a,Ph(e.roll));function r(o){let[l,c]=Bh(i,s,Ph(n*o));return{x:l[0]*t,y:l[1]*t,a:c[0],b:c[1],c:a[0],d:a[1],depth:l[2]}}return[r(-1),r(1)]}var qb=jo(24301),Hc=(()=>{let e=[],t=1.4;for(;t<900;)e.push(t),t+=1.9+qb()*2.7,qb()<.18&&(e.push(t),t+=.24);return e})(),Yb=.18,E3=Hc.at(-1)+1.9-Hc[0];function T3(e){let t=e%E3,n=0,i=Hc.length;for(;n<i;){let r=n+i>>>1;Hc[r]<=t?n=r+1:i=r}let s=Hc[n-1];if(s===void 0||t-s>=Yb)return 1;let a=(t-s)/Yb;return a<.45?1-a/.45:(a-.45)/.55}function a_(e,t={}){let{wander:n=1,blink:i=!0}=t;return{dYaw:(Wa(e,11.3,.4)*5.5+Wa(e,3.7,2.1)*1.6)*n,dPitch:(Wa(e,9.1,1.3)*4.2+Wa(e,4.3,.7)*1.3)*n,dRoll:Wa(e,13.7,3.2)*2.2*n,lid:i?T3(e):1,driftX:Wa(e,7.9,1.9)*.006,driftY:Wa(e,5.3,.3)*.007,breath:1+Math.sin(e/3.4*Math.PI*2)*.005}}function r_(e){return .06+.94*Wt(e)}function Ms(e,t,n=0,i=1){return{w:e,h:t,tilt:n,open:i}}function Pi(e,t,n=0,i=1){return[Ms(e,t,n,i),Ms(e,t,-n,i)]}var A3=[{id:"neutral",gaze:{...Xc},split:Gc,eyes:[Ms(Vc,kc),Ms(Vc,kc)]},{id:"attentive",gaze:{yaw:4,pitch:5,roll:-4},split:16,eyes:Pi(.21,.44)},{id:"surprised",gaze:{yaw:3,pitch:-3,roll:0},split:19,eyes:Pi(.45,.47)},{id:"excited",gaze:{yaw:6,pitch:-14,roll:0},split:19.5,eyes:Pi(.4,.56,-10)},{id:"happy",gaze:{yaw:5,pitch:9,roll:0},split:17,eyes:Pi(.27,.17,14)},{id:"laughing",gaze:{yaw:4,pitch:14,roll:0},split:18,eyes:Pi(.34,.13,20)},{id:"angry",gaze:{yaw:3,pitch:7,roll:0},split:17,eyes:Pi(.34,.15,30)},{id:"sad",gaze:{yaw:3,pitch:-13,roll:0},split:16,eyes:Pi(.22,.4,-28)},{id:"scared",gaze:{yaw:2,pitch:-20,roll:0},split:20.5,eyes:Pi(.4,.6)},{id:"wary",gaze:{yaw:12,pitch:6,roll:-6},split:16,eyes:[Ms(.21,.4),Ms(.22,.15)]},{id:"confused",gaze:{yaw:-14,pitch:3,roll:8},split:16.5,eyes:[Ms(.2,.44,-18),Ms(.28,.17,14)]},{id:"curious",gaze:{yaw:16,pitch:-9,roll:-15},split:16.5,eyes:[Ms(.24,.46,-8),Ms(.2,.38,-8)]},{id:"proud",gaze:{yaw:5,pitch:17,roll:0},split:17,eyes:Pi(.3,.15,18)},{id:"shy",gaze:{yaw:-19,pitch:-14,roll:-7},split:14,eyes:Pi(.17,.3)},{id:"unimpressed",gaze:{yaw:-22,pitch:2,roll:0},split:16,eyes:Pi(.3,.12)},{id:"sleepy",gaze:{yaw:6,pitch:-9,roll:-3},split:16,eyes:Pi(.2,.42,0,.42)}],zh=new Map(A3.map(e=>[e.id,e])),Fh="neutral";function Jb(e,t,n){return{w:$t(e.w,t.w,n),h:$t(e.h,t.h,n),tilt:$t(e.tilt??0,t.tilt??0,n),open:$t(e.open,t.open,n)}}function o_(e,t,n){return{gaze:{yaw:$t(e.gaze.yaw,t.gaze.yaw,n),pitch:$t(e.gaze.pitch,t.gaze.pitch,n),roll:$t(e.gaze.roll,t.gaze.roll,n)},split:$t(e.split,t.split,n),eyes:[Jb(e.eyes[0],t.eyes[0],n),Jb(e.eyes[1],t.eyes[1],n)]}}function Kb(e,t,n){return{id:t.id,...o_(e,t,n)}}var tl=16,Wc=13,Hh=10,qc=26,w3=360,Yc=1.1;function Qb({nx:e,ny:t,turnProgress:n,pointer:i}){return{yaw:-qc+e*tl,pitch:Hh-t*Wc,mix:n,spin:w3*(1-n),wander:i?0:1}}function Hr(e,t){return[{w:e,h:t,open:1},{w:e,h:t,open:1}]}function Xn(e={}){return{sil:Ir(1),offX:0,offY:0,gaze:{...Xc},split:Gc,eyes:Hr(Vc,kc),eyeAlpha:1,bodyAlpha:1,dots:[],arcs:[],notif:null,dotsBehind:!1,...e}}var eE=-.1875,R3=$s(Pr(0,-.505,.132,0,.13,.075),0,eE),C3=$s(Pr(0,-.2535,.1345,0,.2535,.1345),0,0);function N3(e={}){return{radii:[...R3],rot:0,cx:0,cy:eE,sx:1,sy:1,...e}}function D3(e={}){return{radii:[...C3],rot:0,cx:0,cy:0,sx:1,sy:1,...e}}var L3=Gb(Pr(0,0,.118,0,.172,.012)),jb=.213;function Zc(e,t){return e==="orbit"?-ze*1.25*t*On.easeInOutCubic(Wt(t/.35)):e==="alert"?17.7*Math.PI/180:0}function $b(e){return Oh("triangle",{rot:e,cx:-jb*Math.sin(e),cy:jb*Math.cos(e)})}function tE(e,t){let n=((e-t*.5)/1.5%1+1)%1;return n<.5?.5-.5*Math.cos(2*n*ze):0}var O3=[{id:"idle",duration:2.4,morph:.45,blinkIn:!1,baseFace:!0,baseBody:!0,pose:()=>Xn()},{id:"thinking",duration:2.6,morph:.4,baseFace:!1,baseBody:!1,blinkIn:!0,pose:e=>{let t=tE(e,1),n=.3+.7*On.easeOutCubic(Wt(e/.3));return Xn({sil:Ir($g*(1+(t_-1)*t),{cx:jg[1]}),eyeAlpha:0,dots:[0,2].map(i=>{let s=tE(e,i);return{x:jg[i]*n,y:0,r:$g*(1+(t_-1)*s),opacity:.55+.45*s}})})}},{id:"wink",duration:1.6,morph:.3,blinkIn:!0,baseFace:!1,baseBody:!0,pose:()=>Xn({gaze:{yaw:-5.37,pitch:4.55,roll:6.7},split:16.25,eyes:[{w:.236,h:.464,open:1},{w:.447,h:.089,open:1}]})},{id:"wide",duration:1.8,morph:.55,blinkIn:!0,baseFace:!1,baseBody:!0,pose:()=>Xn({gaze:{yaw:6.92,pitch:-21.96,roll:11.6},split:18.43,eyes:Hr(.356,.875)})},{id:"alert",duration:2.4,minDuration:2,morph:.45,baseFace:!1,baseBody:!1,blinkIn:!1,pose:e=>{let t=Wt(e/1.5),n=On.easeInOutCubic(t)*.82-.087,i=e>1.6?Wt((e-1.6)/.4):0,s=n*(1-i)+.1*i,a=Math.sin(e*2.5*ze)*.005,r=Zc("alert",e);return Xn({sil:D3({rot:r,cx:s,cy:-.325-a}),eyeAlpha:0,dots:[{x:s-Math.sin(r)*.58,y:-.325+Math.cos(r)*.58+a*2.8,r:.118,d:L3,rot:r*180/Math.PI,opacity:1}]})}},{id:"notify",duration:2.2,morph:.5,blinkIn:!0,baseFace:!1,baseBody:!0,pose:e=>{let t=Ob*Ub(e),n=Lb*Math.PI/180;return Xn({gaze:{yaw:-21.94,pitch:-5.82,roll:-12.2},split:18.89,eyes:Hr(.505,.498),notif:{x:Math.cos(n)*e_,y:Math.sin(n)*e_,r:t,notch:t+Ib}})}},{id:"exclaim",duration:2,morph:.45,baseFace:!1,baseBody:!1,blinkIn:!1,pose:()=>Xn({sil:N3(),eyeAlpha:0,dots:[{x:-.012,y:.526,r:.113,opacity:1}]})},{id:"sleep",duration:2.4,morph:.5,baseFace:!1,baseBody:!1,blinkIn:!1,pose:e=>Xn({sil:Ir(.1585,{cy:.11+Math.sin(e*(ze/.6))*.19}),eyeAlpha:0})},{id:"egg",duration:1.8,morph:.4,baseFace:!1,baseBody:!1,blinkIn:!0,pose:()=>Xn({sil:Oh("egg"),gaze:{yaw:19.97,pitch:26.01,roll:-17.1},split:11.07,eyes:Hr(.164,.385)})},{id:"hexagon",duration:1.6,morph:.4,baseFace:!1,baseBody:!1,blinkIn:!0,pose:()=>Xn({sil:Oh("hexagon"),gaze:{yaw:23.11,pitch:24.42,roll:-13.3},split:13.37,eyes:Hr(.177,.411)})},{id:"play",duration:2,morph:.5,baseFace:!1,baseBody:!1,blinkIn:!0,pose:e=>{let t=Wt(e/.35)*Wt((2.2-e)/.5);return Xn({sil:$b(0),gaze:{yaw:12,pitch:-8,roll:-6},split:15,eyes:Hr(.18,.34),arcs:wb.map((n,i)=>({id:`sw${i}`,seed:{...n,cx:.45-e*.42},t:e,opacity:t}))})}},{id:"orbit",duration:3.4,minDuration:2.5,morph:.6,baseFace:!1,baseBody:!1,blinkIn:!1,pose:e=>{let t=Zc("orbit",e),n=On.easeInOutCubic(Wt((e-1.6)/.9)),i=$b(t),s=Ir(1,{rot:t}),a={radii:i.radii.map((o,l)=>o+(s.radii[l]-o)*n),rot:t,cx:i.cx*(1-n),cy:i.cy*(1-n),sx:1,sy:1},r=Wt(e/.8)*Wt((3.6-e)/.9);return Xn({sil:a,gaze:{yaw:Xc.yaw+Math.sin(e*6.5)*65*(1-n),pitch:-4+n*32,roll:-13},eyes:Hr(.18,.34+n*.07),arcs:Qg.map((o,l)=>({id:`rg${l}`,seed:o,t:e,opacity:r*Wt((e-l*.13)/.3)}))})}},{id:"swirl",duration:1.3,minDuration:1.3,morph:.3,baseFace:!0,baseBody:!0,blinkIn:!0,pose:e=>Xn({arcs:Qg.slice(0,3).map((t,n)=>({id:`sw${n}`,seed:t,t:e,opacity:Wt((e-n*.06)/.14)*Wt((1.22-e)/.34)}))})},{id:"burst",duration:2.6,minDuration:2.4,morph:.4,baseFace:!1,baseBody:!1,blinkIn:!1,pose:e=>{let t=1-.834*On.easeOutQuint(Wt(e/.7)),n=On.easeOutQuint(Wt((e-1.7)/.7));return Xn({sil:Ir(t+(1-t)*n),eyeAlpha:Wt((e-1.85)/.4),dots:Rb(e),dotsBehind:!0})}},{id:"comet",duration:2.4,minDuration:2.4,morph:.45,baseFace:!1,baseBody:!1,blinkIn:!1,pose:e=>{let t=1-(1-Nb)*On.easeOutQuint(Wt(e/.55)),n=On.easeOutQuint(Wt((e-1.85)/.6)),i=Wt((e-.15)/.25)*Wt((1.95-e)/.3);return Xn({sil:Ir(t+(1-t)*n,{cy:Math.sin(Wt(e/1.7)*Math.PI)*.035}),eyeAlpha:Wt((e-2)/.35),arcs:Cb.map((s,a)=>({id:`cm${a}`,seed:s,t:e,opacity:i}))})}}],si=new Map(O3.map(e=>[e.id,e]));var nE=["idle","thinking","wink","wide","alert","notify","exclaim","sleep","egg","hexagon","play","orbit","burst","comet"];var U3=5.5+1.6,I3=4.2+1.3;function Gh(e){return Wt((e-.02)/.1)}function c_(e,t,n){let i=Zb(e.gaze,n,e.split),s=ze/t.radii.length,a=0;for(let[f,p]of i.entries()){let u=e.eyes[f],d=(u.tilt??0)*Math.PI/180,y=Math.cos(d),x=Math.sin(d),{a:_,b:h,c:m,d:v}=p;p.a=_*y+m*x,p.b=h*y+v*x,p.c=-_*x+m*y,p.d=-h*x+v*y;let S=Math.atan2(p.y,p.x)-t.rot,T=(Br(t.radii,S-s)+2*Br(t.radii,S)+Br(t.radii,S+s))/4;p.x*=T,p.y*=T;let b=Math.min(u.w,u.h);a+=Math.abs(p.a)*(u.w-b)+Math.abs(p.c)*(u.h-b)+b*Math.hypot(p.a,p.c)}let[r,o]=i,l=Gh(Math.min(r.depth,o.depth)),c=Math.max(0,((a/2+.02)*n-(o.x-r.x))/2)*l;return r.x-=c,o.x+=c,i}var P3=.035,B3=.12,iE=16;function z3(e,t,n,i){let s=c_(t,n,1);for(let[a,r]of s.entries()){if(!Gh(r.depth))continue;let{w:o,h:l}=t.eyes[a],c=Math.min(o,l)/2,f=o/2-c,p=l/2-c,u=r.x+i.x,d=r.y+i.y;for(let y=0;y<iE;y++){let x=ze*(y+.5)/iE,_=Math.cos(x),h=Math.sin(x),m=c*_+Math.sign(_)*f,v=c*h+Math.sign(h)*p;e.push({x:u+r.a*m+r.c*v,y:d+r.b*m+r.d*v})}}}function F3(e,t,n){let i=0,s=0;for(let a=0;a<8;a++){let r=!1;for(let o of t){let l=o.x+i,c=o.y+s,f=Math.hypot(l,c),p=Math.max(0,Br(e,Math.atan2(c,l))-n);if(f>p+1e-5){let u=(f-p)/f;i-=l*u,s-=c*u,r=!0}}if(!r)break}return{x:i,y:s}}var l_={x:0,y:0},sE=new WeakMap,H3=new Map([...si].filter(([,e])=>e.baseBody).map(([e,t])=>[e,t.pose(0)]));function rE(e,t,n,i){return{x:e.x-Wt(n-t*qc,-tl,tl)*.01,y:e.y+Wt(i-Hh,-Wc,Wc)*.01}}function G3(e,t,n,i,s){let a=[],r={...n.sil,radii:t},{yaw:o,pitch:l,roll:c}=e.gaze,f=i?i*qc:o,p=i?Hh:l,u=i?tl:U3,d=i?Wc:I3;for(let y of[f-u,f,f+u])for(let x of[p-d,p,p+d]){let _=s?rE(l_,i,y,x):l_;z3(a,{...e,gaze:{yaw:y,pitch:x,roll:c}},r,_)}return F3(t,a,s?B3:P3)}function aE(e,t,n){return{x:$t(e.x,t.x,n),y:$t(e.y,t.y,n)}}function oE(e,t,n,i){let s=H3.get(t);if(!s)return l_;let a=si.get(t).baseFace?n:s,r=sE.get(e);r||(r=new WeakMap,sE.set(e,r));let o=r.get(a);o||(o={},r.set(a,o));let l=p=>{let u=t==="wide"&&p!==0,d=o[p]??(o[p]=G3(a,e,s,p,u));return u?rE(d,p,i.yaw,i.pitch):d};if(i.mix===0)return l(0);let c=Wt(.5+i.yaw/(2*(qc-tl))),f=c===0?l(-1):c===1?l(1):aE(l(-1),l(1),c);return i.mix===1?f:aE(l(0),f,i.mix)}var V3=[0,1],u_=.2,f_=Uh.get(Ih).radii,h_=zh.get(Fh),Jc=.01,d_={yaw:0,pitch:0,mix:0,spin:0,wander:1};function k3(e,t,n){let i=$t(e.mix,t.mix,n),s=i>0?t.mix*n/i:n;return{yaw:$t(e.yaw,t.yaw,s),pitch:$t(e.pitch,t.pitch,s),mix:i,spin:$t(e.spin,t.spin,n),wander:$t(e.wander,t.wander,n),...e.blink===void 0&&t.blink===void 0?{}:{blink:$t(e.blink??1,t.blink??1,n)}}}function lE(e){return{from:e,to:e,at:-1/0,sources:new Map}}function Vh(e,t){return On.easeOutQuint(Wt((e-t)/bs.SHAPE_MORPH))}function cE(e,t,n,i){if(e.to===t)return;let s=Vh(n,e.at);for(let[a,r]of e.sources){let o=r*(1-s);o>1e-9?e.sources.set(a,o):e.sources.delete(a)}s>0&&e.sources.set(e.to,(e.sources.get(e.to)??0)+s),e.from=i,e.to=t,e.at=n}function uE(e,t,n){let i=n(e.to);if(t-e.at>=bs.SHAPE_MORPH)return i;let s=0,a=0;for(let[o,l]of e.sources){let c=n(o);s+=c.x*l,a+=c.y*l}let r=Vh(t,e.at);return{x:$t(s,i.x,r),y:$t(a,i.y,r)}}function X3(e,t,n,i){let s=1-n,a=e.notif??t.notif;return{sil:Bb(e.sil,t.sil,n,i),offX:$t(e.offX,t.offX,n),offY:$t(e.offY,t.offY,n),...o_(e,t,n),eyeAlpha:$t(e.eyeAlpha,t.eyeAlpha,n),bodyAlpha:$t(e.bodyAlpha,t.bodyAlpha,n),dots:[...e.dots.map(r=>({...r,opacity:r.opacity*s})),...t.dots.map(r=>({...r,opacity:r.opacity*n}))],arcs:[...e.arcs.map((r,o)=>({...r,id:`a${o}`,opacity:r.opacity*s})),...t.arcs.map(r=>({...r,id:`b${r.id}`,opacity:r.opacity*n}))],notif:a?{...a,r:$t(e.notif?.r??0,t.notif?.r??0,n),notch:$t(e.notif?.notch??0,t.notif?.notch??0,n)}:null,dotsBehind:n<.5?e.dotsBehind:t.dotsBehind}}var ta=class ta{constructor(t=100,n="idle",i=null,s=null){je(this,"scale");je(this,"cur");je(this,"prev",null);je(this,"frozenStart",null);je(this,"frozenOffset",null);je(this,"tCur",0);je(this,"tPrev",0);je(this,"posePhase",0);je(this,"previousPosePhase",0);je(this,"blinkAt",-1/0);je(this,"turnOffset",0);je(this,"pts",[]);je(this,"shape");je(this,"expression");je(this,"look",d_);je(this,"lookPrev",d_);je(this,"lookAt",-10);je(this,"lookMorph",.24);this.scale=t,this.cur=n,this.shape=lE(i??f_),this.expression=lE(s??h_)}setExpression(t,n=0){cE(this.expression,t??h_,n,this.exprAtTime(n))}exprAtTime(t){let{from:n,to:i,at:s}=this.expression;return t-s>=ta.SHAPE_MORPH?i:Kb(n,i,Vh(t,s))}setShape(t,n=0){cE(this.shape,t??f_,n,this.shapeAtTime(n))}shapeAtTime(t){let{from:n,to:i,at:s}=this.shape;if(t-s>=ta.SHAPE_MORPH)return i;let a=Vh(t,s);return i.map((r,o)=>$t(n[o]??r,r,a))}setLook(t,n,i=ta.LOOK_MORPH){t&&!Number.isFinite(t.yaw+t.pitch+t.mix+t.spin+t.wander+(t.blink??1))||(this.lookPrev=this.lookAtTime(n),this.look=t??d_,this.lookAt=n,this.lookMorph=i)}lookAtTime(t){if(this.lookMorph<=0)return this.look;let n=(t-this.lookAt)/this.lookMorph;return n>=1?this.look:k3(this.lookPrev,this.look,On.easeOutQuint(Wt(n)))}posed(t,n,i,s){let a=t.pose(n);return t.baseBody&&i!==f_&&(a={...a,sil:{...a.sil,radii:i}}),t.baseFace&&s!==h_&&(a={...a,gaze:s.gaze,split:s.split,eyes:s.eyes}),a}offsetAtTime(t,n,i){return uE(this.shape,t,s=>uE(this.expression,t,a=>oE(s,n,a,i)))}get state(){return this.cur}quiet(t){let n=si.get(this.cur).morph;return t-this.tCur<n||t-this.shape.at<ta.SHAPE_MORPH||t-this.expression.at<ta.SHAPE_MORPH||t-this.blinkAt<u_?!1:this.lookAtTime(t).blink===0||a_(t).lid>=1}reset(t,n){this.cur=t,this.prev=null,this.frozenStart=null,this.frozenOffset=null,this.tCur=n,this.tPrev=n,this.posePhase=0,this.previousPosePhase=0,this.blinkAt=-1/0}setPoseTime(t,n){this.posePhase=t-(n-this.tCur)}origin(t,n,i){if(this.frozenStart)return this.frozenStart;if(!this.prev)return null;let s=si.get(this.prev);return this.posed(s,Math.max(0,t-this.tPrev+this.previousPosePhase),n,i)}blendedPose(t){let n=si.get(this.cur),i=this.shapeAtTime(t),s=this.exprAtTime(t),a=this.posed(n,Math.max(0,t-this.tCur+this.posePhase),i,s),r=t-this.tCur;if(r>=n.morph)return a;let o=this.origin(t,i,s);return o?X3(o,a,On.easeOutQuint(Wt(r/n.morph)),this.turnOffset):a}blendedOffset(t,n){let i=si.get(this.cur),s=this.offsetAtTime(t,this.cur,n),a=t-this.tCur;if(a>=i.morph||!this.prev)return s;let r=this.frozenOffset??this.offsetAtTime(t,this.prev,n),o=On.easeOutQuint(Wt(a/i.morph));return{x:$t(r.x,s.x,o),y:$t(r.y,s.y,o)}}setState(t,n,i=0){if(t===this.cur)return;let s=si.get(this.cur),a=si.get(t),r=this.prev!==null&&n-this.tCur<s.morph;this.frozenStart=r?this.blendedPose(n):null,this.frozenOffset=r?this.blendedOffset(n,this.lookAtTime(n)):null,this.frozenStart&&(this.frozenStart.arcs=this.frozenStart.arcs.filter(c=>c.opacity>Jc),this.frozenStart.dots=this.frozenStart.dots.filter(c=>c.opacity>Jc));let o=this.frozenStart?.sil.rot??Zc(this.cur,Math.max(0,n-this.tCur+this.posePhase)),l=Zc(t,Math.max(0,i));this.turnOffset=ze*Math.round((o-l)/ze),this.prev=this.cur,this.tPrev=this.tCur,this.previousPosePhase=this.posePhase,this.posePhase=i,this.cur=t,this.tCur=n,a.blinkIn&&n-this.blinkAt>=u_&&(this.blinkAt=n)}sample(t){let n=this.scale,i=this.blendedPose(t),s=i.eyeAlpha>Jc,a=this.lookAtTime(t),r=this.blendedOffset(t,a),o=a_(t,{wander:s?a.wander:0,blink:s}),l={yaw:$t(i.gaze.yaw,a.yaw,a.mix)+o.dYaw-a.spin,pitch:$t(i.gaze.pitch,a.pitch,a.mix)+o.dPitch,roll:i.gaze.roll+o.dRoll},c=Wt((t-this.blinkAt)/u_),f=c<1?Math.abs(c*2-1):1,p=Math.min(o.lid,f),u=a.blink===void 0||a.blink===1?p:1-(1-p)*Wt(a.blink),d=i.offX+o.driftX,y=i.offY+o.driftY,x={...i.sil,cx:i.sil.cx+d,cy:i.sil.cy+y,sy:i.sil.sy*o.breath},_={...x,radii:x.radii.slice()},h,m=()=>h??(h=Fb(zb(_,n,this.pts)));function v(N,O){return Br(i.sil.radii,Math.atan2(O,N)-i.sil.rot)}let S=[];if(s){let N=c_({gaze:l,eyes:i.eyes,split:i.split},i.sil,n);for(let O of V3){let D=N[O],P=Gh(D.depth);if(!P)continue;let B=i.eyes[O],q=r_(Math.min(u,B.open)),z=D.x+(d+r.x)*n,J=D.y+(y+r.y)*n,X=D.b*q,k=D.d*q;S.push({side:O,coefficients:[D.a,X,D.c,k,z,J],d:Vb(B.w*n,B.h*n),w:B.w*n,h:B.h*n,matrix:`matrix(${ii(D.a)},${ii(X)},${ii(D.c)},${ii(k)},${It(z)},${It(J)})`,open:q,rest:r_(B.open),alpha:i.eyeAlpha*P})}}let T=i.dots.filter(N=>N.opacity>Jc&&N.r>5e-4).map(N=>({...N,x:(N.x+d)*n,y:(N.y+y)*n,r:N.r*n})),b=i.notif?v(i.notif.x,i.notif.y):1,g=i.notif?(i.notif.x*b+d)*n:0,M=i.notif?(i.notif.y*b+y)*n:0,R=i.notif?{x:g,y:M,r:i.notif.r*n}:null,w=i.notif?{x:g,y:M,r:i.notif.notch*n}:null;return{get bodyPath(){return m()},bodyAlpha:i.bodyAlpha,eyes:S,dots:T,dotsBehind:i.dotsBehind,arcs:i.arcs.filter(N=>N.opacity>Jc).map(N=>Ab(N.seed,N.t,n,N.id,N.opacity)),notif:R,notch:w}}};je(ta,"SHAPE_MORPH",.45),je(ta,"LOOK_MORPH",.24);var bs=ta;var el=1e-9;function W3(e){return{state:e,duration:si.get(e).duration}}function fE(){return{name:"",id:"default",blocks:nE.map(W3)}}function q3(e){return e.reduce((t,n)=>t+n.duration,0)}function kh(e,t){let n=0;for(let i=0;i<t&&i<e.length;i++)n+=e[i].duration;return n}function Xh(e,t){let n=q3(e);if(!e.length||n<=0)return{index:0,elapsed:0};let i=t>=0&&t<n?t:(t%n+n)%n,s=0;for(let a=0;a<e.length;a++){let r=s+e[a].duration;if(i<r-el){let o=i-s;return{index:a,elapsed:o<el?0:o}}s=r}return{index:0,elapsed:0}}function Kc(e,t){if(e===t)return!0;if(typeof e!="object"||typeof t!="object"||e===null||t===null)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(!Kc(e[a],t[a]))return!1;return!0}if(Array.isArray(t))return!1;let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;let i=e,s=t;for(let a of n)if(!(a in s)||!Kc(i[a],s[a]))return!1;return!0}var p_=new Map;function Y3(e){let t=p_.get(e);return t||(t={budget:e>0?1e3/e:0,listeners:new Set,raf:0,sleeping:!1,next:-1/0},p_.set(e,t)),t}function hE(e,t){e.sleeping=t>12,e.raf=e.sleeping?window.setTimeout(()=>Z3(e),t-8):requestAnimationFrame(n=>m_(e,n))}function Z3(e){e.sleeping=!1,e.raf=requestAnimationFrame(t=>m_(e,t))}function m_(e,t){let{next:n,budget:i}=e;if(n-t>.25){hE(e,n-t);return}e.next=(t-n>=i?t:n)+i,hE(e,e.next-t);let s=null,a=Array.from(e.listeners);for(let r of a)if(e.listeners.has(r))try{r(t)}catch(o){s??(s={value:o})}if(s)throw s.value}function J3(e){e.sleeping?clearTimeout(e.raf):typeof cancelAnimationFrame<"u"&&cancelAnimationFrame(e.raf)}function dE(e,t){let n=e&&e>0?e:0,i=Y3(n);return i.listeners.size===0&&(i.raf=requestAnimationFrame(s=>m_(i,s))),i.listeners.add(t),()=>{!i.listeners.delete(t)||i.listeners.size||(J3(i),p_.delete(n))}}function K3(e,t,n){if(e.side!==t.side||e.d!==t.d||e.alpha!==t.alpha||e.w!==t.w||e.h!==t.h||e.open!==t.open||e.rest!==t.rest)return!1;let i=e.coefficients,s=t.coefficients,a=t.w/2*1.5,r=t.h/2*1.5,o=Math.abs(s[0]-i[0])*a+Math.abs(s[2]-i[2])*r+Math.abs(s[4]-i[4]),l=Math.abs(s[1]-i[1])*a+Math.abs(s[3]-i[3])*r+Math.abs(s[5]-i[5]);return Math.hypot(o,l)<=n}function pE(e,t,n){if(!(n>0)||e.length!==t.length)return t;for(let i=0;i<t.length;i++)if(!K3(e[i],t[i],n))return t;return e}function mE(e,t){if(typeof ResizeObserver>"u")return null;let n=new ResizeObserver(i=>{let s=i.at(-1);if(!s)return;let a=s.devicePixelContentBoxSize?.[0]?.inlineSize;if(a!==void 0)return t(a);let r=s.contentBoxSize?.[0]?.inlineSize??s.contentRect?.width??0;t(r*(window.devicePixelRatio||1))});try{n.observe(e,{box:"device-pixel-content-box"})}catch{n.observe(e)}return n}var _E=fE().blocks;function gE(e){let t=e.expression??Fh;return{...e,standalone:!e.cycle&&!e.playing&&e.block===void 0,cycle:e.cycle??_E,radii:Uh.get(e.shape??Ih)?.radii??null,face:typeof t=="string"?zh.get(t)??null:t}}function g_(e,t,n){t===e.state?e.reset(t,n):e.setState(t,n)}function yE(e){let t=gE(e),n=t.frozenAt===void 0?t.initialPhase??0:0,i=t.standalone?{index:0,elapsed:n}:Xh(t.cycle,n),s=t.block!==void 0&&t.cycle[t.block]?t.block:i.index,a=t.cycle.length?t.elapsed??(t.block===void 0?i.elapsed:0):0,r=t.state??t.cycle[s]?.state??"idle",o=!t.standalone&&t.cycle.length>0&&t.state===void 0&&t.block===void 0&&t.elapsed===void 0,l=o?kh(t.cycle,s)+a:n,c=p(r,o?s:void 0);o||c.reset(r,l-a);let f=o?0:l;t.frozenAt===void 0&&t.gaze&&!t.follow&&c.setLook(t.gaze(l-f),l,0);function p(tt,ot){let Mt=ot===void 0?tt:t.cycle[0].state,Xt=new bs(100,Mt,t.radii,t.face);if(ot!==void 0){let Yt=0;for(let ge=1;ge<=ot;ge++)Yt+=t.cycle[ge-1].duration,g_(Xt,t.cycle[ge].state,Yt)}return Xt}function u(tt,ot,Mt){let Xt=p(tt,Mt);return t.gaze&&Xt.setLook(t.gaze(ot),ot,0),Xt.sample(ot)}let d=t.frozenAt??l,y=t.frozenAt===void 0?c.sample(l):u(r,d),x=new Set;function _(tt){return x.add(tt),()=>{x.delete(tt)}}let h=0;function m(tt,ot){d=tt;let Mt=ot??c.sample(tt);ot||(R=void 0,M=-1,Mt.eyes=pE(y.eyes,Mt.eyes,h*.03125)),y=Mt;for(let Xt of x)Xt()}let v=null,S,T,b=l,g=b-a,M=-1,R,w=!0,N=!0,O=-1/0;function D(){let tt=v&&t.frozenAt===void 0&&(!t.paused||At()||N)&&(t.autoPause===!1||w&&document.visibilityState!=="hidden");tt&&!S&&typeof requestAnimationFrame<"u"?(T=void 0,S=dE(t.fps,Ae)):tt||P()}function P(){S?.(),S=void 0}function B(tt){O=Math.max(O,b+tt),N=!0,D()}function q(tt,ot=0,Mt=!1){let Xt=t.cycle[tt];if(!Xt||!Number.isFinite(ot))return;let Yt=s!==tt;s=tt,a=Math.max(0,ot),g=b-a,R=void 0,M=-1,g_(c,Xt.state,g),Mt&&Yt&&t.onBlockChange?.(tt),t.onElapsedChange?.(a),t.onStateChange?.(Xt.state),B(0)}function z(tt,ot=0){q(tt,ot,!0)}function J(tt){let ot=t.cycle;if(!ot.length||!Number.isFinite(tt))return;let Mt=Xh(ot,tt),Xt=ot[Mt.index].state,Yt=kh(ot,Mt.index)+Mt.elapsed,ge=u(Xt,Yt,Mt.index);Mt.index!==M&&(M=Mt.index,R=Xt,t.onStateChange?.(Xt)),m(tt,ge)}let X=null,k=!1,st=-1/0,rt=0,Et=t.gaze;function Y(tt){tt.pointerType!=="touch"&&(X={x:tt.clientX,y:tt.clientY})}function at(){X=null}function _t(){k&&(st=b+Yc,t.gaze||c.setLook(null,b,Yc),B(Yc),k=!1)}function At(){return t.follow&&si.get(c.state)?.baseFace}function ft(){let tt=v?.getBoundingClientRect();if(!tt||tt.width===0||tt.height===0)return;k||(rt=b<st||t.gaze&&b>l?-1/0:b);let ot=Math.max(1,window.innerWidth/2),Mt=Math.max(1,window.innerHeight/2);c.setLook(Qb({nx:X?Wt((X.x-(tt.left+tt.width/2))/ot,-1,1):0,ny:X?Wt((X.y-(tt.top+tt.height/2))/Mt,-1,1):0,turnProgress:On.easeOutQuint(Wt((b-rt)/Yc)),pointer:X!==null}),b,b===rt?0:bs.LOOK_MORPH),k=!0}function Ht(){window.removeEventListener("pointermove",Y),document.removeEventListener("pointerleave",at)}function Ae(tt){let ot=t.fps&&t.fps>0?1/t.fps:0,Mt=T!==void 0?Math.min((tt-T)/1e3,.064+ot):0;T=tt,b+=Mt;let Xt=t.cycle[s];if(t.playing&&!t.paused&&Xt&&Xt.duration>0)if(a=b-g,a+el>=Xt.duration){let{cycle:Yt}=t,ge=Xh(Yt,kh(Yt,s)+a),dn=b-ge.elapsed,wn=Math.max(Yt.length,256),I=g+Xt.duration;for(let Qe=1;Qe<=wn&&I<dn-el;Qe++){let xe=Yt[(s+Qe)%Yt.length];g_(c,xe.state,I),I+=xe.duration}z(ge.index,ge.elapsed)}else t.onElapsedChange?.(a);if(At())ft();else if(_t(),t.gaze){let Yt=Math.max(0,st-b);c.setLook(t.gaze(b-f),b,Math.min(Yt,bs.LOOK_MORPH))}m(b),t.paused&&!At()&&b>=O&&c.quiet(b)&&(N=!1,D())}function Dt(){t.follow&&t.frozenAt===void 0?(window.addEventListener("pointermove",Y),document.addEventListener("pointerleave",at)):(Ht(),_t())}function re(){t.gaze?(f=b,B(0)):(c.setLook(null,b),B(bs.LOOK_MORPH))}function ve(tt){let ot=t;t=gE(tt),t.fps!==ot.fps&&P(),t.frozenAt===void 0&&t.gaze!==Et&&(Et=t.gaze,re()),(t.follow!==ot.follow||t.frozenAt!==ot.frozenAt)&&Dt();let Mt=t.cycle,Xt=t.block!==void 0&&Mt[t.block]?t.block:void 0,Yt=Xt!==void 0&&Xt!==s&&Xt!==ot.block,ge=!Kc(Mt,ot.cycle),dn=ge&&(t.standalone||!Mt.length),wn=!ot.cycle.length&&Mt.length>0&&!t.standalone;dn&&(s=0,a=0,g=b);let I=Mt[s],Qe=t.state??I?.state??"idle",xe=R!==void 0&&t.state===R&&t.frozenAt===ot.frozenAt,we=dn||t.state!==ot.state&&!xe;R=void 0,ge&&(M=-1);let ct=t.playing&&!t.paused&&(!ot.playing||ot.paused),qe=t.elapsed??a;if(wn||Yt)q(Xt??0);else if(ge&&Mt.length&&s>=Mt.length)z(Mt.length-1);else if(ct&&I&&(qe!==a||!ot.playing&&I.state!==c.state))q(s,qe);else if(ge&&!t.standalone&&I&&I.state!==c.state){let H=I.duration;q(s,H>0?l%H:0)}else we&&c.state!==Qe&&(t.frozenAt===void 0?c.setState(Qe,b):c.reset(Qe,b),B(0));dn&&!Mt.length&&t.frozenAt===void 0&&(t.onElapsedChange?.(0),t.onStateChange?.(Qe)),ct&&I&&Math.abs(b-g-a)>el&&(g=b-a,c.setPoseTime(a,b));let Ut=t.cut!==void 0&&t.cut!==ot.cut,Gt=Ut||t.frozenAt!==void 0?b-bs.SHAPE_MORPH:b,C=t.radii!==ot.radii,E=!Kc(t.face,ot.face);C&&c.setShape(t.radii,Gt),E&&c.setExpression(t.face,Gt),(!Ut&&(C||E)||t.paused&&!ot.paused||t.frozenAt===void 0&&ot.frozenAt!==void 0)&&B(0),t.frozenAt!==void 0&&(t.frozenAt!==ot.frozenAt||we||t.gaze!==ot.gaze||E||C||Yt||ge)?(M=-1,m(t.frozenAt,u(t.state??c.state,t.frozenAt))):Ut&&t.frozenAt===void 0&&m(b),D()}function Qt(tt){return v=tt,Dt(),t.frozenAt===void 0&&(t.cycle!==_E||t.playing||!t.state)&&(t.onElapsedChange?.(a),t.onStateChange?.(c.state)),D(),()=>{v=null,P(),Ht()}}function Ke(tt){w=!0,D(),document.addEventListener("visibilitychange",D);let ot=typeof IntersectionObserver>"u"?null:new IntersectionObserver(Xt=>{let Yt=Xt.at(-1);Yt&&(w=Yt.isIntersecting),D()});ot?.observe(tt);let Mt=mE(tt,Xt=>{h=Xt>0?316/Xt:0});return()=>{document.removeEventListener("visibilitychange",D),ot?.disconnect(),Mt?.disconnect()}}return{mount:Qt,observe:Ke,update:ve,seek:z,renderAt:J,subscribe:_,frame:()=>y,clock:()=>b,time:()=>d,hold:B}}var __=$3;function $3(e){let[t]=(0,ai.useState)(()=>yE(e)),n=(0,ai.useRef)(null);(0,ai.useLayoutEffect)(()=>t.update(e),[t,e]),(0,ai.useLayoutEffect)(()=>t.mount(n.current),[t]);let i=e.frozenAt!==void 0;(0,ai.useLayoutEffect)(()=>{if(!i)return t.observe(n.current)},[t,i]),(0,ai.useImperativeHandle)(e.ref,()=>({svg:n.current,seek:t.seek,renderAt:t.renderAt}),[t]);let s=(0,ai.useId)(),a=`bot-mask-${s}`,r=(0,ai.useSyncExternalStore)(t.subscribe,t.frame,t.frame),o=e.hideEyes?{...r,eyes:[]}:r,{size:l=320,color:c,paper:f="#f9f9f9"}=e,p=Wb(c),{notch:u,notif:d,arcs:y}=o,x=(0,Xe.jsx)("g",{children:o.dots.map((h,m)=>{let v=h.color??(h.depth===void 0?p:`color-mix(in srgb, ${f}, ${p} ${ii(h.depth*100)}%)`),S=ii(h.opacity),T=ii(h.x),b=ii(h.y);return h.d?(0,Xe.jsx)("path",{fill:v,opacity:S,d:h.d,transform:`translate(${T} ${b}) rotate(${h.rot??0}) scale(${100})`},m):(0,Xe.jsx)("circle",{fill:v,opacity:S,cx:T,cy:b,r:ii(h.r)},m)})});function _(h){return(0,Xe.jsx)("g",{fill:"none",strokeLinecap:"round",children:y.map(m=>(0,Xe.jsx)("path",{d:m[h],stroke:`url(#${s}-${m.id})`,strokeWidth:m.width,opacity:m.opacity},m.id))})}return(0,Xe.jsxs)("svg",{ref:n,width:l,height:l,viewBox:`${-158} ${-158} ${316} ${316}`,role:"img","aria-label":e.ariaLabel??"Animated Bloub avatar",className:e.className,style:e.style,children:[(0,Xe.jsxs)("defs",{children:[!e.layer&&(0,Xe.jsxs)("mask",{id:a,maskUnits:"userSpaceOnUse",x:-158,y:-158,width:316,height:316,children:[(0,Xe.jsx)("path",{d:o.bodyPath,fill:"#fff"}),o.eyes.map(h=>(0,Xe.jsx)("path",{d:h.d,transform:h.matrix,opacity:ii(h.alpha),fill:"#000"},h.side)),u&&(0,Xe.jsx)("circle",{cx:It(u.x),cy:It(u.y),r:ii(u.r),fill:"#000"})]}),y.map(h=>(0,Xe.jsx)("linearGradient",{id:`${s}-${h.id}`,gradientUnits:"userSpaceOnUse",x1:h.grad.x1,y1:h.grad.y1,x2:h.grad.x2,y2:h.grad.y2,children:h.grad.stops.map((m,v)=>(0,Xe.jsx)("stop",{offset:v/(h.grad.stops.length-1),stopColor:m},v))},h.id))]}),_("back"),e.layer?e.layer({uid:s,frame:()=>o,time:t.time,clock:t.clock,hold:t.hold,ink:()=>p}):(0,Xe.jsxs)(Xe.Fragment,{children:[o.dotsBehind&&x,(0,Xe.jsxs)("g",{opacity:o.bodyAlpha,children:[(0,Xe.jsx)("path",{d:o.bodyPath,fill:f}),(0,Xe.jsx)("g",{mask:`url(#${a})`,children:(0,Xe.jsx)("rect",{x:-158,y:-158,width:316,height:316,fill:p})})]}),!o.dotsBehind&&x,d&&(0,Xe.jsx)("circle",{cx:It(d.x),cy:It(d.y),r:ii(d.r),fill:Db})]}),_("front")]})}var gt=da(Qo(),1);function vE(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(s=>s+s).join(""):t,i=Number.parseInt(n,16);return[i>>16&255,i>>8&255,i&255]}function t2([e,t,n]){return"#"+[e,t,n].map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join("")}function Wh(e,t,n){let i=vE(e),s=vE(t);return t2([i[0]+(s[0]-i[0])*n,i[1]+(s[1]-i[1])*n,i[2]+(s[2]-i[2])*n])}function e2(e){return{core:Wh(e,"#ffffff",.34),mid:e,deep:Wh(e,"#05070b",.42),edge:Wh(e,"#05070b",.62)}}function xE(e,t){let n=e.frame(),i="jl-"+e.uid.replace(/[^a-zA-Z0-9_-]/g,""),s=e2(t),a=n.bodyPath,r=n.dots.map((o,l)=>{let c=o.color??(o.depth===void 0?s.mid:Wh("#0b0d10",s.mid,o.depth));return o.d?(0,gt.jsx)("path",{d:o.d,fill:c,opacity:o.opacity,transform:"translate("+o.x+" "+o.y+") rotate("+(o.rot??0)+") scale(100)"},l):(0,gt.jsxs)("g",{opacity:o.opacity,children:[(0,gt.jsx)("circle",{cx:o.x,cy:o.y,r:o.r,fill:"url(#"+i+"-bead)"}),(0,gt.jsx)("circle",{cx:o.x-o.r*.3,cy:o.y-o.r*.35,r:o.r*.28,fill:"#ffffff",opacity:.75})]},l)});return(0,gt.jsxs)(gt.Fragment,{children:[(0,gt.jsxs)("defs",{children:[(0,gt.jsxs)("radialGradient",{id:i+"-body",gradientUnits:"userSpaceOnUse",cx:-34,cy:-44,r:175,children:[(0,gt.jsx)("stop",{offset:"0",stopColor:s.core,stopOpacity:.97}),(0,gt.jsx)("stop",{offset:"0.42",stopColor:s.mid,stopOpacity:.9}),(0,gt.jsx)("stop",{offset:"0.82",stopColor:s.deep,stopOpacity:.95}),(0,gt.jsx)("stop",{offset:"1",stopColor:s.edge,stopOpacity:.97})]}),(0,gt.jsxs)("radialGradient",{id:i+"-bead",cx:"0.35",cy:"0.3",r:"0.8",children:[(0,gt.jsx)("stop",{offset:"0",stopColor:s.core}),(0,gt.jsx)("stop",{offset:"0.6",stopColor:s.mid}),(0,gt.jsx)("stop",{offset:"1",stopColor:s.deep})]}),(0,gt.jsxs)("linearGradient",{id:i+"-rim",gradientUnits:"userSpaceOnUse",x1:-100,y1:-100,x2:100,y2:100,children:[(0,gt.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:.95}),(0,gt.jsx)("stop",{offset:"0.35",stopColor:s.core,stopOpacity:.7}),(0,gt.jsx)("stop",{offset:"0.7",stopColor:s.deep,stopOpacity:.55}),(0,gt.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:.8})]}),(0,gt.jsxs)("linearGradient",{id:i+"-bounce",gradientUnits:"userSpaceOnUse",x1:0,y1:20,x2:0,y2:106,children:[(0,gt.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:0}),(0,gt.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:.55})]}),(0,gt.jsxs)("radialGradient",{id:i+"-inner",gradientUnits:"userSpaceOnUse",cx:0,cy:0,r:104,children:[(0,gt.jsx)("stop",{offset:"0.62",stopColor:s.core,stopOpacity:0}),(0,gt.jsx)("stop",{offset:"0.9",stopColor:s.core,stopOpacity:.28}),(0,gt.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:.18})]}),(0,gt.jsxs)("linearGradient",{id:i+"-holo",gradientUnits:"userSpaceOnUse",x1:-100,y1:-100,x2:100,y2:100,className:"np-holo-grad",children:[(0,gt.jsx)("stop",{offset:"0",stopColor:"#ff7ad9"}),(0,gt.jsx)("stop",{offset:"0.2",stopColor:"#7af0ff"}),(0,gt.jsx)("stop",{offset:"0.4",stopColor:"#b8ff8a"}),(0,gt.jsx)("stop",{offset:"0.6",stopColor:"#ffe27a"}),(0,gt.jsx)("stop",{offset:"0.8",stopColor:"#a98bff"}),(0,gt.jsx)("stop",{offset:"1",stopColor:"#ff7ad9"})]}),(0,gt.jsxs)("linearGradient",{id:i+"-foilrim",gradientUnits:"userSpaceOnUse",x1:-112,y1:-112,x2:112,y2:112,className:"np-holo-grad",children:[(0,gt.jsx)("stop",{offset:"0",stopColor:"#9ff3ff"}),(0,gt.jsx)("stop",{offset:"0.25",stopColor:"#f3c6ff"}),(0,gt.jsx)("stop",{offset:"0.5",stopColor:"#fff4c2"}),(0,gt.jsx)("stop",{offset:"0.75",stopColor:"#bfffd6"}),(0,gt.jsx)("stop",{offset:"1",stopColor:"#9fd0ff"})]}),(0,gt.jsx)("clipPath",{id:i+"-clip",clipPathUnits:"userSpaceOnUse",children:(0,gt.jsx)("path",{d:a})}),(0,gt.jsxs)("mask",{id:i+"-eyes",maskUnits:"userSpaceOnUse",x:-158,y:-158,width:316,height:316,children:[(0,gt.jsx)("path",{d:a,fill:"#fff"}),n.eyes.map(o=>(0,gt.jsx)("path",{d:o.d,transform:o.matrix,opacity:o.alpha,fill:"#000"},o.side)),n.notch&&(0,gt.jsx)("circle",{cx:n.notch.x,cy:n.notch.y,r:n.notch.r,fill:"#000"})]}),(0,gt.jsx)("filter",{id:i+"-shadow",x:"-40%",y:"-40%",width:"180%",height:"190%",colorInterpolationFilters:"sRGB",children:(0,gt.jsx)("feDropShadow",{dx:"0",dy:"9",stdDeviation:"7",floodColor:"#000000",floodOpacity:"0.55"})}),(0,gt.jsx)("filter",{id:i+"-soft",x:"-30%",y:"-30%",width:"160%",height:"160%",children:(0,gt.jsx)("feGaussianBlur",{stdDeviation:"5"})})]}),n.dotsBehind&&(0,gt.jsx)("g",{children:r}),(0,gt.jsxs)("g",{opacity:n.bodyAlpha,children:[(0,gt.jsx)("ellipse",{cx:4,cy:116,rx:100*.78,ry:11,fill:"#000",opacity:.45,filter:"url(#"+i+"-soft"}),(0,gt.jsx)("g",{filter:"url(#"+i+"-shadow",className:"np-sticker-cut",children:(0,gt.jsx)("path",{d:a,fill:"none",stroke:"#f4f2ec",strokeWidth:20,strokeLinejoin:"round"})}),(0,gt.jsx)("path",{d:a,fill:"none",stroke:"url(#"+i+"-foilrim)",strokeWidth:22,strokeLinejoin:"round",opacity:.55,className:"np-sticker-foil"}),(0,gt.jsx)("path",{d:a,fill:"none",stroke:"#ffffff",strokeWidth:2.2,strokeLinejoin:"round",opacity:.9,transform:"scale(1.105)",className:"np-sticker-edge"}),(0,gt.jsxs)("g",{mask:"url(#"+i+"-eyes)",children:[(0,gt.jsx)("path",{d:a,fill:"url(#"+i+"-body)"}),(0,gt.jsx)("path",{d:a,fill:"url(#"+i+"-inner)"}),(0,gt.jsxs)("g",{clipPath:"url(#"+i+"-clip",children:[(0,gt.jsx)("g",{className:"np-holo-sheen",children:(0,gt.jsx)("rect",{x:-158,y:-158,width:316,height:316,fill:"url(#"+i+"-holo)",opacity:.34,style:{mixBlendMode:"screen"}})}),(0,gt.jsx)("path",{d:a,fill:"none",stroke:"url(#"+i+"-bounce)",strokeWidth:9,transform:"translate(0 -3) scale(0.95)"}),(0,gt.jsx)("path",{d:a,fill:"none",stroke:"#ffffff",strokeWidth:3,opacity:.35,transform:"translate(2.5 3) scale(0.965)"}),(0,gt.jsx)("ellipse",{cx:-40,cy:-56,rx:34,ry:17,fill:"#ffffff",opacity:.62,transform:"rotate(-32 -40 -56)",filter:"url(#"+i+"-soft"}),(0,gt.jsx)("ellipse",{cx:-50,cy:-64,rx:15,ry:7,fill:"#ffffff",opacity:.9,transform:"rotate(-32 -50 -64)"}),(0,gt.jsx)("ellipse",{cx:52,cy:50,rx:12,ry:5,fill:"#ffffff",opacity:.28,transform:"rotate(-35 52 50)",filter:"url(#"+i+"-soft"})]}),(0,gt.jsx)("path",{d:a,fill:"none",stroke:"url(#"+i+"-rim)",strokeWidth:3.2})]})]}),!n.dotsBehind&&(0,gt.jsx)("g",{children:r}),n.notif&&(0,gt.jsxs)("g",{children:[(0,gt.jsx)("circle",{cx:n.notif.x,cy:n.notif.y+2,r:n.notif.r+5,fill:"#000",opacity:.35,filter:"url(#"+i+"-soft"}),(0,gt.jsx)("circle",{cx:n.notif.x,cy:n.notif.y,r:n.notif.r+5.5,fill:"#f6f4ef"}),(0,gt.jsx)("circle",{cx:n.notif.x,cy:n.notif.y,r:n.notif.r+5.5,fill:"none",stroke:"url(#"+i+"-foilrim)",strokeWidth:2,opacity:.8}),(0,gt.jsx)("circle",{cx:n.notif.x,cy:n.notif.y,r:n.notif.r,fill:"#2f9dff"}),(0,gt.jsx)("circle",{cx:n.notif.x,cy:n.notif.y,r:n.notif.r,fill:"none",stroke:"#9fdcff",strokeWidth:1.5,opacity:.7}),(0,gt.jsx)("ellipse",{cx:n.notif.x-n.notif.r*.32,cy:n.notif.y-n.notif.r*.38,rx:n.notif.r*.34,ry:n.notif.r*.2,fill:"#ffffff",opacity:.85,transform:"rotate(-30 "+(n.notif.x-n.notif.r*.32)+" "+(n.notif.y-n.notif.r*.38)+")"})]})]})}var ZE=0,Y_=1,JE=2;var Au=1,KE=2,Rl=3,sr=0,An=1,Jn=2,Yr=0,Cl=1,Z_=2,J_=3,K_=4,QE=5;var Zr=100,jE=101,$E=102,tT=103,eT=104,nT=200,iT=201,sT=202,aT=203,Q_=204,j_=205,rT=206,oT=207,lT=208,cT=209,uT=210,fT=211,hT=212,dT=213,pT=214,vd=0,xd=1,Sd=2,gl=3,Md=4,bd=5,Ed=6,Td=7,$_=0,mT=1,gT=2,Ls=0,ty=1,ey=2,ny=3,wu=4,iy=5,sy=6,ay=7;var ry=300,ua=301,ar=302,Ru=303,Cu=304,Ad=1e3,As=1001,wd=1002,We=1003,$d=1004;var oy=1005;var qn=1006,_T=1007;var Jr=1008;var ri=1009,ly=1010,cy=1011,Nl=1012,tp=1013,ns=1014,Vi=1015,is=1016,ep=1017,np=1018,Kr=1020,uy=35902,fy=35899,hy=1021,dy=1022,ss=1023,Rs=1026,Os=1027,py=1028,ip=1029,rr=1030,sp=1031;var ap=1033,Nu=33776,Du=33777,Lu=33778,Ou=33779,rp=35840,op=35841,lp=35842,cp=35843,up=36196,fp=37492,hp=37496,dp=37488,pp=37489,Uu=37490,mp=37491,gp=37808,_p=37809,yp=37810,vp=37811,xp=37812,Sp=37813,Mp=37814,bp=37815,Ep=37816,Tp=37817,Ap=37818,wp=37819,Rp=37820,Cp=37821,Np=36492,Dp=36494,Lp=36495,Op=36283,Up=36284,Iu=36285,Ip=36286;var iu=2300,Rd=2301,_d=2302,H_=2303,G_=2400,V_=2401,k_=2402;var yT=3200;var Pp=0,vT=1,fa="",Pn="srgb",su="srgb-linear",au="linear",ye="srgb";var yd=7680;var xT=519,ST=512,MT=513,bT=514,my=515,ET=516,TT=517,gy=518,_y=519,AT=35044;var yy="300 es",Fi=2e3,_l=2001;function n2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var i2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(i2.Float16Array=Float16Array);function s2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ru(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function wT(){let e=ru("canvas");return e.style.display="block",e}var SE={},yl=null;function vy(...e){let t="THREE."+e.shift();yl?yl("log",t,...e):console.log(t,...e)}function RT(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ft(...e){e=RT(e);let t="THREE."+e.shift();if(yl)yl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zt(...e){e=RT(e);let t="THREE."+e.shift();if(yl)yl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Hi(...e){let t=e.join(" ");t in SE||(SE[t]=!0,Ft(...e))}function CT(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var NT={[vd]:vd,[Sd]:Ed,[Md]:Md,[gl]:bd,[xd]:xd,[Ed]:Sd,[Td]:Td,[bd]:gl},Cs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ME=1234567,eu=Math.PI/180,vl=180/Math.PI;function Dl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[e&255]+Un[e>>8&255]+Un[e>>16&255]+Un[e>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[n&63|128]+Un[n>>8&255]+"-"+Un[n>>16&255]+Un[n>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function ne(e,t,n){return Math.max(t,Math.min(n,e))}function xy(e,t){return(e%t+t)%t}function a2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function r2(e,t,n){return e!==t?(n-e)/(t-e):0}function nu(e,t,n){return(1-n)*e+n*t}function o2(e,t,n,i){return nu(e,t,1-Math.exp(-n*i))}function l2(e,t=1){return t-Math.abs(xy(e,t*2)-t)}function c2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function u2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function f2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function h2(e,t){return e+Math.random()*(t-e)}function d2(e){return e*(.5-Math.random())}function p2(e){e!==void 0&&(ME=e);let t=ME+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m2(e){return e*eu}function g2(e){return e*vl}function _2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function y2(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Pu(e){return Math.pow(2,Math.floor(Math.log2(e)))}function v2(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),p=a((t-i)/2),u=r((t-i)/2),d=a((i-t)/2),y=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*p,l*u,o*c);break;case"YZY":e.set(l*u,o*f,l*p,o*c);break;case"ZXZ":e.set(l*p,l*u,o*f,o*c);break;case"XZX":e.set(o*f,l*y,l*d,o*c);break;case"YXY":e.set(l*d,o*f,l*y,o*c);break;case"ZYZ":e.set(l*y,l*d,o*f,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sy(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DT(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Sy(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function LT(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Sy(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var My={DEG2RAD:eu,RAD2DEG:vl,generateUUID:Dl,clamp:ne,euclideanModulo:xy,mapLinear:a2,inverseLerp:r2,lerp:nu,damp:o2,pingpong:l2,smoothstep:c2,smootherstep:u2,randInt:f2,randFloat:h2,randFloatSpread:d2,seededRandom:p2,degToRad:m2,radToDeg:g2,isPowerOfTwo:_2,ceilPowerOfTwo:y2,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:v2,normalize:LT,denormalize:DT},wy=class wy{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wy.prototype.isVector2=!0;var Ot=wy,Ns=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],y=a[r+2],x=a[r+3];if(p!==x||l!==u||c!==d||f!==y){let _=l*u+c*d+f*y+p*x;_<0&&(u=-u,d=-d,y=-y,x=-x,_=-_);let h=1-o;if(_<.9995){let m=Math.acos(_),v=Math.sin(m);h=Math.sin(h*m)/v,o=Math.sin(o*m)/v,l=l*h+u*o,c=c*h+d*o,f=f*h+y*o,p=p*h+x*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+y*o,p=p*h+x*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],y=a[r+3];return t[n]=o*y+f*p+l*d-c*u,t[n+1]=l*y+f*u+c*p-o*d,t[n+2]=c*y+f*d+o*u-l*p,t[n+3]=f*y-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),y=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*y,this._y=c*d*p-u*f*y,this._z=c*f*y+u*d*p,this._w=c*f*p-u*d*y;break;case"YXZ":this._x=u*f*p+c*d*y,this._y=c*d*p-u*f*y,this._z=c*f*y-u*d*p,this._w=c*f*p+u*d*y;break;case"ZXY":this._x=u*f*p-c*d*y,this._y=c*d*p+u*f*y,this._z=c*f*y+u*d*p,this._w=c*f*p-u*d*y;break;case"ZYX":this._x=u*f*p-c*d*y,this._y=c*d*p+u*f*y,this._z=c*f*y-u*d*p,this._w=c*f*p+u*d*y;break;case"YZX":this._x=u*f*p+c*d*y,this._y=c*d*p+u*f*y,this._z=c*f*y-u*d*p,this._w=c*f*p-u*d*y;break;case"XZY":this._x=u*f*p-c*d*y,this._y=c*d*p-u*f*y,this._z=c*f*y+u*d*p,this._w=c*f*p+u*d*y;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ry=class Ry{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(bE.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(bE.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return y_.copy(this).projectOnVector(t),this.sub(y_)}reflect(t){return this.sub(y_.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ry.prototype.isVector3=!0;var F=Ry,y_=new F,bE=new Ns,Cy=class Cy{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],y=i[8],x=s[0],_=s[3],h=s[6],m=s[1],v=s[4],S=s[7],T=s[2],b=s[5],g=s[8];return a[0]=r*x+o*m+l*T,a[3]=r*_+o*v+l*b,a[6]=r*h+o*S+l*g,a[1]=c*x+f*m+p*T,a[4]=c*_+f*v+p*b,a[7]=c*h+f*S+p*g,a[2]=u*x+d*m+y*T,a[5]=u*_+d*v+y*b,a[8]=u*h+d*S+y*g,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,y=n*p+i*u+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return t[0]=p*x,t[1]=(s*c-f*i)*x,t[2]=(o*i-s*r)*x,t[3]=u*x,t[4]=(f*n-s*l)*x,t[5]=(s*a-o*n)*x,t[6]=d*x,t[7]=(i*l-c*n)*x,t[8]=(r*n-i*a)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(v_.makeScale(t,n)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(v_.makeRotation(-t)),this}translate(t,n){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(v_.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cy.prototype.isMatrix3=!0;var qt=Cy,v_=new qt,EE=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),TE=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x2(){let e={enabled:!0,workingColorSpace:su,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ye&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=ml(s.r),s.g=ml(s.g),s.b=ml(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fa?au:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[su]:{primaries:t,whitePoint:i,transfer:au,toXYZ:EE,fromXYZ:TE,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:EE,fromXYZ:TE,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),e}var ce=x2();function ra(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ml(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var nl,Cd=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nl===void 0&&(nl=ru("canvas")),nl.width=t.width,nl.height=t.height;let s=nl.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nl}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ru("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ra(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ra(n[i]/255)*255):n[i]=ra(n[i]);return{data:n,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S2=0,xl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Dl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(x_(s[r].image)):a.push(x_(s[r]))}else a=x_(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function x_(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Cd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var M2=0,S_=new F,Yn=class e extends Cs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=As,s=As,a=qn,r=Jr,o=ss,l=ri,c=e.DEFAULT_ANISOTROPY,f=fa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Dl(),this.name="",this.source=new xl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(S_).x}get height(){return this.source.getSize(S_).y}get depth(){return this.source.getSize(S_).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ft(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ry)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ad:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case wd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ad:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case wd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ry;Yn.DEFAULT_ANISOTROPY=1;var Ny=class Ny{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=ne(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],y=l[9],x=l[2],_=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-x)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+x)<.1&&Math.abs(y+_)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,S=(d+1)/2,T=(h+1)/2,b=(f+u)/4,g=(p+x)/4,M=(y+_)/4;return v>S&&v>T?v<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(v),s=b/i,a=g/i):S>T?S<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),i=b/s,a=M/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=g/a,s=M/a),this.set(i,s,a,n),this}let m=Math.sqrt((_-y)*(_-y)+(p-x)*(p-x)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(_-y)/m,this.y=(p-x)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ny.prototype.isVector4=!0;var Pe=Ny,Nd=class extends Cs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Yn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new xl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Nd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ou=class extends Yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dd=class extends Yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jd=class jd{constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,y,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,y,x,_)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,y,x,_){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=y,h[11]=x,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jd().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/il.setFromMatrixColumn(t,0).length(),a=1/il.setFromMatrixColumn(t,1).length(),r=1/il.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,y=o*f,x=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+y*c,n[5]=u-x*c,n[9]=-o*l,n[2]=x-u*c,n[6]=y+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,y=c*f,x=c*p;n[0]=u+x*o,n[4]=y*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-y,n[6]=x+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,y=c*f,x=c*p;n[0]=u-x*o,n[4]=-r*p,n[8]=y+d*o,n[1]=d+y*o,n[5]=r*f,n[9]=x-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,y=o*f,x=o*p;n[0]=l*f,n[4]=y*c-d,n[8]=u*c+x,n[1]=l*p,n[5]=x*c+u,n[9]=d*c-y,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,y=o*l,x=o*c;n[0]=l*f,n[4]=x-u*p,n[8]=y*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+y,n[10]=u-x*p}else if(t.order==="XZY"){let u=r*l,d=r*c,y=o*l,x=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+x,n[5]=r*f,n[9]=d*p-y,n[2]=y*p-d,n[6]=o*f,n[10]=x*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b2,t,E2)}lookAt(t,n,i){let s=this.elements;return vi.subVectors(t,n),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),qa.crossVectors(i,vi),qa.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),qa.crossVectors(i,vi)),qa.normalize(),qh.crossVectors(vi,qa),s[0]=qa.x,s[4]=qh.x,s[8]=vi.x,s[1]=qa.y,s[5]=qh.y,s[9]=vi.y,s[2]=qa.z,s[6]=qh.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],y=i[2],x=i[6],_=i[10],h=i[14],m=i[3],v=i[7],S=i[11],T=i[15],b=s[0],g=s[4],M=s[8],R=s[12],w=s[1],N=s[5],O=s[9],D=s[13],P=s[2],B=s[6],q=s[10],z=s[14],J=s[3],X=s[7],k=s[11],st=s[15];return a[0]=r*b+o*w+l*P+c*J,a[4]=r*g+o*N+l*B+c*X,a[8]=r*M+o*O+l*q+c*k,a[12]=r*R+o*D+l*z+c*st,a[1]=f*b+p*w+u*P+d*J,a[5]=f*g+p*N+u*B+d*X,a[9]=f*M+p*O+u*q+d*k,a[13]=f*R+p*D+u*z+d*st,a[2]=y*b+x*w+_*P+h*J,a[6]=y*g+x*N+_*B+h*X,a[10]=y*M+x*O+_*q+h*k,a[14]=y*R+x*D+_*z+h*st,a[3]=m*b+v*w+S*P+T*J,a[7]=m*g+v*N+S*B+T*X,a[11]=m*M+v*O+S*q+T*k,a[15]=m*R+v*D+S*z+T*st,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],y=t[3],x=t[7],_=t[11],h=t[15],m=l*d-c*u,v=o*d-c*p,S=o*u-l*p,T=r*d-c*f,b=r*u-l*f,g=r*p-o*f;return n*(x*m-_*v+h*S)-i*(y*m-_*T+h*b)+s*(y*v-x*T+h*g)-a*(y*S-x*b+_*g)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],y=t[12],x=t[13],_=t[14],h=t[15],m=n*o-i*r,v=n*l-s*r,S=n*c-a*r,T=i*l-s*o,b=i*c-a*o,g=s*c-a*l,M=f*x-p*y,R=f*_-u*y,w=f*h-d*y,N=p*_-u*x,O=p*h-d*x,D=u*h-d*_,P=m*D-v*O+S*N+T*w-b*R+g*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*D-l*O+c*N)*B,t[1]=(s*O-i*D-a*N)*B,t[2]=(x*g-_*b+h*T)*B,t[3]=(u*b-p*g-d*T)*B,t[4]=(l*w-r*D-c*R)*B,t[5]=(n*D-s*w+a*R)*B,t[6]=(_*S-y*g-h*v)*B,t[7]=(f*g-u*S+d*v)*B,t[8]=(r*O-o*w+c*M)*B,t[9]=(i*w-n*O-a*M)*B,t[10]=(y*b-x*S+h*m)*B,t[11]=(p*S-f*b-d*m)*B,t[12]=(o*R-r*N-l*M)*B,t[13]=(n*N-i*R+s*M)*B,t[14]=(x*v-y*T-_*m)*B,t[15]=(f*T-p*v+u*m)*B,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,y=a*p,x=r*f,_=r*p,h=o*p,m=l*c,v=l*f,S=l*p,T=i.x,b=i.y,g=i.z;return s[0]=(1-(x+h))*T,s[1]=(d+S)*T,s[2]=(y-v)*T,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(u+h))*b,s[6]=(_+m)*b,s[7]=0,s[8]=(y+v)*g,s[9]=(_-m)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=il.set(s[0],s[1],s[2]).length(),o=il.set(s[4],s[5],s[6]).length(),l=il.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Qi.copy(this);let c=1/r,f=1/o,p=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=f,Qi.elements[5]*=f,Qi.elements[6]*=f,Qi.elements[8]*=p,Qi.elements[9]*=p,Qi.elements[10]*=p,n.setFromRotationMatrix(Qi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Fi,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),y,x;if(l)y=a/(r-a),x=r*a/(r-a);else if(o===Fi)y=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===_l)y=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Fi,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),y,x;if(l)y=1/(r-a),x=r/(r-a);else if(o===Fi)y=-2/(r-a),x=-(r+a)/(r-a);else if(o===_l)y=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=y,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};jd.prototype.isMatrix4=!0;var Ve=jd,il=new F,Qi=new Ve,b2=new F(0,0,0),E2=new F(1,1,1),qa=new F,qh=new F,vi=new F,AE=new Ve,wE=new Ns,oa=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return AE.makeRotationFromQuaternion(t),this.setFromRotationMatrix(AE,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return wE.setFromEuler(this),this.setFromQuaternion(wE,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oa.DEFAULT_ORDER="XYZ";var lu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T2=0,RE=new F,sl=new Ns,ea=new Ve,Yh=new F,Qc=new F,A2=new F,w2=new Ns,CE=new F(1,0,0),NE=new F(0,1,0),DE=new F(0,0,1),LE={type:"added"},R2={type:"removed"},al={type:"childadded",child:null},M_={type:"childremoved",child:null},b_=!0,E_=!0,bi=class e extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new oa,i=new Ns,s=new F(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new qt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=b_,this.matrixWorldAutoUpdate=E_,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return sl.setFromAxisAngle(t,n),this.quaternion.multiply(sl),this}rotateOnWorldAxis(t,n){return sl.setFromAxisAngle(t,n),this.quaternion.premultiply(sl),this}rotateX(t){return this.rotateOnAxis(CE,t)}rotateY(t){return this.rotateOnAxis(NE,t)}rotateZ(t){return this.rotateOnAxis(DE,t)}translateOnAxis(t,n){return RE.copy(t).applyQuaternion(this.quaternion),this.position.add(RE.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(CE,t)}translateY(t){return this.translateOnAxis(NE,t)}translateZ(t){return this.translateOnAxis(DE,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Yh.copy(t):Yh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(Qc,Yh,this.up):ea.lookAt(Yh,Qc,this.up),this.quaternion.setFromRotationMatrix(ea),s&&(ea.extractRotation(s.matrixWorld),sl.setFromRotationMatrix(ea),this.quaternion.premultiply(sl.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(LE),al.child=t,this.dispatchEvent(al),al.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(R2),M_.child=t,this.dispatchEvent(M_),M_.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ea.multiply(t.parent.matrixWorld)),t.applyMatrix4(ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(LE),al.child=t,this.dispatchEvent(al),al.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qc,t,A2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qc,w2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),y=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),y.length>0&&(i.nodes=y)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),b_}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),b_=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),E_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),E_=t}};bi.DEFAULT_UP=new F(0,1,0);var Si=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},C2={type:"move"},Sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let _=n.getJointPose(x,i),h=this._getHandJoint(c,x);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,y=.005;c.inputState.pinching&&u>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},OT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function T_(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Pt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ce.workingColorSpace){if(t=xy(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=T_(r,a,t+1/3),this.g=T_(r,a,t),this.b=T_(r,a,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,n=Pn){function i(a){a!==void 0&&parseFloat(a)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Pn){let i=OT[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}copyLinearToSRGB(t){return this.r=ml(t.r),this.g=ml(t.g),this.b=ml(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return ce.workingToColorSpace(In.copy(this),t),Math.round(ne(In.r*255,0,255))*65536+Math.round(ne(In.g*255,0,255))*256+Math.round(ne(In.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(In.copy(this),n);let i=In.r,s=In.g,a=In.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(In.copy(this),n),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Pn){ce.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b;return t!==Pn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+n,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ji),t.getHSL(Gr),ji.s===0&&(ji.h=Gr.h),Gr.s===0&&(Gr.h=ji.h);let i=nu(ji.h,Gr.h,n),s=nu(ji.s,Gr.s,n),a=nu(ji.l,Gr.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Pt;Pt.NAMES=OT;var Ml=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oa,this.environmentIntensity=1,this.environmentRotation=new oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},$i=new F,na=new F,A_=new F,ia=new F,rl=new F,ol=new F,OE=new F,w_=new F,R_=new F,C_=new F,N_=new Pe,D_=new Pe,L_=new Pe,cu=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),$i.subVectors(t,n),s.cross($i);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){$i.subVectors(s,n),na.subVectors(i,n),A_.subVectors(t,n);let r=$i.dot($i),o=$i.dot(na),l=$i.dot(A_),c=na.dot(na),f=na.dot(A_),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,y=(r*f-o*l)*u;return a.set(1-d-y,y,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ia)===null?!1:ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ia)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ia.x),l.addScaledVector(r,ia.y),l.addScaledVector(o,ia.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return N_.setScalar(0),D_.setScalar(0),L_.setScalar(0),N_.fromBufferAttribute(t,n),D_.fromBufferAttribute(t,i),L_.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(N_,a.x),r.addScaledVector(D_,a.y),r.addScaledVector(L_,a.z),r}static isFrontFacing(t,n,i,s){return $i.subVectors(i,n),na.subVectors(t,n),$i.cross(na).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),na.subVectors(this.a,this.b),$i.cross(na).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;rl.subVectors(s,i),ol.subVectors(a,i),w_.subVectors(t,i);let l=rl.dot(w_),c=ol.dot(w_);if(l<=0&&c<=0)return n.copy(i);R_.subVectors(t,s);let f=rl.dot(R_),p=ol.dot(R_);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(rl,r);C_.subVectors(t,a);let d=rl.dot(C_),y=ol.dot(C_);if(y>=0&&d<=y)return n.copy(a);let x=d*c-l*y;if(x<=0&&c>=0&&y<=0)return o=c/(c-y),n.copy(i).addScaledVector(ol,o);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return OE.subVectors(a,s),o=(p-f)/(p-f+(d-y)),n.copy(s).addScaledVector(OE,o);let h=1/(_+x+u);return r=x*h,o=u*h,n.copy(i).addScaledVector(rl,r).addScaledVector(ol,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ka=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ts.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ts.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ts.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ts):ts.fromBufferAttribute(a,r),ts.applyMatrix4(t.matrixWorld),this.expandByPoint(ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zh.copy(i.boundingBox)),Zh.applyMatrix4(t.matrixWorld),this.union(Zh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ts),ts.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jc),Jh.subVectors(this.max,jc),ll.subVectors(t.a,jc),cl.subVectors(t.b,jc),ul.subVectors(t.c,jc),!O_(N2,ll,cl,ul,Jh)))return!1;Ya.subVectors(cl,ll),Za.subVectors(ul,cl),Vr.subVectors(ll,ul);let n=[0,-Ya.z,Ya.y,0,-Za.z,Za.y,0,-Vr.z,Vr.y,Ya.z,0,-Ya.x,Za.z,0,-Za.x,Vr.z,0,-Vr.x,-Ya.y,Ya.x,0,-Za.y,Za.x,0,-Vr.y,Vr.x,0];return O_(n,ll,cl,ul,Jh)?(Kh.crossVectors(Ya,Za),n=[Kh.x,Kh.y,Kh.z],O_(n,ll,cl,ul,Jh)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sa=[new F,new F,new F,new F,new F,new F,new F,new F],ts=new F,Zh=new Ka,ll=new F,cl=new F,ul=new F,Ya=new F,Za=new F,Vr=new F,jc=new F,Jh=new F,Kh=new F,kr=new F,N2=[1,0,0,0,1,0,0,0,1];function O_(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){kr.fromArray(e,a);let o=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=t.dot(kr),c=n.dot(kr),f=i.dot(kr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var rn=new F,Qh=new Ot,D2=0,ws=class extends Cs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=AT,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=t!==void 0?Sy(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Qh.fromBufferAttribute(this,n),Qh.applyMatrix3(t),this.setXY(n,Qh.x,Qh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix3(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix4(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyNormalMatrix(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.transformDirection(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):DT(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):LT(t,this.array)}};var uu=class extends ws{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var fu=class extends ws{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var fe=class extends ws{constructor(t,n,i){super(new Float32Array(t),n,i)}},L2=new Ka,$c=new F,U_=new F,bl=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):L2.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$c.subVectors(t,this.center);let n=$c.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector($c,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(U_.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($c.copy(t.center).add(U_)),this.expandByPoint($c.copy(t.center).sub(U_))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},O2=0,zi=new Ve,I_=new bi,fl=new F,xi=new Ka,tu=new Ka,Es=new F,jh=new F,$h=new F,Zn=class e extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=Dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n2(t)?fu:uu)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,n,i){return zi.makeTranslation(t,n,i),this.applyMatrix4(zi),this}scale(t,n,i){return zi.makeScale(t,n,i),this.applyMatrix4(zi),this}lookAt(t){return I_.lookAt(t),I_.updateMatrix(),this.applyMatrix4(I_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fl).negate(),this.translate(fl.x,fl.y,fl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ka);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];xi.setFromBufferAttribute(a),this.morphTargetsRelative?(jh.addVectors(this.boundingBox.min,xi.min),$h.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(jh),this.boundingBox.expandByPoint($h)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];tu.setFromBufferAttribute(o),this.morphTargetsRelative?(jh.addVectors(xi.min,tu.min),$h.addVectors(xi.max,tu.max),xi.expandByPoint(jh),xi.expandByPoint($h)):(xi.expandByPoint(tu.min),xi.expandByPoint(tu.max))}xi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)Es.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Es));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Es.fromBufferAttribute(o,c),l&&(fl.fromBufferAttribute(t,c),Es.add(fl)),s=Math.max(s,i.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ws(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let f=new F,p=new F,u=new F,d=new Ot,y=new Ot,x=new Ot,_=new F,h=new F;function m(R,w,N){c[R]=c[w]=c[N]=1,f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,w),u.fromBufferAttribute(i,N),d.fromBufferAttribute(a,R),y.fromBufferAttribute(a,w),x.fromBufferAttribute(a,N),p.sub(f),u.sub(f),y.sub(d),x.sub(d);let O=1/(y.x*x.y-x.x*y.y);isFinite(O)&&(_.copy(p).multiplyScalar(x.y).addScaledVector(u,-y.y).multiplyScalar(O),h.copy(u).multiplyScalar(y.x).addScaledVector(p,-x.x).multiplyScalar(O),o[R].add(_),o[w].add(_),o[N].add(_),l[R].add(h),l[w].add(h),l[N].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,w=v.length;R<w;++R){let N=v[R],O=N.start,D=N.count;for(let P=O,B=Math.min(t.count,O+D);P<B;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new F,T=new F,b=new F,g=new F;function M(R){b.fromBufferAttribute(s,R),g.copy(b);let w=o[R];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,w);let O=T.dot(l[R])<0?-1:1;r.setXYZW(R,S.x,S.y,S.z,O)}for(let R=0,w=i.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ws(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,f=new F,p=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let y=t.getX(u+0),x=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,x),r.fromBufferAttribute(n,_),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),o.add(f),l.add(f),c.add(f),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Es.fromBufferAttribute(t,n),Es.normalize(),t.setXYZ(n,Es.x,Es.y,Es.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,y=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let h=0;h<f;h++)u[y++]=c[d++]}return new ws(u,f,p)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var P_=new F,U2=new F,I2=new qt,es=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=P_.subVectors(i,n).cross(U2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(P_),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||I2.getNormalMatrix(t),s=this.coplanarPoint(P_).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P2=0,Qa=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Dl(),this.name="",this.type="Material",this.blending=Cl,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Q_,this.blendDst=j_,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yd,this.stencilZFail=yd,this.stencilZPass=yd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ft(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new es().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var aa=new F,B_=new F,td=new F,ed=new F,Ld=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,aa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=aa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(aa.copy(this.origin).addScaledVector(this.direction,n),aa.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){B_.copy(t).add(n).multiplyScalar(.5),td.copy(n).sub(t).normalize(),ed.copy(this.origin).sub(B_);let a=t.distanceTo(n)*.5,r=-this.direction.dot(td),o=ed.dot(this.direction),l=-ed.dot(td),c=ed.lengthSq(),f=Math.abs(1-r*r),p,u,d,y;if(f>0)if(p=r*l-o,u=r*o-l,y=a*f,p>=0)if(u>=-y)if(u<=y){let x=1/f;p*=x,u*=x,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-y?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=y?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(B_).addScaledVector(td,u),d}intersectSphere(t,n){if(t.radius<0)return null;aa.subVectors(t.center,this.origin);let i=aa.dot(this.direction),s=aa.dot(aa)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,aa)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,y=n.x-r.x,x=n.y-r.y,_=n.z-r.z,h=i.x-r.x,m=i.y-r.y,v=i.z-r.z,S=Math.abs(l),T=Math.abs(c),b=Math.abs(f),g,M,R,w,N,O,D,P,B,q,z,J;if(S>=T&&S>=b?(R=l,O=p,B=y,J=h,l>=0?(g=c,M=f,w=u,N=d,D=x,P=_,q=m,z=v):(g=f,M=c,w=d,N=u,D=_,P=x,q=v,z=m)):T>=b?(R=c,O=u,B=x,J=m,c>=0?(g=f,M=l,w=d,N=p,D=_,P=y,q=v,z=h):(g=l,M=f,w=p,N=d,D=y,P=_,q=h,z=v)):(R=f,O=d,B=_,J=v,f>=0?(g=l,M=c,w=p,N=u,D=y,P=x,q=h,z=m):(g=c,M=l,w=u,N=p,D=x,P=y,q=m,z=h)),R===0)return null;let X=g/R,k=M/R,st=1/R,rt=w-X*O,Et=N-k*O,Y=D-X*B,at=P-k*B,_t=q-X*J,At=z-k*J,ft=_t*at-At*Y,Ht=rt*At-Et*_t,Ae=Y*Et-at*rt;if(s){if(ft<0||Ht<0||Ae<0)return null}else if((ft<0||Ht<0||Ae<0)&&(ft>0||Ht>0||Ae>0))return null;let Dt=ft+Ht+Ae;if(Dt===0)return null;let re=st*(ft*O+Ht*B+Ae*J);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends Qa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.combine=$_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},UE=new Ve,Xr=new Ld,nd=new bl,IE=new F,id=new F,sd=new F,ad=new F,PE=new F,BE=new F,zE=new F,rd=new Ot,od=new Ot,ld=new Ot,z_=new Pe,cd=new Pe,FE=new F,ud=new F,Te=class extends bi{constructor(t=new Zn,n=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(a,n);let l=this.morphTargetInfluences;if(r&&l){cd.setScalar(0);for(let c=0,f=r.length;c<f;c++){let p=l[c];p!==0&&(z_.fromBufferAttribute(r[c],n),o?cd.addScaledVector(z_,p):cd.addScaledVector(z_.sub(i),p))}i.add(cd)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nd.copy(i.boundingSphere),nd.applyMatrix4(a),Xr.copy(t.ray).recast(t.near),!(nd.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(nd,IE)===null||Xr.origin.distanceToSquared(IE)>(t.far-t.near)**2))&&(UE.copy(a).invert(),Xr.copy(t.ray).applyMatrix4(UE),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Xr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,x=u.length;y<x;y++){let _=u[y],h=r[_.materialIndex],m=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,T=v;S<T;S+=3){let b=o.getX(S),g=o.getX(S+1),M=o.getX(S+2);s=fd(this,h,t,i,c,f,p,b,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let y=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=y,h=x;_<h;_+=3){let m=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=fd(this,r,t,i,c,f,p,m,v,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,x=u.length;y<x;y++){let _=u[y],h=r[_.materialIndex],m=Math.max(_.start,d.start),v=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,T=v;S<T;S+=3){let b=S,g=S+1,M=S+2;s=fd(this,h,t,i,c,f,p,b,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let y=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let _=y,h=x;_<h;_+=3){let m=_,v=_+1,S=_+2;s=fd(this,r,t,i,c,f,p,m,v,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function B2(e,t,n,i,s,a,r,o){let l;if(t.side===An?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===sr,o),l===null)return null;ud.copy(o),ud.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ud);return c<n.near||c>n.far?null:{distance:c,point:ud.clone(),object:e}}function fd(e,t,n,i,s,a,r,o,l,c){e.getVertexAttribute("position",o,id),e.getVertexAttribute("position",l,sd),e.getVertexAttribute("position",c,ad);let f=B2(e,t,n,i,id,sd,ad,FE);if(f){let p=new F;cu.getBarycoord(FE,id,sd,ad,p),s&&(e.getVertexAttribute("uv",o,rd),e.getVertexAttribute("uv",l,od),e.getVertexAttribute("uv",c,ld),f.uv=new Ot().addScaledVector(rd,p.x).addScaledVector(od,p.y).addScaledVector(ld,p.z)),a&&(e.getVertexAttribute("uv1",o,rd),e.getVertexAttribute("uv1",l,od),e.getVertexAttribute("uv1",c,ld),f.uv1=new Ot().addScaledVector(rd,p.x).addScaledVector(od,p.y).addScaledVector(ld,p.z)),r&&(e.getVertexAttribute("normal",o,PE),e.getVertexAttribute("normal",l,BE),e.getVertexAttribute("normal",c,zE),f.normal=new F().addScaledVector(PE,p.x).addScaledVector(BE,p.y).addScaledVector(zE,p.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};cu.getNormal(id,sd,ad,u.normal),f.face=u,f.barycoord=p}return f}var Od=class extends Yn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=We,f=We,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=new bl,z2=new Ot(.5,.5),hd=new F,ja=class{constructor(t=new es,n=new es,i=new es,s=new es,a=new es,r=new es){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Fi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],y=a[8],x=a[9],_=a[10],h=a[11],m=a[12],v=a[13],S=a[14],T=a[15];if(s[0].setComponents(c-r,d-f,h-y,T-m).normalize(),s[1].setComponents(c+r,d+f,h+y,T+m).normalize(),s[2].setComponents(c+o,d+p,h+x,T+v).normalize(),s[3].setComponents(c-o,d-p,h-x,T-v).normalize(),i)s[4].setComponents(l,u,_,S).normalize(),s[5].setComponents(c-l,d-u,h-_,T-S).normalize();else if(s[4].setComponents(c-l,d-u,h-_,T-S).normalize(),n===Fi)s[5].setComponents(c+l,d+u,h+_,T+S).normalize();else if(n===_l)s[5].setComponents(l,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(t){Wr.center.set(0,0,0);let n=z2.distanceTo(t.center);return Wr.radius=.7071067811865476+n,Wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(hd.x=s.normal.x>0?t.max.x:t.min.x,hd.y=s.normal.y>0?t.max.y:t.min.y,hd.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},HE=new Ve,Ud=class e{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];HE.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ja),i[s].setFromProjectionMatrix(HE,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new ja),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var hu=class extends Yn{constructor(t=[],n=ua,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},du=class extends Yn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var la=class extends Yn{constructor(t,n,i=ns,s,a,r,o=We,l=We,c,f=Rs,p=1){if(f!==Rs&&f!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},pu=class extends la{constructor(t,n=ns,i=ua,s,a,r=We,o=We,l,c=Rs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mu=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},El=class e extends Zn{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;y("z","y","x",-1,-1,i,n,t,r,a,0),y("z","y","x",1,-1,i,n,-t,r,a,1),y("x","z","y",1,1,t,i,n,s,r,2),y("x","z","y",1,-1,t,i,-n,s,r,3),y("x","y","z",1,-1,t,n,i,s,a,4),y("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function y(x,_,h,m,v,S,T,b,g,M,R){let w=S/g,N=T/M,O=S/2,D=T/2,P=b/2,B=g+1,q=M+1,z=0,J=0,X=new F;for(let k=0;k<q;k++){let st=k*N-D;for(let rt=0;rt<B;rt++){let Et=rt*w-O;X[x]=Et*m,X[_]=st*v,X[h]=P,c.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[h]=b>0?1:-1,f.push(X.x,X.y,X.z),p.push(rt/g),p.push(1-k/M),z+=1}}for(let k=0;k<M;k++)for(let st=0;st<g;st++){let rt=u+st+B*k,Et=u+st+B*(k+1),Y=u+(st+1)+B*(k+1),at=u+(st+1)+B*k;l.push(rt,Et,at),l.push(Et,Y,at),J+=6}o.addGroup(d,J,R),d+=J,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gu=class e extends Zn{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],f=n/2,p=Math.PI/2*t,u=n,d=2*p+u,y=i*2+a,x=s+1,_=new F,h=new F;for(let m=0;m<=y;m++){let v=0,S=0,T=0,b=0;if(m<=i){let R=m/i,w=R*Math.PI/2;S=-f-t*Math.cos(w),T=t*Math.sin(w),b=-t*Math.cos(w),v=R*p}else if(m<=i+a){let R=(m-i)/a;S=-f+R*n,T=t,b=0,v=p+R*u}else{let R=(m-i-a)/i,w=R*Math.PI/2;S=f+t*Math.sin(w),T=t*Math.cos(w),b=t*Math.sin(w),v=p+u+R*p}let g=Math.max(0,Math.min(1,v/d)),M=0;m===0?M=-.5/s:m===y&&(M=.5/s);for(let R=0;R<=s;R++){let w=R/s,N=w*Math.PI*2,O=Math.sin(N),D=Math.cos(N);h.x=-T*D,h.y=S,h.z=T*O,o.push(h.x,h.y,h.z),_.set(-T*D,b,T*O),_.normalize(),l.push(_.x,_.y,_.z),c.push(w+M,g)}if(m>0){let R=(m-1)*x;for(let w=0;w<s;w++){let N=R+w,O=R+w+1,D=m*x+w,P=m*x+w+1;r.push(N,O,D),r.push(O,P,D)}}}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Tl=class e extends Zn{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],y=0,x=[],_=i/2,h=0;m(),r===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function m(){let S=new F,T=new F,b=0,g=(n-t)/i;for(let M=0;M<=a;M++){let R=[],w=M/a,N=w*(n-t)+t;for(let O=0;O<=s;O++){let D=O/s,P=D*l+o,B=Math.sin(P),q=Math.cos(P);T.x=N*B,T.y=-w*i+_,T.z=N*q,p.push(T.x,T.y,T.z),S.set(B,g,q).normalize(),u.push(S.x,S.y,S.z),d.push(D,1-w),R.push(y++)}x.push(R)}for(let M=0;M<s;M++)for(let R=0;R<a;R++){let w=x[R][M],N=x[R+1][M],O=x[R+1][M+1],D=x[R][M+1];(t>0||R!==0)&&(f.push(w,N,D),b+=3),(n>0||R!==a-1)&&(f.push(N,O,D),b+=3)}c.addGroup(h,b,0),h+=b}function v(S){let T=y,b=new Ot,g=new F,M=0,R=S===!0?t:n,w=S===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,_*w,0),u.push(0,w,0),d.push(.5,.5),y++;let N=y;for(let O=0;O<=s;O++){let P=O/s*l+o,B=Math.cos(P),q=Math.sin(P);g.x=R*q,g.y=_*w,g.z=R*B,p.push(g.x,g.y,g.z),u.push(0,w,0),b.x=B*.5+.5,b.y=q*.5*w+.5,d.push(b.x,b.y),y++}for(let O=0;O<s;O++){let D=T+O,P=N+O;S===!0?f.push(P,P+1,D):f.push(P+1,P,D),M+=3}c.addGroup(h,M,S===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class e extends Tl{constructor(t=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,n,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yu=class e extends Zn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let a=[],r=[];o(s),c(i),f(),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(a.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let v=new F,S=new F,T=new F;for(let b=0;b<n.length;b+=3)d(n[b+0],v),d(n[b+1],S),d(n[b+2],T),l(v,S,T,m)}function l(m,v,S,T){let b=T+1,g=[];for(let M=0;M<=b;M++){g[M]=[];let R=m.clone().lerp(S,M/b),w=v.clone().lerp(S,M/b),N=b-M;for(let O=0;O<=N;O++)O===0&&M===b?g[M][O]=R:g[M][O]=R.clone().lerp(w,O/N)}for(let M=0;M<b;M++)for(let R=0;R<2*(b-M)-1;R++){let w=Math.floor(R/2);R%2===0?(u(g[M][w+1]),u(g[M+1][w]),u(g[M][w])):(u(g[M][w+1]),u(g[M+1][w+1]),u(g[M+1][w]))}}function c(m){let v=new F;for(let S=0;S<a.length;S+=3)v.x=a[S+0],v.y=a[S+1],v.z=a[S+2],v.normalize().multiplyScalar(m),a[S+0]=v.x,a[S+1]=v.y,a[S+2]=v.z}function f(){let m=new F;for(let v=0;v<a.length;v+=3){m.x=a[v+0],m.y=a[v+1],m.z=a[v+2];let S=_(m)/2/Math.PI+.5,T=h(m)/Math.PI+.5;r.push(S,1-T)}y(),p()}function p(){for(let m=0;m<r.length;m+=6){let v=r[m+0],S=r[m+2],T=r[m+4],b=Math.max(v,S,T),g=Math.min(v,S,T);b>.9&&g<.1&&(v<.2&&(r[m+0]+=1),S<.2&&(r[m+2]+=1),T<.2&&(r[m+4]+=1))}}function u(m){a.push(m.x,m.y,m.z)}function d(m,v){let S=m*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function y(){let m=new F,v=new F,S=new F,T=new F,b=new Ot,g=new Ot,M=new Ot;for(let R=0,w=0;R<a.length;R+=9,w+=6){m.set(a[R+0],a[R+1],a[R+2]),v.set(a[R+3],a[R+4],a[R+5]),S.set(a[R+6],a[R+7],a[R+8]),b.set(r[w+0],r[w+1]),g.set(r[w+2],r[w+3]),M.set(r[w+4],r[w+5]),T.copy(m).add(v).add(S).divideScalar(3);let N=_(T);x(b,w+0,m,N),x(g,w+2,v,N),x(M,w+4,S,N)}}function x(m,v,S,T){T<0&&m.x===1&&(r[v]=m.x-1),S.x===0&&S.z===0&&(r[v]=T/2/Math.PI+.5)}function _(m){return Math.atan2(m.z,-m.x)}function h(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};var vu=class e extends yu{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},xu=class e extends Zn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=ne(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],f=1/n,p=new F,u=new Ot,d=new F,y=new F,x=new F,_=0,h=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:_=t[m+1].x-t[m].x,h=t[m+1].y-t[m].y,d.x=h*1,d.y=-_,d.z=h*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:_=t[m+1].x-t[m].x,h=t[m+1].y-t[m].y,d.x=h*1,d.y=-_,d.z=h*0,y.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(y)}for(let m=0;m<=n;m++){let v=i+m*f*s,S=Math.sin(v),T=Math.cos(v);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*S,p.y=t[b].y,p.z=t[b].x*T,r.push(p.x,p.y,p.z),u.x=m/n,u.y=b/(t.length-1),o.push(u.x,u.y);let g=l[3*b+0]*S,M=l[3*b+1],R=l[3*b+0]*T;c.push(g,M,R)}}for(let m=0;m<n;m++)for(let v=0;v<t.length-1;v++){let S=v+m*t.length,T=S,b=S+t.length,g=S+t.length+1,M=S+1;a.push(T,b,M),a.push(g,M,b)}this.setIndex(a),this.setAttribute("position",new fe(r,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Su=class e extends yu{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},$a=class e extends Zn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],y=[],x=[],_=[];for(let h=0;h<f;h++){let m=h*u-r;for(let v=0;v<c;v++){let S=v*p-a;y.push(S,-m,0),x.push(0,0,1),_.push(v/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let v=m+c*h,S=m+c*(h+1),T=m+1+c*(h+1),b=m+1+c*h;d.push(v,S,b),d.push(S,T,b)}this.setIndex(d),this.setAttribute("position",new fe(y,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Mu=class e extends Zn{constructor(t=.5,n=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],p=t,u=(n-t)/s,d=new F,y=new Ot;for(let x=0;x<=s;x++){for(let _=0;_<=i;_++){let h=a+_/i*r;d.x=p*Math.cos(h),d.y=p*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),y.x=(d.x/n+1)/2,y.y=(d.y/n+1)/2,f.push(y.x,y.y)}p+=u}for(let x=0;x<s;x++){let _=x*(i+1);for(let h=0;h<i;h++){let m=h+_,v=m,S=m+i+1,T=m+i+2,b=m+1;o.push(v,S,b),o.push(S,T,b)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Al=class e extends Zn{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new F,u=new F,d=[],y=[],x=[],_=[];for(let h=0;h<=i;h++){let m=[],v=h/i,S=r+v*o,T=t*Math.cos(S),b=Math.sqrt(t*t-T*T),g=0;h===0&&r===0?g=.5/n:h===i&&l===Math.PI&&(g=-.5/n);for(let M=0;M<=n;M++){let R=M/n,w=s+R*a;p.x=-b*Math.cos(w),p.y=T,p.z=b*Math.sin(w),y.push(p.x,p.y,p.z),u.copy(p).normalize(),x.push(u.x,u.y,u.z),_.push(R+g,1-v),m.push(c++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<n;m++){let v=f[h][m+1],S=f[h][m],T=f[h+1][m],b=f[h+1][m+1];(h!==0||r>0)&&d.push(v,S,b),(h!==i-1||l<Math.PI)&&d.push(S,T,b)}this.setIndex(d),this.setAttribute("position",new fe(y,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tr=class e extends Zn{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new F,d=new F,y=new F;for(let x=0;x<=i;x++){let _=r+x/i*o;for(let h=0;h<=s;h++){let m=h/s*a;d.x=(t+n*Math.cos(_))*Math.cos(m),d.y=(t+n*Math.cos(_))*Math.sin(m),d.z=n*Math.sin(_),c.push(d.x,d.y,d.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),y.subVectors(d,u).normalize(),f.push(y.x,y.y,y.z),p.push(h/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=s;_++){let h=(s+1)*x+_-1,m=(s+1)*(x-1)+_-1,v=(s+1)*(x-1)+_,S=(s+1)*x+_;l.push(h,m,S),l.push(m,v,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(GE(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(GE(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Bn(e){let t={};for(let n=0;n<e.length;n++){let i=Qr(e[n]);for(let s in i)t[s]=i[s]}return t}function GE(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function F2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function by(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var UT={clone:Qr,merge:Bn},H2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ds=class extends Qa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H2,this.fragmentShader=G2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=F2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Id=class extends Ds{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pd=class extends Qa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pp,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends Pd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Bd=class extends Qa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zd=class extends Qa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function dd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var er=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fd=class extends er{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:G_,endingEnd:G_}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case V_:a=t,o=2*n-i;break;case k_:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case V_:r=t,l=2*i-n;break;case k_:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,y=(i-n)/(s-n),x=y*y,_=x*y,h=-u*_+2*u*x-u*y,m=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*y+1,v=(-1-d)*_+(1.5+d)*x+.5*y,S=d*_-d*x;for(let T=0;T!==o;++T)a[T]=h*r[f+T]+m*r[c+T]+v*r[l+T]+S*r[p+T];return a}},Hd=class extends er{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Gd=class extends er{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vd=class extends er{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(i-n)/(s-n),x=1-y;for(let _=0;_!==o;++_)a[_]=r[c+_]*x+r[l+_]*y;return a}let u=o*2,d=t-1;for(let y=0;y!==o;++y){let x=r[c+y],_=r[l+y],h=d*u+y*2,m=p[h],v=p[h+1],S=t*u+y*2,T=f[S],b=f[S+1],g=k2(i,n,m,T,s);a[y]=IT(g,x,v,b,_)}return a}};function IT(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function V2(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function k2(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=IT(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=V2(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Ei=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hl(n,this.TimeBufferType),this.values=hl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:hl(t.times,Array),values:hl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dd(t.settings)&&(i.settings={inTangents:hl(t.settings.inTangents,Array),outTangents:hl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Vd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case iu:n=this.InterpolantFactoryMethodDiscrete;break;case Rd:n=this.InterpolantFactoryMethodLinear;break;case _d:n=this.InterpolantFactoryMethodSmooth;break;case H_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return iu;case this.InterpolantFactoryMethodLinear:return Rd;case this.InterpolantFactoryMethodSmooth:return _d;case this.InterpolantFactoryMethodBezier:return H_}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;dd(this.settings)&&(VE(this.settings.inTangents,t),VE(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;dd(this.settings)&&(kE(this.settings.inTangents,t),kE(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){zt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&s2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_d,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let y=0;y!==i;++y){let x=n[p+y];if(x!==n[u+y]||x!==n[d+y]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,dd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function VE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function kE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Rd;var nr=class extends Ei{constructor(t,n,i){super(t,n,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=iu;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var kd=class extends Ei{constructor(t,n,i,s){super(t,n,i,s)}};kd.prototype.ValueTypeName="color";var Xd=class extends Ei{constructor(t,n,i,s){super(t,n,i,s)}};Xd.prototype.ValueTypeName="number";var Wd=class extends er{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)Ns.slerpFlat(a,0,r,c-o,r,c,l);return a}},bu=class extends Ei{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Wd(this.times,this.values,this.getValueSize(),t)}};bu.prototype.ValueTypeName="quaternion";bu.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Ei{constructor(t,n,i){super(t,n,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=iu;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends Ei{constructor(t,n,i,s){super(t,n,i,s)}};qd.prototype.ValueTypeName="vector";var Yd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],y=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},PT=new Yd,Zd=class{constructor(t){this.manager=t!==void 0?t:PT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jd=class extends bi{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var F_=new Ve,XE=new F,WE=new F,Kd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;XE.setFromMatrixPosition(t.matrixWorld),n.position.copy(XE),WE.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(WE),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){F_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(F_,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===_l||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(F_)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pd=new F,md=new Ns,Ts=new F,Eu=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pd,md,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,Ts.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(pd,md,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,Ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ja=new F,qE=new Ot,YE=new Ot,Wn=class extends Eu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ja.x,Ja.y).multiplyScalar(-t/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ja.x,Ja.y).multiplyScalar(-t/Ja.z)}getViewSize(t,n){return this.getViewBounds(t,qE,YE),n.subVectors(YE,qE)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(eu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Tu=class extends Eu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},X_=class extends Kd{constructor(){super(new Tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Jd{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new X_}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var dl=-90,pl=1,wl=class extends bi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(dl,pl,t,n);s.layers=this.layers,this.add(s);let a=new Wn(dl,pl,t,n);a.layers=this.layers,this.add(a);let r=new Wn(dl,pl,t,n);r.layers=this.layers,this.add(r);let o=new Wn(dl,pl,t,n);o.layers=this.layers,this.add(o);let l=new Wn(dl,pl,t,n);l.layers=this.layers,this.add(l);let c=new Wn(dl,pl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Qd=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ey="\\[\\]\\.:\\/",X2=new RegExp("["+Ey+"]","g"),Ty="[^"+Ey+"]",W2="[^"+Ey.replace("\\.","")+"]",q2=/((?:WC+[\/:])*)/.source.replace("WC",Ty),Y2=/(WCOD+)?/.source.replace("WCOD",W2),Z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ty),J2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ty),K2=new RegExp("^"+q2+Y2+Z2+J2+"$"),Q2=["material","materials","bones","map"],gd=["__proto__","constructor","prototype"],W_=class{constructor(t,n,i){let s=i||Fe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Fe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X2,"")}static parseTrackName(t){let n=K2.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Q2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(gd.includes(i)||gd.includes(n.objectIndex)||gd.includes(s)||gd.includes(a)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=W_;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pP=new Float32Array(1);var Dy=class Dy{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};Dy.prototype.isMatrix2=!0;var q_=Dy;function Ay(e,t,n,i){let s=j2(i);switch(n){case hy:return e*t;case py:return e*t/s.components*s.byteLength;case ip:return e*t/s.components*s.byteLength;case rr:return e*t*2/s.components*s.byteLength;case sp:return e*t*2/s.components*s.byteLength;case dy:return e*t*3/s.components*s.byteLength;case ss:return e*t*4/s.components*s.byteLength;case ap:return e*t*4/s.components*s.byteLength;case Nu:case Du:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Lu:case Ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case op:case cp:return Math.max(e,16)*Math.max(t,8)/4;case rp:case lp:return Math.max(e,8)*Math.max(t,8)/2;case up:case fp:case dp:case pp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hp:case Uu:case mp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _p:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ep:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ap:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Rp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Cp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Np:case Dp:case Lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Op:case Up:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Iu:case Ip:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function j2(e){switch(e){case ri:case ly:return{byteLength:1,components:1};case Nl:case cy:case is:return{byteLength:2,components:1};case ep:case np:return{byteLength:2,components:4};case ns:case tp:case Vi:return{byteLength:4,components:1};case uy:case fy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sA(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function tN(e){let t=new WeakMap;function n(l,c){let f=l.array,p=l.usage,u=f.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,f,p),l.onUploadCallback();let y;if(f instanceof Float32Array)y=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=e.HALF_FLOAT;else if(f instanceof Uint16Array)y=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=e.SHORT;else if(f instanceof Uint32Array)y=e.UNSIGNED_INT;else if(f instanceof Int32Array)y=e.INT;else if(f instanceof Int8Array)y=e.BYTE;else if(f instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let p=c.array,u=c.updateRanges;if(e.bindBuffer(f,l),u.length===0)e.bufferSubData(f,0,p);else{u.sort(s);let d=0;for(let y=1;y<u.length;y++){let x=u[d],_=u[y];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let y=0,x=u.length;y<x;y++){let _=u[y];e.bufferSubData(f,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:a,remove:r,update:o}}var eN=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nN=`#ifdef USE_ALPHAHASH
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
#endif`,iN=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sN=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aN=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rN=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oN=`#ifdef USE_AOMAP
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
#endif`,lN=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cN=`#ifdef USE_BATCHING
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
#endif`,uN=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fN=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hN=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dN=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pN=`#ifdef USE_IRIDESCENCE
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
#endif`,mN=`#ifdef USE_BUMPMAP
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
#endif`,gN=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_N=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,MN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,EN=`#define PI 3.141592653589793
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
} // validated`,TN=`vec3 transformedNormal = objectNormal;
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
#endif`,AN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NN="gl_FragColor = linearToOutputTexel( gl_FragColor );",DN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LN=`#ifdef USE_ENVMAP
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
#endif`,ON=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UN=`#ifdef USE_ENVMAP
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
#endif`,IN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PN=`#ifdef USE_ENVMAP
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
#endif`,BN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GN=`#ifdef USE_GRADIENTMAP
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
}`,VN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WN=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qN=`#ifdef USE_ANISOTROPY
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
#endif`,YN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QN=`PhysicalMaterial material;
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
#endif`,jN=`uniform sampler2D dfgLUT;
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
}`,$N=`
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
#endif`,tD=`#if defined( RE_IndirectDiffuse )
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
#endif`,eD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uD=`#if defined( USE_POINTS_UV )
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
#endif`,fD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pD=`#if defined( USE_MORPHCOLORS )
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
#endif`,mD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gD=`#ifdef USE_MORPHTARGETS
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
#endif`,_D=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bD=`#ifdef USE_NORMALMAP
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
#endif`,ED=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ND=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ID=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FD=`float getShadowMask() {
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
}`,HD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GD=`#ifdef USE_SKINNING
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
#endif`,VD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kD=`#ifdef USE_SKINNING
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
#endif`,XD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZD=`#ifdef USE_TRANSMISSION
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
#endif`,JD=`#ifdef USE_TRANSMISSION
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
#endif`,KD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$D=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eL=`uniform sampler2D t2D;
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
}`,nL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iL=`uniform float backgroundBlurriness;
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
}`,sL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rL=`#include <common>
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
}`,oL=`#if DEPTH_PACKING == 3200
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
}`,lL=`#define DISTANCE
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
}`,cL=`#define DISTANCE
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
}`,uL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hL=`uniform float scale;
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
}`,dL=`uniform vec3 diffuse;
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
}`,pL=`#include <common>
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
}`,mL=`uniform vec3 diffuse;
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
}`,gL=`#define LAMBERT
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
}`,_L=`#define LAMBERT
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
}`,yL=`#define MATCAP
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
}`,vL=`#define MATCAP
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
}`,xL=`#define NORMAL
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
}`,SL=`#define NORMAL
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
}`,ML=`#define PHONG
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
}`,bL=`#define PHONG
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
}`,EL=`#define STANDARD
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
}`,TL=`#define STANDARD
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
}`,AL=`#define TOON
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
}`,wL=`#define TOON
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
}`,RL=`uniform float size;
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
}`,CL=`uniform vec3 diffuse;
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
}`,NL=`#include <common>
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
}`,DL=`uniform vec3 color;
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
}`,LL=`uniform float rotation;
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
}`,OL=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:eN,alphahash_pars_fragment:nN,alphamap_fragment:iN,alphamap_pars_fragment:sN,alphatest_fragment:aN,alphatest_pars_fragment:rN,aomap_fragment:oN,aomap_pars_fragment:lN,batching_pars_vertex:cN,batching_vertex:uN,begin_vertex:fN,beginnormal_vertex:hN,bsdfs:dN,iridescence_fragment:pN,bumpmap_pars_fragment:mN,clipping_planes_fragment:gN,clipping_planes_pars_fragment:_N,clipping_planes_pars_vertex:yN,clipping_planes_vertex:vN,color_fragment:xN,color_pars_fragment:SN,color_pars_vertex:MN,color_vertex:bN,common:EN,defaultnormal_vertex:TN,displacementmap_pars_vertex:AN,displacementmap_vertex:wN,emissivemap_fragment:RN,emissivemap_pars_fragment:CN,colorspace_fragment:NN,colorspace_pars_fragment:DN,envmap_fragment:LN,envmap_common_pars_fragment:ON,envmap_pars_fragment:UN,envmap_pars_vertex:IN,envmap_physical_pars_fragment:qN,envmap_vertex:PN,fog_vertex:BN,fog_pars_vertex:zN,fog_fragment:FN,fog_pars_fragment:HN,gradientmap_pars_fragment:GN,lightmap_pars_fragment:VN,lights_lambert_fragment:kN,lights_lambert_pars_fragment:XN,lights_pars_begin:WN,lights_toon_fragment:YN,lights_toon_pars_fragment:ZN,lights_phong_fragment:JN,lights_phong_pars_fragment:KN,lights_physical_fragment:QN,lights_physical_pars_fragment:jN,lights_fragment_begin:$N,lights_fragment_maps:tD,lights_fragment_end:eD,lightprobes_pars_fragment:nD,logdepthbuf_fragment:iD,logdepthbuf_pars_fragment:sD,logdepthbuf_pars_vertex:aD,logdepthbuf_vertex:rD,map_fragment:oD,map_pars_fragment:lD,map_particle_fragment:cD,map_particle_pars_fragment:uD,metalnessmap_fragment:fD,metalnessmap_pars_fragment:hD,morphinstance_vertex:dD,morphcolor_vertex:pD,morphnormal_vertex:mD,morphtarget_pars_vertex:gD,morphtarget_vertex:_D,normal_fragment_begin:yD,normal_fragment_maps:vD,normal_pars_fragment:xD,normal_pars_vertex:SD,normal_vertex:MD,normalmap_pars_fragment:bD,clearcoat_normal_fragment_begin:ED,clearcoat_normal_fragment_maps:TD,clearcoat_pars_fragment:AD,iridescence_pars_fragment:wD,opaque_fragment:RD,packing:CD,premultiplied_alpha_fragment:ND,project_vertex:DD,dithering_fragment:LD,dithering_pars_fragment:OD,roughnessmap_fragment:UD,roughnessmap_pars_fragment:ID,shadowmap_pars_fragment:PD,shadowmap_pars_vertex:BD,shadowmap_vertex:zD,shadowmask_pars_fragment:FD,skinbase_vertex:HD,skinning_pars_vertex:GD,skinning_vertex:VD,skinnormal_vertex:kD,specularmap_fragment:XD,specularmap_pars_fragment:WD,tonemapping_fragment:qD,tonemapping_pars_fragment:YD,transmission_fragment:ZD,transmission_pars_fragment:JD,uv_pars_fragment:KD,uv_pars_vertex:QD,uv_vertex:jD,worldpos_vertex:$D,background_vert:tL,background_frag:eL,backgroundCube_vert:nL,backgroundCube_frag:iL,cube_vert:sL,cube_frag:aL,depth_vert:rL,depth_frag:oL,distance_vert:lL,distance_frag:cL,equirect_vert:uL,equirect_frag:fL,linedashed_vert:hL,linedashed_frag:dL,meshbasic_vert:pL,meshbasic_frag:mL,meshlambert_vert:gL,meshlambert_frag:_L,meshmatcap_vert:yL,meshmatcap_frag:vL,meshnormal_vert:xL,meshnormal_frag:SL,meshphong_vert:ML,meshphong_frag:bL,meshphysical_vert:EL,meshphysical_frag:TL,meshtoon_vert:AL,meshtoon_frag:wL,points_vert:RL,points_frag:CL,shadow_vert:NL,shadow_frag:DL,sprite_vert:LL,sprite_frag:OL},Fu=class extends Mi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hu(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new El(5,5,5),a=new Ds({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Yr});a.uniforms.tEquirect.value=n;let r=new Te(s,a),o=n.minFilter;return n.minFilter===Jr&&(n.minFilter=qn),new wl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Fp=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new wl(1,10,null),this._boxMesh=new Te(new El(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===ua||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=zT(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=BT(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zT(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=BT(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hp(e,t,n){return new Fu(e,{minFilter:Jr,generateMipmaps:t,type:is,colorSpace:su,depthBuffer:n})}function Ul(e,t,n){return new Ds({name:e,uniforms:t,vertexShader:te.cube_vert,fragmentShader:n,side:An,blending:Yr,depthTest:!1,depthWrite:!1})}function BT(e){return Ul(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zT(e){return Ul(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var UL=256,FT=256,IL=512,Uy=class{constructor(t){this._cubeMapGenerator=new Fp(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Pu(6/a),16),UL),o=Math.min(2*r,FT),l=2/o,c=2/r,f=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Hp(r,!1,!1),i.texture.minFilter=qn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=PL());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===ua||t.mapping===ar?n[0].width||n[0].image.width:n.width/8,a=Math.min(Math.max(Pu(s),FT),IL);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hp(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function PL(){return Ul("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Is={basic:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Bn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Bn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Pt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Bn([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Bn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Bn([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Bn([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Bn([St.common,St.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Bn([St.lights,St.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Is.physical={uniforms:Bn([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Bp={r:0,b:0,g:0},BL=new Ve,aA=new qt;aA.set(-1,0,0,0,1,0,0,0,1);function zL(e,t,n,i,s,a){let r=new Pt(0),o=s===!0?0:1,l,c,f=null,p=0,u=null,d=new WeakMap,y=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ua||g===ar||g===Ru||g===Cu)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(T):b=t.get(b)}return b}function _(T){let b=T.background,g=d.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(T,g));let M=T.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==M){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;y===null&&(y=new Uy(e)),g.renderTarget=y.fromTexture(b,M,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function h(T){let b=!1,g=x(T);g===null?v(r,o):g&&g.isColor&&(v(g,1),b=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(T,b){let g=x(b);g&&g.isCubeTexture?(c===void 0&&(c=new Te(new El(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:Qr(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(BL.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(aA),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==ye,(f!==g||p!==g.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=g,p=g.version,u=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Te(new $a(2,2),new Ds({name:"BackgroundMaterial",uniforms:Qr(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||p!==g.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=g,p=g.version,u=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function v(T,b){T.getRGB(Bp,by(e)),n.buffers.color.setClear(Bp.r,Bp.g,Bp.b,b,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return r},setClearColor:function(T,b=1){r.set(T),o=b,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,v(r,o)},render:h,addToRenderList:m,dispose:S}}function FL(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(N,O,D,P,B){let q=!1,z=p(N,P,D,O);a!==z&&(a=z,c(a.object)),q=d(N,P,D,B),q&&y(N,P,D,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,S(N,O,D,P),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function f(N){return e.deleteVertexArray(N)}function p(N,O,D,P){let B=P.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let z=N.isInstancedMesh===!0?N.id:0,J=q[z];J===void 0&&(J={},q[z]=J);let X=J[D.id];X===void 0&&(X={},J[D.id]=X);let k=X[B];return k===void 0&&(k=u(l()),X[B]=k),k}function u(N){let O=[],D=[],P=[];for(let B=0;B<n;B++)O[B]=0,D[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:P,object:N,attributes:{},index:null}}function d(N,O,D,P){let B=a.attributes,q=O.attributes,z=0,J=D.getAttributes();for(let X in J)if(J[X].location>=0){let st=B[X],rt=q[X];if(rt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;z++}return a.attributesNum!==z||a.index!==P}function y(N,O,D,P){let B={},q=O.attributes,z=0,J=D.getAttributes();for(let X in J)if(J[X].location>=0){let st=q[X];st===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));let rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),B[X]=rt,z++}a.attributes=B,a.attributesNum=z,a.index=P}function x(){let N=a.newAttributes;for(let O=0,D=N.length;O<D;O++)N[O]=0}function _(N){h(N,0)}function h(N,O){let D=a.newAttributes,P=a.enabledAttributes,B=a.attributeDivisors;D[N]=1,P[N]===0&&(e.enableVertexAttribArray(N),P[N]=1),B[N]!==O&&(e.vertexAttribDivisor(N,O),B[N]=O)}function m(){let N=a.newAttributes,O=a.enabledAttributes;for(let D=0,P=O.length;D<P;D++)O[D]!==N[D]&&(e.disableVertexAttribArray(D),O[D]=0)}function v(N,O,D,P,B,q,z){z===!0?e.vertexAttribIPointer(N,O,D,B,q):e.vertexAttribPointer(N,O,D,P,B,q)}function S(N,O,D,P){x();let B=P.attributes,q=D.getAttributes(),z=O.defaultAttributeValues;for(let J in q){let X=q[J];if(X.location>=0){let k=B[J];if(k===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),k!==void 0){let st=k.normalized,rt=k.itemSize,Et=t.get(k);if(Et===void 0)continue;let Y=Et.buffer,at=Et.type,_t=Et.bytesPerElement,At=at===e.INT||at===e.UNSIGNED_INT||k.gpuType===tp;if(k.isInterleavedBufferAttribute){let ft=k.data,Ht=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ae=k.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)h(X.location+Dt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)_(X.location+Dt);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let Dt=0;Dt<X.locationSize;Dt++)v(X.location+Dt,rt/X.locationSize,at,st,Ht*_t,(Ae+rt/X.locationSize*Dt)*_t,At)}else{if(k.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)h(X.location+ft,k.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ft=0;ft<X.locationSize;ft++)_(X.location+ft);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ft=0;ft<X.locationSize;ft++)v(X.location+ft,rt/X.locationSize,at,st,rt*_t,rt/X.locationSize*ft*_t,At)}}else if(z!==void 0){let st=z[J];if(st!==void 0)switch(st.length){case 2:e.vertexAttrib2fv(X.location,st);break;case 3:e.vertexAttrib3fv(X.location,st);break;case 4:e.vertexAttrib4fv(X.location,st);break;default:e.vertexAttrib1fv(X.location,st)}}}}m()}function T(){R();for(let N in i){let O=i[N];for(let D in O){let P=O[D];for(let B in P){let q=P[B];for(let z in q)f(q[z].object),delete q[z];delete P[B]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let D in O){let P=O[D];for(let B in P){let q=P[B];for(let z in q)f(q[z].object),delete q[z];delete P[B]}}delete i[N.id]}function g(N){for(let O in i){let D=i[O];for(let P in D){let B=D[P];if(B[N.id]===void 0)continue;let q=B[N.id];for(let z in q)f(q[z].object),delete q[z];delete B[N.id]}}}function M(N){for(let O in i){let D=i[O],P=N.isInstancedMesh===!0?N.id:0,B=D[P];if(B!==void 0){for(let q in B){let z=B[q];for(let J in z)f(z[J].object),delete z[J];delete B[q]}delete D[P],Object.keys(D).length===0&&delete i[O]}}}function R(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:m}}function HL(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function GL(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==ss&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ri&&g!==Vi&&!M&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:S,maxSamples:T,samples:b}}function VL(e){let t=this,n=null,i=0,s=!1,a=!1,r=new es,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let y=p.clippingPlanes,x=p.clipIntersection,_=p.clipShadows,h=e.get(p);if(!s||y===null||y.length===0||a&&!_)a?f(null):c();else{let m=a?0:i,v=m*4,S=h.clippingState||null;l.value=S,S=f(y,u,v,d);for(let T=0;T!==v;++T)S[T]=n[T];h.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,y){let x=p!==null?p.length:0,_=null;if(x!==0){if(_=l.value,y!==!0||_===null){let h=d+x*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<h)&&(_=new Float32Array(h));for(let v=0,S=d;v!==x;++v,S+=4)r.copy(p[v]).applyMatrix4(m,o),r.normal.toArray(_,S),_[S+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}var HT=256,kL=3,XL=20,rA=256,oA=16,WL=3,qL=new F,YL=new Pt,Ol=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=qL}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,y=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(YL));let _=new wl(i,s,f);return _.position.copy(o),_.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=y,t.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(HT,Pu(t))}_fromTexture(t,n){t.mapping===ua||t.mapping===ar?this._setSize(t.image.length===0?HT:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Hp(t,!1,!1),i=Math.log2(t)-kL;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hp(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ZL(),this._integrationMaterial=JL());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/oA);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-WL)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(rA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=KL());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}};function ZL(){return Ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rA}u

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
	`)}function JL(){return Ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oA}},`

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
	`)}function KL(){return Ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${XL}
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
	`)}function QL(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ru||d===Cu)if(t.has(u)){let y=t.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let x=new Fu(y.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,y=d===Ru||d===Cu,x=d===ua||d===ar;if(y||x){let _=n.get(u),h=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Ol(e)),_=y?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{let m=u.image;return y&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new Ol(e)),_=y?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function o(u,d){return d===Ru?u.mapping=ua:d===Cu&&(u.mapping=ar),u}function l(u){let d=0,y=6;for(let x=0;x<y;x++)u[x]!==void 0&&d++;return d===y}function c(u){let d=u.target;d.removeEventListener("dispose",c);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let y=n.get(d);y!==void 0&&(n.delete(d),y.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function jL(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function $L(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let x=a.get(y);x&&(t.remove(x),a.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function c(y,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),n.memory.geometries++),x}function f(y){let x=y.attributes;for(let _ in x)t.update(x[_],e.ARRAY_BUFFER)}function p(y){let x=y.index,_=y.attributes.position,h=0;if(_===void 0)return;let m=x!==null?x.count:_.count-1,v=_.count>=65535?fu:uu,S=new v(Math.ceil(m/3)*6,1),T=S.array;if(x!==null){let g=x.array;h=x.version;for(let M=0,R=0;M<m;M+=3){let w=g[M+0],N=g[M+1],O=g[M+2];T[R++]=w,T[R++]=N,T[R++]=N,T[R++]=O,T[R++]=O,T[R++]=w}}else{h=_.version;for(let g=0,M=0;g<m;g+=3){let R=g+0,w=g+1,N=g+2;T[M++]=R,T[M++]=w,T[M++]=w,T[M++]=N,T[M++]=N,T[M++]=R}}S.version=h;let b=a.get(y);b&&t.remove(b),a.set(y,S)}function u(y){let x=a.get(y);if(x){let _=y.index;_!==null&&x.version<_.version&&p(y)}else p(y);return a.get(y)}function d(){for(let y in s){let x=s[y].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function tO(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let x=0;for(let _=0;_<d;_++)x+=u[_];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function eO(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function nO(e,t,n){let i=new WeakMap,s=new Pe;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],v=0;d===!0&&(v=1),y===!0&&(v=2),x===!0&&(v=3);let S=o.attributes.position.count*v,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*T*4*p),g=new ou(b,S,T,p);g.type=Vi,g.needsUpdate=!0;let M=v*4;for(let w=0;w<p;w++){let N=_[w],O=h[w],D=m[w],P=S*T*4*w;for(let B=0;B<N.count;B++){let q=B*M;d===!0&&(s.fromBufferAttribute(N,B),b[P+q+0]=s.x,b[P+q+1]=s.y,b[P+q+2]=s.z,b[P+q+3]=0),y===!0&&(s.fromBufferAttribute(O,B),b[P+q+4]=s.x,b[P+q+5]=s.y,b[P+q+6]=s.z,b[P+q+7]=0),x===!0&&(s.fromBufferAttribute(D,B),b[P+q+8]=s.x,b[P+q+9]=s.y,b[P+q+10]=s.z,b[P+q+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new Ot(S,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let y=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function iO(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var sO={[ty]:"LINEAR_TONE_MAPPING",[ey]:"REINHARD_TONE_MAPPING",[ny]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[sy]:"AGX_TONE_MAPPING",[ay]:"NEUTRAL_TONE_MAPPING",[iy]:"CUSTOM_TONE_MAPPING"};function aO(e,t,n,i,s,a){let r=new Mi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Zn;f.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new fe([0,2,0,0,2,0],2));let p=new Id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Te(f,p),d=new Tu(-1,1,1,-1,0,1),y=null,x=null,_=!1,h,m=null,v=[],S=!1,T=performance.now();this.setSize=function(b,g){r.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let M=0;M<v.length;M++){let R=v[M];R.setSize&&R.setSize(b,g)}},this.setEffects=function(b){v=b,S=v.length>0&&v[0].isRenderPass===!0;let g=r.width,M=r.height;v.length>0&&o===null&&(o=new Mi(g,M,{type:is,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(g,M,{type:is,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&v.some(w=>w.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new la(g,M),a===!0&&(c.format=Os,c.type=Kr)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let w=0;w<v.length;w++){let N=v[w];N.setSize&&N.setSize(g,M),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,g){if(_||b.toneMapping===Ls&&v.length===0)return!1;if(m=g,g!==null){let M=g.width,R=g.height;(r.width!==M||r.height!==R)&&this.setSize(M,R)}return S===!1&&b.setRenderTarget(r),h=b.toneMapping,b.toneMapping=Ls,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=h,_=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let R=r,w=o;for(let N=0;N<v.length;N++){let O=v[N];O.enabled!==!1&&(O.render(b,w,R,M),O.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(y!==b.outputColorSpace||x!==b.toneMapping){y=b.outputColorSpace,x=b.toneMapping,p.defines={},ce.getTransfer(y)===ye&&(p.defines.SRGB_TRANSFER="");let N=sO[x];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(m),b.render(u,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var lA=new Yn,cA=new la(1,1),uA=new pu(1),fA=new ou,hA=new Dd,dA=new hu,GT=[],VT=[],kT=new Float32Array(16),XT=new Float32Array(9),WT=new Float32Array(4);function Il(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=GT[s];if(a===void 0&&(a=new Float32Array(s),GT[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function fn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function hn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Vp(e,t){let n=VT[t];n===void 0&&(n=new Int32Array(t),VT[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function rO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function oO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2fv(this.addr,t),hn(n,t)}}function lO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fn(n,t))return;e.uniform3fv(this.addr,t),hn(n,t)}}function cO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4fv(this.addr,t),hn(n,t)}}function uO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,i))return;WT.set(i),e.uniformMatrix2fv(this.addr,!1,WT),hn(n,i)}}function fO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,i))return;XT.set(i),e.uniformMatrix3fv(this.addr,!1,XT),hn(n,i)}}function hO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(fn(n,i))return;kT.set(i),e.uniformMatrix4fv(this.addr,!1,kT),hn(n,i)}}function dO(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2iv(this.addr,t),hn(n,t)}}function mO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;e.uniform3iv(this.addr,t),hn(n,t)}}function gO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4iv(this.addr,t),hn(n,t)}}function _O(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2uiv(this.addr,t),hn(n,t)}}function vO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;e.uniform3uiv(this.addr,t),hn(n,t)}}function xO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4uiv(this.addr,t),hn(n,t)}}function kp(e){return e.version===0&&(e.compareFunction=_y,e.needsUpdate=!0),e}function SO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=kp(cA):a=lA,n.setTexture2D(t||a,s)}function MO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||hA,s)}function bO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=kp(uA):a=dA,n.setTextureCube(t||a,s)}function EO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||fA,s)}function TO(e){switch(e){case 5126:return rO;case 35664:return oO;case 35665:return lO;case 35666:return cO;case 35674:return uO;case 35675:return fO;case 35676:return hO;case 5124:case 35670:return dO;case 35667:case 35671:return pO;case 35668:case 35672:return mO;case 35669:case 35673:return gO;case 5125:return _O;case 36294:return yO;case 36295:return vO;case 36296:return xO;case 35678:case 36198:case 36298:case 36306:case 35682:return SO;case 35679:case 36299:case 36307:return MO;case 35680:case 36300:case 36308:case 36293:return bO;case 36289:case 36303:case 36311:case 36292:return EO}}function AO(e,t){e.uniform1fv(this.addr,t)}function wO(e,t){let n=Il(t,this.size,2);e.uniform2fv(this.addr,n)}function RO(e,t){let n=Il(t,this.size,3);e.uniform3fv(this.addr,n)}function CO(e,t){let n=Il(t,this.size,4);e.uniform4fv(this.addr,n)}function NO(e,t){let n=Il(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function DO(e,t){let n=Il(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function LO(e,t){let n=Il(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function OO(e,t){e.uniform1iv(this.addr,t)}function UO(e,t){e.uniform2iv(this.addr,t)}function IO(e,t){e.uniform3iv(this.addr,t)}function PO(e,t){e.uniform4iv(this.addr,t)}function BO(e,t){e.uniform1uiv(this.addr,t)}function zO(e,t){e.uniform2uiv(this.addr,t)}function FO(e,t){e.uniform3uiv(this.addr,t)}function HO(e,t){e.uniform4uiv(this.addr,t)}function GO(e,t,n){let i=this.cache,s=t.length,a=Vp(n,s);fn(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=kp(cA):r=lA;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function VO(e,t,n){let i=this.cache,s=t.length,a=Vp(n,s);fn(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||hA,a[r])}function kO(e,t,n){let i=this.cache,s=t.length,a=Vp(n,s);fn(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=kp(uA):r=dA;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function XO(e,t,n){let i=this.cache,s=t.length,a=Vp(n,s);fn(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||fA,a[r])}function WO(e){switch(e){case 5126:return AO;case 35664:return wO;case 35665:return RO;case 35666:return CO;case 35674:return NO;case 35675:return DO;case 35676:return LO;case 5124:case 35670:return OO;case 35667:case 35671:return UO;case 35668:case 35672:return IO;case 35669:case 35673:return PO;case 5125:return BO;case 36294:return zO;case 36295:return FO;case 36296:return HO;case 35678:case 36198:case 36298:case 36306:case 35682:return GO;case 35679:case 36299:case 36307:return VO;case 35680:case 36300:case 36308:case 36293:return kO;case 36289:case 36303:case 36311:case 36292:return XO}}var Iy=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=TO(n.type)}},Py=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=WO(n.type)}},By=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Ly=/(\w+)(\])?(\[|\.)?/g;function qT(e,t){e.seq.push(t),e.map[t.id]=t}function qO(e,t,n){let i=e.name,s=i.length;for(Ly.lastIndex=0;;){let a=Ly.exec(i),r=Ly.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){qT(n,c===void 0?new Iy(o,e,t):new Py(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new By(o),qT(n,p)),n=p}}}var Ll=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);qO(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function YT(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var YO=37297,ZO=0;function JO(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var ZT=new qt;function KO(e){ce._getMatrix(ZT,ce.workingColorSpace,e);let t=`mat3( ${ZT.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case au:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function JT(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+JO(e.getShaderSource(t),o)}else return a}function QO(e,t){let n=KO(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jO={[ty]:"Linear",[ey]:"Reinhard",[ny]:"Cineon",[wu]:"ACESFilmic",[sy]:"AgX",[ay]:"Neutral",[iy]:"Custom"};function $O(e,t){let n=jO[t];return n===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var zp=new F;function tU(){ce.getLuminanceCoefficients(zp);let e=zp.x.toFixed(4),t=zp.y.toFixed(4),n=zp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zu).join(`
`)}function nU(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function iU(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function zu(e){return e!==""}function KT(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function QT(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sU=/^[ \t]*#include +<([\w\d./]+)>/gm;function zy(e){return e.replace(sU,aU)}function aU(e,t){let n=te[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zy(n)}var rU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jT(e){return e.replace(rU,oU)}function oU(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function $T(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lU={[Au]:"SHADOWMAP_TYPE_PCF",[Rl]:"SHADOWMAP_TYPE_VSM"};function cU(e){return lU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uU={[ar]:"ENVMAP_MODE_REFRACTION"};function fU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":uU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hU={[$_]:"ENVMAP_BLENDING_MULTIPLY",[mT]:"ENVMAP_BLENDING_MIX",[gT]:"ENVMAP_BLENDING_ADD"};function dU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":hU[e.combine]||"ENVMAP_BLENDING_NONE"}function pU(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=cU(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=fU(n),p=dU(n),u=eU(n),d=nU(a),y=s.createProgram(),x,_,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(zu).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(zu).join(`
`),_.length>0&&(_+=`
`)):(x=[$T(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zu).join(`
`),_=[$T(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ls?"#define TONE_MAPPING":"",n.toneMapping!==Ls?te.tonemapping_pars_fragment:"",n.toneMapping!==Ls?$O("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,QO("linearToOutputTexel",n.outputColorSpace),tU(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zu).join(`
`)),r=zy(r),r=KT(r,n),r=QT(r,n),o=zy(o),o=KT(o,n),o=QT(o,n),r=jT(r),o=jT(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",n.glslVersion===yy?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let m=h+x+r,v=h+_+o,S=YT(s,s.VERTEX_SHADER,m),T=YT(s,s.FRAGMENT_SHADER,v);s.attachShader(y,S),s.attachShader(y,T),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(w){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",O=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(T)||"",P=N.trim(),B=O.trim(),q=D.trim(),z=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,S,T);else{let X=JT(s,S,"vertex"),k=JT(s,T,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+X+`
`+k)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(B===""||q==="")&&(J=!1);J&&(w.diagnostics={runnable:z,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:_}})}s.deleteShader(S),s.deleteShader(T),g=new Ll(s,y),M=iU(s,y)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,YO)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ZO++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}var mU=0,Fy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Hy(t),n.set(t,i)),i}},Hy=class{constructor(t){this.id=mU++,this.code=t,this.usedTimes=0}};function gU(e){return e===rr||e===Uu||e===Iu}function _U(e,t,n,i,s,a){let r=new lu,o=new Fy,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function y(g,M,R,w,N,O){let D=w.fog,P=N.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||B,q),J=u[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&Ft("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=k!==void 0?k.length:0,rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let Et,Y,at,_t;if(J){let xt=Is[J];Et=xt.vertexShader,Y=xt.fragmentShader}else{Et=g.vertexShader,Y=g.fragmentShader;let xt=o.getVertexShaderStage(g),jt=o.getFragmentShaderStage(g);o.update(g,xt,jt),at=xt.id,_t=jt.id}let At=e.getRenderTarget(),ft=e.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,Dt=!!g.map,re=!!g.matcap,ve=!!z,Qt=ve&&z.isPMREMTexture===!0,Ke=!!g.aoMap,tt=!!g.lightMap,ot=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Xt=!!g.displacementMap,Yt=!!g.emissiveMap,ge=!!g.metalnessMap,dn=!!g.roughnessMap,wn=g.anisotropy>0,I=g.clearcoat>0,Qe=g.diffuseRoughness>0,xe=g.dispersion>0,we=g.retroreflectivity>0,ct=g.iridescence>0,qe=g.sheen>0,Ut=g.transmission>0,Gt=wn&&!!g.anisotropyMap,C=I&&!!g.clearcoatMap,E=I&&!!g.clearcoatNormalMap,H=I&&!!g.clearcoatRoughnessMap,et=Qe&&!!g.diffuseRoughnessMap,j=ct&&!!g.iridescenceMap,ut=ct&&!!g.iridescenceThicknessMap,dt=qe&&!!g.sheenColorMap,K=qe&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ht=!!g.specularColorMap,Tt=!!g.specularIntensityMap,L=Ut&&!!g.transmissionMap,Z=Ut&&!!g.thicknessMap,nt=!!g.gradientMap,lt=!!g.alphaMap,yt=g.alphaTest>0,vt=!!g.alphaHash,Bt=!!g.extensions,it=Ls;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=e.toneMapping);let Kt=Qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Et,fragmentShader:Y,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,outputColorSpace:At===null?e.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Dt,matcap:re,envMap:ve,envMapMode:ve&&z.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Kt.length-1:null,envMapSize:Qt?Kt[0].width:null,aoMap:Ke,lightMap:tt,bumpMap:ot,normalMap:Mt,displacementMap:Xt,emissiveMap:Yt,normalMapObjectSpace:Mt&&g.normalMapType===vT,normalMapTangentSpace:Mt&&g.normalMapType===Pp,packedNormalMap:Mt&&g.normalMapType===Pp&&gU(g.normalMap.format),metalnessMap:ge,roughnessMap:dn,anisotropy:wn,anisotropyMap:Gt,clearcoat:I,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Qe,diffuseRoughnessMap:et,dispersion:xe,retroreflection:we,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:qe,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ht,specularIntensityMap:Tt,transmission:Ut,transmissionMap:L,thicknessMap:Z,gradientMap:nt,opaque:g.transparent===!1&&g.blending===Cl&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:vt,combine:g.combine,mapUv:Dt&&d(g.map.channel),aoMapUv:Ke&&d(g.aoMap.channel),lightMapUv:tt&&d(g.lightMap.channel),bumpMapUv:ot&&d(g.bumpMap.channel),normalMapUv:Mt&&d(g.normalMap.channel),displacementMapUv:Xt&&d(g.displacementMap.channel),emissiveMapUv:Yt&&d(g.emissiveMap.channel),metalnessMapUv:ge&&d(g.metalnessMap.channel),roughnessMapUv:dn&&d(g.roughnessMap.channel),anisotropyMapUv:Gt&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:ht&&d(g.specularColorMap.channel),specularIntensityMapUv:Tt&&d(g.specularIntensityMap.channel),transmissionMapUv:L&&d(g.transmissionMap.channel),thicknessMapUv:Z&&d(g.thicknessMap.channel),alphaMapUv:lt&&d(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Mt||wn),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Dt||lt),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(xt=>xt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:Yt&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Jn,flipSided:g.side===An,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(_(M,g),h(M,g)),M.push(g.customProgramCacheKey),M.join()}function _(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function h(g,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function m(g){let M=u[g.type],R;if(M){let w=Is[M];R=UT.clone(w.uniforms)}else R=g.uniforms;return R}function v(g,M){let R=f.get(M);return R!==void 0?++R.usedTimes:(R=new pU(e,M,g,s),c.push(R),f.set(M,R)),R}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function b(){o.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:m,acquireProgram:v,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:b}}function yU(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function vU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function tA(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function eA(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,y,x,_,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:y,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:_,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=y,m.materialVariant=r(u),m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=_,m.group=h),t++,m}function l(u,d,y,x,_,h,m){m.reversedDepth===!0&&(_=-_);let v=o(u,d,y,x,_,h);y.transmission>0?i.push(v):y.transparent===!0?s.push(v):n.push(v)}function c(u,d,y,x,_,h){let m=o(u,d,y,x,_,h);y.transmission>0?i.unshift(m):y.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||vU),i.length>1&&i.sort(d||tA),s.length>1&&s.sort(d||tA)}function p(){for(let u=t,d=e.length;u<d;u++){let y=e[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function xU(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new eA,e.set(i,[r])):s>=a.length?(r=new eA,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function SU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new Pt};break;case"SpotLight":n={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":n={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function MU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var bU=0;function EU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function TU(e){let t=new SU,n=MU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,a=new Ve,r=new Ve;function o(c){let f=0,p=0,u=0,d=0,y=0,x=0,_=0,h=0,m=0,v=0,S=0,T=0,b=0,g=0,M=0,R=0;c.sort(EU);for(let N=0,O=c.length;N<O;N++){let D=c[N],P=D.color,B=D.intensity,q=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===rr?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=P.r*B,p+=P.g*B,u+=P.b*B;else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,k=n.get(D);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[y]=k,i.sunShadowMap[y]=z;let st=X.getViewportCount();for(let rt=0;rt<st;rt++)i.sunShadowMatrix[x+rt]=X.getMatrix(rt),i.sunShadowCascade[x+rt]=X._cascadeData[rt];x+=st,y++}i.sun[d]=J,d++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,k=n.get(D);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[_]=k,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=D.shadow.matrix,T++}i.directional[_]=J,_++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(P).multiplyScalar(B),J.distance=q,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[m]=J;let X=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[m]=X.matrix,D.castShadow){let k=n.get(D);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=z,g++}m++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(P).multiplyScalar(B),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[v]=J,v++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let X=D.shadow,k=n.get(D);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[h]=k,i.pointShadowMap[h]=z,i.pointShadowMatrix[h]=D.shadow.matrix,b++}i.point[h]=J,h++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(B),J.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[S]=J,S++}}v>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let w=i.hash;(w.sunLength!==d||w.directionalLength!==_||w.pointLength!==h||w.spotLength!==m||w.rectAreaLength!==v||w.hemiLength!==S||w.numSunShadows!==y||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==g||w.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=_,i.spot.length=m,i.rectArea.length=v,i.point.length=h,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,w.sunLength=d,w.directionalLength=_,w.pointLength=h,w.spotLength=m,w.rectAreaLength=v,w.hemiLength=S,w.numSunShadows=y,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=g,w.numSpotMaps=M,i.version=bU++)}function l(c,f){let p=0,u=0,d=0,y=0,x=0,_=0,h=f.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let S=c[m];if(S.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),p++}else if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(S.isSpotLight){let T=i.spot[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),y++}else if(S.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(S.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),d++}else if(S.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:i}}function nA(e){let t=new TU(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function AU(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new nA(e),t.set(s,[o])):a>=r.length?(o=new nA(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var wU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RU=`uniform sampler2D shadow_pass;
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
}`,CU=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],NU=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],iA=new Ve,Bu=new F,Oy=new F;function DU(e,t,n){let i=new ja,s=new Ot,a=new Ot,r=new Pe,o=new Bd,l=new zd,c={},f=n.maxTextureSize,p={[sr]:An,[An]:sr,[Jn]:Jn},u=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:wU,fragmentShader:RU}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let y=new Zn;y.setAttribute("position",new ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(y,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let h=this.type;this.render=function(b,g,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===KE&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Au);let R=e.getRenderTarget(),w=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Yr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=h!==this.type;D&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=b.length;P<B;P++){let q=b[P],z=q.shadow;if(z===void 0){Ft("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),a.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/J.x),s.x=a.x*J.x,z.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/J.y),s.y=a.y*J.y,z.mapSize.y=a.y));let X=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Rl){if(q.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mi(s.x,s.y,{format:rr,type:is,minFilter:qn,magFilter:qn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new la(s.x,s.y,Vi),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Rs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else q.isPointLight?(z.map=new Fu(s.x),z.map.depthTexture=new pu(s.x,ns)):(z.map=new Mi(s.x,s.y),z.map.depthTexture=new la(s.x,s.y,ns)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Rs,this.type===Au?(z.map.depthTexture.compareFunction=X?gy:my,z.map.depthTexture.minFilter=qn,z.map.depthTexture.magFilter=qn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,M);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let rt=0;rt<k;rt++){let Et=z.getCamera(rt);if(q.isPointLight){let Y=z.camera,at=z.matrix,_t=q.distance||Y.far;_t!==Y.far&&(Y.far=_t,Y.updateProjectionMatrix()),Bu.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Bu),Oy.copy(Y.position),Oy.add(CU[rt]),Y.up.copy(NU[rt]),Y.lookAt(Oy),Y.updateMatrixWorld(),at.makeTranslation(-Bu.x,-Bu.y,-Bu.z),iA.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(iA,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,rt),e.clear();else{rt===0&&(e.setRenderTarget(z.map),e.clear());let Y=z.getViewport(rt);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),O.viewport(r)}i=z.getFrustum(rt),S(g,M,Et,q,st,this.type)}z.isPointLightShadow!==!0&&this.type===Rl&&m(z,M),z.needsUpdate=!1}h=this.type,_.needsUpdate=!1,e.setRenderTarget(R,w,N)};function m(b,g){let M=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mi(s.x,s.y,{format:rr,type:is}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(g,null,M,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(g,null,M,d,x,null)}function v(b,g,M,R){let w=null,N=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)w=N;else if(w=M.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=w.uuid,D=g.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let B=P[D];B===void 0&&(B=w.clone(),P[D]=B,g.addEventListener("dispose",T)),w=B}if(w.visible=g.visible,w.wireframe=g.wireframe,R===Rl?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:p[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=e.properties.get(w);O.light=M}return w}function S(b,g,M,R,w,N){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Rl)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=t.update(b),B=b.material;if(Array.isArray(B)){let q=P.groups;for(let z=0,J=q.length;z<J;z++){let X=q[z],k=B[X.materialIndex];if(k&&k.visible){let st=v(b,k,R,N);b.onBeforeShadow(e,b,g,M,P,st,X),e.renderBufferDirect(M,null,P,st,b,X),b.onAfterShadow(e,b,g,M,P,st,X)}}}else if(B.visible){let q=v(b,B,R,N);b.onBeforeShadow(e,b,g,M,P,q,null),e.renderBufferDirect(M,null,P,q,b,null),b.onAfterShadow(e,b,g,M,P,q,null)}}let D=b.children;for(let P=0,B=D.length;P<B;P++)S(D[P],g,M,R,w,N)}function T(b){b.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function LU(e,t){function n(){let L=!1,Z=new Pe,nt=null,lt=new Pe(0,0,0,0);return{setMask:function(yt){nt!==yt&&!L&&(e.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){L=yt},setClear:function(yt,vt,Bt,it,Kt){Kt===!0&&(yt*=it,vt*=it,Bt*=it),Z.set(yt,vt,Bt,it),lt.equals(Z)===!1&&(e.clearColor(yt,vt,Bt,it),lt.copy(Z))},reset:function(){L=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,nt=null,lt=null,yt=null;return{setReversed:function(vt){if(Z!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(vt){vt?ft(e.DEPTH_TEST):Ht(e.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!L&&(e.depthMask(vt),nt=vt)},setFunc:function(vt){if(Z&&(vt=NT[vt]),lt!==vt){switch(vt){case vd:e.depthFunc(e.NEVER);break;case xd:e.depthFunc(e.ALWAYS);break;case Sd:e.depthFunc(e.LESS);break;case gl:e.depthFunc(e.LEQUAL);break;case Md:e.depthFunc(e.EQUAL);break;case bd:e.depthFunc(e.GEQUAL);break;case Ed:e.depthFunc(e.GREATER);break;case Td:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}lt=vt}},setLocked:function(vt){L=vt},setClear:function(vt){yt!==vt&&(yt=vt,Z&&(vt=1-vt),e.clearDepth(vt))},reset:function(){L=!1,nt=null,lt=null,yt=null,Z=!1}}}function s(){let L=!1,Z=null,nt=null,lt=null,yt=null,vt=null,Bt=null,it=null,Kt=null;return{setTest:function(Nt){L||(Nt?ft(e.STENCIL_TEST):Ht(e.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!L&&(e.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,xt,jt){(nt!==Nt||lt!==xt||yt!==jt)&&(e.stencilFunc(Nt,xt,jt),nt=Nt,lt=xt,yt=jt)},setOp:function(Nt,xt,jt){(vt!==Nt||Bt!==xt||it!==jt)&&(e.stencilOp(Nt,xt,jt),vt=Nt,Bt=xt,it=jt)},setLocked:function(Nt){L=Nt},setClear:function(Nt){Kt!==Nt&&(e.clearStencil(Nt),Kt=Nt)},reset:function(){L=!1,Z=null,nt=null,lt=null,yt=null,vt=null,Bt=null,it=null,Kt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,y=[],x=null,_=!1,h=null,m=null,v=null,S=null,T=null,b=null,g=null,M=new Pt(0,0,0),R=0,w=!1,N=null,O=null,D=null,P=null,B=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let k=null,st={},rt=e.getParameter(e.SCISSOR_BOX),Et=e.getParameter(e.VIEWPORT),Y=new Pe().fromArray(rt),at=new Pe().fromArray(Et);function _t(L,Z,nt,lt){let yt=new Uint8Array(4),vt=e.createTexture();e.bindTexture(L,vt),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<nt;Bt++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,lt,0,e.RGBA,e.UNSIGNED_BYTE,yt):e.texImage2D(Z+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,yt);return vt}let At={};At[e.TEXTURE_2D]=_t(e.TEXTURE_2D,e.TEXTURE_2D,1),At[e.TEXTURE_CUBE_MAP]=_t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[e.TEXTURE_2D_ARRAY]=_t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),At[e.TEXTURE_3D]=_t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(e.DEPTH_TEST),r.setFunc(gl),Mt(!1),Xt(Y_),ft(e.CULL_FACE),tt(Yr);function ft(L){f[L]!==!0&&(e.enable(L),f[L]=!0)}function Ht(L){f[L]!==!1&&(e.disable(L),f[L]=!1)}function Ae(L,Z){return L===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===Z&&u[e.READ_FRAMEBUFFER]===Z?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Z),u[e.DRAW_FRAMEBUFFER]=Z,u[e.READ_FRAMEBUFFER]=Z,!0):u[L]===Z?!1:(e.bindFramebuffer(L,Z),u[L]=Z,!0)}function Dt(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),u[L]||null}function re(L,Z){let nt=y,lt=!1;if(L){nt=d.get(Z),nt===void 0&&(nt=[],d.set(Z,nt));let yt=L.textures;if(nt.length!==yt.length||nt[0]!==e.COLOR_ATTACHMENT0){for(let vt=0,Bt=yt.length;vt<Bt;vt++)nt[vt]=e.COLOR_ATTACHMENT0+vt;nt.length=yt.length,lt=!0}}else nt[0]!==e.BACK&&(nt[0]=e.BACK,lt=!0);lt&&e.drawBuffers(nt)}function ve(L){return x!==L?(e.useProgram(L),x=L,!0):!1}let Qt={[Zr]:e.FUNC_ADD,[jE]:e.FUNC_SUBTRACT,[$E]:e.FUNC_REVERSE_SUBTRACT};Qt[tT]=e.MIN,Qt[eT]=e.MAX;let Ke={[nT]:e.ZERO,[iT]:e.ONE,[sT]:e.SRC_COLOR,[Q_]:e.SRC_ALPHA,[uT]:e.SRC_ALPHA_SATURATE,[lT]:e.DST_COLOR,[rT]:e.DST_ALPHA,[aT]:e.ONE_MINUS_SRC_COLOR,[j_]:e.ONE_MINUS_SRC_ALPHA,[cT]:e.ONE_MINUS_DST_COLOR,[oT]:e.ONE_MINUS_DST_ALPHA,[fT]:e.CONSTANT_COLOR,[hT]:e.ONE_MINUS_CONSTANT_COLOR,[dT]:e.CONSTANT_ALPHA,[pT]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(L,Z,nt,lt,yt,vt,Bt,it,Kt,Nt){if(L===Yr){_===!0&&(Ht(e.BLEND),_=!1);return}if(_===!1&&(ft(e.BLEND),_=!0),L!==QE){if(L!==h||Nt!==w){if((m!==Zr||T!==Zr)&&(e.blendEquation(e.FUNC_ADD),m=Zr,T=Zr),Nt)switch(L){case Cl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Z_:e.blendFunc(e.ONE,e.ONE);break;case J_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case K_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case Cl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Z_:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case J_:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K_:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}v=null,S=null,b=null,g=null,M.set(0,0,0),R=0,h=L,w=Nt}return}yt=yt||Z,vt=vt||nt,Bt=Bt||lt,(Z!==m||yt!==T)&&(e.blendEquationSeparate(Qt[Z],Qt[yt]),m=Z,T=yt),(nt!==v||lt!==S||vt!==b||Bt!==g)&&(e.blendFuncSeparate(Ke[nt],Ke[lt],Ke[vt],Ke[Bt]),v=nt,S=lt,b=vt,g=Bt),(it.equals(M)===!1||Kt!==R)&&(e.blendColor(it.r,it.g,it.b,Kt),M.copy(it),R=Kt),h=L,w=!1}function ot(L,Z){L.side===Jn?Ht(e.CULL_FACE):ft(e.CULL_FACE);let nt=L.side===An;Z&&(nt=!nt),Mt(nt),L.blending===Cl&&L.transparent===!1?tt(Yr):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let lt=L.stencilWrite;o.setTest(lt),lt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ft(e.SAMPLE_ALPHA_TO_COVERAGE):Ht(e.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(L){N!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),N=L)}function Xt(L){L!==ZE?(ft(e.CULL_FACE),L!==O&&(L===Y_?e.cullFace(e.BACK):L===JE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ht(e.CULL_FACE),O=L}function Yt(L){L!==D&&(z&&e.lineWidth(L),D=L)}function ge(L,Z,nt){L?(ft(e.POLYGON_OFFSET_FILL),(P!==Z||B!==nt)&&(P=Z,B=nt,r.getReversed()&&(Z=-Z,nt=-nt),e.polygonOffset(Z,nt))):Ht(e.POLYGON_OFFSET_FILL)}function dn(L){L?ft(e.SCISSOR_TEST):Ht(e.SCISSOR_TEST)}function wn(L){L===void 0&&(L=e.TEXTURE0+q-1),k!==L&&(e.activeTexture(L),k=L)}function I(L,Z,nt){nt===void 0&&(k===null?nt=e.TEXTURE0+q-1:nt=k);let lt=st[nt];lt===void 0&&(lt={type:void 0,texture:void 0},st[nt]=lt),(lt.type!==L||lt.texture!==Z)&&(k!==nt&&(e.activeTexture(nt),k=nt),e.bindTexture(L,Z||At[L]),lt.type=L,lt.texture=Z)}function Qe(){let L=st[k];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function ct(){try{e.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function qe(){try{e.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function Ut(){try{e.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Gt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function E(){try{e.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function H(){try{e.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function et(){try{e.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function j(L){return p[L]!==void 0?p[L]:e.getParameter(L)}function ut(L,Z){p[L]!==Z&&(e.pixelStorei(L,Z),p[L]=Z)}function dt(L){Y.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function K(L){at.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function Q(L,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let lt=nt.get(L);lt===void 0&&(lt=e.getUniformBlockIndex(Z,L.name),e.uniformBlockBinding(Z,lt,lt),nt.set(L,lt))}function ht(L,Z,nt){let yt=c.get(Z).get(L);l[yt]!==nt&&(e.bindBufferBase(e.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Tt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},k=null,st={},u={},l={},d=new WeakMap,y=[],x=null,_=!1,h=null,m=null,v=null,S=null,T=null,b=null,g=null,M=new Pt(0,0,0),R=0,w=!1,N=null,O=null,D=null,P=null,B=null,Y.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ft,disable:Ht,bindFramebuffer:Ae,getBoundFramebuffer:Dt,drawBuffers:re,useProgram:ve,setBlending:tt,setMaterial:ot,setFlipSided:Mt,setCullFace:Xt,setLineWidth:Yt,setPolygonOffset:ge,setScissorTest:dn,activeTexture:wn,bindTexture:I,unbindTexture:Qe,compressedTexImage2D:xe,compressedTexImage3D:we,texImage2D:H,texImage3D:et,pixelStorei:ut,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:E,texSubImage2D:ct,texSubImage3D:qe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:dt,viewport:K,reset:Tt}}function OU(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,f=new WeakMap,p=new Set,u,d=new WeakMap,y=new Set,x=new FinalizationRegistry(C=>y.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(C,E){return _?new OffscreenCanvas(C,E):ru("canvas")}function m(C,E,H){let et=1,j=Gt(C);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(et*j.width),dt=Math.floor(et*j.height);u===void 0&&(u=h(ut,dt));let K=E?h(ut,dt):u;return K.width=ut,K.height=dt,K.getContext("2d").drawImage(C,0,0,ut,dt),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+dt+")."),K}else return"data"in C&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function v(C){return C.type===Vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){e.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(C,E,H,et,j,ut=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===e.RED&&(H===e.FLOAT&&(K=e.R32F),H===e.HALF_FLOAT&&(K=e.R16F),H===e.UNSIGNED_BYTE&&(K=e.R8),H===e.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),H===e.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),E===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(K=e.R8UI),H===e.UNSIGNED_SHORT&&(K=e.R16UI),H===e.UNSIGNED_INT&&(K=e.R32UI),H===e.BYTE&&(K=e.R8I),H===e.SHORT&&(K=e.R16I),H===e.INT&&(K=e.R32I)),E===e.RG&&(H===e.FLOAT&&(K=e.RG32F),H===e.HALF_FLOAT&&(K=e.RG16F),H===e.UNSIGNED_BYTE&&(K=e.RG8),H===e.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),H===e.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(K=e.RG8UI),H===e.UNSIGNED_SHORT&&(K=e.RG16UI),H===e.UNSIGNED_INT&&(K=e.RG32UI),H===e.BYTE&&(K=e.RG8I),H===e.SHORT&&(K=e.RG16I),H===e.INT&&(K=e.RG32I)),E===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(K=e.RGB8UI),H===e.UNSIGNED_SHORT&&(K=e.RGB16UI),H===e.UNSIGNED_INT&&(K=e.RGB32UI),H===e.BYTE&&(K=e.RGB8I),H===e.SHORT&&(K=e.RGB16I),H===e.INT&&(K=e.RGB32I)),E===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),H===e.UNSIGNED_INT&&(K=e.RGBA32UI),H===e.BYTE&&(K=e.RGBA8I),H===e.SHORT&&(K=e.RGBA16I),H===e.INT&&(K=e.RGBA32I)),E===e.RGB&&(H===e.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),H===e.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),E===e.RGBA){let Q=ut?au:ce.getTransfer(j);H===e.FLOAT&&(K=e.RGBA32F),H===e.HALF_FLOAT&&(K=e.RGBA16F),H===e.UNSIGNED_BYTE&&(K=Q===ye?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),H===e.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(C,E){let H;return C?E===null||E===ns||E===Kr?H=e.DEPTH24_STENCIL8:E===Vi?H=e.DEPTH32F_STENCIL8:E===Nl&&(H=e.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ns||E===Kr?H=e.DEPTH_COMPONENT24:E===Vi?H=e.DEPTH_COMPONENT32F:E===Nl&&(H=e.DEPTH_COMPONENT16),H}function M(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==qn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,y.add(E),x.register(C,E,E)}function w(C){let E=i.get(C).__ref;E!==void 0&&(y.delete(E),x.unregister(E))}function N(C){D(C.target)}function O(C){P(C.target)}function D(C){C.removeEventListener("dispose",N),w(C),q(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",O),w(C),J(C)}function B(){for(let C of y){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):D(E))}y.clear(),p.clear()}function q(C){let E=i.get(C);if(E.__webglInit===void 0)return;let H=C.source,et=d.get(H);if(et){let j=et[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(C),Object.keys(et).length===0&&d.delete(H)}i.remove(C)}function z(C){let E=i.get(C);e.deleteTexture(E.__webglTexture);let H=C.source,et=d.get(H);delete et[E.__cacheKey],r.memory.textures--}function J(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&D(H),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ut=0;ut<E.__webglFramebuffer[j].length;ut++)e.deleteFramebuffer(E.__webglFramebuffer[j][ut]);else e.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)e.deleteFramebuffer(E.__webglFramebuffer[j]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=C.textures;for(let j=0,ut=et.length;j<ut;j++){let dt=i.get(et[j]);dt.__webglTexture&&(e.deleteTexture(dt.__webglTexture),r.memory.textures--),i.remove(et[j])}i.remove(C)}let X=0;function k(){X=0}function st(){return X}function rt(C){X=C}function Et(){let C=X;return C>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Y(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function at(C,E){let H=i.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let et=C.image;if(et===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+E)}function _t(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){tt(H,C,E);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+E)}function At(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){tt(H,C,E);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+E)}function ft(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ot(H,C,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+E)}let Ht={[Ad]:e.REPEAT,[As]:e.CLAMP_TO_EDGE,[wd]:e.MIRRORED_REPEAT},Ae={[We]:e.NEAREST,[$d]:e.NEAREST_MIPMAP_NEAREST,[oy]:e.NEAREST_MIPMAP_LINEAR,[qn]:e.LINEAR,[_T]:e.LINEAR_MIPMAP_NEAREST,[Jr]:e.LINEAR_MIPMAP_LINEAR},Dt={[ST]:e.NEVER,[_y]:e.ALWAYS,[MT]:e.LESS,[my]:e.LEQUAL,[bT]:e.EQUAL,[gy]:e.GEQUAL,[ET]:e.GREATER,[TT]:e.NOTEQUAL};function re(C,E){let H=E.magFilter,et=E.minFilter;if(E.type===Vi&&E.format!==Rs&&E.format!==Os&&t.has("OES_texture_float_linear")===!1&&((H!==We||et!==We&&et!==$d)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=We,et=et!==We&&et!==qn&&E.mipmaps.length>0?$d:We),e.texParameteri(C,e.TEXTURE_WRAP_S,Ht[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ht[E.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ht[E.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ae[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ae[et]),E.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==oy&&E.minFilter!==Jr||E.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ve(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N),R(E));let et=E.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let ut=Y(E);if(ut!==C.__cacheKey){j[ut]===void 0&&(j[ut]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,H=!0),j[ut].usedTimes++;let dt=j[C.__cacheKey];dt!==void 0&&(j[C.__cacheKey].usedTimes--,dt.usedTimes===0&&z(E)),C.__cacheKey=ut,C.__webglTexture=j[ut].texture}return H}function Qt(C,E,H){return Math.floor(Math.floor(C/H)/E)}function Ke(C,E,H,et){let ut=C.updateRanges;if(ut.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,H,et,E.data);else{ut.sort((Tt,L)=>Tt.start-L.start);let dt=0;for(let Tt=1;Tt<ut.length;Tt++){let L=ut[dt],Z=ut[Tt],nt=L.start+L.count,lt=Qt(Z.start,E.width,4),yt=Qt(L.start,E.width,4);Z.start<=nt+1&&lt===yt&&Qt(Z.start+Z.count-1,E.width,4)===lt?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++dt,ut[dt]=Z)}ut.length=dt+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),ht=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,L=ut.length;Tt<L;Tt++){let Z=ut[Tt],nt=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),yt=nt%E.width,vt=Math.floor(nt/E.width),Bt=lt,it=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(e.UNPACK_SKIP_ROWS,vt),n.texSubImage2D(e.TEXTURE_2D,0,yt,vt,Bt,it,H,et,E.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,ht)}}function tt(C,E,H){let et=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=e.TEXTURE_3D);let j=ve(C,E),ut=E.source;n.bindTexture(et,C.__webglTexture,e.TEXTURE0+H);let dt=i.get(ut);if(ut.version!==dt.__version||j===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ce.getPrimaries(ce.workingColorSpace),Kt=E.colorSpace===fa?null:ce.getPrimaries(E.colorSpace),Nt=E.colorSpace===fa||it===Kt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=m(E.image,!1,s.maxTextureSize);Q=Ut(E,Q);let ht=a.convert(E.format,E.colorSpace),Tt=a.convert(E.type),L=b(E.internalFormat,ht,Tt,E.normalized,E.colorSpace,E.isVideoTexture);re(et,E);let Z,nt=E.mipmaps,lt=E.isVideoTexture!==!0,yt=dt.__version===void 0||j===!0,vt=ut.dataReady,Bt=M(E,Q);if(E.isDepthTexture)L=g(E.format===Os,E.type),yt&&(lt?n.texStorage2D(e.TEXTURE_2D,1,L,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,Tt,null));else if(E.isDataTexture)if(nt.length>0){lt&&yt&&n.texStorage2D(e.TEXTURE_2D,Bt,L,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],lt?vt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Tt,Z.data):n.texImage2D(e.TEXTURE_2D,it,L,Z.width,Z.height,0,ht,Tt,Z.data);E.generateMipmaps=!1}else lt?(yt&&n.texStorage2D(e.TEXTURE_2D,Bt,L,Q.width,Q.height),vt&&Ke(E,Q,ht,Tt)):n.texImage2D(e.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,Tt,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&yt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Bt,L,nt[0].width,nt[0].height,Q.depth);for(let it=0,Kt=nt.length;it<Kt;it++)if(Z=nt[it],E.format!==ss)if(ht!==null)if(lt){if(vt)if(E.layerUpdates.size>0){let Nt=Ay(Z.width,Z.height,E.format,E.type);for(let xt of E.layerUpdates){let jt=Z.data.subarray(xt*Nt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Nt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,xt,Z.width,Z.height,1,ht,jt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ht,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,it,L,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ht,Tt,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,it,L,Z.width,Z.height,Q.depth,0,ht,Tt,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&yt&&n.texStorage2D(e.TEXTURE_2D,Bt,L,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],E.format!==ss?ht!==null?lt?vt&&n.compressedTexSubImage2D(e.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,it,L,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Tt,Z.data):n.texImage2D(e.TEXTURE_2D,it,L,Z.width,Z.height,0,ht,Tt,Z.data)}else if(E.isDataArrayTexture)if(lt){if(yt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Bt,L,Q.width,Q.height,Q.depth),vt)if(E.layerUpdates.size>0){let it=Ay(Q.width,Q.height,E.format,E.type);for(let Kt of E.layerUpdates){let Nt=Q.data.subarray(Kt*it/Q.data.BYTES_PER_ELEMENT,(Kt+1)*it/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Kt,Q.width,Q.height,1,ht,Tt,Nt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(E.isData3DTexture)lt?(yt&&n.texStorage3D(e.TEXTURE_3D,Bt,L,Q.width,Q.height,Q.depth),vt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)):n.texImage3D(e.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(E.isFramebufferTexture){if(yt)if(lt)n.texStorage2D(e.TEXTURE_2D,Bt,L,Q.width,Q.height);else{let it=Q.width,Kt=Q.height;for(let Nt=0;Nt<Bt;Nt++)n.texImage2D(e.TEXTURE_2D,Nt,L,it,Kt,0,ht,Tt,null),it>>=1,Kt>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let it=e.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==it){it.appendChild(Q),p.add(E),it.onpaint=jt=>{let en=jt.changedElements;for(let ki of p)en.includes(ki.image)&&(ki.needsUpdate=!0)},it.requestPaint();return}let Kt;try{Kt=it.getElementImageDefaultSize(Q)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}let Nt=Math.ceil(Kt.width),xt=Math.ceil(Kt.height);if(Nt===0||xt===0)return;(yt||C.__width!==Nt||C.__height!==xt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Nt,xt,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=xt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:Nt,height:xt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&yt){let it=Gt(nt[0]);n.texStorage2D(e.TEXTURE_2D,Bt,L,it.width,it.height)}for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],lt?vt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,ht,Tt,Z):n.texImage2D(e.TEXTURE_2D,it,L,ht,Tt,Z);E.generateMipmaps=!1}else if(lt){if(yt){let it=Gt(Q);n.texStorage2D(e.TEXTURE_2D,Bt,L,it.width,it.height)}vt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ht,Tt,Q)}else n.texImage2D(e.TEXTURE_2D,0,L,ht,Tt,Q);v(E)&&E.mipmapsAutoUpdate===!0&&S(et),dt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ot(C,E,H){if(E.image.length!==6)return;let et=ve(C,E),j=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let ut=i.get(j);if(j.version!==ut.__version||et===!0){n.activeTexture(e.TEXTURE0+H);let dt=ce.getPrimaries(ce.workingColorSpace),K=E.colorSpace===fa?null:ce.getPrimaries(E.colorSpace),Q=E.colorSpace===fa||dt===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!ht&&!Tt?L[xt]=m(E.image[xt],!0,s.maxCubemapSize):L[xt]=Tt?E.image[xt].image:E.image[xt],L[xt]=Ut(E,L[xt]);let Z=L[0],nt=a.convert(E.format,E.colorSpace),lt=a.convert(E.type),yt=b(E.internalFormat,nt,lt,E.normalized,E.colorSpace),vt=E.isVideoTexture!==!0,Bt=ut.__version===void 0||et===!0,it=j.dataReady,Kt=M(E,Z);re(e.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(yt=g(E.format===Os,E.type),Bt)if(vt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let xt=0;xt<6;xt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,Z.width,Z.height,0,nt,lt,null)}else if(ht){vt&&Bt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Kt,yt,Z.width,Z.height);for(let xt=0;xt<6;xt++){Nt=L[xt].mipmaps;for(let jt=0;jt<Nt.length;jt++){let en=Nt[jt];E.format!==ss?nt!==null?vt?it&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,0,0,en.width,en.height,nt,en.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,yt,en.width,en.height,0,en.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,0,0,en.width,en.height,nt,lt,en.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,yt,en.width,en.height,0,nt,lt,en.data)}}}else{if(Nt=E.mipmaps,vt&&Bt){Nt.length>0&&Kt++;let xt=Gt(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Kt,yt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){vt?it&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,nt,lt,L[xt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,L[xt].width,L[xt].height,0,nt,lt,L[xt].data);for(let jt=0;jt<Nt.length;jt++){let ki=Nt[jt].image[xt].image;vt?it&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,0,0,ki.width,ki.height,nt,lt,ki.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,yt,ki.width,ki.height,0,nt,lt,ki.data)}}else{vt?it&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,lt,L[xt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,nt,lt,L[xt]);for(let jt=0;jt<Nt.length;jt++){let en=Nt[jt];vt?it&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,0,0,nt,lt,en.image[xt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,yt,nt,lt,en.image[xt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),ut.__version=j.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Mt(C,E,H,et,j,ut){let dt=a.convert(H.format,H.colorSpace),K=a.convert(H.type),Q=b(H.internalFormat,dt,K,H.normalized,H.colorSpace),ht=i.get(E),Tt=i.get(H);if(Tt.__renderTarget=E,!ht.__hasExternalTextures){let L=Math.max(1,E.width>>ut),Z=Math.max(1,E.height>>ut);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,ut,Q,L,Z,E.depth,0,dt,K,null):n.texImage2D(j,ut,Q,L,Z,0,dt,K,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),ct(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,et,j,Tt.__webglTexture,0,we(E)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,et,j,Tt.__webglTexture,ut),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(C,E,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){let et=E.depthTexture,j=et&&et.isDepthTexture?et.type:null,ut=g(E.stencilBuffer,j),dt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(E),ut,E.width,E.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(E),ut,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,ut,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,dt,e.RENDERBUFFER,C)}else{let et=E.textures;for(let j=0;j<et.length;j++){let ut=et[j],dt=a.convert(ut.format,ut.colorSpace),K=a.convert(ut.type),Q=b(ut.internalFormat,dt,K,ut.normalized,ut.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(E),Q,E.width,E.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(E),Q,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Q,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Yt(C,E,H){let et=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let ut=et?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),et?ft(E.depthTexture,0):at(E.depthTexture,0);let dt=j.__webglTexture,K=we(E),Q=et?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ht=E.depthTexture.format===Os?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rs)ct(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ht,Q,dt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,ht,Q,dt,0);else if(E.depthTexture.format===Os)ct(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ht,Q,dt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,ht,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(C){let E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=et}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Yt(E.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Yt(E.__webglFramebuffer[0],C,0):Yt(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=e.createRenderbuffer(),Xt(E.__webglDepthbuffer[et],C,!1);else{let j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[et];e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Xt(E.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ut)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function dn(C,E,H){let et=i.get(C);E!==void 0&&Mt(et.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&ge(C)}function wn(C){let E=C.texture,H=i.get(C),et=i.get(E);C.addEventListener("dispose",O),R(C);let j=C.textures,ut=C.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=e.createTexture()),et.__version=E.version,r.memory.textures++),ut){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[K][Q]=e.createFramebuffer()}else H.__webglFramebuffer[K]=e.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[K]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(dt)for(let K=0,Q=j.length;K<Q;K++){let ht=i.get(j[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&ct(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Q=j[K];H.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ht=a.convert(Q.format,Q.colorSpace),Tt=a.convert(Q.type),L=b(Q.internalFormat,ht,Tt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=we(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,H.__webglColorRenderbuffer[K])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ut){n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),re(e.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Mt(H.__webglFramebuffer[K][Q],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Mt(H.__webglFramebuffer[K],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(E)?S(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(dt){for(let K=0,Q=j.length;K<Q;K++){let ht=j[K],Tt=i.get(ht),L=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(L,Tt.__webglTexture),re(L,ht),Mt(H.__webglFramebuffer,C,ht,e.COLOR_ATTACHMENT0+K,L,0),v(ht)&&S(L)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(K,et.__webglTexture),re(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Mt(H.__webglFramebuffer[Q],C,E,e.COLOR_ATTACHMENT0,K,Q);else Mt(H.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,K,0);v(E)?S(K):E.mipmaps.length>0&&e.texParameteri(K,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&ge(C)}function I(C){let E=C.textures;for(let H=0,et=E.length;H<et;H++){let j=E[H];if(v(j)&&j.mipmapsAutoUpdate===!0){let ut=T(C),dt=i.get(j).__webglTexture;n.bindTexture(ut,dt),S(ut),n.unbindTexture()}}}let Qe=[];function xe(C){if(C.samples>0){if(ct(C)===!1){let E=C.textures,H=C.width,et=C.height,j=e.COLOR_BUFFER_BIT,ut=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=i.get(C),K=E.length>1;if(K)for(let ht=0;ht<E.length;ht++)n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(E[ht]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Tt,0)}e.blitFramebuffer(0,0,H,et,0,0,H,et,j,e.NEAREST),l===!0&&(Qe.length=0,Qe.push(e.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qe.push(ut),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<E.length;ht++){n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(E[ht]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,Tt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qe(C){let E=r.render.frame;f.get(C)!==E&&(f.set(C,E),C.update())}function Ut(C,E){let H=C.colorSpace,et=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==su&&H!==fa&&(ce.getTransfer(H)===ye?(et!==ss||j!==ri)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",H)),E}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=k,this.getTextureUnits=st,this.setTextureUnits=rt,this.setTexture2D=at,this.setTexture2DArray=_t,this.setTexture3D=At,this.setTextureCube=ft,this.rebindTextures=dn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ct,this.dispose=B}function UU(e,t){function n(i,s=fa){let a,r=ce.getTransfer(s);if(i===ri)return e.UNSIGNED_BYTE;if(i===ep)return e.UNSIGNED_SHORT_4_4_4_4;if(i===np)return e.UNSIGNED_SHORT_5_5_5_1;if(i===uy)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fy)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ly)return e.BYTE;if(i===cy)return e.SHORT;if(i===Nl)return e.UNSIGNED_SHORT;if(i===tp)return e.INT;if(i===ns)return e.UNSIGNED_INT;if(i===Vi)return e.FLOAT;if(i===is)return e.HALF_FLOAT;if(i===hy)return e.ALPHA;if(i===dy)return e.RGB;if(i===ss)return e.RGBA;if(i===Rs)return e.DEPTH_COMPONENT;if(i===Os)return e.DEPTH_STENCIL;if(i===py)return e.RED;if(i===ip)return e.RED_INTEGER;if(i===rr)return e.RG;if(i===sp)return e.RG_INTEGER;if(i===ap)return e.RGBA_INTEGER;if(i===Nu||i===Du||i===Lu||i===Ou)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Nu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Du)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ou)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Nu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Du)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ou)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rp||i===op||i===lp||i===cp)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===op)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===up||i===fp||i===hp||i===dp||i===pp||i===Uu||i===mp)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===up||i===fp)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===hp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===dp)return a.COMPRESSED_R11_EAC;if(i===pp)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Uu)return a.COMPRESSED_RG11_EAC;if(i===mp)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gp||i===_p||i===yp||i===vp||i===xp||i===Sp||i===Mp||i===bp||i===Ep||i===Tp||i===Ap||i===wp||i===Rp||i===Cp)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_p)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ep)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ap)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cp)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Np||i===Dp||i===Lp)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Np)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Op||i===Up||i===Iu||i===Ip)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Op)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Up)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Iu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ip)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var IU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PU=`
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

}`,Gy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new mu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ds({vertexShader:IU,fragmentShader:PU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Te(new $a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vy=class extends Cs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,y=null,x=typeof XRWebGLBinding<"u",_=new Gy,h={},m=n.getContextAttributes(),v=null,S=null,T=[],b=[],g=new Ot,M=null,R=null,w=new Wn;w.viewport=new Pe;let N=new Wn;N.viewport=new Pe;let O=[w,N],D=new Qd,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=T[Y];return at===void 0&&(at=new Sl,T[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=T[Y];return at===void 0&&(at=new Sl,T[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=T[Y];return at===void 0&&(at=new Sl,T[Y]=at),at.getHandSpace()};function q(Y){let at=b.indexOf(Y.inputSource);if(at===-1)return;let _t=T[at];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||r),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<T.length;Y++){let at=b[Y];at!==null&&(b[Y]=null,T[Y].disconnect(at))}P=null,B=null,_.reset();for(let Y in h)delete h[Y];if(t.setRenderTarget(v),d=null,u=null,p=null,s=null,S=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,At=null,ft=null;m.depth&&(ft=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_t=m.stencil?Os:Rs,At=m.stencil?Kr:ns);let Ht={colorFormat:n.RGBA8,depthFormat:ft,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Mi(u.textureWidth,u.textureHeight,{format:ss,type:ri,depthTexture:new la(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Mi(d.framebufferWidth,d.framebufferHeight,{format:ss,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(Y){for(let at=0;at<Y.removed.length;at++){let _t=Y.removed[at],At=b.indexOf(_t);At>=0&&(b[At]=null,T[At].disconnect(_t))}for(let at=0;at<Y.added.length;at++){let _t=Y.added[at],At=b.indexOf(_t);if(At===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=b.length){b.push(_t),At=Ht;break}else if(b[Ht]===null){b[Ht]=_t,At=Ht;break}if(At===-1)break}let ft=T[At];ft&&ft.connect(_t)}}function X(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,_t=Y.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),D.near=N.near=w.near=at,D.far=N.far=w.far=_t,(P!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,B=D.far),D.layers.mask=Y.layers.mask|6,w.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let At=Y.parent,ft=D.cameras;X(D,At);for(let Ht=0;Ht<ft.length;Ht++)X(ft[Ht],At);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),k(Y,D,At)};function k(Y,at,_t){_t===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(Y){return h[Y]};let st=null;function rt(Y,at){if(f=at.getViewerPose(c||r),y=at,f!==null){let _t=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let At=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Dt=0;Dt<_t.length;Dt++){let re=_t[Dt],ve=null;if(d!==null)ve=d.getViewport(re);else{let Ke=p.getViewSubImage(u,re);ve=Ke.viewport,Dt===0&&(t.setRenderTargetTextures(S,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(S))}let Qt=O[Dt];Qt===void 0&&(Qt=new Wn,Qt.layers.enable(Dt),Qt.viewport=new Pe,O[Dt]=Qt),Qt.matrix.fromArray(re.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(re.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Dt===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Qt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Dt=p.getDepthInformation(_t[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(Dt,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Dt=0;Dt<_t.length;Dt++){let re=_t[Dt].camera;if(re){let ve=h[re];ve||(ve=new mu,h[re]=ve);let Qt=p.getCameraImage(re);ve.sourceTexture=Qt}}}}for(let _t=0;_t<T.length;_t++){let At=b[_t],ft=T[_t];At!==null&&ft!==void 0&&ft.update(At,at,c||r)}st&&st(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),y=null}let Et=new sA;Et.setAnimationLoop(rt),this.setAnimationLoop=function(Y){st=Y},this.dispose=function(){}}},BU=new Ve,pA=new qt;pA.set(-1,0,0,0,1,0,0,0,1);function zU(e,t){function n(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,by(e)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,m,v,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(_,h):h.isMeshLambertMaterial?(a(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(_,h),p(_,h)):h.isMeshPhongMaterial?(a(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(_,h),u(_,h),h.isMeshPhysicalMaterial&&d(_,h,S)):h.isMeshMatcapMaterial?(a(_,h),y(_,h)):h.isMeshDepthMaterial?a(_,h):h.isMeshDistanceMaterial?(a(_,h),x(_,h)):h.isMeshNormalMaterial?a(_,h):h.isLineBasicMaterial?(r(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,m,v):h.isSpriteMaterial?c(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,n(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===An&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,n(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===An&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,n(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,n(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);let m=t.get(h),v=m.envMap,S=m.envMapRotation;v&&(_.envMap.value=v,_.envMapRotation.value.setFromMatrix4(BU.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(pA),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,_.aoMapTransform))}function r(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,m,v){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*m,_.scale.value=v*.5,h.map&&(_.map.value=h.map,n(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function c(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function p(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function u(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function d(_,h,m){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===An&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,h){h.matcap&&(_.matcap.value=h.matcap)}function x(_,h){let m=t.get(h).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FU(e,t,n,i){let s={},a={};function r(m,v){let S=v.program;i.uniformBlockBinding(m,S,s[m.id])}function o(m,v){let S=s[m.id];S===void 0&&(y(m),S=l(m),s[m.id]=S,m.addEventListener("dispose",_));let T=v.program;i.updateUBOMapping(m,T);let b=t.render.frame;a[m.id]!==b&&(c(m),a[m.id]=b)}function l(m){let v=e.createBuffer(),S=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,S,T),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(m){let v=s[m.id],S=m.uniforms,T=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let b=0,g=S.length;b<g;b++){let M=S[b];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)f(M[R],b,R,T);else f(M,b,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,v,S,T){if(u(m,v,S,T)===!0){let b=m.__offset,g=m.value;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let w=g[R],N=x(w,!0);p(w,m.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,m.__data)}}function p(m,v,S){typeof m=="number"||typeof m=="boolean"?v[S]=m:m.isMatrix3?(v[S]=m.elements[0],v[S+1]=m.elements[1],v[S+2]=m.elements[2],v[S+3]=0,v[S+4]=m.elements[3],v[S+5]=m.elements[4],v[S+6]=m.elements[5],v[S+7]=0,v[S+8]=m.elements[6],v[S+9]=m.elements[7],v[S+10]=m.elements[8],v[S+11]=0):ArrayBuffer.isView(m)?v.set(m.subarray(0,v.length-S),S):m.toArray(v,S)}function u(m,v,S,T){let b=m.value,g=v+"_"+S;if(Array.isArray(b)){T[g]===void 0&&(T[g]=[]);let M=T[g],R=!1;for(let w=0;w<b.length;w++)d(b[w],M,w)===!0&&(R=!0);return R}return d(b,T,g)}function d(m,v,S){if(v[S]===void 0)return typeof m=="number"||typeof m=="boolean"?v[S]=m:ArrayBuffer.isView(m)?v[S]=m.slice():v[S]=m.clone(),!0;{let T=v[S];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return v[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function y(m){let v=m.uniforms,S=0,T=16;for(let g=0,M=v.length;g<M;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let w=0,N=R.length;w<N;w++){let O=R[w],D=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(v[g])||Array.isArray(O.value),B=S;for(let z=0,J=D.length;z<J;z++){let X=D[z],k=x(X,P),st=S%T,rt=st%k.boundary,Et=st+rt;S+=rt,Et!==0&&T-Et<k.storage&&(S+=T-Et),z===0&&(B=S),S+=k.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((S-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let b=S%T;return b>0&&(S+=T-b),m.__size=S,m.__cache={},this}function x(m,v){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",m),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(m){let v=m.target;v.removeEventListener("dispose",_),e.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var HU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Us=null;function GU(){return Us===null&&(Us=new Od(HU,16,16,rr,is),Us.name="DFG_LUT",Us.minFilter=qn,Us.magFilter=qn,Us.wrapS=As,Us.wrapT=As,Us.generateMipmaps=!1,Us.needsUpdate=!0),Us}var Gp=class{constructor(t={}){let{canvas:n=wT(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=r;let x=d,_=new Set([ap,sp,ip]),h=new Set([ri,ns,Nl,Kr,ep,np]),m=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,g=[],M=[],R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,O=null,D=null,P=null,B=null;this._outputColorSpace=Pn;let q=0,z=0,J=null,X=-1,k=null,st=new Pe,rt=new Pe,Et=null,Y=new Pt(0),at=0,_t=n.width,At=n.height,ft=1,Ht=null,Ae=null,Dt=new Pe(0,0,_t,At),re=new Pe(0,0,_t,At),ve=!1,Qt=new ja,Ke=new Ud,tt=!1,ot=!1,Mt=new Ve,Xt=new F,Yt=new Pe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function wn(){return J===null?ft:1}let I=i;function Qe(A,U){return n.getContext(A,U)}let xe,we,ct,qe,Ut,Gt,C,E,H,et,j,ut,dt,K,Q,ht,Tt,L,Z,nt,lt,yt,vt;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Kt,!1),n.addEventListener("webglcontextrestored",Nt,!1),n.addEventListener("webglcontextcreationerror",xt,!1),I===null){let U="webgl2";if(I=Qe(U,A),I===null)throw Qe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",Nt,!1),n.removeEventListener("webglcontextcreationerror",xt,!1),zt("WebGLRenderer: "+A.message),A}function Bt(){xe=new jL(I),xe.init(),lt=new UU(I,xe),we=new GL(I,xe,t,lt),ct=new LU(I,xe),we.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=I.createFramebuffer(),P=I.createFramebuffer(),B=I.createFramebuffer(),qe=new eO(I),Ut=new yU,Gt=new OU(I,xe,ct,Ut,we,lt,qe),C=new QL(w),E=new tN(I),yt=new FL(I,E),H=new $L(I,E,qe,yt),et=new iO(I,H,E,yt,qe),L=new nO(I,we,Gt),Q=new VL(Ut),j=new _U(w,C,xe,we,yt,Q),ut=new zU(w,Ut),dt=new xU,K=new AU(xe),Tt=new zL(w,C,ct,et,y,l),ht=new DU(w,et,we),vt=new FU(I,qe,we,ct),Z=new HL(I,xe,qe),nt=new tO(I,xe,qe),qe.programs=j.programs,w.capabilities=we,w.extensions=xe,w.properties=Ut,w.renderLists=dt,w.shadowMap=ht,w.state=ct,w.info=qe}x!==ri&&(R=new aO(x,n.width,n.height,o,s,a));let it=new Vy(w,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(A){A===void 0||A===ft||(ft=A,this.setSize(_t,At,!1))},this.getSize=function(A){return A.set(_t,At)},this.setSize=function(A,U,W=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,At=U,n.width=Math.floor(A*ft),n.height=Math.floor(U*ft),W===!0&&(n.style.width=A+"px",n.style.height=U+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(_t*ft,At*ft).floor()},this.setDrawingBufferSize=function(A,U,W){_t=A,At=U,ft=W,n.width=Math.floor(A*W),n.height=Math.floor(U*W),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===ri){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,U,W,G){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,U,W,G),ct.viewport(st.copy(Dt).multiplyScalar(wn()).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,U,W,G){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,U,W,G),ct.scissor(rt.copy(re).multiplyScalar(wn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){ct.setScissorTest(ve=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){Ae=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let G=0;if(A){let V=!1;if(J!==null){let pt=J.texture.format;V=_.has(pt)}if(V){let pt=J.texture.type,wt=h.has(pt),mt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Lt=mt.r,Vt=mt.g,oe=mt.b;wt?(m[0]=Lt,m[1]=Vt,m[2]=oe,m[3]=bt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Lt,v[1]=Vt,v[2]=oe,v[3]=bt,I.clearBufferiv(I.COLOR,0,v))}else G|=I.COLOR_BUFFER_BIT}U&&(G|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",Nt,!1),n.removeEventListener("webglcontextcreationerror",xt,!1),R!==null&&R.dispose(),Tt.dispose(),dt.dispose(),K.dispose(),Gt.dispose(),Ut.dispose(),C.dispose(),et.dispose(),H.dispose(),yt.dispose(),vt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Xy),it.removeEventListener("sessionend",Wy),or.stop()};function Kt(A){A.preventDefault(),vy("WebGLRenderer: Context Lost."),N=!0}function Nt(){vy("WebGLRenderer: Context Restored."),N=!1;let A=qe.autoReset,U=ht.enabled,W=ht.autoUpdate,G=ht.needsUpdate,V=ht.type;Bt(),qe.autoReset=A,ht.enabled=U,ht.autoUpdate=W,ht.needsUpdate=G,ht.type=V}function xt(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){let U=A.target;U.removeEventListener("dispose",jt),en(U)}function en(A){ki(A),Ut.remove(A)}function ki(A){let U=Ut.get(A).programs;U!==void 0&&(U.forEach(function(W){j.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,G,V,pt){U===null&&(U=ge);let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=RA(A,U,W,G,V);ct.setMaterial(G,wt);let bt=W.index,Lt=1;if(G.wireframe===!0){if(bt=H.getWireframeAttribute(W),bt===void 0)return;Lt=2}let Vt=W.drawRange,oe=W.attributes.position,Ct=Vt.start*Lt,ie=(Vt.start+Vt.count)*Lt;pt!==null&&(Ct=Math.max(Ct,pt.start*Lt),ie=Math.min(ie,(pt.start+pt.count)*Lt)),bt!==null?(Ct=Math.max(Ct,0),ie=Math.min(ie,bt.count)):oe!=null&&(Ct=Math.max(Ct,0),ie=Math.min(ie,oe.count));let Ye=ie-Ct;if(Ye<0||Ye===1/0)return;yt.setup(V,G,mt,W,bt);let De,Re=Z;if(bt!==null&&(De=E.get(bt),Re=nt,Re.setIndex(De)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*wn()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if(V.isLine){let Rn=G.linewidth;Rn===void 0&&(Rn=1),ct.setLineWidth(Rn*wn()),V.isLineSegments?Re.setMode(I.LINES):V.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else V.isPoints?Re.setMode(I.POINTS):V.isSprite&&Re.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Re.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Rn=V._multiDrawStarts,Rt=V._multiDrawCounts,zn=V._multiDrawCount,de=bt?E.get(bt).bytesPerElement:1,lr=Ut.get(G).currentProgram.getUniforms();for(let Cn=0;Cn<zn;Cn++)lr.setValue(I,"_gl_DrawID",Cn),Re.render(Rn[Cn]/de,Rt[Cn])}else if(V.isInstancedMesh)Re.renderInstances(Ct,Ye,V.count);else if(W.isInstancedBufferGeometry){let Rn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,Rn);Re.renderInstances(Ct,Ye,Rt)}else Re.render(Ct,Ye)};function ky(A,U,W,G){O!==null&&A.isNodeMaterial&&O.setObject(G,A),tt===!0&&Q.setState(A,W,!1),A.transparent===!0&&A.side===Jn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Pl(A,U,G),A.side=sr,A.needsUpdate=!0,Pl(A,U,G),A.side=Jn):Pl(A,U,G)}this.compile=function(A,U,W=null){W===null&&(W=A),O!==null&&O.renderStart(A,U,W),b=K.get(W),b.init(U),M.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ot=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,ot),tt===!0&&Q.setGlobalState(this.clippingPlanes,U),O!==null&&ht.render(b.state.shadowsArray,W,U);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){let mt=pt[wt];ky(mt,W,U,V),G.add(mt)}else ky(pt,W,U,V),G.add(pt)}),b=M.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(A,U,W=null){let G=this.compile(A,U,W);return new Promise(V=>{function pt(){if(G.forEach(function(wt){let bt=Ut.get(wt).currentProgram;(bt===void 0||bt.isReady())&&G.delete(wt)}),G.size===0){V(A);return}setTimeout(pt,10)}xe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Xp=null;function AA(A){Xp&&Xp(A)}function Xy(){or.stop()}function Wy(){or.start()}let or=new sA;or.setAnimationLoop(AA),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(A){Xp=A,it.setAnimationLoop(A),A===null?or.stop():or.start()},it.addEventListener("sessionstart",Xy),it.addEventListener("sessionend",Wy),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,U);let W=it.enabled===!0&&it.isPresenting===!0,G=R!==null&&(J===null||W)&&R.begin(w,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,U,J),b=K.get(A,M.length),b.init(U),b.state.textureUnits=Gt.getTextureUnits(),M.push(b),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ke.setFromArrayCamera(U):Qt.setFromProjectionMatrix(Mt,Fi,U.reversedDepth),ot=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,ot),T=dt.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let wt=w.xr.getDepthSensingMesh();wt!==null&&Wp(wt,U,-1/0,w.sortObjects)}Wp(A,U,0,w.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(Ht,Ae),dn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,dn&&Tt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Q.beginShadows();let V=b.state.shadowsArray;if(ht.render(V,A,U),tt===!0&&Q.endShadows(),(G&&R.hasRenderPass())===!1){let wt=T.opaque,mt=T.transmissive;if(b.setupLights(),U.isArrayCamera){let bt=U.cameras;if(mt.length>0)for(let Lt=0,Vt=bt.length;Lt<Vt;Lt++){let oe=bt[Lt];Yy(wt,mt,A,oe)}dn&&Tt.render(A);for(let Lt=0,Vt=bt.length;Lt<Vt;Lt++){let oe=bt[Lt];qy(T,A,oe,oe.viewport)}}else mt.length>0&&Yy(wt,mt,A,U),dn&&Tt.render(A),qy(T,A,U)}J!==null&&z===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),G&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,U),yt.resetDefaultState(),X=-1,k=null,M.pop(),M.length>0?(b=M[M.length-1],Gt.setTextureUnits(b.state.textureUnits),tt===!0&&Q.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,O!==null&&O.renderEnd()};function Wp(A,U,W,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let wt=U.isArrayCamera?Ke:Qt;if(!A.frustumCulled||A.intersectsFrustum(wt)){G&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let mt=et.update(A),bt=A.material;bt.visible&&T.push(A,mt,bt,W,Yt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let wt=U.isArrayCamera?Ke:Qt;if(!A.frustumCulled||A.intersectsFrustum(wt)){let mt=et.update(A),bt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Yt.copy(mt.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(bt)){let Lt=mt.groups;for(let Vt=0,oe=Lt.length;Vt<oe;Vt++){let Ct=Lt[Vt],ie=bt[Ct.materialIndex];ie&&ie.visible&&T.push(A,mt,ie,W,Yt.z,Ct,U)}}else bt.visible&&T.push(A,mt,bt,W,Yt.z,null,U)}}}let pt=A.children;for(let wt=0,mt=pt.length;wt<mt;wt++)Wp(pt[wt],U,W,G)}function qy(A,U,W,G){let{opaque:V,transmissive:pt,transparent:wt}=A;b.setupLightsView(W),tt===!0&&Q.setGlobalState(w.clippingPlanes,W),G&&ct.viewport(st.copy(G)),V.length>0&&Hu(V,U,W),pt.length>0&&Hu(pt,U,W),wt.length>0&&Hu(wt,U,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Yy(A,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ct=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Mi(1,1,{generateMipmaps:!0,type:Ct?is:ri,minFilter:Jr,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let pt=b.state.transmissionRenderTarget[G.id],wt=G.viewport||st;pt.setSize(wt.z*w.transmissionResolutionScale,wt.w*w.transmissionResolutionScale);let mt=w.getRenderTarget(),bt=w.getActiveCubeFace(),Lt=w.getActiveMipmapLevel();w.setRenderTarget(pt),w.getClearColor(Y),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),dn&&Tt.render(W);let Vt=w.toneMapping;w.toneMapping=Ls;let oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),tt===!0&&Q.setGlobalState(w.clippingPlanes,G),Hu(A,W,G),Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ie=0,Ye=U.length;ie<Ye;ie++){let De=U[ie],{object:Re,geometry:Rn,material:Rt,group:zn}=De;if(Rt.side===Jn&&Re.layers.test(G.layers)){let de=Rt.side;Rt.side=An,Rt.needsUpdate=!0,Zy(Re,W,G,Rn,Rt,zn),Rt.side=de,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt))}w.setRenderTarget(mt,bt,Lt),w.setClearColor(Y,at),oe!==void 0&&(G.viewport=oe),w.toneMapping=Vt}function Hu(A,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,pt=A.length;V<pt;V++){let wt=A[V],{object:mt,geometry:bt,group:Lt}=wt,Vt=wt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),mt.layers.test(W.layers)&&Zy(mt,U,W,bt,Vt,Lt)}}function Zy(A,U,W,G,V,pt){O!==null&&V.isNodeMaterial&&O.setObject(A,V),A.onBeforeRender(w,U,W,G,V,pt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(w,U,W,G,A,pt),V.transparent===!0&&V.side===Jn&&V.forceSinglePass===!1?(V.side=An,V.needsUpdate=!0,w.renderBufferDirect(W,U,G,V,A,pt),V.side=sr,V.needsUpdate=!0,w.renderBufferDirect(W,U,G,V,A,pt),V.side=Jn):w.renderBufferDirect(W,U,G,V,A,pt),A.onAfterRender(w,U,W,G,V,pt)}function Jy(A){let U=0;for(let W of A)W.texture!==null&&U++;return U}function Pl(A,U,W){U.isScene!==!0&&(U=ge);let G=Ut.get(A),V=b.state.lights,pt=b.state.shadowsArray,wt=V.state.version,mt=j.getParameters(A,V.state,pt,U,W,b.state.lightProbeGridArray),bt=j.getProgramCacheKey(mt),Lt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=C.get(A.envMap||G.environment,Vt),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Lt===void 0&&(A.addEventListener("dispose",jt),Lt=new Map,G.programs=Lt,G.programVariants=new Map);let oe=Lt.get(bt);if(oe!==void 0){if(G.currentProgram===oe&&G.lightsStateVersion===wt)return Qy(A,mt),oe}else mt.uniforms=j.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,W,mt),A.onBeforeCompile(mt,w),oe=j.acquireProgram(mt,bt),Lt.set(bt,oe),G.uniforms=mt.uniforms;let Ct=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),Qy(A,mt),G.needsLights=NA(A),G.lightsStateVersion=wt,G.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Jy(b.state.lightProbeGridArray),G.currentProgram=oe,G.uniformsList=null,oe}function wA(A,U,W,G,V){let pt=Ut.get(A),wt=pt.currentProgram.id+","+G+","+V,mt=pt.programVariants.get(wt);return mt===void 0?(mt=Pl(A,U,W),pt.programVariants.set(wt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=V),mt}function Ky(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ll.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Qy(A,U){let W=Ut.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function RA(A,U,W,G,V){U.isScene!==!0&&(U=ge),Gt.resetTextureUnits();let pt=U.fog,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,mt=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Lt=C.get(G.envMap||wt,bt),Vt=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,oe=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,Ye=!!W.morphAttributes.color,De=Ls;G.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(De=w.toneMapping);let Re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Rn=Re!==void 0?Re.length:0,Rt=Ut.get(G),zn=b.state.lights;if(tt===!0&&(ot===!0||A!==k)){let Be=A===k&&G.id===X;Q.setState(G,A,Be)}let de=!1,lr=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==zn.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Lt||G.fog===!0&&Rt.fog!==pt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Q.numPlanes||Rt.numIntersection!==Q.numIntersection)||Rt.vertexAlphas!==Vt||Rt.vertexTangents!==oe||Rt.morphTargets!==Ct||Rt.morphNormals!==ie||Rt.morphColors!==Ye||Rt.morphTargetsCount!==Rn||Rt.numLightProbeGrids!==Jy(b.state.lightProbeGridArray)?de=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==De)&&(lr=!0):(de=!0,Rt.__version=G.version);let Cn=Rt.currentProgram;(de===!0||lr===!0)&&(Cn=lr===!0?wA(G,U,V,mt,De):Pl(G,U,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Cn,Rt));let Gu=!1,ha=!1,cr=!1,ue=Cn.getUniforms(),pn=Rt.uniforms;if(ct.useProgram(Cn.program)&&(Gu=!0,ha=!0,cr=!0),G.id!==X&&(X=G.id,ha=!0),Gu||k!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(I,"projectionMatrix",A.projectionMatrix),ue.setValue(I,"viewMatrix",A.matrixWorldInverse);let on=ue.map.cameraPosition;on!==void 0&&on.setValue(I,Xt.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,ha=!0,cr=!0)}if(Rt.needsLights&&(zn.state.sunShadowMap.length>0&&ue.setValue(I,"sunShadowMap",zn.state.sunShadowMap,Gt),zn.state.directionalShadowMap.length>0&&ue.setValue(I,"directionalShadowMap",zn.state.directionalShadowMap,Gt),zn.state.spotShadowMap.length>0&&ue.setValue(I,"spotShadowMap",zn.state.spotShadowMap,Gt),zn.state.pointShadowMap.length>0&&ue.setValue(I,"pointShadowMap",zn.state.pointShadowMap,Gt)),V.isSkinnedMesh){ue.setOptional(I,V,"bindMatrix"),ue.setOptional(I,V,"bindMatrixInverse");let Be=V.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ue.setValue(I,"boneTexture",Be.boneTexture,Gt))}V.isBatchedMesh&&(ue.setOptional(I,V,"batchingTexture"),ue.setValue(I,"batchingTexture",V._matricesTexture,Gt),ue.setOptional(I,V,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",V._indirectTexture,Gt),ue.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",V._colorsTexture,Gt));let Xi=W.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&L.update(V,W,Cn),(ha||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ue.setValue(I,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=GU()),ha){if(ue.setValue(I,"toneMappingExposure",w.toneMappingExposure),Rt.needsLights&&CA(pn,cr),pt&&G.fog===!0&&ut.refreshFogUniforms(pn,pt),ut.refreshMaterialUniforms(pn,G,ft,At,b.state.transmissionRenderTarget[A.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Be=S,on=0;for(let as of b.state.lightProbeGridArray)as.texture!==null&&(Be.textures[on]=as.texture,Be.min[on]=as.boundingBox.min,Be.max[on]=as.boundingBox.max,Be.resolution[on]=as.resolution,Be.intensity[on]=as.intensity,on++);for(let as in Be)Be[as].length=on;pn.probesSH.value=Be.textures,pn.probesMin.value=Be.min,pn.probesMax.value=Be.max,pn.probesResolution.value=Be.resolution,pn.probesIntensity.value=Be.intensity}Ll.upload(I,Ky(Rt),pn,Gt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ll.upload(I,Ky(Rt),pn,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(I,"center",V.center),ue.setValue(I,"modelViewMatrix",V.modelViewMatrix),ue.setValue(I,"normalMatrix",V.normalMatrix),ue.setValue(I,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Be=G.uniformsGroups;for(let on=0,as=Be.length;on<as;on++){let $y=Be[on];vt.update($y,Cn),vt.bind($y,Cn)}}return Cn}function CA(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function NA(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,U,W){let G=Ut.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ut.get(A.texture).__webglTexture=U,Ut.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let W=Ut.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,W=0){J=A,q=U,z=W;let G=null,V=!1,pt=!1;if(A){let mt=Ut.get(A);if(mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(I.FRAMEBUFFER,mt.__webglFramebuffer),st.copy(A.viewport),rt.copy(A.scissor),Et=A.scissorTest,ct.viewport(st),ct.scissor(rt),ct.setScissorTest(Et),X=-1;return}else if(mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Gt.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(mt.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let bt=A.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Lt=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?G=Lt[U][W]:G=Lt[U],V=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?G=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Lt)?G=Lt[W]:G=Lt,st.copy(A.viewport),rt.copy(A.scissor),Et=A.scissorTest}else st.copy(Dt).multiplyScalar(ft).round(),rt.copy(re).multiplyScalar(ft).round(),Et=ve;if(W!==0&&(G=D),ct.bindFramebuffer(I.FRAMEBUFFER,G)&&ct.drawBuffers(A,G),ct.viewport(st),ct.scissor(rt),ct.setScissorTest(Et),V){let mt=Ut.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,W)}else if(pt){let mt=U;for(let bt=0;bt<A.textures.length;bt++){let Lt=Ut.get(A.textures[bt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+bt,Lt.__webglTexture,W,mt)}}else if(A!==null&&W!==0){let mt=Ut.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,W)}X=-1};function jy(A){let U=Ut.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=we.textureFormatReadable(A.format),U.__typeReadable=we.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,W,G,V,pt,wt,mt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Lt=ct.getBoundFramebuffer(I.READ_FRAMEBUFFER);ct.bindFramebuffer(I.READ_FRAMEBUFFER,bt);try{let Vt=A.textures[mt],oe=Vt.format,Ct=Vt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let ie=jy(Vt);if(ie.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&W>=0&&W<=A.height-V&&I.readPixels(U,W,G,V,lt.convert(oe),lt.convert(Ct),pt)}finally{ct.bindFramebuffer(I.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,G,V,pt,wt,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(U>=0&&U<=A.width-G&&W>=0&&W<=A.height-V){let Lt=ct.getBoundFramebuffer(I.READ_FRAMEBUFFER);ct.bindFramebuffer(I.READ_FRAMEBUFFER,bt);let Vt=A.textures[mt],oe=Vt.format,Ct=Vt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let ie=jy(Vt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,pt.byteLength,I.STREAM_READ),I.readPixels(U,W,G,V,lt.convert(oe),lt.convert(Ct),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(I.READ_FRAMEBUFFER,Lt);let De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await CT(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ye),I.deleteSync(De),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){let G=Math.pow(2,-W),V=Math.floor(A.image.width*G),pt=Math.floor(A.image.height*G),wt=U!==null?U.x:0,mt=U!==null?U.y:0;Gt.setTexture2D(A,0),ct.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,wt,mt,V,pt),ct.unbindTexture()},this.copyTextureToTexture=function(A,U,W=null,G=null,V=0,pt=0){let wt,mt,bt,Lt,Vt,oe,Ct,ie,Ye,De=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(W!==null)wt=W.max.x-W.min.x,mt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Vt=W.min.y,oe=W.isBox3?W.min.z:0;else{let ue=Math.pow(2,-V);wt=Math.floor(A.width*ue),mt=Math.floor(A.height*ue),A.isDataArrayTexture?bt=De.depth:A.isData3DTexture?bt=Math.floor(De.depth*ue):bt=1,Lt=0,Vt=0,oe=0}G!==null?(Ct=G.x,ie=G.y,Ye=G.z):(Ct=0,ie=0,Ye=0);let Re=lt.convert(U.format),Rn=lt.convert(U.type),Rt;U.isData3DTexture?(Gt.setTexture3D(U,0),Rt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Rt=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Rt=I.TEXTURE_2D),ct.activeTexture(I.TEXTURE0),ct.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let zn=ct.getParameter(I.UNPACK_ROW_LENGTH),de=ct.getParameter(I.UNPACK_IMAGE_HEIGHT),lr=ct.getParameter(I.UNPACK_SKIP_PIXELS),Cn=ct.getParameter(I.UNPACK_SKIP_ROWS),Gu=ct.getParameter(I.UNPACK_SKIP_IMAGES);ct.pixelStorei(I.UNPACK_ROW_LENGTH,De.width),ct.pixelStorei(I.UNPACK_IMAGE_HEIGHT,De.height),ct.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),ct.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),ct.pixelStorei(I.UNPACK_SKIP_IMAGES,oe);let ha=A.isDataArrayTexture||A.isData3DTexture,cr=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ue=Ut.get(A),pn=Ut.get(U),Xi=Ut.get(ue.__renderTarget),Be=Ut.get(pn.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,Xi.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let on=0;on<bt;on++)ha&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,V,oe+on),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,pt,Ye+on)),I.blitFramebuffer(Lt,Vt,Lt+wt,Vt+mt,Ct,ie,Ct+wt,ie+mt,I.DEPTH_BUFFER_BIT,I.NEAREST);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ut.has(A)){let ue=Ut.get(A),pn=Ut.get(U);ct.bindFramebuffer(I.READ_FRAMEBUFFER,P),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,B);for(let Xi=0;Xi<bt;Xi++)ha?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.__webglTexture,V,oe+Xi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,V),cr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,pt,Ye+Xi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,pt),V!==0?I.blitFramebuffer(Lt,Vt,Lt+wt,Vt+mt,Ct,ie,Ct+wt,ie+mt,I.COLOR_BUFFER_BIT,I.NEAREST):cr?I.copyTexSubImage3D(Rt,pt,Ct,ie,Ye+Xi,Lt,Vt,wt,mt):I.copyTexSubImage2D(Rt,pt,Ct,ie,Lt,Vt,wt,mt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cr?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Rt,pt,Ct,ie,Ye,wt,mt,bt,Re,Rn,De.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Rt,pt,Ct,ie,Ye,De.width,De.height,bt,Re,De.data):I.texSubImage3D(Rt,pt,Ct,ie,Ye,wt,mt,bt,Re,Rn,De):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pt,Ct,ie,wt,mt,Re,Rn,De.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pt,Ct,ie,De.width,De.height,Re,De.data):I.texSubImage2D(I.TEXTURE_2D,pt,Ct,ie,wt,mt,Re,Rn,De);ct.pixelStorei(I.UNPACK_ROW_LENGTH,zn),ct.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de),ct.pixelStorei(I.UNPACK_SKIP_PIXELS,lr),ct.pixelStorei(I.UNPACK_SKIP_ROWS,Cn),ct.pixelStorei(I.UNPACK_SKIP_IMAGES,Gu),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(Rt),ct.unbindTexture()},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){q=0,z=0,J=null,ct.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};var mA=(e,t,n)=>Math.max(t,Math.min(n,e));function kU(){let e=new Ml,t=new $a(1,1),n=new Te(new Al(20,48,24),new Gi({color:new Pt("#c5ceda"),side:An}));e.add(n);let i=new Te(t,new Gi({color:new Pt("#7d8794"),side:Jn}));i.scale.set(60,60,1),i.rotation.x=-Math.PI/2,i.position.y=-6,e.add(i);let s=(p,u,d,y,x,_)=>{let h=new Te(t,new Gi({color:p,side:Jn}));h.scale.set(u,d,1),h.position.set(y,x,_),h.lookAt(0,x,0),e.add(h)},a=new Pt(6.2,6.4,7),r=new Pt(1.5,2.3,3.4),o=new Pt(.55,2.3,1.65),l=new Pt("#040507");s(a,1.7,14,-7.5,1,3.5),s(a,1.2,14,7.8,1,2.5),s(a.clone().multiplyScalar(.85),.8,14,3.2,1,-8.5),s(a.clone().multiplyScalar(.75),.8,14,-3.6,1,-8.5),s(a.clone().multiplyScalar(.55),5,7,0,1,10),s(l,4.6,16,-9.5,0,-1.5),s(l,4.6,16,9.5,0,-1),s(l,3,16,-5,0,9),s(l,3,16,5.5,0,9),s(r,.4,12,-6.2,0,-6.2),s(o,.35,12,6.4,0,-5.8);let c=new Te(new tr(4.2,.38,16,96),new Gi({color:a}));c.rotation.x=Math.PI/2,c.position.y=9,e.add(c);let f=new Te(t,new Gi({color:a.clone().multiplyScalar(.45),side:Jn}));return f.scale.set(3.4,3.4,1),f.rotation.x=Math.PI/2,f.position.y=9.5,e.add(f),e}function gA(e,t,n){let s=Math.max(512,Math.round(2048/Math.max(.4,t)));e.width=2048,e.height=s;let a=e.getContext("2d");if(!a)return;a.fillStyle="#F3F4F7",a.fillRect(0,0,2048,s),a.strokeStyle="rgba(17, 18, 21, 0.045)",a.lineWidth=1.5,a.beginPath(),a.moveTo(2048*.5,0),a.lineTo(2048*.5,s),a.moveTo(0,s*.5),a.lineTo(2048,s*.5),a.stroke(),a.fillStyle="#111215",a.textAlign="center",a.textBaseline="middle";let r=Math.round(s*.38),o=()=>"800 "+r+'px "Bricolage Grotesque", system-ui, -apple-system, sans-serif';a.font=o();let l=2048*.92,c=a.measureText(n).width;c>l&&(r=Math.floor(r*l/c),a.font=o()),a.fillText(n,2048/2,s*.48)}function XU(e){let t=new Si,n=new ca({color:16777215,metalness:1,roughness:.018,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:2.8}),i=new ca({color:15659767,metalness:1,roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.4}),s=new ca({color:16777215,metalness:0,roughness:.018,transmission:.97,thickness:1.45,ior:1.54,dispersion:2.5,clearcoat:1,clearcoatRoughness:.01,specularIntensity:1.6,attenuationColor:new Pt("#eef7ff"),attenuationDistance:5.5,envMapIntensity:2.6}),a=new ca({color:16777215,metalness:0,roughness:.04,transmission:.94,thickness:1.2,ior:1.5,dispersion:2,clearcoat:1,clearcoatRoughness:.015,specularIntensity:1.5,attenuationColor:new Pt("#dceeff"),attenuationDistance:4,envMapIntensity:2.4}),r=new ca({color:e?13761253:16708551,metalness:.08,roughness:.04,transmission:.88,thickness:1.1,ior:1.56,clearcoat:1,clearcoatRoughness:.02,attenuationColor:new Pt(e?"#10b981":"#f59e0b"),attenuationDistance:1.25,envMapIntensity:2.5}),o=new vu(.92,1),l=new Te(o,s);l.scale.set(.96,1.18,.96),t.add(l);let c=new Si,f=16,p=new gu(.065,.82,8,16);for(let b=0;b<f;b++){let g=b/f*Math.PI*1.15-Math.PI*.575,M=new Te(p,a),R=.96;M.position.set(Math.sin(g)*R,.02,Math.cos(g)*R),M.rotation.y=g,M.rotation.z=Math.sin(g)*.12,c.add(M)}c.rotation.y=.55,t.add(c);let u=new Te(new Su(.42,0),r);u.scale.set(.9,1.35,.9),t.add(u);let d=new Te(new Tl(.05,.08,2.35,32),n);t.add(d);let y=new Te(new _u(.18,.36,32),n);y.position.y=1.32,t.add(y);let x=new Te(new xu([new Ot(.01,-1.55),new Ot(.58,-1.55),new Ot(.62,-1.46),new Ot(.42,-1.32),new Ot(.14,-1.12)],48),n);t.add(x);let _=new Te(new tr(1.52,.024,24,140),n);_.rotation.set(.42,.3,.18),t.add(_);let h=new Te(new tr(1.76,.016,20,140),i);h.rotation.set(-.62,.5,-.35),t.add(h);let m=new Te(new tr(1.26,.012,16,120),a);m.rotation.set(1.18,-.25,.4),t.add(m);let v=new Si,S=new Al(1,32,24);return[[-1.65,1.15,.35,.19,!1],[1.72,.72,-.25,.15,!0],[-1.42,-.82,.55,.14,!0],[1.48,-.95,.45,.17,!1],[.25,1.62,-.45,.11,!0],[-.75,1.38,-.5,.09,!1],[1.92,-.15,.2,.1,!0]].forEach(([b,g,M,R,w])=>{let N=new Te(S,w?n:s);N.position.set(b,g,M),N.scale.set(R,R*(w?1:1.24),R),N.userData.baseY=g,N.userData.phase=b*1.7+g,v.add(N)}),t.add(v),{root:t,ringA:_,ringB:h,ringC:m,droplets:v,heart:u}}function _A(e,t){let n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i;try{i=new Gp({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{e.classList.add("np-webgl-fallback");return}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.toneMapping=wu,i.toneMappingExposure=1.14,i.outputColorSpace=Pn,i.domElement.className="np-gl",e.insertBefore(i.domElement,e.firstChild);let s=new Ml;s.background=new Pt("#F3F4F7");let a=new Ol(i);s.environment=a.fromScene(kU(),.015).texture,a.dispose(),s.environmentIntensity=1.15;let r=new Wn(28,1,.1,100);r.position.set(0,.08,8.6);let o=new qr(16777215,1.45);o.position.set(-3,4,5),s.add(o);let l=new qr(14479103,3);l.position.set(4,2,-4),s.add(l);let c=new qr(9684477,1.8);c.position.set(-4,-2,-3),s.add(c);let f=document.createElement("canvas"),p=new du(f);p.colorSpace=Pn,p.anisotropy=4;let u=new Te(new $a(1,1),new Gi({map:p,toneMapped:!1}));s.add(u);let d=new Si,y=new Si;d.add(y),s.add(d);let{root:x,ringA:_,ringB:h,ringC:m,droplets:v,heart:S}=XU(t>=80);y.add(x);let T=new Gi({color:9684477,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:Jn}),b=new Te(new Mu(.97,1,96),T);s.add(b);let g=1,M=.32,R=0,w=.06,N=0,O=0,D=0,P=!0,B=null,q=()=>{let k=Math.max(1,e.clientWidth),st=Math.max(1,e.clientHeight);i.setSize(k,st,!1),r.aspect=k/st,r.updateProjectionMatrix();let rt=k<640?1.18:1;r.position.z=8.4*rt;let Et=-3.4,at=2*(r.position.z-Et)*Math.tan(My.degToRad(r.fov/2)),_t=at*r.aspect;u.position.set(0,0,Et),u.scale.set(_t*1.04,at*1.04,1),gA(f,r.aspect,"NIGHTPROOF"),p.needsUpdate=!0};e.addEventListener("pointerdown",k=>{k.target?.closest("a,button")||(B={id:k.pointerId,x:k.clientX,y:k.clientY,moved:!1},e.setPointerCapture?.(k.pointerId),e.dataset.dragging="true")}),e.addEventListener("pointermove",k=>{let st=e.getBoundingClientRect();if(O=((k.clientX-st.left)/Math.max(1,st.width)-.5)*2,D=((k.clientY-st.top)/Math.max(1,st.height)-.5)*2,!B||B.id!==k.pointerId)return;let rt=k.clientX-B.x,Et=k.clientY-B.y;Math.hypot(rt,Et)>3&&(B.moved=!0),R=rt*.0085,N=Et*.0065,M+=R,w=mA(w+N,-.78,.78),B.x=k.clientX,B.y=k.clientY});let z=k=>{!B||B.id!==k.pointerId||(B.moved||(g=0,R+=.045),B=null,e.dataset.dragging="false")};e.addEventListener("pointerup",z),e.addEventListener("pointercancel",z),new IntersectionObserver(([k])=>{P=k.isIntersecting},{rootMargin:"120px"}).observe(e),new ResizeObserver(q).observe(e),q(),document.fonts?.ready.then(()=>{gA(f,r.aspect,"NIGHTPROOF"),p.needsUpdate=!0}),e.classList.add("ready");let J=performance.now(),X=k=>{let st=Math.min(.05,(k-J)/1e3);if(J=k,P){let rt=k/1e3;if(B||(n||(M+=.24*st),M+=R,w=mA(w+N,-.78,.78),R*=.94,N*=.92),y.rotation.y=M+O*(n?0:.14),y.rotation.x=w+D*(n?0:.1),d.position.y=n?0:Math.sin(rt*1.15)*.08,n||(_.rotation.z=.18+rt*.22,h.rotation.y=.5-rt*.18,m.rotation.x=1.18+rt*.14,S.rotation.y=-rt*.65,v.children.forEach(Et=>{Et.position.y=Et.userData.baseY+Math.sin(rt*1.4+Et.userData.phase)*.07})),g<1){g=Math.min(1,g+st*1.7);let Et=1-Math.pow(1-g,3);b.scale.setScalar(.6+Et*3.4),T.opacity=(1-g)*.65}else T.opacity=0;i.render(s,r)}requestAnimationFrame(X)};requestAnimationFrame(X)}var xA=(e,t,n)=>Math.max(t,Math.min(n,e)),yA="NIGHTPROOF0123456789ABCDEF#/";function vA(e){if(e._sc)return;e._sc=!0;let t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;n.nextNode();)t.push([n.currentNode,n.currentNode.nodeValue||""]);let i=performance.now(),s=420,a=r=>{let o=Math.min(1,(r-i)/s);for(let[l,c]of t){let f=Math.floor(c.length*o);l.nodeValue=c.slice(0,f)+c.slice(f).replace(/[^\s]/g,()=>yA[Math.trunc(Math.random()*yA.length)])}if(o<1)requestAnimationFrame(a);else{for(let[l,c]of t)l.nodeValue=c;e._sc=!1}};requestAnimationFrame(a)}function WU(e,t){let n=[[0,[243,244,247]],[.35,[220,238,255]],[.6,[147,197,253]],[.82,[79,127,184]],[1,[9,10,13]]],i=g=>{for(let M=1;M<n.length;M++)if(g<=n[M][0]){let[R,w]=n[M-1],[N,O]=n[M],D=(g-R)/(N-R);return"rgb("+w.map((P,B)=>Math.round(P+(O[B]-P)*D)).join(",")+")"}return"rgb(9,10,13)"},s=0,a=0,r=11,o=0,l=0,c=new Float32Array(0),f=new Float32Array(0),p=new Float32Array(0),u=new Float32Array(0),d=[],y=-1e4,x=-1e4,_=0,h=0,m=0,v=!0,S=()=>{let g=Math.min(2,window.devicePixelRatio||1);s=Math.max(1,e.clientWidth),a=Math.max(1,e.clientHeight),e.width=s*g,e.height=a*g;let M=e.getContext("2d");M&&M.setTransform(g,0,0,g,0,0),r=s<640?9:11,o=Math.ceil(s/r),l=Math.ceil(a/r);let R=o*l;c=new Float32Array(R),f=new Float32Array(R),p=new Float32Array(R),u=new Float32Array(R),d=Array.from({length:l},(w,N)=>i((N*r+r/2)/a))};window.addEventListener("pointermove",g=>{if(g.pointerType==="touch")return;let M=e.getBoundingClientRect(),R=g.clientX-M.left,w=g.clientY-M.top,N=performance.now(),O=Math.max(8,N-m);m&&y>-1e3&&(_=.5*_+(R-y)/O*8,h=.5*h+(w-x)/O*8),y=R,x=w,m=N},{passive:!0});let T=performance.now(),b=g=>{if(v){let M=e.getContext("2d");if(M){M.clearRect(0,0,s,a);let R=(g-T)/1e3;_*=.9,h*=.9;for(let w=0;w<l;w++){let N=w*r+r/2,O=N/a;M.fillStyle=d[w],M.beginPath();for(let D=0;D<o;D++){let P=w*o+D,B=D*r+r/2;if(!t){let k=B+c[P]-y,st=N+f[P]-x,rt=k*k+st*st;if(rt<12100){let Et=Math.sqrt(rt)||1,Y=Math.pow(1-Et/110,2);p[P]+=k/Et*Y*2.5+_*Y*.3,u[P]+=st/Et*Y*1.1+h*Y*.14}p[P]+=-.07*c[P],u[P]+=-.07*f[P],p[P]*=.86,u[P]*=.86,c[P]+=p[P],f[P]+=u[P]}let q=xA(1.15*O+.055*Math.sin(.012*B+.6*R)+.045*Math.sin(.004*B-.3*R)-.08,0,1),z=r/2*Math.pow(q,1.4)*.98;if(z<.35)continue;let J=B+c[P],X=N+f[P];M.moveTo(J+z,X),M.arc(J,X,z,0,6.2832)}M.fill()}}}t||requestAnimationFrame(b)};new IntersectionObserver(([g])=>{v=g.isIntersecting}).observe(e),S(),window.addEventListener("resize",()=>{S(),t&&b(performance.now())}),requestAnimationFrame(b)}function qU(e,t,n){if(n)return;for(let s of["np-burst","np-burst b2"]){let a=document.createElement("span");a.className=s,a.style.left=e+"px",a.style.top=t+"px",document.body.appendChild(a),window.setTimeout(()=>a.remove(),820)}let i=8;for(let s=0;s<i;s++){let a=document.createElement("span");a.className="np-spark",a.style.left=e+"px",a.style.top=t+"px",a.style.setProperty("--r",Math.round(360/i*s+(Math.random()*16-8))+"deg"),document.body.appendChild(a),window.setTimeout(()=>a.remove(),620)}}function SA(){let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=window.matchMedia("(hover: hover) and (pointer: fine)").matches,n={x:window.innerWidth*.5,y:window.innerHeight*.38};if(t&&!e){document.documentElement.classList.add("np-cursor-on");let g=document.createElement("div");g.className="np-dot";let M=document.createElement("div");M.className="np-ring",M.innerHTML='<b></b><span class="fr"><i></i><i></i><i></i><i></i></span>';let R=document.createElement("div");R.className="np-clabel",document.body.append(g,M,R);let w=n.x,N=n.y,O=()=>{w+=(n.x-w)*.22,N+=(n.y-N)*.22,g.style.transform="translate3d("+n.x+"px,"+n.y+"px,0)",M.style.transform="translate3d("+w.toFixed(1)+"px,"+N.toFixed(1)+"px,0)",R.style.transform="translate3d("+w.toFixed(1)+"px,"+N.toFixed(1)+"px,0)",requestAnimationFrame(O)};requestAnimationFrame(O),window.addEventListener("pointermove",D=>{if(D.pointerType==="touch")return;n.x=D.clientX,n.y=D.clientY;let P=document.elementFromPoint(D.clientX,D.clientY),B=P?.closest("[data-cursor-label]"),q=P?.closest(".np-stage"),z=P?.closest("a,button,summary,[data-hot]");M.dataset.hot=z?"true":"false",M.dataset.stage=q&&!z?"true":"false",M.dataset.drag=q?.dataset.dragging==="true"?"true":"false";let J=B?.dataset.cursorLabel||(q&&!z?"DRAG TO ORBIT · 360°":"");J?(R.textContent=J,R.dataset.on="true"):R.dataset.on="false"},{passive:!0}),window.addEventListener("pointerdown",D=>{D.pointerType!=="touch"&&(M.dataset.down="true",qU(D.clientX,D.clientY,e))}),window.addEventListener("pointerup",()=>{M.dataset.down="false"}),document.addEventListener("pointerleave",()=>{M.dataset.hide="true",R.dataset.on="false"}),document.addEventListener("pointerenter",()=>{M.dataset.hide="false"}),window.addEventListener("scroll",()=>{R.dataset.on="false",M.dataset.hot="false",M.dataset.stage="false"},{passive:!0})}else window.addEventListener("pointermove",g=>{n.x=g.clientX,n.y=g.clientY},{passive:!0});t&&!e&&document.querySelectorAll(".np-halo").forEach(g=>{g.addEventListener("pointermove",M=>{let R=g.getBoundingClientRect(),w=(M.clientX-(R.left+R.width/2))/Math.max(1,R.width)*12,N=(M.clientY-(R.top+R.height/2))/Math.max(1,R.height)*8;g.style.setProperty("--mx",w.toFixed(1)+"px"),g.style.setProperty("--my",N.toFixed(1)+"px")}),g.addEventListener("pointerleave",()=>{g.style.setProperty("--mx","0px"),g.style.setProperty("--my","0px")})}),e||document.querySelectorAll("[data-scramble]").forEach(g=>{g.addEventListener("pointerenter",()=>vA(g))});let i=document.querySelector("[data-xy]"),s=document.querySelector("[data-ix]"),a=document.querySelector("[data-in]"),r=document.querySelector("[data-ix-bar]"),o=[["sec-hero","MORNING POSTER"],["sec-crew","THE NIGHT CREW"],["sec-queue","PR & REFUSAL QUEUE"],["sec-chronicle","BRIEFING & CHRONICLE"],["sec-ledger","CRYPTOGRAPHIC LEDGER"]],l=()=>{i&&(i.textContent="X "+String(Math.round(n.x)).padStart(4,"0")+" · Y "+String(Math.round(n.y+window.scrollY)).padStart(5,"0"));let g=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);r&&r.style.setProperty("--p",xA(window.scrollY/g,0,1).toFixed(4));let M=0;o.forEach(([w],N)=>{let O=document.getElementById(w);O&&O.getBoundingClientRect().top<window.innerHeight*.48&&(M=N)});let R="0"+(M+1)+" / 05";s&&a&&s.textContent!==R&&(s.textContent=R,a.textContent=o[M][1],e||vA(a)),requestAnimationFrame(l)};requestAnimationFrame(l),document.querySelectorAll("canvas[data-field]").forEach(g=>WU(g,e)),document.querySelectorAll("[data-copy-cmd]").forEach(g=>{g.addEventListener("click",async()=>{let M=g.dataset.copyCmd||"",R=g.querySelector("[data-copy-label]")||g,w=R.textContent||"COPY CMD";try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(M);else{let N=document.createElement("textarea");N.value=M,N.style.position="fixed",N.style.opacity="0",document.body.appendChild(N),N.select(),document.execCommand("copy"),N.remove()}R.textContent="COPIED ✓",g.dataset.copied="true"}catch{R.textContent="SELECT CMD"}window.setTimeout(()=>{R.textContent=w,g.dataset.copied="false"},1800)})});let c=document.getElementById("np-voice-script"),f=document.getElementById("playBtn"),p=document.getElementById("pauseBtn"),u=document.getElementById("stopBtn"),d=document.getElementById("np-waveform"),y=document.getElementById("np-voice-status"),x=document.getElementById("np-voice-audio"),_=document.getElementById("np-voice-seek"),h=document.getElementById("np-voice-elapsed"),m=document.getElementById("np-voice-duration"),v=d?Array.from(d.querySelectorAll("i")):[];if(c&&f&&p&&u){let g=JSON.parse(c.textContent||'""'),M=f.querySelector("span:not(.glow)"),R=p.querySelector("span:not(.glow)"),w=window.matchMedia("(prefers-reduced-motion: reduce)").matches,N=x?"audio":"speech",O=!1,D="idle",P=0,B=0,q=0,z=0,J=!1,X=g.trim().split(/\s+/).filter(Boolean).length,k=Math.max(1,X/155*60),st=tt=>{if(!Number.isFinite(tt)||tt<0)return"-:--";let ot=Math.floor(tt/60),Mt=Math.floor(tt%60);return ot+":"+String(Mt).padStart(2,"0")},rt=()=>x&&Number.isFinite(x.duration)&&x.duration>0?x.duration:Number.NaN,Et=(tt,ot)=>{if(h&&(h.textContent=st(tt)),m&&(m.textContent=Number.isFinite(ot)?st(ot):"-:--"),_){let Mt=Number.isFinite(ot)&&ot>0?Math.min(1,Math.max(0,tt/ot)):0;J||(_.value=String(Math.round(Mt*1e3))),_.style.setProperty("--p",(Mt*100).toFixed(2)+"%"),_.setAttribute("aria-valuetext",st(tt)+" of "+(Number.isFinite(ot)?st(ot):"unknown"))}},Y=()=>{let tt=N==="audio"?"STUDIO NEURAL VOICE":"BROWSER VOICE (FALLBACK)";return D==="playing"?(N==="audio"?"PLAYING":"SPEAKING")+" · "+tt:D==="paused"?"PAUSED · "+tt:D==="ended"?"FINISHED · "+tt:"READY · "+tt},at=tt=>{D=tt,d&&(d.dataset.state=tt==="ended"?"idle":tt),y&&(y.textContent=Y()),M&&(M.textContent=tt==="paused"?"[ RESUME ]":tt==="ended"?"[ REPLAY ]":"[ PLAY BRIEFING ]"),R&&(R.textContent=tt==="paused"?"RESUME":"PAUSE")},_t=null,At=null,ft=null,Ht=()=>{if(!x||_t||w||location.protocol==="file:")return;let tt=window.AudioContext||window.webkitAudioContext;if(tt)try{At=new tt;let ot=At.createMediaElementSource(x);_t=At.createAnalyser(),_t.fftSize=128,_t.smoothingTimeConstant=.78,ot.connect(_t),_t.connect(At.destination),ft=new Uint8Array(_t.frequencyBinCount)}catch{_t=null}},Ae=()=>{v.forEach(tt=>{tt.style.transform=""})},Dt=()=>{if(N==="audio"&&x){if(Et(x.currentTime,rt()),_t&&ft&&D==="playing"){_t.getByteFrequencyData(ft);let tt=v.length;v.forEach((ot,Mt)=>{let Xt=Math.min(ft.length-1,Math.floor((Mt+1)/(tt+1)*ft.length*.85)),Yt=ft[Xt]/255;ot.style.transform="scaleY("+(.18+Yt*.82).toFixed(3)+")"})}}else if(N==="speech"){let tt=D==="playing"?z+(performance.now()-q)/1e3:z;Et(Math.min(tt,k),k)}D==="playing"&&(P=requestAnimationFrame(Dt))},re=()=>{cancelAnimationFrame(P),P=requestAnimationFrame(Dt)},ve=tt=>{if(N="speech",_&&(_.disabled=!0),!("speechSynthesis"in window)){y&&(y.textContent="AUDIO UNAVAILABLE"),at("idle"),y&&(y.textContent="AUDIO UNAVAILABLE");return}window.speechSynthesis.cancel();let ot=new SpeechSynthesisUtterance(g);ot.rate=.98,ot.pitch=1;let Mt=window.speechSynthesis.getVoices(),Xt=Mt.find(Yt=>/en[-_]US/i.test(Yt.lang)&&/(natural|neural|google|samantha|ava|andrew)/i.test(Yt.name))||Mt.find(Yt=>/^en/i.test(Yt.lang));Xt&&(ot.voice=Xt),z=0,ot.onstart=()=>{q=performance.now(),at("playing"),tt&&y&&(y.textContent="SPEAKING · BROWSER VOICE (FALLBACK)"),re()},ot.onend=()=>{z=k,at("ended"),Et(k,k)},ot.onerror=()=>at("idle"),window.speechSynthesis.speak(ot),window.clearTimeout(B)},Qt=tt=>{O=!0,x&&x.pause(),Ae(),ve(tt)};x?(x.addEventListener("loadedmetadata",()=>{N==="audio"&&(Et(x.currentTime,rt()),_&&(_.disabled=!1))}),x.addEventListener("durationchange",()=>{N==="audio"&&Et(x.currentTime,rt())}),x.addEventListener("play",()=>{N==="audio"&&(Ht(),At&&At.state==="suspended"&&At.resume(),_t?v.forEach(tt=>tt.style.animation="none"):Ae(),at("playing"),re())}),x.addEventListener("pause",()=>{N!=="audio"||x.ended||(at("paused"),Et(x.currentTime,rt()))}),x.addEventListener("ended",()=>{N==="audio"&&(at("ended"),Ae(),Et(rt(),rt()))}),x.addEventListener("error",()=>{O=!0,N="speech",_&&(_.disabled=!0),at("idle"),Et(0,k)}),x.error&&(O=!0,N="speech"),x.readyState>=1&&Number.isFinite(rt())&&_&&N==="audio"&&(_.disabled=!1),Et(0,rt())):Et(0,k),at("idle");let Ke=()=>{if(N==="speech"||!x||O){if(D==="paused"&&"speechSynthesis"in window&&window.speechSynthesis.paused){window.speechSynthesis.resume(),q=performance.now(),at("playing"),re();return}ve();return}(D==="ended"||x.ended)&&(x.currentTime=0);let tt=x.play();tt instanceof Promise&&tt.catch(ot=>{let Mt=ot?.name||"";if(Mt==="NotAllowedError"){at("idle"),y&&(y.textContent="TAP PLAY TO START · STUDIO NEURAL VOICE");return}Qt(Mt)})};if(f.addEventListener("click",()=>{D!=="playing"&&Ke()}),p.addEventListener("click",()=>{if(N==="audio"&&x&&!O){D==="playing"?x.pause():D==="paused"&&x.play().catch(()=>{});return}"speechSynthesis"in window&&(window.speechSynthesis.paused?(window.speechSynthesis.resume(),q=performance.now(),at("playing"),re()):window.speechSynthesis.speaking&&(window.speechSynthesis.pause(),z+=(performance.now()-q)/1e3,at("paused")))}),u.addEventListener("click",()=>{N==="audio"&&x&&!O&&(x.pause(),x.currentTime=0),"speechSynthesis"in window&&window.speechSynthesis.cancel(),z=0,cancelAnimationFrame(P),Ae(),at("idle"),Et(0,N==="audio"&&x?rt():k)}),_){_.addEventListener("input",()=>{if(N!=="audio"||!x)return;J=!0;let ot=rt(),Mt=Number(_.value)/1e3;_.style.setProperty("--p",(Mt*100).toFixed(2)+"%"),Number.isFinite(ot)&&h&&(h.textContent=st(Mt*ot))});let tt=()=>{if(!J||(J=!1,N!=="audio"||!x))return;let ot=rt();Number.isFinite(ot)&&(x.currentTime=Number(_.value)/1e3*ot,D==="ended"&&x.currentTime<ot&&at("paused"),Et(x.currentTime,ot))};_.addEventListener("change",tt),_.addEventListener("pointerup",tt),_.addEventListener("keyup",tt)}}let S=document.querySelectorAll("[data-filter-agent]"),T=document.querySelectorAll("#timelineBody tr"),b=document.getElementById("np-ledger-count");S.forEach(g=>{g.addEventListener("click",()=>{let M=g.dataset.filterAgent||"All";S.forEach(w=>{let N=w===g;w.classList.toggle("active",N),w.setAttribute("aria-pressed",String(N))});let R=0;T.forEach(w=>{let N=M==="All"||w.dataset.agent===M;w.style.display=N?"":"none",N&&R++}),b&&(b.textContent=String(R)+" / "+String(T.length)+" SHOWN")})}),T.forEach(g=>{g.addEventListener("click",()=>{g.classList.toggle("is-selected")})})}var tn=da(Qo(),1),YU={idle:"idle, watching the cursor",thinking:"working",notify:"done",alert:"problem",sleep:"asleep"},MA=1100,ZU=420;function bA(e){let[t,n]=(0,oi.useState)(()=>typeof window<"u"&&window.matchMedia(e).matches);return(0,oi.useEffect)(()=>{let i=window.matchMedia(e),s=()=>n(i.matches);return i.addEventListener("change",s),()=>i.removeEventListener("change",s)},[e]),t}function JU({member:e,reduced:t,canHover:n}){let i=e.story.length?e.story:[{state:e.finalState,label:e.outcomeLabel}],[s,a]=(0,oi.useState)(-1),[r,o]=(0,oi.useState)(!1),l=(0,oi.useRef)([]),c=()=>{l.current.forEach(m=>window.clearTimeout(m)),l.current=[]};(0,oi.useEffect)(()=>c,[]);let f=(0,oi.useCallback)(()=>{c(),o(!0),i.forEach((m,v)=>{l.current.push(window.setTimeout(()=>a(v),v*MA))}),l.current.push(window.setTimeout(()=>{a(-1),o(!1)},i.length*MA+600))},[i]),p=(0,oi.useRef)(null),u=()=>{!n||r||(p.current=window.setTimeout(f,ZU))},d=()=>{p.current!==null&&window.clearTimeout(p.current),p.current=null},y=()=>{p.current!==null&&window.clearTimeout(p.current),c(),o(!1),a(m=>{let v=m+1;return v>=i.length?-1:v})},x=m=>{m.key==="Enter"||m.key===" "?(m.preventDefault(),y()):(m.key==="r"||m.key==="R")&&(m.preventDefault(),f())},_=s===-1?{state:e.finalState,label:e.outcomeLabel}:i[s],h=e.outcome==="failed"?"bad":e.outcome==="working"?"busy":"ok";return(0,tn.jsx)("li",{className:"np-crew-card","data-agent":e.agent,"data-state":_.state,"data-tone":h,"data-replaying":r?"true":"false",style:{"--crew-color":e.color},children:(0,tn.jsxs)("button",{type:"button",className:"np-crew-hit","data-cursor-label":_.state==="idle"?"MOVE CURSOR · EYES FOLLOW":"REPLAY AGENT",onClick:y,onKeyDown:x,onPointerEnter:u,onPointerLeave:d,"aria-label":e.name+": "+e.outcomeLabel+". Activate to step through its night, press R to replay.",children:[(0,tn.jsx)("span",{className:"np-crew-stage","aria-hidden":"true",children:(0,tn.jsx)(__,{size:116,shape:e.shape,color:e.color,paper:"#090A0D",layer:m=>xE(m,e.color),state:_.state,follow:_.state==="idle",expression:e.outcome==="failed"?"wary":"attentive",frozenAt:t?1.2:void 0})}),(0,tn.jsx)("span",{className:"np-crew-name",children:e.name}),(0,tn.jsx)("span",{className:"np-crew-duty",children:e.duty}),(0,tn.jsxs)("span",{className:"np-crew-status","aria-live":"polite",children:[(0,tn.jsx)("span",{className:"np-crew-dot","data-state":_.state}),(0,tn.jsxs)("span",{className:"np-crew-status-text",children:[_.label,s!==-1&&(0,tn.jsxs)("span",{className:"np-crew-step-count",children:[" (",s+1,"/",i.length,")"]})]})]}),(0,tn.jsxs)("span",{className:"np-crew-stats",children:[e.stats.map(m=>(0,tn.jsxs)("span",{className:"np-crew-stat",children:[(0,tn.jsx)("b",{children:m.value})," ",m.label.toLowerCase()]},m.label)),(0,tn.jsxs)("span",{className:"np-crew-stat",children:[(0,tn.jsx)("b",{children:e.events})," events"]})]}),(0,tn.jsxs)("span",{className:"np-crew-sr",children:["Current avatar state: ",YU[_.state]]})]})})}function KU({data:e}){let t=bA("(prefers-reduced-motion: reduce)"),n=bA("(hover: hover) and (pointer: fine)"),i=(0,oi.useRef)(null);return(0,oi.useEffect)(()=>{let s=i.current,a=s?s.closest(".np-crew")??s:null;if(!s||!a||t||!n)return;let r=0,o=.5,l=.3,c=()=>{r=0,a.style.setProperty("--np-hx",o.toFixed(3)),a.style.setProperty("--np-hy",l.toFixed(3))},f=u=>{if(u.pointerType==="touch")return;let d=a.getBoundingClientRect();o=Math.max(0,Math.min(1,(u.clientX-d.left)/Math.max(1,d.width))),l=Math.max(0,Math.min(1,(u.clientY-d.top)/Math.max(1,d.height))),r||(r=requestAnimationFrame(c))},p=()=>{o=.5,l=.3,r||(r=requestAnimationFrame(c))};return window.addEventListener("pointermove",f,{passive:!0}),a.addEventListener("pointerleave",p),()=>{window.removeEventListener("pointermove",f),a.removeEventListener("pointerleave",p),r&&cancelAnimationFrame(r)}},[t,n]),(0,tn.jsx)("ul",{className:"np-crew-grid",ref:i,children:e.members.map(s=>(0,tn.jsx)(JU,{member:s,reduced:t,canHover:n},s.agent))})}function EA(){SA();let e=document.querySelector('.np-stage[data-stage="hero"]');if(e){let i=Number(e.dataset.trustScore||"100");try{_A(e,i)}catch(s){console.error("[NightProof 3D] failed to mount hero Proof Core",s),e.classList.add("np-webgl-fallback")}}let t=document.getElementById("np-crew-root"),n=document.getElementById("np-crew-data");if(!(!t||!n))try{let i=JSON.parse(n.textContent||"{}");if(!i.members||i.members.length===0)return;(0,TA.createRoot)(t).render((0,tn.jsx)(KU,{data:i})),t.setAttribute("data-mounted","true");let s=document.getElementById("np-crew-fallback");s&&s.remove()}catch(i){console.error("[NightProof crew] failed to mount",i)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",EA):EA();})();
