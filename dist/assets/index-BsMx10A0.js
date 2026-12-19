(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var _h={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function j1(){if(d_)return ul;d_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:u}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var h_;function Y1(){return h_||(h_=1,_h.exports=j1()),_h.exports}var R=Y1(),xh={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function W1(){if(p_)return ie;p_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function M(D){return D===null||typeof D!="object"?null:(D=b&&D[b]||D["@@iterator"],typeof D=="function"?D:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function O(D,W,gt){this.props=D,this.context=W,this.refs=x,this.updater=gt||w}O.prototype.isReactComponent={},O.prototype.setState=function(D,W){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,W,"setState")},O.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function L(){}L.prototype=O.prototype;function T(D,W,gt){this.props=D,this.context=W,this.refs=x,this.updater=gt||w}var G=T.prototype=new L;G.constructor=T,S(G,O.prototype),G.isPureReactComponent=!0;var F=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function E(D,W,gt){var dt=gt.ref;return{$$typeof:o,type:D,key:W,ref:dt!==void 0?dt:null,props:gt}}function I(D,W){return E(D.type,W,D.props)}function $(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function tt(D){var W={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(gt){return W[gt]})}var lt=/\/+/g;function ut(D,W){return typeof D=="object"&&D!==null&&D.key!=null?tt(""+D.key):W.toString(36)}function X(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(P,P):(D.status="pending",D.then(function(W){D.status==="pending"&&(D.status="fulfilled",D.value=W)},function(W){D.status==="pending"&&(D.status="rejected",D.reason=W)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function st(D,W,gt,dt,Tt){var qt=typeof D;(qt==="undefined"||qt==="boolean")&&(D=null);var Nt=!1;if(D===null)Nt=!0;else switch(qt){case"bigint":case"string":case"number":Nt=!0;break;case"object":switch(D.$$typeof){case o:case e:Nt=!0;break;case _:return Nt=D._init,st(Nt(D._payload),W,gt,dt,Tt)}}if(Nt)return Tt=Tt(D),Nt=dt===""?"."+ut(D,0):dt,F(Tt)?(gt="",Nt!=null&&(gt=Nt.replace(lt,"$&/")+"/"),st(Tt,W,gt,"",function(re){return re})):Tt!=null&&($(Tt)&&(Tt=I(Tt,gt+(Tt.key==null||D&&D.key===Tt.key?"":(""+Tt.key).replace(lt,"$&/")+"/")+Nt)),W.push(Tt)),1;Nt=0;var Ct=dt===""?".":dt+":";if(F(D))for(var It=0;It<D.length;It++)dt=D[It],qt=Ct+ut(dt,It),Nt+=st(dt,W,gt,qt,Tt);else if(It=M(D),typeof It=="function")for(D=It.call(D),It=0;!(dt=D.next()).done;)dt=dt.value,qt=Ct+ut(dt,It++),Nt+=st(dt,W,gt,qt,Tt);else if(qt==="object"){if(typeof D.then=="function")return st(X(D),W,gt,dt,Tt);throw W=String(D),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Nt}function K(D,W,gt){if(D==null)return D;var dt=[],Tt=0;return st(D,dt,"","",function(qt){return W.call(gt,qt,Tt++)}),dt}function xt(D){if(D._status===-1){var W=D._result,gt=W();gt.then(function(dt){(D._status===0||D._status===-1)&&(D._status=1,D._result=dt,gt.status===void 0&&(gt.status="fulfilled",gt.value=dt))},function(dt){(D._status===0||D._status===-1)&&(D._status=2,D._result=dt,gt.status===void 0&&(gt.status="rejected",gt.reason=dt))}),D._status===-1&&(D._status=0,D._result=gt)}if(D._status===1)return D._result.default;throw D._result}var yt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Ft(D){var W=H.T,gt={};gt.types=W!==null?W.types:null,H.T=gt;try{var dt=D(),Tt=H.S;Tt!==null&&Tt(gt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(P,yt)}catch(qt){yt(qt)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),H.T=W}}function Xt(D){var W=H.T;if(W!==null){var gt=W.types;gt===null?W.types=[D]:gt.indexOf(D)===-1&&gt.push(D)}else Ft(Xt.bind(null,D))}var ce={map:K,forEach:function(D,W,gt){K(D,function(){W.apply(this,arguments)},gt)},count:function(D){var W=0;return K(D,function(){W++}),W},toArray:function(D){return K(D,function(W){return W})||[]},only:function(D){if(!$(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ie.Activity=m,ie.Children=ce,ie.Component=O,ie.Fragment=i,ie.Profiler=l,ie.PureComponent=T,ie.StrictMode=r,ie.Suspense=p,ie.ViewTransition=y,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,ie.__COMPILER_RUNTIME={__proto__:null,c:function(D){return H.H.useMemoCache(D)}},ie.addTransitionType=Xt,ie.cache=function(D){return function(){return D.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(D,W,gt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var dt=S({},D.props),Tt=D.key;if(W!=null)for(qt in W.key!==void 0&&(Tt=""+W.key),W)!U.call(W,qt)||qt==="key"||qt==="__self"||qt==="__source"||qt==="ref"&&W.ref===void 0||(dt[qt]=W[qt]);var qt=arguments.length-2;if(qt===1)dt.children=gt;else if(1<qt){for(var Nt=Array(qt),Ct=0;Ct<qt;Ct++)Nt[Ct]=arguments[Ct+2];dt.children=Nt}return E(D.type,Tt,dt)},ie.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:u,_context:D},D},ie.createElement=function(D,W,gt){var dt,Tt={},qt=null;if(W!=null)for(dt in W.key!==void 0&&(qt=""+W.key),W)U.call(W,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Tt[dt]=W[dt]);var Nt=arguments.length-2;if(Nt===1)Tt.children=gt;else if(1<Nt){for(var Ct=Array(Nt),It=0;It<Nt;It++)Ct[It]=arguments[It+2];Tt.children=Ct}if(D&&D.defaultProps)for(dt in Nt=D.defaultProps,Nt)Tt[dt]===void 0&&(Tt[dt]=Nt[dt]);return E(D,qt,Tt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(D){return{$$typeof:h,render:D}},ie.isValidElement=$,ie.lazy=function(D){return{$$typeof:_,_payload:{_status:-1,_result:D},_init:xt}},ie.memo=function(D,W){return{$$typeof:g,type:D,compare:W===void 0?null:W}},ie.startTransition=Ft,ie.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},ie.use=function(D){return H.H.use(D)},ie.useActionState=function(D,W,gt){return H.H.useActionState(D,W,gt)},ie.useCallback=function(D,W){return H.H.useCallback(D,W)},ie.useContext=function(D){return H.H.useContext(D)},ie.useDebugValue=function(){},ie.useDeferredValue=function(D,W){return H.H.useDeferredValue(D,W)},ie.useEffect=function(D,W){return H.H.useEffect(D,W)},ie.useEffectEvent=function(D){return H.H.useEffectEvent(D)},ie.useId=function(){return H.H.useId()},ie.useImperativeHandle=function(D,W,gt){return H.H.useImperativeHandle(D,W,gt)},ie.useInsertionEffect=function(D,W){return H.H.useInsertionEffect(D,W)},ie.useLayoutEffect=function(D,W){return H.H.useLayoutEffect(D,W)},ie.useMemo=function(D,W){return H.H.useMemo(D,W)},ie.useOptimistic=function(D,W){return H.H.useOptimistic(D,W)},ie.useReducer=function(D,W,gt){return H.H.useReducer(D,W,gt)},ie.useRef=function(D){return H.H.useRef(D)},ie.useState=function(D){return H.H.useState(D)},ie.useSyncExternalStore=function(D,W,gt){return H.H.useSyncExternalStore(D,W,gt)},ie.useTransition=function(){return H.H.useTransition()},ie.version="19.3.1",ie}var m_;function Zp(){return m_||(m_=1,xh.exports=W1()),xh.exports}var le=Zp(),yh={exports:{}},fl={},Sh={exports:{}},Mh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function Z1(){return g_||(g_=1,(function(o){function e(X,st){var K=X.length;X.push(st);t:for(;0<K;){var xt=K-1>>>1,yt=X[xt];if(0<l(yt,st))X[xt]=st,X[K]=yt,K=xt;else break t}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var st=X[0],K=X.pop();if(K!==st){X[0]=K;t:for(var xt=0,yt=X.length,Ft=yt>>>1;xt<Ft;){var Xt=2*(xt+1)-1,ce=X[Xt],D=Xt+1,W=X[D];if(0>l(ce,K))D<yt&&0>l(W,ce)?(X[xt]=W,X[D]=K,xt=D):(X[xt]=ce,X[Xt]=K,xt=Xt);else if(D<yt&&0>l(W,K))X[xt]=W,X[D]=K,xt=D;else break t}}return st}function l(X,st){var K=X.sortIndex-st.sortIndex;return K!==0?K:X.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],_=1,m=null,y=3,b=!1,M=!1,w=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function T(X){for(var st=i(g);st!==null;){if(st.callback===null)r(g);else if(st.startTime<=X)r(g),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(g)}}function G(X){if(w=!1,T(X),!M)if(i(p)!==null)M=!0,F||(F=!0,$());else{var st=i(g);st!==null&&ut(G,st.startTime-X)}}var F=!1,P=-1,H=5,U=-1;function E(){return S?!0:!(o.unstable_now()-U<H)}function I(){if(S=!1,F){var X=o.unstable_now();U=X;var st=!0;try{t:{M=!1,w&&(w=!1,O(P),P=-1),b=!0;var K=y;try{e:{for(T(X),m=i(p);m!==null&&!(m.expirationTime>X&&E());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,y=m.priorityLevel;var yt=xt(m.expirationTime<=X);if(X=o.unstable_now(),typeof yt=="function"){m.callback=yt,T(X),st=!0;break e}m===i(p)&&r(p),T(X)}else r(p);m=i(p)}if(m!==null)st=!0;else{var Ft=i(g);Ft!==null&&ut(G,Ft.startTime-X),st=!1}}break t}finally{m=null,y=K,b=!1}st=void 0}}finally{st?$():F=!1}}}var $;if(typeof L=="function")$=function(){L(I)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,lt=tt.port2;tt.port1.onmessage=I,$=function(){lt.postMessage(null)}}else $=function(){x(I,0)};function ut(X,st){P=x(function(){X(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(X){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var K=y;y=st;try{return X()}finally{y=K}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(X,st){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var K=y;y=X;try{return st()}finally{y=K}},o.unstable_scheduleCallback=function(X,st,K){var xt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?xt+K:xt):K=xt,X){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=K+yt,X={id:_++,callback:st,priorityLevel:X,startTime:K,expirationTime:yt,sortIndex:-1},K>xt?(X.sortIndex=K,e(g,X),i(p)===null&&X===i(g)&&(w?(O(P),P=-1):w=!0,ut(G,K-xt))):(X.sortIndex=yt,e(p,X),M||b||(M=!0,F||(F=!0,$()))),X},o.unstable_shouldYield=E,o.unstable_wrapCallback=function(X){var st=y;return function(){var K=y;y=st;try{return X.apply(this,arguments)}finally{y=K}}}})(Mh)),Mh}var v_;function Q1(){return v_||(v_=1,Sh.exports=Z1()),Sh.exports}var bh={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function K1(){if(__)return On;__=1;var o=Zp();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,m,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:_,containerInfo:m,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:u,_reason:_}},On.createPortal=function(_,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(_,m,null,y)},On.flushSync=function(_){var m=p.T,y=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=m,r.p=y,r.d.f()}},On.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(_,m))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var y=m.as,b=g(y,m.crossOrigin),M=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:M,fetchPriority:w}):y==="script"&&r.d.X(_,{crossOrigin:b,integrity:M,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=g(m.as,m.crossOrigin);r.d.M(_,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(_)},On.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,b=g(y,m.crossOrigin);r.d.L(_,y,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(_,m){if(typeof _=="string")if(m){var y=g(m.as,m.crossOrigin);r.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,m){return _(m)},On.useFormState=function(_,m,y){return p.H.useFormState(_,m,y)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var x_;function J1(){if(x_)return bh.exports;x_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),bh.exports=K1(),bh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function $1(){if(y_)return fl;y_=1;var o=Q1(),e=Zp(),i=J1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===s)return p(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=f;else{for(var v=!1,A=c.child;A;){if(A===a){v=!0,a=c,s=f;break}if(A===s){v=!0,s=c,a=f;break}A=A.sibling}if(!v){for(A=f.child;A;){if(A===a){v=!0,a=f,s=c;break}if(A===s){v=!0,s=f,a=c;break}A=A.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,c,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function M(t){var n=[null,null],a=y(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,O=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function T(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(x=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var f=n;f;f=a(f))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),lt=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),Xt=Symbol.for("react.legacy_hidden"),ce=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function qt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case tt:return"Profiler";case $:return"StrictMode";case st:return"Suspense";case K:return"SuspenseList";case Ft:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case ut:return t.displayName||"Context";case lt:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:qt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return qt(t(n))}catch{}}return null}var Nt=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},q=[],pn=-1;function ae(t){return{current:t}}function Kt(t){0>pn||(t.current=q[pn],q[pn]=null,pn--)}function Rt(t,n){pn++,q[pn]=t.current,t.current=n}var Se=ae(null),jt=ae(null),z=ae(null),C=ae(null);function at(t,n){switch(Rt(z,n),Rt(jt,t),Rt(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Sv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Sv(n),t=Mv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(Se),Rt(Se,t)}function vt(){Kt(Se),Kt(jt),Kt(z)}function St(t){var n=t.memoizedState;n!==null&&(zs._currentValue=n.memoizedState,Rt(C,t)),n=Se.current;var a=Mv(n,t.type);n!==a&&(Rt(jt,t),Rt(Se,a))}function mt(t){jt.current===t&&(Kt(Se),Kt(jt)),C.current===t&&(Kt(C),zs._currentValue=re)}var Yt,Lt;function Pt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Lt}var ve=!1;function bt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(wt){var j=wt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(wt){j=wt}pt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){j=wt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(wt){if(wt&&j&&typeof wt.stack=="string")return[wt.stack,j.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],A=f[1];if(v&&A){var B=v.split(`
`),Z=A.split(`
`);for(c=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(s===B.length||c===Z.length)for(s=B.length-1,c=Z.length-1;1<=s&&0<=c&&B[s]!==Z[c];)c--;for(;1<=s&&0<=c;s--,c--)if(B[s]!==Z[c]){if(s!==1||c!==1)do if(s--,c--,0>c||B[s]!==Z[c]){var rt=`
`+B[s].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=s&&0<=c);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function Jt(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ee=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ue=o.unstable_shouldYield,He=o.unstable_requestPaint,k=o.unstable_now,Ot=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,se=o.unstable_IdlePriority,Je=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,Qe=null;function yn(t){if(typeof Je=="function"&&xn(t),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:xo,wl=Math.log,$i=Math.LN2;function xo(t){return t>>>=0,t===0?32:31-(wl(t)/$i|0)|0}var mr=256,gr=262144,ta=4194304;function Ii(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~f,s!==0?c=Ii(s):(v&=A,v!==0?c=Ii(v):a||(a=A&~t,a!==0&&(c=Ii(a))))):(A=s&~f,A!==0?c=Ii(A):v!==0?c=Ii(v):a||(a=s&~t,a!==0&&(c=Ii(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function yo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-zn(a),c=1<<s;n|=t[s],a&=~c}return n}function Xu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ju(t,n,a,s,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,B=t.expirationTimes,Z=t.hiddenUpdates;for(a=v&~a;0<a;){var rt=31-zn(a),pt=1<<rt;A[rt]=0,B[rt]=-1;var j=Z[rt];if(j!==null)for(Z[rt]=null,rt=0;rt<j.length;rt++){var it=j[rt];it!==null&&(it.lane&=-536870913)}a&=~pt}s!==0&&Dl(t,s,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function Dl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-zn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function N(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-zn(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function Mt(t,n){var a=It.p;try{return It.p=t,n()}finally{It.p=a}}var At=Math.random().toString(36).slice(2),Et="__reactFiber$"+At,Dt="__reactProps$"+At,$t="__reactContainer$"+At,ne="__reactEvents$"+At,Qt="__reactListeners$"+At,Ce="__reactHandles$"+At,Ne="__reactResources$"+At,Ye="__reactMarker$"+At,ke="__reactLoad$"+At;function _e(t){delete t[Et],delete t[Dt],delete t[Qt],delete t[Ce]}function Wt(t){var n;if(n=t[Et])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Et]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Fv(t);t!==null;){if(a=t[Et])return a;t=Fv(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Et]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Sn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[Ye]=!0}function Pn(t){t[ke]=void 0}var wa=new Set,Xe={};function ln(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)wa.add(n[t])}var Cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Jr={};function na(t){return ee.call(Jr,t)?!0:ee.call(Rn,t)?!1:Cn.test(t)?Jr[t]=!0:(Rn[t]=!0,!1)}var De=!1;function om(){var t=De;return De=!1,t}function Ul(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ll(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dy(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Yu(t){if(!t._valueTracker){var n=lm(t)?"checked":"value";t._valueTracker=dy(t,n,""+t[n])}}function cm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=lm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var hy=/[\n"\\]/g;function di(t){return t.replace(hy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wu(t,n,a,s,c,f,v,A){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Zu(t,ni(t.value)):Zu(t,ni(n)):a!=null?Zu(t,ni(a)):s!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ni(A):t.removeAttribute("name")}function um(t,n,a,s,c,f,v,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Yu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Yu(t)}function Zu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $r(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function fm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Nt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Yu(t)}function ts(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var py=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||py.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function pm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",De=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(hm(t,c,s),De=!0)}else for(var f in n)n.hasOwnProperty(f)&&hm(t,f,n[f])}function Qu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var my=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(t){return gy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Ku=null;function Ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var es=null,ns=null;function mm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Wu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Dt]||null;if(!c)throw Error(r(90));Wu(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&cm(s)}break t;case"textarea":fm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$r(t,!!a.multiple,n,!1)}}}var $u=!1;function gm(t,n,a){if($u)return t(n,a);$u=!0;try{var s=t(n);return s}finally{if($u=!1,(es!==null||ns!==null)&&(Oc(),es&&(n=es,t=ns,ns=es=null,mm(n),t)))for(n=0;n<t.length;n++)mm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Dt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(aa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){tf=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{tf=!1}var Na=null,ef=null,zl=null;function vm(){if(zl)return zl;var t,n=ef,a=n.length,s,c="value"in Na?Na.value:Na.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(s=1;s<=v&&n[a-s]===c[f-s];s++);return zl=c.slice(t,1<s?1-s:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function _m(){return!1}function Gn(t){function n(a,s,c,f,v){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Bl:_m,this.isPropagationStopped=_m,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Gn(Da),Eo=P({},Da,{view:0,detail:0}),vy=Gn(Eo),nf,af,To,Fl=P({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(nf=t.screenX-To.screenX,af=t.screenY-To.screenY):af=nf=0,To=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),xm=Gn(Fl),_y=P({},Fl,{dataTransfer:0}),xy=Gn(_y),yy=P({},Eo,{relatedTarget:0}),rf=Gn(yy),Sy=P({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),My=Gn(Sy),by=P({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ey=Gn(by),Ty=P({},Da,{data:0}),ym=Gn(Ty),Ay={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ry={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ry[t])?!!n[t]:!1}function sf(){return wy}var Ny=P({},Eo,{key:function(t){if(t.key){var n=Ay[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Cy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Dy=Gn(Ny),Uy=P({},Fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=Gn(Uy),Ly=P({},Da,{submitter:0}),Oy=Gn(Ly),zy=P({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),Py=Gn(zy),By=P({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),Iy=Gn(By),Fy=P({},Fl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hy=Gn(Fy),Gy=P({},Da,{newState:0,oldState:0,source:0}),Vy=Gn(Gy),qy=[9,13,27,32],of=aa&&"CompositionEvent"in window,Ao=null;aa&&"documentMode"in document&&(Ao=document.documentMode);var ky=aa&&"TextEvent"in window&&!Ao,Mm=aa&&(!of||Ao&&8<Ao&&11>=Ao),bm=" ",Em=!1;function Tm(t,n){switch(t){case"keyup":return qy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var is=!1;function Xy(t,n){switch(t){case"compositionend":return Am(n);case"keypress":return n.which!==32?null:(Em=!0,bm);case"textInput":return t=n.data,t===bm&&Em?null:t;default:return null}}function jy(t,n){if(is)return t==="compositionend"||!of&&Tm(t,n)?(t=vm(),zl=ef=Na=null,is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mm&&n.locale!=="ko"?null:n.data;default:return null}}var Yy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Yy[t.type]:n==="textarea"}function Rm(t,n,a,s){es?ns?ns.push(s):ns=[s]:es=s,n=Hc(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Co=null,Ro=null;function Wy(t){mv(t,0)}function Hl(t){var n=Me(t);if(cm(n))return t}function wm(t,n){if(t==="change")return n}var Nm=!1;if(aa){var lf;if(aa){var cf="oninput"in document;if(!cf){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),cf=typeof Dm.oninput=="function"}lf=cf}else lf=!1;Nm=lf&&(!document.documentMode||9<document.documentMode)}function Um(){Co&&(Co.detachEvent("onpropertychange",Lm),Ro=Co=null)}function Lm(t){if(t.propertyName==="value"&&Hl(Ro)){var n=[];Rm(n,Ro,t,Ju(t)),gm(Wy,n)}}function Zy(t,n,a){t==="focusin"?(Um(),Co=n,Ro=a,Co.attachEvent("onpropertychange",Lm)):t==="focusout"&&Um()}function Qy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hl(Ro)}function Ky(t,n){if(t==="click")return Hl(n)}function Jy(t,n){if(t==="input"||t==="change")return Hl(n)}function $y(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:$y;function wo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!ee.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zm(t,n){var a=Om(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Om(a)}}function Pm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Pm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function ff(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var tS=aa&&"documentMode"in document&&11>=document.documentMode,as=null,df=null,No=null,hf=!1;function Im(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||as==null||as!==uf(s)||(s=as,"selectionStart"in s&&ff(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),No&&wo(No,s)||(No=s,s=Hc(df,"onSelect"),0<s.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=as)))}function _r(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var rs={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},pf={},Fm={};aa&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function xr(t){if(pf[t])return pf[t];if(!rs[t])return t;var n=rs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Fm)return pf[t]=n[a];return t}var Hm=xr("animationend"),Gm=xr("animationiteration"),Vm=xr("animationstart"),eS=xr("transitionrun"),nS=xr("transitionstart"),iS=xr("transitioncancel"),qm=xr("transitionend"),km=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ti(t,n){km.set(t,n),ln(n,[t])}var aS=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=aS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Xm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ts;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function sa(t,n){return t=Xm(t),n=Xm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],ss=0,gf=0;function Vl(){for(var t=ss,n=gf=ss=0;n<t;){var a=hi[n];hi[n++]=null;var s=hi[n];hi[n++]=null;var c=hi[n];hi[n++]=null;var f=hi[n];if(hi[n++]=null,s!==null&&c!==null){var v=s.pending;v===null?c.next=c:(c.next=v.next,v.next=c),s.pending=c}f!==0&&jm(a,c,f)}}function ql(t,n,a,s){hi[ss++]=t,hi[ss++]=n,hi[ss++]=a,hi[ss++]=s,gf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function vf(t,n,a,s){return ql(t,n,a,s),kl(t)}function yr(t,n){return ql(t,null,null,n),kl(t)}function jm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-zn(a),t=f.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),f):null}function kl(t){if(50<Jo)throw Jo=0,Lc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var os={};function rS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new rS(t,n,a,s)}function _f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ym(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,s,c,f){var v=0;if(s=t,typeof s=="function")_f(s)&&(v=1);else if(typeof s=="string")v=L1(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ft:return t=Zn(31,a,n,c),t.elementType=Ft,t.lanes=f,t;case I:return Sr(a.children,c,f,n);case $:v=8,c|=24;break;case tt:return t=Zn(12,a,n,c|2),t.elementType=tt,t.lanes=f,t;case st:return t=Zn(13,a,n,c),t.elementType=st,t.lanes=f,t;case K:return t=Zn(19,a,n,c),t.elementType=K,t.lanes=f,t;case Xt:case D:return t=c|32,t=Zn(30,a,n,t),t.elementType=D,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:v=10;break t;case lt:v=9;break t;case X:v=11;break t;case xt:v=14;break t;case yt:v=16,s=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(v,a,n,c),n.elementType=t,n.type=s,n.lanes=f,n}function Sr(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function xf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Wm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function yf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Zm=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Zm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Jt(n)},Zm.set(t,n),n)}return{value:t,source:n,stack:Jt(n)}}var ls=[],cs=0,jl=null,Do=0,mi=[],gi=0,Ua=null,Hi=1,Gi="";function la(t,n){ls[cs++]=Do,ls[cs++]=jl,jl=t,Do=n}function Qm(t,n,a){mi[gi++]=Hi,mi[gi++]=Gi,mi[gi++]=Ua,Ua=t;var s=Hi;t=Gi;var c=32-zn(s)-1;s&=~(1<<c),a+=1;var f=32-zn(n)+c;if(30<f){var v=c-c%5;f=(s&(1<<v)-1).toString(32),s>>=v,c-=v,Hi=1<<32-zn(n)+c|a<<c|s,Gi=f+t}else Hi=1<<f|a<<c|s,Gi=t}function Yl(t){t.return!==null&&(la(t,1),Qm(t,1,0))}function Sf(t){for(;t===jl;)jl=ls[--cs],ls[cs]=null,Do=ls[--cs],ls[cs]=null;for(;t===Ua;)Ua=mi[--gi],mi[gi]=null,Gi=mi[--gi],mi[gi]=null,Hi=mi[--gi],mi[gi]=null}function Km(t,n){mi[gi++]=Hi,mi[gi++]=Gi,mi[gi++]=Ua,Hi=n.id,Gi=n.overflow,Ua=t}var Mn=null,We=null,me=!1,La=null,vi=!1,Mf=Error(r(519));function Oa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(pi(n,t)),Mf}function Jm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Et]=t,n[Dt]=s,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)ye(tl[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),um(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||xv(n.textContent,a)?(s.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),s.onScroll!=null&&ye("scroll",n),s.onScrollEnd!=null&&ye("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Oa(t,!0)}function Wl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Mn=Mn.return}}function us(t){if(t!==Mn)return!1;if(!me)return Wl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jd(t.type,t.memoizedProps)),a=!a),a&&We&&Oa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=Iv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=Iv(t)}else n===27?(n=We,Qa(t.type)?(t=oh,oh=null,We=t):We=n):We=Mn?xi(t.stateNode.nextSibling):null;return!0}function Mr(){We=Mn=null,me=!1}function bf(){var t=La;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),La=null),t}function Uo(t){La===null?La=[t]:La.push(t)}var Ef=ae(null),br=null,ca=null;function za(t,n,a){Rt(Ef,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=Ef.current,Kt(Ef)}function Zl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=c;for(var B=0;B<n.length;B++)if(A.context===n[B]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),Zl(f.return,a,t),s||(v=null);break t}f=A.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Zl(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),Zl(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function Er(t,n,a,s){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var A=c.type;ii(c.pendingProps.value,v.value)||(t!==null?t.push(A):t=[A])}}else if(c===C.current){if(v=c.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}c=c.return}return t!==null&&Tf(n,t,a,s),n.flags|=262144,t!==null}function Ql(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){br=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return $m(br,t)}function Kl(t,n){return br===null&&Tr(t),$m(t,n)}function $m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var sS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},oS=o.unstable_scheduleCallback,lS=o.unstable_NormalPriority,cn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new sS,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&oS(lS,function(){t.controller.abort()})}function t0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Oo=null;function cS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,Cf=0,Ar=0,fs=null;function uS(t,n){if(zo===null){var a=zo=[];Cf=0,Ar=qd(),fs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Cf++,n.then(e0,e0),n}function e0(){if(--Cf===0&&(Oo=null,zo!==null)){fs!==null&&(fs.status="fulfilled");var t=zo;zo=null,Ar=0,fs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function fS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var n0=Ct.S;Ct.S=function(t,n){if(Wg=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&uS(t,n),Oo!==null)for(var a=ws;a!==null;)t0(a,Oo),a=a.next;if(a=t.types,a!==null){for(var s=ws;s!==null;)t0(s,a),s=s.next;if(Ar!==0){s=Oo,s===null&&(s=Oo=[]);for(var c=0;c<a.length;c++){var f=a[c];s.indexOf(f)===-1&&s.push(f)}}}n0!==null&&n0(t,n)};var Cr=ae(null);function Rf(){var t=Cr.current;return t!==null?t:je.pooledCache}function Jl(t,n){n===null?Rt(Cr,Cr.current):Rt(Cr,n.pool)}function i0(){var t=Rf();return t===null?null:{parent:cn._currentValue,pool:t}}var ds=Error(r(460)),wf=Error(r(474)),$l=Error(r(542)),tc={then:function(){}};function a0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function r0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t}throw wr=n,ds}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(wr=a,ds):a}}var wr=null;function s0(){if(wr===null)throw Error(r(459));var t=wr;return wr=null,t}function o0(t){if(t===ds||t===$l)throw Error(r(483))}var hs=null,Po=0;function ec(t){var n=Po;return Po+=1,hs===null&&(hs=[]),r0(hs,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function nc(t,n){throw n.$$typeof===H?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function l0(t){function n(Y,V){if(t){var et=Y.deletions;et===null?(Y.deletions=[V],Y.flags|=16):et.push(V)}}function a(Y,V){if(!t)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function s(Y){for(var V=new Map;Y!==null;)Y.key===null?V.set(Y.index,Y):V.set(Y.key,Y),Y=Y.sibling;return V}function c(Y,V){return Y=oa(Y,V),Y.index=0,Y.sibling=null,Y}function f(Y,V,et){return Y.index=et,t?(et=Y.alternate,et!==null?(et=et.index,et<V?(Y.flags|=2,V):et):(Y.flags|=134217730,V)):(Y.flags|=1048576,V)}function v(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function A(Y,V,et,ht){return V===null||V.tag!==6?(V=xf(et,Y.mode,ht),V.return=Y,V):(V=c(V,et),V.return=Y,V)}function B(Y,V,et,ht){var Ht=et.type;return Ht===I?(Y=rt(Y,V,et.props.children,ht,et.key),Pa(Y,et),Y):V!==null&&(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===yt&&Rr(Ht)===V.type)?(V=c(V,et.props),Pa(V,et),V.return=Y,V):(V=Xl(et.type,et.key,et.props,null,Y.mode,ht),Pa(V,et),V.return=Y,V)}function Z(Y,V,et,ht){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=yf(et,Y.mode,ht),V.return=Y,V):(V=c(V,et.children||[]),V.return=Y,V)}function rt(Y,V,et,ht,Ht){return V===null||V.tag!==7?(V=Sr(et,Y.mode,ht,Ht),V.return=Y,V):(V=c(V,et),V.return=Y,V)}function pt(Y,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=xf(""+V,Y.mode,et),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case U:return et=Xl(V.type,V.key,V.props,null,Y.mode,et),Pa(et,V),et.return=Y,et;case E:return V=yf(V,Y.mode,et),V.return=Y,V;case yt:return V=Rr(V),pt(Y,V,et)}if(Nt(V)||dt(V))return V=Sr(V,Y.mode,et,null),V.return=Y,V;if(typeof V.then=="function")return pt(Y,ec(V),et);if(V.$$typeof===ut)return pt(Y,Kl(Y,V),et);nc(Y,V)}return null}function j(Y,V,et,ht){var Ht=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Ht!==null?null:A(Y,V,""+et,ht);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case U:return et.key===Ht?B(Y,V,et,ht):null;case E:return et.key===Ht?Z(Y,V,et,ht):null;case yt:return et=Rr(et),j(Y,V,et,ht)}if(Nt(et)||dt(et))return Ht!==null?null:rt(Y,V,et,ht,null);if(typeof et.then=="function")return j(Y,V,ec(et),ht);if(et.$$typeof===ut)return j(Y,V,Kl(Y,et),ht);nc(Y,et)}return null}function it(Y,V,et,ht,Ht){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return Y=Y.get(et)||null,A(V,Y,""+ht,Ht);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case U:return Y=Y.get(ht.key===null?et:ht.key)||null,B(V,Y,ht,Ht);case E:return Y=Y.get(ht.key===null?et:ht.key)||null,Z(V,Y,ht,Ht);case yt:return ht=Rr(ht),it(Y,V,et,ht,Ht)}if(Nt(ht)||dt(ht))return Y=Y.get(et)||null,rt(V,Y,ht,Ht,null);if(typeof ht.then=="function")return it(Y,V,et,ec(ht),Ht);if(ht.$$typeof===ut)return it(Y,V,et,Kl(V,ht),Ht);nc(V,ht)}return null}function wt(Y,V,et,ht){for(var Ht=null,Ee=null,Zt=V,te=V=0,dn=null;Zt!==null&&te<et.length;te++){Zt.index>te?(dn=Zt,Zt=null):dn=Zt.sibling;var we=j(Y,Zt,et[te],ht);if(we===null){Zt===null&&(Zt=dn);break}t&&Zt&&we.alternate===null&&n(Y,Zt),V=f(we,V,te),Ee===null?Ht=we:Ee.sibling=we,Ee=we,Zt=dn}if(te===et.length)return a(Y,Zt),me&&la(Y,te),Ht;if(Zt===null){for(;te<et.length;te++)Zt=pt(Y,et[te],ht),Zt!==null&&(V=f(Zt,V,te),Ee===null?Ht=Zt:Ee.sibling=Zt,Ee=Zt);return me&&la(Y,te),Ht}for(Zt=s(Zt);te<et.length;te++)dn=it(Zt,Y,te,et[te],ht),dn!==null&&(t&&(we=dn.alternate,we!==null&&Zt.delete(we.key===null?te:we.key)),V=f(dn,V,te),Ee===null?Ht=dn:Ee.sibling=dn,Ee=dn);return t&&Zt.forEach(function(er){return n(Y,er)}),me&&la(Y,te),Ht}function kt(Y,V,et,ht){if(et==null)throw Error(r(151));for(var Ht=null,Ee=null,Zt=V,te=V=0,dn=null,we=et.next();Zt!==null&&!we.done;te++,we=et.next()){Zt.index>te?(dn=Zt,Zt=null):dn=Zt.sibling;var er=j(Y,Zt,we.value,ht);if(er===null){Zt===null&&(Zt=dn);break}t&&Zt&&er.alternate===null&&n(Y,Zt),V=f(er,V,te),Ee===null?Ht=er:Ee.sibling=er,Ee=er,Zt=dn}if(we.done)return a(Y,Zt),me&&la(Y,te),Ht;if(Zt===null){for(;!we.done;te++,we=et.next())we=pt(Y,we.value,ht),we!==null&&(V=f(we,V,te),Ee===null?Ht=we:Ee.sibling=we,Ee=we);return me&&la(Y,te),Ht}for(Zt=s(Zt);!we.done;te++,we=et.next())we=it(Zt,Y,te,we.value,ht),we!==null&&(t&&(dn=we.alternate,dn!==null&&Zt.delete(dn.key===null?te:dn.key)),V=f(we,V,te),Ee===null?Ht=we:Ee.sibling=we,Ee=we);return t&&Zt.forEach(function(X1){return n(Y,X1)}),me&&la(Y,te),Ht}function de(Y,V,et,ht){if(typeof et=="object"&&et!==null&&et.type===I&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case U:t:{for(var Ht=et.key;V!==null;){if(V.key===Ht){if(Ht=et.type,Ht===I){if(V.tag===7){a(Y,V.sibling),ht=c(V,et.props.children),Pa(ht,et),ht.return=Y,Y=ht;break t}}else if(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===yt&&Rr(Ht)===V.type){a(Y,V.sibling),ht=c(V,et.props),Pa(ht,et),ht.return=Y,Y=ht;break t}a(Y,V);break}else n(Y,V);V=V.sibling}et.type===I?(ht=Sr(et.props.children,Y.mode,ht,et.key),Pa(ht,et),ht.return=Y,Y=ht):(ht=Xl(et.type,et.key,et.props,null,Y.mode,ht),Pa(ht,et),ht.return=Y,Y=ht)}return v(Y);case E:t:{for(Ht=et.key;V!==null;){if(V.key===Ht)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(Y,V.sibling),ht=c(V,et.children||[]),ht.return=Y,Y=ht;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}ht=yf(et,Y.mode,ht),ht.return=Y,Y=ht}return v(Y);case yt:return et=Rr(et),de(Y,V,et,ht)}if(Nt(et))return wt(Y,V,et,ht);if(dt(et)){if(Ht=dt(et),typeof Ht!="function")throw Error(r(150));return et=Ht.call(et),kt(Y,V,et,ht)}if(typeof et.then=="function")return de(Y,V,ec(et),ht);if(et.$$typeof===ut)return de(Y,V,Kl(Y,et),ht);nc(Y,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(Y,V.sibling),ht=c(V,et),ht.return=Y,Y=ht):(a(Y,V),ht=xf(et,Y.mode,ht),ht.return=Y,Y=ht),v(Y)):a(Y,V)}return function(Y,V,et,ht){try{Po=0;var Ht=de(Y,V,et,ht);return hs=null,Ht}catch(Zt){if(Zt===ds||Zt===$l)throw Zt;var Ee=Zn(29,Zt,null,Y.mode);return Ee.lanes=ht,Ee.return=Y,Ee}finally{}}}var Nr=l0(!0),c0=l0(!1),Ba=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=kl(t),jm(t,null,a),n}return ql(t,s,n,a),kl(t)}function Bo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,N(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Lf=!1;function Io(){if(Lf){var t=fs;if(t!==null)throw t}}function Fo(t,n,a,s){Lf=!1;var c=t.updateQueue;Ba=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var B=A,Z=B.next;B.next=null,v===null?f=Z:v.next=Z,v=B;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,A=rt.lastBaseUpdate,A!==v&&(A===null?rt.firstBaseUpdate=Z:A.next=Z,rt.lastBaseUpdate=B))}if(f!==null){var pt=c.baseState;v=0,rt=Z=B=null,A=f;do{var j=A.lane&-536870913,it=j!==A.lane;if(it?(be&j)===j:(s&j)===j){j!==0&&j===Ar&&(Lf=!0),rt!==null&&(rt=rt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var wt=t,kt=A;j=n;var de=a;switch(kt.tag){case 1:if(wt=kt.payload,typeof wt=="function"){pt=wt.call(de,pt,j);break t}pt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=kt.payload,j=typeof wt=="function"?wt.call(de,pt,j):wt,j==null)break t;pt=P({},pt,j);break t;case 2:Ba=!0}}j=A.callback,j!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[j]:it.push(j))}else it={lane:j,tag:A.tag,payload:A.payload,callback:A.callback,next:null},rt===null?(Z=rt=it,B=pt):rt=rt.next=it,v|=j;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;it=A,A=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);rt===null&&(B=pt),c.baseState=B,c.firstBaseUpdate=Z,c.lastBaseUpdate=rt,f===null&&(c.shared.lanes=0),ja|=v,t.lanes=v,t.memoizedState=pt}}function u0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function f0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)u0(a[t],n)}var Ha=ae(null),ic=ae(0);function d0(t,n){t=ma,Rt(ic,t),Rt(Ha,n),ma=t|n.baseLanes}function Of(){Rt(ic,ma),Rt(Ha,Ha.current)}function zf(){ma=ic.current,Kt(Ha),Kt(ic)}var Nn=ae(null),Bn=null;function Ga(t){var n=t.alternate;Rt(Dn,Dn.current&1),Rt(Nn,t),Bn===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(Bn=t)}function Pf(t){Rt(Dn,Dn.current),Rt(Nn,t),Bn===null&&(Bn=t)}function h0(t){t.tag===22?(Rt(Dn,Dn.current),Rt(Nn,t),Bn===null&&(Bn=t)):Va()}function Va(){Rt(Dn,Dn.current),Rt(Nn,Nn.current)}function ai(t){Kt(Nn),Bn===t&&(Bn=null),Kt(Dn)}var Dn=ae(0);function Ho(t,n){Rt(Nn,Nn.current),Rt(Dn,n)}function Bf(t){Kt(Dn),Kt(Nn),Bn===t&&(Bn=null)}function ac(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,fe=null,Ge=null,un=null,rc=!1,ps=!1,Dr=!1,sc=0,Go=0,ms=null,dS=0;function nn(){throw Error(r(321))}function If(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Ff(t,n,a,s,c,f){return fa=f,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?Q0:K0,Dr=!1,f=a(s,c),Dr=!1,ps&&(f=m0(n,a,s,c)),p0(t),f}function p0(t){Ct.H=hc;var n=Ge!==null&&Ge.next!==null;if(fa=0,un=Ge=fe=null,rc=!1,Go=0,ms=null,n)throw Error(r(300));t===null||fn||(t=t.dependencies,t!==null&&Ql(t)&&(fn=!0))}function m0(t,n,a,s){fe=t;var c=0;do{if(ps&&(ms=null),Go=0,ps=!1,25<=c)throw Error(r(301));if(c+=1,un=Ge=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ct.H=yS,f=n(a,s)}while(ps);return f}function hS(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(fe.flags|=1024),n}function Hf(){var t=sc!==0;return sc=0,t}function Gf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vf(t){if(rc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}rc=!1}fa=0,un=Ge=fe=null,ps=!1,Go=sc=0,ms=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?fe.memoizedState=un=t:un=un.next=t,un}function sn(){if(Ge===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var n=un===null?fe.memoizedState:un.next;if(n!==null)un=n,Ge=t;else{if(t===null)throw fe.alternate===null?Error(r(467)):Error(r(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},un===null?fe.memoizedState=un=t:un=un.next=t}return un}function oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,ms===null&&(ms=[]),t=r0(ms,t,n),n=fe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?Q0:K0),t}function lc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===W)return;if(t.$$typeof===ut)return wn(t)}throw Error(r(438,String(t)))}function qf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=fe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=oc(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ce;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function cc(t){var n=sn();return kf(n,Ge,t)}function kf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,f=s.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,s.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=v=null,B=null,Z=n,rt=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(be&pt)===pt:(fa&pt)===pt){var j=Z.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===Ar&&(rt=!0);else if((fa&j)===j){Z=Z.next,j===Ar&&(rt=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(A=B=pt,v=f):B=B.next=pt,fe.lanes|=j,ja|=j;pt=Z.action,Dr&&a(f,pt),f=Z.hasEagerState?Z.eagerState:a(f,pt)}else j={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(A=B=j,v=f):B=B.next=j,fe.lanes|=pt,ja|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?v=f:B.next=A,!ii(f,t.memoizedState)&&(fn=!0,rt&&(a=fs,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=B,s.lastRenderedState=f}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Xf(t){var n=sn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);ii(f,n.memoizedState)||(fn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function g0(t,n,a){var s=fe,c=sn(),f=me;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ii((Ge||c).memoizedState,a);if(v&&(c.memoizedState=a,fn=!0),c=c.queue,Wf(x0.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||v||un!==null&&(un.memoizedState.tag&1)!==0,gs(t?9:8,{destroy:void 0},_0.bind(null,s,c,a,n),null),t){if(s.flags|=2048,je===null)throw Error(r(349));f||(fa&127)!==0||v0(s,n,a)}return a}function v0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=oc(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function _0(t,n,a,s){n.value=a,n.getSnapshot=s,y0(n)&&S0(t)}function x0(t,n,a){return a(function(){y0(n)&&S0(t)})}function y0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function S0(t){var n=yr(t,2);n!==null&&$n(n,t,2)}function jf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Dr){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function M0(t,n,a,s){return t.baseState=a,kf(t,Ge,typeof s=="function"?s:da)}function pS(t,n,a,s,c){if(dc(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Ct.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,b0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function b0(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var f=Ct.T,v={};v.types=f!==null?f.types:null,Ct.T=v;try{var A=a(c,s),B=Ct.S;B!==null&&B(v,A),E0(t,n,A)}catch(Z){Yf(t,n,Z)}finally{f!==null&&v.types!==null&&(f.types=v.types),Ct.T=f}}else try{f=a(c,s),E0(t,n,f)}catch(Z){Yf(t,n,Z)}}function E0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){T0(t,n,s)},function(s){return Yf(t,n,s)}):T0(t,n,a)}function T0(t,n,a){n.status="fulfilled",n.value=a,A0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,b0(t,a)))}function Yf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,A0(n),n=n.next;while(n!==s)}t.action=null}function A0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function C0(t,n){return n}function R0(t,n){if(me){var a=je.formState;if(a!==null){t:{var s=fe;if(me){if(We){e:{for(var c=We,f=vi;c.nodeType!==8;){if(!f){c=null;break e}if(c=xi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){We=xi(c.nextSibling),s=c.data==="F!";break t}}Oa(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:C0,lastRenderedState:n},a.queue=s,a=Y0.bind(null,fe,s),s.dispatch=a,s=jf(!1),f=$f.bind(null,fe,!1,s.queue),s=Vn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=pS.bind(null,fe,c,f,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function w0(t){var n=sn();return N0(n,Ge,t)}function N0(t,n,a){if(n=kf(t,n,C0)[0],t=cc(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Vo(n)}catch(v){throw v===ds?$l:v}else s=n;n=sn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,gs(9,{destroy:void 0},mS.bind(null,c,a),null)),[s,f,t]}function mS(t,n){t.action=n}function D0(t){var n=sn(),a=Ge;if(a!==null)return N0(n,a,t);sn(),n=n.memoizedState,a=sn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function gs(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=fe.updateQueue,n===null&&(n=oc(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function U0(){return sn().memoizedState}function uc(t,n,a,s){var c=Vn();fe.flags|=t,c.memoizedState=gs(1|n,{destroy:void 0},a,s===void 0?null:s)}function fc(t,n,a,s){var c=sn();s=s===void 0?null:s;var f=c.memoizedState.inst;Ge!==null&&s!==null&&If(s,Ge.memoizedState.deps)?c.memoizedState=gs(n,f,a,s):(fe.flags|=t,c.memoizedState=gs(1|n,f,a,s))}function L0(t,n){uc(8390656,8,t,n)}function Wf(t,n){fc(2048,8,t,n)}function gS(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=oc(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function O0(t){var n=sn().memoizedState;return gS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function z0(t,n){return fc(4,2,t,n)}function P0(t,n){return fc(4,4,t,n)}function B0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function I0(t,n,a){a=a!=null?a.concat([t]):null,fc(4,4,B0.bind(null,n,t),a)}function Zf(){}function F0(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&If(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function H0(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&If(n,s[1]))return s[0];if(s=t(),Dr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s}function Qf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Qg(),fe.lanes|=t,ja|=t,a)}function G0(t,n,a,s){return ii(a,n)?a:Ha.current!==null?(t=Qf(t,a,s),ii(t,n)||(fn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(be&261930)===0?(fn=!0,t.memoizedState=a):(t=Qg(),fe.lanes|=t,ja|=t,n)}function V0(t,n,a,s,c){var f=It.p;It.p=f!==0&&8>f?f:8;var v=Ct.T,A={};A.types=v!==null?v.types:null,Ct.T=A,$f(t,!1,n,a);try{var B=c(),Z=Ct.S;if(Z!==null&&Z(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var rt=fS(B,s);qo(t,n,rt,li(t))}else qo(t,n,s,li(t))}catch(pt){qo(t,n,{then:function(){},status:"rejected",reason:pt},li())}finally{It.p=f,v!==null&&A.types!==null&&(v.types=A.types),Ct.T=v}}function vS(){}function Kf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=q0(t).queue;V0(t,c,n,re,a===null?vS:function(){return k0(t),a(s)})}function q0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function k0(t){var n=q0(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},li())}function Jf(){return wn(zs)}function X0(){return sn().memoizedState}function j0(){return sn().memoizedState}function _S(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ia(a);var s=Fa(n,t,a);s!==null&&($n(s,n,a),Bo(s,n,a)),n={cache:Af()},t.payload=n;return}n=n.return}}function xS(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dc(t)?W0(n,a):(a=vf(t,n,a,s),a!==null&&($n(a,t,s),Z0(a,n,s)))}function Y0(t,n,a){var s=li();qo(t,n,a,s)}function qo(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dc(t))W0(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,A=f(v,a);if(c.hasEagerState=!0,c.eagerState=A,ii(A,v))return ql(t,n,c,0),je===null&&Vl(),!1}catch{}finally{}if(a=vf(t,n,c,s),a!==null)return $n(a,t,s),Z0(a,n,s),!0}return!1}function $f(t,n,a,s){if(s={lane:2,revertLane:qd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},dc(t)){if(n)throw Error(r(479))}else n=vf(t,a,s,2),n!==null&&$n(n,t,2)}function dc(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function W0(t,n){ps=rc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Z0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,N(t,a)}}var hc={readContext:wn,use:lc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Q0={readContext:wn,use:lc,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:L0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,uc(4194308,4,B0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return uc(4194308,4,t,n)},useInsertionEffect:function(t,n){uc(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(Dr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var c=a(n);if(Dr){yn(!0);try{a(n)}finally{yn(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=xS.bind(null,fe,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=Y0.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zf,useDeferredValue:function(t,n){var a=Vn();return Qf(a,t,n)},useTransition:function(){var t=jf(!1);return t=V0.bind(null,fe,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=fe,c=Vn();if(me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),je===null)throw Error(r(349));(be&127)!==0||v0(s,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,L0(x0.bind(null,s,f,t),[t]),s.flags|=2048,gs(9,{destroy:void 0},_0.bind(null,s,f,a,n),null),a},useId:function(){var t=Vn(),n=je.identifierPrefix;if(me){var a=Gi,s=Hi;a=(s&~(1<<32-zn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=dS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jf,useFormState:R0,useActionState:R0,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:qf,useCacheRefresh:function(){return Vn().memoizedState=_S.bind(null,fe)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},K0={readContext:wn,use:lc,useCallback:F0,useContext:wn,useEffect:Wf,useImperativeHandle:I0,useInsertionEffect:z0,useLayoutEffect:P0,useMemo:H0,useReducer:cc,useRef:U0,useState:function(){return cc(da)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=sn();return G0(a,Ge.memoizedState,t,n)},useTransition:function(){var t=cc(da)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:g0,useId:X0,useHostTransitionStatus:Jf,useFormState:w0,useActionState:w0,useOptimistic:function(t,n){var a=sn();return M0(a,Ge,t,n)},useMemoCache:qf,useCacheRefresh:j0,useEffectEvent:O0},yS={readContext:wn,use:lc,useCallback:F0,useContext:wn,useEffect:Wf,useImperativeHandle:I0,useInsertionEffect:z0,useLayoutEffect:P0,useMemo:H0,useReducer:Xf,useRef:U0,useState:function(){return Xf(da)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=sn();return Ge===null?Qf(a,t,n):G0(a,Ge.memoizedState,t,n)},useTransition:function(){var t=Xf(da)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:g0,useId:X0,useHostTransitionStatus:Jf,useFormState:D0,useActionState:D0,useOptimistic:function(t,n){var a=sn();return Ge!==null?M0(a,Ge,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:qf,useCacheRefresh:j0,useEffectEvent:O0};function td(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),c=Ia(s);c.payload=n,a!=null&&(c.callback=a),n=Fa(t,c,s),n!==null&&($n(n,t,s),Bo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),c=Ia(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Fa(t,c,s),n!==null&&($n(n,t,s),Bo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Ia(a);s.tag=2,n!=null&&(s.callback=n),n=Fa(t,s,a),n!==null&&($n(n,t,a),Bo(n,t,a))}};function J0(t,n,a,s,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!wo(a,s)||!wo(c,f):!0}function $0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ed.enqueueReplaceState(n,n.state,null)}function Ur(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function tg(t){Gl(t)}function eg(t){console.error(t)}function ng(t){Gl(t)}function pc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function ig(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function nd(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){pc(t,n)},a}function ag(t){return t=Ia(t),t.tag=3,t}function rg(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=s.value;t.payload=function(){return c(f)},t.callback=function(){ig(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){ig(n,a,s),typeof c!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function SS(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?zc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===tc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Hd(t,s,c)),!1;case 22:return a.flags|=65536,s===tc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Hd(t,s,c)),!1}throw Error(r(435,a.tag))}return Hd(t,s,c),zc(),!1}if(me)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==Mf&&(t=Error(r(422),{cause:s}),Uo(pi(t,a)))):(s!==Mf&&(n=Error(r(423),{cause:s}),Uo(pi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=pi(s,a),c=nd(t.stateNode,s,c),Uf(t,c),an!==4&&(an=2)),!1;var f=Error(r(520),{cause:s});if(f=pi(f,a),Ko===null?Ko=[f]:Ko.push(f),an!==4&&(an=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=nd(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ya===null||!Ya.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=ag(c),rg(c,t,a,s),Uf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var id=Error(r(461)),fn=!1;function gn(t,n,a,s){n.child=t===null?c0(n,null,a,s):Nr(n,t.child,a,s)}function sg(t,n,a,s,c){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var A in s)A!=="ref"&&(v[A]=s[A])}else v=s;return Tr(n),s=Ff(t,n,a,v,f,c),A=Hf(),t!==null&&!fn?(Gf(t,n,c),ha(t,n,c)):(me&&A&&Yl(n),n.flags|=1,gn(t,n,s,c),n.child)}function og(t,n,a,s,c){if(t===null){var f=a.type;return typeof f=="function"&&!_f(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,lg(t,n,f,s,c)):(t=Xl(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!fd(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(v,s)&&t.ref===n.ref)return ha(t,n,c)}return n.flags|=1,t=oa(f,s),t.ref=n.ref,t.return=n,n.child=t}function lg(t,n,a,s,c){if(t!==null){var f=t.memoizedProps;if(wo(f,s)&&t.ref===n.ref)if(fn=!1,n.pendingProps=s=f,fd(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ha(t,n,c)}return ad(t,n,a,s,c)}function cg(t,n,a,s){var c=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~f}else s=0,n.child=null;return ug(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(n,f!==null?f.cachePool:null),f!==null?d0(n,f):Of(),h0(n);else return s=n.lanes=536870912,ug(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(Jl(n,f.cachePool),d0(n,f),Va(),n.memoizedState=null):(t!==null&&Jl(n,null),Of(),Va());return gn(t,n,c,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ug(t,n,a,s,c){var f=Rf();return f=f===null?null:{parent:cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Jl(n,null),Of(),h0(n),t!==null&&Er(t,n,s,!0),n.childLanes=c,null}function mc(t,n){return n=gc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function fg(t,n,a){return Nr(n,t.child,null,a),t=mc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function MS(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(s.mode==="hidden")return t=mc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Pf(n),(t=We)?(t=Bv(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Wm(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return mc(n,s)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Pf(n),c)if(n.flags&256)n.flags&=-257,n=fg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||Er(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Ha.current===null){if(s=je,s!==null&&(v=Q(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,yr(t,v),$n(s,t,v),id;zc()}n=fg(t,n,a)}else t=f.treeContext,We=xi(v.nextSibling),Mn=n,me=!0,La=null,vi=!1,t!==null&&Km(n,t),n=mc(n,s),n.flags|=134221824;return n}return t=oa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function vs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ad(t,n,a,s,c){return Tr(n),a=Ff(t,n,a,s,void 0,c),s=Hf(),t!==null&&!fn?(Gf(t,n,c),ha(t,n,c)):(me&&s&&Yl(n),n.flags|=1,gn(t,n,a,c),n.child)}function dg(t,n,a,s,c,f){return Tr(n),n.updateQueue=null,a=m0(n,s,a,c),p0(t),s=Hf(),t!==null&&!fn?(Gf(t,n,f),ha(t,n,f)):(me&&s&&Yl(n),n.flags|=1,gn(t,n,a,f),n.child)}function hg(t,n,a,s,c){if(Tr(n),n.stateNode===null){var f=os,v=a.contextType;typeof v=="object"&&v!==null&&(f=wn(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ed,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Nf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?wn(v):os,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(td(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&ed.enqueueReplaceState(f,f.state,null),Fo(n,s,f,c),Io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,B=Ur(a,A);f.props=B;var Z=f.context,rt=a.contextType;v=os,typeof rt=="object"&&rt!==null&&(v=wn(rt));var pt=a.getDerivedStateFromProps;rt=typeof pt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,rt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||Z!==v)&&$0(n,f,s,v),Ba=!1;var j=n.memoizedState;f.state=j,Fo(n,s,f,c),Io(),Z=n.memoizedState,A||j!==Z||Ba?(typeof pt=="function"&&(td(n,a,pt,s),Z=n.memoizedState),(B=Ba||J0(n,a,B,s,j,Z,v))?(rt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),f.props=s,f.state=Z,f.context=v,s=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Df(t,n),v=n.memoizedProps,rt=Ur(a,v),f.props=rt,pt=n.pendingProps,j=f.context,Z=a.contextType,B=os,typeof Z=="object"&&Z!==null&&(B=wn(Z)),A=a.getDerivedStateFromProps,(Z=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==pt||j!==B)&&$0(n,f,s,B),Ba=!1,j=n.memoizedState,f.state=j,Fo(n,s,f,c),Io();var it=n.memoizedState;v!==pt||j!==it||Ba||t!==null&&t.dependencies!==null&&Ql(t.dependencies)?(typeof A=="function"&&(td(n,a,A,s),it=n.memoizedState),(rt=Ba||J0(n,a,rt,s,j,it,B)||t!==null&&t.dependencies!==null&&Ql(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,it,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,it,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),f.props=s,f.state=it,f.context=B,s=rt):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,vs(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Nr(n,t.child,null,c),n.child=Nr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=ha(t,n,c),t}function pg(t,n,a,s){return Mr(),n.flags|=256,gn(t,n,a,s),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:i0()}}function od(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function mg(t,n,a){var s=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(c?Ga(n):Va(),(t=We)?(t=Bv(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Wm(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw Oa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,c?(Va(),c=n.mode,f=gc({mode:"hidden",children:f},c),s=Sr(s,c,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=sd(a),s.childLanes=od(t,v,a),n.memoizedState=rd,ko(null,s)):(Ga(n),ld(n,f))}var A=t.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return bS(t,n,f,v,s,B,A,a)}return c?(Va(),c=s.fallback,f=n.mode,A=t.child,B=A.sibling,s=oa(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,B!==null?c=oa(B,c):(c=Sr(c,f,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,ko(null,s),s=n.child,c=t.child.memoizedState,c===null?c=sd(a):(f=c.cachePool,f!==null?(A=cn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=i0(),c={baseLanes:c.baseLanes|a,cachePool:f}),s.memoizedState=c,s.childLanes=od(t,v,a),n.memoizedState=rd,ko(t.child,s)):(Ga(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ld(t,n){return n=gc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function gc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return Nr(n,t.child,null,a),t=ld(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function bS(t,n,a,s,c,f,v,A){if(a)return n.flags&256?(Ga(n),n.flags&=-257,vc(t,n,A)):n.memoizedState!==null?(Va(),n.child=t.child,n.flags|=128,null):(Va(),f=c.fallback,v=n.mode,c=gc({mode:"visible",children:c.children},v),f=Sr(f,v,A,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Nr(n,t.child,null,A),c=n.child,c.memoizedState=sd(A),c.childLanes=od(t,s,A),n.memoizedState=rd,ko(null,c));if(Ga(n),sh(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Uo({value:c,source:null,stack:null})),vc(t,n,A)}if(fn||Er(t,n,A,!1),s=(A&t.childLanes)!==0,fn||s){if(Ha.current!==null)return vc(t,n,A);if(s=je,s!==null&&(c=Q(s,A),c!==0&&c!==v.retryLane))throw v.retryLane=c,yr(t,c),$n(s,t,c),id;return rh(f)||zc(),vc(t,n,A)}return rh(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,We=xi(f.nextSibling),Mn=n,me=!0,La=null,vi=!1,t!==null&&Km(n,t),n=ld(n,c.children),n.flags|=134221824,n)}function gg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Zl(t.return,n,a)}function vg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ac(a)===null&&(n=t),t=t.sibling}return n}function _c(t,n,a,s,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function cd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ud(t,n,a){var s=n.pendingProps,c=s.revealOrder,f=s.tail;s=s.children;var v=Dn.current;if(n.flags&128)return Ho(n,v),null;var A=(v&2)!==0;if(A?(v=v&1|2,n.flags|=128):v&=1,Ho(n,v),c==="backwards"&&t!==null?(cd(t),gn(t,n,s,a),cd(t)):gn(t,n,s,a),s=me?Do:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&gg(t,a,n);else if(t.tag===19)gg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=vg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,cd(n)),_c(n,!0,c,null,f,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ac(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}_c(n,!0,a,null,f,s);break;case"together":_c(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=vg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),_c(n,!1,c,a,f,s)}return n.child}function _g(t,n,a){var s=n.pendingProps;return za(n,n.type,s.value),gn(t,n,s.children,a),n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Ql(t)))}function ES(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),za(n,cn,t.memoizedState.cache),Mr();break;case 27:case 5:St(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ga(n),n.flags|=128,null;s=Er(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?mg(t,n,a):(Ga(n),t=ha(t,n,a),t!==null?t.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return ud(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Er(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return ud(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ho(n,Dn.current),s)break;return null;case 22:return n.lanes=0,cg(t,n,a,n.pendingProps);case 24:za(n,cn,t.memoizedState.cache)}return ha(t,n,a)}function xg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!fd(t,a)&&(n.flags&128)===0)return fn=!1,ES(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&Qm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")_f(t)?(s=Ur(t,s),n.tag=1,n=hg(null,n,t,s,a)):(n.tag=0,n=ad(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===X){n.tag=11,n=sg(null,n,t,s,a);break t}else if(c===xt){n.tag=14,n=og(null,n,t,s,a);break t}else if(c===ut){n.tag=10,n.type=t,n=_g(null,n,a);break t}}throw n=qt(t)||t,Error(r(306,n,""))}}return n;case 0:return ad(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Ur(s,n.pendingProps),hg(t,n,s,c,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;c=f.element,Df(t,n),Fo(n,s,null,a);var v=n.memoizedState;if(s=v.cache,za(n,cn,s),s!==f.cache&&Tf(n,[cn],a,!0),Io(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=pg(t,n,s,a);break t}else if(s!==c){c=pi(Error(r(424)),n),Uo(c),n=pg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=xi(t.firstChild),Mn=n,me=!0,La=null,vi=!0,a=c0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Mr(),s===c){n=ha(t,n,a);break t}gn(t,n,s,a)}n=n.child}return n;case 26:return vs(t,n),t===null?(a=kv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=bv(n.type,n.pendingProps,z.current,n)):n.memoizedState=kv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&me&&(s=n.stateNode=Hv(n.type,n.pendingProps,z.current),Mn=n,vi=!0,c=We,Qa(n.type)?(oh=c,We=xi(s.firstChild)):We=c),gn(t,n,n.pendingProps.children,a),vs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((c=s=We)&&(s=_1(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,Mn=n,We=xi(s.firstChild),vi=!1,c=!0):c=!1),c||Oa(n)),St(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,s=f.children,Jd(c,f)?s=null:v!==null&&Jd(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=Ff(t,n,hS,null,null,a),zs._currentValue=c),vs(t,n),gn(t,n,s,a),n.child;case 6:return t===null&&me&&((t=a=We)&&(a=x1(a,n.pendingProps,vi),a!==null?(n.stateNode=a,Mn=n,We=null,t=!0):t=!1),t||Oa(n)),null;case 13:return mg(t,n,a);case 4:return at(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Nr(n,null,s,a):gn(t,n,s,a),n.child;case 11:return sg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,vs(t,n),gn(t,n,s,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return _g(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Tr(n),c=wn(c),s=s(c),n.flags|=1,gn(t,n,s,a),n.child;case 14:return og(t,n,n.type,n.pendingProps,a);case 15:return lg(t,n,n.type,n.pendingProps,a);case 19:return ud(t,n,a);case 31:return MS(t,n,a);case 22:return cg(t,n,a,n.pendingProps);case 24:return Tr(n),s=wn(cn),t===null?(c=Rf(),c===null&&(c=je,f=Af(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:s,cache:c},Nf(n),za(n,cn,c)):((t.lanes&a)!==0&&(Df(t,n),Fo(n,null,null,a),Io()),c=t.memoizedState,f=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),za(n,cn,s)):(s=f.cache,za(n,cn,s),s!==c.cache&&Tf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Yl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:vs(t,n),gn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function pa(t){t.flags|=4}function dd(t,n,a,s,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Wv(n,s):Wv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(tv())t.flags|=8192;else throw wr=tc,wf}else t.flags&=-16777217}function yg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Zv(n))if(tv())t.flags|=8192;else throw wr=tc,wf}function xc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nl():536870912,t.lanes|=n,Ms|=n)}function Xo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function TS(t,n,a){var s=n.pendingProps;switch(Sf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ua(cn),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(us(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bf())),Ze(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(pa(n),f!==null?(Ze(n),yg(n,f)):(Ze(n),dd(n,c,null,s,a))):f?f!==t.memoizedState?(pa(n),Ze(n),yg(n,f)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&pa(n),Ze(n),dd(n,c,t,s,a)),null;case 27:if(mt(n),a=z.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=Se.current,us(n)?Jm(n):(t=Hv(c,s,a),n.stateNode=t,pa(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(f=Se.current,us(n))Jm(n);else{var v=nl(z.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(c,{is:s.is}):v.createElement(c)}}f[Et]=n,f[Dt]=s;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Ln(f,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&pa(n)}}return Ze(n),n.subtreeFlags&=-33554433,dd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=z.current,us(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=Mn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[Et]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||xv(t.nodeValue,a)),t||Oa(n,!0)}else t=nl(t).createTextNode(s),t[Et]=n,n.stateNode=t}return Ze(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=us(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Et]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else a=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ze(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=us(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Et]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),c=!1}else c=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),xc(n,n.updateQueue),Ze(n),null);case 4:return vt(),t===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return ua(n.type),Ze(n),null;case 19:if(Bf(n),s=n.memoizedState,s===null)return Ze(n),null;if(c=(n.flags&128)!==0,f=s.rendering,f===null)if(c)Xo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ac(t),f!==null){for(n.flags|=128,Xo(s,!1),t=f.updateQueue,n.updateQueue=t,xc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ym(a,t),a=a.sibling;return Ho(n,Dn.current&1|2),me&&la(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&k()>Dc&&(n.flags|=128,c=!0,Xo(s,!1),n.lanes=4194304)}else{if(!c)if(t=ac(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,xc(n,t),Xo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!me)return Ze(n),null}else 2*k()-s.renderingStartTime>Dc&&a!==536870912&&(n.flags|=128,c=!0,Xo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=k(),t.sibling=null,f=Dn.current,f=c?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||me?Ho(n,f):(a=f,Rt(Nn,n),Rt(Dn,a),Bn===null&&(Bn=n)),me&&la(n,s.treeForkCount),t}return Ze(n),null;case 22:case 23:return ai(n),zf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&xc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Kt(Cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(cn),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(r(156,n.tag))}function AS(t,n){switch(Sf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(cn),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return ua(n.type),null;case 22:case 23:return ai(n),zf(),t!==null&&Kt(Cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(cn),null;case 25:return null;default:return null}}function Sg(t,n){switch(Sf(n),n.tag){case 3:ua(cn),vt();break;case 26:case 27:case 5:mt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Bf(n);break;case 10:ua(n.type);break;case 22:case 23:ai(n),zf(),t!==null&&Kt(Cr);break;case 24:ua(cn)}}function jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==c)}}catch(A){Ie(n,n.return,A)}}function qa(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var f=c.next;s=f;do{if((s.tag&t)===t){var v=s.inst,A=v.destroy;if(A!==void 0){v.destroy=void 0,c=n;var B=a,Z=A;try{Z()}catch(rt){Ie(c,B,rt)}}}s=s.next}while(s!==f)}}catch(rt){Ie(n,n.return,rt)}}function Mg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{f0(n,a)}catch(s){Ie(t,t.return,s)}}}function bg(t,n,a){a.props=Ur(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ie(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,f=ra(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Nv(f)),s=c.ref;break;case 7:if(t.stateNode===null){var v=new ci(t);m(t.child,!1,g1,v,void 0,void 0),t.stateNode=v}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){Ie(t,n,A)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){Ie(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ie(t,n,c)}else a.current=null}function yc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Pv(t.stateNode,n[a])}function Eg(t){for(var n=t.return;n!==null&&(pd(n)&&Pv(t.stateNode,n.stateNode),!hd(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(pd(n)&&v1(t.stateNode,n.stateNode),!hd(n));)n=n.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){Ie(t,t.return,c)}}function gd(t,n,a){try{var s=t.stateNode;JS(s,t.type,a,n),s[Dt]=n}catch(c){Ie(t,t.return,c)}}function Tg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function vd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Tg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _d(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),yc(t,s),De=!0;else if(c!==4&&(c===27&&(yc(t,s),s=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(_d(t,n,a,s),t=t.sibling;t!==null;)_d(t,n,a,s),t=t.sibling}function Sc(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),yc(t,s),De=!0;else if(c!==4&&(c===27&&(yc(t,s),s=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Sc(t,n,a,s),t=t.sibling;t!==null;)Sc(t,n,a,s),t=t.sibling}function Ag(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,s,a),n[Et]=t,n[Dt]=a}catch(f){Ie(t,t.return,f)}}var Mc=!1,ri=null;function Cg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Mc=!0)}var qi=null;function Rg(){var t=qi;return qi=null,t}var Qn=0;function _s(t,n,a,s,c){return Qn=0,wg(t.child,n,a,s,c)}function wg(t,n,a,s,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(s!==null){var A=eh(v);s.push(A),A.view&&(f=!0)}else f||eh(v).view&&(f=!0);Mc=!0,Rv(v,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||wg(t.child,n,a,s,c)&&(f=!0));t=t.sibling}return f}function ki(t,n){for(;t!==null;)t.tag===5?wv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function bc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(bc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(_s(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function xd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=ra(s,a),f=sa(s.default,a.paired?s.share:s.enter);f!=="none"?_s(t,c,f,null,!1)?(bc(t),a.paired||n||As(t,s.onEnter)):ki(t.child,!1):bc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t,n),t=t.sibling;else bc(t)}function yd(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var f=sa(a.default,a.share);if(f!=="none"&&(_s(t,s,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,As(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}yd(t)}t=t.sibling}}}function Sd(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),s=ri!==null?ri.get(a):void 0,c=sa(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(_s(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,ri.delete(a),As(t,n.onShare)):As(t,n.onExit):ki(t.child,!1)),ri!==null&&yd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sd(t),t=t.sibling;else ri!==null&&yd(t)}function Ng(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&_s(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ng(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}Md(t)}t=t.sibling}}function Ec(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ec(t),t=t.sibling;else Md(t)}function Dg(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Dg(t),t=t.sibling}function bd(t,n,a,s,c,f,v){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Qn<f.length){var Z=f[Qn],rt=eh(B);(Z.view||rt.view)&&(A=!0);var pt;if(pt=(t.flags&4)===0)if(rt.clip)pt=!0;else{pt=Z.rect;var j=rt.rect;pt=pt.y!==j.y||pt.x!==j.x||pt.height!==j.height||pt.width!==j.width}pt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Rv(B,Qn===0?a:a+"_"+Qn,c),A&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(B,Qn===0?s:s+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:bd(t,n.child,a,s,c,f,v)&&(A=!0));n=n.sibling}return A}function Ug(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=ra(a,s),f=sa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;Qn=0,c=bd(s,A,c,c,f,v,!1),(t.flags&4)!==0&&c&&As(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ug(t);t=t.sibling}}var bn=!1,Oe=!1,Xi=!1,Ed=!1,Lg=typeof WeakSet=="function"?WeakSet:Set,En=null,ji=!1,Wo=!1,Tc=!1,Td=!1;function CS(t,n,a){if(t=t.containerInfo,Qd=Ps,t=Bm(t),ff(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var A=0,B=-1,Z=-1,rt=0,pt=0,j=t,it=null;e:for(;;){for(var wt;j!==s||f!==0&&j.nodeType!==3||(B=A+f),j!==v||c!==0&&j.nodeType!==3||(Z=A+c),j.nodeType===3&&(A+=j.nodeValue.length),(wt=j.firstChild)!==null;)it=j,j=wt;for(;;){if(j===t)break e;if(it===s&&++rt===f&&(B=A),it===v&&++pt===c&&(Z=A),(wt=j.nextSibling)!==null)break;j=it,it=j.parentNode}j=wt}s=B===-1||Z===-1?null:{start:B,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Kd={focusedElem:t,selectionRange:s},Ps=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&Sd(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Cg(t),Ac(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Sd(s),Ac(a);continue}else if(s!==null&&s.memoizedState!==null){a&&Cg(t),Ac(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&Ng(t),Ac(a))}}ri=null}function Ac(t){for(;En!==null;){var n=En,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var v=Ur(n.type,c);a=f.getSnapshotBeforeUpdate(v,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ie(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ah(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ah(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ra(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=sa(c.default,c.update),c!=="none"&&_s(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function Og(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),s&4&&jo(5,a);break;case 1:if(Yi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ie(a,a.return,v)}else{var c=Ur(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ie(a,a.return,v)}}s&64&&Mg(a),s&512&&Vi(a,a.return);break;case 3:if(Yi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{f0(t,n)}catch(v){Ie(a,a.return,v)}}break;case 27:n===null&&s&4&&Ag(a);case 26:case 5:Yi(t,a),n===null&&s&4&&md(a),s&512&&Vi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),s&4&&Ig(t,a);break;case 13:Yi(t,a),s&4&&Fg(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=FS.bind(null,a),y1(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var f=n!==null&&n.memoizedState!==null||Oe;n=bn,c=Oe,bn=s,(Oe=f)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ri(t,a,s)):Yi(t,a),bn=n,Oe=c}break;case 30:Yi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Yi(t,a)}}function Ad(t,n){for(t=t.child;t!==null;)zg(t,n),t=t.sibling}function zg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){Ie(t,t.return,B)}Cd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(B){Ie(t,t.return,B)}break;case 18:try{var A=t.stateNode;n?Cv(A,!0):Cv(t.stateNode,!1)}catch(B){Ie(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Ad(t,n);break;default:Ad(t,n)}}function Cd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:zg(a,s);break t;case 22:a.memoizedState===null&&Cd(a,s);break t;default:Cd(a,s)}}t=t.sibling}}function Pg(t){var n=t.alternate;n!==null&&(t.alternate=null,Pg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&_e(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Kn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)Bg(t,n,a),a=a.sibling}function Bg(t,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Oe||Un(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Un(a,n),Yo(a);var s=tn,c=Kn;Qa(a.type)&&(tn=a.stateNode,Kn=!1),Ai(t,n,a),Gv(a.stateNode,a.type,a.memoizedProps),tn=s,Kn=c;break;case 5:Oe||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),s=tn,c=Kn,tn=null,Ai(t,n,a),tn=s,Kn=c,tn!==null)if(Kn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),De=!0}catch(f){Ie(a,n,f)}else try{tn.removeChild(a.stateNode),De=!0}catch(f){Ie(a,n,f)}break;case 18:tn!==null&&(Kn?(t=tn,Av(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Bs(t)):Av(tn,a.stateNode));break;case 4:s=tn,c=Kn,tn=a.stateNode.containerInfo,Kn=!0,Ai(t,n,a),tn=s,Kn=c;break;case 0:case 11:case 14:case 15:qa(2,a,n),Oe||qa(4,a,n),Ai(t,n,a);break;case 1:Oe||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&bg(a,n,s)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,Ai(t,n,a),Oe=s;break;case 30:Un(a,n),Ai(t,n,a);break;case 7:Oe||Un(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function Ig(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(a){Ie(n,n.return,a)}}}function Fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(a){Ie(n,n.return,a)}}function RS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Lg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Lg),n;default:throw Error(r(435,t.tag))}}function Cc(t,n){var a=RS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=HS.bind(null,t,s);s.then(c,c)}})}function qn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var f=s[c],v=t,A=n,B=A;t:for(;B!==null;){switch(B.tag){case 27:if(Qa(B.type)){tn=B.stateNode,Kn=!1;break t}break;case 5:tn=B.stateNode,Kn=!1;break t;case 3:case 4:tn=B.stateNode.containerInfo,Kn=!0;break t}B=B.return}if(tn===null)throw Error(r(160));Bg(v,A,f),tn=null,Kn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Hg(n,t,a),n=n.sibling}var Ci=null;function Hg(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var v=s[f];v.ref.impl=v.nextImpl}qn(n,t,a),kn(t),c&4&&(qa(3,t,t.return),jo(3,t),qa(5,t,t.return));break;case 1:qn(n,t,a),kn(t),c&512&&(Oe||s===null||Un(s,s.return)),c&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ci,qn(n,t,a),kn(t),c&512&&(Oe||s===null||Un(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=bv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Ye]||s[Et]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Ln(s,n,a),s[Et]=t,Ke(s),n=s;break t;case"link":if(f=Yv("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}s=c.createElement(n),Ln(s,n,a),c.head.appendChild(s);break;case"meta":if(f=Yv("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}s=c.createElement(n),Ln(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Et]=t,Ke(s),n=s}t.stateNode=n}else bn||fh(f,t.type,t.stateNode);else t.stateNode=jv(f,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):c.count--,a===null?bn||fh(f,t.type,t.stateNode):jv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gd(t,t.memoizedProps,s.memoizedProps);break;case 27:qn(n,t,a),kn(t),c&512&&(Oe||s===null||Un(s,s.return)),s!==null&&c&4&&gd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Xi,Xi=!1,qn(n,t,a),Xi=f,kn(t),c&512&&(Oe||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{ts(n,""),De=!0}catch(rt){Ie(t,t.return,rt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,gd(t,n,s!==null?s.memoizedProps:n)),c&1024&&(Ed=!0);break;case 6:if(qn(n,t,a),kn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(rt){Ie(t,t.return,rt)}}break;case 3:if(De=!1,Vc=null,f=Ci,Ci=il(n.containerInfo),qn(n,t,a),Ci=f,kn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Bs(n.containerInfo)}catch(rt){Ie(t,t.return,rt)}Ed&&(Ed=!1,Gg(t)),De=!1;break;case 4:c=Xi,Xi=bn,s=om(),f=Ci,Ci=il(t.stateNode.containerInfo),qn(n,t,a),kn(t),Ci=f,De&&Wo&&(Tc=!0),De=s,Xi=c;break;case 12:qn(n,t,a),kn(t);break;case 31:qn(n,t,a),kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cc(t,n)));break;case 13:qn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nc=k()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cc(t,n)));break;case 22:f=t.memoizedState!==null,v=s!==null&&s.memoizedState!==null;var A=bn,B=Oe,Z=Xi;bn=A||f,Xi=Z||f,Oe=B||v,qn(n,t,a),Oe=B,Xi=Z,bn=A,kn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||v||bn||Oe||(n=v||Oe,a=bn,s=Oe,bn=f||bn,Oe=n,ka(t,2),bn=a,Oe=s),!f&&Xi||Ad(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Cc(t,a))));break;case 19:qn(n,t,a),kn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cc(t,n)));break;case 30:c&512&&(Oe||s===null||Un(s,s.return)),c=om(),f=Wo,v=(a&335544064)===a,A=t.memoizedProps,Wo=v&&sa(A.default,A.update)!=="none",qn(n,t,a),kn(t),v&&s!==null&&De&&(t.flags|=4),Wo=f,De=c;break;case 21:break;case 7:c&512&&(Oe||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:qn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Tg(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(pd(c)){var f=c.stateNode;s===null?s=[f]:s.push(f)}if(hd(c))break;c=c.return}var v=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,B=vd(t);Sc(t,B,A,v);break;case 5:var Z=a.stateNode;a.flags&32&&(ts(Z,""),a.flags&=-33);var rt=vd(t);Sc(t,rt,Z,v);break;case 3:case 4:var pt=a.stateNode.containerInfo,j=vd(t);_d(t,j,pt,v);break;default:throw Error(r(161))}}catch(it){Ie(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Gg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Gg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ps=!0,n.reset(),Ps=!1),t=t.sibling}}function xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vg(n,t),n=n.sibling;else Ug(n)}function Vg(t,n){var a=t.alternate;if(a===null)xd(t,!1);else switch(t.tag){case 3:if(Td=ji=!1,Rg(),xs(n,t),!ji&&!Tc){if(t=qi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];wv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Td=!0}qi=null;break;case 5:xs(n,t);break;case 4:s=ji,ji=!1,xs(n,t),ji&&(Tc=!0),ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xd(t,!1):xs(n,t));break;case 30:s=ji,c=Rg(),ji=!1,xs(n,t),ji&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=ra(f,v),v=ra(a.memoizedProps,v);var A=sa(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=bd(t,a,n,v,A,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(As(t,t.memoizedProps.onUpdate),qi=c):c!==null&&(c.push.apply(c,qi),qi=c),ji=(t.flags&32)!==0?!0:s;break;default:xs(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Og(t,n.alternate,n),n=n.sibling}function ka(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),ka(a,s);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&bg(a,a.return,c),ka(a,s);break;case 27:(s&2)!==0&&Gv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),ka(a,s);break;case 6:Yo(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Oe||c.parentNode.removeChild(c),ka(a,s);break;case 22:a.memoizedState===null&&ka(a,s);break;case 30:Un(a,a.return),ka(a,s);break;case 7:Un(a,a.return);default:ka(a,s)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,f=n,v=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ri(c,f,a),jo(4,f);break;case 1:if(Ri(c,f,a),s=f,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(rt){Ie(s,s.return,rt)}if(s=f,c=s.updateQueue,c!==null){var B=s.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)u0(Z[c],B)}catch(rt){Ie(s,s.return,rt)}}A&&v&64&&Mg(f),Vi(f,f.return);break;case 27:(a&2)!==0&&Ag(f);case 5:f.tag!==5&&f.tag!==27||Eg(f),Ri(c,f,a),A&&s===null&&v&4&&md(f),Vi(f,f.return);break;case 6:Eg(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||bn||fh(il(B.ownerDocument),f.type,B),Ri(c,f,a),A&&s===null&&v&4&&md(f),Vi(f,f.return);break;case 12:Ri(c,f,a);break;case 31:Ri(c,f,a),A&&v&4&&Ig(c,f);break;case 13:Ri(c,f,a),A&&v&4&&Fg(c,f);break;case 22:f.memoizedState===null&&Ri(c,f,a),Vi(f,f.return);break;case 30:Ri(c,f,a),Vi(f,f.return);break;case 7:Vi(f,f.return);default:Ri(c,f,a)}n=n.sibling}}function Rd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function _i(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)qg(t,n,a,s),n=n.sibling;else c&&Dg(n)}function qg(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ec(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,s),f&2048&&jo(9,n);break;case 1:_i(t,n,a,s);break;case 3:_i(t,n,a,s),c&&Td&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){_i(t,n,a,s),f=n.stateNode;try{var v=n.memoizedProps,A=v.id,B=v.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else _i(t,n,a,s);break;case 31:_i(t,n,a,s);break;case 13:_i(t,n,a,s);break;case 23:break;case 22:v=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Ec(A),v._visibility&2?_i(t,n,a,s):Zo(t,n)):(c&&A!==null&&A.memoizedState!==null&&Ec(n),v._visibility&2?_i(t,n,a,s):(v._visibility|=2,ys(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Rd(A,n);break;case 24:_i(t,n,a,s),f&2048&&wd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ki(f.child,!0),ki(n.child,!0))),_i(t,n,a,s);break;default:_i(t,n,a,s)}}function ys(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,A=a,B=s,Z=v.flags;switch(v.tag){case 0:case 11:case 15:ys(f,v,A,B,c),jo(8,v);break;case 23:break;case 22:var rt=v.stateNode;v.memoizedState!==null?rt._visibility&2?ys(f,v,A,B,c):Zo(f,v):(rt._visibility|=2,ys(f,v,A,B,c)),c&&Z&2048&&Rd(v.alternate,v);break;case 24:ys(f,v,A,B,c),c&&Z&2048&&wd(v.alternate,v);break;default:ys(f,v,A,B,c)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:Zo(a,s),c&2048&&Rd(s.alternate,s);break;case 24:Zo(a,s),c&2048&&wd(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var Lr=8192;function Or(t,n,a){if(t.subtreeFlags&Lr)for(t=t.child;t!==null;)kg(t,n,a),t=t.sibling}function kg(t,n,a){switch(t.tag){case 26:Or(t,n,a),t.flags&Lr&&(t.memoizedState!==null?O1(a,Ci,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Kv(a,t)));break;case 5:Or(t,n,a),t.flags&Lr&&(t=t.stateNode,(n&335544128)===n&&Kv(a,t));break;case 3:case 4:var s=Ci;Ci=il(t.stateNode.containerInfo),Or(t,n,a),Ci=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Lr,Lr=16777216,Or(t,n,a),Lr=s):Or(t,n,a));break;case 30:if((t.flags&Lr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,ri===null&&(ri=new Map),ri.set(s,c)}Or(t,n,a);break;default:Or(t,n,a)}}function Xg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Yg(s,t)}Xg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jg(t),t=t.sibling}function jg(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&qa(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Rc(t)):Qo(t);break;default:Qo(t)}}function Rc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Yg(s,t)}Xg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Rc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Rc(n));break;default:Rc(n)}t=t.sibling}}function Yg(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var c=s.sibling,f=s.return;if(Pg(s),s===a){En=null;break t}if(c!==null){c.return=f,En=c;break t}En=f}}}var wS={getCacheForType:function(t){var n=wn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(cn).controller.signal}},NS=typeof WeakMap=="function"?WeakMap:Map,Le=0,je=null,xe=null,be=0,Be=0,si=null,Xa=!1,Ss=!1,Nd=!1,ma=0,an=0,ja=0,zr=0,wc=0,oi=0,Ms=0,Ko=null,Jn=null,Dd=!1,Nc=0,Wg=0,Dc=1/0,Uc=null,Ya=null,en=0,wi=null,Pr=null,Wi=0,Ud=0,Ld=null,Zg=null,bs=null,Es=null,Ts=null,Jo=0,Lc=null;function li(){return(Le&2)!==0&&be!==0?be&-be:Ct.T!==null?qd():J()}function Qg(){if(oi===0)if((be&536870912)===0||me){var t=gr;gr<<=1,(gr&3932160)===0&&(gr=262144),oi=t}else oi=536870912;return t=Nn.current,t!==null&&(t.flags|=32),oi}function As(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Nv(ra(t.memoizedProps,a))),Es===null&&(Es=[]),Es.push(n.bind(null,s))}}function $n(t,n,a){(t===je&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Wa(t,be,oi,!1)),vr(t,a),((Le&2)===0||t!==je)&&(t===je&&((Le&2)===0&&(zr|=a),an===4&&Wa(t,be,oi,!1)),Zi(t))}function Kg(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),c=s?LS(t,n):zd(t,n,!0),f=s;do{if(c===0){Ss&&!s&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!DS(a)){c=zd(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var A=t;c=Ko;var B=A.current.memoizedState.isDehydrated;if(B&&(Cs(A,v).flags|=256),v=zd(A,v,!1),v!==2&&v!==6){if(Nd&&!B){A.errorRecoveryDisabledLanes|=f,zr|=f,c=4;break t}f=Jn,Jn=c,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){Cs(t,0),Wa(t,n,0,!0);break}t:{switch(s=t,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(s,n,oi,!Xa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Nc+300-k(),10<c)){if(Wa(s,n,oi,!Xa),ea(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=th(Jg.bind(null,s,a,Jn,Uc,Dd,n,oi,zr,Ms,Xa,f,"Throttled",-0,0),c);break t}Jg(s,a,Jn,Uc,Dd,n,oi,zr,Ms,Xa,f,null,-0,0)}}break}while(!0);Zi(t)}function Jg(t,n,a,s,c,f,v,A,B,Z,rt,pt,j,it){t.timeoutHandle=-1;var wt=n.subtreeFlags,kt=(f&335544064)===f;if(pt=null,(kt||wt&8192||(wt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ri=null,kg(n,f,pt),kt&&(wt=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=sl.bind(wt),kt.finished.then(wt,wt))),wt=(f&62914560)===f?Nc-k():(f&4194048)===f?Wg-k():0,wt=z1(pt,wt),wt!==null)){Wi=f,t.cancelPendingCommit=wt(sv.bind(null,t,n,f,a,s,c,v,A,B,Z,rt,pt,null,j,it)),Wa(t,f,v,!Z);return}sv(t,n,f,a,s,c,v,A,B,Z,rt,pt)}function DS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],f=c.getSnapshot;c=c.value;try{if(!ii(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,s){n=yo(t,n),n&=~wc,n&=~zr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var f=31-zn(c),v=1<<f;s[f]=-1,c&=~v}a!==0&&Dl(t,a,n)}function Oc(){return(Le&6)===0?($o(0),!1):!0}function Od(){if(xe!==null){if(Be===0)var t=xe.return;else t=xe,ca=br=null,Vf(t),hs=null,Po=0,t=xe;for(;t!==null;)Sg(t.alternate,t),t=t.return;xe=null}}function Cs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,e1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Od(),je=t,xe=a=oa(t.current,null),be=n,Be=0,si=null,Xa=!1,Ss=Ra(t,n),Nd=!1,Ms=oi=wc=zr=ja=an=0,Jn=Ko=null,Dd=!1,ma=yo(t,n),Vl(),a}function $g(t,n){fe=null,Ct.H=hc,n===ds||n===$l?(n=s0(),Be=3):n===wf?(n=s0(),Be=4):Be=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,xe===null&&(an=1,pc(t,pi(n,t.current)))}function tv(){var t=Nn.current;return t===null?!0:(be&4194048)===be?Bn===null:(be&62914560)===be||(be&536870912)!==0?t===Bn:!1}function ev(){var t=Ct.H;return Ct.H=hc,t===null?hc:t}function nv(){var t=Ct.A;return Ct.A=wS,t}function zc(){an=4,Xa||(be&4194048)!==be&&Nn.current!==null||(Ss=!0),(ja&134217727)===0&&(zr&134217727)===0||je===null||Wa(je,be,oi,!1)}function zd(t,n,a){var s=Le;Le|=2;var c=ev(),f=nv();(je!==t||be!==n)&&(Uc=null,Cs(t,n)),n=!1;var v=an;t:do try{if(Be!==0&&xe!==null){var A=xe,B=si;switch(Be){case 8:Od(),v=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var Z=Be;if(Be=0,si=null,Rs(t,A,B,Z),a&&Ss){v=0;break t}break;default:Z=Be,Be=0,si=null,Rs(t,A,B,Z)}}US(),v=an;break}catch(rt){$g(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ca=br=null,Le=s,Ct.H=c,Ct.A=f,xe===null&&(je=null,be=0,Vl()),v}function US(){for(;xe!==null;)iv(xe)}function LS(t,n){var a=Le;Le|=2;var s=ev(),c=nv();je!==t||be!==n?(Uc=null,Dc=k()+500,Cs(t,n)):Ss=Ra(t,n);t:do try{if(Be!==0&&xe!==null){n=xe;var f=si;e:switch(Be){case 1:Be=0,si=null,Rs(t,n,f,1);break;case 2:case 9:if(a0(f)){Be=0,si=null,av(n);break}n=function(){Be!==2&&Be!==9||je!==t||(Be=7),Zi(t)},f.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:a0(f)?(Be=0,si=null,av(n)):(Be=0,si=null,Rs(t,n,f,7));break;case 5:var v=null;switch(xe.tag){case 26:v=xe.memoizedState;case 5:case 27:var A=xe;if(v?Zv(v):A.stateNode.complete){Be=0,si=null;var B=A.sibling;if(B!==null)xe=B;else{var Z=A.return;Z!==null?(xe=Z,Pc(Z)):xe=null}break e}}Be=0,si=null,Rs(t,n,f,5);break;case 6:Be=0,si=null,Rs(t,n,f,6);break;case 8:Od(),an=6;break t;default:throw Error(r(462))}}OS();break}catch(rt){$g(t,rt)}while(!0);return ca=br=null,Ct.H=s,Ct.A=c,Le=a,xe!==null?0:(je=null,be=0,Vl(),an)}function OS(){for(;xe!==null&&!ue();)iv(xe)}function iv(t){var n=xg(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Pc(t):xe=n}function av(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=dg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=dg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Vf(n);var s=n;s===Mn&&(me?(Wl(s),s.tag===5&&s.stateNode!=null&&(We=s.stateNode)):(Wl(s),me=!0));default:Sg(a,n),n=xe=Ym(n,ma),n=xg(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Pc(t):xe=n}function Rs(t,n,a,s){ca=br=null,Vf(n),hs=null,Po=0;var c=n.return;try{if(SS(t,c,n,a,be)){an=1,pc(t,pi(a,t.current)),xe=null;return}}catch(f){if(c!==null)throw xe=c,f;an=1,pc(t,pi(a,t.current)),xe=null;return}n.flags&32768?(me||s===1?t=!0:Ss||(be&536870912)!==0?t=!1:(Xa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),rv(n,t)):Pc(n)}function Pc(t){var n=t;do{if((n.flags&32768)!==0){rv(n,Xa);return}t=n.return;var a=TS(n.alternate,n,ma);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);an===0&&(an=5)}function rv(t,n){do{var a=AS(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);an=6,xe=null}function sv(t,n,a,s,c,f,v,A,B,Z,rt,pt){t.cancelPendingCommit=null;do Bc();while(en!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===je&&(xe=je=null,be=0),Pr=n,wi=t,Wi=a,Ld=c,Zg=s,zS(t,n,a,v,A,B,pt)}}function zS(t,n,a,s,c,f,v){var A=n.lanes|n.childLanes;if(Ud=A,A|=gf,ju(t,a,A,s,c,f),Es=null,(a&335544064)===a?(Ts=cS(t),s=10262):(Ts=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,GS(zt,function(){return Fd(),null})):(t.callbackNode=null,t.callbackPriority=0),Mc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null,c=It.p,It.p=2,f=Le,Le|=4;try{CS(t,n,a)}finally{Le=f,It.p=c,Ct.T=s}}en=1,Mc?bs=o1(v,t.containerInfo,Ts,Pd,Bd,BS,Id,Fd,PS):(Pd(),Bd(),Id())}function PS(t){if(en!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function BS(){en===3&&(en=0,Vg(Pr,wi),en=4)}function Pd(){if(en===1){en=0;var t=wi,n=Pr,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null;var c=It.p;It.p=2;var f=Le;Le|=4;try{Wo=Tc=!1,Hg(n,t,a),a=Kd;var v=Bm(t.containerInfo),A=a.focusedElem,B=a.selectionRange;if(v!==A&&A&&A.ownerDocument&&Pm(A.ownerDocument.documentElement,A)){if(B!==null&&ff(A)){var Z=B.start,rt=B.end;if(rt===void 0&&(rt=Z),"selectionStart"in A)A.selectionStart=Z,A.selectionEnd=Math.min(rt,A.value.length);else{var pt=A.ownerDocument||document,j=pt&&pt.defaultView||window;if(j.getSelection){var it=j.getSelection(),wt=A.textContent.length,kt=Math.min(B.start,wt),de=B.end===void 0?kt:Math.min(B.end,wt);!it.extend&&kt>de&&(v=de,de=kt,kt=v);var Y=zm(A,kt),V=zm(A,de);if(Y&&V&&(it.rangeCount!==1||it.anchorNode!==Y.node||it.anchorOffset!==Y.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var et=pt.createRange();et.setStart(Y.node,Y.offset),it.removeAllRanges(),kt>de?(it.addRange(et),it.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),it.addRange(et))}}}}for(pt=[],it=A;it=it.parentNode;)it.nodeType===1&&pt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<pt.length;A++){var ht=pt[A];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Ps=!!Qd,Kd=Qd=null}finally{Le=f,It.p=c,Ct.T=s}}t.current=n,en=2}}function Bd(){if(en===2){en=0;var t=wi,n=Pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var s=It.p;It.p=2;var c=Le;Le|=4;try{Og(t,n.alternate,n)}finally{Le=c,It.p=s,Ct.T=a}}en=3}}function Id(){if(en===4||en===3){en=0;var t=bs;bs=null,He();var n=wi,a=Pr,s=Wi,c=Zg,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,Pr=wi=null,ov(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ya=null),ct(s),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ct.T,f=It.p,It.p=2,Ct.T=null;try{for(var v=n.onRecoverableError,A=0;A<c.length;A++){var B=c[A];v(B.value,{componentStack:B.stack})}}finally{Ct.T=a,It.p=f}}if(c=Es,v=Ts,Ts=null,c!==null&&(Es=null,v===null&&(v=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(v),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Bc(),Zi(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Lc?Jo++:(Jo=0,Lc=n):(Jo=0,Lc=null),$o(0)}}function ov(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Bc(){return bs!==null&&(bs.skipTransition(),bs=null),Pd(),Bd(),Id(),Fd()}function Fd(){if(en!==5)return!1;var t=wi,n=Ud;Ud=0;var a=ct(Wi),s=Ct.T,c=It.p;try{It.p=32>a?32:a,Ct.T=null,a=Ld,Ld=null;var f=wi,v=Wi;if(en=0,Pr=wi=null,Wi=0,(Le&6)!==0)throw Error(r(331));var A=Le;if(Le|=4,jg(f.current),qg(f,f.current,v,a),Le=A,$o(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{It.p=c,Ct.T=s,ov(t,n)}}function lv(t,n,a){n=pi(a,n),n=nd(t.stateNode,n,2),t=Fa(t,n,2),t!==null&&(vr(t,2),Zi(t))}function Ie(t,n,a){if(t.tag===3)lv(t,t,a);else for(;n!==null;){if(n.tag===3){lv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ya===null||!Ya.has(s))){t=pi(a,t),a=ag(2),s=Fa(n,a,2),s!==null&&(rg(a,s,n,t),vr(s,2),Zi(s));break}}n=n.return}}function Hd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new NS;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Nd=!0,c.add(a),t=IS.bind(null,t,n,a),n.then(t,t))}function IS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(be&a)===a&&((an===4||an===3&&(be&62914560)===be&&300>k()-Nc)&&(Le&2)===0?Cs(t,0):wc|=a,Ms===be&&(Ms=0)),Zi(t)}function cv(t,n){n===0&&(n=Nl()),t=yr(t,n),t!==null&&(vr(t,n),Zi(t))}function FS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),cv(t,a)}function HS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),cv(t,a)}function GS(t,n){return Gt(t,n)}var ws=null,Ns=null,Gd=!1,Ic=!1,Vd=!1,Za=0;function Zi(t){t!==Ns&&t.next===null&&(Ns===null?ws=Ns=t:Ns=Ns.next=t),Ic=!0,Gd||(Gd=!0,qS())}function $o(t,n){if(!Vd&&Ic){Vd=!0;do for(var a=!1,s=ws;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var f=0;else{var v=s.suspendedLanes,A=s.pingedLanes;f=(1<<31-zn(42|t)+1)-1,f&=c&~(v&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,hv(s,f))}else f=be,f=ea(s,s===je?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ra(s,f)||(a=!0,hv(s,f));s=s.next}while(a);Vd=!1}}function VS(){uv()}function uv(){Ic=Gd=!1;var t=0;Za!==0&&t1()&&(t=Za);for(var n=k(),a=null,s=ws;s!==null;){var c=s.next,f=fv(s,n);f===0?(s.next=null,a===null?ws=c:a.next=c,c===null&&(Ns=a)):(a=s,(t!==0||(f&3)!==0)&&(Ic=!0)),s=c}en!==0&&en!==5||$o(t),Za!==0&&(Za=0)}function fv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-zn(f),A=1<<v,B=c[v];B===-1?((A&a)===0||(A&s)!==0)&&(c[v]=Xu(A,n)):B<=n&&(t.expiredLanes|=A),f&=~A}if(n=je,a=be,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ge(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ge(s),ct(a)){case 2:case 8:a=_t;break;case 32:a=zt;break;case 268435456:a=se;break;default:a=zt}return s=dv.bind(null,t),a=Gt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ge(s),t.callbackPriority=2,t.callbackNode=null,2}function dv(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Bc()&&t.callbackNode!==a)return null;var s=be;return s=ea(t,t===je?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Kg(t,s,n),fv(t,k()),t.callbackNode!=null&&t.callbackNode===a?dv.bind(null,t):null)}function hv(t,n){if(Bc())return null;Kg(t,n,!0)}function qS(){n1(function(){(Le&6)!==0?Gt(ft,VS):uv()})}function qd(){if(Za===0){var t=Ar;t===0&&(t=mr,mr<<=1,(mr&261888)===0&&(mr=256)),Za=t}return Za}function pv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ol(t)}function kS(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var f=pv((c[Dt]||null).action),v=s.submitter;v&&(n=(n=v[Dt]||null)?pv(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var A=new Il("action","action",null,s,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Za!==0){var B=new FormData(c,v);Kf(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(A.preventDefault(),B=new FormData(c,v),Kf(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var kd=0;kd<mf.length;kd++){var Xd=mf[kd],XS=Xd.toLowerCase(),jS=Xd[0].toUpperCase()+Xd.slice(1);Ti(XS,"on"+jS)}Ti(Hm,"onAnimationEnd"),Ti(Gm,"onAnimationIteration"),Ti(Vm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(eS,"onTransitionRun"),Ti(nS,"onTransitionStart"),Ti(iS,"onTransitionCancel"),Ti(qm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),YS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function mv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var A=s[v],B=A.instance,Z=A.currentTarget;if(A=A.listener,B!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=Z;try{f(c)}catch(rt){Gl(rt)}c.currentTarget=null,f=B}else for(v=0;v<s.length;v++){if(A=s[v],B=A.instance,Z=A.currentTarget,A=A.listener,B!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=Z;try{f(c)}catch(rt){Gl(rt)}c.currentTarget=null,f=B}}}}function ye(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||(gv(n,t,2,!1),a.add(s))}function jd(t,n,a){var s=0;n&&(s|=4),gv(a,t,s,n)}var Fc="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[Fc]){t[Fc]=!0,wa.forEach(function(a){a!=="selectionchange"&&(YS.has(a)||jd(a,!1,t),jd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Fc]||(n[Fc]=!0,jd("selectionchange",!1,n))}}function gv(t,n,a,s){switch(r_(n)){case 2:var c=F1;break;case 8:c=H1;break;default:c=hh}a=c.bind(null,n,a,t),c=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Wd(t,n,a,s,c){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var A=s.stateNode.containerInfo;if(A===c)break;if(v===4)for(v=s.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;A!==null;){if(v=Wt(A),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){s=f=v;continue t}A=A.parentNode}}s=s.return}gm(function(){var Z=f,rt=Ju(a),pt=[];t:{var j=km.get(t);if(j!==void 0){var it=Il,wt=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":it=Dy;break;case"focusin":wt="focus",it=rf;break;case"focusout":wt="blur",it=rf;break;case"beforeblur":case"afterblur":it=rf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=xy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Py;break;case Hm:case Gm:case Vm:it=My;break;case qm:it=Iy;break;case"scroll":case"scrollend":it=vy;break;case"wheel":it=Hy;break;case"copy":case"cut":case"paste":it=Ey;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Sm;break;case"submit":it=Oy;break;case"toggle":case"beforetoggle":it=Vy}var kt=(n&4)!==0,de=!kt&&(t==="scroll"||t==="scrollend"),Y=kt?j!==null?j+"Capture":null:j;kt=[];for(var V=Z,et;V!==null;){var ht=V;if(et=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||et===null||Y===null||(ht=Mo(V,Y),ht!=null&&kt.push(el(V,ht,et))),de)break;V=V.return}0<kt.length&&(j=new it(j,wt,null,a,rt),pt.push({event:j,listeners:kt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",it&&a!==Ku&&(wt=a.relatedTarget||a.fromElement)&&(Wt(wt)||wt[$t]))break t;(j||it)&&(wt=rt.window===rt?rt:(it=rt.ownerDocument)?it.defaultView||it.parentWindow:window,j?(it=a.relatedTarget||a.toElement,j=Z,it=it?Wt(it):null,it!==null&&(de=u(it),kt=it.tag,it!==de||kt!==5&&kt!==27&&kt!==6)&&(it=null)):(j=null,it=Z),j!==it&&(kt=xm,ht="onMouseLeave",Y="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(kt=Sm,ht="onPointerLeave",Y="onPointerEnter",V="pointer"),de=j==null?wt:Me(j),et=it==null?wt:Me(it),wt=new kt(ht,V+"leave",j,a,rt),wt.target=de,wt.relatedTarget=et,ht=null,Wt(rt)===Z&&(kt=new kt(Y,V+"enter",it,a,rt),kt.target=et,kt.relatedTarget=de,ht=kt),de=ht,kt=j&&it?F(j,it,WS):null,j!==null&&vv(pt,wt,j,kt,!1),it!==null&&de!==null&&vv(pt,de,it,kt,!0)))}t:{if(j=Z?Me(Z):window,it=j.nodeName&&j.nodeName.toLowerCase(),it==="select"||it==="input"&&j.type==="file")var Ht=wm;else if(Cm(j))if(Nm)Ht=Jy;else{Ht=Qy;var Ee=Zy}else it=j.nodeName,!it||it.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?Z&&Qu(Z.elementType)&&(Ht=wm):Ht=Ky;if(Ht&&(Ht=Ht(t,Z))){Rm(pt,Ht,a,rt);break t}Ee&&Ee(t,j,Z)}switch(Ee=Z?Me(Z):window,t){case"focusin":(Cm(Ee)||Ee.contentEditable==="true")&&(as=Ee,df=Z,No=null);break;case"focusout":No=df=as=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Im(pt,a,rt);break;case"selectionchange":if(tS)break;case"keydown":case"keyup":Im(pt,a,rt)}var Zt;if(of)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else is?Tm(t,a)&&(te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(te="onCompositionStart");te&&(Mm&&a.locale!=="ko"&&(is||te!=="onCompositionStart"?te==="onCompositionEnd"&&is&&(Zt=vm()):(Na=rt,ef="value"in Na?Na.value:Na.textContent,is=!0)),Ee=Hc(Z,te),0<Ee.length&&(te=new ym(te,t,null,a,rt),pt.push({event:te,listeners:Ee}),Zt?te.data=Zt:(Zt=Am(a),Zt!==null&&(te.data=Zt)))),(Zt=ky?Xy(t,a):jy(t,a))&&(te=Hc(Z,"onBeforeInput"),0<te.length&&(Ee=new ym("onBeforeInput","beforeinput",null,a,rt),pt.push({event:Ee,listeners:te}),Ee.data=Zt)),kS(pt,t,Z,a,rt)}mv(pt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Hc(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Mo(t,a),c!=null&&s.unshift(el(t,c,f)),c=Mo(t,n),c!=null&&s.push(el(t,c,f))),t.tag===3)return s;t=t.return}return[]}function WS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function vv(t,n,a,s,c){for(var f=n._reactName,v=[];a!==null&&a!==s;){var A=a,B=A.alternate,Z=A.stateNode;if(A=A.tag,B!==null&&B===s)break;A!==5&&A!==26&&A!==27||Z===null||(B=Z,c?(Z=Mo(a,f),Z!=null&&v.unshift(el(a,Z,B))):c||(Z=Mo(a,f),Z!=null&&v.push(el(a,Z,B)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var ZS=/\r\n?/g,QS=/\u0000|\uFFFD/g;function _v(t){return(typeof t=="string"?t:""+t).replace(ZS,`
`).replace(QS,"")}function xv(t,n){return n=_v(n),_v(t)===n}function Fe(t,n,a,s,c,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ts(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ts(t,""+s);else return;break;case"className":Ll(t,"class",s);break;case"tabIndex":Ll(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Ll(t,a,s);break;case"style":pm(t,s,f);return;case"data":if(n!=="object"){Ll(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ol(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",c.name,c,null),Fe(t,n,"formEncType",c.formEncType,c,null),Fe(t,n,"formMethod",c.formMethod,c,null),Fe(t,n,"formTarget",c.formTarget,c,null)):(Fe(t,n,"encType",c.encType,c,null),Fe(t,n,"method",c.method,c,null),Fe(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ol(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ol(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Ul(t,"popover",s);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ul(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=my.get(a)||a,Ul(t,a,s);else return}De=!0}function Zd(t,n,a,s,c,f){switch(a){case"style":pm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ts(t,s);else if(typeof s=="number"||typeof s=="bigint")ts(t,""+s);else return;break;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Dt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,c);break t}De=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ul(t,a,s)}return}De=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var s=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,f,v,a,null)}}c&&Fe(t,n,"srcSet",a.srcSet,a,null),s&&Fe(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var A=f=v=c=null,B=null,Z=null;for(s in a)if(a.hasOwnProperty(s)){var rt=a[s];if(rt!=null)switch(s){case"name":c=rt;break;case"type":v=rt;break;case"checked":B=rt;break;case"defaultChecked":Z=rt;break;case"value":f=rt;break;case"defaultValue":A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:Fe(t,n,s,rt,a,null)}}um(t,f,A,B,Z,v,c,!1);return;case"select":ye("invalid",t),s=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":v=A;break;case"multiple":s=A;default:Fe(t,n,c,A,a,null)}n=f,a=v,t.multiple=!!s,n!=null?$r(t,!!s,n,!1):a!=null&&$r(t,!!s,a,!0);return;case"textarea":ye("invalid",t),f=c=s=null;for(v in a)if(a.hasOwnProperty(v)&&(A=a[v],A!=null))switch(v){case"value":s=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Fe(t,n,v,A,a,null)}dm(t,s,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Fe(t,n,B,s,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(s=0;s<tl.length;s++)ye(tl[s],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(s=a[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,Z,s,a,null)}return;default:if(Qu(n)){for(rt in a)a.hasOwnProperty(rt)&&(s=a[rt],s!==void 0&&Zd(t,n,rt,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Fe(t,n,A,s,a,null))}var KS={};function JS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,A=null,B=null,Z=null,rt=null;for(it in a){var pt=a[it];if(a.hasOwnProperty(it)&&pt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=pt;default:s.hasOwnProperty(it)||Fe(t,n,it,null,s,pt)}}for(var j in s){var it=s[j];if(pt=a[j],s.hasOwnProperty(j)&&(it!=null||pt!=null))switch(j){case"type":it!==pt&&(De=!0),f=it;break;case"name":it!==pt&&(De=!0),c=it;break;case"checked":it!==pt&&(De=!0),Z=it;break;case"defaultChecked":it!==pt&&(De=!0),rt=it;break;case"value":it!==pt&&(De=!0),v=it;break;case"defaultValue":it!==pt&&(De=!0),A=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==pt&&Fe(t,n,j,it,s,pt)}}Wu(t,v,A,B,Z,rt,f,c);return;case"select":it=v=A=j=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":it=B;default:s.hasOwnProperty(f)||Fe(t,n,f,null,s,B)}for(c in s)if(f=s[c],B=a[c],s.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(De=!0),j=f;break;case"defaultValue":f!==B&&(De=!0),A=f;break;case"multiple":f!==B&&(De=!0),v=f;default:f!==B&&Fe(t,n,c,f,s,B)}n=A,a=v,s=it,j!=null?$r(t,!!a,j,!1):!!s!=!!a&&(n!=null?$r(t,!!a,n,!0):$r(t,!!a,a?[]:"",!1));return;case"textarea":it=j=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Fe(t,n,A,null,s,c)}for(v in s)if(c=s[v],f=a[v],s.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(De=!0),j=c;break;case"defaultValue":c!==f&&(De=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Fe(t,n,v,c,s,f)}fm(t,j,it);return;case"option":for(var wt in a)if(j=a[wt],a.hasOwnProperty(wt)&&j!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Fe(t,n,wt,null,s,j)}for(B in s)if(j=s[B],it=a[B],s.hasOwnProperty(B)&&j!==it&&(j!=null||it!=null))switch(B){case"selected":j!==it&&(De=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Fe(t,n,B,j,s,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)j=a[kt],a.hasOwnProperty(kt)&&j!=null&&!s.hasOwnProperty(kt)&&Fe(t,n,kt,null,s,j);for(Z in s)if(j=s[Z],it=a[Z],s.hasOwnProperty(Z)&&j!==it&&(j!=null||it!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,n));break;default:Fe(t,n,Z,j,s,it)}return;default:if(Qu(n)){for(var de in a)j=a[de],a.hasOwnProperty(de)&&j!==void 0&&!s.hasOwnProperty(de)&&Zd(t,n,de,void 0,s,j);for(rt in s)j=s[rt],it=a[rt],!s.hasOwnProperty(rt)||j===it||j===void 0&&it===void 0||Zd(t,n,rt,j,s,it);return}}for(var Y in a)j=a[Y],a.hasOwnProperty(Y)&&j!=null&&!s.hasOwnProperty(Y)&&Fe(t,n,Y,null,s,j);for(pt in s)j=s[pt],it=a[pt],!s.hasOwnProperty(pt)||j===it||j==null&&it==null||Fe(t,n,pt,j,s,it)}function yv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $S(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],f=c.transferSize,v=c.initiatorType,A=c.duration;if(f&&A&&yv(v)){for(v=0,A=c.responseEnd,s+=1;s<a.length;s++){var B=a[s],Z=B.startTime;if(Z>A)break;var rt=B.transferSize,pt=B.initiatorType;rt&&yv(pt)&&(B=B.responseEnd,v+=rt*(B<A?1:(A-Z)/(B-Z)))}if(--s,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qd=null,Kd=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function Sv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function bv(t,n,a,s){return a=nl(a).createElement(t),a[Et]=s,a[Dt]=n,Ln(a,t,n),Ke(a),a}function Jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function t1(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,e1=typeof clearTimeout=="function"?clearTimeout:void 0,Ev=typeof Promise=="function"?Promise:void 0,Tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,n1=typeof queueMicrotask=="function"?queueMicrotask:typeof Ev<"u"?function(t){return Ev.resolve(null).then(t).catch(i1)}:th;function i1(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function Av(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Bs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")lh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lh(a);for(var f=a.firstChild;f;){var v=f.nextSibling,A=f.nodeName;f[Ye]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&lh(t.ownerDocument.body);a=c}while(a);Bs(n)}function Cv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Rv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function wv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function a1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return a1(n,a,t)}function r1(t){return t.documentElement.clientHeight}function s1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function o1(t,n,a,s,c,f,v,A,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var j=Z.defaultView,it=j.navigation&&j.navigation.transition,wt=Z.fonts.status;s();var kt=[];if(wt==="loaded"&&(r1(Z),Z.fonts.status==="loading"&&kt.push(Z.fonts.ready)),wt=kt.length,t!==null)for(var de=t.suspenseyImages,Y=0,V=0;V<de.length;V++){var et=de[V];if(!et.complete){var ht=et.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<j.innerHeight&&ht.left<j.innerWidth){if(Y+=Qv(et),Y>qc){kt.length=wt;break}et=new Promise(s1.bind(et)),kt.push(et)}}}if(0<kt.length)return j=Promise.race([Promise.all(kt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(c,c),(it?Promise.allSettled([it.finished,j]):j).then(f,f);if(c(),it)return it.finished.then(f,f);f()},types:a});Z.__reactViewTransition=rt;var pt=[];return rt.ready.then(function(){for(var j=Z.documentElement.getAnimations({subtree:!0}),it=0;it<j.length;it++){var wt=j[it],kt=wt.effect,de=kt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){pt.push(wt),wt=kt.getKeyframes();for(var Y=de=void 0,V=!0,et=0;et<wt.length;et++){var ht=wt[et],Ht=ht.width;if(de===void 0)de=Ht;else if(de!==Ht){V=!1;break}if(Ht=ht.height,Y===void 0)Y=Ht;else if(Y!==Ht){V=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}V&&de!==void 0&&Y!==void 0&&(kt.setKeyframes(wt),V=getComputedStyle(kt.target,kt.pseudoElement),V.width!==de||V.height!==Y)&&(V=wt[0],V.width=de,V.height=Y,V=wt[wt.length-1],V.width=de,V.height=Y,kt.setKeyframes(wt))}}v()},function(j){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&B(j)}finally{s(),c(),v()}}),rt.finished.finally(function(){for(var j=0;j<pt.length;j++)pt[j].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),A()}),rt}catch{return s(),c(),v(),null}}function Br(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Br.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Br.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[c])}return s},Br.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Nv(t){return{name:t,group:new Br("group",t),imagePair:new Br("image-pair",t),old:new Br("old",t),new:new Br("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Uv(f,t,n,a)===-1){var v=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(B){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(c=v.removeEventListener.bind(v,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=Ds(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),m(this._fragmentFiber.child,!1,l1,t,A,s)}this._eventListeners=f}};function l1(t,n,a,s){return S(t).addEventListener(n,a,s),!1}ci.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Uv(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var f=c.cleanup;c=Ds(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,c1,t,a,c),s.splice(n,1),f!==null&&f()}};function c1(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Dv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Uv(t,n,a,s){if(t.length===0)return-1;s=Dv(s);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Dv(f.optionsOrUseCapture)===s)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];s.addEventListener(f.type,f.attachedListener,Ds(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],s.removeEventListener(f.type,f.attachedListener,Ds(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Lv,t,void 0,void 0)};function Lv(t,n){return t.tag===6?!1:(t=S(t),S1(t,n))}ci.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,nh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Lv(n[a],t);a--);};function nh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=nl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,u1,t,void 0,void 0))};function u1(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,f1,t,void 0,void 0)};function f1(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,d1,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var s=Ni[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ni[n++]=s}Ni.length=n}};function d1(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ni=[],ih=!1;function h1(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),ih||(ih=!0,M1(function(){ih=!1;var s=Ni;Ni=[];for(var c=0;c<s.length;c++){var f=s[c];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,p1,t,void 0,void 0),t};function p1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,nh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=M(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=b(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&c===t||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||m1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function m1(t,n,a,s,c){var f=Wt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=F(a,f,G),n===null?n=!1:(m(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=F(s,f,G),n===null?n=!1:(m(n,!0,T,f,s),f=x,O=x=null,n=f!==null)),n):!1}function Ov(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,nh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=M(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),Ov(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=S(c),Ov(c,a)):S(c).scrollIntoView(t),s+=a?-1:1}};function g1(t,n){return t=S(t),zv(t,n),!1}function zv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Pv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,A=0;A<Ni.length;A++){var B=Ni[A];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Ni[v++]=B)}Ni.length=v,f.observe(t)}),zv(t,n))}function v1(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?h1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),_e(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function _1(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function x1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function Bv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function y1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function Iv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Fv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function S1(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function M1(t){Tv(function(){Tv(function(n){return t(n)})})}function Hv(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Gv(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&Fe(t,n,s,null,KS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),_e(t)}function lh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);_e(t)}var yi=new Map,Vv=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=It.d;It.d={f:b1,r:E1,D:T1,C:A1,L:C1,m:R1,X:N1,S:w1,M:D1};function b1(){var t=ga.f(),n=Oc();return t||n}function E1(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?k0(n):ga.r(t)}var Us=typeof document>"u"?null:document;function qv(t,n,a){var s=Us;if(s&&typeof n=="string"&&n){var c=di(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Vv.has(c)||(Vv.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Ln(n,"link",t),Ke(n),s.head.appendChild(n)))}}function T1(t){ga.D(t),qv("dns-prefetch",t,null)}function A1(t,n){ga.C(t,n),qv("preconnect",t,n)}function C1(t,n,a){ga.L(t,n,a);var s=Us;if(s&&t&&n){var c='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+di(a.imageSizes)+'"]')):c+='[href="'+di(t)+'"]';var f=c;switch(n){case"style":f=Ls(t);break;case"script":f=Os(t)}if(!(yi.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(f,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(al(f))||n==="script"&&s.querySelector(rl(f))))){var v=s.createElement("link");Ln(v,"link",t),n==="style"&&(v[ke]=!0,v.onload=v.onerror=function(){Pn(v)}),Ke(v),s.head.appendChild(v)}}}function R1(t,n){ga.m(t,n);var a=Us;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',f=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Os(t)}if(!yi.has(f)&&(t=P({rel:"modulepreload",href:t},n),yi.set(f,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(f)))return}s=a.createElement("link"),Ln(s,"link",t),Ke(s),a.head.appendChild(s)}}}function w1(t,n,a){ga.S(t,n,a);var s=Us;if(s&&t){var c=Sn(s).hoistableStyles,f=Ls(t);n=n||"default";var v=c.get(f);if(!v){var A={loading:0,preload:null};if(v=s.querySelector(al(f)))A.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(f))&&ch(t,a);var B=v=s.createElement("link");Ke(B),Ln(B,"link",t),B._p=new Promise(function(Z,rt){B.onload=Z,B.onerror=rt}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Gc(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:A},c.set(f,v)}}}function N1(t,n){ga.X(t,n);var a=Us;if(a&&t){var s=Sn(a).hoistableScripts,c=Os(t),f=s.get(c);f||(f=a.querySelector(rl(c)),f||(t=P({src:t,async:!0},n),(n=yi.get(c))&&uh(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function D1(t,n){ga.M(t,n);var a=Us;if(a&&t){var s=Sn(a).hoistableScripts,c=Os(t),f=s.get(c);f||(f=a.querySelector(rl(c)),f||(t=P({src:t,async:!0,type:"module"},n),(n=yi.get(c))&&uh(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function kv(t,n,a,s){var c=(c=z.current)?il(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ls(a.href),n=Sn(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ls(a.href);var f=Sn(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(al(t)))?f._p||(v.instance=f,v.state.loading=5):(f=yi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,f)),U1(c,t,f,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Os(a),n=Sn(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ls(t){return'href="'+di(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function Xv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function U1(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[ke]=!0,n.onload=n.onerror=Pn.bind(null,n),Ln(n,"link",a),Ke(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Os(t){return'[src="'+di(t)+'"]'}function rl(t){return"script[async]"+t}function jv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,Ke(s),s;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ke(s),Ln(s,"style",c),Gc(s,a.precedence,t),n.instance=s;case"stylesheet":c=Ls(a.href);var f=t.querySelector(al(c));if(f)return n.state.loading|=4,n.instance=f,Ke(f),f;s=Xv(a),(c=yi.get(c))&&ch(s,c),f=(t.ownerDocument||t).createElement("link"),Ke(f);var v=f;return v._p=new Promise(function(A,B){v.onload=A,v.onerror=B}),Ln(f,"link",s),n.state.loading|=4,Gc(f,a.precedence,t),n.instance=f;case"script":return f=Os(a.src),(c=t.querySelector(rl(f)))?(n.instance=c,Ke(c),c):(s=a,(c=yi.get(f))&&(s=P({},a),uh(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ke(c),Ln(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Gc(s,a.precedence,t));return n.instance}function Gc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,f=c,v=0;v<s.length;v++){var A=s[v];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Vc=null;function Yv(t,n,a){if(Vc===null){var s=new Map,c=Vc=new Map;c.set(a,s)}else c=Vc,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ye]||f[Et]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var A=s.get(v);A?A.push(f):s.set(v,[f])}}return s}function fh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function L1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Wv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Zv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Qv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Kv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Qv(n),t.suspenseyImages.push(n)),t=P1.bind(t),n.decode().then(t,t))}function O1(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Ls(s.href),f=n.querySelector(al(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ke(f);return}f=n.ownerDocument||n,s=Xv(s),(c=yi.get(c))&&ch(s,c),f=f.createElement("link"),Ke(f);var v=f;v._p=new Promise(function(A,B){v.onload=A,v.onerror=B}),Ln(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function z1(t,n){return t.stylesheets&&t.count===0&&Xc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*$S());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Jv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Jv(this)}function P1(){this.imgCount--,Jv(this)}var kc=null;function Xc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,kc=new Map,n.forEach(B1,t),kc=null,sl.call(t))}function B1(t,n){if(!(n.state.loading&4)){var a=kc.get(t);if(a)var s=a.get(null);else{a=new Map,kc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,c),a.set(v,c),this.count++,s=sl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var zs={$$typeof:ut,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function I1(t,n,a,s,c,f,v,A,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function $v(t,n,a,s,c,f,v,A,B,Z,rt,pt){return t=new I1(t,n,a,v,B,Z,rt,pt,A),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=Af(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Nf(f),t}function t_(t){return t?(t=os,t):os}function e_(t,n,a,s,c,f){c=t_(c),s.context===null?s.context=c:s.pendingContext=c,s=Ia(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Fa(t,s,n),a!==null&&($n(a,t,n),Bo(a,t,n))}function n_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dh(t,n){n_(t,n),(t=t.alternate)&&n_(t,n)}function i_(t){if(t.tag===13||t.tag===31){var n=yr(t,67108864);n!==null&&$n(n,t,67108864),dh(t,67108864)}}function a_(t){if(t.tag===13||t.tag===31){var n=li();n=ot(n);var a=yr(t,n);a!==null&&$n(a,t,n),dh(t,n)}}var Ps=!0;function F1(t,n,a,s){var c=Ct.T;Ct.T=null;var f=It.p;try{It.p=2,hh(t,n,a,s)}finally{It.p=f,Ct.T=c}}function H1(t,n,a,s){var c=Ct.T;Ct.T=null;var f=It.p;try{It.p=8,hh(t,n,a,s)}finally{It.p=f,Ct.T=c}}function hh(t,n,a,s){if(Ps){var c=ph(s);if(c===null)Wd(t,n,s,jc,a),s_(t,s);else if(V1(c,t,n,a,s))s.stopPropagation();else if(s_(t,s),n&4&&-1<G1.indexOf(t)){for(;c!==null;){var f=$e(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Ii(f.pendingLanes);if(v!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;v;){var B=1<<31-zn(v);A.entanglements[1]|=B,v&=~B}Zi(f),(Le&6)===0&&(Dc=k()+500,$o(0))}}break;case 31:case 13:A=yr(f,2),A!==null&&$n(A,f,2),Oc(),dh(f,2)}if(f=ph(s),f===null&&Wd(t,n,s,jc,a),f===c)break;c=f}c!==null&&s.stopPropagation()}else Wd(t,n,s,null,a)}}function ph(t){return t=Ju(t),mh(t)}var jc=null;function mh(t){if(jc=null,t=Wt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ot()){case ft:return 2;case _t:return 8;case zt:case Bt:return 32;case se:return 268435456;default:return 32}default:return 32}}var gh=!1,Ka=null,Ja=null,$a=null,ol=new Map,ll=new Map,tr=[],G1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function s_(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function cl(t,n,a,s,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[c]},n!==null&&(n=$e(n),n!==null&&i_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function V1(t,n,a,s,c){switch(n){case"focusin":return Ka=cl(Ka,t,n,a,s,c),!0;case"dragenter":return Ja=cl(Ja,t,n,a,s,c),!0;case"mouseover":return $a=cl($a,t,n,a,s,c),!0;case"pointerover":var f=c.pointerId;return ol.set(f,cl(ol.get(f)||null,t,n,a,s,c)),!0;case"gotpointercapture":return f=c.pointerId,ll.set(f,cl(ll.get(f)||null,t,n,a,s,c)),!0}return!1}function o_(t){var n=Wt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){a_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){a_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ph(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Ku=s,a.target.dispatchEvent(s),Ku=null}else return n=$e(a),n!==null&&i_(n),t.blockedOn=a,!1;n.shift()}return!0}function l_(t,n,a){Yc(t)&&a.delete(n)}function q1(){gh=!1,Ka!==null&&Yc(Ka)&&(Ka=null),Ja!==null&&Yc(Ja)&&(Ja=null),$a!==null&&Yc($a)&&($a=null),ol.forEach(l_),ll.forEach(l_)}function Wc(t,n){t.blockedOn===n&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,q1)))}var Zc=null;function c_(t){Zc!==t&&(Zc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Zc===t&&(Zc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(mh(s||a)===null)continue;break}var f=$e(a);f!==null&&(t.splice(n,3),n-=3,Kf(f,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Bs(t){function n(B){return Wc(B,t)}Ka!==null&&Wc(Ka,t),Ja!==null&&Wc(Ja,t),$a!==null&&Wc($a,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<tr.length;a++){var s=tr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<tr.length&&(a=tr[0],a.blockedOn===null);)o_(a),a.blockedOn===null&&tr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],f=a[s+1],v=c[Dt]||null;if(typeof f=="function")v||c_(a);else if(v){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[Dt]||null)A=v.formAction;else if(mh(c)!==null)continue}else A=v.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),c_(a)}}}function u_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function vh(t){this._internalRoot=t}Qc.prototype.render=vh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();e_(a,s,t,n,null,null)},Qc.prototype.unmount=vh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;e_(t.current,2,null,t,null,null),Oc(),n[$t]=null}};function Qc(t){this._internalRoot=t}Qc.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<tr.length&&n!==0&&n<tr[a].priority;a++);tr.splice(a,0,t),a===0&&o_(t)}};var f_=e.version;if(f_!=="19.3.1")throw Error(r(527,f_,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var k1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kc.isDisabled&&Kc.supportsFiber)try{Ae=Kc.inject(k1),Qe=Kc}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=tg,f=eg,v=ng;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=$v(t,1,!1,null,null,a,s,null,c,f,v,u_),t[$t]=n.current,Yd(t),new vh(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",f=tg,v=eg,A=ng,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=$v(t,1,!0,n,a??null,s,c,B,f,v,A,u_),n.context=t_(null),a=n.current,s=li(),s=ot(s),c=Ia(s),c.callback=null,Fa(a,c,s),a=s,n.current.lanes=a,vr(n,a),Zi(n),t[$t]=n.current,Yd(t),new Qc(n)},fl.version="19.3.1",fl}var S_;function tM(){if(S_)return yh.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),yh.exports=$1(),yh.exports}var eM=tM();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Mx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=le.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:u,iconNode:d,...h},p)=>le.createElement("svg",{ref:p,...iM,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Mx("lucide",l),...h},[...d.map(([g,_])=>le.createElement(g,_)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=(o,e)=>{const i=le.forwardRef(({className:r,...l},u)=>le.createElement(aM,{ref:u,iconNode:e,className:Mx(`lucide-${nM(o)}`,r),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],sM=Pe("Activity",rM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],lM=Pe("ArrowRight",oM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],uM=Pe("Atom",cM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],dM=Pe("Award",fM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],bx=Pe("BookOpen",hM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],mM=Pe("Bot",pM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],Ex=Pe("ChartColumn",gM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],_M=Pe("Check",vM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],yM=Pe("CircleAlert",xM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Lu=Pe("CircleCheck",SM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],bM=Pe("CircleX",MM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],TM=Pe("CodeXml",EM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],CM=Pe("Copy",AM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Tx=Pe("Cpu",RM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]],NM=Pe("Filter",wM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Ax=Pe("Info",DM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M5 12h14",key:"1ays0h"}]],LM=Pe("Minus",UM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],zM=Pe("Play",OM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],BM=Pe("Plus",PM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],FM=Pe("RefreshCw",IM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],GM=Pe("Send",HM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],qM=Pe("SkipBack",VM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],XM=Pe("SkipForward",kM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Qp=Pe("Sparkles",jM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],WM=Pe("Trash2",YM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],QM=Pe("TriangleAlert",ZM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],JM=Pe("Trophy",KM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],tb=Pe("Users",$M);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],nb=Pe("WandSparkles",eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],ab=Pe("Waves",ib),Au=[{id:"bell-state",name:"Bell State |Φ+⟩",level:"Beginner",summary:"Hadamard creates superposition on q0, then CNOT entangles q0 and q1 into (|00⟩ + |11⟩)/√2.",expectedOutcome:"50% |00⟩, 50% |11⟩ (never 01 or 10)",circuit:{name:"Bell State |Φ+⟩",qubits:2,steps:8,gates:[{id:"b1",gate:"H",target:0,step:0},{id:"b2",gate:"CNOT",control:0,target:1,step:1},{id:"b3",gate:"M",target:0,step:2},{id:"b4",gate:"M",target:1,step:2}]}},{id:"grover-2q",name:"Grover's Search (|11⟩)",level:"Intermediate",summary:"Finds marked state |11⟩ among 4 items in 1 iteration: Superposition → Oracle (CZ) → Diffuser (H-X-CZ-X-H).",expectedOutcome:"100% |11⟩ in 1 quantum query",circuit:{name:"Grover's Search (|11⟩)",qubits:2,steps:9,gates:[{id:"g1",gate:"H",target:0,step:0},{id:"g2",gate:"H",target:1,step:0},{id:"g3",gate:"CZ",control:0,target:1,step:1},{id:"g4",gate:"H",target:0,step:2},{id:"g5",gate:"H",target:1,step:2},{id:"g6",gate:"X",target:0,step:3},{id:"g7",gate:"X",target:1,step:3},{id:"g8",gate:"CZ",control:0,target:1,step:4},{id:"g9",gate:"X",target:0,step:5},{id:"g10",gate:"X",target:1,step:5},{id:"g11",gate:"H",target:0,step:6},{id:"g12",gate:"H",target:1,step:6},{id:"g13",gate:"M",target:0,step:7},{id:"g14",gate:"M",target:1,step:7}]}},{id:"deutsch-balanced",name:"Deutsch's Algorithm",level:"Intermediate",summary:"Determines if f(x)=x is constant or balanced in 1 query using phase kickback.",expectedOutcome:"q0 measures 1 (100% for balanced)",circuit:{name:"Deutsch's Algorithm",qubits:2,steps:8,gates:[{id:"d1",gate:"X",target:1,step:0},{id:"d2",gate:"H",target:0,step:1},{id:"d3",gate:"H",target:1,step:1},{id:"d4",gate:"CNOT",control:0,target:1,step:2},{id:"d5",gate:"H",target:0,step:3},{id:"d6",gate:"M",target:0,step:4}]}},{id:"ghz-3q",name:"GHZ State (3 Qubits)",level:"Beginner",summary:"Maximally entangled 3-qubit state (|000⟩ + |111⟩)/√2 used in quantum networks.",expectedOutcome:"50% |000⟩, 50% |111⟩",circuit:{name:"GHZ State (3 Qubits)",qubits:3,steps:8,gates:[{id:"z1",gate:"H",target:0,step:0},{id:"z2",gate:"CNOT",control:0,target:1,step:1},{id:"z3",gate:"CNOT",control:1,target:2,step:2},{id:"z4",gate:"M",target:0,step:3},{id:"z5",gate:"M",target:1,step:3},{id:"z6",gate:"M",target:2,step:3}]}},{id:"qrng-3q",name:"Quantum RNG (3-Bit)",level:"Beginner",summary:"True hardware-style randomness by putting 3 qubits into equal superposition.",expectedOutcome:"12.5% each across all 8 states (000–111)",circuit:{name:"Quantum RNG (3-Bit)",qubits:3,steps:8,gates:[{id:"q1",gate:"H",target:0,step:0},{id:"q2",gate:"H",target:1,step:0},{id:"q3",gate:"H",target:2,step:0},{id:"q4",gate:"M",target:0,step:1},{id:"q5",gate:"M",target:1,step:1},{id:"q6",gate:"M",target:2,step:1}]}},{id:"hz-h-sandwich",name:"H–Z–H Basis Change",level:"Beginner",summary:"Demonstrates phase-to-bit conversion: H·Z·H = X. Turns |0⟩ into |1⟩.",expectedOutcome:"100% |1⟩",circuit:{name:"H–Z–H Basis Change",qubits:2,steps:8,gates:[{id:"h1",gate:"H",target:0,step:0},{id:"h2",gate:"Z",target:0,step:1},{id:"h3",gate:"H",target:0,step:2},{id:"h4",gate:"M",target:0,step:3}]}},{id:"superdense-coding",name:"Superdense Coding (11)",level:"Advanced",summary:"Encodes 2 classical bits (11) using 1 entangled qubit via X + Z gates.",expectedOutcome:"100% |11⟩ decoded at receiver",circuit:{name:"Superdense Coding (11)",qubits:2,steps:8,gates:[{id:"s1",gate:"H",target:0,step:0},{id:"s2",gate:"CNOT",control:0,target:1,step:1},{id:"s3",gate:"X",target:0,step:2},{id:"s4",gate:"Z",target:0,step:3},{id:"s5",gate:"CNOT",control:0,target:1,step:4},{id:"s6",gate:"H",target:0,step:5},{id:"s7",gate:"M",target:0,step:6},{id:"s8",gate:"M",target:1,step:6}]}}],Jc=[{id:"mod-qubits",title:"1. Qubits & Superposition",level:"Beginner",duration:"5 min",analogy:"A classical bit is a coin lying flat (heads or tails). A qubit in superposition is a coin spinning in the air—it has probabilities of landing 0 or 1 when measured.",math:"|ψ⟩ = α|0⟩ + β|1⟩, where |α|² + |β|² = 1. Applying Hadamard H to |0⟩ gives (|0⟩ + |1⟩)/√2 (50% each).",keyTakeaway:'Superposition is not "both 0 and 1 classically"; it is a complex linear combination whose amplitudes interfere before measurement.',presetId:"qrng-3q",quiz:{question:"What is the probability of measuring |1⟩ after applying H to |0⟩?",options:["0%","25%","50%","100%"],correctIndex:2,explanation:"H|0⟩ = (|0⟩ + |1⟩)/√2, so P(1) = (1/√2)² = 0.5 (50%)."}},{id:"mod-gates",title:"2. Quantum Gates & Bloch Sphere",level:"Beginner",duration:"6 min",analogy:"Quantum gates are 3D rotations of an arrow on a globe (the Bloch sphere). X flips North to South; Z spins around the equator without changing 0/1 odds.",math:"Every gate is a unitary matrix (U†U = I) preserving total probability. Notably, H·Z·H = X.",keyTakeaway:"Phase changes (Z, S, T) are invisible in Z-basis measurement until interference (like another H gate) converts phase into probability.",presetId:"hz-h-sandwich",quiz:{question:"What does the sequence H → Z → H do to |0⟩?",options:["Leaves it |0⟩","Flips it to |1⟩","Creates 50/50 superposition","Entangles it"],correctIndex:1,explanation:"H·Z·H equals Pauli-X, so |0⟩ becomes |1⟩ with 100% probability."}},{id:"mod-entanglement",title:"3. Entanglement & Bell States",level:"Beginner",duration:"7 min",analogy:"Two magical dice in different cities that always roll the exact same number, even though each roll is completely random.",math:"|Φ+⟩ = (|00⟩ + |11⟩)/√2. Cannot be factored into |ψ₁⟩ ⊗ |ψ₂⟩.",keyTakeaway:"Apply H to the control qubit BEFORE CNOT. If you forget H, CNOT on |00⟩ does nothing!",presetId:"bell-state",quiz:{question:"In a Bell State |Φ+⟩ circuit, what happens if you forget the Hadamard gate before CNOT?",options:["Output stays 100% |00⟩","Output becomes 50/50 |00⟩ and |11⟩","Output becomes |11⟩","Qubits still entangle"],correctIndex:0,explanation:"Without H, the control qubit remains |0⟩, so CNOT never triggers and the state stays |00⟩."}},{id:"mod-deutsch",title:"4. Deutsch-Jozsa & Phase Kickback",level:"Intermediate",duration:"8 min",analogy:"Checking whether a coin is fair (half heads, half tails) or rigged (all heads) in a single glance instead of checking half the coins.",math:"Oracle Uf maps |x⟩|−⟩ → (−1)^{f(x)}|x⟩|−⟩. Interference cancels |0⟩ for balanced functions.",keyTakeaway:"Phase kickback writes function values into the sign of amplitudes, enabling exponential query reduction for promise problems.",presetId:"deutsch-balanced",quiz:{question:"How many oracle queries does Deutsch-Jozsa need to distinguish constant vs balanced functions?",options:["1 query","n queries","2^(n-1) + 1 queries","N queries"],correctIndex:0,explanation:"Deutsch-Jozsa solves the problem deterministically in just 1 quantum query!"}},{id:"mod-grover",title:"5. Grover's Search Algorithm",level:"Intermediate",duration:"10 min",analogy:"Finding 1 prize hidden in N closed boxes: classical search checks O(N) boxes; Grover boosts the prize amplitude in O(√N) steps.",math:"1) H⊗n uniform superposition  2) Oracle flips marked state sign  3) Diffuser reflects amplitudes about the mean.",keyTakeaway:"For 2 qubits (N=4), exactly 1 Grover iteration amplifies the marked state |11⟩ to 100% probability.",presetId:"grover-2q",quiz:{question:"For N = 1,000,000 unsorted items, roughly how many steps does Grover need?",options:["1,000,000","500,000","1,000","20"],correctIndex:2,explanation:"Grover provides a quadratic speedup: √1,000,000 = 1,000 steps."}}],Cx=[{id:"chal-superposition",title:"Equal Superposition",difficulty:"Beginner",xp:50,prompt:"Build a 2-qubit circuit where q0 is in equal superposition (50% |0⟩, 50% |1⟩) and q1 stays |0⟩.",hint:"Place a Hadamard (H) gate on q0.",predictionQuestion:"Before running: what will the measurement histogram show?",predictionOptions:["100% |00⟩","50% |00⟩ and 50% |10⟩","50% |00⟩ and 50% |11⟩"],correctPredictionIndex:1,targetProbabilities:{"00":.5,"01":0,10:.5,11:0},qubits:2},{id:"chal-bell",title:"Create a Bell State |Φ+⟩",difficulty:"Beginner",xp:100,prompt:"Entangle q0 and q1 so they always measure the same value: 50% |00⟩ and 50% |11⟩.",hint:"Apply H on q0, then CNOT with control=q0 and target=q1.",predictionQuestion:"What outcomes are impossible in an ideal Bell State |Φ+⟩?",predictionOptions:["|00⟩ and |11⟩","|01⟩ and |10⟩","All 4 outcomes are equally likely"],correctPredictionIndex:1,targetProbabilities:{"00":.5,"01":0,10:0,11:.5},qubits:2},{id:"chal-phase-flip",title:"Phase-to-Bit Sandwich",difficulty:"Intermediate",xp:150,prompt:"Flip q0 from |0⟩ to |1⟩ WITHOUT using the X gate! (Output: 100% |10⟩).",hint:"Use the identity H · Z · H = X on q0.",predictionQuestion:"What does a Z gate alone do to |0⟩?",predictionOptions:["Flips it to |1⟩","Nothing (Z|0⟩ = |0⟩)","Puts it in superposition"],correctPredictionIndex:1,targetProbabilities:{"00":0,"01":0,10:1,11:0},qubits:2}],Is={H:{type:"H",label:"H",name:"Hadamard",color:"from-rose-500 to-pink-600",description:"Creates equal superposition: |0⟩ → (|0⟩ + |1⟩)/√2",matrixText:"1/√2 [[1, 1], [1, -1]]"},X:{type:"X",label:"X",name:"Pauli-X (NOT)",color:"from-blue-500 to-indigo-600",description:"Bit-flip gate: |0⟩ ↔ |1⟩ (180° X-axis rotation)",matrixText:"[[0, 1], [1, 0]]"},Y:{type:"Y",label:"Y",name:"Pauli-Y",color:"from-violet-500 to-purple-600",description:"Bit + phase flip (180° Y-axis rotation)",matrixText:"[[0, -i], [i, 0]]"},Z:{type:"Z",label:"Z",name:"Pauli-Z",color:"from-cyan-500 to-sky-600",description:"Phase-flip gate: |1⟩ → -|1⟩ (180° Z-axis rotation)",matrixText:"[[1, 0], [0, -1]]"},S:{type:"S",label:"S",name:"Phase (π/2)",color:"from-teal-500 to-emerald-600",description:"Rotates phase of |1⟩ by 90° (i)",matrixText:"[[1, 0], [0, i]]"},T:{type:"T",label:"T",name:"T Gate (π/8)",color:"from-emerald-500 to-green-600",description:"Rotates phase of |1⟩ by 45° (e^{iπ/4})",matrixText:"[[1, 0], [0, e^{iπ/4}]]"},RX:{type:"RX",label:"Rx",name:"Rotation-X",color:"from-amber-500 to-orange-600",description:"Parameterized rotation around X-axis by θ",matrixText:"exp(-iθX/2)",hasAngle:!0},RY:{type:"RY",label:"Ry",name:"Rotation-Y",color:"from-orange-500 to-red-600",description:"Parameterized rotation around Y-axis by θ",matrixText:"exp(-iθY/2)",hasAngle:!0},RZ:{type:"RZ",label:"Rz",name:"Rotation-Z",color:"from-yellow-500 to-amber-600",description:"Parameterized rotation around Z-axis by θ",matrixText:"exp(-iθZ/2)",hasAngle:!0},CNOT:{type:"CNOT",label:"CX",name:"CNOT",color:"from-indigo-500 to-blue-700",description:"Controlled-NOT: flips target if control is |1⟩. Creates entanglement.",matrixText:"diag(I, X)",isTwoQubit:!0},CZ:{type:"CZ",label:"CZ",name:"Controlled-Z",color:"from-sky-500 to-cyan-700",description:"Applies Z phase flip (-1) when both qubits are |1⟩.",matrixText:"diag(1, 1, 1, -1)",isTwoQubit:!0},SWAP:{type:"SWAP",label:"SW",name:"SWAP",color:"from-fuchsia-500 to-pink-700",description:"Exchanges quantum states of two qubits.",matrixText:"[[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]",isTwoQubit:!0},M:{type:"M",label:"M",name:"Measure",color:"from-slate-500 to-slate-700",description:"Measures qubit in computational Z-basis {|0⟩, |1⟩}.",matrixText:"Projective Z"}},oe=(o,e=0)=>({re:o,im:e}),rp=(o,e)=>({re:o.re+e.re,im:o.im+e.im}),yl=(o,e)=>({re:o.re*e.re-o.im*e.im,im:o.re*e.im+o.im*e.re}),rb=o=>({re:o.re,im:-o.im}),sp=o=>o.re*o.re+o.im*o.im;function sb(o,e=Math.PI/2){const i=Math.SQRT1_2;switch(o){case"H":return[oe(i),oe(i),oe(i),oe(-i)];case"X":return[oe(0),oe(1),oe(1),oe(0)];case"Y":return[oe(0),oe(0,-1),oe(0,1),oe(0)];case"Z":return[oe(1),oe(0),oe(0),oe(-1)];case"S":return[oe(1),oe(0),oe(0),oe(0,1)];case"T":return[oe(1),oe(0),oe(0),oe(Math.SQRT1_2,Math.SQRT1_2)];case"RX":{const r=Math.cos(e/2),l=Math.sin(e/2);return[oe(r),oe(0,-l),oe(0,-l),oe(r)]}case"RY":{const r=Math.cos(e/2),l=Math.sin(e/2);return[oe(r),oe(-l),oe(l),oe(r)]}case"RZ":{const r=Math.cos(e/2),l=Math.sin(e/2);return[oe(r,-l),oe(0),oe(0),oe(r,l)]}default:return[oe(1),oe(0),oe(0),oe(1)]}}function ob(o,e,i,r){const l=1<<e,u=o.slice(),h=1<<e-1-i;for(let p=0;p<l;p++)if((p&h)===0){const g=p|h,_=o[p],m=o[g];u[p]=rp(yl(r[0],_),yl(r[1],m)),u[g]=rp(yl(r[2],_),yl(r[3],m))}return u}function lb(o,e,i,r){const l=1<<e,u=o.slice(),d=1<<e-1-i,h=1<<e-1-r;for(let p=0;p<l;p++)if((p&d)!==0&&(p&h)===0){const g=p|h;u[p]=o[g],u[g]=o[p]}return u}function cb(o,e,i,r){const l=1<<e,u=o.slice(),d=1<<e-1-i,h=1<<e-1-r;for(let p=0;p<l;p++)(p&d)!==0&&(p&h)!==0&&(u[p]={re:-o[p].re,im:-o[p].im});return u}function ub(o,e,i,r){const l=1<<e,u=o.slice(),d=1<<e-1-i,h=1<<e-1-r;for(let p=0;p<l;p++){const g=(p&d)!==0,_=(p&h)!==0;if(g&&!_){const m=p&~d|h;u[p]=o[m],u[m]=o[p]}}return u}function Eh(o,e){const i=1<<e,r=[];for(let l=0;l<e;l++){const u=1<<e-1-l;let d=0,h=0,p=oe(0,0);for(let S=0;S<i;S++)if((S&u)===0){const x=S|u;d+=sp(o[S]),h+=sp(o[x]),p=rp(p,yl(o[S],rb(o[x])))}const g=2*p.re,_=-2*p.im,m=d-h,y=Math.min(1,Math.sqrt(g*g+_*_+m*m)),b=y>1e-6?Math.acos(Math.max(-1,Math.min(1,m/y))):0,M=Math.atan2(_,g),w=.5*(1+y*y);r.push({qubit:l,x:g,y:_,z:m,theta:b,phi:M,purity:w})}return r}function Th(o,e){const i={};for(let r=0;r<o.length;r++){const l=r.toString(2).padStart(e,"0");i[l]=sp(o[r])}return i}function fb(o,e,i=0){const r=Object.keys(o),l=r.map(d=>{const h=o[d];if(i<=0)return h;const p=1/r.length;return(1-i)*h+i*p}),u={};r.forEach(d=>u[d]=0);for(let d=0;d<e;d++){let h=Math.random(),p=0,g=r[r.length-1];for(let _=0;_<r.length;_++)if(p+=l[_],h<=p){g=r[_];break}u[g]=(u[g]||0)+1}return u}function Rx(o,e){let i=0;for(const r of Object.keys(o))i+=Math.sqrt((o[r]||0)*(e[r]||0));return Math.min(1,i*i)}function wx(o,e={}){const i=Math.max(1,Math.min(5,o.qubits)),r=e.shots??1024,l=e.noiseModel?.045:0,u=1<<i;let d=Array.from({length:u},(x,O)=>oe(O===0?1:0));const h=[{step:-1,label:"Initial |0…0⟩",statevector:d.slice(),probabilities:Th(d,i),bloch:Eh(d,i)}],p=[...o.gates].sort((x,O)=>x.step-O.step||x.target-O.target),g=p.reduce((x,O)=>Math.max(x,O.step),-1),_=[];let m=0;for(let x=0;x<=g;x++){const O=p.filter(T=>T.step===x);if(O.length===0)continue;const L=[];for(const T of O){if(T.gate==="M"){L.push(`M(q${T.target})`);continue}if(m++,T.gate==="CNOT"&&T.control!==void 0&&T.control!==T.target)d=lb(d,i,T.control,T.target),_.push([T.control,T.target]),L.push(`CX(q${T.control}→q${T.target})`);else if(T.gate==="CZ"&&T.control!==void 0&&T.control!==T.target)d=cb(d,i,T.control,T.target),_.push([T.control,T.target]),L.push(`CZ(q${T.control},q${T.target})`);else if(T.gate==="SWAP"&&T.control!==void 0&&T.control!==T.target)d=ub(d,i,T.control,T.target),L.push(`SWAP(q${T.control},q${T.target})`);else{const G=sb(T.gate,T.angle);d=ob(d,i,T.target,G),L.push(`${T.gate}(q${T.target})`)}}h.push({step:x,label:`Step ${x+1}: ${L.join(", ")}`,statevector:d.slice(),probabilities:Th(d,i),bloch:Eh(d,i)})}const y=Th(d,i),b=Eh(d,i),M=e.selectedBackends??["qiskit_aer","pennylane","cirq","ideal_statevector"],w={qiskit_aer:{label:"Qiskit Aer (qasm_simulator)",framework:"IBM Qiskit",note:"Bit order normalized from little-endian (qₙ…q₀) to big-endian display",baseMs:14.2},pennylane:{label:"PennyLane (default.qubit)",framework:"Xanadu PennyLane",note:"Native big-endian ordering (q₀…qₙ); QNode shot sampling",baseMs:11.8},cirq:{label:"Cirq (cirq.Simulator)",framework:"Google Cirq",note:"Moment-based execution; big-endian ordering (q₀…qₙ)",baseMs:12.6},ideal_statevector:{label:"Exact Statevector (Analytical)",framework:"QubitLab Engine",note:"Zero shot noise; exact complex amplitudes |ψ⟩",baseMs:1.4}},S=M.map(x=>{const O=w[x];if(x==="ideal_statevector"){const F={};return Object.entries(y).forEach(([P,H])=>{F[P]=Math.round(H*r)}),{backend:x,label:O.label,framework:O.framework,counts:F,probabilities:y,shots:r,executionMs:+(O.baseMs+m*.2).toFixed(1),bitOrderNote:O.note,fidelityVsIdeal:1}}const L=fb(y,r,l),T={};Object.entries(L).forEach(([F,P])=>{T[F]=P/r});const G=Rx(y,T);return{backend:x,label:O.label,framework:O.framework,counts:L,probabilities:T,shots:r,executionMs:+(O.baseMs+m*.6+Math.random()*4).toFixed(1),bitOrderNote:O.note,fidelityVsIdeal:+G.toFixed(4)}});return{snapshots:h,finalStatevector:d,idealProbabilities:y,bloch:b,backends:S,circuitDepth:g+1,gateCount:o.gates.length,entangledPairs:_}}function db(o){const e=Math.abs(o.re)<1e-4?0:o.re,i=Math.abs(o.im)<1e-4?0:o.im;if(i===0)return e.toFixed(3);if(e===0)return`${i.toFixed(3)}i`;const r=i>=0?"+":"-";return`${e.toFixed(2)}${r}${Math.abs(i).toFixed(2)}i`}function hb(o,e,i=.08){const r=wx(o,{shots:1024,selectedBackends:["ideal_statevector"]}),l=Rx(r.idealProbabilities,e),u=l>=1-i;return{passed:u,fidelity:+l.toFixed(4),message:u?`Verified! State probability fidelity is ${(l*100).toFixed(1)}%.`:`Not quite yet — fidelity is ${(l*100).toFixed(1)}%. Check your gate sequence or entanglement.`}}const pb=["H","X","Y","Z","S","T","RX","RY","RZ","CNOT","CZ","SWAP","M"],mb=({circuit:o,onChange:e,activeStep:i,maxSteps:r,onStepChange:l,snapshot:u})=>{const[d,h]=le.useState("H"),[p,g]=le.useState(null),[_,m]=le.useState(null),[y,b]=le.useState(90),M=(L,T,G)=>{const F=Is[L];if(F.isTwoQubit){if(!p||p.step!==G){g({qubit:T,step:G});return}if(p.qubit===T){g(null);return}const U=o.gates.filter(I=>!(I.step===G&&(I.target===T||I.target===p.qubit||I.control===T||I.control===p.qubit))),E={id:`g_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,gate:L,control:p.qubit,target:T,step:G};g(null),e({...o,gates:[...U,E]});return}g(null);const P=o.gates.filter(U=>!(U.step===G&&(U.target===T||U.control===T))),H={id:`g_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,gate:L,target:T,angle:F.hasAngle?y*Math.PI/180:void 0,step:G};e({...o,gates:[...P,H]})},w=L=>{e({...o,gates:o.gates.filter(T=>T.id!==L)})},S=L=>{const T=Math.max(1,Math.min(5,o.qubits+L)),G=o.gates.filter(F=>F.target<T&&(F.control===void 0||F.control<T));e({...o,qubits:T,gates:G})},x=L=>{const T=u.bloch[L];return T?Math.max(0,Math.min(1,(1-T.z)/2)):0},O=Is[d];return R.jsxs("div",{className:"q-card p-4",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-3",children:[R.jsxs("div",{className:"flex items-center gap-2.5",children:[R.jsx("span",{className:"h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]"}),R.jsx("h2",{className:"q-panel-title",children:"Visual Circuit Composer"}),R.jsxs("span",{className:"text-[12px] px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-cyan)] font-mono",children:[o.qubits," Qubits · ",o.name]})]}),R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("button",{onClick:()=>S(-1),disabled:o.qubits<=1,className:"p-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-cyan-400/50 disabled:opacity-40 text-slate-200 transition-colors",title:"Remove Qubit",children:R.jsx(LM,{className:"w-4 h-4"})}),R.jsx("button",{onClick:()=>S(1),disabled:o.qubits>=5,className:"p-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-cyan-400/50 disabled:opacity-40 text-slate-200 transition-colors",title:"Add Qubit (max 5)",children:R.jsx(BM,{className:"w-4 h-4"})}),R.jsxs("button",{onClick:()=>{g(null),e({...o,gates:[]})},className:"flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 text-[13px] font-medium transition-colors",children:[R.jsx(WM,{className:"w-3.5 h-3.5"}),"Clear"]})]})]}),R.jsxs("div",{className:"q-elevated p-2.5 mb-3 space-y-2",children:[R.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[R.jsx("span",{className:"text-[12px] font-semibold text-[var(--text-secondary)] mr-1",children:"GATES:"}),pb.map(L=>{const T=Is[L],G=d===L;return R.jsx("button",{draggable:!0,onDragStart:()=>{m(L),h(L)},onDragEnd:()=>m(null),onClick:()=>{h(L),g(null)},className:`px-2.5 py-1.5 rounded-[var(--radius-control)] text-[13px] font-mono font-semibold transition-all cursor-grab active:cursor-grabbing ${G?`bg-gradient-to-br ${T.color} text-white ring-2 ring-[var(--accent-cyan)] shadow-lg scale-105`:"bg-[#0b0f17] text-slate-300 border border-[var(--border-subtle)] hover:border-slate-500"}`,children:T.label},L)}),O.hasAngle&&R.jsxs("div",{className:"ml-auto flex items-center gap-2 text-[12px] text-[var(--accent-amber)] font-mono bg-amber-500/10 px-2.5 py-1 rounded-[var(--radius-control)] border border-amber-500/30",children:[R.jsxs("span",{children:["θ = ",y,"°"]}),R.jsx("input",{type:"range",min:15,max:360,step:15,value:y,onChange:L=>b(Number(L.target.value)),className:"w-20 accent-amber-400"})]})]}),R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]",children:[R.jsxs("span",{className:"flex items-center gap-1.5",children:[R.jsx(Ax,{className:"w-3.5 h-3.5 text-[var(--accent-cyan)]"}),R.jsxs("strong",{className:"text-[var(--text-primary)]",children:[O.name,":"]})," ",O.description]}),R.jsxs("span",{className:"font-mono text-[11px] text-[var(--accent-violet)] bg-violet-500/10 px-2 py-0.5 rounded",children:["U = ",O.matrixText]})]})]}),p&&R.jsxs("div",{className:"mb-3 flex items-center gap-2 text-[13px] text-[var(--accent-cyan)] bg-cyan-500/10 border border-cyan-500/40 px-3 py-2 rounded-[var(--radius-control)]",children:[R.jsx(Qp,{className:"w-4 h-4 shrink-0"}),R.jsxs("span",{children:["Control qubit set on ",R.jsxs("strong",{children:["q",p.qubit]})," (Step ",p.step+1,"). Click another qubit in column ",R.jsxs("strong",{children:["t",p.step+1]})," to place ",R.jsx("strong",{children:d}),"."]})]}),R.jsx("div",{className:"overflow-x-auto pb-2",children:R.jsxs("div",{className:"min-w-[660px] relative select-none",children:[R.jsxs("div",{className:"grid gap-1 mb-2",style:{gridTemplateColumns:`72px repeat(${o.steps}, minmax(50px, 1fr)) 104px`},children:[R.jsx("div",{className:"text-[12px] font-mono text-[var(--text-secondary)] pl-2",children:"Qubit"}),Array.from({length:o.steps}).map((L,T)=>R.jsxs("button",{onClick:()=>l(T),className:`text-[12px] font-mono py-0.5 rounded transition-colors ${i===T?"bg-cyan-500/20 text-[var(--accent-cyan)] border border-cyan-500/40 font-semibold":"text-[var(--text-secondary)] hover:text-white"}`,children:["t",T+1]},T)),R.jsx("div",{className:"text-[12px] font-mono text-[var(--text-secondary)] text-right pr-2",children:"Live P(|1⟩)"})]}),R.jsx("div",{className:"space-y-2.5 relative",children:Array.from({length:o.qubits}).map((L,T)=>{const G=x(T);return R.jsxs("div",{className:"grid items-center gap-1 relative h-12",style:{gridTemplateColumns:`72px repeat(${o.steps}, minmax(50px, 1fr)) 104px`},children:[R.jsx("div",{className:"absolute left-[72px] right-[108px] top-1/2 h-[2px] bg-slate-700/80 -z-0 pointer-events-none"}),R.jsx("div",{className:"flex items-center pl-1 z-10",children:R.jsxs("span",{className:"text-[12px] font-mono font-semibold text-[var(--accent-cyan)] bg-[#0b0f17] px-2.5 py-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)]",children:["q",T," |0⟩"]})}),Array.from({length:o.steps}).map((F,P)=>{const H=o.gates.find(lt=>lt.step===P&&lt.target===T),U=o.gates.find(lt=>lt.step===P&&lt.control===T),E=(p==null?void 0:p.qubit)===T&&(p==null?void 0:p.step)===P,I=i===P,$=o.gates.find(lt=>lt.step===P&&lt.control!==void 0&&lt.control!==lt.target);let tt="none";if($&&$.control!==void 0){const lt=Math.min($.control,$.target),ut=Math.max($.control,$.target);T===lt?tt="top":T===ut?tt="bottom":T>lt&&T<ut&&(tt="middle")}return R.jsxs("div",{onDragOver:lt=>lt.preventDefault(),onDrop:()=>{_&&M(_,T,P)},onClick:()=>{H?w(H.id):U?w(U.id):M(d,T,P)},className:`h-12 rounded-[var(--radius-control)] flex items-center justify-center relative z-10 cursor-pointer transition-all ${I?"bg-cyan-500/10 ring-1 ring-cyan-500/35":"hover:bg-slate-800/40"}`,children:[tt==="top"&&R.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 top-1/2 bottom-[-10px] w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none"}),tt==="middle"&&R.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 top-[-10px] bottom-[-10px] w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none"}),tt==="bottom"&&R.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 top-[-10px] bottom-1/2 w-[2px] bg-[var(--accent-cyan)]/80 pointer-events-none"}),H&&R.jsx("div",{title:`${Is[H.gate].name} (click to remove)`,className:`relative z-10 w-9 h-9 rounded-[var(--radius-control)] bg-gradient-to-br ${Is[H.gate].color} text-white font-mono font-bold text-[13px] flex items-center justify-center shadow-lg hover:scale-110 transition-transform`,children:H.gate==="CNOT"?"⊕":Is[H.gate].label}),U&&R.jsx("div",{title:`Control for ${U.gate} on q${U.target} (click to remove)`,className:"relative z-10 w-4 h-4 rounded-full bg-[var(--accent-cyan)] ring-4 ring-cyan-400/25 shadow-[0_0_12px_var(--accent-cyan)]"}),E&&R.jsx("div",{className:"relative z-10 w-5 h-5 rounded-full border-2 border-dashed border-[var(--accent-cyan)] animate-pulse"})]},P)}),R.jsxs("div",{className:"pl-2 pr-1 z-10 flex flex-col gap-1",children:[R.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[R.jsx("span",{className:"text-[var(--text-secondary)]",children:"|1⟩"}),R.jsxs("span",{className:"text-[var(--text-primary)] font-semibold",children:[(G*100).toFixed(0),"%"]})]}),R.jsx("div",{className:"h-2 w-full rounded-full bg-[#0b0f17] border border-[var(--border-subtle)] overflow-hidden",children:R.jsx("div",{className:"h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] transition-all duration-300",style:{width:`${G*100}%`}})})]})]},T)})})]})}),R.jsxs("div",{className:"mt-3 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3",children:[R.jsxs("div",{className:"flex items-center gap-2 text-[13px] text-[var(--text-secondary)]",children:[R.jsx(zM,{className:"w-4 h-4 text-[var(--accent-cyan)]"}),R.jsx("span",{className:"font-medium text-[var(--text-primary)]",children:"Time-Travel Stepper:"}),R.jsx("span",{className:"font-mono text-[var(--accent-cyan)]",children:i<0?"Initial |0…0⟩":`After Step ${i+1}`})]}),R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("button",{onClick:()=>l(-1),className:"p-1.5 rounded-[var(--radius-control)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-cyan-400/50 text-slate-200",title:"Reset to |0…0⟩",children:R.jsx(qM,{className:"w-3.5 h-3.5"})}),R.jsx("input",{type:"range",min:-1,max:Math.max(0,r-1),value:i,onChange:L=>l(Number(L.target.value)),className:"w-40 accent-cyan-400"}),R.jsx("button",{onClick:()=>l(Math.max(0,r-1)),className:"p-1.5 rounded-[var(--radius-control)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-cyan-400/50 text-slate-200",title:"Jump to Final State",children:R.jsx(XM,{className:"w-3.5 h-3.5"})})]})]})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="173",gb=0,M_=1,vb=2,Nx=1,_b=2,Ma=3,hr=0,ti=1,Oi=2,ur=0,ro=1,b_=2,E_=3,T_=4,xb=5,jr=100,yb=101,Sb=102,Mb=103,bb=104,Eb=200,Tb=201,Ab=202,Cb=203,op=204,lp=205,Rb=206,wb=207,Nb=208,Db=209,Ub=210,Lb=211,Ob=212,zb=213,Pb=214,cp=0,up=1,fp=2,lo=3,dp=4,hp=5,pp=6,mp=7,Dx=0,Bb=1,Ib=2,fr=0,Fb=1,Hb=2,Gb=3,Vb=4,qb=5,kb=6,Xb=7,Ux=300,co=301,uo=302,gp=303,vp=304,Gu=306,_p=1e3,Wr=1001,xp=1002,Pi=1003,jb=1004,$c=1005,Ji=1006,Ah=1007,Zr=1008,Aa=1009,Lx=1010,Ox=1011,El=1012,Jp=1013,Qr=1014,ba=1015,Tl=1016,$p=1017,tm=1018,fo=1020,zx=35902,Px=1021,Bx=1022,zi=1023,Ix=1024,Fx=1025,so=1026,ho=1027,Hx=1028,em=1029,Gx=1030,nm=1031,im=1033,Cu=33776,Ru=33777,wu=33778,Nu=33779,yp=35840,Sp=35841,Mp=35842,bp=35843,Ep=36196,Tp=37492,Ap=37496,Cp=37808,Rp=37809,wp=37810,Np=37811,Dp=37812,Up=37813,Lp=37814,Op=37815,zp=37816,Pp=37817,Bp=37818,Ip=37819,Fp=37820,Hp=37821,Du=36492,Gp=36494,Vp=36495,Vx=36283,qp=36284,kp=36285,Xp=36286,Yb=3200,Wb=3201,Zb=0,Qb=1,lr="",Mi="srgb",po="srgb-linear",Ou="linear",Ve="srgb",Fs=7680,A_=519,Kb=512,Jb=513,$b=514,qx=515,tE=516,eE=517,nE=518,iE=519,jp=35044,C_="300 es",Ea=2e3,zu=2001;class go{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,Yp=180/Math.PI;function dr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function aE(o,e){return(o%e+e)%e}function Rh(o,e,i){return(1-i)*o+i*e}function Ki(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qe(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Te{constructor(e=0,i=0){Te.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,r,l,u,d,h,p,g){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,p,g)}set(e,i,r,l,u,d,h,p,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=r,_[7]=d,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[3],p=r[6],g=r[1],_=r[4],m=r[7],y=r[2],b=r[5],M=r[8],w=l[0],S=l[3],x=l[6],O=l[1],L=l[4],T=l[7],G=l[2],F=l[5],P=l[8];return u[0]=d*w+h*O+p*G,u[3]=d*S+h*L+p*F,u[6]=d*x+h*T+p*P,u[1]=g*w+_*O+m*G,u[4]=g*S+_*L+m*F,u[7]=g*x+_*T+m*P,u[2]=y*w+b*O+M*G,u[5]=y*S+b*L+M*F,u[8]=y*x+b*T+M*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8];return i*d*_-i*h*g-r*u*_+r*h*p+l*u*g-l*d*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],m=_*d-h*g,y=h*p-_*u,b=g*u-d*p,M=i*m+r*y+l*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=m*w,e[1]=(l*g-_*r)*w,e[2]=(h*r-l*d)*w,e[3]=y*w,e[4]=(_*i-l*p)*w,e[5]=(l*u-h*i)*w,e[6]=b*w,e[7]=(r*p-g*i)*w,e[8]=(d*i-r*u)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(r*p,r*g,-r*(p*d+g*h)+d+e,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(wh.makeScale(e,i)),this}rotate(e){return this.premultiply(wh.makeRotation(-e)),this}translate(e,i){return this.premultiply(wh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wh=new he;function kx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Pu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function rE(){const o=Pu("canvas");return o.style.display="block",o}const R_={};function io(o){o in R_||(R_[o]=!0,console.warn(o))}function sE(o,e,i){return new Promise(function(r,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}function oE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const w_=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N_=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cE(){const o={enabled:!0,workingColorSpace:po,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Ve&&(l.r=Ta(l.r),l.g=Ta(l.g),l.b=Ta(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ve&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===lr?Ou:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[po]:{primaries:e,whitePoint:r,transfer:Ou,toXYZ:w_,fromXYZ:N_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:r,transfer:Ve,toXYZ:w_,fromXYZ:N_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),o}const Ue=cE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hs;class uE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hs===void 0&&(Hs=Pu("canvas")),Hs.width=e.width,Hs.height=e.height;const r=Hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hs}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Pu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ta(u[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ta(i[r]/255)*255):i[r]=Ta(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fE=0;class Xx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(Nh(l[d].image)):u.push(Nh(l[d]))}else u=Nh(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function Nh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dE=0;class Wn extends go{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=Wr,l=Wr,u=Ji,d=Zr,h=zi,p=Aa,g=Wn.DEFAULT_ANISOTROPY,_=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=dr(),this.name="",this.source=new Xx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _p:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case xp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _p:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case xp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Ux;Wn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,r=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const p=e.elements,g=p[0],_=p[4],m=p[8],y=p[1],b=p[5],M=p[9],w=p[2],S=p[6],x=p[10];if(Math.abs(_-y)<.01&&Math.abs(m-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(_+y)<.1&&Math.abs(m+w)<.1&&Math.abs(M+S)<.1&&Math.abs(g+b+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(g+1)/2,T=(b+1)/2,G=(x+1)/2,F=(_+y)/4,P=(m+w)/4,H=(M+S)/4;return L>T&&L>G?L<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(L),l=F/r,u=P/r):T>G?T<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(T),r=F/l,u=H/l):G<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(G),r=P/u,l=H/u),this.set(r,l,u,i),this}let O=Math.sqrt((S-M)*(S-M)+(m-w)*(m-w)+(y-_)*(y-_));return Math.abs(O)<.001&&(O=1),this.x=(S-M)/O,this.y=(m-w)/O,this.z=(y-_)/O,this.w=Math.acos((g+b+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hE extends go{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Wn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new Xx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kr extends hE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class jx extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pE extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,d,h){let p=r[l+0],g=r[l+1],_=r[l+2],m=r[l+3];const y=u[d+0],b=u[d+1],M=u[d+2],w=u[d+3];if(h===0){e[i+0]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m;return}if(h===1){e[i+0]=y,e[i+1]=b,e[i+2]=M,e[i+3]=w;return}if(m!==w||p!==y||g!==b||_!==M){let S=1-h;const x=p*y+g*b+_*M+m*w,O=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const G=Math.sqrt(L),F=Math.atan2(G,x*O);S=Math.sin(S*F)/G,h=Math.sin(h*F)/G}const T=h*O;if(p=p*S+y*T,g=g*S+b*T,_=_*S+M*T,m=m*S+w*T,S===1-h){const G=1/Math.sqrt(p*p+g*g+_*_+m*m);p*=G,g*=G,_*=G,m*=G}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,u,d){const h=r[l],p=r[l+1],g=r[l+2],_=r[l+3],m=u[d],y=u[d+1],b=u[d+2],M=u[d+3];return e[i]=h*M+_*m+p*b-g*y,e[i+1]=p*M+_*y+g*m-h*b,e[i+2]=g*M+_*b+h*y-p*m,e[i+3]=_*M-h*m-p*y-g*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,g=h(r/2),_=h(l/2),m=h(u/2),y=p(r/2),b=p(l/2),M=p(u/2);switch(d){case"XYZ":this._x=y*_*m+g*b*M,this._y=g*b*m-y*_*M,this._z=g*_*M+y*b*m,this._w=g*_*m-y*b*M;break;case"YXZ":this._x=y*_*m+g*b*M,this._y=g*b*m-y*_*M,this._z=g*_*M-y*b*m,this._w=g*_*m+y*b*M;break;case"ZXY":this._x=y*_*m-g*b*M,this._y=g*b*m+y*_*M,this._z=g*_*M+y*b*m,this._w=g*_*m-y*b*M;break;case"ZYX":this._x=y*_*m-g*b*M,this._y=g*b*m+y*_*M,this._z=g*_*M-y*b*m,this._w=g*_*m+y*b*M;break;case"YZX":this._x=y*_*m+g*b*M,this._y=g*b*m+y*_*M,this._z=g*_*M-y*b*m,this._w=g*_*m-y*b*M;break;case"XZY":this._x=y*_*m-g*b*M,this._y=g*b*m-y*_*M,this._z=g*_*M+y*b*m,this._w=g*_*m+y*b*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],g=i[2],_=i[6],m=i[10],y=r+h+m;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(_-p)*b,this._y=(u-g)*b,this._z=(d-l)*b}else if(r>h&&r>m){const b=2*Math.sqrt(1+r-h-m);this._w=(_-p)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(u+g)/b}else if(h>m){const b=2*Math.sqrt(1+h-r-m);this._w=(u-g)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(p+_)/b}else{const b=2*Math.sqrt(1+m-r-h);this._w=(d-l)/b,this._x=(u+g)/b,this._y=(p+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,d=e._w,h=i._x,p=i._y,g=i._z,_=i._w;return this._x=r*_+d*h+l*g-u*p,this._y=l*_+d*p+u*h-r*g,this._z=u*_+d*g+r*p-l*h,this._w=d*_-r*h-l*p-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const b=1-i;return this._w=b*d+i*this._w,this._x=b*r+i*this._x,this._y=b*l+i*this._y,this._z=b*u+i*this._z,this.normalize(),this}const g=Math.sqrt(p),_=Math.atan2(g,h),m=Math.sin((1-i)*_)/g,y=Math.sin(i*_)/g;return this._w=d*m+this._w*y,this._x=r*m+this._x*y,this._y=l*m+this._y*y,this._z=u*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,r=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(D_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(D_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,g=2*(d*l-h*r),_=2*(h*i-u*l),m=2*(u*r-d*i);return this.x=i+p*g+d*m-h*_,this.y=r+p*_+h*g-u*m,this.z=l+p*m+u*_-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-r*p,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dh=new nt,D_=new Al;class Cl{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Di):Di.fromBufferAttribute(u,d),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),tu.copy(r.boundingBox)),tu.applyMatrix4(e.matrixWorld),this.union(tu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),eu.subVectors(this.max,dl),Gs.subVectors(e.a,dl),Vs.subVectors(e.b,dl),qs.subVectors(e.c,dl),nr.subVectors(Vs,Gs),ir.subVectors(qs,Vs),Ir.subVectors(Gs,qs);let i=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ir.z,Ir.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ir.z,0,-Ir.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ir.y,Ir.x,0];return!Uh(i,Gs,Vs,qs,eu)||(i=[1,0,0,0,1,0,0,0,1],!Uh(i,Gs,Vs,qs,eu))?!1:(nu.crossVectors(nr,ir),i=[nu.x,nu.y,nu.z],Uh(i,Gs,Vs,qs,eu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Di=new nt,tu=new Cl,Gs=new nt,Vs=new nt,qs=new nt,nr=new nt,ir=new nt,Ir=new nt,dl=new nt,eu=new nt,nu=new nt,Fr=new nt;function Uh(o,e,i,r,l){for(let u=0,d=o.length-3;u<=d;u+=3){Fr.fromArray(o,u);const h=l.x*Math.abs(Fr.x)+l.y*Math.abs(Fr.y)+l.z*Math.abs(Fr.z),p=e.dot(Fr),g=i.dot(Fr),_=r.dot(Fr);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>h)return!1}return!0}const mE=new Cl,hl=new nt,Lh=new nt;class Vu{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):mE.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(hl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Lh)),this.expandByPoint(hl.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new nt,Oh=new nt,iu=new nt,ar=new nt,zh=new nt,au=new nt,Ph=new nt;class Yx{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Oh.copy(e).add(i).multiplyScalar(.5),iu.copy(i).sub(e).normalize(),ar.copy(this.origin).sub(Oh);const u=e.distanceTo(i)*.5,d=-this.direction.dot(iu),h=ar.dot(this.direction),p=-ar.dot(iu),g=ar.lengthSq(),_=Math.abs(1-d*d);let m,y,b,M;if(_>0)if(m=d*p-h,y=d*h-p,M=u*_,m>=0)if(y>=-M)if(y<=M){const w=1/_;m*=w,y*=w,b=m*(m+d*y+2*h)+y*(d*m+y+2*p)+g}else y=u,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*p)+g;else y=-u,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*p)+g;else y<=-M?(m=Math.max(0,-(-d*u+h)),y=m>0?-u:Math.min(Math.max(-u,-p),u),b=-m*m+y*(y+2*p)+g):y<=M?(m=0,y=Math.min(Math.max(-u,-p),u),b=y*(y+2*p)+g):(m=Math.max(0,-(d*u+h)),y=m>0?u:Math.min(Math.max(-u,-p),u),b=-m*m+y*(y+2*p)+g);else y=d>0?-u:u,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Oh).addScaledVector(iu,y),b}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const r=_a.dot(this.direction),l=_a.dot(_a)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,d,h,p;const g=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,l=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,l=(e.min.x-y.x)*g),_>=0?(u=(e.min.y-y.y)*_,d=(e.max.y-y.y)*_):(u=(e.max.y-y.y)*_,d=(e.min.y-y.y)*_),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),m>=0?(h=(e.min.z-y.z)*m,p=(e.max.z-y.z)*m):(h=(e.max.z-y.z)*m,p=(e.min.z-y.z)*m),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,r,l,u){zh.subVectors(i,e),au.subVectors(r,e),Ph.crossVectors(zh,au);let d=this.direction.dot(Ph),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ar.subVectors(this.origin,e);const p=h*this.direction.dot(au.crossVectors(ar,au));if(p<0)return null;const g=h*this.direction.dot(zh.cross(ar));if(g<0||p+g>d)return null;const _=-h*ar.dot(Ph);return _<0?null:this.at(_/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,i,r,l,u,d,h,p,g,_,m,y,b,M,w,S){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,p,g,_,m,y,b,M,w,S)}set(e,i,r,l,u,d,h,p,g,_,m,y,b,M,w,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=u,x[5]=d,x[9]=h,x[13]=p,x[2]=g,x[6]=_,x[10]=m,x[14]=y,x[3]=b,x[7]=M,x[11]=w,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/ks.setFromMatrixColumn(e,0).length(),u=1/ks.setFromMatrixColumn(e,1).length(),d=1/ks.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(l),g=Math.sin(l),_=Math.cos(u),m=Math.sin(u);if(e.order==="XYZ"){const y=d*_,b=d*m,M=h*_,w=h*m;i[0]=p*_,i[4]=-p*m,i[8]=g,i[1]=b+M*g,i[5]=y-w*g,i[9]=-h*p,i[2]=w-y*g,i[6]=M+b*g,i[10]=d*p}else if(e.order==="YXZ"){const y=p*_,b=p*m,M=g*_,w=g*m;i[0]=y+w*h,i[4]=M*h-b,i[8]=d*g,i[1]=d*m,i[5]=d*_,i[9]=-h,i[2]=b*h-M,i[6]=w+y*h,i[10]=d*p}else if(e.order==="ZXY"){const y=p*_,b=p*m,M=g*_,w=g*m;i[0]=y-w*h,i[4]=-d*m,i[8]=M+b*h,i[1]=b+M*h,i[5]=d*_,i[9]=w-y*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const y=d*_,b=d*m,M=h*_,w=h*m;i[0]=p*_,i[4]=M*g-b,i[8]=y*g+w,i[1]=p*m,i[5]=w*g+y,i[9]=b*g-M,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const y=d*p,b=d*g,M=h*p,w=h*g;i[0]=p*_,i[4]=w-y*m,i[8]=M*m+b,i[1]=m,i[5]=d*_,i[9]=-h*_,i[2]=-g*_,i[6]=b*m+M,i[10]=y-w*m}else if(e.order==="XZY"){const y=d*p,b=d*g,M=h*p,w=h*g;i[0]=p*_,i[4]=-m,i[8]=g*_,i[1]=y*m+w,i[5]=d*_,i[9]=b*m-M,i[2]=M*m-b,i[6]=h*_,i[10]=w*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gE,e,vE)}lookAt(e,i,r){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),rr.crossVectors(r,ui),rr.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),rr.crossVectors(r,ui)),rr.normalize(),ru.crossVectors(ui,rr),l[0]=rr.x,l[4]=ru.x,l[8]=ui.x,l[1]=rr.y,l[5]=ru.y,l[9]=ui.y,l[2]=rr.z,l[6]=ru.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[4],p=r[8],g=r[12],_=r[1],m=r[5],y=r[9],b=r[13],M=r[2],w=r[6],S=r[10],x=r[14],O=r[3],L=r[7],T=r[11],G=r[15],F=l[0],P=l[4],H=l[8],U=l[12],E=l[1],I=l[5],$=l[9],tt=l[13],lt=l[2],ut=l[6],X=l[10],st=l[14],K=l[3],xt=l[7],yt=l[11],Ft=l[15];return u[0]=d*F+h*E+p*lt+g*K,u[4]=d*P+h*I+p*ut+g*xt,u[8]=d*H+h*$+p*X+g*yt,u[12]=d*U+h*tt+p*st+g*Ft,u[1]=_*F+m*E+y*lt+b*K,u[5]=_*P+m*I+y*ut+b*xt,u[9]=_*H+m*$+y*X+b*yt,u[13]=_*U+m*tt+y*st+b*Ft,u[2]=M*F+w*E+S*lt+x*K,u[6]=M*P+w*I+S*ut+x*xt,u[10]=M*H+w*$+S*X+x*yt,u[14]=M*U+w*tt+S*st+x*Ft,u[3]=O*F+L*E+T*lt+G*K,u[7]=O*P+L*I+T*ut+G*xt,u[11]=O*H+L*$+T*X+G*yt,u[15]=O*U+L*tt+T*st+G*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],g=e[13],_=e[2],m=e[6],y=e[10],b=e[14],M=e[3],w=e[7],S=e[11],x=e[15];return M*(+u*p*m-l*g*m-u*h*y+r*g*y+l*h*b-r*p*b)+w*(+i*p*b-i*g*y+u*d*y-l*d*b+l*g*_-u*p*_)+S*(+i*g*m-i*h*b-u*d*m+r*d*b+u*h*_-r*g*_)+x*(-l*h*_-i*p*m+i*h*y+l*d*m-r*d*y+r*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],m=e[9],y=e[10],b=e[11],M=e[12],w=e[13],S=e[14],x=e[15],O=m*S*g-w*y*g+w*p*b-h*S*b-m*p*x+h*y*x,L=M*y*g-_*S*g-M*p*b+d*S*b+_*p*x-d*y*x,T=_*w*g-M*m*g+M*h*b-d*w*b-_*h*x+d*m*x,G=M*m*p-_*w*p-M*h*y+d*w*y+_*h*S-d*m*S,F=i*O+r*L+l*T+u*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=O*P,e[1]=(w*y*u-m*S*u-w*l*b+r*S*b+m*l*x-r*y*x)*P,e[2]=(h*S*u-w*p*u+w*l*g-r*S*g-h*l*x+r*p*x)*P,e[3]=(m*p*u-h*y*u-m*l*g+r*y*g+h*l*b-r*p*b)*P,e[4]=L*P,e[5]=(_*S*u-M*y*u+M*l*b-i*S*b-_*l*x+i*y*x)*P,e[6]=(M*p*u-d*S*u-M*l*g+i*S*g+d*l*x-i*p*x)*P,e[7]=(d*y*u-_*p*u+_*l*g-i*y*g-d*l*b+i*p*b)*P,e[8]=T*P,e[9]=(M*m*u-_*w*u-M*r*b+i*w*b+_*r*x-i*m*x)*P,e[10]=(d*w*u-M*h*u+M*r*g-i*w*g-d*r*x+i*h*x)*P,e[11]=(_*h*u-d*m*u-_*r*g+i*m*g+d*r*b-i*h*b)*P,e[12]=G*P,e[13]=(_*w*l-M*m*l+M*r*y-i*w*y-_*r*S+i*m*S)*P,e[14]=(M*h*l-d*w*l-M*r*p+i*w*p+d*r*S-i*h*S)*P,e[15]=(d*m*l-_*h*l+_*r*p-i*m*p-d*r*y+i*h*y)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,d=e.x,h=e.y,p=e.z,g=u*d,_=u*h;return this.set(g*d+r,g*h-l*p,g*p+l*h,0,g*h+l*p,_*h+r,_*p-l*d,0,g*p-l*h,_*p+l*d,u*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,g=u+u,_=d+d,m=h+h,y=u*g,b=u*_,M=u*m,w=d*_,S=d*m,x=h*m,O=p*g,L=p*_,T=p*m,G=r.x,F=r.y,P=r.z;return l[0]=(1-(w+x))*G,l[1]=(b+T)*G,l[2]=(M-L)*G,l[3]=0,l[4]=(b-T)*F,l[5]=(1-(y+x))*F,l[6]=(S+O)*F,l[7]=0,l[8]=(M+L)*P,l[9]=(S-O)*P,l[10]=(1-(y+w))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let u=ks.set(l[0],l[1],l[2]).length();const d=ks.set(l[4],l[5],l[6]).length(),h=ks.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const g=1/u,_=1/d,m=1/h;return Ui.elements[0]*=g,Ui.elements[1]*=g,Ui.elements[2]*=g,Ui.elements[4]*=_,Ui.elements[5]*=_,Ui.elements[6]*=_,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,i.setFromRotationMatrix(Ui),r.x=u,r.y=d,r.z=h,this}makePerspective(e,i,r,l,u,d,h=Ea){const p=this.elements,g=2*u/(i-e),_=2*u/(r-l),m=(i+e)/(i-e),y=(r+l)/(r-l);let b,M;if(h===Ea)b=-(d+u)/(d-u),M=-2*d*u/(d-u);else if(h===zu)b=-d/(d-u),M=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,u,d,h=Ea){const p=this.elements,g=1/(i-e),_=1/(r-l),m=1/(d-u),y=(i+e)*g,b=(r+l)*_;let M,w;if(h===Ea)M=(d+u)*m,w=-2*m;else if(h===zu)M=u*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=w,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const ks=new nt,Ui=new rn,gE=new nt(0,0,0),vE=new nt(1,1,1),rr=new nt,ru=new nt,ui=new nt,U_=new rn,L_=new Al;class Ca{constructor(e=0,i=0,r=0,l=Ca.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],_=l[9],m=l[2],y=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(Re(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return U_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return L_.setFromEuler(this),this.setFromQuaternion(L_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ca.DEFAULT_ORDER="XYZ";class Wx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _E=0;const O_=new nt,Xs=new Al,xa=new rn,su=new nt,pl=new nt,xE=new nt,yE=new Al,z_=new nt(1,0,0),P_=new nt(0,1,0),B_=new nt(0,0,1),I_={type:"added"},SE={type:"removed"},js={type:"childadded",child:null},Bh={type:"childremoved",child:null};class Hn extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new nt,i=new Ca,r=new Al,l=new nt(1,1,1);function u(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new rn},normalMatrix:{value:new he}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,i){return Xs.setFromAxisAngle(e,i),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(z_,e)}rotateY(e){return this.rotateOnAxis(P_,e)}rotateZ(e){return this.rotateOnAxis(B_,e)}translateOnAxis(e,i){return O_.copy(e).applyQuaternion(this.quaternion),this.position.add(O_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(z_,e)}translateY(e){return this.translateOnAxis(P_,e)}translateZ(e){return this.translateOnAxis(B_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?su.copy(e):su.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(pl,su,this.up):xa.lookAt(su,pl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Xs.setFromRotationMatrix(xa),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(I_),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(SE),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(I_),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,xE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,yE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const m=p[g];u(e.shapes,m)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),g=d(e.textures),_=d(e.images),m=d(e.shapes),y=d(e.skeletons),b=d(e.animations),M=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),_.length>0&&(r.images=_),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),b.length>0&&(r.animations=b),M.length>0&&(r.nodes=M)}return r.object=l,r;function d(h){const p=[];for(const g in h){const _=h[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Hn.DEFAULT_UP=new nt(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new nt,ya=new nt,Ih=new nt,Sa=new nt,Ys=new nt,Ws=new nt,F_=new nt,Fh=new nt,Hh=new nt,Gh=new nt,Vh=new on,qh=new on,kh=new on;class Ei{constructor(e=new nt,i=new nt,r=new nt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Li.subVectors(e,i),l.cross(Li);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){Li.subVectors(l,i),ya.subVectors(r,i),Ih.subVectors(e,i);const d=Li.dot(Li),h=Li.dot(ya),p=Li.dot(Ih),g=ya.dot(ya),_=ya.dot(Ih),m=d*g-h*h;if(m===0)return u.set(0,0,0),null;const y=1/m,b=(g*p-h*_)*y,M=(d*_-h*p)*y;return u.set(1-b-M,M,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,r,l,u,d,h,p){return this.getBarycoord(e,i,r,l,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Sa.x),p.addScaledVector(d,Sa.y),p.addScaledVector(h,Sa.z),p)}static getInterpolatedAttribute(e,i,r,l,u,d){return Vh.setScalar(0),qh.setScalar(0),kh.setScalar(0),Vh.fromBufferAttribute(e,i),qh.fromBufferAttribute(e,r),kh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Vh,u.x),d.addScaledVector(qh,u.y),d.addScaledVector(kh,u.z),d}static isFrontFacing(e,i,r,l){return Li.subVectors(r,i),ya.subVectors(e,i),Li.cross(ya).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Li.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ei.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,u){return Ei.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let d,h;Ys.subVectors(l,r),Ws.subVectors(u,r),Fh.subVectors(e,r);const p=Ys.dot(Fh),g=Ws.dot(Fh);if(p<=0&&g<=0)return i.copy(r);Hh.subVectors(e,l);const _=Ys.dot(Hh),m=Ws.dot(Hh);if(_>=0&&m<=_)return i.copy(l);const y=p*m-_*g;if(y<=0&&p>=0&&_<=0)return d=p/(p-_),i.copy(r).addScaledVector(Ys,d);Gh.subVectors(e,u);const b=Ys.dot(Gh),M=Ws.dot(Gh);if(M>=0&&b<=M)return i.copy(u);const w=b*g-p*M;if(w<=0&&g>=0&&M<=0)return h=g/(g-M),i.copy(r).addScaledVector(Ws,h);const S=_*M-b*m;if(S<=0&&m-_>=0&&b-M>=0)return F_.subVectors(u,l),h=(m-_)/(m-_+(b-M)),i.copy(l).addScaledVector(F_,h);const x=1/(S+w+y);return d=w*x,h=y*x,i.copy(r).addScaledVector(Ys,d).addScaledVector(Ws,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ou={h:0,s:0,l:0};function Xh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ze{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ue.workingColorSpace){if(e=aE(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,d=2*r-u;this.r=Xh(d,u,e+1/3),this.g=Xh(d,u,e),this.b=Xh(d,u,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=Mi){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mi){const r=Zx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Ue.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Re(Fn.r*255,0,255))*65536+Math.round(Re(Fn.g*255,0,255))*256+Math.round(Re(Fn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Fn.copy(this),i);const r=Fn.r,l=Fn.g,u=Fn.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let p,g;const _=(h+d)/2;if(h===d)p=0,g=0;else{const m=d-h;switch(g=_<=.5?m/(d+h):m/(2-d-h),d){case r:p=(l-u)/m+(l<u?6:0);break;case l:p=(u-r)/m+2;break;case u:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Mi){Ue.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,r=Fn.g,l=Fn.b;return e!==Mi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+i,sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(sr),e.getHSL(ou);const r=Rh(sr.h,ou.h,i),l=Rh(sr.s,ou.s,i),u=Rh(sr.l,ou.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new ze;ze.NAMES=Zx;let ME=0;class vo extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=ro,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=lp,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(r.blending=this.blending),this.side!==hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==op&&(r.blendSrc=this.blendSrc),this.blendDst!==lp&&(r.blendDst=this.blendDst),this.blendEquation!==jr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cr extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ca,this.combine=Dx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new nt,lu=new Te;let bE=0;class Bi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=jp,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)lu.fromBufferAttribute(this,i),lu.applyMatrix3(e),this.setXY(i,lu.x,lu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Ki(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ki(i,this.array)),i}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ki(i,this.array)),i}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ki(i,this.array)),i}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ki(i,this.array)),i}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),u=qe(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jp&&(e.usage=this.usage),e}}class Qx extends Bi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Kx extends Bi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class An extends Bi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let EE=0;const Si=new rn,jh=new Hn,Zs=new nt,fi=new Cl,ml=new Cl,Tn=new nt;class ei extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kx(e)?Kx:Qx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new he().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,r){return Si.makeTranslation(e,i,r),this.applyMatrix4(Si),this}scale(e,i,r){return Si.makeScale(e,i,r),this.applyMatrix4(Si),this}lookAt(e){return jh.lookAt(e),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new An(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];fi.setFromBufferAttribute(u),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Tn.addVectors(fi.min,ml.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,ml.max),fi.expandByPoint(Tn)):(fi.expandByPoint(ml.min),fi.expandByPoint(ml.max))}fi.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)Tn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let g=0,_=h.count;g<_;g++)Tn.fromBufferAttribute(h,g),p&&(Zs.fromBufferAttribute(e,g),Tn.add(Zs)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let H=0;H<r.count;H++)h[H]=new nt,p[H]=new nt;const g=new nt,_=new nt,m=new nt,y=new Te,b=new Te,M=new Te,w=new nt,S=new nt;function x(H,U,E){g.fromBufferAttribute(r,H),_.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),y.fromBufferAttribute(u,H),b.fromBufferAttribute(u,U),M.fromBufferAttribute(u,E),_.sub(g),m.sub(g),b.sub(y),M.sub(y);const I=1/(b.x*M.y-M.x*b.y);isFinite(I)&&(w.copy(_).multiplyScalar(M.y).addScaledVector(m,-b.y).multiplyScalar(I),S.copy(m).multiplyScalar(b.x).addScaledVector(_,-M.x).multiplyScalar(I),h[H].add(w),h[U].add(w),h[E].add(w),p[H].add(S),p[U].add(S),p[E].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,U=O.length;H<U;++H){const E=O[H],I=E.start,$=E.count;for(let tt=I,lt=I+$;tt<lt;tt+=3)x(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const L=new nt,T=new nt,G=new nt,F=new nt;function P(H){G.fromBufferAttribute(l,H),F.copy(G);const U=h[H];L.copy(U),L.sub(G.multiplyScalar(G.dot(U))).normalize(),T.crossVectors(F,U);const I=T.dot(p[H])<0?-1:1;d.setXYZW(H,L.x,L.y,L.z,I)}for(let H=0,U=O.length;H<U;++H){const E=O[H],I=E.start,$=E.count;for(let tt=I,lt=I+$;tt<lt;tt+=3)P(e.getX(tt+0)),P(e.getX(tt+1)),P(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Bi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,b=r.count;y<b;y++)r.setXYZ(y,0,0,0);const l=new nt,u=new nt,d=new nt,h=new nt,p=new nt,g=new nt,_=new nt,m=new nt;if(e)for(let y=0,b=e.count;y<b;y+=3){const M=e.getX(y+0),w=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),_.subVectors(d,u),m.subVectors(l,u),_.cross(m),h.fromBufferAttribute(r,M),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.add(_),p.add(_),g.add(_),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,b=i.count;y<b;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),_.subVectors(d,u),m.subVectors(l,u),_.cross(m),r.setXYZ(y+0,_.x,_.y,_.z),r.setXYZ(y+1,_.x,_.y,_.z),r.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(h,p){const g=h.array,_=h.itemSize,m=h.normalized,y=new g.constructor(p.length*_);let b=0,M=0;for(let w=0,S=p.length;w<S;w++){h.isInterleavedBufferAttribute?b=p[w]*h.data.stride+h.offset:b=p[w]*_;for(let x=0;x<_;x++)y[M++]=g[b++]}return new Bi(y,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ei,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,r);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let _=0,m=g.length;_<m;_++){const y=g[_],b=e(y,r);p.push(b)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let m=0,y=g.length;m<y;m++){const b=g[m];_.push(b.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const u=e.morphAttributes;for(const g in u){const _=[],m=u[g];for(let y=0,b=m.length;y<b;y++)_.push(m[y].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,_=d.length;g<_;g++){const m=d[g];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const H_=new rn,Hr=new Yx,cu=new Vu,G_=new nt,uu=new nt,fu=new nt,du=new nt,Yh=new nt,hu=new nt,V_=new nt,pu=new nt;class Yn extends Hn{constructor(e=new ei,i=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){hu.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const _=h[p],m=u[p];_!==0&&(Yh.fromBufferAttribute(m,e),d?hu.addScaledVector(Yh,_):hu.addScaledVector(Yh.sub(i),_))}i.add(hu)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),cu.copy(r.boundingSphere),cu.applyMatrix4(u),Hr.copy(e.ray).recast(e.near),!(cu.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(cu,G_)===null||Hr.origin.distanceToSquared(G_)>(e.far-e.near)**2))&&(H_.copy(u).invert(),Hr.copy(e.ray).applyMatrix4(H_),!(r.boundingBox!==null&&Hr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Hr)))}_computeIntersections(e,i,r){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,_=u.attributes.uv1,m=u.attributes.normal,y=u.groups,b=u.drawRange;if(h!==null)if(Array.isArray(d))for(let M=0,w=y.length;M<w;M++){const S=y[M],x=d[S.materialIndex],O=Math.max(S.start,b.start),L=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let T=O,G=L;T<G;T+=3){const F=h.getX(T),P=h.getX(T+1),H=h.getX(T+2);l=mu(this,x,e,r,g,_,m,F,P,H),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,b.start),w=Math.min(h.count,b.start+b.count);for(let S=M,x=w;S<x;S+=3){const O=h.getX(S),L=h.getX(S+1),T=h.getX(S+2);l=mu(this,d,e,r,g,_,m,O,L,T),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let M=0,w=y.length;M<w;M++){const S=y[M],x=d[S.materialIndex],O=Math.max(S.start,b.start),L=Math.min(p.count,Math.min(S.start+S.count,b.start+b.count));for(let T=O,G=L;T<G;T+=3){const F=T,P=T+1,H=T+2;l=mu(this,x,e,r,g,_,m,F,P,H),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,b.start),w=Math.min(p.count,b.start+b.count);for(let S=M,x=w;S<x;S+=3){const O=S,L=S+1,T=S+2;l=mu(this,d,e,r,g,_,m,O,L,T),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function TE(o,e,i,r,l,u,d,h){let p;if(e.side===ti?p=r.intersectTriangle(d,u,l,!0,h):p=r.intersectTriangle(l,u,d,e.side===hr,h),p===null)return null;pu.copy(h),pu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(pu);return g<i.near||g>i.far?null:{distance:g,point:pu.clone(),object:o}}function mu(o,e,i,r,l,u,d,h,p,g){o.getVertexPosition(h,uu),o.getVertexPosition(p,fu),o.getVertexPosition(g,du);const _=TE(o,e,i,r,uu,fu,du,V_);if(_){const m=new nt;Ei.getBarycoord(V_,uu,fu,du,m),l&&(_.uv=Ei.getInterpolatedAttribute(l,h,p,g,m,new Te)),u&&(_.uv1=Ei.getInterpolatedAttribute(u,h,p,g,m,new Te)),d&&(_.normal=Ei.getInterpolatedAttribute(d,h,p,g,m,new nt),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:h,b:p,c:g,normal:new nt,materialIndex:0};Ei.getNormal(uu,fu,du,y.normal),_.face=y,_.barycoord=m}return _}class Rl extends ei{constructor(e=1,i=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],_=[],m=[];let y=0,b=0;M("z","y","x",-1,-1,r,i,e,d,u,0),M("z","y","x",1,-1,r,i,-e,d,u,1),M("x","z","y",1,1,e,r,i,l,d,2),M("x","z","y",1,-1,e,r,-i,l,d,3),M("x","y","z",1,-1,e,i,r,l,u,4),M("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(_,3)),this.setAttribute("uv",new An(m,2));function M(w,S,x,O,L,T,G,F,P,H,U){const E=T/P,I=G/H,$=T/2,tt=G/2,lt=F/2,ut=P+1,X=H+1;let st=0,K=0;const xt=new nt;for(let yt=0;yt<X;yt++){const Ft=yt*I-tt;for(let Xt=0;Xt<ut;Xt++){const ce=Xt*E-$;xt[w]=ce*O,xt[S]=Ft*L,xt[x]=lt,g.push(xt.x,xt.y,xt.z),xt[w]=0,xt[S]=0,xt[x]=F>0?1:-1,_.push(xt.x,xt.y,xt.z),m.push(Xt/P),m.push(1-yt/H),st+=1}}for(let yt=0;yt<H;yt++)for(let Ft=0;Ft<P;Ft++){const Xt=y+Ft+ut*yt,ce=y+Ft+ut*(yt+1),D=y+(Ft+1)+ut*(yt+1),W=y+(Ft+1)+ut*yt;p.push(Xt,ce,W),p.push(ce,D,W),K+=6}h.addGroup(b,K,U),b+=K,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function jn(o){const e={};for(let i=0;i<o.length;i++){const r=mo(o[i]);for(const l in r)e[l]=r[l]}return e}function AE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Jx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const CE={clone:mo,merge:jn};var RE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pr extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RE,this.fragmentShader=wE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=AE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class $x extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ea}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new nt,q_=new Te,k_=new Te;class bi extends $x{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Yp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,i){return this.getViewBounds(e,q_,k_),i.subVectors(k_,q_)}setViewOffset(e,i,r,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ch*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*r/g,l*=d.width/p,r*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qs=-90,Ks=1;class NE extends Hn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new bi(Qs,Ks,e,i);l.layers=this.layers,this.add(l);const u=new bi(Qs,Ks,e,i);u.layers=this.layers,this.add(u);const d=new bi(Qs,Ks,e,i);d.layers=this.layers,this.add(d);const h=new bi(Qs,Ks,e,i);h.layers=this.layers,this.add(h);const p=new bi(Qs,Ks,e,i);p.layers=this.layers,this.add(p);const g=new bi(Qs,Ks,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,d,h,p]=i;for(const g of i)this.remove(g);if(e===Ea)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===zu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,_]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,u),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(m,y,b),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class ty extends Wn{constructor(e,i,r,l,u,d,h,p,g,_){e=e!==void 0?e:[],i=i!==void 0?i:co,super(e,i,r,l,u,d,h,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DE extends Kr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new ty(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ji}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Rl(5,5,5),u=new pr({name:"CubemapFromEquirect",uniforms:mo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:ur});u.uniforms.tEquirect.value=i;const d=new Yn(l,u),h=i.minFilter;return i.minFilter===Zr&&(i.minFilter=Ji),new NE(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,r,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(u)}}class Sl extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UE={type:"move"};class Wh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const w of e.hand.values()){const S=i.getJointPose(w,r),x=this._getHandJoint(g,w);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const _=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],y=_.position.distanceTo(m.position),b=.02,M=.005;g.inputState.pinching&&y>b+M?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=b-M&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(UE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Sl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class LE extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ca,this.environmentIntensity=1,this.environmentRotation=new Ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class OE{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=jp,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new nt;class Bu{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.applyMatrix4(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.applyNormalMatrix(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.transformDirection(e),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=Ki(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Ki(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Ki(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Ki(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Ki(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),u=qe(u,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new Bi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ey extends vo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const gl=new nt,$s=new nt,to=new nt,eo=new Te,vl=new Te,ny=new rn,gu=new nt,_l=new nt,vu=new nt,X_=new Te,Zh=new Te,j_=new Te;class zE extends Hn{constructor(e=new ey){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new ei;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new OE(i,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Bu(r,3,0,!1)),Js.setAttribute("uv",new Bu(r,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Te(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),ny.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-to.z);const r=this.material.rotation;let l,u;r!==0&&(u=Math.cos(r),l=Math.sin(r));const d=this.center;_u(gu.set(-.5,-.5,0),to,d,$s,l,u),_u(_l.set(.5,-.5,0),to,d,$s,l,u),_u(vu.set(.5,.5,0),to,d,$s,l,u),X_.set(0,0),Zh.set(1,0),j_.set(1,1);let h=e.ray.intersectTriangle(gu,_l,vu,!1,gl);if(h===null&&(_u(_l.set(-.5,.5,0),to,d,$s,l,u),Zh.set(0,1),h=e.ray.intersectTriangle(gu,vu,_l,!1,gl),h===null))return;const p=e.ray.origin.distanceTo(gl);p<e.near||p>e.far||i.push({distance:p,point:gl.clone(),uv:Ei.getInterpolation(gl,gu,_l,vu,X_,Zh,j_,new Te),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function _u(o,e,i,r,l,u){eo.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(vl.x=u*eo.x-l*eo.y,vl.y=l*eo.x+u*eo.y):vl.copy(eo),o.copy(e),o.x+=vl.x,o.y+=vl.y,o.applyMatrix4(ny)}const Qh=new nt,PE=new nt,BE=new he;class kr{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Qh.subVectors(r,i).cross(PE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Qh),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||BE.getNormalMatrix(e),l=this.coplanarPoint(Qh).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Vu,xu=new nt;class iy{constructor(e=new kr,i=new kr,r=new kr,l=new kr,u=new kr,d=new kr){this.planes=[e,i,r,l,u,d]}set(e,i,r,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ea){const r=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],p=l[3],g=l[4],_=l[5],m=l[6],y=l[7],b=l[8],M=l[9],w=l[10],S=l[11],x=l[12],O=l[13],L=l[14],T=l[15];if(r[0].setComponents(p-u,y-g,S-b,T-x).normalize(),r[1].setComponents(p+u,y+g,S+b,T+x).normalize(),r[2].setComponents(p+d,y+_,S+M,T+O).normalize(),r[3].setComponents(p-d,y-_,S-M,T-O).normalize(),r[4].setComponents(p-h,y-m,S-w,T-L).normalize(),i===Ea)r[5].setComponents(p+h,y+m,S+w,T+L).normalize();else if(i===zu)r[5].setComponents(h,m,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class am extends vo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Iu=new nt,Fu=new nt,Y_=new rn,xl=new Yx,yu=new Vu,Kh=new nt,W_=new nt;class ay extends Hn{constructor(e=new ei,i=new am){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,u=i.count;l<u;l++)Iu.fromBufferAttribute(i,l-1),Fu.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Iu.distanceTo(Fu);e.setAttribute("lineDistance",new An(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),yu.copy(r.boundingSphere),yu.applyMatrix4(l),yu.radius+=u,e.ray.intersectsSphere(yu)===!1)return;Y_.copy(l).invert(),xl.copy(e.ray).applyMatrix4(Y_);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,g=this.isLineSegments?2:1,_=r.index,y=r.attributes.position;if(_!==null){const b=Math.max(0,d.start),M=Math.min(_.count,d.start+d.count);for(let w=b,S=M-1;w<S;w+=g){const x=_.getX(w),O=_.getX(w+1),L=Su(this,e,xl,p,x,O,w);L&&i.push(L)}if(this.isLineLoop){const w=_.getX(M-1),S=_.getX(b),x=Su(this,e,xl,p,w,S,M-1);x&&i.push(x)}}else{const b=Math.max(0,d.start),M=Math.min(y.count,d.start+d.count);for(let w=b,S=M-1;w<S;w+=g){const x=Su(this,e,xl,p,w,w+1,w);x&&i.push(x)}if(this.isLineLoop){const w=Su(this,e,xl,p,M-1,b,M-1);w&&i.push(w)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function Su(o,e,i,r,l,u,d){const h=o.geometry.attributes.position;if(Iu.fromBufferAttribute(h,l),Fu.fromBufferAttribute(h,u),i.distanceSqToSegment(Iu,Fu,Kh,W_)>r)return;Kh.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Kh);if(!(g<e.near||g>e.far))return{distance:g,point:W_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}class IE extends Wn{constructor(e,i,r,l,u,d,h,p,g){super(e,i,r,l,u,d,h,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ry extends Wn{constructor(e,i,r,l,u,d,h,p,g,_=so){if(_!==so&&_!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===so&&(r=Qr),r===void 0&&_===ho&&(r=fo),super(null,l,u,d,h,p,_,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class rm extends ei{constructor(e=1,i=1,r=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),u=Math.floor(u);const _=[],m=[],y=[],b=[];let M=0;const w=[],S=r/2;let x=0;O(),d===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new An(m,3)),this.setAttribute("normal",new An(y,3)),this.setAttribute("uv",new An(b,2));function O(){const T=new nt,G=new nt;let F=0;const P=(i-e)/r;for(let H=0;H<=u;H++){const U=[],E=H/u,I=E*(i-e)+e;for(let $=0;$<=l;$++){const tt=$/l,lt=tt*p+h,ut=Math.sin(lt),X=Math.cos(lt);G.x=I*ut,G.y=-E*r+S,G.z=I*X,m.push(G.x,G.y,G.z),T.set(ut,P,X).normalize(),y.push(T.x,T.y,T.z),b.push(tt,1-E),U.push(M++)}w.push(U)}for(let H=0;H<l;H++)for(let U=0;U<u;U++){const E=w[U][H],I=w[U+1][H],$=w[U+1][H+1],tt=w[U][H+1];(e>0||U!==0)&&(_.push(E,I,tt),F+=3),(i>0||U!==u-1)&&(_.push(I,$,tt),F+=3)}g.addGroup(x,F,0),x+=F}function L(T){const G=M,F=new Te,P=new nt;let H=0;const U=T===!0?e:i,E=T===!0?1:-1;for(let $=1;$<=l;$++)m.push(0,S*E,0),y.push(0,E,0),b.push(.5,.5),M++;const I=M;for(let $=0;$<=l;$++){const lt=$/l*p+h,ut=Math.cos(lt),X=Math.sin(lt);P.x=U*X,P.y=S*E,P.z=U*ut,m.push(P.x,P.y,P.z),y.push(0,E,0),F.x=ut*.5+.5,F.y=X*.5*E+.5,b.push(F.x,F.y),M++}for(let $=0;$<l;$++){const tt=G+$,lt=I+$;T===!0?_.push(lt,lt+1,tt):_.push(lt+1,lt,tt),H+=3}g.addGroup(x,H,T===!0?1:2),x+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qu extends ei{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(r),p=Math.floor(l),g=h+1,_=p+1,m=e/h,y=i/p,b=[],M=[],w=[],S=[];for(let x=0;x<_;x++){const O=x*y-d;for(let L=0;L<g;L++){const T=L*m-u;M.push(T,-O,0),w.push(0,0,1),S.push(L/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let O=0;O<h;O++){const L=O+g*x,T=O+g*(x+1),G=O+1+g*(x+1),F=O+1+g*x;b.push(L,T,F),b.push(T,G,F)}this.setIndex(b),this.setAttribute("position",new An(M,3)),this.setAttribute("normal",new An(w,3)),this.setAttribute("uv",new An(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hu extends ei{constructor(e=.5,i=1,r=32,l=1,u=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:l,thetaStart:u,thetaLength:d},r=Math.max(3,r),l=Math.max(1,l);const h=[],p=[],g=[],_=[];let m=e;const y=(i-e)/l,b=new nt,M=new Te;for(let w=0;w<=l;w++){for(let S=0;S<=r;S++){const x=u+S/r*d;b.x=m*Math.cos(x),b.y=m*Math.sin(x),p.push(b.x,b.y,b.z),g.push(0,0,1),M.x=(b.x/i+1)/2,M.y=(b.y/i+1)/2,_.push(M.x,M.y)}m+=y}for(let w=0;w<l;w++){const S=w*(r+1);for(let x=0;x<r;x++){const O=x+S,L=O,T=O+r+1,G=O+r+2,F=O+1;h.push(L,T,F),h.push(T,G,F)}}this.setIndex(h),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(g,3)),this.setAttribute("uv",new An(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bl extends ei{constructor(e=1,i=32,r=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let g=0;const _=[],m=new nt,y=new nt,b=[],M=[],w=[],S=[];for(let x=0;x<=r;x++){const O=[],L=x/r;let T=0;x===0&&d===0?T=.5/i:x===r&&p===Math.PI&&(T=-.5/i);for(let G=0;G<=i;G++){const F=G/i;m.x=-e*Math.cos(l+F*u)*Math.sin(d+L*h),m.y=e*Math.cos(d+L*h),m.z=e*Math.sin(l+F*u)*Math.sin(d+L*h),M.push(m.x,m.y,m.z),y.copy(m).normalize(),w.push(y.x,y.y,y.z),S.push(F+T,1-L),O.push(g++)}_.push(O)}for(let x=0;x<r;x++)for(let O=0;O<i;O++){const L=_[x][O+1],T=_[x][O],G=_[x+1][O],F=_[x+1][O+1];(x!==0||d>0)&&b.push(L,T,F),(x!==r-1||p<Math.PI)&&b.push(T,G,F)}this.setIndex(b),this.setAttribute("position",new An(M,3)),this.setAttribute("normal",new An(w,3)),this.setAttribute("uv",new An(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class FE extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class HE extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class GE extends $x{constructor(e=-1,i=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class VE extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Z_=new nt;let Mu,Jh;class qE extends Hn{constructor(e=new nt(0,0,1),i=new nt(0,0,0),r=1,l=16776960,u=r*.2,d=u*.2){super(),this.type="ArrowHelper",Mu===void 0&&(Mu=new ei,Mu.setAttribute("position",new An([0,0,0,0,1,0],3)),Jh=new rm(0,.5,1,5,1),Jh.translate(0,-.5,0)),this.position.copy(i),this.line=new ay(Mu,new am({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Yn(Jh,new cr({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(r,u,d)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Z_.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(Z_,i)}}setLength(e,i=e*.2,r=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(r,i,r),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}function Q_(o,e,i,r){const l=kE(r);switch(i){case Px:return o*e;case Ix:return o*e;case Fx:return o*e*2;case Hx:return o*e/l.components*l.byteLength;case em:return o*e/l.components*l.byteLength;case Gx:return o*e*2/l.components*l.byteLength;case nm:return o*e*2/l.components*l.byteLength;case Bx:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case im:return o*e*4/l.components*l.byteLength;case Cu:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case wu:case Nu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:case bp:return Math.max(o,16)*Math.max(e,8)/4;case yp:case Mp:return Math.max(o,8)*Math.max(e,8)/2;case Ep:case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case wp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Op:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Fp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Hp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Du:case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Vx:case qp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case kp:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function kE(o){switch(o){case Aa:case Lx:return{byteLength:1,components:1};case El:case Ox:case Tl:return{byteLength:2,components:1};case $p:case tm:return{byteLength:2,components:4};case Qr:case Jp:case ba:return{byteLength:4,components:1};case zx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sy(){let o=null,e=!1,i=null,r=null;function l(u,d){i(u,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function XE(o){const e=new WeakMap;function i(h,p){const g=h.array,_=h.usage,m=g.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,g,_),h.onUploadCallback();let b;if(g instanceof Float32Array)b=o.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)b=o.SHORT;else if(g instanceof Uint32Array)b=o.UNSIGNED_INT;else if(g instanceof Int32Array)b=o.INT;else if(g instanceof Int8Array)b=o.BYTE;else if(g instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:b,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,p,g){const _=p.array,m=p.updateRanges;if(o.bindBuffer(g,h),m.length===0)o.bufferSubData(g,0,_);else{m.sort((b,M)=>b.start-M.start);let y=0;for(let b=1;b<m.length;b++){const M=m[y],w=m[b];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++y,m[y]=w)}m.length=y+1;for(let b=0,M=m.length;b<M;b++){const w=m[b];o.bufferSubData(g,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}var jE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YE=`#ifdef USE_ALPHAHASH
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
#endif`,WE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JE=`#ifdef USE_AOMAP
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
#endif`,$E=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,eT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rT=`#ifdef USE_IRIDESCENCE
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
#endif`,sT=`#ifdef USE_BUMPMAP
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
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mT=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vT=`vec3 transformedNormal = objectNormal;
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
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MT="gl_FragColor = linearToOutputTexel( gl_FragColor );",bT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ET=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,AT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,wT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LT=`#ifdef USE_GRADIENTMAP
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
}`,OT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BT=`uniform bool receiveShadow;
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
#endif`,IT=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,FT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,kT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,XT=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,jT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,SA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NA=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,DA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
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
#endif`,LA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,zA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FA=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jA=`uniform sampler2D t2D;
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
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KA=`#include <common>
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
}`,JA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$A=`#define DISTANCE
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
}`,t2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,s2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,f2=`#define NORMAL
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
}`,d2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,h2=`#define PHONG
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
}`,p2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,v2=`#define TOON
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
}`,_2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x2=`uniform float size;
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
}`,y2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,M2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:jE,alphahash_pars_fragment:YE,alphamap_fragment:WE,alphamap_pars_fragment:ZE,alphatest_fragment:QE,alphatest_pars_fragment:KE,aomap_fragment:JE,aomap_pars_fragment:$E,batching_pars_vertex:tT,batching_vertex:eT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:aT,iridescence_fragment:rT,bumpmap_pars_fragment:sT,clipping_planes_fragment:oT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:fT,color_pars_fragment:dT,color_pars_vertex:hT,color_vertex:pT,common:mT,cube_uv_reflection_fragment:gT,defaultnormal_vertex:vT,displacementmap_pars_vertex:_T,displacementmap_vertex:xT,emissivemap_fragment:yT,emissivemap_pars_fragment:ST,colorspace_fragment:MT,colorspace_pars_fragment:bT,envmap_fragment:ET,envmap_common_pars_fragment:TT,envmap_pars_fragment:AT,envmap_pars_vertex:CT,envmap_physical_pars_fragment:IT,envmap_vertex:RT,fog_vertex:wT,fog_pars_vertex:NT,fog_fragment:DT,fog_pars_fragment:UT,gradientmap_pars_fragment:LT,lightmap_pars_fragment:OT,lights_lambert_fragment:zT,lights_lambert_pars_fragment:PT,lights_pars_begin:BT,lights_toon_fragment:FT,lights_toon_pars_fragment:HT,lights_phong_fragment:GT,lights_phong_pars_fragment:VT,lights_physical_fragment:qT,lights_physical_pars_fragment:kT,lights_fragment_begin:XT,lights_fragment_maps:jT,lights_fragment_end:YT,logdepthbuf_fragment:WT,logdepthbuf_pars_fragment:ZT,logdepthbuf_pars_vertex:QT,logdepthbuf_vertex:KT,map_fragment:JT,map_pars_fragment:$T,map_particle_fragment:tA,map_particle_pars_fragment:eA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:aA,morphcolor_vertex:rA,morphnormal_vertex:sA,morphtarget_pars_vertex:oA,morphtarget_vertex:lA,normal_fragment_begin:cA,normal_fragment_maps:uA,normal_pars_fragment:fA,normal_pars_vertex:dA,normal_vertex:hA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:vA,iridescence_pars_fragment:_A,opaque_fragment:xA,packing:yA,premultiplied_alpha_fragment:SA,project_vertex:MA,dithering_fragment:bA,dithering_pars_fragment:EA,roughnessmap_fragment:TA,roughnessmap_pars_fragment:AA,shadowmap_pars_fragment:CA,shadowmap_pars_vertex:RA,shadowmap_vertex:wA,shadowmask_pars_fragment:NA,skinbase_vertex:DA,skinning_pars_vertex:UA,skinning_vertex:LA,skinnormal_vertex:OA,specularmap_fragment:zA,specularmap_pars_fragment:PA,tonemapping_fragment:BA,tonemapping_pars_fragment:IA,transmission_fragment:FA,transmission_pars_fragment:HA,uv_pars_fragment:GA,uv_pars_vertex:VA,uv_vertex:qA,worldpos_vertex:kA,background_vert:XA,background_frag:jA,backgroundCube_vert:YA,backgroundCube_frag:WA,cube_vert:ZA,cube_frag:QA,depth_vert:KA,depth_frag:JA,distanceRGBA_vert:$A,distanceRGBA_frag:t2,equirect_vert:e2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:a2,meshbasic_vert:r2,meshbasic_frag:s2,meshlambert_vert:o2,meshlambert_frag:l2,meshmatcap_vert:c2,meshmatcap_frag:u2,meshnormal_vert:f2,meshnormal_frag:d2,meshphong_vert:h2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:v2,meshtoon_frag:_2,points_vert:x2,points_frag:y2,shadow_vert:S2,shadow_frag:M2,sprite_vert:b2,sprite_frag:E2},Ut={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Qi={basic:{uniforms:jn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:jn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:jn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:jn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:jn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:jn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:jn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:jn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:jn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:jn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:jn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:jn([Ut.common,Ut.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:jn([Ut.lights,Ut.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Qi.physical={uniforms:jn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const bu={r:0,b:0,g:0},Vr=new Ca,T2=new rn;function A2(o,e,i,r,l,u,d){const h=new ze(0);let p=u===!0?0:1,g,_,m=null,y=0,b=null;function M(L){let T=L.isScene===!0?L.background:null;return T&&T.isTexture&&(T=(L.backgroundBlurriness>0?i:e).get(T)),T}function w(L){let T=!1;const G=M(L);G===null?x(h,p):G&&G.isColor&&(x(G,1),T=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,T){const G=M(T);G&&(G.isCubeTexture||G.mapping===Gu)?(_===void 0&&(_=new Yn(new Rl(1,1,1),new pr({name:"BackgroundCubeMaterial",uniforms:mo(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Vr.copy(T.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),_.material.uniforms.envMap.value=G,_.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(Vr)),_.material.toneMapped=Ue.getTransfer(G.colorSpace)!==Ve,(m!==G||y!==G.version||b!==o.toneMapping)&&(_.material.needsUpdate=!0,m=G,y=G.version,b=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):G&&G.isTexture&&(g===void 0&&(g=new Yn(new qu(2,2),new pr({name:"BackgroundMaterial",uniforms:mo(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=G,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(G.colorSpace)!==Ve,G.matrixAutoUpdate===!0&&G.updateMatrix(),g.material.uniforms.uvTransform.value.copy(G.matrix),(m!==G||y!==G.version||b!==o.toneMapping)&&(g.material.needsUpdate=!0,m=G,y=G.version,b=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function x(L,T){L.getRGB(bu,Jx(o)),r.buffers.color.setClear(bu.r,bu.g,bu.b,T,d)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,T=1){h.set(L),p=T,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,x(h,p)},render:w,addToRenderList:S,dispose:O}}function C2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let u=l,d=!1;function h(E,I,$,tt,lt){let ut=!1;const X=m(tt,$,I);u!==X&&(u=X,g(u.object)),ut=b(E,tt,$,lt),ut&&M(E,tt,$,lt),lt!==null&&e.update(lt,o.ELEMENT_ARRAY_BUFFER),(ut||d)&&(d=!1,T(E,I,$,tt),lt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(lt).buffer))}function p(){return o.createVertexArray()}function g(E){return o.bindVertexArray(E)}function _(E){return o.deleteVertexArray(E)}function m(E,I,$){const tt=$.wireframe===!0;let lt=r[E.id];lt===void 0&&(lt={},r[E.id]=lt);let ut=lt[I.id];ut===void 0&&(ut={},lt[I.id]=ut);let X=ut[tt];return X===void 0&&(X=y(p()),ut[tt]=X),X}function y(E){const I=[],$=[],tt=[];for(let lt=0;lt<i;lt++)I[lt]=0,$[lt]=0,tt[lt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:$,attributeDivisors:tt,object:E,attributes:{},index:null}}function b(E,I,$,tt){const lt=u.attributes,ut=I.attributes;let X=0;const st=$.getAttributes();for(const K in st)if(st[K].location>=0){const yt=lt[K];let Ft=ut[K];if(Ft===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(Ft=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(Ft=E.instanceColor)),yt===void 0||yt.attribute!==Ft||Ft&&yt.data!==Ft.data)return!0;X++}return u.attributesNum!==X||u.index!==tt}function M(E,I,$,tt){const lt={},ut=I.attributes;let X=0;const st=$.getAttributes();for(const K in st)if(st[K].location>=0){let yt=ut[K];yt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor));const Ft={};Ft.attribute=yt,yt&&yt.data&&(Ft.data=yt.data),lt[K]=Ft,X++}u.attributes=lt,u.attributesNum=X,u.index=tt}function w(){const E=u.newAttributes;for(let I=0,$=E.length;I<$;I++)E[I]=0}function S(E){x(E,0)}function x(E,I){const $=u.newAttributes,tt=u.enabledAttributes,lt=u.attributeDivisors;$[E]=1,tt[E]===0&&(o.enableVertexAttribArray(E),tt[E]=1),lt[E]!==I&&(o.vertexAttribDivisor(E,I),lt[E]=I)}function O(){const E=u.newAttributes,I=u.enabledAttributes;for(let $=0,tt=I.length;$<tt;$++)I[$]!==E[$]&&(o.disableVertexAttribArray($),I[$]=0)}function L(E,I,$,tt,lt,ut,X){X===!0?o.vertexAttribIPointer(E,I,$,lt,ut):o.vertexAttribPointer(E,I,$,tt,lt,ut)}function T(E,I,$,tt){w();const lt=tt.attributes,ut=$.getAttributes(),X=I.defaultAttributeValues;for(const st in ut){const K=ut[st];if(K.location>=0){let xt=lt[st];if(xt===void 0&&(st==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),st==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor)),xt!==void 0){const yt=xt.normalized,Ft=xt.itemSize,Xt=e.get(xt);if(Xt===void 0)continue;const ce=Xt.buffer,D=Xt.type,W=Xt.bytesPerElement,gt=D===o.INT||D===o.UNSIGNED_INT||xt.gpuType===Jp;if(xt.isInterleavedBufferAttribute){const dt=xt.data,Tt=dt.stride,qt=xt.offset;if(dt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<K.locationSize;Nt++)x(K.location+Nt,dt.meshPerAttribute);E.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<K.locationSize;Nt++)S(K.location+Nt);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let Nt=0;Nt<K.locationSize;Nt++)L(K.location+Nt,Ft/K.locationSize,D,yt,Tt*W,(qt+Ft/K.locationSize*Nt)*W,gt)}else{if(xt.isInstancedBufferAttribute){for(let dt=0;dt<K.locationSize;dt++)x(K.location+dt,xt.meshPerAttribute);E.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let dt=0;dt<K.locationSize;dt++)S(K.location+dt);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let dt=0;dt<K.locationSize;dt++)L(K.location+dt,Ft/K.locationSize,D,yt,Ft*W,Ft/K.locationSize*dt*W,gt)}}else if(X!==void 0){const yt=X[st];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(K.location,yt);break;case 3:o.vertexAttrib3fv(K.location,yt);break;case 4:o.vertexAttrib4fv(K.location,yt);break;default:o.vertexAttrib1fv(K.location,yt)}}}}O()}function G(){H();for(const E in r){const I=r[E];for(const $ in I){const tt=I[$];for(const lt in tt)_(tt[lt].object),delete tt[lt];delete I[$]}delete r[E]}}function F(E){if(r[E.id]===void 0)return;const I=r[E.id];for(const $ in I){const tt=I[$];for(const lt in tt)_(tt[lt].object),delete tt[lt];delete I[$]}delete r[E.id]}function P(E){for(const I in r){const $=r[I];if($[E.id]===void 0)continue;const tt=$[E.id];for(const lt in tt)_(tt[lt].object),delete tt[lt];delete $[E.id]}}function H(){U(),d=!0,u!==l&&(u=l,g(u.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:U,dispose:G,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:S,disableUnusedAttributes:O}}function R2(o,e,i){let r;function l(g){r=g}function u(g,_){o.drawArrays(r,g,_),i.update(_,r,1)}function d(g,_,m){m!==0&&(o.drawArraysInstanced(r,g,_,m),i.update(_,r,m))}function h(g,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,_,0,m);let b=0;for(let M=0;M<m;M++)b+=_[M];i.update(b,r,1)}function p(g,_,m,y){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let M=0;M<g.length;M++)d(g[M],_[M],y[M]);else{b.multiDrawArraysInstancedWEBGL(r,g,0,_,0,y,0,m);let M=0;for(let w=0;w<m;w++)M+=_[w]*y[w];i.update(M,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function w2(o,e,i,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==zi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const H=P===Tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Aa&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ba&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const m=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=M>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:y,maxTextures:b,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:T,vertexTextures:G,maxSamples:F}}function N2(o){const e=this;let i=null,r=0,l=!1,u=!1;const d=new kr,h=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const b=m.length!==0||y||r!==0||l;return l=y,r=m.length,b},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,y){i=_(m,y,0)},this.setState=function(m,y,b){const M=m.clippingPlanes,w=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!l||M===null||M.length===0||u&&!S)u?_(null):g();else{const O=u?0:r,L=O*4;let T=x.clippingState||null;p.value=T,T=_(M,y,L,b);for(let G=0;G!==L;++G)T[G]=i[G];x.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(m,y,b,M){const w=m!==null?m.length:0;let S=null;if(w!==0){if(S=p.value,M!==!0||S===null){const x=b+w*4,O=y.matrixWorldInverse;h.getNormalMatrix(O),(S===null||S.length<x)&&(S=new Float32Array(x));for(let L=0,T=b;L!==w;++L,T+=4)d.copy(m[L]).applyMatrix4(O,h),d.normal.toArray(S,T),S[T+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function D2(o){let e=new WeakMap;function i(d,h){return h===gp?d.mapping=co:h===vp&&(d.mapping=uo),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===gp||h===vp)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new DE(p.height);return g.fromEquirectangularTexture(o,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}const ao=4,K_=[.125,.215,.35,.446,.526,.582],Yr=20,$h=new GE,J_=new ze;let tp=null,ep=0,np=0,ip=!1;const Xr=(1+Math.sqrt(5))/2,no=1/Xr,$_=[new nt(-Xr,no,0),new nt(Xr,no,0),new nt(-no,0,Xr),new nt(no,0,Xr),new nt(0,Xr,-no),new nt(0,Xr,no),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)];class tx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100){tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),np=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tp,ep,np),this._renderer.xr.enabled=ip,e.scissorTest=!1,Eu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),np=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ji,minFilter:Ji,generateMipmaps:!1,type:Tl,format:zi,colorSpace:po,depthBuffer:!1},l=ex(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ex(e,i,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U2(u)),this._blurMaterial=L2(u,e,i)}return l}_compileMaterial(e){const i=new Yn(this._lodPlanes[0],e);this._renderer.compile(i,$h)}_sceneToCubeUV(e,i,r,l){const h=new bi(90,1,i,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,m=_.autoClear,y=_.toneMapping;_.getClearColor(J_),_.toneMapping=fr,_.autoClear=!1;const b=new cr({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),M=new Yn(new Rl,b);let w=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,w=!0):(b.color.copy(J_),w=!0);for(let x=0;x<6;x++){const O=x%3;O===0?(h.up.set(0,p[x],0),h.lookAt(g[x],0,0)):O===1?(h.up.set(0,0,p[x]),h.lookAt(0,g[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,g[x]));const L=this._cubeSize;Eu(l,O*L,x>2?L:0,L,L),_.setRenderTarget(l),w&&_.render(M,h),_.render(e,h)}M.geometry.dispose(),M.material.dispose(),_.toneMapping=y,_.autoClear=m,e.background=S}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===co||e.mapping===uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nx());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new Yn(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const p=this._cubeSize;Eu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(d,$h)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=$_[(l-u-1)%$_.length];this._blur(e,u-1,u,d,h)}i.autoClear=r}_blur(e,i,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,d,h){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new Yn(this._lodPlanes[l],g),y=g.uniforms,b=this._sizeLods[r]-1,M=isFinite(u)?Math.PI/(2*b):2*Math.PI/(2*Yr-1),w=u/M,S=isFinite(u)?1+Math.floor(_*w):Yr;S>Yr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Yr}`);const x=[];let O=0;for(let P=0;P<Yr;++P){const H=P/w,U=Math.exp(-H*H/2);x.push(U),P===0?O+=U:P<S&&(O+=2*U)}for(let P=0;P<x.length;P++)x[P]=x[P]/O;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:L}=this;y.dTheta.value=M,y.mipInt.value=L-r;const T=this._sizeLods[l],G=3*T*(l>L-ao?l-L+ao:0),F=4*(this._cubeSize-T);Eu(i,G,F,3*T,2*T),p.setRenderTarget(i),p.render(m,$h)}}function U2(o){const e=[],i=[],r=[];let l=o;const u=o-ao+1+K_.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-ao?p=K_[d-o+ao-1]:d===0&&(p=0),r.push(p);const g=1/(h-2),_=-g,m=1+g,y=[_,_,m,_,m,m,_,_,m,m,_,m],b=6,M=6,w=3,S=2,x=1,O=new Float32Array(w*M*b),L=new Float32Array(S*M*b),T=new Float32Array(x*M*b);for(let F=0;F<b;F++){const P=F%3*2/3-1,H=F>2?0:-1,U=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];O.set(U,w*M*F),L.set(y,S*M*F);const E=[F,F,F,F,F,F];T.set(E,x*M*F)}const G=new ei;G.setAttribute("position",new Bi(O,w)),G.setAttribute("uv",new Bi(L,S)),G.setAttribute("faceIndex",new Bi(T,x)),e.push(G),l>ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function ex(o,e,i){const r=new Kr(o,e,i);return r.texture.mapping=Gu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Eu(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function L2(o,e,i){const r=new Float32Array(Yr),l=new nt(0,1,0);return new pr({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:sm(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function nx(){return new pr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sm(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function ix(){return new pr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function sm(){return`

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
	`}function O2(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,g=p===gp||p===vp,_=p===co||p===uo;if(g||_){let m=e.get(h);const y=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new tx(o)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const b=h.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new tx(o)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h){let p=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function z2(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&io("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function P2(o,e,i,r){const l={},u=new WeakMap;function d(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const M in y.attributes)e.remove(y.attributes[M]);y.removeEventListener("dispose",d),delete l[y.id];const b=u.get(y);b&&(e.remove(b),u.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(m,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function p(m){const y=m.attributes;for(const b in y)e.update(y[b],o.ARRAY_BUFFER)}function g(m){const y=[],b=m.index,M=m.attributes.position;let w=0;if(b!==null){const O=b.array;w=b.version;for(let L=0,T=O.length;L<T;L+=3){const G=O[L+0],F=O[L+1],P=O[L+2];y.push(G,F,F,P,P,G)}}else if(M!==void 0){const O=M.array;w=M.version;for(let L=0,T=O.length/3-1;L<T;L+=3){const G=L+0,F=L+1,P=L+2;y.push(G,F,F,P,P,G)}}else return;const S=new(kx(y)?Kx:Qx)(y,1);S.version=w;const x=u.get(m);x&&e.remove(x),u.set(m,S)}function _(m){const y=u.get(m);if(y){const b=m.index;b!==null&&y.version<b.version&&g(m)}else g(m);return u.get(m)}return{get:h,update:p,getWireframeAttribute:_}}function B2(o,e,i){let r;function l(y){r=y}let u,d;function h(y){u=y.type,d=y.bytesPerElement}function p(y,b){o.drawElements(r,b,u,y*d),i.update(b,r,1)}function g(y,b,M){M!==0&&(o.drawElementsInstanced(r,b,u,y*d,M),i.update(b,r,M))}function _(y,b,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,u,y,0,M);let S=0;for(let x=0;x<M;x++)S+=b[x];i.update(S,r,1)}function m(y,b,M,w){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)g(y[x]/d,b[x],w[x]);else{S.multiDrawElementsInstancedWEBGL(r,b,0,u,y,0,w,0,M);let x=0;for(let O=0;O<M;O++)x+=b[O]*w[O];i.update(x,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function I2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function F2(o,e,i){const r=new WeakMap,l=new on;function u(d,h,p){const g=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=_!==void 0?_.length:0;let y=r.get(h);if(y===void 0||y.count!==m){let E=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",E)};var b=E;y!==void 0&&y.texture.dispose();const M=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let T=0;M===!0&&(T=1),w===!0&&(T=2),S===!0&&(T=3);let G=h.attributes.position.count*T,F=1;G>e.maxTextureSize&&(F=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const P=new Float32Array(G*F*4*m),H=new jx(P,G,F,m);H.type=ba,H.needsUpdate=!0;const U=T*4;for(let I=0;I<m;I++){const $=x[I],tt=O[I],lt=L[I],ut=G*F*4*I;for(let X=0;X<$.count;X++){const st=X*U;M===!0&&(l.fromBufferAttribute($,X),P[ut+st+0]=l.x,P[ut+st+1]=l.y,P[ut+st+2]=l.z,P[ut+st+3]=0),w===!0&&(l.fromBufferAttribute(tt,X),P[ut+st+4]=l.x,P[ut+st+5]=l.y,P[ut+st+6]=l.z,P[ut+st+7]=0),S===!0&&(l.fromBufferAttribute(lt,X),P[ut+st+8]=l.x,P[ut+st+9]=l.y,P[ut+st+10]=l.z,P[ut+st+11]=lt.itemSize===4?l.w:1)}}y={count:m,texture:H,size:new Te(G,F)},r.set(h,y),h.addEventListener("dispose",E)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let M=0;for(let S=0;S<g.length;S++)M+=g[S];const w=h.morphTargetsRelative?1:1-M;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:u}}function H2(o,e,i,r){let l=new WeakMap;function u(p){const g=r.render.frame,_=p.geometry,m=e.get(p,_);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==g&&(y.update(),l.set(y,g))}return m}function d(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:d}}const oy=new Wn,ax=new ry(1,1),ly=new jx,cy=new pE,uy=new ty,rx=[],sx=[],ox=new Float32Array(16),lx=new Float32Array(9),cx=new Float32Array(4);function _o(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let u=rx[l];if(u===void 0&&(u=new Float32Array(l),rx[l]=u),e!==0){r.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function ku(o,e){let i=sx[e];i===void 0&&(i=new Int32Array(e),sx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function G2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function V2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function q2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function k2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function X2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;cx.set(r),o.uniformMatrix2fv(this.addr,!1,cx),_n(i,r)}}function j2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;lx.set(r),o.uniformMatrix3fv(this.addr,!1,lx),_n(i,r)}}function Y2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(vn(i,r))return;ox.set(r),o.uniformMatrix4fv(this.addr,!1,ox),_n(i,r)}}function W2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function Z2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function Q2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function K2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function J2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function $2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function tC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function eC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function nC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(ax.compareFunction=qx,u=ax):u=oy,i.setTexture2D(e||u,l)}function iC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||cy,l)}function aC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||uy,l)}function rC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||ly,l)}function sC(o){switch(o){case 5126:return G2;case 35664:return V2;case 35665:return q2;case 35666:return k2;case 35674:return X2;case 35675:return j2;case 35676:return Y2;case 5124:case 35670:return W2;case 35667:case 35671:return Z2;case 35668:case 35672:return Q2;case 35669:case 35673:return K2;case 5125:return J2;case 36294:return $2;case 36295:return tC;case 36296:return eC;case 35678:case 36198:case 36298:case 36306:case 35682:return nC;case 35679:case 36299:case 36307:return iC;case 35680:case 36300:case 36308:case 36293:return aC;case 36289:case 36303:case 36311:case 36292:return rC}}function oC(o,e){o.uniform1fv(this.addr,e)}function lC(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function cC(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function uC(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function fC(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function dC(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function hC(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function pC(o,e){o.uniform1iv(this.addr,e)}function mC(o,e){o.uniform2iv(this.addr,e)}function gC(o,e){o.uniform3iv(this.addr,e)}function vC(o,e){o.uniform4iv(this.addr,e)}function _C(o,e){o.uniform1uiv(this.addr,e)}function xC(o,e){o.uniform2uiv(this.addr,e)}function yC(o,e){o.uniform3uiv(this.addr,e)}function SC(o,e){o.uniform4uiv(this.addr,e)}function MC(o,e,i){const r=this.cache,l=e.length,u=ku(i,l);vn(r,u)||(o.uniform1iv(this.addr,u),_n(r,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||oy,u[d])}function bC(o,e,i){const r=this.cache,l=e.length,u=ku(i,l);vn(r,u)||(o.uniform1iv(this.addr,u),_n(r,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||cy,u[d])}function EC(o,e,i){const r=this.cache,l=e.length,u=ku(i,l);vn(r,u)||(o.uniform1iv(this.addr,u),_n(r,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||uy,u[d])}function TC(o,e,i){const r=this.cache,l=e.length,u=ku(i,l);vn(r,u)||(o.uniform1iv(this.addr,u),_n(r,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||ly,u[d])}function AC(o){switch(o){case 5126:return oC;case 35664:return lC;case 35665:return cC;case 35666:return uC;case 35674:return fC;case 35675:return dC;case 35676:return hC;case 5124:case 35670:return pC;case 35667:case 35671:return mC;case 35668:case 35672:return gC;case 35669:case 35673:return vC;case 5125:return _C;case 36294:return xC;case 36295:return yC;case 36296:return SC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return bC;case 35680:case 36300:case 36308:case 36293:return EC;case 36289:case 36303:case 36311:case 36292:return TC}}class CC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=sC(i.type)}}class RC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AC(i.type)}}class wC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],r)}}}const ap=/(\w+)(\])?(\[|\.)?/g;function ux(o,e){o.seq.push(e),o.map[e.id]=e}function NC(o,e,i){const r=o.name,l=r.length;for(ap.lastIndex=0;;){const u=ap.exec(r),d=ap.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){ux(i,g===void 0?new CC(h,o,e):new RC(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new wC(h),ux(i,m)),i=m}}}class Uu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);NC(u,d,this)}}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function fx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const DC=37297;let UC=0;function LC(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const dx=new he;function OC(o){Ue._getMatrix(dx,Ue.workingColorSpace,o);const e=`mat3( ${dx.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Ou:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function hx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+LC(o.getShaderSource(e),d)}else return l}function zC(o,e){const i=OC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function PC(o,e){let i;switch(e){case Fb:i="Linear";break;case Hb:i="Reinhard";break;case Gb:i="Cineon";break;case Vb:i="ACESFilmic";break;case kb:i="AgX";break;case Xb:i="Neutral";break;case qb:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tu=new nt;function BC(){Ue.getLuminanceCoefficients(Tu);const o=Tu.x.toFixed(4),e=Tu.y.toFixed(4),i=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function FC(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function HC(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Ml(o){return o!==""}function px(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(GC,qC)}const VC=new Map;function qC(o,e){let i=pe[e];if(i===void 0){const r=VC.get(e);if(r!==void 0)i=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Wp(i)}const kC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(o){return o.replace(kC,XC)}function XC(o,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function vx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Nx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===_b?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function YC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Gu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function ZC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Dx:e="ENVMAP_BLENDING_MULTIPLY";break;case Bb:e="ENVMAP_BLENDING_MIX";break;case Ib:e="ENVMAP_BLENDING_ADD";break}return e}function QC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function KC(o,e,i,r){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=jC(i),g=YC(i),_=WC(i),m=ZC(i),y=QC(i),b=IC(i),M=FC(u),w=l.createProgram();let S,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Ml).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Ml).join(`
`),x.length>0&&(x+=`
`)):(S=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),x=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fr?"#define TONE_MAPPING":"",i.toneMapping!==fr?pe.tonemapping_pars_fragment:"",i.toneMapping!==fr?PC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,zC("linearToOutputTexel",i.outputColorSpace),BC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ml).join(`
`)),d=Wp(d),d=px(d,i),d=mx(d,i),h=Wp(h),h=px(h,i),h=mx(h,i),d=gx(d),h=gx(h),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=O+S+d,T=O+x+h,G=fx(l,l.VERTEX_SHADER,L),F=fx(l,l.FRAGMENT_SHADER,T);l.attachShader(w,G),l.attachShader(w,F),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function P(I){if(o.debug.checkShaderErrors){const $=l.getProgramInfoLog(w).trim(),tt=l.getShaderInfoLog(G).trim(),lt=l.getShaderInfoLog(F).trim();let ut=!0,X=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,G,F);else{const st=hx(l,G,"vertex"),K=hx(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+st+`
`+K)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(tt===""||lt==="")&&(X=!1);X&&(I.diagnostics={runnable:ut,programLog:$,vertexShader:{log:tt,prefix:S},fragmentShader:{log:lt,prefix:x}})}l.deleteShader(G),l.deleteShader(F),H=new Uu(l,w),U=HC(l,w)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let U;this.getAttributes=function(){return U===void 0&&P(this),U};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=l.getProgramParameter(w,DC)),E},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=UC++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=G,this.fragmentShader=F,this}let JC=0;class $C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new tR(e),i.set(e,r)),r}}class tR{constructor(e){this.id=JC++,this.code=e,this.usedTimes=0}}function eR(o,e,i,r,l,u,d){const h=new Wx,p=new $C,g=new Set,_=[],m=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(U){return g.add(U),U===0?"uv":`uv${U}`}function S(U,E,I,$,tt){const lt=$.fog,ut=tt.geometry,X=U.isMeshStandardMaterial?$.environment:null,st=(U.isMeshStandardMaterial?i:e).get(U.envMap||X),K=st&&st.mapping===Gu?st.image.height:null,xt=M[U.type];U.precision!==null&&(b=l.getMaxPrecision(U.precision),b!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",b,"instead."));const yt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ft=yt!==void 0?yt.length:0;let Xt=0;ut.morphAttributes.position!==void 0&&(Xt=1),ut.morphAttributes.normal!==void 0&&(Xt=2),ut.morphAttributes.color!==void 0&&(Xt=3);let ce,D,W,gt;if(xt){const Ae=Qi[xt];ce=Ae.vertexShader,D=Ae.fragmentShader}else ce=U.vertexShader,D=U.fragmentShader,p.update(U),W=p.getVertexShaderID(U),gt=p.getFragmentShaderID(U);const dt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),qt=tt.isInstancedMesh===!0,Nt=tt.isBatchedMesh===!0,Ct=!!U.map,It=!!U.matcap,re=!!st,q=!!U.aoMap,pn=!!U.lightMap,ae=!!U.bumpMap,Kt=!!U.normalMap,Rt=!!U.displacementMap,Se=!!U.emissiveMap,jt=!!U.metalnessMap,z=!!U.roughnessMap,C=U.anisotropy>0,at=U.clearcoat>0,vt=U.dispersion>0,St=U.iridescence>0,mt=U.sheen>0,Yt=U.transmission>0,Lt=C&&!!U.anisotropyMap,Pt=at&&!!U.clearcoatMap,ve=at&&!!U.clearcoatNormalMap,bt=at&&!!U.clearcoatRoughnessMap,Vt=St&&!!U.iridescenceMap,Jt=St&&!!U.iridescenceThicknessMap,ee=mt&&!!U.sheenColorMap,Gt=mt&&!!U.sheenRoughnessMap,ge=!!U.specularMap,ue=!!U.specularColorMap,He=!!U.specularIntensityMap,k=Yt&&!!U.transmissionMap,Ot=Yt&&!!U.thicknessMap,ft=!!U.gradientMap,_t=!!U.alphaMap,zt=U.alphaTest>0,Bt=!!U.alphaHash,se=!!U.extensions;let Je=fr;U.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Je=o.toneMapping);const xn={shaderID:xt,shaderType:U.type,shaderName:U.name,vertexShader:ce,fragmentShader:D,defines:U.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:b,batching:Nt,batchingColor:Nt&&tt._colorsTexture!==null,instancing:qt,instancingColor:qt&&tt.instanceColor!==null,instancingMorph:qt&&tt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:po,alphaToCoverage:!!U.alphaToCoverage,map:Ct,matcap:It,envMap:re,envMapMode:re&&st.mapping,envMapCubeUVHeight:K,aoMap:q,lightMap:pn,bumpMap:ae,normalMap:Kt,displacementMap:y&&Rt,emissiveMap:Se,normalMapObjectSpace:Kt&&U.normalMapType===Qb,normalMapTangentSpace:Kt&&U.normalMapType===Zb,metalnessMap:jt,roughnessMap:z,anisotropy:C,anisotropyMap:Lt,clearcoat:at,clearcoatMap:Pt,clearcoatNormalMap:ve,clearcoatRoughnessMap:bt,dispersion:vt,iridescence:St,iridescenceMap:Vt,iridescenceThicknessMap:Jt,sheen:mt,sheenColorMap:ee,sheenRoughnessMap:Gt,specularMap:ge,specularColorMap:ue,specularIntensityMap:He,transmission:Yt,transmissionMap:k,thicknessMap:Ot,gradientMap:ft,opaque:U.transparent===!1&&U.blending===ro&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:zt,alphaHash:Bt,combine:U.combine,mapUv:Ct&&w(U.map.channel),aoMapUv:q&&w(U.aoMap.channel),lightMapUv:pn&&w(U.lightMap.channel),bumpMapUv:ae&&w(U.bumpMap.channel),normalMapUv:Kt&&w(U.normalMap.channel),displacementMapUv:Rt&&w(U.displacementMap.channel),emissiveMapUv:Se&&w(U.emissiveMap.channel),metalnessMapUv:jt&&w(U.metalnessMap.channel),roughnessMapUv:z&&w(U.roughnessMap.channel),anisotropyMapUv:Lt&&w(U.anisotropyMap.channel),clearcoatMapUv:Pt&&w(U.clearcoatMap.channel),clearcoatNormalMapUv:ve&&w(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&w(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&w(U.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&w(U.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&w(U.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&w(U.sheenRoughnessMap.channel),specularMapUv:ge&&w(U.specularMap.channel),specularColorMapUv:ue&&w(U.specularColorMap.channel),specularIntensityMapUv:He&&w(U.specularIntensityMap.channel),transmissionMapUv:k&&w(U.transmissionMap.channel),thicknessMapUv:Ot&&w(U.thicknessMap.channel),alphaMapUv:_t&&w(U.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Kt||C),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ut.attributes.uv&&(Ct||_t),fog:!!lt,useFog:U.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:tt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Xt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:Ct&&U.map.isVideoTexture===!0&&Ue.getTransfer(U.map.colorSpace)===Ve,decodeVideoTextureEmissive:Se&&U.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(U.emissiveMap.colorSpace)===Ve,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Oi,flipSided:U.side===ti,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:se&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&U.extensions.multiDraw===!0||Nt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return xn.vertexUv1s=g.has(1),xn.vertexUv2s=g.has(2),xn.vertexUv3s=g.has(3),g.clear(),xn}function x(U){const E=[];if(U.shaderID?E.push(U.shaderID):(E.push(U.customVertexShaderID),E.push(U.customFragmentShaderID)),U.defines!==void 0)for(const I in U.defines)E.push(I),E.push(U.defines[I]);return U.isRawShaderMaterial===!1&&(O(E,U),L(E,U),E.push(o.outputColorSpace)),E.push(U.customProgramCacheKey),E.join()}function O(U,E){U.push(E.precision),U.push(E.outputColorSpace),U.push(E.envMapMode),U.push(E.envMapCubeUVHeight),U.push(E.mapUv),U.push(E.alphaMapUv),U.push(E.lightMapUv),U.push(E.aoMapUv),U.push(E.bumpMapUv),U.push(E.normalMapUv),U.push(E.displacementMapUv),U.push(E.emissiveMapUv),U.push(E.metalnessMapUv),U.push(E.roughnessMapUv),U.push(E.anisotropyMapUv),U.push(E.clearcoatMapUv),U.push(E.clearcoatNormalMapUv),U.push(E.clearcoatRoughnessMapUv),U.push(E.iridescenceMapUv),U.push(E.iridescenceThicknessMapUv),U.push(E.sheenColorMapUv),U.push(E.sheenRoughnessMapUv),U.push(E.specularMapUv),U.push(E.specularColorMapUv),U.push(E.specularIntensityMapUv),U.push(E.transmissionMapUv),U.push(E.thicknessMapUv),U.push(E.combine),U.push(E.fogExp2),U.push(E.sizeAttenuation),U.push(E.morphTargetsCount),U.push(E.morphAttributeCount),U.push(E.numDirLights),U.push(E.numPointLights),U.push(E.numSpotLights),U.push(E.numSpotLightMaps),U.push(E.numHemiLights),U.push(E.numRectAreaLights),U.push(E.numDirLightShadows),U.push(E.numPointLightShadows),U.push(E.numSpotLightShadows),U.push(E.numSpotLightShadowsWithMaps),U.push(E.numLightProbes),U.push(E.shadowMapType),U.push(E.toneMapping),U.push(E.numClippingPlanes),U.push(E.numClipIntersection),U.push(E.depthPacking)}function L(U,E){h.disableAll(),E.supportsVertexTextures&&h.enable(0),E.instancing&&h.enable(1),E.instancingColor&&h.enable(2),E.instancingMorph&&h.enable(3),E.matcap&&h.enable(4),E.envMap&&h.enable(5),E.normalMapObjectSpace&&h.enable(6),E.normalMapTangentSpace&&h.enable(7),E.clearcoat&&h.enable(8),E.iridescence&&h.enable(9),E.alphaTest&&h.enable(10),E.vertexColors&&h.enable(11),E.vertexAlphas&&h.enable(12),E.vertexUv1s&&h.enable(13),E.vertexUv2s&&h.enable(14),E.vertexUv3s&&h.enable(15),E.vertexTangents&&h.enable(16),E.anisotropy&&h.enable(17),E.alphaHash&&h.enable(18),E.batching&&h.enable(19),E.dispersion&&h.enable(20),E.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),E.fog&&h.enable(0),E.useFog&&h.enable(1),E.flatShading&&h.enable(2),E.logarithmicDepthBuffer&&h.enable(3),E.reverseDepthBuffer&&h.enable(4),E.skinning&&h.enable(5),E.morphTargets&&h.enable(6),E.morphNormals&&h.enable(7),E.morphColors&&h.enable(8),E.premultipliedAlpha&&h.enable(9),E.shadowMapEnabled&&h.enable(10),E.doubleSided&&h.enable(11),E.flipSided&&h.enable(12),E.useDepthPacking&&h.enable(13),E.dithering&&h.enable(14),E.transmission&&h.enable(15),E.sheen&&h.enable(16),E.opaque&&h.enable(17),E.pointsUvs&&h.enable(18),E.decodeVideoTexture&&h.enable(19),E.decodeVideoTextureEmissive&&h.enable(20),E.alphaToCoverage&&h.enable(21),U.push(h.mask)}function T(U){const E=M[U.type];let I;if(E){const $=Qi[E];I=CE.clone($.uniforms)}else I=U.uniforms;return I}function G(U,E){let I;for(let $=0,tt=_.length;$<tt;$++){const lt=_[$];if(lt.cacheKey===E){I=lt,++I.usedTimes;break}}return I===void 0&&(I=new KC(o,E,U,u),_.push(I)),I}function F(U){if(--U.usedTimes===0){const E=_.indexOf(U);_[E]=_[_.length-1],_.pop(),U.destroy()}}function P(U){p.remove(U)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:T,acquireProgram:G,releaseProgram:F,releaseShaderCache:P,programs:_,dispose:H}}function nR(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:u}}function iR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function _x(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xx(){const o=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function d(m,y,b,M,w,S){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:y,material:b,groupOrder:M,renderOrder:m.renderOrder,z:w,group:S},o[e]=x):(x.id=m.id,x.object=m,x.geometry=y,x.material=b,x.groupOrder=M,x.renderOrder=m.renderOrder,x.z=w,x.group=S),e++,x}function h(m,y,b,M,w,S){const x=d(m,y,b,M,w,S);b.transmission>0?r.push(x):b.transparent===!0?l.push(x):i.push(x)}function p(m,y,b,M,w,S){const x=d(m,y,b,M,w,S);b.transmission>0?r.unshift(x):b.transparent===!0?l.unshift(x):i.unshift(x)}function g(m,y){i.length>1&&i.sort(m||iR),r.length>1&&r.sort(y||_x),l.length>1&&l.sort(y||_x)}function _(){for(let m=e,y=o.length;m<y;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:h,unshift:p,finish:_,sort:g}}function aR(){let o=new WeakMap;function e(r,l){const u=o.get(r);let d;return u===void 0?(d=new xx,o.set(r,[d])):l>=u.length?(d=new xx,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function rR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new ze};break;case"SpotLight":i={position:new nt,direction:new nt,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":i={color:new ze,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function sR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let oR=0;function lR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function cR(o){const e=new rR,i=sR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new nt);const l=new nt,u=new rn,d=new rn;function h(g){let _=0,m=0,y=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let b=0,M=0,w=0,S=0,x=0,O=0,L=0,T=0,G=0,F=0,P=0;g.sort(lR);for(let U=0,E=g.length;U<E;U++){const I=g[U],$=I.color,tt=I.intensity,lt=I.distance,ut=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)_+=$.r*tt,m+=$.g*tt,y+=$.b*tt;else if(I.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(I.sh.coefficients[X],tt);P++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const st=I.shadow,K=i.get(I);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,r.directionalShadow[b]=K,r.directionalShadowMap[b]=ut,r.directionalShadowMatrix[b]=I.shadow.matrix,O++}r.directional[b]=X,b++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy($).multiplyScalar(tt),X.distance=lt,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,r.spot[w]=X;const st=I.shadow;if(I.map&&(r.spotLightMap[G]=I.map,G++,st.updateMatrices(I),I.castShadow&&F++),r.spotLightMatrix[w]=st.matrix,I.castShadow){const K=i.get(I);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,r.spotShadow[w]=K,r.spotShadowMap[w]=ut,T++}w++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy($).multiplyScalar(tt),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),r.rectArea[S]=X,S++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const st=I.shadow,K=i.get(I);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,K.shadowCameraNear=st.camera.near,K.shadowCameraFar=st.camera.far,r.pointShadow[M]=K,r.pointShadowMap[M]=ut,r.pointShadowMatrix[M]=I.shadow.matrix,L++}r.point[M]=X,M++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(tt),X.groundColor.copy(I.groundColor).multiplyScalar(tt),r.hemi[x]=X,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ut.LTC_FLOAT_1,r.rectAreaLTC2=Ut.LTC_FLOAT_2):(r.rectAreaLTC1=Ut.LTC_HALF_1,r.rectAreaLTC2=Ut.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=m,r.ambient[2]=y;const H=r.hash;(H.directionalLength!==b||H.pointLength!==M||H.spotLength!==w||H.rectAreaLength!==S||H.hemiLength!==x||H.numDirectionalShadows!==O||H.numPointShadows!==L||H.numSpotShadows!==T||H.numSpotMaps!==G||H.numLightProbes!==P)&&(r.directional.length=b,r.spot.length=w,r.rectArea.length=S,r.point.length=M,r.hemi.length=x,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=O,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=T+G-F,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=P,H.directionalLength=b,H.pointLength=M,H.spotLength=w,H.rectAreaLength=S,H.hemiLength=x,H.numDirectionalShadows=O,H.numPointShadows=L,H.numSpotShadows=T,H.numSpotMaps=G,H.numLightProbes=P,r.version=oR++)}function p(g,_){let m=0,y=0,b=0,M=0,w=0;const S=_.matrixWorldInverse;for(let x=0,O=g.length;x<O;x++){const L=g[x];if(L.isDirectionalLight){const T=r.directional[m];T.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(S),m++}else if(L.isSpotLight){const T=r.spot[b];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(S),b++}else if(L.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(S),d.identity(),u.copy(L.matrixWorld),u.premultiply(S),d.extractRotation(u),T.halfWidth.set(L.width*.5,0,0),T.halfHeight.set(0,L.height*.5,0),T.halfWidth.applyMatrix4(d),T.halfHeight.applyMatrix4(d),M++}else if(L.isPointLight){const T=r.point[y];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(S),y++}else if(L.isHemisphereLight){const T=r.hemi[w];T.direction.setFromMatrixPosition(L.matrixWorld),T.direction.transformDirection(S),w++}}}return{setup:h,setupView:p,state:r}}function yx(o){const e=new cR(o),i=[],r=[];function l(_){g.camera=_,i.length=0,r.length=0}function u(_){i.push(_)}function d(_){r.push(_)}function h(){e.setup(i)}function p(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:d}}function uR(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new yx(o),e.set(l,[h])):u>=d.length?(h=new yx(o),d.push(h)):h=d[u],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const fR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function hR(o,e,i){let r=new iy;const l=new Te,u=new Te,d=new on,h=new FE({depthPacking:Wb}),p=new HE,g={},_=i.maxTextureSize,m={[hr]:ti,[ti]:hr,[Oi]:Oi},y=new pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:fR,fragmentShader:dR}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const M=new ei;M.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Yn(M,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nx;let x=this.type;this.render=function(F,P,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const U=o.getRenderTarget(),E=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),$=o.state;$.setBlending(ur),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const tt=x!==Ma&&this.type===Ma,lt=x===Ma&&this.type!==Ma;for(let ut=0,X=F.length;ut<X;ut++){const st=F[ut],K=st.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const xt=K.getFrameExtents();if(l.multiply(xt),u.copy(K.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/xt.x),l.x=u.x*xt.x,K.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/xt.y),l.y=u.y*xt.y,K.mapSize.y=u.y)),K.map===null||tt===!0||lt===!0){const Ft=this.type!==Ma?{minFilter:Pi,magFilter:Pi}:{};K.map!==null&&K.map.dispose(),K.map=new Kr(l.x,l.y,Ft),K.map.texture.name=st.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const yt=K.getViewportCount();for(let Ft=0;Ft<yt;Ft++){const Xt=K.getViewport(Ft);d.set(u.x*Xt.x,u.y*Xt.y,u.x*Xt.z,u.y*Xt.w),$.viewport(d),K.updateMatrices(st,Ft),r=K.getFrustum(),T(P,H,K.camera,st,this.type)}K.isPointLightShadow!==!0&&this.type===Ma&&O(K,H),K.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(U,E,I)};function O(F,P){const H=e.update(w);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,b.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Kr(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,H,y,w,null),b.uniforms.shadow_pass.value=F.mapPass.texture,b.uniforms.resolution.value=F.mapSize,b.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,H,b,w,null)}function L(F,P,H,U){let E=null;const I=H.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)E=I;else if(E=H.isPointLight===!0?p:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const $=E.uuid,tt=P.uuid;let lt=g[$];lt===void 0&&(lt={},g[$]=lt);let ut=lt[tt];ut===void 0&&(ut=E.clone(),lt[tt]=ut,P.addEventListener("dispose",G)),E=ut}if(E.visible=P.visible,E.wireframe=P.wireframe,U===Ma?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:m[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,H.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const $=o.properties.get(E);$.light=H}return E}function T(F,P,H,U,E){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&E===Ma)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,F.matrixWorld);const tt=e.update(F),lt=F.material;if(Array.isArray(lt)){const ut=tt.groups;for(let X=0,st=ut.length;X<st;X++){const K=ut[X],xt=lt[K.materialIndex];if(xt&&xt.visible){const yt=L(F,xt,U,E);F.onBeforeShadow(o,F,P,H,tt,yt,K),o.renderBufferDirect(H,null,tt,yt,F,K),F.onAfterShadow(o,F,P,H,tt,yt,K)}}}else if(lt.visible){const ut=L(F,lt,U,E);F.onBeforeShadow(o,F,P,H,tt,ut,null),o.renderBufferDirect(H,null,tt,ut,F,null),F.onAfterShadow(o,F,P,H,tt,ut,null)}}const $=F.children;for(let tt=0,lt=$.length;tt<lt;tt++)T($[tt],P,H,U,E)}function G(F){F.target.removeEventListener("dispose",G);for(const H in g){const U=g[H],E=F.target.uuid;E in U&&(U[E].dispose(),delete U[E])}}}const pR={[cp]:up,[fp]:pp,[dp]:mp,[lo]:hp,[up]:cp,[pp]:fp,[mp]:dp,[hp]:lo};function mR(o,e){function i(){let k=!1;const Ot=new on;let ft=null;const _t=new on(0,0,0,0);return{setMask:function(zt){ft!==zt&&!k&&(o.colorMask(zt,zt,zt,zt),ft=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Bt,se,Je,xn){xn===!0&&(zt*=Je,Bt*=Je,se*=Je),Ot.set(zt,Bt,se,Je),_t.equals(Ot)===!1&&(o.clearColor(zt,Bt,se,Je),_t.copy(Ot))},reset:function(){k=!1,ft=null,_t.set(-1,0,0,0)}}}function r(){let k=!1,Ot=!1,ft=null,_t=null,zt=null;return{setReversed:function(Bt){if(Ot!==Bt){const se=e.get("EXT_clip_control");Ot?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Je=zt;zt=null,this.setClear(Je)}Ot=Bt},getReversed:function(){return Ot},setTest:function(Bt){Bt?dt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Bt){ft!==Bt&&!k&&(o.depthMask(Bt),ft=Bt)},setFunc:function(Bt){if(Ot&&(Bt=pR[Bt]),_t!==Bt){switch(Bt){case cp:o.depthFunc(o.NEVER);break;case up:o.depthFunc(o.ALWAYS);break;case fp:o.depthFunc(o.LESS);break;case lo:o.depthFunc(o.LEQUAL);break;case dp:o.depthFunc(o.EQUAL);break;case hp:o.depthFunc(o.GEQUAL);break;case pp:o.depthFunc(o.GREATER);break;case mp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){zt!==Bt&&(Ot&&(Bt=1-Bt),o.clearDepth(Bt),zt=Bt)},reset:function(){k=!1,ft=null,_t=null,zt=null,Ot=!1}}}function l(){let k=!1,Ot=null,ft=null,_t=null,zt=null,Bt=null,se=null,Je=null,xn=null;return{setTest:function(Ae){k||(Ae?dt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){Ot!==Ae&&!k&&(o.stencilMask(Ae),Ot=Ae)},setFunc:function(Ae,Qe,yn){(ft!==Ae||_t!==Qe||zt!==yn)&&(o.stencilFunc(Ae,Qe,yn),ft=Ae,_t=Qe,zt=yn)},setOp:function(Ae,Qe,yn){(Bt!==Ae||se!==Qe||Je!==yn)&&(o.stencilOp(Ae,Qe,yn),Bt=Ae,se=Qe,Je=yn)},setLocked:function(Ae){k=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){k=!1,Ot=null,ft=null,_t=null,zt=null,Bt=null,se=null,Je=null,xn=null}}}const u=new i,d=new r,h=new l,p=new WeakMap,g=new WeakMap;let _={},m={},y=new WeakMap,b=[],M=null,w=!1,S=null,x=null,O=null,L=null,T=null,G=null,F=null,P=new ze(0,0,0),H=0,U=!1,E=null,I=null,$=null,tt=null,lt=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,st=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=st>=2);let xt=null,yt={};const Ft=o.getParameter(o.SCISSOR_BOX),Xt=o.getParameter(o.VIEWPORT),ce=new on().fromArray(Ft),D=new on().fromArray(Xt);function W(k,Ot,ft,_t){const zt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(k,Bt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ft;se++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Ot,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Ot+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Bt}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),dt(o.DEPTH_TEST),d.setFunc(lo),ae(!1),Kt(M_),dt(o.CULL_FACE),q(ur);function dt(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function Tt(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function qt(k,Ot){return m[k]!==Ot?(o.bindFramebuffer(k,Ot),m[k]=Ot,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ot),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Nt(k,Ot){let ft=b,_t=!1;if(k){ft=y.get(Ot),ft===void 0&&(ft=[],y.set(Ot,ft));const zt=k.textures;if(ft.length!==zt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,se=zt.length;Bt<se;Bt++)ft[Bt]=o.COLOR_ATTACHMENT0+Bt;ft.length=zt.length,_t=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ft)}function Ct(k){return M!==k?(o.useProgram(k),M=k,!0):!1}const It={[jr]:o.FUNC_ADD,[yb]:o.FUNC_SUBTRACT,[Sb]:o.FUNC_REVERSE_SUBTRACT};It[Mb]=o.MIN,It[bb]=o.MAX;const re={[Eb]:o.ZERO,[Tb]:o.ONE,[Ab]:o.SRC_COLOR,[op]:o.SRC_ALPHA,[Ub]:o.SRC_ALPHA_SATURATE,[Nb]:o.DST_COLOR,[Rb]:o.DST_ALPHA,[Cb]:o.ONE_MINUS_SRC_COLOR,[lp]:o.ONE_MINUS_SRC_ALPHA,[Db]:o.ONE_MINUS_DST_COLOR,[wb]:o.ONE_MINUS_DST_ALPHA,[Lb]:o.CONSTANT_COLOR,[Ob]:o.ONE_MINUS_CONSTANT_COLOR,[zb]:o.CONSTANT_ALPHA,[Pb]:o.ONE_MINUS_CONSTANT_ALPHA};function q(k,Ot,ft,_t,zt,Bt,se,Je,xn,Ae){if(k===ur){w===!0&&(Tt(o.BLEND),w=!1);return}if(w===!1&&(dt(o.BLEND),w=!0),k!==xb){if(k!==S||Ae!==U){if((x!==jr||T!==jr)&&(o.blendEquation(o.FUNC_ADD),x=jr,T=jr),Ae)switch(k){case ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case b_:o.blendFunc(o.ONE,o.ONE);break;case E_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case T_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case b_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case E_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case T_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}O=null,L=null,G=null,F=null,P.set(0,0,0),H=0,S=k,U=Ae}return}zt=zt||Ot,Bt=Bt||ft,se=se||_t,(Ot!==x||zt!==T)&&(o.blendEquationSeparate(It[Ot],It[zt]),x=Ot,T=zt),(ft!==O||_t!==L||Bt!==G||se!==F)&&(o.blendFuncSeparate(re[ft],re[_t],re[Bt],re[se]),O=ft,L=_t,G=Bt,F=se),(Je.equals(P)===!1||xn!==H)&&(o.blendColor(Je.r,Je.g,Je.b,xn),P.copy(Je),H=xn),S=k,U=!1}function pn(k,Ot){k.side===Oi?Tt(o.CULL_FACE):dt(o.CULL_FACE);let ft=k.side===ti;Ot&&(ft=!ft),ae(ft),k.blending===ro&&k.transparent===!1?q(ur):q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),u.setMask(k.colorWrite);const _t=k.stencilWrite;h.setTest(_t),_t&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(k){E!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),E=k)}function Kt(k){k!==gb?(dt(o.CULL_FACE),k!==I&&(k===M_?o.cullFace(o.BACK):k===vb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),I=k}function Rt(k){k!==$&&(X&&o.lineWidth(k),$=k)}function Se(k,Ot,ft){k?(dt(o.POLYGON_OFFSET_FILL),(tt!==Ot||lt!==ft)&&(o.polygonOffset(Ot,ft),tt=Ot,lt=ft)):Tt(o.POLYGON_OFFSET_FILL)}function jt(k){k?dt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function z(k){k===void 0&&(k=o.TEXTURE0+ut-1),xt!==k&&(o.activeTexture(k),xt=k)}function C(k,Ot,ft){ft===void 0&&(xt===null?ft=o.TEXTURE0+ut-1:ft=xt);let _t=yt[ft];_t===void 0&&(_t={type:void 0,texture:void 0},yt[ft]=_t),(_t.type!==k||_t.texture!==Ot)&&(xt!==ft&&(o.activeTexture(ft),xt=ft),o.bindTexture(k,Ot||gt[k]),_t.type=k,_t.texture=Ot)}function at(){const k=yt[xt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function vt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{o.texSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{o.texStorage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{o.texImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{o.texImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(k){ce.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function Gt(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function ge(k,Ot){let ft=g.get(Ot);ft===void 0&&(ft=new WeakMap,g.set(Ot,ft));let _t=ft.get(k);_t===void 0&&(_t=o.getUniformBlockIndex(Ot,k.name),ft.set(k,_t))}function ue(k,Ot){const _t=g.get(Ot).get(k);p.get(Ot)!==_t&&(o.uniformBlockBinding(Ot,_t,k.__bindingPointIndex),p.set(Ot,_t))}function He(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,yt={},m={},y=new WeakMap,b=[],M=null,w=!1,S=null,x=null,O=null,L=null,T=null,G=null,F=null,P=new ze(0,0,0),H=0,U=!1,E=null,I=null,$=null,tt=null,lt=null,ce.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:dt,disable:Tt,bindFramebuffer:qt,drawBuffers:Nt,useProgram:Ct,setBlending:q,setMaterial:pn,setFlipSided:ae,setCullFace:Kt,setLineWidth:Rt,setPolygonOffset:Se,setScissorTest:jt,activeTexture:z,bindTexture:C,unbindTexture:at,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:Vt,texImage3D:Jt,updateUBOMapping:ge,uniformBlockBinding:ue,texStorage2D:ve,texStorage3D:bt,texSubImage2D:mt,texSubImage3D:Yt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:ee,viewport:Gt,reset:He}}function gR(o,e,i,r,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Te,_=new WeakMap;let m;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(z,C){return b?new OffscreenCanvas(z,C):Pu("canvas")}function w(z,C,at){let vt=1;const St=jt(z);if((St.width>at||St.height>at)&&(vt=at/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const mt=Math.floor(vt*St.width),Yt=Math.floor(vt*St.height);m===void 0&&(m=M(mt,Yt));const Lt=C?M(mt,Yt):m;return Lt.width=mt,Lt.height=Yt,Lt.getContext("2d").drawImage(z,0,0,mt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+Yt+")."),Lt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),z;return z}function S(z){return z.generateMipmaps}function x(z){o.generateMipmap(z)}function O(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(z,C,at,vt,St=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let mt=C;if(C===o.RED&&(at===o.FLOAT&&(mt=o.R32F),at===o.HALF_FLOAT&&(mt=o.R16F),at===o.UNSIGNED_BYTE&&(mt=o.R8)),C===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.R8UI),at===o.UNSIGNED_SHORT&&(mt=o.R16UI),at===o.UNSIGNED_INT&&(mt=o.R32UI),at===o.BYTE&&(mt=o.R8I),at===o.SHORT&&(mt=o.R16I),at===o.INT&&(mt=o.R32I)),C===o.RG&&(at===o.FLOAT&&(mt=o.RG32F),at===o.HALF_FLOAT&&(mt=o.RG16F),at===o.UNSIGNED_BYTE&&(mt=o.RG8)),C===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RG8UI),at===o.UNSIGNED_SHORT&&(mt=o.RG16UI),at===o.UNSIGNED_INT&&(mt=o.RG32UI),at===o.BYTE&&(mt=o.RG8I),at===o.SHORT&&(mt=o.RG16I),at===o.INT&&(mt=o.RG32I)),C===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),at===o.UNSIGNED_INT&&(mt=o.RGB32UI),at===o.BYTE&&(mt=o.RGB8I),at===o.SHORT&&(mt=o.RGB16I),at===o.INT&&(mt=o.RGB32I)),C===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),at===o.UNSIGNED_INT&&(mt=o.RGBA32UI),at===o.BYTE&&(mt=o.RGBA8I),at===o.SHORT&&(mt=o.RGBA16I),at===o.INT&&(mt=o.RGBA32I)),C===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),C===o.RGBA){const Yt=St?Ou:Ue.getTransfer(vt);at===o.FLOAT&&(mt=o.RGBA32F),at===o.HALF_FLOAT&&(mt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(mt=Yt===Ve?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function T(z,C){let at;return z?C===null||C===Qr||C===fo?at=o.DEPTH24_STENCIL8:C===ba?at=o.DEPTH32F_STENCIL8:C===El&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Qr||C===fo?at=o.DEPTH_COMPONENT24:C===ba?at=o.DEPTH_COMPONENT32F:C===El&&(at=o.DEPTH_COMPONENT16),at}function G(z,C){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Pi&&z.minFilter!==Ji?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function F(z){const C=z.target;C.removeEventListener("dispose",F),H(C),C.isVideoTexture&&_.delete(C)}function P(z){const C=z.target;C.removeEventListener("dispose",P),E(C)}function H(z){const C=r.get(z);if(C.__webglInit===void 0)return;const at=z.source,vt=y.get(at);if(vt){const St=vt[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&U(z),Object.keys(vt).length===0&&y.delete(at)}r.remove(z)}function U(z){const C=r.get(z);o.deleteTexture(C.__webglTexture);const at=z.source,vt=y.get(at);delete vt[C.__cacheKey],d.memory.textures--}function E(z){const C=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let St=0;St<C.__webglFramebuffer[vt].length;St++)o.deleteFramebuffer(C.__webglFramebuffer[vt][St]);else o.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)o.deleteFramebuffer(C.__webglFramebuffer[vt]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const at=z.textures;for(let vt=0,St=at.length;vt<St;vt++){const mt=r.get(at[vt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),r.remove(at[vt])}r.remove(z)}let I=0;function $(){I=0}function tt(){const z=I;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),I+=1,z}function lt(z){const C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function ut(z,C){const at=r.get(z);if(z.isVideoTexture&&Rt(z),z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){const vt=z.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(at,z,C);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+C)}function X(z,C){const at=r.get(z);if(z.version>0&&at.__version!==z.version){D(at,z,C);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+C)}function st(z,C){const at=r.get(z);if(z.version>0&&at.__version!==z.version){D(at,z,C);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+C)}function K(z,C){const at=r.get(z);if(z.version>0&&at.__version!==z.version){W(at,z,C);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+C)}const xt={[_p]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[xp]:o.MIRRORED_REPEAT},yt={[Pi]:o.NEAREST,[jb]:o.NEAREST_MIPMAP_NEAREST,[$c]:o.NEAREST_MIPMAP_LINEAR,[Ji]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[Zr]:o.LINEAR_MIPMAP_LINEAR},Ft={[Kb]:o.NEVER,[iE]:o.ALWAYS,[Jb]:o.LESS,[qx]:o.LEQUAL,[$b]:o.EQUAL,[nE]:o.GEQUAL,[tE]:o.GREATER,[eE]:o.NOTEQUAL};function Xt(z,C){if(C.type===ba&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ji||C.magFilter===Ah||C.magFilter===$c||C.magFilter===Zr||C.minFilter===Ji||C.minFilter===Ah||C.minFilter===$c||C.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,xt[C.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,xt[C.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,xt[C.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,yt[C.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,yt[C.minFilter]),C.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,Ft[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==$c&&C.minFilter!==Zr||C.type===ba&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function ce(z,C){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",F));const vt=C.source;let St=y.get(vt);St===void 0&&(St={},y.set(vt,St));const mt=lt(C);if(mt!==z.__cacheKey){St[mt]===void 0&&(St[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,at=!0),St[mt].usedTimes++;const Yt=St[z.__cacheKey];Yt!==void 0&&(St[z.__cacheKey].usedTimes--,Yt.usedTimes===0&&U(C)),z.__cacheKey=mt,z.__webglTexture=St[mt].texture}return at}function D(z,C,at){let vt=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=o.TEXTURE_3D);const St=ce(z,C),mt=C.source;i.bindTexture(vt,z.__webglTexture,o.TEXTURE0+at);const Yt=r.get(mt);if(mt.version!==Yt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Lt=Ue.getPrimaries(Ue.workingColorSpace),Pt=C.colorSpace===lr?null:Ue.getPrimaries(C.colorSpace),ve=C.colorSpace===lr||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let bt=w(C.image,!1,l.maxTextureSize);bt=Se(C,bt);const Vt=u.convert(C.format,C.colorSpace),Jt=u.convert(C.type);let ee=L(C.internalFormat,Vt,Jt,C.colorSpace,C.isVideoTexture);Xt(vt,C);let Gt;const ge=C.mipmaps,ue=C.isVideoTexture!==!0,He=Yt.__version===void 0||St===!0,k=mt.dataReady,Ot=G(C,bt);if(C.isDepthTexture)ee=T(C.format===ho,C.type),He&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ee,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ee,bt.width,bt.height,0,Vt,Jt,null));else if(C.isDataTexture)if(ge.length>0){ue&&He&&i.texStorage2D(o.TEXTURE_2D,Ot,ee,ge[0].width,ge[0].height);for(let ft=0,_t=ge.length;ft<_t;ft++)Gt=ge[ft],ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Jt,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Vt,Jt,Gt.data);C.generateMipmaps=!1}else ue?(He&&i.texStorage2D(o.TEXTURE_2D,Ot,ee,bt.width,bt.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Vt,Jt,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ee,bt.width,bt.height,0,Vt,Jt,bt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ue&&He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ee,ge[0].width,ge[0].height,bt.depth);for(let ft=0,_t=ge.length;ft<_t;ft++)if(Gt=ge[ft],C.format!==zi)if(Vt!==null)if(ue){if(k)if(C.layerUpdates.size>0){const zt=Q_(Gt.width,Gt.height,C.format,C.type);for(const Bt of C.layerUpdates){const se=Gt.data.subarray(Bt*zt/Gt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Bt,Gt.width,Gt.height,1,Vt,se)}C.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,bt.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ee,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,bt.depth,Vt,Jt,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ee,Gt.width,Gt.height,bt.depth,0,Vt,Jt,Gt.data)}else{ue&&He&&i.texStorage2D(o.TEXTURE_2D,Ot,ee,ge[0].width,ge[0].height);for(let ft=0,_t=ge.length;ft<_t;ft++)Gt=ge[ft],C.format!==zi?Vt!==null?ue?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Jt,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Vt,Jt,Gt.data)}else if(C.isDataArrayTexture)if(ue){if(He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ee,bt.width,bt.height,bt.depth),k)if(C.layerUpdates.size>0){const ft=Q_(bt.width,bt.height,C.format,C.type);for(const _t of C.layerUpdates){const zt=bt.data.subarray(_t*ft/bt.data.BYTES_PER_ELEMENT,(_t+1)*ft/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Vt,Jt,zt)}C.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Vt,Jt,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,bt.width,bt.height,bt.depth,0,Vt,Jt,bt.data);else if(C.isData3DTexture)ue?(He&&i.texStorage3D(o.TEXTURE_3D,Ot,ee,bt.width,bt.height,bt.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Vt,Jt,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ee,bt.width,bt.height,bt.depth,0,Vt,Jt,bt.data);else if(C.isFramebufferTexture){if(He)if(ue)i.texStorage2D(o.TEXTURE_2D,Ot,ee,bt.width,bt.height);else{let ft=bt.width,_t=bt.height;for(let zt=0;zt<Ot;zt++)i.texImage2D(o.TEXTURE_2D,zt,ee,ft,_t,0,Vt,Jt,null),ft>>=1,_t>>=1}}else if(ge.length>0){if(ue&&He){const ft=jt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Ot,ee,ft.width,ft.height)}for(let ft=0,_t=ge.length;ft<_t;ft++)Gt=ge[ft],ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,Jt,Gt):i.texImage2D(o.TEXTURE_2D,ft,ee,Vt,Jt,Gt);C.generateMipmaps=!1}else if(ue){if(He){const ft=jt(bt);i.texStorage2D(o.TEXTURE_2D,Ot,ee,ft.width,ft.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,Jt,bt)}else i.texImage2D(o.TEXTURE_2D,0,ee,Vt,Jt,bt);S(C)&&x(vt),Yt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function W(z,C,at){if(C.image.length!==6)return;const vt=ce(z,C),St=C.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+at);const mt=r.get(St);if(St.version!==mt.__version||vt===!0){i.activeTexture(o.TEXTURE0+at);const Yt=Ue.getPrimaries(Ue.workingColorSpace),Lt=C.colorSpace===lr?null:Ue.getPrimaries(C.colorSpace),Pt=C.colorSpace===lr||Yt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ve=C.isCompressedTexture||C.image[0].isCompressedTexture,bt=C.image[0]&&C.image[0].isDataTexture,Vt=[];for(let _t=0;_t<6;_t++)!ve&&!bt?Vt[_t]=w(C.image[_t],!0,l.maxCubemapSize):Vt[_t]=bt?C.image[_t].image:C.image[_t],Vt[_t]=Se(C,Vt[_t]);const Jt=Vt[0],ee=u.convert(C.format,C.colorSpace),Gt=u.convert(C.type),ge=L(C.internalFormat,ee,Gt,C.colorSpace),ue=C.isVideoTexture!==!0,He=mt.__version===void 0||vt===!0,k=St.dataReady;let Ot=G(C,Jt);Xt(o.TEXTURE_CUBE_MAP,C);let ft;if(ve){ue&&He&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ge,Jt.width,Jt.height);for(let _t=0;_t<6;_t++){ft=Vt[_t].mipmaps;for(let zt=0;zt<ft.length;zt++){const Bt=ft[zt];C.format!==zi?ee!==null?ue?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Bt.width,Bt.height,ee,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ge,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Bt.width,Bt.height,ee,Gt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ge,Bt.width,Bt.height,0,ee,Gt,Bt.data)}}}else{if(ft=C.mipmaps,ue&&He){ft.length>0&&Ot++;const _t=jt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ge,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Vt[_t].width,Vt[_t].height,ee,Gt,Vt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ge,Vt[_t].width,Vt[_t].height,0,ee,Gt,Vt[_t].data);for(let zt=0;zt<ft.length;zt++){const se=ft[zt].image[_t].image;ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,se.width,se.height,ee,Gt,se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ge,se.width,se.height,0,ee,Gt,se.data)}}else{ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ee,Gt,Vt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ge,ee,Gt,Vt[_t]);for(let zt=0;zt<ft.length;zt++){const Bt=ft[zt];ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,ee,Gt,Bt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ge,ee,Gt,Bt.image[_t])}}}S(C)&&x(o.TEXTURE_CUBE_MAP),mt.__version=St.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function gt(z,C,at,vt,St,mt){const Yt=u.convert(at.format,at.colorSpace),Lt=u.convert(at.type),Pt=L(at.internalFormat,Yt,Lt,at.colorSpace),ve=r.get(C),bt=r.get(at);if(bt.__renderTarget=C,!ve.__hasExternalTextures){const Vt=Math.max(1,C.width>>mt),Jt=Math.max(1,C.height>>mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,mt,Pt,Vt,Jt,C.depth,0,Yt,Lt,null):i.texImage2D(St,mt,Pt,Vt,Jt,0,Yt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Kt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,St,bt.__webglTexture,0,ae(C)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,St,bt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(z,C,at){if(o.bindRenderbuffer(o.RENDERBUFFER,z),C.depthBuffer){const vt=C.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,mt=T(C.stencilBuffer,St),Yt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=ae(C);Kt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,mt,C.width,C.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,mt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,mt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,z)}else{const vt=C.textures;for(let St=0;St<vt.length;St++){const mt=vt[St],Yt=u.convert(mt.format,mt.colorSpace),Lt=u.convert(mt.type),Pt=L(mt.internalFormat,Yt,Lt,mt.colorSpace),ve=ae(C);at&&Kt(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Pt,C.width,C.height):Kt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Pt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=r.get(C.depthTexture);vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ut(C.depthTexture,0);const St=vt.__webglTexture,mt=ae(C);if(C.depthTexture.format===so)Kt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(C.depthTexture.format===ho)Kt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function qt(z){const C=r.get(z),at=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){const vt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){const St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=vt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Tt(C.__webglFramebuffer,z)}else if(at){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=o.createRenderbuffer(),dt(C.__webglDepthbuffer[vt],z,!1);else{const St=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),dt(C.__webglDepthbuffer,z,!1);else{const vt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(z,C,at){const vt=r.get(z);C!==void 0&&gt(vt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&qt(z)}function Ct(z){const C=z.texture,at=r.get(z),vt=r.get(C);z.addEventListener("dispose",P);const St=z.textures,mt=z.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=C.version,d.memory.textures++),mt){at.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0){at.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)at.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else at.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){at.__webglFramebuffer=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)at.__webglFramebuffer[Lt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){const ve=r.get(St[Lt]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),d.memory.textures++)}if(z.samples>0&&Kt(z)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){const Pt=St[Lt];at.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt]);const ve=u.convert(Pt.format,Pt.colorSpace),bt=u.convert(Pt.type),Vt=L(Pt.internalFormat,ve,bt,Pt.colorSpace,z.isXRRenderTarget===!0),Jt=ae(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Vt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(at.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),Xt(o.TEXTURE_CUBE_MAP,C);for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)gt(at.__webglFramebuffer[Lt][Pt],z,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else gt(at.__webglFramebuffer[Lt],z,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(C)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){const ve=St[Lt],bt=r.get(ve);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),Xt(o.TEXTURE_2D,ve),gt(at.__webglFramebuffer,z,ve,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S(ve)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Lt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,vt.__webglTexture),Xt(Lt,C),C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)gt(at.__webglFramebuffer[Pt],z,C,o.COLOR_ATTACHMENT0,Lt,Pt);else gt(at.__webglFramebuffer,z,C,o.COLOR_ATTACHMENT0,Lt,0);S(C)&&x(Lt),i.unbindTexture()}z.depthBuffer&&qt(z)}function It(z){const C=z.textures;for(let at=0,vt=C.length;at<vt;at++){const St=C[at];if(S(St)){const mt=O(z),Yt=r.get(St).__webglTexture;i.bindTexture(mt,Yt),x(mt),i.unbindTexture()}}}const re=[],q=[];function pn(z){if(z.samples>0){if(Kt(z)===!1){const C=z.textures,at=z.width,vt=z.height;let St=o.COLOR_BUFFER_BIT;const mt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=r.get(z),Lt=C.length>1;if(Lt)for(let Pt=0;Pt<C.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const ve=r.get(C[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,at,vt,0,0,at,vt,St,o.NEAREST),p===!0&&(re.length=0,q.length=0,re.push(o.COLOR_ATTACHMENT0+Pt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(re.push(mt),q.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<C.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const ve=r.get(C[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const C=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function ae(z){return Math.min(l.maxSamples,z.samples)}function Kt(z){const C=r.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Rt(z){const C=d.render.frame;_.get(z)!==C&&(_.set(z,C),z.update())}function Se(z,C){const at=z.colorSpace,vt=z.format,St=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||at!==po&&at!==lr&&(Ue.getTransfer(at)===Ve?(vt!==zi||St!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),C}function jt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=tt,this.resetTextureUnits=$,this.setTexture2D=ut,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=K,this.rebindTextures=Nt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Kt}function vR(o,e){function i(r,l=lr){let u;const d=Ue.getTransfer(l);if(r===Aa)return o.UNSIGNED_BYTE;if(r===$p)return o.UNSIGNED_SHORT_4_4_4_4;if(r===tm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===zx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Lx)return o.BYTE;if(r===Ox)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===Jp)return o.INT;if(r===Qr)return o.UNSIGNED_INT;if(r===ba)return o.FLOAT;if(r===Tl)return o.HALF_FLOAT;if(r===Px)return o.ALPHA;if(r===Bx)return o.RGB;if(r===zi)return o.RGBA;if(r===Ix)return o.LUMINANCE;if(r===Fx)return o.LUMINANCE_ALPHA;if(r===so)return o.DEPTH_COMPONENT;if(r===ho)return o.DEPTH_STENCIL;if(r===Hx)return o.RED;if(r===em)return o.RED_INTEGER;if(r===Gx)return o.RG;if(r===nm)return o.RG_INTEGER;if(r===im)return o.RGBA_INTEGER;if(r===Cu||r===Ru||r===wu||r===Nu)if(d===Ve)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Cu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ru)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Cu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ru)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yp||r===Sp||r===Mp||r===bp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===yp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ep||r===Tp||r===Ap)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Ep||r===Tp)return d===Ve?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Ap)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cp||r===Rp||r===wp||r===Np||r===Dp||r===Up||r===Lp||r===Op||r===zp||r===Pp||r===Bp||r===Ip||r===Fp||r===Hp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Cp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Np)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Up)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Op)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Pp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ip)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hp)return d===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Du||r===Gp||r===Vp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Du)return d===Ve?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vx||r===qp||r===kp||r===Xp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Du)return u.COMPRESSED_RED_RGTC1_EXT;if(r===qp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const _R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xR=`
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

}`;class yR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Wn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new pr({vertexShader:_R,fragmentShader:xR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Yn(new qu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SR extends go{constructor(e,i){super();const r=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,_=null,m=null,y=null,b=null,M=null;const w=new yR,S=i.getContextAttributes();let x=null,O=null;const L=[],T=[],G=new Te;let F=null;const P=new bi;P.viewport=new on;const H=new bi;H.viewport=new on;const U=[P,H],E=new VE;let I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=L[D];return W===void 0&&(W=new Wh,L[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=L[D];return W===void 0&&(W=new Wh,L[D]=W),W.getGripSpace()},this.getHand=function(D){let W=L[D];return W===void 0&&(W=new Wh,L[D]=W),W.getHandSpace()};function tt(D){const W=T.indexOf(D.inputSource);if(W===-1)return;const gt=L[W];gt!==void 0&&(gt.update(D.inputSource,D.frame,g||d),gt.dispatchEvent({type:D.type,data:D.inputSource}))}function lt(){l.removeEventListener("select",tt),l.removeEventListener("selectstart",tt),l.removeEventListener("selectend",tt),l.removeEventListener("squeeze",tt),l.removeEventListener("squeezestart",tt),l.removeEventListener("squeezeend",tt),l.removeEventListener("end",lt),l.removeEventListener("inputsourceschange",ut);for(let D=0;D<L.length;D++){const W=T[D];W!==null&&(T[D]=null,L[D].disconnect(W))}I=null,$=null,w.reset(),e.setRenderTarget(x),b=null,y=null,m=null,l=null,O=null,ce.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){u=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){h=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(D){g=D},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",tt),l.addEventListener("selectstart",tt),l.addEventListener("selectend",tt),l.addEventListener("squeeze",tt),l.addEventListener("squeezestart",tt),l.addEventListener("squeezeend",tt),l.addEventListener("end",lt),l.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,dt=null,Tt=null;S.depth&&(Tt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=S.stencil?ho:so,dt=S.stencil?fo:Qr);const qt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:u};m=new XRWebGLBinding(l,i),y=m.createProjectionLayer(qt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),O=new Kr(y.textureWidth,y.textureHeight,{format:zi,type:Aa,depthTexture:new ry(y.textureWidth,y.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}else{const gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};b=new XRWebGLLayer(l,i,gt),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),O=new Kr(b.framebufferWidth,b.framebufferHeight,{format:zi,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),ce.setContext(l),ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ut(D){for(let W=0;W<D.removed.length;W++){const gt=D.removed[W],dt=T.indexOf(gt);dt>=0&&(T[dt]=null,L[dt].disconnect(gt))}for(let W=0;W<D.added.length;W++){const gt=D.added[W];let dt=T.indexOf(gt);if(dt===-1){for(let qt=0;qt<L.length;qt++)if(qt>=T.length){T.push(gt),dt=qt;break}else if(T[qt]===null){T[qt]=gt,dt=qt;break}if(dt===-1)break}const Tt=L[dt];Tt&&Tt.connect(gt)}}const X=new nt,st=new nt;function K(D,W,gt){X.setFromMatrixPosition(W.matrixWorld),st.setFromMatrixPosition(gt.matrixWorld);const dt=X.distanceTo(st),Tt=W.projectionMatrix.elements,qt=gt.projectionMatrix.elements,Nt=Tt[14]/(Tt[10]-1),Ct=Tt[14]/(Tt[10]+1),It=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],q=(Tt[8]-1)/Tt[0],pn=(qt[8]+1)/qt[0],ae=Nt*q,Kt=Nt*pn,Rt=dt/(-q+pn),Se=Rt*-q;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Se),D.translateZ(Rt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Tt[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const jt=Nt+Rt,z=Ct+Rt,C=ae-Se,at=Kt+(dt-Se),vt=It*Ct/z*jt,St=re*Ct/z*jt;D.projectionMatrix.makePerspective(C,at,vt,St,jt,z),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let W=D.near,gt=D.far;w.texture!==null&&(w.depthNear>0&&(W=w.depthNear),w.depthFar>0&&(gt=w.depthFar)),E.near=H.near=P.near=W,E.far=H.far=P.far=gt,(I!==E.near||$!==E.far)&&(l.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,$=E.far),P.layers.mask=D.layers.mask|2,H.layers.mask=D.layers.mask|4,E.layers.mask=P.layers.mask|H.layers.mask;const dt=D.parent,Tt=E.cameras;xt(E,dt);for(let qt=0;qt<Tt.length;qt++)xt(Tt[qt],dt);Tt.length===2?K(E,P,H):E.projectionMatrix.copy(P.projectionMatrix),yt(D,E,dt)};function yt(D,W,gt){gt===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(gt.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Yp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(y===null&&b===null))return p},this.setFoveation=function(D){p=D,y!==null&&(y.fixedFoveation=D),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=D)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(E)};let Ft=null;function Xt(D,W){if(_=W.getViewerPose(g||d),M=W,_!==null){const gt=_.views;b!==null&&(e.setRenderTargetFramebuffer(O,b.framebuffer),e.setRenderTarget(O));let dt=!1;gt.length!==E.cameras.length&&(E.cameras.length=0,dt=!0);for(let Nt=0;Nt<gt.length;Nt++){const Ct=gt[Nt];let It=null;if(b!==null)It=b.getViewport(Ct);else{const q=m.getViewSubImage(y,Ct);It=q.viewport,Nt===0&&(e.setRenderTargetTextures(O,q.colorTexture,y.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(O))}let re=U[Nt];re===void 0&&(re=new bi,re.layers.enable(Nt),re.viewport=new on,U[Nt]=re),re.matrix.fromArray(Ct.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ct.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(It.x,It.y,It.width,It.height),Nt===0&&(E.matrix.copy(re.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),dt===!0&&E.cameras.push(re)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Nt=m.getDepthInformation(gt[0]);Nt&&Nt.isValid&&Nt.texture&&w.init(e,Nt,l.renderState)}}for(let gt=0;gt<L.length;gt++){const dt=T[gt],Tt=L[gt];dt!==null&&Tt!==void 0&&Tt.update(dt,W,g||d)}Ft&&Ft(D,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),M=null}const ce=new sy;ce.setAnimationLoop(Xt),this.setAnimationLoop=function(D){Ft=D},this.dispose=function(){}}}const qr=new Ca,MR=new rn;function bR(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,Jx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,O,L,T){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(S,x):x.isMeshToonMaterial?(u(S,x),m(S,x)):x.isMeshPhongMaterial?(u(S,x),_(S,x)):x.isMeshStandardMaterial?(u(S,x),y(S,x),x.isMeshPhysicalMaterial&&b(S,x,T)):x.isMeshMatcapMaterial?(u(S,x),M(S,x)):x.isMeshDepthMaterial?u(S,x):x.isMeshDistanceMaterial?(u(S,x),w(S,x)):x.isMeshNormalMaterial?u(S,x):x.isLineBasicMaterial?(d(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,O,L):x.isSpriteMaterial?g(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ti&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ti&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const O=e.get(x),L=O.envMap,T=O.envMapRotation;L&&(S.envMap.value=L,qr.copy(T),qr.x*=-1,qr.y*=-1,qr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),S.envMapRotation.value.setFromMatrix4(MR.makeRotationFromEuler(qr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,O,L){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*O,S.scale.value=L*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function b(S,x,O){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ti&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function w(S,x){const O=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function ER(o,e,i,r){let l={},u={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,L){const T=L.program;r.uniformBlockBinding(O,T)}function g(O,L){let T=l[O.id];T===void 0&&(M(O),T=_(O),l[O.id]=T,O.addEventListener("dispose",S));const G=L.program;r.updateUBOMapping(O,G);const F=e.render.frame;u[O.id]!==F&&(y(O),u[O.id]=F)}function _(O){const L=m();O.__bindingPointIndex=L;const T=o.createBuffer(),G=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,G,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,T),T}function m(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const L=l[O.id],T=O.uniforms,G=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let F=0,P=T.length;F<P;F++){const H=Array.isArray(T[F])?T[F]:[T[F]];for(let U=0,E=H.length;U<E;U++){const I=H[U];if(b(I,F,U,G)===!0){const $=I.__offset,tt=Array.isArray(I.value)?I.value:[I.value];let lt=0;for(let ut=0;ut<tt.length;ut++){const X=tt[ut],st=w(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,$+lt,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,lt),lt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,$,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(O,L,T,G){const F=O.value,P=L+"_"+T;if(G[P]===void 0)return typeof F=="number"||typeof F=="boolean"?G[P]=F:G[P]=F.clone(),!0;{const H=G[P];if(typeof F=="number"||typeof F=="boolean"){if(H!==F)return G[P]=F,!0}else if(H.equals(F)===!1)return H.copy(F),!0}return!1}function M(O){const L=O.uniforms;let T=0;const G=16;for(let P=0,H=L.length;P<H;P++){const U=Array.isArray(L[P])?L[P]:[L[P]];for(let E=0,I=U.length;E<I;E++){const $=U[E],tt=Array.isArray($.value)?$.value:[$.value];for(let lt=0,ut=tt.length;lt<ut;lt++){const X=tt[lt],st=w(X),K=T%G,xt=K%st.boundary,yt=K+xt;T+=xt,yt!==0&&G-yt<st.storage&&(T+=G-yt),$.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=T,T+=st.storage}}}const F=T%G;return F>0&&(T+=G-F),O.__size=T,O.__cache={},this}function w(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function S(O){const L=O.target;L.removeEventListener("dispose",S);const T=d.indexOf(L.__bindingPointIndex);d.splice(T,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function x(){for(const O in l)o.deleteBuffer(l[O]);d=[],l={},u={}}return{bind:p,update:g,dispose:x}}class TR{constructor(e={}){const{canvas:i=rE(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const M=new Uint32Array(4),w=new Int32Array(4);let S=null,x=null;const O=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=fr,this.toneMappingExposure=1;const T=this;let G=!1,F=0,P=0,H=null,U=-1,E=null;const I=new on,$=new on;let tt=null;const lt=new ze(0);let ut=0,X=i.width,st=i.height,K=1,xt=null,yt=null;const Ft=new on(0,0,X,st),Xt=new on(0,0,X,st);let ce=!1;const D=new iy;let W=!1,gt=!1;this.transmissionResolutionScale=1;const dt=new rn,Tt=new rn,qt=new nt,Nt=new on,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function re(){return H===null?K:1}let q=r;function pn(N,Q){return i.getContext(N,Q)}try{const N={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),q===null){const Q="webgl2";if(q=pn(Q,N),q===null)throw pn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ae,Kt,Rt,Se,jt,z,C,at,vt,St,mt,Yt,Lt,Pt,ve,bt,Vt,Jt,ee,Gt,ge,ue,He,k;function Ot(){ae=new z2(q),ae.init(),ue=new vR(q,ae),Kt=new w2(q,ae,e,ue),Rt=new mR(q,ae),Kt.reverseDepthBuffer&&y&&Rt.buffers.depth.setReversed(!0),Se=new I2(q),jt=new nR,z=new gR(q,ae,Rt,jt,Kt,ue,Se),C=new D2(T),at=new O2(T),vt=new XE(q),He=new C2(q,vt),St=new P2(q,vt,Se,He),mt=new H2(q,St,vt,Se),ee=new F2(q,Kt,z),bt=new N2(jt),Yt=new eR(T,C,at,ae,Kt,He,bt),Lt=new bR(T,jt),Pt=new aR,ve=new uR(ae),Jt=new A2(T,C,at,Rt,mt,b,p),Vt=new hR(T,mt,Kt),k=new ER(q,Se,Kt,Rt),Gt=new R2(q,ae,Se),ge=new B2(q,ae,Se),Se.programs=Yt.programs,T.capabilities=Kt,T.extensions=ae,T.properties=jt,T.renderLists=Pt,T.shadowMap=Vt,T.state=Rt,T.info=Se}Ot();const ft=new SR(T,q);this.xr=ft,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const N=ae.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ae.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(N){N!==void 0&&(K=N,this.setSize(X,st,!1))},this.getSize=function(N){return N.set(X,st)},this.setSize=function(N,Q,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=N,st=Q,i.width=Math.floor(N*K),i.height=Math.floor(Q*K),ot===!0&&(i.style.width=N+"px",i.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(X*K,st*K).floor()},this.setDrawingBufferSize=function(N,Q,ot){X=N,st=Q,K=ot,i.width=Math.floor(N*ot),i.height=Math.floor(Q*ot),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(I)},this.getViewport=function(N){return N.copy(Ft)},this.setViewport=function(N,Q,ot,ct){N.isVector4?Ft.set(N.x,N.y,N.z,N.w):Ft.set(N,Q,ot,ct),Rt.viewport(I.copy(Ft).multiplyScalar(K).round())},this.getScissor=function(N){return N.copy(Xt)},this.setScissor=function(N,Q,ot,ct){N.isVector4?Xt.set(N.x,N.y,N.z,N.w):Xt.set(N,Q,ot,ct),Rt.scissor($.copy(Xt).multiplyScalar(K).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(N){Rt.setScissorTest(ce=N)},this.setOpaqueSort=function(N){xt=N},this.setTransparentSort=function(N){yt=N},this.getClearColor=function(N){return N.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(N=!0,Q=!0,ot=!0){let ct=0;if(N){let J=!1;if(H!==null){const Mt=H.texture.format;J=Mt===im||Mt===nm||Mt===em}if(J){const Mt=H.texture.type,At=Mt===Aa||Mt===Qr||Mt===El||Mt===fo||Mt===$p||Mt===tm,Et=Jt.getClearColor(),Dt=Jt.getClearAlpha(),$t=Et.r,ne=Et.g,Qt=Et.b;At?(M[0]=$t,M[1]=ne,M[2]=Qt,M[3]=Dt,q.clearBufferuiv(q.COLOR,0,M)):(w[0]=$t,w[1]=ne,w[2]=Qt,w[3]=Dt,q.clearBufferiv(q.COLOR,0,w))}else ct|=q.COLOR_BUFFER_BIT}Q&&(ct|=q.DEPTH_BUFFER_BIT),ot&&(ct|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Jt.dispose(),Pt.dispose(),ve.dispose(),jt.dispose(),C.dispose(),at.dispose(),mt.dispose(),He.dispose(),k.dispose(),Yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",zn),ft.removeEventListener("sessionend",wl),$i.stop()};function _t(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const N=Se.autoReset,Q=Vt.enabled,ot=Vt.autoUpdate,ct=Vt.needsUpdate,J=Vt.type;Ot(),Se.autoReset=N,Vt.enabled=Q,Vt.autoUpdate=ot,Vt.needsUpdate=ct,Vt.type=J}function Bt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function se(N){const Q=N.target;Q.removeEventListener("dispose",se),Je(Q)}function Je(N){xn(N),jt.remove(N)}function xn(N){const Q=jt.get(N).programs;Q!==void 0&&(Q.forEach(function(ot){Yt.releaseProgram(ot)}),N.isShaderMaterial&&Yt.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,ot,ct,J,Mt){Q===null&&(Q=Ct);const At=J.isMesh&&J.matrixWorld.determinant()<0,Et=Xu(N,Q,ot,ct,J);Rt.setMaterial(ct,At);let Dt=ot.index,$t=1;if(ct.wireframe===!0){if(Dt=St.getWireframeAttribute(ot),Dt===void 0)return;$t=2}const ne=ot.drawRange,Qt=ot.attributes.position;let Ce=ne.start*$t,Ne=(ne.start+ne.count)*$t;Mt!==null&&(Ce=Math.max(Ce,Mt.start*$t),Ne=Math.min(Ne,(Mt.start+Mt.count)*$t)),Dt!==null?(Ce=Math.max(Ce,0),Ne=Math.min(Ne,Dt.count)):Qt!=null&&(Ce=Math.max(Ce,0),Ne=Math.min(Ne,Qt.count));const Ye=Ne-Ce;if(Ye<0||Ye===1/0)return;He.setup(J,ct,Et,ot,Dt);let ke,_e=Gt;if(Dt!==null&&(ke=vt.get(Dt),_e=ge,_e.setIndex(ke)),J.isMesh)ct.wireframe===!0?(Rt.setLineWidth(ct.wireframeLinewidth*re()),_e.setMode(q.LINES)):_e.setMode(q.TRIANGLES);else if(J.isLine){let Wt=ct.linewidth;Wt===void 0&&(Wt=1),Rt.setLineWidth(Wt*re()),J.isLineSegments?_e.setMode(q.LINES):J.isLineLoop?_e.setMode(q.LINE_LOOP):_e.setMode(q.LINE_STRIP)}else J.isPoints?_e.setMode(q.POINTS):J.isSprite&&_e.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_e.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))_e.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Wt=J._multiDrawStarts,$e=J._multiDrawCounts,Me=J._multiDrawCount,Sn=Dt?vt.get(Dt).bytesPerElement:1,Ke=jt.get(ct).currentProgram.getUniforms();for(let Pn=0;Pn<Me;Pn++)Ke.setValue(q,"_gl_DrawID",Pn),_e.render(Wt[Pn]/Sn,$e[Pn])}else if(J.isInstancedMesh)_e.renderInstances(Ce,Ye,J.count);else if(ot.isInstancedBufferGeometry){const Wt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,$e=Math.min(ot.instanceCount,Wt);_e.renderInstances(Ce,Ye,$e)}else _e.render(Ce,Ye)};function Ae(N,Q,ot){N.transparent===!0&&N.side===Oi&&N.forceSinglePass===!1?(N.side=ti,N.needsUpdate=!0,ea(N,Q,ot),N.side=hr,N.needsUpdate=!0,ea(N,Q,ot),N.side=Oi):ea(N,Q,ot)}this.compile=function(N,Q,ot=null){ot===null&&(ot=N),x=ve.get(ot),x.init(Q),L.push(x),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),N!==ot&&N.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ct=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){const Et=Mt[At];Ae(Et,ot,J),ct.add(Et)}else Ae(Mt,ot,J),ct.add(Mt)}),L.pop(),x=null,ct},this.compileAsync=function(N,Q,ot=null){const ct=this.compile(N,Q,ot);return new Promise(J=>{function Mt(){if(ct.forEach(function(At){jt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){J(N);return}setTimeout(Mt,10)}ae.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Qe=null;function yn(N){Qe&&Qe(N)}function zn(){$i.stop()}function wl(){$i.start()}const $i=new sy;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(N){Qe=N,ft.setAnimationLoop(N),N===null?$i.stop():$i.start()},ft.addEventListener("sessionstart",zn),ft.addEventListener("sessionend",wl),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,Q,H),x=ve.get(N,L.length),x.init(Q),L.push(x),Tt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D.setFromProjectionMatrix(Tt),gt=this.localClippingEnabled,W=bt.init(this.clippingPlanes,gt),S=Pt.get(N,O.length),S.init(),O.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Mt=T.xr.getDepthSensingMesh();Mt!==null&&xo(Mt,Q,-1/0,T.sortObjects)}xo(N,Q,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(xt,yt),It=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,It&&Jt.addToRenderList(S,N),this.info.render.frame++,W===!0&&bt.beginShadows();const ot=x.state.shadowsArray;Vt.render(ot,N,Q),W===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=S.opaque,J=S.transmissive;if(x.setupLights(),Q.isArrayCamera){const Mt=Q.cameras;if(J.length>0)for(let At=0,Et=Mt.length;At<Et;At++){const Dt=Mt[At];gr(ct,J,N,Dt)}It&&Jt.render(N);for(let At=0,Et=Mt.length;At<Et;At++){const Dt=Mt[At];mr(S,N,Dt,Dt.viewport)}}else J.length>0&&gr(ct,J,N,Q),It&&Jt.render(N),mr(S,N,Q);H!==null&&P===0&&(z.updateMultisampleRenderTarget(H),z.updateRenderTargetMipmap(H)),N.isScene===!0&&N.onAfterRender(T,N,Q),He.resetDefaultState(),U=-1,E=null,L.pop(),L.length>0?(x=L[L.length-1],W===!0&&bt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function xo(N,Q,ot,ct){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)x.pushLight(N),N.castShadow&&x.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||D.intersectsSprite(N)){ct&&Nt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Tt);const At=mt.update(N),Et=N.material;Et.visible&&S.push(N,At,Et,ot,Nt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||D.intersectsObject(N))){const At=mt.update(N),Et=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Nt.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(N.matrixWorld).applyMatrix4(Tt)),Array.isArray(Et)){const Dt=At.groups;for(let $t=0,ne=Dt.length;$t<ne;$t++){const Qt=Dt[$t],Ce=Et[Qt.materialIndex];Ce&&Ce.visible&&S.push(N,At,Ce,ot,Nt.z,Qt)}}else Et.visible&&S.push(N,At,Et,ot,Nt.z,null)}}const Mt=N.children;for(let At=0,Et=Mt.length;At<Et;At++)xo(Mt[At],Q,ot,ct)}function mr(N,Q,ot,ct){const J=N.opaque,Mt=N.transmissive,At=N.transparent;x.setupLightsView(ot),W===!0&&bt.setGlobalState(T.clippingPlanes,ot),ct&&Rt.viewport(I.copy(ct)),J.length>0&&ta(J,Q,ot),Mt.length>0&&ta(Mt,Q,ot),At.length>0&&ta(At,Q,ot),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function gr(N,Q,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ct.id]===void 0&&(x.state.transmissionRenderTarget[ct.id]=new Kr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Tl:Aa,minFilter:Zr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Mt=x.state.transmissionRenderTarget[ct.id],At=ct.viewport||I;Mt.setSize(At.z*T.transmissionResolutionScale,At.w*T.transmissionResolutionScale);const Et=T.getRenderTarget();T.setRenderTarget(Mt),T.getClearColor(lt),ut=T.getClearAlpha(),ut<1&&T.setClearColor(16777215,.5),T.clear(),It&&Jt.render(ot);const Dt=T.toneMapping;T.toneMapping=fr;const $t=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),x.setupLightsView(ct),W===!0&&bt.setGlobalState(T.clippingPlanes,ct),ta(N,ot,ct),z.updateMultisampleRenderTarget(Mt),z.updateRenderTargetMipmap(Mt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Qt=0,Ce=Q.length;Qt<Ce;Qt++){const Ne=Q[Qt],Ye=Ne.object,ke=Ne.geometry,_e=Ne.material,Wt=Ne.group;if(_e.side===Oi&&Ye.layers.test(ct.layers)){const $e=_e.side;_e.side=ti,_e.needsUpdate=!0,Ii(Ye,ot,ct,ke,_e,Wt),_e.side=$e,_e.needsUpdate=!0,ne=!0}}ne===!0&&(z.updateMultisampleRenderTarget(Mt),z.updateRenderTargetMipmap(Mt))}T.setRenderTarget(Et),T.setClearColor(lt,ut),$t!==void 0&&(ct.viewport=$t),T.toneMapping=Dt}function ta(N,Q,ot){const ct=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Mt=N.length;J<Mt;J++){const At=N[J],Et=At.object,Dt=At.geometry,$t=ct===null?At.material:ct,ne=At.group;Et.layers.test(ot.layers)&&Ii(Et,Q,ot,Dt,$t,ne)}}function Ii(N,Q,ot,ct,J,Mt){N.onBeforeRender(T,Q,ot,ct,J,Mt),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(T,Q,ot,ct,N,Mt),J.transparent===!0&&J.side===Oi&&J.forceSinglePass===!1?(J.side=ti,J.needsUpdate=!0,T.renderBufferDirect(ot,Q,ct,J,N,Mt),J.side=hr,J.needsUpdate=!0,T.renderBufferDirect(ot,Q,ct,J,N,Mt),J.side=Oi):T.renderBufferDirect(ot,Q,ct,J,N,Mt),N.onAfterRender(T,Q,ot,ct,J,Mt)}function ea(N,Q,ot){Q.isScene!==!0&&(Q=Ct);const ct=jt.get(N),J=x.state.lights,Mt=x.state.shadowsArray,At=J.state.version,Et=Yt.getParameters(N,J.state,Mt,Q,ot),Dt=Yt.getProgramCacheKey(Et);let $t=ct.programs;ct.environment=N.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(N.isMeshStandardMaterial?at:C).get(N.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",se),$t=new Map,ct.programs=$t);let ne=$t.get(Dt);if(ne!==void 0){if(ct.currentProgram===ne&&ct.lightsStateVersion===At)return yo(N,Et),ne}else Et.uniforms=Yt.getUniforms(N),N.onBeforeCompile(Et,T),ne=Yt.acquireProgram(Et,Dt),$t.set(Dt,ne),ct.uniforms=Et.uniforms;const Qt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Qt.clippingPlanes=bt.uniform),yo(N,Et),ct.needsLights=So(N),ct.lightsStateVersion=At,ct.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.lightProbe.value=J.state.probe,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.directionalShadowMap.value=J.state.directionalShadowMap,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotShadowMap.value=J.state.spotShadowMap,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMap.value=J.state.pointShadowMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),ct.currentProgram=ne,ct.uniformsList=null,ne}function Ra(N){if(N.uniformsList===null){const Q=N.currentProgram.getUniforms();N.uniformsList=Uu.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function yo(N,Q){const ot=jt.get(N);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function Xu(N,Q,ot,ct,J){Q.isScene!==!0&&(Q=Ct),z.resetTextureUnits();const Mt=Q.fog,At=ct.isMeshStandardMaterial?Q.environment:null,Et=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:po,Dt=(ct.isMeshStandardMaterial?at:C).get(ct.envMap||At),$t=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ne=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Qt=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,Ne=!!ot.morphAttributes.color;let Ye=fr;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ye=T.toneMapping);const ke=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_e=ke!==void 0?ke.length:0,Wt=jt.get(ct),$e=x.state.lights;if(W===!0&&(gt===!0||N!==E)){const Cn=N===E&&ct.id===U;bt.setState(ct,N,Cn)}let Me=!1;ct.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==$e.state.version||Wt.outputColorSpace!==Et||J.isBatchedMesh&&Wt.batching===!1||!J.isBatchedMesh&&Wt.batching===!0||J.isBatchedMesh&&Wt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Wt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Wt.instancing===!1||!J.isInstancedMesh&&Wt.instancing===!0||J.isSkinnedMesh&&Wt.skinning===!1||!J.isSkinnedMesh&&Wt.skinning===!0||J.isInstancedMesh&&Wt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Wt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Wt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Wt.instancingMorph===!1&&J.morphTexture!==null||Wt.envMap!==Dt||ct.fog===!0&&Wt.fog!==Mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ne||Wt.morphTargets!==Qt||Wt.morphNormals!==Ce||Wt.morphColors!==Ne||Wt.toneMapping!==Ye||Wt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Wt.__version=ct.version);let Sn=Wt.currentProgram;Me===!0&&(Sn=ea(ct,Q,J));let Ke=!1,Pn=!1,wa=!1;const Xe=Sn.getUniforms(),ln=Wt.uniforms;if(Rt.useProgram(Sn.program)&&(Ke=!0,Pn=!0,wa=!0),ct.id!==U&&(U=ct.id,Pn=!0),Ke||E!==N){Rt.buffers.depth.getReversed()?(dt.copy(N.projectionMatrix),oE(dt),lE(dt),Xe.setValue(q,"projectionMatrix",dt)):Xe.setValue(q,"projectionMatrix",N.projectionMatrix),Xe.setValue(q,"viewMatrix",N.matrixWorldInverse);const Rn=Xe.map.cameraPosition;Rn!==void 0&&Rn.setValue(q,qt.setFromMatrixPosition(N.matrixWorld)),Kt.logarithmicDepthBuffer&&Xe.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Xe.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),E!==N&&(E=N,Pn=!0,wa=!0)}if(J.isSkinnedMesh){Xe.setOptional(q,J,"bindMatrix"),Xe.setOptional(q,J,"bindMatrixInverse");const Cn=J.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Xe.setValue(q,"boneTexture",Cn.boneTexture,z))}J.isBatchedMesh&&(Xe.setOptional(q,J,"batchingTexture"),Xe.setValue(q,"batchingTexture",J._matricesTexture,z),Xe.setOptional(q,J,"batchingIdTexture"),Xe.setValue(q,"batchingIdTexture",J._indirectTexture,z),Xe.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&Xe.setValue(q,"batchingColorTexture",J._colorsTexture,z));const mn=ot.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ee.update(J,ot,Sn),(Pn||Wt.receiveShadow!==J.receiveShadow)&&(Wt.receiveShadow=J.receiveShadow,Xe.setValue(q,"receiveShadow",J.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ln.envMap.value=Dt,ln.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(ln.envMapIntensity.value=Q.environmentIntensity),Pn&&(Xe.setValue(q,"toneMappingExposure",T.toneMappingExposure),Wt.needsLights&&Nl(ln,wa),Mt&&ct.fog===!0&&Lt.refreshFogUniforms(ln,Mt),Lt.refreshMaterialUniforms(ln,ct,K,st,x.state.transmissionRenderTarget[N.id]),Uu.upload(q,Ra(Wt),ln,z)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Uu.upload(q,Ra(Wt),ln,z),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Xe.setValue(q,"center",J.center),Xe.setValue(q,"modelViewMatrix",J.modelViewMatrix),Xe.setValue(q,"normalMatrix",J.normalMatrix),Xe.setValue(q,"modelMatrix",J.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Cn=ct.uniformsGroups;for(let Rn=0,Jr=Cn.length;Rn<Jr;Rn++){const na=Cn[Rn];k.update(na,Sn),k.bind(na,Sn)}}return Sn}function Nl(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function So(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,Q,ot){jt.get(N.texture).__webglTexture=Q,jt.get(N.depthTexture).__webglTexture=ot;const ct=jt.get(N);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ot===void 0,ct.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Q){const ot=jt.get(N);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const vr=q.createFramebuffer();this.setRenderTarget=function(N,Q=0,ot=0){H=N,F=Q,P=ot;let ct=!0,J=null,Mt=!1,At=!1;if(N){const Dt=jt.get(N);if(Dt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(q.FRAMEBUFFER,null),ct=!1;else if(Dt.__webglFramebuffer===void 0)z.setupRenderTarget(N);else if(Dt.__hasExternalTextures)z.rebindTextures(N,jt.get(N.texture).__webglTexture,jt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Qt=N.depthTexture;if(Dt.__boundDepthTexture!==Qt){if(Qt!==null&&jt.has(Qt)&&(N.width!==Qt.image.width||N.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(N)}}const $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const ne=jt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ne[Q])?J=ne[Q][ot]:J=ne[Q],Mt=!0):N.samples>0&&z.useMultisampledRTT(N)===!1?J=jt.get(N).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[ot]:J=ne,I.copy(N.viewport),$.copy(N.scissor),tt=N.scissorTest}else I.copy(Ft).multiplyScalar(K).floor(),$.copy(Xt).multiplyScalar(K).floor(),tt=ce;if(ot!==0&&(J=vr),Rt.bindFramebuffer(q.FRAMEBUFFER,J)&&ct&&Rt.drawBuffers(N,J),Rt.viewport(I),Rt.scissor($),Rt.setScissorTest(tt),Mt){const Dt=jt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,ot)}else if(At){const Dt=jt.get(N.texture),$t=Q;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.__webglTexture,ot,$t)}else if(N!==null&&ot!==0){const Dt=jt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dt.__webglTexture,ot)}U=-1},this.readRenderTargetPixels=function(N,Q,ot,ct,J,Mt,At){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At]),Et){Rt.bindFramebuffer(q.FRAMEBUFFER,Et);try{const Dt=N.texture,$t=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-ct&&ot>=0&&ot<=N.height-J&&q.readPixels(Q,ot,ct,J,ue.convert($t),ue.convert(ne),Mt)}finally{const Dt=H!==null?jt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(q.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(N,Q,ot,ct,J,Mt,At){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At]),Et){const Dt=N.texture,$t=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=N.width-ct&&ot>=0&&ot<=N.height-J){Rt.bindFramebuffer(q.FRAMEBUFFER,Et);const Qt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Qt),q.bufferData(q.PIXEL_PACK_BUFFER,Mt.byteLength,q.STREAM_READ),q.readPixels(Q,ot,ct,J,ue.convert($t),ue.convert(ne),0);const Ce=H!==null?jt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(q.FRAMEBUFFER,Ce);const Ne=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await sE(q,Ne,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Qt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Mt),q.deleteBuffer(Qt),q.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Q=null,ot=0){N.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,N=arguments[1]);const ct=Math.pow(2,-ot),J=Math.floor(N.image.width*ct),Mt=Math.floor(N.image.height*ct),At=Q!==null?Q.x:0,Et=Q!==null?Q.y:0;z.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,At,Et,J,Mt),Rt.unbindTexture()};const ju=q.createFramebuffer(),Dl=q.createFramebuffer();this.copyTextureToTexture=function(N,Q,ot=null,ct=null,J=0,Mt=null){N.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,N=arguments[1],Q=arguments[2],Mt=arguments[3]||0,ot=null),Mt===null&&(J!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=J,J=0):Mt=0);let At,Et,Dt,$t,ne,Qt,Ce,Ne,Ye;const ke=N.isCompressedTexture?N.mipmaps[Mt]:N.image;if(ot!==null)At=ot.max.x-ot.min.x,Et=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,$t=ot.min.x,ne=ot.min.y,Qt=ot.isBox3?ot.min.z:0;else{const mn=Math.pow(2,-J);At=Math.floor(ke.width*mn),Et=Math.floor(ke.height*mn),N.isDataArrayTexture?Dt=ke.depth:N.isData3DTexture?Dt=Math.floor(ke.depth*mn):Dt=1,$t=0,ne=0,Qt=0}ct!==null?(Ce=ct.x,Ne=ct.y,Ye=ct.z):(Ce=0,Ne=0,Ye=0);const _e=ue.convert(Q.format),Wt=ue.convert(Q.type);let $e;Q.isData3DTexture?(z.setTexture3D(Q,0),$e=q.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(z.setTexture2DArray(Q,0),$e=q.TEXTURE_2D_ARRAY):(z.setTexture2D(Q,0),$e=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=q.getParameter(q.UNPACK_ROW_LENGTH),Sn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ke=q.getParameter(q.UNPACK_SKIP_PIXELS),Pn=q.getParameter(q.UNPACK_SKIP_ROWS),wa=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ke.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ke.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,$t),q.pixelStorei(q.UNPACK_SKIP_ROWS,ne),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);const Xe=N.isDataArrayTexture||N.isData3DTexture,ln=Q.isDataArrayTexture||Q.isData3DTexture;if(N.isDepthTexture){const mn=jt.get(N),Cn=jt.get(Q),Rn=jt.get(mn.__renderTarget),Jr=jt.get(Cn.__renderTarget);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let na=0;na<Dt;na++)Xe&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,J,Qt+na),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(Q).__webglTexture,Mt,Ye+na)),q.blitFramebuffer($t,ne,At,Et,Ce,Ne,At,Et,q.DEPTH_BUFFER_BIT,q.NEAREST);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||jt.has(N)){const mn=jt.get(N),Cn=jt.get(Q);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,ju),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Dl);for(let Rn=0;Rn<Dt;Rn++)Xe?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mn.__webglTexture,J,Qt+Rn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mn.__webglTexture,J),ln?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Cn.__webglTexture,Mt,Ye+Rn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Cn.__webglTexture,Mt),J!==0?q.blitFramebuffer($t,ne,At,Et,Ce,Ne,At,Et,q.COLOR_BUFFER_BIT,q.NEAREST):ln?q.copyTexSubImage3D($e,Mt,Ce,Ne,Ye+Rn,$t,ne,At,Et):q.copyTexSubImage2D($e,Mt,Ce,Ne,$t,ne,At,Et);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ln?N.isDataTexture||N.isData3DTexture?q.texSubImage3D($e,Mt,Ce,Ne,Ye,At,Et,Dt,_e,Wt,ke.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D($e,Mt,Ce,Ne,Ye,At,Et,Dt,_e,ke.data):q.texSubImage3D($e,Mt,Ce,Ne,Ye,At,Et,Dt,_e,Wt,ke):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Mt,Ce,Ne,At,Et,_e,Wt,ke.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Mt,Ce,Ne,ke.width,ke.height,_e,ke.data):q.texSubImage2D(q.TEXTURE_2D,Mt,Ce,Ne,At,Et,_e,Wt,ke);q.pixelStorei(q.UNPACK_ROW_LENGTH,Me),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Sn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ke),q.pixelStorei(q.UNPACK_SKIP_ROWS,Pn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,wa),Mt===0&&Q.generateMipmaps&&q.generateMipmap($e),Rt.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,ot=null,ct=null,J=0){return N.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ct=arguments[1]||null,N=arguments[2],Q=arguments[3],J=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Q,ot,ct,J)},this.initRenderTarget=function(N){jt.get(N).__webglFramebuffer===void 0&&z.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?z.setTextureCube(N,0):N.isData3DTexture?z.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?z.setTexture2DArray(N,0):z.setTexture2D(N,0),Rt.unbindTexture()},this.resetState=function(){F=0,P=0,H=null,Rt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}function AR(o,e="#94a3b8"){const i=document.createElement("canvas");i.width=128,i.height=64;const r=i.getContext("2d");r.font="bold 28px JetBrains Mono, monospace",r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(o,64,32);const l=new IE(i),u=new ey({map:l,transparent:!0}),d=new zE(u);return d.scale.set(.55,.28,1),d}const CR=({coords:o,size:e=250})=>{const i=le.useRef(null),r=le.useRef(null),l=le.useRef(null),u=le.useRef(null),d=le.useRef(new nt(0,1,0)),h=le.useRef(new nt(0,1,0));le.useEffect(()=>{const _=i.current;if(!_)return;const m=new LE,y=new bi(40,1,.1,100);y.position.set(2.35,1.55,2.55),y.lookAt(0,0,0);const b=new TR({alpha:!0,antialias:!0});b.setSize(e,e),b.setPixelRatio(Math.min(window.devicePixelRatio,2)),_.innerHTML="",_.appendChild(b.domElement);const M=new Sl;u.current=M,m.add(M);const w=new bl(1,32,24),S=new cr({color:9133302,transparent:!0,opacity:.08});M.add(new Yn(w,S));const x=new cr({color:3718648,wireframe:!0,transparent:!0,opacity:.14});M.add(new Yn(new bl(1.002,16,12),x));const O=new Hu(.992,1.012,64),L=new cr({color:2282478,side:Oi,transparent:!0,opacity:.55}),T=new Yn(O,L);T.rotation.x=Math.PI/2,M.add(T);const G=new Hu(.994,1.006,64),F=new cr({color:9133302,side:Oi,transparent:!0,opacity:.28});M.add(new Yn(G,F));const P=(Xt,ce,D)=>{const W=new ei().setFromPoints([Xt,ce]);M.add(new ay(W,new am({color:D,transparent:!0,opacity:.6})))};P(new nt(0,-1.25,0),new nt(0,1.25,0),2282478),P(new nt(-1.2,0,0),new nt(1.2,0,0),15485081),P(new nt(0,0,-1.2),new nt(0,0,1.2),9133302);const H=(Xt,ce,D)=>{const W=AR(Xt,D);W.position.set(...ce),M.add(W)};H("|0⟩",[0,1.38,0],"#22d3ee"),H("|1⟩",[0,-1.38,0],"#ec4899"),H("|+⟩",[0,0,1.36],"#a78bfa"),H("|−⟩",[0,0,-1.36],"#94a3b8"),H("|+i⟩",[1.34,0,0],"#f472b6"),H("|−i⟩",[-1.34,0,0],"#94a3b8");const U=new qE(new nt(0,1,0),new nt(0,0,0),1,2282478,.22,.12);r.current=U,M.add(U);const E=new bl(.075,16,16),I=new cr({color:6809849}),$=new Yn(E,I);l.current=$,M.add($);let tt=!1,lt=0,ut=0;const X=b.domElement,st=Xt=>{tt=!0,lt=Xt.clientX,ut=Xt.clientY},K=Xt=>{!tt||!u.current||(u.current.rotation.y+=(Xt.clientX-lt)*.012,u.current.rotation.x+=(Xt.clientY-ut)*.012,lt=Xt.clientX,ut=Xt.clientY)},xt=()=>{tt=!1};X.addEventListener("pointerdown",st),window.addEventListener("pointermove",K),window.addEventListener("pointerup",xt);let yt=0;const Ft=()=>{yt=requestAnimationFrame(Ft),!tt&&u.current&&(u.current.rotation.y+=.0022),h.current.lerp(d.current,.16);const Xt=h.current,ce=Xt.length();r.current&&l.current&&(ce<.04?(r.current.setLength(.04,.02,.02),l.current.position.set(0,0,0)):(r.current.setDirection(Xt.clone().normalize()),r.current.setLength(ce,.19,.11),l.current.position.copy(Xt))),b.render(m,y)};return Ft(),()=>{cancelAnimationFrame(yt),X.removeEventListener("pointerdown",st),window.removeEventListener("pointermove",K),window.removeEventListener("pointerup",xt),b.dispose()}},[e]),le.useEffect(()=>{d.current.set(o.y,o.z,o.x)},[o]);const g=Math.sqrt(o.x**2+o.y**2+o.z**2)<.92;return R.jsxs("div",{className:"flex flex-col items-center",children:[R.jsx("div",{ref:i,className:"cursor-grab active:cursor-grabbing rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[#0b0f17]",style:{width:e,height:e},title:"Drag to rotate 3D Bloch sphere"}),R.jsxs("div",{className:"mt-2.5 grid grid-cols-3 gap-2 text-[12px] font-mono w-full text-center",children:[R.jsxs("div",{className:"q-elevated px-2 py-1 text-[var(--text-secondary)]",children:["θ ",R.jsxs("span",{className:"text-[var(--text-primary)]",children:[(o.theta*180/Math.PI).toFixed(0),"°"]})]}),R.jsxs("div",{className:"q-elevated px-2 py-1 text-[var(--text-secondary)]",children:["φ ",R.jsxs("span",{className:"text-[var(--text-primary)]",children:[(o.phi*180/Math.PI).toFixed(0),"°"]})]}),R.jsxs("div",{className:`rounded-[var(--radius-control)] px-2 py-1 border ${g?"bg-pink-500/15 border-pink-500/40 text-pink-300":"bg-emerald-500/15 border-emerald-500/40 text-emerald-300"}`,title:"Purity: 1.0 = pure state on surface; < 1.0 = entangled/mixed inside sphere",children:[g?"Entangled":"Pure"," ",o.purity.toFixed(2)]})]})]})},RR=({sim:o,snapshot:e,selectedBackend:i,onSelectBackend:r,shots:l,onShotsChange:u,noiseEnabled:d,onToggleNoise:h})=>{const[p,g]=le.useState(!1),[_,m]=le.useState(null),y=o.backends.find(E=>E.backend===i)??o.backends[0],b=Object.keys(e.probabilities),M=p?b.filter(E=>(e.probabilities[E]??0)>.001||(y.probabilities[E]??0)>.001):b,w=M.length>0?M:b,S=_&&w.includes(_)?_:w[0],x=200,O=24,L=32,T=42,G=16,F=x-O-L,P=Math.max(48,Math.min(84,460/Math.max(1,w.length))),H=Math.max(420,T+G+w.length*P),U=[0,.25,.5,.75,1];return R.jsxs("div",{className:"space-y-4",children:[R.jsxs("div",{className:"q-card p-4",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-3",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(Tx,{className:"w-4 h-4 text-[var(--accent-cyan)]"}),R.jsx("h3",{className:"q-panel-title",children:"Multi-Simulator Studio"})]}),R.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[13px]",children:[R.jsxs("label",{className:"flex items-center gap-1.5 text-[var(--text-secondary)] q-elevated px-2.5 py-1",children:[R.jsx("span",{children:"Shots:"}),R.jsxs("select",{value:l,onChange:E=>u(Number(E.target.value)),className:"bg-transparent text-[var(--accent-cyan)] font-mono focus:outline-none",children:[R.jsx("option",{value:256,className:"bg-[#111827]",children:"256"}),R.jsx("option",{value:1024,className:"bg-[#111827]",children:"1024"}),R.jsx("option",{value:4096,className:"bg-[#111827]",children:"4096"})]})]}),R.jsx("button",{onClick:h,className:`px-3 py-1 rounded-[var(--radius-control)] border font-medium transition-colors ${d?"bg-amber-500/15 border-amber-500/50 text-[var(--accent-amber)]":"bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-white"}`,children:d?"NISQ Noise: ON":"NISQ Noise: OFF"})]})]}),R.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:o.backends.map(E=>{const I=E.backend===i;return R.jsxs("button",{onClick:()=>r(E.backend),className:`text-left p-3 rounded-[var(--radius-control)] border transition-all ${I?"bg-cyan-500/10 border-[var(--accent-cyan)] shadow-[0_0_16px_rgba(34,211,238,0.14)]":"bg-[#0b0f17] border-[var(--border-subtle)] hover:border-slate-500"}`,children:[R.jsxs("div",{className:"flex items-center justify-between",children:[R.jsx("span",{className:"text-[13px] font-semibold text-[var(--text-primary)]",children:E.framework}),R.jsx(Lu,{className:`w-4 h-4 ${I?"text-[var(--accent-cyan)]":"text-emerald-400/80"}`})]}),R.jsx("div",{className:"text-[12px] text-[var(--text-secondary)] mt-0.5 truncate",children:E.label}),R.jsxs("div",{className:"mt-2 flex items-center justify-between text-[12px] font-mono",children:[R.jsxs("span",{className:"text-emerald-300",children:["Fidelity ",(E.fidelityVsIdeal*100).toFixed(1),"%"]}),R.jsxs("span",{className:"text-[var(--text-secondary)]",children:[E.executionMs,"ms"]})]})]},E.backend)})}),R.jsx("div",{className:"mt-2.5 text-[12px] text-[var(--text-secondary)] font-mono bg-[#0b0f17] px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)]",children:y.bitOrderNote})]}),R.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:[R.jsxs("div",{className:"q-card p-4 flex flex-col",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(sM,{className:"w-4 h-4 text-[var(--accent-cyan)]"}),R.jsx("h4",{className:"q-panel-title",children:"Measurement Probabilities"})]}),R.jsx("div",{className:"flex items-center gap-2",children:R.jsxs("button",{onClick:()=>g(E=>!E),className:`flex items-center gap-1 px-2 py-1 rounded-[var(--radius-control)] text-[11px] font-mono border transition-colors ${p?"bg-cyan-500/15 border-cyan-500/50 text-[var(--accent-cyan)]":"bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]"}`,title:"Hide 0% basis states",children:[R.jsx(NM,{className:"w-3 h-3"}),p?"Non-Zero":"All States"]})})]}),R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2 px-2.5 py-1.5 rounded-[var(--radius-control)] bg-[#0b0f17] border border-[var(--border-subtle)] text-[12px] font-mono",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsxs("span",{className:"flex items-center gap-1.5 text-[var(--accent-cyan)]",children:[R.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[var(--accent-cyan)]"})," Ideal"]}),R.jsxs("span",{className:"flex items-center gap-1.5 text-[var(--accent-violet)]",children:[R.jsx("span",{className:"w-2.5 h-2.5 rounded-sm bg-[var(--accent-violet)]"})," ",y.framework]})]}),S&&R.jsxs("div",{className:"text-[var(--text-primary)]",children:[R.jsxs("span",{className:"text-[var(--accent-cyan)] font-semibold",children:["|",S,"⟩"]}),":"," ",((e.probabilities[S]??0)*100).toFixed(1),"% ideal ·"," ",y.counts[S]??0,"/",l," shots"]})]}),R.jsx("div",{className:"overflow-x-auto bg-[#0b0f17] border border-[var(--border-subtle)] rounded-[var(--radius-control)] p-2",children:R.jsxs("svg",{viewBox:`0 0 ${H} ${x}`,className:"w-full min-w-[380px] h-[210px] select-none",children:[R.jsxs("defs",{children:[R.jsxs("linearGradient",{id:"barCyan",x1:"0",y1:"0",x2:"0",y2:"1",children:[R.jsx("stop",{offset:"0%",stopColor:"#22d3ee"}),R.jsx("stop",{offset:"100%",stopColor:"#0891b2",stopOpacity:"0.75"})]}),R.jsxs("linearGradient",{id:"barViolet",x1:"0",y1:"0",x2:"0",y2:"1",children:[R.jsx("stop",{offset:"0%",stopColor:"#a78bfa"}),R.jsx("stop",{offset:"100%",stopColor:"#7c3aed",stopOpacity:"0.75"})]})]}),U.map(E=>{const I=O+F*(1-E);return R.jsxs("g",{children:[R.jsx("line",{x1:T,y1:I,x2:H-G,y2:I,stroke:"rgba(148, 163, 184, 0.14)",strokeDasharray:E===0?void 0:"4 4"}),R.jsxs("text",{x:T-8,y:I+4,textAnchor:"end",fill:"#94a3b8",fontSize:"11",fontFamily:"JetBrains Mono, monospace",children:[Math.round(E*100),"%"]})]},E)}),w.map((E,I)=>{const $=e.probabilities[E]??0,tt=y.probabilities[E]??0,lt=T+I*P+P/2,ut=Math.min(16,Math.max(9,P*.28)),X=Math.max($>0?3:0,$*F),st=Math.max(tt>0?3:0,tt*F),K=O+F-X,xt=O+F-st,yt=S===E;return R.jsxs("g",{onMouseEnter:()=>m(E),className:"cursor-pointer",children:[R.jsx("rect",{x:lt-P/2+2,y:O,width:P-4,height:F,rx:6,fill:yt?"rgba(34, 211, 238, 0.06)":"transparent"}),R.jsx("rect",{x:lt-ut-1.5,y:K,width:ut,height:X,rx:3,fill:"url(#barCyan)"}),R.jsx("rect",{x:lt+1.5,y:xt,width:ut,height:st,rx:3,fill:"url(#barViolet)"}),($>.01||tt>.01)&&R.jsxs("text",{x:lt,y:Math.min(K,xt)-6,textAnchor:"middle",fill:"#f1f5f9",fontSize:"10.5",fontWeight:"600",fontFamily:"JetBrains Mono, monospace",children:[($*100).toFixed(0),"%"]}),R.jsxs("text",{x:lt,y:x-10,textAnchor:"middle",fill:yt?"#22d3ee":"#cbd5e1",fontSize:"11.5",fontWeight:yt?"700":"500",fontFamily:"JetBrains Mono, monospace",children:["|",E,"⟩"]})]},E)})]})})]}),R.jsxs("div",{className:"q-card p-4 flex flex-col",children:[R.jsxs("div",{className:"flex items-center justify-between mb-3",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(ab,{className:"w-4 h-4 text-[var(--accent-violet)]"}),R.jsx("h4",{className:"q-panel-title",children:"Statevector |ψ⟩ & Phase"})]}),R.jsxs("span",{className:"text-[12px] font-mono text-[var(--text-secondary)]",children:["Depth ",o.circuitDepth," · ",o.gateCount," Gates"]})]}),R.jsx("div",{className:"grid grid-cols-2 gap-2 max-h-[255px] overflow-y-auto pr-1",children:e.statevector.map((E,I)=>{const $=I.toString(2).padStart(e.bloch.length,"0"),tt=E.re*E.re+E.im*E.im,lt=Math.round(Math.atan2(E.im,E.re)*180/Math.PI),ut=tt>1e-4;return R.jsxs("div",{className:`p-2.5 rounded-[var(--radius-control)] border font-mono text-[12px] space-y-1.5 ${ut?"bg-violet-500/10 border-violet-500/40 text-[var(--text-primary)]":"bg-[#0b0f17] border-[var(--border-subtle)] text-slate-500"}`,children:[R.jsxs("div",{className:"flex items-center justify-between",children:[R.jsxs("span",{className:"text-[var(--accent-cyan)] font-semibold",children:["|",$,"⟩"]}),R.jsx("span",{children:db(E)})]}),R.jsxs("div",{className:"flex items-center justify-between text-[11px] text-[var(--text-secondary)]",children:[R.jsxs("span",{children:["P=",(tt*100).toFixed(1),"%"]}),R.jsxs("span",{children:["∠",ut?`${lt}°`:"0°"]})]}),R.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#0b0f17] overflow-hidden",children:R.jsx("div",{className:"h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-pink)] transition-all duration-300",style:{width:`${tt*100}%`}})})]},$)})})]})]})]})};function Sx(o,e){const i=o.qubits,r=[...o.gates].sort((u,d)=>u.step-d.step||u.target-d.target);if(e==="qiskit"){const u=["from qiskit import QuantumCircuit","from qiskit_aer import AerSimulator","",`qc = QuantumCircuit(${i}, ${i})`];for(const d of r){const h=(d.angle??Math.PI/2).toFixed(4);d.gate==="CNOT"&&d.control!==void 0?u.push(`qc.cx(${d.control}, ${d.target})`):d.gate==="CZ"&&d.control!==void 0?u.push(`qc.cz(${d.control}, ${d.target})`):d.gate==="SWAP"&&d.control!==void 0?u.push(`qc.swap(${d.control}, ${d.target})`):d.gate==="RX"||d.gate==="RY"||d.gate==="RZ"?u.push(`qc.${d.gate.toLowerCase()}(${h}, ${d.target})`):d.gate==="M"?u.push(`qc.measure(${d.target}, ${d.target})`):u.push(`qc.${d.gate.toLowerCase()}(${d.target})`)}return u.push("","sim = AerSimulator()","result = sim.run(qc, shots=1024).result()","counts = result.get_counts()"),u.join(`
`)}if(e==="pennylane"){const u=["import pennylane as qml","",`dev = qml.device("default.qubit", wires=${i})`,"","@qml.qnode(dev, shots=1024)","def circuit():"];for(const d of r){const h=(d.angle??Math.PI/2).toFixed(4);d.gate==="CNOT"&&d.control!==void 0?u.push(`    qml.CNOT(wires=[${d.control}, ${d.target}])`):d.gate==="CZ"&&d.control!==void 0?u.push(`    qml.CZ(wires=[${d.control}, ${d.target}])`):d.gate==="SWAP"&&d.control!==void 0?u.push(`    qml.SWAP(wires=[${d.control}, ${d.target}])`):d.gate==="RX"||d.gate==="RY"||d.gate==="RZ"?u.push(`    qml.${d.gate}(${h}, wires=${d.target})`):d.gate==="H"?u.push(`    qml.Hadamard(wires=${d.target})`):d.gate==="X"||d.gate==="Y"||d.gate==="Z"?u.push(`    qml.Pauli${d.gate}(wires=${d.target})`):(d.gate==="S"||d.gate==="T")&&u.push(`    qml.${d.gate}(wires=${d.target})`)}return r.every(d=>d.gate==="M")&&u.push("    pass"),u.push(`    return qml.counts(wires=range(${i}))`),u.join(`
`)}if(e==="cirq"){const u=["import cirq","",`q = cirq.LineQubit.range(${i})`,"circuit = cirq.Circuit("];for(const d of r){const h=(d.angle??Math.PI/2).toFixed(4);d.gate==="CNOT"&&d.control!==void 0?u.push(`    cirq.CNOT(q[${d.control}], q[${d.target}]),`):d.gate==="CZ"&&d.control!==void 0?u.push(`    cirq.CZ(q[${d.control}], q[${d.target}]),`):d.gate==="SWAP"&&d.control!==void 0?u.push(`    cirq.SWAP(q[${d.control}], q[${d.target}]),`):d.gate==="RX"||d.gate==="RY"||d.gate==="RZ"?u.push(`    cirq.r${d.gate[1].toLowerCase()}(${h}).on(q[${d.target}]),`):d.gate==="M"?u.push(`    cirq.measure(q[${d.target}], key="m${d.target}"),`):u.push(`    cirq.${d.gate}(q[${d.target}]),`)}return u.push(")","","sim = cirq.Simulator()","result = sim.run(circuit, repetitions=1024)"),u.join(`
`)}const l=["OPENQASM 3.0;",'include "stdgates.inc";',`qubit[${i}] q;`,`bit[${i}] c;`,""];for(const u of r){const d=(u.angle??Math.PI/2).toFixed(4);u.gate==="CNOT"&&u.control!==void 0?l.push(`cx q[${u.control}], q[${u.target}];`):u.gate==="CZ"&&u.control!==void 0?l.push(`cz q[${u.control}], q[${u.target}];`):u.gate==="SWAP"&&u.control!==void 0?l.push(`swap q[${u.control}], q[${u.target}];`):u.gate==="RX"||u.gate==="RY"||u.gate==="RZ"?l.push(`${u.gate.toLowerCase()}(${d}) q[${u.target}];`):u.gate==="M"?l.push(`c[${u.target}] = measure q[${u.target}];`):l.push(`${u.gate.toLowerCase()} q[${u.target}];`)}return l.join(`
`)}function wR(o,e,i){const r=[];let l=i.qubits-1;const u=o.split(`
`),d={},h=(..._)=>{const m=Math.max(0,..._.map(y=>d[y]??0));return _.forEach(y=>d[y]=m+1),m},p=(_,m,y,b)=>{if(Number.isNaN(m)||m<0||m>4||y!==void 0&&(Number.isNaN(y)||y<0||y>4))return;l=Math.max(l,m,y??0);const M=y!==void 0?h(y,m):h(m);r.push({id:`g_${r.length}_${Date.now()}`,gate:_,target:m,control:y,angle:b,step:M})};for(const _ of u){const m=_.trim();if(!m||m.startsWith("#")||m.startsWith("//"))continue;const y=m.match(/QuantumCircuit\((\d+)/);y&&(l=Math.max(l,Math.min(4,parseInt(y[1],10)-1)));const b=m.match(/qubit\[(\d+)\]/);if(b&&(l=Math.max(l,Math.min(4,parseInt(b[1],10)-1))),e==="qiskit"){let M;(M=m.match(/qc\.cx\((\d+)\s*,\s*(\d+)\)/))?p("CNOT",+M[2],+M[1]):(M=m.match(/qc\.cz\((\d+)\s*,\s*(\d+)\)/))?p("CZ",+M[2],+M[1]):(M=m.match(/qc\.swap\((\d+)\s*,\s*(\d+)\)/))?p("SWAP",+M[2],+M[1]):(M=m.match(/qc\.(rx|ry|rz)\(([^,]+),\s*(\d+)\)/))?p(M[1].toUpperCase(),+M[3],void 0,parseFloat(M[2])||Math.PI/2):(M=m.match(/qc\.measure\((\d+)\s*,\s*(\d+)\)/))?p("M",+M[1]):(M=m.match(/qc\.(h|x|y|z|s|t)\((\d+)\)/))&&p(M[1].toUpperCase(),+M[2])}else if(e==="pennylane"){let M;(M=m.match(/qml\.CNOT\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))?p("CNOT",+M[2],+M[1]):(M=m.match(/qml\.CZ\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))?p("CZ",+M[2],+M[1]):(M=m.match(/qml\.SWAP\(wires=\[(\d+)\s*,\s*(\d+)\]\)/))?p("SWAP",+M[2],+M[1]):(M=m.match(/qml\.(RX|RY|RZ)\(([^,]+),\s*wires=(\d+)\)/))?p(M[1],+M[3],void 0,parseFloat(M[2])||Math.PI/2):(M=m.match(/qml\.Hadamard\(wires=(\d+)\)/))?p("H",+M[1]):((M=m.match(/qml\.Pauli(X|Y|Z)\(wires=(\d+)\)/))||(M=m.match(/qml\.(S|T)\(wires=(\d+)\)/)))&&p(M[1],+M[2])}else if(e==="cirq"){let M;(M=m.match(/cirq\.CNOT\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))?p("CNOT",+M[2],+M[1]):(M=m.match(/cirq\.CZ\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))?p("CZ",+M[2],+M[1]):(M=m.match(/cirq\.SWAP\(q\[(\d+)\]\s*,\s*q\[(\d+)\]\)/))?p("SWAP",+M[2],+M[1]):(M=m.match(/cirq\.(rx|ry|rz)\(([^)]+)\)\.on\(q\[(\d+)\]\)/))?p(M[1].toUpperCase(),+M[3],void 0,parseFloat(M[2])||Math.PI/2):(M=m.match(/cirq\.measure\(q\[(\d+)\]/))?p("M",+M[1]):(M=m.match(/cirq\.(H|X|Y|Z|S|T)\(q\[(\d+)\]\)/))&&p(M[1],+M[2])}else{let M;(M=m.match(/^cx\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))?p("CNOT",+M[2],+M[1]):(M=m.match(/^cz\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))?p("CZ",+M[2],+M[1]):(M=m.match(/^swap\s+q\[(\d+)\]\s*,\s*q\[(\d+)\]/))?p("SWAP",+M[2],+M[1]):(M=m.match(/^(rx|ry|rz)\(([^)]+)\)\s+q\[(\d+)\]/))?p(M[1].toUpperCase(),+M[3],void 0,parseFloat(M[2])||Math.PI/2):(M=m.match(/measure\s+q\[(\d+)\]/))?p("M",+M[1]):(M=m.match(/^(h|x|y|z|s|t)\s+q\[(\d+)\]/))&&p(M[1].toUpperCase(),+M[2])}}const g=r.reduce((_,m)=>Math.max(_,m.step),5);return{name:i.name,qubits:Math.max(2,Math.min(5,l+1)),steps:Math.max(8,g+2),gates:r}}const NR=[{id:"qiskit",label:"Qiskit"},{id:"pennylane",label:"PennyLane"},{id:"cirq",label:"Cirq"},{id:"openqasm",label:"OpenQASM 3.0"}],DR=({circuit:o,onCircuitChange:e})=>{const[i,r]=le.useState("qiskit"),[l,u]=le.useState(()=>Sx(o,"qiskit")),[d,h]=le.useState(!1),[p,g]=le.useState(!1);le.useEffect(()=>{d||u(Sx(o,i))},[o,i,d]);const _=y=>{u(y),h(!0);const b=wR(y,i,o);e(b)},m=()=>{navigator.clipboard.writeText(l),g(!0),setTimeout(()=>g(!1),1500)};return R.jsxs("div",{className:"rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-4 flex flex-col h-full",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(TM,{className:"w-4 h-4 text-cyan-400"}),R.jsx("h3",{className:"text-xs font-semibold uppercase tracking-wide text-slate-100",children:"Bi-Directional Multi-SDK Sync"})]}),R.jsx("div",{className:"flex items-center gap-1.5",children:NR.map(y=>R.jsx("button",{onClick:()=>{h(!1),r(y.id)},className:`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${i===y.id?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/50":"bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"}`,children:y.label},y.id))})]}),R.jsx("textarea",{value:l,onChange:y=>_(y.target.value),onBlur:()=>h(!1),spellCheck:!1,className:"w-full flex-1 min-h-[210px] rounded-xl bg-[#050811] border border-slate-800 p-3 font-mono text-xs text-cyan-100 leading-relaxed focus:outline-none focus:border-cyan-500/60 resize-none"}),R.jsxs("div",{className:"mt-2.5 flex items-center justify-between text-[11px] text-slate-400",children:[R.jsxs("span",{className:"flex items-center gap-1.5",children:[R.jsx(FM,{className:"w-3 h-3 text-emerald-400"}),"Live 2-way sync: edit code or drag gates"]}),R.jsxs("button",{onClick:m,className:"flex items-center gap-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300",children:[p?R.jsx(_M,{className:"w-3 h-3 text-emerald-400"}):R.jsx(CM,{className:"w-3 h-3"}),p?"Copied":"Copy"]})]})]})};function fy(o,e){const i=[],r=[...o.gates].sort((u,d)=>u.step-d.step);if(r.length===0)return i.push({severity:"info",title:"Empty Circuit",detail:"Add gates from the palette (e.g., H on q0, then CNOT q0→q1) or ask the AI Tutor to generate one."}),i;r.some(u=>u.gate==="M")||i.push({severity:"warning",title:"Missing Measurement Gate (M)",detail:"Real quantum hardware requires Measurement (M) gates to collapse qubits into classical bits."});for(const u of r)u.gate==="CNOT"&&u.control!==void 0&&(r.filter(p=>p.step<u.step&&p.target===u.control).some(p=>["H","X","Y","RX","RY"].includes(p.gate))||i.push({severity:"warning",title:`CNOT on q${u.control}→q${u.target} has control in |0⟩`,detail:`Your control qubit q${u.control} is still |0⟩, so CNOT does nothing! Add an H gate on q${u.control} before CNOT to create entanglement.`}));for(let u=0;u<o.qubits;u++){const d=r.filter(h=>h.target===u&&h.control===void 0&&h.gate!=="M");for(let h=0;h<d.length-1;h++)if(d[h].gate===d[h+1].gate&&["H","X","Y","Z"].includes(d[h].gate)){i.push({severity:"info",title:`Optimization Hint: Redundant ${d[h].gate}–${d[h].gate} on q${u}`,detail:`Two consecutive ${d[h].gate} gates cancel out (${d[h].gate}² = I). Removing both reduces circuit depth!`});break}}return e.entangledPairs.length>0&&i.every(u=>u.severity!=="warning")&&i.push({severity:"success",title:"Entanglement Verified",detail:`Qubits ${e.entangledPairs.map(([u,d])=>`(q${u}, q${d})`).join(", ")} are coupled. Check the Bloch sphere purity (< 1.0 indicates entanglement).`}),i}function UR(o){const e=o.toLowerCase();return e.includes("bell")||e.includes("entangl")?{circuit:{name:"AI: Bell State |Φ+⟩",qubits:2,steps:8,gates:[{id:"ai1",gate:"H",target:0,step:0},{id:"ai2",gate:"CNOT",control:0,target:1,step:1},{id:"ai3",gate:"M",target:0,step:2},{id:"ai4",gate:"M",target:1,step:2}]},reply:"Generated a **Bell State |Φ+⟩** circuit: `H` puts `q0` into superposition `(|0⟩+|1⟩)/√2`, and `CNOT(q0→q1)` entangles them into `(|00⟩+|11⟩)/√2`. Expect ~50% `00` and ~50% `11`."}:e.includes("grover")||e.includes("search")?{circuit:{name:"AI: Grover's Search (|11⟩)",qubits:2,steps:9,gates:[{id:"ag1",gate:"H",target:0,step:0},{id:"ag2",gate:"H",target:1,step:0},{id:"ag3",gate:"CZ",control:0,target:1,step:1},{id:"ag4",gate:"H",target:0,step:2},{id:"ag5",gate:"H",target:1,step:2},{id:"ag6",gate:"X",target:0,step:3},{id:"ag7",gate:"X",target:1,step:3},{id:"ag8",gate:"CZ",control:0,target:1,step:4},{id:"ag9",gate:"X",target:0,step:5},{id:"ag10",gate:"X",target:1,step:5},{id:"ag11",gate:"H",target:0,step:6},{id:"ag12",gate:"H",target:1,step:6},{id:"ag13",gate:"M",target:0,step:7},{id:"ag14",gate:"M",target:1,step:7}]},reply:"Generated **Grover's Search** for marked state `|11⟩`: Step 1 creates uniform superposition, Step 2 (`CZ`) flips the phase of `|11⟩`, and Steps 3–7 apply the **Diffuser** (inversion about the mean), amplifying `|11⟩` to **100%**."}:e.includes("ghz")?{circuit:{name:"AI: 3-Qubit GHZ State",qubits:3,steps:8,gates:[{id:"agz1",gate:"H",target:0,step:0},{id:"agz2",gate:"CNOT",control:0,target:1,step:1},{id:"agz3",gate:"CNOT",control:1,target:2,step:2},{id:"agz4",gate:"M",target:0,step:3},{id:"agz5",gate:"M",target:1,step:3},{id:"agz6",gate:"M",target:2,step:3}]},reply:"Generated a **3-Qubit GHZ State** `(|000⟩+|111⟩)/√2`. All three qubits will always collapse to the same bit (`000` or `111`, 50% each)."}:e.includes("superposition")||e.includes("random")||e.includes("qrng")?{circuit:{name:"AI: Superposition / QRNG",qubits:2,steps:8,gates:[{id:"as1",gate:"H",target:0,step:0},{id:"as2",gate:"H",target:1,step:0},{id:"as3",gate:"M",target:0,step:1},{id:"as4",gate:"M",target:1,step:1}]},reply:"Generated a **2-Qubit Superposition** circuit using Hadamard gates on `q0` and `q1`. All 4 basis states (`00, 01, 10, 11`) have equal **25%** probability."}:null}function LR(o,e,i){const r=o.toLowerCase(),l=Object.entries(i.idealProbabilities).filter(([,u])=>u>.01).sort((u,d)=>d[1]-u[1]).slice(0,4).map(([u,d])=>`\`|${u}⟩\` (${(d*100).toFixed(1)}%)`).join(", ");if(r.includes("explain")||r.includes("what does")||r.includes("why")||r.includes("result")){const u=fy(e,i),d=u.length>0?`

**Circuit Diagnostics:**
${u.map(h=>`- **${h.title}**: ${h.detail}`).join(`
`)}`:"";return`Your current circuit (**${e.name}**, ${e.qubits} qubits, depth ${i.circuitDepth}) produces:
- **Top Outcomes**: ${l||"100% |00⟩"}
- **Gate Sequence**: ${e.gates.length===0?"Empty":[...e.gates].sort((h,p)=>h.step-p.step).map(h=>h.control!==void 0?`${h.gate}(q${h.control}→q${h.target})`:`${h.gate}(q${h.target})`).join(" → ")}${d}`}return r.includes("superposition")?"Superposition means a qubit exists in a linear combination `|ψ⟩ = α|0⟩ + β|1⟩` before measurement (like a spinning coin). Applying a Hadamard (`H`) gate to `|0⟩` creates a 50/50 superposition.":r.includes("entangle")||r.includes("cnot")?"Entanglement links two qubits so their measurement outcomes are correlated regardless of distance. In a circuit, apply `H` to the control qubit and then `CNOT` to the target qubit.":r.includes("grover")?"Grover's algorithm searches an unsorted database of N items in `O(√N)` steps instead of `O(N)`. It repeats two steps: an **Oracle** (flips the sign of the target state) and a **Diffuser** (amplifies the marked state's probability).":r.includes("bloch")?"The Bloch sphere maps a single qubit state to a 3D unit sphere: North Pole is `|0⟩`, South Pole is `|1⟩`, and the equator holds equal superpositions like `|+⟩` and `|−⟩`. When qubits are entangled, individual Bloch vectors shrink inside the sphere (purity < 1).":`I'm inspecting your live **${e.name}** circuit (${e.qubits} qubits, ${i.gateCount} gates). Current simulated outcomes: ${l}. Ask me to **"explain this circuit"**, **"debug mistakes"**, or **"create a Bell state / Grover search"**!`}const OR=["Explain this circuit","Create a Bell state","Build Grover's search","Create a 3-qubit GHZ state"],zR=({circuit:o,sim:e,onApplyCircuit:i})=>{const[r,l]=le.useState(""),[u,d]=le.useState([{role:"assistant",text:"Hi! I am your **Context-Aware Quantum Tutor**. I inspect your live circuit and simulator results in real time. Ask me to explain your circuit, debug mistakes, or generate an algorithm!"}]),h=le.useMemo(()=>fy(o,e),[o,e]),p=g=>{const _=(g??r).trim();if(!_)return;l("");const m=UR(_);let y="";m?(i(m.circuit),y=m.reply):y=LR(_,o,e),d(b=>[...b,{role:"user",text:_},{role:"assistant",text:y}])};return R.jsxs("div",{className:"rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-4 flex flex-col h-full",children:[R.jsx("div",{className:"flex items-center justify-between mb-3",children:R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("div",{className:"p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30",children:R.jsx(mM,{className:"w-4 h-4 text-cyan-400"})}),R.jsxs("div",{children:[R.jsx("h3",{className:"text-xs font-semibold uppercase tracking-wide text-slate-100",children:"AI Quantum Tutor & Debugger"}),R.jsx("p",{className:"text-[11px] text-slate-400",children:"Grounded in live simulator state"})]})]})}),R.jsx("div",{className:"space-y-1.5 mb-3",children:h.map((g,_)=>R.jsxs("div",{className:`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${g.severity==="warning"?"bg-amber-950/30 border-amber-700/50 text-amber-200":g.severity==="success"?"bg-emerald-950/30 border-emerald-700/50 text-emerald-200":"bg-sky-950/30 border-sky-800/50 text-sky-200"}`,children:[g.severity==="warning"?R.jsx(QM,{className:"w-4 h-4 shrink-0 mt-0.5 text-amber-400"}):g.severity==="success"?R.jsx(Lu,{className:"w-4 h-4 shrink-0 mt-0.5 text-emerald-400"}):R.jsx(Ax,{className:"w-4 h-4 shrink-0 mt-0.5 text-sky-400"}),R.jsxs("div",{children:[R.jsx("div",{className:"font-semibold",children:g.title}),R.jsx("div",{className:"text-[11px] opacity-90 mt-0.5",children:g.detail})]})]},_))}),R.jsx("div",{className:"flex-1 min-h-[180px] max-h-[260px] overflow-y-auto space-y-2.5 pr-1 mb-3",children:u.map((g,_)=>R.jsx("div",{className:`p-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${g.role==="user"?"bg-cyan-600/20 border border-cyan-500/40 text-cyan-50 ml-6":"bg-slate-900/90 border border-slate-800 text-slate-200 mr-4"}`,children:g.text},_))}),R.jsx("div",{className:"flex flex-wrap gap-1.5 mb-2.5",children:OR.map(g=>R.jsxs("button",{onClick:()=>p(g),className:"flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-200 transition-colors",children:[R.jsx(nb,{className:"w-3 h-3 text-cyan-400"}),g]},g))}),R.jsxs("form",{onSubmit:g=>{g.preventDefault(),p()},className:"flex items-center gap-2",children:[R.jsx("input",{type:"text",value:r,onChange:g=>l(g.target.value),placeholder:"Ask about your circuit or say 'Create Bell state'...",className:"flex-1 bg-[#050811] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60"}),R.jsx("button",{type:"submit",className:"p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-colors",title:"Send",children:R.jsx(GM,{className:"w-4 h-4"})})]})]})},PR=({currentCircuit:o,onLoadPresetInStudio:e,onStartChallengeInStudio:i,xp:r,completedIds:l,onCompleteChallenge:u})=>{const[d,h]=le.useState(Jc[0].id),[p,g]=le.useState(null),[_,m]=le.useState({}),[y,b]=le.useState({}),M=Jc.find(S=>S.id===d)??Jc[0],w=S=>{const x=hb(o,S.targetProbabilities);b(O=>({...O,[S.id]:x})),x.passed&&!l.includes(S.id)&&u(S.id,S.xp)};return R.jsxs("div",{className:"space-y-6",children:[R.jsxs("div",{className:"rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-4",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(bx,{className:"w-5 h-5 text-cyan-400"}),R.jsx("h2",{className:"text-base font-semibold text-slate-100",children:"Interactive Quantum Curriculum"})]}),R.jsxs("span",{className:"text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-700/50 px-3 py-1 rounded-full",children:["Earned XP: ",r]})]}),R.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-5",children:[R.jsx("div",{className:"space-y-2",children:Jc.map(S=>R.jsxs("button",{onClick:()=>{h(S.id),g(null)},className:`w-full text-left p-3 rounded-xl border transition-all ${S.id===d?"bg-cyan-950/40 border-cyan-500/60 text-cyan-100":"bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700"}`,children:[R.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold",children:[R.jsx("span",{children:S.title}),R.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400",children:S.level})]}),R.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:S.duration})]},S.id))}),R.jsxs("div",{className:"lg:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-4",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[R.jsx("h3",{className:"text-lg font-semibold text-white",children:M.title}),R.jsxs("button",{onClick:()=>e(M.presetId),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-colors",children:["Load Example in Studio",R.jsx(lM,{className:"w-3.5 h-3.5"})]})]}),R.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[R.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800",children:[R.jsx("div",{className:"text-xs font-semibold text-cyan-300 uppercase mb-1",children:"Beginner Intuition"}),R.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:M.analogy})]}),R.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-900/80 border border-slate-800",children:[R.jsx("div",{className:"text-xs font-semibold text-violet-300 uppercase mb-1",children:"Mathematical Form"}),R.jsx("p",{className:"text-xs font-mono text-slate-300 leading-relaxed",children:M.math})]})]}),R.jsxs("div",{className:"p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-xs text-emerald-200",children:[R.jsx("strong",{children:"Key Takeaway:"})," ",M.keyTakeaway]}),R.jsxs("div",{className:"pt-2 border-t border-slate-800/80",children:[R.jsxs("div",{className:"text-xs font-semibold text-slate-200 mb-2",children:["Quick Check: ",M.quiz.question]}),R.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:M.quiz.options.map((S,x)=>{const O=p===x,L=x===M.quiz.correctIndex;return R.jsx("button",{onClick:()=>g(x),className:`text-left px-3 py-2 rounded-lg border text-xs transition-colors ${p===null?"bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-300":L?"bg-emerald-950/50 border-emerald-500/70 text-emerald-200":O?"bg-rose-950/50 border-rose-500/70 text-rose-200":"bg-slate-900/50 border-slate-800/60 text-slate-500"}`,children:S},x)})}),p!==null&&R.jsx("div",{className:"mt-2 text-xs text-cyan-300",children:M.quiz.explanation})]})]})]})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5",children:[R.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[R.jsx(JM,{className:"w-5 h-5 text-amber-400"}),R.jsx("h2",{className:"text-base font-semibold text-slate-100",children:"Predict → Build → Verify Challenges (Auto-Grader)"})]}),R.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:Cx.map(S=>{const x=l.includes(S.id),O=y[S.id],L=_[S.id];return R.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-950/70 p-4 flex flex-col justify-between space-y-3",children:[R.jsxs("div",{className:"space-y-2.5",children:[R.jsxs("div",{className:"flex items-center justify-between",children:[R.jsxs("span",{className:"text-xs font-semibold text-amber-300 font-mono",children:["+",S.xp," XP"]}),x&&R.jsxs("span",{className:"flex items-center gap-1 text-[11px] text-emerald-400 font-medium",children:[R.jsx(Lu,{className:"w-3.5 h-3.5"})," Completed"]})]}),R.jsx("h3",{className:"text-sm font-semibold text-white",children:S.title}),R.jsx("p",{className:"text-xs text-slate-300",children:S.prompt}),R.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5",children:[R.jsxs("div",{className:"text-[11px] font-semibold text-cyan-300 flex items-center gap-1",children:[R.jsx(Qp,{className:"w-3 h-3"})," Step 1: Predict"]}),R.jsx("div",{className:"text-[11px] text-slate-300",children:S.predictionQuestion}),R.jsx("div",{className:"space-y-1",children:S.predictionOptions.map((T,G)=>R.jsx("button",{onClick:()=>m(F=>({...F,[S.id]:G})),className:`w-full text-left px-2 py-1 rounded text-[11px] border ${L===void 0?"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600":G===S.correctPredictionIndex?"bg-emerald-950/40 border-emerald-600/60 text-emerald-200":L===G?"bg-rose-950/40 border-rose-600/60 text-rose-200":"bg-slate-950 border-slate-800/60 text-slate-500"}`,children:T},G))})]})]}),R.jsxs("div",{className:"space-y-2 pt-2",children:[R.jsxs("div",{className:"flex gap-2",children:[R.jsxs("button",{onClick:()=>i(S),className:"flex-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium",children:["Open Blank ",S.qubits,"Q"]}),R.jsx("button",{onClick:()=>w(S),className:"flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold",children:"Verify Circuit"})]}),O&&R.jsxs("div",{className:`text-[11px] p-2 rounded-lg border flex items-start gap-1.5 ${O.passed?"bg-emerald-950/40 border-emerald-700/60 text-emerald-200":"bg-rose-950/40 border-rose-700/60 text-rose-200"}`,children:[O.passed?R.jsx(Lu,{className:"w-3.5 h-3.5 shrink-0 mt-0.5"}):R.jsx(bM,{className:"w-3.5 h-3.5 shrink-0 mt-0.5"}),R.jsx("span",{children:O.message})]})]})]},S.id)})})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5",children:[R.jsx("h2",{className:"text-sm font-semibold uppercase tracking-wide text-slate-200 mb-3",children:"Standard Quantum Algorithm Library"}),R.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",children:Au.map(S=>R.jsxs("button",{onClick:()=>e(S.id),className:"text-left p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyan-500/60 transition-all group",children:[R.jsxs("div",{className:"flex items-center justify-between",children:[R.jsx("span",{className:"text-xs font-semibold text-white group-hover:text-cyan-300",children:S.name}),R.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400",children:S.level})]}),R.jsx("p",{className:"text-[11px] text-slate-400 mt-1.5 line-clamp-2",children:S.summary})]},S.id))})]})]})},BR=[{mistake:"Forgot Hadamard (H) on control qubit before CNOT",module:"Bell State |Φ+⟩",percentage:42,recommendation:"Assign interactive Bloch Sphere H-gate warm-up before CNOT."},{mistake:"Omitted Measurement (M) gates before hardware export",module:"Quantum RNG",percentage:31,recommendation:"Enable auto-lint warning in Circuit Composer."},{mistake:"Applied Diffuser without Phase Oracle in Grover Search",module:"Grover's Search",percentage:27,recommendation:"Walk through Step-by-Step amplitude slider at Step 2."},{mistake:"Misread Qiskit little-endian bitstring order vs Cirq",module:"Multi-Simulator Lab",percentage:19,recommendation:"Compare Qiskit Aer vs Cirq side-by-side in Simulator Studio."}],IR=({xp:o,completedCount:e,totalChallenges:i})=>R.jsxs("div",{className:"space-y-5",children:[R.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[R.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Active Cohort Learners"}),R.jsx(tb,{className:"w-4 h-4 text-cyan-400"})]}),R.jsx("div",{className:"text-2xl font-bold text-white mt-2",children:"128"}),R.jsx("div",{className:"text-[11px] text-emerald-400 mt-1",children:"+14% weekly engagement"})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Your Session XP"}),R.jsx(dM,{className:"w-4 h-4 text-amber-400"})]}),R.jsxs("div",{className:"text-2xl font-bold text-white mt-2",children:[o," XP"]}),R.jsxs("div",{className:"text-[11px] text-cyan-300 mt-1",children:[e,"/",i," Challenges Verified"]})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"Avg Multi-SDK Fidelity"}),R.jsx(Ex,{className:"w-4 h-4 text-emerald-400"})]}),R.jsx("div",{className:"text-2xl font-bold text-white mt-2",children:"98.4%"}),R.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Qiskit Aer ↔ PennyLane ↔ Cirq"})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-4",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[R.jsx("span",{children:"AI Tutor Interventions"}),R.jsx(yM,{className:"w-4 h-4 text-violet-400"})]}),R.jsx("div",{className:"text-2xl font-bold text-white mt-2",children:"342"}),R.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Circuit-level bugs resolved"})]})]}),R.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-5",children:[R.jsx("h3",{className:"text-sm font-semibold uppercase tracking-wide text-slate-100 mb-1",children:"Circuit-Level Misconception Telemetry"}),R.jsx("p",{className:"text-xs text-slate-400 mb-4",children:"Unlike generic LMS dashboards, QubitLab tracks exact gate-level mistakes across the cohort."}),R.jsx("div",{className:"space-y-3",children:BR.map((r,l)=>R.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1.5",children:[R.jsx("span",{className:"text-xs font-semibold text-slate-100",children:r.mistake}),R.jsxs("span",{className:"text-xs font-mono text-amber-300",children:[r.percentage,"% of class"]})]}),R.jsx("div",{className:"h-2 w-full rounded-full bg-slate-900 overflow-hidden mb-2",children:R.jsx("div",{className:"h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full",style:{width:`${r.percentage}%`}})}),R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400",children:[R.jsxs("span",{children:["Module: ",R.jsx("strong",{className:"text-slate-300",children:r.module})]}),R.jsxs("span",{className:"text-cyan-300",children:["AI Action: ",r.recommendation]})]})]},l))})]})]});function FR(){const[o,e]=le.useState("studio"),[i,r]=le.useState(()=>Au[0].circuit),[l,u]=le.useState("qiskit_aer"),[d,h]=le.useState(1024),[p,g]=le.useState(!1),[_,m]=le.useState(99),[y,b]=le.useState(0),[M,w]=le.useState(120),[S,x]=le.useState([]),O=le.useMemo(()=>wx(i,{shots:d,noiseModel:p}),[i,d,p]),L=le.useMemo(()=>{if(_<0)return 0;const E=O.snapshots.findIndex(I=>I.step===_);return E>=0?E:O.snapshots.length-1},[_,O.snapshots]),T=O.snapshots[L]??O.snapshots[O.snapshots.length-1],G=Math.min(y,i.qubits-1),F=T.bloch[G]??T.bloch[0],P=E=>{const I=Au.find($=>$.id===E);I&&(r(I.circuit),m(99),b(0),e("studio"))},H=E=>{r({name:`Challenge: ${E.title}`,qubits:E.qubits,steps:8,gates:[]}),m(99),b(0),e("studio")},U=(E,I)=>{x($=>$.includes(E)?$:[...$,E]),w($=>$+I)};return R.jsxs("div",{className:"min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col",children:[R.jsx("header",{className:"sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[#0b0f17]/90 backdrop-blur-md",children:R.jsxs("div",{className:"max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx("div",{className:"p-2 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-violet)] shadow-[0_0_20px_rgba(139,92,246,0.35)]",children:R.jsx(uM,{className:"w-5 h-5 text-white"})}),R.jsxs("div",{children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("h1",{className:"text-[var(--fs-brand)] font-bold tracking-tight text-white",children:"QubitLab AI"}),R.jsx("span",{className:"text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-cyan)]"})]}),R.jsx("p",{className:"text-[12px] text-[var(--text-secondary)]",children:"Learn → Create → Simulate → Visualize → Understand"})]})]}),R.jsxs("nav",{className:"flex items-center gap-1.5 bg-[var(--bg-surface)] p-1 rounded-xl border border-[var(--border-subtle)]",children:[R.jsxs("button",{onClick:()=>e("studio"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${o==="studio"?"bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold":"text-[var(--text-secondary)] hover:text-white"}`,children:[R.jsx(Tx,{className:"w-4 h-4"}),"Simulator Studio"]}),R.jsxs("button",{onClick:()=>e("learn"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${o==="learn"?"bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold":"text-[var(--text-secondary)] hover:text-white"}`,children:[R.jsx(bx,{className:"w-4 h-4"}),"Learn & Challenges"]}),R.jsxs("button",{onClick:()=>e("analytics"),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] text-[13px] font-medium transition-colors ${o==="analytics"?"bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] text-slate-950 font-semibold":"text-[var(--text-secondary)] hover:text-white"}`,children:[R.jsx(Ex,{className:"w-4 h-4"}),"Instructor Analytics"]})]}),R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx(Qp,{className:"w-4 h-4 text-[var(--accent-cyan)]"}),R.jsxs("select",{value:"",onChange:E=>{E.target.value&&P(E.target.value)},className:"bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-control)] px-3 py-1.5 text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-cyan-400/60",children:[R.jsx("option",{value:"",disabled:!0,children:"Load Algorithm Preset..."}),Au.map(E=>R.jsxs("option",{value:E.id,children:[E.name," (",E.level,")"]},E.id))]})]})]})}),R.jsxs("main",{className:"flex-1 max-w-[1440px] w-full mx-auto p-4",children:[o==="studio"&&R.jsxs("div",{className:"grid grid-cols-1 xl:grid-cols-12 gap-[var(--gap-grid)]",children:[R.jsxs("div",{className:"xl:col-span-8 space-y-[var(--gap-grid)]",children:[R.jsx(mb,{circuit:i,onChange:E=>{r(E),m(99)},activeStep:T.step,maxSteps:Math.max(1,O.circuitDepth),onStepChange:E=>m(E),snapshot:T}),R.jsx(RR,{sim:O,snapshot:T,selectedBackend:l,onSelectBackend:u,shots:d,onShotsChange:h,noiseEnabled:p,onToggleNoise:()=>g(E=>!E)}),R.jsx(DR,{circuit:i,onCircuitChange:r})]}),R.jsxs("div",{className:"xl:col-span-4 space-y-[var(--gap-grid)] flex flex-col",children:[R.jsxs("div",{className:"q-card p-4",children:[R.jsxs("div",{className:"flex items-center justify-between mb-3",children:[R.jsx("h3",{className:"q-panel-title",children:"3D Bloch Sphere (WebGL)"}),R.jsx("div",{className:"flex items-center gap-1",children:Array.from({length:i.qubits}).map((E,I)=>R.jsxs("button",{onClick:()=>b(I),className:`px-2 py-0.5 rounded-[var(--radius-control)] text-[12px] font-mono ${G===I?"bg-[var(--accent-cyan)] text-slate-950 font-bold":"bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"}`,children:["q",I]},I))})]}),R.jsx(CR,{coords:F,size:240})]}),R.jsx("div",{className:"flex-1",children:R.jsx(zR,{circuit:i,sim:O,onApplyCircuit:r})})]})]}),o==="learn"&&R.jsx(PR,{currentCircuit:i,onLoadPresetInStudio:P,onStartChallengeInStudio:H,xp:M,completedIds:S,onCompleteChallenge:U}),o==="analytics"&&R.jsx(IR,{xp:M,completedCount:S.length,totalChallenges:Cx.length})]})]})}eM.createRoot(document.getElementById("root")).render(R.jsx(le.StrictMode,{children:R.jsx(FR,{})}));
