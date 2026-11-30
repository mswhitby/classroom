var Bg=Object.defineProperty;var Ug=(l,u,d)=>u in l?Bg(l,u,{enumerable:!0,configurable:!0,writable:!0,value:d}):l[u]=d;var ln=(l,u,d)=>Ug(l,typeof u!="symbol"?u+"":u,d);(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))f(m);new MutationObserver(m=>{for(const v of m)if(v.type==="childList")for(const k of v.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function d(m){const v={};return m.integrity&&(v.integrity=m.integrity),m.referrerPolicy&&(v.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?v.credentials="include":m.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function f(m){if(m.ep)return;m.ep=!0;const v=d(m);fetch(m.href,v)}})();function bm(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Rp={exports:{}},Vu={},Ip={exports:{}},Lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ef;function qg(){if(ef)return Lt;ef=1;var l=Symbol.for("react.element"),u=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),v=Symbol.for("react.provider"),k=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),C=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),D=Symbol.iterator;function P(M){return M===null||typeof M!="object"?null:(M=D&&M[D]||M["@@iterator"],typeof M=="function"?M:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},U=Object.assign,$={};function Q(M,ee,Ce){this.props=M,this.context=ee,this.refs=$,this.updater=Ce||Y}Q.prototype.isReactComponent={},Q.prototype.setState=function(M,ee){if(typeof M!="object"&&typeof M!="function"&&M!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,M,ee,"setState")},Q.prototype.forceUpdate=function(M){this.updater.enqueueForceUpdate(this,M,"forceUpdate")};function O(){}O.prototype=Q.prototype;function z(M,ee,Ce){this.props=M,this.context=ee,this.refs=$,this.updater=Ce||Y}var W=z.prototype=new O;W.constructor=z,U(W,Q.prototype),W.isPureReactComponent=!0;var B=Array.isArray,q=Object.prototype.hasOwnProperty,J={current:null},te={key:!0,ref:!0,__self:!0,__source:!0};function ve(M,ee,Ce){var Ae,$e={},Ie=null,Oe=null;if(ee!=null)for(Ae in ee.ref!==void 0&&(Oe=ee.ref),ee.key!==void 0&&(Ie=""+ee.key),ee)q.call(ee,Ae)&&!te.hasOwnProperty(Ae)&&($e[Ae]=ee[Ae]);var qe=arguments.length-2;if(qe===1)$e.children=Ce;else if(1<qe){for(var Re=Array(qe),et=0;et<qe;et++)Re[et]=arguments[et+2];$e.children=Re}if(M&&M.defaultProps)for(Ae in qe=M.defaultProps,qe)$e[Ae]===void 0&&($e[Ae]=qe[Ae]);return{$$typeof:l,type:M,key:Ie,ref:Oe,props:$e,_owner:J.current}}function Ee(M,ee){return{$$typeof:l,type:M.type,key:ee,ref:M.ref,props:M.props,_owner:M._owner}}function Se(M){return typeof M=="object"&&M!==null&&M.$$typeof===l}function ie(M){var ee={"=":"=0",":":"=2"};return"$"+M.replace(/[=:]/g,function(Ce){return ee[Ce]})}var De=/\/+/g;function le(M,ee){return typeof M=="object"&&M!==null&&M.key!=null?ie(""+M.key):ee.toString(36)}function be(M,ee,Ce,Ae,$e){var Ie=typeof M;(Ie==="undefined"||Ie==="boolean")&&(M=null);var Oe=!1;if(M===null)Oe=!0;else switch(Ie){case"string":case"number":Oe=!0;break;case"object":switch(M.$$typeof){case l:case u:Oe=!0}}if(Oe)return Oe=M,$e=$e(Oe),M=Ae===""?"."+le(Oe,0):Ae,B($e)?(Ce="",M!=null&&(Ce=M.replace(De,"$&/")+"/"),be($e,ee,Ce,"",function(et){return et})):$e!=null&&(Se($e)&&($e=Ee($e,Ce+(!$e.key||Oe&&Oe.key===$e.key?"":(""+$e.key).replace(De,"$&/")+"/")+M)),ee.push($e)),1;if(Oe=0,Ae=Ae===""?".":Ae+":",B(M))for(var qe=0;qe<M.length;qe++){Ie=M[qe];var Re=Ae+le(Ie,qe);Oe+=be(Ie,ee,Ce,Re,$e)}else if(Re=P(M),typeof Re=="function")for(M=Re.call(M),qe=0;!(Ie=M.next()).done;)Ie=Ie.value,Re=Ae+le(Ie,qe++),Oe+=be(Ie,ee,Ce,Re,$e);else if(Ie==="object")throw ee=String(M),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(M).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return Oe}function A(M,ee,Ce){if(M==null)return M;var Ae=[],$e=0;return be(M,Ae,"","",function(Ie){return ee.call(Ce,Ie,$e++)}),Ae}function Z(M){if(M._status===-1){var ee=M._result;ee=ee(),ee.then(function(Ce){(M._status===0||M._status===-1)&&(M._status=1,M._result=Ce)},function(Ce){(M._status===0||M._status===-1)&&(M._status=2,M._result=Ce)}),M._status===-1&&(M._status=0,M._result=ee)}if(M._status===1)return M._result.default;throw M._result}var X={current:null},T={transition:null},E={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:T,ReactCurrentOwner:J};function H(){throw Error("act(...) is not supported in production builds of React.")}return Lt.Children={map:A,forEach:function(M,ee,Ce){A(M,function(){ee.apply(this,arguments)},Ce)},count:function(M){var ee=0;return A(M,function(){ee++}),ee},toArray:function(M){return A(M,function(ee){return ee})||[]},only:function(M){if(!Se(M))throw Error("React.Children.only expected to receive a single React element child.");return M}},Lt.Component=Q,Lt.Fragment=d,Lt.Profiler=m,Lt.PureComponent=z,Lt.StrictMode=f,Lt.Suspense=w,Lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E,Lt.act=H,Lt.cloneElement=function(M,ee,Ce){if(M==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+M+".");var Ae=U({},M.props),$e=M.key,Ie=M.ref,Oe=M._owner;if(ee!=null){if(ee.ref!==void 0&&(Ie=ee.ref,Oe=J.current),ee.key!==void 0&&($e=""+ee.key),M.type&&M.type.defaultProps)var qe=M.type.defaultProps;for(Re in ee)q.call(ee,Re)&&!te.hasOwnProperty(Re)&&(Ae[Re]=ee[Re]===void 0&&qe!==void 0?qe[Re]:ee[Re])}var Re=arguments.length-2;if(Re===1)Ae.children=Ce;else if(1<Re){qe=Array(Re);for(var et=0;et<Re;et++)qe[et]=arguments[et+2];Ae.children=qe}return{$$typeof:l,type:M.type,key:$e,ref:Ie,props:Ae,_owner:Oe}},Lt.createContext=function(M){return M={$$typeof:k,_currentValue:M,_currentValue2:M,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},M.Provider={$$typeof:v,_context:M},M.Consumer=M},Lt.createElement=ve,Lt.createFactory=function(M){var ee=ve.bind(null,M);return ee.type=M,ee},Lt.createRef=function(){return{current:null}},Lt.forwardRef=function(M){return{$$typeof:_,render:M}},Lt.isValidElement=Se,Lt.lazy=function(M){return{$$typeof:N,_payload:{_status:-1,_result:M},_init:Z}},Lt.memo=function(M,ee){return{$$typeof:C,type:M,compare:ee===void 0?null:ee}},Lt.startTransition=function(M){var ee=T.transition;T.transition={};try{M()}finally{T.transition=ee}},Lt.unstable_act=H,Lt.useCallback=function(M,ee){return X.current.useCallback(M,ee)},Lt.useContext=function(M){return X.current.useContext(M)},Lt.useDebugValue=function(){},Lt.useDeferredValue=function(M){return X.current.useDeferredValue(M)},Lt.useEffect=function(M,ee){return X.current.useEffect(M,ee)},Lt.useId=function(){return X.current.useId()},Lt.useImperativeHandle=function(M,ee,Ce){return X.current.useImperativeHandle(M,ee,Ce)},Lt.useInsertionEffect=function(M,ee){return X.current.useInsertionEffect(M,ee)},Lt.useLayoutEffect=function(M,ee){return X.current.useLayoutEffect(M,ee)},Lt.useMemo=function(M,ee){return X.current.useMemo(M,ee)},Lt.useReducer=function(M,ee,Ce){return X.current.useReducer(M,ee,Ce)},Lt.useRef=function(M){return X.current.useRef(M)},Lt.useState=function(M){return X.current.useState(M)},Lt.useSyncExternalStore=function(M,ee,Ce){return X.current.useSyncExternalStore(M,ee,Ce)},Lt.useTransition=function(){return X.current.useTransition()},Lt.version="18.3.1",Lt}var tf;function ph(){return tf||(tf=1,Ip.exports=qg()),Ip.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nf;function $g(){if(nf)return Vu;nf=1;var l=ph(),u=Symbol.for("react.element"),d=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,m=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,v={key:!0,ref:!0,__self:!0,__source:!0};function k(_,w,C){var N,D={},P=null,Y=null;C!==void 0&&(P=""+C),w.key!==void 0&&(P=""+w.key),w.ref!==void 0&&(Y=w.ref);for(N in w)f.call(w,N)&&!v.hasOwnProperty(N)&&(D[N]=w[N]);if(_&&_.defaultProps)for(N in w=_.defaultProps,w)D[N]===void 0&&(D[N]=w[N]);return{$$typeof:u,type:_,key:P,ref:Y,props:D,_owner:m.current}}return Vu.Fragment=d,Vu.jsx=k,Vu.jsxs=k,Vu}var rf;function Kg(){return rf||(rf=1,Rp.exports=$g()),Rp.exports}var c=Kg(),ge=ph();const Gg=bm(ge);var xd={},Op={exports:{}},ei={},Dp={exports:{}},Mp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sf;function Yg(){return sf||(sf=1,(function(l){function u(T,E){var H=T.length;T.push(E);e:for(;0<H;){var M=H-1>>>1,ee=T[M];if(0<m(ee,E))T[M]=E,T[H]=ee,H=M;else break e}}function d(T){return T.length===0?null:T[0]}function f(T){if(T.length===0)return null;var E=T[0],H=T.pop();if(H!==E){T[0]=H;e:for(var M=0,ee=T.length,Ce=ee>>>1;M<Ce;){var Ae=2*(M+1)-1,$e=T[Ae],Ie=Ae+1,Oe=T[Ie];if(0>m($e,H))Ie<ee&&0>m(Oe,$e)?(T[M]=Oe,T[Ie]=H,M=Ie):(T[M]=$e,T[Ae]=H,M=Ae);else if(Ie<ee&&0>m(Oe,H))T[M]=Oe,T[Ie]=H,M=Ie;else break e}}return E}function m(T,E){var H=T.sortIndex-E.sortIndex;return H!==0?H:T.id-E.id}if(typeof performance=="object"&&typeof performance.now=="function"){var v=performance;l.unstable_now=function(){return v.now()}}else{var k=Date,_=k.now();l.unstable_now=function(){return k.now()-_}}var w=[],C=[],N=1,D=null,P=3,Y=!1,U=!1,$=!1,Q=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function W(T){for(var E=d(C);E!==null;){if(E.callback===null)f(C);else if(E.startTime<=T)f(C),E.sortIndex=E.expirationTime,u(w,E);else break;E=d(C)}}function B(T){if($=!1,W(T),!U)if(d(w)!==null)U=!0,Z(q);else{var E=d(C);E!==null&&X(B,E.startTime-T)}}function q(T,E){U=!1,$&&($=!1,O(ve),ve=-1),Y=!0;var H=P;try{for(W(E),D=d(w);D!==null&&(!(D.expirationTime>E)||T&&!ie());){var M=D.callback;if(typeof M=="function"){D.callback=null,P=D.priorityLevel;var ee=M(D.expirationTime<=E);E=l.unstable_now(),typeof ee=="function"?D.callback=ee:D===d(w)&&f(w),W(E)}else f(w);D=d(w)}if(D!==null)var Ce=!0;else{var Ae=d(C);Ae!==null&&X(B,Ae.startTime-E),Ce=!1}return Ce}finally{D=null,P=H,Y=!1}}var J=!1,te=null,ve=-1,Ee=5,Se=-1;function ie(){return!(l.unstable_now()-Se<Ee)}function De(){if(te!==null){var T=l.unstable_now();Se=T;var E=!0;try{E=te(!0,T)}finally{E?le():(J=!1,te=null)}}else J=!1}var le;if(typeof z=="function")le=function(){z(De)};else if(typeof MessageChannel<"u"){var be=new MessageChannel,A=be.port2;be.port1.onmessage=De,le=function(){A.postMessage(null)}}else le=function(){Q(De,0)};function Z(T){te=T,J||(J=!0,le())}function X(T,E){ve=Q(function(){T(l.unstable_now())},E)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(T){T.callback=null},l.unstable_continueExecution=function(){U||Y||(U=!0,Z(q))},l.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ee=0<T?Math.floor(1e3/T):5},l.unstable_getCurrentPriorityLevel=function(){return P},l.unstable_getFirstCallbackNode=function(){return d(w)},l.unstable_next=function(T){switch(P){case 1:case 2:case 3:var E=3;break;default:E=P}var H=P;P=E;try{return T()}finally{P=H}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(T,E){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var H=P;P=T;try{return E()}finally{P=H}},l.unstable_scheduleCallback=function(T,E,H){var M=l.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?M+H:M):H=M,T){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=H+ee,T={id:N++,callback:E,priorityLevel:T,startTime:H,expirationTime:ee,sortIndex:-1},H>M?(T.sortIndex=H,u(C,T),d(w)===null&&T===d(C)&&($?(O(ve),ve=-1):$=!0,X(B,H-M))):(T.sortIndex=ee,u(w,T),U||Y||(U=!0,Z(q))),T},l.unstable_shouldYield=ie,l.unstable_wrapCallback=function(T){var E=P;return function(){var H=P;P=E;try{return T.apply(this,arguments)}finally{P=H}}}})(Mp)),Mp}var af;function Vg(){return af||(af=1,Dp.exports=Yg()),Dp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var of;function Jg(){if(of)return ei;of=1;var l=ph(),u=Vg();function d(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,m={};function v(t,r){k(t,r),k(t+"Capture",r)}function k(t,r){for(m[t]=r,t=0;t<r.length;t++)f.add(r[t])}var _=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,C=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},D={};function P(t){return w.call(D,t)?!0:w.call(N,t)?!1:C.test(t)?D[t]=!0:(N[t]=!0,!1)}function Y(t,r,o,p){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return p?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function U(t,r,o,p){if(r===null||typeof r>"u"||Y(t,r,o,p))return!0;if(p)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function $(t,r,o,p,g,x,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=p,this.attributeNamespace=g,this.mustUseProperty=o,this.propertyName=t,this.type=r,this.sanitizeURL=x,this.removeEmptyString=R}var Q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Q[t]=new $(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];Q[r]=new $(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){Q[t]=new $(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Q[t]=new $(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Q[t]=new $(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){Q[t]=new $(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){Q[t]=new $(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){Q[t]=new $(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){Q[t]=new $(t,5,!1,t.toLowerCase(),null,!1,!1)});var O=/[\-:]([a-z])/g;function z(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(O,z);Q[r]=new $(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(O,z);Q[r]=new $(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(O,z);Q[r]=new $(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){Q[t]=new $(t,1,!1,t.toLowerCase(),null,!1,!1)}),Q.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){Q[t]=new $(t,1,!1,t.toLowerCase(),null,!0,!0)});function W(t,r,o,p){var g=Q.hasOwnProperty(r)?Q[r]:null;(g!==null?g.type!==0:p||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(U(r,o,g,p)&&(o=null),p||g===null?P(r)&&(o===null?t.removeAttribute(r):t.setAttribute(r,""+o)):g.mustUseProperty?t[g.propertyName]=o===null?g.type===3?!1:"":o:(r=g.attributeName,p=g.attributeNamespace,o===null?t.removeAttribute(r):(g=g.type,o=g===3||g===4&&o===!0?"":""+o,p?t.setAttributeNS(p,r,o):t.setAttribute(r,o))))}var B=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),J=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),ve=Symbol.for("react.strict_mode"),Ee=Symbol.for("react.profiler"),Se=Symbol.for("react.provider"),ie=Symbol.for("react.context"),De=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),be=Symbol.for("react.suspense_list"),A=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),T=Symbol.iterator;function E(t){return t===null||typeof t!="object"?null:(t=T&&t[T]||t["@@iterator"],typeof t=="function"?t:null)}var H=Object.assign,M;function ee(t){if(M===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);M=r&&r[1]||""}return`
`+M+t}var Ce=!1;function Ae(t,r){if(!t||Ce)return"";Ce=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(me){var p=me}Reflect.construct(t,[],r)}else{try{r.call()}catch(me){p=me}t.call(r.prototype)}else{try{throw Error()}catch(me){p=me}t()}}catch(me){if(me&&p&&typeof me.stack=="string"){for(var g=me.stack.split(`
`),x=p.stack.split(`
`),R=g.length-1,V=x.length-1;1<=R&&0<=V&&g[R]!==x[V];)V--;for(;1<=R&&0<=V;R--,V--)if(g[R]!==x[V]){if(R!==1||V!==1)do if(R--,V--,0>V||g[R]!==x[V]){var ne=`
`+g[R].replace(" at new "," at ");return t.displayName&&ne.includes("<anonymous>")&&(ne=ne.replace("<anonymous>",t.displayName)),ne}while(1<=R&&0<=V);break}}}finally{Ce=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?ee(t):""}function $e(t){switch(t.tag){case 5:return ee(t.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return t=Ae(t.type,!1),t;case 11:return t=Ae(t.type.render,!1),t;case 1:return t=Ae(t.type,!0),t;default:return""}}function Ie(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case te:return"Fragment";case J:return"Portal";case Ee:return"Profiler";case ve:return"StrictMode";case le:return"Suspense";case be:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ie:return(t.displayName||"Context")+".Consumer";case Se:return(t._context.displayName||"Context")+".Provider";case De:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case A:return r=t.displayName||null,r!==null?r:Ie(t.type)||"Memo";case Z:r=t._payload,t=t._init;try{return Ie(t(r))}catch{}}return null}function Oe(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ie(r);case 8:return r===ve?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function qe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Re(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function et(t){var r=Re(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),p=""+t[r];if(!t.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var g=o.get,x=o.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return g.call(this)},set:function(R){p=""+R,x.call(this,R)}}),Object.defineProperty(t,r,{enumerable:o.enumerable}),{getValue:function(){return p},setValue:function(R){p=""+R},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Ge(t){t._valueTracker||(t._valueTracker=et(t))}function Wt(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var o=r.getValue(),p="";return t&&(p=Re(t)?t.checked?"true":"false":t.value),t=p,t!==o?(r.setValue(t),!0):!1}function Yt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ut(t,r){var o=r.checked;return H({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Tt(t,r){var o=r.defaultValue==null?"":r.defaultValue,p=r.checked!=null?r.checked:r.defaultChecked;o=qe(r.value!=null?r.value:o),t._wrapperState={initialChecked:p,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function tt(t,r){r=r.checked,r!=null&&W(t,"checked",r,!1)}function nt(t,r){tt(t,r);var o=qe(r.value),p=r.type;if(o!=null)p==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(p==="submit"||p==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?ct(t,r.type,o):r.hasOwnProperty("defaultValue")&&ct(t,r.type,qe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function ot(t,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var p=r.type;if(!(p!=="submit"&&p!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,o||r===t.value||(t.value=r),t.defaultValue=r}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function ct(t,r,o){(r!=="number"||Yt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Xe=Array.isArray;function rt(t,r,o,p){if(t=t.options,r){r={};for(var g=0;g<o.length;g++)r["$"+o[g]]=!0;for(o=0;o<t.length;o++)g=r.hasOwnProperty("$"+t[o].value),t[o].selected!==g&&(t[o].selected=g),g&&p&&(t[o].defaultSelected=!0)}else{for(o=""+qe(o),r=null,g=0;g<t.length;g++){if(t[g].value===o){t[g].selected=!0,p&&(t[g].defaultSelected=!0);return}r!==null||t[g].disabled||(r=t[g])}r!==null&&(r.selected=!0)}}function ue(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(d(91));return H({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function we(t,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(d(92));if(Xe(o)){if(1<o.length)throw Error(d(93));o=o[0]}r=o}r==null&&(r=""),o=r}t._wrapperState={initialValue:qe(o)}}function fe(t,r){var o=qe(r.value),p=qe(r.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),r.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),p!=null&&(t.defaultValue=""+p)}function kt(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function Ke(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dt(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?Ke(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ze,_t=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,p,g){MSApp.execUnsafeLocalFunction(function(){return t(r,o,p,g)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(Ze=Ze||document.createElement("div"),Ze.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ze.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function yt(t,r){if(r){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=r;return}}t.textContent=r}var Kt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nn=["Webkit","ms","Moz","O"];Object.keys(Kt).forEach(function(t){Nn.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),Kt[r]=Kt[t]})});function Zn(t,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||Kt.hasOwnProperty(t)&&Kt[t]?(""+r).trim():r+"px"}function Lr(t,r){t=t.style;for(var o in r)if(r.hasOwnProperty(o)){var p=o.indexOf("--")===0,g=Zn(o,r[o],p);o==="float"&&(o="cssFloat"),p?t.setProperty(o,g):t[o]=g}}var Ar=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yi(t,r){if(r){if(Ar[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(d(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(d(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(d(61))}if(r.style!=null&&typeof r.style!="object")throw Error(d(62))}}function wt(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rr=null;function st(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var dr=null,nn=null,zt=null;function Vt(t){if(t=fn(t)){if(typeof dr!="function")throw Error(d(280));var r=t.stateNode;r&&(r=bn(r),dr(t.stateNode,t.type,r))}}function er(t){nn?zt?zt.push(t):zt=[t]:nn=t}function In(){if(nn){var t=nn,r=zt;if(zt=nn=null,Vt(t),r)for(t=0;t<r.length;t++)Vt(r[t])}}function vn(t,r){return t(r)}function Qt(){}var pr=!1;function un(t,r,o){if(pr)return t(r,o);pr=!0;try{return vn(t,r,o)}finally{pr=!1,(nn!==null||zt!==null)&&(Qt(),In())}}function hr(t,r){var o=t.stateNode;if(o===null)return null;var p=bn(o);if(p===null)return null;o=p[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(p=!p.disabled)||(t=t.type,p=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!p;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(d(231,r,typeof o));return o}var vi=!1;if(_)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){vi=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{vi=!1}function wa(t,r,o,p,g,x,R,V,ne){var me=Array.prototype.slice.call(arguments,3);try{r.apply(o,me)}catch(Le){this.onError(Le)}}var Ir=!1,$r=null,Or=!1,Sn=null,On={onError:function(t){Ir=!0,$r=t}};function Kr(t,r,o,p,g,x,R,V,ne){Ir=!1,$r=null,wa.apply(On,arguments)}function Os(t,r,o,p,g,x,R,V,ne){if(Kr.apply(this,arguments),Ir){if(Ir){var me=$r;Ir=!1,$r=null}else throw Error(d(198));Or||(Or=!0,Sn=me)}}function Dn(t){var r=t,o=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(o=r.return),t=r.return;while(t)}return r.tag===3?o:null}function ka(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function ni(t){if(Dn(t)!==t)throw Error(d(188))}function Dr(t){var r=t.alternate;if(!r){if(r=Dn(t),r===null)throw Error(d(188));return r!==t?null:t}for(var o=t,p=r;;){var g=o.return;if(g===null)break;var x=g.alternate;if(x===null){if(p=g.return,p!==null){o=p;continue}break}if(g.child===x.child){for(x=g.child;x;){if(x===o)return ni(g),t;if(x===p)return ni(g),r;x=x.sibling}throw Error(d(188))}if(o.return!==p.return)o=g,p=x;else{for(var R=!1,V=g.child;V;){if(V===o){R=!0,o=g,p=x;break}if(V===p){R=!0,p=g,o=x;break}V=V.sibling}if(!R){for(V=x.child;V;){if(V===o){R=!0,o=x,p=g;break}if(V===p){R=!0,p=x,o=g;break}V=V.sibling}if(!R)throw Error(d(189))}}if(o.alternate!==p)throw Error(d(190))}if(o.tag!==3)throw Error(d(188));return o.stateNode.current===o?t:r}function sr(t){return t=Dr(t),t!==null?xi(t):null}function xi(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=xi(t);if(r!==null)return r;t=t.sibling}return null}var zi=u.unstable_scheduleCallback,Sr=u.unstable_cancelCallback,bi=u.unstable_shouldYield,as=u.unstable_requestPaint,mt=u.unstable_now,ri=u.unstable_getCurrentPriorityLevel,Mr=u.unstable_ImmediatePriority,Zt=u.unstable_UserBlockingPriority,Ve=u.unstable_NormalPriority,_r=u.unstable_LowPriority,Fi=u.unstable_IdlePriority,Mn=null,L=null;function K(t){if(L&&typeof L.onCommitFiberRoot=="function")try{L.onCommitFiberRoot(Mn,t,void 0,(t.current.flags&128)===128)}catch{}}var xe=Math.clz32?Math.clz32:Ue,je=Math.log,de=Math.LN2;function Ue(t){return t>>>=0,t===0?32:31-(je(t)/de|0)|0}var Nt=64,qt=4194304;function hn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function zr(t,r){var o=t.pendingLanes;if(o===0)return 0;var p=0,g=t.suspendedLanes,x=t.pingedLanes,R=o&268435455;if(R!==0){var V=R&~g;V!==0?p=hn(V):(x&=R,x!==0&&(p=hn(x)))}else R=o&~g,R!==0?p=hn(R):x!==0&&(p=hn(x));if(p===0)return 0;if(r!==0&&r!==p&&(r&g)===0&&(g=p&-p,x=r&-r,g>=x||g===16&&(x&4194240)!==0))return r;if((p&4)!==0&&(p|=o&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=p;0<r;)o=31-xe(r),g=1<<o,p|=t[o],r&=~g;return p}function Sa(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(t,r){for(var o=t.suspendedLanes,p=t.pingedLanes,g=t.expirationTimes,x=t.pendingLanes;0<x;){var R=31-xe(x),V=1<<R,ne=g[R];ne===-1?((V&o)===0||(V&p)!==0)&&(g[R]=Sa(V,r)):ne<=r&&(t.expiredLanes|=V),x&=~V}}function go(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function _a(){var t=Nt;return Nt<<=1,(Nt&4194240)===0&&(Nt=64),t}function wi(t){for(var r=[],o=0;31>o;o++)r.push(t);return r}function tr(t,r,o){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-xe(r),t[r]=o}function ul(t,r){var o=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var p=t.eventTimes;for(t=t.expirationTimes;0<o;){var g=31-xe(o),x=1<<g;r[g]=0,p[g]=-1,t[g]=-1,o&=~x}}function Ca(t,r){var o=t.entangledLanes|=r;for(t=t.entanglements;o;){var p=31-xe(o),g=1<<p;g&r|t[p]&r&&(t[p]|=r),o&=~g}}var At=0;function Ds(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Ta,Ms,ja,os,ls,us=!1,Na=[],ki=null,ii=null,En=null,Si=new Map,cs=new Map,Vn=[],si="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fr(t,r){switch(t){case"focusin":case"focusout":ki=null;break;case"dragenter":case"dragleave":ii=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":Si.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":cs.delete(r.pointerId)}}function zs(t,r,o,p,g,x){return t===null||t.nativeEvent!==x?(t={blockedOn:r,domEventName:o,eventSystemFlags:p,nativeEvent:x,targetContainers:[g]},r!==null&&(r=fn(r),r!==null&&Ms(r)),t):(t.eventSystemFlags|=p,r=t.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),t)}function eu(t,r,o,p,g){switch(r){case"focusin":return ki=zs(ki,t,r,o,p,g),!0;case"dragenter":return ii=zs(ii,t,r,o,p,g),!0;case"mouseover":return En=zs(En,t,r,o,p,g),!0;case"pointerover":var x=g.pointerId;return Si.set(x,zs(Si.get(x)||null,t,r,o,p,g)),!0;case"gotpointercapture":return x=g.pointerId,cs.set(x,zs(cs.get(x)||null,t,r,o,p,g)),!0}return!1}function Fs(t){var r=Pn(t.target);if(r!==null){var o=Dn(r);if(o!==null){if(r=o.tag,r===13){if(r=ka(o),r!==null){t.blockedOn=r,ls(t.priority,function(){ja(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ds(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var o=Bs(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var p=new o.constructor(o.type,o);Rr=p,o.target.dispatchEvent(p),Rr=null}else return r=fn(o),r!==null&&Ms(r),t.blockedOn=o,!1;r.shift()}return!0}function Ea(t,r,o){ds(t)&&o.delete(r)}function Ws(){us=!1,ki!==null&&ds(ki)&&(ki=null),ii!==null&&ds(ii)&&(ii=null),En!==null&&ds(En)&&(En=null),Si.forEach(Ea),cs.forEach(Ea)}function ps(t,r){t.blockedOn===r&&(t.blockedOn=null,us||(us=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Ws)))}function Wi(t){function r(g){return ps(g,t)}if(0<Na.length){ps(Na[0],t);for(var o=1;o<Na.length;o++){var p=Na[o];p.blockedOn===t&&(p.blockedOn=null)}}for(ki!==null&&ps(ki,t),ii!==null&&ps(ii,t),En!==null&&ps(En,t),Si.forEach(r),cs.forEach(r),o=0;o<Vn.length;o++)p=Vn[o],p.blockedOn===t&&(p.blockedOn=null);for(;0<Vn.length&&(o=Vn[0],o.blockedOn===null);)Fs(o),o.blockedOn===null&&Vn.shift()}var ai=B.ReactCurrentBatchConfig,_i=!0;function yo(t,r,o,p){var g=At,x=ai.transition;ai.transition=null;try{At=1,Hs(t,r,o,p)}finally{At=g,ai.transition=x}}function cl(t,r,o,p){var g=At,x=ai.transition;ai.transition=null;try{At=4,Hs(t,r,o,p)}finally{At=g,ai.transition=x}}function Hs(t,r,o,p){if(_i){var g=Bs(t,r,o,p);if(g===null)mu(t,r,p,Hi,o),Fr(t,p);else if(eu(g,t,r,o,p))p.stopPropagation();else if(Fr(t,p),r&4&&-1<si.indexOf(t)){for(;g!==null;){var x=fn(g);if(x!==null&&Ta(x),x=Bs(t,r,o,p),x===null&&mu(t,r,p,Hi,o),x===g)break;g=x}g!==null&&p.stopPropagation()}else mu(t,r,p,null,o)}}var Hi=null;function Bs(t,r,o,p){if(Hi=null,t=st(p),t=Pn(t),t!==null)if(r=Dn(t),r===null)t=null;else if(o=r.tag,o===13){if(t=ka(r),t!==null)return t;t=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return Hi=t,null}function Us(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ri()){case Mr:return 1;case Zt:return 4;case Ve:case _r:return 16;case Fi:return 536870912;default:return 16}default:return 16}}var xn=null,vo=null,We=null;function I(){if(We)return We;var t,r=vo,o=r.length,p,g="value"in xn?xn.value:xn.textContent,x=g.length;for(t=0;t<o&&r[t]===g[t];t++);var R=o-t;for(p=1;p<=R&&r[o-p]===g[x-p];p++);return We=g.slice(t,1<p?1-p:void 0)}function se(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function pe(){return!0}function ke(){return!1}function Fe(t){function r(o,p,g,x,R){this._reactName=o,this._targetInst=g,this.type=p,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var V in t)t.hasOwnProperty(V)&&(o=t[V],this[V]=o?o(x):x[V]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?pe:ke,this.isPropagationStopped=ke,this}return H(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=pe)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=pe)},persist:function(){},isPersistent:pe}),r}var it={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ut=Fe(it),jt=H({},it,{view:0,detail:0}),oi=Fe(jt),Cr,Tr,Wr,Jt=H({},jt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wr&&(Wr&&t.type==="mousemove"?(Cr=t.screenX-Wr.screenX,Tr=t.screenY-Wr.screenY):Tr=Cr=0,Wr=t),Cr)},movementY:function(t){return"movementY"in t?t.movementY:Tr}}),Bi=Fe(Jt),Jd=H({},Jt,{dataTransfer:0}),Xd=Fe(Jd),Qd=H({},jt,{relatedTarget:0}),tu=Fe(Qd),bc=H({},it,{animationName:0,elapsedTime:0,pseudoElement:0}),Zd=Fe(bc),wc=H({},it,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dl=Fe(wc),Pa=H({},it,{data:0}),kc=Fe(Pa),ep={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xo={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zn(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=xo[t])?!!r[t]:!1}function nu(){return zn}var Sc=H({},jt,{key:function(t){if(t.key){var r=ep[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=se(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?tp[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nu,charCode:function(t){return t.type==="keypress"?se(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?se(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),bo=Fe(Sc),np=H({},Jt,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ru=Fe(np),rp=H({},jt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nu}),iu=Fe(rp),_c=H({},it,{propertyName:0,elapsedTime:0,pseudoElement:0}),ip=Fe(_c),sp=H({},Jt,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Cc=Fe(sp),Tc=[9,13,27,32],su=_&&"CompositionEvent"in window,Ui=null;_&&"documentMode"in document&&(Ui=document.documentMode);var qi=_&&"TextEvent"in window&&!Ui,wo=_&&(!su||Ui&&8<Ui&&11>=Ui),pl=" ",au=!1;function li(t,r){switch(t){case"keyup":return Tc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hs(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function ap(t,r){switch(t){case"compositionend":return hs(r);case"keypress":return r.which!==32?null:(au=!0,pl);case"textInput":return t=r.data,t===pl&&au?null:t;default:return null}}function jc(t,r){if(fs)return t==="compositionend"||!su&&li(t,r)?(t=I(),We=vo=xn=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return wo&&r.locale!=="ko"?null:r.data;default:return null}}var op={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ou(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!op[t.type]:r==="textarea"}function hl(t,r,o,p){er(p),r=Da(r,"onChange"),0<r.length&&(o=new ut("onChange","change",null,o,p),t.push({event:o,listeners:r}))}var Ci=null,jr=null;function Nc(t){Sl(t,0)}function ko(t){var r=Cn(t);if(Wt(r))return t}function lp(t,r){if(t==="change")return r}var Ec=!1;if(_){var lu;if(_){var fl="oninput"in document;if(!fl){var uu=document.createElement("div");uu.setAttribute("oninput","return;"),fl=typeof uu.oninput=="function"}lu=fl}else lu=!1;Ec=lu&&(!document.documentMode||9<document.documentMode)}function La(){Ci&&(Ci.detachEvent("onpropertychange",cu),jr=Ci=null)}function cu(t){if(t.propertyName==="value"&&ko(jr)){var r=[];hl(r,jr,t,st(t)),un(Nc,r)}}function Pc(t,r,o){t==="focusin"?(La(),Ci=r,jr=o,Ci.attachEvent("onpropertychange",cu)):t==="focusout"&&La()}function du(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ko(jr)}function ml(t,r){if(t==="click")return ko(r)}function Lc(t,r){if(t==="input"||t==="change")return ko(r)}function gl(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var _n=typeof Object.is=="function"?Object.is:gl;function Aa(t,r){if(_n(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var o=Object.keys(t),p=Object.keys(r);if(o.length!==p.length)return!1;for(p=0;p<o.length;p++){var g=o[p];if(!w.call(r,g)||!_n(t[g],r[g]))return!1}return!0}function yl(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vl(t,r){var o=yl(t);t=0;for(var p;o;){if(o.nodeType===3){if(p=t+o.textContent.length,t<=r&&p>=r)return{node:o,offset:r-t};t=p}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=yl(o)}}function pu(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?pu(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function hu(){for(var t=window,r=Yt();r instanceof t.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)t=r.contentWindow;else break;r=Yt(t.document)}return r}function So(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function up(t){var r=hu(),o=t.focusedElem,p=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&pu(o.ownerDocument.documentElement,o)){if(p!==null&&So(o)){if(r=p.start,t=p.end,t===void 0&&(t=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(t,o.value.length);else if(t=(r=o.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var g=o.textContent.length,x=Math.min(p.start,g);p=p.end===void 0?x:Math.min(p.end,g),!t.extend&&x>p&&(g=p,p=x,x=g),g=vl(o,x);var R=vl(o,p);g&&R&&(t.rangeCount!==1||t.anchorNode!==g.node||t.anchorOffset!==g.offset||t.focusNode!==R.node||t.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),t.removeAllRanges(),x>p?(t.addRange(r),t.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),t.addRange(r)))}}for(r=[],t=o;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)t=r[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var cp=_&&"documentMode"in document&&11>=document.documentMode,Ra=null,$i=null,Ti=null,ms=!1;function xl(t,r,o){var p=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ms||Ra==null||Ra!==Yt(p)||(p=Ra,"selectionStart"in p&&So(p)?p={start:p.selectionStart,end:p.selectionEnd}:(p=(p.ownerDocument&&p.ownerDocument.defaultView||window).getSelection(),p={anchorNode:p.anchorNode,anchorOffset:p.anchorOffset,focusNode:p.focusNode,focusOffset:p.focusOffset}),Ti&&Aa(Ti,p)||(Ti=p,p=Da($i,"onSelect"),0<p.length&&(r=new ut("onSelect","select",null,r,o),t.push({event:r,listeners:p}),r.target=Ra)))}function Ia(t,r){var o={};return o[t.toLowerCase()]=r.toLowerCase(),o["Webkit"+t]="webkit"+r,o["Moz"+t]="moz"+r,o}var qs={animationend:Ia("Animation","AnimationEnd"),animationiteration:Ia("Animation","AnimationIteration"),animationstart:Ia("Animation","AnimationStart"),transitionend:Ia("Transition","TransitionEnd")},_o={},gs={};_&&(gs=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function ji(t){if(_o[t])return _o[t];if(!qs[t])return t;var r=qs[t],o;for(o in r)if(r.hasOwnProperty(o)&&o in gs)return _o[t]=r[o];return t}var ar=ji("animationend"),Ki=ji("animationiteration"),Gi=ji("animationstart"),Co=ji("transitionend"),Ac=new Map,fu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(t,r){Ac.set(t,r),v(r,[t])}for(var bl=0;bl<fu.length;bl++){var To=fu[bl],wl=To.toLowerCase(),dp=To[0].toUpperCase()+To.slice(1);Gr(wl,"on"+dp)}Gr(ar,"onAnimationEnd"),Gr(Ki,"onAnimationIteration"),Gr(Gi,"onAnimationStart"),Gr("dblclick","onDoubleClick"),Gr("focusin","onFocus"),Gr("focusout","onBlur"),Gr(Co,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),v("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),v("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),v("onBeforeInput",["compositionend","keypress","textInput","paste"]),v("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),v("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),v("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rc=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function kl(t,r,o){var p=t.type||"unknown-event";t.currentTarget=o,Os(p,r,void 0,t),t.currentTarget=null}function Sl(t,r){r=(r&4)!==0;for(var o=0;o<t.length;o++){var p=t[o],g=p.event;p=p.listeners;e:{var x=void 0;if(r)for(var R=p.length-1;0<=R;R--){var V=p[R],ne=V.instance,me=V.currentTarget;if(V=V.listener,ne!==x&&g.isPropagationStopped())break e;kl(g,V,me),x=ne}else for(R=0;R<p.length;R++){if(V=p[R],ne=V.instance,me=V.currentTarget,V=V.listener,ne!==x&&g.isPropagationStopped())break e;kl(g,V,me),x=ne}}}if(Or)throw t=Sn,Or=!1,Sn=null,t}function Ht(t,r){var o=r[gu];o===void 0&&(o=r[gu]=new Set);var p=t+"__bubble";o.has(p)||(Ic(r,t,2,!1),o.add(p))}function Oa(t,r,o){var p=0;r&&(p|=4),Ic(o,t,p,r)}var jo="_reactListening"+Math.random().toString(36).slice(2);function ys(t){if(!t[jo]){t[jo]=!0,f.forEach(function(o){o!=="selectionchange"&&(Rc.has(o)||Oa(o,!1,t),Oa(o,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[jo]||(r[jo]=!0,Oa("selectionchange",!1,r))}}function Ic(t,r,o,p){switch(Us(r)){case 1:var g=yo;break;case 4:g=cl;break;default:g=Hs}o=g.bind(null,r,o,t),g=void 0,!vi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),p?g!==void 0?t.addEventListener(r,o,{capture:!0,passive:g}):t.addEventListener(r,o,!0):g!==void 0?t.addEventListener(r,o,{passive:g}):t.addEventListener(r,o,!1)}function mu(t,r,o,p,g){var x=p;if((r&1)===0&&(r&2)===0&&p!==null)e:for(;;){if(p===null)return;var R=p.tag;if(R===3||R===4){var V=p.stateNode.containerInfo;if(V===g||V.nodeType===8&&V.parentNode===g)break;if(R===4)for(R=p.return;R!==null;){var ne=R.tag;if((ne===3||ne===4)&&(ne=R.stateNode.containerInfo,ne===g||ne.nodeType===8&&ne.parentNode===g))return;R=R.return}for(;V!==null;){if(R=Pn(V),R===null)return;if(ne=R.tag,ne===5||ne===6){p=x=R;continue e}V=V.parentNode}}p=p.return}un(function(){var me=x,Le=st(o),Me=[];e:{var Ne=Ac.get(t);if(Ne!==void 0){var Qe=ut,at=t;switch(t){case"keypress":if(se(o)===0)break e;case"keydown":case"keyup":Qe=bo;break;case"focusin":at="focus",Qe=tu;break;case"focusout":at="blur",Qe=tu;break;case"beforeblur":case"afterblur":Qe=tu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Qe=Bi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Qe=Xd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Qe=iu;break;case ar:case Ki:case Gi:Qe=Zd;break;case Co:Qe=ip;break;case"scroll":Qe=oi;break;case"wheel":Qe=Cc;break;case"copy":case"cut":case"paste":Qe=dl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Qe=ru}var lt=(r&4)!==0,$n=!lt&&t==="scroll",ce=lt?Ne!==null?Ne+"Capture":null:Ne;lt=[];for(var ae=me,he;ae!==null;){he=ae;var Be=he.stateNode;if(he.tag===5&&Be!==null&&(he=Be,ce!==null&&(Be=hr(ae,ce),Be!=null&&lt.push(No(ae,Be,he)))),$n)break;ae=ae.return}0<lt.length&&(Ne=new Qe(Ne,at,null,o,Le),Me.push({event:Ne,listeners:lt}))}}if((r&7)===0){e:{if(Ne=t==="mouseover"||t==="pointerover",Qe=t==="mouseout"||t==="pointerout",Ne&&o!==Rr&&(at=o.relatedTarget||o.fromElement)&&(Pn(at)||at[Ji]))break e;if((Qe||Ne)&&(Ne=Le.window===Le?Le:(Ne=Le.ownerDocument)?Ne.defaultView||Ne.parentWindow:window,Qe?(at=o.relatedTarget||o.toElement,Qe=me,at=at?Pn(at):null,at!==null&&($n=Dn(at),at!==$n||at.tag!==5&&at.tag!==6)&&(at=null)):(Qe=null,at=me),Qe!==at)){if(lt=Bi,Be="onMouseLeave",ce="onMouseEnter",ae="mouse",(t==="pointerout"||t==="pointerover")&&(lt=ru,Be="onPointerLeave",ce="onPointerEnter",ae="pointer"),$n=Qe==null?Ne:Cn(Qe),he=at==null?Ne:Cn(at),Ne=new lt(Be,ae+"leave",Qe,o,Le),Ne.target=$n,Ne.relatedTarget=he,Be=null,Pn(Le)===me&&(lt=new lt(ce,ae+"enter",at,o,Le),lt.target=he,lt.relatedTarget=$n,Be=lt),$n=Be,Qe&&at)t:{for(lt=Qe,ce=at,ae=0,he=lt;he;he=vs(he))ae++;for(he=0,Be=ce;Be;Be=vs(Be))he++;for(;0<ae-he;)lt=vs(lt),ae--;for(;0<he-ae;)ce=vs(ce),he--;for(;ae--;){if(lt===ce||ce!==null&&lt===ce.alternate)break t;lt=vs(lt),ce=vs(ce)}lt=null}else lt=null;Qe!==null&&Ks(Me,Ne,Qe,lt,!1),at!==null&&$n!==null&&Ks(Me,$n,at,lt,!0)}}e:{if(Ne=me?Cn(me):window,Qe=Ne.nodeName&&Ne.nodeName.toLowerCase(),Qe==="select"||Qe==="input"&&Ne.type==="file")var ht=lp;else if(ou(Ne))if(Ec)ht=Lc;else{ht=du;var vt=Pc}else(Qe=Ne.nodeName)&&Qe.toLowerCase()==="input"&&(Ne.type==="checkbox"||Ne.type==="radio")&&(ht=ml);if(ht&&(ht=ht(t,me))){hl(Me,ht,o,Le);break e}vt&&vt(t,Ne,me),t==="focusout"&&(vt=Ne._wrapperState)&&vt.controlled&&Ne.type==="number"&&ct(Ne,"number",Ne.value)}switch(vt=me?Cn(me):window,t){case"focusin":(ou(vt)||vt.contentEditable==="true")&&(Ra=vt,$i=me,Ti=null);break;case"focusout":Ti=$i=Ra=null;break;case"mousedown":ms=!0;break;case"contextmenu":case"mouseup":case"dragend":ms=!1,xl(Me,o,Le);break;case"selectionchange":if(cp)break;case"keydown":case"keyup":xl(Me,o,Le)}var xt;if(su)e:{switch(t){case"compositionstart":var bt="onCompositionStart";break e;case"compositionend":bt="onCompositionEnd";break e;case"compositionupdate":bt="onCompositionUpdate";break e}bt=void 0}else fs?li(t,o)&&(bt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(bt="onCompositionStart");bt&&(wo&&o.locale!=="ko"&&(fs||bt!=="onCompositionStart"?bt==="onCompositionEnd"&&fs&&(xt=I()):(xn=Le,vo="value"in xn?xn.value:xn.textContent,fs=!0)),vt=Da(me,bt),0<vt.length&&(bt=new kc(bt,t,null,o,Le),Me.push({event:bt,listeners:vt}),xt?bt.data=xt:(xt=hs(o),xt!==null&&(bt.data=xt)))),(xt=qi?ap(t,o):jc(t,o))&&(me=Da(me,"onBeforeInput"),0<me.length&&(Le=new kc("onBeforeInput","beforeinput",null,o,Le),Me.push({event:Le,listeners:me}),Le.data=xt))}Sl(Me,r)})}function No(t,r,o){return{instance:t,listener:r,currentTarget:o}}function Da(t,r){for(var o=r+"Capture",p=[];t!==null;){var g=t,x=g.stateNode;g.tag===5&&x!==null&&(g=x,x=hr(t,o),x!=null&&p.unshift(No(t,x,g)),x=hr(t,r),x!=null&&p.push(No(t,x,g))),t=t.return}return p}function vs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ks(t,r,o,p,g){for(var x=r._reactName,R=[];o!==null&&o!==p;){var V=o,ne=V.alternate,me=V.stateNode;if(ne!==null&&ne===p)break;V.tag===5&&me!==null&&(V=me,g?(ne=hr(o,x),ne!=null&&R.unshift(No(o,ne,V))):g||(ne=hr(o,x),ne!=null&&R.push(No(o,ne,V)))),o=o.return}R.length!==0&&t.push({event:r,listeners:R})}var Eo=/\r\n?/g,pp=/\u0000|\uFFFD/g;function Po(t){return(typeof t=="string"?t:""+t).replace(Eo,`
`).replace(pp,"")}function Lo(t,r,o){if(r=Po(r),Po(t)!==r&&o)throw Error(d(425))}function xs(){}var _l=null,Yi=null;function Gs(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Vi=typeof setTimeout=="function"?setTimeout:void 0,Ao=typeof clearTimeout=="function"?clearTimeout:void 0,Ys=typeof Promise=="function"?Promise:void 0,Oc=typeof queueMicrotask=="function"?queueMicrotask:typeof Ys<"u"?function(t){return Ys.resolve(null).then(t).catch(Dc)}:Vi;function Dc(t){setTimeout(function(){throw t})}function Cl(t,r){var o=r,p=0;do{var g=o.nextSibling;if(t.removeChild(o),g&&g.nodeType===8)if(o=g.data,o==="/$"){if(p===0){t.removeChild(g),Wi(r);return}p--}else o!=="$"&&o!=="$?"&&o!=="$!"||p++;o=g}while(o);Wi(r)}function bs(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function ws(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return t;r--}else o==="/$"&&r++}t=t.previousSibling}return null}var Yr=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Yr,Ro="__reactProps$"+Yr,Ji="__reactContainer$"+Yr,gu="__reactEvents$"+Yr,hp="__reactListeners$"+Yr,fp="__reactHandles$"+Yr;function Pn(t){var r=t[Ni];if(r)return r;for(var o=t.parentNode;o;){if(r=o[Ji]||o[Ni]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(t=ws(t);t!==null;){if(o=t[Ni])return o;t=ws(t)}return r}t=o,o=t.parentNode}return null}function fn(t){return t=t[Ni]||t[Ji],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Cn(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(d(33))}function bn(t){return t[Ro]||null}var Vs=[],Ma=-1;function ui(t){return{current:t}}function rn(t){0>Ma||(t.current=Vs[Ma],Vs[Ma]=null,Ma--)}function en(t,r){Ma++,Vs[Ma]=t.current,t.current=r}var ks={},Jn=ui(ks),fr=ui(!1),Xi=ks;function za(t,r){var o=t.type.contextTypes;if(!o)return ks;var p=t.stateNode;if(p&&p.__reactInternalMemoizedUnmaskedChildContext===r)return p.__reactInternalMemoizedMaskedChildContext;var g={},x;for(x in o)g[x]=r[x];return p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=g),g}function or(t){return t=t.childContextTypes,t!=null}function Fa(){rn(fr),rn(Jn)}function yu(t,r,o){if(Jn.current!==ks)throw Error(d(168));en(Jn,r),en(fr,o)}function vu(t,r,o){var p=t.stateNode;if(r=r.childContextTypes,typeof p.getChildContext!="function")return o;p=p.getChildContext();for(var g in p)if(!(g in r))throw Error(d(108,Oe(t)||"Unknown",g));return H({},o,p)}function Wa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ks,Xi=Jn.current,en(Jn,t),en(fr,fr.current),!0}function xu(t,r,o){var p=t.stateNode;if(!p)throw Error(d(169));o?(t=vu(t,r,Xi),p.__reactInternalMemoizedMergedChildContext=t,rn(fr),rn(Jn),en(Jn,t)):rn(fr),en(fr,o)}var Hr=null,Tl=!1,Ha=!1;function Ei(t){Hr===null?Hr=[t]:Hr.push(t)}function Mc(t){Tl=!0,Ei(t)}function Ss(){if(!Ha&&Hr!==null){Ha=!0;var t=0,r=At;try{var o=Hr;for(At=1;t<o.length;t++){var p=o[t];do p=p(!0);while(p!==null)}Hr=null,Tl=!1}catch(g){throw Hr!==null&&(Hr=Hr.slice(t+1)),zi(Mr,Ss),g}finally{At=r,Ha=!1}}return null}var Js=[],Xn=0,Rt=null,Nr=0,Fn=[],Wn=0,_s=null,ci=1,Pi="";function Xs(t,r){Js[Xn++]=Nr,Js[Xn++]=Rt,Rt=t,Nr=r}function jl(t,r,o){Fn[Wn++]=ci,Fn[Wn++]=Pi,Fn[Wn++]=_s,_s=t;var p=ci;t=Pi;var g=32-xe(p)-1;p&=~(1<<g),o+=1;var x=32-xe(r)+g;if(30<x){var R=g-g%5;x=(p&(1<<R)-1).toString(32),p>>=R,g-=R,ci=1<<32-xe(r)+g|o<<g|p,Pi=x+t}else ci=1<<x|o<<g|p,Pi=t}function Qs(t){t.return!==null&&(Xs(t,1),jl(t,1,0))}function Nl(t){for(;t===Rt;)Rt=Js[--Xn],Js[Xn]=null,Nr=Js[--Xn],Js[Xn]=null;for(;t===_s;)_s=Fn[--Wn],Fn[Wn]=null,Pi=Fn[--Wn],Fn[Wn]=null,ci=Fn[--Wn],Fn[Wn]=null}var mr=null,Ln=null,sn=!1,Vr=null;function zc(t,r){var o=Mi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=t,r=t.deletions,r===null?(t.deletions=[o],t.flags|=16):r.push(o)}function Io(t,r){switch(t.tag){case 5:var o=t.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,mr=t,Ln=bs(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,mr=t,Ln=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=_s!==null?{id:ci,overflow:Pi}:null,t.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=Mi(18,null,null,0),o.stateNode=r,o.return=t,t.child=o,mr=t,Ln=null,!0):!1;default:return!1}}function Oo(t){return(t.mode&1)!==0&&(t.flags&128)===0}function El(t){if(sn){var r=Ln;if(r){var o=r;if(!Io(t,r)){if(Oo(t))throw Error(d(418));r=bs(o.nextSibling);var p=mr;r&&Io(t,r)?zc(p,o):(t.flags=t.flags&-4097|2,sn=!1,mr=t)}}else{if(Oo(t))throw Error(d(418));t.flags=t.flags&-4097|2,sn=!1,mr=t}}}function Fc(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;mr=t}function Do(t){if(t!==mr)return!1;if(!sn)return Fc(t),sn=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!Gs(t.type,t.memoizedProps)),r&&(r=Ln)){if(Oo(t))throw Wc(),Error(d(418));for(;r;)zc(t,r),r=bs(r.nextSibling)}if(Fc(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(r===0){Ln=bs(t.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}t=t.nextSibling}Ln=null}}else Ln=mr?bs(t.stateNode.nextSibling):null;return!0}function Wc(){for(var t=Ln;t;)t=bs(t.nextSibling)}function Ba(){Ln=mr=null,sn=!1}function Ua(t){Vr===null?Vr=[t]:Vr.push(t)}var Hc=B.ReactCurrentBatchConfig;function Mo(t,r,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(d(309));var p=o.stateNode}if(!p)throw Error(d(147,t));var g=p,x=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(R){var V=g.refs;R===null?delete V[x]:V[x]=R},r._stringRef=x,r)}if(typeof t!="string")throw Error(d(284));if(!o._owner)throw Error(d(290,t))}return t}function Pl(t,r){throw t=Object.prototype.toString.call(r),Error(d(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function bu(t){var r=t._init;return r(t._payload)}function Zs(t){function r(ce,ae){if(t){var he=ce.deletions;he===null?(ce.deletions=[ae],ce.flags|=16):he.push(ae)}}function o(ce,ae){if(!t)return null;for(;ae!==null;)r(ce,ae),ae=ae.sibling;return null}function p(ce,ae){for(ce=new Map;ae!==null;)ae.key!==null?ce.set(ae.key,ae):ce.set(ae.index,ae),ae=ae.sibling;return ce}function g(ce,ae){return ce=oo(ce,ae),ce.index=0,ce.sibling=null,ce}function x(ce,ae,he){return ce.index=he,t?(he=ce.alternate,he!==null?(he=he.index,he<ae?(ce.flags|=2,ae):he):(ce.flags|=2,ae)):(ce.flags|=1048576,ae)}function R(ce){return t&&ce.alternate===null&&(ce.flags|=2),ce}function V(ce,ae,he,Be){return ae===null||ae.tag!==6?(ae=jp(he,ce.mode,Be),ae.return=ce,ae):(ae=g(ae,he),ae.return=ce,ae)}function ne(ce,ae,he,Be){var ht=he.type;return ht===te?Le(ce,ae,he.props.children,Be,he.key):ae!==null&&(ae.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===Z&&bu(ht)===ae.type)?(Be=g(ae,he.props),Be.ref=Mo(ce,ae,he),Be.return=ce,Be):(Be=dd(he.type,he.key,he.props,null,ce.mode,Be),Be.ref=Mo(ce,ae,he),Be.return=ce,Be)}function me(ce,ae,he,Be){return ae===null||ae.tag!==4||ae.stateNode.containerInfo!==he.containerInfo||ae.stateNode.implementation!==he.implementation?(ae=Np(he,ce.mode,Be),ae.return=ce,ae):(ae=g(ae,he.children||[]),ae.return=ce,ae)}function Le(ce,ae,he,Be,ht){return ae===null||ae.tag!==7?(ae=el(he,ce.mode,Be,ht),ae.return=ce,ae):(ae=g(ae,he),ae.return=ce,ae)}function Me(ce,ae,he){if(typeof ae=="string"&&ae!==""||typeof ae=="number")return ae=jp(""+ae,ce.mode,he),ae.return=ce,ae;if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case q:return he=dd(ae.type,ae.key,ae.props,null,ce.mode,he),he.ref=Mo(ce,null,ae),he.return=ce,he;case J:return ae=Np(ae,ce.mode,he),ae.return=ce,ae;case Z:var Be=ae._init;return Me(ce,Be(ae._payload),he)}if(Xe(ae)||E(ae))return ae=el(ae,ce.mode,he,null),ae.return=ce,ae;Pl(ce,ae)}return null}function Ne(ce,ae,he,Be){var ht=ae!==null?ae.key:null;if(typeof he=="string"&&he!==""||typeof he=="number")return ht!==null?null:V(ce,ae,""+he,Be);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case q:return he.key===ht?ne(ce,ae,he,Be):null;case J:return he.key===ht?me(ce,ae,he,Be):null;case Z:return ht=he._init,Ne(ce,ae,ht(he._payload),Be)}if(Xe(he)||E(he))return ht!==null?null:Le(ce,ae,he,Be,null);Pl(ce,he)}return null}function Qe(ce,ae,he,Be,ht){if(typeof Be=="string"&&Be!==""||typeof Be=="number")return ce=ce.get(he)||null,V(ae,ce,""+Be,ht);if(typeof Be=="object"&&Be!==null){switch(Be.$$typeof){case q:return ce=ce.get(Be.key===null?he:Be.key)||null,ne(ae,ce,Be,ht);case J:return ce=ce.get(Be.key===null?he:Be.key)||null,me(ae,ce,Be,ht);case Z:var vt=Be._init;return Qe(ce,ae,he,vt(Be._payload),ht)}if(Xe(Be)||E(Be))return ce=ce.get(he)||null,Le(ae,ce,Be,ht,null);Pl(ae,Be)}return null}function at(ce,ae,he,Be){for(var ht=null,vt=null,xt=ae,bt=ae=0,cr=null;xt!==null&&bt<he.length;bt++){xt.index>bt?(cr=xt,xt=null):cr=xt.sibling;var Bt=Ne(ce,xt,he[bt],Be);if(Bt===null){xt===null&&(xt=cr);break}t&&xt&&Bt.alternate===null&&r(ce,xt),ae=x(Bt,ae,bt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt,xt=cr}if(bt===he.length)return o(ce,xt),sn&&Xs(ce,bt),ht;if(xt===null){for(;bt<he.length;bt++)xt=Me(ce,he[bt],Be),xt!==null&&(ae=x(xt,ae,bt),vt===null?ht=xt:vt.sibling=xt,vt=xt);return sn&&Xs(ce,bt),ht}for(xt=p(ce,xt);bt<he.length;bt++)cr=Qe(xt,ce,bt,he[bt],Be),cr!==null&&(t&&cr.alternate!==null&&xt.delete(cr.key===null?bt:cr.key),ae=x(cr,ae,bt),vt===null?ht=cr:vt.sibling=cr,vt=cr);return t&&xt.forEach(function(lo){return r(ce,lo)}),sn&&Xs(ce,bt),ht}function lt(ce,ae,he,Be){var ht=E(he);if(typeof ht!="function")throw Error(d(150));if(he=ht.call(he),he==null)throw Error(d(151));for(var vt=ht=null,xt=ae,bt=ae=0,cr=null,Bt=he.next();xt!==null&&!Bt.done;bt++,Bt=he.next()){xt.index>bt?(cr=xt,xt=null):cr=xt.sibling;var lo=Ne(ce,xt,Bt.value,Be);if(lo===null){xt===null&&(xt=cr);break}t&&xt&&lo.alternate===null&&r(ce,xt),ae=x(lo,ae,bt),vt===null?ht=lo:vt.sibling=lo,vt=lo,xt=cr}if(Bt.done)return o(ce,xt),sn&&Xs(ce,bt),ht;if(xt===null){for(;!Bt.done;bt++,Bt=he.next())Bt=Me(ce,Bt.value,Be),Bt!==null&&(ae=x(Bt,ae,bt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt);return sn&&Xs(ce,bt),ht}for(xt=p(ce,xt);!Bt.done;bt++,Bt=he.next())Bt=Qe(xt,ce,bt,Bt.value,Be),Bt!==null&&(t&&Bt.alternate!==null&&xt.delete(Bt.key===null?bt:Bt.key),ae=x(Bt,ae,bt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt);return t&&xt.forEach(function(Hg){return r(ce,Hg)}),sn&&Xs(ce,bt),ht}function $n(ce,ae,he,Be){if(typeof he=="object"&&he!==null&&he.type===te&&he.key===null&&(he=he.props.children),typeof he=="object"&&he!==null){switch(he.$$typeof){case q:e:{for(var ht=he.key,vt=ae;vt!==null;){if(vt.key===ht){if(ht=he.type,ht===te){if(vt.tag===7){o(ce,vt.sibling),ae=g(vt,he.props.children),ae.return=ce,ce=ae;break e}}else if(vt.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===Z&&bu(ht)===vt.type){o(ce,vt.sibling),ae=g(vt,he.props),ae.ref=Mo(ce,vt,he),ae.return=ce,ce=ae;break e}o(ce,vt);break}else r(ce,vt);vt=vt.sibling}he.type===te?(ae=el(he.props.children,ce.mode,Be,he.key),ae.return=ce,ce=ae):(Be=dd(he.type,he.key,he.props,null,ce.mode,Be),Be.ref=Mo(ce,ae,he),Be.return=ce,ce=Be)}return R(ce);case J:e:{for(vt=he.key;ae!==null;){if(ae.key===vt)if(ae.tag===4&&ae.stateNode.containerInfo===he.containerInfo&&ae.stateNode.implementation===he.implementation){o(ce,ae.sibling),ae=g(ae,he.children||[]),ae.return=ce,ce=ae;break e}else{o(ce,ae);break}else r(ce,ae);ae=ae.sibling}ae=Np(he,ce.mode,Be),ae.return=ce,ce=ae}return R(ce);case Z:return vt=he._init,$n(ce,ae,vt(he._payload),Be)}if(Xe(he))return at(ce,ae,he,Be);if(E(he))return lt(ce,ae,he,Be);Pl(ce,he)}return typeof he=="string"&&he!==""||typeof he=="number"?(he=""+he,ae!==null&&ae.tag===6?(o(ce,ae.sibling),ae=g(ae,he),ae.return=ce,ce=ae):(o(ce,ae),ae=jp(he,ce.mode,Be),ae.return=ce,ce=ae),R(ce)):o(ce,ae)}return $n}var Cs=Zs(!0),zo=Zs(!1),Fo=ui(null),qa=null,ea=null,wu=null;function Ll(){wu=ea=qa=null}function Hn(t){var r=Fo.current;rn(Fo),t._currentValue=r}function $a(t,r,o){for(;t!==null;){var p=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,p!==null&&(p.childLanes|=r)):p!==null&&(p.childLanes&r)!==r&&(p.childLanes|=r),t===o)break;t=t.return}}function ta(t,r){qa=t,wu=ea=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(rr=!0),t.firstContext=null)}function Br(t){var r=t._currentValue;if(wu!==t)if(t={context:t,memoizedValue:r,next:null},ea===null){if(qa===null)throw Error(d(308));ea=t,qa.dependencies={lanes:0,firstContext:t}}else ea=ea.next=t;return r}var Ts=null;function js(t){Ts===null?Ts=[t]:Ts.push(t)}function Wo(t,r,o,p){var g=r.interleaved;return g===null?(o.next=o,js(r)):(o.next=g.next,g.next=o),r.interleaved=o,Li(t,p)}function Li(t,r){t.lanes|=r;var o=t.alternate;for(o!==null&&(o.lanes|=r),o=t,t=t.return;t!==null;)t.childLanes|=r,o=t.alternate,o!==null&&(o.childLanes|=r),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Qi=!1;function Al(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function na(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ai(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function di(t,r,o){var p=t.updateQueue;if(p===null)return null;if(p=p.shared,(ft&2)!==0){var g=p.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),p.pending=r,Li(t,o)}return g=p.interleaved,g===null?(r.next=r,js(p)):(r.next=g.next,g.next=r),p.interleaved=r,Li(t,o)}function Ho(t,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ca(t,o)}}function Ka(t,r){var o=t.updateQueue,p=t.alternate;if(p!==null&&(p=p.updateQueue,o===p)){var g=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var R={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?g=x=R:x=x.next=R,o=o.next}while(o!==null);x===null?g=x=r:x=x.next=r}else g=x=r;o={baseState:p.baseState,firstBaseUpdate:g,lastBaseUpdate:x,shared:p.shared,effects:p.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=r:t.next=r,o.lastBaseUpdate=r}function Rl(t,r,o,p){var g=t.updateQueue;Qi=!1;var x=g.firstBaseUpdate,R=g.lastBaseUpdate,V=g.shared.pending;if(V!==null){g.shared.pending=null;var ne=V,me=ne.next;ne.next=null,R===null?x=me:R.next=me,R=ne;var Le=t.alternate;Le!==null&&(Le=Le.updateQueue,V=Le.lastBaseUpdate,V!==R&&(V===null?Le.firstBaseUpdate=me:V.next=me,Le.lastBaseUpdate=ne))}if(x!==null){var Me=g.baseState;R=0,Le=me=ne=null,V=x;do{var Ne=V.lane,Qe=V.eventTime;if((p&Ne)===Ne){Le!==null&&(Le=Le.next={eventTime:Qe,lane:0,tag:V.tag,payload:V.payload,callback:V.callback,next:null});e:{var at=t,lt=V;switch(Ne=r,Qe=o,lt.tag){case 1:if(at=lt.payload,typeof at=="function"){Me=at.call(Qe,Me,Ne);break e}Me=at;break e;case 3:at.flags=at.flags&-65537|128;case 0:if(at=lt.payload,Ne=typeof at=="function"?at.call(Qe,Me,Ne):at,Ne==null)break e;Me=H({},Me,Ne);break e;case 2:Qi=!0}}V.callback!==null&&V.lane!==0&&(t.flags|=64,Ne=g.effects,Ne===null?g.effects=[V]:Ne.push(V))}else Qe={eventTime:Qe,lane:Ne,tag:V.tag,payload:V.payload,callback:V.callback,next:null},Le===null?(me=Le=Qe,ne=Me):Le=Le.next=Qe,R|=Ne;if(V=V.next,V===null){if(V=g.shared.pending,V===null)break;Ne=V,V=Ne.next,Ne.next=null,g.lastBaseUpdate=Ne,g.shared.pending=null}}while(!0);if(Le===null&&(ne=Me),g.baseState=ne,g.firstBaseUpdate=me,g.lastBaseUpdate=Le,r=g.shared.interleaved,r!==null){g=r;do R|=g.lane,g=g.next;while(g!==r)}else x===null&&(g.shared.lanes=0);wr|=R,t.lanes=R,t.memoizedState=Me}}function ra(t,r,o){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var p=t[r],g=p.callback;if(g!==null){if(p.callback=null,p=o,typeof g!="function")throw Error(d(191,g));g.call(p)}}}var Ga={},pi=ui(Ga),Ya=ui(Ga),Zi=ui(Ga);function hi(t){if(t===Ga)throw Error(d(174));return t}function ia(t,r){switch(en(Zi,r),en(Ya,t),en(pi,Ga),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:dt(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=dt(r,t)}rn(pi),en(pi,r)}function Ri(){rn(pi),rn(Ya),rn(Zi)}function ku(t){hi(Zi.current);var r=hi(pi.current),o=dt(r,t.type);r!==o&&(en(Ya,t),en(pi,o))}function Su(t){Ya.current===t&&(rn(pi),rn(Ya))}var cn=ui(0);function fi(t){for(var r=t;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Ns=[];function sa(){for(var t=0;t<Ns.length;t++)Ns[t]._workInProgressVersionPrimary=null;Ns.length=0}var Il=B.ReactCurrentDispatcher,Ol=B.ReactCurrentBatchConfig,aa=0,mn=null,Bn=null,It=null,Bo=!1,Uo=!1,qo=0,mp=0;function nr(){throw Error(d(321))}function Dl(t,r){if(r===null)return!1;for(var o=0;o<r.length&&o<t.length;o++)if(!_n(t[o],r[o]))return!1;return!0}function Ml(t,r,o,p,g,x){if(aa=x,mn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Il.current=t===null||t.memoizedState===null?yp:Ou,t=o(p,g),Uo){x=0;do{if(Uo=!1,qo=0,25<=x)throw Error(d(301));x+=1,It=Bn=null,r.updateQueue=null,Il.current=Ko,t=o(p,g)}while(Uo)}if(Il.current=$o,r=Bn!==null&&Bn.next!==null,aa=0,It=Bn=mn=null,Bo=!1,r)throw Error(d(300));return t}function _u(){var t=qo!==0;return qo=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return It===null?mn.memoizedState=It=t:It=It.next=t,It}function Jr(){if(Bn===null){var t=mn.alternate;t=t!==null?t.memoizedState:null}else t=Bn.next;var r=It===null?mn.memoizedState:It.next;if(r!==null)It=r,Bn=t;else{if(t===null)throw Error(d(310));Bn=t,t={memoizedState:Bn.memoizedState,baseState:Bn.baseState,baseQueue:Bn.baseQueue,queue:Bn.queue,next:null},It===null?mn.memoizedState=It=t:It=It.next=t}return It}function Xr(t,r){return typeof r=="function"?r(t):r}function oa(t){var r=Jr(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=Bn,g=p.baseQueue,x=o.pending;if(x!==null){if(g!==null){var R=g.next;g.next=x.next,x.next=R}p.baseQueue=g=x,o.pending=null}if(g!==null){x=g.next,p=p.baseState;var V=R=null,ne=null,me=x;do{var Le=me.lane;if((aa&Le)===Le)ne!==null&&(ne=ne.next={lane:0,action:me.action,hasEagerState:me.hasEagerState,eagerState:me.eagerState,next:null}),p=me.hasEagerState?me.eagerState:t(p,me.action);else{var Me={lane:Le,action:me.action,hasEagerState:me.hasEagerState,eagerState:me.eagerState,next:null};ne===null?(V=ne=Me,R=p):ne=ne.next=Me,mn.lanes|=Le,wr|=Le}me=me.next}while(me!==null&&me!==x);ne===null?R=p:ne.next=V,_n(p,r.memoizedState)||(rr=!0),r.memoizedState=p,r.baseState=R,r.baseQueue=ne,o.lastRenderedState=p}if(t=o.interleaved,t!==null){g=t;do x=g.lane,mn.lanes|=x,wr|=x,g=g.next;while(g!==t)}else g===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Va(t){var r=Jr(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=o.dispatch,g=o.pending,x=r.memoizedState;if(g!==null){o.pending=null;var R=g=g.next;do x=t(x,R.action),R=R.next;while(R!==g);_n(x,r.memoizedState)||(rr=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),o.lastRenderedState=x}return[x,p]}function Ja(){}function Oi(t,r){var o=mn,p=Jr(),g=r(),x=!_n(p.memoizedState,g);if(x&&(p.memoizedState=g,rr=!0),p=p.queue,Nu(la.bind(null,o,p,t),[t]),p.getSnapshot!==r||x||It!==null&&It.memoizedState.tag&1){if(o.flags|=2048,Es(9,Uc.bind(null,o,p,g,r),void 0,null),Mt===null)throw Error(d(349));(aa&30)!==0||Bc(o,r,g)}return g}function Bc(t,r,o){t.flags|=16384,t={getSnapshot:r,value:o},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.stores=[t]):(o=r.stores,o===null?r.stores=[t]:o.push(t))}function Uc(t,r,o,p){r.value=o,r.getSnapshot=p,Cu(r)&&Tu(t)}function la(t,r,o){return o(function(){Cu(r)&&Tu(t)})}function Cu(t){var r=t.getSnapshot;t=t.value;try{var o=r();return!_n(t,o)}catch{return!0}}function Tu(t){var r=Li(t,1);r!==null&&ts(r,t,1,-1)}function ju(t){var r=Ii();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xr,lastRenderedState:t},r.queue=t,t=t.dispatch=Au.bind(null,mn,t),[r.memoizedState,t]}function Es(t,r,o,p){return t={tag:t,create:r,destroy:o,deps:p,next:null},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.lastEffect=t.next=t):(o=r.lastEffect,o===null?r.lastEffect=t.next=t:(p=o.next,o.next=t,t.next=p,r.lastEffect=t)),t}function ua(){return Jr().memoizedState}function Xa(t,r,o,p){var g=Ii();mn.flags|=t,g.memoizedState=Es(1|r,o,void 0,p===void 0?null:p)}function Qa(t,r,o,p){var g=Jr();p=p===void 0?null:p;var x=void 0;if(Bn!==null){var R=Bn.memoizedState;if(x=R.destroy,p!==null&&Dl(p,R.deps)){g.memoizedState=Es(r,o,x,p);return}}mn.flags|=t,g.memoizedState=Es(1|r,o,x,p)}function zl(t,r){return Xa(8390656,8,t,r)}function Nu(t,r){return Qa(2048,8,t,r)}function Za(t,r){return Qa(4,2,t,r)}function Eu(t,r){return Qa(4,4,t,r)}function qc(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function Pu(t,r,o){return o=o!=null?o.concat([t]):null,Qa(4,4,qc.bind(null,r,t),o)}function eo(){}function $c(t,r){var o=Jr();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Dl(r,p[1])?p[0]:(o.memoizedState=[t,r],t)}function Kc(t,r){var o=Jr();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Dl(r,p[1])?p[0]:(t=t(),o.memoizedState=[t,r],t)}function to(t,r,o){return(aa&21)===0?(t.baseState&&(t.baseState=!1,rr=!0),t.memoizedState=o):(_n(o,r)||(o=_a(),mn.lanes|=o,wr|=o,t.baseState=!0),r)}function Gc(t,r){var o=At;At=o!==0&&4>o?o:4,t(!0);var p=Ol.transition;Ol.transition={};try{t(!1),r()}finally{At=o,Ol.transition=p}}function Lu(){return Jr().memoizedState}function gp(t,r,o){var p=so(t);if(o={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null},Ru(t))Yc(r,o);else if(o=Wo(t,r,o,p),o!==null){var g=Ur();ts(o,t,p,g),Iu(o,r,p)}}function Au(t,r,o){var p=so(t),g={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null};if(Ru(t))Yc(r,g);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var R=r.lastRenderedState,V=x(R,o);if(g.hasEagerState=!0,g.eagerState=V,_n(V,R)){var ne=r.interleaved;ne===null?(g.next=g,js(r)):(g.next=ne.next,ne.next=g),r.interleaved=g;return}}catch{}finally{}o=Wo(t,r,g,p),o!==null&&(g=Ur(),ts(o,t,p,g),Iu(o,r,p))}}function Ru(t){var r=t.alternate;return t===mn||r!==null&&r===mn}function Yc(t,r){Uo=Bo=!0;var o=t.pending;o===null?r.next=r:(r.next=o.next,o.next=r),t.pending=r}function Iu(t,r,o){if((o&4194240)!==0){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ca(t,o)}}var $o={readContext:Br,useCallback:nr,useContext:nr,useEffect:nr,useImperativeHandle:nr,useInsertionEffect:nr,useLayoutEffect:nr,useMemo:nr,useReducer:nr,useRef:nr,useState:nr,useDebugValue:nr,useDeferredValue:nr,useTransition:nr,useMutableSource:nr,useSyncExternalStore:nr,useId:nr,unstable_isNewReconciler:!1},yp={readContext:Br,useCallback:function(t,r){return Ii().memoizedState=[t,r===void 0?null:r],t},useContext:Br,useEffect:zl,useImperativeHandle:function(t,r,o){return o=o!=null?o.concat([t]):null,Xa(4194308,4,qc.bind(null,r,t),o)},useLayoutEffect:function(t,r){return Xa(4194308,4,t,r)},useInsertionEffect:function(t,r){return Xa(4,2,t,r)},useMemo:function(t,r){var o=Ii();return r=r===void 0?null:r,t=t(),o.memoizedState=[t,r],t},useReducer:function(t,r,o){var p=Ii();return r=o!==void 0?o(r):r,p.memoizedState=p.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},p.queue=t,t=t.dispatch=gp.bind(null,mn,t),[p.memoizedState,t]},useRef:function(t){var r=Ii();return t={current:t},r.memoizedState=t},useState:ju,useDebugValue:eo,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=ju(!1),r=t[0];return t=Gc.bind(null,t[1]),Ii().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,o){var p=mn,g=Ii();if(sn){if(o===void 0)throw Error(d(407));o=o()}else{if(o=r(),Mt===null)throw Error(d(349));(aa&30)!==0||Bc(p,r,o)}g.memoizedState=o;var x={value:o,getSnapshot:r};return g.queue=x,zl(la.bind(null,p,x,t),[t]),p.flags|=2048,Es(9,Uc.bind(null,p,x,o,r),void 0,null),o},useId:function(){var t=Ii(),r=Mt.identifierPrefix;if(sn){var o=Pi,p=ci;o=(p&~(1<<32-xe(p)-1)).toString(32)+o,r=":"+r+"R"+o,o=qo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=mp++,r=":"+r+"r"+o.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},Ou={readContext:Br,useCallback:$c,useContext:Br,useEffect:Nu,useImperativeHandle:Pu,useInsertionEffect:Za,useLayoutEffect:Eu,useMemo:Kc,useReducer:oa,useRef:ua,useState:function(){return oa(Xr)},useDebugValue:eo,useDeferredValue:function(t){var r=Jr();return to(r,Bn.memoizedState,t)},useTransition:function(){var t=oa(Xr)[0],r=Jr().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Lu,unstable_isNewReconciler:!1},Ko={readContext:Br,useCallback:$c,useContext:Br,useEffect:Nu,useImperativeHandle:Pu,useInsertionEffect:Za,useLayoutEffect:Eu,useMemo:Kc,useReducer:Va,useRef:ua,useState:function(){return Va(Xr)},useDebugValue:eo,useDeferredValue:function(t){var r=Jr();return Bn===null?r.memoizedState=t:to(r,Bn.memoizedState,t)},useTransition:function(){var t=Va(Xr)[0],r=Jr().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Lu,unstable_isNewReconciler:!1};function gr(t,r){if(t&&t.defaultProps){r=H({},r),t=t.defaultProps;for(var o in t)r[o]===void 0&&(r[o]=t[o]);return r}return r}function Du(t,r,o,p){r=t.memoizedState,o=o(p,r),o=o==null?r:H({},r,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Go={isMounted:function(t){return(t=t._reactInternals)?Dn(t)===t:!1},enqueueSetState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.payload=r,o!=null&&(x.callback=o),r=di(t,x,g),r!==null&&(ts(r,t,g,p),Ho(r,t,g))},enqueueReplaceState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.tag=1,x.payload=r,o!=null&&(x.callback=o),r=di(t,x,g),r!==null&&(ts(r,t,g,p),Ho(r,t,g))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var o=Ur(),p=so(t),g=Ai(o,p);g.tag=2,r!=null&&(g.callback=r),r=di(t,g,p),r!==null&&(ts(r,t,p,o),Ho(r,t,p))}};function Vc(t,r,o,p,g,x,R){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(p,x,R):r.prototype&&r.prototype.isPureReactComponent?!Aa(o,p)||!Aa(g,x):!0}function Jc(t,r,o){var p=!1,g=ks,x=r.contextType;return typeof x=="object"&&x!==null?x=Br(x):(g=or(r)?Xi:Jn.current,p=r.contextTypes,x=(p=p!=null)?za(t,g):ks),r=new r(o,x),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Go,t.stateNode=r,r._reactInternals=t,p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=g,t.__reactInternalMemoizedMaskedChildContext=x),r}function Xc(t,r,o,p){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,p),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,p),r.state!==t&&Go.enqueueReplaceState(r,r.state,null)}function Mu(t,r,o,p){var g=t.stateNode;g.props=o,g.state=t.memoizedState,g.refs={},Al(t);var x=r.contextType;typeof x=="object"&&x!==null?g.context=Br(x):(x=or(r)?Xi:Jn.current,g.context=za(t,x)),g.state=t.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Du(t,r,x,o),g.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&Go.enqueueReplaceState(g,g.state,null),Rl(t,o,g,p),g.state=t.memoizedState),typeof g.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,r){try{var o="",p=r;do o+=$e(p),p=p.return;while(p);var g=o}catch(x){g=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:r,stack:g,digest:null}}function zu(t,r,o){return{value:t,source:null,stack:o??null,digest:r??null}}function Fu(t,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var Qc=typeof WeakMap=="function"?WeakMap:Map;function Fl(t,r,o){o=Ai(-1,o),o.tag=3,o.payload={element:null};var p=r.value;return o.callback=function(){sd||(sd=!0,xp=p),Fu(t,r)},o}function Wu(t,r,o){o=Ai(-1,o),o.tag=3;var p=t.type.getDerivedStateFromError;if(typeof p=="function"){var g=r.value;o.payload=function(){return p(g)},o.callback=function(){Fu(t,r)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Fu(t,r),typeof p!="function"&&(ro===null?ro=new Set([this]):ro.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),o}function Zc(t,r,o){var p=t.pingCache;if(p===null){p=t.pingCache=new Qc;var g=new Set;p.set(r,g)}else g=p.get(r),g===void 0&&(g=new Set,p.set(r,g));g.has(o)||(g.add(o),t=Pg.bind(null,t,r,o),r.then(t,t))}function Hu(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function da(t,r,o,p,g){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Ai(-1,1),r.tag=2,di(o,r,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=g,t)}var ed=B.ReactCurrentOwner,rr=!1;function yr(t,r,o,p){r.child=t===null?zo(r,null,o,p):Cs(r,t.child,o,p)}function td(t,r,o,p,g){o=o.render;var x=r.ref;return ta(r,g),p=Ml(t,r,o,p,x,g),o=_u(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Er(t,r,g)):(sn&&o&&Qs(r),r.flags|=1,yr(t,r,p,g),r.child)}function nd(t,r,o,p,g){if(t===null){var x=o.type;return typeof x=="function"&&!Tp(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=x,tn(t,r,x,p,g)):(t=dd(o.type,null,p,r,r.mode,g),t.ref=r.ref,t.return=r,r.child=t)}if(x=t.child,(t.lanes&g)===0){var R=x.memoizedProps;if(o=o.compare,o=o!==null?o:Aa,o(R,p)&&t.ref===r.ref)return Er(t,r,g)}return r.flags|=1,t=oo(x,p),t.ref=r.ref,t.return=r,r.child=t}function tn(t,r,o,p,g){if(t!==null){var x=t.memoizedProps;if(Aa(x,p)&&t.ref===r.ref)if(rr=!1,r.pendingProps=p=x,(t.lanes&g)!==0)(t.flags&131072)!==0&&(rr=!0);else return r.lanes=t.lanes,Er(t,r,g)}return pa(t,r,o,p,g)}function rd(t,r,o){var p=r.pendingProps,g=p.children,x=t!==null?t.memoizedState:null;if(p.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},en(br,$t),$t|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,en(br,$t),$t|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},p=x!==null?x.baseLanes:o,en(br,$t),$t|=p}else x!==null?(p=x.baseLanes|o,r.memoizedState=null):p=o,en(br,$t),$t|=p;return yr(t,r,g,o),r.child}function Wl(t,r){var o=r.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function pa(t,r,o,p,g){var x=or(o)?Xi:Jn.current;return x=za(r,x),ta(r,g),o=Ml(t,r,o,p,x,g),p=_u(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Er(t,r,g)):(sn&&p&&Qs(r),r.flags|=1,yr(t,r,o,g),r.child)}function Qr(t,r,o,p,g){if(or(o)){var x=!0;Wa(r)}else x=!1;if(ta(r,g),r.stateNode===null)Gl(t,r),Jc(r,o,p),Mu(r,o,p,g),p=!0;else if(t===null){var R=r.stateNode,V=r.memoizedProps;R.props=V;var ne=R.context,me=o.contextType;typeof me=="object"&&me!==null?me=Br(me):(me=or(o)?Xi:Jn.current,me=za(r,me));var Le=o.getDerivedStateFromProps,Me=typeof Le=="function"||typeof R.getSnapshotBeforeUpdate=="function";Me||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(V!==p||ne!==me)&&Xc(r,R,p,me),Qi=!1;var Ne=r.memoizedState;R.state=Ne,Rl(r,p,R,g),ne=r.memoizedState,V!==p||Ne!==ne||fr.current||Qi?(typeof Le=="function"&&(Du(r,o,Le,p),ne=r.memoizedState),(V=Qi||Vc(r,o,V,p,Ne,ne,me))?(Me||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=p,r.memoizedState=ne),R.props=p,R.state=ne,R.context=me,p=V):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),p=!1)}else{R=r.stateNode,na(t,r),V=r.memoizedProps,me=r.type===r.elementType?V:gr(r.type,V),R.props=me,Me=r.pendingProps,Ne=R.context,ne=o.contextType,typeof ne=="object"&&ne!==null?ne=Br(ne):(ne=or(o)?Xi:Jn.current,ne=za(r,ne));var Qe=o.getDerivedStateFromProps;(Le=typeof Qe=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(V!==Me||Ne!==ne)&&Xc(r,R,p,ne),Qi=!1,Ne=r.memoizedState,R.state=Ne,Rl(r,p,R,g);var at=r.memoizedState;V!==Me||Ne!==at||fr.current||Qi?(typeof Qe=="function"&&(Du(r,o,Qe,p),at=r.memoizedState),(me=Qi||Vc(r,o,me,p,Ne,at,ne)||!1)?(Le||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(p,at,ne),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(p,at,ne)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||V===t.memoizedProps&&Ne===t.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||V===t.memoizedProps&&Ne===t.memoizedState||(r.flags|=1024),r.memoizedProps=p,r.memoizedState=at),R.props=p,R.state=at,R.context=ne,p=me):(typeof R.componentDidUpdate!="function"||V===t.memoizedProps&&Ne===t.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||V===t.memoizedProps&&Ne===t.memoizedState||(r.flags|=1024),p=!1)}return no(t,r,o,p,x,g)}function no(t,r,o,p,g,x){Wl(t,r);var R=(r.flags&128)!==0;if(!p&&!R)return g&&xu(r,o,!1),Er(t,r,x);p=r.stateNode,ed.current=r;var V=R&&typeof o.getDerivedStateFromError!="function"?null:p.render();return r.flags|=1,t!==null&&R?(r.child=Cs(r,t.child,null,x),r.child=Cs(r,null,V,x)):yr(t,r,V,x),r.memoizedState=p.state,g&&xu(r,o,!0),r.child}function Hl(t){var r=t.stateNode;r.pendingContext?yu(t,r.pendingContext,r.pendingContext!==r.context):r.context&&yu(t,r.context,!1),ia(t,r.containerInfo)}function Bu(t,r,o,p,g){return Ba(),Ua(g),r.flags|=256,yr(t,r,o,p),r.child}var Bl={dehydrated:null,treeContext:null,retryLane:0};function Ul(t){return{baseLanes:t,cachePool:null,transitions:null}}function ql(t,r,o){var p=r.pendingProps,g=cn.current,x=!1,R=(r.flags&128)!==0,V;if((V=R)||(V=t!==null&&t.memoizedState===null?!1:(g&2)!==0),V?(x=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(g|=1),en(cn,g&1),t===null)return El(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=p.children,t=p.fallback,x?(p=r.mode,x=r.child,R={mode:"hidden",children:R},(p&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=pd(R,p,0,null),t=el(t,p,o,null),x.return=r,t.return=r,x.sibling=t,r.child=x,r.child.memoizedState=Ul(o),r.memoizedState=Bl,t):$l(r,R));if(g=t.memoizedState,g!==null&&(V=g.dehydrated,V!==null))return Uu(t,r,R,p,V,g,o);if(x){x=p.fallback,R=r.mode,g=t.child,V=g.sibling;var ne={mode:"hidden",children:p.children};return(R&1)===0&&r.child!==g?(p=r.child,p.childLanes=0,p.pendingProps=ne,r.deletions=null):(p=oo(g,ne),p.subtreeFlags=g.subtreeFlags&14680064),V!==null?x=oo(V,x):(x=el(x,R,o,null),x.flags|=2),x.return=r,p.return=r,p.sibling=x,r.child=p,p=x,x=r.child,R=t.child.memoizedState,R=R===null?Ul(o):{baseLanes:R.baseLanes|o,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=t.childLanes&~o,r.memoizedState=Bl,p}return x=t.child,t=x.sibling,p=oo(x,{mode:"visible",children:p.children}),(r.mode&1)===0&&(p.lanes=o),p.return=r,p.sibling=null,t!==null&&(o=r.deletions,o===null?(r.deletions=[t],r.flags|=16):o.push(t)),r.child=p,r.memoizedState=null,p}function $l(t,r){return r=pd({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Kl(t,r,o,p){return p!==null&&Ua(p),Cs(r,t.child,null,o),t=$l(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function Uu(t,r,o,p,g,x,R){if(o)return r.flags&256?(r.flags&=-257,p=zu(Error(d(422))),Kl(t,r,R,p)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(x=p.fallback,g=r.mode,p=pd({mode:"visible",children:p.children},g,0,null),x=el(x,g,R,null),x.flags|=2,p.return=r,x.return=r,p.sibling=x,r.child=p,(r.mode&1)!==0&&Cs(r,t.child,null,R),r.child.memoizedState=Ul(R),r.memoizedState=Bl,x);if((r.mode&1)===0)return Kl(t,r,R,null);if(g.data==="$!"){if(p=g.nextSibling&&g.nextSibling.dataset,p)var V=p.dgst;return p=V,x=Error(d(419)),p=zu(x,p,void 0),Kl(t,r,R,p)}if(V=(R&t.childLanes)!==0,rr||V){if(p=Mt,p!==null){switch(R&-R){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(p.suspendedLanes|R))!==0?0:g,g!==0&&g!==x.retryLane&&(x.retryLane=g,Li(t,g),ts(p,t,g,-1))}return Cp(),p=zu(Error(d(421))),Kl(t,r,R,p)}return g.data==="$?"?(r.flags|=128,r.child=t.child,r=Lg.bind(null,t),g._reactRetry=r,null):(t=x.treeContext,Ln=bs(g.nextSibling),mr=r,sn=!0,Vr=null,t!==null&&(Fn[Wn++]=ci,Fn[Wn++]=Pi,Fn[Wn++]=_s,ci=t.id,Pi=t.overflow,_s=r),r=$l(r,p.children),r.flags|=4096,r)}function qu(t,r,o){t.lanes|=r;var p=t.alternate;p!==null&&(p.lanes|=r),$a(t.return,r,o)}function Ot(t,r,o,p,g){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:p,tail:o,tailMode:g}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=p,x.tail=o,x.tailMode=g)}function $u(t,r,o){var p=r.pendingProps,g=p.revealOrder,x=p.tail;if(yr(t,r,p.children,o),p=cn.current,(p&2)!==0)p=p&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qu(t,o,r);else if(t.tag===19)qu(t,o,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}p&=1}if(en(cn,p),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(o=r.child,g=null;o!==null;)t=o.alternate,t!==null&&fi(t)===null&&(g=o),o=o.sibling;o=g,o===null?(g=r.child,r.child=null):(g=o.sibling,o.sibling=null),Ot(r,!1,g,o,x);break;case"backwards":for(o=null,g=r.child,r.child=null;g!==null;){if(t=g.alternate,t!==null&&fi(t)===null){r.child=g;break}t=g.sibling,g.sibling=o,o=g,g=t}Ot(r,!0,o,null,x);break;case"together":Ot(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Gl(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function Er(t,r,o){if(t!==null&&(r.dependencies=t.dependencies),wr|=r.lanes,(o&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(d(153));if(r.child!==null){for(t=r.child,o=oo(t,t.pendingProps),r.child=o,o.return=r;t.sibling!==null;)t=t.sibling,o=o.sibling=oo(t,t.pendingProps),o.return=r;o.sibling=null}return r.child}function vp(t,r,o){switch(r.tag){case 3:Hl(r),Ba();break;case 5:ku(r);break;case 1:or(r.type)&&Wa(r);break;case 4:ia(r,r.stateNode.containerInfo);break;case 10:var p=r.type._context,g=r.memoizedProps.value;en(Fo,p._currentValue),p._currentValue=g;break;case 13:if(p=r.memoizedState,p!==null)return p.dehydrated!==null?(en(cn,cn.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?ql(t,r,o):(en(cn,cn.current&1),t=Er(t,r,o),t!==null?t.sibling:null);en(cn,cn.current&1);break;case 19:if(p=(o&r.childLanes)!==0,(t.flags&128)!==0){if(p)return $u(t,r,o);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),en(cn,cn.current),p)break;return null;case 22:case 23:return r.lanes=0,rd(t,r,o)}return Er(t,r,o)}var Yo,Ku,gn,id;Yo=function(t,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ku=function(){},gn=function(t,r,o,p){var g=t.memoizedProps;if(g!==p){t=r.stateNode,hi(pi.current);var x=null;switch(o){case"input":g=Ut(t,g),p=Ut(t,p),x=[];break;case"select":g=H({},g,{value:void 0}),p=H({},p,{value:void 0}),x=[];break;case"textarea":g=ue(t,g),p=ue(t,p),x=[];break;default:typeof g.onClick!="function"&&typeof p.onClick=="function"&&(t.onclick=xs)}yi(o,p);var R;o=null;for(me in g)if(!p.hasOwnProperty(me)&&g.hasOwnProperty(me)&&g[me]!=null)if(me==="style"){var V=g[me];for(R in V)V.hasOwnProperty(R)&&(o||(o={}),o[R]="")}else me!=="dangerouslySetInnerHTML"&&me!=="children"&&me!=="suppressContentEditableWarning"&&me!=="suppressHydrationWarning"&&me!=="autoFocus"&&(m.hasOwnProperty(me)?x||(x=[]):(x=x||[]).push(me,null));for(me in p){var ne=p[me];if(V=g!=null?g[me]:void 0,p.hasOwnProperty(me)&&ne!==V&&(ne!=null||V!=null))if(me==="style")if(V){for(R in V)!V.hasOwnProperty(R)||ne&&ne.hasOwnProperty(R)||(o||(o={}),o[R]="");for(R in ne)ne.hasOwnProperty(R)&&V[R]!==ne[R]&&(o||(o={}),o[R]=ne[R])}else o||(x||(x=[]),x.push(me,o)),o=ne;else me==="dangerouslySetInnerHTML"?(ne=ne?ne.__html:void 0,V=V?V.__html:void 0,ne!=null&&V!==ne&&(x=x||[]).push(me,ne)):me==="children"?typeof ne!="string"&&typeof ne!="number"||(x=x||[]).push(me,""+ne):me!=="suppressContentEditableWarning"&&me!=="suppressHydrationWarning"&&(m.hasOwnProperty(me)?(ne!=null&&me==="onScroll"&&Ht("scroll",t),x||V===ne||(x=[])):(x=x||[]).push(me,ne))}o&&(x=x||[]).push("style",o);var me=x;(r.updateQueue=me)&&(r.flags|=4)}},id=function(t,r,o,p){o!==p&&(r.flags|=4)};function Vo(t,r){if(!sn)switch(t.tailMode){case"hidden":r=t.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var p=null;o!==null;)o.alternate!==null&&(p=o),o=o.sibling;p===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:p.sibling=null}}function lr(t){var r=t.alternate!==null&&t.alternate.child===t.child,o=0,p=0;if(r)for(var g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags&14680064,p|=g.flags&14680064,g.return=t,g=g.sibling;else for(g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags,p|=g.flags,g.return=t,g=g.sibling;return t.subtreeFlags|=p,t.childLanes=o,r}function Yl(t,r,o){var p=r.pendingProps;switch(Nl(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lr(r),null;case 1:return or(r.type)&&Fa(),lr(r),null;case 3:return p=r.stateNode,Ri(),rn(fr),rn(Jn),sa(),p.pendingContext&&(p.context=p.pendingContext,p.pendingContext=null),(t===null||t.child===null)&&(Do(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Vr!==null&&(kp(Vr),Vr=null))),Ku(t,r),lr(r),null;case 5:Su(r);var g=hi(Zi.current);if(o=r.type,t!==null&&r.stateNode!=null)gn(t,r,o,p,g),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!p){if(r.stateNode===null)throw Error(d(166));return lr(r),null}if(t=hi(pi.current),Do(r)){p=r.stateNode,o=r.type;var x=r.memoizedProps;switch(p[Ni]=r,p[Ro]=x,t=(r.mode&1)!==0,o){case"dialog":Ht("cancel",p),Ht("close",p);break;case"iframe":case"object":case"embed":Ht("load",p);break;case"video":case"audio":for(g=0;g<$s.length;g++)Ht($s[g],p);break;case"source":Ht("error",p);break;case"img":case"image":case"link":Ht("error",p),Ht("load",p);break;case"details":Ht("toggle",p);break;case"input":Tt(p,x),Ht("invalid",p);break;case"select":p._wrapperState={wasMultiple:!!x.multiple},Ht("invalid",p);break;case"textarea":we(p,x),Ht("invalid",p)}yi(o,x),g=null;for(var R in x)if(x.hasOwnProperty(R)){var V=x[R];R==="children"?typeof V=="string"?p.textContent!==V&&(x.suppressHydrationWarning!==!0&&Lo(p.textContent,V,t),g=["children",V]):typeof V=="number"&&p.textContent!==""+V&&(x.suppressHydrationWarning!==!0&&Lo(p.textContent,V,t),g=["children",""+V]):m.hasOwnProperty(R)&&V!=null&&R==="onScroll"&&Ht("scroll",p)}switch(o){case"input":Ge(p),ot(p,x,!0);break;case"textarea":Ge(p),kt(p);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(p.onclick=xs)}p=g,r.updateQueue=p,p!==null&&(r.flags|=4)}else{R=g.nodeType===9?g:g.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ke(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=R.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof p.is=="string"?t=R.createElement(o,{is:p.is}):(t=R.createElement(o),o==="select"&&(R=t,p.multiple?R.multiple=!0:p.size&&(R.size=p.size))):t=R.createElementNS(t,o),t[Ni]=r,t[Ro]=p,Yo(t,r,!1,!1),r.stateNode=t;e:{switch(R=wt(o,p),o){case"dialog":Ht("cancel",t),Ht("close",t),g=p;break;case"iframe":case"object":case"embed":Ht("load",t),g=p;break;case"video":case"audio":for(g=0;g<$s.length;g++)Ht($s[g],t);g=p;break;case"source":Ht("error",t),g=p;break;case"img":case"image":case"link":Ht("error",t),Ht("load",t),g=p;break;case"details":Ht("toggle",t),g=p;break;case"input":Tt(t,p),g=Ut(t,p),Ht("invalid",t);break;case"option":g=p;break;case"select":t._wrapperState={wasMultiple:!!p.multiple},g=H({},p,{value:void 0}),Ht("invalid",t);break;case"textarea":we(t,p),g=ue(t,p),Ht("invalid",t);break;default:g=p}yi(o,g),V=g;for(x in V)if(V.hasOwnProperty(x)){var ne=V[x];x==="style"?Lr(t,ne):x==="dangerouslySetInnerHTML"?(ne=ne?ne.__html:void 0,ne!=null&&_t(t,ne)):x==="children"?typeof ne=="string"?(o!=="textarea"||ne!=="")&&yt(t,ne):typeof ne=="number"&&yt(t,""+ne):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(m.hasOwnProperty(x)?ne!=null&&x==="onScroll"&&Ht("scroll",t):ne!=null&&W(t,x,ne,R))}switch(o){case"input":Ge(t),ot(t,p,!1);break;case"textarea":Ge(t),kt(t);break;case"option":p.value!=null&&t.setAttribute("value",""+qe(p.value));break;case"select":t.multiple=!!p.multiple,x=p.value,x!=null?rt(t,!!p.multiple,x,!1):p.defaultValue!=null&&rt(t,!!p.multiple,p.defaultValue,!0);break;default:typeof g.onClick=="function"&&(t.onclick=xs)}switch(o){case"button":case"input":case"select":case"textarea":p=!!p.autoFocus;break e;case"img":p=!0;break e;default:p=!1}}p&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return lr(r),null;case 6:if(t&&r.stateNode!=null)id(t,r,t.memoizedProps,p);else{if(typeof p!="string"&&r.stateNode===null)throw Error(d(166));if(o=hi(Zi.current),hi(pi.current),Do(r)){if(p=r.stateNode,o=r.memoizedProps,p[Ni]=r,(x=p.nodeValue!==o)&&(t=mr,t!==null))switch(t.tag){case 3:Lo(p.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Lo(p.nodeValue,o,(t.mode&1)!==0)}x&&(r.flags|=4)}else p=(o.nodeType===9?o:o.ownerDocument).createTextNode(p),p[Ni]=r,r.stateNode=p}return lr(r),null;case 13:if(rn(cn),p=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(sn&&Ln!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Wc(),Ba(),r.flags|=98560,x=!1;else if(x=Do(r),p!==null&&p.dehydrated!==null){if(t===null){if(!x)throw Error(d(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(d(317));x[Ni]=r}else Ba(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;lr(r),x=!1}else Vr!==null&&(kp(Vr),Vr=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(p=p!==null,p!==(t!==null&&t.memoizedState!==null)&&p&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(cn.current&1)!==0?Pt===0&&(Pt=3):Cp())),r.updateQueue!==null&&(r.flags|=4),lr(r),null);case 4:return Ri(),Ku(t,r),t===null&&ys(r.stateNode.containerInfo),lr(r),null;case 10:return Hn(r.type._context),lr(r),null;case 17:return or(r.type)&&Fa(),lr(r),null;case 19:if(rn(cn),x=r.memoizedState,x===null)return lr(r),null;if(p=(r.flags&128)!==0,R=x.rendering,R===null)if(p)Vo(x,!1);else{if(Pt!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(R=fi(t),R!==null){for(r.flags|=128,Vo(x,!1),p=R.updateQueue,p!==null&&(r.updateQueue=p,r.flags|=4),r.subtreeFlags=0,p=o,o=r.child;o!==null;)x=o,t=p,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,t=R.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return en(cn,cn.current&1|2),r.child}t=t.sibling}x.tail!==null&&mt()>Vl&&(r.flags|=128,p=!0,Vo(x,!1),r.lanes=4194304)}else{if(!p)if(t=fi(R),t!==null){if(r.flags|=128,p=!0,o=t.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),Vo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!sn)return lr(r),null}else 2*mt()-x.renderingStartTime>Vl&&o!==1073741824&&(r.flags|=128,p=!0,Vo(x,!1),r.lanes=4194304);x.isBackwards?(R.sibling=r.child,r.child=R):(o=x.last,o!==null?o.sibling=R:r.child=R,x.last=R)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=mt(),r.sibling=null,o=cn.current,en(cn,p?o&1|2:o&1),r):(lr(r),null);case 22:case 23:return _p(),p=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==p&&(r.flags|=8192),p&&(r.mode&1)!==0?($t&1073741824)!==0&&(lr(r),r.subtreeFlags&6&&(r.flags|=8192)):lr(r),null;case 24:return null;case 25:return null}throw Error(d(156,r.tag))}function e(t,r){switch(Nl(r),r.tag){case 1:return or(r.type)&&Fa(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Ri(),rn(fr),rn(Jn),sa(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return Su(r),null;case 13:if(rn(cn),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(d(340));Ba()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return rn(cn),null;case 4:return Ri(),null;case 10:return Hn(r.type._context),null;case 22:case 23:return _p(),null;case 24:return null;default:return null}}var n=!1,s=!1,i=typeof WeakSet=="function"?WeakSet:Set,a=null;function h(t,r){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(p){Rn(t,r,p)}else o.current=null}function y(t,r,o){try{o()}catch(p){Rn(t,r,p)}}var b=!1;function S(t,r){if(_l=_i,t=hu(),So(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var p=o.getSelection&&o.getSelection();if(p&&p.rangeCount!==0){o=p.anchorNode;var g=p.anchorOffset,x=p.focusNode;p=p.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var R=0,V=-1,ne=-1,me=0,Le=0,Me=t,Ne=null;t:for(;;){for(var Qe;Me!==o||g!==0&&Me.nodeType!==3||(V=R+g),Me!==x||p!==0&&Me.nodeType!==3||(ne=R+p),Me.nodeType===3&&(R+=Me.nodeValue.length),(Qe=Me.firstChild)!==null;)Ne=Me,Me=Qe;for(;;){if(Me===t)break t;if(Ne===o&&++me===g&&(V=R),Ne===x&&++Le===p&&(ne=R),(Qe=Me.nextSibling)!==null)break;Me=Ne,Ne=Me.parentNode}Me=Qe}o=V===-1||ne===-1?null:{start:V,end:ne}}else o=null}o=o||{start:0,end:0}}else o=null;for(Yi={focusedElem:t,selectionRange:o},_i=!1,a=r;a!==null;)if(r=a,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,a=t;else for(;a!==null;){r=a;try{var at=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(at!==null){var lt=at.memoizedProps,$n=at.memoizedState,ce=r.stateNode,ae=ce.getSnapshotBeforeUpdate(r.elementType===r.type?lt:gr(r.type,lt),$n);ce.__reactInternalSnapshotBeforeUpdate=ae}break;case 3:var he=r.stateNode.containerInfo;he.nodeType===1?he.textContent="":he.nodeType===9&&he.documentElement&&he.removeChild(he.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(Be){Rn(r,r.return,Be)}if(t=r.sibling,t!==null){t.return=r.return,a=t;break}a=r.return}return at=b,b=!1,at}function j(t,r,o){var p=r.updateQueue;if(p=p!==null?p.lastEffect:null,p!==null){var g=p=p.next;do{if((g.tag&t)===t){var x=g.destroy;g.destroy=void 0,x!==void 0&&y(r,o,x)}g=g.next}while(g!==p)}}function F(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&t)===t){var p=o.create;o.destroy=p()}o=o.next}while(o!==r)}}function G(t){var r=t.ref;if(r!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof r=="function"?r(t):r.current=t}}function oe(t){var r=t.alternate;r!==null&&(t.alternate=null,oe(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[Ni],delete r[Ro],delete r[gu],delete r[hp],delete r[fp])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function re(t){return t.tag===5||t.tag===3||t.tag===4}function ye(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||re(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _e(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(t,r):o.insertBefore(t,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(t,o)):(r=o,r.appendChild(t)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=xs));else if(p!==4&&(t=t.child,t!==null))for(_e(t,r,o),t=t.sibling;t!==null;)_e(t,r,o),t=t.sibling}function Pe(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.insertBefore(t,r):o.appendChild(t);else if(p!==4&&(t=t.child,t!==null))for(Pe(t,r,o),t=t.sibling;t!==null;)Pe(t,r,o),t=t.sibling}var Te=null,He=!1;function ze(t,r,o){for(o=o.child;o!==null;)Ye(t,r,o),o=o.sibling}function Ye(t,r,o){if(L&&typeof L.onCommitFiberUnmount=="function")try{L.onCommitFiberUnmount(Mn,o)}catch{}switch(o.tag){case 5:s||h(o,r);case 6:var p=Te,g=He;Te=null,ze(t,r,o),Te=p,He=g,Te!==null&&(He?(t=Te,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Te.removeChild(o.stateNode));break;case 18:Te!==null&&(He?(t=Te,o=o.stateNode,t.nodeType===8?Cl(t.parentNode,o):t.nodeType===1&&Cl(t,o),Wi(t)):Cl(Te,o.stateNode));break;case 4:p=Te,g=He,Te=o.stateNode.containerInfo,He=!0,ze(t,r,o),Te=p,He=g;break;case 0:case 11:case 14:case 15:if(!s&&(p=o.updateQueue,p!==null&&(p=p.lastEffect,p!==null))){g=p=p.next;do{var x=g,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&y(o,r,R),g=g.next}while(g!==p)}ze(t,r,o);break;case 1:if(!s&&(h(o,r),p=o.stateNode,typeof p.componentWillUnmount=="function"))try{p.props=o.memoizedProps,p.state=o.memoizedState,p.componentWillUnmount()}catch(V){Rn(o,r,V)}ze(t,r,o);break;case 21:ze(t,r,o);break;case 22:o.mode&1?(s=(p=s)||o.memoizedState!==null,ze(t,r,o),s=p):ze(t,r,o);break;default:ze(t,r,o)}}function pt(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new i),r.forEach(function(p){var g=Ag.bind(null,t,p);o.has(p)||(o.add(p),p.then(g,g))})}}function Je(t,r){var o=r.deletions;if(o!==null)for(var p=0;p<o.length;p++){var g=o[p];try{var x=t,R=r,V=R;e:for(;V!==null;){switch(V.tag){case 5:Te=V.stateNode,He=!1;break e;case 3:Te=V.stateNode.containerInfo,He=!0;break e;case 4:Te=V.stateNode.containerInfo,He=!0;break e}V=V.return}if(Te===null)throw Error(d(160));Ye(x,R,g),Te=null,He=!1;var ne=g.alternate;ne!==null&&(ne.return=null),g.return=null}catch(me){Rn(g,r,me)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)St(r,t),r=r.sibling}function St(t,r){var o=t.alternate,p=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Je(r,t),Et(t),p&4){try{j(3,t,t.return),F(3,t)}catch(lt){Rn(t,t.return,lt)}try{j(5,t,t.return)}catch(lt){Rn(t,t.return,lt)}}break;case 1:Je(r,t),Et(t),p&512&&o!==null&&h(o,o.return);break;case 5:if(Je(r,t),Et(t),p&512&&o!==null&&h(o,o.return),t.flags&32){var g=t.stateNode;try{yt(g,"")}catch(lt){Rn(t,t.return,lt)}}if(p&4&&(g=t.stateNode,g!=null)){var x=t.memoizedProps,R=o!==null?o.memoizedProps:x,V=t.type,ne=t.updateQueue;if(t.updateQueue=null,ne!==null)try{V==="input"&&x.type==="radio"&&x.name!=null&&tt(g,x),wt(V,R);var me=wt(V,x);for(R=0;R<ne.length;R+=2){var Le=ne[R],Me=ne[R+1];Le==="style"?Lr(g,Me):Le==="dangerouslySetInnerHTML"?_t(g,Me):Le==="children"?yt(g,Me):W(g,Le,Me,me)}switch(V){case"input":nt(g,x);break;case"textarea":fe(g,x);break;case"select":var Ne=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!x.multiple;var Qe=x.value;Qe!=null?rt(g,!!x.multiple,Qe,!1):Ne!==!!x.multiple&&(x.defaultValue!=null?rt(g,!!x.multiple,x.defaultValue,!0):rt(g,!!x.multiple,x.multiple?[]:"",!1))}g[Ro]=x}catch(lt){Rn(t,t.return,lt)}}break;case 6:if(Je(r,t),Et(t),p&4){if(t.stateNode===null)throw Error(d(162));g=t.stateNode,x=t.memoizedProps;try{g.nodeValue=x}catch(lt){Rn(t,t.return,lt)}}break;case 3:if(Je(r,t),Et(t),p&4&&o!==null&&o.memoizedState.isDehydrated)try{Wi(r.containerInfo)}catch(lt){Rn(t,t.return,lt)}break;case 4:Je(r,t),Et(t);break;case 13:Je(r,t),Et(t),g=t.child,g.flags&8192&&(x=g.memoizedState!==null,g.stateNode.isHidden=x,!x||g.alternate!==null&&g.alternate.memoizedState!==null||(Jo=mt())),p&4&&pt(t);break;case 22:if(Le=o!==null&&o.memoizedState!==null,t.mode&1?(s=(me=s)||Le,Je(r,t),s=me):Je(r,t),Et(t),p&8192){if(me=t.memoizedState!==null,(t.stateNode.isHidden=me)&&!Le&&(t.mode&1)!==0)for(a=t,Le=t.child;Le!==null;){for(Me=a=Le;a!==null;){switch(Ne=a,Qe=Ne.child,Ne.tag){case 0:case 11:case 14:case 15:j(4,Ne,Ne.return);break;case 1:h(Ne,Ne.return);var at=Ne.stateNode;if(typeof at.componentWillUnmount=="function"){p=Ne,o=Ne.return;try{r=p,at.props=r.memoizedProps,at.state=r.memoizedState,at.componentWillUnmount()}catch(lt){Rn(p,o,lt)}}break;case 5:h(Ne,Ne.return);break;case 22:if(Ne.memoizedState!==null){ur(Me);continue}}Qe!==null?(Qe.return=Ne,a=Qe):ur(Me)}Le=Le.sibling}e:for(Le=null,Me=t;;){if(Me.tag===5){if(Le===null){Le=Me;try{g=Me.stateNode,me?(x=g.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(V=Me.stateNode,ne=Me.memoizedProps.style,R=ne!=null&&ne.hasOwnProperty("display")?ne.display:null,V.style.display=Zn("display",R))}catch(lt){Rn(t,t.return,lt)}}}else if(Me.tag===6){if(Le===null)try{Me.stateNode.nodeValue=me?"":Me.memoizedProps}catch(lt){Rn(t,t.return,lt)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;Le===Me&&(Le=null),Me=Me.return}Le===Me&&(Le=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:Je(r,t),Et(t),p&4&&pt(t);break;case 21:break;default:Je(r,t),Et(t)}}function Et(t){var r=t.flags;if(r&2){try{e:{for(var o=t.return;o!==null;){if(re(o)){var p=o;break e}o=o.return}throw Error(d(160))}switch(p.tag){case 5:var g=p.stateNode;p.flags&32&&(yt(g,""),p.flags&=-33);var x=ye(t);Pe(t,x,g);break;case 3:case 4:var R=p.stateNode.containerInfo,V=ye(t);_e(t,V,R);break;default:throw Error(d(161))}}catch(ne){Rn(t,t.return,ne)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function Un(t,r,o){a=t,an(t)}function an(t,r,o){for(var p=(t.mode&1)!==0;a!==null;){var g=a,x=g.child;if(g.tag===22&&p){var R=g.memoizedState!==null||n;if(!R){var V=g.alternate,ne=V!==null&&V.memoizedState!==null||s;V=n;var me=s;if(n=R,(s=ne)&&!me)for(a=g;a!==null;)R=a,ne=R.child,R.tag===22&&R.memoizedState!==null?wn(g):ne!==null?(ne.return=R,a=ne):wn(g);for(;x!==null;)a=x,an(x),x=x.sibling;a=g,n=V,s=me}vr(t)}else(g.subtreeFlags&8772)!==0&&x!==null?(x.return=g,a=x):vr(t)}}function vr(t){for(;a!==null;){var r=a;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:s||F(5,r);break;case 1:var p=r.stateNode;if(r.flags&4&&!s)if(o===null)p.componentDidMount();else{var g=r.elementType===r.type?o.memoizedProps:gr(r.type,o.memoizedProps);p.componentDidUpdate(g,o.memoizedState,p.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&ra(r,x,p);break;case 3:var R=r.updateQueue;if(R!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}ra(r,R,o)}break;case 5:var V=r.stateNode;if(o===null&&r.flags&4){o=V;var ne=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":ne.autoFocus&&o.focus();break;case"img":ne.src&&(o.src=ne.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var me=r.alternate;if(me!==null){var Le=me.memoizedState;if(Le!==null){var Me=Le.dehydrated;Me!==null&&Wi(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}s||r.flags&512&&G(r)}catch(Ne){Rn(r,r.return,Ne)}}if(r===t){a=null;break}if(o=r.sibling,o!==null){o.return=r.return,a=o;break}a=r.return}}function ur(t){for(;a!==null;){var r=a;if(r===t){a=null;break}var o=r.sibling;if(o!==null){o.return=r.return,a=o;break}a=r.return}}function wn(t){for(;a!==null;){var r=a;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{F(4,r)}catch(ne){Rn(r,o,ne)}break;case 1:var p=r.stateNode;if(typeof p.componentDidMount=="function"){var g=r.return;try{p.componentDidMount()}catch(ne){Rn(r,g,ne)}}var x=r.return;try{G(r)}catch(ne){Rn(r,x,ne)}break;case 5:var R=r.return;try{G(r)}catch(ne){Rn(r,R,ne)}}}catch(ne){Rn(r,r.return,ne)}if(r===t){a=null;break}var V=r.sibling;if(V!==null){V.return=r.return,a=V;break}a=r.return}}var xr=Math.ceil,Tn=B.ReactCurrentDispatcher,kn=B.ReactCurrentOwner,Dt=B.ReactCurrentBatchConfig,ft=0,Mt=null,on=null,dn=0,$t=0,br=ui(0),Pt=0,ha=null,wr=0,Di=0,es=0,An=null,qn=null,Jo=0,Vl=1/0,fa=null,sd=!1,xp=null,ro=null,ad=!1,io=null,od=0,Gu=0,bp=null,ld=-1,ud=0;function Ur(){return(ft&6)!==0?mt():ld!==-1?ld:ld=mt()}function so(t){return(t.mode&1)===0?1:(ft&2)!==0&&dn!==0?dn&-dn:Hc.transition!==null?(ud===0&&(ud=_a()),ud):(t=At,t!==0||(t=window.event,t=t===void 0?16:Us(t.type)),t)}function ts(t,r,o,p){if(50<Gu)throw Gu=0,bp=null,Error(d(185));tr(t,o,p),((ft&2)===0||t!==Mt)&&(t===Mt&&((ft&2)===0&&(Di|=o),Pt===4&&ao(t,dn)),Zr(t,p),o===1&&ft===0&&(r.mode&1)===0&&(Vl=mt()+500,Tl&&Ss()))}function Zr(t,r){var o=t.callbackNode;gt(t,r);var p=zr(t,t===Mt?dn:0);if(p===0)o!==null&&Sr(o),t.callbackNode=null,t.callbackPriority=0;else if(r=p&-p,t.callbackPriority!==r){if(o!=null&&Sr(o),r===1)t.tag===0?Mc(Wh.bind(null,t)):Ei(Wh.bind(null,t)),Oc(function(){(ft&6)===0&&Ss()}),o=null;else{switch(Ds(p)){case 1:o=Mr;break;case 4:o=Zt;break;case 16:o=Ve;break;case 536870912:o=Fi;break;default:o=Ve}o=Yh(o,Fh.bind(null,t))}t.callbackPriority=r,t.callbackNode=o}}function Fh(t,r){if(ld=-1,ud=0,(ft&6)!==0)throw Error(d(327));var o=t.callbackNode;if(Jl()&&t.callbackNode!==o)return null;var p=zr(t,t===Mt?dn:0);if(p===0)return null;if((p&30)!==0||(p&t.expiredLanes)!==0||r)r=cd(t,p);else{r=p;var g=ft;ft|=2;var x=Bh();(Mt!==t||dn!==r)&&(fa=null,Vl=mt()+500,Qo(t,r));do try{Ng();break}catch(V){Hh(t,V)}while(!0);Ll(),Tn.current=x,ft=g,on!==null?r=0:(Mt=null,dn=0,r=Pt)}if(r!==0){if(r===2&&(g=go(t),g!==0&&(p=g,r=wp(t,g))),r===1)throw o=ha,Qo(t,0),ao(t,p),Zr(t,mt()),o;if(r===6)ao(t,p);else{if(g=t.current.alternate,(p&30)===0&&!Tg(g)&&(r=cd(t,p),r===2&&(x=go(t),x!==0&&(p=x,r=wp(t,x))),r===1))throw o=ha,Qo(t,0),ao(t,p),Zr(t,mt()),o;switch(t.finishedWork=g,t.finishedLanes=p,r){case 0:case 1:throw Error(d(345));case 2:Zo(t,qn,fa);break;case 3:if(ao(t,p),(p&130023424)===p&&(r=Jo+500-mt(),10<r)){if(zr(t,0)!==0)break;if(g=t.suspendedLanes,(g&p)!==p){Ur(),t.pingedLanes|=t.suspendedLanes&g;break}t.timeoutHandle=Vi(Zo.bind(null,t,qn,fa),r);break}Zo(t,qn,fa);break;case 4:if(ao(t,p),(p&4194240)===p)break;for(r=t.eventTimes,g=-1;0<p;){var R=31-xe(p);x=1<<R,R=r[R],R>g&&(g=R),p&=~x}if(p=g,p=mt()-p,p=(120>p?120:480>p?480:1080>p?1080:1920>p?1920:3e3>p?3e3:4320>p?4320:1960*xr(p/1960))-p,10<p){t.timeoutHandle=Vi(Zo.bind(null,t,qn,fa),p);break}Zo(t,qn,fa);break;case 5:Zo(t,qn,fa);break;default:throw Error(d(329))}}}return Zr(t,mt()),t.callbackNode===o?Fh.bind(null,t):null}function wp(t,r){var o=An;return t.current.memoizedState.isDehydrated&&(Qo(t,r).flags|=256),t=cd(t,r),t!==2&&(r=qn,qn=o,r!==null&&kp(r)),t}function kp(t){qn===null?qn=t:qn.push.apply(qn,t)}function Tg(t){for(var r=t;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var p=0;p<o.length;p++){var g=o[p],x=g.getSnapshot;g=g.value;try{if(!_n(x(),g))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ao(t,r){for(r&=~es,r&=~Di,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var o=31-xe(r),p=1<<o;t[o]=-1,r&=~p}}function Wh(t){if((ft&6)!==0)throw Error(d(327));Jl();var r=zr(t,0);if((r&1)===0)return Zr(t,mt()),null;var o=cd(t,r);if(t.tag!==0&&o===2){var p=go(t);p!==0&&(r=p,o=wp(t,p))}if(o===1)throw o=ha,Qo(t,0),ao(t,r),Zr(t,mt()),o;if(o===6)throw Error(d(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,Zo(t,qn,fa),Zr(t,mt()),null}function Sp(t,r){var o=ft;ft|=1;try{return t(r)}finally{ft=o,ft===0&&(Vl=mt()+500,Tl&&Ss())}}function Xo(t){io!==null&&io.tag===0&&(ft&6)===0&&Jl();var r=ft;ft|=1;var o=Dt.transition,p=At;try{if(Dt.transition=null,At=1,t)return t()}finally{At=p,Dt.transition=o,ft=r,(ft&6)===0&&Ss()}}function _p(){$t=br.current,rn(br)}function Qo(t,r){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Ao(o)),on!==null)for(o=on.return;o!==null;){var p=o;switch(Nl(p),p.tag){case 1:p=p.type.childContextTypes,p!=null&&Fa();break;case 3:Ri(),rn(fr),rn(Jn),sa();break;case 5:Su(p);break;case 4:Ri();break;case 13:rn(cn);break;case 19:rn(cn);break;case 10:Hn(p.type._context);break;case 22:case 23:_p()}o=o.return}if(Mt=t,on=t=oo(t.current,null),dn=$t=r,Pt=0,ha=null,es=Di=wr=0,qn=An=null,Ts!==null){for(r=0;r<Ts.length;r++)if(o=Ts[r],p=o.interleaved,p!==null){o.interleaved=null;var g=p.next,x=o.pending;if(x!==null){var R=x.next;x.next=g,p.next=R}o.pending=p}Ts=null}return t}function Hh(t,r){do{var o=on;try{if(Ll(),Il.current=$o,Bo){for(var p=mn.memoizedState;p!==null;){var g=p.queue;g!==null&&(g.pending=null),p=p.next}Bo=!1}if(aa=0,It=Bn=mn=null,Uo=!1,qo=0,kn.current=null,o===null||o.return===null){Pt=1,ha=r,on=null;break}e:{var x=t,R=o.return,V=o,ne=r;if(r=dn,V.flags|=32768,ne!==null&&typeof ne=="object"&&typeof ne.then=="function"){var me=ne,Le=V,Me=Le.tag;if((Le.mode&1)===0&&(Me===0||Me===11||Me===15)){var Ne=Le.alternate;Ne?(Le.updateQueue=Ne.updateQueue,Le.memoizedState=Ne.memoizedState,Le.lanes=Ne.lanes):(Le.updateQueue=null,Le.memoizedState=null)}var Qe=Hu(R);if(Qe!==null){Qe.flags&=-257,da(Qe,R,V,x,r),Qe.mode&1&&Zc(x,me,r),r=Qe,ne=me;var at=r.updateQueue;if(at===null){var lt=new Set;lt.add(ne),r.updateQueue=lt}else at.add(ne);break e}else{if((r&1)===0){Zc(x,me,r),Cp();break e}ne=Error(d(426))}}else if(sn&&V.mode&1){var $n=Hu(R);if($n!==null){($n.flags&65536)===0&&($n.flags|=256),da($n,R,V,x,r),Ua(ca(ne,V));break e}}x=ne=ca(ne,V),Pt!==4&&(Pt=2),An===null?An=[x]:An.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var ce=Fl(x,ne,r);Ka(x,ce);break e;case 1:V=ne;var ae=x.type,he=x.stateNode;if((x.flags&128)===0&&(typeof ae.getDerivedStateFromError=="function"||he!==null&&typeof he.componentDidCatch=="function"&&(ro===null||!ro.has(he)))){x.flags|=65536,r&=-r,x.lanes|=r;var Be=Wu(x,V,r);Ka(x,Be);break e}}x=x.return}while(x!==null)}qh(o)}catch(ht){r=ht,on===o&&o!==null&&(on=o=o.return);continue}break}while(!0)}function Bh(){var t=Tn.current;return Tn.current=$o,t===null?$o:t}function Cp(){(Pt===0||Pt===3||Pt===2)&&(Pt=4),Mt===null||(wr&268435455)===0&&(Di&268435455)===0||ao(Mt,dn)}function cd(t,r){var o=ft;ft|=2;var p=Bh();(Mt!==t||dn!==r)&&(fa=null,Qo(t,r));do try{jg();break}catch(g){Hh(t,g)}while(!0);if(Ll(),ft=o,Tn.current=p,on!==null)throw Error(d(261));return Mt=null,dn=0,Pt}function jg(){for(;on!==null;)Uh(on)}function Ng(){for(;on!==null&&!bi();)Uh(on)}function Uh(t){var r=Gh(t.alternate,t,$t);t.memoizedProps=t.pendingProps,r===null?qh(t):on=r,kn.current=null}function qh(t){var r=t;do{var o=r.alternate;if(t=r.return,(r.flags&32768)===0){if(o=Yl(o,r,$t),o!==null){on=o;return}}else{if(o=e(o,r),o!==null){o.flags&=32767,on=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Pt=6,on=null;return}}if(r=r.sibling,r!==null){on=r;return}on=r=t}while(r!==null);Pt===0&&(Pt=5)}function Zo(t,r,o){var p=At,g=Dt.transition;try{Dt.transition=null,At=1,Eg(t,r,o,p)}finally{Dt.transition=g,At=p}return null}function Eg(t,r,o,p){do Jl();while(io!==null);if((ft&6)!==0)throw Error(d(327));o=t.finishedWork;var g=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(d(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(ul(t,x),t===Mt&&(on=Mt=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ad||(ad=!0,Yh(Ve,function(){return Jl(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=Dt.transition,Dt.transition=null;var R=At;At=1;var V=ft;ft|=4,kn.current=null,S(t,o),St(o,t),up(Yi),_i=!!_l,Yi=_l=null,t.current=o,Un(o),as(),ft=V,At=R,Dt.transition=x}else t.current=o;if(ad&&(ad=!1,io=t,od=g),x=t.pendingLanes,x===0&&(ro=null),K(o.stateNode),Zr(t,mt()),r!==null)for(p=t.onRecoverableError,o=0;o<r.length;o++)g=r[o],p(g.value,{componentStack:g.stack,digest:g.digest});if(sd)throw sd=!1,t=xp,xp=null,t;return(od&1)!==0&&t.tag!==0&&Jl(),x=t.pendingLanes,(x&1)!==0?t===bp?Gu++:(Gu=0,bp=t):Gu=0,Ss(),null}function Jl(){if(io!==null){var t=Ds(od),r=Dt.transition,o=At;try{if(Dt.transition=null,At=16>t?16:t,io===null)var p=!1;else{if(t=io,io=null,od=0,(ft&6)!==0)throw Error(d(331));var g=ft;for(ft|=4,a=t.current;a!==null;){var x=a,R=x.child;if((a.flags&16)!==0){var V=x.deletions;if(V!==null){for(var ne=0;ne<V.length;ne++){var me=V[ne];for(a=me;a!==null;){var Le=a;switch(Le.tag){case 0:case 11:case 15:j(8,Le,x)}var Me=Le.child;if(Me!==null)Me.return=Le,a=Me;else for(;a!==null;){Le=a;var Ne=Le.sibling,Qe=Le.return;if(oe(Le),Le===me){a=null;break}if(Ne!==null){Ne.return=Qe,a=Ne;break}a=Qe}}}var at=x.alternate;if(at!==null){var lt=at.child;if(lt!==null){at.child=null;do{var $n=lt.sibling;lt.sibling=null,lt=$n}while(lt!==null)}}a=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,a=R;else e:for(;a!==null;){if(x=a,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:j(9,x,x.return)}var ce=x.sibling;if(ce!==null){ce.return=x.return,a=ce;break e}a=x.return}}var ae=t.current;for(a=ae;a!==null;){R=a;var he=R.child;if((R.subtreeFlags&2064)!==0&&he!==null)he.return=R,a=he;else e:for(R=ae;a!==null;){if(V=a,(V.flags&2048)!==0)try{switch(V.tag){case 0:case 11:case 15:F(9,V)}}catch(ht){Rn(V,V.return,ht)}if(V===R){a=null;break e}var Be=V.sibling;if(Be!==null){Be.return=V.return,a=Be;break e}a=V.return}}if(ft=g,Ss(),L&&typeof L.onPostCommitFiberRoot=="function")try{L.onPostCommitFiberRoot(Mn,t)}catch{}p=!0}return p}finally{At=o,Dt.transition=r}}return!1}function $h(t,r,o){r=ca(o,r),r=Fl(t,r,1),t=di(t,r,1),r=Ur(),t!==null&&(tr(t,1,r),Zr(t,r))}function Rn(t,r,o){if(t.tag===3)$h(t,t,o);else for(;r!==null;){if(r.tag===3){$h(r,t,o);break}else if(r.tag===1){var p=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof p.componentDidCatch=="function"&&(ro===null||!ro.has(p))){t=ca(o,t),t=Wu(r,t,1),r=di(r,t,1),t=Ur(),r!==null&&(tr(r,1,t),Zr(r,t));break}}r=r.return}}function Pg(t,r,o){var p=t.pingCache;p!==null&&p.delete(r),r=Ur(),t.pingedLanes|=t.suspendedLanes&o,Mt===t&&(dn&o)===o&&(Pt===4||Pt===3&&(dn&130023424)===dn&&500>mt()-Jo?Qo(t,0):es|=o),Zr(t,r)}function Kh(t,r){r===0&&((t.mode&1)===0?r=1:(r=qt,qt<<=1,(qt&130023424)===0&&(qt=4194304)));var o=Ur();t=Li(t,r),t!==null&&(tr(t,r,o),Zr(t,o))}function Lg(t){var r=t.memoizedState,o=0;r!==null&&(o=r.retryLane),Kh(t,o)}function Ag(t,r){var o=0;switch(t.tag){case 13:var p=t.stateNode,g=t.memoizedState;g!==null&&(o=g.retryLane);break;case 19:p=t.stateNode;break;default:throw Error(d(314))}p!==null&&p.delete(r),Kh(t,o)}var Gh;Gh=function(t,r,o){if(t!==null)if(t.memoizedProps!==r.pendingProps||fr.current)rr=!0;else{if((t.lanes&o)===0&&(r.flags&128)===0)return rr=!1,vp(t,r,o);rr=(t.flags&131072)!==0}else rr=!1,sn&&(r.flags&1048576)!==0&&jl(r,Nr,r.index);switch(r.lanes=0,r.tag){case 2:var p=r.type;Gl(t,r),t=r.pendingProps;var g=za(r,Jn.current);ta(r,o),g=Ml(null,r,p,t,g,o);var x=_u();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,or(p)?(x=!0,Wa(r)):x=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,Al(r),g.updater=Go,r.stateNode=g,g._reactInternals=r,Mu(r,p,t,o),r=no(null,r,p,!0,x,o)):(r.tag=0,sn&&x&&Qs(r),yr(null,r,g,o),r=r.child),r;case 16:p=r.elementType;e:{switch(Gl(t,r),t=r.pendingProps,g=p._init,p=g(p._payload),r.type=p,g=r.tag=Ig(p),t=gr(p,t),g){case 0:r=pa(null,r,p,t,o);break e;case 1:r=Qr(null,r,p,t,o);break e;case 11:r=td(null,r,p,t,o);break e;case 14:r=nd(null,r,p,gr(p.type,t),o);break e}throw Error(d(306,p,""))}return r;case 0:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),pa(t,r,p,g,o);case 1:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),Qr(t,r,p,g,o);case 3:e:{if(Hl(r),t===null)throw Error(d(387));p=r.pendingProps,x=r.memoizedState,g=x.element,na(t,r),Rl(r,p,null,o);var R=r.memoizedState;if(p=R.element,x.isDehydrated)if(x={element:p,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){g=ca(Error(d(423)),r),r=Bu(t,r,p,o,g);break e}else if(p!==g){g=ca(Error(d(424)),r),r=Bu(t,r,p,o,g);break e}else for(Ln=bs(r.stateNode.containerInfo.firstChild),mr=r,sn=!0,Vr=null,o=zo(r,null,p,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ba(),p===g){r=Er(t,r,o);break e}yr(t,r,p,o)}r=r.child}return r;case 5:return ku(r),t===null&&El(r),p=r.type,g=r.pendingProps,x=t!==null?t.memoizedProps:null,R=g.children,Gs(p,g)?R=null:x!==null&&Gs(p,x)&&(r.flags|=32),Wl(t,r),yr(t,r,R,o),r.child;case 6:return t===null&&El(r),null;case 13:return ql(t,r,o);case 4:return ia(r,r.stateNode.containerInfo),p=r.pendingProps,t===null?r.child=Cs(r,null,p,o):yr(t,r,p,o),r.child;case 11:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),td(t,r,p,g,o);case 7:return yr(t,r,r.pendingProps,o),r.child;case 8:return yr(t,r,r.pendingProps.children,o),r.child;case 12:return yr(t,r,r.pendingProps.children,o),r.child;case 10:e:{if(p=r.type._context,g=r.pendingProps,x=r.memoizedProps,R=g.value,en(Fo,p._currentValue),p._currentValue=R,x!==null)if(_n(x.value,R)){if(x.children===g.children&&!fr.current){r=Er(t,r,o);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var V=x.dependencies;if(V!==null){R=x.child;for(var ne=V.firstContext;ne!==null;){if(ne.context===p){if(x.tag===1){ne=Ai(-1,o&-o),ne.tag=2;var me=x.updateQueue;if(me!==null){me=me.shared;var Le=me.pending;Le===null?ne.next=ne:(ne.next=Le.next,Le.next=ne),me.pending=ne}}x.lanes|=o,ne=x.alternate,ne!==null&&(ne.lanes|=o),$a(x.return,o,r),V.lanes|=o;break}ne=ne.next}}else if(x.tag===10)R=x.type===r.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(d(341));R.lanes|=o,V=R.alternate,V!==null&&(V.lanes|=o),$a(R,o,r),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===r){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}yr(t,r,g.children,o),r=r.child}return r;case 9:return g=r.type,p=r.pendingProps.children,ta(r,o),g=Br(g),p=p(g),r.flags|=1,yr(t,r,p,o),r.child;case 14:return p=r.type,g=gr(p,r.pendingProps),g=gr(p.type,g),nd(t,r,p,g,o);case 15:return tn(t,r,r.type,r.pendingProps,o);case 17:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),Gl(t,r),r.tag=1,or(p)?(t=!0,Wa(r)):t=!1,ta(r,o),Jc(r,p,g),Mu(r,p,g,o),no(null,r,p,!0,t,o);case 19:return $u(t,r,o);case 22:return rd(t,r,o)}throw Error(d(156,r.tag))};function Yh(t,r){return zi(t,r)}function Rg(t,r,o,p){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=p,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,r,o,p){return new Rg(t,r,o,p)}function Tp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ig(t){if(typeof t=="function")return Tp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===De)return 11;if(t===A)return 14}return 2}function oo(t,r){var o=t.alternate;return o===null?(o=Mi(t.tag,r,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=r,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,r=t.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function dd(t,r,o,p,g,x){var R=2;if(p=t,typeof t=="function")Tp(t)&&(R=1);else if(typeof t=="string")R=5;else e:switch(t){case te:return el(o.children,g,x,r);case ve:R=8,g|=8;break;case Ee:return t=Mi(12,o,r,g|2),t.elementType=Ee,t.lanes=x,t;case le:return t=Mi(13,o,r,g),t.elementType=le,t.lanes=x,t;case be:return t=Mi(19,o,r,g),t.elementType=be,t.lanes=x,t;case X:return pd(o,g,x,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Se:R=10;break e;case ie:R=9;break e;case De:R=11;break e;case A:R=14;break e;case Z:R=16,p=null;break e}throw Error(d(130,t==null?t:typeof t,""))}return r=Mi(R,o,r,g),r.elementType=t,r.type=p,r.lanes=x,r}function el(t,r,o,p){return t=Mi(7,t,p,r),t.lanes=o,t}function pd(t,r,o,p){return t=Mi(22,t,p,r),t.elementType=X,t.lanes=o,t.stateNode={isHidden:!1},t}function jp(t,r,o){return t=Mi(6,t,null,r),t.lanes=o,t}function Np(t,r,o){return r=Mi(4,t.children!==null?t.children:[],t.key,r),r.lanes=o,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function Og(t,r,o,p,g){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wi(0),this.expirationTimes=wi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wi(0),this.identifierPrefix=p,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function Ep(t,r,o,p,g,x,R,V,ne){return t=new Og(t,r,o,V,ne),r===1?(r=1,x===!0&&(r|=8)):r=0,x=Mi(3,null,null,r),t.current=x,x.stateNode=t,x.memoizedState={element:p,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Al(x),t}function Dg(t,r,o){var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:J,key:p==null?null:""+p,children:t,containerInfo:r,implementation:o}}function Vh(t){if(!t)return ks;t=t._reactInternals;e:{if(Dn(t)!==t||t.tag!==1)throw Error(d(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(or(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(d(171))}if(t.tag===1){var o=t.type;if(or(o))return vu(t,o,r)}return r}function Jh(t,r,o,p,g,x,R,V,ne){return t=Ep(o,p,!0,t,g,x,R,V,ne),t.context=Vh(null),o=t.current,p=Ur(),g=so(o),x=Ai(p,g),x.callback=r??null,di(o,x,g),t.current.lanes=g,tr(t,g,p),Zr(t,p),t}function hd(t,r,o,p){var g=r.current,x=Ur(),R=so(g);return o=Vh(o),r.context===null?r.context=o:r.pendingContext=o,r=Ai(x,R),r.payload={element:t},p=p===void 0?null:p,p!==null&&(r.callback=p),t=di(g,r,R),t!==null&&(ts(t,g,R,x),Ho(t,g,R)),R}function fd(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Xh(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<r?o:r}}function Pp(t,r){Xh(t,r),(t=t.alternate)&&Xh(t,r)}function Mg(){return null}var Qh=typeof reportError=="function"?reportError:function(t){console.error(t)};function Lp(t){this._internalRoot=t}md.prototype.render=Lp.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(d(409));hd(t,r,null,null)},md.prototype.unmount=Lp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;Xo(function(){hd(null,t,null,null)}),r[Ji]=null}};function md(t){this._internalRoot=t}md.prototype.unstable_scheduleHydration=function(t){if(t){var r=os();t={blockedOn:null,target:t,priority:r};for(var o=0;o<Vn.length&&r!==0&&r<Vn[o].priority;o++);Vn.splice(o,0,t),o===0&&Fs(t)}};function Ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function gd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zh(){}function zg(t,r,o,p,g){if(g){if(typeof p=="function"){var x=p;p=function(){var me=fd(R);x.call(me)}}var R=Jh(r,p,t,0,null,!1,!1,"",Zh);return t._reactRootContainer=R,t[Ji]=R.current,ys(t.nodeType===8?t.parentNode:t),Xo(),R}for(;g=t.lastChild;)t.removeChild(g);if(typeof p=="function"){var V=p;p=function(){var me=fd(ne);V.call(me)}}var ne=Ep(t,0,!1,null,null,!1,!1,"",Zh);return t._reactRootContainer=ne,t[Ji]=ne.current,ys(t.nodeType===8?t.parentNode:t),Xo(function(){hd(r,ne,o,p)}),ne}function yd(t,r,o,p,g){var x=o._reactRootContainer;if(x){var R=x;if(typeof g=="function"){var V=g;g=function(){var ne=fd(R);V.call(ne)}}hd(r,R,t,g)}else R=zg(o,r,t,g,p);return fd(R)}Ta=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var o=hn(r.pendingLanes);o!==0&&(Ca(r,o|1),Zr(r,mt()),(ft&6)===0&&(Vl=mt()+500,Ss()))}break;case 13:Xo(function(){var p=Li(t,1);if(p!==null){var g=Ur();ts(p,t,1,g)}}),Pp(t,1)}},Ms=function(t){if(t.tag===13){var r=Li(t,134217728);if(r!==null){var o=Ur();ts(r,t,134217728,o)}Pp(t,134217728)}},ja=function(t){if(t.tag===13){var r=so(t),o=Li(t,r);if(o!==null){var p=Ur();ts(o,t,r,p)}Pp(t,r)}},os=function(){return At},ls=function(t,r){var o=At;try{return At=t,r()}finally{At=o}},dr=function(t,r,o){switch(r){case"input":if(nt(t,o),r=o.name,o.type==="radio"&&r!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var p=o[r];if(p!==t&&p.form===t.form){var g=bn(p);if(!g)throw Error(d(90));Wt(p),nt(p,g)}}}break;case"textarea":fe(t,o);break;case"select":r=o.value,r!=null&&rt(t,!!o.multiple,r,!1)}},vn=Sp,Qt=Xo;var Fg={usingClientEntryPoint:!1,Events:[fn,Cn,bn,er,In,Sp]},Yu={findFiberByHostInstance:Pn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wg={bundleType:Yu.bundleType,version:Yu.version,rendererPackageName:Yu.rendererPackageName,rendererConfig:Yu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:B.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=sr(t),t===null?null:t.stateNode},findFiberByHostInstance:Yu.findFiberByHostInstance||Mg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vd.isDisabled&&vd.supportsFiber)try{Mn=vd.inject(Wg),L=vd}catch{}}return ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fg,ei.createPortal=function(t,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ap(r))throw Error(d(200));return Dg(t,r,null,o)},ei.createRoot=function(t,r){if(!Ap(t))throw Error(d(299));var o=!1,p="",g=Qh;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(p=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=Ep(t,1,!1,null,null,o,!1,p,g),t[Ji]=r.current,ys(t.nodeType===8?t.parentNode:t),new Lp(r)},ei.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(d(188)):(t=Object.keys(t).join(","),Error(d(268,t)));return t=sr(r),t=t===null?null:t.stateNode,t},ei.flushSync=function(t){return Xo(t)},ei.hydrate=function(t,r,o){if(!gd(r))throw Error(d(200));return yd(null,t,r,!0,o)},ei.hydrateRoot=function(t,r,o){if(!Ap(t))throw Error(d(405));var p=o!=null&&o.hydratedSources||null,g=!1,x="",R=Qh;if(o!=null&&(o.unstable_strictMode===!0&&(g=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(R=o.onRecoverableError)),r=Jh(r,null,t,1,o??null,g,!1,x,R),t[Ji]=r.current,ys(t),p)for(t=0;t<p.length;t++)o=p[t],g=o._getVersion,g=g(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,g]:r.mutableSourceEagerHydrationData.push(o,g);return new md(r)},ei.render=function(t,r,o){if(!gd(r))throw Error(d(200));return yd(null,t,r,!1,o)},ei.unmountComponentAtNode=function(t){if(!gd(t))throw Error(d(40));return t._reactRootContainer?(Xo(function(){yd(null,null,t,!1,function(){t._reactRootContainer=null,t[Ji]=null})}),!0):!1},ei.unstable_batchedUpdates=Sp,ei.unstable_renderSubtreeIntoContainer=function(t,r,o,p){if(!gd(o))throw Error(d(200));if(t==null||t._reactInternals===void 0)throw Error(d(38));return yd(t,r,o,!1,p)},ei.version="18.3.1-next-f1338f8080-20240426",ei}var lf;function Xg(){if(lf)return Op.exports;lf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(u){console.error(u)}}return l(),Op.exports=Jg(),Op.exports}var uf;function Qg(){if(uf)return xd;uf=1;var l=Xg();return xd.createRoot=l.createRoot,xd.hydrateRoot=l.hydrateRoot,xd}var Zg=Qg();const ey=[["Avery","Morgan","averym","Avery","p1"],["Jordan","Brooks","jbrooks17","Jordan Brooks","p1"],["Taylor","Reed","treed","T. Reed","p1"],["Casey","Nguyen","cnguyen","Casey","p1"],["Riley","Davis","rileyd","Riley","p1"],["Maya","Patel","maya-p","Maya","p3"],["Cameron","Lee","clee","Cameron Lee","p3"],["Sydney","Wilson","sydneyw","Sydney","p3"],["Quinn","Martinez","qmartinez","Quinn","p3"],["Bailey","Adams","bailey_a","Bailey","p5"],["Sam","Rivera","rivera-s","Sam","p5"],["Charlie","Brown","charlieb","Charlie","p6"],["Drew","Johnson","drewj","Drew","p6"],["Alex","Kim","alexk","Alex","p7"],["Robin","Clark","robin-c","Robin","p7"],["Jamie","Flores","jflores","Jamie","p8"]],th=ey.map(([l,u,d,f,m],v)=>({id:`sample-${v+1}`,first:l,last:u,sheetName:v===3||v===11?null:`${l} ${u}`,github:d,studentName:f,sections:v===0?["p1","p3"]:[m],status:v%5===0?"Active now":v%4===0?"Viewing page":"No recent signal",current:v%3===0?"Strings and Variables":v%3===1?"Format a Summary":"Intro to Arrays",assignments:[{id:"strings",name:"Strings and Variables",type:"Lesson",status:"Completed",score:v%4===0?null:8+v%3,possible:10,submitted:"2026-11-02"},{id:"summary",name:"Format a Summary",type:"Challenge",status:v%4===0?"Started":"Completed",score:v%4===0?null:11+v%5,possible:15,submitted:"2026-11-03"},{id:"decisions",name:"Decision Tree",type:"Challenge",status:v%3===0?"Submitted":"Needs revision",score:v%3===0?10:null,possible:20,submitted:"2026-10-28"},{id:"reflection",name:"Debugging Reflection",type:"Lesson",status:"Practice completed",score:null,possible:5,submitted:"2026-10-26"}],weekly:{"2026-11-02":v%4===0?0:19+v%6,"2026-10-26":v%3===0?12:8+v%5}})),ty=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Ad(l=new Date){const u=Object.fromEntries(ty.formatToParts(l).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(Date.UTC(Number(u.year),Number(u.month)-1,Number(u.day)));return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function ny(l=new Date,u=8){const d=new Date(Ad(l)+"T12:00:00Z");return Array.from({length:u},(f,m)=>{const v=new Date(d);return v.setUTCDate(v.getUTCDate()-m*7),v.toISOString().slice(0,10)})}const lc=l=>new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}),ry=(l,u,d)=>`${l}|${u}|${d}`;function iy({response:l,type:u,aiUse:d,aiDetails:f}){return["essay","logic-puzzle"].includes(u)?String(l).trim().length<10?"Write your answer and explain your thinking.":["none","disclosed"].includes(d)?d==="disclosed"&&String(f).trim().length<5?"Describe which parts involved AI.":"":"Complete the AI-use declaration.":"Select an essay or logic puzzle."}const sy=[{id:"seed-journal-1",sectionId:"p1",studentId:"sample-2",studentName:"Jordan Brooks",courseId:"computer-science-1",week:Ad(),type:"essay",response:"When I debug code, I first reproduce the problem and read the error carefully. Next I try one small change and test again. I keep notes so I can explain what fixed the problem and why.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()},{id:"seed-journal-2",sectionId:"p1",studentId:"sample-3",studentName:"Taylor Reed",courseId:"computer-science-1",week:Ad(),type:"logic-puzzle",response:"The differences are 4, 6, 8, and 10. The next difference is 12, so the next number is 42. This also follows the pattern n(n+1), starting at n = 1.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()}],Ps={"game-programming":[{id:"csharp-foundations",title:"C# Foundations",description:"Build the logic behind games.",lessons:["csharp-variables","csharp-conditionals"]},{id:"unity-systems",title:"Unity Gameplay",description:"Connect scripts and game mechanics.",lessons:["unity-colliders","unity-player-controller","unity-score"]}],"mobile-app-dev":[{id:"web-basics",title:"Web Foundations",description:"Create and style interface elements.",lessons:["web-layout","web-events"]},{id:"react-foundations",title:"React Essentials",description:"Build reusable and interactive UI.",lessons:["react-components","react-state"]}],uil:[{id:"java-language",title:"Java Language & Tracing",description:"Reason about loops and variables.",lessons:["uil-loops","uil-methods"]},{id:"java-data",title:"Data Structures",description:"Trace arrays and string operations.",lessons:["uil-arrays","uil-strings"]}],"tsi-math":[{id:"tsi-quantitative",title:"Quantitative Reasoning",description:"Rates, ratios, percentages, and proportions.",lessons:["tsi-ratios","tsi-percents"]},{id:"tsi-algebra",title:"Algebraic Reasoning",description:"Solve equations and interpret graphs.",lessons:["tsi-equations","tsi-slope"]}],capstone:[{id:"capstone-discover",title:"Discover the Problem",description:"Investigate a need worth solving.",lessons:["capstone-discovery","capstone-interviews"]},{id:"capstone-validate",title:"Prototype & Validate",description:"Turn evidence into an iterated prototype.",lessons:["capstone-prototype","capstone-feedback"]}]},mc=[{id:"asvab",title:"ASVAB",subtitle:"Military aptitude",description:"Start with the four AFQT subjects; technical subtests can be added later.",reference:"https://www.officialasvab.com/applicants/sample-questions/",topics:[{id:"asvab-ar",title:"Arithmetic Reasoning",description:"Use math to solve everyday word problems.",questions:[{id:"asvab-ar-sample-01",prompt:"A supply team divides 96 bolts equally among 8 tool kits. How many bolts go into each kit?",options:["8","10","12","16"],correct:2,explanation:"Divide 96 by 8. Each tool kit receives 12 bolts."},{id:"asvab-ar-sample-02",prompt:"A delivery vehicle travels 180 miles in 3 hours at a steady speed. What is its average speed?",options:["45 mph","60 mph","75 mph","90 mph"],correct:1,explanation:"Average speed equals distance divided by time: 180 ÷ 3 = 60 mph."}]},{id:"asvab-wk",title:"Word Knowledge",description:"Practice synonyms and vocabulary in context.",questions:[{id:"asvab-wk-sample-01",prompt:'In the sentence "The technician was meticulous when checking each connection," meticulous most nearly means:',options:["hurried","careful","uninterested","unprepared"],correct:1,explanation:"Meticulous describes someone who gives careful attention to detail."},{id:"asvab-wk-sample-02",prompt:'The word "scarce" most nearly means:',options:["plentiful","fragile","limited","unusual"],correct:2,explanation:"If something is scarce, there is not much of it available."}]},{id:"asvab-pc",title:"Paragraph Comprehension",description:"Identify main ideas and supporting details.",questions:[{id:"asvab-pc-sample-01",prompt:"Passage: The neighborhood library added Saturday hours because weekday attendance had increased. Staff hope the extra day will help working families visit. Why did the library extend its schedule?",options:["To replace weekday hours","To make visits easier for more people","To reduce staff","To host only weekend events"],correct:1,explanation:"The passage says Saturday hours respond to demand and help working families visit."},{id:"asvab-pc-sample-02",prompt:"Passage: Before using the lab, workers inspect equipment, record damaged items, and report problems. This routine helps prevent interruptions and injuries. What is the main purpose of the routine?",options:["Improving safety and reliability","Making the lab look new","Reducing all written records","Increasing equipment costs"],correct:0,explanation:"The checklist catches problems early and lowers risk to people and equipment."}]},{id:"asvab-mk",title:"Mathematics Knowledge",description:"Review algebra, geometry, and number sense.",questions:[{id:"asvab-mk-sample-01",prompt:"Solve for x: 3(x − 2) = 15.",options:["3","5","7","9"],correct:2,explanation:"Divide by 3: x − 2 = 5. Add 2: x = 7."},{id:"asvab-mk-sample-02",prompt:"What is the area of a triangle with a base of 10 units and a height of 7 units?",options:["17 square units","35 square units","70 square units","140 square units"],correct:1,explanation:"Triangle area is one-half times base times height: (10 × 7) ÷ 2 = 35."}]}]},{id:"sat",title:"SAT",subtitle:"Digital SAT",description:"Practice the Reading and Writing and Math sections. These samples are not adaptive and do not produce SAT scores.",reference:"https://satsuite.collegeboard.org/sat/practice-preparation",topics:[{id:"sat-rw",title:"Reading and Writing",description:"Interpret short passages, revise sentences, and choose transitions.",questions:[{id:"sat-rw-sample-01",prompt:'Choose the best transition: "Maya planned to bike to school. _____, heavy rain forced her to take the bus."',options:["For example","However","Similarly","Therefore"],correct:1,explanation:"However signals the contrast between Maya's plan and what happened."},{id:"sat-rw-sample-02",prompt:"Choose the grammatically correct sentence.",options:["Each of the notebooks have a label.","Each of the notebooks has a label.","Each of the notebooks are labeled.","Each of the notebook have labels."],correct:1,explanation:"The subject each is singular, so it takes has."}]},{id:"sat-math",title:"Math",description:"Use algebra and problem-solving strategies.",questions:[{id:"sat-math-sample-01",prompt:"If f(x) = 2x + 5, what is f(4)?",options:["9","11","13","18"],correct:2,explanation:"Substitute 4 for x: f(4) = 2(4) + 5 = 13."},{id:"sat-math-sample-02",prompt:"If 2x + y = 11 and y = 3, what is x?",options:["3","4","5","7"],correct:1,explanation:"Replace y with 3: 2x + 3 = 11, so 2x = 8 and x = 4."}]}]},{id:"act",title:"ACT",subtitle:"Enhanced ACT",description:"Practice English, Math, Reading, and optional Science using the updated ACT structure.",reference:"https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/act-exam-sections-and-structure.html",topics:[{id:"act-english",title:"English",description:"Revise sentences for grammar and clarity.",questions:[{id:"act-english-sample-01",prompt:'Choose the correct verb: "The team of engineers _____ ready to begin."',options:["are","is","were","have"],correct:1,explanation:"The singular subject team takes the singular verb is."},{id:"act-english-sample-02",prompt:"Choose the correctly punctuated sentence.",options:["After the storm the street was quiet.","After the storm, the street was quiet.","After, the storm the street was quiet.","After the storm the, street was quiet."],correct:1,explanation:"An introductory phrase is commonly followed by a comma."}]},{id:"act-math",title:"Math",description:"Practice algebra, geometry, and problem solving.",questions:[{id:"act-math-sample-01",prompt:"What is the slope of the line through (2, 1) and (6, 9)?",options:["1","2","4","8"],correct:1,explanation:"Slope = change in y ÷ change in x = (9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2."},{id:"act-math-sample-02",prompt:"A rectangle measures 8 inches by 5 inches. What is its perimeter?",options:["13 inches","26 inches","40 inches","80 inches"],correct:1,explanation:"Perimeter = 2(length + width) = 2(8 + 5) = 26 inches."}]},{id:"act-reading",title:"Reading",description:"Find key details and reasonable inferences.",questions:[{id:"act-reading-sample-01",prompt:"Passage: Lena repaired an old bicycle rather than buy a new one. She replaced the chain and adjusted the brakes so she could use it to commute. Which statement is supported?",options:["Lena sold the bike.","Lena intends to ride the repaired bike.","Lena cannot fix brakes.","Lena purchased a new bike."],correct:1,explanation:"The passage explicitly says Lena repaired the bike to use it for commuting."},{id:"act-reading-sample-02",prompt:"Passage: Residents created a neighborhood garden on an empty lot. Volunteers donated seeds, installed raised beds, and shared the harvest. What best describes the project?",options:["A commercial farm run by one company","A volunteer project that benefits neighbors","A plan to close the lot permanently","An indoor science experiment"],correct:1,explanation:"The volunteers worked together on a shared garden and harvest."}]},{id:"act-science",title:"Science (optional)",description:"Interpret experimental results, charts, and evidence.",questions:[{id:"act-science-sample-01",prompt:"In an experiment, a plant grew 2 cm at 10°C, 4 cm at 20°C, and 6 cm at 30°C over the same period. What pattern is shown?",options:["Growth decreases as temperature increases.","Growth remains constant.","Growth increases with temperature in these trials.","Temperature has no measurable relationship."],correct:2,explanation:"The recorded growth rises from 2 to 4 to 6 cm as temperature increases across these trials."},{id:"act-science-sample-02",prompt:"Two identical seedlings get the same light and water. One receives fertilizer and the other does not. Which variable is intentionally changed?",options:["Amount of light","Amount of water","Type of plant","Use of fertilizer"],correct:3,explanation:"Fertilizer is the independent variable; the other conditions are kept the same."}]}]}],cf=mc.map(l=>({id:l.id,title:l.title,description:l.description,lessons:l.topics.map(u=>u.id)})),ay=Object.fromEntries(mc.flatMap(l=>l.topics.map(u=>[u.id,{id:u.id,title:u.title,summary:u.description,language:"text",kind:"Sample practice",trackId:l.id}]))),oy=l=>{for(const u of mc){const d=u.topics.find(f=>f.id===l);if(d)return{track:u,topic:d}}return null};mc.reduce((l,u)=>l+u.topics.reduce((d,f)=>d+f.questions.length,0),0);const ly=[{id:"01-how-programs-work/01-first-message",unit:1,unitName:"How Programs Work",lesson:1,slug:"01-first-message",title:"Instructions and Output",concept:"Output and strings",summary:"Tell a computer what to display using a simple Python instruction.",mode:"script",starter:`# Use print() to display the exact welcome message.
# Your program should display one line.
`,cases:[{expected:"Welcome to Computer Science I"}],points:5,hints:["Which Python function displays a message?","Place the exact words in matching quotation marks.","Check spacing and capitalization. The checker looks at the output, not at your preferred wording."],markdown:"01-how-programs-work/01-instructions-and-output.md",existingPassKey:"cs1:unit01:pass:01-first-message",existingDraftKey:"cs1:unit01:draft:01-first-message",language:"python",markdownSource:`# Lesson 01 — Instructions and Output

## What is a program?

A **program** is a set of instructions a computer follows. A **programming language** gives us a precise way to write those instructions. Python is one such language.

A computer does not infer your intentions. It follows the instructions you actually write. Even a small spelling or punctuation mistake can change what happens.

## Your first Python instruction

\`\`\`python
print("Hello, Python!")
\`\`\`

**Output**

\`\`\`text
Hello, Python!
\`\`\`

\`print()\` displays information. The parentheses hold the value to display, and the quotation marks tell Python that the contents are text (a **string**). The quotation marks are not printed.

Try changing the text and running again:

\`\`\`python
print("I can make a computer display my message.")
\`\`\`

You can use either single quotes or double quotes around a string as long as the opening and closing quote match.

\`\`\`python
print('Welcome')
print("Welcome")
\`\`\`

## Vocabulary

- **Python interpreter:** software that executes Python instructions.
- **Source code:** the instructions written by a programmer.
- **String:** a piece of text surrounded by matching quotation marks.
- **Output:** information a program displays or produces.
- **Syntax:** rules for writing valid instructions.

## Practice: First Message

Write a program that displays exactly:

\`\`\`text
Welcome to Computer Science I
\`\`\`

Use \`print()\`. Matching capitalization and spacing matter. Open [the starter file](practice/01-first-message/main.py) or choose **First Message** in the browser app.

## Stop and think

1. Why is \`print(Hello)\` different from \`print("Hello")\`?
2. What happens if you forget a closing parenthesis?
3. How could you verify that your program did what you intended?
`},{id:"01-how-programs-work/02-startup-sequence",unit:1,unitName:"How Programs Work",lesson:2,slug:"02-startup-sequence",title:"Sequence and Tracing",concept:"Program sequence",summary:"Learn how the order of instructions changes the result.",mode:"script",starter:`# These lines are correct, but they are in the wrong order.
# Rearrange them so the robot reports its startup steps correctly.
print("Checking sensors...")
print("Ready.")
print("Booting...")
`,cases:[{expected:`Booting...
Checking sensors...
Ready.`}],points:5,hints:["Look at the first line of the expected output.","Move existing statements; do not rewrite their messages.","Check the result line by line, including punctuation."],markdown:"01-how-programs-work/02-sequence-and-tracing.md",existingPassKey:"cs1:unit01:pass:02-startup-sequence",existingDraftKey:"cs1:unit01:draft:02-startup-sequence",language:"python",markdownSource:`# Lesson 02 — Sequence and Tracing

## Computers follow an order

Python usually executes instructions **top to bottom**, one line at a time.

\`\`\`python
print("First")
print("Second")
print("Third")
\`\`\`

**Output**

\`\`\`text
First
Second
Third
\`\`\`

Reversing two lines changes the result.

A **trace** is a record of what a program does, step by step. Before running a program, try predicting its output.

| Line executed | Output added |
|---|---|
| \`print("Checking battery")\` | \`Checking battery\` |
| \`print("Starting motor")\` | \`Starting motor\` |

\`print()\` normally ends with a new line, so each call displays its message on a separate line.

## Practice: Startup Sequence

A robot should display these three messages in the following order:

\`\`\`text
Booting...
Checking sensors...
Ready.
\`\`\`

The starter code contains the right messages but in the wrong order. Move the instructions into the correct sequence. [View starter](practice/02-startup-sequence/main.py).

## Stop and think

- Can all three messages be correct while the overall output is wrong?
- Why should a programmer test the **order** of output as well as the words themselves?
`},{id:"01-how-programs-work/03-fix-the-messages",unit:1,unitName:"How Programs Work",lesson:3,slug:"03-fix-the-messages",title:"Comments and Debugging",concept:"Comments and debugging",summary:"Read an error message, repair the instructions, and try again.",mode:"script",starter:`# This program has syntax errors. Find and repair them.
print("Debugging in progress"
print('Problem solved")
`,cases:[{expected:`Debugging in progress
Problem solved`}],points:5,hints:["Run the starter first. What type of error appears?","Match every opening parenthesis with a closing one.","Match each opening quotation mark with the same kind of closing quote, then try again."],markdown:"01-how-programs-work/03-comments-and-debugging.md",existingPassKey:"cs1:unit01:pass:03-fix-the-messages",existingDraftKey:"cs1:unit01:draft:03-fix-the-messages",language:"python",markdownSource:`# Lesson 03 — Comments and Debugging

## Comments explain code

A comment starts with \`#\`. Python ignores the comment when running the program.

\`\`\`python
# Explain what this program is doing.
print("Systems ready")
\`\`\`

**Output**

\`\`\`text
Systems ready
\`\`\`

Comments can make code more understandable, but they do not fix incorrect instructions.

## Not all bugs are the same

A **syntax error** means Python cannot understand the code's structure. For example:

\`\`\`python
print("Starting..."
\`\`\`

Python reports an error because the parentheses are unbalanced.

A **logic error** means the program runs but produces the wrong behavior:

\`\`\`python
print("Task finished")
print("Task started")
\`\`\`

Both instructions are valid. Their order might be incorrect for the intended task.

## A debugging habit

1. Read the expected behavior.
2. Run the program and look closely at the error or output.
3. Change one thing you believe is wrong.
4. Run again and compare.

## Practice: Fix the Messages

The starter has punctuation mistakes that prevent the program from running. Correct them so the program displays exactly:

\`\`\`text
Debugging in progress
Problem solved
\`\`\`

[View starter](practice/03-fix-the-messages/main.py).

## Stop and think

- Does a program that runs without errors always produce the correct output?
- How can an error message help narrow down where a mistake happened?
`},{id:"01-how-programs-work/04-robotics-status",unit:1,unitName:"How Programs Work",lesson:4,slug:"04-robotics-status",title:"Cumulative Mini-Project",concept:"Cumulative project",summary:"Combine printing, sequence, and comments in a program you write yourself.",mode:"script",starter:`# Write a three-line robotics status display.
# Include a comment explaining the purpose of your program.
`,cases:[{expected:`Wagner Robotics
System online
Ready to launch`}],points:5,hints:["Remember how Python moves from one line to the next.","The earlier lessons showed how to display text on separate lines.","Include one comment explaining the purpose of your script."],markdown:"01-how-programs-work/04-mini-project.md",existingPassKey:"cs1:unit01:pass:04-robotics-status",existingDraftKey:"cs1:unit01:draft:04-robotics-status",language:"python",markdownSource:`# Lesson 04 — Cumulative Mini-Project: Robotics Status

You've practiced producing output, arranging instructions, and debugging syntax. Now combine these skills without a step-by-step code template.

## Scenario

A student robotics team is preparing a display for a demonstration. When the status program starts, it should display exactly these three lines, in order:

\`\`\`text
Wagner Robotics
System online
Ready to launch
\`\`\`

## Your task

In [\`practice/04-robotics-status/main.py\`](practice/04-robotics-status/main.py), write your own Python instructions.

Requirements:

- Use the Python skills from this unit.
- Include a short comment stating the purpose of the program.
- Display the messages in the required order.
- Match capitalization, spelling, punctuation, and spaces.
- No keyboard input, variables, loops, or custom functions are required.

## Before checking

Read your script from the top down and **predict** its output. Then run it and compare what appears.

If your code produces an error, use the debugging routine from Lesson 03.

## Reflection

In one or two sentences, explain why precise instructions matter when writing a program for a real robot, mobile app, or website.
`}],uy=[{id:"02-values-and-variables/01-meet-variables",unit:2,unitName:"Values, Variables & Expressions",lesson:1,slug:"01-meet-variables",title:"Names for Changing Information",concept:"Variables and assignment  ",summary:"Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.",mode:"script",starter:`# Name the player with a variable, then display the required message.
`,cases:[{expected:"Player: Nova"}],points:5,hints:["How do you store text in a variable?","`print()` can accept a label and a variable separated by a comma.","Check the space after the colon in the displayed output."],markdown:"02-values-and-variables/lessons/01-meet-variables.md",language:"python",markdownSource:`# Values, Variables & Expressions — Lesson 1: Names for changing information

**New skill:** Variables and assignment  
**Previously learned:** Unit 01 — output, execution, and debugging

## Why this matters

Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.

## Study this example

\`\`\`python
player = 'Nova'
print('Player:', player)
player = 'Atlas'
print('Player:', player)
\`\`\`

Assignment uses a single equals sign. Python uses the current value when it reaches each print statement. Renaming the player changes later output, not previous output.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

What does the second print statement show? Why?

## Common mistake

Text values require quotation marks, but variable names do not.

## Practice: Names for changing information

Create a variable named \`player\` storing the text \`Nova\`. Display exactly \`Player: Nova\` using the variable and \`print()\`.

**Expected console output**

\`\`\`text
Player: Nova
\`\`\`

**Starter file:** [\`main.py\`](../practice/01-meet-variables/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

How do you store text in a variable?

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

\`print()\` can accept a label and a variable separated by a comma.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Check the space after the colon in the displayed output.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"02-values-and-variables/02-numbers-and-operations",unit:2,unitName:"Values, Variables & Expressions",lesson:2,slug:"02-numbers-and-operations",title:"Calculate with Numbers",concept:"Integer arithmetic  ",summary:"Unlike strings, integers support calculations. Python evaluates arithmetic expressions before producing output.",mode:"script",starter:`# How many minutes are spent in three sessions?
sessions = 3
minutes = 45
# Calculate and print the total.
`,cases:[{expected:"135"}],points:5,hints:["Identify the operation that combines repeated equal durations.","Use the two existing variables rather than printing 135 directly.","`print()` should display the numeric result."],markdown:"02-values-and-variables/lessons/02-numbers-and-operations.md",language:"python",markdownSource:`# Values, Variables & Expressions — Lesson 2: Calculate with numbers

**New skill:** Integer arithmetic  
**Previously learned:** Unit 01 — output, execution, and debugging

## Why this matters

Unlike strings, integers support calculations. Python evaluates arithmetic expressions before producing output.

## Study this example

\`\`\`python
minutes = 30
sessions = 4
print(minutes * sessions)
print(15 // 4)
print(15 % 4)
\`\`\`

\`*\` multiplies. \`//\` gives a whole-number quotient; \`%\` gives a remainder. The result of 30 × 4 is 120. You can keep numbers in variables and compute when needed.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Predict \`7 * 6\`, \`17 // 5\`, and \`17 % 5\` before running.

## Common mistake

Quoted numbers such as \`'12'\` are strings, not integers.

## Practice: Calculate with numbers

A robotics club runs \`3\` sessions lasting \`45\` minutes each. Use variables named \`sessions\` and \`minutes\` to calculate and print the **total number of minutes**: \`135\`.

**Expected console output**

\`\`\`text
135
\`\`\`

**Starter file:** [\`main.py\`](../practice/02-numbers-and-operations/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Identify the operation that combines repeated equal durations.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Use the two existing variables rather than printing 135 directly.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

\`print()\` should display the numeric result.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"02-values-and-variables/03-types-and-conversion",unit:2,unitName:"Values, Variables & Expressions",lesson:3,slug:"03-types-and-conversion",title:"Numbers Aren't Always Text",concept:"String, int, float, conversion  ",summary:"Python gives values different types. Strings hold text; integers hold whole numbers; floats hold decimal numbers.",mode:"script",starter:`# Give the two variables their correct numeric types.
quantity = 8
price = 2.5
# Display each type name on its own line.
`,cases:[{expected:`int
float`}],points:10,hints:["Review `type(value).__name__` in the example.","You need two print statements, in the correct order.","Do not put quotation marks around the number 8."],markdown:"02-values-and-variables/lessons/03-types-and-conversion.md",language:"python",markdownSource:`# Values, Variables & Expressions — Lesson 3: Numbers aren't always text

**New skill:** String, int, float, conversion  
**Previously learned:** Unit 01 — output, execution, and debugging

## Why this matters

Python gives values different types. Strings hold text; integers hold whole numbers; floats hold decimal numbers.

## Study this example

\`\`\`python
count = 6
rate = 2.5
print(type(count).__name__)
print(type(rate).__name__)
print(int('8') + count)
\`\`\`

\`type()\` identifies a value's type, and \`.__name__\` provides its readable name. \`int('8')\` turns a numeric string into an integer so arithmetic works.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

What happens if you try \`'8' + 6\` without conversion?

## Common mistake

\`'5' + '2'\` joins strings into \`'52'\`, rather than adding them to get 7.

## Practice: Numbers aren't always text

Set \`quantity = 8\` as an integer and \`price = 2.5\` as a float. Print the type name of \`quantity\` on the first line and the type name of \`price\` on the second. The output must be exactly \`int\` then \`float\`.

**Expected console output**

\`\`\`text
int
float
\`\`\`

**Starter file:** [\`main.py\`](../practice/03-types-and-conversion/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Review \`type(value).__name__\` in the example.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

You need two print statements, in the correct order.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Do not put quotation marks around the number 8.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"02-values-and-variables/04-build-a-price-calculator",unit:2,unitName:"Values, Variables & Expressions",lesson:4,slug:"04-build-a-price-calculator",title:"Ticket Cost",concept:"Variables and expressions together  ",summary:"Real programs calculate new information using values they've stored. This mini-project applies your variable and arithmetic skills.",mode:"script",starter:`# Build a small price calculator with variables.
passes = 4
price = 12
# Compute the result and print the labeled total.
`,cases:[{expected:"Total: 48"}],points:15,hints:["Multiply the number of passes by the price.","You can store the calculation in a `total` variable.","Print a label and the computed value in a single statement."],markdown:"02-values-and-variables/lessons/04-build-a-price-calculator.md",language:"python",markdownSource:`# Values, Variables & Expressions — Lesson 4: Build: Ticket Cost

**New skill:** Variables and expressions together  
**Previously learned:** Unit 01 — output, execution, and debugging

## Why this matters

Real programs calculate new information using values they've stored. This mini-project applies your variable and arithmetic skills.

## Study this example

\`\`\`python
items = 2
cost_each = 7
subtotal = items * cost_each
print('Subtotal:', subtotal)
\`\`\`

The variable \`subtotal\` captures a calculated value, making the code clearer and easier to change. Notice that print separates the label and number with a space.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

If \`items\` becomes 5, which line must change?

## Common mistake

Do not hardcode the answer when you can calculate from the given variables.

## Practice: Build: Ticket Cost

A club sells \`4\` passes at \`$12\` each. Define variables \`passes\` and \`price\`, calculate the total, and display exactly \`Total: 48\`.

**Expected console output**

\`\`\`text
Total: 48
\`\`\`

**Starter file:** [\`main.py\`](../practice/04-build-a-price-calculator/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Multiply the number of passes by the price.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

You can store the calculation in a \`total\` variable.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Print a label and the computed value in a single statement.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`}],cy=[{id:"03-functions-and-parameters/01-functions-return",unit:3,unitName:"Functions, Parameters & Return Values",lesson:1,slug:"01-functions-return",title:"Returning an Answer",concept:"Function definitions and return  ",summary:"A function packages instructions into a reusable operation. A function can give a result back with `return`.",mode:"function",starter:`def increment_number(number):
    # Return the number that comes immediately after this one.
    pass
`,cases:[{call:"increment_number(4)",expected:"5"},{call:"increment_number(-1)",expected:"0"},{call:"increment_number(99)",expected:"100"}],points:5,hints:["The input arrives in a parameter called `number`.","Use addition with the value given to you.","The grader needs `return`, not `print`."],markdown:"03-functions-and-parameters/lessons/01-functions-return.md",functionName:"increment_number",language:"python",markdownSource:`# Functions, Parameters & Return Values — Lesson 1: Returning an answer

**New skill:** Function definitions and return  
**Previously learned:** Unit 02 — data types, variables, expressions

## Why this matters

A function packages instructions into a reusable operation. A function can give a result back with \`return\`.

## Study this example

\`\`\`python
def double(n):
    return n * 2

print(double(4))
\`\`\`

\`def\` starts a function definition. Its indented body runs when called. \`return\` gives a value to the caller. A function with no explicit return produces \`None\`.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

How does \`double(7)\` differ from printing the number 14 inside the function?

## Common mistake

Printing a value is not the same as returning it.

## Practice: Returning an answer

Complete \`increment_number(number)\` so it returns \`number + 1\`, without printing the answer.

**Example 1 — Input**

\`\`\`python
increment_number(4)
\`\`\`

**Output**

\`\`\`python
5
\`\`\`

**Example 2 — Input**

\`\`\`python
increment_number(-1)
\`\`\`

**Output**

\`\`\`python
0
\`\`\`

**Example 3 — Input**

\`\`\`python
increment_number(99)
\`\`\`

**Output**

\`\`\`python
100
\`\`\`

**Starter file:** [\`main.py\`](../practice/01-functions-return/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

The input arrives in a parameter called \`number\`.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Use addition with the value given to you.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

The grader needs \`return\`, not \`print\`.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"03-functions-and-parameters/02-parameters",unit:3,unitName:"Functions, Parameters & Return Values",lesson:2,slug:"02-parameters",title:"Working with Two Inputs",concept:"Parameters and arguments  ",summary:"Functions can have more than one parameter. An argument is the actual value supplied for a parameter when a function is called.",mode:"function",starter:`def calculate_pay(hours, rate):
    # Compute pay from the two given parameters.
    pass
`,cases:[{call:"calculate_pay(3, 12)",expected:"36"},{call:"calculate_pay(0, 14)",expected:"0"},{call:"calculate_pay(2, 7.5)",expected:"15.0"}],points:5,hints:["Look at which parameter is hours and which is rate.","A multiplication expression produces the total pay.","Return the numeric answer."],markdown:"03-functions-and-parameters/lessons/02-parameters.md",functionName:"calculate_pay",language:"python",markdownSource:`# Functions, Parameters & Return Values — Lesson 2: Working with two inputs

**New skill:** Parameters and arguments  
**Previously learned:** Unit 02 — data types, variables, expressions

## Why this matters

Functions can have more than one parameter. An argument is the actual value supplied for a parameter when a function is called.

## Study this example

\`\`\`python
def perimeter(width, height):
    return 2 * (width + height)

print(perimeter(3, 5))
\`\`\`

When called with \`(3, 5)\`, \`width\` is 3 and \`height\` is 5. The expression calculates the perimeter and returns 16.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

What would the example return for width 2 and height 4?

## Common mistake

Don't swap parameters accidentally when their positions have different meanings.

## Practice: Working with two inputs

Complete \`calculate_pay(hours, rate)\` to return the total pay calculated by multiplying hours by the hourly rate.

**Example 1 — Input**

\`\`\`python
calculate_pay(3, 12)
\`\`\`

**Output**

\`\`\`python
36
\`\`\`

**Example 2 — Input**

\`\`\`python
calculate_pay(0, 14)
\`\`\`

**Output**

\`\`\`python
0
\`\`\`

**Example 3 — Input**

\`\`\`python
calculate_pay(2, 7.5)
\`\`\`

**Output**

\`\`\`python
15.0
\`\`\`

**Starter file:** [\`main.py\`](../practice/02-parameters/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Look at which parameter is hours and which is rate.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

A multiplication expression produces the total pay.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Return the numeric answer.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"03-functions-and-parameters/03-strings-from-functions",unit:3,unitName:"Functions, Parameters & Return Values",lesson:3,slug:"03-strings-from-functions",title:"Return a String",concept:"String expressions and return types  ",summary:"Functions don't have to return numbers. A function can construct and return a message using text and its inputs.",mode:"function",starter:`def create_greeting(username):
    # Build a welcome string using the argument.
    pass
`,cases:[{call:"create_greeting('Riley')",expected:"'Welcome, Riley!'"},{call:"create_greeting('Kai')",expected:"'Welcome, Kai!'"},{call:"create_greeting('')",expected:"'Welcome, !'"}],points:10,hints:["You can join smaller strings with `+`.","Use the parameter between the greeting and the exclamation mark.","The result should be a string returned by the function."],markdown:"03-functions-and-parameters/lessons/03-strings-from-functions.md",functionName:"create_greeting",language:"python",markdownSource:`# Functions, Parameters & Return Values — Lesson 3: Return a string

**New skill:** String expressions and return types  
**Previously learned:** Unit 02 — data types, variables, expressions

## Why this matters

Functions don't have to return numbers. A function can construct and return a message using text and its inputs.

## Study this example

\`\`\`python
def tag(name):
    return 'Hi, ' + name

print(tag('Sam'))
\`\`\`

The \`+\` operator concatenates strings when both sides are text. The returned value has type \`str\`.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Why do you need the space after the comma in \`'Hi, '\`?

## Common mistake

\`return 'Hi, name'\` returns the literal word name, not the parameter's value.

## Practice: Return a string

Complete \`create_greeting(username)\` to return \`Welcome, <username>!\` with the actual username inserted. Preserve the exact punctuation.

**Example 1 — Input**

\`\`\`python
create_greeting('Riley')
\`\`\`

**Output**

\`\`\`python
'Welcome, Riley!'
\`\`\`

**Example 2 — Input**

\`\`\`python
create_greeting('Kai')
\`\`\`

**Output**

\`\`\`python
'Welcome, Kai!'
\`\`\`

**Example 3 — Input**

\`\`\`python
create_greeting('')
\`\`\`

**Output**

\`\`\`python
'Welcome, !'
\`\`\`

**Starter file:** [\`main.py\`](../practice/03-strings-from-functions/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

You can join smaller strings with \`+\`.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Use the parameter between the greeting and the exclamation mark.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

The result should be a string returned by the function.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"03-functions-and-parameters/04-build-area-tool",unit:3,unitName:"Functions, Parameters & Return Values",lesson:4,slug:"04-build-area-tool",title:"Rectangle Area Tool",concept:"Reusable functions and expressions  ",summary:"A classroom design app needs a reusable calculation rather than manually recalculating the area of every rectangle.",mode:"function",starter:`def calculate_rectangle_area(width, height):
    # Return the area based on the supplied dimensions.
    pass
`,cases:[{call:"calculate_rectangle_area(5, 3)",expected:"15"},{call:"calculate_rectangle_area(0, 10)",expected:"0"},{call:"calculate_rectangle_area(2.5, 4)",expected:"10.0"}],points:15,hints:["Area is width multiplied by height.","Don't display output with `print()`.","Return the calculated value directly or save it to a variable before returning."],markdown:"03-functions-and-parameters/lessons/04-build-area-tool.md",functionName:"calculate_rectangle_area",language:"python",markdownSource:`# Functions, Parameters & Return Values — Lesson 4: Build: Rectangle Area Tool

**New skill:** Reusable functions and expressions  
**Previously learned:** Unit 02 — data types, variables, expressions

## Why this matters

A classroom design app needs a reusable calculation rather than manually recalculating the area of every rectangle.

## Study this example

\`\`\`python
def square_area(side):
    return side * side

print(square_area(5))
\`\`\`

The caller provides a value, and the function returns a result. One function works for many different input values.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Which parts of the function are general enough to work with a different square size?

## Common mistake

Do not hardcode the sample result; the checker will use additional arguments.

## Practice: Build: Rectangle Area Tool

Complete \`calculate_rectangle_area(width, height)\` to return the area of a rectangle (\`width * height\`). It must work with positive and zero dimensions.

**Example 1 — Input**

\`\`\`python
calculate_rectangle_area(5, 3)
\`\`\`

**Output**

\`\`\`python
15
\`\`\`

**Example 2 — Input**

\`\`\`python
calculate_rectangle_area(0, 10)
\`\`\`

**Output**

\`\`\`python
0
\`\`\`

**Example 3 — Input**

\`\`\`python
calculate_rectangle_area(2.5, 4)
\`\`\`

**Output**

\`\`\`python
10.0
\`\`\`

**Starter file:** [\`main.py\`](../practice/04-build-area-tool/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Area is width multiplied by height.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Don't display output with \`print()\`.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Return the calculated value directly or save it to a variable before returning.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`}],dy=[{id:"04-comparisons-and-boolean-logic/01-comparisons",unit:4,unitName:"Comparisons & Boolean Logic",lesson:1,slug:"01-comparisons",title:"Ask Python a Question",concept:"Comparison operators and Boolean values  ",summary:"A comparison is a question that evaluates to a Boolean value: `True` or `False`.",mode:"function",starter:`def has_required_points(current, required):
    # Return whether current meets or exceeds required.
    pass
`,cases:[{call:"has_required_points(8, 5)",expected:"True"},{call:"has_required_points(5, 5)",expected:"True"},{call:"has_required_points(4, 5)",expected:"False"}],points:5,hints:["Which operator means greater than **or equal to**?","A comparison already produces `True` or `False`.","Return the result of the comparison."],markdown:"04-comparisons-and-boolean-logic/lessons/01-comparisons.md",functionName:"has_required_points",language:"python",markdownSource:`# Comparisons & Boolean Logic — Lesson 1: Ask Python a question

**New skill:** Comparison operators and Boolean values  
**Previously learned:** Unit 03 — parameters and return values

## Why this matters

A comparison is a question that evaluates to a Boolean value: \`True\` or \`False\`.

## Study this example

\`\`\`python
print(7 > 3)
print(4 == 4)
print(2 != 2)
\`\`\`

\`>\` asks whether one value is larger. \`==\` checks equality. \`!=\` checks inequality. The result is a Boolean, not the string \`'True'\`.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Predict \`5 >= 5\` and \`5 > 5\`.

## Common mistake

Use \`==\` for comparison and \`=\` for assignment.

## Practice: Ask Python a question

Complete \`has_required_points(current, required)\` to return \`True\` if the current score is at least the required score, or \`False\` otherwise.

**Example 1 — Input**

\`\`\`python
has_required_points(8, 5)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 2 — Input**

\`\`\`python
has_required_points(5, 5)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 3 — Input**

\`\`\`python
has_required_points(4, 5)
\`\`\`

**Output**

\`\`\`python
False
\`\`\`

**Starter file:** [\`main.py\`](../practice/01-comparisons/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Which operator means greater than **or equal to**?

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

A comparison already produces \`True\` or \`False\`.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Return the result of the comparison.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"04-comparisons-and-boolean-logic/02-equality",unit:4,unitName:"Comparisons & Boolean Logic",lesson:2,slug:"02-equality",title:"Exact Matches Matter",concept:"Equality and inequality  ",summary:"Some actions should only happen when two values match exactly.",mode:"function",starter:`def codes_match(expected_code, entered_code):
    # Compare both strings without changing them.
    pass
`,cases:[{call:"codes_match('AB7', 'AB7')",expected:"True"},{call:"codes_match('AB7', 'ab7')",expected:"False"},{call:"codes_match('', '')",expected:"True"}],points:5,hints:["String comparison is case-sensitive by default.","Use the equality operator.","Return a Boolean, not a text message."],markdown:"04-comparisons-and-boolean-logic/lessons/02-equality.md",functionName:"codes_match",language:"python",markdownSource:`# Comparisons & Boolean Logic — Lesson 2: Exact matches matter

**New skill:** Equality and inequality  
**Previously learned:** Unit 03 — parameters and return values

## Why this matters

Some actions should only happen when two values match exactly.

## Study this example

\`\`\`python
entered = 'UP'
correct = 'UP'
print(entered == correct)
print(entered != 'up')
\`\`\`

String equality is case-sensitive. \`'UP'\` equals \`'UP'\`, but it does not equal \`'up'\`.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Would a string password match if its capitalization changes?

## Common mistake

Avoid confusing assignment (\`=\`) and equality (\`==\`).

## Practice: Exact matches matter

Complete \`codes_match(expected_code, entered_code)\` so it returns a Boolean indicating whether the two strings match exactly.

**Example 1 — Input**

\`\`\`python
codes_match('AB7', 'AB7')
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 2 — Input**

\`\`\`python
codes_match('AB7', 'ab7')
\`\`\`

**Output**

\`\`\`python
False
\`\`\`

**Example 3 — Input**

\`\`\`python
codes_match('', '')
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Starter file:** [\`main.py\`](../practice/02-equality/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

String comparison is case-sensitive by default.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Use the equality operator.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Return a Boolean, not a text message.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"04-comparisons-and-boolean-logic/03-and-or-not",unit:4,unitName:"Comparisons & Boolean Logic",lesson:3,slug:"03-and-or-not",title:"Combine Conditions",concept:"Logical operators  ",summary:"Real decisions often require more than one condition. Python combines Boolean expressions with `and`, `or`, and `not`.",mode:"function",starter:`def can_send_notification(online, muted):
    # Combine both Boolean inputs.
    pass
`,cases:[{call:"can_send_notification(True, False)",expected:"True"},{call:"can_send_notification(True, True)",expected:"False"},{call:"can_send_notification(False, False)",expected:"False"}],points:10,hints:["Both online and not muted must be true.","`not` reverses the muted flag.","Combine the conditions with `and`."],markdown:"04-comparisons-and-boolean-logic/lessons/03-and-or-not.md",functionName:"can_send_notification",language:"python",markdownSource:`# Comparisons & Boolean Logic — Lesson 3: Combine conditions

**New skill:** Logical operators  
**Previously learned:** Unit 03 — parameters and return values

## Why this matters

Real decisions often require more than one condition. Python combines Boolean expressions with \`and\`, \`or\`, and \`not\`.

## Study this example

\`\`\`python
has_pass = True
is_late = False
print(has_pass and not is_late)
print(has_pass or is_late)
\`\`\`

\`and\` requires both sides to be true. \`or\` requires at least one side true. \`not\` reverses a Boolean.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Would \`False or True\` be true? What about \`True and False\`?

## Common mistake

Use lowercase keywords \`and\`, \`or\`, \`not\`, but capitalized Boolean values \`True\` and \`False\`.

## Practice: Combine conditions

Complete \`can_send_notification(online, muted)\` to return \`True\` only when the player is online **and not muted**.

**Example 1 — Input**

\`\`\`python
can_send_notification(True, False)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 2 — Input**

\`\`\`python
can_send_notification(True, True)
\`\`\`

**Output**

\`\`\`python
False
\`\`\`

**Example 3 — Input**

\`\`\`python
can_send_notification(False, False)
\`\`\`

**Output**

\`\`\`python
False
\`\`\`

**Starter file:** [\`main.py\`](../practice/03-and-or-not/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Both online and not muted must be true.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

\`not\` reverses the muted flag.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Combine the conditions with \`and\`.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`},{id:"04-comparisons-and-boolean-logic/04-build-entry-check",unit:4,unitName:"Comparisons & Boolean Logic",lesson:4,slug:"04-build-entry-check",title:"Entry Check",concept:"Combining comparisons and logical operators  ",summary:"An event app can decide whether a person qualifies based on a pass or an age threshold.",mode:"function",starter:`def can_enter_event(has_pass, age):
    # Allow a valid pass OR meeting the age requirement.
    pass
`,cases:[{call:"can_enter_event(True, 12)",expected:"True"},{call:"can_enter_event(False, 18)",expected:"True"},{call:"can_enter_event(False, 17)",expected:"False"},{call:"can_enter_event(False, 35)",expected:"True"}],points:15,hints:["Identify the two ways a person can qualify.","Age must be compared to 18, including 18 itself.","Join the two qualification conditions using `or`."],markdown:"04-comparisons-and-boolean-logic/lessons/04-build-entry-check.md",functionName:"can_enter_event",language:"python",markdownSource:`# Comparisons & Boolean Logic — Lesson 4: Build: Entry Check

**New skill:** Combining comparisons and logical operators  
**Previously learned:** Unit 03 — parameters and return values

## Why this matters

An event app can decide whether a person qualifies based on a pass or an age threshold.

## Study this example

\`\`\`python
def can_watch(age, has_ticket):
    return age >= 13 and has_ticket
\`\`\`

The comparison \`age >= 13\` returns a Boolean. \`and\` combines that with the second Boolean parameter.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

Does the sample function allow a twelve-year-old with a ticket?

## Common mistake

Be explicit about whether the rule requires both conditions or only one.

## Practice: Build: Entry Check

Complete \`can_enter_event(has_pass, age)\` so entry is allowed (\`True\`) if the person has a pass **or** is at least \`18\` years old. Otherwise return \`False\`.

**Example 1 — Input**

\`\`\`python
can_enter_event(True, 12)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 2 — Input**

\`\`\`python
can_enter_event(False, 18)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Example 3 — Input**

\`\`\`python
can_enter_event(False, 17)
\`\`\`

**Output**

\`\`\`python
False
\`\`\`

**Example 4 — Input**

\`\`\`python
can_enter_event(False, 35)
\`\`\`

**Output**

\`\`\`python
True
\`\`\`

**Starter file:** [\`main.py\`](../practice/04-build-entry-check/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

Identify the two ways a person can qualify.

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

Age must be compared to 18, including 18 itself.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Join the two qualification conditions using \`or\`.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`}],py=[{id:"05-conditional-execution/01-first-if",unit:5,unitName:"Conditional Execution",lesson:1,slug:"01-first-if",title:"Make a Choice with if",concept:"If statements and indentation  ",summary:"Programs can make a choice based on a Boolean expression. Python executes the indented body of an if statement only when its condition is true.",mode:"function",starter:`def classify_temperature(temperature):
    message = 'Normal'
    # Change the message when the temperature is below 10.
    return message
`,cases:[{call:"classify_temperature(5)",expected:"'Cold alert'"},{call:"classify_temperature(10)",expected:"'Normal'"},{call:"classify_temperature(-4)",expected:"'Cold alert'"}],points:5,hints:["Choose the comparison for below 10.","Only update `message` when your condition is true.","Keep `return message` after the conditional block."],markdown:"05-conditional-execution/lessons/01-first-if.md",functionName:"classify_temperature",language:"python",markdownSource:`# Conditional Execution — Lesson 1: Make a choice with if

**New skill:** If statements and indentation  
**Previously learned:** Unit 04 — comparisons and Boolean logic

## Why this matters

Programs can make a choice based on a Boolean expression. Python executes the indented body of an if statement only when its condition is true.

## Study this example

\`\`\`python
def warning(battery):
    message = 'Ready'
    if battery < 20:
        message = 'Charge needed'
    return message
\`\`\`

For \`warning(15)\` the condition is true, so the message changes. For \`warning(90)\` Python skips the indented assignment and returns 'Ready'. The colon and indentation are required.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

What would \`warning(20)\` return? What does the indentation tell Python?

## Common mistake

The colon after if and the indentation underneath it are part of Python syntax.

## Practice

Complete \`classify_temperature(temperature)\` so it returns \`'Cold alert'\` for temperatures **below 10**, and \`'Normal'\` otherwise.

### Public example 1

**Input**

\`\`\`python
classify_temperature(5)
\`\`\`

**Output**

\`\`\`python
'Cold alert'
\`\`\`

### Public example 2

**Input**

\`\`\`python
classify_temperature(10)
\`\`\`

**Output**

\`\`\`python
'Normal'
\`\`\`

### Public example 3

**Input**

\`\`\`python
classify_temperature(-4)
\`\`\`

**Output**

\`\`\`python
'Cold alert'
\`\`\`

**[Open the Python starter](../practice/01-first-if/main.py)**

<details>
<summary>Hint 1</summary>

Choose the comparison for below 10.

</details>

<details>
<summary>Hint 2</summary>

Only update \`message\` when your condition is true.

</details>

<details>
<summary>Hint 3</summary>

Keep \`return message\` after the conditional block.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"05-conditional-execution/02-if-else",unit:5,unitName:"Conditional Execution",lesson:2,slug:"02-if-else",title:"Two Possible Paths",concept:"If and else  ",summary:"An `if`/`else` structure guarantees that exactly one of two branches runs.",mode:"function",starter:`def classify_pass_status(points):
    # Decide between the two exact messages.
    pass
`,cases:[{call:"classify_pass_status(70)",expected:"'Pass'"},{call:"classify_pass_status(69)",expected:"'Retry'"},{call:"classify_pass_status(100)",expected:"'Pass'"}],points:5,hints:["Which comparison includes 70?","Write one branch for meeting the threshold and one for failing it.","Return the exact capitalized word requested."],markdown:"05-conditional-execution/lessons/02-if-else.md",functionName:"classify_pass_status",language:"python",markdownSource:`# Conditional Execution — Lesson 2: Two possible paths

**New skill:** If and else  
**Previously learned:** Unit 04 — comparisons and Boolean logic

## Why this matters

An \`if\`/\`else\` structure guarantees that exactly one of two branches runs.

## Study this example

\`\`\`python
def can_start(energy):
    if energy >= 50:
        return 'Start'
    else:
        return 'Recharge'
\`\`\`

When the comparison is true, the first branch returns. Otherwise, the else branch returns. Both return values are strings.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

What does \`can_start(50)\` return, and why?

## Common mistake

Avoid returning a Boolean when the prompt explicitly requires a string.

## Practice

Complete \`classify_pass_status(points)\` so it returns \`'Pass'\` for scores at least **70**, and \`'Retry'\` otherwise.

### Public example 1

**Input**

\`\`\`python
classify_pass_status(70)
\`\`\`

**Output**

\`\`\`python
'Pass'
\`\`\`

### Public example 2

**Input**

\`\`\`python
classify_pass_status(69)
\`\`\`

**Output**

\`\`\`python
'Retry'
\`\`\`

### Public example 3

**Input**

\`\`\`python
classify_pass_status(100)
\`\`\`

**Output**

\`\`\`python
'Pass'
\`\`\`

**[Open the Python starter](../practice/02-if-else/main.py)**

<details>
<summary>Hint 1</summary>

Which comparison includes 70?

</details>

<details>
<summary>Hint 2</summary>

Write one branch for meeting the threshold and one for failing it.

</details>

<details>
<summary>Hint 3</summary>

Return the exact capitalized word requested.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"05-conditional-execution/03-elif-bands",unit:5,unitName:"Conditional Execution",lesson:3,slug:"03-elif-bands",title:"More than Two Outcomes",concept:"Elif chains and mutually exclusive ranges  ",summary:"Use `elif` to check another condition after the first fails. In a chain, Python selects the first true branch.",mode:"function",starter:`def classify_score(score):
    # Choose exactly one award band.
    pass
`,cases:[{call:"classify_score(92)",expected:"'Gold'"},{call:"classify_score(70)",expected:"'Silver'"},{call:"classify_score(69)",expected:"'Bronze'"},{call:"classify_score(90)",expected:"'Gold'"}],points:10,hints:["Check the highest threshold first.","After scores of 90+ are handled, what does >= 70 mean?","Use `else` for every remaining score."],markdown:"05-conditional-execution/lessons/03-elif-bands.md",functionName:"classify_score",language:"python",markdownSource:`# Conditional Execution — Lesson 3: More than two outcomes

**New skill:** Elif chains and mutually exclusive ranges  
**Previously learned:** Unit 04 — comparisons and Boolean logic

## Why this matters

Use \`elif\` to check another condition after the first fails. In a chain, Python selects the first true branch.

## Study this example

\`\`\`python
def light(status):
    if status >= 80:
        return 'Green'
    elif status >= 40:
        return 'Yellow'
    else:
        return 'Red'
\`\`\`

A value of 90 chooses the first branch. A value of 60 skips the first but matches the second. A value of 20 reaches else.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

Why does \`light(95)\` return 'Green' rather than 'Yellow' even though 95 is also >= 40?

## Common mistake

Always order comparisons with overlapping ranges carefully; earlier matching branches win.

## Practice

Complete \`classify_score(score)\` to return \`'Gold'\` for **90 or above**, \`'Silver'\` for **70 through 89**, and \`'Bronze'\` for anything below 70.

### Public example 1

**Input**

\`\`\`python
classify_score(92)
\`\`\`

**Output**

\`\`\`python
'Gold'
\`\`\`

### Public example 2

**Input**

\`\`\`python
classify_score(70)
\`\`\`

**Output**

\`\`\`python
'Silver'
\`\`\`

### Public example 3

**Input**

\`\`\`python
classify_score(69)
\`\`\`

**Output**

\`\`\`python
'Bronze'
\`\`\`

### Public example 4

**Input**

\`\`\`python
classify_score(90)
\`\`\`

**Output**

\`\`\`python
'Gold'
\`\`\`

**[Open the Python starter](../practice/03-elif-bands/main.py)**

<details>
<summary>Hint 1</summary>

Check the highest threshold first.

</details>

<details>
<summary>Hint 2</summary>

After scores of 90+ are handled, what does >= 70 mean?

</details>

<details>
<summary>Hint 3</summary>

Use \`else\` for every remaining score.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"05-conditional-execution/04-build-ride-classifier",unit:5,unitName:"Conditional Execution",lesson:4,slug:"04-build-ride-classifier",title:"Event Ticket Classifier",concept:"Conditionals and Boolean logic together  ",summary:"A student event app classifies each ticket request using more than one condition.",mode:"function",starter:`def classify_ticket(age, has_pass):
    # A valid pass takes priority over age bands.
    pass
`,cases:[{call:"classify_ticket(15, True)",expected:"'Member'"},{call:"classify_ticket(15, False)",expected:"'Youth'"},{call:"classify_ticket(18, False)",expected:"'Guest'"},{call:"classify_ticket(30, True)",expected:"'Member'"}],points:15,hints:["Check the pass before classifying by age.","An age of 18 belongs to the Guest branch.","Use if / elif / else to select one exact label."],markdown:"05-conditional-execution/lessons/04-build-ride-classifier.md",functionName:"classify_ticket",language:"python",markdownSource:`# Conditional Execution — Lesson 4: Build: Event Ticket Classifier

**New skill:** Conditionals and Boolean logic together  
**Previously learned:** Unit 04 — comparisons and Boolean logic

## Why this matters

A student event app classifies each ticket request using more than one condition.

## Study this example

\`\`\`python
def category(age, vip):
    if vip:
        return 'Priority'
    elif age < 13:
        return 'Junior'
    else:
        return 'General'
\`\`\`

Priority comes first, so it applies even if the guest is also younger than 13. The order of the checks communicates the intended rule.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

Why does \`category(10, True)\` return 'Priority'?

## Common mistake

Do not test the age band before the VIP condition if priority must take precedence.

## Practice

Complete \`classify_ticket(age, has_pass)\` to return \`'Member'\` if \`has_pass\` is true, otherwise \`'Youth'\` if \`age\` is **under 18**, otherwise \`'Guest'\`. Return a string in every case.

### Public example 1

**Input**

\`\`\`python
classify_ticket(15, True)
\`\`\`

**Output**

\`\`\`python
'Member'
\`\`\`

### Public example 2

**Input**

\`\`\`python
classify_ticket(15, False)
\`\`\`

**Output**

\`\`\`python
'Youth'
\`\`\`

### Public example 3

**Input**

\`\`\`python
classify_ticket(18, False)
\`\`\`

**Output**

\`\`\`python
'Guest'
\`\`\`

### Public example 4

**Input**

\`\`\`python
classify_ticket(30, True)
\`\`\`

**Output**

\`\`\`python
'Member'
\`\`\`

**[Open the Python starter](../practice/04-build-ride-classifier/main.py)**

<details>
<summary>Hint 1</summary>

Check the pass before classifying by age.

</details>

<details>
<summary>Hint 2</summary>

An age of 18 belongs to the Guest branch.

</details>

<details>
<summary>Hint 3</summary>

Use if / elif / else to select one exact label.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`}],hy=[{id:"06-iteration/01-for-ranges",unit:6,unitName:"Iteration & Accumulation",lesson:1,slug:"01-for-ranges",title:"Repeat an Instruction",concept:"For loops and ranges  ",summary:"A loop makes Python repeat an instruction without copying the same line over and over. `range()` produces a sequence of integer values.",mode:"script",starter:`# Use one loop to print the integers 1 through 4.
`,cases:[{expected:`1
2
3
4`}],points:5,hints:["`range()` controls how many loop iterations occur.","The ending argument is not included.","Place a single print call inside the loop."],markdown:"06-iteration/lessons/01-for-ranges.md",language:"python",markdownSource:`# Iteration & Accumulation — Lesson 1: Repeat an instruction

**New skill:** For loops and ranges  
**Previously learned:** Unit 05 — conditional execution

## Why this matters

A loop makes Python repeat an instruction without copying the same line over and over. \`range()\` produces a sequence of integer values.

## Study this example

\`\`\`python
for checkpoint in range(1, 5):
    print(checkpoint)
\`\`\`

The displayed values are 1, 2, 3, 4. The final argument of \`range()\` is exclusive. The body must be indented.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

What values are produced by \`range(2, 6)\`?

## Common mistake

\`range(1, 5)\` does not include 5. Use \`range(1, 6)\` when you need to include 5.

## Practice

Use a loop with \`range()\` to display the integers **1, 2, 3, 4** on separate lines. Do not use four individual print statements.

**Expected console output**

\`\`\`text
1
2
3
4
\`\`\`

**[Open the Python starter](../practice/01-for-ranges/main.py)**

<details>
<summary>Hint 1</summary>

\`range()\` controls how many loop iterations occur.

</details>

<details>
<summary>Hint 2</summary>

The ending argument is not included.

</details>

<details>
<summary>Hint 3</summary>

Place a single print call inside the loop.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"06-iteration/02-running-total",unit:6,unitName:"Iteration & Accumulation",lesson:2,slug:"02-running-total",title:"Add Values as You Go",concept:"Accumulator variable  ",summary:"A running total begins at a starting value and changes every time a loop visits another item.",mode:"function",starter:`def sum_to_limit(limit):
    # Add every integer from 1 up to and including limit.
    pass
`,cases:[{call:"sum_to_limit(4)",expected:"10"},{call:"sum_to_limit(0)",expected:"0"},{call:"sum_to_limit(1)",expected:"1"},{call:"sum_to_limit(8)",expected:"36"}],points:5,hints:["Start a total variable at zero.","Remember the endpoint rule for `range()`.","Update the total on each iteration and return it at the end."],markdown:"06-iteration/lessons/02-running-total.md",functionName:"sum_to_limit",language:"python",markdownSource:`# Iteration & Accumulation — Lesson 2: Add values as you go

**New skill:** Accumulator variable  
**Previously learned:** Unit 05 — conditional execution

## Why this matters

A running total begins at a starting value and changes every time a loop visits another item.

## Study this example

\`\`\`python
total = 0
for number in range(1, 4):
    total += number
print(total)
\`\`\`

First total is 0. The loop adds 1, then 2, then 3, producing 6. \`+=\` is shorthand for assigning the previous value plus a new amount.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

What happens if the starting total is 10 instead of 0?

## Common mistake

Initialize the accumulator **before** the loop. Inside the loop would reset it on every iteration.

## Practice

Complete \`sum_to_limit(limit)\` to return the **sum of every integer from 1 through limit, inclusive**. \`limit\` is a nonnegative integer.

### Public example 1

**Input**

\`\`\`python
sum_to_limit(4)
\`\`\`

**Output**

\`\`\`python
10
\`\`\`

### Public example 2

**Input**

\`\`\`python
sum_to_limit(0)
\`\`\`

**Output**

\`\`\`python
0
\`\`\`

### Public example 3

**Input**

\`\`\`python
sum_to_limit(1)
\`\`\`

**Output**

\`\`\`python
1
\`\`\`

### Public example 4

**Input**

\`\`\`python
sum_to_limit(8)
\`\`\`

**Output**

\`\`\`python
36
\`\`\`

**[Open the Python starter](../practice/02-running-total/main.py)**

<details>
<summary>Hint 1</summary>

Start a total variable at zero.

</details>

<details>
<summary>Hint 2</summary>

Remember the endpoint rule for \`range()\`.

</details>

<details>
<summary>Hint 3</summary>

Update the total on each iteration and return it at the end.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"06-iteration/03-count-matches",unit:6,unitName:"Iteration & Accumulation",lesson:3,slug:"03-count-matches",title:"Count Matches in a Range",concept:"Counters, modulo, and conditional loops  ",summary:"You can combine an if statement with a loop to count how many numbers meet a rule.",mode:"function",starter:`def count_multiples_of_three(limit):
    # Count numbers in the range that are divisible by 3.
    pass
`,cases:[{call:"count_multiples_of_three(10)",expected:"3"},{call:"count_multiples_of_three(3)",expected:"1"},{call:"count_multiples_of_three(2)",expected:"0"},{call:"count_multiples_of_three(15)",expected:"5"}],points:10,hints:["Which operator checks if division has no remainder?","Visit each integer in the inclusive interval.","Only increase the counter for numbers divisible by 3."],markdown:"06-iteration/lessons/03-count-matches.md",functionName:"count_multiples_of_three",language:"python",markdownSource:`# Iteration & Accumulation — Lesson 3: Count matches in a range

**New skill:** Counters, modulo, and conditional loops  
**Previously learned:** Unit 05 — conditional execution

## Why this matters

You can combine an if statement with a loop to count how many numbers meet a rule.

## Study this example

\`\`\`python
count = 0
for n in range(1, 7):
    if n % 2 == 0:
        count += 1
print(count)
\`\`\`

The modulo operator \`%\` gives the remainder. Values divisible by 2 have a remainder of 0; among 1 through 6, there are three even numbers.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

How many even numbers are there from 1 through 9?

## Common mistake

Increment the count only if a number satisfies the condition, not on every loop iteration.

## Practice

Complete \`count_multiples_of_three(limit)\` to return how many positive integers from **1 through limit, inclusive** are divisible by **3**. \`limit\` is a nonnegative integer.

### Public example 1

**Input**

\`\`\`python
count_multiples_of_three(10)
\`\`\`

**Output**

\`\`\`python
3
\`\`\`

### Public example 2

**Input**

\`\`\`python
count_multiples_of_three(3)
\`\`\`

**Output**

\`\`\`python
1
\`\`\`

### Public example 3

**Input**

\`\`\`python
count_multiples_of_three(2)
\`\`\`

**Output**

\`\`\`python
0
\`\`\`

### Public example 4

**Input**

\`\`\`python
count_multiples_of_three(15)
\`\`\`

**Output**

\`\`\`python
5
\`\`\`

**[Open the Python starter](../practice/03-count-matches/main.py)**

<details>
<summary>Hint 1</summary>

Which operator checks if division has no remainder?

</details>

<details>
<summary>Hint 2</summary>

Visit each integer in the inclusive interval.

</details>

<details>
<summary>Hint 3</summary>

Only increase the counter for numbers divisible by 3.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`},{id:"06-iteration/04-build-launch-countdown",unit:6,unitName:"Iteration & Accumulation",lesson:4,slug:"04-build-launch-countdown",title:"Launch Countdown",concept:"Loops, conditions, strings and return values  ",summary:"A robotics launch controller needs to report every countdown number and then announce launch.",mode:"function",starter:`def create_countdown(start):
    # Build and return a countdown string.
    pass
`,cases:[{call:"create_countdown(3)",expected:"'3\\n2\\n1\\nLaunch!'"},{call:"create_countdown(1)",expected:"'1\\nLaunch!'"},{call:"create_countdown(5)",expected:"'5\\n4\\n3\\n2\\n1\\nLaunch!'"}],points:15,hints:["You'll need a loop that visits numbers in reverse order.","Use `str()` to turn each number into text before appending.","Use `\\n` between lines and add `Launch!` only once at the end."],markdown:"06-iteration/lessons/04-build-launch-countdown.md",functionName:"create_countdown",language:"python",markdownSource:`# Iteration & Accumulation — Lesson 4: Build: Launch Countdown

**New skill:** Loops, conditions, strings and return values  
**Previously learned:** Unit 05 — conditional execution

## Why this matters

A robotics launch controller needs to report every countdown number and then announce launch.

## Study this example

\`\`\`python
def count_up(stop):
    message = ''
    for n in range(1, stop + 1):
        message += str(n) + '\\n'
    return message + 'Done'
\`\`\`

Here \`str(n)\` turns a number into text. The newline \`\\n\` separates lines within one returned string. The final message is added after the loop finishes.

Before moving on, predict the result of the program or function. Then run it and compare.

## Check your understanding

Why is \`str(n)\` necessary before joining it to a string with \`+\`?

## Common mistake

Building and returning one string is different from printing multiple separate lines.

## Practice

Complete \`create_countdown(start)\` to **return one string** containing a countdown from \`start\` to \`1\`, each on its own line, followed by \`Launch!\`. \`start\` is a positive integer. Example for 3: \`3\\n2\\n1\\nLaunch!\`.

### Public example 1

**Input**

\`\`\`python
create_countdown(3)
\`\`\`

**Output**

\`\`\`python
'3\\n2\\n1\\nLaunch!'
\`\`\`

### Public example 2

**Input**

\`\`\`python
create_countdown(1)
\`\`\`

**Output**

\`\`\`python
'1\\nLaunch!'
\`\`\`

### Public example 3

**Input**

\`\`\`python
create_countdown(5)
\`\`\`

**Output**

\`\`\`python
'5\\n4\\n3\\n2\\n1\\nLaunch!'
\`\`\`

**[Open the Python starter](../practice/04-build-launch-countdown/main.py)**

<details>
<summary>Hint 1</summary>

You'll need a loop that visits numbers in reverse order.

</details>

<details>
<summary>Hint 2</summary>

Use \`str()\` to turn each number into text before appending.

</details>

<details>
<summary>Hint 3</summary>

Use \`\\n\` between lines and add \`Launch!\` only once at the end.

</details>

## Reflection

Explain why your solution works and describe one boundary case you tried.
`}],fy=[{id:"07-strings-and-text/01-index-and-length",unit:7,unitName:"Strings & Text Processing",lesson:1,slug:"01-index-and-length",title:"Read Characters by Position",concept:"String indexing and length",summary:"A string is an ordered sequence of characters. Positions start at zero, and negative indexes count from the end.",mode:"function",starter:`def edge_letters(text):
    # Return the first and last characters, in that order.
    pass
`,cases:[{call:"edge_letters('robot')",expected:"'rt'"},{call:"edge_letters('AA')",expected:"'AA'"},{call:"edge_letters('Python')",expected:"'Pn'"},{call:"edge_letters('Z9')",expected:"'Z9'"}],points:5,hints:["Access the first character with index 0.","A negative index can select the final character.","Join the two selected characters with `+`."],markdown:"07-strings-and-text/lessons/01-index-and-length.md",functionName:"edge_letters",language:"python",markdownSource:`# Strings & Text Processing — Lesson 1: Read characters by position

**New skill:** String indexing and length  
**Previously learned:** Units 01–06

## Why this matters

Player names, QR labels, and message codes are strings. Programs often need to inspect just a few characters.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
label = 'T-BIRD'
print(len(label))
print(label[0])
print(label[-1])
\`\`\`

## Step 2 — Trace the code

1. Run the example and note that the string has six characters.
2. Trace index 0 to the first character, then trace index -1 to the final character.
3. Notice that indexing reads a character but does not change the original string.

## Step 3 — Check your understanding

For the text \`ROBOT\`, predict \`text[1]\` and \`len(text)\` before running.

## Step 4 — Watch for this mistake

\`text[len(text)]\` goes one position beyond the last valid index. Use \`len(text) - 1\` or \`-1\`.

## Practice: Read characters by position

Complete \`edge_letters(text)\` to return the first and last characters joined into a two-character string. The input contains at least two characters.

**Function contract:** \`edge_letters(text)\`  
**Starter file:** [\`main.py\`](../../practice/01-index-and-length/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Access the first character with index 0.

</details>

<details>
<summary>Hint 2 — Build</summary>

A negative index can select the final character.

</details>

<details>
<summary>Hint 3 — Test</summary>

Join the two selected characters with \`+\`.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"07-strings-and-text/02-slices-and-substrings",unit:7,unitName:"Strings & Text Processing",lesson:2,slug:"02-slices-and-substrings",title:"Take a Slice of a String",concept:"Slicing, bounds and uppercasing",summary:"A slice extracts part of a string without modifying it; the ending position is excluded.",mode:"function",starter:`def short_code(text):
    # Take three characters and return their uppercase version.
    pass
`,cases:[{call:"short_code('computer')",expected:"'COM'"},{call:"short_code('app')",expected:"'APP'"},{call:"short_code('robotics')",expected:"'ROB'"},{call:"short_code('XyZ987')",expected:"'XYZ'"}],points:5,hints:["Use a slice that starts at the beginning.","Remember that the stop index is excluded.","Call the string method `.upper()` on the slice."],markdown:"07-strings-and-text/lessons/02-slices-and-substrings.md",functionName:"short_code",language:"python",markdownSource:`# Strings & Text Processing — Lesson 2: Take a slice of a string

**New skill:** Slicing, bounds and uppercasing  
**Previously learned:** Units 01–06

## Why this matters

Apps create short category tags, previews, and IDs from longer names.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
word = 'playground'
print(word[:4])
print(word[4:])
print(word[:4].upper())
\`\`\`

## Step 2 — Trace the code

1. Read \`word[:4]\` as characters from the beginning up to, but not including, index 4.
2. Change the ending index and compare the outputs.
3. Apply \`.upper()\` to a slice to create an uppercase code.

## Step 3 — Check your understanding

Predict \`'coding'[1:4]\`. Which letters does Python include?

## Step 4 — Watch for this mistake

A slice uses an exclusive end position. \`[:3]\` takes three characters, not four.

## Practice: Take a slice of a string

Complete \`short_code(text)\` to return the first three characters of \`text\` in uppercase. Inputs contain at least three characters.

**Function contract:** \`short_code(text)\`  
**Starter file:** [\`main.py\`](../../practice/02-slices-and-substrings/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Use a slice that starts at the beginning.

</details>

<details>
<summary>Hint 2 — Build</summary>

Remember that the stop index is excluded.

</details>

<details>
<summary>Hint 3 — Test</summary>

Call the string method \`.upper()\` on the slice.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"07-strings-and-text/03-clean-up-input",unit:7,unitName:"Strings & Text Processing",lesson:3,slug:"03-clean-up-input",title:"Clean Messy Text",concept:"strip, lower, replace",summary:"String methods can normalize inconsistent user input without requiring the user to type perfectly.",mode:"function",starter:`def normalize_tag(tag):
    # Normalize the input into a lowercase hyphenated tag.
    pass
`,cases:[{call:"normalize_tag('  Coding Club  ')",expected:"'coding-club'"},{call:"normalize_tag('Python')",expected:"'python'"},{call:"normalize_tag('  A B C ')",expected:"'a-b-c'"},{call:"normalize_tag('Game Design')",expected:"'game-design'"}],points:10,hints:["Begin with `.strip()`.","Chain `.lower()` after removing outside spaces.","Use `.replace(' ', '-')` for internal spaces."],markdown:"07-strings-and-text/lessons/03-clean-up-input.md",functionName:"normalize_tag",language:"python",markdownSource:`# Strings & Text Processing — Lesson 3: Clean messy text

**New skill:** strip, lower, replace  
**Previously learned:** Units 01–06

## Why this matters

Searching and tagging work better when extra spaces and inconsistent capitalization are removed.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
tag = '  Coding Club  '
print(tag.strip())
print(tag.strip().lower())
print(tag.strip().lower().replace(' ', '-'))
\`\`\`

## Step 2 — Trace the code

1. \`.strip()\` removes leading and trailing spaces.
2. \`.lower()\` makes letter case consistent.
3. \`.replace(' ', '-')\` changes internal spaces into hyphens. Apply the operations in order.

## Step 3 — Check your understanding

What does \`'  Game Design  '.strip().lower()\` produce? What remains between the words?

## Step 4 — Watch for this mistake

\`.strip()\` does not remove spaces between words, and string methods return new strings.

## Practice: Clean messy text

Complete \`normalize_tag(tag)\` to remove surrounding whitespace, lowercase letters, and replace every internal space with a hyphen.

**Function contract:** \`normalize_tag(tag)\`  
**Starter file:** [\`main.py\`](../../practice/03-clean-up-input/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Begin with \`.strip()\`.

</details>

<details>
<summary>Hint 2 — Build</summary>

Chain \`.lower()\` after removing outside spaces.

</details>

<details>
<summary>Hint 3 — Test</summary>

Use \`.replace(' ', '-')\` for internal spaces.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"07-strings-and-text/04-build-a-badge",unit:7,unitName:"Strings & Text Processing",lesson:4,slug:"04-build-a-badge",title:"Build a Digital Name Badge",concept:"Formatting and multiple parameters",summary:"A function can combine several cleaned input strings into a single, precisely formatted message.",mode:"function",starter:`def format_badge(name, role):
    # Format two pieces of text as one badge label.
    pass
`,cases:[{call:"format_badge('  nova  ', ' student ')",expected:"'Nova | STUDENT'"},{call:"format_badge('lee', 'helper')",expected:"'Lee | HELPER'"},{call:"format_badge('  alex kim ', 'team lead ')",expected:"'Alex Kim | TEAM LEAD'"},{call:"format_badge('JORDAN', ' staff')",expected:"'Jordan | STAFF'"}],points:15,hints:["Use `.strip().title()` for the name.","Use `.strip().upper()` for the role.","Return the formatted string instead of printing it."],markdown:"07-strings-and-text/lessons/04-build-a-badge.md",functionName:"format_badge",language:"python",markdownSource:`# Strings & Text Processing — Lesson 4: Build a digital name badge

**New skill:** Formatting and multiple parameters  
**Previously learned:** Units 01–06

## Why this matters

The same formatting rules can serve an event sign-in screen, classroom app, or simple roster.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
name = '  nOVA  '
role = ' student '
clean_name = name.strip().title()
clean_role = role.strip().upper()
print(clean_name + ' | ' + clean_role)
\`\`\`

## Step 2 — Trace the code

1. Normalize each input separately, so each rule is easy to test.
2. Use \`.title()\` for the display name and \`.upper()\` for the role.
3. Combine the results with the exact separator \`' | '\`.

## Step 3 — Check your understanding

Predict the output when the name is \`'  aLEX KIM '\` and the role is \`'helper'\`.

## Step 4 — Watch for this mistake

Output punctuation and spaces are part of the function contract. Do not add extra quotation marks around the result.

## Practice: Build a digital name badge

Complete \`format_badge(name, role)\` to return the trimmed name in title case, then \` | \`, then the trimmed role in uppercase.

**Function contract:** \`format_badge(name, role)\`  
**Starter file:** [\`main.py\`](../../practice/04-build-a-badge/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Use \`.strip().title()\` for the name.

</details>

<details>
<summary>Hint 2 — Build</summary>

Use \`.strip().upper()\` for the role.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return the formatted string instead of printing it.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`}],my=[{id:"08-lists-and-collections/01-list-indexing",unit:8,unitName:"Lists & Collections",lesson:1,slug:"01-list-indexing",title:"Read Values from a List",concept:"Lists, indexes, negative positions",summary:"A list stores several values in order, and each can be read using its position.",mode:"function",starter:`def end_points(values):
    # Return a new two-item list, not the original list.
    pass
`,cases:[{call:"end_points([4, 7, 9])",expected:"[4, 9]"},{call:"end_points([2])",expected:"[2, 2]"},{call:"end_points(['a', 'b'])",expected:"['a', 'b']"},{call:"end_points([0, -1, 3, 8])",expected:"[0, 8]"}],points:5,hints:["Select the value at index 0.","Use index -1 for the final value.","Wrap the two values in square brackets."],markdown:"08-lists-and-collections/lessons/01-list-indexing.md",functionName:"end_points",language:"python",markdownSource:`# Lists & Collections — Lesson 1: Read values from a list

**New skill:** Lists, indexes, negative positions  
**Previously learned:** Units 01–07

## Why this matters

Scores, sensor readings, and attendance check-ins often arrive as groups of values.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
scores = [8, 12, 15]
print(scores[0])
print(scores[-1])
print(len(scores))
\`\`\`

## Step 2 — Trace the code

1. Find the square brackets that group values into one list.
2. Identify the first item at index 0 and the last with index -1.
3. Use \`len()\` to count items, not the characters inside them.

## Step 3 — Check your understanding

What does \`[5, 10, 15, 20][1]\` return?

## Step 4 — Watch for this mistake

A list of three items has indexes 0, 1 and 2. Its last item is not at index 3.

## Practice: Read values from a list

Complete \`end_points(values)\` to return a two-item list containing the first and last input items. The input always contains at least one item.

**Function contract:** \`end_points(values)\`  
**Starter file:** [\`main.py\`](../../practice/01-list-indexing/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Select the value at index 0.

</details>

<details>
<summary>Hint 2 — Build</summary>

Use index -1 for the final value.

</details>

<details>
<summary>Hint 3 — Test</summary>

Wrap the two values in square brackets.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"08-lists-and-collections/02-copy-and-change",unit:8,unitName:"Lists & Collections",lesson:2,slug:"02-copy-and-change",title:"Update a Copy, Not the Original",concept:"List copying and assignment",summary:"Lists are mutable, so programs should decide carefully whether to change the caller's data or return a modified copy.",mode:"function",starter:`def replace_last(items, value):
    # Make a copy, edit the copy, then return it.
    pass
`,cases:[{call:"replace_last([2, 4, 6], 8)",expected:"[2, 4, 8]"},{call:"replace_last(['old'], 'new')",expected:"['new']"},{call:"replace_last([0, 0], 3)",expected:"[0, 3]"},{call:"replace_last(['a', 'b'], 'z')",expected:"['a', 'z']"}],points:10,hints:["Use `items.copy()` first.","Update position -1 in the copied list.","Return the copy."],markdown:"08-lists-and-collections/lessons/02-copy-and-change.md",functionName:"replace_last",language:"python",markdownSource:`# Lists & Collections — Lesson 2: Update a copy, not the original

**New skill:** List copying and assignment  
**Previously learned:** Units 01–07

## Why this matters

A class app might preview edited settings without overwriting the original choices.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
original = ['red', 'blue']
updated = original.copy()
updated[-1] = 'green'
print(original)
print(updated)
\`\`\`

## Step 2 — Trace the code

1. Create a new list with \`.copy()\`.
2. Assign a new value at an existing index.
3. Confirm that the original list still has its previous value.

## Step 3 — Check your understanding

If \`a = [1, 2]\` and \`b = a\`, what changes when \`b[0] = 9\`? Compare with \`.copy()\`.

## Step 4 — Watch for this mistake

\`copy = items\` gives two names to the same list. It does not make an independent copy.

## Practice: Update a copy, not the original

Complete \`replace_last(items, value)\` to return a new list with its final item replaced. Do not modify \`items\`. The list is nonempty.

**Function contract:** \`replace_last(items, value)\`  
**Starter file:** [\`main.py\`](../../practice/02-copy-and-change/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Use \`items.copy()\` first.

</details>

<details>
<summary>Hint 2 — Build</summary>

Update position -1 in the copied list.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return the copy.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"08-lists-and-collections/03-filter-a-list",unit:8,unitName:"Lists & Collections",lesson:3,slug:"03-filter-a-list",title:"Keep Values That Meet a Rule",concept:"For loops, if statements, accumulators",summary:"A loop can inspect a collection and build a new list containing only matching items.",mode:"function",starter:`def positive_values(numbers):
    # Keep positive numbers in a new list.
    pass
`,cases:[{call:"positive_values([-2, 7, 0, 4])",expected:"[7, 4]"},{call:"positive_values([])",expected:"[]"},{call:"positive_values([-5, -1])",expected:"[]"},{call:"positive_values([3, 2, 1])",expected:"[3, 2, 1]"}],points:10,hints:["Begin with an empty list.","Use a `for` loop over the input list.","Append only when the value is strictly greater than zero."],markdown:"08-lists-and-collections/lessons/03-filter-a-list.md",functionName:"positive_values",language:"python",markdownSource:`# Lists & Collections — Lesson 3: Keep values that meet a rule

**New skill:** For loops, if statements, accumulators  
**Previously learned:** Units 01–07

## Why this matters

Apps filter notifications, positive readings, and completed tasks using the same pattern.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
numbers = [-2, 7, 0, 4]
positive = []
for number in numbers:
    if number > 0:
        positive.append(number)
print(positive)
\`\`\`

## Step 2 — Trace the code

1. Start with an empty result list.
2. Visit each input value using a \`for\` loop.
3. Append a value only when its condition is true.

## Step 3 — Check your understanding

For \`[-1, 0, 2]\`, which values pass \`number > 0\`?

## Step 4 — Watch for this mistake

\`.append()\` changes an existing list. Calling it does not return the updated list.

## Practice: Keep values that meet a rule

Complete \`positive_values(numbers)\` to return a new list containing only numbers greater than zero, in their original order.

**Function contract:** \`positive_values(numbers)\`  
**Starter file:** [\`main.py\`](../../practice/03-filter-a-list/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Begin with an empty list.

</details>

<details>
<summary>Hint 2 — Build</summary>

Use a \`for\` loop over the input list.

</details>

<details>
<summary>Hint 3 — Test</summary>

Append only when the value is strictly greater than zero.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"08-lists-and-collections/04-build-a-leaderboard",unit:8,unitName:"Lists & Collections",lesson:4,slug:"04-build-a-leaderboard",title:"Build a Score Leaderboard",concept:"Sorted lists, reverse order and preserving data",summary:"A leaderboard orders numeric scores while leaving the original score list unchanged.",mode:"function",starter:`def top_two(scores):
    # Return two highest scores without modifying the input.
    pass
`,cases:[{call:"top_two([12, 28, 19])",expected:"[28, 19]"},{call:"top_two([9, 9, 3])",expected:"[9, 9]"},{call:"top_two([-3, -1, -5])",expected:"[-1, -3]"},{call:"top_two([4, 2])",expected:"[4, 2]"}],points:15,hints:["Make a descending copy with `sorted()`.","Use `reverse=True` rather than manually swapping values.","Return a slice containing the first two items."],markdown:"08-lists-and-collections/lessons/04-build-a-leaderboard.md",functionName:"top_two",language:"python",markdownSource:`# Lists & Collections — Lesson 4: Build a score leaderboard

**New skill:** Sorted lists, reverse order and preserving data  
**Previously learned:** Units 01–07

## Why this matters

Sorting is useful for game rankings, robotics competitions, and class progress views.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
scores = [12, 28, 19]
ranked = sorted(scores, reverse=True)
print(ranked)
print(scores)
\`\`\`

## Step 2 — Trace the code

1. Use \`sorted()\` to create a new ordered list.
2. Set \`reverse=True\` to put larger values first.
3. Use a slice to select only the two top results.

## Step 3 — Check your understanding

What are the first two values of \`sorted([7, 9, 9, 3], reverse=True)\`?

## Step 4 — Watch for this mistake

\`.sort()\` changes a list in place and returns \`None\`; \`sorted()\` creates a new list.

## Practice: Build a score leaderboard

Complete \`top_two(scores)\` to return the two highest scores in descending order. Duplicates count. There will be at least two scores.

**Function contract:** \`top_two(scores)\`  
**Starter file:** [\`main.py\`](../../practice/04-build-a-leaderboard/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Make a descending copy with \`sorted()\`.

</details>

<details>
<summary>Hint 2 — Build</summary>

Use \`reverse=True\` rather than manually swapping values.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return a slice containing the first two items.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`}],gy=[{id:"09-dictionaries-and-data/01-keys-and-values",unit:9,unitName:"Dictionaries & Data",lesson:1,slug:"01-keys-and-values",title:"Look Up Information by Key",concept:"Dictionary lookup and get",summary:"Dictionaries connect unique keys with values, letting a program retrieve information by name.",mode:"function",starter:`def price_for(prices, item):
    # Look up a price with a safe default.
    pass
`,cases:[{call:"price_for({'pen': 2, 'book': 5}, 'book')",expected:"5"},{call:"price_for({'pen': 2}, 'eraser')",expected:"0"},{call:"price_for({}, 'missing')",expected:"0"},{call:"price_for({'x': 0, 'y': 7}, 'x')",expected:"0"}],points:5,hints:["Use `.get()` on the dictionary.","Pass `item` as the key.","Use zero as the fallback value."],markdown:"09-dictionaries-and-data/lessons/01-keys-and-values.md",functionName:"price_for",language:"python",markdownSource:`# Dictionaries & Data — Lesson 1: Look up information by key

**New skill:** Dictionary lookup and get  
**Previously learned:** Units 01–08

## Why this matters

Apps use lookup tables for labels, inventory prices, and configuration values.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
prices = {'pen': 2, 'notebook': 5}
print(prices['pen'])
print(prices.get('eraser', 0))
\`\`\`

## Step 2 — Trace the code

1. Identify a key and its value in each key-value pair.
2. Use square brackets when the key is known to exist.
3. Use \`.get(key, default)\` to handle a key that may be missing.

## Step 3 — Check your understanding

What does \`{'a': 3}.get('b', 0)\` return, and why?

## Step 4 — Watch for this mistake

A missing key causes \`KeyError\` with square brackets, but \`.get()\` can supply a default.

## Practice: Look up information by key

Complete \`price_for(prices, item)\` to return the item's numeric price, or 0 if the item is not in the dictionary.

**Function contract:** \`price_for(prices, item)\`  
**Starter file:** [\`main.py\`](../../practice/01-keys-and-values/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Use \`.get()\` on the dictionary.

</details>

<details>
<summary>Hint 2 — Build</summary>

Pass \`item\` as the key.

</details>

<details>
<summary>Hint 3 — Test</summary>

Use zero as the fallback value.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"09-dictionaries-and-data/02-count-with-dictionaries",unit:9,unitName:"Dictionaries & Data",lesson:2,slug:"02-count-with-dictionaries",title:"Count Repeated Events",concept:"Frequency tables and dictionary updates",summary:"A frequency table records how many times each event appears.",mode:"function",starter:`def event_counts(events):
    # Count how many times each label occurs.
    pass
`,cases:[{call:"event_counts(['run', 'jump', 'run'])",expected:"{'run': 2, 'jump': 1}"},{call:"event_counts([])",expected:"{}"},{call:"event_counts(['a', 'a', 'a'])",expected:"{'a': 3}"},{call:"event_counts(['x', 'y'])",expected:"{'x': 1, 'y': 1}"}],points:10,hints:["Create an empty dictionary for the counts.","Loop over each event label.","Assign `counts[event] = counts.get(event, 0) + 1`."],markdown:"09-dictionaries-and-data/lessons/02-count-with-dictionaries.md",functionName:"event_counts",language:"python",markdownSource:`# Dictionaries & Data — Lesson 2: Count repeated events

**New skill:** Frequency tables and dictionary updates  
**Previously learned:** Units 01–08

## Why this matters

A classroom app could tally survey choices or event types without a fixed list of categories.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
events = ['run', 'jump', 'run']
counts = {}
for event in events:
    counts[event] = counts.get(event, 0) + 1
print(counts)
\`\`\`

## Step 2 — Trace the code

1. Start with an empty dictionary.
2. For each event, get the current count (default 0).
3. Add one and save the updated count under that event key.

## Step 3 — Check your understanding

Trace the counts after each item in \`['A','B','A']\`.

## Step 4 — Watch for this mistake

Overwriting every count with 1 loses the previous total. Increment the existing count.

## Practice: Count repeated events

Complete \`event_counts(events)\` to return a dictionary mapping each event string to how many times it occurred.

**Function contract:** \`event_counts(events)\`  
**Starter file:** [\`main.py\`](../../practice/02-count-with-dictionaries/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Create an empty dictionary for the counts.

</details>

<details>
<summary>Hint 2 — Build</summary>

Loop over each event label.

</details>

<details>
<summary>Hint 3 — Test</summary>

Assign \`counts[event] = counts.get(event, 0) + 1\`.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"09-dictionaries-and-data/03-records-and-fields",unit:9,unitName:"Dictionaries & Data",lesson:3,slug:"03-records-and-fields",title:"Read a Collection of Records",concept:"Lists of dictionaries, fields and comparison",summary:"A list of dictionaries can represent several records with the same field names.",mode:"function",starter:`def best_student(records):
    # Compare record scores, keeping the first in a tie.
    pass
`,cases:[{call:"best_student([{'name': 'Kai', 'score': 11}, {'name': 'Lee', 'score': 15}])",expected:"'Lee'"},{call:"best_student([{'name': 'A', 'score': 5}, {'name': 'B', 'score': 5}])",expected:"'A'"},{call:"best_student([{'name': 'Solo', 'score': -2}])",expected:"'Solo'"},{call:"best_student([{'name': 'A', 'score': -5}, {'name': 'B', 'score': -1}])",expected:"'B'"}],points:10,hints:["Start with the first record as your best.","Compare the `score` fields, not the names.","Use `>` rather than `>=` to preserve the first name in a tie."],markdown:"09-dictionaries-and-data/lessons/03-records-and-fields.md",functionName:"best_student",language:"python",markdownSource:`# Dictionaries & Data — Lesson 3: Read a collection of records

**New skill:** Lists of dictionaries, fields and comparison  
**Previously learned:** Units 01–08

## Why this matters

This pattern appears in scoreboards, check-in logs, and reports built from data.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
records = [{'name': 'Kai', 'score': 11}, {'name': 'Lee', 'score': 15}]
best = records[0]
for record in records:
    if record['score'] > best['score']:
        best = record
print(best['name'])
\`\`\`

## Step 2 — Trace the code

1. Read each record as a dictionary with \`name\` and \`score\` keys.
2. Begin with the first record as the current best.
3. Visit each record and replace the best only for a strictly higher score.

## Step 3 — Check your understanding

Which name wins if two records share the highest score and we compare using \`>\`?

## Step 4 — Watch for this mistake

Starting the best score at 0 fails when every score is negative. Start from the first record.

## Practice: Read a collection of records

Complete \`best_student(records)\` to return the name belonging to the highest score. In a tie, choose the first student. The input is nonempty.

**Function contract:** \`best_student(records)\`  
**Starter file:** [\`main.py\`](../../practice/03-records-and-fields/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Start with the first record as your best.

</details>

<details>
<summary>Hint 2 — Build</summary>

Compare the \`score\` fields, not the names.

</details>

<details>
<summary>Hint 3 — Test</summary>

Use \`>\` rather than \`>=\` to preserve the first name in a tie.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"09-dictionaries-and-data/04-inventory-calculator",unit:9,unitName:"Dictionaries & Data",lesson:4,slug:"04-inventory-calculator",title:"Calculate an Inventory Order",concept:"Dictionary items, nested lookup, accumulators",summary:"A short program can combine quantities and prices from separate dictionaries to calculate a total.",mode:"function",starter:`def order_total(quantities, prices):
    # Multiply each quantity by its price and total the order.
    pass
`,cases:[{call:"order_total({'pen': 3, 'notebook': 2}, {'pen': 2, 'notebook': 5})",expected:"16"},{call:"order_total({'pen': 2, 'unknown': 4}, {'pen': 3})",expected:"6"},{call:"order_total({}, {'x': 10})",expected:"0"},{call:"order_total({'badge': 5}, {'badge': 0})",expected:"0"}],points:15,hints:["Start a numeric total at zero.","Loop over `quantities.items()`.","Multiply each count by `prices.get(item, 0)` before adding it."],markdown:"09-dictionaries-and-data/lessons/04-inventory-calculator.md",functionName:"order_total",language:"python",markdownSource:`# Dictionaries & Data — Lesson 4: Calculate an inventory order

**New skill:** Dictionary items, nested lookup, accumulators  
**Previously learned:** Units 01–08

## Why this matters

Inventory and checkout tools combine multiple data sources while handling missing information carefully.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
quantities = {'pen': 3, 'notebook': 2}
prices = {'pen': 2, 'notebook': 5}
total = 0
for item, count in quantities.items():
    total += count * prices.get(item, 0)
print(total)
\`\`\`

## Step 2 — Trace the code

1. Read \`.items()\` as pairs of an item name and its quantity.
2. Find the price for each name with a default of zero.
3. Multiply quantity by price and add the subtotal to a running total.

## Step 3 — Check your understanding

What is the total for two pens at 3 each and one binder at 7?

## Step 4 — Watch for this mistake

Do not add quantities directly to prices. Multiply each item's quantity by its price.

## Practice: Calculate an inventory order

Complete \`order_total(quantities, prices)\` to return the total price. Missing prices count as zero.

**Function contract:** \`order_total(quantities, prices)\`  
**Starter file:** [\`main.py\`](../../practice/04-inventory-calculator/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Start a numeric total at zero.

</details>

<details>
<summary>Hint 2 — Build</summary>

Loop over \`quantities.items()\`.

</details>

<details>
<summary>Hint 3 — Test</summary>

Multiply each count by \`prices.get(item, 0)\` before adding it.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`}],yy=[{id:"10-algorithms-and-testing/01-while-and-sentinels",unit:10,unitName:"Algorithms & Testing",lesson:1,slug:"01-while-and-sentinels",title:"Repeat Until a Stop Signal",concept:"While loops and sentinel values",summary:"A `while` loop repeats until a condition changes, making it useful when the stopping point is part of the input.",mode:"function",starter:`def before_stop(events):
    # Count items until the sentinel 'stop' or the end.
    pass
`,cases:[{call:"before_stop(['tap', 'tap', 'stop', 'tap'])",expected:"2"},{call:"before_stop(['stop', 'tap'])",expected:"0"},{call:"before_stop(['a', 'b'])",expected:"2"},{call:"before_stop([])",expected:"0"}],points:10,hints:["Begin an index or counter at zero.","While the index is in bounds and the current value is not `'stop'`, move forward.","Return the number of events visited."],markdown:"10-algorithms-and-testing/lessons/01-while-and-sentinels.md",functionName:"before_stop",language:"python",markdownSource:`# Algorithms & Testing — Lesson 1: Repeat until a stop signal

**New skill:** While loops and sentinel values  
**Previously learned:** Units 01–09

## Why this matters

Apps process a sequence of events until a logout, shutdown, or special signal.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
events = ['tap', 'tap', 'stop', 'tap']
index = 0
while index < len(events) and events[index] != 'stop':
    index += 1
print(index)
\`\`\`

## Step 2 — Trace the code

1. Track the index that tells the loop which item to inspect.
2. Use \`and\` so you never index past the end of the list.
3. Stop before processing the special text \`'stop'\`.

## Step 3 — Check your understanding

How many events occur before \`'stop'\` in \`['a', 'b', 'stop', 'c']\`?

## Step 4 — Watch for this mistake

A while loop can run forever when you forget to update the variable in its condition.

## Practice: Repeat until a stop signal

Complete \`before_stop(events)\` to return how many values appear before the first \`'stop'\`. If no stop signal appears, count the entire list.

**Function contract:** \`before_stop(events)\`  
**Starter file:** [\`main.py\`](../../practice/01-while-and-sentinels/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Begin an index or counter at zero.

</details>

<details>
<summary>Hint 2 — Build</summary>

While the index is in bounds and the current value is not \`'stop'\`, move forward.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return the number of events visited.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"10-algorithms-and-testing/02-decompose-a-problem",unit:10,unitName:"Algorithms & Testing",lesson:2,slug:"02-decompose-a-problem",title:"Break a Problem into Helper Functions",concept:"Decomposition, pure functions",summary:"Small functions can each handle one responsibility and work together to solve a larger task.",mode:"function",starter:`def total_with_bonus(scores, bonus):
    # Add positive scores only, then include the bonus.
    pass
`,cases:[{call:"total_with_bonus([8, -2, 5], 3)",expected:"16"},{call:"total_with_bonus([], 10)",expected:"10"},{call:"total_with_bonus([-4, 0], 2)",expected:"2"},{call:"total_with_bonus([1, 2, 3], 0)",expected:"6"}],points:10,hints:["Start a total at zero.","Only add a score when it is greater than zero.","Return the total plus the bonus after the loop."],markdown:"10-algorithms-and-testing/lessons/02-decompose-a-problem.md",functionName:"total_with_bonus",language:"python",markdownSource:`# Algorithms & Testing — Lesson 2: Break a problem into helper functions

**New skill:** Decomposition, pure functions  
**Previously learned:** Units 01–09

## Why this matters

Large apps become easier to debug when their calculation rules are separated into reusable pieces.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
def nonnegative(value):
    return max(0, value)

def total_points(scores):
    total = 0
    for score in scores:
        total += nonnegative(score)
    return total

print(total_points([8, -2, 5]))
\`\`\`

## Step 2 — Trace the code

1. Read the helper's contract: negative numbers become zero.
2. Trace how the main function calls the helper for each item.
3. Combine helper results into a total rather than writing one giant expression.

## Step 3 — Check your understanding

What does \`total_points([-2, -1, 7])\` return?

## Step 4 — Watch for this mistake

Do not forget the \`return\` statement in either function. A missing return produces \`None\`.

## Practice: Break a problem into helper functions

Complete \`total_with_bonus(scores, bonus)\` to sum only positive scores, then add \`bonus\`. Zero and negative scores contribute nothing. You may create helper functions.

**Function contract:** \`total_with_bonus(scores, bonus)\`  
**Starter file:** [\`main.py\`](../../practice/02-decompose-a-problem/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Start a total at zero.

</details>

<details>
<summary>Hint 2 — Build</summary>

Only add a score when it is greater than zero.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return the total plus the bonus after the loop.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"10-algorithms-and-testing/03-search-for-a-match",unit:10,unitName:"Algorithms & Testing",lesson:3,slug:"03-search-for-a-match",title:"Find the First Matching Position",concept:"Linear search and enumerate",summary:"A linear search visits items in order and stops once it finds the first matching value.",mode:"function",starter:`def first_position(values, target):
    # Search in order and return the first matching index.
    pass
`,cases:[{call:"first_position(['Ava', 'Kai', 'Ava'], 'Ava')",expected:"0"},{call:"first_position([2, 5, 2], 5)",expected:"1"},{call:"first_position([], 'x')",expected:"-1"},{call:"first_position(['a', 'b'], 'z')",expected:"-1"}],points:10,hints:["Loop using `enumerate(values)`.","Return the index as soon as the value matches.","Return -1 after checking every item without a match."],markdown:"10-algorithms-and-testing/lessons/03-search-for-a-match.md",functionName:"first_position",language:"python",markdownSource:`# Algorithms & Testing — Lesson 3: Find the first matching position

**New skill:** Linear search and enumerate  
**Previously learned:** Units 01–09

## Why this matters

Search underlies app menus, student rosters, and debugging lists of events.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
names = ['Ava', 'Kai', 'Ava']
for index, name in enumerate(names):
    if name == 'Kai':
        print(index)
        break
\`\`\`

## Step 2 — Trace the code

1. Use \`enumerate()\` when you need both the index and the value.
2. Compare each item with the target using \`==\`.
3. Return immediately on a match, otherwise return -1 after the loop.

## Step 3 — Check your understanding

What index should a search return for the first \`'Ava'\`? What if the name is missing?

## Step 4 — Watch for this mistake

A \`return -1\` placed inside the loop ends the search after checking only the first item.

## Practice: Find the first matching position

Complete \`first_position(values, target)\` to return the index of the first equal value, or -1 when not found.

**Function contract:** \`first_position(values, target)\`  
**Starter file:** [\`main.py\`](../../practice/03-search-for-a-match/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Loop using \`enumerate(values)\`.

</details>

<details>
<summary>Hint 2 — Build</summary>

Return the index as soon as the value matches.

</details>

<details>
<summary>Hint 3 — Test</summary>

Return -1 after checking every item without a match.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`},{id:"10-algorithms-and-testing/04-build-an-event-report",unit:10,unitName:"Algorithms & Testing",lesson:4,slug:"04-build-an-event-report",title:"Build a Data-Informed Event Report",concept:"Counting, sorting, formatting and testing",summary:"Turn raw event records into a consistent, readable summary using several Python skills together.",mode:"function",starter:`def event_report(events):
    # Count events, sort the labels, and return one report string.
    pass
`,cases:[{call:"event_report(['run', 'jump', 'run'])",expected:"'jump:1 | run:2'"},{call:"event_report([])",expected:"''"},{call:"event_report(['tap'])",expected:"'tap:1'"},{call:"event_report(['b', 'a', 'b', 'c', 'a'])",expected:"'a:2 | b:2 | c:1'"}],points:20,hints:["Build a dictionary of counts using `.get()`.","Use `sorted(counts)` to visit names alphabetically.","Create strings `name + ':' + str(count)` and join them using `' | '`."],markdown:"10-algorithms-and-testing/lessons/04-build-an-event-report.md",functionName:"event_report",language:"python",markdownSource:`# Algorithms & Testing — Lesson 4: Build a data-informed event report

**New skill:** Counting, sorting, formatting and testing  
**Previously learned:** Units 01–09

## Why this matters

Real apps do more than count data: they communicate what happened in a format people can use.

## Step 1 — Explore working Python

Read the program below. Before running it, write down the result you expect.

\`\`\`python
counts = {'jump': 1, 'run': 2}
parts = []
for key in sorted(counts):
    parts.append(key + ':' + str(counts[key]))
print(' | '.join(parts))
\`\`\`

## Step 2 — Trace the code

1. Build a frequency table while visiting the event list.
2. Sort keys alphabetically for predictable output.
3. Convert counts into strings and join labeled pieces using the exact separator.

## Step 3 — Check your understanding

Predict how \`['jump', 'run', 'run']\` becomes the text \`jump:1 | run:2\`.

## Step 4 — Watch for this mistake

Dictionary insertion order is not the same as alphabetical order. Explicitly sort keys for the report.

## Practice: Build a data-informed event report

Complete \`event_report(events)\` to return alphabetically ordered \`label:count\` pairs separated by \` | \`. Return the empty string for an empty input.

**Function contract:** \`event_report(events)\`  
**Starter file:** [\`main.py\`](../../practice/04-build-an-event-report/main.py)

Work in the editor, using **Run** to explore and **Check** to compare against the published examples. Your submitted code, not the public check, determines the recorded score.

<details>
<summary>Hint 1 — Start</summary>

Build a dictionary of counts using \`.get()\`.

</details>

<details>
<summary>Hint 2 — Build</summary>

Use \`sorted(counts)\` to visit names alphabetically.

</details>

<details>
<summary>Hint 3 — Test</summary>

Create strings \`name + ':' + str(count)\` and join them using \`' | '\`.

</details>

## Reflect

In 3–5 sentences, explain the algorithm you chose, one test case you predicted, and how you would detect an incorrect answer.

## Optional reading

For another perspective on this skill, see *How to Think Like a Computer Scientist* ([interactive textbook](https://runestone.academy/ns/books/published/thinkcspy/index.html/)). This Playground lesson, worked example, and exercise are original; no textbook passages were reproduced.
`}],vy=[...ly,...uy,...cy,...dy,...py,...hy,...fy,...my,...gy,...yy],wm={"python-strings":{title:"Strings and Variables",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Create a greeting using a name and a favorite topic.",starter:`name = "Jordan"
topic = "coding"

# Print a greeting using both variables.
`,console:"Run is simulated in this frontend-only design lab."},"python-formatting":{title:"Format a Summary",kind:"Challenge",difficulty:"Medium",points:15,language:"python",challenge:"Given a player name and points, create a clearly formatted one-line report.",starter:`player = "Avery"
points = 18

# Build a formatted summary with an f-string.
`,console:"Output will appear here after you click Mock run."},"csharp-variables":{title:"Variables for a Game",kind:"Lesson",difficulty:"Easy",points:10,language:"csharp",challenge:"Choose variables to describe a player and calculate a new score.",starter:`int score = 20;
int bonus = 5;

// Calculate the final score.
`,console:"C# is not compiled in the design lab."},"react-components":{title:"Your First React Card",kind:"Lesson",difficulty:"Easy",points:10,language:"jsx",challenge:"Design a component that shows a title, a value, and a button.",starter:`export default function ScoreCard() {
  return <div>My card</div>;
}
`,console:"JSX preview is a visual mockup, not a runtime compiler."},"uil-arrays":{title:"Trace a Java Array",kind:"Challenge",difficulty:"Medium",points:15,language:"java",challenge:"Predict the values after a loop modifies an integer array.",starter:`int[] scores = {2, 4, 6};
for (int i = 0; i < scores.length; i++) {
    scores[i] += i;
}
`,console:"This local sandbox does not run Java."},"tsi-ratios":{title:"Ratios and Rates",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Explain how a ratio becomes a rate, then solve a proportional relationship.",starter:`A class uses 3 markers for every 5 students.

What is the rate of markers per student?
`,console:"TSI problems are a static design preview."},"capstone-discovery":{title:"Find an Inefficiency",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Describe one recurring problem and identify who experiences it.",starter:`Problem:
People affected:
How often it happens:
Evidence to collect:
`,console:"No real submission is sent."},"python-variables":{title:"Variables and Data Types",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Use strings and numbers to model a student profile.",starter:`name = "Avery"
age = 15
# Print a friendly profile summary.
`,console:"Run, Check and Submit are simulated in this React design lab."},"python-decisions":{title:"Decision Making",kind:"Challenge",difficulty:"Medium",points:15,language:"python",challenge:"Use a condition to choose a helpful response.",starter:`temperature = 82
# Print a message based on the temperature.
`,console:"Run, Check and Submit are simulated in this React design lab."},"python-loops":{title:"For Loops",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Repeat a task with a Python for loop.",starter:`for day in range(1, 6):
    # Print the day number
    pass
`,console:"Run, Check and Submit are simulated in this React design lab."},"python-lists":{title:"Lists and Indexing",kind:"Challenge",difficulty:"Medium",points:15,language:"python",challenge:"Work with a list of scores.",starter:`scores = [8, 12, 15, 10]
# Print the highest score.
`,console:"Run, Check and Submit are simulated in this React design lab."},"csharp-conditionals":{title:"Player Decisions",kind:"Lesson",difficulty:"Easy",points:10,language:"csharp",challenge:"Use if statements to respond to changing game state.",starter:`int health = 40;
// Show a warning when health is low.
`,console:"Run, Check and Submit are simulated in this React design lab."},"unity-colliders":{title:"Collision Events",kind:"Lesson",difficulty:"Medium",points:10,language:"csharp",challenge:"Plan what happens when a player touches an item.",starter:`// Pseudocode: react when the player collides with a coin.
`,console:"Run, Check and Submit are simulated in this React design lab."},"unity-player-controller":{title:"Build a Player Controller",kind:"Lesson",difficulty:"Medium",points:15,language:"csharp",challenge:"Build a player controller from a blank script. Make the player turn and move with keyboard input. Open Learn for guided steps.",starter:`using UnityEngine;

public class PlayerController : MonoBehaviour
{
}
`,console:"Choose a step in Learn to build your controller."},"unity-score":{title:"Score and Feedback",kind:"Challenge",difficulty:"Medium",points:15,language:"csharp",challenge:"Build and update a score counter.",starter:`int score = 0;
// Add points when a goal is completed.
`,console:"Run, Check and Submit are simulated in this React design lab."},"web-layout":{title:"Responsive Layouts",kind:"Lesson",difficulty:"Easy",points:10,language:"jsx",challenge:"Organize information with semantic HTML and CSS.",starter:`function App() {
  return <main><h1>My site</h1></main>;
}
`,console:"Run, Check and Submit are simulated in this React design lab."},"web-events":{title:"Events and Forms",kind:"Challenge",difficulty:"Medium",points:15,language:"jsx",challenge:"Design a form that reacts to user input.",starter:`export default function App() {
  return <button>Click me</button>;
}
`,console:"Run, Check and Submit are simulated in this React design lab."},"react-state":{title:"Interactive React State",kind:"Lesson",difficulty:"Medium",points:10,language:"jsx",challenge:"Describe state changes that update the UI.",starter:`import { useState } from "react";
// Make a counter component.
`,console:"Run, Check and Submit are simulated in this React design lab."},"uil-loops":{title:"Trace Java Loops",kind:"Lesson",difficulty:"Easy",points:10,language:"java",challenge:"Predict output from Java for and while loops.",starter:`for (int i = 1; i <= 3; i++) {
    System.out.println(i * 2);
}
`,console:"Run, Check and Submit are simulated in this React design lab."},"uil-methods":{title:"Method Calls and Scope",kind:"Challenge",difficulty:"Medium",points:15,language:"java",challenge:"Trace how arguments pass through methods.",starter:`static int doubleIt(int x) { return x * 2; }
`,console:"Run, Check and Submit are simulated in this React design lab."},"uil-strings":{title:"String Indexing",kind:"Lesson",difficulty:"Medium",points:10,language:"java",challenge:"Predict output of substring and charAt.",starter:`String team = "UIL";
System.out.println(team.substring(1));
`,console:"Run, Check and Submit are simulated in this React design lab."},"capstone-interviews":{title:"Interview for Evidence",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Write neutral questions for potential users.",starter:`Who is affected?
What have you observed?
What would you ask users?
`,console:"Run, Check and Submit are simulated in this React design lab."},"capstone-prototype":{title:"Make a Minimum Viable Prototype",kind:"Lesson",difficulty:"Medium",points:10,language:"text",challenge:"Choose the smallest version of your idea that can be tested.",starter:`Core feature:
What will you test?
How will you know it works?
`,console:"Run, Check and Submit are simulated in this React design lab."},"capstone-feedback":{title:"Interpret User Feedback",kind:"Challenge",difficulty:"Medium",points:15,language:"text",challenge:"Turn qualitative feedback into an action plan.",starter:`Feedback observed:
Pattern:
What to change next:
`,console:"Run, Check and Submit are simulated in this React design lab."},"tsi-percents":{title:"Percents and Discounts",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Use percentages in everyday situations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-equations":{title:"Solve Linear Equations",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Solve a one-variable equation with inverse operations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-slope":{title:"Slope and Rate of Change",kind:"Challenge",difficulty:"Medium",points:15,language:"text",challenge:"Interpret slope from a table of values.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."}};function po(l){return typeof l=="string"?l:typeof(l==null?void 0:l.id)=="string"?l.id:""}function Is(l){return String((l==null?void 0:l.title)||(l==null?void 0:l.unitName)||(l==null?void 0:l.name)||"Lessons")}function gc(l,u=1){return(l==null?void 0:l.number)??(l==null?void 0:l.unit)??u}function is(l){return((l==null?void 0:l.lessons)||[]).map(po).filter(Boolean)}function uc(l){return Array.isArray(l==null?void 0:l.units)?l.units.flatMap(is):Array.isArray(l==null?void 0:l.lessons)?l.lessons.map(po).filter(Boolean):[]}function xy(l,u){return((l==null?void 0:l.units)||[]).some(d=>is(d).includes(u))}function ho(l,u,d=wm){var w,C;if(!u)return null;const f=((l==null?void 0:l.units)||[]).find(N=>is(N).includes(u)),m=((f==null?void 0:f.lessons)||[]).find(N=>po(N)===u),v=typeof m=="object"&&m||((w=f==null?void 0:f.lessonMeta)==null?void 0:w[u])||((C=l==null?void 0:l.lessonRecords)==null?void 0:C[u])||{},k=(d==null?void 0:d[u])||{},_=String(v.title||v.name||k.title||u.split("/").at(-1));return{...k,...v,id:u,title:_,kind:v.kind||k.kind||"Lesson",difficulty:v.difficulty||k.difficulty||"",points:v.points??k.points??null,language:v.language||k.language||(l==null?void 0:l.language)||"text",challenge:v.challenge||v.summary||k.challenge||"",starter:v.starter||k.starter||"",console:k.console||(v.markdownSource?v.language==="python"?"Run Python to see your output. Checks use published examples only.":"Preview-only workspace. Use the production Playground for functional language runners and verified checks.":""),ready:!!(d!=null&&d[u])||typeof v.markdownSource=="string"&&v.starter!==void 0,isPublished:typeof v.markdownSource=="string"&&v.starter!==void 0}}function fo(l,u,d=wm){var f;return((f=ho(l,u,d))==null?void 0:f.title)||""}function ol(l){const u=Array.isArray(l)?{lessons:l}:l||{},d=new Map,f=new Set,m=[],v=(w,C,N,D)=>{const P=String(w);let Y=m.find(U=>U.id===P);return Y||(Y={id:P,title:String(C||"Lessons"),description:String(N||""),number:D,lessons:[]},m.push(Y)),Y},k=(w,C)=>{const N=po(C);!N||f.has(N)||(f.add(N),w.lessons.push(N),d.set(N,typeof C=="string"?{id:N}:{...C}))};Array.isArray(u.units)?u.units.forEach((w,C)=>{const N=v(w.id||`unit-${C+1}`,Is(w),w.description||w.summary,gc(w,C+1));(w.lessons||[]).forEach(D=>k(N,D))}):Array.isArray(u.lessons)&&u.lessons.forEach((w,C)=>{if(!w||!po(w))return;const N=w.unit||null,D=po(w).indexOf("/"),P=N!=null?D>=0?po(w).slice(0,D):`unit-${N}`:w.competency?`topic-${String(w.competency).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`:"lessons",Y=w.unitName||w.competency||"Lessons",U=v(P,Y,"",N??m.length+1);k(U,w)});const _=Object.fromEntries((u.challenges||[]).filter(Boolean).map(w=>[po(w),{...w}]).filter(([w])=>w));return{units:m,lessonRecords:Object.fromEntries(d),lessons:m.flatMap(is),challengeRecords:_,challenges:Object.keys(_)}}const zp=ol(vy),rs=[{id:"computer-science-1",units:zp.units,lessonRecords:zp.lessonRecords,language:"python",publishedContent:!0,slug:"computer-science-1",label:"Computer Science I",short:"Python",glyph:"py",color:"#6366F1",description:"Build your problem-solving toolkit with Python.",lessons:zp.lessons,topics:["Variables","Strings","Formatting","Conditions","Lists"]},{id:"game-programming",units:Ps["game-programming"],slug:"game-programming",label:"Game Programming & Design",short:"C# · Unity",glyph:"C#",color:"#C052EB",description:"Make ideas playable with Unity and C#.",lessons:Ps["game-programming"].flatMap(l=>l.lessons),topics:["C# Basics","Rigidbody","Colliders"]},{id:"mobile-app-dev",units:Ps["mobile-app-dev"],slug:"mobile-app-web",label:"Mobile App & Web",short:"React · JavaScript",glyph:"js",color:"#27BBD2",description:"Create useful websites and mobile applications.",lessons:Ps["mobile-app-dev"].flatMap(l=>l.lessons),topics:["HTML","CSS","JavaScript","React"]},{id:"capstone",units:Ps.capstone,slug:"capstone",label:"Capstone",short:"Build for someone",glyph:"++",color:"#FF2D55",description:"Research a problem, prototype, and test a solution.",lessons:Ps.capstone.flatMap(l=>l.lessons),topics:["Research","Prototype","Pitch"]},{id:"uil",units:Ps.uil,slug:"uil",label:"UIL Computer Science",short:"Java",glyph:"jv",color:"#FF9F0A",description:"Trace Java, explain your reasoning, and practice.",lessons:Ps.uil.flatMap(l=>l.lessons),topics:["Java","Arrays","Written","Programming"]},{id:"test-prep",units:cf,lessonRecords:ay,slug:"test-prep",label:"Test Prep",short:"TSI · ASVAB · SAT · ACT",glyph:"ex",color:"#15B7A3",description:"College readiness and military aptitude study, all in one place.",lessons:cf.flatMap(l=>l.lessons),topics:["TSI","ASVAB","SAT","ACT"]},{id:"tsi-math",units:Ps["tsi-math"],slug:"tsi-math",label:"TSI Math Advisory",short:"Math · Open access",glyph:"ma",color:"#30C85A",description:"Quantitative reasoning and algebra practice.",lessons:Ps["tsi-math"].flatMap(l=>l.lessons),topics:["Percents","Ratios","Equations"]}],kr=l=>rs.find(u=>u.id===l),km=l=>{var u;return(u=kr(l))==null?void 0:u.label};function Hd(l){return typeof l=="string"&&/^#[0-9a-fA-F]{6}$/.test(l)}function by(l,u={}){const d=u&&typeof u=="object"?u[l.id]:null;return Hd(d)?d.toUpperCase():l.color}function wy(l){if(!Hd(l))return"#101012";const u=[1,3,5].map(f=>parseInt(l.slice(f,f+2),16)/255).map(f=>f<=.04045?f/12.92:((f+.055)/1.055)**2.4);return u[0]*.2126+u[1]*.7152+u[2]*.0722>.179?"#101012":"#FFFFFF"}function ky(l,u,d=document.documentElement){for(const f of u){const m=`--student-course-color-${f.id}`,v=l&&typeof l=="object"?l[f.id]:null,k=`--student-course-ink-${f.id}`;Hd(v)?(d.style.setProperty(m,v),d.style.setProperty(k,wy(v))):(d.style.removeProperty(m),d.style.removeProperty(k))}}function Gn(l,u){const[d,f]=ge.useState(()=>{try{const m=localStorage.getItem(l);return m===null?u:JSON.parse(m)}catch{return u}});return ge.useEffect(()=>{try{localStorage.setItem(l,JSON.stringify(d))}catch{}},[l,d]),[d,f]}function Sy(l,u=[]){return Array.isArray(u)&&u.includes(l)}function Sm(l,u=[]){const d=uc(l),f=d.filter(m=>Sy(m,u)).length;return{completed:f,total:d.length,percent:d.length?Math.round(f/d.length*100):0}}const _y=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Cy(l=new Date){const u=Object.fromEntries(_y.formatToParts(l).filter(d=>d.type!=="literal").map(d=>[d.type,d.value]));return`${u.year}-${u.month}-${u.day}`}function Rd(l){return l?new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}):""}function Td(l,u=[]){return u.find(d=>d.id===l)||null}function Ty(l,u=[]){return u.find(d=>d.id===l)||null}function Bd(l,{assignments:u=[],grades:d=[],completedLessons:f=[],today:m=Cy()}={}){const v=Ty(l,u),k=Td(l,d),_=l.startsWith("lesson:")&&f.includes(l.slice(7)),w=!!k||_;return v!=null&&v.dueDate?{state:w?"completed":v.dueDate<m?"overdue":"assigned",dueDate:v.dueDate,grade:k,completed:w}:{state:w?"completed":"unassigned",dueDate:null,grade:k,completed:w}}function nh(l=[]){const u=l.reduce((f,m)=>f+m.earned,0),d=l.reduce((f,m)=>f+m.possible,0);return{earned:u,possible:d,percent:d?Math.round(100*u/d):null,count:l.length}}function jy(l=[]){const u=new Map;return l.forEach(d=>{const f=Ad(new Date(d.gradedAt+"T12:00:00Z"));u.has(f)||u.set(f,[]),u.get(f).push(d)}),[...u.entries()].map(([d,f])=>({week:d,...nh(f)})).sort((d,f)=>f.week.localeCompare(d.week))}function Ny(l=[],u=[]){return[...new Set([...Array.isArray(l)?l:[],...u.filter(d=>d.id.startsWith("lesson:")).map(d=>d.id.slice(7))])]}const Ey="/playground/data",Py=new Set(["game-programming","mobile-app-dev","uil","tsi-math"]);function Ly(l){if(typeof l!="string"||!l||l.startsWith("/")||l.includes("\\")||l.includes("?")||l.includes("#")||l.split("/").some(u=>u===".."||u==="."||u===""))throw new Error("Invalid curriculum resource path");return l}function yc(l,u){if(!Py.has(l))throw new Error("Unknown published course");return Ey+"/"+l+"/"+Ly(u)}async function ir(l,u,d,f,m=!1){const v=await d(yc(l,u),{signal:f,cache:"no-store"});if(!v.ok)throw new Error("Published "+l+" resource unavailable: "+u);return m?v.json():v.text()}function hh(l,u,d,f,m){var v,k,_;return{...l,markdownSource:u,starter:d??"",language:f,markdownUrl:yc(m,l.markdown),kind:"Lesson",challenge:((v=l.exercise)==null?void 0:v.prompt)||l.summary||l.objective||l.title||"",points:l.points??null,cases:((k=l.exercise)==null?void 0:k.examples)||l.cases||[],hints:((_=l.exercise)==null?void 0:_.hints)||l.hints||[],mode:l.exercise?"function":"script"}}async function Ay(l,u){const d="game-programming",f=await ir(d,"course.json",l,u,!0),m=await Promise.all(f.units.map(async v=>({id:v.id,number:v.number,title:v.title,description:v.summary||"",lessons:await Promise.all(v.lessons.map(async k=>{var C,N,D,P,Y;const _=await ir(d,k.markdown,l,u);return{...hh(k,_,(C=k.exercise)==null?void 0:C.starter,"csharp",d),starter:((N=k.exercise)==null?void 0:N.starter)||"",kind:"Lesson",exerciseId:(D=k.exercise)==null?void 0:D.id,challenge:((P=k.exercise)==null?void 0:P.prompt)||k.title,unityTask:k.unityTask||[],markdownSource:_+((Y=k.unityTask)!=null&&Y.length?`

### Unity activity
`+k.unityTask.map(U=>"- "+U).join(`
`):"")}}))})));return{...ol({units:m}),source:"published",projects:[]}}async function df(l,u,d,f){if(!u)return null;const m=Object.keys(u);if(!m.includes("index.html")||!m.includes("styles.css")||!m.includes("script.js")&&!m.includes("App.jsx"))throw Error("A Mobile App starterFiles entry requires index.html, styles.css and script.js (or App.jsx).");return Object.fromEntries(await Promise.all(m.map(async v=>[v,await ir(l,u[v],d,f)])))}async function Ry(l,u){const d="mobile-app-dev",f=await ir(d,"course.json",l,u,!0),m=await Promise.all(f.lessons.map(async k=>{const[_,w,C]=await Promise.all([ir(d,k.markdown,l,u),k.starterFile?ir(d,k.starterFile,l,u):Promise.resolve(""),df(d,k.starterFiles,l,u)]);return{...hh(k,_,w,k.language==="react"?"jsx":k.language,d),...C?{starterFiles:C}:{}}})),v=await Promise.all((f.projects||[]).map(async k=>{const[_,w]=await Promise.all([k.starterFile?ir(d,k.starterFile,l,u):Promise.resolve(""),df(d,k.starterFiles,l,u)]),C=await Promise.all(k.steps.map(async N=>({...N,focus:N.focus||N.title,markdownSource:await ir(d,N.markdown,l,u),markdownUrl:yc(d,N.markdown)})));return{id:k.id,title:k.title,summary:k.summary,skills:k.skills||[],starter:_,language:"html",steps:C,...w?{starterFiles:w}:{}}}));return{...ol({lessons:m}),projects:v,source:"published"}}async function Iy(l,u){const f=await ir("uil","course.json",l,u,!0),m=await ir("uil",f.written.markdown,l,u),v=await ir("uil",f.written.practice,l,u,!0),_=(Array.isArray(v)?v:v.questions||[]).map((D,P)=>{const Y=D.choices||D.options||[];return"### Practice question "+(P+1)+`

`+String(D.prompt||D.question||"")+`

`+Y.map((U,$)=>String.fromCharCode(65+$)+". "+U).join(`

`)}).join(`

`),w={id:"written",title:"Written practice",language:"text",markdown:f.written.markdown,markdownSource:m+`

## Published practice questions

`+_,markdownUrl:yc("uil",f.written.markdown),starter:"",kind:"Practice",challenge:"Review Java reasoning and the published written-practice questions."},C=await Promise.all(f.lessons.map(async D=>{const[P,Y]=await Promise.all([ir("uil",D.markdown,l,u),ir("uil",D.starterFile,l,u)]);return hh(D,P,Y,"java","uil")}));return{...ol({units:[{id:"written-preparation",number:1,title:"Written preparation",lessons:[w]},{id:"programming-practice",number:2,title:"Java programming practice",lessons:C}]}),source:"published",projects:[]}}async function Oy(l,u){const d="tsi-math",[f,m,v,k]=await Promise.all([ir(d,"content/20-day-program.json",l,u,!0),ir(d,"content/strand-lessons-v1.json",l,u,!0),ir(d,"content/diagnostic-24-mc-v2.json",l,u,!0),ir(d,"content/math-locator-profiles.json",l,u,!0)]),_=(f.days||[]).map(C=>({id:C.id,title:C.title,challenge:"Day "+C.day+" · "+C.strand+" · 30 minutes",kind:"Planned session",language:"text",starter:"",ready:!1,status:"planned"})),w=await Promise.all((m.lessons||[]).map(async C=>{const[N,D]=await Promise.all([ir(d,C.student_lesson,l,u),ir(d,C.teacher_key,l,u,!0)]);return{id:C.id,title:C.title,kind:"Draft practice",status:"draft",language:"text",markdown:C.student_lesson,markdownUrl:yc(d,C.student_lesson),markdownSource:N,tsiKey:D,tsiStrandDraft:!0,starter:"",challenge:"Currently authored draft lesson · "+C.minutes+" minutes"}}));return{...ol({units:[{id:"study-schedule",number:1,title:"20-day study schedule (in development)",lessons:_},{id:"authored-strands",number:2,title:"Available draft strand lessons",lessons:w}]}),source:"published-draft",projects:[],tsiDraft:!0,diagnosticItems:v.items||[],locatorProfiles:k.profiles||[]}}async function Dy(l,{fetchImpl:u=fetch,signal:d}={}){if(l==="game-programming")return Ay(u,d);if(l==="mobile-app-dev")return Ry(u,d);if(l==="uil")return Iy(u,d);if(l==="tsi-math")return Oy(u,d);throw new Error("Unknown published course")}function Ju(l){if(typeof l!="string")return null;try{const u=new URL(l);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null}catch{return null}}function fh(l){const u=l==null?void 0:l.source,d=u&&typeof u=="object"&&typeof u.provider=="string"&&Ju(u.url)?{provider:u.provider,id:String(u.id||""),uuid:String(u.uuid||""),url:Ju(u.url),repository:Ju(u.repository),revision:String(u.revision||""),license:String(u.license||""),licenseText:String(u.licenseText||"")}:null,f=(Array.isArray(l==null?void 0:l.learningResources)?l.learningResources:[]).filter(m=>m&&typeof m.title=="string"&&Ju(m.url)).map(m=>({title:m.title,provider:String(m.provider||""),type:String(m.type||""),url:Ju(m.url)}));return{contentSource:d,learningResources:f}}function _m(l){if((l==null?void 0:l.schemaVersion)!==1||!Array.isArray(l.activities))return[];const u=new Set;return l.activities.flatMap(d=>{var m;const f=fh(d);return!d||typeof d.id!="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id)||u.has(d.id)||d.practiceOnly!==!0||d.points!==0||d.language!=="python"||!["lesson","challenge"].includes(d.kind)||typeof d.title!="string"||typeof d.starter!="string"||typeof d.instructions!="string"||typeof d.introduction!="string"||!((m=f.contentSource)!=null&&m.licenseText)||!Array.isArray(d.cases)||!d.cases.length||!d.cases.every(v=>v&&typeof v.call=="string"&&typeof v.expected=="string")?[]:(u.add(d.id),[{id:d.id,title:d.title,kind:d.kind,practiceOnly:!0,points:0,difficulty:String(d.difficulty||"Easy"),starter:d.starter,source:"published-cs1",summary:d.kind==="lesson"?"Guided external concept lesson":"External practice challenge",instructions:d.instructions,introduction:d.introduction,examples:d.cases.map(v=>({call:v.call,expected:v.expected})),tags:(Array.isArray(d.skills)?d.skills:[]).filter(v=>typeof v=="string"),prerequisites:(Array.isArray(d.prerequisites)?d.prerequisites:[]).filter(v=>typeof v=="string"),suggestedCourses:["computer-science-1"],languages:["python"],...f}])})}const tl=!0;async function My(){const l="/playground/integration/account-bridge.js",{readOnlyCs1Snapshot:u}=await import(l);return u()}const zy="/playground/integration/data/computer-science-1/course.json";async function Fy({fetchImpl:l=fetch,signal:u}={}){const d=await l(zy,{signal:u,cache:"no-store"});if(!d.ok)throw new Error("Published Computer Science I catalog is unavailable.");const f=await d.json();try{const m=await l("/playground/integration/data/computer-science-1/external-practice.json",{signal:u,cache:"no-store"});if(m.ok)return{...f,externalPractice:await m.json()};if(m.status!==404)return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}catch{return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}return f}function Wy(l,u){if(!l||!Array.isArray(u==null?void 0:u.lessons))return l;const d=new Map(u.lessons.filter(v=>v==null?void 0:v.id).map(v=>[v.id,v])),f=Object.fromEntries(Object.entries(l.lessonRecords||{}).map(([v,k])=>[v,{...k,...d.get(v)||{},id:v}])),m=(l.units||[]).map(v=>{const k=(v.lessons||[])[0],_=d.get(k);return{...v,title:(_==null?void 0:_.unitName)||v.title}});return{...l,units:m,lessonRecords:f,publishedContent:!0,externalActivities:_m(u.externalPractice),externalPracticeError:u.externalPracticeError}}const Cm="Python challenges are available now. More languages are coming later.";function Hy(l){if(!Array.isArray(l==null?void 0:l.challenges))return[];const u=l.challenges.filter(f=>f&&typeof f.id=="string"&&typeof f.starter=="string"&&Array.isArray(f.examples)&&f.examples.length>0&&f.examples.every(m=>typeof m.call=="string"&&typeof m.expected=="string")).map(f=>({id:f.id,title:String(f.title||f.id),difficulty:String(f.difficulty||"Easy"),points:Number(f.points)||0,scenario:String(f.scenario||""),parameters:String(f.parameters||""),behavior:String(f.behavior||""),starter:f.starter,examples:f.examples.map(m=>({call:m.call,expected:m.expected})),skills:typeof f.skills=="string"?f.skills:null,source:"published-cs1",summary:String(f.scenario||""),tags:Array.isArray(f.topics)?f.topics.filter(m=>typeof m=="string"):[],suggestedCourses:["computer-science-1"],languages:["python"],prerequisites:[],...fh(f)})).sort((f,m)=>f.title.localeCompare(m.title)),d=new Set(u.map(f=>f.id));return[...u,..._m(l.externalPractice).filter(f=>!d.has(f.id))].sort((f,m)=>f.title.localeCompare(m.title))}function By(l,{query:u="",topic:d="all",difficulty:f="all",course:m="all",language:v="all"}={}){const k=u.trim().toLocaleLowerCase();return l.filter(_=>(!k||[_.title,_.summary,..._.tags].join(" ").toLocaleLowerCase().includes(k))&&(d==="all"||_.tags.includes(d))&&(f==="all"||_.difficulty===f)&&(m==="all"||_.suggestedCourses.includes(m))&&(v==="all"||_.languages.includes(v)))}function Uy(l){if(!l||l.source!=="published-cs1")return"";const u=String(l.behavior||"").replace(/\[Review the optional skills guide\]\(skills\.md\)/g,"See the optional skills guide below."),d=(l.examples||[]).map((f,m)=>"### Example "+(m+1)+"\n\n```python\n"+f.call+`
# Expected: `+f.expected+"\n```").join(`

`);return["## Scenario",l.scenario||"","## Parameters",l.parameters||"","## Required behavior",u,"## Published examples",d,""].filter(Boolean).join(`

`)}function qy(l){return"cs1:challenges:2026-10-26:draft:"+l}const ga=(...l)=>l.filter(Boolean).join(" "),$y=["temperature-alert","count-matches","sum-positives","score-line","attendance-percent","longest-win-streak","confidence-total","second-largest-distinct","target-pairs","competition-ranks"],Ky="/playground/integration/",Gy="/"+Ky.replace(/^\/+|\/+$/g,""),ba=l=>`${Gy}/#${l}`,Ql=()=>ba("/"),pf=()=>ba("/teacher"),Yy=()=>ba("/admin"),Vy=()=>ba("/journals"),Jy=()=>ba("/grades"),Xl=(l=null)=>ba(l?`/challenges/course/${encodeURIComponent(l)}`:"/challenges"),mh=l=>ba(`/challenges/${encodeURIComponent(l)}`);function Tm(l,u,d=null){const f=typeof l=="string"?kr(l):l;if(!f||!u)return Ql();const m=`/playgrounds/${encodeURIComponent(f.slug)}/projects/${encodeURIComponent(u)}`;return ba(d?`${m}/steps/${encodeURIComponent(d)}`:m)}function dc(l,u){const d=typeof l=="string"?kr(l):l;if(!d)return Ql();const f=`/playgrounds/${encodeURIComponent(d.slug)}`;return ba(u?`${f}/lessons/${encodeURIComponent(u)}`:f)}function bd(l,u=rs,d=$y){const k=((typeof window<"u"&&window.location.hash.slice(1)||"/").replace(/\/+$/,"")||"/").slice("".length)||"/";if(k==="/")return{page:"home"};if(k==="/teacher")return{page:"teacher"};if(k==="/admin")return{page:"admin"};if(k==="/journals")return{page:"journals"};if(k==="/grades")return{page:"grades"};if(k==="/challenges")return{page:"challenges",filterCourse:null};if(k.startsWith("/challenges/")){const D=k.split("/").filter(Boolean);try{if(D.length===3&&D[1]==="course"){const P=decodeURIComponent(D[2]);return kr(P)?{page:"challenges",filterCourse:P}:{page:"not-found"}}if(D.length===2){const P=decodeURIComponent(D[1]);return d.includes(P)?{page:"challenge",challengeId:P}:{page:"not-found"}}}catch{return{page:"not-found"}}return{page:"not-found"}}const _=k.split("/").filter(Boolean);if(_[0]!=="playgrounds"||![2,4,6].includes(_.length))return{page:"not-found"};let w,C;try{w=decodeURIComponent(_[1]),C=_.length===4?decodeURIComponent(_[3]):void 0}catch{return{page:"not-found"}}const N=u.find(D=>D.slug===w);if(!N)return{page:"not-found"};if(_[2]==="projects"&&(_.length===4||_.length===6))try{const D=decodeURIComponent(_[3]),P=(N.projects||[]).find(U=>U.id===D),Y=_.length===6?decodeURIComponent(_[5]):null;return!P||Y&&(_[4]!=="steps"||!P.steps.some(U=>U.id===Y))?{page:"not-found"}:{page:"course",courseId:N.id,lessonId:null,projectId:D,stepId:Y}}catch{return{page:"not-found"}}return _.length!==2&&(_.length!==4||_[2]!=="lessons")?{page:"not-found"}:C&&!xy(N,C)?{page:"not-found"}:{page:"course",courseId:N.id,lessonId:C??null}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),jm=(...l)=>l.filter((u,d,f)=>!!u&&u.trim()!==""&&f.indexOf(u)===d).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=ge.forwardRef(({color:l="currentColor",size:u=24,strokeWidth:d=2,absoluteStrokeWidth:f,className:m="",children:v,iconNode:k,..._},w)=>ge.createElement("svg",{ref:w,...Qy,width:u,height:u,stroke:l,strokeWidth:f?Number(d)*24/Number(u):d,className:jm("lucide",m),..._},[...k.map(([C,N])=>ge.createElement(C,N)),...Array.isArray(v)?v:[v]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=(l,u)=>{const d=ge.forwardRef(({className:f,...m},v)=>ge.createElement(Zy,{ref:v,iconNode:u,className:jm(`lucide-${Xy(l)}`,f),...m}));return d.displayName=`${l}`,d};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=Ct("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jd=Ct("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=Ct("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=Ct("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=Ct("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=Ct("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=Ct("ChartNoAxesColumnIncreasing",[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=Ct("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=Ct("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ti=Ct("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pc=Ct("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=Ct("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=Ct("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=Ct("ClipboardCheck",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=Ct("ClipboardPenLine",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",key:"1oijnt"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5",key:"1but9f"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1",key:"1p8n7l"}],["path",{d:"M8 18h1",key:"13wk12"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qd=Ct("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=Ct("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=Ct("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=Ct("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=Ct("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=Ct("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=Ct("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=Ct("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=Ct("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=Ct("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=Ct("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=Ct("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=Ct("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=Ct("LockKeyhole",[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=Ct("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=Ct("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=Ct("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=Ct("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=Ct("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Id=Ct("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=Ct("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=Ct("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=Ct("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=Ct("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=Ct("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=Ct("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=Ct("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=Ct("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=Ct("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function gi({children:l,tone:u=""}){return c.jsx("span",{className:ga("chip",u&&`chip-${u}`),children:l})}function wv({theme:l,setTheme:u}){const d=l==="dark";return c.jsx("button",{className:"icon-button",title:d?"Switch to light mode":"Switch to dark mode","aria-label":"Toggle light and dark mode",onClick:()=>u(d?"light":"dark"),children:d?c.jsx(xv,{size:17}):c.jsx(mv,{size:17})})}function kv({sidebarOpen:l,onToggleSidebar:u,onHome:d,theme:f,setTheme:m,readOnlyMode:v=!1,accountLabel:k=null}){var _;return c.jsx("header",{className:"topbar",children:c.jsxs("div",{className:"topbar-inner",children:[c.jsx("button",{className:"icon-button nav-toggle",onClick:u,"aria-label":"Toggle navigation",children:l?c.jsx(gv,{size:18}):c.jsx(fv,{size:18})}),c.jsxs("button",{className:"brand",onClick:d,children:[c.jsx("span",{className:"brand-logo",children:"{ }"}),c.jsx("strong",{children:"Ms. Whitby's Playground"}),c.jsx("span",{className:"brand-compact",children:"React Lab"})]}),c.jsx("div",{className:"topbar-spacer"}),c.jsx(gi,{children:v?"CS1 READ-ONLY TEST":"LOCAL DESIGN LAB"}),c.jsx(wv,{theme:f,setTheme:m}),c.jsx("span",{className:"user-circle",title:k||"Read-only preview",children:((_=k==null?void 0:k[0])==null?void 0:_.toUpperCase())||"W"})]})})}const Sv=[["home","Home",pv],["challenges","Challenge Bank",$d],["journals","Weekly Journals",gh],["grades","Grades",cv],["teacher","Teacher Dashboard",yh],["admin","Admin Dashboard",Rm]];function _v({open:l,page:u,courseId:d,lessonId:f,setPage:m,openCourse:v,onOpenProject:k,availableCourses:_=rs,completedLessons:w=[],assignments:C=[],grades:N=[],readOnlyMode:D=!1}){var Y;const P=u==="course"?_.find(U=>U.id===d):null;return c.jsxs("aside",{className:ga("main-sidebar",!l&&"collapsed"),"aria-label":"Playground navigation",children:[c.jsx("div",{className:"side-title",children:"EXPLORE"}),Sv.filter(([U])=>!D||["home","challenges","grades","teacher","admin"].includes(U)).map(([U,$,Q])=>c.jsxs("button",{className:ga("nav-item",(u===U||U==="challenges"&&u==="challenge")&&"active"),onClick:()=>m(U),title:$,children:[c.jsx(Q,{size:19}),c.jsx("span",{children:$})]},U)),P&&c.jsxs("section",{className:"course-outline","data-course":P.id,"aria-label":`${P.label} outline`,children:[c.jsx("div",{className:"side-rule"}),c.jsx("div",{className:"side-title",children:"COURSE CONTENT"}),c.jsxs("button",{className:ga("outline-overview",!f&&"active"),onClick:()=>v(P.id),children:[c.jsx(mo,{size:16}),c.jsx("span",{children:"Course Overview"})]}),P.units.map((U,$)=>c.jsxs("details",{className:"outline-unit",open:is(U).includes(f)||!f&&$===0?!0:void 0,children:[c.jsxs("summary",{children:[c.jsx("span",{className:"outline-unit-number",children:String(gc(U,$+1)).padStart(2,"0")}),c.jsx("span",{className:"outline-unit-title",title:Is(U),children:Is(U)}),c.jsx(Pm,{size:14})]}),c.jsx("div",{className:"outline-lesson-list",children:is(U).map(Q=>{const O=fo(P,Q),z=Bd("lesson:"+Q,{assignments:C,grades:N,completedLessons:w}),W=z.completed?"completed":z.dueDate?z.state:"",B=W==="completed"?"Completed":W==="overdue"?"Overdue":W==="assigned"?"Assigned":"";return c.jsxs("button",{onClick:()=>v(P.id,Q),className:ga("outline-lesson",Q===f&&"selected"),"aria-label":B?`${O}, ${B.toLowerCase()}`:O,title:B?`${O} · ${B}`:O,"aria-current":Q===f?"page":void 0,children:[c.jsx("span",{className:"outline-lesson-name",children:O}),B&&c.jsx("span",{className:`assignment-dot ${W}`,"aria-hidden":"true"})]},Q)})})]},`${P.id}-${U.id}-${f||"overview"}`)),!!((Y=P.projects)!=null&&Y.length)&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"side-section-title",children:"PROJECTS"}),P.projects.map(U=>c.jsx("button",{type:"button",className:"outline-lesson",title:U.title,onClick:()=>k==null?void 0:k(P.id,U.id),children:c.jsx("span",{className:"outline-lesson-name",children:U.title})},U.id))]})]}),c.jsx("div",{className:"side-rule"}),c.jsx("div",{className:"side-title",children:"PLAYGROUNDS"}),_.filter(U=>U.id!=="tsi-math").map(U=>c.jsxs("button",{"data-course":U.id,className:ga("nav-item course-nav-item",u==="course"&&d===U.id&&"active"),onClick:()=>v(U.id),title:U.label,children:[c.jsx("span",{className:"nav-dot"}),c.jsx("span",{children:U.label})]},U.id)),c.jsxs("div",{className:"sidebar-bottom",children:[c.jsx(nv,{size:17}),c.jsx("span",{children:"Your learning spaces"})]})]})}function Cv(){return c.jsxs("footer",{className:"site-footer",children:[c.jsx("span",{children:"Ms. Whitby's Playground · React design lab"}),c.jsx("span",{children:"Fictional data · No authentication or backend · No real code execution"})]})}const Tv={"computer-science-1":qd,"game-programming":uv,"mobile-app-dev":vv,uil:Im,"tsi-math":Em,"test-prep":iv,capstone:yv};function jv({course:l,onOpen:u,completedLessons:d=[]}){const{completed:f,total:m}=Sm(l,d),v=Tv[l.id]||qd;function k(_){_.button!==0||_.metaKey||_.ctrlKey||_.shiftKey||_.altKey||(_.preventDefault(),u())}return c.jsxs("a",{className:"course-card","data-course":l.id,href:dc(l),onClick:k,children:[c.jsxs("div",{className:"course-card-heading",children:[c.jsx("span",{className:"course-glyph","aria-hidden":"true",children:c.jsx(v,{size:24,strokeWidth:2.2})}),c.jsxs("div",{children:[c.jsx("h2",{children:l.label}),c.jsx("p",{children:l.short})]})]}),c.jsx("p",{className:"course-description",children:l.description}),c.jsxs("div",{className:"course-card-footer",children:[c.jsxs("div",{className:"course-meta",children:[c.jsxs("span",{children:[m," ",m===1?"lesson":"lessons"]}),c.jsxs("span",{children:[f," completed"]})]}),c.jsx("progress",{className:"course-progress-track",value:f,max:Math.max(m,1),"aria-label":`${l.label}: ${f} of ${m} lessons completed`})]})]})}function Nv({onClick:l}){return c.jsxs("button",{className:"wide-shortcut",onClick:l,children:[c.jsx(yh,{size:18}),c.jsxs("span",{children:[c.jsx("strong",{children:"Teacher Dashboard preview"}),c.jsx("small",{children:"Section roster, expanded student assignments, account matching, and weekly points"})]}),c.jsx(ti,{size:18})]})}function Ev({openCourse:l,openTeacher:u,openChallenges:d,availableCourses:f=rs,completedLessons:m=[],readOnlyMode:v=!1}){return c.jsxs("div",{className:"main-content",children:[c.jsxs("div",{className:"welcome",children:[c.jsx("div",{className:"eyebrow",children:"Your learning spaces"}),c.jsx("h1",{children:"Your Playgrounds"}),c.jsxs("p",{children:["Choose a course to continue learning. ",v?"Review Computer Science I lessons and your existing verified results. Practice is local to this test build.":"Complete lessons to fill your progress bars."]})]}),c.jsx("div",{className:"course-card-grid",children:f.filter(k=>k.id!=="tsi-math").map(k=>c.jsx(jv,{course:k,completedLessons:m,onOpen:()=>l(k.id)},k.id))}),c.jsxs("button",{type:"button",className:"wide-shortcut challenge-bank-shortcut",onClick:d,children:[c.jsx($d,{size:23}),c.jsxs("span",{children:[c.jsx("strong",{children:"Shared Challenge Bank"}),c.jsx("small",{children:v?"Practice published Python challenges. More languages are coming later.":"Practice one problem in Python, Java, JavaScript, or C#."})]}),c.jsx("span",{"aria-hidden":"true",children:"→"})]}),!v&&c.jsx(Nv,{onClick:u})]})}function Pv({course:l,openCourse:u,openProject:d,openChallenges:f,completedLessons:m=[],assignments:v=[],grades:k=[],courseColors:_={},onSetCourseColor:w,onResetCourseColor:C,readOnlyMode:N=!1}){var $,Q;const D=Sm(l,m),[P,Y]=ge.useState(!1),U=by(l,_);return c.jsxs("div",{className:"course-landing",children:[c.jsxs("header",{className:"course-hero surface-card",children:[c.jsx("button",{type:"button",className:"icon-button course-color-settings",onClick:()=>Y(O=>!O),"aria-label":P?"Close course color settings":`Change ${l.label} color`,title:P?"Close settings":"Course color","aria-expanded":P,"aria-controls":"course-color-controls",children:P?c.jsx(Kd,{size:17}):c.jsx(bh,{size:17})}),c.jsx("div",{className:"eyebrow",children:"Course overview"}),c.jsx("h1",{children:l.label}),c.jsx("p",{children:l.description}),c.jsxs("div",{className:"course-hero-stats",children:[c.jsxs("span",{children:[c.jsx(hv,{size:16})," ",l.units.length," units"]}),c.jsxs("span",{children:[c.jsx(mo,{size:16})," ",uc(l).length," lessons"]})]}),c.jsxs("button",{className:"btn primary",disabled:!uc(l).length,onClick:()=>u(l.id,uc(l)[0]),children:["Start learning ",c.jsx(ti,{size:16})]}),P&&c.jsxs("section",{id:"course-color-controls",className:"course-color-controls","aria-label":"Choose a course color",children:[c.jsxs("div",{className:"course-color-control-copy",children:[c.jsx("strong",{children:"Course color"}),c.jsx("p",{children:"Make this course your own. The color updates throughout your Playground."})]}),c.jsxs("label",{className:"course-color-picker",children:[c.jsx("input",{type:"color",value:U,onChange:O=>w==null?void 0:w(l.id,O.target.value),"aria-label":`Choose a color for ${l.label}`}),c.jsx("span",{children:"Choose color"})]}),c.jsx("button",{type:"button",className:"btn",onClick:()=>C==null?void 0:C(l.id),children:"Reset to default"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>Y(!1),children:"Done"})]})]}),l.publishedContent&&c.jsx("p",{className:"course-published-note",children:"Real published lessons are shown here. Practice in this preview does not change your grades."}),l.contentLoadingError&&c.jsxs("p",{className:"course-published-note",role:"alert",children:["Published course materials could not be loaded: ",l.contentLoadingError,". Sample lessons are not substituted."]}),!l.publishedContent&&!l.contentLoadingError&&c.jsx("p",{className:"course-published-note",children:"Course materials are not yet published here. This is a design preview, not a course to assign."}),l.tsiDraft&&c.jsx("p",{className:"course-published-note",children:"The 20-day TSI schedule is an outline; four strand lessons are drafts. Unwritten sessions are not available for practice."}),c.jsxs("p",{className:"course-landing-progress",children:[D.completed," of ",D.total," lessons ",N?"with verified grades":l.publishedContent?"marked complete in preview":"completed"," · ",D.percent,"%"]}),c.jsx("div",{className:"course-landing-heading",children:c.jsxs("div",{children:[c.jsx("h2",{children:"Units & lessons"}),c.jsx("p",{children:"Choose a unit or jump directly into a lesson."})]})}),c.jsx("div",{className:"unit-card-grid",children:l.units.map((O,z)=>c.jsxs("section",{className:"unit-card surface-card",children:[c.jsxs("header",{className:"unit-card-header",children:[c.jsxs("span",{className:"unit-badge",children:["UNIT ",String(gc(O,z+1)).padStart(2,"0")]}),c.jsx("h3",{title:Is(O),children:Is(O)}),O.description&&c.jsx("p",{children:O.description})]}),c.jsx("div",{className:"unit-lessons",children:is(O).map((W,B)=>c.jsxs("a",{className:"unit-lesson-link",href:dc(l,W),onClick:q=>{q.button!==0||q.metaKey||q.ctrlKey||q.shiftKey||q.altKey||(q.preventDefault(),u(l.id,W))},children:[c.jsx("span",{className:"unit-lesson-index",children:B+1}),c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{title:fo(l,W),children:fo(l,W)}),(()=>{var J,te;const q=Bd("lesson:"+W,{assignments:v,grades:k,completedLessons:m});return q.dueDate||q.completed?c.jsxs("span",{className:"unit-assignment-meta",children:[c.jsxs("span",{className:`assignment-status ${q.state}`,children:[c.jsx("span",{className:`assignment-dot ${q.state}`,"aria-hidden":"true"}),q.completed?"Completed":q.state==="overdue"?"Overdue":"Assigned"]}),q.dueDate&&c.jsxs("small",{children:["Due ",Rd(q.dueDate)]}),q.grade&&c.jsxs("small",{children:[q.grade.earned," / ",q.grade.possible," pts"]})]}):c.jsxs("small",{children:[(J=ho(l,W))==null?void 0:J.kind,(te=ho(l,W))!=null&&te.difficulty?` · ${ho(l,W).difficulty}`:""]})})()]}),c.jsx(jd,{size:16})]},W))})]},O.id))}),!!(($=l.projects)!=null&&$.length)&&c.jsxs("section",{className:"course-projects surface-card",children:[c.jsx("div",{className:"eyebrow",children:"Published guided projects"}),c.jsx("h2",{children:"Projects"}),c.jsx("div",{className:"unit-card-grid",children:l.projects.map(O=>c.jsxs("a",{className:"unit-lesson-link",href:Tm(l,O.id),onClick:z=>{z.button!==0||z.metaKey||z.ctrlKey||z.shiftKey||z.altKey||(z.preventDefault(),d(l.id,O.id))},children:[c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{children:O.title}),c.jsxs("small",{children:[O.steps.length," steps · ",O.summary]})]}),c.jsx(jd,{size:16})]},O.id))})]}),l.externalPracticeError&&c.jsx("p",{role:"status",children:l.externalPracticeError}),!!((Q=l.externalActivities)!=null&&Q.some(O=>O.kind==="lesson"))&&c.jsxs("section",{className:"course-projects surface-card",children:[c.jsx("div",{className:"eyebrow",children:"Optional · ungraded"}),c.jsx("h2",{children:"Supplemental Lessons"}),c.jsx("p",{children:"Practice additional concepts with curated external content. These lessons do not change your required course progress."}),c.jsx("div",{className:"unit-card-grid",children:l.externalActivities.filter(O=>O.kind==="lesson").map(O=>c.jsxs("a",{className:"unit-lesson-link",href:mh(O.id),children:[c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{children:O.title}),c.jsxs("small",{children:[O.contentSource.provider," · ",O.tags.join(", ")]})]}),c.jsx(jd,{size:16})]},O.id))})]}),c.jsxs("section",{className:"course-challenges-shelf surface-card",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Shared practice library"}),c.jsx("h2",{children:"Related programming challenges"}),c.jsx("p",{children:"Browse reusable problems suited to this course. Review each challenge's prerequisites before recommending it to students."})]}),c.jsxs("a",{href:Xl(l.id),className:"btn",onClick:O=>{O.button!==0||O.metaKey||O.ctrlKey||O.shiftKey||O.altKey||(O.preventDefault(),f(l.id))},children:[c.jsx($d,{size:16})," Browse challenges"]})]})]})}function Lv({selectedTopic:l,attempts:u,setAttempts:d,openCourse:f,completedLessons:m,onToggleLessonComplete:v}){const{track:k,topic:_}=l,[w,C]=ge.useState(0),[N,D]=ge.useState(null),[P,Y]=ge.useState(!1),U=_.questions[w],$=_.questions.filter(B=>u[B.id]!==void 0).length,Q=m.includes(_.id);function O(B){C(B),D(null),Y(!1)}function z(){N===null||P||(Y(!0),d(B=>({...B,[U.id]:{chosen:N,correct:N===U.correct}})))}const W=N===U.correct;return c.jsxs("section",{className:"test-prep-practice",children:[c.jsxs("button",{type:"button",className:"test-prep-back",onClick:()=>f("test-prep"),children:[c.jsx(Nm,{size:16})," All Test Prep"]}),c.jsxs("div",{className:"surface-card test-prep-practice-header",children:[c.jsxs("div",{className:"eyebrow",children:[k.title," / ",_.title]}),c.jsx("h1",{children:_.title}),c.jsx("p",{children:_.description}),c.jsx("p",{className:"muted",children:"Original sample questions only. Your practice results are not official exam scores."}),c.jsxs("div",{className:"test-prep-practice-meta",children:[c.jsxs("span",{children:[$," of ",_.questions.length," attempted"]}),Q&&c.jsxs("span",{className:"test-prep-complete",children:[c.jsx(pc,{size:16})," Practiced"]})]})]}),c.jsxs("div",{className:"surface-card test-prep-question",children:[c.jsxs("div",{className:"test-prep-question-top",children:[c.jsxs("strong",{children:["Question ",w+1," of ",_.questions.length]}),c.jsx("span",{className:"muted",children:"Practice / multiple choice"})]}),c.jsx("h2",{children:U.prompt}),c.jsxs("fieldset",{className:"test-prep-options",disabled:P,children:[c.jsx("legend",{className:"sr-only",children:"Choose your answer"}),U.options.map((B,q)=>c.jsxs("label",{className:"test-prep-option "+(N===q?"selected ":"")+(P&&q===U.correct?"correct":""),children:[c.jsx("input",{type:"radio",name:U.id,checked:N===q,onChange:()=>D(q)}),c.jsx("span",{className:"test-prep-letter",children:String.fromCharCode(65+q)}),c.jsx("span",{children:B})]},q))]}),P&&c.jsxs("div",{className:"test-prep-feedback "+(W?"is-correct":"is-incorrect"),role:"status",children:[c.jsx("strong",{children:W?"Correct!":"Review this answer"}),c.jsx("p",{children:U.explanation})]}),c.jsxs("div",{className:"test-prep-actions",children:[c.jsx("button",{type:"button",className:"btn primary",disabled:N===null||P,onClick:z,children:"Check answer"}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{D(null),Y(!1)},children:[c.jsx(vh,{size:14})," Try again"]})]})]}),c.jsxs("nav",{className:"test-prep-topic-nav","aria-label":"Sample question navigation",children:[w>0?c.jsxs("button",{type:"button",className:"btn",onClick:()=>O(w-1),children:[c.jsx(Ud,{size:16})," Previous"]}):c.jsx("span",{}),w<_.questions.length-1?c.jsxs("button",{type:"button",className:"btn",onClick:()=>O(w+1),children:["Next question ",c.jsx(ti,{size:16})]}):c.jsx("span",{})]}),$===_.questions.length&&!Q&&c.jsxs("div",{className:"test-prep-completion surface-card",children:[c.jsx("span",{children:"You've attempted every sample in this subject."}),c.jsx("button",{type:"button",className:"btn primary",onClick:()=>v==null?void 0:v(_.id),children:"Mark topic practiced"})]}),c.jsxs("p",{className:"test-prep-official",children:["Need more questions? ",c.jsxs("a",{href:k.reference,target:"_blank",rel:"noreferrer",children:["Visit official ",k.title," preparation resources ",c.jsx(Lm,{size:13})]})]})]})}function Av({lessonId:l,openCourse:u,completedLessons:d=[],onToggleLessonComplete:f}){const[m,v]=Gn("designlab:test-prep-sample-answers",{}),k=l?oy(l):null;return c.jsx("div",{className:"course-layout integrated-course","data-course":"test-prep",children:c.jsxs("div",{className:"course-main",children:[c.jsxs("div",{className:"course-breadcrumb",children:[c.jsx("button",{type:"button",onClick:()=>u(null),children:"All playgrounds"}),c.jsx(ti,{size:14}),l?c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",onClick:()=>u("test-prep"),children:"Test Prep"}),c.jsx(ti,{size:14}),c.jsx("span",{children:k==null?void 0:k.topic.title})]}):c.jsx("span",{children:"Test Prep"})]}),k?c.jsx(Lv,{selectedTopic:k,attempts:m,setAttempts:v,openCourse:u,completedLessons:d,onToggleLessonComplete:f},l):c.jsxs("div",{className:"test-prep-hub",children:[c.jsxs("header",{className:"surface-card test-prep-hero",children:[c.jsx("div",{className:"eyebrow",children:"Test Prep / Self-study"}),c.jsx("h1",{children:"Choose a test to prepare for"}),c.jsx("p",{children:"Study in short sessions, answer original sample questions, and review the reasoning behind each answer. No class code required."}),c.jsx("p",{className:"muted",children:"This is a preview. Practice history stays in this browser. No scores are sent to a teacher, and no official exam scores are predicted."})]}),c.jsxs("div",{className:"test-prep-exams",children:[c.jsxs("section",{className:"surface-card test-prep-exam","data-exam":"tsi",children:[c.jsx("div",{className:"test-prep-exam-icon",children:c.jsx(hf,{size:23})}),c.jsx("div",{className:"eyebrow",children:"College readiness"}),c.jsx("h2",{children:"TSI Math"}),c.jsx("p",{children:"Continue the existing TSIA2 math curriculum and diagnostic work without changing old lesson links."}),c.jsx("p",{className:"test-prep-exam-meta",children:"Existing course / classroom study"}),c.jsxs("button",{type:"button",className:"btn primary",onClick:()=>u("tsi-math"),children:["Open TSI Math ",c.jsx(ti,{size:16})]})]}),mc.map(_=>{const w=_.topics.reduce((N,D)=>N+D.questions.length,0),C=_.topics.reduce((N,D)=>N+D.questions.filter(P=>m[P.id]!==void 0).length,0);return c.jsxs("section",{className:"surface-card test-prep-exam","data-exam":_.id,children:[c.jsx("div",{className:"test-prep-exam-icon",children:_.id==="act"?c.jsx(lv,{size:23}):c.jsx(hf,{size:23})}),c.jsx("div",{className:"eyebrow",children:_.subtitle}),c.jsx("h2",{children:_.title}),c.jsx("p",{children:_.description}),c.jsxs("p",{className:"test-prep-exam-meta",children:[_.topics.length," subjects · ",C,"/",w," samples attempted"]}),c.jsx("progress",{className:"course-progress-track",value:C,max:w,"aria-label":_.title+" sample practice progress"}),c.jsx("div",{className:"test-prep-topic-links",children:_.topics.map(N=>c.jsxs("button",{type:"button",onClick:()=>u("test-prep",N.id),children:[c.jsx("span",{children:N.title}),c.jsx(ti,{size:15})]},N.id))}),c.jsxs("button",{type:"button",className:"btn primary",onClick:()=>u("test-prep",_.topics[0].id),children:["Start ",_.title," samples ",c.jsx(ti,{size:16})]})]},_.id)})]})]})]})})}function vc({axis:l,onDrag:u}){const d=ge.useRef(!1),f=l==="columns",m=()=>d.current=!1;return c.jsx("div",{className:ga("splitter",f?"column-split":"row-split"),role:"separator","aria-label":f?"Resize instructions and editor":"Resize editor and console","aria-orientation":f?"vertical":"horizontal",tabIndex:0,onPointerDown:v=>{v.preventDefault(),v.currentTarget.setPointerCapture(v.pointerId),d.current=!0},onPointerMove:v=>{d.current&&v.buttons===1&&u(v)},onPointerUp:m,onLostPointerCapture:m,children:c.jsx("span",{})})}function wh({eyebrow:l,children:u,actions:d}){return c.jsxs("div",{className:"page-title-row",children:[c.jsxs("div",{children:[l&&c.jsx("div",{className:"eyebrow",children:l}),c.jsx("h1",{children:u})]}),d&&c.jsx("div",{className:"page-actions",children:d})]})}function Xu({task:l,unit:u,unitNumber:d,isTsi:f,isCompleted:m=!1,assignment:v=null,grade:k=null,onToggleCompleted:_,readOnlyMode:w=!1}){const C=(v==null?void 0:v.id)||(k==null?void 0:k.id)||"",N=Bd(C,{assignments:v?[v]:[],grades:k?[k]:[],completedLessons:m?[C.replace(/^lesson:/,"")]:[]});return c.jsxs("div",{className:"lesson-header",children:[c.jsxs("div",{className:"eyebrow",children:["Unit ",gc(u,d)," · ",Is(u)," ",c.jsx("span",{className:"dot",children:"·"})," ",l.kind]}),c.jsx(wh,{actions:c.jsxs("div",{className:"lesson-heading-actions",children:[!f&&(l==null?void 0:l.points)!=null&&c.jsx("span",{className:"points-tag",children:k?`${k.earned} / ${k.possible} pts`:`${l.points} points available`}),w&&!k?c.jsx("span",{className:"points-tag",children:"Verified scores only"}):k?c.jsxs("span",{className:"btn completion-toggle completed",children:[c.jsx(pc,{size:16})," Completed"]}):c.jsxs("button",{type:"button",className:`btn completion-toggle ${m?"completed":""}`,"aria-pressed":m,onClick:_,children:[m?c.jsx(pc,{size:16}):c.jsx(rv,{size:16}),m?"Completed":"Mark complete"]})]}),children:l.title}),c.jsx("p",{children:l.challenge}),(v==null?void 0:v.dueDate)&&c.jsxs("div",{className:"lesson-assignment-info",children:[c.jsx("span",{className:`assignment-status ${N.state}`,children:N.state==="completed"?"Completed":N.state==="overdue"?"Overdue":"Assigned"}),c.jsxs("span",{children:["Due ",Rd(v.dueDate)]})]})]})}function Om({task:l,showLinks:u=!0}){const d=fh({...l,source:(l==null?void 0:l.contentSource)||(l==null?void 0:l.source)}),{contentSource:f,learningResources:m}=d;return!f&&!m.length?null:c.jsxs("section",{className:"learning-resources","aria-label":"Learning resources and attribution",children:[u&&m.length>0&&c.jsxs(c.Fragment,{children:[c.jsx("h3",{children:"Additional Learning Resources"}),c.jsx("p",{children:"Optional external support. You can complete the activity here."}),c.jsx("ul",{children:m.map((v,k)=>c.jsxs("li",{children:[c.jsx("a",{href:v.url,target:"_blank",rel:"noopener noreferrer",children:v.title}),v.provider&&c.jsxs("span",{children:[" · ",v.provider]})]},v.url+k))})]}),f&&c.jsxs("div",{className:"hint",children:["Source: ",c.jsx("a",{href:f.url,target:"_blank",rel:"noopener noreferrer",children:f.provider}),f.license&&c.jsxs(c.Fragment,{children:[" · ",f.license]}),f.licenseText&&c.jsxs("details",{children:[c.jsx("summary",{children:"Copyright and license"}),c.jsx("pre",{style:{whiteSpace:"pre-wrap"},children:f.licenseText}),f.repository&&c.jsx("a",{href:f.repository,target:"_blank",rel:"noopener noreferrer",children:"Source repository"}),f.revision&&c.jsxs("p",{children:["Revision: ",c.jsx("code",{children:f.revision})]})]})]})]})}const kh={"tsi-ratios":{prompt:"A recipe uses 3 cups of water for every 5 cups of rice. How many cups of water are needed for 15 cups of rice?",options:["5 cups","9 cups","12 cups","25 cups"],correct:1,explanation:"15 is three times 5, so multiply the 3 cups of water by 3 to get 9."},"tsi-percents":{prompt:"A $60 backpack is discounted by 25%. What is the sale price?",options:["$15","$35","$45","$75"],correct:2,explanation:"25% of $60 is $15; subtract $15 from $60 to get $45."},"tsi-equations":{prompt:"Solve for x: 4x + 6 = 22.",options:["2","4","6","7"],correct:1,explanation:"Subtract 6 from both sides to get 4x = 16, then divide by 4: x = 4."},"tsi-slope":{prompt:"A table gives points (1, 3), (2, 5), and (3, 7). What is the slope?",options:["1","2","3","4"],correct:1,explanation:"As x goes up by 1, y goes up by 2, so slope = 2/1 = 2."}},Rv=`# Find an Inefficiency

## Learn

An inefficiency is an unnecessary obstacle that makes a process slower, more confusing, or more difficult.

Start by observing what people actually do rather than guessing what they need.

### Questions to ask

- Who experiences the problem?
- What happens today?
- What evidence demonstrates the problem?
- What would a better outcome look like?

## Practice

Write a short problem statement. Identify one observation you can collect to test whether the problem is real.
`,Iv=`# Interpret User Feedback

## Learn

Turn qualitative feedback into an action plan.

Start with the model below and identify the key inputs and operations.

\`\`\`text
Feedback observed:
Pattern:
What to change next:
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Turn qualitative feedback into an action plan.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Ov=`# Interview for Evidence

## Learn

Write neutral questions for potential users.

Start with the model below and identify the key inputs and operations.

\`\`\`text
Who is affected?
What have you observed?
What would you ask users?
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Write neutral questions for potential users.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Dv=`# Make a Minimum Viable Prototype

## Learn

Choose the smallest version of your idea that can be tested.

Start with the model below and identify the key inputs and operations.

\`\`\`text
Core feature:
What will you test?
How will you know it works?
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Choose the smallest version of your idea that can be tested.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Mv=`# Player Decisions

## Learn

Use if statements to respond to changing game state.

Start with the model below and identify the key inputs and operations.

\`\`\`csharp
int health = 40;
// Show a warning when health is low.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Use if statements to respond to changing game state.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,zv=`# Variables for a Game

## Learn

In C#, a variable has a type. Numbers like a score can use \`int\`, while names can use \`string\`.

\`\`\`csharp
int score = 20;
int bonus = 5;
int total = score + bonus;
\`\`\`

## Practice

Add the bonus to the player's score, then decide whether they have enough points to unlock an upgrade.

> Design lab note: This is an editable Markdown example. The editor is a visual mock and does not compile C#.
`,Fv=`# Decision Making

## Learn

Use a condition to choose a helpful response.

Start with the model below and identify the key inputs and operations.

\`\`\`python
temperature = 82
# Print a message based on the temperature.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Use a condition to choose a helpful response.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Wv=`# Format a Summary

## Learn

Formatting transforms raw data into something a reader can understand. Python's **f-strings** make that easier.

\`\`\`python
player = "Avery"
points = 18
summary = f"{player} scored {points} points"
print(summary)
\`\`\`

You can also control the number of decimals displayed:

\`\`\`python
average = 17.625
print(f"Average: {average:.1f}")
\`\`\`

## Practice

Given the player's name and points, print one polished summary line.

**Success criteria:** The summary contains the player's name, a numerical point value, and a clear description of what the number represents.
`,Hv=`# Lists and Indexing

## Learn

Work with a list of scores.

Start with the model below and identify the key inputs and operations.

\`\`\`python
scores = [8, 12, 15, 10]
# Print the highest score.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Work with a list of scores.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Bv=`# For Loops

## Learn

Repeat a task with a Python for loop.

Start with the model below and identify the key inputs and operations.

\`\`\`python
for day in range(1, 6):
    # Print the day number
    pass
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Repeat a task with a Python for loop.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Uv=`# Strings and Variables

## Learn

A **string** is text inside quotation marks. A variable stores a value so that your program can use it again.

\`\`\`python
name = "Jordan"
print(name)
\`\`\`

### Step 1 · Store a value

Create two variables: a person's name and a topic they enjoy.

### Step 2 · Combine information

Use an **f-string** to include variables inside one message:

\`\`\`python
message = f"{name} enjoys coding"
print(message)
\`\`\`

### Step 3 · Check your understanding

- Why does Python need quotation marks around text?
- How is the variable \`name\` different from the string \`"name"\`?

## Practice

Create a greeting using the provided name and topic. Your program should include both pieces of information in a single sentence. Try another pair of values afterward.
`,qv=`<!-- Learning example adapted from mswhitby/computer-science-1/docs/units/content/02-values-and-variables/lessons/01-meet-variables.md; displayed in independent React preview. -->
# Values, Variables & Expressions — Lesson 1: Names for changing information

**New skill:** Variables and assignment  
**Previously learned:** Unit 01 — output, execution, and debugging

## Why this matters

Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.

## Study this example

\`\`\`python
player = 'Nova'
print('Player:', player)
player = 'Atlas'
print('Player:', player)
\`\`\`

Assignment uses a single equals sign. Python uses the current value when it reaches each print statement. Renaming the player changes later output, not previous output.

Before moving on, trace each line of the example by hand. Predict the result before running it in the browser.

## Check your understanding

What does the second print statement show? Why?

## Common mistake

Text values require quotation marks, but variable names do not.

## Practice: Names for changing information

Create a variable named \`player\` storing the text \`Nova\`. Display exactly \`Player: Nova\` using the variable and \`print()\`.

**Expected console output**

\`\`\`text
Player: Nova
\`\`\`

**Starter file:** [\`main.py\`](../practice/01-meet-variables/main.py)

Use **Run** to experiment and **Check** to compare against published examples. A passing public example does not automatically establish mastery.

<details>
<summary>Hint 1 — Identify the key concept</summary>

How do you store text in a variable?

</details>

<details>
<summary>Hint 2 — Find an approach</summary>

\`print()\` can accept a label and a variable separated by a comma.

</details>

<details>
<summary>Hint 3 — Check your answer</summary>

Check the space after the colon in the displayed output.

</details>

## Reflection

Write a short explanation of **why** your code works. What input or change would make it behave differently?
`,$v=`# Your First React Card

## Learn

React components are functions that return elements. Each component can accept **props** so it displays different information.

\`\`\`jsx
function StatCard({ label, value }) {
  return <div><strong>{value}</strong><span>{label}</span></div>;
}
\`\`\`

### Step by step

1. Create a named function.
2. Return one wrapping element.
3. Display a title and a number.
4. Add a button with an accessible label.

## Practice

Create a card that shows a player name, current score, and a button. Style the card for desktop and mobile.
`,Kv=`# Interactive React State

## Learn

Describe state changes that update the UI.

Start with the model below and identify the key inputs and operations.

\`\`\`jsx
import { useState } from "react";
// Make a counter component.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Describe state changes that update the UI.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Gv=`# Solve Linear Equations

## Learn

Solve an equation by doing the same operation to both sides. For 3x + 5 = 20, first subtract 5, then divide by 3.

### Example

Explain the quantities and operations before calculating.

## Practice

Solve 4x + 6 = 22. Explain each step.

Choose an answer in the practice card.
`,Yv=`# Percents and Discounts

## Learn

A percent compares a quantity with 100. To find 20% of 50, multiply 0.20 × 50 = 10.

### Example

Explain the quantities and operations before calculating.

## Practice

A backpack costs $60 and is discounted by 25%. What is the sale price?

Choose an answer in the practice card.
`,Vv=`# Ratios and Rates

## Learn

A ratio compares quantities. A **unit rate** tells us how many of one item correspond to one unit of another.

Example: If 3 markers are shared by 5 students, the number of markers per student is:

**3 ÷ 5 = 0.6 markers per student.**

## Practice

A group of 15 students needs markers at the same rate. How many markers are needed? Explain how you know.
`,Jv=`# Slope and Rate of Change

## Learn

Slope is the change in y divided by the change in x. A constant rate makes a linear relationship.

### Example

Explain the quantities and operations before calculating.

## Practice

The table gives (1, 3), (2, 5), and (3, 7). What is the slope?

Choose an answer in the practice card.
`,Xv=`# Trace a Java Array

## Learn

An array holds multiple values. Java arrays start at index **0**.

\`\`\`java
int[] scores = {2, 4, 6};
System.out.println(scores[0]); // 2
\`\`\`

## Practice

Trace the loop in the starter code. Record every index and the updated element value in a table. Then write the final array.
`,Qv=`# Trace Java Loops

## Learn

Predict output from Java for and while loops.

Start with the model below and identify the key inputs and operations.

\`\`\`java
for (int i = 1; i <= 3; i++) {
    System.out.println(i * 2);
}
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Predict output from Java for and while loops.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,Zv=`# Method Calls and Scope

## Learn

Trace how arguments pass through methods.

Start with the model below and identify the key inputs and operations.

\`\`\`java
static int doubleIt(int x) { return x * 2; }
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Trace how arguments pass through methods.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,ex=`# String Indexing

## Learn

Predict output of substring and charAt.

Start with the model below and identify the key inputs and operations.

\`\`\`java
String team = "UIL";
System.out.println(team.substring(1));
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Predict output of substring and charAt.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,tx=`# Collision Events

## Learn

Plan what happens when a player touches an item.

Start with the model below and identify the key inputs and operations.

\`\`\`csharp
// Pseudocode: react when the player collides with a coin.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Plan what happens when a player touches an item.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,nx=`<!-- Learning example adapted from mswhitby/game-programming/samples/PlayerController.md (sample-lessons); displayed in independent React preview. -->
# Lab Guide: Building a Physics-Based Player Controller from Scratch

This student guide breaks down how to construct a custom player controller piece by piece. Each step shows the exact state of the script so students never lose track of where to type new code.

---

## 📋 Prerequisites
Ensure your project has the following setup before beginning:
* **The Input System Package:** Installed via \`Window > Package Manager\` (choose *Unity Registry*, look up *Input System*, and click *Install*).
* **A Player GameObject:** A 3D Primitive capsule or cube with a **Rigidbody** component attached. Under its Rigidbody **Constraints**, check **Freeze Rotation X and Z** to keep the player standing upright.

---

## 🛠️ Step 1: Base Structure and Namespaces
When you create a blank script, it imports standard packages. We need to add Unity's modern input handling system at the very top of the file so our script can read the keyboard.

### 📝 Your Script Should Look Like This Now:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem; // Added this line

public class PlayerController : MonoBehaviour
{
    // The inside of the class is currently empty
}
\`\`\`

---

## 🛠️ Step 2: Adding Movement Variables
Now we will add variables inside the class braces \`{ }\`. These variables control the player's speed and allow us to hold onto our physics component later.

### 📝 Your Script Should Look Like This Now:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    // --- NEW VARIABLES ADDED HERE ---
    [Header("Movement Settings")]
    [Tooltip("Forward/back speed (units per second).")]
    public float speed = 5.0f;

    [Tooltip("Turn speed (degrees per second).")]
    public float rotationSpeed = 120.0f;

    private Rigidbody rb; 
    // --------------------------------
}
\`\`\`

---

## 🛠️ Step 3: Initializing the Rigidbody Component
When the game starts, the script needs to search our object for its physical Rigidbody component. We do this inside the \`Start()\` method right below our variables.

### 📝 Your Script Should Look Like This Now:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    [Header("Movement Settings")]
    public float speed = 5.0f;
    public float rotationSpeed = 120.0f;

    private Rigidbody rb;

    // --- NEW START METHOD ADDED HERE ---
    private void Start()
    {
        // Find and store the Rigidbody component
        rb = GetComponent<Rigidbody>();
        
        // Safety check: print a warning if we forgot to add a Rigidbody in Unity
        if (rb == null) 
        {
            Debug.LogWarning("PlayerController requires a Rigidbody component on this GameObject.");
        }
    }
    // -----------------------------------
}
\`\`\`

---

## 🛠️ Step 4: Setting up the Physics Loop and Gathering Input
We need a dedicated physics loop called \`FixedUpdate()\` below the \`Start()\` method. Inside it, we will read real-time keyboard inputs to see if the player is trying to move or turn.

### 📝 Your Script Should Look Like This Now:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    [Header("Movement Settings")]
    public float speed = 5.0f;
    public float rotationSpeed = 120.0f;

    private Rigidbody rb;

    private void Start()
    {
        rb = GetComponent<Rigidbody>();
        if (rb == null) 
        {
            Debug.LogWarning("PlayerController requires a Rigidbody component on this GameObject.");
        }
    }

    // --- NEW FIXEDUPDATE METHOD AND INPUT LOGIC ADDED HERE ---
    private void FixedUpdate()
    {
        // If the Rigidbody is missing, stop running code to prevent errors
        if (rb == null) return;

        // Create a blank 2D coordinate to track button presses
        Vector2 moveInput = Vector2.zero;

        // Check Forward/Backward Input (Y axis)
        if (Keyboard.current.wKey.isPressed || Keyboard.current.upArrowKey.isPressed) 
            moveInput.y = 1f;
        if (Keyboard.current.sKey.isPressed || Keyboard.current.downArrowKey.isPressed) 
            moveInput.y = -1f;

        // Check Left/Right Rotation Input (X axis)
        if (Keyboard.current.dKey.isPressed || Keyboard.current.rightArrowKey.isPressed) 
            moveInput.x = 1f;
        if (Keyboard.current.aKey.isPressed || Keyboard.current.leftArrowKey.isPressed) 
            moveInput.x = -1f;
    }
    // ---------------------------------------------------------
}
\`\`\`

---

## 🛠️ Step 5: Applying Turning (Rotation) Physics
Now we will use the horizontal input (\`moveInput.x\`) to turn the player around on its Y-axis. This code goes directly inside the bottom of the \`FixedUpdate()\` method.

### 📝 Your Script Should Look Like This Now:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    [Header("Movement Settings")]
    public float speed = 5.0f;
    public float rotationSpeed = 120.0f;

    private Rigidbody rb;

    private void Start()
    {
        rb = GetComponent<Rigidbody>();
        if (rb == null) 
        {
            Debug.LogWarning("PlayerController requires a Rigidbody component on this GameObject.");
        }
    }

    private void FixedUpdate()
    {
        if (rb == null) return;

        Vector2 moveInput = Vector2.zero;

        if (Keyboard.current.wKey.isPressed || Keyboard.current.upArrowKey.isPressed) 
            moveInput.y = 1f;
        if (Keyboard.current.sKey.isPressed || Keyboard.current.downArrowKey.isPressed) 
            moveInput.y = -1f;

        if (Keyboard.current.dKey.isPressed || Keyboard.current.rightArrowKey.isPressed) 
            moveInput.x = 1f;
        if (Keyboard.current.aKey.isPressed || Keyboard.current.leftArrowKey.isPressed) 
            moveInput.x = -1f;

        // --- NEW ROTATION PHYSICS ADDED HERE ---
        float turn = moveInput.x * rotationSpeed * Time.fixedDeltaTime;
        Quaternion turnRotation = Quaternion.Euler(0f, turn, 0f);
        rb.MoveRotation(rb.rotation * turnRotation);
        // ---------------------------------------
    }
}
\`\`\`

---

## 🛠️ Step 6: Applying Forward/Backward Movement Physics
Finally, we calculate movement. The player must move relative to the direction they face. This goes at the very end of the \`FixedUpdate()\` method to finish our script.

### 📝 Your Final Completed Script:
\`\`\`csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    [Header("Movement Settings")]
    public float speed = 5.0f;
    public float rotationSpeed = 120.0f;

    private Rigidbody rb;

    private void Start()
    {
        rb = GetComponent<Rigidbody>();
        if (rb == null) 
        {
            Debug.LogWarning("PlayerController requires a Rigidbody component on this GameObject.");
        }
    }

    private void FixedUpdate()
    {
        if (rb == null) return;

        Vector2 moveInput = Vector2.zero;

        if (Keyboard.current.wKey.isPressed || Keyboard.current.upArrowKey.isPressed) 
            moveInput.y = 1f;
        if (Keyboard.current.sKey.isPressed || Keyboard.current.downArrowKey.isPressed) 
            moveInput.y = -1f;

        if (Keyboard.current.dKey.isPressed || Keyboard.current.rightArrowKey.isPressed) 
            moveInput.x = 1f;
        if (Keyboard.current.aKey.isPressed || Keyboard.current.leftArrowKey.isPressed) 
            moveInput.x = -1f;

        float turn = moveInput.x * rotationSpeed * Time.fixedDeltaTime;
        Quaternion turnRotation = Quaternion.Euler(0f, turn, 0f);
        rb.MoveRotation(rb.rotation * turnRotation);

        // --- NEW MOVEMENT PHYSICS ADDED HERE ---
        Vector3 movement = transform.forward * moveInput.y * speed * Time.fixedDeltaTime;
        rb.MovePosition(rb.position + movement);
        // ---------------------------------------
    }
}
\`\`\`
`,rx=`# Score and Feedback

## Learn

Build and update a score counter.

Start with the model below and identify the key inputs and operations.

\`\`\`csharp
int score = 0;
// Add points when a goal is completed.
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Build and update a score counter.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,ix=`# Events and Forms

## Learn

Design a form that reacts to user input.

Start with the model below and identify the key inputs and operations.

\`\`\`jsx
export default function App() {
  return <button>Click me</button>;
}
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Design a form that reacts to user input.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`,sx=`# Responsive Layouts

## Learn

Organize information with semantic HTML and CSS.

Start with the model below and identify the key inputs and operations.

\`\`\`jsx
function App() {
  return <main><h1>My site</h1></main>;
}
\`\`\`

### Think about it

Which steps would you test first?

## Practice

Organize information with semantic HTML and CSS.

1. Read the task carefully.
2. Try a small example.
3. Explain or code your solution, then check it.
`;function Sh(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ll=Sh();function Dm(l){ll=l}var cc={exec:()=>null};function Gt(l,u=""){let d=typeof l=="string"?l:l.source;const f={replace:(m,v)=>{let k=typeof v=="string"?v:v.source;return k=k.replace(qr.caret,"$1"),d=d.replace(m,k),f},getRegex:()=>new RegExp(d,u)};return f}var qr={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i")},ax=/^(?:[ \t]*(?:\n|$))+/,ox=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,lx=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,xc=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ux=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,_h=/(?:[*+-]|\d{1,9}[.)])/,Mm=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,zm=Gt(Mm).replace(/bull/g,_h).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),cx=Gt(Mm).replace(/bull/g,_h).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Ch=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,dx=/^[^\n]+/,Th=/(?!\s*\])(?:\\.|[^\[\]\\])+/,px=Gt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Th).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),hx=Gt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,_h).getRegex(),Gd="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",jh=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,fx=Gt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",jh).replace("tag",Gd).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Fm=Gt(Ch).replace("hr",xc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Gd).getRegex(),mx=Gt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Fm).getRegex(),Nh={blockquote:mx,code:ox,def:px,fences:lx,heading:ux,hr:xc,html:fx,lheading:zm,list:hx,newline:ax,paragraph:Fm,table:cc,text:dx},mf=Gt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",xc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Gd).getRegex(),gx={...Nh,lheading:cx,table:mf,paragraph:Gt(Ch).replace("hr",xc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",mf).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Gd).getRegex()},yx={...Nh,html:Gt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",jh).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:cc,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Gt(Ch).replace("hr",xc).replace("heading",` *#{1,6} *[^
]`).replace("lheading",zm).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},vx=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,xx=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Wm=/^( {2,}|\\)\n(?!\s*$)/,bx=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Yd=/[\p{P}\p{S}]/u,Eh=/[\s\p{P}\p{S}]/u,Hm=/[^\s\p{P}\p{S}]/u,wx=Gt(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Eh).getRegex(),Bm=/(?!~)[\p{P}\p{S}]/u,kx=/(?!~)[\s\p{P}\p{S}]/u,Sx=/(?:[^\s\p{P}\p{S}]|~)/u,_x=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,Um=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Cx=Gt(Um,"u").replace(/punct/g,Yd).getRegex(),Tx=Gt(Um,"u").replace(/punct/g,Bm).getRegex(),qm="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",jx=Gt(qm,"gu").replace(/notPunctSpace/g,Hm).replace(/punctSpace/g,Eh).replace(/punct/g,Yd).getRegex(),Nx=Gt(qm,"gu").replace(/notPunctSpace/g,Sx).replace(/punctSpace/g,kx).replace(/punct/g,Bm).getRegex(),Ex=Gt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Hm).replace(/punctSpace/g,Eh).replace(/punct/g,Yd).getRegex(),Px=Gt(/\\(punct)/,"gu").replace(/punct/g,Yd).getRegex(),Lx=Gt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ax=Gt(jh).replace("(?:-->|$)","-->").getRegex(),Rx=Gt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ax).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Od=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,Ix=Gt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Od).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),$m=Gt(/^!?\[(label)\]\[(ref)\]/).replace("label",Od).replace("ref",Th).getRegex(),Km=Gt(/^!?\[(ref)\](?:\[\])?/).replace("ref",Th).getRegex(),Ox=Gt("reflink|nolink(?!\\()","g").replace("reflink",$m).replace("nolink",Km).getRegex(),Ph={_backpedal:cc,anyPunctuation:Px,autolink:Lx,blockSkip:_x,br:Wm,code:xx,del:cc,emStrongLDelim:Cx,emStrongRDelimAst:jx,emStrongRDelimUnd:Ex,escape:vx,link:Ix,nolink:Km,punctuation:wx,reflink:$m,reflinkSearch:Ox,tag:Rx,text:bx,url:cc},Dx={...Ph,link:Gt(/^!?\[(label)\]\((.*?)\)/).replace("label",Od).getRegex(),reflink:Gt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Od).getRegex()},rh={...Ph,emStrongRDelimAst:Nx,emStrongLDelim:Tx,url:Gt(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Mx={...rh,br:Gt(Wm).replace("{2,}","*").getRegex(),text:Gt(rh.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},wd={normal:Nh,gfm:gx,pedantic:yx},Qu={normal:Ph,gfm:rh,breaks:Mx,pedantic:Dx},zx={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},gf=l=>zx[l];function As(l,u){if(u){if(qr.escapeTest.test(l))return l.replace(qr.escapeReplace,gf)}else if(qr.escapeTestNoEncode.test(l))return l.replace(qr.escapeReplaceNoEncode,gf);return l}function yf(l){try{l=encodeURI(l).replace(qr.percentDecode,"%")}catch{return null}return l}function vf(l,u){var v;const d=l.replace(qr.findPipe,(k,_,w)=>{let C=!1,N=_;for(;--N>=0&&w[N]==="\\";)C=!C;return C?"|":" |"}),f=d.split(qr.splitPipe);let m=0;if(f[0].trim()||f.shift(),f.length>0&&!((v=f.at(-1))!=null&&v.trim())&&f.pop(),u)if(f.length>u)f.splice(u);else for(;f.length<u;)f.push("");for(;m<f.length;m++)f[m]=f[m].trim().replace(qr.slashPipe,"|");return f}function Zu(l,u,d){const f=l.length;if(f===0)return"";let m=0;for(;m<f&&l.charAt(f-m-1)===u;)m++;return l.slice(0,f-m)}function Fx(l,u){if(l.indexOf(u[1])===-1)return-1;let d=0;for(let f=0;f<l.length;f++)if(l[f]==="\\")f++;else if(l[f]===u[0])d++;else if(l[f]===u[1]&&(d--,d<0))return f;return d>0?-2:-1}function xf(l,u,d,f,m){const v=u.href,k=u.title||null,_=l[1].replace(m.other.outputLinkReplace,"$1");f.state.inLink=!0;const w={type:l[0].charAt(0)==="!"?"image":"link",raw:d,href:v,title:k,text:_,tokens:f.inlineTokens(_)};return f.state.inLink=!1,w}function Wx(l,u,d){const f=l.match(d.other.indentCodeCompensation);if(f===null)return u;const m=f[1];return u.split(`
`).map(v=>{const k=v.match(d.other.beginningSpace);if(k===null)return v;const[_]=k;return _.length>=m.length?v.slice(m.length):v}).join(`
`)}var Dd=class{constructor(l){ln(this,"options");ln(this,"rules");ln(this,"lexer");this.options=l||ll}space(l){const u=this.rules.block.newline.exec(l);if(u&&u[0].length>0)return{type:"space",raw:u[0]}}code(l){const u=this.rules.block.code.exec(l);if(u){const d=u[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:u[0],codeBlockStyle:"indented",text:this.options.pedantic?d:Zu(d,`
`)}}}fences(l){const u=this.rules.block.fences.exec(l);if(u){const d=u[0],f=Wx(d,u[3]||"",this.rules);return{type:"code",raw:d,lang:u[2]?u[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):u[2],text:f}}}heading(l){const u=this.rules.block.heading.exec(l);if(u){let d=u[2].trim();if(this.rules.other.endingHash.test(d)){const f=Zu(d,"#");(this.options.pedantic||!f||this.rules.other.endingSpaceChar.test(f))&&(d=f.trim())}return{type:"heading",raw:u[0],depth:u[1].length,text:d,tokens:this.lexer.inline(d)}}}hr(l){const u=this.rules.block.hr.exec(l);if(u)return{type:"hr",raw:Zu(u[0],`
`)}}blockquote(l){const u=this.rules.block.blockquote.exec(l);if(u){let d=Zu(u[0],`
`).split(`
`),f="",m="";const v=[];for(;d.length>0;){let k=!1;const _=[];let w;for(w=0;w<d.length;w++)if(this.rules.other.blockquoteStart.test(d[w]))_.push(d[w]),k=!0;else if(!k)_.push(d[w]);else break;d=d.slice(w);const C=_.join(`
`),N=C.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");f=f?`${f}
${C}`:C,m=m?`${m}
${N}`:N;const D=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(N,v,!0),this.lexer.state.top=D,d.length===0)break;const P=v.at(-1);if((P==null?void 0:P.type)==="code")break;if((P==null?void 0:P.type)==="blockquote"){const Y=P,U=Y.raw+`
`+d.join(`
`),$=this.blockquote(U);v[v.length-1]=$,f=f.substring(0,f.length-Y.raw.length)+$.raw,m=m.substring(0,m.length-Y.text.length)+$.text;break}else if((P==null?void 0:P.type)==="list"){const Y=P,U=Y.raw+`
`+d.join(`
`),$=this.list(U);v[v.length-1]=$,f=f.substring(0,f.length-P.raw.length)+$.raw,m=m.substring(0,m.length-Y.raw.length)+$.raw,d=U.substring(v.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:f,tokens:v,text:m}}}list(l){let u=this.rules.block.list.exec(l);if(u){let d=u[1].trim();const f=d.length>1,m={type:"list",raw:"",ordered:f,start:f?+d.slice(0,-1):"",loose:!1,items:[]};d=f?`\\d{1,9}\\${d.slice(-1)}`:`\\${d}`,this.options.pedantic&&(d=f?d:"[*+-]");const v=this.rules.other.listItemRegex(d);let k=!1;for(;l;){let w=!1,C="",N="";if(!(u=v.exec(l))||this.rules.block.hr.test(l))break;C=u[0],l=l.substring(C.length);let D=u[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,O=>" ".repeat(3*O.length)),P=l.split(`
`,1)[0],Y=!D.trim(),U=0;if(this.options.pedantic?(U=2,N=D.trimStart()):Y?U=u[1].length+1:(U=u[2].search(this.rules.other.nonSpaceChar),U=U>4?1:U,N=D.slice(U),U+=u[1].length),Y&&this.rules.other.blankLine.test(P)&&(C+=P+`
`,l=l.substring(P.length+1),w=!0),!w){const O=this.rules.other.nextBulletRegex(U),z=this.rules.other.hrRegex(U),W=this.rules.other.fencesBeginRegex(U),B=this.rules.other.headingBeginRegex(U),q=this.rules.other.htmlBeginRegex(U);for(;l;){const J=l.split(`
`,1)[0];let te;if(P=J,this.options.pedantic?(P=P.replace(this.rules.other.listReplaceNesting,"  "),te=P):te=P.replace(this.rules.other.tabCharGlobal,"    "),W.test(P)||B.test(P)||q.test(P)||O.test(P)||z.test(P))break;if(te.search(this.rules.other.nonSpaceChar)>=U||!P.trim())N+=`
`+te.slice(U);else{if(Y||D.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||W.test(D)||B.test(D)||z.test(D))break;N+=`
`+P}!Y&&!P.trim()&&(Y=!0),C+=J+`
`,l=l.substring(J.length+1),D=te.slice(U)}}m.loose||(k?m.loose=!0:this.rules.other.doubleBlankLine.test(C)&&(k=!0));let $=null,Q;this.options.gfm&&($=this.rules.other.listIsTask.exec(N),$&&(Q=$[0]!=="[ ] ",N=N.replace(this.rules.other.listReplaceTask,""))),m.items.push({type:"list_item",raw:C,task:!!$,checked:Q,loose:!1,text:N,tokens:[]}),m.raw+=C}const _=m.items.at(-1);if(_)_.raw=_.raw.trimEnd(),_.text=_.text.trimEnd();else return;m.raw=m.raw.trimEnd();for(let w=0;w<m.items.length;w++)if(this.lexer.state.top=!1,m.items[w].tokens=this.lexer.blockTokens(m.items[w].text,[]),!m.loose){const C=m.items[w].tokens.filter(D=>D.type==="space"),N=C.length>0&&C.some(D=>this.rules.other.anyLine.test(D.raw));m.loose=N}if(m.loose)for(let w=0;w<m.items.length;w++)m.items[w].loose=!0;return m}}html(l){const u=this.rules.block.html.exec(l);if(u)return{type:"html",block:!0,raw:u[0],pre:u[1]==="pre"||u[1]==="script"||u[1]==="style",text:u[0]}}def(l){const u=this.rules.block.def.exec(l);if(u){const d=u[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),f=u[2]?u[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",m=u[3]?u[3].substring(1,u[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):u[3];return{type:"def",tag:d,raw:u[0],href:f,title:m}}}table(l){var k;const u=this.rules.block.table.exec(l);if(!u||!this.rules.other.tableDelimiter.test(u[2]))return;const d=vf(u[1]),f=u[2].replace(this.rules.other.tableAlignChars,"").split("|"),m=(k=u[3])!=null&&k.trim()?u[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],v={type:"table",raw:u[0],header:[],align:[],rows:[]};if(d.length===f.length){for(const _ of f)this.rules.other.tableAlignRight.test(_)?v.align.push("right"):this.rules.other.tableAlignCenter.test(_)?v.align.push("center"):this.rules.other.tableAlignLeft.test(_)?v.align.push("left"):v.align.push(null);for(let _=0;_<d.length;_++)v.header.push({text:d[_],tokens:this.lexer.inline(d[_]),header:!0,align:v.align[_]});for(const _ of m)v.rows.push(vf(_,v.header.length).map((w,C)=>({text:w,tokens:this.lexer.inline(w),header:!1,align:v.align[C]})));return v}}lheading(l){const u=this.rules.block.lheading.exec(l);if(u)return{type:"heading",raw:u[0],depth:u[2].charAt(0)==="="?1:2,text:u[1],tokens:this.lexer.inline(u[1])}}paragraph(l){const u=this.rules.block.paragraph.exec(l);if(u){const d=u[1].charAt(u[1].length-1)===`
`?u[1].slice(0,-1):u[1];return{type:"paragraph",raw:u[0],text:d,tokens:this.lexer.inline(d)}}}text(l){const u=this.rules.block.text.exec(l);if(u)return{type:"text",raw:u[0],text:u[0],tokens:this.lexer.inline(u[0])}}escape(l){const u=this.rules.inline.escape.exec(l);if(u)return{type:"escape",raw:u[0],text:u[1]}}tag(l){const u=this.rules.inline.tag.exec(l);if(u)return!this.lexer.state.inLink&&this.rules.other.startATag.test(u[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(u[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(u[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(u[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:u[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:u[0]}}link(l){const u=this.rules.inline.link.exec(l);if(u){const d=u[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;const v=Zu(d.slice(0,-1),"\\");if((d.length-v.length)%2===0)return}else{const v=Fx(u[2],"()");if(v===-2)return;if(v>-1){const _=(u[0].indexOf("!")===0?5:4)+u[1].length+v;u[2]=u[2].substring(0,v),u[0]=u[0].substring(0,_).trim(),u[3]=""}}let f=u[2],m="";if(this.options.pedantic){const v=this.rules.other.pedanticHrefTitle.exec(f);v&&(f=v[1],m=v[3])}else m=u[3]?u[3].slice(1,-1):"";return f=f.trim(),this.rules.other.startAngleBracket.test(f)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?f=f.slice(1):f=f.slice(1,-1)),xf(u,{href:f&&f.replace(this.rules.inline.anyPunctuation,"$1"),title:m&&m.replace(this.rules.inline.anyPunctuation,"$1")},u[0],this.lexer,this.rules)}}reflink(l,u){let d;if((d=this.rules.inline.reflink.exec(l))||(d=this.rules.inline.nolink.exec(l))){const f=(d[2]||d[1]).replace(this.rules.other.multipleSpaceGlobal," "),m=u[f.toLowerCase()];if(!m){const v=d[0].charAt(0);return{type:"text",raw:v,text:v}}return xf(d,m,d[0],this.lexer,this.rules)}}emStrong(l,u,d=""){let f=this.rules.inline.emStrongLDelim.exec(l);if(!f||f[3]&&d.match(this.rules.other.unicodeAlphaNumeric))return;if(!(f[1]||f[2]||"")||!d||this.rules.inline.punctuation.exec(d)){const v=[...f[0]].length-1;let k,_,w=v,C=0;const N=f[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(N.lastIndex=0,u=u.slice(-1*l.length+v);(f=N.exec(u))!=null;){if(k=f[1]||f[2]||f[3]||f[4]||f[5]||f[6],!k)continue;if(_=[...k].length,f[3]||f[4]){w+=_;continue}else if((f[5]||f[6])&&v%3&&!((v+_)%3)){C+=_;continue}if(w-=_,w>0)continue;_=Math.min(_,_+w+C);const D=[...f[0]][0].length,P=l.slice(0,v+f.index+D+_);if(Math.min(v,_)%2){const U=P.slice(1,-1);return{type:"em",raw:P,text:U,tokens:this.lexer.inlineTokens(U)}}const Y=P.slice(2,-2);return{type:"strong",raw:P,text:Y,tokens:this.lexer.inlineTokens(Y)}}}}codespan(l){const u=this.rules.inline.code.exec(l);if(u){let d=u[2].replace(this.rules.other.newLineCharGlobal," ");const f=this.rules.other.nonSpaceChar.test(d),m=this.rules.other.startingSpaceChar.test(d)&&this.rules.other.endingSpaceChar.test(d);return f&&m&&(d=d.substring(1,d.length-1)),{type:"codespan",raw:u[0],text:d}}}br(l){const u=this.rules.inline.br.exec(l);if(u)return{type:"br",raw:u[0]}}del(l){const u=this.rules.inline.del.exec(l);if(u)return{type:"del",raw:u[0],text:u[2],tokens:this.lexer.inlineTokens(u[2])}}autolink(l){const u=this.rules.inline.autolink.exec(l);if(u){let d,f;return u[2]==="@"?(d=u[1],f="mailto:"+d):(d=u[1],f=d),{type:"link",raw:u[0],text:d,href:f,tokens:[{type:"text",raw:d,text:d}]}}}url(l){var d;let u;if(u=this.rules.inline.url.exec(l)){let f,m;if(u[2]==="@")f=u[0],m="mailto:"+f;else{let v;do v=u[0],u[0]=((d=this.rules.inline._backpedal.exec(u[0]))==null?void 0:d[0])??"";while(v!==u[0]);f=u[0],u[1]==="www."?m="http://"+u[0]:m=u[0]}return{type:"link",raw:u[0],text:f,href:m,tokens:[{type:"text",raw:f,text:f}]}}}inlineText(l){const u=this.rules.inline.text.exec(l);if(u){const d=this.lexer.state.inRawBlock;return{type:"text",raw:u[0],text:u[0],escaped:d}}}},va=class ih{constructor(u){ln(this,"tokens");ln(this,"options");ln(this,"state");ln(this,"tokenizer");ln(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=u||ll,this.options.tokenizer=this.options.tokenizer||new Dd,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const d={other:qr,block:wd.normal,inline:Qu.normal};this.options.pedantic?(d.block=wd.pedantic,d.inline=Qu.pedantic):this.options.gfm&&(d.block=wd.gfm,this.options.breaks?d.inline=Qu.breaks:d.inline=Qu.gfm),this.tokenizer.rules=d}static get rules(){return{block:wd,inline:Qu}}static lex(u,d){return new ih(d).lex(u)}static lexInline(u,d){return new ih(d).inlineTokens(u)}lex(u){u=u.replace(qr.carriageReturn,`
`),this.blockTokens(u,this.tokens);for(let d=0;d<this.inlineQueue.length;d++){const f=this.inlineQueue[d];this.inlineTokens(f.src,f.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(u,d=[],f=!1){var m,v,k;for(this.options.pedantic&&(u=u.replace(qr.tabCharGlobal,"    ").replace(qr.spaceLine,""));u;){let _;if((v=(m=this.options.extensions)==null?void 0:m.block)!=null&&v.some(C=>(_=C.call({lexer:this},u,d))?(u=u.substring(_.raw.length),d.push(_),!0):!1))continue;if(_=this.tokenizer.space(u)){u=u.substring(_.raw.length);const C=d.at(-1);_.raw.length===1&&C!==void 0?C.raw+=`
`:d.push(_);continue}if(_=this.tokenizer.code(u)){u=u.substring(_.raw.length);const C=d.at(-1);(C==null?void 0:C.type)==="paragraph"||(C==null?void 0:C.type)==="text"?(C.raw+=`
`+_.raw,C.text+=`
`+_.text,this.inlineQueue.at(-1).src=C.text):d.push(_);continue}if(_=this.tokenizer.fences(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.heading(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.hr(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.blockquote(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.list(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.html(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.def(u)){u=u.substring(_.raw.length);const C=d.at(-1);(C==null?void 0:C.type)==="paragraph"||(C==null?void 0:C.type)==="text"?(C.raw+=`
`+_.raw,C.text+=`
`+_.raw,this.inlineQueue.at(-1).src=C.text):this.tokens.links[_.tag]||(this.tokens.links[_.tag]={href:_.href,title:_.title});continue}if(_=this.tokenizer.table(u)){u=u.substring(_.raw.length),d.push(_);continue}if(_=this.tokenizer.lheading(u)){u=u.substring(_.raw.length),d.push(_);continue}let w=u;if((k=this.options.extensions)!=null&&k.startBlock){let C=1/0;const N=u.slice(1);let D;this.options.extensions.startBlock.forEach(P=>{D=P.call({lexer:this},N),typeof D=="number"&&D>=0&&(C=Math.min(C,D))}),C<1/0&&C>=0&&(w=u.substring(0,C+1))}if(this.state.top&&(_=this.tokenizer.paragraph(w))){const C=d.at(-1);f&&(C==null?void 0:C.type)==="paragraph"?(C.raw+=`
`+_.raw,C.text+=`
`+_.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=C.text):d.push(_),f=w.length!==u.length,u=u.substring(_.raw.length);continue}if(_=this.tokenizer.text(u)){u=u.substring(_.raw.length);const C=d.at(-1);(C==null?void 0:C.type)==="text"?(C.raw+=`
`+_.raw,C.text+=`
`+_.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=C.text):d.push(_);continue}if(u){const C="Infinite loop on byte: "+u.charCodeAt(0);if(this.options.silent){console.error(C);break}else throw new Error(C)}}return this.state.top=!0,d}inline(u,d=[]){return this.inlineQueue.push({src:u,tokens:d}),d}inlineTokens(u,d=[]){var _,w,C;let f=u,m=null;if(this.tokens.links){const N=Object.keys(this.tokens.links);if(N.length>0)for(;(m=this.tokenizer.rules.inline.reflinkSearch.exec(f))!=null;)N.includes(m[0].slice(m[0].lastIndexOf("[")+1,-1))&&(f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(m=this.tokenizer.rules.inline.anyPunctuation.exec(f))!=null;)f=f.slice(0,m.index)+"++"+f.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(m=this.tokenizer.rules.inline.blockSkip.exec(f))!=null;)f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let v=!1,k="";for(;u;){v||(k=""),v=!1;let N;if((w=(_=this.options.extensions)==null?void 0:_.inline)!=null&&w.some(P=>(N=P.call({lexer:this},u,d))?(u=u.substring(N.raw.length),d.push(N),!0):!1))continue;if(N=this.tokenizer.escape(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.tag(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.link(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.reflink(u,this.tokens.links)){u=u.substring(N.raw.length);const P=d.at(-1);N.type==="text"&&(P==null?void 0:P.type)==="text"?(P.raw+=N.raw,P.text+=N.text):d.push(N);continue}if(N=this.tokenizer.emStrong(u,f,k)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.codespan(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.br(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.del(u)){u=u.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.autolink(u)){u=u.substring(N.raw.length),d.push(N);continue}if(!this.state.inLink&&(N=this.tokenizer.url(u))){u=u.substring(N.raw.length),d.push(N);continue}let D=u;if((C=this.options.extensions)!=null&&C.startInline){let P=1/0;const Y=u.slice(1);let U;this.options.extensions.startInline.forEach($=>{U=$.call({lexer:this},Y),typeof U=="number"&&U>=0&&(P=Math.min(P,U))}),P<1/0&&P>=0&&(D=u.substring(0,P+1))}if(N=this.tokenizer.inlineText(D)){u=u.substring(N.raw.length),N.raw.slice(-1)!=="_"&&(k=N.raw.slice(-1)),v=!0;const P=d.at(-1);(P==null?void 0:P.type)==="text"?(P.raw+=N.raw,P.text+=N.text):d.push(N);continue}if(u){const P="Infinite loop on byte: "+u.charCodeAt(0);if(this.options.silent){console.error(P);break}else throw new Error(P)}}return d}},Md=class{constructor(l){ln(this,"options");ln(this,"parser");this.options=l||ll}space(l){return""}code({text:l,lang:u,escaped:d}){var v;const f=(v=(u||"").match(qr.notSpaceStart))==null?void 0:v[0],m=l.replace(qr.endingNewline,"")+`
`;return f?'<pre><code class="language-'+As(f)+'">'+(d?m:As(m,!0))+`</code></pre>
`:"<pre><code>"+(d?m:As(m,!0))+`</code></pre>
`}blockquote({tokens:l}){return`<blockquote>
${this.parser.parse(l)}</blockquote>
`}html({text:l}){return l}heading({tokens:l,depth:u}){return`<h${u}>${this.parser.parseInline(l)}</h${u}>
`}hr(l){return`<hr>
`}list(l){const u=l.ordered,d=l.start;let f="";for(let k=0;k<l.items.length;k++){const _=l.items[k];f+=this.listitem(_)}const m=u?"ol":"ul",v=u&&d!==1?' start="'+d+'"':"";return"<"+m+v+`>
`+f+"</"+m+`>
`}listitem(l){var d;let u="";if(l.task){const f=this.checkbox({checked:!!l.checked});l.loose?((d=l.tokens[0])==null?void 0:d.type)==="paragraph"?(l.tokens[0].text=f+" "+l.tokens[0].text,l.tokens[0].tokens&&l.tokens[0].tokens.length>0&&l.tokens[0].tokens[0].type==="text"&&(l.tokens[0].tokens[0].text=f+" "+As(l.tokens[0].tokens[0].text),l.tokens[0].tokens[0].escaped=!0)):l.tokens.unshift({type:"text",raw:f+" ",text:f+" ",escaped:!0}):u+=f+" "}return u+=this.parser.parse(l.tokens,!!l.loose),`<li>${u}</li>
`}checkbox({checked:l}){return"<input "+(l?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:l}){return`<p>${this.parser.parseInline(l)}</p>
`}table(l){let u="",d="";for(let m=0;m<l.header.length;m++)d+=this.tablecell(l.header[m]);u+=this.tablerow({text:d});let f="";for(let m=0;m<l.rows.length;m++){const v=l.rows[m];d="";for(let k=0;k<v.length;k++)d+=this.tablecell(v[k]);f+=this.tablerow({text:d})}return f&&(f=`<tbody>${f}</tbody>`),`<table>
<thead>
`+u+`</thead>
`+f+`</table>
`}tablerow({text:l}){return`<tr>
${l}</tr>
`}tablecell(l){const u=this.parser.parseInline(l.tokens),d=l.header?"th":"td";return(l.align?`<${d} align="${l.align}">`:`<${d}>`)+u+`</${d}>
`}strong({tokens:l}){return`<strong>${this.parser.parseInline(l)}</strong>`}em({tokens:l}){return`<em>${this.parser.parseInline(l)}</em>`}codespan({text:l}){return`<code>${As(l,!0)}</code>`}br(l){return"<br>"}del({tokens:l}){return`<del>${this.parser.parseInline(l)}</del>`}link({href:l,title:u,tokens:d}){const f=this.parser.parseInline(d),m=yf(l);if(m===null)return f;l=m;let v='<a href="'+l+'"';return u&&(v+=' title="'+As(u)+'"'),v+=">"+f+"</a>",v}image({href:l,title:u,text:d,tokens:f}){f&&(d=this.parser.parseInline(f,this.parser.textRenderer));const m=yf(l);if(m===null)return As(d);l=m;let v=`<img src="${l}" alt="${d}"`;return u&&(v+=` title="${As(u)}"`),v+=">",v}text(l){return"tokens"in l&&l.tokens?this.parser.parseInline(l.tokens):"escaped"in l&&l.escaped?l.text:As(l.text)}},Lh=class{strong({text:l}){return l}em({text:l}){return l}codespan({text:l}){return l}del({text:l}){return l}html({text:l}){return l}text({text:l}){return l}link({text:l}){return""+l}image({text:l}){return""+l}br(){return""}},xa=class sh{constructor(u){ln(this,"options");ln(this,"renderer");ln(this,"textRenderer");this.options=u||ll,this.options.renderer=this.options.renderer||new Md,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Lh}static parse(u,d){return new sh(d).parse(u)}static parseInline(u,d){return new sh(d).parseInline(u)}parse(u,d=!0){var m,v;let f="";for(let k=0;k<u.length;k++){const _=u[k];if((v=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&v[_.type]){const C=_,N=this.options.extensions.renderers[C.type].call({parser:this},C);if(N!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(C.type)){f+=N||"";continue}}const w=_;switch(w.type){case"space":{f+=this.renderer.space(w);continue}case"hr":{f+=this.renderer.hr(w);continue}case"heading":{f+=this.renderer.heading(w);continue}case"code":{f+=this.renderer.code(w);continue}case"table":{f+=this.renderer.table(w);continue}case"blockquote":{f+=this.renderer.blockquote(w);continue}case"list":{f+=this.renderer.list(w);continue}case"html":{f+=this.renderer.html(w);continue}case"paragraph":{f+=this.renderer.paragraph(w);continue}case"text":{let C=w,N=this.renderer.text(C);for(;k+1<u.length&&u[k+1].type==="text";)C=u[++k],N+=`
`+this.renderer.text(C);d?f+=this.renderer.paragraph({type:"paragraph",raw:N,text:N,tokens:[{type:"text",raw:N,text:N,escaped:!0}]}):f+=N;continue}default:{const C='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(C),"";throw new Error(C)}}}return f}parseInline(u,d=this.renderer){var m,v;let f="";for(let k=0;k<u.length;k++){const _=u[k];if((v=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&v[_.type]){const C=this.options.extensions.renderers[_.type].call({parser:this},_);if(C!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(_.type)){f+=C||"";continue}}const w=_;switch(w.type){case"escape":{f+=d.text(w);break}case"html":{f+=d.html(w);break}case"link":{f+=d.link(w);break}case"image":{f+=d.image(w);break}case"strong":{f+=d.strong(w);break}case"em":{f+=d.em(w);break}case"codespan":{f+=d.codespan(w);break}case"br":{f+=d.br(w);break}case"del":{f+=d.del(w);break}case"text":{f+=d.text(w);break}default:{const C='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(C),"";throw new Error(C)}}}return f}},eh,Nd=(eh=class{constructor(l){ln(this,"options");ln(this,"block");this.options=l||ll}preprocess(l){return l}postprocess(l){return l}processAllTokens(l){return l}provideLexer(){return this.block?va.lex:va.lexInline}provideParser(){return this.block?xa.parse:xa.parseInline}},ln(eh,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),eh),Hx=class{constructor(...l){ln(this,"defaults",Sh());ln(this,"options",this.setOptions);ln(this,"parse",this.parseMarkdown(!0));ln(this,"parseInline",this.parseMarkdown(!1));ln(this,"Parser",xa);ln(this,"Renderer",Md);ln(this,"TextRenderer",Lh);ln(this,"Lexer",va);ln(this,"Tokenizer",Dd);ln(this,"Hooks",Nd);this.use(...l)}walkTokens(l,u){var f,m;let d=[];for(const v of l)switch(d=d.concat(u.call(this,v)),v.type){case"table":{const k=v;for(const _ of k.header)d=d.concat(this.walkTokens(_.tokens,u));for(const _ of k.rows)for(const w of _)d=d.concat(this.walkTokens(w.tokens,u));break}case"list":{const k=v;d=d.concat(this.walkTokens(k.items,u));break}default:{const k=v;(m=(f=this.defaults.extensions)==null?void 0:f.childTokens)!=null&&m[k.type]?this.defaults.extensions.childTokens[k.type].forEach(_=>{const w=k[_].flat(1/0);d=d.concat(this.walkTokens(w,u))}):k.tokens&&(d=d.concat(this.walkTokens(k.tokens,u)))}}return d}use(...l){const u=this.defaults.extensions||{renderers:{},childTokens:{}};return l.forEach(d=>{const f={...d};if(f.async=this.defaults.async||f.async||!1,d.extensions&&(d.extensions.forEach(m=>{if(!m.name)throw new Error("extension name required");if("renderer"in m){const v=u.renderers[m.name];v?u.renderers[m.name]=function(...k){let _=m.renderer.apply(this,k);return _===!1&&(_=v.apply(this,k)),_}:u.renderers[m.name]=m.renderer}if("tokenizer"in m){if(!m.level||m.level!=="block"&&m.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const v=u[m.level];v?v.unshift(m.tokenizer):u[m.level]=[m.tokenizer],m.start&&(m.level==="block"?u.startBlock?u.startBlock.push(m.start):u.startBlock=[m.start]:m.level==="inline"&&(u.startInline?u.startInline.push(m.start):u.startInline=[m.start]))}"childTokens"in m&&m.childTokens&&(u.childTokens[m.name]=m.childTokens)}),f.extensions=u),d.renderer){const m=this.defaults.renderer||new Md(this.defaults);for(const v in d.renderer){if(!(v in m))throw new Error(`renderer '${v}' does not exist`);if(["options","parser"].includes(v))continue;const k=v,_=d.renderer[k],w=m[k];m[k]=(...C)=>{let N=_.apply(m,C);return N===!1&&(N=w.apply(m,C)),N||""}}f.renderer=m}if(d.tokenizer){const m=this.defaults.tokenizer||new Dd(this.defaults);for(const v in d.tokenizer){if(!(v in m))throw new Error(`tokenizer '${v}' does not exist`);if(["options","rules","lexer"].includes(v))continue;const k=v,_=d.tokenizer[k],w=m[k];m[k]=(...C)=>{let N=_.apply(m,C);return N===!1&&(N=w.apply(m,C)),N}}f.tokenizer=m}if(d.hooks){const m=this.defaults.hooks||new Nd;for(const v in d.hooks){if(!(v in m))throw new Error(`hook '${v}' does not exist`);if(["options","block"].includes(v))continue;const k=v,_=d.hooks[k],w=m[k];Nd.passThroughHooks.has(v)?m[k]=C=>{if(this.defaults.async)return Promise.resolve(_.call(m,C)).then(D=>w.call(m,D));const N=_.call(m,C);return w.call(m,N)}:m[k]=(...C)=>{let N=_.apply(m,C);return N===!1&&(N=w.apply(m,C)),N}}f.hooks=m}if(d.walkTokens){const m=this.defaults.walkTokens,v=d.walkTokens;f.walkTokens=function(k){let _=[];return _.push(v.call(this,k)),m&&(_=_.concat(m.call(this,k))),_}}this.defaults={...this.defaults,...f}}),this}setOptions(l){return this.defaults={...this.defaults,...l},this}lexer(l,u){return va.lex(l,u??this.defaults)}parser(l,u){return xa.parse(l,u??this.defaults)}parseMarkdown(l){return(d,f)=>{const m={...f},v={...this.defaults,...m},k=this.onError(!!v.silent,!!v.async);if(this.defaults.async===!0&&m.async===!1)return k(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof d>"u"||d===null)return k(new Error("marked(): input parameter is undefined or null"));if(typeof d!="string")return k(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(d)+", string expected"));v.hooks&&(v.hooks.options=v,v.hooks.block=l);const _=v.hooks?v.hooks.provideLexer():l?va.lex:va.lexInline,w=v.hooks?v.hooks.provideParser():l?xa.parse:xa.parseInline;if(v.async)return Promise.resolve(v.hooks?v.hooks.preprocess(d):d).then(C=>_(C,v)).then(C=>v.hooks?v.hooks.processAllTokens(C):C).then(C=>v.walkTokens?Promise.all(this.walkTokens(C,v.walkTokens)).then(()=>C):C).then(C=>w(C,v)).then(C=>v.hooks?v.hooks.postprocess(C):C).catch(k);try{v.hooks&&(d=v.hooks.preprocess(d));let C=_(d,v);v.hooks&&(C=v.hooks.processAllTokens(C)),v.walkTokens&&this.walkTokens(C,v.walkTokens);let N=w(C,v);return v.hooks&&(N=v.hooks.postprocess(N)),N}catch(C){return k(C)}}}onError(l,u){return d=>{if(d.message+=`
Please report this to https://github.com/markedjs/marked.`,l){const f="<p>An error occurred:</p><pre>"+As(d.message+"",!0)+"</pre>";return u?Promise.resolve(f):f}if(u)return Promise.reject(d);throw d}}},il=new Hx;function Xt(l,u){return il.parse(l,u)}Xt.options=Xt.setOptions=function(l){return il.setOptions(l),Xt.defaults=il.defaults,Dm(Xt.defaults),Xt};Xt.getDefaults=Sh;Xt.defaults=ll;Xt.use=function(...l){return il.use(...l),Xt.defaults=il.defaults,Dm(Xt.defaults),Xt};Xt.walkTokens=function(l,u){return il.walkTokens(l,u)};Xt.parseInline=il.parseInline;Xt.Parser=xa;Xt.parser=xa.parse;Xt.Renderer=Md;Xt.TextRenderer=Lh;Xt.Lexer=va;Xt.lexer=va.lex;Xt.Tokenizer=Dd;Xt.Hooks=Nd;Xt.parse=Xt;Xt.options;Xt.setOptions;Xt.use;Xt.walkTokens;Xt.parseInline;xa.parse;va.lex;/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */function bf(l,u){(u==null||u>l.length)&&(u=l.length);for(var d=0,f=Array(u);d<u;d++)f[d]=l[d];return f}function Bx(l){if(Array.isArray(l))return l}function Ux(l,u){var d=l==null?null:typeof Symbol<"u"&&l[Symbol.iterator]||l["@@iterator"];if(d!=null){var f,m,v,k,_=[],w=!0,C=!1;try{if(v=(d=d.call(l)).next,u!==0)for(;!(w=(f=v.call(d)).done)&&(_.push(f.value),_.length!==u);w=!0);}catch(N){C=!0,m=N}finally{try{if(!w&&d.return!=null&&(k=d.return(),Object(k)!==k))return}finally{if(C)throw m}}return _}}function qx(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function $x(l,u){return Bx(l)||Ux(l,u)||Kx(l,u)||qx()}function Kx(l,u){if(l){if(typeof l=="string")return bf(l,u);var d={}.toString.call(l).slice(8,-1);return d==="Object"&&l.constructor&&(d=l.constructor.name),d==="Map"||d==="Set"?Array.from(l):d==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)?bf(l,u):void 0}}const Gm=Object.entries,Gx=Object.keys,wf=Object.setPrototypeOf,Yx=Object.isFrozen,Ym=Object.getPrototypeOf,Vm=Object.getOwnPropertyDescriptor;let Qn=Object.freeze,jn=Object.seal,co=Object.create,Jm=typeof Reflect<"u"&&Reflect,zd=Jm.apply,ah=Jm.construct;Qn||(Qn=function(u){return u});jn||(jn=function(u){return u});zd||(zd=function(u,d){for(var f=arguments.length,m=new Array(f>2?f-2:0),v=2;v<f;v++)m[v-2]=arguments[v];return u.apply(d,m)});ah||(ah=function(u){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return new u(...f)});const ns=pn(Array.prototype.forEach),Vx=pn(Array.prototype.lastIndexOf),kf=pn(Array.prototype.pop),ec=pn(Array.prototype.push),Sf=pn(Array.prototype.slice),Jx=pn(Array.prototype.splice),Zl=Array.isArray,Fp=Ah(Set),Wp=pn(Set.prototype.add),tc=pn(Set.prototype.has),Xx=pn(Set.prototype.delete),Qx=Ah(Map),_f=pn(Map.prototype.get),Cf=pn(Map.prototype.set),ma=pn(String.prototype.toLowerCase),Hp=pn(String.prototype.toString),Zx=pn(String.prototype.match),nc=pn(String.prototype.replace),Bp=pn(String.prototype.indexOf),eb=pn(String.prototype.trim),tb=pn(Number.prototype.toString),nb=pn(Boolean.prototype.toString),Tf=typeof BigInt>"u"?null:pn(BigInt.prototype.toString),jf=typeof Symbol>"u"?null:pn(Symbol.prototype.toString),Pr=pn(Object.prototype.hasOwnProperty),rc=pn(Object.prototype.toString),rb=RegExp.prototype.test,Kn=function(u,d){return u instanceof RegExp&&(u.lastIndex=0),zd(rb,u,[d])},Ls=Ah(TypeError);function pn(l){return function(u){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return zd(l,u,f)}}function Ah(l){return function(){for(var u=arguments.length,d=new Array(u),f=0;f<u;f++)d[f]=arguments[f];return ah(l,d)}}function Ft(l,u){let d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ma;if(wf&&wf(l,null),!Zl(u))return l;let f=u.length;for(;f--;){let m=u[f];if(typeof m=="string"){const v=d(m);v!==m&&(Yx(u)||(u[f]=v),m=v)}l[m]=!0}return l}function ib(l){for(let u=0;u<l.length;u++)Pr(l,u)||(l[u]=null);return l}function Fd(l){const u=co(null);for(const f of Gm(l)){var d=$x(f,2);const m=d[0],v=d[1];Pr(l,m)&&(Zl(v)?u[m]=ib(v):v&&typeof v=="object"&&v.constructor===Object?u[m]=Fd(v):u[m]=v)}return u}function oc(l){const u=co(null),d=Gx(l);let f=d.length;for(;f--;)u[d[f]]=l[d[f]];return u}function sb(l){switch(typeof l){case"string":return l;case"number":return tb(l);case"boolean":return nb(l);case"bigint":return Tf?Tf(l):"0";case"symbol":return jf?jf(l):"Symbol()";case"undefined":return rc(l);case"function":case"object":{if(l===null)return rc(l);const u=l,d=mi(u,"toString");if(typeof d=="function"){const f=d(u);return typeof f=="string"?f:rc(f)}return rc(l)}default:return rc(l)}}function mi(l,u){for(;l!==null;){const f=Vm(l,u);if(f){if(f.get)return pn(f.get);if(typeof f.value=="function")return pn(f.value)}l=Ym(l)}function d(){return null}return d}function ab(l,u){for(;l!==null;){const d=Vm(l,u);if(d)return d.get?pn(d.get):null;l=Ym(l)}return null}function ob(l){if(!l)return!1;try{return Kn(l,""),!0}catch{return!1}}const Nf=Qn(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Up=Qn(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),qp=Qn(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),lb=Qn(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),$p=Qn(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ub=Qn(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Ef=Qn(["#text"]),Pf=Qn(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Kp=Qn(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Lf=Qn(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),kd=Qn(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),cb=jn(/{{[\w\W]*|^[\w\W]*}}/g),db=jn(/<%[\w\W]*|^[\w\W]*%>/g),pb=jn(/\${[\w\W]*/g),Af=jn(/{{|}}|\${|<%|%>/),hb=jn(/[^\t\n\f\r ]/),Rf=jn(/\u0000/g),fb=jn(/^data-[\-\w.\u00B7-\uFFFF]+$/),mb=jn(/^aria-[\-\w]+$/),If=jn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),gb=jn(/^(?:\w+script|data):/i),yb=jn(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),vb=jn(/^html$/i),xb=jn(/^[a-z][.\w]*(-[.\w]+)+$/i),Gp=jn(/<[/\w!]/g),bb=jn(/<[/\w]/g),wb=jn(/<[/\w]|^-?>|--!?>|<!-$/g),kb=jn(/<\/no(script|embed|frames)/i),Of=jn(/\/>/i),Sb=jn(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),_b=jn(/^[\r\n\t ]+/),yn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Cb=Qn(Ft({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Tb=Qn(Ft({},["textarea","title"])),jb=Qn(Ft({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),Nb=function(){return typeof window>"u"?null:window},Eb=function(u,d){if(typeof u!="object"||typeof u.createPolicy!="function")return null;let f=null;const m="data-tt-policy-suffix";d&&d.hasAttribute(m)&&(f=d.getAttribute(m));const v="dompurify"+(f?"#"+f:"");try{return u.createPolicy(v,{createHTML(k){return k},createScriptURL(k){return k}})}catch{return console.warn("TrustedTypes policy "+v+" could not be created."),null}},Df=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},uo=function(u,d,f,m){return Pr(u,d)&&Zl(u[d])?Ft(m.base?oc(m.base):{},u[d],m.transform):f},Yp=function(u,d,f){const m=Pr(u,d)?u[d]:void 0;return m&&typeof m=="object"?Fd(m):f};function Xm(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Nb();const u=We=>Xm(We);if(u.version="3.5.0",u.removed=[],!l||!l.document||l.document.nodeType!==yn.document||!l.Element)return u.isSupported=!1,u;let d=l.document;const f=d,m=f.currentScript,v=l.HTMLTemplateElement,k=l.Node,_=l.Element,w=l.NodeFilter,C=l.DOMParser,N=l.trustedTypes,D=_.prototype,P=mi(D,"cloneNode"),Y=mi(D,"remove"),U=mi(D,"removeChild"),$=mi(D,"removeAttributeNode"),Q=mi(D,"nextSibling"),O=mi(D,"childNodes"),z=mi(D,"parentNode"),W=mi(D,"shadowRoot"),B=mi(D,"attributes"),q=k&&k.prototype?mi(k.prototype,"nodeType"):null,J=k&&k.prototype?mi(k.prototype,"nodeName"):null,te=k&&k.prototype?mi(k.prototype,"ownerDocument"):null,ve=function(I){return q?q(I):I.nodeType},Ee=function(I){return J?J(I):I.nodeName},Se=ab(D,"namespaceURI"),ie=function(I){return Se?Se(I):I.namespaceURI},De=function(I){return ve(I)===yn.element?B(I):null};if(typeof v=="function"){const We=d.createElement("template");We.content&&We.content.ownerDocument&&(d=We.content.ownerDocument)}let le,be="",A,Z=!1,X=0;const T=function(){if(X>0)throw Ls('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},E=function(I){T(),X++;try{return le.createHTML(I)}finally{X--}},H=function(I){return le&&dr?E(I):I},M=function(I){T(),X++;try{return le.createScriptURL(I)}finally{X--}},ee=function(){return Z||(A=Eb(N,m),Z=!0),A},Ce=d,Ae=Ce.implementation,$e=Ce.createNodeIterator,Ie=Ce.createDocumentFragment,Oe=Ce.getElementsByTagName,qe=f.importNode;let Re=Df();u.isSupported=typeof Gm=="function"&&typeof z=="function"&&Ae&&Ae.createHTMLDocument!==void 0;const et=cb,Ge=db,Wt=pb,Yt=fb,Ut=mb,Tt=gb,tt=yb,nt=xb;let ot=If,ct=null;const Xe=Ft({},[...Nf,...Up,...qp,...$p,...Ef]);let rt=null;const ue=Ft({},[...Pf,...Kp,...Lf,...kd]);let we=null,fe=null,kt=null;const Ke=Object.seal(co(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let dt=!0,Ze=!0,_t=!1,yt=!0,Kt=!1,Nn=!0,Zn=!1,Lr=!1,Ar=null,yi=null,wt=!1,Rr=!1,st=!1,dr=!1,nn=!0,zt=!1;const Vt="user-content-";let er=!0,In=!1,vn=null,Qt=null,pr=!1,un=null;const hr=Ft({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let vi=null;const Yn=Ft({},["audio","video","img","source","image","track"]);let wa=null;const Ir=Ft({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),$r="http://www.w3.org/1998/Math/MathML",Or="http://www.w3.org/2000/svg",Sn="http://www.w3.org/1999/xhtml";let On=Sn,Kr=!1,Os=null;const Dn=Ft({},[$r,Or,Sn],Hp),ka=Qn(Ft({},["mi","mo","mn","ms","mtext"]));let ni=null;const Dr=Qn(Ft({},["annotation-xml"]));let sr=null;const xi=Qn(co(null)),zi=Ft({},["title","style","font","a","script"]);let Sr=null;const bi=["application/xhtml+xml","text/html"],as="text/html";let mt=null,ri=null,Mr=null;const Zt=d.createElement("form"),Ve=function(I){return I instanceof RegExp||I instanceof Function},_r=function(){let I=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!I||typeof I!="object")&&(I={}),I=Fd(I),Sr=bi.indexOf(I.PARSER_MEDIA_TYPE)===-1?as:I.PARSER_MEDIA_TYPE,mt=Sr==="application/xhtml+xml"?Hp:ma,ct=uo(I,"ALLOWED_TAGS",Xe,{transform:mt}),rt=uo(I,"ALLOWED_ATTR",ue,{transform:mt}),Os=uo(I,"ALLOWED_NAMESPACES",Dn,{transform:Hp}),wa=uo(I,"ADD_URI_SAFE_ATTR",Ir,{transform:mt,base:Ir}),vi=uo(I,"ADD_DATA_URI_TAGS",Yn,{transform:mt,base:Yn}),un=uo(I,"FORBID_CONTENTS",hr,{transform:mt}),fe=uo(I,"FORBID_TAGS",co(null),{transform:mt}),kt=uo(I,"FORBID_ATTR",co(null),{transform:mt}),pr=Pr(I,"USE_PROFILES")?I.USE_PROFILES&&typeof I.USE_PROFILES=="object"?Fd(I.USE_PROFILES):I.USE_PROFILES:!1,dt=I.ALLOW_ARIA_ATTR!==!1,Ze=I.ALLOW_DATA_ATTR!==!1,_t=I.ALLOW_UNKNOWN_PROTOCOLS||!1,yt=I.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Kt=I.SAFE_FOR_TEMPLATES||!1,Nn=I.SAFE_FOR_XML!==!1,Zn=I.WHOLE_DOCUMENT||!1,Rr=I.RETURN_DOM||!1,st=I.RETURN_DOM_FRAGMENT||!1,dr=I.RETURN_TRUSTED_TYPE||!1,wt=I.FORCE_BODY||!1,nn=I.SANITIZE_DOM!==!1,zt=I.SANITIZE_NAMED_PROPS||!1,er=I.KEEP_CONTENT!==!1,In=I.IN_PLACE||!1,ot=ob(I.ALLOWED_URI_REGEXP)?I.ALLOWED_URI_REGEXP:If,On=typeof I.NAMESPACE=="string"?I.NAMESPACE:Sn,ni=Yp(I,"MATHML_TEXT_INTEGRATION_POINTS",ka),sr=Yp(I,"HTML_INTEGRATION_POINTS",Dr);const se=Yp(I,"CUSTOM_ELEMENT_HANDLING",xi);if(we=co(null),Pr(se,"tagNameCheck")&&Ve(se.tagNameCheck)&&(we.tagNameCheck=se.tagNameCheck),Pr(se,"attributeNameCheck")&&Ve(se.attributeNameCheck)&&(we.attributeNameCheck=se.attributeNameCheck),Pr(se,"allowCustomizedBuiltInElements")&&typeof se.allowCustomizedBuiltInElements=="boolean"&&(we.allowCustomizedBuiltInElements=se.allowCustomizedBuiltInElements),jn(we),Kt&&(Ze=!1),st&&(Rr=!0),pr&&((Pr(I,"ALLOWED_TAGS")||Pr(I,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),ct=Ft({},Ef),rt=co(null),pr.html===!0&&(Ft(ct,Nf),Ft(rt,Pf)),pr.svg===!0&&(Ft(ct,Up),Ft(rt,Kp),Ft(rt,kd)),pr.svgFilters===!0&&(Ft(ct,qp),Ft(rt,Kp),Ft(rt,kd)),pr.mathMl===!0&&(Ft(ct,$p),Ft(rt,Lf),Ft(rt,kd))),Ke.tagCheck=null,Ke.attributeCheck=null,Pr(I,"ADD_TAGS")&&(typeof I.ADD_TAGS=="function"?Ke.tagCheck=I.ADD_TAGS:Zl(I.ADD_TAGS)&&(ct===Xe&&(ct=oc(ct)),Ft(ct,I.ADD_TAGS,mt))),Pr(I,"ADD_ATTR")&&(typeof I.ADD_ATTR=="function"?Ke.attributeCheck=I.ADD_ATTR:Zl(I.ADD_ATTR)&&(rt===ue&&(rt=oc(rt)),Ft(rt,I.ADD_ATTR,mt))),Pr(I,"ADD_FORBID_CONTENTS")&&Zl(I.ADD_FORBID_CONTENTS)&&(un===hr&&(un=oc(un)),Ft(un,I.ADD_FORBID_CONTENTS,mt)),er&&(ct["#text"]=!0),Zn&&Ft(ct,["html","head","body"]),ct.table&&(ct.tbody=!0,delete fe.tbody),I.TRUSTED_TYPES_POLICY){if(typeof I.TRUSTED_TYPES_POLICY.createHTML!="function")throw Ls('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof I.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Ls('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const pe=le;le=I.TRUSTED_TYPES_POLICY;try{be=E("")}catch(ke){throw le=pe,ke}}else I.TRUSTED_TYPES_POLICY===null?(le=void 0,be=""):(le===void 0&&(le=ee()),le&&typeof be=="string"&&(be=E("")));ri=Qn(I)},Fi=Ft({},[...Up,...qp,...lb]),Mn=Ft({},[...$p,...ub]),L=function(I,se,pe){return se===Sn?I==="svg":se===$r?I==="svg"&&(pe==="annotation-xml"||ni[pe]):!!Fi[I]},K=function(I,se,pe){return se===Sn?I==="math":se===Or?I==="math"&&sr[pe]:!!Mn[I]},xe=function(I,se,pe){return se===Or&&!sr[pe]||se===$r&&!ni[pe]?!1:!Mn[I]&&(zi[I]||!Fi[I])},je=function(I){const se=ie(I),pe=ma(Ee(I)),ke=z(I);let Fe=On,it="template";return ke&&ve(ke)===yn.element&&(Fe=ie(ke),it=ma(Ee(ke))),Os[se]?se===Or?L(pe,Fe,it):se===$r?K(pe,Fe,it):se===Sn?xe(pe,Fe,it):Sr==="application/xhtml+xml":!1},de=function(I){ec(u.removed,{element:I}),Ds(I);try{z(I).removeChild(I)}catch{if(Y(I),!z(I))throw Ls("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Ue=function(I,se,pe){try{$(I,se)}catch{try{I.removeAttribute(pe)}catch{}}},Nt=function(I){Sa(I);const se=O(I);se&&ns(Sf(se),pe=>{try{U(I,pe)}catch{}}),ve(I)===yn.element&&hn(I,!1)},qt=function(I,se,pe){if(!pe)try{pe=se.getAttributeNode(I)}catch{pe=null}if(ec(u.removed,{attribute:pe||null,from:se}),pe)Ue(se,pe,I);else try{se.removeAttribute(I)}catch{}if(I==="is")if(Rr||st)try{de(se)}catch{}else try{se.setAttribute(I,"")}catch{}},hn=function(I,se){const pe=B(I);if(pe)for(let ke=pe.length-1;ke>=0;--ke){const Fe=pe[ke],it=Fe&&Fe.name;typeof it=="string"&&!(se&&rt[mt(it)])&&Ue(I,Fe,it)}},zr=function(I,se){let pe=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const ke=[I];for(;ke.length>0;){const Fe=ke.pop();if(se(Fe)===!1)continue;if(pe&&ve(Fe)===yn.element){const ut=W(Fe);Vn(ut)&&ke.push(ut)}const it=O(Fe);if(it)for(let ut=it.length-1;ut>=0;--ut)ke.push(it[ut])}},Sa=function(I){zr(I,se=>{ve(se)===yn.element&&hn(se,!0)})},gt=function(I){const se=[];return zr(I,pe=>{se.push(pe)},!0),se},go=function(I,se){const pe=Fp();ns(gt(I),ke=>{ve(ke)===yn.element&&Wp(pe,ke)}),ns(se,ke=>{ve(ke)===yn.element&&!tc(pe,ke)&&hn(ke,!0)})},_a=function(I,se){let pe=!1;return ns(u.removed,ke=>{ke.element&&(pe=pe||ke.element===I,Sa(ke.element))}),go(I,se),pe},wi=function(I,se){Nt(I),_a(I,se)},tr=8,ul=function(I,se){const pe=vn;let ke=null;const Fe=()=>(ke||(ke=Fp(),ns(se,it=>{Wp(ke,it)})),ke);for(let it=0;;it++){const ut=gt(I),jt=[I];let oi=!1;if(ns(ut,Cr=>{ve(Cr)===yn.documentFragment?ec(jt,Cr):!oi&&!tc(pe,Cr)&&(oi=tc(Fe(),Cr))}),!oi)return;if(it>=tr)throw Ls("the tree kept changing during in-place sanitization; refusing to return it");ns(jt,(Cr,Tr)=>{Ca(Cr,Tr>0,I,Fe())})}},Ca=function(I,se,pe,ke){const Fe=os(I);let it;for(;it=Fe.nextNode();)!tc(ke,it)||tc(vn,it)||(se&&Fr(Re.uponSanitizeShadowNode,it,null),Bs(it,pe))},At=function(I){if(!vn)return;Wp(vn,I);const se=_f(Qt,I);if(se!==void 0){if(se>=tr)throw Ls("the tree kept changing during in-place sanitization; refusing to return it");Cf(Qt,I,se+1)}},Ds=function(I){vn&&(Xx(vn,I),_f(Qt,I)===void 0&&Cf(Qt,I,0))},Ta=function(I,se){return Nn?I==="patchsrc"?!0:I==="for"&&se!=="label"&&se!=="output":!1},Ms=function(I){Nn&&zr(I,se=>{const pe=ve(se);if(pe===yn.processingInstruction||pe===yn.comment&&Kn(bb,se.data)){try{Y(se)}catch{}return!1}if(pe===yn.element){const ke=se,Fe=mt(Ee(se));try{ke.hasAttribute&&ke.hasAttribute("patchsrc")&&ke.removeAttribute("patchsrc"),ke.hasAttribute&&ke.hasAttribute("for")&&Ta("for",Fe)&&ke.removeAttribute("for")}catch{}}return!0})},ja=function(I){let se=null,pe=null;if(wt)I="<remove></remove>"+I;else{const it=Zx(I,_b);pe=it&&it[0]}Sr==="application/xhtml+xml"&&On===Sn&&(I='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+I+"</body></html>");const ke=le?E(I):I;if(On===Sn)try{se=new C().parseFromString(ke,Sr)}catch{}if(!se||!se.documentElement){se=Ae.createDocument(On,"template",null);try{se.documentElement.innerHTML=Kr?be:ke}catch{}}const Fe=se.body||se.documentElement;return I&&pe&&Fe.insertBefore(d.createTextNode(pe),Fe.childNodes[0]||null),On===Sn?Oe.call(se,Zn?"html":"body")[0]:Zn?se.documentElement:Fe},os=function(I){let se=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const pe=te?te(I):I.ownerDocument;return $e.call(pe||I,I,(se?0:w.SHOW_ELEMENT)|w.SHOW_COMMENT|w.SHOW_TEXT|w.SHOW_PROCESSING_INSTRUCTION|w.SHOW_CDATA_SECTION,null)},ls=function(I){return I=nc(I,et," "),I=nc(I,Ge," "),I=nc(I,Wt," "),I},us=function(I){var se;En(I);const pe=(se=I.querySelectorAll)===null||se===void 0?void 0:se.call(I,"template");pe&&ns(pe,ke=>{Vn(ke.content)&&us(ke.content)})},Na="table,tbody,thead,tfoot,tr,colgroup",ki=Ft({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),ii=function(I){var se;if(Sr==="application/xhtml+xml")return;const pe=(se=I.querySelectorAll)===null||se===void 0?void 0:se.call(I,Na);!pe||pe.length===0||ns(pe,ke=>{ns(Sf(O(ke)),Fe=>{const it=ve(Fe);if(!(it===yn.text?Kn(hb,Fe.data):it===yn.element&&!ki[ma(Ee(Fe))]))return;let ut=ke;for(;ut&&ma(Ee(ut))!=="table";)ut=ut===I?null:z(ut);const jt=ut&&ut!==I?z(ut):null;if(jt)try{jt.insertBefore(Fe,ut)}catch{}})})},En=function(I){ii(I),I.normalize();const se=os(I,!0);let pe=null,ke=se.nextNode();for(;ke;){let Fe=ke.data;if(Kn(Rf,Fe)&&(Fe=nc(Fe,Rf,""),ke.data=Fe),Kn(Af,Fe)&&(Fe=ls(Fe),ke.data=Fe),Fe&&ve(ke)===yn.text){if(pe){const it=pe.data,ut=it[it.length-1]+Fe[0];Kn(Af,ut)&&(pe.data=ls(it+Fe[0]))}pe=ke}ke=se.nextNode()}},Si=function(I){const se=J?J(I):null;return typeof se!="string"||mt(se)!=="form"?!1:typeof I.nodeName!="string"||typeof I.textContent!="string"||typeof I.removeChild!="function"||I.attributes!==B(I)||typeof I.removeAttribute!="function"||typeof I.removeAttributeNode!="function"||typeof I.getAttributeNode!="function"||typeof I.setAttribute!="function"||typeof I.namespaceURI!="string"||typeof I.insertBefore!="function"||typeof I.hasChildNodes!="function"||I.nodeType!==q(I)||I.childNodes!==O(I)},cs=function(I){if(!q||typeof I!="object"||I===null)return null;try{const se=q(I);return typeof se=="number"?se:null}catch{return null}},Vn=function(I){return cs(I)===yn.documentFragment},si=function(I){return cs(I)!==null};function Fr(We,I,se){We.length!==0&&ns(We,pe=>{pe.call(u,I,se,ri)})}const zs=function(I,se){const pe=!!jb[se],ke=!!Cb[se];return!pe&&!ke&&!Tb[se]||ie(I)!==Sn?!1:pe?I.hasChildNodes():si(I.firstElementChild)?!0:ke&&typeof I.textContent=="string"&&Kn(Gp,I.textContent)},eu=function(I,se,pe){return!!(Nn&&pe===yn.element&&I.hasChildNodes()&&!si(I.firstElementChild)&&Kn(Gp,I.textContent)&&Kn(Gp,I.innerHTML)||Nn&&pe===yn.element&&zs(I,se)||pe===yn.processingInstruction||Nn&&pe===yn.comment&&Kn(wb,I.data))},Fs=function(I,se){if(I instanceof RegExp)return Kn(I,se);if(I instanceof Function){for(var pe=arguments.length,ke=new Array(pe>2?pe-2:0),Fe=2;Fe<pe;Fe++)ke[Fe-2]=arguments[Fe];return!!I(se,...ke)}return!1},ds=function(I,se,pe){if(!fe[se]&&_i(se)&&Fs(we.tagNameCheck,se))return!1;if(er&&!un[se]&&!un[ma(se)]){const ke=z(I),Fe=O(I);if(Fe&&ke){const it=Fe.length;for(let ut=it-1;ut>=0;--ut){const jt=I===pe?P(Fe[ut],!0):Fe[ut];ke.insertBefore(jt,Q(I))}}}return de(I),!0},Ea=function(I,se,pe,ke){return I.length===0?se:se===pe||se===ke?oc(se):se},Ws=function(I,se){return I===se||z(I)!==null?!1:(In&&Sa(I),Ds(I),!0)},ps=function(I,se){if(At(I),Fr(Re.beforeSanitizeElements,I,null),Ws(I,se))return!0;if(Si(I))return de(I),!0;const pe=mt(Ee(I)),ke=ve(I);if(ct=Ea(Re.uponSanitizeElement,ct,Xe,Ar),Fr(Re.uponSanitizeElement,I,{tagName:pe,allowedTags:ct}),Ws(I,se))return!0;if(eu(I,pe,ke))return de(I),!0;if((fe[pe]||!(Ke.tagCheck instanceof Function&&Ke.tagCheck(pe))&&!ct[pe])&&ds(I,pe,se))return!0;if(ke===yn.element&&!je(I)||(pe==="noscript"||pe==="noembed"||pe==="noframes")&&Kn(kb,I.innerHTML))return de(I),!0;if(Kt&&ke===yn.text){const Fe=I.textContent,it=ls(Fe);Fe!==it&&(ec(u.removed,{element:I.cloneNode()}),I.textContent=it)}return Fr(Re.afterSanitizeElements,I,null),Ws(I,se)},Wi=function(I,se,pe){if(kt[se]||Ta(se,I)||nn&&(se==="id"||se==="name")&&(pe in d||pe in Zt))return!1;const ke=rt[se]||Ke.attributeCheck instanceof Function&&Ke.attributeCheck(se,I);if(Ze&&Kn(Yt,se)||dt&&Kn(Ut,se))return!0;if(!ke)return _i(I)&&Fs(we.tagNameCheck,I)&&Fs(we.attributeNameCheck,se,I)||se==="is"&&we.allowCustomizedBuiltInElements&&Fs(we.tagNameCheck,pe);if(wa[se])return!0;const Fe=nc(pe,tt,"");return Kn(ot,Fe)||(se==="src"||se==="xlink:href"||se==="href")&&I!=="script"&&Bp(pe,"data:")===0&&vi[I]||_t&&!Kn(Tt,Fe)?!0:!pe},ai=Ft({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),_i=function(I){return!ai[ma(I)]&&Kn(nt,I)},yo=function(I,se,pe,ke){if(le&&typeof N=="object"&&typeof N.getAttributeType=="function"&&!pe)switch(N.getAttributeType(I,se)){case"TrustedHTML":return E(ke);case"TrustedScriptURL":return M(ke)}return ke},cl=function(I,se,pe,ke){try{return pe?I.setAttributeNS(pe,se,ke):I.setAttribute(se,ke),Si(I)?(de(I),!1):!0}catch{return qt(se,I),!1}},Hs=function(I,se){return Nn&&Kn(Sb,se)?!0:ma(I)==="attributename"&&Bp(se,"href")!==-1},Hi=function(I,se){if(Fr(Re.beforeSanitizeAttributes,I,null),Ws(I,se))return;const pe=De(I);if(!pe||Si(I))return;rt=Ea(Re.uponSanitizeAttribute,rt,ue,yi);const ke={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:rt,forceKeepAttr:void 0};let Fe=pe.length;const it=mt(Ee(I));for(;Fe--;){const ut=pe[Fe];if(!ut)continue;const jt=ut.name,oi=ut.namespaceURI,Cr=ut.value,Tr=mt(jt),Wr=Cr;let Jt=jt==="value"?Wr:eb(Wr),Bi=!1;if(ke.attrName=Tr,ke.attrValue=Jt,ke.keepAttr=!0,ke.forceKeepAttr=void 0,Fr(Re.uponSanitizeAttribute,I,ke),Jt=ke.attrValue,zt&&(Tr==="id"||Tr==="name")&&Bp(Jt,Vt)!==0&&(qt(jt,I,ut),Jt=Vt+Jt,Bi=!0),Hs(jt,Jt)){qt(jt,I,ut);continue}if(!ke.forceKeepAttr){if(!ke.keepAttr){qt(jt,I,ut);continue}if(!yt&&Kn(Of,Jt)){qt(jt,I,ut);continue}if(Kt&&(Jt=ls(Jt)),!Wi(it,Tr,Jt)){qt(jt,I,ut);continue}Jt=yo(it,Tr,oi,Jt),Jt!==Wr&&cl(I,jt,oi,Jt)&&Bi&&kf(u.removed)}}Fr(Re.afterSanitizeAttributes,I,null),Ws(I,se)},Bs=function(I,se){ps(I,se),Hi(I,se),Vn(I.content)&&Us(I.content)},Us=function(I){let se=null;const pe=os(I);for(Fr(Re.beforeSanitizeShadowDOM,I,null);se=pe.nextNode();)if(Fr(Re.uponSanitizeShadowNode,se,null),Bs(se,I),ve(se)===yn.element){const ke=W(se);Vn(ke)&&(xn(ke),Us(ke))}Kt&&En(I),Fr(Re.afterSanitizeShadowDOM,I,null)},xn=function(I){const se=[{node:I,shadow:null}];for(;se.length>0;){const pe=se.pop();if(pe.shadow){Us(pe.shadow);continue}const ke=pe.node,Fe=ve(ke)===yn.element,it=O(ke);if(it)for(let ut=it.length-1;ut>=0;--ut)se.push({node:it[ut],shadow:null});if(Fe){const ut=J?J(ke):null;if(typeof ut=="string"&&mt(ut)==="template"){const jt=ke.content;Vn(jt)&&se.push({node:jt,shadow:null})}}if(Fe){const ut=W(ke);Vn(ut)&&se.push({node:null,shadow:ut},{node:ut,shadow:null})}}},vo=function(I){let se=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},pe=null,ke=null,Fe=null,it=null;if(Kr=!I,Kr&&(I="<!-->"),typeof I!="string"&&!si(I)&&(I=sb(I),typeof I!="string"))throw Ls("dirty is not a string, aborting");if(!u.isSupported)return I;Lr?(ct=Ar,rt=yi):_r(se),Mr=ri,u.removed=[];const ut=In&&typeof I!="string"&&si(I);let jt=[];const oi=vn,Cr=Qt;if(ut){Ms(I),jt=gt(I);const Jt=Ee(I);if(typeof Jt=="string"){const Bi=mt(Jt);if(!ct[Bi]||fe[Bi])throw wi(I,jt),Ls("root node is forbidden and cannot be sanitized in-place")}if(Si(I))throw wi(I,jt),Ls("root node is clobbered and cannot be sanitized in-place");vn=Fp(),Qt=Qx()}else if(si(I))pe=ja("<!---->"),ke=pe.ownerDocument.importNode(I,!0),ke.nodeType===yn.element&&ke.nodeName==="BODY"||ke.nodeName==="HTML"?pe=ke:pe.appendChild(ke),xn(pe);else{if(!Rr&&!Kt&&!Zn&&I.indexOf("<")===-1)return H(I);if(pe=ja(I),!pe)return Rr?null:dr?be:""}pe&&wt&&de(pe.firstChild);const Tr=ut?I:pe;try{ut&&xn(I);const Jt=os(Tr);for(;Fe=Jt.nextNode();)Bs(Fe,Tr);ut&&ul(I,jt)}catch(Jt){throw ut&&wi(I,jt),Jt}finally{vn=oi,Qt=Cr}if(ut){if(_a(I,jt))throw Ls("a node selected for removal could not be safely returned; refusing to sanitize in place");return Kt&&us(I),I}if(Rr){if(Kt&&us(pe),st)for(it=Ie.call(pe.ownerDocument);pe.firstChild;)it.appendChild(pe.firstChild);else it=pe;return(rt.shadowroot||rt.shadowrootmode)&&(it=qe.call(f,it,!0)),it}Kt&&En(pe);let Wr=Zn?pe.outerHTML:pe.innerHTML;return Zn&&ct["!doctype"]&&pe.ownerDocument&&pe.ownerDocument.doctype&&pe.ownerDocument.doctype.name&&Kn(vb,pe.ownerDocument.doctype.name)&&(Wr="<!DOCTYPE "+pe.ownerDocument.doctype.name+`>
`+Wr),H(Wr)};return u.sanitize=function(We){let I=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const se=Mr,pe=ct,ke=rt,Fe=u.removed;Mr=null;try{return vo(We,I)}finally{Mr=se,se&&(Lr||_r(se),ct=pe,rt=ke,u.removed=Fe)}},u.setConfig=function(){let We=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};_r(We),Lr=!0,Ar=ct,yi=rt},u.clearConfig=function(){ri=null,Lr=!1,Ar=null,yi=null,le=A,be=""},u.isValidAttribute=function(We,I,se){ri||_r({});const pe=mt(We),ke=mt(I);return typeof se=="string"&&(Hs(I,se)||!yt&&Kn(Of,se))?!1:Wi(pe,ke,se)},u.addHook=function(We,I){typeof I=="function"&&Pr(Re,We)&&ec(Re[We],I)},u.removeHook=function(We,I){if(Pr(Re,We)){if(I!==void 0){const se=Vx(Re[We],I);return se===-1?void 0:Jx(Re[We],se,1)[0]}return kf(Re[We])}},u.removeHooks=function(We){Pr(Re,We)&&(Re[We]=[])},u.removeAllHooks=function(){Re=Df()},u}var Pb=Xm();function Lb(l,u=null){const d=String(l||""),f=d.split(`
`),m=f.findIndex(w=>/^##\s+(?:Practice|Solve)(?:\s*[:—-].*)?\s*$/i.test(w)),v=m===-1?-1:f.findIndex((w,C)=>C>m&&/^##\s+(?:Reflect(?:ion)?|Learn|Stop and think|Optional reading)(?:\b|\s*[:—-])/i.test(w)),k=m>=0?f.slice(m,v<0?f.length:v).join(`
`):`# Solve

${(u==null?void 0:u.challenge)||"Try the lesson task before looking at the guide."}`,_=m>=0?[...f.slice(0,m),...v<0?[]:f.slice(v)].join(`
`).trim():d;return{solve:k,learn:_}}function Qm(l){const u=String(l||"").split(`
`),d=[];let f=null;u.forEach((k,_)=>{const w=k.trim(),C=/^(`{3,}|~{3,})/.exec(w);if(C){const Y=C[1];f?f.char===Y[0]&&Y.length>=f.length&&(f=null):f={char:Y[0],length:Y.length};return}if(f)return;const N=/^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(k);if(!N)return;const D=N[2],P=/\bStep\s+\d+(?=\s*(?:[:.·–—-]|$))/i.test(D);d.push({index:_,level:N[1].length,numbered:P})});const m=d.filter(k=>k.numbered),v=(m.length?m:d.filter(k=>k.level===2)).map(k=>k.index);return v.length?{intro:u.slice(0,v[0]).join(`
`).trim(),steps:v.map((k,_)=>u.slice(k,v[_+1]??u.length).join(`
`).trim())}:{intro:u.join(`
`),steps:[]}}const Ab=Object.assign({"../content/capstone-discovery.md":Rv,"../content/capstone-feedback.md":Iv,"../content/capstone-interviews.md":Ov,"../content/capstone-prototype.md":Dv,"../content/csharp-conditionals.md":Mv,"../content/csharp-variables.md":zv,"../content/python-decisions.md":Fv,"../content/python-formatting.md":Wv,"../content/python-lists.md":Hv,"../content/python-loops.md":Bv,"../content/python-strings.md":Uv,"../content/python-variables.md":qv,"../content/react-components.md":$v,"../content/react-state.md":Kv,"../content/tsi-equations.md":Gv,"../content/tsi-percents.md":Yv,"../content/tsi-ratios.md":Vv,"../content/tsi-slope.md":Jv,"../content/uil-arrays.md":Xv,"../content/uil-loops.md":Qv,"../content/uil-methods.md":Zv,"../content/uil-strings.md":ex,"../content/unity-colliders.md":tx,"../content/unity-player-controller.md":nx,"../content/unity-score.md":rx,"../content/web-events.md":ix,"../content/web-layout.md":sx}),Rb="# Add a Markdown lesson\n\nSave a new `.md` file inside `src/content/`.\n",Ib=l=>Ab[`../content/${l}.md`]||Rb,sl=l=>Pb.sanitize(Xt.parse(l,{breaks:!1,gfm:!0}));function Ob(l,u=""){if(!(l!=null&&l.isPublished))return"";let d="";const f=Array.isArray(l.cases)?l.cases:[];f.length&&!/##\s+(?:Published )?Examples\b/i.test(u)&&(d+=`

### Published examples
`,f.forEach((v,k)=>{d+=`
**Example `+(k+1)+`**

`,v.call&&(d+="Input: `"+v.call+`\`

`),d+=l.mode==="function"?`Expected return:
`:`Expected output:
`,d+="\n```text\n"+String(v.expected??"")+"\n```\n"}));const m=Array.isArray(l.hints)?l.hints:[];return m.length&&!/<details(?:\s|>)/i.test(u)&&(d+=`

### Need a hint?
`,m.forEach((v,k)=>{d+=`
<details>
<summary>Hint `+(k+1)+`</summary>

`+String(v).replaceAll("<","&lt;")+`

</details>
`})),d}function Mf(l,u){if(!u)return l;const d="https://github.com/mswhitby/computer-science-1/blob/main/units/",f=u.startsWith("/playground/data/")?new URL(u,"https://www.mswhitby.com"):new URL(u,d);return String(l).replace(/\]\(([^)]+)\)/g,(m,v)=>{if(/^(?:https?:|mailto:|#|data:)/i.test(v))return m;const[k,..._]=v.split(" ");try{const w=new URL(k,f);return w.origin!==f.origin?m:"]("+w.href+(_.length?" "+_.join(" "):"")+")"}catch{return m}})}const Rh={markdown:l=>`designlab:md:${l}`,code:l=>`designlab:code:${l}`};function Wd(l){try{return localStorage.getItem(l)}catch{return null}}function ya(l,u){try{localStorage.setItem(l,u)}catch{}}function Db(l){try{localStorage.removeItem(l)}catch{}}function zf({lessonId:l,task:u,isTsi:d=!1,tsiAnswer:f=null}){var B;const m=(u==null?void 0:u.markdownSource)||Ib(l),v=Rh.markdown(l),[k,_]=ge.useState(m),[w,C]=ge.useState(d?"learn":"solve"),[N,D]=ge.useState(0),[P,Y]=ge.useState(!1);ge.useEffect(()=>{_(Wd(v)??m),C(d?"learn":"solve"),D(0),Y(!1)},[v,m,d]);const U=ge.useMemo(()=>{const q=Lb(k,u),J=q.solve+Ob(u,q.solve);return{solve:Mf(J,(u==null?void 0:u.markdownUrl)||(u==null?void 0:u.markdown)),learn:Mf(q.learn,(u==null?void 0:u.markdownUrl)||(u==null?void 0:u.markdown))}},[k,u]),$=ge.useMemo(()=>Qm(U.learn),[U.learn]),Q=!d&&w==="learn"&&$.steps.length>0,O=Math.min(N,Math.max(0,$.steps.length-1)),z=d?U.learn:w==="solve"?U.solve:Q?$.intro+`

`+$.steps[O]:U.learn,W=ge.useMemo(()=>sl(z),[z]);return c.jsxs("section",{className:"instructions-pane",children:[c.jsxs("div",{className:"pane-header",children:[d?c.jsx("strong",{className:"tsi-learn-title",children:"Learn"}):c.jsxs("div",{className:"tabs compact",role:"tablist","aria-label":"Lesson views",children:[c.jsx("button",{role:"tab","aria-selected":w==="solve",className:w==="solve"?"active":"",onClick:()=>{C("solve"),D(0)},children:"Solve"}),c.jsx("button",{role:"tab","aria-selected":w==="learn",className:w==="learn"?"active":"",onClick:()=>{C("learn"),D(0)},children:"Learn"})]}),c.jsx("button",{type:"button",className:ga("icon-button",P&&"active"),title:"Edit lesson text","aria-label":"Edit lesson text",onClick:()=>Y(!P),children:c.jsx(av,{size:16})})]}),P?c.jsxs("div",{className:"markdown-source",children:[c.jsx("p",{className:"hint",children:"Try editing these instructions. Changes here are just for your preview."}),c.jsx("textarea",{"aria-label":"Markdown source",value:k,onChange:q=>{_(q.target.value),D(0),ya(v,q.target.value)}}),c.jsx("button",{type:"button",className:"btn",onClick:()=>{Db(v),_(m),D(0)},children:"Reset lesson text"})]}):c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"markdown-preview",role:"tabpanel",children:[c.jsx("div",{dangerouslySetInnerHTML:{__html:W}}),c.jsx(Om,{task:u,showLinks:w==="learn"}),d&&f&&c.jsxs("section",{className:"tsi-worked-solution",role:"status",children:[c.jsx("h3",{children:f.correct?"Why that works":"Review the solution"}),c.jsx("p",{children:(B=kh[l])==null?void 0:B.explanation})]})]}),Q&&c.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[O>0&&c.jsxs("button",{type:"button",className:"step-link previous",onClick:()=>D(q=>Math.max(0,q-1)),children:[c.jsx(Ud,{size:16,"aria-hidden":"true"})," Previous"]}),c.jsxs("span",{children:["Step ",O+1," of ",$.steps.length]}),O<$.steps.length-1&&c.jsxs("button",{type:"button",className:"step-link next",onClick:()=>D(q=>Math.min($.steps.length-1,q+1)),children:["Next ",c.jsx(ti,{size:16,"aria-hidden":"true"})]})]})]})]})}var Ed={exports:{}},Mb=Ed.exports,Ff;function ss(){return Ff||(Ff=1,(function(l,u){(function(d,f){l.exports=f()})(Mb,(function(){var d=navigator.userAgent,f=navigator.platform,m=/gecko\/\d/i.test(d),v=/MSIE \d/.test(d),k=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(d),_=/Edge\/(\d+)/.exec(d),w=v||k||_,C=w&&(v?document.documentMode||6:+(_||k)[1]),N=!_&&/WebKit\//.test(d),D=N&&/Qt\/\d+\.\d+/.test(d),P=!_&&/Chrome\/(\d+)/.exec(d),Y=P&&+P[1],U=/Opera\//.test(d),$=/Apple Computer/.test(navigator.vendor),Q=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(d),O=/PhantomJS/.test(d),z=$&&(/Mobile\/\w+/.test(d)||navigator.maxTouchPoints>2),W=/Android/.test(d),B=z||W||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(d),q=z||/Mac/.test(f),J=/\bCrOS\b/.test(d),te=/win/i.test(f),ve=U&&d.match(/Version\/(\d*\.\d*)/);ve&&(ve=Number(ve[1])),ve&&ve>=15&&(U=!1,N=!0);var Ee=q&&(D||U&&(ve==null||ve<12.11)),Se=m||w&&C>=9;function ie(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var De=function(e,n){var s=e.className,i=ie(n).exec(s);if(i){var a=s.slice(i.index+i[0].length);e.className=s.slice(0,i.index)+(a?i[1]+a:"")}};function le(e){for(var n=e.childNodes.length;n>0;--n)e.removeChild(e.firstChild);return e}function be(e,n){return le(e).appendChild(n)}function A(e,n,s,i){var a=document.createElement(e);if(s&&(a.className=s),i&&(a.style.cssText=i),typeof n=="string")a.appendChild(document.createTextNode(n));else if(n)for(var h=0;h<n.length;++h)a.appendChild(n[h]);return a}function Z(e,n,s,i){var a=A(e,n,s,i);return a.setAttribute("role","presentation"),a}var X;document.createRange?X=function(e,n,s,i){var a=document.createRange();return a.setEnd(i||e,s),a.setStart(e,n),a}:X=function(e,n,s){var i=document.body.createTextRange();try{i.moveToElementText(e.parentNode)}catch{return i}return i.collapse(!0),i.moveEnd("character",s),i.moveStart("character",n),i};function T(e,n){if(n.nodeType==3&&(n=n.parentNode),e.contains)return e.contains(n);do if(n.nodeType==11&&(n=n.host),n==e)return!0;while(n=n.parentNode)}function E(e){var n=e.ownerDocument||e,s;try{s=e.activeElement}catch{s=n.body||null}for(;s&&s.shadowRoot&&s.shadowRoot.activeElement;)s=s.shadowRoot.activeElement;return s}function H(e,n){var s=e.className;ie(n).test(s)||(e.className+=(s?" ":"")+n)}function M(e,n){for(var s=e.split(" "),i=0;i<s.length;i++)s[i]&&!ie(s[i]).test(n)&&(n+=" "+s[i]);return n}var ee=function(e){e.select()};z?ee=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:w&&(ee=function(e){try{e.select()}catch{}});function Ce(e){return e.display.wrapper.ownerDocument}function Ae(e){return $e(e.display.wrapper)}function $e(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function Ie(e){return Ce(e).defaultView}function Oe(e){var n=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,n)}}function qe(e,n,s){n||(n={});for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(s!==!1||!Object.prototype.hasOwnProperty.call(n,i))&&(n[i]=e[i]);return n}function Re(e,n,s,i,a){n==null&&(n=e.search(/[^\s\u00a0]/),n==-1&&(n=e.length));for(var h=i||0,y=a||0;;){var b=e.indexOf("	",h);if(b<0||b>=n)return y+(n-h);y+=b-h,y+=s-y%s,h=b+1}}var et=function(){this.id=null,this.f=null,this.time=0,this.handler=Oe(this.onTimeout,this)};et.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},et.prototype.set=function(e,n){this.f=n;var s=+new Date+e;(!this.id||s<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=s)};function Ge(e,n){for(var s=0;s<e.length;++s)if(e[s]==n)return s;return-1}var Wt=50,Yt={toString:function(){return"CodeMirror.Pass"}},Ut={scroll:!1},Tt={origin:"*mouse"},tt={origin:"+move"};function nt(e,n,s){for(var i=0,a=0;;){var h=e.indexOf("	",i);h==-1&&(h=e.length);var y=h-i;if(h==e.length||a+y>=n)return i+Math.min(y,n-a);if(a+=h-i,a+=s-a%s,i=h+1,a>=n)return i}}var ot=[""];function ct(e){for(;ot.length<=e;)ot.push(Xe(ot)+" ");return ot[e]}function Xe(e){return e[e.length-1]}function rt(e,n){for(var s=[],i=0;i<e.length;i++)s[i]=n(e[i],i);return s}function ue(e,n,s){for(var i=0,a=s(n);i<e.length&&s(e[i])<=a;)i++;e.splice(i,0,n)}function we(){}function fe(e,n){var s;return Object.create?s=Object.create(e):(we.prototype=e,s=new we),n&&qe(n,s),s}var kt=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function Ke(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||kt.test(e))}function dt(e,n){return n?n.source.indexOf("\\w")>-1&&Ke(e)?!0:n.test(e):Ke(e)}function Ze(e){for(var n in e)if(e.hasOwnProperty(n)&&e[n])return!1;return!0}var _t=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function yt(e){return e.charCodeAt(0)>=768&&_t.test(e)}function Kt(e,n,s){for(;(s<0?n>0:n<e.length)&&yt(e.charAt(n));)n+=s;return n}function Nn(e,n,s){for(var i=n>s?-1:1;;){if(n==s)return n;var a=(n+s)/2,h=i<0?Math.ceil(a):Math.floor(a);if(h==n)return e(h)?n:s;e(h)?s=h:n=h+i}}function Zn(e,n,s,i){if(!e)return i(n,s,"ltr",0);for(var a=!1,h=0;h<e.length;++h){var y=e[h];(y.from<s&&y.to>n||n==s&&y.to==n)&&(i(Math.max(y.from,n),Math.min(y.to,s),y.level==1?"rtl":"ltr",h),a=!0)}a||i(n,s,"ltr")}var Lr=null;function Ar(e,n,s){var i;Lr=null;for(var a=0;a<e.length;++a){var h=e[a];if(h.from<n&&h.to>n)return a;h.to==n&&(h.from!=h.to&&s=="before"?i=a:Lr=a),h.from==n&&(h.from!=h.to&&s!="before"?i=a:Lr=a)}return i??Lr}var yi=(function(){var e="bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN",n="nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111";function s(j){return j<=247?e.charAt(j):1424<=j&&j<=1524?"R":1536<=j&&j<=1785?n.charAt(j-1536):1774<=j&&j<=2220?"r":8192<=j&&j<=8203?"w":j==8204?"b":"L"}var i=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,a=/[stwN]/,h=/[LRr]/,y=/[Lb1n]/,b=/[1n]/;function S(j,F,G){this.level=j,this.from=F,this.to=G}return function(j,F){var G=F=="ltr"?"L":"R";if(j.length==0||F=="ltr"&&!i.test(j))return!1;for(var oe=j.length,re=[],ye=0;ye<oe;++ye)re.push(s(j.charCodeAt(ye)));for(var _e=0,Pe=G;_e<oe;++_e){var Te=re[_e];Te=="m"?re[_e]=Pe:Pe=Te}for(var He=0,ze=G;He<oe;++He){var Ye=re[He];Ye=="1"&&ze=="r"?re[He]="n":h.test(Ye)&&(ze=Ye,Ye=="r"&&(re[He]="R"))}for(var pt=1,Je=re[0];pt<oe-1;++pt){var St=re[pt];St=="+"&&Je=="1"&&re[pt+1]=="1"?re[pt]="1":St==","&&Je==re[pt+1]&&(Je=="1"||Je=="n")&&(re[pt]=Je),Je=St}for(var Et=0;Et<oe;++Et){var Un=re[Et];if(Un==",")re[Et]="N";else if(Un=="%"){var an=void 0;for(an=Et+1;an<oe&&re[an]=="%";++an);for(var vr=Et&&re[Et-1]=="!"||an<oe&&re[an]=="1"?"1":"N",ur=Et;ur<an;++ur)re[ur]=vr;Et=an-1}}for(var wn=0,xr=G;wn<oe;++wn){var Tn=re[wn];xr=="L"&&Tn=="1"?re[wn]="L":h.test(Tn)&&(xr=Tn)}for(var kn=0;kn<oe;++kn)if(a.test(re[kn])){var Dt=void 0;for(Dt=kn+1;Dt<oe&&a.test(re[Dt]);++Dt);for(var ft=(kn?re[kn-1]:G)=="L",Mt=(Dt<oe?re[Dt]:G)=="L",on=ft==Mt?ft?"L":"R":G,dn=kn;dn<Dt;++dn)re[dn]=on;kn=Dt-1}for(var $t=[],br,Pt=0;Pt<oe;)if(y.test(re[Pt])){var ha=Pt;for(++Pt;Pt<oe&&y.test(re[Pt]);++Pt);$t.push(new S(0,ha,Pt))}else{var wr=Pt,Di=$t.length,es=F=="rtl"?1:0;for(++Pt;Pt<oe&&re[Pt]!="L";++Pt);for(var An=wr;An<Pt;)if(b.test(re[An])){wr<An&&($t.splice(Di,0,new S(1,wr,An)),Di+=es);var qn=An;for(++An;An<Pt&&b.test(re[An]);++An);$t.splice(Di,0,new S(2,qn,An)),Di+=es,wr=An}else++An;wr<Pt&&$t.splice(Di,0,new S(1,wr,Pt))}return F=="ltr"&&($t[0].level==1&&(br=j.match(/^\s+/))&&($t[0].from=br[0].length,$t.unshift(new S(0,0,br[0].length))),Xe($t).level==1&&(br=j.match(/\s+$/))&&(Xe($t).to-=br[0].length,$t.push(new S(0,oe-br[0].length,oe)))),F=="rtl"?$t.reverse():$t}})();function wt(e,n){var s=e.order;return s==null&&(s=e.order=yi(e.text,n)),s}var Rr=[],st=function(e,n,s){if(e.addEventListener)e.addEventListener(n,s,!1);else if(e.attachEvent)e.attachEvent("on"+n,s);else{var i=e._handlers||(e._handlers={});i[n]=(i[n]||Rr).concat(s)}};function dr(e,n){return e._handlers&&e._handlers[n]||Rr}function nn(e,n,s){if(e.removeEventListener)e.removeEventListener(n,s,!1);else if(e.detachEvent)e.detachEvent("on"+n,s);else{var i=e._handlers,a=i&&i[n];if(a){var h=Ge(a,s);h>-1&&(i[n]=a.slice(0,h).concat(a.slice(h+1)))}}}function zt(e,n){var s=dr(e,n);if(s.length)for(var i=Array.prototype.slice.call(arguments,2),a=0;a<s.length;++a)s[a].apply(null,i)}function Vt(e,n,s){return typeof n=="string"&&(n={type:n,preventDefault:function(){this.defaultPrevented=!0}}),zt(e,s||n.type,e,n),un(n)||n.codemirrorIgnore}function er(e){var n=e._handlers&&e._handlers.cursorActivity;if(n)for(var s=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),i=0;i<n.length;++i)Ge(s,n[i])==-1&&s.push(n[i])}function In(e,n){return dr(e,n).length>0}function vn(e){e.prototype.on=function(n,s){st(this,n,s)},e.prototype.off=function(n,s){nn(this,n,s)}}function Qt(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function pr(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function un(e){return e.defaultPrevented!=null?e.defaultPrevented:e.returnValue==!1}function hr(e){Qt(e),pr(e)}function vi(e){return e.target||e.srcElement}function Yn(e){var n=e.which;return n==null&&(e.button&1?n=1:e.button&2?n=3:e.button&4&&(n=2)),q&&e.ctrlKey&&n==1&&(n=3),n}var wa=(function(){if(w&&C<9)return!1;var e=A("div");return"draggable"in e||"dragDrop"in e})(),Ir;function $r(e){if(Ir==null){var n=A("span","​");be(e,A("span",[n,document.createTextNode("x")])),e.firstChild.offsetHeight!=0&&(Ir=n.offsetWidth<=1&&n.offsetHeight>2&&!(w&&C<8))}var s=Ir?A("span","​"):A("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return s.setAttribute("cm-text",""),s}var Or;function Sn(e){if(Or!=null)return Or;var n=be(e,document.createTextNode("AخA")),s=X(n,0,1).getBoundingClientRect(),i=X(n,1,2).getBoundingClientRect();return le(e),!s||s.left==s.right?!1:Or=i.right-s.right<3}var On=`

b`.split(/\n/).length!=3?function(e){for(var n=0,s=[],i=e.length;n<=i;){var a=e.indexOf(`
`,n);a==-1&&(a=e.length);var h=e.slice(n,e.charAt(a-1)=="\r"?a-1:a),y=h.indexOf("\r");y!=-1?(s.push(h.slice(0,y)),n+=y+1):(s.push(h),n=a+1)}return s}:function(e){return e.split(/\r\n?|\n/)},Kr=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch{return!1}}:function(e){var n;try{n=e.ownerDocument.selection.createRange()}catch{}return!n||n.parentElement()!=e?!1:n.compareEndPoints("StartToEnd",n)!=0},Os=(function(){var e=A("div");return"oncopy"in e?!0:(e.setAttribute("oncopy","return;"),typeof e.oncopy=="function")})(),Dn=null;function ka(e){if(Dn!=null)return Dn;var n=be(e,A("span","x")),s=n.getBoundingClientRect(),i=X(n,0,1).getBoundingClientRect();return Dn=Math.abs(s.left-i.left)>1}var ni={},Dr={};function sr(e,n){arguments.length>2&&(n.dependencies=Array.prototype.slice.call(arguments,2)),ni[e]=n}function xi(e,n){Dr[e]=n}function zi(e){if(typeof e=="string"&&Dr.hasOwnProperty(e))e=Dr[e];else if(e&&typeof e.name=="string"&&Dr.hasOwnProperty(e.name)){var n=Dr[e.name];typeof n=="string"&&(n={name:n}),e=fe(n,e),e.name=n.name}else{if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return zi("application/xml");if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return zi("application/json")}return typeof e=="string"?{name:e}:e||{name:"null"}}function Sr(e,n){n=zi(n);var s=ni[n.name];if(!s)return Sr(e,"text/plain");var i=s(e,n);if(bi.hasOwnProperty(n.name)){var a=bi[n.name];for(var h in a)a.hasOwnProperty(h)&&(i.hasOwnProperty(h)&&(i["_"+h]=i[h]),i[h]=a[h])}if(i.name=n.name,n.helperType&&(i.helperType=n.helperType),n.modeProps)for(var y in n.modeProps)i[y]=n.modeProps[y];return i}var bi={};function as(e,n){var s=bi.hasOwnProperty(e)?bi[e]:bi[e]={};qe(n,s)}function mt(e,n){if(n===!0)return n;if(e.copyState)return e.copyState(n);var s={};for(var i in n){var a=n[i];a instanceof Array&&(a=a.concat([])),s[i]=a}return s}function ri(e,n){for(var s;e.innerMode&&(s=e.innerMode(n),!(!s||s.mode==e));)n=s.state,e=s.mode;return s||{mode:e,state:n}}function Mr(e,n,s){return e.startState?e.startState(n,s):!0}var Zt=function(e,n,s){this.pos=this.start=0,this.string=e,this.tabSize=n||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=s};Zt.prototype.eol=function(){return this.pos>=this.string.length},Zt.prototype.sol=function(){return this.pos==this.lineStart},Zt.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},Zt.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},Zt.prototype.eat=function(e){var n=this.string.charAt(this.pos),s;if(typeof e=="string"?s=n==e:s=n&&(e.test?e.test(n):e(n)),s)return++this.pos,n},Zt.prototype.eatWhile=function(e){for(var n=this.pos;this.eat(e););return this.pos>n},Zt.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},Zt.prototype.skipToEnd=function(){this.pos=this.string.length},Zt.prototype.skipTo=function(e){var n=this.string.indexOf(e,this.pos);if(n>-1)return this.pos=n,!0},Zt.prototype.backUp=function(e){this.pos-=e},Zt.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=Re(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?Re(this.string,this.lineStart,this.tabSize):0)},Zt.prototype.indentation=function(){return Re(this.string,null,this.tabSize)-(this.lineStart?Re(this.string,this.lineStart,this.tabSize):0)},Zt.prototype.match=function(e,n,s){if(typeof e=="string"){var i=function(y){return s?y.toLowerCase():y},a=this.string.substr(this.pos,e.length);if(i(a)==i(e))return n!==!1&&(this.pos+=e.length),!0}else{var h=this.string.slice(this.pos).match(e);return h&&h.index>0?null:(h&&n!==!1&&(this.pos+=h[0].length),h)}},Zt.prototype.current=function(){return this.string.slice(this.start,this.pos)},Zt.prototype.hideFirstChars=function(e,n){this.lineStart+=e;try{return n()}finally{this.lineStart-=e}},Zt.prototype.lookAhead=function(e){var n=this.lineOracle;return n&&n.lookAhead(e)},Zt.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};function Ve(e,n){if(n-=e.first,n<0||n>=e.size)throw new Error("There is no line "+(n+e.first)+" in the document.");for(var s=e;!s.lines;)for(var i=0;;++i){var a=s.children[i],h=a.chunkSize();if(n<h){s=a;break}n-=h}return s.lines[n]}function _r(e,n,s){var i=[],a=n.line;return e.iter(n.line,s.line+1,function(h){var y=h.text;a==s.line&&(y=y.slice(0,s.ch)),a==n.line&&(y=y.slice(n.ch)),i.push(y),++a}),i}function Fi(e,n,s){var i=[];return e.iter(n,s,function(a){i.push(a.text)}),i}function Mn(e,n){var s=n-e.height;if(s)for(var i=e;i;i=i.parent)i.height+=s}function L(e){if(e.parent==null)return null;for(var n=e.parent,s=Ge(n.lines,e),i=n.parent;i;n=i,i=i.parent)for(var a=0;i.children[a]!=n;++a)s+=i.children[a].chunkSize();return s+n.first}function K(e,n){var s=e.first;e:do{for(var i=0;i<e.children.length;++i){var a=e.children[i],h=a.height;if(n<h){e=a;continue e}n-=h,s+=a.chunkSize()}return s}while(!e.lines);for(var y=0;y<e.lines.length;++y){var b=e.lines[y],S=b.height;if(n<S)break;n-=S}return s+y}function xe(e,n){return n>=e.first&&n<e.first+e.size}function je(e,n){return String(e.lineNumberFormatter(n+e.firstLineNumber))}function de(e,n,s){if(s===void 0&&(s=null),!(this instanceof de))return new de(e,n,s);this.line=e,this.ch=n,this.sticky=s}function Ue(e,n){return e.line-n.line||e.ch-n.ch}function Nt(e,n){return e.sticky==n.sticky&&Ue(e,n)==0}function qt(e){return de(e.line,e.ch)}function hn(e,n){return Ue(e,n)<0?n:e}function zr(e,n){return Ue(e,n)<0?e:n}function Sa(e,n){return Math.max(e.first,Math.min(n,e.first+e.size-1))}function gt(e,n){if(n.line<e.first)return de(e.first,0);var s=e.first+e.size-1;return n.line>s?de(s,Ve(e,s).text.length):go(n,Ve(e,n.line).text.length)}function go(e,n){var s=e.ch;return s==null||s>n?de(e.line,n):s<0?de(e.line,0):e}function _a(e,n){for(var s=[],i=0;i<n.length;i++)s[i]=gt(e,n[i]);return s}var wi=function(e,n){this.state=e,this.lookAhead=n},tr=function(e,n,s,i){this.state=n,this.doc=e,this.line=s,this.maxLookAhead=i||0,this.baseTokens=null,this.baseTokenPos=1};tr.prototype.lookAhead=function(e){var n=this.doc.getLine(this.line+e);return n!=null&&e>this.maxLookAhead&&(this.maxLookAhead=e),n},tr.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var n=this.baseTokens[this.baseTokenPos+1];return{type:n&&n.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},tr.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},tr.fromSaved=function(e,n,s){return n instanceof wi?new tr(e,mt(e.mode,n.state),s,n.lookAhead):new tr(e,mt(e.mode,n),s)},tr.prototype.save=function(e){var n=e!==!1?mt(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new wi(n,this.maxLookAhead):n};function ul(e,n,s,i){var a=[e.state.modeGen],h={};us(e,n.text,e.doc.mode,s,function(j,F){return a.push(j,F)},h,i);for(var y=s.state,b=function(j){s.baseTokens=a;var F=e.state.overlays[j],G=1,oe=0;s.state=!0,us(e,n.text,F.mode,s,function(re,ye){for(var _e=G;oe<re;){var Pe=a[G];Pe>re&&a.splice(G,1,re,a[G+1],Pe),G+=2,oe=Math.min(re,Pe)}if(ye)if(F.opaque)a.splice(_e,G-_e,re,"overlay "+ye),G=_e+2;else for(;_e<G;_e+=2){var Te=a[_e+1];a[_e+1]=(Te?Te+" ":"")+"overlay "+ye}},h),s.state=y,s.baseTokens=null,s.baseTokenPos=1},S=0;S<e.state.overlays.length;++S)b(S);return{styles:a,classes:h.bgClass||h.textClass?h:null}}function Ca(e,n,s){if(!n.styles||n.styles[0]!=e.state.modeGen){var i=At(e,L(n)),a=n.text.length>e.options.maxHighlightLength&&mt(e.doc.mode,i.state),h=ul(e,n,i);a&&(i.state=a),n.stateAfter=i.save(!a),n.styles=h.styles,h.classes?n.styleClasses=h.classes:n.styleClasses&&(n.styleClasses=null),s===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return n.styles}function At(e,n,s){var i=e.doc,a=e.display;if(!i.mode.startState)return new tr(i,!0,n);var h=Na(e,n,s),y=h>i.first&&Ve(i,h-1).stateAfter,b=y?tr.fromSaved(i,y,h):new tr(i,Mr(i.mode),h);return i.iter(h,n,function(S){Ds(e,S.text,b);var j=b.line;S.stateAfter=j==n-1||j%5==0||j>=a.viewFrom&&j<a.viewTo?b.save():null,b.nextLine()}),s&&(i.modeFrontier=b.line),b}function Ds(e,n,s,i){var a=e.doc.mode,h=new Zt(n,e.options.tabSize,s);for(h.start=h.pos=i||0,n==""&&Ta(a,s.state);!h.eol();)Ms(a,h,s.state),h.start=h.pos}function Ta(e,n){if(e.blankLine)return e.blankLine(n);if(e.innerMode){var s=ri(e,n);if(s.mode.blankLine)return s.mode.blankLine(s.state)}}function Ms(e,n,s,i){for(var a=0;a<10;a++){i&&(i[0]=ri(e,s).mode);var h=e.token(n,s);if(n.pos>n.start)return h}throw new Error("Mode "+e.name+" failed to advance stream.")}var ja=function(e,n,s){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=n||null,this.state=s};function os(e,n,s,i){var a=e.doc,h=a.mode,y;n=gt(a,n);var b=Ve(a,n.line),S=At(e,n.line,s),j=new Zt(b.text,e.options.tabSize,S),F;for(i&&(F=[]);(i||j.pos<n.ch)&&!j.eol();)j.start=j.pos,y=Ms(h,j,S.state),i&&F.push(new ja(j,y,mt(a.mode,S.state)));return i?F:new ja(j,y,S.state)}function ls(e,n){if(e)for(;;){var s=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!s)break;e=e.slice(0,s.index)+e.slice(s.index+s[0].length);var i=s[1]?"bgClass":"textClass";n[i]==null?n[i]=s[2]:new RegExp("(?:^|\\s)"+s[2]+"(?:$|\\s)").test(n[i])||(n[i]+=" "+s[2])}return e}function us(e,n,s,i,a,h,y){var b=s.flattenSpans;b==null&&(b=e.options.flattenSpans);var S=0,j=null,F=new Zt(n,e.options.tabSize,i),G,oe=e.options.addModeClass&&[null];for(n==""&&ls(Ta(s,i.state),h);!F.eol();){if(F.pos>e.options.maxHighlightLength?(b=!1,y&&Ds(e,n,i,F.pos),F.pos=n.length,G=null):G=ls(Ms(s,F,i.state,oe),h),oe){var re=oe[0].name;re&&(G="m-"+(G?re+" "+G:re))}if(!b||j!=G){for(;S<F.start;)S=Math.min(F.start,S+5e3),a(S,j);j=G}F.start=F.pos}for(;S<F.pos;){var ye=Math.min(F.pos,S+5e3);a(ye,j),S=ye}}function Na(e,n,s){for(var i,a,h=e.doc,y=s?-1:n-(e.doc.mode.innerMode?1e3:100),b=n;b>y;--b){if(b<=h.first)return h.first;var S=Ve(h,b-1),j=S.stateAfter;if(j&&(!s||b+(j instanceof wi?j.lookAhead:0)<=h.modeFrontier))return b;var F=Re(S.text,null,e.options.tabSize);(a==null||i>F)&&(a=b-1,i=F)}return a}function ki(e,n){if(e.modeFrontier=Math.min(e.modeFrontier,n),!(e.highlightFrontier<n-10)){for(var s=e.first,i=n-1;i>s;i--){var a=Ve(e,i).stateAfter;if(a&&(!(a instanceof wi)||i+a.lookAhead<n)){s=i+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,s)}}var ii=!1,En=!1;function Si(){ii=!0}function cs(){En=!0}function Vn(e,n,s){this.marker=e,this.from=n,this.to=s}function si(e,n){if(e)for(var s=0;s<e.length;++s){var i=e[s];if(i.marker==n)return i}}function Fr(e,n){for(var s,i=0;i<e.length;++i)e[i]!=n&&(s||(s=[])).push(e[i]);return s}function zs(e,n,s){var i=s&&window.WeakSet&&(s.markedSpans||(s.markedSpans=new WeakSet));i&&e.markedSpans&&i.has(e.markedSpans)?e.markedSpans.push(n):(e.markedSpans=e.markedSpans?e.markedSpans.concat([n]):[n],i&&i.add(e.markedSpans)),n.marker.attachLine(e)}function eu(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],y=h.marker,b=h.from==null||(y.inclusiveLeft?h.from<=n:h.from<n);if(b||h.from==n&&y.type=="bookmark"&&(!s||!h.marker.insertLeft)){var S=h.to==null||(y.inclusiveRight?h.to>=n:h.to>n);(i||(i=[])).push(new Vn(y,h.from,S?null:h.to))}}return i}function Fs(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],y=h.marker,b=h.to==null||(y.inclusiveRight?h.to>=n:h.to>n);if(b||h.from==n&&y.type=="bookmark"&&(!s||h.marker.insertLeft)){var S=h.from==null||(y.inclusiveLeft?h.from<=n:h.from<n);(i||(i=[])).push(new Vn(y,S?null:h.from-n,h.to==null?null:h.to-n))}}return i}function ds(e,n){if(n.full)return null;var s=xe(e,n.from.line)&&Ve(e,n.from.line).markedSpans,i=xe(e,n.to.line)&&Ve(e,n.to.line).markedSpans;if(!s&&!i)return null;var a=n.from.ch,h=n.to.ch,y=Ue(n.from,n.to)==0,b=eu(s,a,y),S=Fs(i,h,y),j=n.text.length==1,F=Xe(n.text).length+(j?a:0);if(b)for(var G=0;G<b.length;++G){var oe=b[G];if(oe.to==null){var re=si(S,oe.marker);re?j&&(oe.to=re.to==null?null:re.to+F):oe.to=a}}if(S)for(var ye=0;ye<S.length;++ye){var _e=S[ye];if(_e.to!=null&&(_e.to+=F),_e.from==null){var Pe=si(b,_e.marker);Pe||(_e.from=F,j&&(b||(b=[])).push(_e))}else _e.from+=F,j&&(b||(b=[])).push(_e)}b&&(b=Ea(b)),S&&S!=b&&(S=Ea(S));var Te=[b];if(!j){var He=n.text.length-2,ze;if(He>0&&b)for(var Ye=0;Ye<b.length;++Ye)b[Ye].to==null&&(ze||(ze=[])).push(new Vn(b[Ye].marker,null,null));for(var pt=0;pt<He;++pt)Te.push(ze);Te.push(S)}return Te}function Ea(e){for(var n=0;n<e.length;++n){var s=e[n];s.from!=null&&s.from==s.to&&s.marker.clearWhenEmpty!==!1&&e.splice(n--,1)}return e.length?e:null}function Ws(e,n,s){var i=null;if(e.iter(n.line,s.line+1,function(re){if(re.markedSpans)for(var ye=0;ye<re.markedSpans.length;++ye){var _e=re.markedSpans[ye].marker;_e.readOnly&&(!i||Ge(i,_e)==-1)&&(i||(i=[])).push(_e)}}),!i)return null;for(var a=[{from:n,to:s}],h=0;h<i.length;++h)for(var y=i[h],b=y.find(0),S=0;S<a.length;++S){var j=a[S];if(!(Ue(j.to,b.from)<0||Ue(j.from,b.to)>0)){var F=[S,1],G=Ue(j.from,b.from),oe=Ue(j.to,b.to);(G<0||!y.inclusiveLeft&&!G)&&F.push({from:j.from,to:b.from}),(oe>0||!y.inclusiveRight&&!oe)&&F.push({from:b.to,to:j.to}),a.splice.apply(a,F),S+=F.length-3}}return a}function ps(e){var n=e.markedSpans;if(n){for(var s=0;s<n.length;++s)n[s].marker.detachLine(e);e.markedSpans=null}}function Wi(e,n){if(n){for(var s=0;s<n.length;++s)n[s].marker.attachLine(e);e.markedSpans=n}}function ai(e){return e.inclusiveLeft?-1:0}function _i(e){return e.inclusiveRight?1:0}function yo(e,n){var s=e.lines.length-n.lines.length;if(s!=0)return s;var i=e.find(),a=n.find(),h=Ue(i.from,a.from)||ai(e)-ai(n);if(h)return-h;var y=Ue(i.to,a.to)||_i(e)-_i(n);return y||n.id-e.id}function cl(e,n){var s=En&&e.markedSpans,i;if(s)for(var a=void 0,h=0;h<s.length;++h)a=s[h],a.marker.collapsed&&(n?a.from:a.to)==null&&(!i||yo(i,a.marker)<0)&&(i=a.marker);return i}function Hs(e){return cl(e,!0)}function Hi(e){return cl(e,!1)}function Bs(e,n){var s=En&&e.markedSpans,i;if(s)for(var a=0;a<s.length;++a){var h=s[a];h.marker.collapsed&&(h.from==null||h.from<n)&&(h.to==null||h.to>n)&&(!i||yo(i,h.marker)<0)&&(i=h.marker)}return i}function Us(e,n,s,i,a){var h=Ve(e,n),y=En&&h.markedSpans;if(y)for(var b=0;b<y.length;++b){var S=y[b];if(S.marker.collapsed){var j=S.marker.find(0),F=Ue(j.from,s)||ai(S.marker)-ai(a),G=Ue(j.to,i)||_i(S.marker)-_i(a);if(!(F>=0&&G<=0||F<=0&&G>=0)&&(F<=0&&(S.marker.inclusiveRight&&a.inclusiveLeft?Ue(j.to,s)>=0:Ue(j.to,s)>0)||F>=0&&(S.marker.inclusiveRight&&a.inclusiveLeft?Ue(j.from,i)<=0:Ue(j.from,i)<0)))return!0}}}function xn(e){for(var n;n=Hs(e);)e=n.find(-1,!0).line;return e}function vo(e){for(var n;n=Hi(e);)e=n.find(1,!0).line;return e}function We(e){for(var n,s;n=Hi(e);)e=n.find(1,!0).line,(s||(s=[])).push(e);return s}function I(e,n){var s=Ve(e,n),i=xn(s);return s==i?n:L(i)}function se(e,n){if(n>e.lastLine())return n;var s=Ve(e,n),i;if(!pe(e,s))return n;for(;i=Hi(s);)s=i.find(1,!0).line;return L(s)+1}function pe(e,n){var s=En&&n.markedSpans;if(s){for(var i=void 0,a=0;a<s.length;++a)if(i=s[a],!!i.marker.collapsed){if(i.from==null)return!0;if(!i.marker.widgetNode&&i.from==0&&i.marker.inclusiveLeft&&ke(e,n,i))return!0}}}function ke(e,n,s){if(s.to==null){var i=s.marker.find(1,!0);return ke(e,i.line,si(i.line.markedSpans,s.marker))}if(s.marker.inclusiveRight&&s.to==n.text.length)return!0;for(var a=void 0,h=0;h<n.markedSpans.length;++h)if(a=n.markedSpans[h],a.marker.collapsed&&!a.marker.widgetNode&&a.from==s.to&&(a.to==null||a.to!=s.from)&&(a.marker.inclusiveLeft||s.marker.inclusiveRight)&&ke(e,n,a))return!0}function Fe(e){e=xn(e);for(var n=0,s=e.parent,i=0;i<s.lines.length;++i){var a=s.lines[i];if(a==e)break;n+=a.height}for(var h=s.parent;h;s=h,h=s.parent)for(var y=0;y<h.children.length;++y){var b=h.children[y];if(b==s)break;n+=b.height}return n}function it(e){if(e.height==0)return 0;for(var n=e.text.length,s,i=e;s=Hs(i);){var a=s.find(0,!0);i=a.from.line,n+=a.from.ch-a.to.ch}for(i=e;s=Hi(i);){var h=s.find(0,!0);n-=i.text.length-h.from.ch,i=h.to.line,n+=i.text.length-h.to.ch}return n}function ut(e){var n=e.display,s=e.doc;n.maxLine=Ve(s,s.first),n.maxLineLength=it(n.maxLine),n.maxLineChanged=!0,s.iter(function(i){var a=it(i);a>n.maxLineLength&&(n.maxLineLength=a,n.maxLine=i)})}var jt=function(e,n,s){this.text=e,Wi(this,n),this.height=s?s(this):1};jt.prototype.lineNo=function(){return L(this)},vn(jt);function oi(e,n,s,i){e.text=n,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),e.order!=null&&(e.order=null),ps(e),Wi(e,s);var a=i?i(e):1;a!=e.height&&Mn(e,a)}function Cr(e){e.parent=null,ps(e)}var Tr={},Wr={};function Jt(e,n){if(!e||/^\s*$/.test(e))return null;var s=n.addModeClass?Wr:Tr;return s[e]||(s[e]=e.replace(/\S+/g,"cm-$&"))}function Bi(e,n){var s=Z("span",null,null,N?"padding-right: .1px":null),i={pre:Z("pre",[s],"CodeMirror-line"),content:s,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};n.measure={};for(var a=0;a<=(n.rest?n.rest.length:0);a++){var h=a?n.rest[a-1]:n.line,y=void 0;i.pos=0,i.addToken=Xd,Sn(e.display.measure)&&(y=wt(h,e.doc.direction))&&(i.addToken=tu(i.addToken,y)),i.map=[];var b=n!=e.display.externalMeasured&&L(h);Zd(h,i,Ca(e,h,b)),h.styleClasses&&(h.styleClasses.bgClass&&(i.bgClass=M(h.styleClasses.bgClass,i.bgClass||"")),h.styleClasses.textClass&&(i.textClass=M(h.styleClasses.textClass,i.textClass||""))),i.map.length==0&&i.map.push(0,0,i.content.appendChild($r(e.display.measure))),a==0?(n.measure.map=i.map,n.measure.cache={}):((n.measure.maps||(n.measure.maps=[])).push(i.map),(n.measure.caches||(n.measure.caches=[])).push({}))}if(N){var S=i.content.lastChild;(/\bcm-tab\b/.test(S.className)||S.querySelector&&S.querySelector(".cm-tab"))&&(i.content.className="cm-tab-wrap-hack")}return zt(e,"renderLine",e,n.line,i.pre),i.pre.className&&(i.textClass=M(i.pre.className,i.textClass||"")),i}function Jd(e){var n=A("span","•","cm-invalidchar");return n.title="\\u"+e.charCodeAt(0).toString(16),n.setAttribute("aria-label",n.title),n}function Xd(e,n,s,i,a,h,y){if(n){var b=e.splitSpaces?Qd(n,e.trailingSpace):n,S=e.cm.state.specialChars,j=!1,F;if(!S.test(n))e.col+=n.length,F=document.createTextNode(b),e.map.push(e.pos,e.pos+n.length,F),w&&C<9&&(j=!0),e.pos+=n.length;else{F=document.createDocumentFragment();for(var G=0;;){S.lastIndex=G;var oe=S.exec(n),re=oe?oe.index-G:n.length-G;if(re){var ye=document.createTextNode(b.slice(G,G+re));w&&C<9?F.appendChild(A("span",[ye])):F.appendChild(ye),e.map.push(e.pos,e.pos+re,ye),e.col+=re,e.pos+=re}if(!oe)break;G+=re+1;var _e=void 0;if(oe[0]=="	"){var Pe=e.cm.options.tabSize,Te=Pe-e.col%Pe;_e=F.appendChild(A("span",ct(Te),"cm-tab")),_e.setAttribute("role","presentation"),_e.setAttribute("cm-text","	"),e.col+=Te}else oe[0]=="\r"||oe[0]==`
`?(_e=F.appendChild(A("span",oe[0]=="\r"?"␍":"␤","cm-invalidchar")),_e.setAttribute("cm-text",oe[0]),e.col+=1):(_e=e.cm.options.specialCharPlaceholder(oe[0]),_e.setAttribute("cm-text",oe[0]),w&&C<9?F.appendChild(A("span",[_e])):F.appendChild(_e),e.col+=1);e.map.push(e.pos,e.pos+1,_e),e.pos++}}if(e.trailingSpace=b.charCodeAt(n.length-1)==32,s||i||a||j||h||y){var He=s||"";i&&(He+=i),a&&(He+=a);var ze=A("span",[F],He,h);if(y)for(var Ye in y)y.hasOwnProperty(Ye)&&Ye!="style"&&Ye!="class"&&ze.setAttribute(Ye,y[Ye]);return e.content.appendChild(ze)}e.content.appendChild(F)}}function Qd(e,n){if(e.length>1&&!/  /.test(e))return e;for(var s=n,i="",a=0;a<e.length;a++){var h=e.charAt(a);h==" "&&s&&(a==e.length-1||e.charCodeAt(a+1)==32)&&(h=" "),i+=h,s=h==" "}return i}function tu(e,n){return function(s,i,a,h,y,b,S){a=a?a+" cm-force-border":"cm-force-border";for(var j=s.pos,F=j+i.length;;){for(var G=void 0,oe=0;oe<n.length&&(G=n[oe],!(G.to>j&&G.from<=j));oe++);if(G.to>=F)return e(s,i,a,h,y,b,S);e(s,i.slice(0,G.to-j),a,h,null,b,S),h=null,i=i.slice(G.to-j),j=G.to}}}function bc(e,n,s,i){var a=!i&&s.widgetNode;a&&e.map.push(e.pos,e.pos+n,a),!i&&e.cm.display.input.needsContentAttribute&&(a||(a=e.content.appendChild(document.createElement("span"))),a.setAttribute("cm-marker",s.id)),a&&(e.cm.display.input.setUneditable(a),e.content.appendChild(a)),e.pos+=n,e.trailingSpace=!1}function Zd(e,n,s){var i=e.markedSpans,a=e.text,h=0;if(!i){for(var y=1;y<s.length;y+=2)n.addToken(n,a.slice(h,h=s[y]),Jt(s[y+1],n.cm.options));return}for(var b=a.length,S=0,j=1,F="",G,oe,re=0,ye,_e,Pe,Te,He;;){if(re==S){ye=_e=Pe=oe="",He=null,Te=null,re=1/0;for(var ze=[],Ye=void 0,pt=0;pt<i.length;++pt){var Je=i[pt],St=Je.marker;if(St.type=="bookmark"&&Je.from==S&&St.widgetNode)ze.push(St);else if(Je.from<=S&&(Je.to==null||Je.to>S||St.collapsed&&Je.to==S&&Je.from==S)){if(Je.to!=null&&Je.to!=S&&re>Je.to&&(re=Je.to,_e=""),St.className&&(ye+=" "+St.className),St.css&&(oe=(oe?oe+";":"")+St.css),St.startStyle&&Je.from==S&&(Pe+=" "+St.startStyle),St.endStyle&&Je.to==re&&(Ye||(Ye=[])).push(St.endStyle,Je.to),St.title&&((He||(He={})).title=St.title),St.attributes)for(var Et in St.attributes)(He||(He={}))[Et]=St.attributes[Et];St.collapsed&&(!Te||yo(Te.marker,St)<0)&&(Te=Je)}else Je.from>S&&re>Je.from&&(re=Je.from)}if(Ye)for(var Un=0;Un<Ye.length;Un+=2)Ye[Un+1]==re&&(_e+=" "+Ye[Un]);if(!Te||Te.from==S)for(var an=0;an<ze.length;++an)bc(n,0,ze[an]);if(Te&&(Te.from||0)==S){if(bc(n,(Te.to==null?b+1:Te.to)-S,Te.marker,Te.from==null),Te.to==null)return;Te.to==S&&(Te=!1)}}if(S>=b)break;for(var vr=Math.min(b,re);;){if(F){var ur=S+F.length;if(!Te){var wn=ur>vr?F.slice(0,vr-S):F;n.addToken(n,wn,G?G+ye:ye,Pe,S+wn.length==re?_e:"",oe,He)}if(ur>=vr){F=F.slice(vr-S),S=vr;break}S=ur,Pe=""}F=a.slice(h,h=s[j++]),G=Jt(s[j++],n.cm.options)}}}function wc(e,n,s){this.line=n,this.rest=We(n),this.size=this.rest?L(Xe(this.rest))-s+1:1,this.node=this.text=null,this.hidden=pe(e,n)}function dl(e,n,s){for(var i=[],a,h=n;h<s;h=a){var y=new wc(e.doc,Ve(e.doc,h),h);a=h+y.size,i.push(y)}return i}var Pa=null;function kc(e){Pa?Pa.ops.push(e):e.ownsGroup=Pa={ops:[e],delayedCallbacks:[]}}function ep(e){var n=e.delayedCallbacks,s=0;do{for(;s<n.length;s++)n[s].call(null);for(var i=0;i<e.ops.length;i++){var a=e.ops[i];if(a.cursorActivityHandlers)for(;a.cursorActivityCalled<a.cursorActivityHandlers.length;)a.cursorActivityHandlers[a.cursorActivityCalled++].call(null,a.cm)}}while(s<n.length)}function tp(e,n){var s=e.ownsGroup;if(s)try{ep(s)}finally{Pa=null,n(s)}}var xo=null;function zn(e,n){var s=dr(e,n);if(s.length){var i=Array.prototype.slice.call(arguments,2),a;Pa?a=Pa.delayedCallbacks:xo?a=xo:(a=xo=[],setTimeout(nu,0));for(var h=function(b){a.push(function(){return s[b].apply(null,i)})},y=0;y<s.length;++y)h(y)}}function nu(){var e=xo;xo=null;for(var n=0;n<e.length;++n)e[n]()}function Sc(e,n,s,i){for(var a=0;a<n.changes.length;a++){var h=n.changes[a];h=="text"?rp(e,n):h=="gutter"?_c(e,n,s,i):h=="class"?iu(e,n):h=="widget"&&ip(e,n,i)}n.changes=null}function bo(e){return e.node==e.text&&(e.node=A("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),w&&C<8&&(e.node.style.zIndex=2)),e.node}function np(e,n){var s=n.bgClass?n.bgClass+" "+(n.line.bgClass||""):n.line.bgClass;if(s&&(s+=" CodeMirror-linebackground"),n.background)s?n.background.className=s:(n.background.parentNode.removeChild(n.background),n.background=null);else if(s){var i=bo(n);n.background=i.insertBefore(A("div",null,s),i.firstChild),e.display.input.setUneditable(n.background)}}function ru(e,n){var s=e.display.externalMeasured;return s&&s.line==n.line?(e.display.externalMeasured=null,n.measure=s.measure,s.built):Bi(e,n)}function rp(e,n){var s=n.text.className,i=ru(e,n);n.text==n.node&&(n.node=i.pre),n.text.parentNode.replaceChild(i.pre,n.text),n.text=i.pre,i.bgClass!=n.bgClass||i.textClass!=n.textClass?(n.bgClass=i.bgClass,n.textClass=i.textClass,iu(e,n)):s&&(n.text.className=s)}function iu(e,n){np(e,n),n.line.wrapClass?bo(n).className=n.line.wrapClass:n.node!=n.text&&(n.node.className="");var s=n.textClass?n.textClass+" "+(n.line.textClass||""):n.line.textClass;n.text.className=s||""}function _c(e,n,s,i){if(n.gutter&&(n.node.removeChild(n.gutter),n.gutter=null),n.gutterBackground&&(n.node.removeChild(n.gutterBackground),n.gutterBackground=null),n.line.gutterClass){var a=bo(n);n.gutterBackground=A("div",null,"CodeMirror-gutter-background "+n.line.gutterClass,"left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px; width: "+i.gutterTotalWidth+"px"),e.display.input.setUneditable(n.gutterBackground),a.insertBefore(n.gutterBackground,n.text)}var h=n.line.gutterMarkers;if(e.options.lineNumbers||h){var y=bo(n),b=n.gutter=A("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px");if(b.setAttribute("aria-hidden","true"),e.display.input.setUneditable(b),y.insertBefore(b,n.text),n.line.gutterClass&&(b.className+=" "+n.line.gutterClass),e.options.lineNumbers&&(!h||!h["CodeMirror-linenumbers"])&&(n.lineNumber=b.appendChild(A("div",je(e.options,s),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+i.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),h)for(var S=0;S<e.display.gutterSpecs.length;++S){var j=e.display.gutterSpecs[S].className,F=h.hasOwnProperty(j)&&h[j];F&&b.appendChild(A("div",[F],"CodeMirror-gutter-elt","left: "+i.gutterLeft[j]+"px; width: "+i.gutterWidth[j]+"px"))}}}function ip(e,n,s){n.alignable&&(n.alignable=null);for(var i=ie("CodeMirror-linewidget"),a=n.node.firstChild,h=void 0;a;a=h)h=a.nextSibling,i.test(a.className)&&n.node.removeChild(a);Cc(e,n,s)}function sp(e,n,s,i){var a=ru(e,n);return n.text=n.node=a.pre,a.bgClass&&(n.bgClass=a.bgClass),a.textClass&&(n.textClass=a.textClass),iu(e,n),_c(e,n,s,i),Cc(e,n,i),n.node}function Cc(e,n,s){if(Tc(e,n.line,n,s,!0),n.rest)for(var i=0;i<n.rest.length;i++)Tc(e,n.rest[i],n,s,!1)}function Tc(e,n,s,i,a){if(n.widgets)for(var h=bo(s),y=0,b=n.widgets;y<b.length;++y){var S=b[y],j=A("div",[S.node],"CodeMirror-linewidget"+(S.className?" "+S.className:""));S.handleMouseEvents||j.setAttribute("cm-ignore-events","true"),su(S,j,s,i),e.display.input.setUneditable(j),a&&S.above?h.insertBefore(j,s.gutter||s.text):h.appendChild(j),zn(S,"redraw")}}function su(e,n,s,i){if(e.noHScroll){(s.alignable||(s.alignable=[])).push(n);var a=i.wrapperWidth;n.style.left=i.fixedPos+"px",e.coverGutter||(a-=i.gutterTotalWidth,n.style.paddingLeft=i.gutterTotalWidth+"px"),n.style.width=a+"px"}e.coverGutter&&(n.style.zIndex=5,n.style.position="relative",e.noHScroll||(n.style.marginLeft=-i.gutterTotalWidth+"px"))}function Ui(e){if(e.height!=null)return e.height;var n=e.doc.cm;if(!n)return 0;if(!T(document.body,e.node)){var s="position: relative;";e.coverGutter&&(s+="margin-left: -"+n.display.gutters.offsetWidth+"px;"),e.noHScroll&&(s+="width: "+n.display.wrapper.clientWidth+"px;"),be(n.display.measure,A("div",[e.node],null,s))}return e.height=e.node.parentNode.offsetHeight}function qi(e,n){for(var s=vi(n);s!=e.wrapper;s=s.parentNode)if(!s||s.nodeType==1&&s.getAttribute("cm-ignore-events")=="true"||s.parentNode==e.sizer&&s!=e.mover)return!0}function wo(e){return e.lineSpace.offsetTop}function pl(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function au(e){if(e.cachedPaddingH)return e.cachedPaddingH;var n=be(e.measure,A("pre","x","CodeMirror-line-like")),s=window.getComputedStyle?window.getComputedStyle(n):n.currentStyle,i={left:parseInt(s.paddingLeft),right:parseInt(s.paddingRight)};return!isNaN(i.left)&&!isNaN(i.right)&&(e.cachedPaddingH=i),i}function li(e){return Wt-e.display.nativeBarWidth}function hs(e){return e.display.scroller.clientWidth-li(e)-e.display.barWidth}function fs(e){return e.display.scroller.clientHeight-li(e)-e.display.barHeight}function ap(e,n,s){var i=e.options.lineWrapping,a=i&&hs(e);if(!n.measure.heights||i&&n.measure.width!=a){var h=n.measure.heights=[];if(i){n.measure.width=a;for(var y=n.text.firstChild.getClientRects(),b=0;b<y.length-1;b++){var S=y[b],j=y[b+1];Math.abs(S.bottom-j.bottom)>2&&h.push((S.bottom+j.top)/2-s.top)}}h.push(s.bottom-s.top)}}function jc(e,n,s){if(e.line==n)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var i=0;i<e.rest.length;i++)if(e.rest[i]==n)return{map:e.measure.maps[i],cache:e.measure.caches[i]};for(var a=0;a<e.rest.length;a++)if(L(e.rest[a])>s)return{map:e.measure.maps[a],cache:e.measure.caches[a],before:!0}}}function op(e,n){n=xn(n);var s=L(n),i=e.display.externalMeasured=new wc(e.doc,n,s);i.lineN=s;var a=i.built=Bi(e,i);return i.text=a.pre,be(e.display.lineMeasure,a.pre),i}function ou(e,n,s,i){return jr(e,Ci(e,n),s,i)}function hl(e,n){if(n>=e.display.viewFrom&&n<e.display.viewTo)return e.display.view[ji(e,n)];var s=e.display.externalMeasured;if(s&&n>=s.lineN&&n<s.lineN+s.size)return s}function Ci(e,n){var s=L(n),i=hl(e,s);i&&!i.text?i=null:i&&i.changes&&(Sc(e,i,s,xl(e)),e.curOp.forceUpdate=!0),i||(i=op(e,n));var a=jc(i,n,s);return{line:n,view:i,rect:null,map:a.map,cache:a.cache,before:a.before,hasHeights:!1}}function jr(e,n,s,i,a){n.before&&(s=-1);var h=s+(i||""),y;return n.cache.hasOwnProperty(h)?y=n.cache[h]:(n.rect||(n.rect=n.view.text.getBoundingClientRect()),n.hasHeights||(ap(e,n.view,n.rect),n.hasHeights=!0),y=Ec(e,n,s,i),y.bogus||(n.cache[h]=y)),{left:y.left,right:y.right,top:a?y.rtop:y.top,bottom:a?y.rbottom:y.bottom}}var Nc={left:0,right:0,top:0,bottom:0};function ko(e,n,s){for(var i,a,h,y,b,S,j=0;j<e.length;j+=3)if(b=e[j],S=e[j+1],n<b?(a=0,h=1,y="left"):n<S?(a=n-b,h=a+1):(j==e.length-3||n==S&&e[j+3]>n)&&(h=S-b,a=h-1,n>=S&&(y="right")),a!=null){if(i=e[j+2],b==S&&s==(i.insertLeft?"left":"right")&&(y=s),s=="left"&&a==0)for(;j&&e[j-2]==e[j-3]&&e[j-1].insertLeft;)i=e[(j-=3)+2],y="left";if(s=="right"&&a==S-b)for(;j<e.length-3&&e[j+3]==e[j+4]&&!e[j+5].insertLeft;)i=e[(j+=3)+2],y="right";break}return{node:i,start:a,end:h,collapse:y,coverStart:b,coverEnd:S}}function lp(e,n){var s=Nc;if(n=="left")for(var i=0;i<e.length&&(s=e[i]).left==s.right;i++);else for(var a=e.length-1;a>=0&&(s=e[a]).left==s.right;a--);return s}function Ec(e,n,s,i){var a=ko(n.map,s,i),h=a.node,y=a.start,b=a.end,S=a.collapse,j;if(h.nodeType==3){for(var F=0;F<4;F++){for(;y&&yt(n.line.text.charAt(a.coverStart+y));)--y;for(;a.coverStart+b<a.coverEnd&&yt(n.line.text.charAt(a.coverStart+b));)++b;if(w&&C<9&&y==0&&b==a.coverEnd-a.coverStart?j=h.parentNode.getBoundingClientRect():j=lp(X(h,y,b).getClientRects(),i),j.left||j.right||y==0)break;b=y,y=y-1,S="right"}w&&C<11&&(j=lu(e.display.measure,j))}else{y>0&&(S=i="right");var G;e.options.lineWrapping&&(G=h.getClientRects()).length>1?j=G[i=="right"?G.length-1:0]:j=h.getBoundingClientRect()}if(w&&C<9&&!y&&(!j||!j.left&&!j.right)){var oe=h.parentNode.getClientRects()[0];oe?j={left:oe.left,right:oe.left+ms(e.display),top:oe.top,bottom:oe.bottom}:j=Nc}for(var re=j.top-n.rect.top,ye=j.bottom-n.rect.top,_e=(re+ye)/2,Pe=n.view.measure.heights,Te=0;Te<Pe.length-1&&!(_e<Pe[Te]);Te++);var He=Te?Pe[Te-1]:0,ze=Pe[Te],Ye={left:(S=="right"?j.right:j.left)-n.rect.left,right:(S=="left"?j.left:j.right)-n.rect.left,top:He,bottom:ze};return!j.left&&!j.right&&(Ye.bogus=!0),e.options.singleCursorHeightPerLine||(Ye.rtop=re,Ye.rbottom=ye),Ye}function lu(e,n){if(!window.screen||screen.logicalXDPI==null||screen.logicalXDPI==screen.deviceXDPI||!ka(e))return n;var s=screen.logicalXDPI/screen.deviceXDPI,i=screen.logicalYDPI/screen.deviceYDPI;return{left:n.left*s,right:n.right*s,top:n.top*i,bottom:n.bottom*i}}function fl(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var n=0;n<e.rest.length;n++)e.measure.caches[n]={}}function uu(e){e.display.externalMeasure=null,le(e.display.lineMeasure);for(var n=0;n<e.display.view.length;n++)fl(e.display.view[n])}function La(e){uu(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function cu(e){return P&&W?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function Pc(e){return P&&W?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function du(e){var n=xn(e),s=n.widgets,i=0;if(s)for(var a=0;a<s.length;++a)s[a].above&&(i+=Ui(s[a]));return i}function ml(e,n,s,i,a){if(!a){var h=du(n);s.top+=h,s.bottom+=h}if(i=="line")return s;i||(i="local");var y=Fe(n);if(i=="local"?y+=wo(e.display):y-=e.display.viewOffset,i=="page"||i=="window"){var b=e.display.lineSpace.getBoundingClientRect();y+=b.top+(i=="window"?0:Pc(Ce(e)));var S=b.left+(i=="window"?0:cu(Ce(e)));s.left+=S,s.right+=S}return s.top+=y,s.bottom+=y,s}function Lc(e,n,s){if(s=="div")return n;var i=n.left,a=n.top;if(s=="page")i-=cu(Ce(e)),a-=Pc(Ce(e));else if(s=="local"||!s){var h=e.display.sizer.getBoundingClientRect();i+=h.left,a+=h.top}var y=e.display.lineSpace.getBoundingClientRect();return{left:i-y.left,top:a-y.top}}function gl(e,n,s,i,a){return i||(i=Ve(e.doc,n.line)),ml(e,i,ou(e,i,n.ch,a),s)}function _n(e,n,s,i,a,h){i=i||Ve(e.doc,n.line),a||(a=Ci(e,i));function y(ye,_e){var Pe=jr(e,a,ye,_e?"right":"left",h);return _e?Pe.left=Pe.right:Pe.right=Pe.left,ml(e,i,Pe,s)}var b=wt(i,e.doc.direction),S=n.ch,j=n.sticky;if(S>=i.text.length?(S=i.text.length,j="before"):S<=0&&(S=0,j="after"),!b)return y(j=="before"?S-1:S,j=="before");function F(ye,_e,Pe){var Te=b[_e],He=Te.level==1;return y(Pe?ye-1:ye,He!=Pe)}var G=Ar(b,S,j),oe=Lr,re=F(S,G,j=="before");return oe!=null&&(re.other=F(S,oe,j!="before")),re}function Aa(e,n){var s=0;n=gt(e.doc,n),e.options.lineWrapping||(s=ms(e.display)*n.ch);var i=Ve(e.doc,n.line),a=Fe(i)+wo(e.display);return{left:s,right:s,top:a,bottom:a+i.height}}function yl(e,n,s,i,a){var h=de(e,n,s);return h.xRel=a,i&&(h.outside=i),h}function vl(e,n,s){var i=e.doc;if(s+=e.display.viewOffset,s<0)return yl(i.first,0,null,-1,-1);var a=K(i,s),h=i.first+i.size-1;if(a>h)return yl(i.first+i.size-1,Ve(i,h).text.length,null,1,1);n<0&&(n=0);for(var y=Ve(i,a);;){var b=up(e,y,a,n,s),S=Bs(y,b.ch+(b.xRel>0||b.outside>0?1:0));if(!S)return b;var j=S.find(1);if(j.line==a)return j;y=Ve(i,a=j.line)}}function pu(e,n,s,i){i-=du(n);var a=n.text.length,h=Nn(function(y){return jr(e,s,y-1).bottom<=i},a,0);return a=Nn(function(y){return jr(e,s,y).top>i},h,a),{begin:h,end:a}}function hu(e,n,s,i){s||(s=Ci(e,n));var a=ml(e,n,jr(e,s,i),"line").top;return pu(e,n,s,a)}function So(e,n,s,i){return e.bottom<=s?!1:e.top>s?!0:(i?e.left:e.right)>n}function up(e,n,s,i,a){a-=Fe(n);var h=Ci(e,n),y=du(n),b=0,S=n.text.length,j=!0,F=wt(n,e.doc.direction);if(F){var G=(e.options.lineWrapping?Ra:cp)(e,n,s,h,F,i,a);j=G.level!=1,b=j?G.from:G.to-1,S=j?G.to:G.from-1}var oe=null,re=null,ye=Nn(function(pt){var Je=jr(e,h,pt);return Je.top+=y,Je.bottom+=y,So(Je,i,a,!1)?(Je.top<=a&&Je.left<=i&&(oe=pt,re=Je),!0):!1},b,S),_e,Pe,Te=!1;if(re){var He=i-re.left<re.right-i,ze=He==j;ye=oe+(ze?0:1),Pe=ze?"after":"before",_e=He?re.left:re.right}else{!j&&(ye==S||ye==b)&&ye++,Pe=ye==0?"after":ye==n.text.length?"before":jr(e,h,ye-(j?1:0)).bottom+y<=a==j?"after":"before";var Ye=_n(e,de(s,ye,Pe),"line",n,h);_e=Ye.left,Te=a<Ye.top?-1:a>=Ye.bottom?1:0}return ye=Kt(n.text,ye,1),yl(s,ye,Pe,Te,i-_e)}function cp(e,n,s,i,a,h,y){var b=Nn(function(G){var oe=a[G],re=oe.level!=1;return So(_n(e,de(s,re?oe.to:oe.from,re?"before":"after"),"line",n,i),h,y,!0)},0,a.length-1),S=a[b];if(b>0){var j=S.level!=1,F=_n(e,de(s,j?S.from:S.to,j?"after":"before"),"line",n,i);So(F,h,y,!0)&&F.top>y&&(S=a[b-1])}return S}function Ra(e,n,s,i,a,h,y){var b=pu(e,n,i,y),S=b.begin,j=b.end;/\s/.test(n.text.charAt(j-1))&&j--;for(var F=null,G=null,oe=0;oe<a.length;oe++){var re=a[oe];if(!(re.from>=j||re.to<=S)){var ye=re.level!=1,_e=jr(e,i,ye?Math.min(j,re.to)-1:Math.max(S,re.from)).right,Pe=_e<h?h-_e+1e9:_e-h;(!F||G>Pe)&&(F=re,G=Pe)}}return F||(F=a[a.length-1]),F.from<S&&(F={from:S,to:F.to,level:F.level}),F.to>j&&(F={from:F.from,to:j,level:F.level}),F}var $i;function Ti(e){if(e.cachedTextHeight!=null)return e.cachedTextHeight;if($i==null){$i=A("pre",null,"CodeMirror-line-like");for(var n=0;n<49;++n)$i.appendChild(document.createTextNode("x")),$i.appendChild(A("br"));$i.appendChild(document.createTextNode("x"))}be(e.measure,$i);var s=$i.offsetHeight/50;return s>3&&(e.cachedTextHeight=s),le(e.measure),s||1}function ms(e){if(e.cachedCharWidth!=null)return e.cachedCharWidth;var n=A("span","xxxxxxxxxx"),s=A("pre",[n],"CodeMirror-line-like");be(e.measure,s);var i=n.getBoundingClientRect(),a=(i.right-i.left)/10;return a>2&&(e.cachedCharWidth=a),a||10}function xl(e){for(var n=e.display,s={},i={},a=n.gutters.clientLeft,h=n.gutters.firstChild,y=0;h;h=h.nextSibling,++y){var b=e.display.gutterSpecs[y].className;s[b]=h.offsetLeft+h.clientLeft+a,i[b]=h.clientWidth}return{fixedPos:Ia(n),gutterTotalWidth:n.gutters.offsetWidth,gutterLeft:s,gutterWidth:i,wrapperWidth:n.wrapper.clientWidth}}function Ia(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function qs(e){var n=Ti(e.display),s=e.options.lineWrapping,i=s&&Math.max(5,e.display.scroller.clientWidth/ms(e.display)-3);return function(a){if(pe(e.doc,a))return 0;var h=0;if(a.widgets)for(var y=0;y<a.widgets.length;y++)a.widgets[y].height&&(h+=a.widgets[y].height);return s?h+(Math.ceil(a.text.length/i)||1)*n:h+n}}function _o(e){var n=e.doc,s=qs(e);n.iter(function(i){var a=s(i);a!=i.height&&Mn(i,a)})}function gs(e,n,s,i){var a=e.display;if(!s&&vi(n).getAttribute("cm-not-content")=="true")return null;var h,y,b=a.lineSpace.getBoundingClientRect();try{h=n.clientX-b.left,y=n.clientY-b.top}catch{return null}var S=vl(e,h,y),j;if(i&&S.xRel>0&&(j=Ve(e.doc,S.line).text).length==S.ch){var F=Re(j,j.length,e.options.tabSize)-j.length;S=de(S.line,Math.max(0,Math.round((h-au(e.display).left)/ms(e.display))-F))}return S}function ji(e,n){if(n>=e.display.viewTo||(n-=e.display.viewFrom,n<0))return null;for(var s=e.display.view,i=0;i<s.length;i++)if(n-=s[i].size,n<0)return i}function ar(e,n,s,i){n==null&&(n=e.doc.first),s==null&&(s=e.doc.first+e.doc.size),i||(i=0);var a=e.display;if(i&&s<a.viewTo&&(a.updateLineNumbers==null||a.updateLineNumbers>n)&&(a.updateLineNumbers=n),e.curOp.viewChanged=!0,n>=a.viewTo)En&&I(e.doc,n)<a.viewTo&&Gi(e);else if(s<=a.viewFrom)En&&se(e.doc,s+i)>a.viewFrom?Gi(e):(a.viewFrom+=i,a.viewTo+=i);else if(n<=a.viewFrom&&s>=a.viewTo)Gi(e);else if(n<=a.viewFrom){var h=Co(e,s,s+i,1);h?(a.view=a.view.slice(h.index),a.viewFrom=h.lineN,a.viewTo+=i):Gi(e)}else if(s>=a.viewTo){var y=Co(e,n,n,-1);y?(a.view=a.view.slice(0,y.index),a.viewTo=y.lineN):Gi(e)}else{var b=Co(e,n,n,-1),S=Co(e,s,s+i,1);b&&S?(a.view=a.view.slice(0,b.index).concat(dl(e,b.lineN,S.lineN)).concat(a.view.slice(S.index)),a.viewTo+=i):Gi(e)}var j=a.externalMeasured;j&&(s<j.lineN?j.lineN+=i:n<j.lineN+j.size&&(a.externalMeasured=null))}function Ki(e,n,s){e.curOp.viewChanged=!0;var i=e.display,a=e.display.externalMeasured;if(a&&n>=a.lineN&&n<a.lineN+a.size&&(i.externalMeasured=null),!(n<i.viewFrom||n>=i.viewTo)){var h=i.view[ji(e,n)];if(h.node!=null){var y=h.changes||(h.changes=[]);Ge(y,s)==-1&&y.push(s)}}}function Gi(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function Co(e,n,s,i){var a=ji(e,n),h,y=e.display.view;if(!En||s==e.doc.first+e.doc.size)return{index:a,lineN:s};for(var b=e.display.viewFrom,S=0;S<a;S++)b+=y[S].size;if(b!=n){if(i>0){if(a==y.length-1)return null;h=b+y[a].size-n,a++}else h=b-n;n+=h,s+=h}for(;I(e.doc,s)!=s;){if(a==(i<0?0:y.length-1))return null;s+=i*y[a-(i<0?1:0)].size,a+=i}return{index:a,lineN:s}}function Ac(e,n,s){var i=e.display,a=i.view;a.length==0||n>=i.viewTo||s<=i.viewFrom?(i.view=dl(e,n,s),i.viewFrom=n):(i.viewFrom>n?i.view=dl(e,n,i.viewFrom).concat(i.view):i.viewFrom<n&&(i.view=i.view.slice(ji(e,n))),i.viewFrom=n,i.viewTo<s?i.view=i.view.concat(dl(e,i.viewTo,s)):i.viewTo>s&&(i.view=i.view.slice(0,ji(e,s)))),i.viewTo=s}function fu(e){for(var n=e.display.view,s=0,i=0;i<n.length;i++){var a=n[i];!a.hidden&&(!a.node||a.changes)&&++s}return s}function Gr(e){e.display.input.showSelection(e.display.input.prepareSelection())}function bl(e,n){n===void 0&&(n=!0);var s=e.doc,i={},a=i.cursors=document.createDocumentFragment(),h=i.selection=document.createDocumentFragment(),y=e.options.$customCursor;y&&(n=!0);for(var b=0;b<s.sel.ranges.length;b++)if(!(!n&&b==s.sel.primIndex)){var S=s.sel.ranges[b];if(!(S.from().line>=e.display.viewTo||S.to().line<e.display.viewFrom)){var j=S.empty();if(y){var F=y(e,S);F&&To(e,F,a)}else(j||e.options.showCursorWhenSelecting)&&To(e,S.head,a);j||dp(e,S,h)}}return i}function To(e,n,s){var i=_n(e,n,"div",null,null,!e.options.singleCursorHeightPerLine),a=s.appendChild(A("div"," ","CodeMirror-cursor"));if(a.style.left=i.left+"px",a.style.top=i.top+"px",a.style.height=Math.max(0,i.bottom-i.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var h=gl(e,n,"div",null,null),y=h.right-h.left;a.style.width=(y>0?y:e.defaultCharWidth())+"px"}if(i.other){var b=s.appendChild(A("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));b.style.display="",b.style.left=i.other.left+"px",b.style.top=i.other.top+"px",b.style.height=(i.other.bottom-i.other.top)*.85+"px"}}function wl(e,n){return e.top-n.top||e.left-n.left}function dp(e,n,s){var i=e.display,a=e.doc,h=document.createDocumentFragment(),y=au(e.display),b=y.left,S=Math.max(i.sizerWidth,hs(e)-i.sizer.offsetLeft)-y.right,j=a.direction=="ltr";function F(ze,Ye,pt,Je){Ye<0&&(Ye=0),Ye=Math.round(Ye),Je=Math.round(Je),h.appendChild(A("div",null,"CodeMirror-selected","position: absolute; left: "+ze+`px;
                             top: `+Ye+"px; width: "+(pt??S-ze)+`px;
                             height: `+(Je-Ye)+"px"))}function G(ze,Ye,pt){var Je=Ve(a,ze),St=Je.text.length,Et,Un;function an(wn,xr){return gl(e,de(ze,wn),"div",Je,xr)}function vr(wn,xr,Tn){var kn=hu(e,Je,null,wn),Dt=xr=="ltr"==(Tn=="after")?"left":"right",ft=Tn=="after"?kn.begin:kn.end-(/\s/.test(Je.text.charAt(kn.end-1))?2:1);return an(ft,Dt)[Dt]}var ur=wt(Je,a.direction);return Zn(ur,Ye||0,pt??St,function(wn,xr,Tn,kn){var Dt=Tn=="ltr",ft=an(wn,Dt?"left":"right"),Mt=an(xr-1,Dt?"right":"left"),on=Ye==null&&wn==0,dn=pt==null&&xr==St,$t=kn==0,br=!ur||kn==ur.length-1;if(Mt.top-ft.top<=3){var Pt=(j?on:dn)&&$t,ha=(j?dn:on)&&br,wr=Pt?b:(Dt?ft:Mt).left,Di=ha?S:(Dt?Mt:ft).right;F(wr,ft.top,Di-wr,ft.bottom)}else{var es,An,qn,Jo;Dt?(es=j&&on&&$t?b:ft.left,An=j?S:vr(wn,Tn,"before"),qn=j?b:vr(xr,Tn,"after"),Jo=j&&dn&&br?S:Mt.right):(es=j?vr(wn,Tn,"before"):b,An=!j&&on&&$t?S:ft.right,qn=!j&&dn&&br?b:Mt.left,Jo=j?vr(xr,Tn,"after"):S),F(es,ft.top,An-es,ft.bottom),ft.bottom<Mt.top&&F(b,ft.bottom,null,Mt.top),F(qn,Mt.top,Jo-qn,Mt.bottom)}(!Et||wl(ft,Et)<0)&&(Et=ft),wl(Mt,Et)<0&&(Et=Mt),(!Un||wl(ft,Un)<0)&&(Un=ft),wl(Mt,Un)<0&&(Un=Mt)}),{start:Et,end:Un}}var oe=n.from(),re=n.to();if(oe.line==re.line)G(oe.line,oe.ch,re.ch);else{var ye=Ve(a,oe.line),_e=Ve(a,re.line),Pe=xn(ye)==xn(_e),Te=G(oe.line,oe.ch,Pe?ye.text.length+1:null).end,He=G(re.line,Pe?0:null,re.ch).start;Pe&&(Te.top<He.top-2?(F(Te.right,Te.top,null,Te.bottom),F(b,He.top,He.left,He.bottom)):F(Te.right,Te.top,He.left-Te.right,Te.bottom)),Te.bottom<He.top&&F(b,Te.bottom,null,He.top)}s.appendChild(h)}function $s(e){if(e.state.focused){var n=e.display;clearInterval(n.blinker);var s=!0;n.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?n.blinker=setInterval(function(){e.hasFocus()||Ht(e),n.cursorDiv.style.visibility=(s=!s)?"":"hidden"},e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(n.cursorDiv.style.visibility="hidden")}}function Rc(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||Sl(e))}function kl(e){e.state.delayingBlurEvent=!0,setTimeout(function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&Ht(e))},100)}function Sl(e,n){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),e.options.readOnly!="nocursor"&&(e.state.focused||(zt(e,"focus",e,n),e.state.focused=!0,H(e.display.wrapper,"CodeMirror-focused"),!e.curOp&&e.display.selForContextMenu!=e.doc.sel&&(e.display.input.reset(),N&&setTimeout(function(){return e.display.input.reset(!0)},20)),e.display.input.receivedFocus()),$s(e))}function Ht(e,n){e.state.delayingBlurEvent||(e.state.focused&&(zt(e,"blur",e,n),e.state.focused=!1,De(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout(function(){e.state.focused||(e.display.shift=!1)},150))}function Oa(e){for(var n=e.display,s=n.lineDiv.offsetTop,i=Math.max(0,n.scroller.getBoundingClientRect().top),a=n.lineDiv.getBoundingClientRect().top,h=0,y=0;y<n.view.length;y++){var b=n.view[y],S=e.options.lineWrapping,j=void 0,F=0;if(!b.hidden){if(a+=b.line.height,w&&C<8){var G=b.node.offsetTop+b.node.offsetHeight;j=G-s,s=G}else{var oe=b.node.getBoundingClientRect();j=oe.bottom-oe.top,!S&&b.text.firstChild&&(F=b.text.firstChild.getBoundingClientRect().right-oe.left-1)}var re=b.line.height-j;if((re>.005||re<-.005)&&(a<i&&(h-=re),Mn(b.line,j),jo(b.line),b.rest))for(var ye=0;ye<b.rest.length;ye++)jo(b.rest[ye]);if(F>e.display.sizerWidth){var _e=Math.ceil(F/ms(e.display));_e>e.display.maxLineLength&&(e.display.maxLineLength=_e,e.display.maxLine=b.line,e.display.maxLineChanged=!0)}}}Math.abs(h)>2&&(n.scroller.scrollTop+=h)}function jo(e){if(e.widgets)for(var n=0;n<e.widgets.length;++n){var s=e.widgets[n],i=s.node.parentNode;i&&(s.height=i.offsetHeight)}}function ys(e,n,s){var i=s&&s.top!=null?Math.max(0,s.top):e.scroller.scrollTop;i=Math.floor(i-wo(e));var a=s&&s.bottom!=null?s.bottom:i+e.wrapper.clientHeight,h=K(n,i),y=K(n,a);if(s&&s.ensure){var b=s.ensure.from.line,S=s.ensure.to.line;b<h?(h=b,y=K(n,Fe(Ve(n,b))+e.wrapper.clientHeight)):Math.min(S,n.lastLine())>=y&&(h=K(n,Fe(Ve(n,S))-e.wrapper.clientHeight),y=S)}return{from:h,to:Math.max(y,h+1)}}function Ic(e,n){if(!Vt(e,"scrollCursorIntoView")){var s=e.display,i=s.sizer.getBoundingClientRect(),a=null,h=s.wrapper.ownerDocument;if(n.top+i.top<0?a=!0:n.bottom+i.top>(h.defaultView.innerHeight||h.documentElement.clientHeight)&&(a=!1),a!=null&&!O){var y=A("div","​",null,`position: absolute;
                         top: `+(n.top-s.viewOffset-wo(e.display))+`px;
                         height: `+(n.bottom-n.top+li(e)+s.barHeight)+`px;
                         left: `+n.left+"px; width: "+Math.max(2,n.right-n.left)+"px;");e.display.lineSpace.appendChild(y),y.scrollIntoView(a),e.display.lineSpace.removeChild(y)}}}function mu(e,n,s,i){i==null&&(i=0);var a;!e.options.lineWrapping&&n==s&&(s=n.sticky=="before"?de(n.line,n.ch+1,"before"):n,n=n.ch?de(n.line,n.sticky=="before"?n.ch-1:n.ch,"after"):n);for(var h=0;h<5;h++){var y=!1,b=_n(e,n),S=!s||s==n?b:_n(e,s);a={left:Math.min(b.left,S.left),top:Math.min(b.top,S.top)-i,right:Math.max(b.left,S.left),bottom:Math.max(b.bottom,S.bottom)+i};var j=Da(e,a),F=e.doc.scrollTop,G=e.doc.scrollLeft;if(j.scrollTop!=null&&(xs(e,j.scrollTop),Math.abs(e.doc.scrollTop-F)>1&&(y=!0)),j.scrollLeft!=null&&(Yi(e,j.scrollLeft),Math.abs(e.doc.scrollLeft-G)>1&&(y=!0)),!y)break}return a}function No(e,n){var s=Da(e,n);s.scrollTop!=null&&xs(e,s.scrollTop),s.scrollLeft!=null&&Yi(e,s.scrollLeft)}function Da(e,n){var s=e.display,i=Ti(e.display);n.top<0&&(n.top=0);var a=e.curOp&&e.curOp.scrollTop!=null?e.curOp.scrollTop:s.scroller.scrollTop,h=fs(e),y={};n.bottom-n.top>h&&(n.bottom=n.top+h);var b=e.doc.height+pl(s),S=n.top<i,j=n.bottom>b-i;if(n.top<a)y.scrollTop=S?0:n.top;else if(n.bottom>a+h){var F=Math.min(n.top,(j?b:n.bottom)-h);F!=a&&(y.scrollTop=F)}var G=e.options.fixedGutter?0:s.gutters.offsetWidth,oe=e.curOp&&e.curOp.scrollLeft!=null?e.curOp.scrollLeft:s.scroller.scrollLeft-G,re=hs(e)-s.gutters.offsetWidth,ye=n.right-n.left>re;return ye&&(n.right=n.left+re),n.left<10?y.scrollLeft=0:n.left<oe?y.scrollLeft=Math.max(0,n.left+G-(ye?0:10)):n.right>re+oe-3&&(y.scrollLeft=n.right+(ye?0:10)-re),y}function vs(e,n){n!=null&&(Po(e),e.curOp.scrollTop=(e.curOp.scrollTop==null?e.doc.scrollTop:e.curOp.scrollTop)+n)}function Ks(e){Po(e);var n=e.getCursor();e.curOp.scrollToPos={from:n,to:n,margin:e.options.cursorScrollMargin}}function Eo(e,n,s){(n!=null||s!=null)&&Po(e),n!=null&&(e.curOp.scrollLeft=n),s!=null&&(e.curOp.scrollTop=s)}function pp(e,n){Po(e),e.curOp.scrollToPos=n}function Po(e){var n=e.curOp.scrollToPos;if(n){e.curOp.scrollToPos=null;var s=Aa(e,n.from),i=Aa(e,n.to);Lo(e,s,i,n.margin)}}function Lo(e,n,s,i){var a=Da(e,{left:Math.min(n.left,s.left),top:Math.min(n.top,s.top)-i,right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)+i});Eo(e,a.scrollLeft,a.scrollTop)}function xs(e,n){Math.abs(e.doc.scrollTop-n)<2||(m||Xi(e,{top:n}),_l(e,n,!0),m&&Xi(e),Vs(e,100))}function _l(e,n,s){n=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,n)),!(e.display.scroller.scrollTop==n&&!s)&&(e.doc.scrollTop=n,e.display.scrollbars.setScrollTop(n),e.display.scroller.scrollTop!=n&&(e.display.scroller.scrollTop=n))}function Yi(e,n,s,i){n=Math.max(0,Math.min(n,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),!((s?n==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-n)<2)&&!i)&&(e.doc.scrollLeft=n,yu(e),e.display.scroller.scrollLeft!=n&&(e.display.scroller.scrollLeft=n),e.display.scrollbars.setScrollLeft(n))}function Gs(e){var n=e.display,s=n.gutters.offsetWidth,i=Math.round(e.doc.height+pl(e.display));return{clientHeight:n.scroller.clientHeight,viewHeight:n.wrapper.clientHeight,scrollWidth:n.scroller.scrollWidth,clientWidth:n.scroller.clientWidth,viewWidth:n.wrapper.clientWidth,barLeft:e.options.fixedGutter?s:0,docHeight:i,scrollHeight:i+li(e)+n.barHeight,nativeBarWidth:n.nativeBarWidth,gutterWidth:s}}var Vi=function(e,n,s){this.cm=s;var i=this.vert=A("div",[A("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),a=this.horiz=A("div",[A("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");i.tabIndex=a.tabIndex=-1,e(i),e(a),st(i,"scroll",function(){i.clientHeight&&n(i.scrollTop,"vertical")}),st(a,"scroll",function(){a.clientWidth&&n(a.scrollLeft,"horizontal")}),this.checkedZeroWidth=!1,w&&C<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};Vi.prototype.update=function(e){var n=e.scrollWidth>e.clientWidth+1,s=e.scrollHeight>e.clientHeight+1,i=e.nativeBarWidth;if(s){this.vert.style.display="block",this.vert.style.bottom=n?i+"px":"0";var a=e.viewHeight-(n?i:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+a)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(n){this.horiz.style.display="block",this.horiz.style.right=s?i+"px":"0",this.horiz.style.left=e.barLeft+"px";var h=e.viewWidth-e.barLeft-(s?i:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+h)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(i==0&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:s?i:0,bottom:n?i:0}},Vi.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},Vi.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},Vi.prototype.zeroWidthHack=function(){var e=q&&!Q?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new et,this.disableVert=new et},Vi.prototype.enableZeroWidthBar=function(e,n,s){e.style.visibility="";function i(){var a=e.getBoundingClientRect(),h=s=="vert"?document.elementFromPoint(a.right-1,(a.top+a.bottom)/2):document.elementFromPoint((a.right+a.left)/2,a.bottom-1);h!=e?e.style.visibility="hidden":n.set(1e3,i)}n.set(1e3,i)},Vi.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var Ao=function(){};Ao.prototype.update=function(){return{bottom:0,right:0}},Ao.prototype.setScrollLeft=function(){},Ao.prototype.setScrollTop=function(){},Ao.prototype.clear=function(){};function Ys(e,n){n||(n=Gs(e));var s=e.display.barWidth,i=e.display.barHeight;Oc(e,n);for(var a=0;a<4&&s!=e.display.barWidth||i!=e.display.barHeight;a++)s!=e.display.barWidth&&e.options.lineWrapping&&Oa(e),Oc(e,Gs(e)),s=e.display.barWidth,i=e.display.barHeight}function Oc(e,n){var s=e.display,i=s.scrollbars.update(n);s.sizer.style.paddingRight=(s.barWidth=i.right)+"px",s.sizer.style.paddingBottom=(s.barHeight=i.bottom)+"px",s.heightForcer.style.borderBottom=i.bottom+"px solid transparent",i.right&&i.bottom?(s.scrollbarFiller.style.display="block",s.scrollbarFiller.style.height=i.bottom+"px",s.scrollbarFiller.style.width=i.right+"px"):s.scrollbarFiller.style.display="",i.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(s.gutterFiller.style.display="block",s.gutterFiller.style.height=i.bottom+"px",s.gutterFiller.style.width=n.gutterWidth+"px"):s.gutterFiller.style.display=""}var Dc={native:Vi,null:Ao};function Cl(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&De(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new Dc[e.options.scrollbarStyle](function(n){e.display.wrapper.insertBefore(n,e.display.scrollbarFiller),st(n,"mousedown",function(){e.state.focused&&setTimeout(function(){return e.display.input.focus()},0)}),n.setAttribute("cm-not-content","true")},function(n,s){s=="horizontal"?Yi(e,n):xs(e,n)},e),e.display.scrollbars.addClass&&H(e.display.wrapper,e.display.scrollbars.addClass)}var bs=0;function ws(e){e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++bs,markArrays:null},kc(e.curOp)}function Yr(e){var n=e.curOp;n&&tp(n,function(s){for(var i=0;i<s.ops.length;i++)s.ops[i].cm.curOp=null;Ni(s)})}function Ni(e){for(var n=e.ops,s=0;s<n.length;s++)Ro(n[s]);for(var i=0;i<n.length;i++)Ji(n[i]);for(var a=0;a<n.length;a++)gu(n[a]);for(var h=0;h<n.length;h++)hp(n[h]);for(var y=0;y<n.length;y++)fp(n[y])}function Ro(e){var n=e.cm,s=n.display;rn(n),e.updateMaxLine&&ut(n),e.mustUpdate=e.viewChanged||e.forceUpdate||e.scrollTop!=null||e.scrollToPos&&(e.scrollToPos.from.line<s.viewFrom||e.scrollToPos.to.line>=s.viewTo)||s.maxLineChanged&&n.options.lineWrapping,e.update=e.mustUpdate&&new ui(n,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function Ji(e){e.updatedDisplay=e.mustUpdate&&Jn(e.cm,e.update)}function gu(e){var n=e.cm,s=n.display;e.updatedDisplay&&Oa(n),e.barMeasure=Gs(n),s.maxLineChanged&&!n.options.lineWrapping&&(e.adjustWidthTo=ou(n,s.maxLine,s.maxLine.text.length).left+3,n.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(s.scroller.clientWidth,s.sizer.offsetLeft+e.adjustWidthTo+li(n)+n.display.barWidth),e.maxScrollLeft=Math.max(0,s.sizer.offsetLeft+e.adjustWidthTo-hs(n))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=s.input.prepareSelection())}function hp(e){var n=e.cm;e.adjustWidthTo!=null&&(n.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<n.doc.scrollLeft&&Yi(n,Math.min(n.display.scroller.scrollLeft,e.maxScrollLeft),!0),n.display.maxLineChanged=!1);var s=e.focus&&e.focus==E(Ae(n));e.preparedSelection&&n.display.input.showSelection(e.preparedSelection,s),(e.updatedDisplay||e.startHeight!=n.doc.height)&&Ys(n,e.barMeasure),e.updatedDisplay&&Fa(n,e.barMeasure),e.selectionChanged&&$s(n),n.state.focused&&e.updateInput&&n.display.input.reset(e.typing),s&&Rc(e.cm)}function fp(e){var n=e.cm,s=n.display,i=n.doc;if(e.updatedDisplay&&fr(n,e.update),s.wheelStartX!=null&&(e.scrollTop!=null||e.scrollLeft!=null||e.scrollToPos)&&(s.wheelStartX=s.wheelStartY=null),e.scrollTop!=null&&_l(n,e.scrollTop,e.forceScroll),e.scrollLeft!=null&&Yi(n,e.scrollLeft,!0,!0),e.scrollToPos){var a=mu(n,gt(i,e.scrollToPos.from),gt(i,e.scrollToPos.to),e.scrollToPos.margin);Ic(n,a)}var h=e.maybeHiddenMarkers,y=e.maybeUnhiddenMarkers;if(h)for(var b=0;b<h.length;++b)h[b].lines.length||zt(h[b],"hide");if(y)for(var S=0;S<y.length;++S)y[S].lines.length&&zt(y[S],"unhide");s.wrapper.offsetHeight&&(i.scrollTop=n.display.scroller.scrollTop),e.changeObjs&&zt(n,"changes",n,e.changeObjs),e.update&&e.update.finish()}function Pn(e,n){if(e.curOp)return n();ws(e);try{return n()}finally{Yr(e)}}function fn(e,n){return function(){if(e.curOp)return n.apply(e,arguments);ws(e);try{return n.apply(e,arguments)}finally{Yr(e)}}}function Cn(e){return function(){if(this.curOp)return e.apply(this,arguments);ws(this);try{return e.apply(this,arguments)}finally{Yr(this)}}}function bn(e){return function(){var n=this.cm;if(!n||n.curOp)return e.apply(this,arguments);ws(n);try{return e.apply(this,arguments)}finally{Yr(n)}}}function Vs(e,n){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(n,Oe(Ma,e))}function Ma(e){var n=e.doc;if(!(n.highlightFrontier>=e.display.viewTo)){var s=+new Date+e.options.workTime,i=At(e,n.highlightFrontier),a=[];n.iter(i.line,Math.min(n.first+n.size,e.display.viewTo+500),function(h){if(i.line>=e.display.viewFrom){var y=h.styles,b=h.text.length>e.options.maxHighlightLength?mt(n.mode,i.state):null,S=ul(e,h,i,!0);b&&(i.state=b),h.styles=S.styles;var j=h.styleClasses,F=S.classes;F?h.styleClasses=F:j&&(h.styleClasses=null);for(var G=!y||y.length!=h.styles.length||j!=F&&(!j||!F||j.bgClass!=F.bgClass||j.textClass!=F.textClass),oe=0;!G&&oe<y.length;++oe)G=y[oe]!=h.styles[oe];G&&a.push(i.line),h.stateAfter=i.save(),i.nextLine()}else h.text.length<=e.options.maxHighlightLength&&Ds(e,h.text,i),h.stateAfter=i.line%5==0?i.save():null,i.nextLine();if(+new Date>s)return Vs(e,e.options.workDelay),!0}),n.highlightFrontier=i.line,n.modeFrontier=Math.max(n.modeFrontier,i.line),a.length&&Pn(e,function(){for(var h=0;h<a.length;h++)Ki(e,a[h],"text")})}}var ui=function(e,n,s){var i=e.display;this.viewport=n,this.visible=ys(i,e.doc,n),this.editorIsHidden=!i.wrapper.offsetWidth,this.wrapperHeight=i.wrapper.clientHeight,this.wrapperWidth=i.wrapper.clientWidth,this.oldDisplayWidth=hs(e),this.force=s,this.dims=xl(e),this.events=[]};ui.prototype.signal=function(e,n){In(e,n)&&this.events.push(arguments)},ui.prototype.finish=function(){for(var e=0;e<this.events.length;e++)zt.apply(null,this.events[e])};function rn(e){var n=e.display;!n.scrollbarsClipped&&n.scroller.offsetWidth&&(n.nativeBarWidth=n.scroller.offsetWidth-n.scroller.clientWidth,n.heightForcer.style.height=li(e)+"px",n.sizer.style.marginBottom=-n.nativeBarWidth+"px",n.sizer.style.borderRightWidth=li(e)+"px",n.scrollbarsClipped=!0)}function en(e){if(e.hasFocus())return null;var n=E(Ae(e));if(!n||!T(e.display.lineDiv,n))return null;var s={activeElt:n};if(window.getSelection){var i=Ie(e).getSelection();i.anchorNode&&i.extend&&T(e.display.lineDiv,i.anchorNode)&&(s.anchorNode=i.anchorNode,s.anchorOffset=i.anchorOffset,s.focusNode=i.focusNode,s.focusOffset=i.focusOffset)}return s}function ks(e){if(!(!e||!e.activeElt||e.activeElt==E($e(e.activeElt)))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&T(document.body,e.anchorNode)&&T(document.body,e.focusNode))){var n=e.activeElt.ownerDocument,s=n.defaultView.getSelection(),i=n.createRange();i.setEnd(e.anchorNode,e.anchorOffset),i.collapse(!1),s.removeAllRanges(),s.addRange(i),s.extend(e.focusNode,e.focusOffset)}}function Jn(e,n){var s=e.display,i=e.doc;if(n.editorIsHidden)return Gi(e),!1;if(!n.force&&n.visible.from>=s.viewFrom&&n.visible.to<=s.viewTo&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo)&&s.renderedView==s.view&&fu(e)==0)return!1;vu(e)&&(Gi(e),n.dims=xl(e));var a=i.first+i.size,h=Math.max(n.visible.from-e.options.viewportMargin,i.first),y=Math.min(a,n.visible.to+e.options.viewportMargin);s.viewFrom<h&&h-s.viewFrom<20&&(h=Math.max(i.first,s.viewFrom)),s.viewTo>y&&s.viewTo-y<20&&(y=Math.min(a,s.viewTo)),En&&(h=I(e.doc,h),y=se(e.doc,y));var b=h!=s.viewFrom||y!=s.viewTo||s.lastWrapHeight!=n.wrapperHeight||s.lastWrapWidth!=n.wrapperWidth;Ac(e,h,y),s.viewOffset=Fe(Ve(e.doc,s.viewFrom)),e.display.mover.style.top=s.viewOffset+"px";var S=fu(e);if(!b&&S==0&&!n.force&&s.renderedView==s.view&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo))return!1;var j=en(e);return S>4&&(s.lineDiv.style.display="none"),za(e,s.updateLineNumbers,n.dims),S>4&&(s.lineDiv.style.display=""),s.renderedView=s.view,ks(j),le(s.cursorDiv),le(s.selectionDiv),s.gutters.style.height=s.sizer.style.minHeight=0,b&&(s.lastWrapHeight=n.wrapperHeight,s.lastWrapWidth=n.wrapperWidth,Vs(e,400)),s.updateLineNumbers=null,!0}function fr(e,n){for(var s=n.viewport,i=!0;;i=!1){if(!i||!e.options.lineWrapping||n.oldDisplayWidth==hs(e)){if(s&&s.top!=null&&(s={top:Math.min(e.doc.height+pl(e.display)-fs(e),s.top)}),n.visible=ys(e.display,e.doc,s),n.visible.from>=e.display.viewFrom&&n.visible.to<=e.display.viewTo)break}else i&&(n.visible=ys(e.display,e.doc,s));if(!Jn(e,n))break;Oa(e);var a=Gs(e);Gr(e),Ys(e,a),Fa(e,a),n.force=!1}n.signal(e,"update",e),(e.display.viewFrom!=e.display.reportedViewFrom||e.display.viewTo!=e.display.reportedViewTo)&&(n.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function Xi(e,n){var s=new ui(e,n);if(Jn(e,s)){Oa(e),fr(e,s);var i=Gs(e);Gr(e),Ys(e,i),Fa(e,i),s.finish()}}function za(e,n,s){var i=e.display,a=e.options.lineNumbers,h=i.lineDiv,y=h.firstChild;function b(ye){var _e=ye.nextSibling;return N&&q&&e.display.currentWheelTarget==ye?ye.style.display="none":ye.parentNode.removeChild(ye),_e}for(var S=i.view,j=i.viewFrom,F=0;F<S.length;F++){var G=S[F];if(!G.hidden)if(!G.node||G.node.parentNode!=h){var oe=sp(e,G,j,s);h.insertBefore(oe,y)}else{for(;y!=G.node;)y=b(y);var re=a&&n!=null&&n<=j&&G.lineNumber;G.changes&&(Ge(G.changes,"gutter")>-1&&(re=!1),Sc(e,G,j,s)),re&&(le(G.lineNumber),G.lineNumber.appendChild(document.createTextNode(je(e.options,j)))),y=G.node.nextSibling}j+=G.size}for(;y;)y=b(y)}function or(e){var n=e.gutters.offsetWidth;e.sizer.style.marginLeft=n+"px",zn(e,"gutterChanged",e)}function Fa(e,n){e.display.sizer.style.minHeight=n.docHeight+"px",e.display.heightForcer.style.top=n.docHeight+"px",e.display.gutters.style.height=n.docHeight+e.display.barHeight+li(e)+"px"}function yu(e){var n=e.display,s=n.view;if(!(!n.alignWidgets&&(!n.gutters.firstChild||!e.options.fixedGutter))){for(var i=Ia(n)-n.scroller.scrollLeft+e.doc.scrollLeft,a=n.gutters.offsetWidth,h=i+"px",y=0;y<s.length;y++)if(!s[y].hidden){e.options.fixedGutter&&(s[y].gutter&&(s[y].gutter.style.left=h),s[y].gutterBackground&&(s[y].gutterBackground.style.left=h));var b=s[y].alignable;if(b)for(var S=0;S<b.length;S++)b[S].style.left=h}e.options.fixedGutter&&(n.gutters.style.left=i+a+"px")}}function vu(e){if(!e.options.lineNumbers)return!1;var n=e.doc,s=je(e.options,n.first+n.size-1),i=e.display;if(s.length!=i.lineNumChars){var a=i.measure.appendChild(A("div",[A("div",s)],"CodeMirror-linenumber CodeMirror-gutter-elt")),h=a.firstChild.offsetWidth,y=a.offsetWidth-h;return i.lineGutter.style.width="",i.lineNumInnerWidth=Math.max(h,i.lineGutter.offsetWidth-y)+1,i.lineNumWidth=i.lineNumInnerWidth+y,i.lineNumChars=i.lineNumInnerWidth?s.length:-1,i.lineGutter.style.width=i.lineNumWidth+"px",or(e.display),!0}return!1}function Wa(e,n){for(var s=[],i=!1,a=0;a<e.length;a++){var h=e[a],y=null;if(typeof h!="string"&&(y=h.style,h=h.className),h=="CodeMirror-linenumbers")if(n)i=!0;else continue;s.push({className:h,style:y})}return n&&!i&&s.push({className:"CodeMirror-linenumbers",style:null}),s}function xu(e){var n=e.gutters,s=e.gutterSpecs;le(n),e.lineGutter=null;for(var i=0;i<s.length;++i){var a=s[i],h=a.className,y=a.style,b=n.appendChild(A("div",null,"CodeMirror-gutter "+h));y&&(b.style.cssText=y),h=="CodeMirror-linenumbers"&&(e.lineGutter=b,b.style.width=(e.lineNumWidth||1)+"px")}n.style.display=s.length?"":"none",or(e)}function Hr(e){xu(e.display),ar(e),yu(e)}function Tl(e,n,s,i){var a=this;this.input=s,a.scrollbarFiller=A("div",null,"CodeMirror-scrollbar-filler"),a.scrollbarFiller.setAttribute("cm-not-content","true"),a.gutterFiller=A("div",null,"CodeMirror-gutter-filler"),a.gutterFiller.setAttribute("cm-not-content","true"),a.lineDiv=Z("div",null,"CodeMirror-code"),a.selectionDiv=A("div",null,null,"position: relative; z-index: 1"),a.cursorDiv=A("div",null,"CodeMirror-cursors"),a.measure=A("div",null,"CodeMirror-measure"),a.lineMeasure=A("div",null,"CodeMirror-measure"),a.lineSpace=Z("div",[a.measure,a.lineMeasure,a.selectionDiv,a.cursorDiv,a.lineDiv],null,"position: relative; outline: none");var h=Z("div",[a.lineSpace],"CodeMirror-lines");a.mover=A("div",[h],null,"position: relative"),a.sizer=A("div",[a.mover],"CodeMirror-sizer"),a.sizerWidth=null,a.heightForcer=A("div",null,null,"position: absolute; height: "+Wt+"px; width: 1px;"),a.gutters=A("div",null,"CodeMirror-gutters"),a.lineGutter=null,a.scroller=A("div",[a.sizer,a.heightForcer,a.gutters],"CodeMirror-scroll"),a.scroller.setAttribute("tabIndex","-1"),a.wrapper=A("div",[a.scrollbarFiller,a.gutterFiller,a.scroller],"CodeMirror"),P&&Y===105&&(a.wrapper.style.clipPath="inset(0px)"),a.wrapper.setAttribute("translate","no"),w&&C<8&&(a.gutters.style.zIndex=-1,a.scroller.style.paddingRight=0),!N&&!(m&&B)&&(a.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(a.wrapper):e(a.wrapper)),a.viewFrom=a.viewTo=n.first,a.reportedViewFrom=a.reportedViewTo=n.first,a.view=[],a.renderedView=null,a.externalMeasured=null,a.viewOffset=0,a.lastWrapHeight=a.lastWrapWidth=0,a.updateLineNumbers=null,a.nativeBarWidth=a.barHeight=a.barWidth=0,a.scrollbarsClipped=!1,a.lineNumWidth=a.lineNumInnerWidth=a.lineNumChars=null,a.alignWidgets=!1,a.cachedCharWidth=a.cachedTextHeight=a.cachedPaddingH=null,a.maxLine=null,a.maxLineLength=0,a.maxLineChanged=!1,a.wheelDX=a.wheelDY=a.wheelStartX=a.wheelStartY=null,a.shift=!1,a.selForContextMenu=null,a.activeTouch=null,a.gutterSpecs=Wa(i.gutters,i.lineNumbers),xu(a),s.init(a)}var Ha=0,Ei=null;w?Ei=-.53:m?Ei=15:P?Ei=-.7:$&&(Ei=-1/3);function Mc(e){var n=e.wheelDeltaX,s=e.wheelDeltaY;return n==null&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(n=e.detail),s==null&&e.detail&&e.axis==e.VERTICAL_AXIS?s=e.detail:s==null&&(s=e.wheelDelta),{x:n,y:s}}function Ss(e){var n=Mc(e);return n.x*=Ei,n.y*=Ei,n}function Js(e,n){P&&Y==102&&(e.display.chromeScrollHack==null?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout(function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""},100));var s=Mc(n),i=s.x,a=s.y,h=Ei;n.deltaMode===0&&(i=n.deltaX,a=n.deltaY,h=1);var y=e.display,b=y.scroller,S=b.scrollWidth>b.clientWidth,j=b.scrollHeight>b.clientHeight;if(i&&S||a&&j){if(a&&q&&N){e:for(var F=n.target,G=y.view;F!=b;F=F.parentNode)for(var oe=0;oe<G.length;oe++)if(G[oe].node==F){e.display.currentWheelTarget=F;break e}}if(i&&!m&&!U&&h!=null){a&&j&&xs(e,Math.max(0,b.scrollTop+a*h)),Yi(e,Math.max(0,b.scrollLeft+i*h)),(!a||a&&j)&&Qt(n),y.wheelStartX=null;return}if(a&&h!=null){var re=a*h,ye=e.doc.scrollTop,_e=ye+y.wrapper.clientHeight;re<0?ye=Math.max(0,ye+re-50):_e=Math.min(e.doc.height,_e+re+50),Xi(e,{top:ye,bottom:_e})}Ha<20&&n.deltaMode!==0&&(y.wheelStartX==null?(y.wheelStartX=b.scrollLeft,y.wheelStartY=b.scrollTop,y.wheelDX=i,y.wheelDY=a,setTimeout(function(){if(y.wheelStartX!=null){var Pe=b.scrollLeft-y.wheelStartX,Te=b.scrollTop-y.wheelStartY,He=Te&&y.wheelDY&&Te/y.wheelDY||Pe&&y.wheelDX&&Pe/y.wheelDX;y.wheelStartX=y.wheelStartY=null,He&&(Ei=(Ei*Ha+He)/(Ha+1),++Ha)}},200)):(y.wheelDX+=i,y.wheelDY+=a))}}var Xn=function(e,n){this.ranges=e,this.primIndex=n};Xn.prototype.primary=function(){return this.ranges[this.primIndex]},Xn.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var n=0;n<this.ranges.length;n++){var s=this.ranges[n],i=e.ranges[n];if(!Nt(s.anchor,i.anchor)||!Nt(s.head,i.head))return!1}return!0},Xn.prototype.deepCopy=function(){for(var e=[],n=0;n<this.ranges.length;n++)e[n]=new Rt(qt(this.ranges[n].anchor),qt(this.ranges[n].head));return new Xn(e,this.primIndex)},Xn.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},Xn.prototype.contains=function(e,n){n||(n=e);for(var s=0;s<this.ranges.length;s++){var i=this.ranges[s];if(Ue(n,i.from())>=0&&Ue(e,i.to())<=0)return s}return-1};var Rt=function(e,n){this.anchor=e,this.head=n};Rt.prototype.from=function(){return zr(this.anchor,this.head)},Rt.prototype.to=function(){return hn(this.anchor,this.head)},Rt.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch};function Nr(e,n,s){var i=e&&e.options.selectionsMayTouch,a=n[s];n.sort(function(oe,re){return Ue(oe.from(),re.from())}),s=Ge(n,a);for(var h=1;h<n.length;h++){var y=n[h],b=n[h-1],S=Ue(b.to(),y.from());if(i&&!y.empty()?S>0:S>=0){var j=zr(b.from(),y.from()),F=hn(b.to(),y.to()),G=b.empty()?y.from()==y.head:b.from()==b.head;h<=s&&--s,n.splice(--h,2,new Rt(G?F:j,G?j:F))}}return new Xn(n,s)}function Fn(e,n){return new Xn([new Rt(e,n||e)],0)}function Wn(e){return e.text?de(e.from.line+e.text.length-1,Xe(e.text).length+(e.text.length==1?e.from.ch:0)):e.to}function _s(e,n){if(Ue(e,n.from)<0)return e;if(Ue(e,n.to)<=0)return Wn(n);var s=e.line+n.text.length-(n.to.line-n.from.line)-1,i=e.ch;return e.line==n.to.line&&(i+=Wn(n).ch-n.to.ch),de(s,i)}function ci(e,n){for(var s=[],i=0;i<e.sel.ranges.length;i++){var a=e.sel.ranges[i];s.push(new Rt(_s(a.anchor,n),_s(a.head,n)))}return Nr(e.cm,s,e.sel.primIndex)}function Pi(e,n,s){return e.line==n.line?de(s.line,e.ch-n.ch+s.ch):de(s.line+(e.line-n.line),e.ch)}function Xs(e,n,s){for(var i=[],a=de(e.first,0),h=a,y=0;y<n.length;y++){var b=n[y],S=Pi(b.from,a,h),j=Pi(Wn(b),a,h);if(a=b.to,h=j,s=="around"){var F=e.sel.ranges[y],G=Ue(F.head,F.anchor)<0;i[y]=new Rt(G?j:S,G?S:j)}else i[y]=new Rt(S,S)}return new Xn(i,e.sel.primIndex)}function jl(e){e.doc.mode=Sr(e.options,e.doc.modeOption),Qs(e)}function Qs(e){e.doc.iter(function(n){n.stateAfter&&(n.stateAfter=null),n.styles&&(n.styles=null)}),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,Vs(e,100),e.state.modeGen++,e.curOp&&ar(e)}function Nl(e,n){return n.from.ch==0&&n.to.ch==0&&Xe(n.text)==""&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function mr(e,n,s,i){function a(He){return s?s[He]:null}function h(He,ze,Ye){oi(He,ze,Ye,i),zn(He,"change",He,n)}function y(He,ze){for(var Ye=[],pt=He;pt<ze;++pt)Ye.push(new jt(j[pt],a(pt),i));return Ye}var b=n.from,S=n.to,j=n.text,F=Ve(e,b.line),G=Ve(e,S.line),oe=Xe(j),re=a(j.length-1),ye=S.line-b.line;if(n.full)e.insert(0,y(0,j.length)),e.remove(j.length,e.size-j.length);else if(Nl(e,n)){var _e=y(0,j.length-1);h(G,G.text,re),ye&&e.remove(b.line,ye),_e.length&&e.insert(b.line,_e)}else if(F==G)if(j.length==1)h(F,F.text.slice(0,b.ch)+oe+F.text.slice(S.ch),re);else{var Pe=y(1,j.length-1);Pe.push(new jt(oe+F.text.slice(S.ch),re,i)),h(F,F.text.slice(0,b.ch)+j[0],a(0)),e.insert(b.line+1,Pe)}else if(j.length==1)h(F,F.text.slice(0,b.ch)+j[0]+G.text.slice(S.ch),a(0)),e.remove(b.line+1,ye);else{h(F,F.text.slice(0,b.ch)+j[0],a(0)),h(G,oe+G.text.slice(S.ch),re);var Te=y(1,j.length-1);ye>1&&e.remove(b.line+1,ye-1),e.insert(b.line+1,Te)}zn(e,"change",e,n)}function Ln(e,n,s){function i(a,h,y){if(a.linked)for(var b=0;b<a.linked.length;++b){var S=a.linked[b];if(S.doc!=h){var j=y&&S.sharedHist;s&&!j||(n(S.doc,j),i(S.doc,a,j))}}}i(e,null,!0)}function sn(e,n){if(n.cm)throw new Error("This document is already in use.");e.doc=n,n.cm=e,_o(e),jl(e),Vr(e),e.options.direction=n.direction,e.options.lineWrapping||ut(e),e.options.mode=n.modeOption,ar(e)}function Vr(e){(e.doc.direction=="rtl"?H:De)(e.display.lineDiv,"CodeMirror-rtl")}function zc(e){Pn(e,function(){Vr(e),ar(e)})}function Io(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function Oo(e,n){var s={from:qt(n.from),to:Wn(n),text:_r(e,n.from,n.to)};return Hc(e,s,n.from.line,n.to.line+1),Ln(e,function(i){return Hc(i,s,n.from.line,n.to.line+1)},!0),s}function El(e){for(;e.length;){var n=Xe(e);if(n.ranges)e.pop();else break}}function Fc(e,n){if(n)return El(e.done),Xe(e.done);if(e.done.length&&!Xe(e.done).ranges)return Xe(e.done);if(e.done.length>1&&!e.done[e.done.length-2].ranges)return e.done.pop(),Xe(e.done)}function Do(e,n,s,i){var a=e.history;a.undone.length=0;var h=+new Date,y,b;if((a.lastOp==i||a.lastOrigin==n.origin&&n.origin&&(n.origin.charAt(0)=="+"&&a.lastModTime>h-(e.cm?e.cm.options.historyEventDelay:500)||n.origin.charAt(0)=="*"))&&(y=Fc(a,a.lastOp==i)))b=Xe(y.changes),Ue(n.from,n.to)==0&&Ue(n.from,b.to)==0?b.to=Wn(n):y.changes.push(Oo(e,n));else{var S=Xe(a.done);for((!S||!S.ranges)&&Ua(e.sel,a.done),y={changes:[Oo(e,n)],generation:a.generation},a.done.push(y);a.done.length>a.undoDepth;)a.done.shift(),a.done[0].ranges||a.done.shift()}a.done.push(s),a.generation=++a.maxGeneration,a.lastModTime=a.lastSelTime=h,a.lastOp=a.lastSelOp=i,a.lastOrigin=a.lastSelOrigin=n.origin,b||zt(e,"historyAdded")}function Wc(e,n,s,i){var a=n.charAt(0);return a=="*"||a=="+"&&s.ranges.length==i.ranges.length&&s.somethingSelected()==i.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}function Ba(e,n,s,i){var a=e.history,h=i&&i.origin;s==a.lastSelOp||h&&a.lastSelOrigin==h&&(a.lastModTime==a.lastSelTime&&a.lastOrigin==h||Wc(e,h,Xe(a.done),n))?a.done[a.done.length-1]=n:Ua(n,a.done),a.lastSelTime=+new Date,a.lastSelOrigin=h,a.lastSelOp=s,i&&i.clearRedo!==!1&&El(a.undone)}function Ua(e,n){var s=Xe(n);s&&s.ranges&&s.equals(e)||n.push(e)}function Hc(e,n,s,i){var a=n["spans_"+e.id],h=0;e.iter(Math.max(e.first,s),Math.min(e.first+e.size,i),function(y){y.markedSpans&&((a||(a=n["spans_"+e.id]={}))[h]=y.markedSpans),++h})}function Mo(e){if(!e)return null;for(var n,s=0;s<e.length;++s)e[s].marker.explicitlyCleared?n||(n=e.slice(0,s)):n&&n.push(e[s]);return n?n.length?n:null:e}function Pl(e,n){var s=n["spans_"+e.id];if(!s)return null;for(var i=[],a=0;a<n.text.length;++a)i.push(Mo(s[a]));return i}function bu(e,n){var s=Pl(e,n),i=ds(e,n);if(!s)return i;if(!i)return s;for(var a=0;a<s.length;++a){var h=s[a],y=i[a];if(h&&y)e:for(var b=0;b<y.length;++b){for(var S=y[b],j=0;j<h.length;++j)if(h[j].marker==S.marker)continue e;h.push(S)}else y&&(s[a]=y)}return s}function Zs(e,n,s){for(var i=[],a=0;a<e.length;++a){var h=e[a];if(h.ranges){i.push(s?Xn.prototype.deepCopy.call(h):h);continue}var y=h.changes,b=[];i.push({changes:b});for(var S=0;S<y.length;++S){var j=y[S],F=void 0;if(b.push({from:j.from,to:j.to,text:j.text}),n)for(var G in j)(F=G.match(/^spans_(\d+)$/))&&Ge(n,Number(F[1]))>-1&&(Xe(b)[G]=j[G],delete j[G])}}return i}function Cs(e,n,s,i){if(i){var a=e.anchor;if(s){var h=Ue(n,a)<0;h!=Ue(s,a)<0?(a=n,n=s):h!=Ue(n,s)<0&&(n=s)}return new Rt(a,n)}else return new Rt(s||n,n)}function zo(e,n,s,i,a){a==null&&(a=e.cm&&(e.cm.display.shift||e.extend)),Hn(e,new Xn([Cs(e.sel.primary(),n,s,a)],0),i)}function Fo(e,n,s){for(var i=[],a=e.cm&&(e.cm.display.shift||e.extend),h=0;h<e.sel.ranges.length;h++)i[h]=Cs(e.sel.ranges[h],n[h],null,a);var y=Nr(e.cm,i,e.sel.primIndex);Hn(e,y,s)}function qa(e,n,s,i){var a=e.sel.ranges.slice(0);a[n]=s,Hn(e,Nr(e.cm,a,e.sel.primIndex),i)}function ea(e,n,s,i){Hn(e,Fn(n,s),i)}function wu(e,n,s){var i={ranges:n.ranges,update:function(a){this.ranges=[];for(var h=0;h<a.length;h++)this.ranges[h]=new Rt(gt(e,a[h].anchor),gt(e,a[h].head))},origin:s&&s.origin};return zt(e,"beforeSelectionChange",e,i),e.cm&&zt(e.cm,"beforeSelectionChange",e.cm,i),i.ranges!=n.ranges?Nr(e.cm,i.ranges,i.ranges.length-1):n}function Ll(e,n,s){var i=e.history.done,a=Xe(i);a&&a.ranges?(i[i.length-1]=n,$a(e,n,s)):Hn(e,n,s)}function Hn(e,n,s){$a(e,n,s),Ba(e,e.sel,e.cm?e.cm.curOp.id:NaN,s)}function $a(e,n,s){(In(e,"beforeSelectionChange")||e.cm&&In(e.cm,"beforeSelectionChange"))&&(n=wu(e,n,s));var i=s&&s.bias||(Ue(n.primary().head,e.sel.primary().head)<0?-1:1);ta(e,Ts(e,n,i,!0)),!(s&&s.scroll===!1)&&e.cm&&e.cm.getOption("readOnly")!="nocursor"&&Ks(e.cm)}function ta(e,n){n.equals(e.sel)||(e.sel=n,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,er(e.cm)),zn(e,"cursorActivity",e))}function Br(e){ta(e,Ts(e,e.sel,null,!1))}function Ts(e,n,s,i){for(var a,h=0;h<n.ranges.length;h++){var y=n.ranges[h],b=n.ranges.length==e.sel.ranges.length&&e.sel.ranges[h],S=Wo(e,y.anchor,b&&b.anchor,s,i),j=y.head==y.anchor?S:Wo(e,y.head,b&&b.head,s,i);(a||S!=y.anchor||j!=y.head)&&(a||(a=n.ranges.slice(0,h)),a[h]=new Rt(S,j))}return a?Nr(e.cm,a,n.primIndex):n}function js(e,n,s,i,a){var h=Ve(e,n.line);if(h.markedSpans)for(var y=0;y<h.markedSpans.length;++y){var b=h.markedSpans[y],S=b.marker,j="selectLeft"in S?!S.selectLeft:S.inclusiveLeft,F="selectRight"in S?!S.selectRight:S.inclusiveRight;if((b.from==null||(j?b.from<=n.ch:b.from<n.ch))&&(b.to==null||(F?b.to>=n.ch:b.to>n.ch))){if(a&&(zt(S,"beforeCursorEnter"),S.explicitlyCleared))if(h.markedSpans){--y;continue}else break;if(!S.atomic)continue;if(s){var G=S.find(i<0?1:-1),oe=void 0;if((i<0?F:j)&&(G=Li(e,G,-i,G&&G.line==n.line?h:null)),G&&G.line==n.line&&(oe=Ue(G,s))&&(i<0?oe<0:oe>0))return js(e,G,n,i,a)}var re=S.find(i<0?-1:1);return(i<0?j:F)&&(re=Li(e,re,i,re.line==n.line?h:null)),re?js(e,re,n,i,a):null}}return n}function Wo(e,n,s,i,a){var h=i||1,y=js(e,n,s,h,a)||!a&&js(e,n,s,h,!0)||js(e,n,s,-h,a)||!a&&js(e,n,s,-h,!0);return y||(e.cantEdit=!0,de(e.first,0))}function Li(e,n,s,i){return s<0&&n.ch==0?n.line>e.first?gt(e,de(n.line-1)):null:s>0&&n.ch==(i||Ve(e,n.line)).text.length?n.line<e.first+e.size-1?de(n.line+1,0):null:new de(n.line,n.ch+s)}function Qi(e){e.setSelection(de(e.firstLine(),0),de(e.lastLine()),Ut)}function Al(e,n,s){var i={canceled:!1,from:n.from,to:n.to,text:n.text,origin:n.origin,cancel:function(){return i.canceled=!0}};return s&&(i.update=function(a,h,y,b){a&&(i.from=gt(e,a)),h&&(i.to=gt(e,h)),y&&(i.text=y),b!==void 0&&(i.origin=b)}),zt(e,"beforeChange",e,i),e.cm&&zt(e.cm,"beforeChange",e.cm,i),i.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:i.from,to:i.to,text:i.text,origin:i.origin}}function na(e,n,s){if(e.cm){if(!e.cm.curOp)return fn(e.cm,na)(e,n,s);if(e.cm.state.suppressEdits)return}if(!((In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"))&&(n=Al(e,n,!0),!n))){var i=ii&&!s&&Ws(e,n.from,n.to);if(i)for(var a=i.length-1;a>=0;--a)Ai(e,{from:i[a].from,to:i[a].to,text:a?[""]:n.text,origin:n.origin});else Ai(e,n)}}function Ai(e,n){if(!(n.text.length==1&&n.text[0]==""&&Ue(n.from,n.to)==0)){var s=ci(e,n);Do(e,n,s,e.cm?e.cm.curOp.id:NaN),Ka(e,n,s,ds(e,n));var i=[];Ln(e,function(a,h){!h&&Ge(i,a.history)==-1&&(Ya(a.history,n),i.push(a.history)),Ka(a,n,null,ds(a,n))})}}function di(e,n,s){var i=e.cm&&e.cm.state.suppressEdits;if(!(i&&!s)){for(var a=e.history,h,y=e.sel,b=n=="undo"?a.done:a.undone,S=n=="undo"?a.undone:a.done,j=0;j<b.length&&(h=b[j],!(s?h.ranges&&!h.equals(e.sel):!h.ranges));j++);if(j!=b.length){for(a.lastOrigin=a.lastSelOrigin=null;;)if(h=b.pop(),h.ranges){if(Ua(h,S),s&&!h.equals(e.sel)){Hn(e,h,{clearRedo:!1});return}y=h}else if(i){b.push(h);return}else break;var F=[];Ua(y,S),S.push({changes:F,generation:a.generation}),a.generation=h.generation||++a.maxGeneration;for(var G=In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"),oe=function(_e){var Pe=h.changes[_e];if(Pe.origin=n,G&&!Al(e,Pe,!1))return b.length=0,{};F.push(Oo(e,Pe));var Te=_e?ci(e,Pe):Xe(b);Ka(e,Pe,Te,bu(e,Pe)),!_e&&e.cm&&e.cm.scrollIntoView({from:Pe.from,to:Wn(Pe)});var He=[];Ln(e,function(ze,Ye){!Ye&&Ge(He,ze.history)==-1&&(Ya(ze.history,Pe),He.push(ze.history)),Ka(ze,Pe,null,bu(ze,Pe))})},re=h.changes.length-1;re>=0;--re){var ye=oe(re);if(ye)return ye.v}}}}function Ho(e,n){if(n!=0&&(e.first+=n,e.sel=new Xn(rt(e.sel.ranges,function(a){return new Rt(de(a.anchor.line+n,a.anchor.ch),de(a.head.line+n,a.head.ch))}),e.sel.primIndex),e.cm)){ar(e.cm,e.first,e.first-n,n);for(var s=e.cm.display,i=s.viewFrom;i<s.viewTo;i++)Ki(e.cm,i,"gutter")}}function Ka(e,n,s,i){if(e.cm&&!e.cm.curOp)return fn(e.cm,Ka)(e,n,s,i);if(n.to.line<e.first){Ho(e,n.text.length-1-(n.to.line-n.from.line));return}if(!(n.from.line>e.lastLine())){if(n.from.line<e.first){var a=n.text.length-1-(e.first-n.from.line);Ho(e,a),n={from:de(e.first,0),to:de(n.to.line+a,n.to.ch),text:[Xe(n.text)],origin:n.origin}}var h=e.lastLine();n.to.line>h&&(n={from:n.from,to:de(h,Ve(e,h).text.length),text:[n.text[0]],origin:n.origin}),n.removed=_r(e,n.from,n.to),s||(s=ci(e,n)),e.cm?Rl(e.cm,n,i):mr(e,n,i),$a(e,s,Ut),e.cantEdit&&Wo(e,de(e.firstLine(),0))&&(e.cantEdit=!1)}}function Rl(e,n,s){var i=e.doc,a=e.display,h=n.from,y=n.to,b=!1,S=h.line;e.options.lineWrapping||(S=L(xn(Ve(i,h.line))),i.iter(S,y.line+1,function(re){if(re==a.maxLine)return b=!0,!0})),i.sel.contains(n.from,n.to)>-1&&er(e),mr(i,n,s,qs(e)),e.options.lineWrapping||(i.iter(S,h.line+n.text.length,function(re){var ye=it(re);ye>a.maxLineLength&&(a.maxLine=re,a.maxLineLength=ye,a.maxLineChanged=!0,b=!1)}),b&&(e.curOp.updateMaxLine=!0)),ki(i,h.line),Vs(e,400);var j=n.text.length-(y.line-h.line)-1;n.full?ar(e):h.line==y.line&&n.text.length==1&&!Nl(e.doc,n)?Ki(e,h.line,"text"):ar(e,h.line,y.line+1,j);var F=In(e,"changes"),G=In(e,"change");if(G||F){var oe={from:h,to:y,text:n.text,removed:n.removed,origin:n.origin};G&&zn(e,"change",e,oe),F&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(oe)}e.display.selForContextMenu=null}function ra(e,n,s,i,a){var h;i||(i=s),Ue(i,s)<0&&(h=[i,s],s=h[0],i=h[1]),typeof n=="string"&&(n=e.splitLines(n)),na(e,{from:s,to:i,text:n,origin:a})}function Ga(e,n,s,i){s<e.line?e.line+=i:n<e.line&&(e.line=n,e.ch=0)}function pi(e,n,s,i){for(var a=0;a<e.length;++a){var h=e[a],y=!0;if(h.ranges){h.copied||(h=e[a]=h.deepCopy(),h.copied=!0);for(var b=0;b<h.ranges.length;b++)Ga(h.ranges[b].anchor,n,s,i),Ga(h.ranges[b].head,n,s,i);continue}for(var S=0;S<h.changes.length;++S){var j=h.changes[S];if(s<j.from.line)j.from=de(j.from.line+i,j.from.ch),j.to=de(j.to.line+i,j.to.ch);else if(n<=j.to.line){y=!1;break}}y||(e.splice(0,a+1),a=0)}}function Ya(e,n){var s=n.from.line,i=n.to.line,a=n.text.length-(i-s)-1;pi(e.done,s,i,a),pi(e.undone,s,i,a)}function Zi(e,n,s,i){var a=n,h=n;return typeof n=="number"?h=Ve(e,Sa(e,n)):a=L(n),a==null?null:(i(h,a)&&e.cm&&Ki(e.cm,a,s),h)}function hi(e){this.lines=e,this.parent=null;for(var n=0,s=0;s<e.length;++s)e[s].parent=this,n+=e[s].height;this.height=n}hi.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,n){for(var s=e,i=e+n;s<i;++s){var a=this.lines[s];this.height-=a.height,Cr(a),zn(a,"delete")}this.lines.splice(e,n)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,n,s){this.height+=s,this.lines=this.lines.slice(0,e).concat(n).concat(this.lines.slice(e));for(var i=0;i<n.length;++i)n[i].parent=this},iterN:function(e,n,s){for(var i=e+n;e<i;++e)if(s(this.lines[e]))return!0}};function ia(e){this.children=e;for(var n=0,s=0,i=0;i<e.length;++i){var a=e[i];n+=a.chunkSize(),s+=a.height,a.parent=this}this.size=n,this.height=s,this.parent=null}ia.prototype={chunkSize:function(){return this.size},removeInner:function(e,n){this.size-=n;for(var s=0;s<this.children.length;++s){var i=this.children[s],a=i.chunkSize();if(e<a){var h=Math.min(n,a-e),y=i.height;if(i.removeInner(e,h),this.height-=y-i.height,a==h&&(this.children.splice(s--,1),i.parent=null),(n-=h)==0)break;e=0}else e-=a}if(this.size-n<25&&(this.children.length>1||!(this.children[0]instanceof hi))){var b=[];this.collapse(b),this.children=[new hi(b)],this.children[0].parent=this}},collapse:function(e){for(var n=0;n<this.children.length;++n)this.children[n].collapse(e)},insertInner:function(e,n,s){this.size+=n.length,this.height+=s;for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<=h){if(a.insertInner(e,n,s),a.lines&&a.lines.length>50){for(var y=a.lines.length%25+25,b=y;b<a.lines.length;){var S=new hi(a.lines.slice(b,b+=25));a.height-=S.height,this.children.splice(++i,0,S),S.parent=this}a.lines=a.lines.slice(0,y),this.maybeSpill()}break}e-=h}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var n=e.children.splice(e.children.length-5,5),s=new ia(n);if(e.parent){e.size-=s.size,e.height-=s.height;var a=Ge(e.parent.children,e);e.parent.children.splice(a+1,0,s)}else{var i=new ia(e.children);i.parent=e,e.children=[i,s],e=i}s.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,n,s){for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<h){var y=Math.min(n,h-e);if(a.iterN(e,y,s))return!0;if((n-=y)==0)break;e=0}else e-=h}}};var Ri=function(e,n,s){if(s)for(var i in s)s.hasOwnProperty(i)&&(this[i]=s[i]);this.doc=e,this.node=n};Ri.prototype.clear=function(){var e=this.doc.cm,n=this.line.widgets,s=this.line,i=L(s);if(!(i==null||!n)){for(var a=0;a<n.length;++a)n[a]==this&&n.splice(a--,1);n.length||(s.widgets=null);var h=Ui(this);Mn(s,Math.max(0,s.height-h)),e&&(Pn(e,function(){ku(e,s,-h),Ki(e,i,"widget")}),zn(e,"lineWidgetCleared",e,this,i))}},Ri.prototype.changed=function(){var e=this,n=this.height,s=this.doc.cm,i=this.line;this.height=null;var a=Ui(this)-n;a&&(pe(this.doc,i)||Mn(i,i.height+a),s&&Pn(s,function(){s.curOp.forceUpdate=!0,ku(s,i,a),zn(s,"lineWidgetChanged",s,e,L(i))}))},vn(Ri);function ku(e,n,s){Fe(n)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&vs(e,s)}function Su(e,n,s,i){var a=new Ri(e,s,i),h=e.cm;return h&&a.noHScroll&&(h.display.alignWidgets=!0),Zi(e,n,"widget",function(y){var b=y.widgets||(y.widgets=[]);if(a.insertAt==null?b.push(a):b.splice(Math.min(b.length,Math.max(0,a.insertAt)),0,a),a.line=y,h&&!pe(e,y)){var S=Fe(y)<e.scrollTop;Mn(y,y.height+Ui(a)),S&&vs(h,a.height),h.curOp.forceUpdate=!0}return!0}),h&&zn(h,"lineWidgetAdded",h,a,typeof n=="number"?n:L(n)),a}var cn=0,fi=function(e,n){this.lines=[],this.type=n,this.doc=e,this.id=++cn};fi.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,n=e&&!e.curOp;if(n&&ws(e),In(this,"clear")){var s=this.find();s&&zn(this,"clear",s.from,s.to)}for(var i=null,a=null,h=0;h<this.lines.length;++h){var y=this.lines[h],b=si(y.markedSpans,this);e&&!this.collapsed?Ki(e,L(y),"text"):e&&(b.to!=null&&(a=L(y)),b.from!=null&&(i=L(y))),y.markedSpans=Fr(y.markedSpans,b),b.from==null&&this.collapsed&&!pe(this.doc,y)&&e&&Mn(y,Ti(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var S=0;S<this.lines.length;++S){var j=xn(this.lines[S]),F=it(j);F>e.display.maxLineLength&&(e.display.maxLine=j,e.display.maxLineLength=F,e.display.maxLineChanged=!0)}i!=null&&e&&this.collapsed&&ar(e,i,a+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&Br(e.doc)),e&&zn(e,"markerCleared",e,this,i,a),n&&Yr(e),this.parent&&this.parent.clear()}},fi.prototype.find=function(e,n){e==null&&this.type=="bookmark"&&(e=1);for(var s,i,a=0;a<this.lines.length;++a){var h=this.lines[a],y=si(h.markedSpans,this);if(y.from!=null&&(s=de(n?h:L(h),y.from),e==-1))return s;if(y.to!=null&&(i=de(n?h:L(h),y.to),e==1))return i}return s&&{from:s,to:i}},fi.prototype.changed=function(){var e=this,n=this.find(-1,!0),s=this,i=this.doc.cm;!n||!i||Pn(i,function(){var a=n.line,h=L(n.line),y=hl(i,h);if(y&&(fl(y),i.curOp.selectionChanged=i.curOp.forceUpdate=!0),i.curOp.updateMaxLine=!0,!pe(s.doc,a)&&s.height!=null){var b=s.height;s.height=null;var S=Ui(s)-b;S&&Mn(a,a.height+S)}zn(i,"markerChanged",i,e)})},fi.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(!n.maybeHiddenMarkers||Ge(n.maybeHiddenMarkers,this)==-1)&&(n.maybeUnhiddenMarkers||(n.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},fi.prototype.detachLine=function(e){if(this.lines.splice(Ge(this.lines,e),1),!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(n.maybeHiddenMarkers||(n.maybeHiddenMarkers=[])).push(this)}},vn(fi);function Ns(e,n,s,i,a){if(i&&i.shared)return Il(e,n,s,i,a);if(e.cm&&!e.cm.curOp)return fn(e.cm,Ns)(e,n,s,i,a);var h=new fi(e,a),y=Ue(n,s);if(i&&qe(i,h,!1),y>0||y==0&&h.clearWhenEmpty!==!1)return h;if(h.replacedWith&&(h.collapsed=!0,h.widgetNode=Z("span",[h.replacedWith],"CodeMirror-widget"),i.handleMouseEvents||h.widgetNode.setAttribute("cm-ignore-events","true"),i.insertLeft&&(h.widgetNode.insertLeft=!0)),h.collapsed){if(Us(e,n.line,n,s,h)||n.line!=s.line&&Us(e,s.line,n,s,h))throw new Error("Inserting collapsed marker partially overlapping an existing one");cs()}h.addToHistory&&Do(e,{from:n,to:s,origin:"markText"},e.sel,NaN);var b=n.line,S=e.cm,j;if(e.iter(b,s.line+1,function(G){S&&h.collapsed&&!S.options.lineWrapping&&xn(G)==S.display.maxLine&&(j=!0),h.collapsed&&b!=n.line&&Mn(G,0),zs(G,new Vn(h,b==n.line?n.ch:null,b==s.line?s.ch:null),e.cm&&e.cm.curOp),++b}),h.collapsed&&e.iter(n.line,s.line+1,function(G){pe(e,G)&&Mn(G,0)}),h.clearOnEnter&&st(h,"beforeCursorEnter",function(){return h.clear()}),h.readOnly&&(Si(),(e.history.done.length||e.history.undone.length)&&e.clearHistory()),h.collapsed&&(h.id=++cn,h.atomic=!0),S){if(j&&(S.curOp.updateMaxLine=!0),h.collapsed)ar(S,n.line,s.line+1);else if(h.className||h.startStyle||h.endStyle||h.css||h.attributes||h.title)for(var F=n.line;F<=s.line;F++)Ki(S,F,"text");h.atomic&&Br(S.doc),zn(S,"markerAdded",S,h)}return h}var sa=function(e,n){this.markers=e,this.primary=n;for(var s=0;s<e.length;++s)e[s].parent=this};sa.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();zn(this,"clear")}},sa.prototype.find=function(e,n){return this.primary.find(e,n)},vn(sa);function Il(e,n,s,i,a){i=qe(i),i.shared=!1;var h=[Ns(e,n,s,i,a)],y=h[0],b=i.widgetNode;return Ln(e,function(S){b&&(i.widgetNode=b.cloneNode(!0)),h.push(Ns(S,gt(S,n),gt(S,s),i,a));for(var j=0;j<S.linked.length;++j)if(S.linked[j].isParent)return;y=Xe(h)}),new sa(h,y)}function Ol(e){return e.findMarks(de(e.first,0),e.clipPos(de(e.lastLine())),function(n){return n.parent})}function aa(e,n){for(var s=0;s<n.length;s++){var i=n[s],a=i.find(),h=e.clipPos(a.from),y=e.clipPos(a.to);if(Ue(h,y)){var b=Ns(e,h,y,i.primary,i.primary.type);i.markers.push(b),b.parent=i}}}function mn(e){for(var n=function(i){var a=e[i],h=[a.primary.doc];Ln(a.primary.doc,function(S){return h.push(S)});for(var y=0;y<a.markers.length;y++){var b=a.markers[y];Ge(h,b.doc)==-1&&(b.parent=null,a.markers.splice(y--,1))}},s=0;s<e.length;s++)n(s)}var Bn=0,It=function(e,n,s,i,a){if(!(this instanceof It))return new It(e,n,s,i,a);s==null&&(s=0),ia.call(this,[new hi([new jt("",null)])]),this.first=s,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=s;var h=de(s,0);this.sel=Fn(h),this.history=new Io(null),this.id=++Bn,this.modeOption=n,this.lineSep=i,this.direction=a=="rtl"?"rtl":"ltr",this.extend=!1,typeof e=="string"&&(e=this.splitLines(e)),mr(this,{from:h,to:h,text:e}),Hn(this,Fn(h),Ut)};It.prototype=fe(ia.prototype,{constructor:It,iter:function(e,n,s){s?this.iterN(e-this.first,n-e,s):this.iterN(this.first,this.first+this.size,e)},insert:function(e,n){for(var s=0,i=0;i<n.length;++i)s+=n[i].height;this.insertInner(e-this.first,n,s)},remove:function(e,n){this.removeInner(e-this.first,n)},getValue:function(e){var n=Fi(this,this.first,this.first+this.size);return e===!1?n:n.join(e||this.lineSeparator())},setValue:bn(function(e){var n=de(this.first,0),s=this.first+this.size-1;na(this,{from:n,to:de(s,Ve(this,s).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Eo(this.cm,0,0),Hn(this,Fn(n),Ut)}),replaceRange:function(e,n,s,i){n=gt(this,n),s=s?gt(this,s):n,ra(this,e,n,s,i)},getRange:function(e,n,s){var i=_r(this,gt(this,e),gt(this,n));return s===!1?i:s===""?i.join(""):i.join(s||this.lineSeparator())},getLine:function(e){var n=this.getLineHandle(e);return n&&n.text},getLineHandle:function(e){if(xe(this,e))return Ve(this,e)},getLineNumber:function(e){return L(e)},getLineHandleVisualStart:function(e){return typeof e=="number"&&(e=Ve(this,e)),xn(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return gt(this,e)},getCursor:function(e){var n=this.sel.primary(),s;return e==null||e=="head"?s=n.head:e=="anchor"?s=n.anchor:e=="end"||e=="to"||e===!1?s=n.to():s=n.from(),s},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:bn(function(e,n,s){ea(this,gt(this,typeof e=="number"?de(e,n||0):e),null,s)}),setSelection:bn(function(e,n,s){ea(this,gt(this,e),gt(this,n||e),s)}),extendSelection:bn(function(e,n,s){zo(this,gt(this,e),n&&gt(this,n),s)}),extendSelections:bn(function(e,n){Fo(this,_a(this,e),n)}),extendSelectionsBy:bn(function(e,n){var s=rt(this.sel.ranges,e);Fo(this,_a(this,s),n)}),setSelections:bn(function(e,n,s){if(e.length){for(var i=[],a=0;a<e.length;a++)i[a]=new Rt(gt(this,e[a].anchor),gt(this,e[a].head||e[a].anchor));n==null&&(n=Math.min(e.length-1,this.sel.primIndex)),Hn(this,Nr(this.cm,i,n),s)}}),addSelection:bn(function(e,n,s){var i=this.sel.ranges.slice(0);i.push(new Rt(gt(this,e),gt(this,n||e))),Hn(this,Nr(this.cm,i,i.length-1),s)}),getSelection:function(e){for(var n=this.sel.ranges,s,i=0;i<n.length;i++){var a=_r(this,n[i].from(),n[i].to());s=s?s.concat(a):a}return e===!1?s:s.join(e||this.lineSeparator())},getSelections:function(e){for(var n=[],s=this.sel.ranges,i=0;i<s.length;i++){var a=_r(this,s[i].from(),s[i].to());e!==!1&&(a=a.join(e||this.lineSeparator())),n[i]=a}return n},replaceSelection:function(e,n,s){for(var i=[],a=0;a<this.sel.ranges.length;a++)i[a]=e;this.replaceSelections(i,n,s||"+input")},replaceSelections:bn(function(e,n,s){for(var i=[],a=this.sel,h=0;h<a.ranges.length;h++){var y=a.ranges[h];i[h]={from:y.from(),to:y.to(),text:this.splitLines(e[h]),origin:s}}for(var b=n&&n!="end"&&Xs(this,i,n),S=i.length-1;S>=0;S--)na(this,i[S]);b?Ll(this,b):this.cm&&Ks(this.cm)}),undo:bn(function(){di(this,"undo")}),redo:bn(function(){di(this,"redo")}),undoSelection:bn(function(){di(this,"undo",!0)}),redoSelection:bn(function(){di(this,"redo",!0)}),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,n=0,s=0,i=0;i<e.done.length;i++)e.done[i].ranges||++n;for(var a=0;a<e.undone.length;a++)e.undone[a].ranges||++s;return{undo:n,redo:s}},clearHistory:function(){var e=this;this.history=new Io(this.history),Ln(this,function(n){return n.history=e.history},!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Zs(this.history.done),undone:Zs(this.history.undone)}},setHistory:function(e){var n=this.history=new Io(this.history);n.done=Zs(e.done.slice(0),null,!0),n.undone=Zs(e.undone.slice(0),null,!0)},setGutterMarker:bn(function(e,n,s){return Zi(this,e,"gutter",function(i){var a=i.gutterMarkers||(i.gutterMarkers={});return a[n]=s,!s&&Ze(a)&&(i.gutterMarkers=null),!0})}),clearGutter:bn(function(e){var n=this;this.iter(function(s){s.gutterMarkers&&s.gutterMarkers[e]&&Zi(n,s,"gutter",function(){return s.gutterMarkers[e]=null,Ze(s.gutterMarkers)&&(s.gutterMarkers=null),!0})})}),lineInfo:function(e){var n;if(typeof e=="number"){if(!xe(this,e)||(n=e,e=Ve(this,e),!e))return null}else if(n=L(e),n==null)return null;return{line:n,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:bn(function(e,n,s){return Zi(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass";if(!i[a])i[a]=s;else{if(ie(s).test(i[a]))return!1;i[a]+=" "+s}return!0})}),removeLineClass:bn(function(e,n,s){return Zi(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass",h=i[a];if(h)if(s==null)i[a]=null;else{var y=h.match(ie(s));if(!y)return!1;var b=y.index+y[0].length;i[a]=h.slice(0,y.index)+(!y.index||b==h.length?"":" ")+h.slice(b)||null}else return!1;return!0})}),addLineWidget:bn(function(e,n,s){return Su(this,e,n,s)}),removeLineWidget:function(e){e.clear()},markText:function(e,n,s){return Ns(this,gt(this,e),gt(this,n),s,s&&s.type||"range")},setBookmark:function(e,n){var s={replacedWith:n&&(n.nodeType==null?n.widget:n),insertLeft:n&&n.insertLeft,clearWhenEmpty:!1,shared:n&&n.shared,handleMouseEvents:n&&n.handleMouseEvents};return e=gt(this,e),Ns(this,e,e,s,"bookmark")},findMarksAt:function(e){e=gt(this,e);var n=[],s=Ve(this,e.line).markedSpans;if(s)for(var i=0;i<s.length;++i){var a=s[i];(a.from==null||a.from<=e.ch)&&(a.to==null||a.to>=e.ch)&&n.push(a.marker.parent||a.marker)}return n},findMarks:function(e,n,s){e=gt(this,e),n=gt(this,n);var i=[],a=e.line;return this.iter(e.line,n.line+1,function(h){var y=h.markedSpans;if(y)for(var b=0;b<y.length;b++){var S=y[b];!(S.to!=null&&a==e.line&&e.ch>=S.to||S.from==null&&a!=e.line||S.from!=null&&a==n.line&&S.from>=n.ch)&&(!s||s(S.marker))&&i.push(S.marker.parent||S.marker)}++a}),i},getAllMarks:function(){var e=[];return this.iter(function(n){var s=n.markedSpans;if(s)for(var i=0;i<s.length;++i)s[i].from!=null&&e.push(s[i].marker)}),e},posFromIndex:function(e){var n,s=this.first,i=this.lineSeparator().length;return this.iter(function(a){var h=a.text.length+i;if(h>e)return n=e,!0;e-=h,++s}),gt(this,de(s,n))},indexFromPos:function(e){e=gt(this,e);var n=e.ch;if(e.line<this.first||e.ch<0)return 0;var s=this.lineSeparator().length;return this.iter(this.first,e.line,function(i){n+=i.text.length+s}),n},copy:function(e){var n=new It(Fi(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return n.scrollTop=this.scrollTop,n.scrollLeft=this.scrollLeft,n.sel=this.sel,n.extend=!1,e&&(n.history.undoDepth=this.history.undoDepth,n.setHistory(this.getHistory())),n},linkedDoc:function(e){e||(e={});var n=this.first,s=this.first+this.size;e.from!=null&&e.from>n&&(n=e.from),e.to!=null&&e.to<s&&(s=e.to);var i=new It(Fi(this,n,s),e.mode||this.modeOption,n,this.lineSep,this.direction);return e.sharedHist&&(i.history=this.history),(this.linked||(this.linked=[])).push({doc:i,sharedHist:e.sharedHist}),i.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],aa(i,Ol(this)),i},unlinkDoc:function(e){if(e instanceof tn&&(e=e.doc),this.linked)for(var n=0;n<this.linked.length;++n){var s=this.linked[n];if(s.doc==e){this.linked.splice(n,1),e.unlinkDoc(this),mn(Ol(this));break}}if(e.history==this.history){var i=[e.id];Ln(e,function(a){return i.push(a.id)},!0),e.history=new Io(null),e.history.done=Zs(this.history.done,i),e.history.undone=Zs(this.history.undone,i)}},iterLinkedDocs:function(e){Ln(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):On(e)},lineSeparator:function(){return this.lineSep||`
`},setDirection:bn(function(e){e!="rtl"&&(e="ltr"),e!=this.direction&&(this.direction=e,this.iter(function(n){return n.order=null}),this.cm&&zc(this.cm))})}),It.prototype.eachLine=It.prototype.iter;var Bo=0;function Uo(e){var n=this;if(nr(n),!(Vt(n,e)||qi(n.display,e))){Qt(e),w&&(Bo=+new Date);var s=gs(n,e,!0),i=e.dataTransfer.files;if(!(!s||n.isReadOnly()))if(i&&i.length&&window.FileReader&&window.File)for(var a=i.length,h=Array(a),y=0,b=function(){++y==a&&fn(n,function(){s=gt(n.doc,s);var re={from:s,to:s,text:n.doc.splitLines(h.filter(function(ye){return ye!=null}).join(n.doc.lineSeparator())),origin:"paste"};na(n.doc,re),Ll(n.doc,Fn(gt(n.doc,s),gt(n.doc,Wn(re))))})()},S=function(re,ye){if(n.options.allowDropFileTypes&&Ge(n.options.allowDropFileTypes,re.type)==-1){b();return}var _e=new FileReader;_e.onerror=function(){return b()},_e.onload=function(){var Pe=_e.result;if(/[\x00-\x08\x0e-\x1f]{2}/.test(Pe)){b();return}h[ye]=Pe,b()},_e.readAsText(re)},j=0;j<i.length;j++)S(i[j],j);else{if(n.state.draggingText&&n.doc.sel.contains(s)>-1){n.state.draggingText(e),setTimeout(function(){return n.display.input.focus()},20);return}try{var F=e.dataTransfer.getData("Text");if(F){var G;if(n.state.draggingText&&!n.state.draggingText.copy&&(G=n.listSelections()),$a(n.doc,Fn(s,s)),G)for(var oe=0;oe<G.length;++oe)ra(n.doc,"",G[oe].anchor,G[oe].head,"drag");n.replaceSelection(F,"around","paste"),n.display.input.focus()}}catch{}}}}function qo(e,n){if(w&&(!e.state.draggingText||+new Date-Bo<100)){hr(n);return}if(!(Vt(e,n)||qi(e.display,n))&&(n.dataTransfer.setData("Text",e.getSelection()),n.dataTransfer.effectAllowed="copyMove",n.dataTransfer.setDragImage&&!$)){var s=A("img",null,null,"position: fixed; left: 0; top: 0;");s.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",U&&(s.width=s.height=1,e.display.wrapper.appendChild(s),s._top=s.offsetTop),n.dataTransfer.setDragImage(s,0,0),U&&s.parentNode.removeChild(s)}}function mp(e,n){var s=gs(e,n);if(s){var i=document.createDocumentFragment();To(e,s,i),e.display.dragCursor||(e.display.dragCursor=A("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),be(e.display.dragCursor,i)}}function nr(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function Dl(e){if(document.getElementsByClassName){for(var n=document.getElementsByClassName("CodeMirror"),s=[],i=0;i<n.length;i++){var a=n[i].CodeMirror;a&&s.push(a)}s.length&&s[0].operation(function(){for(var h=0;h<s.length;h++)e(s[h])})}}var Ml=!1;function _u(){Ml||(Ii(),Ml=!0)}function Ii(){var e;st(window,"resize",function(){e==null&&(e=setTimeout(function(){e=null,Dl(Jr)},100))}),st(window,"blur",function(){return Dl(Ht)})}function Jr(e){var n=e.display;n.cachedCharWidth=n.cachedTextHeight=n.cachedPaddingH=null,n.scrollbarsClipped=!1,e.setSize()}for(var Xr={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},oa=0;oa<10;oa++)Xr[oa+48]=Xr[oa+96]=String(oa);for(var Va=65;Va<=90;Va++)Xr[Va]=String.fromCharCode(Va);for(var Ja=1;Ja<=12;Ja++)Xr[Ja+111]=Xr[Ja+63235]="F"+Ja;var Oi={};Oi.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},Oi.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},Oi.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},Oi.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},Oi.default=q?Oi.macDefault:Oi.pcDefault;function Bc(e){var n=e.split(/-(?!$)/);e=n[n.length-1];for(var s,i,a,h,y=0;y<n.length-1;y++){var b=n[y];if(/^(cmd|meta|m)$/i.test(b))h=!0;else if(/^a(lt)?$/i.test(b))s=!0;else if(/^(c|ctrl|control)$/i.test(b))i=!0;else if(/^s(hift)?$/i.test(b))a=!0;else throw new Error("Unrecognized modifier name: "+b)}return s&&(e="Alt-"+e),i&&(e="Ctrl-"+e),h&&(e="Cmd-"+e),a&&(e="Shift-"+e),e}function Uc(e){var n={};for(var s in e)if(e.hasOwnProperty(s)){var i=e[s];if(/^(name|fallthrough|(de|at)tach)$/.test(s))continue;if(i=="..."){delete e[s];continue}for(var a=rt(s.split(" "),Bc),h=0;h<a.length;h++){var y=void 0,b=void 0;h==a.length-1?(b=a.join(" "),y=i):(b=a.slice(0,h+1).join(" "),y="...");var S=n[b];if(!S)n[b]=y;else if(S!=y)throw new Error("Inconsistent bindings for "+b)}delete e[s]}for(var j in n)e[j]=n[j];return e}function la(e,n,s,i){n=Es(n);var a=n.call?n.call(e,i):n[e];if(a===!1)return"nothing";if(a==="...")return"multi";if(a!=null&&s(a))return"handled";if(n.fallthrough){if(Object.prototype.toString.call(n.fallthrough)!="[object Array]")return la(e,n.fallthrough,s,i);for(var h=0;h<n.fallthrough.length;h++){var y=la(e,n.fallthrough[h],s,i);if(y)return y}}}function Cu(e){var n=typeof e=="string"?e:Xr[e.keyCode];return n=="Ctrl"||n=="Alt"||n=="Shift"||n=="Mod"}function Tu(e,n,s){var i=e;return n.altKey&&i!="Alt"&&(e="Alt-"+e),(Ee?n.metaKey:n.ctrlKey)&&i!="Ctrl"&&(e="Ctrl-"+e),(Ee?n.ctrlKey:n.metaKey)&&i!="Mod"&&(e="Cmd-"+e),!s&&n.shiftKey&&i!="Shift"&&(e="Shift-"+e),e}function ju(e,n){if(U&&e.keyCode==34&&e.char)return!1;var s=Xr[e.keyCode];return s==null||e.altGraphKey?!1:(e.keyCode==3&&e.code&&(s=e.code),Tu(s,e,n))}function Es(e){return typeof e=="string"?Oi[e]:e}function ua(e,n){for(var s=e.doc.sel.ranges,i=[],a=0;a<s.length;a++){for(var h=n(s[a]);i.length&&Ue(h.from,Xe(i).to)<=0;){var y=i.pop();if(Ue(y.from,h.from)<0){h.from=y.from;break}}i.push(h)}Pn(e,function(){for(var b=i.length-1;b>=0;b--)ra(e.doc,"",i[b].from,i[b].to,"+delete");Ks(e)})}function Xa(e,n,s){var i=Kt(e.text,n+s,s);return i<0||i>e.text.length?null:i}function Qa(e,n,s){var i=Xa(e,n.ch,s);return i==null?null:new de(n.line,i,s<0?"after":"before")}function zl(e,n,s,i,a){if(e){n.doc.direction=="rtl"&&(a=-a);var h=wt(s,n.doc.direction);if(h){var y=a<0?Xe(h):h[0],b=a<0==(y.level==1),S=b?"after":"before",j;if(y.level>0||n.doc.direction=="rtl"){var F=Ci(n,s);j=a<0?s.text.length-1:0;var G=jr(n,F,j).top;j=Nn(function(oe){return jr(n,F,oe).top==G},a<0==(y.level==1)?y.from:y.to-1,j),S=="before"&&(j=Xa(s,j,1))}else j=a<0?y.to:y.from;return new de(i,j,S)}}return new de(i,a<0?s.text.length:0,a<0?"before":"after")}function Nu(e,n,s,i){var a=wt(n,e.doc.direction);if(!a)return Qa(n,s,i);s.ch>=n.text.length?(s.ch=n.text.length,s.sticky="before"):s.ch<=0&&(s.ch=0,s.sticky="after");var h=Ar(a,s.ch,s.sticky),y=a[h];if(e.doc.direction=="ltr"&&y.level%2==0&&(i>0?y.to>s.ch:y.from<s.ch))return Qa(n,s,i);var b=function(Te,He){return Xa(n,Te instanceof de?Te.ch:Te,He)},S,j=function(Te){return e.options.lineWrapping?(S=S||Ci(e,n),hu(e,n,S,Te)):{begin:0,end:n.text.length}},F=j(s.sticky=="before"?b(s,-1):s.ch);if(e.doc.direction=="rtl"||y.level==1){var G=y.level==1==i<0,oe=b(s,G?1:-1);if(oe!=null&&(G?oe<=y.to&&oe<=F.end:oe>=y.from&&oe>=F.begin)){var re=G?"before":"after";return new de(s.line,oe,re)}}var ye=function(Te,He,ze){for(var Ye=function(Et,Un){return Un?new de(s.line,b(Et,1),"before"):new de(s.line,Et,"after")};Te>=0&&Te<a.length;Te+=He){var pt=a[Te],Je=He>0==(pt.level!=1),St=Je?ze.begin:b(ze.end,-1);if(pt.from<=St&&St<pt.to||(St=Je?pt.from:b(pt.to,-1),ze.begin<=St&&St<ze.end))return Ye(St,Je)}},_e=ye(h+i,i,F);if(_e)return _e;var Pe=i>0?F.end:b(F.begin,-1);return Pe!=null&&!(i>0&&Pe==n.text.length)&&(_e=ye(i>0?0:a.length-1,i,j(Pe)),_e)?_e:null}var Za={selectAll:Qi,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),Ut)},killLine:function(e){return ua(e,function(n){if(n.empty()){var s=Ve(e.doc,n.head.line).text.length;return n.head.ch==s&&n.head.line<e.lastLine()?{from:n.head,to:de(n.head.line+1,0)}:{from:n.head,to:de(n.head.line,s)}}else return{from:n.from(),to:n.to()}})},deleteLine:function(e){return ua(e,function(n){return{from:de(n.from().line,0),to:gt(e.doc,de(n.to().line+1,0))}})},delLineLeft:function(e){return ua(e,function(n){return{from:de(n.from().line,0),to:n.from()}})},delWrappedLineLeft:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return{from:i,to:n.from()}})},delWrappedLineRight:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div");return{from:n.from(),to:i}})},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(de(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(de(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy(function(n){return Eu(e,n.head.line)},{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy(function(n){return Pu(e,n.head)},{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy(function(n){return qc(e,n.head.line)},{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div")},tt)},goLineLeft:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:0,top:s},"div")},tt)},goLineLeftSmart:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return i.ch<e.getLine(i.line).search(/\S/)?Pu(e,n.head):i},tt)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("	")},insertSoftTab:function(e){for(var n=[],s=e.listSelections(),i=e.options.tabSize,a=0;a<s.length;a++){var h=s[a].from(),y=Re(e.getLine(h.line),h.ch,i);n.push(ct(i-y%i))}e.replaceSelections(n)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return Pn(e,function(){for(var n=e.listSelections(),s=[],i=0;i<n.length;i++)if(n[i].empty()){var a=n[i].head,h=Ve(e.doc,a.line).text;if(h){if(a.ch==h.length&&(a=new de(a.line,a.ch-1)),a.ch>0)a=new de(a.line,a.ch+1),e.replaceRange(h.charAt(a.ch-1)+h.charAt(a.ch-2),de(a.line,a.ch-2),a,"+transpose");else if(a.line>e.doc.first){var y=Ve(e.doc,a.line-1).text;y&&(a=new de(a.line,1),e.replaceRange(h.charAt(0)+e.doc.lineSeparator()+y.charAt(y.length-1),de(a.line-1,y.length-1),a,"+transpose"))}}s.push(new Rt(a,a))}e.setSelections(s)})},newlineAndIndent:function(e){return Pn(e,function(){for(var n=e.listSelections(),s=n.length-1;s>=0;s--)e.replaceRange(e.doc.lineSeparator(),n[s].anchor,n[s].head,"+input");n=e.listSelections();for(var i=0;i<n.length;i++)e.indentLine(n[i].from().line,null,!0);Ks(e)})},openLine:function(e){return e.replaceSelection(`
`,"start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function Eu(e,n){var s=Ve(e.doc,n),i=xn(s);return i!=s&&(n=L(i)),zl(!0,e,i,n,1)}function qc(e,n){var s=Ve(e.doc,n),i=vo(s);return i!=s&&(n=L(i)),zl(!0,e,s,n,-1)}function Pu(e,n){var s=Eu(e,n.line),i=Ve(e.doc,s.line),a=wt(i,e.doc.direction);if(!a||a[0].level==0){var h=Math.max(s.ch,i.text.search(/\S/)),y=n.line==s.line&&n.ch<=h&&n.ch;return de(s.line,y?0:h,s.sticky)}return s}function eo(e,n,s){if(typeof n=="string"&&(n=Za[n],!n))return!1;e.display.input.ensurePolled();var i=e.display.shift,a=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),s&&(e.display.shift=!1),a=n(e)!=Yt}finally{e.display.shift=i,e.state.suppressEdits=!1}return a}function $c(e,n,s){for(var i=0;i<e.state.keyMaps.length;i++){var a=la(n,e.state.keyMaps[i],s,e);if(a)return a}return e.options.extraKeys&&la(n,e.options.extraKeys,s,e)||la(n,e.options.keyMap,s,e)}var Kc=new et;function to(e,n,s,i){var a=e.state.keySeq;if(a){if(Cu(n))return"handled";if(/\'$/.test(n)?e.state.keySeq=null:Kc.set(50,function(){e.state.keySeq==a&&(e.state.keySeq=null,e.display.input.reset())}),Gc(e,a+" "+n,s,i))return!0}return Gc(e,n,s,i)}function Gc(e,n,s,i){var a=$c(e,n,i);return a=="multi"&&(e.state.keySeq=n),a=="handled"&&zn(e,"keyHandled",e,n,s),(a=="handled"||a=="multi")&&(Qt(s),$s(e)),!!a}function Lu(e,n){var s=ju(n,!0);return s?n.shiftKey&&!e.state.keySeq?to(e,"Shift-"+s,n,function(i){return eo(e,i,!0)})||to(e,s,n,function(i){if(typeof i=="string"?/^go[A-Z]/.test(i):i.motion)return eo(e,i)}):to(e,s,n,function(i){return eo(e,i)}):!1}function gp(e,n,s){return to(e,"'"+s+"'",n,function(i){return eo(e,i,!0)})}var Au=null;function Ru(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&(n.curOp.focus=E(Ae(n)),!Vt(n,e))){w&&C<11&&e.keyCode==27&&(e.returnValue=!1);var s=e.keyCode;n.display.shift=s==16||e.shiftKey;var i=Lu(n,e);U&&(Au=i?s:null,!i&&s==88&&!Os&&(q?e.metaKey:e.ctrlKey)&&n.replaceSelection("",null,"cut")),m&&!q&&!i&&s==46&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),s==18&&!/\bCodeMirror-crosshair\b/.test(n.display.lineDiv.className)&&Yc(n)}}function Yc(e){var n=e.display.lineDiv;H(n,"CodeMirror-crosshair");function s(i){(i.keyCode==18||!i.altKey)&&(De(n,"CodeMirror-crosshair"),nn(document,"keyup",s),nn(document,"mouseover",s))}st(document,"keyup",s),st(document,"mouseover",s)}function Iu(e){e.keyCode==16&&(this.doc.sel.shift=!1),Vt(this,e)}function $o(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&!(qi(n.display,e)||Vt(n,e)||e.ctrlKey&&!e.altKey||q&&e.metaKey)){var s=e.keyCode,i=e.charCode;if(U&&s==Au){Au=null,Qt(e);return}if(!(U&&(!e.which||e.which<10)&&Lu(n,e))){var a=String.fromCharCode(i??s);a!="\b"&&(gp(n,e,a)||n.display.input.onKeyPress(e))}}}var yp=400,Ou=function(e,n,s){this.time=e,this.pos=n,this.button=s};Ou.prototype.compare=function(e,n,s){return this.time+yp>e&&Ue(n,this.pos)==0&&s==this.button};var Ko,gr;function Du(e,n){var s=+new Date;return gr&&gr.compare(s,e,n)?(Ko=gr=null,"triple"):Ko&&Ko.compare(s,e,n)?(gr=new Ou(s,e,n),Ko=null,"double"):(Ko=new Ou(s,e,n),gr=null,"single")}function Go(e){var n=this,s=n.display;if(!(Vt(n,e)||s.activeTouch&&s.input.supportsTouch())){if(s.input.ensurePolled(),s.shift=e.shiftKey,qi(s,e)){N||(s.scroller.draggable=!1,setTimeout(function(){return s.scroller.draggable=!0},100));return}if(!Fl(n,e)){var i=gs(n,e),a=Yn(e),h=i?Du(i,a):"single";Ie(n).focus(),a==1&&n.state.selectingText&&n.state.selectingText(e),!(i&&Vc(n,a,i,h,e))&&(a==1?i?Xc(n,i,h,e):vi(e)==s.scroller&&Qt(e):a==2?(i&&zo(n.doc,i),setTimeout(function(){return s.input.focus()},20)):a==3&&(Se?n.display.input.onContextMenu(e):kl(n)))}}}function Vc(e,n,s,i,a){var h="Click";return i=="double"?h="Double"+h:i=="triple"&&(h="Triple"+h),h=(n==1?"Left":n==2?"Middle":"Right")+h,to(e,Tu(h,a),a,function(y){if(typeof y=="string"&&(y=Za[y]),!y)return!1;var b=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),b=y(e,s)!=Yt}finally{e.state.suppressEdits=!1}return b})}function Jc(e,n,s){var i=e.getOption("configureMouse"),a=i?i(e,n,s):{};if(a.unit==null){var h=J?s.shiftKey&&s.metaKey:s.altKey;a.unit=h?"rectangle":n=="single"?"char":n=="double"?"word":"line"}return(a.extend==null||e.doc.extend)&&(a.extend=e.doc.extend||s.shiftKey),a.addNew==null&&(a.addNew=q?s.metaKey:s.ctrlKey),a.moveOnDrag==null&&(a.moveOnDrag=!(q?s.altKey:s.ctrlKey)),a}function Xc(e,n,s,i){w?setTimeout(Oe(Rc,e),0):e.curOp.focus=E(Ae(e));var a=Jc(e,s,i),h=e.doc.sel,y;e.options.dragDrop&&wa&&!e.isReadOnly()&&s=="single"&&(y=h.contains(n))>-1&&(Ue((y=h.ranges[y]).from(),n)<0||n.xRel>0)&&(Ue(y.to(),n)>0||n.xRel<0)?Mu(e,i,n,a):zu(e,i,n,a)}function Mu(e,n,s,i){var a=e.display,h=!1,y=fn(e,function(j){N&&(a.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:kl(e)),nn(a.wrapper.ownerDocument,"mouseup",y),nn(a.wrapper.ownerDocument,"mousemove",b),nn(a.scroller,"dragstart",S),nn(a.scroller,"drop",y),h||(Qt(j),i.addNew||zo(e.doc,s,null,null,i.extend),N&&!$||w&&C==9?setTimeout(function(){a.wrapper.ownerDocument.body.focus({preventScroll:!0}),a.input.focus()},20):a.input.focus())}),b=function(j){h=h||Math.abs(n.clientX-j.clientX)+Math.abs(n.clientY-j.clientY)>=10},S=function(){return h=!0};N&&(a.scroller.draggable=!0),e.state.draggingText=y,y.copy=!i.moveOnDrag,st(a.wrapper.ownerDocument,"mouseup",y),st(a.wrapper.ownerDocument,"mousemove",b),st(a.scroller,"dragstart",S),st(a.scroller,"drop",y),e.state.delayingBlurEvent=!0,setTimeout(function(){return a.input.focus()},20),a.scroller.dragDrop&&a.scroller.dragDrop()}function ca(e,n,s){if(s=="char")return new Rt(n,n);if(s=="word")return e.findWordAt(n);if(s=="line")return new Rt(de(n.line,0),gt(e.doc,de(n.line+1,0)));var i=s(e,n);return new Rt(i.from,i.to)}function zu(e,n,s,i){w&&kl(e);var a=e.display,h=e.doc;Qt(n);var y,b,S=h.sel,j=S.ranges;if(i.addNew&&!i.extend?(b=h.sel.contains(s),b>-1?y=j[b]:y=new Rt(s,s)):(y=h.sel.primary(),b=h.sel.primIndex),i.unit=="rectangle")i.addNew||(y=new Rt(s,s)),s=gs(e,n,!0,!0),b=-1;else{var F=ca(e,s,i.unit);i.extend?y=Cs(y,F.anchor,F.head,i.extend):y=F}i.addNew?b==-1?(b=j.length,Hn(h,Nr(e,j.concat([y]),b),{scroll:!1,origin:"*mouse"})):j.length>1&&j[b].empty()&&i.unit=="char"&&!i.extend?(Hn(h,Nr(e,j.slice(0,b).concat(j.slice(b+1)),0),{scroll:!1,origin:"*mouse"}),S=h.sel):qa(h,b,y,Tt):(b=0,Hn(h,new Xn([y],0),Tt),S=h.sel);var G=s;function oe(ze){if(Ue(G,ze)!=0)if(G=ze,i.unit=="rectangle"){for(var Ye=[],pt=e.options.tabSize,Je=Re(Ve(h,s.line).text,s.ch,pt),St=Re(Ve(h,ze.line).text,ze.ch,pt),Et=Math.min(Je,St),Un=Math.max(Je,St),an=Math.min(s.line,ze.line),vr=Math.min(e.lastLine(),Math.max(s.line,ze.line));an<=vr;an++){var ur=Ve(h,an).text,wn=nt(ur,Et,pt);Et==Un?Ye.push(new Rt(de(an,wn),de(an,wn))):ur.length>wn&&Ye.push(new Rt(de(an,wn),de(an,nt(ur,Un,pt))))}Ye.length||Ye.push(new Rt(s,s)),Hn(h,Nr(e,S.ranges.slice(0,b).concat(Ye),b),{origin:"*mouse",scroll:!1}),e.scrollIntoView(ze)}else{var xr=y,Tn=ca(e,ze,i.unit),kn=xr.anchor,Dt;Ue(Tn.anchor,kn)>0?(Dt=Tn.head,kn=zr(xr.from(),Tn.anchor)):(Dt=Tn.anchor,kn=hn(xr.to(),Tn.head));var ft=S.ranges.slice(0);ft[b]=Fu(e,new Rt(gt(h,kn),Dt)),Hn(h,Nr(e,ft,b),Tt)}}var re=a.wrapper.getBoundingClientRect(),ye=0;function _e(ze){var Ye=++ye,pt=gs(e,ze,!0,i.unit=="rectangle");if(pt)if(Ue(pt,G)!=0){e.curOp.focus=E(Ae(e)),oe(pt);var Je=ys(a,h);(pt.line>=Je.to||pt.line<Je.from)&&setTimeout(fn(e,function(){ye==Ye&&_e(ze)}),150)}else{var St=ze.clientY<re.top?-20:ze.clientY>re.bottom?20:0;St&&setTimeout(fn(e,function(){ye==Ye&&(a.scroller.scrollTop+=St,_e(ze))}),50)}}function Pe(ze){e.state.selectingText=!1,ye=1/0,ze&&(Qt(ze),a.input.focus()),nn(a.wrapper.ownerDocument,"mousemove",Te),nn(a.wrapper.ownerDocument,"mouseup",He),h.history.lastSelOrigin=null}var Te=fn(e,function(ze){ze.buttons===0||!Yn(ze)?Pe(ze):_e(ze)}),He=fn(e,Pe);e.state.selectingText=He,st(a.wrapper.ownerDocument,"mousemove",Te),st(a.wrapper.ownerDocument,"mouseup",He)}function Fu(e,n){var s=n.anchor,i=n.head,a=Ve(e.doc,s.line);if(Ue(s,i)==0&&s.sticky==i.sticky)return n;var h=wt(a);if(!h)return n;var y=Ar(h,s.ch,s.sticky),b=h[y];if(b.from!=s.ch&&b.to!=s.ch)return n;var S=y+(b.from==s.ch==(b.level!=1)?0:1);if(S==0||S==h.length)return n;var j;if(i.line!=s.line)j=(i.line-s.line)*(e.doc.direction=="ltr"?1:-1)>0;else{var F=Ar(h,i.ch,i.sticky),G=F-y||(i.ch-s.ch)*(b.level==1?-1:1);F==S-1||F==S?j=G<0:j=G>0}var oe=h[S+(j?-1:0)],re=j==(oe.level==1),ye=re?oe.from:oe.to,_e=re?"after":"before";return s.ch==ye&&s.sticky==_e?n:new Rt(new de(s.line,ye,_e),i)}function Qc(e,n,s,i){var a,h;if(n.touches)a=n.touches[0].clientX,h=n.touches[0].clientY;else try{a=n.clientX,h=n.clientY}catch{return!1}if(a>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;i&&Qt(n);var y=e.display,b=y.lineDiv.getBoundingClientRect();if(h>b.bottom||!In(e,s))return un(n);h-=b.top-y.viewOffset;for(var S=0;S<e.display.gutterSpecs.length;++S){var j=y.gutters.childNodes[S];if(j&&j.getBoundingClientRect().right>=a){var F=K(e.doc,h),G=e.display.gutterSpecs[S];return zt(e,s,e,F,G.className,n),un(n)}}}function Fl(e,n){return Qc(e,n,"gutterClick",!0)}function Wu(e,n){qi(e.display,n)||Zc(e,n)||Vt(e,n,"contextmenu")||Se||e.display.input.onContextMenu(n)}function Zc(e,n){return In(e,"gutterContextMenu")?Qc(e,n,"gutterContextMenu",!1):!1}function Hu(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),La(e)}var da={toString:function(){return"CodeMirror.Init"}},ed={},rr={};function yr(e){var n=e.optionHandlers;function s(i,a,h,y){e.defaults[i]=a,h&&(n[i]=y?function(b,S,j){j!=da&&h(b,S,j)}:h)}e.defineOption=s,e.Init=da,s("value","",function(i,a){return i.setValue(a)},!0),s("mode",null,function(i,a){i.doc.modeOption=a,jl(i)},!0),s("indentUnit",2,jl,!0),s("indentWithTabs",!1),s("smartIndent",!0),s("tabSize",4,function(i){Qs(i),La(i),ar(i)},!0),s("lineSeparator",null,function(i,a){if(i.doc.lineSep=a,!!a){var h=[],y=i.doc.first;i.doc.iter(function(S){for(var j=0;;){var F=S.text.indexOf(a,j);if(F==-1)break;j=F+a.length,h.push(de(y,F))}y++});for(var b=h.length-1;b>=0;b--)ra(i.doc,a,h[b],de(h[b].line,h[b].ch+a.length))}}),s("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,function(i,a,h){i.state.specialChars=new RegExp(a.source+(a.test("	")?"":"|	"),"g"),h!=da&&i.refresh()}),s("specialCharPlaceholder",Jd,function(i){return i.refresh()},!0),s("electricChars",!0),s("inputStyle",B?"contenteditable":"textarea",function(){throw new Error("inputStyle can not (yet) be changed in a running editor")},!0),s("spellcheck",!1,function(i,a){return i.getInputField().spellcheck=a},!0),s("autocorrect",!1,function(i,a){return i.getInputField().autocorrect=a},!0),s("autocapitalize",!1,function(i,a){return i.getInputField().autocapitalize=a},!0),s("rtlMoveVisually",!te),s("wholeLineUpdateBefore",!0),s("theme","default",function(i){Hu(i),Hr(i)},!0),s("keyMap","default",function(i,a,h){var y=Es(a),b=h!=da&&Es(h);b&&b.detach&&b.detach(i,y),y.attach&&y.attach(i,b||null)}),s("extraKeys",null),s("configureMouse",null),s("lineWrapping",!1,nd,!0),s("gutters",[],function(i,a){i.display.gutterSpecs=Wa(a,i.options.lineNumbers),Hr(i)},!0),s("fixedGutter",!0,function(i,a){i.display.gutters.style.left=a?Ia(i.display)+"px":"0",i.refresh()},!0),s("coverGutterNextToScrollbar",!1,function(i){return Ys(i)},!0),s("scrollbarStyle","native",function(i){Cl(i),Ys(i),i.display.scrollbars.setScrollTop(i.doc.scrollTop),i.display.scrollbars.setScrollLeft(i.doc.scrollLeft)},!0),s("lineNumbers",!1,function(i,a){i.display.gutterSpecs=Wa(i.options.gutters,a),Hr(i)},!0),s("firstLineNumber",1,Hr,!0),s("lineNumberFormatter",function(i){return i},Hr,!0),s("showCursorWhenSelecting",!1,Gr,!0),s("resetSelectionOnContextMenu",!0),s("lineWiseCopyCut",!0),s("pasteLinesPerSelection",!0),s("selectionsMayTouch",!1),s("readOnly",!1,function(i,a){a=="nocursor"&&(Ht(i),i.display.input.blur()),i.display.input.readOnlyChanged(a)}),s("screenReaderLabel",null,function(i,a){a=a===""?null:a,i.display.input.screenReaderLabelChanged(a)}),s("disableInput",!1,function(i,a){a||i.display.input.reset()},!0),s("dragDrop",!0,td),s("allowDropFileTypes",null),s("cursorBlinkRate",530),s("cursorScrollMargin",0),s("cursorHeight",1,Gr,!0),s("singleCursorHeightPerLine",!0,Gr,!0),s("workTime",100),s("workDelay",100),s("flattenSpans",!0,Qs,!0),s("addModeClass",!1,Qs,!0),s("pollInterval",100),s("undoDepth",200,function(i,a){return i.doc.history.undoDepth=a}),s("historyEventDelay",1250),s("viewportMargin",10,function(i){return i.refresh()},!0),s("maxHighlightLength",1e4,Qs,!0),s("moveInputWithCursor",!0,function(i,a){a||i.display.input.resetPosition()}),s("tabindex",null,function(i,a){return i.display.input.getField().tabIndex=a||""}),s("autofocus",null),s("direction","ltr",function(i,a){return i.doc.setDirection(a)},!0),s("phrases",null)}function td(e,n,s){var i=s&&s!=da;if(!n!=!i){var a=e.display.dragFunctions,h=n?st:nn;h(e.display.scroller,"dragstart",a.start),h(e.display.scroller,"dragenter",a.enter),h(e.display.scroller,"dragover",a.over),h(e.display.scroller,"dragleave",a.leave),h(e.display.scroller,"drop",a.drop)}}function nd(e){e.options.lineWrapping?(H(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(De(e.display.wrapper,"CodeMirror-wrap"),ut(e)),_o(e),ar(e),La(e),setTimeout(function(){return Ys(e)},100)}function tn(e,n){var s=this;if(!(this instanceof tn))return new tn(e,n);this.options=n=n?qe(n):{},qe(ed,n,!1);var i=n.value;typeof i=="string"?i=new It(i,n.mode,null,n.lineSeparator,n.direction):n.mode&&(i.modeOption=n.mode),this.doc=i;var a=new tn.inputStyles[n.inputStyle](this),h=this.display=new Tl(e,i,a,n);h.wrapper.CodeMirror=this,Hu(this),n.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),Cl(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new et,keySeq:null,specialChars:null},n.autofocus&&!B&&h.input.focus(),w&&C<11&&setTimeout(function(){return s.display.input.reset(!0)},20),rd(this),_u(),ws(this),this.curOp.forceUpdate=!0,sn(this,i),n.autofocus&&!B||this.hasFocus()?setTimeout(function(){s.hasFocus()&&!s.state.focused&&Sl(s)},20):Ht(this);for(var y in rr)rr.hasOwnProperty(y)&&rr[y](this,n[y],da);vu(this),n.finishInit&&n.finishInit(this);for(var b=0;b<Wl.length;++b)Wl[b](this);Yr(this),N&&n.lineWrapping&&getComputedStyle(h.lineDiv).textRendering=="optimizelegibility"&&(h.lineDiv.style.textRendering="auto")}tn.defaults=ed,tn.optionHandlers=rr;function rd(e){var n=e.display;st(n.scroller,"mousedown",fn(e,Go)),w&&C<11?st(n.scroller,"dblclick",fn(e,function(S){if(!Vt(e,S)){var j=gs(e,S);if(!(!j||Fl(e,S)||qi(e.display,S))){Qt(S);var F=e.findWordAt(j);zo(e.doc,F.anchor,F.head)}}})):st(n.scroller,"dblclick",function(S){return Vt(e,S)||Qt(S)}),st(n.scroller,"contextmenu",function(S){return Wu(e,S)}),st(n.input.getField(),"contextmenu",function(S){n.scroller.contains(S.target)||Wu(e,S)});var s,i={end:0};function a(){n.activeTouch&&(s=setTimeout(function(){return n.activeTouch=null},1e3),i=n.activeTouch,i.end=+new Date)}function h(S){if(S.touches.length!=1)return!1;var j=S.touches[0];return j.radiusX<=1&&j.radiusY<=1}function y(S,j){if(j.left==null)return!0;var F=j.left-S.left,G=j.top-S.top;return F*F+G*G>400}st(n.scroller,"touchstart",function(S){if(!Vt(e,S)&&!h(S)&&!Fl(e,S)){n.input.ensurePolled(),clearTimeout(s);var j=+new Date;n.activeTouch={start:j,moved:!1,prev:j-i.end<=300?i:null},S.touches.length==1&&(n.activeTouch.left=S.touches[0].pageX,n.activeTouch.top=S.touches[0].pageY)}}),st(n.scroller,"touchmove",function(){n.activeTouch&&(n.activeTouch.moved=!0)}),st(n.scroller,"touchend",function(S){var j=n.activeTouch;if(j&&!qi(n,S)&&j.left!=null&&!j.moved&&new Date-j.start<300){var F=e.coordsChar(n.activeTouch,"page"),G;!j.prev||y(j,j.prev)?G=new Rt(F,F):!j.prev.prev||y(j,j.prev.prev)?G=e.findWordAt(F):G=new Rt(de(F.line,0),gt(e.doc,de(F.line+1,0))),e.setSelection(G.anchor,G.head),e.focus(),Qt(S)}a()}),st(n.scroller,"touchcancel",a),st(n.scroller,"scroll",function(){n.scroller.clientHeight&&(xs(e,n.scroller.scrollTop),Yi(e,n.scroller.scrollLeft,!0),zt(e,"scroll",e))}),st(n.scroller,"mousewheel",function(S){return Js(e,S)}),st(n.scroller,"DOMMouseScroll",function(S){return Js(e,S)}),st(n.wrapper,"scroll",function(){return n.wrapper.scrollTop=n.wrapper.scrollLeft=0}),n.dragFunctions={enter:function(S){Vt(e,S)||hr(S)},over:function(S){Vt(e,S)||(mp(e,S),hr(S))},start:function(S){return qo(e,S)},drop:fn(e,Uo),leave:function(S){Vt(e,S)||nr(e)}};var b=n.input.getField();st(b,"keyup",function(S){return Iu.call(e,S)}),st(b,"keydown",fn(e,Ru)),st(b,"keypress",fn(e,$o)),st(b,"focus",function(S){return Sl(e,S)}),st(b,"blur",function(S){return Ht(e,S)})}var Wl=[];tn.defineInitHook=function(e){return Wl.push(e)};function pa(e,n,s,i){var a=e.doc,h;s==null&&(s="add"),s=="smart"&&(a.mode.indent?h=At(e,n).state:s="prev");var y=e.options.tabSize,b=Ve(a,n),S=Re(b.text,null,y);b.stateAfter&&(b.stateAfter=null);var j=b.text.match(/^\s*/)[0],F;if(!i&&!/\S/.test(b.text))F=0,s="not";else if(s=="smart"&&(F=a.mode.indent(h,b.text.slice(j.length),b.text),F==Yt||F>150)){if(!i)return;s="prev"}s=="prev"?n>a.first?F=Re(Ve(a,n-1).text,null,y):F=0:s=="add"?F=S+e.options.indentUnit:s=="subtract"?F=S-e.options.indentUnit:typeof s=="number"&&(F=S+s),F=Math.max(0,F);var G="",oe=0;if(e.options.indentWithTabs)for(var re=Math.floor(F/y);re;--re)oe+=y,G+="	";if(oe<F&&(G+=ct(F-oe)),G!=j)return ra(a,G,de(n,0),de(n,j.length),"+input"),b.stateAfter=null,!0;for(var ye=0;ye<a.sel.ranges.length;ye++){var _e=a.sel.ranges[ye];if(_e.head.line==n&&_e.head.ch<j.length){var Pe=de(n,j.length);qa(a,ye,new Rt(Pe,Pe));break}}}var Qr=null;function no(e){Qr=e}function Hl(e,n,s,i,a){var h=e.doc;e.display.shift=!1,i||(i=h.sel);var y=+new Date-200,b=a=="paste"||e.state.pasteIncoming>y,S=On(n),j=null;if(b&&i.ranges.length>1)if(Qr&&Qr.text.join(`
`)==n){if(i.ranges.length%Qr.text.length==0){j=[];for(var F=0;F<Qr.text.length;F++)j.push(h.splitLines(Qr.text[F]))}}else S.length==i.ranges.length&&e.options.pasteLinesPerSelection&&(j=rt(S,function(Te){return[Te]}));for(var G=e.curOp.updateInput,oe=i.ranges.length-1;oe>=0;oe--){var re=i.ranges[oe],ye=re.from(),_e=re.to();re.empty()&&(s&&s>0?ye=de(ye.line,ye.ch-s):e.state.overwrite&&!b?_e=de(_e.line,Math.min(Ve(h,_e.line).text.length,_e.ch+Xe(S).length)):b&&Qr&&Qr.lineWise&&Qr.text.join(`
`)==S.join(`
`)&&(ye=_e=de(ye.line,0)));var Pe={from:ye,to:_e,text:j?j[oe%j.length]:S,origin:a||(b?"paste":e.state.cutIncoming>y?"cut":"+input")};na(e.doc,Pe),zn(e,"inputRead",e,Pe)}n&&!b&&Bl(e,n),Ks(e),e.curOp.updateInput<2&&(e.curOp.updateInput=G),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function Bu(e,n){var s=e.clipboardData&&e.clipboardData.getData("Text");if(s)return e.preventDefault(),!n.isReadOnly()&&!n.options.disableInput&&n.hasFocus()&&Pn(n,function(){return Hl(n,s,0,null,"paste")}),!0}function Bl(e,n){if(!(!e.options.electricChars||!e.options.smartIndent))for(var s=e.doc.sel,i=s.ranges.length-1;i>=0;i--){var a=s.ranges[i];if(!(a.head.ch>100||i&&s.ranges[i-1].head.line==a.head.line)){var h=e.getModeAt(a.head),y=!1;if(h.electricChars){for(var b=0;b<h.electricChars.length;b++)if(n.indexOf(h.electricChars.charAt(b))>-1){y=pa(e,a.head.line,"smart");break}}else h.electricInput&&h.electricInput.test(Ve(e.doc,a.head.line).text.slice(0,a.head.ch))&&(y=pa(e,a.head.line,"smart"));y&&zn(e,"electricInput",e,a.head.line)}}}function Ul(e){for(var n=[],s=[],i=0;i<e.doc.sel.ranges.length;i++){var a=e.doc.sel.ranges[i].head.line,h={anchor:de(a,0),head:de(a+1,0)};s.push(h),n.push(e.getRange(h.anchor,h.head))}return{text:n,ranges:s}}function ql(e,n,s,i){e.setAttribute("autocorrect",s?"on":"off"),e.setAttribute("autocapitalize",i?"on":"off"),e.setAttribute("spellcheck",!!n)}function $l(){var e=A("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),n=A("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return N?e.style.width="1000px":e.setAttribute("wrap","off"),z&&(e.style.border="1px solid black"),n}function Kl(e){var n=e.optionHandlers,s=e.helpers={};e.prototype={constructor:e,focus:function(){Ie(this).focus(),this.display.input.focus()},setOption:function(i,a){var h=this.options,y=h[i];h[i]==a&&i!="mode"||(h[i]=a,n.hasOwnProperty(i)&&fn(this,n[i])(this,a,y),zt(this,"optionChange",this,i))},getOption:function(i){return this.options[i]},getDoc:function(){return this.doc},addKeyMap:function(i,a){this.state.keyMaps[a?"push":"unshift"](Es(i))},removeKeyMap:function(i){for(var a=this.state.keyMaps,h=0;h<a.length;++h)if(a[h]==i||a[h].name==i)return a.splice(h,1),!0},addOverlay:Cn(function(i,a){var h=i.token?i:e.getMode(this.options,i);if(h.startState)throw new Error("Overlays may not be stateful.");ue(this.state.overlays,{mode:h,modeSpec:i,opaque:a&&a.opaque,priority:a&&a.priority||0},function(y){return y.priority}),this.state.modeGen++,ar(this)}),removeOverlay:Cn(function(i){for(var a=this.state.overlays,h=0;h<a.length;++h){var y=a[h].modeSpec;if(y==i||typeof i=="string"&&y.name==i){a.splice(h,1),this.state.modeGen++,ar(this);return}}}),indentLine:Cn(function(i,a,h){typeof a!="string"&&typeof a!="number"&&(a==null?a=this.options.smartIndent?"smart":"prev":a=a?"add":"subtract"),xe(this.doc,i)&&pa(this,i,a,h)}),indentSelection:Cn(function(i){for(var a=this.doc.sel.ranges,h=-1,y=0;y<a.length;y++){var b=a[y];if(b.empty())b.head.line>h&&(pa(this,b.head.line,i,!0),h=b.head.line,y==this.doc.sel.primIndex&&Ks(this));else{var S=b.from(),j=b.to(),F=Math.max(h,S.line);h=Math.min(this.lastLine(),j.line-(j.ch?0:1))+1;for(var G=F;G<h;++G)pa(this,G,i);var oe=this.doc.sel.ranges;S.ch==0&&a.length==oe.length&&oe[y].from().ch>0&&qa(this.doc,y,new Rt(S,oe[y].to()),Ut)}}}),getTokenAt:function(i,a){return os(this,i,a)},getLineTokens:function(i,a){return os(this,de(i),a,!0)},getTokenTypeAt:function(i){i=gt(this.doc,i);var a=Ca(this,Ve(this.doc,i.line)),h=0,y=(a.length-1)/2,b=i.ch,S;if(b==0)S=a[2];else for(;;){var j=h+y>>1;if((j?a[j*2-1]:0)>=b)y=j;else if(a[j*2+1]<b)h=j+1;else{S=a[j*2+2];break}}var F=S?S.indexOf("overlay "):-1;return F<0?S:F==0?null:S.slice(0,F-1)},getModeAt:function(i){var a=this.doc.mode;return a.innerMode?e.innerMode(a,this.getTokenAt(i).state).mode:a},getHelper:function(i,a){return this.getHelpers(i,a)[0]},getHelpers:function(i,a){var h=[];if(!s.hasOwnProperty(a))return h;var y=s[a],b=this.getModeAt(i);if(typeof b[a]=="string")y[b[a]]&&h.push(y[b[a]]);else if(b[a])for(var S=0;S<b[a].length;S++){var j=y[b[a][S]];j&&h.push(j)}else b.helperType&&y[b.helperType]?h.push(y[b.helperType]):y[b.name]&&h.push(y[b.name]);for(var F=0;F<y._global.length;F++){var G=y._global[F];G.pred(b,this)&&Ge(h,G.val)==-1&&h.push(G.val)}return h},getStateAfter:function(i,a){var h=this.doc;return i=Sa(h,i??h.first+h.size-1),At(this,i+1,a).state},cursorCoords:function(i,a){var h,y=this.doc.sel.primary();return i==null?h=y.head:typeof i=="object"?h=gt(this.doc,i):h=i?y.from():y.to(),_n(this,h,a||"page")},charCoords:function(i,a){return gl(this,gt(this.doc,i),a||"page")},coordsChar:function(i,a){return i=Lc(this,i,a||"page"),vl(this,i.left,i.top)},lineAtHeight:function(i,a){return i=Lc(this,{top:i,left:0},a||"page").top,K(this.doc,i+this.display.viewOffset)},heightAtLine:function(i,a,h){var y=!1,b;if(typeof i=="number"){var S=this.doc.first+this.doc.size-1;i<this.doc.first?i=this.doc.first:i>S&&(i=S,y=!0),b=Ve(this.doc,i)}else b=i;return ml(this,b,{top:0,left:0},a||"page",h||y).top+(y?this.doc.height-Fe(b):0)},defaultTextHeight:function(){return Ti(this.display)},defaultCharWidth:function(){return ms(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(i,a,h,y,b){var S=this.display;i=_n(this,gt(this.doc,i));var j=i.bottom,F=i.left;if(a.style.position="absolute",a.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(a),S.sizer.appendChild(a),y=="over")j=i.top;else if(y=="above"||y=="near"){var G=Math.max(S.wrapper.clientHeight,this.doc.height),oe=Math.max(S.sizer.clientWidth,S.lineSpace.clientWidth);(y=="above"||i.bottom+a.offsetHeight>G)&&i.top>a.offsetHeight?j=i.top-a.offsetHeight:i.bottom+a.offsetHeight<=G&&(j=i.bottom),F+a.offsetWidth>oe&&(F=oe-a.offsetWidth)}a.style.top=j+"px",a.style.left=a.style.right="",b=="right"?(F=S.sizer.clientWidth-a.offsetWidth,a.style.right="0px"):(b=="left"?F=0:b=="middle"&&(F=(S.sizer.clientWidth-a.offsetWidth)/2),a.style.left=F+"px"),h&&No(this,{left:F,top:j,right:F+a.offsetWidth,bottom:j+a.offsetHeight})},triggerOnKeyDown:Cn(Ru),triggerOnKeyPress:Cn($o),triggerOnKeyUp:Iu,triggerOnMouseDown:Cn(Go),execCommand:function(i){if(Za.hasOwnProperty(i))return Za[i].call(null,this)},triggerElectric:Cn(function(i){Bl(this,i)}),findPosH:function(i,a,h,y){var b=1;a<0&&(b=-1,a=-a);for(var S=gt(this.doc,i),j=0;j<a&&(S=Uu(this.doc,S,b,h,y),!S.hitSide);++j);return S},moveH:Cn(function(i,a){var h=this;this.extendSelectionsBy(function(y){return h.display.shift||h.doc.extend||y.empty()?Uu(h.doc,y.head,i,a,h.options.rtlMoveVisually):i<0?y.from():y.to()},tt)}),deleteH:Cn(function(i,a){var h=this.doc.sel,y=this.doc;h.somethingSelected()?y.replaceSelection("",null,"+delete"):ua(this,function(b){var S=Uu(y,b.head,i,a,!1);return i<0?{from:S,to:b.head}:{from:b.head,to:S}})}),findPosV:function(i,a,h,y){var b=1,S=y;a<0&&(b=-1,a=-a);for(var j=gt(this.doc,i),F=0;F<a;++F){var G=_n(this,j,"div");if(S==null?S=G.left:G.left=S,j=qu(this,G,b,h),j.hitSide)break}return j},moveV:Cn(function(i,a){var h=this,y=this.doc,b=[],S=!this.display.shift&&!y.extend&&y.sel.somethingSelected();if(y.extendSelectionsBy(function(F){if(S)return i<0?F.from():F.to();var G=_n(h,F.head,"div");F.goalColumn!=null&&(G.left=F.goalColumn),b.push(G.left);var oe=qu(h,G,i,a);return a=="page"&&F==y.sel.primary()&&vs(h,gl(h,oe,"div").top-G.top),oe},tt),b.length)for(var j=0;j<y.sel.ranges.length;j++)y.sel.ranges[j].goalColumn=b[j]}),findWordAt:function(i){var a=this.doc,h=Ve(a,i.line).text,y=i.ch,b=i.ch;if(h){var S=this.getHelper(i,"wordChars");(i.sticky=="before"||b==h.length)&&y?--y:++b;for(var j=h.charAt(y),F=dt(j,S)?function(G){return dt(G,S)}:/\s/.test(j)?function(G){return/\s/.test(G)}:function(G){return!/\s/.test(G)&&!dt(G)};y>0&&F(h.charAt(y-1));)--y;for(;b<h.length&&F(h.charAt(b));)++b}return new Rt(de(i.line,y),de(i.line,b))},toggleOverwrite:function(i){i!=null&&i==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?H(this.display.cursorDiv,"CodeMirror-overwrite"):De(this.display.cursorDiv,"CodeMirror-overwrite"),zt(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==E(Ae(this))},isReadOnly:function(){return!!(this.options.readOnly||this.doc.cantEdit)},scrollTo:Cn(function(i,a){Eo(this,i,a)}),getScrollInfo:function(){var i=this.display.scroller;return{left:i.scrollLeft,top:i.scrollTop,height:i.scrollHeight-li(this)-this.display.barHeight,width:i.scrollWidth-li(this)-this.display.barWidth,clientHeight:fs(this),clientWidth:hs(this)}},scrollIntoView:Cn(function(i,a){i==null?(i={from:this.doc.sel.primary().head,to:null},a==null&&(a=this.options.cursorScrollMargin)):typeof i=="number"?i={from:de(i,0),to:null}:i.from==null&&(i={from:i,to:null}),i.to||(i.to=i.from),i.margin=a||0,i.from.line!=null?pp(this,i):Lo(this,i.from,i.to,i.margin)}),setSize:Cn(function(i,a){var h=this,y=function(S){return typeof S=="number"||/^\d+$/.test(String(S))?S+"px":S};i!=null&&(this.display.wrapper.style.width=y(i)),a!=null&&(this.display.wrapper.style.height=y(a)),this.options.lineWrapping&&uu(this);var b=this.display.viewFrom;this.doc.iter(b,this.display.viewTo,function(S){if(S.widgets){for(var j=0;j<S.widgets.length;j++)if(S.widgets[j].noHScroll){Ki(h,b,"widget");break}}++b}),this.curOp.forceUpdate=!0,zt(this,"refresh",this)}),operation:function(i){return Pn(this,i)},startOperation:function(){return ws(this)},endOperation:function(){return Yr(this)},refresh:Cn(function(){var i=this.display.cachedTextHeight;ar(this),this.curOp.forceUpdate=!0,La(this),Eo(this,this.doc.scrollLeft,this.doc.scrollTop),or(this.display),(i==null||Math.abs(i-Ti(this.display))>.5||this.options.lineWrapping)&&_o(this),zt(this,"refresh",this)}),swapDoc:Cn(function(i){var a=this.doc;return a.cm=null,this.state.selectingText&&this.state.selectingText(),sn(this,i),La(this),this.display.input.reset(),Eo(this,i.scrollLeft,i.scrollTop),this.curOp.forceScroll=!0,zn(this,"swapDoc",this,a),a}),phrase:function(i){var a=this.options.phrases;return a&&Object.prototype.hasOwnProperty.call(a,i)?a[i]:i},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},vn(e),e.registerHelper=function(i,a,h){s.hasOwnProperty(i)||(s[i]=e[i]={_global:[]}),s[i][a]=h},e.registerGlobalHelper=function(i,a,h,y){e.registerHelper(i,a,y),s[i]._global.push({pred:h,val:y})}}function Uu(e,n,s,i,a){var h=n,y=s,b=Ve(e,n.line),S=a&&e.direction=="rtl"?-s:s;function j(){var He=n.line+S;return He<e.first||He>=e.first+e.size?!1:(n=new de(He,n.ch,n.sticky),b=Ve(e,He))}function F(He){var ze;if(i=="codepoint"){var Ye=b.text.charCodeAt(n.ch+(s>0?0:-1));if(isNaN(Ye))ze=null;else{var pt=s>0?Ye>=55296&&Ye<56320:Ye>=56320&&Ye<57343;ze=new de(n.line,Math.max(0,Math.min(b.text.length,n.ch+s*(pt?2:1))),-s)}}else a?ze=Nu(e.cm,b,n,s):ze=Qa(b,n,s);if(ze==null)if(!He&&j())n=zl(a,e.cm,b,n.line,S);else return!1;else n=ze;return!0}if(i=="char"||i=="codepoint")F();else if(i=="column")F(!0);else if(i=="word"||i=="group")for(var G=null,oe=i=="group",re=e.cm&&e.cm.getHelper(n,"wordChars"),ye=!0;!(s<0&&!F(!ye));ye=!1){var _e=b.text.charAt(n.ch)||`
`,Pe=dt(_e,re)?"w":oe&&_e==`
`?"n":!oe||/\s/.test(_e)?null:"p";if(oe&&!ye&&!Pe&&(Pe="s"),G&&G!=Pe){s<0&&(s=1,F(),n.sticky="after");break}if(Pe&&(G=Pe),s>0&&!F(!ye))break}var Te=Wo(e,n,h,y,!0);return Nt(h,Te)&&(Te.hitSide=!0),Te}function qu(e,n,s,i){var a=e.doc,h=n.left,y;if(i=="page"){var b=Math.min(e.display.wrapper.clientHeight,Ie(e).innerHeight||a(e).documentElement.clientHeight),S=Math.max(b-.5*Ti(e.display),3);y=(s>0?n.bottom:n.top)+s*S}else i=="line"&&(y=s>0?n.bottom+3:n.top-3);for(var j;j=vl(e,h,y),!!j.outside;){if(s<0?y<=0:y>=a.height){j.hitSide=!0;break}y+=s*5}return j}var Ot=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new et,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};Ot.prototype.init=function(e){var n=this,s=this,i=s.cm,a=s.div=e.lineDiv;a.contentEditable=!0,ql(a,i.options.spellcheck,i.options.autocorrect,i.options.autocapitalize);function h(b){for(var S=b.target;S;S=S.parentNode){if(S==a)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(S.className))break}return!1}st(a,"paste",function(b){!h(b)||Vt(i,b)||Bu(b,i)||C<=11&&setTimeout(fn(i,function(){return n.updateFromDOM()}),20)}),st(a,"compositionstart",function(b){n.composing={data:b.data,done:!1}}),st(a,"compositionupdate",function(b){n.composing||(n.composing={data:b.data,done:!1})}),st(a,"compositionend",function(b){n.composing&&(b.data!=n.composing.data&&n.readFromDOMSoon(),n.composing.done=!0)}),st(a,"touchstart",function(){return s.forceCompositionEnd()}),st(a,"input",function(){n.composing||n.readFromDOMSoon()});function y(b){if(!(!h(b)||Vt(i,b))){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()}),b.type=="cut"&&i.replaceSelection("",null,"cut");else if(i.options.lineWiseCopyCut){var S=Ul(i);no({lineWise:!0,text:S.text}),b.type=="cut"&&i.operation(function(){i.setSelections(S.ranges,0,Ut),i.replaceSelection("",null,"cut")})}else return;if(b.clipboardData){b.clipboardData.clearData();var j=Qr.text.join(`
`);if(b.clipboardData.setData("Text",j),b.clipboardData.getData("Text")==j){b.preventDefault();return}}var F=$l(),G=F.firstChild;ql(G),i.display.lineSpace.insertBefore(F,i.display.lineSpace.firstChild),G.value=Qr.text.join(`
`);var oe=E($e(a));ee(G),setTimeout(function(){i.display.lineSpace.removeChild(F),oe.focus(),oe==a&&s.showPrimarySelection()},50)}}st(a,"copy",y),st(a,"cut",y)},Ot.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},Ot.prototype.prepareSelection=function(){var e=bl(this.cm,!1);return e.focus=E($e(this.div))==this.div,e},Ot.prototype.showSelection=function(e,n){!e||!this.cm.display.view.length||((e.focus||n)&&this.showPrimarySelection(),this.showMultipleSelections(e))},Ot.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},Ot.prototype.showPrimarySelection=function(){var e=this.getSelection(),n=this.cm,s=n.doc.sel.primary(),i=s.from(),a=s.to();if(n.display.viewTo==n.display.viewFrom||i.line>=n.display.viewTo||a.line<n.display.viewFrom){e.removeAllRanges();return}var h=Yo(n,e.anchorNode,e.anchorOffset),y=Yo(n,e.focusNode,e.focusOffset);if(!(h&&!h.bad&&y&&!y.bad&&Ue(zr(h,y),i)==0&&Ue(hn(h,y),a)==0)){var b=n.display.view,S=i.line>=n.display.viewFrom&&$u(n,i)||{node:b[0].measure.map[2],offset:0},j=a.line<n.display.viewTo&&$u(n,a);if(!j){var F=b[b.length-1].measure,G=F.maps?F.maps[F.maps.length-1]:F.map;j={node:G[G.length-1],offset:G[G.length-2]-G[G.length-3]}}if(!S||!j){e.removeAllRanges();return}var oe=e.rangeCount&&e.getRangeAt(0),re;try{re=X(S.node,S.offset,j.offset,j.node)}catch{}re&&(!m&&n.state.focused?(e.collapse(S.node,S.offset),re.collapsed||(e.removeAllRanges(),e.addRange(re))):(e.removeAllRanges(),e.addRange(re)),oe&&e.anchorNode==null?e.addRange(oe):m&&this.startGracePeriod()),this.rememberSelection()}},Ot.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout(function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation(function(){return e.cm.curOp.selectionChanged=!0})},20)},Ot.prototype.showMultipleSelections=function(e){be(this.cm.display.cursorDiv,e.cursors),be(this.cm.display.selectionDiv,e.selection)},Ot.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},Ot.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var n=e.getRangeAt(0).commonAncestorContainer;return T(this.div,n)},Ot.prototype.focus=function(){this.cm.options.readOnly!="nocursor"&&((!this.selectionInEditor()||E($e(this.div))!=this.div)&&this.showSelection(this.prepareSelection(),!0),this.div.focus())},Ot.prototype.blur=function(){this.div.blur()},Ot.prototype.getField=function(){return this.div},Ot.prototype.supportsTouch=function(){return!0},Ot.prototype.receivedFocus=function(){var e=this,n=this;this.selectionInEditor()?setTimeout(function(){return e.pollSelection()},20):Pn(this.cm,function(){return n.cm.curOp.selectionChanged=!0});function s(){n.cm.state.focused&&(n.pollSelection(),n.polling.set(n.cm.options.pollInterval,s))}this.polling.set(this.cm.options.pollInterval,s)},Ot.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},Ot.prototype.pollSelection=function(){if(!(this.readDOMTimeout!=null||this.gracePeriod||!this.selectionChanged())){var e=this.getSelection(),n=this.cm;if(W&&P&&this.cm.display.gutterSpecs.length&&Gl(e.anchorNode)){this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),this.focus();return}if(!this.composing){this.rememberSelection();var s=Yo(n,e.anchorNode,e.anchorOffset),i=Yo(n,e.focusNode,e.focusOffset);s&&i&&Pn(n,function(){Hn(n.doc,Fn(s,i),Ut),(s.bad||i.bad)&&(n.curOp.selectionChanged=!0)})}}},Ot.prototype.pollContent=function(){this.readDOMTimeout!=null&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e=this.cm,n=e.display,s=e.doc.sel.primary(),i=s.from(),a=s.to();if(i.ch==0&&i.line>e.firstLine()&&(i=de(i.line-1,Ve(e.doc,i.line-1).length)),a.ch==Ve(e.doc,a.line).text.length&&a.line<e.lastLine()&&(a=de(a.line+1,0)),i.line<n.viewFrom||a.line>n.viewTo-1)return!1;var h,y,b;i.line==n.viewFrom||(h=ji(e,i.line))==0?(y=L(n.view[0].line),b=n.view[0].node):(y=L(n.view[h].line),b=n.view[h-1].node.nextSibling);var S=ji(e,a.line),j,F;if(S==n.view.length-1?(j=n.viewTo-1,F=n.lineDiv.lastChild):(j=L(n.view[S+1].line)-1,F=n.view[S+1].node.previousSibling),!b)return!1;for(var G=e.doc.splitLines(vp(e,b,F,y,j)),oe=_r(e.doc,de(y,0),de(j,Ve(e.doc,j).text.length));G.length>1&&oe.length>1;)if(Xe(G)==Xe(oe))G.pop(),oe.pop(),j--;else if(G[0]==oe[0])G.shift(),oe.shift(),y++;else break;for(var re=0,ye=0,_e=G[0],Pe=oe[0],Te=Math.min(_e.length,Pe.length);re<Te&&_e.charCodeAt(re)==Pe.charCodeAt(re);)++re;for(var He=Xe(G),ze=Xe(oe),Ye=Math.min(He.length-(G.length==1?re:0),ze.length-(oe.length==1?re:0));ye<Ye&&He.charCodeAt(He.length-ye-1)==ze.charCodeAt(ze.length-ye-1);)++ye;if(G.length==1&&oe.length==1&&y==i.line)for(;re&&re>i.ch&&He.charCodeAt(He.length-ye-1)==ze.charCodeAt(ze.length-ye-1);)re--,ye++;G[G.length-1]=He.slice(0,He.length-ye).replace(/^\u200b+/,""),G[0]=G[0].slice(re).replace(/\u200b+$/,"");var pt=de(y,re),Je=de(j,oe.length?Xe(oe).length-ye:0);if(G.length>1||G[0]||Ue(pt,Je))return ra(e.doc,G,pt,Je,"+input"),!0},Ot.prototype.ensurePolled=function(){this.forceCompositionEnd()},Ot.prototype.reset=function(){this.forceCompositionEnd()},Ot.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},Ot.prototype.readFromDOMSoon=function(){var e=this;this.readDOMTimeout==null&&(this.readDOMTimeout=setTimeout(function(){if(e.readDOMTimeout=null,e.composing)if(e.composing.done)e.composing=null;else return;e.updateFromDOM()},80))},Ot.prototype.updateFromDOM=function(){var e=this;(this.cm.isReadOnly()||!this.pollContent())&&Pn(this.cm,function(){return ar(e.cm)})},Ot.prototype.setUneditable=function(e){e.contentEditable="false"},Ot.prototype.onKeyPress=function(e){e.charCode==0||this.composing||(e.preventDefault(),this.cm.isReadOnly()||fn(this.cm,Hl)(this.cm,String.fromCharCode(e.charCode==null?e.keyCode:e.charCode),0))},Ot.prototype.readOnlyChanged=function(e){this.div.contentEditable=String(e!="nocursor")},Ot.prototype.onContextMenu=function(){},Ot.prototype.resetPosition=function(){},Ot.prototype.needsContentAttribute=!0;function $u(e,n){var s=hl(e,n.line);if(!s||s.hidden)return null;var i=Ve(e.doc,n.line),a=jc(s,i,n.line),h=wt(i,e.doc.direction),y="left";if(h){var b=Ar(h,n.ch);y=b%2?"right":"left"}var S=ko(a.map,n.ch,y);return S.offset=S.collapse=="right"?S.end:S.start,S}function Gl(e){for(var n=e;n;n=n.parentNode)if(/CodeMirror-gutter-wrapper/.test(n.className))return!0;return!1}function Er(e,n){return n&&(e.bad=!0),e}function vp(e,n,s,i,a){var h="",y=!1,b=e.doc.lineSeparator(),S=!1;function j(re){return function(ye){return ye.id==re}}function F(){y&&(h+=b,S&&(h+=b),y=S=!1)}function G(re){re&&(F(),h+=re)}function oe(re){if(re.nodeType==1){var ye=re.getAttribute("cm-text");if(ye){G(ye);return}var _e=re.getAttribute("cm-marker"),Pe;if(_e){var Te=e.findMarks(de(i,0),de(a+1,0),j(+_e));Te.length&&(Pe=Te[0].find(0))&&G(_r(e.doc,Pe.from,Pe.to).join(b));return}if(re.getAttribute("contenteditable")=="false")return;var He=/^(pre|div|p|li|table|br)$/i.test(re.nodeName);if(!/^br$/i.test(re.nodeName)&&re.textContent.length==0)return;He&&F();for(var ze=0;ze<re.childNodes.length;ze++)oe(re.childNodes[ze]);/^(pre|p)$/i.test(re.nodeName)&&(S=!0),He&&(y=!0)}else re.nodeType==3&&G(re.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;oe(n),n!=s;)n=n.nextSibling,S=!1;return h}function Yo(e,n,s){var i;if(n==e.display.lineDiv){if(i=e.display.lineDiv.childNodes[s],!i)return Er(e.clipPos(de(e.display.viewTo-1)),!0);n=null,s=0}else for(i=n;;i=i.parentNode){if(!i||i==e.display.lineDiv)return null;if(i.parentNode&&i.parentNode==e.display.lineDiv)break}for(var a=0;a<e.display.view.length;a++){var h=e.display.view[a];if(h.node==i)return Ku(h,n,s)}}function Ku(e,n,s){var i=e.text.firstChild,a=!1;if(!n||!T(i,n))return Er(de(L(e.line),0),!0);if(n==i&&(a=!0,n=i.childNodes[s],s=0,!n)){var h=e.rest?Xe(e.rest):e.line;return Er(de(L(h),h.text.length),a)}var y=n.nodeType==3?n:null,b=n;for(!y&&n.childNodes.length==1&&n.firstChild.nodeType==3&&(y=n.firstChild,s&&(s=y.nodeValue.length));b.parentNode!=i;)b=b.parentNode;var S=e.measure,j=S.maps;function F(Pe,Te,He){for(var ze=-1;ze<(j?j.length:0);ze++)for(var Ye=ze<0?S.map:j[ze],pt=0;pt<Ye.length;pt+=3){var Je=Ye[pt+2];if(Je==Pe||Je==Te){var St=L(ze<0?e.line:e.rest[ze]),Et=Ye[pt]+He;return(He<0||Je!=Pe)&&(Et=Ye[pt+(He?1:0)]),de(St,Et)}}}var G=F(y,b,s);if(G)return Er(G,a);for(var oe=b.nextSibling,re=y?y.nodeValue.length-s:0;oe;oe=oe.nextSibling){if(G=F(oe,oe.firstChild,0),G)return Er(de(G.line,G.ch-re),a);re+=oe.textContent.length}for(var ye=b.previousSibling,_e=s;ye;ye=ye.previousSibling){if(G=F(ye,ye.firstChild,-1),G)return Er(de(G.line,G.ch+_e),a);_e+=ye.textContent.length}}var gn=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new et,this.hasSelection=!1,this.composing=null,this.resetting=!1};gn.prototype.init=function(e){var n=this,s=this,i=this.cm;this.createField(e);var a=this.textarea;e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),z&&(a.style.width="0px"),st(a,"input",function(){w&&C>=9&&n.hasSelection&&(n.hasSelection=null),s.poll()}),st(a,"paste",function(y){Vt(i,y)||Bu(y,i)||(i.state.pasteIncoming=+new Date,s.fastPoll())});function h(y){if(!Vt(i,y)){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()});else if(i.options.lineWiseCopyCut){var b=Ul(i);no({lineWise:!0,text:b.text}),y.type=="cut"?i.setSelections(b.ranges,null,Ut):(s.prevInput="",a.value=b.text.join(`
`),ee(a))}else return;y.type=="cut"&&(i.state.cutIncoming=+new Date)}}st(a,"cut",h),st(a,"copy",h),st(e.scroller,"paste",function(y){if(!(qi(e,y)||Vt(i,y))){if(!a.dispatchEvent){i.state.pasteIncoming=+new Date,s.focus();return}var b=new Event("paste");b.clipboardData=y.clipboardData,a.dispatchEvent(b)}}),st(e.lineSpace,"selectstart",function(y){qi(e,y)||Qt(y)}),st(a,"compositionstart",function(){var y=i.getCursor("from");s.composing&&s.composing.range.clear(),s.composing={start:y,range:i.markText(y,i.getCursor("to"),{className:"CodeMirror-composing"})}}),st(a,"compositionend",function(){s.composing&&(s.poll(),s.composing.range.clear(),s.composing=null)})},gn.prototype.createField=function(e){this.wrapper=$l(),this.textarea=this.wrapper.firstChild;var n=this.cm.options;ql(this.textarea,n.spellcheck,n.autocorrect,n.autocapitalize)},gn.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},gn.prototype.prepareSelection=function(){var e=this.cm,n=e.display,s=e.doc,i=bl(e);if(e.options.moveInputWithCursor){var a=_n(e,s.sel.primary().head,"div"),h=n.wrapper.getBoundingClientRect(),y=n.lineDiv.getBoundingClientRect();i.teTop=Math.max(0,Math.min(n.wrapper.clientHeight-10,a.top+y.top-h.top)),i.teLeft=Math.max(0,Math.min(n.wrapper.clientWidth-10,a.left+y.left-h.left))}return i},gn.prototype.showSelection=function(e){var n=this.cm,s=n.display;be(s.cursorDiv,e.cursors),be(s.selectionDiv,e.selection),e.teTop!=null&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},gn.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var n=this.cm;if(this.resetting=!0,n.somethingSelected()){this.prevInput="";var s=n.getSelection();this.textarea.value=s,n.state.focused&&ee(this.textarea),w&&C>=9&&(this.hasSelection=s)}else e||(this.prevInput=this.textarea.value="",w&&C>=9&&(this.hasSelection=null));this.resetting=!1}},gn.prototype.getField=function(){return this.textarea},gn.prototype.supportsTouch=function(){return!1},gn.prototype.focus=function(){if(this.cm.options.readOnly!="nocursor"&&(!B||E($e(this.textarea))!=this.textarea))try{this.textarea.focus()}catch{}},gn.prototype.blur=function(){this.textarea.blur()},gn.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},gn.prototype.receivedFocus=function(){this.slowPoll()},gn.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,function(){e.poll(),e.cm.state.focused&&e.slowPoll()})},gn.prototype.fastPoll=function(){var e=!1,n=this;n.pollingFast=!0;function s(){var i=n.poll();!i&&!e?(e=!0,n.polling.set(60,s)):(n.pollingFast=!1,n.slowPoll())}n.polling.set(20,s)},gn.prototype.poll=function(){var e=this,n=this.cm,s=this.textarea,i=this.prevInput;if(this.contextMenuPending||this.resetting||!n.state.focused||Kr(s)&&!i&&!this.composing||n.isReadOnly()||n.options.disableInput||n.state.keySeq)return!1;var a=s.value;if(a==i&&!n.somethingSelected())return!1;if(w&&C>=9&&this.hasSelection===a||q&&/[\uf700-\uf7ff]/.test(a))return n.display.input.reset(),!1;if(n.doc.sel==n.display.selForContextMenu){var h=a.charCodeAt(0);if(h==8203&&!i&&(i="​"),h==8666)return this.reset(),this.cm.execCommand("undo")}for(var y=0,b=Math.min(i.length,a.length);y<b&&i.charCodeAt(y)==a.charCodeAt(y);)++y;return Pn(n,function(){Hl(n,a.slice(y),i.length-y,null,e.composing?"*compose":null),a.length>1e3||a.indexOf(`
`)>-1?s.value=e.prevInput="":e.prevInput=a,e.composing&&(e.composing.range.clear(),e.composing.range=n.markText(e.composing.start,n.getCursor("to"),{className:"CodeMirror-composing"}))}),!0},gn.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},gn.prototype.onKeyPress=function(){w&&C>=9&&(this.hasSelection=null),this.fastPoll()},gn.prototype.onContextMenu=function(e){var n=this,s=n.cm,i=s.display,a=n.textarea;n.contextMenuPending&&n.contextMenuPending();var h=gs(s,e),y=i.scroller.scrollTop;if(!h||U)return;var b=s.options.resetSelectionOnContextMenu;b&&s.doc.sel.contains(h)==-1&&fn(s,Hn)(s.doc,Fn(h),Ut);var S=a.style.cssText,j=n.wrapper.style.cssText,F=n.wrapper.offsetParent.getBoundingClientRect();n.wrapper.style.cssText="position: static",a.style.cssText=`position: absolute; width: 30px; height: 30px;
      top: `+(e.clientY-F.top-5)+"px; left: "+(e.clientX-F.left-5)+`px;
      z-index: 1000; background: `+(w?"rgba(255, 255, 255, .05)":"transparent")+`;
      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);`;var G;N&&(G=a.ownerDocument.defaultView.scrollY),i.input.focus(),N&&a.ownerDocument.defaultView.scrollTo(null,G),i.input.reset(),s.somethingSelected()||(a.value=n.prevInput=" "),n.contextMenuPending=re,i.selForContextMenu=s.doc.sel,clearTimeout(i.detectingSelectAll);function oe(){if(a.selectionStart!=null){var _e=s.somethingSelected(),Pe="​"+(_e?a.value:"");a.value="⇚",a.value=Pe,n.prevInput=_e?"":"​",a.selectionStart=1,a.selectionEnd=Pe.length,i.selForContextMenu=s.doc.sel}}function re(){if(n.contextMenuPending==re&&(n.contextMenuPending=!1,n.wrapper.style.cssText=j,a.style.cssText=S,w&&C<9&&i.scrollbars.setScrollTop(i.scroller.scrollTop=y),a.selectionStart!=null)){(!w||w&&C<9)&&oe();var _e=0,Pe=function(){i.selForContextMenu==s.doc.sel&&a.selectionStart==0&&a.selectionEnd>0&&n.prevInput=="​"?fn(s,Qi)(s):_e++<10?i.detectingSelectAll=setTimeout(Pe,500):(i.selForContextMenu=null,i.input.reset())};i.detectingSelectAll=setTimeout(Pe,200)}}if(w&&C>=9&&oe(),Se){hr(e);var ye=function(){nn(window,"mouseup",ye),setTimeout(re,20)};st(window,"mouseup",ye)}else setTimeout(re,50)},gn.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled=e=="nocursor",this.textarea.readOnly=!!e},gn.prototype.setUneditable=function(){},gn.prototype.needsContentAttribute=!1;function id(e,n){if(n=n?qe(n):{},n.value=e.value,!n.tabindex&&e.tabIndex&&(n.tabindex=e.tabIndex),!n.placeholder&&e.placeholder&&(n.placeholder=e.placeholder),n.autofocus==null){var s=E($e(e));n.autofocus=s==e||e.getAttribute("autofocus")!=null&&s==document.body}function i(){e.value=b.getValue()}var a;if(e.form&&(st(e.form,"submit",i),!n.leaveSubmitMethodAlone)){var h=e.form;a=h.submit;try{var y=h.submit=function(){i(),h.submit=a,h.submit(),h.submit=y}}catch{}}n.finishInit=function(S){S.save=i,S.getTextArea=function(){return e},S.toTextArea=function(){S.toTextArea=isNaN,i(),e.parentNode.removeChild(S.getWrapperElement()),e.style.display="",e.form&&(nn(e.form,"submit",i),!n.leaveSubmitMethodAlone&&typeof e.form.submit=="function"&&(e.form.submit=a))}},e.style.display="none";var b=tn(function(S){return e.parentNode.insertBefore(S,e.nextSibling)},n);return b}function Vo(e){e.off=nn,e.on=st,e.wheelEventPixels=Ss,e.Doc=It,e.splitLines=On,e.countColumn=Re,e.findColumn=nt,e.isWordChar=Ke,e.Pass=Yt,e.signal=zt,e.Line=jt,e.changeEnd=Wn,e.scrollbarModel=Dc,e.Pos=de,e.cmpPos=Ue,e.modes=ni,e.mimeModes=Dr,e.resolveMode=zi,e.getMode=Sr,e.modeExtensions=bi,e.extendMode=as,e.copyState=mt,e.startState=Mr,e.innerMode=ri,e.commands=Za,e.keyMap=Oi,e.keyName=ju,e.isModifierKey=Cu,e.lookupKey=la,e.normalizeKeyMap=Uc,e.StringStream=Zt,e.SharedTextMarker=sa,e.TextMarker=fi,e.LineWidget=Ri,e.e_preventDefault=Qt,e.e_stopPropagation=pr,e.e_stop=hr,e.addClass=H,e.contains=T,e.rmClass=De,e.keyNames=Xr}yr(tn),Kl(tn);var lr="iter insert remove copy getEditor constructor".split(" ");for(var Yl in It.prototype)It.prototype.hasOwnProperty(Yl)&&Ge(lr,Yl)<0&&(tn.prototype[Yl]=(function(e){return function(){return e.apply(this.doc,arguments)}})(It.prototype[Yl]));return vn(It),tn.inputStyles={textarea:gn,contenteditable:Ot},tn.defineMode=function(e){!tn.defaults.mode&&e!="null"&&(tn.defaults.mode=e),sr.apply(this,arguments)},tn.defineMIME=xi,tn.defineMode("null",function(){return{token:function(e){return e.skipToEnd()}}}),tn.defineMIME("text/plain","null"),tn.defineExtension=function(e,n){tn.prototype[e]=n},tn.defineDocExtension=function(e,n){It.prototype[e]=n},tn.fromTextArea=id,Vo(tn),tn.version="5.65.21",tn}))})(Ed)),Ed.exports}var zb=ss();const Wf=bm(zb);var Hf={exports:{}},Bf;function Fb(){return Bf||(Bf=1,(function(l,u){(function(d){d(ss())})(function(d){function f(C){return new RegExp("^(("+C.join(")|(")+"))\\b")}var m=f(["and","or","not","is"]),v=["as","assert","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","lambda","pass","raise","return","try","while","with","yield","in","False","True"],k=["abs","all","any","bin","bool","bytearray","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip","__import__","NotImplemented","Ellipsis","__debug__"];d.registerHelper("hintWords","python",v.concat(k).concat(["exec","print"]));function _(C){return C.scopes[C.scopes.length-1]}d.defineMode("python",function(C,N){for(var D="error",P=N.delimiters||N.singleDelimiters||/^[\(\)\[\]\{\}@,:`=;\.\\]/,Y=[N.singleOperators,N.doubleOperators,N.doubleDelimiters,N.tripleDelimiters,N.operators||/^([-+*/%\/&|^]=?|[<>=]+|\/\/=?|\*\*=?|!=|[~!@]|\.\.\.)/],U=0;U<Y.length;U++)Y[U]||Y.splice(U--,1);var $=N.hangingIndent||C.indentUnit,Q=v,O=k;N.extra_keywords!=null&&(Q=Q.concat(N.extra_keywords)),N.extra_builtins!=null&&(O=O.concat(N.extra_builtins));var z=!(N.version&&Number(N.version)<3);if(z){var W=N.identifiers||/^[_A-Za-z\u00A1-\uFFFF][_A-Za-z0-9\u00A1-\uFFFF]*/;Q=Q.concat(["nonlocal","None","aiter","anext","async","await","breakpoint","match","case"]),O=O.concat(["ascii","bytes","exec","print"]);var B=new RegExp(`^(([rbuf]|(br)|(rb)|(fr)|(rf))?('{3}|"{3}|['"]))`,"i")}else{var W=N.identifiers||/^[_A-Za-z][_A-Za-z0-9]*/;Q=Q.concat(["exec","print"]),O=O.concat(["apply","basestring","buffer","cmp","coerce","execfile","file","intern","long","raw_input","reduce","reload","unichr","unicode","xrange","None"]);var B=new RegExp(`^(([rubf]|(ur)|(br))?('{3}|"{3}|['"]))`,"i")}var q=f(Q),J=f(O);function te(Z,X){var T=Z.sol()&&X.lastToken!="\\";if(T&&(X.indent=Z.indentation()),T&&_(X).type=="py"){var E=_(X).offset;if(Z.eatSpace()){var H=Z.indentation();return H>E?ie(X):H<E&&le(Z,X)&&Z.peek()!="#"&&(X.errorToken=!0),null}else{var M=ve(Z,X);return E>0&&le(Z,X)&&(M+=" "+D),M}}return ve(Z,X)}function ve(Z,X,T){if(Z.eatSpace())return null;if(!T&&Z.match(/^#.*/))return"comment";if(Z.match(/^[0-9\.]/,!1)){var E=!1;if(Z.match(/^[\d_]*\.\d+(e[\+\-]?\d+)?/i)&&(E=!0),Z.match(/^[\d_]+\.\d*/)&&(E=!0),Z.match(/^\.\d+/)&&(E=!0),E)return Z.eat(/J/i),"number";var H=!1;if(Z.match(/^0x[0-9a-f_]+/i)&&(H=!0),Z.match(/^0b[01_]+/i)&&(H=!0),Z.match(/^0o[0-7_]+/i)&&(H=!0),Z.match(/^[1-9][\d_]*(e[\+\-]?[\d_]+)?/)&&(Z.eat(/J/i),H=!0),Z.match(/^0(?![\dx])/i)&&(H=!0),H)return Z.eat(/L/i),"number"}if(Z.match(B)){var M=Z.current().toLowerCase().indexOf("f")!==-1;return M?(X.tokenize=Ee(Z.current(),X.tokenize),X.tokenize(Z,X)):(X.tokenize=Se(Z.current(),X.tokenize),X.tokenize(Z,X))}for(var ee=0;ee<Y.length;ee++)if(Z.match(Y[ee]))return"operator";return Z.match(P)?"punctuation":X.lastToken=="."&&Z.match(W)?"property":Z.match(q)||Z.match(m)?"keyword":Z.match(J)?"builtin":Z.match(/^(self|cls)\b/)?"variable-2":Z.match(W)?X.lastToken=="def"||X.lastToken=="class"?"def":"variable":(Z.next(),T?null:D)}function Ee(Z,X){for(;"rubf".indexOf(Z.charAt(0).toLowerCase())>=0;)Z=Z.substr(1);var T=Z.length==1,E="string";function H(ee){return function(Ce,Ae){var $e=ve(Ce,Ae,!0);return $e=="punctuation"&&(Ce.current()=="{"?Ae.tokenize=H(ee+1):Ce.current()=="}"&&(ee>1?Ae.tokenize=H(ee-1):Ae.tokenize=M)),$e}}function M(ee,Ce){for(;!ee.eol();)if(ee.eatWhile(/[^'"\{\}\\]/),ee.eat("\\")){if(ee.next(),T&&ee.eol())return E}else{if(ee.match(Z))return Ce.tokenize=X,E;if(ee.match("{{"))return E;if(ee.match("{",!1))return Ce.tokenize=H(0),ee.current()?E:Ce.tokenize(ee,Ce);if(ee.match("}}"))return E;if(ee.match("}"))return D;ee.eat(/['"]/)}if(T){if(N.singleLineStringErrors)return D;Ce.tokenize=X}return E}return M.isString=!0,M}function Se(Z,X){for(;"rubf".indexOf(Z.charAt(0).toLowerCase())>=0;)Z=Z.substr(1);var T=Z.length==1,E="string";function H(M,ee){for(;!M.eol();)if(M.eatWhile(/[^'"\\]/),M.eat("\\")){if(M.next(),T&&M.eol())return E}else{if(M.match(Z))return ee.tokenize=X,E;M.eat(/['"]/)}if(T){if(N.singleLineStringErrors)return D;ee.tokenize=X}return E}return H.isString=!0,H}function ie(Z){for(;_(Z).type!="py";)Z.scopes.pop();Z.scopes.push({offset:_(Z).offset+C.indentUnit,type:"py",align:null})}function De(Z,X,T){var E=Z.match(/^[\s\[\{\(]*(?:#|$)/,!1)?null:Z.column()+1;X.scopes.push({offset:X.indent+$,type:T,align:E})}function le(Z,X){for(var T=Z.indentation();X.scopes.length>1&&_(X).offset>T;){if(_(X).type!="py")return!0;X.scopes.pop()}return _(X).offset!=T}function be(Z,X){Z.sol()&&(X.beginningOfLine=!0,X.dedent=!1);var T=X.tokenize(Z,X),E=Z.current();if(X.beginningOfLine&&E=="@")return Z.match(W,!1)?"meta":z?"operator":D;if(/\S/.test(E)&&(X.beginningOfLine=!1),(T=="variable"||T=="builtin")&&X.lastToken=="meta"&&(T="meta"),(E=="pass"||E=="return")&&(X.dedent=!0),E=="lambda"&&(X.lambda=!0),E==":"&&!X.lambda&&_(X).type=="py"&&Z.match(/^\s*(?:#|$)/,!1)&&ie(X),E.length==1&&!/string|comment/.test(T)){var H="[({".indexOf(E);if(H!=-1&&De(Z,X,"])}".slice(H,H+1)),H="])}".indexOf(E),H!=-1)if(_(X).type==E)X.indent=X.scopes.pop().offset-$;else return D}return X.dedent&&Z.eol()&&_(X).type=="py"&&X.scopes.length>1&&X.scopes.pop(),T}var A={startState:function(Z){return{tokenize:te,scopes:[{offset:Z||0,type:"py",align:null}],indent:Z||0,lastToken:null,lambda:!1,dedent:0}},token:function(Z,X){var T=X.errorToken;T&&(X.errorToken=!1);var E=be(Z,X);return E&&E!="comment"&&(X.lastToken=E=="keyword"||E=="punctuation"?Z.current():E),E=="punctuation"&&(E=null),Z.eol()&&X.lambda&&(X.lambda=!1),T?E+" "+D:E},indent:function(Z,X){if(Z.tokenize!=te)return Z.tokenize.isString?d.Pass:0;var T=_(Z),E=T.type==X.charAt(0)||T.type=="py"&&!Z.dedent&&/^(else:|elif |except |finally:)/.test(X);return T.align!=null?T.align-(E?1:0):T.offset-(E?$:0)},electricInput:/^\s*([\}\]\)]|else:|elif |except |finally:)$/,closeBrackets:{triples:`'"`},lineComment:"#",fold:"indent"};return A}),d.defineMIME("text/x-python","python");var w=function(C){return C.split(" ")};d.defineMIME("text/x-cython",{name:"python",extra_keywords:w("by cdef cimport cpdef ctypedef enum except extern gil include nogil property public readonly struct union DEF IF ELIF ELSE")})})})()),Hf.exports}Fb();var Uf={exports:{}},qf;function Zm(){return qf||(qf=1,(function(l,u){(function(d){d(ss())})(function(d){d.defineMode("javascript",function(f,m){var v=f.indentUnit,k=m.statementIndent,_=m.jsonld,w=m.json||_,C=m.trackScope!==!1,N=m.typescript,D=m.wordCharacters||/[\w$\xa1-\uffff]/,P=(function(){function L(qt){return{type:qt,style:"keyword"}}var K=L("keyword a"),xe=L("keyword b"),je=L("keyword c"),de=L("keyword d"),Ue=L("operator"),Nt={type:"atom",style:"atom"};return{if:L("if"),while:K,with:K,else:xe,do:xe,try:xe,finally:xe,return:de,break:de,continue:de,new:L("new"),delete:je,void:je,throw:je,debugger:L("debugger"),var:L("var"),const:L("var"),let:L("var"),function:L("function"),catch:L("catch"),for:L("for"),switch:L("switch"),case:L("case"),default:L("default"),in:Ue,typeof:Ue,instanceof:Ue,true:Nt,false:Nt,null:Nt,undefined:Nt,NaN:Nt,Infinity:Nt,this:L("this"),class:L("class"),super:L("atom"),yield:je,export:L("export"),import:L("import"),extends:je,await:je}})(),Y=/[+\-*&%=<>!?|~^@]/,U=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function $(L){for(var K=!1,xe,je=!1;(xe=L.next())!=null;){if(!K){if(xe=="/"&&!je)return;xe=="["?je=!0:je&&xe=="]"&&(je=!1)}K=!K&&xe=="\\"}}var Q,O;function z(L,K,xe){return Q=L,O=xe,K}function W(L,K){var xe=L.next();if(xe=='"'||xe=="'")return K.tokenize=B(xe),K.tokenize(L,K);if(xe=="."&&L.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return z("number","number");if(xe=="."&&L.match(".."))return z("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(xe))return z(xe);if(xe=="="&&L.eat(">"))return z("=>","operator");if(xe=="0"&&L.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return z("number","number");if(/\d/.test(xe))return L.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),z("number","number");if(xe=="/")return L.eat("*")?(K.tokenize=q,q(L,K)):L.eat("/")?(L.skipToEnd(),z("comment","comment")):Mn(L,K,1)?($(L),L.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),z("regexp","string-2")):(L.eat("="),z("operator","operator",L.current()));if(xe=="`")return K.tokenize=J,J(L,K);if(xe=="#"&&L.peek()=="!")return L.skipToEnd(),z("meta","meta");if(xe=="#"&&L.eatWhile(D))return z("variable","property");if(xe=="<"&&L.match("!--")||xe=="-"&&L.match("->")&&!/\S/.test(L.string.slice(0,L.start)))return L.skipToEnd(),z("comment","comment");if(Y.test(xe))return(xe!=">"||!K.lexical||K.lexical.type!=">")&&(L.eat("=")?(xe=="!"||xe=="=")&&L.eat("="):/[<>*+\-|&?]/.test(xe)&&(L.eat(xe),xe==">"&&L.eat(xe))),xe=="?"&&L.eat(".")?z("."):z("operator","operator",L.current());if(D.test(xe)){L.eatWhile(D);var je=L.current();if(K.lastType!="."){if(P.propertyIsEnumerable(je)){var de=P[je];return z(de.type,de.style,je)}if(je=="async"&&L.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return z("async","keyword",je)}return z("variable","variable",je)}}function B(L){return function(K,xe){var je=!1,de;if(_&&K.peek()=="@"&&K.match(U))return xe.tokenize=W,z("jsonld-keyword","meta");for(;(de=K.next())!=null&&!(de==L&&!je);)je=!je&&de=="\\";return je||(xe.tokenize=W),z("string","string")}}function q(L,K){for(var xe=!1,je;je=L.next();){if(je=="/"&&xe){K.tokenize=W;break}xe=je=="*"}return z("comment","comment")}function J(L,K){for(var xe=!1,je;(je=L.next())!=null;){if(!xe&&(je=="`"||je=="$"&&L.eat("{"))){K.tokenize=W;break}xe=!xe&&je=="\\"}return z("quasi","string-2",L.current())}var te="([{}])";function ve(L,K){K.fatArrowAt&&(K.fatArrowAt=null);var xe=L.string.indexOf("=>",L.start);if(!(xe<0)){if(N){var je=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(L.string.slice(L.start,xe));je&&(xe=je.index)}for(var de=0,Ue=!1,Nt=xe-1;Nt>=0;--Nt){var qt=L.string.charAt(Nt),hn=te.indexOf(qt);if(hn>=0&&hn<3){if(!de){++Nt;break}if(--de==0){qt=="("&&(Ue=!0);break}}else if(hn>=3&&hn<6)++de;else if(D.test(qt))Ue=!0;else if(/["'\/`]/.test(qt))for(;;--Nt){if(Nt==0)return;var zr=L.string.charAt(Nt-1);if(zr==qt&&L.string.charAt(Nt-2)!="\\"){Nt--;break}}else if(Ue&&!de){++Nt;break}}Ue&&!de&&(K.fatArrowAt=Nt)}}var Ee={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function Se(L,K,xe,je,de,Ue){this.indented=L,this.column=K,this.type=xe,this.prev=de,this.info=Ue,je!=null&&(this.align=je)}function ie(L,K){if(!C)return!1;for(var xe=L.localVars;xe;xe=xe.next)if(xe.name==K)return!0;for(var je=L.context;je;je=je.prev)for(var xe=je.vars;xe;xe=xe.next)if(xe.name==K)return!0}function De(L,K,xe,je,de){var Ue=L.cc;for(le.state=L,le.stream=de,le.marked=null,le.cc=Ue,le.style=K,L.lexical.hasOwnProperty("align")||(L.lexical.align=!0);;){var Nt=Ue.length?Ue.pop():w?Ge:Re;if(Nt(xe,je)){for(;Ue.length&&Ue[Ue.length-1].lex;)Ue.pop()();return le.marked?le.marked:xe=="variable"&&ie(L,je)?"variable-2":K}}}var le={state:null,marked:null,cc:null};function be(){for(var L=arguments.length-1;L>=0;L--)le.cc.push(arguments[L])}function A(){return be.apply(null,arguments),!0}function Z(L,K){for(var xe=K;xe;xe=xe.next)if(xe.name==L)return!0;return!1}function X(L){var K=le.state;if(le.marked="def",!!C){if(K.context){if(K.lexical.info=="var"&&K.context&&K.context.block){var xe=T(L,K.context);if(xe!=null){K.context=xe;return}}else if(!Z(L,K.localVars)){K.localVars=new M(L,K.localVars);return}}m.globalVars&&!Z(L,K.globalVars)&&(K.globalVars=new M(L,K.globalVars))}}function T(L,K){if(K)if(K.block){var xe=T(L,K.prev);return xe?xe==K.prev?K:new H(xe,K.vars,!0):null}else return Z(L,K.vars)?K:new H(K.prev,new M(L,K.vars),!1);else return null}function E(L){return L=="public"||L=="private"||L=="protected"||L=="abstract"||L=="readonly"}function H(L,K,xe){this.prev=L,this.vars=K,this.block=xe}function M(L,K){this.name=L,this.next=K}var ee=new M("this",new M("arguments",null));function Ce(){le.state.context=new H(le.state.context,le.state.localVars,!1),le.state.localVars=ee}function Ae(){le.state.context=new H(le.state.context,le.state.localVars,!0),le.state.localVars=null}Ce.lex=Ae.lex=!0;function $e(){le.state.localVars=le.state.context.vars,le.state.context=le.state.context.prev}$e.lex=!0;function Ie(L,K){var xe=function(){var je=le.state,de=je.indented;if(je.lexical.type=="stat")de=je.lexical.indented;else for(var Ue=je.lexical;Ue&&Ue.type==")"&&Ue.align;Ue=Ue.prev)de=Ue.indented;je.lexical=new Se(de,le.stream.column(),L,null,je.lexical,K)};return xe.lex=!0,xe}function Oe(){var L=le.state;L.lexical.prev&&(L.lexical.type==")"&&(L.indented=L.lexical.indented),L.lexical=L.lexical.prev)}Oe.lex=!0;function qe(L){function K(xe){return xe==L?A():L==";"||xe=="}"||xe==")"||xe=="]"?be():A(K)}return K}function Re(L,K){return L=="var"?A(Ie("vardef",K),pr,qe(";"),Oe):L=="keyword a"?A(Ie("form"),Yt,Re,Oe):L=="keyword b"?A(Ie("form"),Re,Oe):L=="keyword d"?le.stream.match(/^\s*$/,!1)?A():A(Ie("stat"),Tt,qe(";"),Oe):L=="debugger"?A(qe(";")):L=="{"?A(Ie("}"),Ae,Nn,Oe,$e):L==";"?A():L=="if"?(le.state.lexical.info=="else"&&le.state.cc[le.state.cc.length-1]==Oe&&le.state.cc.pop()(),A(Ie("form"),Yt,Re,Oe,Ir)):L=="function"?A(On):L=="for"?A(Ie("form"),Ae,$r,Re,$e,Oe):L=="class"||N&&K=="interface"?(le.marked="keyword",A(Ie("form",L=="class"?L:K),ni,Oe)):L=="variable"?N&&K=="declare"?(le.marked="keyword",A(Re)):N&&(K=="module"||K=="enum"||K=="type")&&le.stream.match(/^\s*\w/,!1)?(le.marked="keyword",K=="enum"?A(Ve):K=="type"?A(Os,qe("operator"),wt,qe(";")):A(Ie("form"),un,qe("{"),Ie("}"),Nn,Oe,Oe)):N&&K=="namespace"?(le.marked="keyword",A(Ie("form"),Ge,Re,Oe)):N&&K=="abstract"?(le.marked="keyword",A(Re)):A(Ie("stat"),kt):L=="switch"?A(Ie("form"),Yt,qe("{"),Ie("}","switch"),Ae,Nn,Oe,Oe,$e):L=="case"?A(Ge,qe(":")):L=="default"?A(qe(":")):L=="catch"?A(Ie("form"),Ce,et,Re,Oe,$e):L=="export"?A(Ie("stat"),zi,Oe):L=="import"?A(Ie("stat"),bi,Oe):L=="async"?A(Re):K=="@"?A(Ge,Re):be(Ie("stat"),Ge,qe(";"),Oe)}function et(L){if(L=="(")return A(Dn,qe(")"))}function Ge(L,K){return Ut(L,K,!1)}function Wt(L,K){return Ut(L,K,!0)}function Yt(L){return L!="("?be():A(Ie(")"),Tt,qe(")"),Oe)}function Ut(L,K,xe){if(le.state.fatArrowAt==le.stream.start){var je=xe?rt:Xe;if(L=="(")return A(Ce,Ie(")"),yt(Dn,")"),Oe,qe("=>"),je,$e);if(L=="variable")return be(Ce,un,qe("=>"),je,$e)}var de=xe?nt:tt;return Ee.hasOwnProperty(L)?A(de):L=="function"?A(On,de):L=="class"||N&&K=="interface"?(le.marked="keyword",A(Ie("form"),ka,Oe)):L=="keyword c"||L=="async"?A(xe?Wt:Ge):L=="("?A(Ie(")"),Tt,qe(")"),Oe,de):L=="operator"||L=="spread"?A(xe?Wt:Ge):L=="["?A(Ie("]"),Zt,Oe,de):L=="{"?Kt(dt,"}",null,de):L=="quasi"?be(ot,de):L=="new"?A(ue(xe)):A()}function Tt(L){return L.match(/[;\}\)\],]/)?be():be(Ge)}function tt(L,K){return L==","?A(Tt):nt(L,K,!1)}function nt(L,K,xe){var je=xe==!1?tt:nt,de=xe==!1?Ge:Wt;if(L=="=>")return A(Ce,xe?rt:Xe,$e);if(L=="operator")return/\+\+|--/.test(K)||N&&K=="!"?A(je):N&&K=="<"&&le.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?A(Ie(">"),yt(wt,">"),Oe,je):K=="?"?A(Ge,qe(":"),de):A(de);if(L=="quasi")return be(ot,je);if(L!=";"){if(L=="(")return Kt(Wt,")","call",je);if(L==".")return A(Ke,je);if(L=="[")return A(Ie("]"),Tt,qe("]"),Oe,je);if(N&&K=="as")return le.marked="keyword",A(wt,je);if(L=="regexp")return le.state.lastType=le.marked="operator",le.stream.backUp(le.stream.pos-le.stream.start-1),A(de)}}function ot(L,K){return L!="quasi"?be():K.slice(K.length-2)!="${"?A(ot):A(Tt,ct)}function ct(L){if(L=="}")return le.marked="string-2",le.state.tokenize=J,A(ot)}function Xe(L){return ve(le.stream,le.state),be(L=="{"?Re:Ge)}function rt(L){return ve(le.stream,le.state),be(L=="{"?Re:Wt)}function ue(L){return function(K){return K=="."?A(L?fe:we):K=="variable"&&N?A(In,L?nt:tt):be(L?Wt:Ge)}}function we(L,K){if(K=="target")return le.marked="keyword",A(tt)}function fe(L,K){if(K=="target")return le.marked="keyword",A(nt)}function kt(L){return L==":"?A(Oe,Re):be(tt,qe(";"),Oe)}function Ke(L){if(L=="variable")return le.marked="property",A()}function dt(L,K){if(L=="async")return le.marked="property",A(dt);if(L=="variable"||le.style=="keyword"){if(le.marked="property",K=="get"||K=="set")return A(Ze);var xe;return N&&le.state.fatArrowAt==le.stream.start&&(xe=le.stream.match(/^\s*:\s*/,!1))&&(le.state.fatArrowAt=le.stream.pos+xe[0].length),A(_t)}else{if(L=="number"||L=="string")return le.marked=_?"property":le.style+" property",A(_t);if(L=="jsonld-keyword")return A(_t);if(N&&E(K))return le.marked="keyword",A(dt);if(L=="[")return A(Ge,Zn,qe("]"),_t);if(L=="spread")return A(Wt,_t);if(K=="*")return le.marked="keyword",A(dt);if(L==":")return be(_t)}}function Ze(L){return L!="variable"?be(_t):(le.marked="property",A(On))}function _t(L){if(L==":")return A(Wt);if(L=="(")return be(On)}function yt(L,K,xe){function je(de,Ue){if(xe?xe.indexOf(de)>-1:de==","){var Nt=le.state.lexical;return Nt.info=="call"&&(Nt.pos=(Nt.pos||0)+1),A(function(qt,hn){return qt==K||hn==K?be():be(L)},je)}return de==K||Ue==K?A():xe&&xe.indexOf(";")>-1?be(L):A(qe(K))}return function(de,Ue){return de==K||Ue==K?A():be(L,je)}}function Kt(L,K,xe){for(var je=3;je<arguments.length;je++)le.cc.push(arguments[je]);return A(Ie(K,xe),yt(L,K),Oe)}function Nn(L){return L=="}"?A():be(Re,Nn)}function Zn(L,K){if(N){if(L==":")return A(wt);if(K=="?")return A(Zn)}}function Lr(L,K){if(N&&(L==":"||K=="in"))return A(wt)}function Ar(L){if(N&&L==":")return le.stream.match(/^\s*\w+\s+is\b/,!1)?A(Ge,yi,wt):A(wt)}function yi(L,K){if(K=="is")return le.marked="keyword",A()}function wt(L,K){if(K=="keyof"||K=="typeof"||K=="infer"||K=="readonly")return le.marked="keyword",A(K=="typeof"?Wt:wt);if(L=="variable"||K=="void")return le.marked="type",A(er);if(K=="|"||K=="&")return A(wt);if(L=="string"||L=="number"||L=="atom")return A(er);if(L=="[")return A(Ie("]"),yt(wt,"]",","),Oe,er);if(L=="{")return A(Ie("}"),st,Oe,er);if(L=="(")return A(yt(Vt,")"),Rr,er);if(L=="<")return A(yt(wt,">"),wt);if(L=="quasi")return be(nn,er)}function Rr(L){if(L=="=>")return A(wt)}function st(L){return L.match(/[\}\)\]]/)?A():L==","||L==";"?A(st):be(dr,st)}function dr(L,K){if(L=="variable"||le.style=="keyword")return le.marked="property",A(dr);if(K=="?"||L=="number"||L=="string")return A(dr);if(L==":")return A(wt);if(L=="[")return A(qe("variable"),Lr,qe("]"),dr);if(L=="(")return be(Kr,dr);if(!L.match(/[;\}\)\],]/))return A()}function nn(L,K){return L!="quasi"?be():K.slice(K.length-2)!="${"?A(nn):A(wt,zt)}function zt(L){if(L=="}")return le.marked="string-2",le.state.tokenize=J,A(nn)}function Vt(L,K){return L=="variable"&&le.stream.match(/^\s*[?:]/,!1)||K=="?"?A(Vt):L==":"?A(wt):L=="spread"?A(Vt):be(wt)}function er(L,K){if(K=="<")return A(Ie(">"),yt(wt,">"),Oe,er);if(K=="|"||L=="."||K=="&")return A(wt);if(L=="[")return A(wt,qe("]"),er);if(K=="extends"||K=="implements")return le.marked="keyword",A(wt);if(K=="?")return A(wt,qe(":"),wt)}function In(L,K){if(K=="<")return A(Ie(">"),yt(wt,">"),Oe,er)}function vn(){return be(wt,Qt)}function Qt(L,K){if(K=="=")return A(wt)}function pr(L,K){return K=="enum"?(le.marked="keyword",A(Ve)):be(un,Zn,Yn,wa)}function un(L,K){if(N&&E(K))return le.marked="keyword",A(un);if(L=="variable")return X(K),A();if(L=="spread")return A(un);if(L=="[")return Kt(vi,"]");if(L=="{")return Kt(hr,"}")}function hr(L,K){return L=="variable"&&!le.stream.match(/^\s*:/,!1)?(X(K),A(Yn)):(L=="variable"&&(le.marked="property"),L=="spread"?A(un):L=="}"?be():L=="["?A(Ge,qe("]"),qe(":"),hr):A(qe(":"),un,Yn))}function vi(){return be(un,Yn)}function Yn(L,K){if(K=="=")return A(Wt)}function wa(L){if(L==",")return A(pr)}function Ir(L,K){if(L=="keyword b"&&K=="else")return A(Ie("form","else"),Re,Oe)}function $r(L,K){if(K=="await")return A($r);if(L=="(")return A(Ie(")"),Or,Oe)}function Or(L){return L=="var"?A(pr,Sn):L=="variable"?A(Sn):be(Sn)}function Sn(L,K){return L==")"?A():L==";"?A(Sn):K=="in"||K=="of"?(le.marked="keyword",A(Ge,Sn)):be(Ge,Sn)}function On(L,K){if(K=="*")return le.marked="keyword",A(On);if(L=="variable")return X(K),A(On);if(L=="(")return A(Ce,Ie(")"),yt(Dn,")"),Oe,Ar,Re,$e);if(N&&K=="<")return A(Ie(">"),yt(vn,">"),Oe,On)}function Kr(L,K){if(K=="*")return le.marked="keyword",A(Kr);if(L=="variable")return X(K),A(Kr);if(L=="(")return A(Ce,Ie(")"),yt(Dn,")"),Oe,Ar,$e);if(N&&K=="<")return A(Ie(">"),yt(vn,">"),Oe,Kr)}function Os(L,K){if(L=="keyword"||L=="variable")return le.marked="type",A(Os);if(K=="<")return A(Ie(">"),yt(vn,">"),Oe)}function Dn(L,K){return K=="@"&&A(Ge,Dn),L=="spread"?A(Dn):N&&E(K)?(le.marked="keyword",A(Dn)):N&&L=="this"?A(Zn,Yn):be(un,Zn,Yn)}function ka(L,K){return L=="variable"?ni(L,K):Dr(L,K)}function ni(L,K){if(L=="variable")return X(K),A(Dr)}function Dr(L,K){if(K=="<")return A(Ie(">"),yt(vn,">"),Oe,Dr);if(K=="extends"||K=="implements"||N&&L==",")return K=="implements"&&(le.marked="keyword"),A(N?wt:Ge,Dr);if(L=="{")return A(Ie("}"),sr,Oe)}function sr(L,K){if(L=="async"||L=="variable"&&(K=="static"||K=="get"||K=="set"||N&&E(K))&&le.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1))return le.marked="keyword",A(sr);if(L=="variable"||le.style=="keyword")return le.marked="property",A(xi,sr);if(L=="number"||L=="string")return A(xi,sr);if(L=="[")return A(Ge,Zn,qe("]"),xi,sr);if(K=="*")return le.marked="keyword",A(sr);if(N&&L=="(")return be(Kr,sr);if(L==";"||L==",")return A(sr);if(L=="}")return A();if(K=="@")return A(Ge,sr)}function xi(L,K){if(K=="!"||K=="?")return A(xi);if(L==":")return A(wt,Yn);if(K=="=")return A(Wt);var xe=le.state.lexical.prev,je=xe&&xe.info=="interface";return be(je?Kr:On)}function zi(L,K){return K=="*"?(le.marked="keyword",A(Mr,qe(";"))):K=="default"?(le.marked="keyword",A(Ge,qe(";"))):L=="{"?A(yt(Sr,"}"),Mr,qe(";")):be(Re)}function Sr(L,K){if(K=="as")return le.marked="keyword",A(qe("variable"));if(L=="variable")return be(Wt,Sr)}function bi(L){return L=="string"?A():L=="("?be(Ge):L=="."?be(tt):be(as,mt,Mr)}function as(L,K){return L=="{"?Kt(as,"}"):(L=="variable"&&X(K),K=="*"&&(le.marked="keyword"),A(ri))}function mt(L){if(L==",")return A(as,mt)}function ri(L,K){if(K=="as")return le.marked="keyword",A(as)}function Mr(L,K){if(K=="from")return le.marked="keyword",A(Ge)}function Zt(L){return L=="]"?A():be(yt(Wt,"]"))}function Ve(){return be(Ie("form"),un,qe("{"),Ie("}"),yt(_r,"}"),Oe,Oe)}function _r(){return be(un,Yn)}function Fi(L,K){return L.lastType=="operator"||L.lastType==","||Y.test(K.charAt(0))||/[,.]/.test(K.charAt(0))}function Mn(L,K,xe){return K.tokenize==W&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(K.lastType)||K.lastType=="quasi"&&/\{\s*$/.test(L.string.slice(0,L.pos-(xe||0)))}return{startState:function(L){var K={tokenize:W,lastType:"sof",cc:[],lexical:new Se((L||0)-v,0,"block",!1),localVars:m.localVars,context:m.localVars&&new H(null,null,!1),indented:L||0};return m.globalVars&&typeof m.globalVars=="object"&&(K.globalVars=m.globalVars),K},token:function(L,K){if(L.sol()&&(K.lexical.hasOwnProperty("align")||(K.lexical.align=!1),K.indented=L.indentation(),ve(L,K)),K.tokenize!=q&&L.eatSpace())return null;var xe=K.tokenize(L,K);return Q=="comment"?xe:(K.lastType=Q=="operator"&&(O=="++"||O=="--")?"incdec":Q,De(K,xe,Q,O,L))},indent:function(L,K){if(L.tokenize==q||L.tokenize==J)return d.Pass;if(L.tokenize!=W)return 0;var xe=K&&K.charAt(0),je=L.lexical,de;if(!/^\s*else\b/.test(K))for(var Ue=L.cc.length-1;Ue>=0;--Ue){var Nt=L.cc[Ue];if(Nt==Oe)je=je.prev;else if(Nt!=Ir&&Nt!=$e)break}for(;(je.type=="stat"||je.type=="form")&&(xe=="}"||(de=L.cc[L.cc.length-1])&&(de==tt||de==nt)&&!/^[,\.=+\-*:?[\(]/.test(K));)je=je.prev;k&&je.type==")"&&je.prev.type=="stat"&&(je=je.prev);var qt=je.type,hn=xe==qt;return qt=="vardef"?je.indented+(L.lastType=="operator"||L.lastType==","?je.info.length+1:0):qt=="form"&&xe=="{"?je.indented:qt=="form"?je.indented+v:qt=="stat"?je.indented+(Fi(L,K)?k||v:0):je.info=="switch"&&!hn&&m.doubleIndentSwitch!=!1?je.indented+(/^(?:case|default)\b/.test(K)?v:2*v):je.align?je.column+(hn?0:1):je.indented+(hn?0:v)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:w?null:"/*",blockCommentEnd:w?null:"*/",blockCommentContinue:w?null:" * ",lineComment:w?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:w?"json":"javascript",jsonldMode:_,jsonMode:w,expressionAllowed:Mn,skipExpression:function(L){De(L,"atom","atom","true",new d.StringStream("",2,null))}}}),d.registerHelper("wordChars","javascript",/[\w$]/),d.defineMIME("text/javascript","javascript"),d.defineMIME("text/ecmascript","javascript"),d.defineMIME("application/javascript","javascript"),d.defineMIME("application/x-javascript","javascript"),d.defineMIME("application/ecmascript","javascript"),d.defineMIME("application/json",{name:"javascript",json:!0}),d.defineMIME("application/x-json",{name:"javascript",json:!0}),d.defineMIME("application/manifest+json",{name:"javascript",json:!0}),d.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),d.defineMIME("text/typescript",{name:"javascript",typescript:!0}),d.defineMIME("application/typescript",{name:"javascript",typescript:!0})})})()),Uf.exports}Zm();var $f={exports:{}},Kf;function Wb(){return Kf||(Kf=1,(function(l,u){(function(d){d(ss())})(function(d){function f(T,E,H,M,ee,Ce){this.indented=T,this.column=E,this.type=H,this.info=M,this.align=ee,this.prev=Ce}function m(T,E,H,M){var ee=T.indented;return T.context&&T.context.type=="statement"&&H!="statement"&&(ee=T.context.indented),T.context=new f(ee,E,H,M,null,T.context)}function v(T){var E=T.context.type;return(E==")"||E=="]"||E=="}")&&(T.indented=T.context.indented),T.context=T.context.prev}function k(T,E,H){if(E.prevToken=="variable"||E.prevToken=="type"||/\S(?:[^- ]>|[*\]])\s*$|\*$/.test(T.string.slice(0,H))||E.typeAtEndOfLine&&T.column()==T.indentation())return!0}function _(T){for(;;){if(!T||T.type=="top")return!0;if(T.type=="}"&&T.prev.info!="namespace")return!1;T=T.prev}}d.defineMode("clike",function(T,E){var H=T.indentUnit,M=E.statementIndentUnit||H,ee=E.dontAlignCalls,Ce=E.keywords||{},Ae=E.types||{},$e=E.builtin||{},Ie=E.blockKeywords||{},Oe=E.defKeywords||{},qe=E.atoms||{},Re=E.hooks||{},et=E.multiLineStrings,Ge=E.indentStatements!==!1,Wt=E.indentSwitch!==!1,Yt=E.namespaceSeparator,Ut=E.isPunctuationChar||/[\[\]{}\(\),;\:\.]/,Tt=E.numberStart||/[\d\.]/,tt=E.number||/^(?:0x[a-f\d]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,nt=E.isOperatorChar||/[+\-*&%=<>!?|\/]/,ot=E.isIdentifierChar||/[\w\$_\xa1-\uffff]/,ct=E.isReservedIdentifier||!1,Xe,rt;function ue(Ke,dt){var Ze=Ke.next();if(Re[Ze]){var _t=Re[Ze](Ke,dt);if(_t!==!1)return _t}if(Ze=='"'||Ze=="'")return dt.tokenize=we(Ze),dt.tokenize(Ke,dt);if(Tt.test(Ze)){if(Ke.backUp(1),Ke.match(tt))return"number";Ke.next()}if(Ut.test(Ze))return Xe=Ze,null;if(Ze=="/"){if(Ke.eat("*"))return dt.tokenize=fe,fe(Ke,dt);if(Ke.eat("/"))return Ke.skipToEnd(),"comment"}if(nt.test(Ze)){for(;!Ke.match(/^\/[\/*]/,!1)&&Ke.eat(nt););return"operator"}if(Ke.eatWhile(ot),Yt)for(;Ke.match(Yt);)Ke.eatWhile(ot);var yt=Ke.current();return C(Ce,yt)?(C(Ie,yt)&&(Xe="newstatement"),C(Oe,yt)&&(rt=!0),"keyword"):C(Ae,yt)?"type":C($e,yt)||ct&&ct(yt)?(C(Ie,yt)&&(Xe="newstatement"),"builtin"):C(qe,yt)?"atom":"variable"}function we(Ke){return function(dt,Ze){for(var _t=!1,yt,Kt=!1;(yt=dt.next())!=null;){if(yt==Ke&&!_t){Kt=!0;break}_t=!_t&&yt=="\\"}return(Kt||!(_t||et))&&(Ze.tokenize=null),"string"}}function fe(Ke,dt){for(var Ze=!1,_t;_t=Ke.next();){if(_t=="/"&&Ze){dt.tokenize=null;break}Ze=_t=="*"}return"comment"}function kt(Ke,dt){E.typeFirstDefinitions&&Ke.eol()&&_(dt.context)&&(dt.typeAtEndOfLine=k(Ke,dt,Ke.pos))}return{startState:function(Ke){return{tokenize:null,context:new f((Ke||0)-H,0,"top",null,!1),indented:0,startOfLine:!0,prevToken:null}},token:function(Ke,dt){var Ze=dt.context;if(Ke.sol()&&(Ze.align==null&&(Ze.align=!1),dt.indented=Ke.indentation(),dt.startOfLine=!0),Ke.eatSpace())return kt(Ke,dt),null;Xe=rt=null;var _t=(dt.tokenize||ue)(Ke,dt);if(_t=="comment"||_t=="meta")return _t;if(Ze.align==null&&(Ze.align=!0),Xe==";"||Xe==":"||Xe==","&&Ke.match(/^\s*(?:\/\/.*)?$/,!1))for(;dt.context.type=="statement";)v(dt);else if(Xe=="{")m(dt,Ke.column(),"}");else if(Xe=="[")m(dt,Ke.column(),"]");else if(Xe=="(")m(dt,Ke.column(),")");else if(Xe=="}"){for(;Ze.type=="statement";)Ze=v(dt);for(Ze.type=="}"&&(Ze=v(dt));Ze.type=="statement";)Ze=v(dt)}else Xe==Ze.type?v(dt):Ge&&((Ze.type=="}"||Ze.type=="top")&&Xe!=";"||Ze.type=="statement"&&Xe=="newstatement")&&m(dt,Ke.column(),"statement",Ke.current());if(_t=="variable"&&(dt.prevToken=="def"||E.typeFirstDefinitions&&k(Ke,dt,Ke.start)&&_(dt.context)&&Ke.match(/^\s*\(/,!1))&&(_t="def"),Re.token){var yt=Re.token(Ke,dt,_t);yt!==void 0&&(_t=yt)}return _t=="def"&&E.styleDefs===!1&&(_t="variable"),dt.startOfLine=!1,dt.prevToken=rt?"def":_t||Xe,kt(Ke,dt),_t},indent:function(Ke,dt){if(Ke.tokenize!=ue&&Ke.tokenize!=null||Ke.typeAtEndOfLine&&_(Ke.context))return d.Pass;var Ze=Ke.context,_t=dt&&dt.charAt(0),yt=_t==Ze.type;if(Ze.type=="statement"&&_t=="}"&&(Ze=Ze.prev),E.dontIndentStatements)for(;Ze.type=="statement"&&E.dontIndentStatements.test(Ze.info);)Ze=Ze.prev;if(Re.indent){var Kt=Re.indent(Ke,Ze,dt,H);if(typeof Kt=="number")return Kt}var Nn=Ze.prev&&Ze.prev.info=="switch";if(E.allmanIndentation&&/[{(]/.test(_t)){for(;Ze.type!="top"&&Ze.type!="}";)Ze=Ze.prev;return Ze.indented}return Ze.type=="statement"?Ze.indented+(_t=="{"?0:M):Ze.align&&(!ee||Ze.type!=")")?Ze.column+(yt?0:1):Ze.type==")"&&!yt?Ze.indented+M:Ze.indented+(yt?0:H)+(!yt&&Nn&&!/^(?:case|default)\b/.test(dt)?H:0)},electricInput:Wt?/^\s*(?:case .*?:|default:|\{\}?|\})$/:/^\s*[{}]$/,blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:"//",fold:"brace"}});function w(T){for(var E={},H=T.split(" "),M=0;M<H.length;++M)E[H[M]]=!0;return E}function C(T,E){return typeof T=="function"?T(E):T.propertyIsEnumerable(E)}var N="auto if break case register continue return default do sizeof static else struct switch extern typedef union for goto while enum const volatile inline restrict asm fortran",D="alignas alignof and and_eq audit axiom bitand bitor catch class compl concept constexpr const_cast decltype delete dynamic_cast explicit export final friend import module mutable namespace new noexcept not not_eq operator or or_eq override private protected public reinterpret_cast requires static_assert static_cast template this thread_local throw try typeid typename using virtual xor xor_eq",P="bycopy byref in inout oneway out self super atomic nonatomic retain copy readwrite readonly strong weak assign typeof nullable nonnull null_resettable _cmd @interface @implementation @end @protocol @encode @property @synthesize @dynamic @class @public @package @private @protected @required @optional @try @catch @finally @import @selector @encode @defs @synchronized @autoreleasepool @compatibility_alias @available",Y="FOUNDATION_EXPORT FOUNDATION_EXTERN NS_INLINE NS_FORMAT_FUNCTION  NS_RETURNS_RETAINEDNS_ERROR_ENUM NS_RETURNS_NOT_RETAINED NS_RETURNS_INNER_POINTER NS_DESIGNATED_INITIALIZER NS_ENUM NS_OPTIONS NS_REQUIRES_NIL_TERMINATION NS_ASSUME_NONNULL_BEGIN NS_ASSUME_NONNULL_END NS_SWIFT_NAME NS_REFINED_FOR_SWIFT",U=w("int long char short double float unsigned signed void bool"),$=w("SEL instancetype id Class Protocol BOOL");function Q(T){return C(U,T)||/.+_t$/.test(T)}function O(T){return Q(T)||C($,T)}var z="case do else for if switch while struct enum union",W="struct enum union";function B(T,E){if(!E.startOfLine)return!1;for(var H,M=null;H=T.peek();){if(H=="\\"&&T.match(/^.$/)){M=B;break}else if(H=="/"&&T.match(/^\/[\/\*]/,!1))break;T.next()}return E.tokenize=M,"meta"}function q(T,E){return E.prevToken=="type"?"type":!1}function J(T){return!T||T.length<2||T[0]!="_"?!1:T[1]=="_"||T[1]!==T[1].toLowerCase()}function te(T){return T.eatWhile(/[\w\.']/),"number"}function ve(T,E){if(T.backUp(1),T.match(/^(?:R|u8R|uR|UR|LR)/)){var H=T.match(/^"([^\s\\()]{0,16})\(/);return H?(E.cpp11RawStringDelim=H[1],E.tokenize=ie,ie(T,E)):!1}return T.match(/^(?:u8|u|U|L)/)?T.match(/^["']/,!1)?"string":!1:(T.next(),!1)}function Ee(T){var E=/(\w+)::~?(\w+)$/.exec(T);return E&&E[1]==E[2]}function Se(T,E){for(var H;(H=T.next())!=null;)if(H=='"'&&!T.eat('"')){E.tokenize=null;break}return"string"}function ie(T,E){var H=E.cpp11RawStringDelim.replace(/[^\w\s]/g,"\\$&"),M=T.match(new RegExp(".*?\\)"+H+'"'));return M?E.tokenize=null:T.skipToEnd(),"string"}function De(T,E){typeof T=="string"&&(T=[T]);var H=[];function M(Ce){if(Ce)for(var Ae in Ce)Ce.hasOwnProperty(Ae)&&H.push(Ae)}M(E.keywords),M(E.types),M(E.builtin),M(E.atoms),H.length&&(E.helperType=T[0],d.registerHelper("hintWords",T[0],H));for(var ee=0;ee<T.length;++ee)d.defineMIME(T[ee],E)}De(["text/x-csrc","text/x-c","text/x-chdr"],{name:"clike",keywords:w(N),types:Q,blockKeywords:w(z),defKeywords:w(W),typeFirstDefinitions:!0,atoms:w("NULL true false"),isReservedIdentifier:J,hooks:{"#":B,"*":q},modeProps:{fold:["brace","include"]}}),De(["text/x-c++src","text/x-c++hdr"],{name:"clike",keywords:w(N+" "+D),types:Q,blockKeywords:w(z+" class try catch"),defKeywords:w(W+" class namespace"),typeFirstDefinitions:!0,atoms:w("true false NULL nullptr"),dontIndentStatements:/^template$/,isIdentifierChar:/[\w\$_~\xa1-\uffff]/,isReservedIdentifier:J,hooks:{"#":B,"*":q,u:ve,U:ve,L:ve,R:ve,0:te,1:te,2:te,3:te,4:te,5:te,6:te,7:te,8:te,9:te,token:function(T,E,H){if(H=="variable"&&T.peek()=="("&&(E.prevToken==";"||E.prevToken==null||E.prevToken=="}")&&Ee(T.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),De("text/x-java",{name:"clike",keywords:w("abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try volatile while @interface"),types:w("var byte short int long float double boolean char void Boolean Byte Character Double Float Integer Long Number Object Short String StringBuffer StringBuilder Void"),blockKeywords:w("catch class do else finally for if switch try while"),defKeywords:w("class interface enum @interface"),typeFirstDefinitions:!0,atoms:w("true false null"),number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+\.?\d*|\.\d+)(?:e[-+]?[\d_]+)?)(u|ll?|l|f)?/i,hooks:{"@":function(T){return T.match("interface",!1)?!1:(T.eatWhile(/[\w\$_]/),"meta")},'"':function(T,E){return T.match(/""$/)?(E.tokenize=le,E.tokenize(T,E)):!1}},modeProps:{fold:["brace","import"]}}),De("text/x-csharp",{name:"clike",keywords:w("abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in init interface internal is lock namespace new operator out override params private protected public readonly record ref required return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual void volatile while add alias ascending descending dynamic from get global group into join let orderby partial remove select set value var yield"),types:w("Action Boolean Byte Char DateTime DateTimeOffset Decimal Double Func Guid Int16 Int32 Int64 Object SByte Single String Task TimeSpan UInt16 UInt32 UInt64 bool byte char decimal double short int long object sbyte float string ushort uint ulong"),blockKeywords:w("catch class do else finally for foreach if struct switch try while"),defKeywords:w("class interface namespace record struct var"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"@":function(T,E){return T.eat('"')?(E.tokenize=Se,Se(T,E)):(T.eatWhile(/[\w\$_]/),"meta")}}});function le(T,E){for(var H=!1;!T.eol();){if(!H&&T.match('"""')){E.tokenize=null;break}H=T.next()=="\\"&&!H}return"string"}function be(T){return function(E,H){for(var M;M=E.next();)if(M=="*"&&E.eat("/"))if(T==1){H.tokenize=null;break}else return H.tokenize=be(T-1),H.tokenize(E,H);else if(M=="/"&&E.eat("*"))return H.tokenize=be(T+1),H.tokenize(E,H);return"comment"}}De("text/x-scala",{name:"clike",keywords:w("abstract case catch class def do else extends final finally for forSome if implicit import lazy match new null object override package private protected return sealed super this throw trait try type val var while with yield _ assert assume require print println printf readLine readBoolean readByte readShort readChar readInt readLong readFloat readDouble"),types:w("AnyVal App Application Array BufferedIterator BigDecimal BigInt Char Console Either Enumeration Equiv Error Exception Fractional Function IndexedSeq Int Integral Iterable Iterator List Map Numeric Nil NotNull Option Ordered Ordering PartialFunction PartialOrdering Product Proxy Range Responder Seq Serializable Set Specializable Stream StringBuilder StringContext Symbol Throwable Traversable TraversableOnce Tuple Unit Vector Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void"),multiLineStrings:!0,blockKeywords:w("catch class enum do else finally for forSome if match switch try while"),defKeywords:w("class enum def object package trait type val var"),atoms:w("true false null"),indentStatements:!1,indentSwitch:!1,isOperatorChar:/[+\-*&%=<>!?|\/#:@]/,hooks:{"@":function(T){return T.eatWhile(/[\w\$_]/),"meta"},'"':function(T,E){return T.match('""')?(E.tokenize=le,E.tokenize(T,E)):!1},"'":function(T){return T.match(/^(\\[^'\s]+|[^\\'])'/)?"string-2":(T.eatWhile(/[\w\$_\xa1-\uffff]/),"atom")},"=":function(T,E){var H=E.context;return H.type=="}"&&H.align&&T.eat(">")?(E.context=new f(H.indented,H.column,H.type,H.info,null,H.prev),"operator"):!1},"/":function(T,E){return T.eat("*")?(E.tokenize=be(1),E.tokenize(T,E)):!1}},modeProps:{closeBrackets:{pairs:'()[]{}""',triples:'"'}}});function A(T){return function(E,H){for(var M=!1,ee,Ce=!1;!E.eol();){if(!T&&!M&&E.match('"')){Ce=!0;break}if(T&&E.match('"""')){Ce=!0;break}ee=E.next(),!M&&ee=="$"&&E.match("{")&&E.skipTo("}"),M=!M&&ee=="\\"&&!T}return(Ce||!T)&&(H.tokenize=null),"string"}}De("text/x-kotlin",{name:"clike",keywords:w("package as typealias class interface this super val operator var fun for is in This throw return annotation break continue object if else while do try when !in !is as? file import where by get set abstract enum open inner override private public internal protected catch finally out final vararg reified dynamic companion constructor init sealed field property receiver param sparam lateinit data inline noinline tailrec external annotation crossinline const operator infix suspend actual expect setparam value"),types:w("Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void Annotation Any BooleanArray ByteArray Char CharArray DeprecationLevel DoubleArray Enum FloatArray Function Int IntArray Lazy LazyThreadSafetyMode LongArray Nothing ShortArray Unit"),indentSwitch:!1,indentStatements:!1,multiLineStrings:!0,number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+(\.\d+)?|\.\d+)(?:e[-+]?[\d_]+)?)(ul?|l|f)?/i,blockKeywords:w("catch class do else finally for if where try while enum"),defKeywords:w("class val var object interface fun"),atoms:w("true false null this"),hooks:{"@":function(T){return T.eatWhile(/[\w\$_]/),"meta"},"*":function(T,E){return E.prevToken=="."?"variable":"operator"},'"':function(T,E){return E.tokenize=A(T.match('""')),E.tokenize(T,E)},"/":function(T,E){return T.eat("*")?(E.tokenize=be(1),E.tokenize(T,E)):!1},indent:function(T,E,H,M){var ee=H&&H.charAt(0);if((T.prevToken=="}"||T.prevToken==")")&&H=="")return T.indented;if(T.prevToken=="operator"&&H!="}"&&T.context.type!="}"||T.prevToken=="variable"&&ee=="."||(T.prevToken=="}"||T.prevToken==")")&&ee==".")return M*2+E.indented;if(E.align&&E.type=="}")return E.indented+(T.context.type==(H||"").charAt(0)?0:M)}},modeProps:{closeBrackets:{triples:'"'}}}),De(["x-shader/x-vertex","x-shader/x-fragment"],{name:"clike",keywords:w("sampler1D sampler2D sampler3D samplerCube sampler1DShadow sampler2DShadow const attribute uniform varying break continue discard return for while do if else struct in out inout"),types:w("float int bool void vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 mat2 mat3 mat4"),blockKeywords:w("for while do if else struct"),builtin:w("radians degrees sin cos tan asin acos atan pow exp log exp2 sqrt inversesqrt abs sign floor ceil fract mod min max clamp mix step smoothstep length distance dot cross normalize ftransform faceforward reflect refract matrixCompMult lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not texture1D texture1DProj texture1DLod texture1DProjLod texture2D texture2DProj texture2DLod texture2DProjLod texture3D texture3DProj texture3DLod texture3DProjLod textureCube textureCubeLod shadow1D shadow2D shadow1DProj shadow2DProj shadow1DLod shadow2DLod shadow1DProjLod shadow2DProjLod dFdx dFdy fwidth noise1 noise2 noise3 noise4"),atoms:w("true false gl_FragColor gl_SecondaryColor gl_Normal gl_Vertex gl_MultiTexCoord0 gl_MultiTexCoord1 gl_MultiTexCoord2 gl_MultiTexCoord3 gl_MultiTexCoord4 gl_MultiTexCoord5 gl_MultiTexCoord6 gl_MultiTexCoord7 gl_FogCoord gl_PointCoord gl_Position gl_PointSize gl_ClipVertex gl_FrontColor gl_BackColor gl_FrontSecondaryColor gl_BackSecondaryColor gl_TexCoord gl_FogFragCoord gl_FragCoord gl_FrontFacing gl_FragData gl_FragDepth gl_ModelViewMatrix gl_ProjectionMatrix gl_ModelViewProjectionMatrix gl_TextureMatrix gl_NormalMatrix gl_ModelViewMatrixInverse gl_ProjectionMatrixInverse gl_ModelViewProjectionMatrixInverse gl_TextureMatrixTranspose gl_ModelViewMatrixInverseTranspose gl_ProjectionMatrixInverseTranspose gl_ModelViewProjectionMatrixInverseTranspose gl_TextureMatrixInverseTranspose gl_NormalScale gl_DepthRange gl_ClipPlane gl_Point gl_FrontMaterial gl_BackMaterial gl_LightSource gl_LightModel gl_FrontLightModelProduct gl_BackLightModelProduct gl_TextureColor gl_EyePlaneS gl_EyePlaneT gl_EyePlaneR gl_EyePlaneQ gl_FogParameters gl_MaxLights gl_MaxClipPlanes gl_MaxTextureUnits gl_MaxTextureCoords gl_MaxVertexAttribs gl_MaxVertexUniformComponents gl_MaxVaryingFloats gl_MaxVertexTextureImageUnits gl_MaxTextureImageUnits gl_MaxFragmentUniformComponents gl_MaxCombineTextureImageUnits gl_MaxDrawBuffers"),indentSwitch:!1,hooks:{"#":B},modeProps:{fold:["brace","include"]}}),De("text/x-nesc",{name:"clike",keywords:w(N+" as atomic async call command component components configuration event generic implementation includes interface module new norace nx_struct nx_union post provides signal task uses abstract extends"),types:Q,blockKeywords:w(z),atoms:w("null true false"),hooks:{"#":B},modeProps:{fold:["brace","include"]}}),De("text/x-objectivec",{name:"clike",keywords:w(N+" "+P),types:O,builtin:w(Y),blockKeywords:w(z+" @synthesize @try @catch @finally @autoreleasepool @synchronized"),defKeywords:w(W+" @interface @implementation @protocol @class"),dontIndentStatements:/^@.*$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:J,hooks:{"#":B,"*":q},modeProps:{fold:["brace","include"]}}),De("text/x-objectivec++",{name:"clike",keywords:w(N+" "+P+" "+D),types:O,builtin:w(Y),blockKeywords:w(z+" @synthesize @try @catch @finally @autoreleasepool @synchronized class try catch"),defKeywords:w(W+" @interface @implementation @protocol @class class namespace"),dontIndentStatements:/^@.*$|^template$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:J,hooks:{"#":B,"*":q,u:ve,U:ve,L:ve,R:ve,0:te,1:te,2:te,3:te,4:te,5:te,6:te,7:te,8:te,9:te,token:function(T,E,H){if(H=="variable"&&T.peek()=="("&&(E.prevToken==";"||E.prevToken==null||E.prevToken=="}")&&Ee(T.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),De("text/x-squirrel",{name:"clike",keywords:w("base break clone continue const default delete enum extends function in class foreach local resume return this throw typeof yield constructor instanceof static"),types:Q,blockKeywords:w("case catch class else for foreach if switch try while"),defKeywords:w("function local class"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"#":B},modeProps:{fold:["brace","include"]}});var Z=null;function X(T){return function(E,H){for(var M=!1,ee,Ce=!1;!E.eol();){if(!M&&E.match('"')&&(T=="single"||E.match('""'))){Ce=!0;break}if(!M&&E.match("``")){Z=X(T),Ce=!0;break}ee=E.next(),M=T=="single"&&!M&&ee=="\\"}return Ce&&(H.tokenize=null),"string"}}De("text/x-ceylon",{name:"clike",keywords:w("abstracts alias assembly assert assign break case catch class continue dynamic else exists extends finally for function given if import in interface is let module new nonempty object of out outer package return satisfies super switch then this throw try value void while"),types:function(T){var E=T.charAt(0);return E===E.toUpperCase()&&E!==E.toLowerCase()},blockKeywords:w("case catch class dynamic else finally for function if interface module new object switch try while"),defKeywords:w("class dynamic function interface module object package value"),builtin:w("abstract actual aliased annotation by default deprecated doc final formal late license native optional sealed see serializable shared suppressWarnings tagged throws variable"),isPunctuationChar:/[\[\]{}\(\),;\:\.`]/,isOperatorChar:/[+\-*&%=<>!?|^~:\/]/,numberStart:/[\d#$]/,number:/^(?:#[\da-fA-F_]+|\$[01_]+|[\d_]+[kMGTPmunpf]?|[\d_]+\.[\d_]+(?:[eE][-+]?\d+|[kMGTPmunpf]|)|)/i,multiLineStrings:!0,typeFirstDefinitions:!0,atoms:w("true false null larger smaller equal empty finished"),indentSwitch:!1,styleDefs:!1,hooks:{"@":function(T){return T.eatWhile(/[\w\$_]/),"meta"},'"':function(T,E){return E.tokenize=X(T.match('""')?"triple":"single"),E.tokenize(T,E)},"`":function(T,E){return!Z||!T.match("`")?!1:(E.tokenize=Z,Z=null,E.tokenize(T,E))},"'":function(T){return T.eatWhile(/[\w\$_\xa1-\uffff]/),"atom"},token:function(T,E,H){if((H=="variable"||H=="type")&&E.prevToken==".")return"variable-2"}},modeProps:{fold:["brace","import"],closeBrackets:{triples:'"'}}})})})()),$f.exports}Wb();var Gf={exports:{}},Yf;function eg(){return Yf||(Yf=1,(function(l,u){(function(d){d(ss())})(function(d){var f={autoSelfClosers:{area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},implicitlyClosed:{dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},contextGrabbers:{dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}},doNotIndent:{pre:!0},allowUnquoted:!0,allowMissing:!0,caseFold:!0},m={autoSelfClosers:{},implicitlyClosed:{},contextGrabbers:{},doNotIndent:{},allowUnquoted:!1,allowMissing:!1,allowMissingTagName:!1,caseFold:!1};d.defineMode("xml",function(v,k){var _=v.indentUnit,w={},C=k.htmlMode?f:m;for(var N in C)w[N]=C[N];for(var N in k)w[N]=k[N];var D,P;function Y(A,Z){function X(H){return Z.tokenize=H,H(A,Z)}var T=A.next();if(T=="<")return A.eat("!")?A.eat("[")?A.match("CDATA[")?X(Q("atom","]]>")):null:A.match("--")?X(Q("comment","-->")):A.match("DOCTYPE",!0,!0)?(A.eatWhile(/[\w\._\-]/),X(O(1))):null:A.eat("?")?(A.eatWhile(/[\w\._\-]/),Z.tokenize=Q("meta","?>"),"meta"):(D=A.eat("/")?"closeTag":"openTag",Z.tokenize=U,"tag bracket");if(T=="&"){var E;return A.eat("#")?A.eat("x")?E=A.eatWhile(/[a-fA-F\d]/)&&A.eat(";"):E=A.eatWhile(/[\d]/)&&A.eat(";"):E=A.eatWhile(/[\w\.\-:]/)&&A.eat(";"),E?"atom":"error"}else return A.eatWhile(/[^&<]/),null}Y.isInText=!0;function U(A,Z){var X=A.next();if(X==">"||X=="/"&&A.eat(">"))return Z.tokenize=Y,D=X==">"?"endTag":"selfcloseTag","tag bracket";if(X=="=")return D="equals",null;if(X=="<"){Z.tokenize=Y,Z.state=J,Z.tagName=Z.tagStart=null;var T=Z.tokenize(A,Z);return T?T+" tag error":"tag error"}else return/[\'\"]/.test(X)?(Z.tokenize=$(X),Z.stringStartCol=A.column(),Z.tokenize(A,Z)):(A.match(/^[^\s\u00a0=<>\"\']*[^\s\u00a0=<>\"\'\/]/),"word")}function $(A){var Z=function(X,T){for(;!X.eol();)if(X.next()==A){T.tokenize=U;break}return"string"};return Z.isInAttribute=!0,Z}function Q(A,Z){return function(X,T){for(;!X.eol();){if(X.match(Z)){T.tokenize=Y;break}X.next()}return A}}function O(A){return function(Z,X){for(var T;(T=Z.next())!=null;){if(T=="<")return X.tokenize=O(A+1),X.tokenize(Z,X);if(T==">")if(A==1){X.tokenize=Y;break}else return X.tokenize=O(A-1),X.tokenize(Z,X)}return"meta"}}function z(A){return A&&A.toLowerCase()}function W(A,Z,X){this.prev=A.context,this.tagName=Z||"",this.indent=A.indented,this.startOfLine=X,(w.doNotIndent.hasOwnProperty(Z)||A.context&&A.context.noIndent)&&(this.noIndent=!0)}function B(A){A.context&&(A.context=A.context.prev)}function q(A,Z){for(var X;;){if(!A.context||(X=A.context.tagName,!w.contextGrabbers.hasOwnProperty(z(X))||!w.contextGrabbers[z(X)].hasOwnProperty(z(Z))))return;B(A)}}function J(A,Z,X){return A=="openTag"?(X.tagStart=Z.column(),te):A=="closeTag"?ve:J}function te(A,Z,X){return A=="word"?(X.tagName=Z.current(),P="tag",ie):w.allowMissingTagName&&A=="endTag"?(P="tag bracket",ie(A,Z,X)):(P="error",te)}function ve(A,Z,X){if(A=="word"){var T=Z.current();return X.context&&X.context.tagName!=T&&w.implicitlyClosed.hasOwnProperty(z(X.context.tagName))&&B(X),X.context&&X.context.tagName==T||w.matchClosing===!1?(P="tag",Ee):(P="tag error",Se)}else return w.allowMissingTagName&&A=="endTag"?(P="tag bracket",Ee(A,Z,X)):(P="error",Se)}function Ee(A,Z,X){return A!="endTag"?(P="error",Ee):(B(X),J)}function Se(A,Z,X){return P="error",Ee(A,Z,X)}function ie(A,Z,X){if(A=="word")return P="attribute",De;if(A=="endTag"||A=="selfcloseTag"){var T=X.tagName,E=X.tagStart;return X.tagName=X.tagStart=null,A=="selfcloseTag"||w.autoSelfClosers.hasOwnProperty(z(T))?q(X,T):(q(X,T),X.context=new W(X,T,E==X.indented)),J}return P="error",ie}function De(A,Z,X){return A=="equals"?le:(w.allowMissing||(P="error"),ie(A,Z,X))}function le(A,Z,X){return A=="string"?be:A=="word"&&w.allowUnquoted?(P="string",ie):(P="error",ie(A,Z,X))}function be(A,Z,X){return A=="string"?be:ie(A,Z,X)}return{startState:function(A){var Z={tokenize:Y,state:J,indented:A||0,tagName:null,tagStart:null,context:null};return A!=null&&(Z.baseIndent=A),Z},token:function(A,Z){if(!Z.tagName&&A.sol()&&(Z.indented=A.indentation()),A.eatSpace())return null;D=null;var X=Z.tokenize(A,Z);return(X||D)&&X!="comment"&&(P=null,Z.state=Z.state(D||X,A,Z),P&&(X=P=="error"?X+" error":P)),X},indent:function(A,Z,X){var T=A.context;if(A.tokenize.isInAttribute)return A.tagStart==A.indented?A.stringStartCol+1:A.indented+_;if(T&&T.noIndent)return d.Pass;if(A.tokenize!=U&&A.tokenize!=Y)return X?X.match(/^(\s*)/)[0].length:0;if(A.tagName)return w.multilineTagIndentPastTag!==!1?A.tagStart+A.tagName.length+2:A.tagStart+_*(w.multilineTagIndentFactor||1);if(w.alignCDATA&&/<!\[CDATA\[/.test(Z))return 0;var E=Z&&/^<(\/)?([\w_:\.-]*)/.exec(Z);if(E&&E[1])for(;T;)if(T.tagName==E[2]){T=T.prev;break}else if(w.implicitlyClosed.hasOwnProperty(z(T.tagName)))T=T.prev;else break;else if(E)for(;T;){var H=w.contextGrabbers[z(T.tagName)];if(H&&H.hasOwnProperty(z(E[2])))T=T.prev;else break}for(;T&&T.prev&&!T.startOfLine;)T=T.prev;return T?T.indent+_:A.baseIndent||0},electricInput:/<\/[\s\w:]+>$/,blockCommentStart:"<!--",blockCommentEnd:"-->",configuration:w.htmlMode?"html":"xml",helperType:w.htmlMode?"html":"xml",skipAttribute:function(A){A.state==le&&(A.state=ie)},xmlCurrentTag:function(A){return A.tagName?{name:A.tagName,close:A.type=="closeTag"}:null},xmlCurrentContext:function(A){for(var Z=[],X=A.context;X;X=X.prev)Z.push(X.tagName);return Z.reverse()}}}),d.defineMIME("text/xml","xml"),d.defineMIME("application/xml","xml"),d.mimeModes.hasOwnProperty("text/html")||d.defineMIME("text/html",{name:"xml",htmlMode:!0})})})()),Gf.exports}eg();var Vf={exports:{}},Jf;function tg(){return Jf||(Jf=1,(function(l,u){(function(d){d(ss())})(function(d){d.defineMode("css",function(Se,ie){var De=ie.inline;ie.propertyKeywords||(ie=d.resolveMode("text/css"));var le=Se.indentUnit,be=ie.tokenHooks,A=ie.documentTypes||{},Z=ie.mediaTypes||{},X=ie.mediaFeatures||{},T=ie.mediaValueKeywords||{},E=ie.propertyKeywords||{},H=ie.nonStandardPropertyKeywords||{},M=ie.fontProperties||{},ee=ie.counterDescriptors||{},Ce=ie.colorKeywords||{},Ae=ie.valueKeywords||{},$e=ie.allowNested,Ie=ie.lineComment,Oe=ie.supportsAtComponent===!0,qe=Se.highlightNonStandardPropertyKeywords!==!1,Re,et;function Ge(ue,we){return Re=we,ue}function Wt(ue,we){var fe=ue.next();if(be[fe]){var kt=be[fe](ue,we);if(kt!==!1)return kt}if(fe=="@")return ue.eatWhile(/[\w\\\-]/),Ge("def",ue.current());if(fe=="="||(fe=="~"||fe=="|")&&ue.eat("="))return Ge(null,"compare");if(fe=='"'||fe=="'")return we.tokenize=Yt(fe),we.tokenize(ue,we);if(fe=="#")return ue.eatWhile(/[\w\\\-]/),Ge("atom","hash");if(fe=="!")return ue.match(/^\s*\w*/),Ge("keyword","important");if(/\d/.test(fe)||fe=="."&&ue.eat(/\d/))return ue.eatWhile(/[\w.%]/),Ge("number","unit");if(fe==="-"){if(/[\d.]/.test(ue.peek()))return ue.eatWhile(/[\w.%]/),Ge("number","unit");if(ue.match(/^-[\w\\\-]*/))return ue.eatWhile(/[\w\\\-]/),ue.match(/^\s*:/,!1)?Ge("variable-2","variable-definition"):Ge("variable-2","variable");if(ue.match(/^\w+-/))return Ge("meta","meta")}else return/[,+>*\/]/.test(fe)?Ge(null,"select-op"):fe=="."&&ue.match(/^-?[_a-z][_a-z0-9-]*/i)?Ge("qualifier","qualifier"):/[:;{}\[\]\(\)]/.test(fe)?Ge(null,fe):ue.match(/^[\w-.]+(?=\()/)?(/^(url(-prefix)?|domain|regexp)$/i.test(ue.current())&&(we.tokenize=Ut),Ge("variable callee","variable")):/[\w\\\-]/.test(fe)?(ue.eatWhile(/[\w\\\-]/),Ge("property","word")):Ge(null,null)}function Yt(ue){return function(we,fe){for(var kt=!1,Ke;(Ke=we.next())!=null;){if(Ke==ue&&!kt){ue==")"&&we.backUp(1);break}kt=!kt&&Ke=="\\"}return(Ke==ue||!kt&&ue!=")")&&(fe.tokenize=null),Ge("string","string")}}function Ut(ue,we){return ue.next(),ue.match(/^\s*[\"\')]/,!1)?we.tokenize=null:we.tokenize=Yt(")"),Ge(null,"(")}function Tt(ue,we,fe){this.type=ue,this.indent=we,this.prev=fe}function tt(ue,we,fe,kt){return ue.context=new Tt(fe,we.indentation()+(kt===!1?0:le),ue.context),fe}function nt(ue){return ue.context.prev&&(ue.context=ue.context.prev),ue.context.type}function ot(ue,we,fe){return rt[fe.context.type](ue,we,fe)}function ct(ue,we,fe,kt){for(var Ke=kt||1;Ke>0;Ke--)fe.context=fe.context.prev;return ot(ue,we,fe)}function Xe(ue){var we=ue.current().toLowerCase();Ae.hasOwnProperty(we)?et="atom":Ce.hasOwnProperty(we)?et="keyword":et="variable"}var rt={};return rt.top=function(ue,we,fe){if(ue=="{")return tt(fe,we,"block");if(ue=="}"&&fe.context.prev)return nt(fe);if(Oe&&/@component/i.test(ue))return tt(fe,we,"atComponentBlock");if(/^@(-moz-)?document$/i.test(ue))return tt(fe,we,"documentTypes");if(/^@(media|supports|(-moz-)?document|import)$/i.test(ue))return tt(fe,we,"atBlock");if(/^@(font-face|counter-style)/i.test(ue))return fe.stateArg=ue,"restricted_atBlock_before";if(/^@(-(moz|ms|o|webkit)-)?keyframes$/i.test(ue))return"keyframes";if(ue&&ue.charAt(0)=="@")return tt(fe,we,"at");if(ue=="hash")et="builtin";else if(ue=="word")et="tag";else{if(ue=="variable-definition")return"maybeprop";if(ue=="interpolation")return tt(fe,we,"interpolation");if(ue==":")return"pseudo";if($e&&ue=="(")return tt(fe,we,"parens")}return fe.context.type},rt.block=function(ue,we,fe){if(ue=="word"){var kt=we.current().toLowerCase();return E.hasOwnProperty(kt)?(et="property","maybeprop"):H.hasOwnProperty(kt)?(et=qe?"string-2":"property","maybeprop"):$e?(et=we.match(/^\s*:(?:\s|$)/,!1)?"property":"tag","block"):(et+=" error","maybeprop")}else return ue=="meta"?"block":!$e&&(ue=="hash"||ue=="qualifier")?(et="error","block"):rt.top(ue,we,fe)},rt.maybeprop=function(ue,we,fe){return ue==":"?tt(fe,we,"prop"):ot(ue,we,fe)},rt.prop=function(ue,we,fe){if(ue==";")return nt(fe);if(ue=="{"&&$e)return tt(fe,we,"propBlock");if(ue=="}"||ue=="{")return ct(ue,we,fe);if(ue=="(")return tt(fe,we,"parens");if(ue=="hash"&&!/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(we.current()))et+=" error";else if(ue=="word")Xe(we);else if(ue=="interpolation")return tt(fe,we,"interpolation");return"prop"},rt.propBlock=function(ue,we,fe){return ue=="}"?nt(fe):ue=="word"?(et="property","maybeprop"):fe.context.type},rt.parens=function(ue,we,fe){return ue=="{"||ue=="}"?ct(ue,we,fe):ue==")"?nt(fe):ue=="("?tt(fe,we,"parens"):ue=="interpolation"?tt(fe,we,"interpolation"):(ue=="word"&&Xe(we),"parens")},rt.pseudo=function(ue,we,fe){return ue=="meta"?"pseudo":ue=="word"?(et="variable-3",fe.context.type):ot(ue,we,fe)},rt.documentTypes=function(ue,we,fe){return ue=="word"&&A.hasOwnProperty(we.current())?(et="tag",fe.context.type):rt.atBlock(ue,we,fe)},rt.atBlock=function(ue,we,fe){if(ue=="(")return tt(fe,we,"atBlock_parens");if(ue=="}"||ue==";")return ct(ue,we,fe);if(ue=="{")return nt(fe)&&tt(fe,we,$e?"block":"top");if(ue=="interpolation")return tt(fe,we,"interpolation");if(ue=="word"){var kt=we.current().toLowerCase();kt=="only"||kt=="not"||kt=="and"||kt=="or"?et="keyword":Z.hasOwnProperty(kt)?et="attribute":X.hasOwnProperty(kt)?et="property":T.hasOwnProperty(kt)?et="keyword":E.hasOwnProperty(kt)?et="property":H.hasOwnProperty(kt)?et=qe?"string-2":"property":Ae.hasOwnProperty(kt)?et="atom":Ce.hasOwnProperty(kt)?et="keyword":et="error"}return fe.context.type},rt.atComponentBlock=function(ue,we,fe){return ue=="}"?ct(ue,we,fe):ue=="{"?nt(fe)&&tt(fe,we,$e?"block":"top",!1):(ue=="word"&&(et="error"),fe.context.type)},rt.atBlock_parens=function(ue,we,fe){return ue==")"?nt(fe):ue=="{"||ue=="}"?ct(ue,we,fe,2):rt.atBlock(ue,we,fe)},rt.restricted_atBlock_before=function(ue,we,fe){return ue=="{"?tt(fe,we,"restricted_atBlock"):ue=="word"&&fe.stateArg=="@counter-style"?(et="variable","restricted_atBlock_before"):ot(ue,we,fe)},rt.restricted_atBlock=function(ue,we,fe){return ue=="}"?(fe.stateArg=null,nt(fe)):ue=="word"?(fe.stateArg=="@font-face"&&!M.hasOwnProperty(we.current().toLowerCase())||fe.stateArg=="@counter-style"&&!ee.hasOwnProperty(we.current().toLowerCase())?et="error":et="property","maybeprop"):"restricted_atBlock"},rt.keyframes=function(ue,we,fe){return ue=="word"?(et="variable","keyframes"):ue=="{"?tt(fe,we,"top"):ot(ue,we,fe)},rt.at=function(ue,we,fe){return ue==";"?nt(fe):ue=="{"||ue=="}"?ct(ue,we,fe):(ue=="word"?et="tag":ue=="hash"&&(et="builtin"),"at")},rt.interpolation=function(ue,we,fe){return ue=="}"?nt(fe):ue=="{"||ue==";"?ct(ue,we,fe):(ue=="word"?et="variable":ue!="variable"&&ue!="("&&ue!=")"&&(et="error"),"interpolation")},{startState:function(ue){return{tokenize:null,state:De?"block":"top",stateArg:null,context:new Tt(De?"block":"top",ue||0,null)}},token:function(ue,we){if(!we.tokenize&&ue.eatSpace())return null;var fe=(we.tokenize||Wt)(ue,we);return fe&&typeof fe=="object"&&(Re=fe[1],fe=fe[0]),et=fe,Re!="comment"&&(we.state=rt[we.state](Re,ue,we)),et},indent:function(ue,we){var fe=ue.context,kt=we&&we.charAt(0),Ke=fe.indent;return fe.type=="prop"&&(kt=="}"||kt==")")&&(fe=fe.prev),fe.prev&&(kt=="}"&&(fe.type=="block"||fe.type=="top"||fe.type=="interpolation"||fe.type=="restricted_atBlock")?(fe=fe.prev,Ke=fe.indent):(kt==")"&&(fe.type=="parens"||fe.type=="atBlock_parens")||kt=="{"&&(fe.type=="at"||fe.type=="atBlock"))&&(Ke=Math.max(0,fe.indent-le))),Ke},electricChars:"}",blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:Ie,fold:"brace"}});function f(Se){for(var ie={},De=0;De<Se.length;++De)ie[Se[De].toLowerCase()]=!0;return ie}var m=["domain","regexp","url","url-prefix"],v=f(m),k=["all","aural","braille","handheld","print","projection","screen","tty","tv","embossed"],_=f(k),w=["width","min-width","max-width","height","min-height","max-height","device-width","min-device-width","max-device-width","device-height","min-device-height","max-device-height","aspect-ratio","min-aspect-ratio","max-aspect-ratio","device-aspect-ratio","min-device-aspect-ratio","max-device-aspect-ratio","color","min-color","max-color","color-index","min-color-index","max-color-index","monochrome","min-monochrome","max-monochrome","resolution","min-resolution","max-resolution","scan","grid","orientation","device-pixel-ratio","min-device-pixel-ratio","max-device-pixel-ratio","pointer","any-pointer","hover","any-hover","prefers-color-scheme","dynamic-range","video-dynamic-range"],C=f(w),N=["landscape","portrait","none","coarse","fine","on-demand","hover","interlace","progressive","dark","light","standard","high"],D=f(N),P=["align-content","align-items","align-self","alignment-adjust","alignment-baseline","all","anchor-point","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","appearance","azimuth","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","binding","bleed","block-size","bookmark-label","bookmark-level","bookmark-state","bookmark-target","border","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","color","color-profile","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","counter-increment","counter-reset","crop","cue","cue-after","cue-before","cursor","direction","display","dominant-baseline","drop-initial-after-adjust","drop-initial-after-align","drop-initial-before-adjust","drop-initial-before-align","drop-initial-size","drop-initial-value","elevation","empty-cells","fit","fit-content","fit-position","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","float-offset","flow-from","flow-into","font","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-size","font-size-adjust","font-stretch","font-style","font-synthesis","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-gap","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-gap","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","inline-box-align","inset","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","left","letter-spacing","line-break","line-height","line-height-step","line-stacking","line-stacking-ruby","line-stacking-shift","line-stacking-strategy","list-style","list-style-image","list-style-position","list-style-type","margin","margin-bottom","margin-left","margin-right","margin-top","marks","marquee-direction","marquee-loop","marquee-play-count","marquee-speed","marquee-style","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","move-to","nav-down","nav-index","nav-left","nav-right","nav-up","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-style","overflow-wrap","overflow-x","overflow-y","padding","padding-bottom","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","page-policy","pause","pause-after","pause-before","perspective","perspective-origin","pitch","pitch-range","place-content","place-items","place-self","play-during","position","presentation-level","punctuation-trim","quotes","region-break-after","region-break-before","region-break-inside","region-fragment","rendering-intent","resize","rest","rest-after","rest-before","richness","right","rotate","rotation","rotation-point","row-gap","ruby-align","ruby-overhang","ruby-position","ruby-span","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-type","shape-image-threshold","shape-inside","shape-margin","shape-outside","size","speak","speak-as","speak-header","speak-numeral","speak-punctuation","speech-rate","stress","string-set","tab-size","table-layout","target","target-name","target-new","target-position","text-align","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-height","text-indent","text-justify","text-orientation","text-outline","text-overflow","text-rendering","text-shadow","text-size-adjust","text-space-collapse","text-transform","text-underline-position","text-wrap","top","touch-action","transform","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-select","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index","clip-path","clip-rule","mask","enable-background","filter","flood-color","flood-opacity","lighting-color","stop-color","stop-opacity","pointer-events","color-interpolation","color-interpolation-filters","color-rendering","fill","fill-opacity","fill-rule","image-rendering","marker","marker-end","marker-mid","marker-start","paint-order","shape-rendering","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","text-rendering","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","text-anchor","writing-mode"],Y=f(P),U=["accent-color","aspect-ratio","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","content-visibility","margin-block","margin-block-end","margin-block-start","margin-inline","margin-inline-end","margin-inline-start","overflow-anchor","overscroll-behavior","padding-block","padding-block-end","padding-block-start","padding-inline","padding-inline-end","padding-inline-start","scroll-snap-stop","scrollbar-3d-light-color","scrollbar-arrow-color","scrollbar-base-color","scrollbar-dark-shadow-color","scrollbar-face-color","scrollbar-highlight-color","scrollbar-shadow-color","scrollbar-track-color","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","shape-inside","zoom"],$=f(U),Q=["font-display","font-family","src","unicode-range","font-variant","font-feature-settings","font-stretch","font-weight","font-style"],O=f(Q),z=["additive-symbols","fallback","negative","pad","prefix","range","speak-as","suffix","symbols","system"],W=f(z),B=["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"],q=f(B),J=["above","absolute","activeborder","additive","activecaption","afar","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","amharic","amharic-abegede","antialiased","appworkspace","arabic-indic","armenian","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","binary","bengali","blink","block","block-axis","blur","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","brightness","bullets","button","buttonface","buttonhighlight","buttonshadow","buttontext","calc","cambodian","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","cjk-earthly-branch","cjk-heavenly-stem","cjk-ideographic","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","conic-gradient","contain","content","contents","content-box","context-menu","continuous","contrast","copy","counter","counters","cover","crop","cross","crosshair","cubic-bezier","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","devanagari","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","drop-shadow","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic","ethiopic-abegede","ethiopic-abegede-am-et","ethiopic-abegede-gez","ethiopic-abegede-ti-er","ethiopic-abegede-ti-et","ethiopic-halehame-aa-er","ethiopic-halehame-aa-et","ethiopic-halehame-am-et","ethiopic-halehame-gez","ethiopic-halehame-om-et","ethiopic-halehame-sid-et","ethiopic-halehame-so-et","ethiopic-halehame-ti-er","ethiopic-halehame-ti-et","ethiopic-halehame-tig","ethiopic-numeric","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","georgian","grayscale","graytext","grid","groove","gujarati","gurmukhi","hand","hangul","hangul-consonant","hard-light","hebrew","help","hidden","hide","higher","highlight","highlighttext","hiragana","hiragana-iroha","horizontal","hsl","hsla","hue","hue-rotate","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","japanese-formal","japanese-informal","justify","kannada","katakana","katakana-iroha","keep-all","khmer","korean-hangul-formal","korean-hanja-formal","korean-hanja-informal","landscape","lao","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-alpha","lower-armenian","lower-greek","lower-hexadecimal","lower-latin","lower-norwegian","lower-roman","lowercase","ltr","luminosity","malayalam","manipulation","match","matrix","matrix3d","media-play-button","media-slider","media-sliderthumb","media-volume-slider","media-volume-sliderthumb","medium","menu","menulist","menulist-button","menutext","message-box","middle","min-intrinsic","mix","mongolian","monospace","move","multiple","multiple_mask_images","multiply","myanmar","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","octal","opacity","open-quote","optimizeLegibility","optimizeSpeed","oriya","oromo","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","persian","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturate","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","searchfield","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","self-start","self-end","semi-condensed","semi-expanded","separate","sepia","serif","show","sidama","simp-chinese-formal","simp-chinese-informal","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","somali","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","square-button","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","tamil","telugu","text","text-bottom","text-top","textarea","textfield","thai","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","tibetan","tigre","tigrinya-er","tigrinya-er-abegede","tigrinya-et","tigrinya-et-abegede","to","top","trad-chinese-formal","trad-chinese-informal","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-alpha","upper-armenian","upper-greek","upper-hexadecimal","upper-latin","upper-norwegian","upper-roman","uppercase","urdu","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"],te=f(J),ve=m.concat(k).concat(w).concat(N).concat(P).concat(U).concat(B).concat(J);d.registerHelper("hintWords","css",ve);function Ee(Se,ie){for(var De=!1,le;(le=Se.next())!=null;){if(De&&le=="/"){ie.tokenize=null;break}De=le=="*"}return["comment","comment"]}d.defineMIME("text/css",{documentTypes:v,mediaTypes:_,mediaFeatures:C,mediaValueKeywords:D,propertyKeywords:Y,nonStandardPropertyKeywords:$,fontProperties:O,counterDescriptors:W,colorKeywords:q,valueKeywords:te,tokenHooks:{"/":function(Se,ie){return Se.eat("*")?(ie.tokenize=Ee,Ee(Se,ie)):!1}},name:"css"}),d.defineMIME("text/x-scss",{mediaTypes:_,mediaFeatures:C,mediaValueKeywords:D,propertyKeywords:Y,nonStandardPropertyKeywords:$,colorKeywords:q,valueKeywords:te,fontProperties:O,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(Se,ie){return Se.eat("/")?(Se.skipToEnd(),["comment","comment"]):Se.eat("*")?(ie.tokenize=Ee,Ee(Se,ie)):["operator","operator"]},":":function(Se){return Se.match(/^\s*\{/,!1)?[null,null]:!1},$:function(Se){return Se.match(/^[\w-]+/),Se.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"]},"#":function(Se){return Se.eat("{")?[null,"interpolation"]:!1}},name:"css",helperType:"scss"}),d.defineMIME("text/x-less",{mediaTypes:_,mediaFeatures:C,mediaValueKeywords:D,propertyKeywords:Y,nonStandardPropertyKeywords:$,colorKeywords:q,valueKeywords:te,fontProperties:O,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(Se,ie){return Se.eat("/")?(Se.skipToEnd(),["comment","comment"]):Se.eat("*")?(ie.tokenize=Ee,Ee(Se,ie)):["operator","operator"]},"@":function(Se){return Se.eat("{")?[null,"interpolation"]:Se.match(/^(charset|document|font-face|import|(-(moz|ms|o|webkit)-)?keyframes|media|namespace|page|supports)\b/i,!1)?!1:(Se.eatWhile(/[\w\\\-]/),Se.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"])},"&":function(){return["atom","atom"]}},name:"css",helperType:"less"}),d.defineMIME("text/x-gss",{documentTypes:v,mediaTypes:_,mediaFeatures:C,propertyKeywords:Y,nonStandardPropertyKeywords:$,fontProperties:O,counterDescriptors:W,colorKeywords:q,valueKeywords:te,supportsAtComponent:!0,tokenHooks:{"/":function(Se,ie){return Se.eat("*")?(ie.tokenize=Ee,Ee(Se,ie)):!1}},name:"css",helperType:"gss"})})})()),Vf.exports}tg();var Xf={exports:{}},Qf;function Hb(){return Qf||(Qf=1,(function(l,u){(function(d){d(ss(),eg(),Zm(),tg())})(function(d){var f={script:[["lang",/(javascript|babel)/i,"javascript"],["type",/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i,"javascript"],["type",/./,"text/plain"],[null,null,"javascript"]],style:[["lang",/^css$/i,"css"],["type",/^(text\/)?(x-)?(stylesheet|css)$/i,"css"],["type",/./,"text/plain"],[null,null,"css"]]};function m(D,P,Y){var U=D.current(),$=U.search(P);return $>-1?D.backUp(U.length-$):U.match(/<\/?$/)&&(D.backUp(U.length),D.match(P,!1)||D.match(U)),Y}var v={};function k(D){var P=v[D];return P||(v[D]=new RegExp("\\s+"+D+`\\s*=\\s*('|")?([^'"]+)('|")?\\s*`))}function _(D,P){var Y=D.match(k(P));return Y?/^\s*(.*?)\s*$/.exec(Y[2])[1]:""}function w(D,P){return new RegExp((P?"^":"")+"</\\s*"+D+"\\s*>","i")}function C(D,P){for(var Y in D)for(var U=P[Y]||(P[Y]=[]),$=D[Y],Q=$.length-1;Q>=0;Q--)U.unshift($[Q])}function N(D,P){for(var Y=0;Y<D.length;Y++){var U=D[Y];if(!U[0]||U[1].test(_(P,U[0])))return U[2]}}d.defineMode("htmlmixed",function(D,P){var Y=d.getMode(D,{name:"xml",htmlMode:!0,multilineTagIndentFactor:P.multilineTagIndentFactor,multilineTagIndentPastTag:P.multilineTagIndentPastTag,allowMissingTagName:P.allowMissingTagName}),U={},$=P&&P.tags,Q=P&&P.scriptTypes;if(C(f,U),$&&C($,U),Q)for(var O=Q.length-1;O>=0;O--)U.script.unshift(["type",Q[O].matches,Q[O].mode]);function z(W,B){var q=Y.token(W,B.htmlState),J=/\btag\b/.test(q),te;if(J&&!/[<>\s\/]/.test(W.current())&&(te=B.htmlState.tagName&&B.htmlState.tagName.toLowerCase())&&U.hasOwnProperty(te))B.inTag=te+" ";else if(B.inTag&&J&&/>$/.test(W.current())){var ve=/^([\S]+) (.*)/.exec(B.inTag);B.inTag=null;var Ee=W.current()==">"&&N(U[ve[1]],ve[2]),Se=d.getMode(D,Ee),ie=w(ve[1],!0),De=w(ve[1],!1);B.token=function(le,be){return le.match(ie,!1)?(be.token=z,be.localState=be.localMode=null,null):m(le,De,be.localMode.token(le,be.localState))},B.localMode=Se,B.localState=d.startState(Se,Y.indent(B.htmlState,"",""))}else B.inTag&&(B.inTag+=W.current(),W.eol()&&(B.inTag+=" "));return q}return{startState:function(){var W=d.startState(Y);return{token:z,inTag:null,localMode:null,localState:null,htmlState:W}},copyState:function(W){var B;return W.localState&&(B=d.copyState(W.localMode,W.localState)),{token:W.token,inTag:W.inTag,localMode:W.localMode,localState:B,htmlState:d.copyState(Y,W.htmlState)}},token:function(W,B){return B.token(W,B)},indent:function(W,B,q){return!W.localMode||/^\s*<\//.test(B)?Y.indent(W.htmlState,B,q):W.localMode.indent?W.localMode.indent(W.localState,B,q):d.Pass},innerMode:function(W){return{state:W.localState||W.htmlState,mode:W.localMode||Y}}}},"xml","javascript","css"),d.defineMIME("text/html","htmlmixed")})})()),Xf.exports}Hb();var Zf={exports:{}},em;function Bb(){return em||(em=1,(function(l,u){(function(d){d(ss())})(function(d){var f={pairs:`()[]{}''""`,closeBefore:`)]}'":;>`,triples:"",explode:"[]{}"},m=d.Pos;d.defineOption("autoCloseBrackets",!1,function(O,z,W){W&&W!=d.Init&&(O.removeKeyMap(k),O.state.closeBrackets=null),z&&(_(v(z,"pairs")),O.state.closeBrackets=z,O.addKeyMap(k))});function v(O,z){return z=="pairs"&&typeof O=="string"?O:typeof O=="object"&&O[z]!=null?O[z]:f[z]}var k={Backspace:N,Enter:D};function _(O){for(var z=0;z<O.length;z++){var W=O.charAt(z),B="'"+W+"'";k[B]||(k[B]=w(W))}}_(f.pairs+"`");function w(O){return function(z){return U(z,O)}}function C(O){var z=O.state.closeBrackets;if(!z||z.override)return z;var W=O.getModeAt(O.getCursor());return W.closeBrackets||z}function N(O){var z=C(O);if(!z||O.getOption("disableInput"))return d.Pass;for(var W=v(z,"pairs"),B=O.listSelections(),q=0;q<B.length;q++){if(!B[q].empty())return d.Pass;var J=$(O,B[q].head);if(!J||W.indexOf(J)%2!=0)return d.Pass}for(var q=B.length-1;q>=0;q--){var te=B[q].head;O.replaceRange("",m(te.line,te.ch-1),m(te.line,te.ch+1),"+delete")}}function D(O){var z=C(O),W=z&&v(z,"explode");if(!W||O.getOption("disableInput"))return d.Pass;for(var B=O.listSelections(),q=0;q<B.length;q++){if(!B[q].empty())return d.Pass;var J=$(O,B[q].head);if(!J||W.indexOf(J)%2!=0)return d.Pass}O.operation(function(){var te=O.lineSeparator()||`
`;O.replaceSelection(te+te,null),P(O,-1),B=O.listSelections();for(var ve=0;ve<B.length;ve++){var Ee=B[ve].head.line;O.indentLine(Ee,null,!0),O.indentLine(Ee+1,null,!0)}})}function P(O,z){for(var W=[],B=O.listSelections(),q=0,J=0;J<B.length;J++){var te=B[J];te.head==O.getCursor()&&(q=J);var ve=te.head.ch||z>0?{line:te.head.line,ch:te.head.ch+z}:{line:te.head.line-1};W.push({anchor:ve,head:ve})}O.setSelections(W,q)}function Y(O){var z=d.cmpPos(O.anchor,O.head)>0;return{anchor:new m(O.anchor.line,O.anchor.ch+(z?-1:1)),head:new m(O.head.line,O.head.ch+(z?1:-1))}}function U(O,z){var W=C(O);if(!W||O.getOption("disableInput"))return d.Pass;var B=v(W,"pairs"),q=B.indexOf(z);if(q==-1)return d.Pass;for(var J=v(W,"closeBefore"),te=v(W,"triples"),ve=B.charAt(q+1)==z,Ee=O.listSelections(),Se=q%2==0,ie,De=0;De<Ee.length;De++){var le=Ee[De],be=le.head,A,Z=O.getRange(be,m(be.line,be.ch+1));if(Se&&!le.empty())A="surround";else if((ve||!Se)&&Z==z)ve&&Q(O,be)?A="both":te.indexOf(z)>=0&&O.getRange(be,m(be.line,be.ch+3))==z+z+z?A="skipThree":A="skip";else if(ve&&be.ch>1&&te.indexOf(z)>=0&&O.getRange(m(be.line,be.ch-2),be)==z+z){if(be.ch>2&&/\bstring/.test(O.getTokenTypeAt(m(be.line,be.ch-2))))return d.Pass;A="addFour"}else if(ve){var X=be.ch==0?" ":O.getRange(m(be.line,be.ch-1),be);if(!d.isWordChar(Z)&&X!=z&&!d.isWordChar(X))A="both";else return d.Pass}else if(Se&&(Z.length===0||/\s/.test(Z)||J.indexOf(Z)>-1))A="both";else return d.Pass;if(!ie)ie=A;else if(ie!=A)return d.Pass}var T=q%2?B.charAt(q-1):z,E=q%2?z:B.charAt(q+1);O.operation(function(){if(ie=="skip")P(O,1);else if(ie=="skipThree")P(O,3);else if(ie=="surround"){for(var H=O.getSelections(),M=0;M<H.length;M++)H[M]=T+H[M]+E;O.replaceSelections(H,"around"),H=O.listSelections().slice();for(var M=0;M<H.length;M++)H[M]=Y(H[M]);O.setSelections(H)}else ie=="both"?(O.replaceSelection(T+E,null),O.triggerElectric(T+E),P(O,-1)):ie=="addFour"&&(O.replaceSelection(T+T+T+T,"before"),P(O,1))})}function $(O,z){var W=O.getRange(m(z.line,z.ch-1),m(z.line,z.ch+1));return W.length==2?W:null}function Q(O,z){var W=O.getTokenAt(m(z.line,z.ch+1));return/\bstring/.test(W.type)&&W.start==z.ch&&(z.ch==0||!/\bstring/.test(O.getTokenTypeAt(z)))}})})()),Zf.exports}Bb();var tm={exports:{}},nm;function Ub(){return nm||(nm=1,(function(l,u){(function(d){d(ss())})(function(d){var f=/MSIE \d/.test(navigator.userAgent)&&(document.documentMode==null||document.documentMode<8),m=d.Pos,v={"(":")>",")":"(<","[":"]>","]":"[<","{":"}>","}":"{<","<":">>",">":"<<"};function k(P){return P&&P.bracketRegex||/[(){}[\]]/}function _(P,Y,U){var $=P.getLineHandle(Y.line),Q=Y.ch-1,O=U&&U.afterCursor;O==null&&(O=/(^| )cm-fat-cursor($| )/.test(P.getWrapperElement().className));var z=k(U),W=!O&&Q>=0&&z.test($.text.charAt(Q))&&v[$.text.charAt(Q)]||z.test($.text.charAt(Q+1))&&v[$.text.charAt(++Q)];if(!W)return null;var B=W.charAt(1)==">"?1:-1;if(U&&U.strict&&B>0!=(Q==Y.ch))return null;var q=P.getTokenTypeAt(m(Y.line,Q+1)),J=w(P,m(Y.line,Q+(B>0?1:0)),B,q,U);return J==null?null:{from:m(Y.line,Q),to:J&&J.pos,match:J&&J.ch==W.charAt(0),forward:B>0}}function w(P,Y,U,$,Q){for(var O=Q&&Q.maxScanLineLength||1e4,z=Q&&Q.maxScanLines||1e3,W=[],B=k(Q),q=U>0?Math.min(Y.line+z,P.lastLine()+1):Math.max(P.firstLine()-1,Y.line-z),J=Y.line;J!=q;J+=U){var te=P.getLine(J);if(te){var ve=U>0?0:te.length-1,Ee=U>0?te.length:-1;if(!(te.length>O))for(J==Y.line&&(ve=Y.ch-(U<0?1:0));ve!=Ee;ve+=U){var Se=te.charAt(ve);if(B.test(Se)&&($===void 0||(P.getTokenTypeAt(m(J,ve+1))||"")==($||""))){var ie=v[Se];if(ie&&ie.charAt(1)==">"==U>0)W.push(Se);else if(W.length)W.pop();else return{pos:m(J,ve),ch:Se}}}}}return J-U==(U>0?P.lastLine():P.firstLine())?!1:null}function C(P,Y,U){for(var $=P.state.matchBrackets.maxHighlightLineLength||1e3,Q=U&&U.highlightNonMatching,O=[],z=P.listSelections(),W=0;W<z.length;W++){var B=z[W].empty()&&_(P,z[W].head,U);if(B&&(B.match||Q!==!1)&&P.getLine(B.from.line).length<=$){var q=B.match?"CodeMirror-matchingbracket":"CodeMirror-nonmatchingbracket";O.push(P.markText(B.from,m(B.from.line,B.from.ch+1),{className:q})),B.to&&P.getLine(B.to.line).length<=$&&O.push(P.markText(B.to,m(B.to.line,B.to.ch+1),{className:q}))}}if(O.length){f&&P.state.focused&&P.focus();var J=function(){P.operation(function(){for(var te=0;te<O.length;te++)O[te].clear()})};if(Y)setTimeout(J,800);else return J}}function N(P){P.operation(function(){P.state.matchBrackets.currentlyHighlighted&&(P.state.matchBrackets.currentlyHighlighted(),P.state.matchBrackets.currentlyHighlighted=null),P.state.matchBrackets.currentlyHighlighted=C(P,!1,P.state.matchBrackets)})}function D(P){P.state.matchBrackets&&P.state.matchBrackets.currentlyHighlighted&&(P.state.matchBrackets.currentlyHighlighted(),P.state.matchBrackets.currentlyHighlighted=null)}d.defineOption("matchBrackets",!1,function(P,Y,U){U&&U!=d.Init&&(P.off("cursorActivity",N),P.off("focus",N),P.off("blur",D),D(P)),Y&&(P.state.matchBrackets=typeof Y=="object"?Y:{},P.on("cursorActivity",N),P.on("focus",N),P.on("blur",D))}),d.defineExtension("matchBrackets",function(){C(this,!0)}),d.defineExtension("findMatchingBracket",function(P,Y,U){return(U||typeof Y=="boolean")&&(U?(U.strict=Y,Y=U):Y=Y?{strict:!0}:null),_(this,P,Y)}),d.defineExtension("scanForBracket",function(P,Y,U,$){return w(this,P,Y,U,$)})})})()),tm.exports}Ub();var rm={exports:{}},im;function qb(){return im||(im=1,(function(l,u){(function(d){d(ss())})(function(d){var f="CodeMirror-hint",m="CodeMirror-hint-active";d.showHint=function(O,z,W){if(!z)return O.showHint(W);W&&W.async&&(z.async=!0);var B={hint:z};if(W)for(var q in W)B[q]=W[q];return O.showHint(B)},d.defineExtension("showHint",function(O){O=w(this,this.getCursor("start"),O);var z=this.listSelections();if(!(z.length>1)){if(this.somethingSelected()){if(!O.hint.supportsSelection)return;for(var W=0;W<z.length;W++)if(z[W].head.line!=z[W].anchor.line)return}this.state.completionActive&&this.state.completionActive.close();var B=this.state.completionActive=new v(this,O);B.options.hint&&(d.signal(this,"startCompletion",this),B.update(!0))}}),d.defineExtension("closeHint",function(){this.state.completionActive&&this.state.completionActive.close()});function v(O,z){if(this.cm=O,this.options=z,this.widget=null,this.debounce=0,this.tick=0,this.startPos=this.cm.getCursor("start"),this.startLen=this.cm.getLine(this.startPos.line).length-this.cm.getSelection().length,this.options.updateOnCursorActivity){var W=this;O.on("cursorActivity",this.activityFunc=function(){W.cursorActivity()})}}var k=window.requestAnimationFrame||function(O){return setTimeout(O,1e3/60)},_=window.cancelAnimationFrame||clearTimeout;v.prototype={close:function(){this.active()&&(this.cm.state.completionActive=null,this.tick=null,this.options.updateOnCursorActivity&&this.cm.off("cursorActivity",this.activityFunc),this.widget&&this.data&&d.signal(this.data,"close"),this.widget&&this.widget.close(),d.signal(this.cm,"endCompletion",this.cm))},active:function(){return this.cm.state.completionActive==this},pick:function(O,z){var W=O.list[z],B=this;this.cm.operation(function(){W.hint?W.hint(B.cm,O,W):B.cm.replaceRange(C(W),W.from||O.from,W.to||O.to,"complete"),d.signal(O,"pick",W),B.cm.scrollIntoView()}),this.options.closeOnPick&&this.close()},cursorActivity:function(){this.debounce&&(_(this.debounce),this.debounce=0);var O=this.startPos;this.data&&(O=this.data.from);var z=this.cm.getCursor(),W=this.cm.getLine(z.line);if(z.line!=this.startPos.line||W.length-z.ch!=this.startLen-this.startPos.ch||z.ch<O.ch||this.cm.somethingSelected()||!z.ch||this.options.closeCharacters.test(W.charAt(z.ch-1)))this.close();else{var B=this;this.debounce=k(function(){B.update()}),this.widget&&this.widget.disable()}},update:function(O){if(this.tick!=null){var z=this,W=++this.tick;U(this.options.hint,this.cm,this.options,function(B){z.tick==W&&z.finishUpdate(B,O)})}},finishUpdate:function(O,z){this.data&&d.signal(this.data,"update");var W=this.widget&&this.widget.picked||z&&this.options.completeSingle;this.widget&&this.widget.close(),this.data=O,O&&O.list.length&&(W&&O.list.length==1?this.pick(O,0):(this.widget=new P(this,O),d.signal(O,"shown")))}};function w(O,z,W){var B=O.options.hintOptions,q={};for(var J in Q)q[J]=Q[J];if(B)for(var J in B)B[J]!==void 0&&(q[J]=B[J]);if(W)for(var J in W)W[J]!==void 0&&(q[J]=W[J]);return q.hint.resolve&&(q.hint=q.hint.resolve(O,z)),q}function C(O){return typeof O=="string"?O:O.text}function N(O,z){var W={Up:function(){z.moveFocus(-1)},Down:function(){z.moveFocus(1)},PageUp:function(){z.moveFocus(-z.menuSize()+1,!0)},PageDown:function(){z.moveFocus(z.menuSize()-1,!0)},Home:function(){z.setFocus(0)},End:function(){z.setFocus(z.length-1)},Enter:z.pick,Tab:z.pick,Esc:z.close},B=/Mac/.test(navigator.platform);B&&(W["Ctrl-P"]=function(){z.moveFocus(-1)},W["Ctrl-N"]=function(){z.moveFocus(1)});var q=O.options.customKeys,J=q?{}:W;function te(Se,ie){var De;typeof ie!="string"?De=function(le){return ie(le,z)}:W.hasOwnProperty(ie)?De=W[ie]:De=ie,J[Se]=De}if(q)for(var ve in q)q.hasOwnProperty(ve)&&te(ve,q[ve]);var Ee=O.options.extraKeys;if(Ee)for(var ve in Ee)Ee.hasOwnProperty(ve)&&te(ve,Ee[ve]);return J}function D(O,z){for(;z&&z!=O;){if(z.nodeName.toUpperCase()==="LI"&&z.parentNode==O)return z;z=z.parentNode}}function P(O,z){this.id="cm-complete-"+Math.floor(Math.random(1e6)),this.completion=O,this.data=z,this.picked=!1;var W=this,B=O.cm,q=B.getInputField().ownerDocument,J=q.defaultView||q.parentWindow,te=this.hints=q.createElement("ul");te.setAttribute("role","listbox"),te.setAttribute("aria-expanded","true"),te.id=this.id;var ve=O.cm.options.theme;te.className="CodeMirror-hints "+ve,this.selectedHint=z.selectedHint||0;for(var Ee=z.list,Se=0;Se<Ee.length;++Se){var ie=te.appendChild(q.createElement("li")),De=Ee[Se],le=f+(Se!=this.selectedHint?"":" "+m);De.className!=null&&(le=De.className+" "+le),ie.className=le,Se==this.selectedHint&&ie.setAttribute("aria-selected","true"),ie.id=this.id+"-"+Se,ie.setAttribute("role","option"),De.render?De.render(ie,z,De):ie.appendChild(q.createTextNode(De.displayText||C(De))),ie.hintId=Se}var be=O.options.container||q.body,A=B.cursorCoords(O.options.alignWithWord?z.from:null),Z=A.left,X=A.bottom,T=!0,E=0,H=0;if(be!==q.body){var M=["absolute","relative","fixed"].indexOf(J.getComputedStyle(be).position)!==-1,ee=M?be:be.offsetParent,Ce=ee.getBoundingClientRect(),Ae=q.body.getBoundingClientRect();E=Ce.left-Ae.left-ee.scrollLeft,H=Ce.top-Ae.top-ee.scrollTop}te.style.left=Z-E+"px",te.style.top=X-H+"px";var $e=J.innerWidth||Math.max(q.body.offsetWidth,q.documentElement.offsetWidth),Ie=J.innerHeight||Math.max(q.body.offsetHeight,q.documentElement.offsetHeight);be.appendChild(te),B.getInputField().setAttribute("aria-autocomplete","list"),B.getInputField().setAttribute("aria-owns",this.id),B.getInputField().setAttribute("aria-activedescendant",this.id+"-"+this.selectedHint);var Oe=O.options.moveOnOverlap?te.getBoundingClientRect():new DOMRect,qe=O.options.paddingForScrollbar?te.scrollHeight>te.clientHeight+1:!1,Re;setTimeout(function(){Re=B.getScrollInfo()});var et=Oe.bottom-Ie;if(et>0){var Ge=Oe.bottom-Oe.top,Wt=Oe.top-(A.bottom-A.top)-2;Ie-Oe.top<Wt?(Ge>Wt&&(te.style.height=(Ge=Wt)+"px"),te.style.top=(X=A.top-Ge)-H+"px",T=!1):te.style.height=Ie-Oe.top-2+"px"}var Yt=Oe.right-$e;if(qe&&(Yt+=B.display.nativeBarWidth),Yt>0&&(Oe.right-Oe.left>$e&&(te.style.width=$e-5+"px",Yt-=Oe.right-Oe.left-$e),te.style.left=(Z=Math.max(A.left-Yt-E,0))+"px"),qe)for(var Ut=te.firstChild;Ut;Ut=Ut.nextSibling)Ut.style.paddingRight=B.display.nativeBarWidth+"px";if(B.addKeyMap(this.keyMap=N(O,{moveFocus:function(nt,ot){W.changeActive(W.selectedHint+nt,ot)},setFocus:function(nt){W.changeActive(nt)},menuSize:function(){return W.screenAmount()},length:Ee.length,close:function(){O.close()},pick:function(){W.pick()},data:z})),O.options.closeOnUnfocus){var Tt;B.on("blur",this.onBlur=function(){Tt=setTimeout(function(){O.close()},100)}),B.on("focus",this.onFocus=function(){clearTimeout(Tt)})}B.on("scroll",this.onScroll=function(){var nt=B.getScrollInfo(),ot=B.getWrapperElement().getBoundingClientRect();Re||(Re=B.getScrollInfo());var ct=X+Re.top-nt.top,Xe=ct-(J.pageYOffset||(q.documentElement||q.body).scrollTop);if(T||(Xe+=te.offsetHeight),Xe<=ot.top||Xe>=ot.bottom)return O.close();te.style.top=ct+"px",te.style.left=Z+Re.left-nt.left+"px"}),d.on(te,"dblclick",function(nt){var ot=D(te,nt.target||nt.srcElement);ot&&ot.hintId!=null&&(W.changeActive(ot.hintId),W.pick())}),d.on(te,"click",function(nt){var ot=D(te,nt.target||nt.srcElement);ot&&ot.hintId!=null&&(W.changeActive(ot.hintId),O.options.completeOnSingleClick&&W.pick())}),d.on(te,"mousedown",function(){setTimeout(function(){B.focus()},20)});var tt=this.getSelectedHintRange();return(tt.from!==0||tt.to!==0)&&this.scrollToActive(),d.signal(z,"select",Ee[this.selectedHint],te.childNodes[this.selectedHint]),!0}P.prototype={close:function(){if(this.completion.widget==this){this.completion.widget=null,this.hints.parentNode&&this.hints.parentNode.removeChild(this.hints),this.completion.cm.removeKeyMap(this.keyMap);var O=this.completion.cm.getInputField();O.removeAttribute("aria-activedescendant"),O.removeAttribute("aria-owns");var z=this.completion.cm;this.completion.options.closeOnUnfocus&&(z.off("blur",this.onBlur),z.off("focus",this.onFocus)),z.off("scroll",this.onScroll)}},disable:function(){this.completion.cm.removeKeyMap(this.keyMap);var O=this;this.keyMap={Enter:function(){O.picked=!0}},this.completion.cm.addKeyMap(this.keyMap)},pick:function(){this.completion.pick(this.data,this.selectedHint)},changeActive:function(O,z){if(O>=this.data.list.length?O=z?this.data.list.length-1:0:O<0&&(O=z?0:this.data.list.length-1),this.selectedHint!=O){var W=this.hints.childNodes[this.selectedHint];W&&(W.className=W.className.replace(" "+m,""),W.removeAttribute("aria-selected")),W=this.hints.childNodes[this.selectedHint=O],W.className+=" "+m,W.setAttribute("aria-selected","true"),this.completion.cm.getInputField().setAttribute("aria-activedescendant",W.id),this.scrollToActive(),d.signal(this.data,"select",this.data.list[this.selectedHint],W)}},scrollToActive:function(){var O=this.getSelectedHintRange(),z=this.hints.childNodes[O.from],W=this.hints.childNodes[O.to],B=this.hints.firstChild;z.offsetTop<this.hints.scrollTop?this.hints.scrollTop=z.offsetTop-B.offsetTop:W.offsetTop+W.offsetHeight>this.hints.scrollTop+this.hints.clientHeight&&(this.hints.scrollTop=W.offsetTop+W.offsetHeight-this.hints.clientHeight+B.offsetTop)},screenAmount:function(){return Math.floor(this.hints.clientHeight/this.hints.firstChild.offsetHeight)||1},getSelectedHintRange:function(){var O=this.completion.options.scrollMargin||0;return{from:Math.max(0,this.selectedHint-O),to:Math.min(this.data.list.length-1,this.selectedHint+O)}}};function Y(O,z){if(!O.somethingSelected())return z;for(var W=[],B=0;B<z.length;B++)z[B].supportsSelection&&W.push(z[B]);return W}function U(O,z,W,B){if(O.async)O(z,B,W);else{var q=O(z,W);q&&q.then?q.then(B):B(q)}}function $(O,z){var W=O.getHelpers(z,"hint"),B;if(W.length){var q=function(J,te,ve){var Ee=Y(J,W);function Se(ie){if(ie==Ee.length)return te(null);U(Ee[ie],J,ve,function(De){De&&De.list.length>0?te(De):Se(ie+1)})}Se(0)};return q.async=!0,q.supportsSelection=!0,q}else return(B=O.getHelper(O.getCursor(),"hintWords"))?function(J){return d.hint.fromList(J,{words:B})}:d.hint.anyword?function(J,te){return d.hint.anyword(J,te)}:function(){}}d.registerHelper("hint","auto",{resolve:$}),d.registerHelper("hint","fromList",function(O,z){var W=O.getCursor(),B=O.getTokenAt(W),q,J=d.Pos(W.line,B.start),te=W;B.start<W.ch&&/\w/.test(B.string.charAt(W.ch-B.start-1))?q=B.string.substr(0,W.ch-B.start):(q="",J=W);for(var ve=[],Ee=0;Ee<z.words.length;Ee++){var Se=z.words[Ee];Se.slice(0,q.length)==q&&ve.push(Se)}if(ve.length)return{list:ve,from:J,to:te}}),d.commands.autocomplete=d.showHint;var Q={hint:d.hint.auto,completeSingle:!0,alignWithWord:!0,closeCharacters:/[\s()\[\]{};:>,]/,closeOnPick:!0,closeOnUnfocus:!0,updateOnCursorActivity:!0,completeOnSingleClick:!0,container:null,customKeys:null,extraKeys:null,paddingForScrollbar:!0,moveOnOverlap:!0};d.defineOption("hintOptions",null)})})()),rm.exports}qb();var sm={exports:{}},am;function $b(){return am||(am=1,(function(l,u){(function(d){d(ss())})(function(d){var f=/[\w$]+/,m=500;d.registerHelper("hint","anyword",function(v,k){for(var _=k&&k.word||f,w=k&&k.range||m,C=v.getCursor(),N=v.getLine(C.line),D=C.ch,P=D;P&&_.test(N.charAt(P-1));)--P;for(var Y=P!=D&&N.slice(P,D),U=k&&k.list||[],$={},Q=new RegExp(_.source,"g"),O=-1;O<=1;O+=2)for(var z=C.line,W=Math.min(Math.max(z+O*w,v.firstLine()),v.lastLine())+O;z!=W;z+=O)for(var B=v.getLine(z),q;q=Q.exec(B);)z==C.line&&q[0]===Y||(!Y||q[0].lastIndexOf(Y,0)==0)&&!Object.prototype.hasOwnProperty.call($,q[0])&&($[q[0]]=!0,U.push(q[0]));return{list:U,from:d.Pos(C.line,P),to:d.Pos(C.line,D)}})})})()),sm.exports}$b();function Kb(l){return l==="python"?"python":l==="csharp"?"text/x-csharp":l==="java"?"text/x-java":l==="jsx"?{name:"javascript",jsx:!0}:l==="javascript"?"javascript":l==="html"?"htmlmixed":l==="css"?"css":"text/plain"}function ng({value:l,onChange:u,language:d}){const f=ge.useRef(null),m=ge.useRef(null),v=ge.useRef(u);return v.current=u,ge.useEffect(()=>{const k=Wf.fromTextArea(f.current,{mode:Kb(d),lineNumbers:!0,lineWrapping:!1,indentUnit:4,tabSize:4,indentWithTabs:!1,smartIndent:!0,electricChars:!0,autoCloseBrackets:!0,matchBrackets:!0,showCursorWhenSelecting:!0,extraKeys:{Tab(w){if(w.somethingSelected())w.execCommand("indentMore");else{const C=w.getOption("indentUnit")-w.getCursor().ch%w.getOption("indentUnit");w.replaceSelection(" ".repeat(C),"end")}},"Shift-Tab":w=>w.execCommand("indentLess"),"Ctrl-Space":w=>w.showHint({hint:Wf.hint.anyword,completeSingle:!1})}});k.getInputField().setAttribute("aria-label","Code editor"),k.on("change",w=>{var C;return(C=v.current)==null?void 0:C.call(v,w.getValue())}),m.current=k;const _=typeof ResizeObserver<"u"?new ResizeObserver(()=>k.refresh()):null;return _==null||_.observe(k.getWrapperElement()),()=>{_==null||_.disconnect(),k.toTextArea(),m.current=null}},[d]),ge.useEffect(()=>{const k=m.current;if(k&&k.getValue()!==l){const _=k.getCursor();k.setValue(l??""),k.setCursor(_)}},[l]),c.jsx("div",{className:"code-editor-wrap",children:c.jsx("textarea",{ref:f,"aria-label":"Code editor",defaultValue:l,spellCheck:!1})})}const Sd=l=>String(l??"").replace(/\r\n/g,`
`).replace(/\n$/,"");function Gb(l){const u=Array.isArray(l)?l:[];return{passed:u.filter(d=>d.passed===!0).length,total:u.length}}function om(l,u){const d=String(l||"").split(/\r?\n/).find(m=>m.startsWith("PUBLIC_CHECK_RESULTS="));if(!d)throw new Error("Python returned no example-check results. See Console for errors.");const f=JSON.parse(d.slice(21));if(!Array.isArray(f)||f.length!==u.length)throw new Error("Python did not finish every published example.");return u.map((m,v)=>({call:m.call||"Example "+(v+1),expected:String(m.expected??""),received:String(f[v].actual??""),error:String(f[v].error||""),passed:f[v].ok===!0}))}function Yb(l,u){return u.map((d,f)=>{var m,v,k,_;return{call:"main("+JSON.stringify(d.args||[])+")",expected:Sd(d.expected),received:Sd((m=l[f])==null?void 0:m.stdout),error:String(((v=l[f])==null?void 0:v.diagnostics)||((k=l[f])==null?void 0:k.stderr)||""),passed:((_=l[f])==null?void 0:_.success)===!0&&Sd(l[f].stdout)===Sd(d.expected)}})}function Vb(l,u,d){return d(l,u.length).map(m=>({call:u[m.index].call,expected:m.expected,received:m.received,error:m.error,passed:m.passed}))}function rg(l){return(l||[]).map((u,d)=>({call:String(u.call||u.label||"Check "+(d+1)),expected:String(u.expected??"Requirement met"),received:String(u.received??(u.pass===!0||u.passed===!0?"Requirement met":"Not yet met")),error:String(u.error||""),passed:u.pass===!0||u.passed===!0}))}function Jb(l){var u;return((u=/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/m.exec(l))==null?void 0:u[1])||null}function hc(l,u){var d,f,m;return u==="python"?Jb(l):u==="javascript"?((d=/(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:d[1])||null:u==="csharp"?((f=/\b(?:public\s+)?static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:f[1])||null:u==="java"&&((m=/\bpublic\s+static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:m[1])||null}const Xb=hc;function oh(l,u,d=null){if(typeof l=="string")return JSON.stringify(l);if(l===null)return"null";if(typeof l=="boolean")return String(l);if(typeof l=="number")return Number.isFinite(l)?String(l):"0";if(Array.isArray(l)){const f=l.every(w=>Number.isInteger(w)),m=l.every(w=>typeof w=="string"),v=l.every(w=>typeof w=="boolean"),k=l.length===0&&d?d:f?"int":m?"string":v?"bool":"double";return"new "+(u==="java"?k==="string"?"String":k==="bool"?"boolean":k:k)+"[]{"+l.map(w=>oh(w,u)).join(",")+"}"}throw new Error("This example uses a data type unsupported by the browser checker.")}function lh(l,u,d){var k;const f=hc(d,u)||hc(l.starter||"",u);if(!f)throw new Error("The checker could not find a function declaration.");const m=l.challengeExamples||[],v=(((k=m[0])==null?void 0:k.input)||[]).map((_,w)=>{const C=m.map(N=>{var D;return(D=N.input)==null?void 0:D[w]}).find(N=>Array.isArray(N)&&N.length>0);return Array.isArray(C)?typeof C[0]=="boolean"?"bool":typeof C[0]=="string"?"string":Number.isInteger(C[0])?"int":"double":null});return m.map(_=>({..._,call:f+"("+(_.input||[]).map((w,C)=>oh(w,u,v[C])).join(", ")+")",expectedLiteral:oh(_.expected,u),expected:String(_.expected)}))}function Qb(l,u,d=!0){const f=hc(l,"python")||hc(u.starter||"","python");if(!f)throw new Error("Define the challenge function before running it.");const m=u.challengeExamples||[];return["import json as __json, io as __io, contextlib as __ctx","__source = "+JSON.stringify(l),"__cases = __json.loads("+JSON.stringify(JSON.stringify(d?m:m.slice(0,1)))+")","__results = []","for __case in __cases:","    try:",'        __env = {"__name__":"student"}','        with __ctx.redirect_stdout(__io.StringIO()): exec(compile(__source,"main.py","exec"),__env)',"        __actual = __env["+JSON.stringify(f)+'](*__case["input"])','        __ok = type(__actual) is type(__case["expected"]) and __actual == __case["expected"]','        __results.append({"ok":__ok,"actual":repr(__actual)[:300],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","error":type(__error).__name__+": "+str(__error)[:300]})','print("PUBLIC_CHECK_RESULTS="+__json.dumps(__results))'].join(`
`)}function Zb(l,u){const d=lh(u,"java",l);if(!d.length)throw new Error("No visible examples are available.");const f=d.map((m,v)=>`try{Object actual=Solution.${m.call}; Object expected=${m.expectedLiteral}; boolean ok=java.util.Objects.deepEquals(actual,expected); String received=java.util.Arrays.deepToString(new Object[]{actual}); received=received.substring(1,received.length()-1); System.out.println("PLAYGROUND_CASE:${v}:"+(ok?"1":"0")+":"+received);}catch(Throwable error){System.out.println("PLAYGROUND_CASE:${v}:0:ERROR "+error.getClass().getSimpleName()+" "+error.getMessage());}`);return l+`
class __PlaygroundPracticeChecks {public static void main(String[] args) {`+f.join(`
`)+"}}"}function e0(l,u){const d=String(l||"").split(/\r?\n/).filter(f=>f.startsWith("PLAYGROUND_CASE:"));if(d.length!==u.length)throw new Error("Java did not return all published examples.");return u.map((f,m)=>{const v=d[m],k=/^PLAYGROUND_CASE:(\d+):([01]):([\s\S]*)$/.exec(v);if(!k||Number(k[1])!==m)throw Error("Java returned invalid check data.");return{call:f.call,expected:f.expected,received:k[3],passed:k[2]==="1",error:k[3].startsWith("ERROR ")?k[3]:""}})}function ig({text:l="",checksText:u="",checkRows:d=null,points:f=null,language:m,activeTab:v,onTabChange:k,previewEnabled:_=!1,previewDoc:w="",previewRef:C}){const N=_?["Preview","Console","Checks"]:["Console","Checks"],D=Array.isArray(d),{passed:P,total:Y}=Gb(d),U=Number.isFinite(Number(f))&&f!==null&&Y?Number(f)*P/Y:null;return c.jsxs("section",{className:"console-pane","aria-label":"Workspace output",children:[c.jsxs("div",{className:"console-heading",children:[c.jsx("div",{className:"console-tabs",role:"tablist","aria-label":"Output views",children:N.map($=>c.jsxs("button",{type:"button",role:"tab","aria-selected":v===$,className:v===$?"active":"",onClick:()=>k($),children:[$==="Console"&&c.jsx(bv,{size:14}),$]},$))}),c.jsx("span",{children:"Practice · no submissions"})]}),["html","css","javascript","jsx"].includes(m)&&c.jsx("div",{className:"console-preview",hidden:!_||v!=="Preview",children:c.jsx("iframe",{ref:C,title:"Live student code preview",className:"live-preview-frame",sandbox:"allow-scripts allow-forms",srcDoc:w||"<p>Choose Run to preview your code.</p>"})}),v==="Checks"?c.jsx("div",{className:"practice-check-content",role:"tabpanel","aria-label":"Check feedback",children:D?c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"check-summary",children:["Checks ",c.jsxs("strong",{children:[P," of ",Y," passing"]})]}),c.jsx("p",{className:"check-next",children:P===Y?"All published practice checks passed.":"Revise your code, then check again."}),c.jsx("div",{className:"practice-check-cards",children:d.map(($,Q)=>c.jsxs("article",{className:"practice-check-card "+($.passed?"passed":"needs-revision"),children:[c.jsxs("header",{children:[c.jsx("code",{children:$.call||"Example "+(Q+1)}),c.jsx("span",{children:$.passed?"Pass":"Review"})]}),c.jsxs("dl",{children:[c.jsx("dt",{children:"Expected"}),c.jsx("dd",{children:c.jsx("pre",{children:$.expected??""})}),c.jsx("dt",{children:$.error?"Error":"Received"}),c.jsx("dd",{children:c.jsx("pre",{children:$.error||$.received||"None"})})]})]},Q))}),U!==null&&c.jsxs("p",{className:"check-practice-score",children:["Public-check score: ",Number(U.toFixed(2)),"/",f," practice points · ",P,"/",Y," examples passed."]}),c.jsx("p",{className:"check-disclaimer",children:"Public examples only. These results do not award grades, completion, or earned points."})]}):c.jsx("pre",{className:"practice-check-message",children:u})}):v==="Console"?c.jsx("pre",{role:"tabpanel","aria-label":"Console output",children:l}):null]})}const t0="PUBLIC_CHECK_RESULTS=";function lm(l,u){const d=Array.isArray(l==null?void 0:l.cases)?l.cases:[],f=JSON.stringify(String(u)),m=JSON.stringify(JSON.stringify(d));return["import ast as __ast","import io as __io","import json as __json","import contextlib as __ctx","import traceback as __trace","__student = "+f,"__cases = __json.loads("+m+")","__results = []","for __example in __cases:","    __out = __io.StringIO()","    try:",'        __env = {"__name__": "__main__"}',"        with __ctx.redirect_stdout(__out), __ctx.redirect_stderr(__out):",'            exec(compile(__student, "main.py", "exec"), __env)',(l==null?void 0:l.mode)==="function"?'            __actual = eval(compile(__ast.parse(__example["call"], mode="eval"), "example", "eval"), __env)':'            __actual = __out.getvalue().rstrip("\\n")',(l==null?void 0:l.mode)==="function"?'        __expected = __ast.literal_eval(__example["expected"])':'        __expected = __example["expected"].rstrip("\\n")',(l==null?void 0:l.mode)==="function"?"        __ok = type(__actual) is type(__expected) and __actual == __expected":"        __ok = __actual == __expected",'        __results.append({"ok":__ok,"actual":str(__actual)[:240],"expected":str(__expected)[:240],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","expected":str(__example.get("expected",""))[:240],"error":type(__error).__name__+": "+str(__error)[:200]})','print("'+t0+'"+__json.dumps(__results))'].join(`
`)+`
`}function um(l,u){const d=String(u).split("(",1)[0].trim();return["import ast as __ast, io as __io, json as __json, contextlib as __ctx",'__env={"__name__":"student"}',"__stream=__io.StringIO()","with __ctx.redirect_stdout(__stream):","    exec(compile("+JSON.stringify(String(l))+',"main.py","exec"),__env)',"    __name="+JSON.stringify(d),'    if __name not in __env and callable(__env.get("solution")): __env[__name]=__env["solution"]',"    __value=eval(compile(__ast.parse("+JSON.stringify(String(u))+',mode="eval"),"sample call","eval"),__env)','print("PLAYGROUND_PREVIEW="+__json.dumps({"call":'+JSON.stringify(String(u))+',"returned":repr(__value)[:5000],"printed":__stream.getvalue()[:10000]}))'].join(`
`)}const n0="modulepreload",r0=function(l){return"/playground/integration/"+l},cm={},sg=function(u,d,f){let m=Promise.resolve();if(d&&d.length>0){let k=function(C){return Promise.all(C.map(N=>Promise.resolve(N).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const _=document.querySelector("meta[property=csp-nonce]"),w=(_==null?void 0:_.nonce)||(_==null?void 0:_.getAttribute("nonce"));m=k(d.map(C=>{if(C=r0(C),C in cm)return;cm[C]=!0;const N=C.endsWith(".css"),D=N?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${C}"]${D}`))return;const P=document.createElement("link");if(P.rel=N?"stylesheet":n0,N||(P.as="script"),P.crossOrigin="",P.href=C,w&&P.setAttribute("nonce",w),document.head.appendChild(P),N)return new Promise((Y,U)=>{P.addEventListener("load",Y),P.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${C}`)))})}))}function v(k){const _=new Event("vite:preloadError",{cancelable:!0});if(_.payload=k,window.dispatchEvent(_),!_.defaultPrevented)throw k}return m.then(k=>{for(const _ of k||[])_.status==="rejected"&&v(_.reason);return u().catch(v)})},Rs="/playground/";async function i0(l,u=()=>{}){if(l==="python"){const{PythonRunner:d}=await sg(async()=>{const{PythonRunner:f}=await import("./pythonRunner-Camw9ZBH.js");return{PythonRunner:f}},[]);return{kind:"python",instance:new d({onStatus:u})}}if(l==="java"){const{JavaRunner:d}=await import(Rs+"java-runner.mjs");return{kind:"java",instance:new d(u)}}if(l==="csharp"){const[{CSharpRunner:d},f]=await Promise.all([import(Rs+"csharp-runner.mjs"),import(Rs+"csharp-protocol.mjs")]);return{kind:"csharp",instance:new d({onStatus:u}),protocol:f}}throw Error("No code compiler for "+l)}function s0(l){var u;return((u=/\b(?:public\s+)?(?:static\s+)?class\s+([A-Za-z_]\w*)/.exec(String(l||"")))==null?void 0:u[1])||""}const dm='<main class="event-card"><h1>Robotics meetup</h1><p>Thursday at 4 PM in the lab.</p><p>Attendees: <span id="count">0</span></p><button id="join">Join</button></main>',Pd=l=>JSON.stringify(String(l)).replace(/</g,"\\u003c");function a0(l){return l==="html"?`(()=>{
   const rows=[{label:'Heading',pass:!!document.querySelector('h1')?.textContent.trim()},
     {label:'Meeting details',pass:!!document.querySelector('p')?.textContent.trim()},
     {label:'Working link',pass:!!document.querySelector('a[href]')}];
   send('checks',{results:rows});
  })();`:l==="css"?`(()=>{
   const card=document.querySelector('.event-card'),s=card&&getComputedStyle(card);
   const rows=[{label:'Visible padding',pass:!!s&&parseFloat(s.paddingTop)>0},
     {label:'Maximum width',pass:!!s&&s.maxWidth!=='none'},
     {label:'Visible border',pass:!!s&&parseFloat(s.borderTopWidth)>0},
     {label:'Background color',pass:!!s&&s.backgroundColor!=='rgba(0, 0, 0, 0)'}];
   send('checks',{results:rows});
  })();`:`(()=>{
   const button=document.querySelector('#join'),count=document.querySelector('#count');
   if(!button||!count){send('checks',{results:[{label:'Join button and attendee count',pass:false}]});return;}
   const before=Number(count.textContent);
   button.click();
   setTimeout(()=>send('checks',{results:[{label:'Join increments the attendee count',pass:Number(count.textContent)===before+1}]}),150);
  })();`}function o0(l,u,d){var k;const f=(u.challengeExamples||[]).slice(0,d?void 0:1);if(!f.length)throw Error("No public challenge examples were published.");const m=(k=/\b(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:k[1];if(!m)throw Error("Define and export the challenge function.");const v=String(l).replace(/\bexport\s+(?=(?:async\s+)?function|const|let|class)/g,"");return`(()=>{
    const cases=${JSON.stringify(f)};
    const results=[];
    try{
      const fn=new Function(${Pd(v+"; return "+m+";")})();
      for(const row of cases){
        try{
          const got=fn(...row.input);
          const expected=row.expected;
          const pass=JSON.stringify(got)===JSON.stringify(expected);
          results.push({label:${Pd(m)}+'('+row.input.map(x=>JSON.stringify(x)).join(', ')+')',
            expected:JSON.stringify(expected),received:JSON.stringify(got),pass});
        }catch(e){results.push({label:${Pd(m)}+'(...)',expected:JSON.stringify(row.expected),
          received:'',error:e.name+': '+e.message,pass:false});}
      }
      if(${d?"true":"false"})send('checks',{results});
      else results.forEach(row=>send('log',{level:row.pass?'info':'warn',text:row.label+' → '+(row.error || row.received)+' (expected '+row.expected+')'}));
    }catch(e){send('error',{text:e.name+': '+e.message});}
  })();`}function l0(l){return"<script>"+l.replace(/<\/script/gi,"<\\/script")+"<\/script>"}async function Ih({code:l,language:u,lessonId:d,task:f={},token:m,check:v=!0}){if(!m)throw Error("A preview token is required.");if(f.webFiles){const{assembleWebFiles:$}=await sg(async()=>{const{assembleWebFiles:te}=await Promise.resolve().then(()=>p0);return{assembleWebFiles:te}},[]),Q=u==="jsx"?"App.jsx":"script.js";let O=null;u==="jsx"&&(typeof window.PlaygroundJSX!="function"&&await new Promise((te,ve)=>{const Ee=document.createElement("script");Ee.src=Rs+"vendor/learning/jsx.js",Ee.onload=te,Ee.onerror=()=>ve(Error("React JSX compiler could not load.")),document.head.append(Ee)}),O=window.PlaygroundJSX(f.webFiles["App.jsx"]||""));const{html:z,linkedStyle:W,linkedScript:B}=$(f.webFiles,{scriptName:Q,scriptOverride:O});if(f.projectId){const{buildProjectPreview:te}=await import(Rs+"project-preview.mjs");return te(z,{token:m,step:f.stepId,projectId:f.projectId,check:v})}const q='<script src="'+Rs+'vendor/learning/react.js"><\/script>',J=u==="jsx"?/<\/head\s*>/i.test(z)?z.replace(/<\/head\s*>/i,q+"</head>"):q+z:z;return Ih({code:J,language:"html",lessonId:d,task:{},token:m,check:v})}if(f.projectId){const{buildProjectPreview:$}=await import(Rs+"project-preview.mjs");return $(l,{token:m,step:f.stepId,projectId:f.projectId,check:v})}const{previewConsoleBridge:k}=await import(Rs+"console-drawer.mjs"),_=l0(k(m)),w=Pd;let C="",N="",D="";if(f.isChallenge&&u==="javascript")C="<main><h2>JavaScript challenge</h2><p>See the Checks and Console tabs for actual function results.</p></main>",N=o0(l,f,v);else if(u==="html")C=String(l);else if(u==="css")C="<style>"+String(l).replace(/<\/style/gi,"")+"</style>"+dm;else if(u==="javascript")C=dm,N=l;else if(u==="jsx")C='<div id="root"></div>',typeof window.PlaygroundJSX!="function"&&await new Promise(($,Q)=>{const O=document.createElement("script");O.src=Rs+"vendor/learning/jsx.js",O.onload=$,O.onerror=()=>Q(Error("React JSX compiler could not load.")),document.head.append(O)}),N=window.PlaygroundJSX(l),D='<script src="'+Rs+'vendor/learning/react.js"><\/script>';else throw Error("Preview is not supported for "+u);const P=f.isChallenge&&u==="javascript"?"":a0(d),Y=f.isChallenge&&u==="javascript"?"<script>try{"+N+';send("ready");}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>':"<script>try{(0,eval)("+w(N)+');setTimeout(()=>{send("ready");'+(v?P:"")+'},180)}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>',U='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action &apos;none&apos;"><style>body{font:16px/1.55 system-ui,sans-serif;padding:16px}button{padding:8px 15px}</style>'+_+D;if(u==="html"){const $=String(C).replace(/^\s*<!doctype[^>]*>/i,"");return"<!doctype html>"+(/<head(?:\s[^>]*)?>/i.test($)?$.replace(/<head(?:\s[^>]*)?>/i,O=>O+U):"<head>"+U+"</head>"+$)+Y}return"<!doctype html><html><head>"+U+"</head><body>"+C+Y+"</body></html>"}function ag({lessonId:l,task:u}){const d=u.storageKey||Rh.code(l),f=!!u.projectDraft,m=!!u.isChallenge,v=ge.useRef(null),k=ge.useRef(null),_=ge.useRef(null),w=ge.useRef(null),C=ge.useRef(null),[N,D]=ge.useState(!1),[P,Y]=ge.useState(u.starter||""),[U,$]=ge.useState(u.console||"Press Run to execute the code."),[Q,O]=ge.useState(""),[z,W]=ge.useState("Choose Check to run the published examples. Your scores are not recorded."),[B,q]=ge.useState(null),[J,te]=ge.useState(""),ve=["html","css","javascript","jsx"].includes(u.language),Ee=ve&&!m,[Se,ie]=ge.useState(Ee?"Preview":"Console"),[De,le]=Gn("designlab:editor-height",300);ge.useEffect(()=>{Y(Wd(d)??u.starter??""),$(u.console||"Run to see your program output."),W("Choose Check to run the published examples. Your scores are not recorded."),q(null),ie(ve&&!m?"Preview":"Console"),te(""),O("")},[d,u.language,u.starter,u.console,ve,m]),ge.useEffect(()=>()=>{var E;clearTimeout(C.current),w.current=null,(E=k.current)==null||E.instance.dispose(),k.current=null},[]),ge.useEffect(()=>{function E(H){var Ce;const M=w.current;if(!M||!_.current||H.source!==_.current.contentWindow||((Ce=H.data)==null?void 0:Ce.token)!==M.token)return;const ee=H.data;ee.kind==="log"&&$(Ae=>(Ae==="Run to see your program output."?"":Ae)+"["+(ee.level||"log")+"] "+ee.text+`
`),ee.kind==="clear"&&$(""),ee.kind==="error"&&(clearTimeout(C.current),$(Ae=>Ae+"Error: "+ee.text+`
`),M.check&&W("Fix the runtime error, then try Check again."),w.current=null,D(!1),ie("Console")),(ee.kind==="checks"||ee.kind==="project-checks")&&(clearTimeout(C.current),q(rg(ee.results||(ee.text?[{label:ee.text,pass:ee.pass}]:[]))),w.current=null,D(!1),ie("Checks")),ee.kind==="ready"&&!M.check&&(clearTimeout(C.current),w.current=null,D(!1))}return window.addEventListener("message",E),()=>window.removeEventListener("message",E)},[]);function be(E){if(!v.current)return;const H=v.current.getBoundingClientRect();le(Math.max(160,Math.min(H.height-120,E.clientY-H.top)))}async function A(){var E;if(!k.current||k.current.language!==u.language){(E=k.current)==null||E.instance.dispose();const H=await i0(u.language,M=>$(M));k.current={...H,language:u.language}}return k.current}async function Z(E){var ee,Ce,Ae,$e,Ie,Oe,qe,Re,et,Ge,Wt,Yt,Ut;const H=u.language;if(H==="java"&&u.environment==="ide")throw Error("This activity uses Java 26 file I/O and requires a full Java IDE. Browser execution is not supported for this exercise.");const M=await A();if(H==="python"){let Tt=P;if(m)if(u.publicPythonCases){if(!((ee=u.challengeExamples)!=null&&ee.length))throw Error("This challenge has no published Python examples.");Tt=E?lm({cases:u.challengeExamples,mode:"function"},P):um(P,u.challengeExamples[0].call)}else Tt=Qb(P,{...u,starter:u.starter},E);else if(E){if(!((Ce=u.cases)!=null&&Ce.length))throw Error("This lesson has no published examples.");Tt=lm(u,P)}else u.mode==="function"&&(($e=(Ae=u.cases)==null?void 0:Ae[0])!=null&&$e.call)&&(Tt=um(P,u.cases[0].call));const tt=await M.instance.run(Tt);if(E){const nt=m?u.publicPythonCases?u.challengeExamples:u.challengeExamples.map(ot=>({call:(Xb(P,"python")||"Function")+"("+ot.input.map(ct=>JSON.stringify(ct)).join(", ")+")",expected:JSON.stringify(ot.expected)})):u.cases;q(om(tt.output,nt)),$("Python completed the public checks. Review individual results in Checks.")}else if(m)if(u.publicPythonCases){const nt=String(tt.output||"").split(`
`).find(ct=>ct.startsWith("PLAYGROUND_PREVIEW="));if(!nt)throw Error("The Python example did not return a result. Review your code and retry.");const ot=JSON.parse(nt.slice(19));$(ot.call+`
Returned: `+ot.returned+(ot.printed?`
Printed: `+ot.printed:""))}else{const nt=om(tt.output,[{call:"First published example",expected:JSON.stringify(u.challengeExamples[0].expected)}]);$(nt[0].error||"First example returned "+nt[0].received+". Expected "+nt[0].expected+".")}else if(u.mode==="function"&&((Oe=(Ie=u.cases)==null?void 0:Ie[0])!=null&&Oe.call)){const nt=String(tt.output||"").split(`
`).find(ot=>ot.startsWith("PLAYGROUND_PREVIEW="));if(nt){const ot=JSON.parse(nt.slice(19));$(ot.call+`
Returned: `+ot.returned+(ot.printed?`
Printed: `+ot.printed:""))}else $(tt.output||"No return value was captured. See your code and retry.")}else $(tt.output||(tt.success?"Program finished with no printed output.":"The Python program stopped."))}if(H==="java"){if(u.environment==="ide")throw Error("This lesson uses Java 26 file input and must run in a full Java IDE. Browser execution is not supported.");if(m){const Tt=lh(u,"java",P),tt=E?Tt:Tt.slice(0,1),nt=await M.instance.run(Zb(P,{...u,challengeExamples:tt}),[]);if(!nt.success)throw Error([nt.stdout,nt.stderr,nt.diagnostics].filter(Boolean).join(`
`));const ot=e0(nt.stdout,tt);E?q(ot):$(ot.map(ct=>ct.call+`
Received: `+ct.received+`
Expected: `+ct.expected).join(`
`))}else{const Tt=E?u.cases||[]:[{args:u.runArgs||((Re=(qe=u.cases)==null?void 0:qe[0])==null?void 0:Re.args)||[]}];if(E&&!Tt.length)throw Error("No public Java examples are available for this exercise.");const tt=[];for(const nt of Tt){const ot=await M.instance.run(P,nt.args||[]);if(tt.push(ot),!ot.success)break}if(E){const nt=Yb(tt,Tt);if(tt.length!==Tt.length)throw Error("Java stopped before completing all published examples: "+(((et=tt.at(-1))==null?void 0:et.diagnostics)||((Ge=tt.at(-1))==null?void 0:Ge.stderr)||"Unknown error"));q(nt),$("Java completed the published checks. Review the Checks tab.")}else $([(Wt=tt[0])==null?void 0:Wt.stdout,(Yt=tt[0])==null?void 0:Yt.stderr,(Ut=tt[0])==null?void 0:Ut.diagnostics].filter(Boolean).join(`
`)||"Java ran without printed output.")}}if(H==="csharp"){const Tt=M.protocol,tt=m?lh(u,"csharp",P).map(we=>({...we,call:Array.isArray(we.expected)?we.call+".SequenceEqual("+we.expectedLiteral+")":we.call,arrayResult:Array.isArray(we.expected),expected:Array.isArray(we.expected)?"true":we.expectedLiteral})):u.cases||[],nt=m?"Solution":s0(P),ot=E||m&&tt.length>0;if(E&&!tt.length)throw Error("No public C# examples are available for this exercise.");if(ot&&!nt)throw Error("The C# checker could not find the public class name.");const ct=E?tt:tt.slice(0,1),Xe=ot?Tt.buildChecks(ct,nt):null,rt=Xe&&ct.some(we=>we.arrayResult)?`using System.Linq;
`+Xe:Xe,ue=await M.instance.run(P,rt);if(!ue.compiled||!ue.success)throw Error([ue.diagnostics,ue.stderr].filter(Boolean).join(`
`)||"C# could not execute.");if(ot){const we=Vb(ue.stdout,ct,Tt.parseChecks);E?q(we):$(we.map(fe=>fe.call+`
Received: `+fe.received+`
Expected: `+fe.expected).join(`
`))}else $(ue.stdout||"C# executed without printed output.")}}async function X(E){if(!N){D(!0),O(""),q(null),E?(W("Running published example checks…"),ie("Checks")):($("Preparing runner…"),ie(Ee?"Preview":"Console"));try{if(ve){const H=crypto.randomUUID();w.current={token:H,check:E};const M=await Ih({code:P,language:u.language,lessonId:l,task:u,token:H,check:E});te(M),$(""),clearTimeout(C.current),C.current=setTimeout(()=>{var ee;((ee=w.current)==null?void 0:ee.token)===H&&(w.current=null,D(!1),$("The preview did not finish within 7 seconds. Check for errors or an infinite loop."),W("Practice timed out. No result was recorded."),_.current&&(_.current.srcdoc="<p>Preview stopped after timeout.</p>"),ie("Console"))},7e3)}else await Z(E),D(!1)}catch(H){clearTimeout(C.current),w.current=null,D(!1);const M=String((H==null?void 0:H.message)||H);$(M),ie("Console"),E&&W("Check unavailable: "+M)}}}function T(E){if(!N){if(E==="Run"||E==="Check"){X(E==="Check");return}if(E==="Save"){ya(d,P),O("Draft saved in this browser only.");return}E==="Reset"&&(Y(u.starter||""),ya(d,u.starter||""),q(null),te(""),W("Choose Check to run published examples again."),$("Starter code restored. No points were recorded."),ie(Ee?"Preview":"Console"))}}return c.jsxs("div",{className:"code-pane",children:[c.jsxs("div",{className:"pane-header",children:[c.jsxs("strong",{children:[c.jsx(qd,{size:16})," Editor"]}),c.jsxs("div",{className:"right-meta",children:[u.language.toUpperCase()," ",c.jsx(gi,{children:"Live practice"})]})]}),c.jsxs("div",{className:"code-workspace",ref:v,style:{"--editor-height":De+"px"},children:[c.jsx(ng,{value:P,language:u.language,onChange:E=>{Y(E),(f||m)&&ya(d,E),O(""),q(null),W("Code changed. Choose Check to run fresh examples.")}}),c.jsx(vc,{axis:"rows",onDrag:be}),c.jsx(ig,{text:U,checksText:z,checkRows:B,points:u.points,language:u.language,lessonId:l,previewEnabled:Ee,previewDoc:J,previewRef:_,activeTab:Se,onTabChange:ie})]}),c.jsxs("div",{className:"editor-controls",children:[c.jsxs("div",{children:[["Run","Check","Reset"].map(E=>c.jsx("button",{type:"button",className:"btn",disabled:N,onClick:()=>T(E),children:E},E)),N&&c.jsx("button",{type:"button",className:"btn",onClick:()=>{var E,H,M;(M=(E=k.current)==null?void 0:(H=E.instance).stop)==null||M.call(H),w.current=null,clearTimeout(C.current),D(!1),$("Execution stopped.")},children:"Stop"})]}),c.jsxs("div",{children:[c.jsxs("button",{type:"button",className:"btn",disabled:N,onClick:()=>T("Save"),children:[c.jsx(Id,{size:15})," Save"]}),c.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submission and official grading are not connected in this preview",children:[c.jsx(xh,{size:15})," Submit (not enabled)"]})]})]}),c.jsx("div",{className:"editor-note",role:"status",children:Q||"Run executes code locally; Check tests public examples only. No grades, points or hand-ins are recorded."})]})}const Oh=Object.freeze(["index.html","styles.css","script.js"]),Dh=Object.freeze(["index.html","styles.css","App.jsx"]),og=l=>l==="jsx"?Dh:Oh,uh=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robotics meetup</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="event-card"><h1>Robotics meetup</h1><p>Thursday at 4 PM in the lab.</p><p>Attendees: <span id="count">0</span></p><button id="join">Join</button></main>
  <script src="script.js" defer><\/script>
</body>
</html>`,u0=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>React meetup</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="root"></div>
  <script src="App.jsx" defer><\/script>
</body>
</html>`;function lg(l){return l.endsWith(".html")?"html":l.endsWith(".css")?"css":l.endsWith(".jsx")?"jsx":"javascript"}function ch(l,u=""){const d=String(u).toLowerCase();return l==="jsx"||d==="react"?"App.jsx":l==="css"||/css|style|readable|responsive/.test(d)?"styles.css":l==="javascript"||/\bjs\b|javascript|script|function|array|object|dom|event|state|team|matchup|pick|scor|leaderboard|test|integrat|interact/.test(d)?"script.js":"index.html"}function c0(l,u="script.js"){if(!l.trim())return"";let d=l;if(!/<link\b[^>]*href\s*=\s*["']styles\.css["'][^>]*>/i.test(d)){const f=`  <link rel="stylesheet" href="styles.css">
`;d=/<\/head\s*>/i.test(d)?d.replace(/<\/head\s*>/i,f+"</head>"):f+d}if(!d.includes('src="'+u+'"')&&!d.includes("src='"+u+"'")){const f='  <script src="'+u+`" defer><\/script>
`;d=/<\/body\s*>/i.test(d)?d.replace(/<\/body\s*>/i,f+"</body>"):d+`
`+f}return d}function fc(l){let u=String(l??"");const d=[],f=[];return u=u.replace(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi,(m,v)=>(d.push(v.trim().replace(/^(?: {4}|\t)/gm,"")),"")),u=u.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,v,k)=>/\bsrc\s*=/.test(v)||/\btype\s*=\s*["'](?:application\/json|application\/ld\+json|importmap)["']/i.test(v)?m:(f.push(k.trim().replace(/^(?: {4}|\t)/gm,"")),"")),{"index.html":c0(u.replace(/\n{3,}/g,`

`).trim(),"script.js"),"styles.css":d.join(`

`),"script.js":f.join(`

`)}}function ug(l,u){const d=String(u??"");if(l==="jsx")return{"index.html":u0,"styles.css":"","App.jsx":d};if(l==="html")return fc(d);if(l==="css")return{"index.html":uh,"styles.css":d,"script.js":""};if(l==="javascript")return{"index.html":uh,"styles.css":"","script.js":d};throw Error("Not a web lesson: "+l)}const cg=l=>fc(l);function nl(l,u){if(![...Oh,...Dh].includes(u))throw Error("Unknown workspace file");return l+":file:"+u}function dg({base:l,starters:u,legacy:d,read:f,write:m}){const v=Object.keys(u),k=Object.fromEntries(v.map(N=>[N,f(nl(l,N))]));if(v.some(N=>k[N]!==null&&k[N]!==void 0))return Object.fromEntries(v.map(N=>[N,k[N]??u[N]??""]));const w=d!=null?u["App.jsx"]!==void 0?{...u,"App.jsx":d}:Object.prototype.hasOwnProperty.call(u,"index.html")&&(u["styles.css"]||u["script.js"])&&/<html|<style|<script/i.test(d)||u["index.html"]!==void 0&&/<html|<!doctype|<body/i.test(d)?fc(d):{...u,[u["index.html"]===uh?u["script.js"]?"script.js":"styles.css":"index.html"]:d}:u,C=Object.fromEntries(v.map(N=>[N,w[N]??u[N]??""]));return v.forEach(N=>m(nl(l,N),C[N])),C}function pm(l,u){return String(l??"").replace(new RegExp("</"+u,"gi"),"<\\/"+u)}function d0(l,{scriptName:u="script.js",scriptOverride:d=null}={}){let f=String((l==null?void 0:l["index.html"])??"");const m=String((l==null?void 0:l["styles.css"])??""),v=String(d===null?(l==null?void 0:l[u])??"":d);let k=!1,_=!1;if(f=f.replace(/<link\b[^>]*>/gi,w=>/\bhref\s*=\s*["'](?:\.\/)?styles\.css["']/i.test(w)&&/\brel\s*=\s*["']stylesheet["']/i.test(w)?(k=!0,'<style data-web-file="styles.css">'+pm(m,"style")+"</style>"):w),f=f.replace(/<script\b([^>]*)>\s*<\/script\s*>/gi,(w,C)=>{const N=/\bsrc\s*=\s*["']([^"']+)["']/i.exec(C);return N&&N[1].replace(/^\.\//,"")===u?(_=!0,""):w}),_){const w='<script data-web-file="'+u+'">'+pm(v,"script")+"<\/script>";f=/<\/body\s*>/i.test(f)?f.replace(/<\/body\s*>/i,w+`
</body>`):f+`
`+w}return{html:f,linkedStyle:k,linkedScript:_}}const p0=Object.freeze(Object.defineProperty({__proto__:null,REACT_FILE_NAMES:Dh,WEB_FILE_NAMES:Oh,assembleWebFiles:d0,fileLanguage:lg,fileNamesFor:og,initialFocus:ch,lessonStarterFiles:ug,loadWebDrafts:dg,projectStarterFiles:cg,splitEmbeddedWebSource:fc,webDraftKey:nl},Symbol.toStringTag,{value:"Module"}));function pg({lessonId:l,task:u}){const d=Rh.code(l),f=og(u.language),m=u.starterFiles||(u.projectDraft?cg(u.starter):ug(u.language,u.starter)),[v,k]=ge.useState(()=>dg({base:d,starters:m,legacy:Wd(d),read:Wd,write:ya})),[_,w]=ge.useState(()=>ch(u.language,u.focus)),[C,N]=ge.useState("Run to render all your linked files together."),[D,P]=ge.useState("Check runs the current published practice requirements."),[Y,U]=ge.useState(null),[$,Q]=ge.useState(""),[O,z]=ge.useState("Preview"),[W,B]=ge.useState(""),[q,J]=ge.useState(!1),[te,ve]=Gn("designlab:web-files-editor-height",310),Ee=ge.useRef(null),Se=ge.useRef(null),ie=ge.useRef(null),De=ge.useRef(null);ge.useEffect(()=>{const M=ch(u.language,u.focus);w(f.includes(M)?M:"index.html")},[u.stepId,u.focus,u.language]),ge.useEffect(()=>{const M=ee=>{var $e;const Ce=Se.current;if(!Ce||!Ee.current||ee.source!==Ee.current.contentWindow||(($e=ee.data)==null?void 0:$e.token)!==Ce.token)return;const Ae=ee.data;Ae.kind==="log"&&N(Ie=>Ie+(Ae.level==="error"?"Error: ":"")+Ae.text+`
`),Ae.kind==="clear"&&N(""),Ae.kind==="error"&&(clearTimeout(ie.current),Se.current=null,N(Ie=>Ie+"Error: "+Ae.text+`
`),P("Fix the error reported in Console before checking again."),z("Console"),J(!1)),(Ae.kind==="checks"||Ae.kind==="project-checks")&&(clearTimeout(ie.current),Se.current=null,U(rg(Ae.results||(Ae.text?[{label:Ae.text,pass:Ae.pass}]:[]))),z("Checks"),J(!1)),Ae.kind==="ready"&&!Ce.check&&(clearTimeout(ie.current),Se.current=null,J(!1))};return window.addEventListener("message",M),()=>{clearTimeout(ie.current),Se.current=null,window.removeEventListener("message",M)}},[]);function le(M){k(ee=>({...ee,[_]:M})),ya(nl(d,_),M),B(""),U(null),P("Code changed. Check again to update the results.")}function be(){f.forEach(M=>ya(nl(d,M),v[M]??"")),B("All three files saved in this browser only.")}function A(){window.confirm("Restore all three starter files? Your current saved changes will be replaced.")&&(k({...m}),f.forEach(M=>ya(nl(d,M),m[M]??"")),U(null),Q(""),N("Starter files restored."),P("Run Check to evaluate the restored files."),z("Preview"),B("Starter files restored for this lesson or project."))}function Z(){const M=v[_]||"",ee=document.createElement("a"),Ce=URL.createObjectURL(new Blob([M],{type:"text/plain;charset=utf-8"}));ee.href=Ce,ee.download=_,document.body.append(ee),ee.click(),ee.remove(),setTimeout(()=>URL.revokeObjectURL(Ce),2e3)}function X(){clearTimeout(ie.current),Se.current=null,J(!1),Q("<p>Preview stopped.</p>"),N("Preview stopped. Check your script for an endless loop."),z("Console")}async function T(M){var ee;if(!q){J(!0),U(null),B(""),N(""),P(M?"Checking the published requirements…":"Run Check to review the published requirements."),z(M?"Checks":"Preview");try{E();const Ce=crypto.randomUUID();Se.current={token:Ce,check:M};const Ae=await Ih({language:u.language,code:v[_]||"",lessonId:u.lessonFocus||l,task:{...u,webFiles:v},token:Ce,check:M});if(((ee=Se.current)==null?void 0:ee.token)!==Ce)return;Q(Ae),clearTimeout(ie.current),ie.current=setTimeout(()=>{var $e;(($e=Se.current)==null?void 0:$e.token)===Ce&&(X(),P("The preview timed out. No result was recorded."))},7e3)}catch(Ce){clearTimeout(ie.current),Se.current=null,J(!1),N(String((Ce==null?void 0:Ce.message)||Ce)),P("Checks unavailable: "+String((Ce==null?void 0:Ce.message)||Ce)),z("Console")}}}function E(){f.forEach(M=>ya(nl(d,M),v[M]||""))}function H(M){if(!De.current)return;const ee=De.current.getBoundingClientRect();ve(Math.max(160,Math.min(ee.height-120,M.clientY-ee.top)))}return c.jsxs("div",{className:"code-pane web-files-pane",children:[c.jsxs("div",{className:"pane-header",children:[c.jsxs("strong",{children:[c.jsx(qd,{size:16})," Project files"]}),c.jsxs("span",{className:"web-file-badge",children:["HTML + CSS + ",u.language==="jsx"?"React":"JavaScript"]})]}),c.jsx("div",{className:"web-file-tabs",role:"tablist","aria-label":"Source files",children:f.map(M=>c.jsx("button",{type:"button",role:"tab","aria-selected":M===_,className:M===_?"active":"",onClick:()=>w(M),children:M},M))}),c.jsxs("div",{className:"code-workspace",ref:De,style:{"--editor-height":te+"px"},children:[c.jsx(ng,{value:v[_]??"",language:lg(_),onChange:le},_),c.jsx(vc,{axis:"rows",onDrag:H}),c.jsx(ig,{text:C,checksText:D,checkRows:Y,points:null,language:"html",previewEnabled:!0,previewDoc:$,previewRef:Ee,activeTab:O,onTabChange:z})]}),c.jsxs("div",{className:"editor-controls",children:[c.jsxs("div",{children:[c.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>T(!1),children:"Run"}),c.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>T(!0),children:"Check"}),c.jsx("button",{type:"button",className:"btn",disabled:q,onClick:A,children:"Reset"}),q&&c.jsx("button",{type:"button",className:"btn",onClick:X,children:"Stop"})]}),c.jsxs("div",{children:[c.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:Z,children:[c.jsx(sv,{size:15})," Download file"]}),c.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:be,children:[c.jsx(Id,{size:15})," Save"]}),c.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submissions and grading are not connected",children:[c.jsx(xh,{size:15})," Submit (not enabled)"]})]})]}),c.jsx("div",{className:"editor-note",role:"status",children:W||"Edit one file at a time. The HTML link to styles.css and script tag for script.js (or App.jsx) connect the files. Drafts save locally; practice checks award no points."})]})}function h0({lessonId:l,onAnswerChecked:u}){const d=kh[l],[f,m]=ge.useState(null),[v,k]=ge.useState(!1);function _(){k(!0),u==null||u({selected:f,correct:f===d.correct})}function w(){m(null),k(!1),u==null||u(null)}return c.jsxs("section",{className:"tsi-practice","aria-label":"Math question",children:[c.jsxs("div",{className:"tsi-practice-heading",children:[c.jsx(Em,{size:20}),c.jsxs("div",{children:[c.jsx("h2",{children:"Try this question"}),c.jsx("p",{children:"Choose an answer, then review the explanation on the right."})]})]}),c.jsxs("div",{className:"tsi-question-card",children:[c.jsx("div",{className:"eyebrow",children:"Question"}),c.jsx("h3",{children:d.prompt}),c.jsx("div",{className:"tsi-answers",role:"radiogroup","aria-label":"Choose the correct answer",children:d.options.map((C,N)=>c.jsxs("label",{className:`tsi-choice ${f===N?"selected":""} ${v&&N===d.correct?"correct":""}`,children:[c.jsx("input",{type:"radio",name:`tsi-${l}`,checked:f===N,disabled:v,onChange:()=>m(N)}),c.jsx("span",{className:"tsi-letter",children:String.fromCharCode(65+N)}),c.jsx("span",{children:C})]},C))}),v&&c.jsx("p",{className:"tsi-answer-status",role:"status",children:f===d.correct?"Correct! Read why on the right.":"Not quite. Review the explanation on the right."}),c.jsxs("div",{className:"tsi-buttons",children:[c.jsx("button",{className:"btn primary",disabled:f===null||v,onClick:_,children:"Check answer"}),c.jsxs("button",{className:"btn",onClick:w,children:[c.jsx(vh,{size:15})," Try again"]})]})]})]})}function f0(l){const u=String(l||""),d=u.indexOf("## Learn"),f=u.indexOf("## Practice"),m=u.indexOf("## Reflect");if(d<0||f<d)return{learn:"",reflect:"",questions:[]};const v=u.slice(d,f).trim(),k=u.slice(f,m>f?m:void 0),_=m>f?u.slice(m).trim():"",w=[...k.matchAll(/###\s+(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n###\s+\d+\.|$)/g)].map(C=>({number:Number(C[1]),prompt:C[2].trim(),options:[...C[3].matchAll(/-\s+\*\*([A-D])\.\*\*\s+([^\n]+)/g)].map(N=>({letter:N[1],text:N[2].trim()}))}));return{learn:v,reflect:_,questions:w}}function m0({task:l}){var N;const u=ge.useMemo(()=>f0(l.markdownSource),[l.markdownSource]),d=((N=l.tsiKey)==null?void 0:N.items)||[],[f,m]=ge.useState({}),[v,k]=ge.useState(!1),_=u.questions.filter(D=>{var P;return f[D.number]===((P=d.find(Y=>Y.question===D.number))==null?void 0:P.correct)}).length,w=u.questions.length===4&&u.questions.every(D=>D.options.length===4),C=w&&d.length===4&&Object.keys(f).length===4;return w?c.jsxs("div",{className:"tsi-strand-workspace",children:[c.jsxs("section",{className:"surface-card tsi-strand-questions","aria-label":"TSI math questions",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsx("span",{className:"eyebrow",children:"Practice"}),c.jsx("h2",{children:"Questions"}),c.jsx("p",{children:"Solve each problem, then check your answers against the explanations on the right."})]}),c.jsxs("form",{onSubmit:D=>{D.preventDefault(),C&&k(!0)},children:[u.questions.map(D=>{var Y;const P=(Y=d.find(U=>U.question===D.number))==null?void 0:Y.correct;return c.jsxs("fieldset",{className:"tsi-strand-question",disabled:v,children:[c.jsxs("legend",{children:[c.jsx("span",{className:"tsi-strand-question-number",children:D.number})," ",D.prompt]}),c.jsx("div",{className:"tsi-strand-options",children:D.options.map(U=>c.jsxs("label",{className:["tsi-strand-option",f[D.number]===U.letter?"selected":"",v&&P===U.letter?"correct":""].filter(Boolean).join(" "),children:[c.jsx("input",{type:"radio",name:l.id+"-q"+D.number,value:U.letter,checked:f[D.number]===U.letter,onChange:()=>{m($=>({...$,[D.number]:U.letter})),k(!1)}}),c.jsx("span",{className:"tsi-strand-letter",children:U.letter}),c.jsx("span",{children:U.text})]},U.letter))}),v&&c.jsx("p",{className:"tsi-strand-question-status",role:"status",children:f[D.number]===P?"Correct":"Review question "+D.number+" on the right"})]},D.number)}),c.jsxs("div",{className:"tsi-strand-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",disabled:!C||v,children:"Check answers"}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{m({}),k(!1)},children:[c.jsx(vh,{size:15})," Try again"]})]}),c.jsx("p",{className:"tsi-strand-progress",role:"status",children:v?_+" of 4 correct · instructional practice only":Object.keys(f).length+" of 4 answered"})]})]}),c.jsxs("section",{className:"surface-card tsi-strand-explanations","aria-label":"Math explanations",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsx("span",{className:"eyebrow",children:"Learn"}),c.jsxs("h2",{children:[c.jsx(mo,{size:20,"aria-hidden":"true"})," Worked explanations"]})]}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:sl(u.learn)}}),c.jsxs("div",{className:"tsi-strand-review","aria-live":"polite",children:[c.jsx("h3",{children:v?c.jsxs(c.Fragment,{children:[c.jsx(pc,{size:18})," Answer explanations"]}):"Review your answers"}),v?u.questions.map(D=>{const P=d.find(Y=>Y.question===D.number);return c.jsxs("article",{className:"tsi-strand-answer",children:[c.jsxs("h4",{children:["Question ",D.number," · ",f[D.number]===(P==null?void 0:P.correct)?"Correct":"Needs review"]}),c.jsxs("p",{children:["Your choice: ",f[D.number]," · Correct: ",P==null?void 0:P.correct]}),c.jsx("p",{children:(P==null?void 0:P.explanation)||"A worked explanation is not yet available."})]},D.number)}):c.jsxs("p",{children:["Complete all four questions and choose ",c.jsx("strong",{children:"Check answers"})," to see the explanations for each."]})]}),u.reflect&&c.jsx("div",{className:"tsi-strand-reflect markdown-preview",dangerouslySetInnerHTML:{__html:sl(u.reflect)}})]}),c.jsx("p",{className:"tsi-strand-disclaimer",children:"Draft TSI instructional practice · 30 minutes · Not an official TSIA2 assessment. Answers in this React preview are not submitted or graded."})]}):c.jsxs("section",{className:"surface-card tsi-strand-error",role:"alert",children:[c.jsx("h2",{children:"Practice questions unavailable"}),c.jsx("p",{children:"This draft lesson's multiple-choice questions could not be loaded. No sample questions were substituted."})]})}const Ld=[["quantitative","Quantitative Reasoning"],["algebraic","Algebraic Reasoning"],["geometry","Geometric and Spatial Reasoning"],["statistics","Probabilistic and Statistical Reasoning"]];function g0(l){const u=l.answer,d=Number.isInteger(u)?Math.max(1,Math.round(Math.abs(u)*.15)):Math.max(.125,Math.round(Math.abs(u)*.2*1e3)/1e3),f=[u+d,u-d,u+2*d].map(m=>Number(m.toFixed(4)));return f.splice(l.correct_index??0,0,u),f}function y0(l,u){return Object.fromEntries(Ld.map(([d])=>{const f=l.filter(v=>v.strand===d),m=f.filter(v=>u[v.id]!=="skip"&&Number(u[v.id])===v.answer).length;return[d,{correct:m,total:f.length,level:m===f.length?"Advanced":m>=Math.ceil(f.length*.6)?"Proficient":"Basic"}]}))}function v0({items:l=[],profiles:u=[]}){var Q,O,z;const[d,f]=ge.useState({}),[m,v]=ge.useState(""),[k,_]=ge.useState(""),[w,C]=Gn("designlab:tsi-math-placement",{}),[N,D]=ge.useState(null),P=ge.useMemo(()=>Ld.map(([W,B])=>({id:W,title:B,items:l.filter(q=>q.strand===W)})),[l]),Y=N||((Q=w.diagnostic)==null?void 0:Q.latest)&&w.diagnostic.latest.placement;function U(W){W.preventDefault();const B=u.find(q=>q.code===m.trim().toUpperCase());if(!B){_("Enter a valid MATH01–MATH81 study code.");return}C(q=>({...q,code:B.code,levels:B.levels})),_("Study code applied in this browser. It does not enroll you in a class.")}function $(W){if(W.preventDefault(),l.some(te=>d[te.id]===void 0)){_("Answer or select Not sure for every question.");return}const B=y0(l,d),q=Object.fromEntries(Object.entries(B).map(([te,ve])=>[te,ve.level])),J={at:new Date().toISOString(),placement:B,levels:q,answers:d};C(te=>{var ve;return{...te,levels:q,diagnostic:{first:((ve=te.diagnostic)==null?void 0:ve.first)||J,latest:J}}}),D(B),_("Your recommended starting levels are ready. Results are stored in this browser only.")}return c.jsxs("div",{className:"published-reading surface-card tsi-diagnostic",children:[c.jsx("h2",{children:"Find your starting point"}),c.jsx("p",{children:"This is the existing 24-question, four-strand practice diagnostic. It suggests what to study; it does not predict an official TSIA2 score or assign an enrolled class."}),c.jsxs("form",{onSubmit:U,className:"tsi-code-entry",children:[c.jsx("label",{htmlFor:"math-locator-code",children:"Pearson study code (MATH01–MATH81)"}),c.jsx("input",{id:"math-locator-code",type:"text",placeholder:"MATH01",maxLength:6,value:m,onChange:W=>v(W.target.value)}),c.jsx("button",{className:"btn",type:"submit",children:"Apply code"})]}),!!w.code&&c.jsxs("p",{role:"status",children:["Current code: ",c.jsx("strong",{children:w.code}),"."," ","Recommended levels: ",Ld.map(([W,B])=>{var q;return B+": "+((q=w.levels)==null?void 0:q[W])}).join(" · ")]}),c.jsxs("form",{onSubmit:$,children:[c.jsx("h3",{children:"Take the diagnostic"}),c.jsxs("p",{children:["Choose one answer or Not sure for all ",l.length," questions. This open practice records your first and latest attempts in this browser, not the live gradebook."]}),P.map((W,B)=>c.jsxs("section",{className:"tsi-diagnostic-strand surface-card",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsxs("span",{className:"eyebrow",children:["Strand ",B+1," of ",P.length]}),c.jsx("h3",{children:W.title}),c.jsxs("p",{children:[W.items.length," questions · Choose an answer or Not sure for each question."]})]}),W.items.map((q,J)=>c.jsxs("fieldset",{className:"tsi-strand-question",children:[c.jsxs("legend",{children:[c.jsx("span",{className:"tsi-strand-question-number",children:J+1})," ",q.prompt]}),c.jsxs("div",{className:"tsi-strand-options",children:[g0(q).map((te,ve)=>c.jsxs("label",{className:"tsi-strand-option "+(d[q.id]===String(te)?"selected":""),children:[c.jsx("input",{type:"radio",name:q.id,value:te,checked:d[q.id]===String(te),onChange:()=>f(Ee=>({...Ee,[q.id]:String(te)}))}),c.jsx("span",{className:"tsi-strand-letter",children:String.fromCharCode(65+ve)}),c.jsx("span",{children:te})]},ve)),c.jsxs("label",{className:"tsi-strand-option tsi-diagnostic-unsure "+(d[q.id]==="skip"?"selected":""),children:[c.jsx("input",{type:"radio",name:q.id,value:"skip",checked:d[q.id]==="skip",onChange:()=>f(te=>({...te,[q.id]:"skip"}))}),c.jsx("span",{className:"tsi-strand-letter",children:"?"}),c.jsx("span",{children:"Not sure"})]})]})]},q.id))]},W.id)),c.jsx("button",{type:"submit",className:"btn primary",children:"Get my recommended levels"})]}),!!k&&c.jsx("p",{role:"status",children:k}),Y&&c.jsxs("section",{className:"tsi-diagnostic-results","aria-label":"Diagnostic results",children:[c.jsx("h3",{children:"Recommended starting levels"}),Ld.map(([W,B])=>c.jsxs("p",{children:[c.jsxs("strong",{children:[B,": ",Y[W].level]})," (",Y[W].correct," of ",Y[W].total," correct)"]},W)),c.jsx("p",{children:"This diagnostic is instructional, not a verified measure of college readiness. All published lessons remain available regardless of recommendation."}),!!((O=w.diagnostic)!=null&&O.first)&&!!((z=w.diagnostic)!=null&&z.latest)&&c.jsxs("p",{children:["First attempt: ",new Date(w.diagnostic.first.at).toLocaleDateString()," · Latest: ",new Date(w.diagnostic.latest.at).toLocaleDateString()]})]})]})}function x0({lessonId:l,course:u,unit:d,unitNumber:f,isCompleted:m=!1,assignment:v=null,grade:k=null,onToggleCompleted:_,readOnlyMode:w=!1}){var O;const C=ho(u,l),N=ge.useRef(null),[D,P]=ge.useState(null),[Y,U]=Gn("designlab:left-width",420);function $(z){if(!N.current)return;const W=N.current.getBoundingClientRect();U(Math.max(260,Math.min(W.width-340,z.clientX-W.left)))}const Q=u.id==="tsi-math";return Q&&l==="tsi-20d-d01"&&((O=u.diagnosticItems)!=null&&O.length)?c.jsxs("div",{className:"lesson-screen",children:[c.jsxs("header",{className:"lesson-header",children:[c.jsx("div",{className:"eyebrow",children:"Day 1 · TSI Math Advisory"}),c.jsx("h1",{children:C.title}),c.jsx("p",{children:"Diagnostic placement · 30-minute advisory plan"})]}),c.jsx(v0,{items:u.diagnosticItems,profiles:u.locatorProfiles})]}):C!=null&&C.ready?Q&&C.tsiStrandDraft?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(Xu,{task:C,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:v,grade:k,onToggleCompleted:_,readOnlyMode:w}),c.jsx(m0,{task:C})]}):C.language==="text"&&!Q?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(Xu,{task:C,unit:d,unitNumber:f,isTsi:!1,isCompleted:m,assignment:v,grade:k,onToggleCompleted:_,readOnlyMode:w}),c.jsxs("section",{className:"surface-card published-reading",children:[c.jsx("p",{className:"muted",children:"Published written-practice material. Answer checking and verified scores remain on the current Playground."}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:sl(C.markdownSource)}})]})]}):Q&&!kh[l]?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(Xu,{task:C,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:v,grade:k,onToggleCompleted:_,readOnlyMode:w}),c.jsxs("section",{className:"surface-card published-reading",children:[c.jsx("p",{className:"muted",children:"Published draft lesson · practice shown for learning, not an official TSIA2 score predictor."}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:sl(C.markdownSource)}})]})]}):c.jsxs("div",{className:"lesson-screen",children:[c.jsx(Xu,{task:C,unit:d,unitNumber:f,isTsi:Q,isCompleted:m,assignment:v,grade:k,onToggleCompleted:_,readOnlyMode:w}),c.jsxs("div",{className:`workspace-grid ${Q?"tsi-workspace":""}`,ref:N,style:{"--left-pane":`${Y}px`},children:[Q?c.jsx(h0,{lessonId:l,onAnswerChecked:P}):c.jsx(zf,{lessonId:l,task:C}),c.jsx(vc,{axis:"columns",onDrag:$}),Q?c.jsx(zf,{lessonId:l,task:C,isTsi:!0,tsiAnswer:D}):u.id==="mobile-app-dev"&&["html","css","javascript","jsx"].includes(C.language)?c.jsx(pg,{lessonId:l,task:{...C,lessonFocus:l}},l):c.jsx(ag,{lessonId:l,task:C})]})]}):c.jsxs("div",{className:"lesson-screen",children:[c.jsx(Xu,{task:C,unit:d,unitNumber:f,isTsi:Q,isCompleted:m,assignment:v,grade:k,onToggleCompleted:_,readOnlyMode:w}),c.jsxs("section",{className:"lesson-content-pending surface-card",children:[c.jsx("h2",{children:"Lesson coming soon"}),c.jsx("p",{children:"This scheduled lesson has not been authored yet. No practice or scores are available."})]})]})}function b0({course:l,project:u,stepId:d,openProject:f}){const m=u.steps||[],v=Math.max(0,m.findIndex(Y=>Y.id===d)),k=m[v],_=ge.useRef(null),[w,C]=Gn("designlab:project-left-width",430),N="project:"+l.id+":"+u.id,D={id:N,title:u.title,language:u.language||"html",starter:u.starter||"",starterFiles:u.starterFiles||null,challenge:u.summary||"",console:"Run to see your actual page. Check tests the published step requirements in a sandboxed browser preview.",projectDraft:!0,isPublished:!1,projectId:u.id,stepId:k.id,focus:k.focus};function P(Y){if(!_.current)return;const U=_.current.getBoundingClientRect();C(Math.max(260,Math.min(U.width-340,Y.clientX-U.left)))}return c.jsxs("div",{className:"lesson-screen project-workspace",children:[c.jsxs("header",{className:"lesson-header",children:[c.jsxs("div",{className:"eyebrow",children:["Published guided project · ",m.length," steps"]}),c.jsx("h1",{children:u.title}),c.jsx("p",{children:u.summary}),c.jsx("p",{className:"muted",children:"Run renders your actual project and Check tests the current step. Drafts save in this browser; Submit and verified grading remain disabled."})]}),c.jsx("nav",{className:"project-step-list","aria-label":"Project steps",children:m.map((Y,U)=>c.jsxs("button",{type:"button","aria-current":U===v?"step":void 0,className:U===v?"btn primary":"btn",onClick:()=>f(l.id,u.id,Y.id),children:[U+1,". ",Y.title]},Y.id))}),c.jsxs("div",{className:"workspace-grid",ref:_,style:{"--left-pane":w+"px"},children:[c.jsxs("section",{className:"instructions-pane project-reading",children:[c.jsx("div",{className:"pane-header",children:c.jsxs("strong",{children:["Step ",v+1,": ",k.title]})}),c.jsxs("p",{className:"web-files-reading-note",children:["This published walkthrough was originally written for one HTML file. When it says to add a <style> or <script> block, put that code in",c.jsx("code",{children:"styles.css"})," or ",c.jsx("code",{children:"script.js"})," instead. Keep the file links in",c.jsx("code",{children:"index.html"}),"; Run connects them automatically."]}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:sl(k.markdownSource)}})]}),c.jsx(vc,{axis:"columns",onDrag:P}),c.jsx(pg,{lessonId:N,task:D})]}),c.jsxs("nav",{className:"lesson-next-bar","aria-label":"Project step navigation",children:[v>0&&c.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>f(l.id,u.id,m[v-1].id),children:[c.jsx(Ud,{size:16})," ",c.jsxs("span",{children:["Prev: ",m[v-1].title]})]}),v<m.length-1&&c.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>f(l.id,u.id,m[v+1].id),children:[c.jsxs("span",{children:["Next: ",m[v+1].title]})," ",c.jsx(ti,{size:16})]})]})]})}function w0({courseId:l,lessonId:u,projectId:d,projectStepId:f,availableCourses:m=rs,openCourse:v,openProject:k,openChallenges:_,completedLessons:w=[],assignments:C=[],grades:N=[],onToggleLessonComplete:D,courseColors:P={},onSetCourseColor:Y,onResetCourseColor:U,readOnlyMode:$=!1}){const Q=m.find(J=>J.id===l)||m[0];if(Q.id==="test-prep")return c.jsx(Av,{lessonId:u,openCourse:v,completedLessons:w,onToggleLessonComplete:D});const O=(Q.projects||[]).find(J=>J.id===d),z=uc(Q),W=Q.units.findIndex(J=>is(J).includes(u)),B=Q.units[W],q=z.indexOf(u);return c.jsx("div",{className:"course-layout integrated-course","data-course":Q.id,children:c.jsxs("div",{className:"course-main",children:[c.jsxs("div",{className:"course-breadcrumb",children:[c.jsx("button",{onClick:()=>v(null),children:"All playgrounds"}),c.jsx(ti,{size:14}),u||O?c.jsxs(c.Fragment,{children:[c.jsx("button",{onClick:()=>v(Q.id),children:Q.label}),c.jsx(ti,{size:14}),c.jsx("span",{className:"breadcrumb-unit-name",title:B?Is(B):"",children:B?Is(B):(O==null?void 0:O.title)||""})]}):c.jsx("span",{children:Q.label})]}),O?c.jsx(b0,{course:Q,project:O,stepId:f,openProject:k},O.id):u?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"lesson-mobile-navigation",children:[c.jsx("label",{htmlFor:"lesson-select",children:"Lesson"}),c.jsx("select",{id:"lesson-select",value:u,onChange:J=>v(Q.id,J.target.value),children:Q.units.map((J,te)=>c.jsx("optgroup",{label:`Unit ${te+1} · ${Is(J)}`,children:is(J).map(ve=>c.jsx("option",{value:ve,children:fo(Q,ve)},ve))},J.id))})]}),c.jsx(x0,{lessonId:u,course:Q,unit:B,unitNumber:W+1,isCompleted:w.includes(u),assignment:C.find(J=>J.id==="lesson:"+u),grade:N.find(J=>J.id==="lesson:"+u),onToggleCompleted:()=>D==null?void 0:D(u),readOnlyMode:$},u),c.jsxs("nav",{className:"lesson-next-bar","aria-label":"Lesson sequence",children:[q>0&&c.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>v(Q.id,z[q-1]),children:[c.jsx(Ud,{size:16,"aria-hidden":"true"}),c.jsxs("span",{children:["Prev: ",fo(Q,z[q-1])]})]}),q>=0&&q<z.length-1&&c.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>v(Q.id,z[q+1]),children:[c.jsxs("span",{children:["Next: ",fo(Q,z[q+1])]}),c.jsx(ti,{size:16,"aria-hidden":"true"})]})]})]}):c.jsx(Pv,{course:Q,openCourse:v,openProject:k,openChallenges:_,completedLessons:w,assignments:C,grades:N,courseColors:P,onSetCourseColor:Y,onResetCourseColor:U,readOnlyMode:$})]})})}const rl=[{id:"p1",period:"1",name:"Period 1",course:"computer-science-1"},{id:"p3",period:"3",name:"Period 3",course:"computer-science-1"},{id:"p5",period:"5",name:"Period 5",course:"mobile-app-dev"},{id:"p6",period:"6",name:"Period 6",course:"game-programming"},{id:"p7",period:"7",name:"Period 7",course:"mobile-app-dev"},{id:"p8",period:"8",name:"Period 8",course:"computer-science-1"}],k0=l=>rl.find(u=>u.id===l),hg=l=>{var u;return(u=k0(l))==null?void 0:u.period},S0=[...new Set(rl.map(l=>l.period))].sort((l,u)=>Number(l)-Number(u)),_0=[{key:"2026-11-02",label:"Nov 2 – Nov 8, 2026"},{key:"2026-10-26",label:"Oct 26 – Nov 1, 2026"}],al=l=>{var u,d,f;return((u=l.teacherName)==null?void 0:u.trim())||((d=l.sheetName)==null?void 0:d.trim())||((f=l.studentName)==null?void 0:f.trim())||l.github},hm=l=>(l.teacherName||l.sheetName||l.studentName||"").trim().split(/\s+/),fg=(l,u,d)=>{const f=m=>d==="github"?m.github.toLowerCase():d==="first"?(hm(m)[0]||m.github).toLowerCase():(hm(m).at(-1)||m.github).toLowerCase();return f(l).localeCompare(f(u),void 0,{numeric:!0})||l.github.localeCompare(u.github)},C0=[["last","Last name"],["first","First name"],["github","GitHub username"]];function T0({sectionId:l,onSectionChange:u,setupOpen:d,onToggleSetup:f,sections:m=rl,readOnlyMode:v=!1}){return c.jsxs("div",{className:"teacher-toolbar",children:[c.jsxs("label",{children:["Class section",c.jsx("select",{value:l,onChange:k=>u(k.target.value),children:m.map(k=>c.jsxs("option",{value:k.id,children:[k.name," · ",km(k.course)]},k.id))})]}),!v&&c.jsxs("button",{type:"button",className:"btn section-setup-toggle","aria-expanded":d,"aria-controls":"teacher-section-setup",onClick:f,children:[d?c.jsx(Kd,{size:16}):c.jsx(bh,{size:16}),d?"Close section setup":"Section setup"]})]})}const j0=[["overview","Class Overview",yh],["curriculum","Curriculum",mo],["journals","Journals",gh]];function N0({tab:l,onChange:u}){return c.jsx("div",{className:"tabs teacher-tabs",role:"tablist","aria-label":"Teacher dashboard tabs",children:j0.map(([d,f,m])=>c.jsxs("button",{type:"button",role:"tab","aria-selected":l===d,className:l===d?"active":"",onClick:()=>u(d),children:[c.jsx(m,{size:16}),f]},d))})}function fm({section:l}){const u=(l==null?void 0:l.join_code)||(l==null?void 0:l.joinCode);return c.jsxs("div",{className:"section-banner",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Selected section"}),c.jsxs("h2",{children:[l.name," ",c.jsxs("span",{className:"muted",children:["· ",km(l.course)]})]})]}),u?c.jsxs(gi,{children:["Join code: ",u]}):c.jsx(gi,{children:"Join code unavailable"})]})}function E0({students:l,week:u,setWeek:d,availableWeeks:f=_0,readOnlyMode:m=!1}){const v=ge.useMemo(()=>[...l].sort((k,_)=>(_.weekly[u]||0)-(k.weekly[u]||0)),[l,u]);return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Weekly points"}),c.jsx("p",{children:m?"Server-verified score improvements · Monday–Sunday in Central Time":"Mock verified points · Monday–Sunday in Central Time"})]}),c.jsxs("label",{children:["Week",c.jsx("select",{value:u,onChange:k=>d(k.target.value),children:f.map(k=>c.jsx("option",{value:k.key,children:k.label},k.key))})]})]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Student"}),c.jsx("th",{children:"Weekly points"}),c.jsx("th",{children:m?"Improved assignments":"Sample assignments"})]})}),c.jsx("tbody",{children:v.map(k=>{var _;return c.jsxs("tr",{children:[c.jsxs("th",{children:[al(k),c.jsxs("small",{children:["@",k.github]})]}),c.jsx("td",{children:c.jsx("strong",{children:k.weekly[u]||0})}),c.jsx("td",{children:m?((_=k.weeklyAssignments)==null?void 0:_[u])||0:k.assignments.filter(w=>w.score!==null).length})]},k.id)})})]})})]})}function mg({label:l,value:u,onChange:d}){return c.jsxs("label",{children:[l,c.jsx("select",{value:u,onChange:f=>d(f.target.value),children:C0.map(([f,m])=>c.jsx("option",{value:f,children:m},f))})]})}function P0(l={}){const u=String(l.type||l.activity_kind||"").trim().toLowerCase(),d=String(l.id||l.activity_id||"").trim().toLowerCase();return u.includes("challenge")||d.startsWith("challenge:")?"challenge":u.includes("lesson")||d.startsWith("lesson:")?"lesson":"other"}function mm(l=[]){const u=()=>({completed:0,graded:0,tracked:0,earned:0,possible:0}),d={lessons:u(),challenges:u(),other:u()};for(const f of l||[]){const m=P0(f),v=m==="lesson"?d.lessons:m==="challenge"?d.challenges:d.other;if(v.tracked++,(f.status==="Completed"||f.status==="Practice completed")&&v.completed++,f.score!==null&&f.score!==void 0){v.graded++;const k=Number(f.score),_=Number(f.possible);Number.isFinite(k)&&(v.earned+=k),Number.isFinite(_)&&(v.possible+=_)}}return d}const L0=l=>l.includes("Completed")?"success":l==="Needs revision"?"warning":"";function A0({student:l,week:u,readOnlyMode:d=!1}){const[f,m]=ge.useState(null),v=l.assignments,k=mm(v),_=v.reduce((D,P)=>{const Y=P.week||"undated";return(D[Y]||(D[Y]=[])).push(P),D},{}),w=Object.keys(_).sort((D,P)=>P.localeCompare(D)),C=D=>{var P;return Number((P=l.weekly)==null?void 0:P[D])||0},N=D=>{if(D==="undated")return"Earlier / undated activity";const P=new Date(D+"T12:00:00Z"),Y=new Date(P);Y.setUTCDate(Y.getUTCDate()+6);const U=$=>$.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return U(P)+" – "+U(Y)+", "+Y.getUTCFullYear()};return c.jsxs("div",{className:"expanded-student",children:[c.jsxs("div",{className:"expanded-header",children:[c.jsxs("div",{children:[c.jsx("h3",{children:"Assignment history"}),c.jsx("p",{className:"muted",children:d?`Verified submission history for ${al(l)}. Practice checks are not grades.`:`Sample records for ${al(l)}. No student data is loaded.`})]}),c.jsx(gi,{tone:"success",children:d?Object.values(l.weekly||{}).reduce((D,P)=>D+(Number(P)||0),0)+" total verified pts":(l.weekly[u]||0)+" verified pts this week"})]}),c.jsxs("div",{className:"assignment-kind-summary","aria-label":"Lesson and challenge history totals",children:[c.jsxs("div",{className:"assignment-kind-row",children:[c.jsx("small",{className:"assignment-kind-label",children:"Lessons"}),c.jsxs("div",{className:"mini-stats",children:[c.jsxs("span",{children:[c.jsx("strong",{children:k.lessons.completed})," completed"]}),c.jsxs("span",{children:[c.jsx("strong",{children:k.lessons.graded})," graded"]}),c.jsxs("span",{children:[c.jsx("strong",{children:k.lessons.tracked})," tracked"]})]})]}),c.jsxs("div",{className:"assignment-kind-row",children:[c.jsx("small",{className:"assignment-kind-label",children:"Challenges"}),c.jsxs("div",{className:"mini-stats",children:[c.jsxs("span",{children:[c.jsx("strong",{children:k.challenges.completed})," completed"]}),c.jsxs("span",{children:[c.jsx("strong",{children:k.challenges.graded})," graded"]}),c.jsxs("span",{children:[c.jsx("strong",{children:k.challenges.tracked})," tracked"]})]})]})]}),(d?w:["all"]).map(D=>c.jsxs("details",{open:d?void 0:!0,className:d?"panel":"assignment-history-all",style:d?{marginTop:12,padding:12}:{},children:[c.jsxs("summary",{style:d?{cursor:"pointer",fontWeight:600}:{display:"none"},children:[N(D)," · ",(()=>{const P=mm(_[D]||[]);return P.lessons.completed+" lessons · "+P.challenges.completed+" challenges"})()," · ",D==="undated"?"No weekly points":C(D)+" verified pts"]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table assignment-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Assignment"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Score"}),c.jsx("th",{children:"Updated"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:(d?_[D]:v).map(P=>{const Y=f===P.id;return c.jsxs(ge.Fragment,{children:[c.jsxs("tr",{children:[c.jsxs("th",{children:[P.name,c.jsx("small",{children:P.type})]}),c.jsx("td",{children:c.jsx(gi,{tone:L0(P.status),children:P.status})}),c.jsx("td",{children:P.score===null?"—":`${P.score} / ${P.possible}`}),c.jsx("td",{children:P.submitted}),c.jsx("td",{children:c.jsx("button",{className:"small-link",onClick:()=>m(Y?null:P.id),children:Y?"Hide details":"View details"})})]}),Y&&c.jsx("tr",{className:"receipt-preview",children:c.jsxs("td",{colSpan:"5",children:[c.jsx("strong",{children:d?"Submission details":"Sample assignment detail"}),c.jsx("p",{children:d?"Submitted code and protected receipts are not loaded in this read-only integration.":"This is a mock submitted-copy preview for layout testing, not the student's actual code."})]})})]},P.id)})})]})})]},D))]})}function R0({students:l,week:u,sort:d,setSort:f,expanded:m,setExpanded:v,readOnlyMode:k=!1,historyLoading:_=!1,onExpand:w}){return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Section roster & activity"}),c.jsx("p",{children:"Click a student's name to expand their assignments directly inside the roster."})]}),c.jsx(mg,{label:"Sort students by",value:d,onChange:f})]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table roster-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Student"}),c.jsx("th",{children:"Activity signal"}),c.jsx("th",{children:"Current activity"}),c.jsx("th",{children:"Practice"}),c.jsx("th",{children:"Hand-ins"})]})}),c.jsx("tbody",{children:l.map(C=>{const N=m===C.id;return c.jsxs(ge.Fragment,{children:[c.jsxs("tr",{className:N?"selected-row":"",children:[c.jsxs("th",{children:[c.jsxs("button",{className:"student-name-button","aria-expanded":N,onClick:()=>{v(N?null:C.id),N||w==null||w(C.id)},children:[N?c.jsx(Pm,{size:16}):c.jsx(ti,{size:16})," ",al(C)]}),c.jsxs("small",{children:["@",C.github,!k&&C.sections.length>1?" · Sheet periods 1, 3":""]})]}),c.jsx("td",{children:c.jsx(gi,{tone:C.status==="Active now"?"success":"",children:C.status})}),c.jsx("td",{children:C.current}),c.jsx("td",{children:k?C.practiceCount+" checks":C.assignments.filter(D=>D.status.includes("Completed")).length+" complete"}),c.jsx("td",{children:k?C.handinCount===null?"Expand to view":C.handinCount:C.assignments.filter(D=>D.score!==null).length})]}),N&&c.jsx("tr",{className:"expansion-row",children:c.jsx("td",{colSpan:"5",children:_?c.jsx("p",{role:"status",children:"Loading assignment history…"}):c.jsx(A0,{student:C,week:u,readOnlyMode:k})})})]},C.id)})})]})})]})}function gg(l,u){return l+"::"+u}function I0(l,u=[]){if(!(l!=null&&l.sectionId)||!l.lessonId)return"Choose a section and lesson.";if(l.sectionCourseId&&l.sectionCourseId!=="computer-science-1")return"This section uses a different course. Only Computer Science I is connected.";if(!/^\d{4}-\d{2}-\d{2}$/.test(l.dueDate||""))return"Choose a valid due date.";const[d,f,m]=l.dueDate.split("-").map(Number);if(new Date(Date.UTC(d,f-1,m)).toISOString().slice(0,10)!==l.dueDate)return"Choose a valid due date.";const k=Number(l.points);if(!Number.isFinite(k)||!Number.isInteger(k)||k<0||k>1e3)return"Points must be a whole number between 0 and 1,000.";if(l.scope!=="section"&&l.scope!=="selected")return"Choose who receives the assignment.";if(l.scope==="selected"){const _=new Set(u.map(C=>C.id)),w=[...new Set(l.studentIds||[])];if(!w.length||w.some(C=>!_.has(C)))return"Select at least one student from this section."}return null}function O0(l,u=[]){const d=I0(l,u);if(d)throw new Error(d);return{id:gg(l.sectionId,l.lessonId),sectionId:l.sectionId,courseId:"computer-science-1",lessonId:l.lessonId,scope:l.scope,studentIds:l.scope==="selected"?[...new Set(l.studentIds)].sort():[],dueDate:l.dueDate,points:Number(l.points)}}function D0(l,u){return[...(Array.isArray(l)?l:[]).filter(d=>d.id!==u.id),u]}function Vp(l,u,d){return(l||[]).find(f=>f.id===gg(u,d))||null}const ic=kr("computer-science-1");function M0({section:l,students:u=[],assignments:d=[],setAssignments:f,readOnlyMode:m=!1}){const v=m?"/playground/integration/data/computer-science-1/course.json":"/playground/data/computer-science-1/course.json",[k,_]=ge.useState(null),[w,C]=ge.useState("loading"),[N,D]=ge.useState(ic.lessons[0]),[P,Y]=ge.useState("section"),[U,$]=ge.useState([]),[Q,O]=ge.useState(""),[z,W]=ge.useState(""),[B,q]=ge.useState("starter"),[J,te]=ge.useState("");ge.useEffect(()=>{const E=new AbortController;return fetch(v,{signal:E.signal,cache:"no-store"}).then(H=>{if(!H.ok)throw new Error("Curriculum unavailable");return H.json()}).then(H=>{if(!Array.isArray(H.lessons)||!H.lessons.length)throw new Error("Unexpected curriculum response");_(ol(H)),C("live")}).catch(H=>{H.name!=="AbortError"&&C("snapshot")}),()=>E.abort()},[]);const ve=ge.useMemo(()=>k?{...ic,...k}:ic,[k]),Ee=ve.lessons,Se=Ee.includes(N)?N:Ee[0],ie=ho(ve,Se),De=Ee.reduce((E,H)=>{var M;return E+(Number((M=ho(ve,H))==null?void 0:M.points)||0)},0),le=ic.lessons.includes(Se),be=(l==null?void 0:l.course)==="computer-science-1",A=Vp(d,l==null?void 0:l.id,Se),Z=u.filter(E=>E.sections.includes(l==null?void 0:l.id));ge.useEffect(()=>{var H;const E=Vp(d,l==null?void 0:l.id,Se);Y((E==null?void 0:E.scope)||"section"),$((E==null?void 0:E.studentIds)||[]),O((E==null?void 0:E.dueDate)||""),W(String((E==null?void 0:E.points)??((H=ho(ve,Se))==null?void 0:H.points)??0)),te(""),q("starter")},[Se,l==null?void 0:l.id]);function X(E){E.preventDefault();try{const H=O0({sectionId:l==null?void 0:l.id,sectionCourseId:l==null?void 0:l.course,lessonId:Se,scope:P,studentIds:U,dueDate:Q,points:z},Z);if(m)throw Error("Assignment changes are disabled in this integration test.");f==null||f(M=>D0(M,H)),te("Preview assignment saved in this browser. No students were notified.")}catch(H){te(H.message)}}function T(){if(m){te("Assignment changes are disabled in this integration test.");return}f==null||f(E=>(E||[]).filter(H=>H.id!==(A==null?void 0:A.id))),te("Preview assignment cleared. Live student records were not changed.")}return c.jsxs("section",{className:"panel curriculum-panel","aria-label":"Published curriculum",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsxs("h2",{children:[c.jsx(mo,{size:18})," Computer Science I curriculum"]}),c.jsxs("p",{children:[ve.units.length," original units · ",Ee.length," lessons · ",De," available lesson points"]})]}),c.jsx("span",{className:"curriculum-source",role:"status",children:w==="live"?"Published course • current":w==="loading"?"Checking published course…":"Bundled preview snapshot"})]}),c.jsx("p",{className:"curriculum-explanation",children:"Lesson titles, published points, starter code, and unit order come from the real CS1 catalog. Assignment controls below are a browser-only preview and do not affect live students."}),c.jsxs("div",{className:"curriculum-grid",children:[c.jsx("div",{className:"curriculum-units","aria-label":"Unit and lesson list",children:ve.units.map((E,H)=>c.jsxs("details",{open:is(E).includes(Se)||H===0,children:[c.jsxs("summary",{children:["Unit ",gc(E,H+1)," · ",Is(E)]}),c.jsx("div",{children:is(E).map(M=>c.jsxs("button",{type:"button",className:M===Se?"curriculum-lesson selected":"curriculum-lesson","aria-current":M===Se?"true":void 0,onClick:()=>D(M),children:[fo(ve,M),Vp(d,l==null?void 0:l.id,M)&&c.jsx("small",{children:" · Assigned in preview"})]},M))})]},E.id))}),c.jsxs("article",{className:"curriculum-lesson-preview",children:[c.jsx("div",{className:"eyebrow",children:"Published lesson"}),c.jsx("h3",{children:ie.title}),c.jsx("p",{children:ie.summary||ie.challenge||"Practice the skills from this unit."}),c.jsxs("div",{className:"curriculum-meta",children:[c.jsxs("span",{children:[ie.points??0," published points"]}),c.jsxs("span",{children:[ie.mode==="function"?"Function":"Script"," · Python"]})]}),c.jsxs("div",{className:"curriculum-code-tabs",role:"tablist","aria-label":"Lesson code",children:[c.jsx("button",{type:"button",role:"tab","aria-selected":B==="starter",className:B==="starter"?"active":"",onClick:()=>q("starter"),children:"Starter code"}),c.jsxs("button",{type:"button",role:"tab","aria-selected":B==="solution",className:B==="solution"?"active":"",onClick:()=>q("solution"),children:[c.jsx(ff,{size:14})," Solution"]})]}),B==="starter"?c.jsx("pre",{className:"curriculum-code",children:c.jsx("code",{children:ie.starter||"# No starter code provided"})}):c.jsxs("div",{className:"curriculum-solution-locked",role:"status",children:[c.jsx(ff,{size:20}),c.jsxs("div",{children:[c.jsx("strong",{children:"Teacher-only solutions"}),c.jsx("p",{children:"Solutions must be loaded from protected storage after teacher sign-in and authorization. Answer keys are not included in the public React preview."})]})]}),le?c.jsxs("a",{className:"btn",href:dc(ic,Se),children:["Open lesson in React preview ",c.jsx(Lm,{size:14})]}):c.jsx("p",{className:"muted",children:"This newer published lesson is not yet in the React snapshot."}),c.jsxs("div",{className:"curriculum-assignment-editor",children:[c.jsx("h4",{children:"Assign lesson"}),be?c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"curriculum-assignment-warning",children:m?"Read-only integration: assignments cannot be saved or changed.":"Preview only. Assignments are saved in this browser, not sent to students or the live gradebook."}),c.jsx("form",{onSubmit:X,className:"curriculum-assignment-form",children:c.jsxs("fieldset",{disabled:m,style:{border:0,padding:0,margin:0,minWidth:0},children:[c.jsxs("label",{children:["Assign to",c.jsxs("select",{value:P,onChange:E=>Y(E.target.value),children:[c.jsxs("option",{value:"section",children:["Whole class · ",Z.length," students"]}),c.jsx("option",{value:"selected",children:"Selected students"})]})]}),P==="selected"&&c.jsxs("fieldset",{className:"curriculum-recipient-picker",children:[c.jsx("legend",{children:"Choose students"}),Z.length?Z.map(E=>c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:U.includes(E.id),onChange:H=>$(M=>H.target.checked?[...M,E.id]:M.filter(ee=>ee!==E.id))}),c.jsx("span",{children:al(E)})]},E.id)):c.jsx("p",{children:"No students are enrolled in this section."})]}),c.jsxs("div",{className:"curriculum-assignment-fields",children:[c.jsxs("label",{children:["Due date",c.jsx("input",{type:"date",required:!0,value:Q,onChange:E=>O(E.target.value)})]}),c.jsxs("label",{children:["Points",c.jsx("input",{type:"number",required:!0,min:"0",max:"1000",step:"1",value:z,onChange:E=>W(E.target.value)})]})]}),c.jsxs("div",{className:"curriculum-assignment-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:A?"Update preview assignment":"Save preview assignment"}),A&&c.jsx("button",{type:"button",className:"btn",onClick:T,children:"Remove assignment"})]})]})}),A&&c.jsxs("p",{className:"curriculum-current-assignment",children:["Saved for ",A.scope==="section"?"whole class":A.studentIds.length+" selected students"," · ","Due ",A.dueDate," · ",A.points," points"]}),J&&c.jsx("p",{className:"curriculum-assignment-feedback",role:"status",children:J})]}):c.jsxs("p",{className:"curriculum-assignment-warning",children:[(l==null?void 0:l.name)||"This section"," uses a different course. Choose a Computer Science I section to assign CS1 lessons."]})]})]})]})]})}function z0(l){const u=(l==null?void 0:l.lessonRecords)||{},d=new Map;for(const[m,v]of Object.entries(u)){const k=v.stableId||v.id||m;for(const _ of[m,v.id,k,...v.legacyIds||[]].filter(Boolean)){if(d.has(_)&&d.get(_)!==m)throw Error("Ambiguous lesson alias: "+_);d.set(_,m)}}function f(m){const v=String(m||"").trim(),k=v.replace(/^(lesson|challenge|project):/,""),_=d.get(v)||d.get(k);return _?{key:_,record:u[_],stableId:u[_].stableId||_}:null}return{resolve:f,canonicalId:m=>{var v;return((v=f(m))==null?void 0:v.stableId)||m},title:m=>{var v;return((v=f(m))==null?void 0:v.record.title)||null}}}const Jp=()=>({teacher:new Map,sheet:new Map,directory:[],loading:!0,error:""}),yg=l=>String(l||"").trim().replace(/^@/,"").toLowerCase();function F0(l=[],u=[],d=[]){const f=new Map((Array.isArray(l)?l:[]).filter(w=>{var C;return w.user_id&&((C=w.display_name)==null?void 0:C.trim())}).map(w=>[w.user_id,w.display_name.trim()])),m=new Map((Array.isArray(u)?u:[]).filter(w=>w.user_id).map(w=>[w.user_id,w])),v=Array.isArray(d)?d:[],k=new Map(v.filter(w=>w.user_id).map(w=>[w.user_id,w])),_=new Map(v.filter(w=>w.github_account).map(w=>[yg(w.github_account),w]));return{teacher:f,sheet:m,directory:v,byId:k,byGithub:_,loading:!1,error:""}}function vg(l,u){var _,w,C,N;const d=u.user_id||u.id,f=((_=l.byId)==null?void 0:_.get(d))||((w=l.byGithub)==null?void 0:w.get(yg(u.github_account||u.github)))||{},m=f.user_id||d,v=u.github_account||f.github_account||u.github||"",k=(C=l.sheet)==null?void 0:C.get(m);return{teacherName:((N=l.teacher)==null?void 0:N.get(m))||"",sheetName:(k==null?void 0:k.name)||"",studentName:f.student_name||u.student_name||u.display_name||"",github:v}}function xg(l,u=0){const[d,f]=ge.useState(Jp);return ge.useEffect(()=>{if((l==null?void 0:l.status)!=="ready"){f(Jp());return}let m=!0;return Promise.all([l.rpc("playground_teacher_names"),l.rpc("playground_teacher_sheet_roster"),l.rpc("playground_teacher_directory")]).then(([v,k,_])=>{m&&f(F0(v,k,_))}).catch(()=>{m&&f({...Jp(),loading:!1,error:"Names and account directory could not be loaded."})}),()=>{m=!1}},[l,u]),d}const W0="/playground/integration/teacher-bridge.js";function Xp(l,u=kr("computer-science-1")){var N;const d=String(l||"").trim(),f=d.replace(/^(lesson|challenge|project):/,""),m=z0(u).title(f);if(m)return m;const v=(u==null?void 0:u.lessonRecords)||{},k=(u==null?void 0:u.challengeRecords)||{},_=[d,f,f.split("/").at(-1)];if(d.startsWith("challenge:")||k[f]){for(const D of _){const P=k[D];if(P!=null&&P.title)return P.title}for(const D of Object.values(k))if((D==null?void 0:D.stableId)===f||((D==null?void 0:D.legacyIds)||[]).includes(f))return D.title||f}for(const D of _){const P=v[D];if(P!=null&&P.title)return P.title}const w=f.split("/").at(-1),C=Object.entries(v).filter(([D])=>D.split("/").at(-1)===w);return C.length===1&&((N=C[0][1])!=null&&N.title)?C[0][1].title:w.replace(/^\\d+-/,"").replace(/[-_]/g," ").replace(/\b[a-z]/g,D=>D.toUpperCase())||"Untitled activity"}function H0(l){if(!l||Number.isNaN(Date.parse(l)))return null;const u=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(l)).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(u.year+"-"+u.month+"-"+u.day+"T12:00:00Z");return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function B0(l){const u=new Date(l+"T12:00:00Z");if(Number.isNaN(u.getTime()))return l;const d=new Date(u);d.setUTCDate(d.getUTCDate()+6);const f=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return f.format(u)+" – "+f.format(d)+", "+d.getUTCFullYear()}function U0(){const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date).filter(d=>d.type!=="literal").map(d=>[d.type,d.value])),u=new Date(l.year+"-"+l.month+"-"+l.day+"T12:00:00Z");return u.setUTCDate(u.getUTCDate()-(u.getUTCDay()+6)%7),u.toISOString().slice(0,10)}function q0(){var X;const[l,u]=ge.useState(null),[d,f]=ge.useState("loading"),[m,v]=ge.useState(""),[k,_]=ge.useState("overview"),[w,C]=ge.useState(null),[N,D]=ge.useState(null),[P,Y]=ge.useState(null),[U,$]=ge.useState(U0),[Q,O]=ge.useState("last"),[z,W]=ge.useState(null),[B,q]=ge.useState(null),[J,te]=ge.useState("");ge.useEffect(()=>{let T=!0;return fetch("/playground/integration/data/computer-science-1/course.json",{cache:"no-store"}).then(E=>{if(!E.ok)throw Error("catalog");return E.json()}).then(E=>{T&&Y(ol(E))}).catch(()=>{T&&Y(null)}),()=>{T=!1}},[]),ge.useEffect(()=>{let T=!0;return import(W0).then(E=>E.teacherReadOnlyClient()).then(E=>{var H;T&&(u(E),f(E.status),E.status==="ready"&&v(((H=E.classes[0])==null?void 0:H.id)||""))}).catch(()=>{T&&f("unavailable")}),()=>{T=!1}},[]),ge.useEffect(()=>{if(!m||(l==null?void 0:l.status)!=="ready")return;let T=!0;return C(null),D(null),W(null),q(null),te(""),Promise.all([l.rpc("playground_teacher_snapshot",{p_class:m}),l.rpc("playground_teacher_weekly_points",{p_class:m})]).then(([E,H])=>{T&&(C(E),D(H))}).catch(()=>{T&&te("Could not load this section. No records were changed.")}),()=>{T=!1}},[m,l]),ge.useEffect(()=>{if(!z||!m||!l)return;let T=!0;return q(null),l.rpc("playground_teacher_student_history",{p_class:m,p_student:z}).then(E=>{T&&q(E)}).catch(()=>{T&&q({error:"Student history unavailable"})}),()=>{T=!1}},[z,m,l]);const ve=xg(l),Ee=(X=l==null?void 0:l.classes)==null?void 0:X.find(T=>T.id===m),Se=((w==null?void 0:w.roster)||[]).filter(T=>T.status==="approved"),ie=((w==null?void 0:w.roster)||[]).filter(T=>T.status==="pending"),De=[...new Set([U,...((N==null?void 0:N.weeks)||[]).map(T=>T.week_start)])].sort().reverse(),le=new Map(((N==null?void 0:N.weeks)||[]).filter(T=>T.week_start===U).map(T=>[T.user_id,T])),be=new Map(((w==null?void 0:w.checks)||[]).map(T=>[T.user_id,T])),A=Se.map(T=>{var E;return{id:T.user_id,...vg(ve,T),sections:[m],status:"Not connected",current:"—",weekly:Object.fromEntries(((N==null?void 0:N.weeks)||[]).filter(H=>H.user_id===T.user_id).map(H=>[H.week_start,Number(H.points)||0])),weeklyAssignments:Object.fromEntries(((N==null?void 0:N.weeks)||[]).filter(H=>H.user_id===T.user_id).map(H=>[H.week_start,Number(H.assignments)||0])),assignments:z===T.user_id&&B&&!B.error?$0(B,P):[],practiceCount:Number((E=be.get(T.user_id))==null?void 0:E.checks)||0,handinCount:z===T.user_id&&B&&!B.error?(B.submissions||[]).length:null}}).sort((T,E)=>fg(T,E,Q)),Z=Ee?{id:Ee.id,name:Ee.name,course:Ee.course_id,join_code:Ee.join_code}:null;return c.jsxs("div",{className:"main-content teacher-screen",children:[c.jsx(wh,{eyebrow:"Your classroom · Connected integration",actions:c.jsx(gi,{children:"Authorized teacher · Read only"}),children:"Teacher Dashboard"}),c.jsx("p",{className:"page-subtitle",children:"The original React dashboard layout, connected to your existing authorized class data. No student records can be changed here."}),d==="loading"?c.jsx("p",{role:"status",children:"Checking your teacher session…"}):d==="signed-out"?c.jsxs("p",{children:["Sign in through the ",c.jsx("a",{href:"/playground/",children:"current Playground"}),", then return here."]}):d==="forbidden"?c.jsx("p",{role:"alert",children:"This account does not have teacher access."}):d!=="ready"?c.jsx("p",{role:"alert",children:"Teacher data is unavailable."}):c.jsxs(c.Fragment,{children:[c.jsx(T0,{sectionId:m,sections:l.classes.map(T=>({id:T.id,name:T.name,course:T.course_id,join_code:T.join_code})),onSectionChange:T=>{v(T),W(null)},readOnlyMode:!0}),c.jsx(N0,{tab:k,onChange:T=>{_(T),W(null)}}),J||ve.error?c.jsx("p",{role:"alert",children:J||ve.error}):!w||!N||ve.loading?c.jsx("p",{role:"status",children:"Loading section information and verified names…"}):c.jsxs(c.Fragment,{children:[k==="overview"&&c.jsxs(c.Fragment,{children:[c.jsx(fm,{section:Z}),c.jsxs("div",{className:"stat-grid",children:[c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:Se.length}),c.jsx("span",{children:"Enrolled students"})]}),c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:ie.length}),c.jsx("span",{children:"Pending enrollment requests"})]}),c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:Se.reduce((T,E)=>{var H;return T+(Number((H=le.get(E.user_id))==null?void 0:H.points)||0)},0)}),c.jsx("span",{children:"Verified weekly points"})]})]}),c.jsx(E0,{students:A,week:U,setWeek:$,readOnlyMode:!0,availableWeeks:De.map(T=>({key:T,label:B0(T)}))}),c.jsx(R0,{students:A,week:U,sort:Q,setSort:O,expanded:z,setExpanded:W,readOnlyMode:!0,historyLoading:!!(z&&!B)})]}),k==="curriculum"&&c.jsxs(c.Fragment,{children:[c.jsx(fm,{section:Z}),(Z==null?void 0:Z.course)==="computer-science-1"?c.jsx(M0,{section:Z,students:A,assignments:[],readOnlyMode:!0}):c.jsxs("section",{className:"panel",children:[c.jsxs("h2",{children:[c.jsx(mo,{size:18})," Curriculum"]}),c.jsx("p",{children:"Course-specific assignments will be connected after authorization and content verification."})]})]}),k==="journals"&&c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"section-heading",children:c.jsxs("h2",{children:[c.jsx(gh,{size:18})," Weekly Journal Submissions"]})}),c.jsx("p",{children:"Journal access will be connected to authorized section records. No fictional student submissions are shown."})]})]})]})]})}function $0(l,u){const d=new Map;for(const f of l.practice||[]){const m=f.activity_id;if(!m)continue;const v=d.get(m)||{id:m,name:Xp(m,u||kr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Started",score:null,possible:null,submitted:"—"};f.status==="completed"?v.status="Practice completed":f.status==="needs_revision"&&v.status==="Started"&&(v.status="Needs revision"),v.submitted=f.updated_at||v.submitted,d.set(m,v)}for(const f of l.submissions||[]){const m=f.activity_id;if(!m)continue;const v=d.get(m)||{id:m,name:Xp(m,u||kr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Submitted",score:null,possible:null,submitted:"—"};f.grade_status==="graded"&&Number.isFinite(Number(f.points))&&Number.isFinite(Number(f.possible))?((v.score===null||Number(f.points)>v.score)&&(v.score=Number(f.points),v.possible=Number(f.possible)),v.status="Completed"):v.score===null&&(v.status="Submitted"),(!v.submitted||v.submitted==="—"||Date.parse(f.submitted_at)>Date.parse(v.submitted))&&(v.submitted=f.submitted_at),d.set(m,v)}for(const f of l.checks||[]){const m=f.activity_id;m&&(d.has(m)||d.set(m,{id:m,name:Xp(m,u||kr("computer-science-1")),type:"Practice",status:"Started",score:null,possible:null,submitted:f.last_check||"—"}))}return[...d.values()].sort((f,m)=>Date.parse(m.submitted||0)-Date.parse(f.submitted||0)).map(f=>({...f,week:H0(f.submitted),submitted:f.submitted==="—"?"—":new Date(f.submitted).toLocaleDateString("en-US")}))}const bg=l=>{const u=String(l||"").trim(),d=u.match(/^https?:\/\/(?:www\.)?github\.com\/([^/?#\s]+)\/?$/i);return(d?d[1]:u).replace(/^@/,"").trim().toLowerCase()},Mh=l=>{const u=String(l??"").trim();return/^\d{1,2}$/.test(u)?String(Number(u)):null};function K0(l){const u=String(l??"").match(/\bperiod\s*#?\s*(\d{1,2})\b/i);return u?Mh(u[1]):null}function wg(l=[]){return(Array.isArray(l)?l:[]).filter(u=>u.status==="approved"||u.status==="pending")}function G0(l=[],u=[]){const d=[...(Array.isArray(l)?l:[]).map(Mh),...wg(u).map(f=>K0(f.name))];return[...new Set(d.filter(Boolean))].sort((f,m)=>Number(f)-Number(m))}function Y0(l=[]){return[...new Set((l||[]).flatMap(u=>Array.isArray(u.periods)?u.periods.map(Mh):[]).filter(Boolean))].sort((u,d)=>Number(u)-Number(d))}function V0(l=[]){const u=new Map,d=new Set;for(const f of Array.isArray(l)?l:[]){const m=bg(f==null?void 0:f.github);m&&(u.has(m)?(d.add(m),u.delete(m)):d.has(m)||u.set(m,f))}return{byGithub:u,duplicates:d}}function J0({children:l}){return c.jsx("div",{className:"empty",children:l})}function X0({student:l,isEditing:u,onToggleEdit:d,onDone:f,onPatch:m,readOnlyMode:v=!1}){const k=al(l);return c.jsxs("article",{className:"account-card",children:[c.jsxs("div",{className:"account-row",children:[c.jsx("span",{className:"avatar",children:k.slice(0,1).toUpperCase()}),c.jsxs("div",{className:"account-identity",children:[c.jsx("h3",{children:k}),c.jsxs("small",{children:["@",l.github]})]}),!v&&c.jsx("button",{className:"icon-button","aria-label":`Edit ${k}`,onClick:d,children:u?c.jsx(Kd,{size:17}):c.jsx(bh,{size:17})})]}),c.jsxs("div",{className:"account-footer",children:[c.jsx(gi,{tone:l.teacherName||l.sheetName?"success":"",children:l.teacherName?"Teacher name":l.sheetName?"Sheet matched":l.studentName?"Signup name":"GitHub fallback"}),(v?l.periods||[]:l.sections.map(_=>hg(_)).filter(Boolean)).map(_=>c.jsxs(gi,{children:["Period ",_]},_)),v&&l.kind==="client"&&c.jsx(gi,{children:"Private client"})]}),u&&c.jsxs("div",{className:"account-edit",children:[c.jsxs("label",{children:["Google Sheet name",c.jsx("input",{value:l.sheetName||"",onChange:_=>m({sheetName:_.target.value||null})})]}),c.jsxs("label",{children:["Student-provided backup",c.jsx("input",{value:l.studentName||"",onChange:_=>m({studentName:_.target.value})})]}),c.jsx("button",{className:"btn",onClick:f,children:"Done"})]})]})}function Q0({students:l,sort:u,setSort:d,patchStudent:f,readOnlyMode:m=!1,onRefresh:v,sheetDuplicateCount:k=0}){const[_,w]=Gn("designlab:period-filter","all"),[C,N]=Gn("designlab:account-filter","all"),[D,P]=ge.useState(""),[Y,U]=ge.useState(null),$=ge.useMemo(()=>m?Y0(l):S0,[l,m]),Q=ge.useMemo(()=>{const O=D.trim().toLowerCase();return l.filter(z=>{const W=z.memberships||[],B=W.length>0;return C==="enrolled"&&(z.kind!=="student"||!B)||C==="unassigned"&&(z.kind!=="student"||B)||C==="client"&&z.kind!=="client"||C==="without-sheet"&&z.sheetMatched||_!=="all"&&(m?!(z.periods||[]).includes(_):!z.sections.some(q=>hg(q)===_))?!1:O?[al(z),z.github,z.studentName,z.sheetName,...z.periods||[],...W.map(q=>q.name),...W.map(q=>q.course_id)].some(q=>String(q||"").toLowerCase().includes(O)):!0}).sort((z,W)=>fg(z,W,u))},[l,_,C,u,D,m]);return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Accounts"}),c.jsx("p",{children:"Teacher name, then connected Sheet, signup name, and GitHub fallback."})]}),c.jsxs(gi,{children:[Q.length," accounts"]})]}),c.jsxs("div",{className:"filters",children:[c.jsxs("label",{children:[c.jsx(Am,{size:16})," ",c.jsx("input",{"aria-label":"Search accounts",value:D,placeholder:"Search name or GitHub username",onChange:O=>P(O.target.value)})]}),c.jsxs("label",{children:["Show",c.jsxs("select",{value:C,onChange:O=>N(O.target.value),children:[c.jsx("option",{value:"all",children:"All accounts"}),c.jsx("option",{value:"enrolled",children:"Enrolled students"}),c.jsx("option",{value:"unassigned",children:"Unassigned students"}),c.jsx("option",{value:"client",children:"Private clients"}),c.jsx("option",{value:"without-sheet",children:"No Sheet match"})]})]}),c.jsxs("label",{children:["Class period",c.jsxs("select",{value:$.includes(_)?_:"all",onChange:O=>w(O.target.value),children:[c.jsx("option",{value:"all",children:"All periods"}),$.map(O=>c.jsx("option",{children:O},O))]})]}),c.jsx(mg,{label:"Sort",value:u,onChange:d}),m&&c.jsx("button",{type:"button",className:"btn secondary",onClick:v,children:"Refresh accounts"})]}),c.jsx("p",{className:"info-text",children:m?"Authorized account directory · read-only. Sheet names and periods can be refreshed here; account and section edits remain disabled."+(k?" "+k+" duplicate Sheet GitHub "+(k===1?"username was":"usernames were")+" skipped.":""):"Sample account edits are saved only in browser storage."}),c.jsx("div",{className:"account-grid",children:Q.map(O=>c.jsx(X0,{student:O,isEditing:Y===O.id,onToggleEdit:()=>U(Y===O.id?null:O.id),onDone:()=>U(null),onPatch:z=>f==null?void 0:f(O.id,z),readOnlyMode:m},O.id))}),!Q.length&&c.jsx(J0,{children:"No accounts match those filters."})]})}const Z0="https://www.googleapis.com/auth/spreadsheets.readonly",Qp="playground:google-sheets-client-id",sc="playground:teacher-google-sheet-url";function zh(l){let u;try{u=new URL(String(l||"").trim())}catch{throw Error("Paste a full Google Sheets link.")}if(u.protocol!=="https:"||u.hostname!=="docs.google.com")throw Error("Use a Google Sheets URL from docs.google.com.");const d=u.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);if(!d)throw Error("This URL does not contain a spreadsheet ID.");const f=new URLSearchParams(u.hash.replace(/^#/,"")),m=u.searchParams.get("gid")||f.get("gid");if(m!==null&&!/^\d+$/.test(m))throw Error("Invalid sheet tab (gid).");return{id:d[1],gid:m===null?null:Number(m)}}const gm=l=>String(l||"").replace(/\s+/g," ").trim().toLowerCase();function kg(l){const d=["class period","first name","last name","github username"].map(m=>l.findIndex(v=>gm(v)===m));if(d.some(m=>m<0))throw Error("The Sheet must have Class Period, First Name, Last Name and GitHub Username headers.");const f=l.findIndex(m=>/^class period 2(?:\b|\s|\()/i.test(gm(m)));return[...d,...f>=0?[f]:[]]}const ew=l=>String(l||"").trim().replace(/^@/,"").replace(/^https?:\/\/(?:www\.)?github\.com\//i,"").replace(/\/$/,"").toLowerCase();function tw(l,u){kg(l);const[d,f,m,v,k]=u,_=Math.max(...u.map(C=>(C==null?void 0:C.length)||0),0),w=[];for(let C=0;C<_;C++){const N=ew(v==null?void 0:v[C]);if(!N)continue;const D=String((f==null?void 0:f[C])||"").trim(),P=String((m==null?void 0:m[C])||"").trim(),Y=String((d==null?void 0:d[C])||"").trim(),U=String((k==null?void 0:k[C])||"").trim();w.push({github:N,period:Y,periods:[...new Set([Y,U].filter(Boolean))],firstName:D,lastName:P,name:[D,P].filter(Boolean).join(" "),row:C+2})}return w}function ym(l){let u=l+1,d="";for(;u;)u--,d=String.fromCharCode(65+u%26)+d,u=Math.floor(u/26);return d}async function Zp(l,u){const d=await fetch(l,{headers:{Authorization:"Bearer "+u},cache:"no-store"});if(!d.ok)throw d.status===401?Error("Google session expired. Connect Google again."):d.status===403?Error("Google denied access. Check Sheet access and the Sheets API."):d.status===404?Error("Google could not find this spreadsheet or tab."):Error("Google Sheets request failed ("+d.status+").");return d.json()}async function nw(l,u){var $;const d=zh(l),f="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(d.id),m=await Zp(f+"?fields=sheets(properties(sheetId,title))",u),v=m.sheets||[],k=d.gid===null?v[0]:v.find(Q=>Q.properties.sheetId===d.gid);if(!k)throw Error("The selected sheet tab was not found.");const _=k.properties.title,w="'"+_.replace(/'/g,"''")+"'",C=await Zp(f+"/values/"+encodeURIComponent(w+"!1:1"),u),N=(($=C.values)==null?void 0:$[0])||[],D=kg(N),P=new URLSearchParams({majorDimension:"COLUMNS"});for(const Q of D)P.append("ranges",w+"!"+ym(Q)+"2:"+ym(Q));const Y=await Zp(f+"/values:batchGet?"+P.toString(),u),U=(Y.valueRanges||[]).map(Q=>{var O;return((O=Q.values)==null?void 0:O[0])||[]});return{rows:tw(N,U),title:_}}let ac;function rw(){var l,u;return(u=(l=globalThis.google)==null?void 0:l.accounts)!=null&&u.oauth2?Promise.resolve():ac||(ac=new Promise((d,f)=>{const m=document.createElement("script");m.src="https://accounts.google.com/gsi/client",m.async=!0,m.onload=()=>{var v,k;return(k=(v=globalThis.google)==null?void 0:v.accounts)!=null&&k.oauth2?d():f(Error("Google sign-in did not load."))},m.onerror=()=>f(Error("Google sign-in is blocked or unavailable on this network.")),document.head.append(m)}).catch(d=>{throw ac=null,d}),ac)}async function iw(l,u){if(zh(l),!/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(String(u||"").trim()))throw Error("Enter a valid Google Cloud Web OAuth client ID.");return await rw(),new Promise((d,f)=>{globalThis.google.accounts.oauth2.initTokenClient({client_id:u.trim(),scope:Z0,callback:async v=>{if(v.error||!v.access_token){f(Error("Google authorization was not completed."));return}try{d(await nw(l,v.access_token))}catch(k){f(k)}},error_callback:()=>f(Error("Google authorization popup was closed or blocked."))}).requestAccessToken({prompt:""})})}const _d=l=>{try{return localStorage.getItem(l)||""}catch{return""}},Cd=(l,u)=>{try{return u?localStorage.setItem(l,u):localStorage.removeItem(l),!0}catch{return!1}};function sw({onRows:l=()=>{}}){const[u,d]=ge.useState(()=>_d(sc)),[f,m]=ge.useState(()=>_d(Qp)),[v,k]=ge.useState(u?"Saved Sheet link restored from this browser. Reconnect Google to refresh names and periods.":""),[_,w]=ge.useState(!1);async function C(){try{zh(u)}catch(D){k(D.message);return}Cd(sc,u.trim()),Cd(Qp,f.trim()),w(!0),k("Opening Google authorization…");try{const D=await iw(u,f);l(D.rows||[]),k("Sheet loaded: "+D.title+" · "+(D.rows||[]).length+" rows with GitHub usernames. Read-only integration: nothing was synchronized to the database.")}catch(D){k(D.message||"Could not load the Google Sheet.")}finally{w(!1)}}function N(){Cd(sc,""),d(""),l([]),k("Saved Sheet link cleared from this browser. Google permissions remain managed in your Google account.")}return c.jsxs("details",{className:"panel admin-sheet-panel",children:[c.jsx("summary",{children:"Google Sheet roster (optional)"}),c.jsx("p",{children:"Use the same private roster connection as the live dashboard. This integration reads names, GitHub usernames, and up to two class periods in your browser only; it does not synchronize or change account records."}),c.jsxs("label",{children:["Google Sheet link",c.jsx("input",{type:"url",value:u,onChange:D=>d(D.target.value),placeholder:"https://docs.google.com/spreadsheets/d/...",autoComplete:"off"})]}),c.jsxs("div",{className:"admin-sheet-actions",children:[c.jsx("button",{type:"button",className:"btn",disabled:_,onClick:C,children:_?"Connecting…":u===_d(sc)&&u?"Reconnect Google & load saved sheet":"Connect Google & load sheet"}),_d(sc)&&c.jsx("button",{type:"button",className:"btn secondary",disabled:_,onClick:N,children:"Forget saved link"})]}),c.jsxs("details",{children:[c.jsx("summary",{children:"One-time Google authorization setup"}),c.jsx("p",{children:"Use the same Google Cloud Web OAuth client configured for the live Playground. The client ID is public configuration, not a secret."}),c.jsxs("label",{children:["Google OAuth client ID",c.jsx("input",{type:"text",value:f,onChange:D=>m(D.target.value),placeholder:"12345-abc.apps.googleusercontent.com",autoComplete:"off"})]}),c.jsx("button",{type:"button",className:"btn secondary",onClick:()=>{Cd(Qp,f.trim()),k("Google OAuth client ID saved on this browser.")},children:"Save browser configuration"})]}),v&&c.jsx("p",{className:"info-text",role:"status",children:v})]})}const aw="/playground/integration/teacher-bridge.js";function ow(){const[l,u]=ge.useState(null),[d,f]=ge.useState("loading"),[m,v]=ge.useState("last"),[k,_]=ge.useState([]),[w,C]=ge.useState(0);ge.useEffect(()=>{let Y=!0;return import(aw).then(U=>U.teacherReadOnlyClient()).then(U=>{Y&&(u(U),f(U.status))}).catch(()=>{Y&&f("unavailable")}),()=>{Y=!1}},[]);const N=xg(l,w),D=V0(k),P=N.directory.map(Y=>{var W;const U=wg(Y.memberships||[]),$=(W=N.sheet)==null?void 0:W.get(Y.user_id),O=D.byGithub.get(bg(Y.github_account))||$,z=vg(N,Y);return{id:Y.user_id,...z,sheetName:(O==null?void 0:O.name)||z.sheetName||"",sections:U.map(B=>B.class_id),memberships:U,periods:G0((O==null?void 0:O.periods)||[],U),sheetMatched:!!O,kind:Y.kind||"student"}});return c.jsxs("div",{className:"main-content teacher-screen admin-screen",children:[c.jsx(wh,{eyebrow:"Global management · Connected integration",actions:c.jsx(gi,{children:"Teacher/Admin · Read only"}),children:"Admin Dashboard"}),c.jsx("p",{className:"page-subtitle",children:"Connected account management for the current sole teacher/admin account. This integration remains read only; no account records can be changed here."}),d==="loading"?c.jsx("p",{role:"status",children:"Checking access…"}):d!=="ready"?c.jsx("p",{role:"alert",children:d==="signed-out"?"Sign in through the current Playground first.":"Account directory is unavailable or access was denied."}):N.loading?c.jsx("p",{role:"status",children:"Loading account directory…"}):N.error?c.jsx("p",{role:"alert",children:N.error}):c.jsxs(c.Fragment,{children:[c.jsx(sw,{onRows:_}),c.jsx(Q0,{students:P,sort:m,setSort:v,readOnlyMode:!0,onRefresh:()=>C(Y=>Y+1),sheetDuplicateCount:D.duplicates.size})]})]})}const lw={essay:"Think about a time you solved a difficult problem. Explain what you tried first, how you changed your approach, and what you learned. Use specific evidence.","logic-puzzle":"A robot follows this pattern: 2, 6, 12, 20, 30, __. Find the next number. Explain the pattern and show why your answer fits."},vm={response:"",type:"essay",aiUse:"",aiDetails:""};function uw({submissions:l,setSubmissions:u}){var Se;const[d,f]=Gn("designlab:journal-section",rl[0].id),m=rl.find(ie=>ie.id===d)||rl[0],v=th.filter(ie=>ie.sections.includes(m.id)),[k,_]=Gn("designlab:journal-student",th[0].id),w=v.find(ie=>ie.id===k)||v[0],C=ge.useMemo(()=>ny(),[]),[N,D]=Gn("designlab:journal-week",C[0]),P=C.includes(N)?N:C[0],[Y,U]=Gn("designlab:journal-drafts",{}),[$,Q]=ge.useState(""),[O,z]=ge.useState(!1),W=ry(m.id,w.id,P),B=Y[W]||vm,q=l.filter(ie=>ie.studentId===w.id&&ie.sectionId===m.id&&ie.week===P),J=q.at(-1),te=B.response.trim()?B.response.trim().split(/\s+/).length:0;function ve(ie,De){U(le=>({...le,[W]:{...le[W]||vm,[ie]:De}})),Q("Draft saved in this browser.")}function Ee(ie){ie.preventDefault();const De=iy(B);if(De){Q(De);return}const le={id:`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,sectionId:m.id,studentId:w.id,studentName:`${w.first} ${w.last}`,courseId:m.course,week:P,response:B.response.trim(),type:B.type,aiUse:B.aiUse,aiDetails:B.aiDetails.trim(),submittedAt:new Date().toISOString()};u(be=>[...be,le]),Q("Demo submission saved locally. Check the Teacher Dashboard → Journals tab to review it.")}return c.jsxs("div",{className:"main-content journal-screen",children:[c.jsx("div",{className:"eyebrow",children:"Your classes · Written work"}),c.jsxs("header",{className:"journal-heading",children:[c.jsxs("div",{children:[c.jsx("h1",{children:"Weekly Journals"}),c.jsx("p",{children:"Essay responses, reflections, and logic puzzles—all in one place."})]}),c.jsxs("span",{className:"chip",children:[c.jsx(Rm,{size:14})," Local demo only"]})]}),c.jsxs("section",{className:"journal-card journal-selection","aria-label":"Select a journal",children:[c.jsxs("label",{children:["Class section",c.jsx("select",{value:m.id,onChange:ie=>{f(ie.target.value),Q("")},children:rl.map(ie=>{var De;return c.jsxs("option",{value:ie.id,children:[ie.name," · ",(De=kr(ie.course))==null?void 0:De.label]},ie.id)})})]}),c.jsxs("label",{children:["Preview as student",c.jsx("select",{value:w.id,onChange:ie=>{_(ie.target.value),Q("")},children:v.map(ie=>c.jsxs("option",{value:ie.id,children:[ie.first," ",ie.last," (sample)"]},ie.id))})]}),c.jsxs("label",{children:["Journal week",c.jsx("select",{value:P,onChange:ie=>{D(ie.target.value),Q("")},children:C.map(ie=>c.jsxs("option",{value:ie,children:["Week of ",lc(ie)]},ie))})]})]}),c.jsxs("section",{className:"journal-card journal-editor-card",children:[c.jsxs("div",{className:"journal-section-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[(Se=kr(m.course))==null?void 0:Se.label," · ",m.name]}),c.jsxs("h2",{children:["Journal · Week of ",lc(P)]})]}),c.jsx("span",{className:`journal-status-pill ${J?"submitted":""}`,children:J?"Submitted":"Not submitted"})]}),c.jsx("p",{className:"journal-instructions",children:"This is a fictional prompt for design testing. In production, your teacher would publish the weekly assignment."}),c.jsxs("form",{onSubmit:Ee,children:[c.jsxs("label",{children:["Response type",c.jsxs("select",{value:B.type,onChange:ie=>ve("type",ie.target.value),children:[c.jsx("option",{value:"essay",children:"Essay or written reflection"}),c.jsx("option",{value:"logic-puzzle",children:"Logic puzzle or reasoning task"})]})]}),c.jsxs("div",{className:"journal-prompt",children:[c.jsx("strong",{children:"Sample prompt"}),c.jsx("p",{children:lw[B.type]})]}),c.jsx("label",{htmlFor:"journal-answer",children:"Your response"}),c.jsx("textarea",{id:"journal-answer",rows:"13",maxLength:"100000",spellCheck:!0,placeholder:"Write your explanation here. Show steps and reasoning for logic puzzles.",value:B.response,onChange:ie=>ve("response",ie.target.value)}),c.jsxs("div",{className:"journal-writing-meta",children:[c.jsxs("span",{children:[te," words"]}),c.jsxs("span",{children:[c.jsx(Id,{size:13})," Autosaved in this browser"]})]}),c.jsxs("div",{className:"journal-integrity",children:[c.jsxs("label",{children:["AI-use declaration",c.jsxs("select",{value:B.aiUse,onChange:ie=>ve("aiUse",ie.target.value),children:[c.jsx("option",{value:"",children:"Choose one"}),c.jsx("option",{value:"none",children:"I did not use AI-generated content"}),c.jsx("option",{value:"disclosed",children:"I used AI and will explain how"})]})]}),c.jsx("p",{className:"hint",children:"This is a declaration for review, not an automatic grade. Follow your teacher's classroom AI policy."}),B.aiUse==="disclosed"&&c.jsxs("label",{children:["Describe the AI assistance",c.jsx("textarea",{rows:"3",value:B.aiDetails,onChange:ie=>ve("aiDetails",ie.target.value),placeholder:"Identify which parts involved AI assistance."})]})]}),c.jsxs("div",{className:"journal-actions",children:[c.jsxs("button",{type:"button",className:"btn",onClick:()=>{Q("Draft saved in this browser.")},children:[c.jsx(Id,{size:15})," Save draft"]}),c.jsxs("button",{type:"submit",className:"btn submit",children:[c.jsx(xh,{size:15})," Demo submit"]})]}),c.jsx("p",{role:"status",className:"journal-submit-status",children:$})]}),c.jsxs("div",{className:"journal-bottom-row",children:[c.jsx("p",{className:"hint",children:"No real submissions are sent. Each demo submission records a separate copy; drafts remain editable."}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>z(ie=>!ie),children:[c.jsx(dv,{size:15})," ",O?"Hide history":`Submission history (${q.length})`]})]}),O&&c.jsx("div",{className:"journal-history",children:q.length?q.map(ie=>c.jsxs("details",{className:"journal-history-item",children:[c.jsxs("summary",{children:[c.jsx(pc,{size:16})," Submitted ",new Date(ie.submittedAt).toLocaleString()," · ",ie.type]}),c.jsx("div",{className:"journal-history-answer",children:ie.response})]},ie.id)):c.jsx("p",{className:"muted",children:"No submissions yet for this week."})})]})]})}const cw=`# Attendance Percentage

Convert an attendance fraction into a whole-number percentage.

## Problem

Given the number of students present and the total number enrolled, return the whole-number attendance percentage, **rounding down**. Calculate \`floor(100 × present / total)\`. The total will always be greater than zero.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    18,
    20
  ],
  "expected": 90
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    2,
    3
  ],
  "expected": 66
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    0,
    30
  ],
  "expected": 0
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    7,
    7
  ],
  "expected": 100
}
\`\`\`

## Constraints

- 1 ≤ total ≤ 10000
- 0 ≤ present ≤ total

## Skills

arithmetic, integer-division, functions.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,dw=`# Competition Leaderboard Ranks

Assign ranks while handling tied scores and skipped positions.

## Problem

Given an array of integer scores in the **original participant order**, return an array of ranks using competition ranking: the highest score is rank \`1\`; equal scores share a rank; after a tie, the next rank skips the occupied positions. For scores \`[50,50,40]\`, the ranks are \`[1,1,3]\`. Do not reorder the output.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      50,
      50,
      40,
      20,
      40
    ]
  ],
  "expected": [
    1,
    1,
    3,
    5,
    3
  ]
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      7,
      12,
      9
    ]
  ],
  "expected": [
    3,
    1,
    2
  ]
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    [
      5,
      5,
      5
    ]
  ],
  "expected": [
    1,
    1,
    1
  ]
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    []
  ],
  "expected": []
}
\`\`\`

## Constraints

- 0 ≤ participant count ≤ 300
- -100000 ≤ each score ≤ 100000

## Skills

arrays, sorting, ties.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,pw=`# Confidence Pool Total

Compute the points earned from predictions.

## Problem

Given two arrays of equal length, \`correct\` (booleans) and \`weights\` (positive integers), return the sum of the weights at positions where \`correct[i]\` is \`true\`. The arrays are aligned by index. Return \`0\` for empty arrays. This is a generic weighted-prediction scoring task, not a betting exercise.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      true,
      false,
      true
    ],
    [
      20,
      18,
      15
    ]
  ],
  "expected": 35
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      false,
      false
    ],
    [
      5,
      8
    ]
  ],
  "expected": 0
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    [],
    []
  ],
  "expected": 0
}
\`\`\`

## Constraints

- 0 ≤ array length ≤ 200
- 1 ≤ each weight ≤ 100

## Skills

arrays, loops, parallel-arrays.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,hw=`# Count Matching Events

Count how often a particular event code appears.

## Problem

Given an array of integer event codes and a target integer, return the number of positions whose value matches the target. Every occurrence counts, including duplicates. Return \`0\` for an empty array.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      2,
      1,
      2,
      3,
      2
    ],
    2
  ],
  "expected": 3
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [],
    7
  ],
  "expected": 0
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    [
      3,
      4
    ],
    5
  ],
  "expected": 0
}
\`\`\`

## Constraints

- 0 ≤ event count ≤ 200
- -1000 ≤ codes and target ≤ 1000

## Skills

arrays, loops, comparisons.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,fw=`# Longest Winning Streak

Find the longest consecutive run of winning results.

## Problem

Given an array of booleans (\`true\` means a win and \`false\` means a loss), return the length of the longest consecutive run of \`true\` values. The streak resets after each loss. Return \`0\` if there are no wins.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      true,
      true,
      false,
      true,
      true,
      true
    ]
  ],
  "expected": 3
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      false,
      false
    ]
  ],
  "expected": 0
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    []
  ],
  "expected": 0
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    [
      true,
      true
    ]
  ],
  "expected": 2
}
\`\`\`

## Constraints

- 0 ≤ match count ≤ 500

## Skills

arrays, loops, state.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,mw=`# Format a Score Line

Format a player score as a clear single line of text.

## Problem

Given a player name and an integer points value, return a string using this **exact** format: \`Name: N points\`. Preserve the original spelling and spacing of the name. Use one space after the colon and before \`points\`.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    "Avery",
    18
  ],
  "expected": "Avery: 18 points"
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    "Jordan Lee",
    0
  ],
  "expected": "Jordan Lee: 0 points"
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    "Mia",
    -2
  ],
  "expected": "Mia: -2 points"
}
\`\`\`

## Constraints

- 1 ≤ name length ≤ 50
- -1000 ≤ points ≤ 1000

## Skills

strings, formatting, functions.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,gw=`# Second Largest Distinct Value

Return the second-highest unique integer in a collection.

## Problem

Given an array of integers, return the **second-largest distinct value**, not the value at the second index after sorting with duplicates. If fewer than two different values exist, return \`null\` (\`None\` in Python). Negative numbers are valid.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      3,
      1,
      3,
      2
    ]
  ],
  "expected": 2
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      5,
      5
    ]
  ],
  "expected": null
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    [
      -10,
      -7,
      -7,
      -2
    ]
  ],
  "expected": -7
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    [
      1
    ]
  ],
  "expected": null
}
\`\`\`

## Constraints

- 0 ≤ array length ≤ 500
- -100000 ≤ each value ≤ 100000

## Skills

arrays, comparisons, distinct-values.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,yw=`# Sum Positive Values

Add only the positive values in a data set.

## Problem

Given an array of integers, add only values strictly **greater than zero**. Ignore zeros and negative values. Return \`0\` if no positive values are present.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      -3,
      6,
      0,
      2,
      -1
    ]
  ],
  "expected": 8
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      -5,
      0,
      -1
    ]
  ],
  "expected": 0
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    []
  ],
  "expected": 0
}
\`\`\`

## Constraints

- 0 ≤ number count ≤ 200
- -1000 ≤ each value ≤ 1000

## Skills

arrays, loops, accumulators.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,vw=`# Count Pairs With Target Sum

Count every pair of positions that reaches a target sum.

## Problem

Given an integer array and a target integer, count pairs of **different indices** \`(i, j)\` where \`i < j\` and \`numbers[i] + numbers[j] == target\`. Duplicate values at different positions create distinct pairs. Return \`0\` if no pairs exist.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    [
      1,
      3,
      2,
      2,
      4
    ],
    4
  ],
  "expected": 2
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    [
      2,
      2,
      2
    ],
    4
  ],
  "expected": 3
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    [
      1,
      2,
      3
    ],
    9
  ],
  "expected": 0
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    [],
    1
  ],
  "expected": 0
}
\`\`\`

## Constraints

- 0 ≤ array length ≤ 300
- -1000 ≤ numbers and target ≤ 1000

## Skills

arrays, nested-loops, counting.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,xw=`# Temperature Alert

Choose a status label based on a temperature reading.

## Problem

Given an integer temperature in degrees Fahrenheit, return \`"Freeze"\` when the value is **32 or below**, \`"Heat"\` when it is **90 or above**, and \`"Normal"\` otherwise. Treat boundary values as inclusive.

## Input and output

Implement the supplied function and **return** a value. Do not print the answer unless your language runner explicitly requests it.

## Examples

**Example 1**

\`\`\`json
{
  "arguments": [
    32
  ],
  "expected": "Freeze"
}
\`\`\`

**Example 2**

\`\`\`json
{
  "arguments": [
    90
  ],
  "expected": "Heat"
}
\`\`\`

**Example 3**

\`\`\`json
{
  "arguments": [
    72
  ],
  "expected": "Normal"
}
\`\`\`

**Example 4**

\`\`\`json
{
  "arguments": [
    -5
  ],
  "expected": "Freeze"
}
\`\`\`

## Constraints

- -100 ≤ degrees ≤ 150

## Skills

conditionals, comparisons, functions.

## How to approach it

Identify the inputs and expected return value, trace the provided examples, then write and test your own implementation.
`,bw=`using System;

public static class Solution {
    public static int AttendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,ww=`public class Solution {
    public static int attendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,kw=`export function attendancePercent(present, total) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Sw=`def attendance_percent(present: int, total: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,_w=`using System;

public static class Solution {
    public static int[] CompetitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Cw=`public class Solution {
    public static int[] competitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Tw=`export function competitionRanks(scores) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,jw=`def competition_ranks(scores: list[int]) -> list[int]:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Nw=`using System;

public static class Solution {
    public static int ConfidenceTotal(bool[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Ew=`public class Solution {
    public static int confidenceTotal(boolean[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Pw=`export function confidenceTotal(correct, weights) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Lw=`def confidence_total(correct: list[bool], weights: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Aw=`using System;

public static class Solution {
    public static int CountMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Rw=`public class Solution {
    public static int countMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Iw=`export function countMatches(events, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Ow=`def count_matches(events: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Dw=`using System;

public static class Solution {
    public static int LongestWinStreak(bool[] wins) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Mw=`public class Solution {
    public static int longestWinStreak(boolean[] wins) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,zw=`export function longestWinStreak(wins) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Fw=`def longest_win_streak(wins: list[bool]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Ww=`using System;

public static class Solution {
    public static string ScoreLine(string name, int points) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Hw=`public class Solution {
    public static String scoreLine(String name, int points) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Bw=`export function scoreLine(name, points) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Uw=`def score_line(name: str, points: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,qw=`using System;

public static class Solution {
    public static int? SecondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,$w=`public class Solution {
    public static Integer secondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Kw=`export function secondLargestDistinct(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Gw=`def second_largest_distinct(numbers: list[int]) -> int | None:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Yw=`using System;

public static class Solution {
    public static int SumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Vw=`public class Solution {
    public static int sumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Jw=`export function sumPositives(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Xw=`def sum_positives(numbers: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Qw=`using System;

public static class Solution {
    public static int TargetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Zw=`public class Solution {
    public static int targetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ek=`export function targetPairs(numbers, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,tk=`def target_pairs(numbers: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,nk=`using System;

public static class Solution {
    public static string TemperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,rk=`public class Solution {
    public static String temperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ik=`export function temperatureAlert(degrees) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,sk=`def temperature_alert(degrees: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,ak="attendance-percent",ok=[{input:[18,20],expected:90},{input:[2,3],expected:66},{input:[0,30],expected:0},{input:[7,7],expected:100}],lk={challengeId:ak,cases:ok},uk="competition-ranks",ck=[{input:[[50,50,40,20,40]],expected:[1,1,3,5,3]},{input:[[7,12,9]],expected:[3,1,2]},{input:[[5,5,5]],expected:[1,1,1]},{input:[[]],expected:[]}],dk={challengeId:uk,cases:ck},pk="confidence-total",hk=[{input:[[!0,!1,!0],[20,18,15]],expected:35},{input:[[!1,!1],[5,8]],expected:0},{input:[[],[]],expected:0}],fk={challengeId:pk,cases:hk},mk="count-matches",gk=[{input:[[2,1,2,3,2],2],expected:3},{input:[[],7],expected:0},{input:[[3,4],5],expected:0}],yk={challengeId:mk,cases:gk},vk="longest-win-streak",xk=[{input:[[!0,!0,!1,!0,!0,!0]],expected:3},{input:[[!1,!1]],expected:0},{input:[[]],expected:0},{input:[[!0,!0]],expected:2}],bk={challengeId:vk,cases:xk},wk="score-line",kk=[{input:["Avery",18],expected:"Avery: 18 points"},{input:["Jordan Lee",0],expected:"Jordan Lee: 0 points"},{input:["Mia",-2],expected:"Mia: -2 points"}],Sk={challengeId:wk,cases:kk},_k="second-largest-distinct",Ck=[{input:[[3,1,3,2]],expected:2},{input:[[5,5]],expected:null},{input:[[-10,-7,-7,-2]],expected:-7},{input:[[1]],expected:null}],Tk={challengeId:_k,cases:Ck},jk="sum-positives",Nk=[{input:[[-3,6,0,2,-1]],expected:8},{input:[[-5,0,-1]],expected:0},{input:[[]],expected:0}],Ek={challengeId:jk,cases:Nk},Pk="target-pairs",Lk=[{input:[[1,3,2,2,4],4],expected:2},{input:[[2,2,2],4],expected:3},{input:[[1,2,3],9],expected:0},{input:[[],1],expected:0}],Ak={challengeId:Pk,cases:Lk},Rk="temperature-alert",Ik=[{input:[32],expected:"Freeze"},{input:[90],expected:"Heat"},{input:[72],expected:"Normal"},{input:[-5],expected:"Freeze"}],Ok={challengeId:Rk,cases:Ik},Dk=["python","java","javascript","csharp"],Mk=[{id:"temperature-alert",title:"Temperature Alert",summary:"Choose a status label based on a temperature reading.",difficulty:"Very Easy",points:5,tags:["conditionals","comparisons","functions"],prerequisites:["functions","conditionals"],suggestedCourses:["computer-science-1","game-programming","uil"],languages:["python","java","javascript","csharp"],path:"problems/temperature-alert"},{id:"count-matches",title:"Count Matching Events",summary:"Count how often a particular event code appears.",difficulty:"Easy",points:10,tags:["arrays","loops","comparisons"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/count-matches"},{id:"sum-positives",title:"Sum Positive Values",summary:"Add only the positive values in a data set.",difficulty:"Easy",points:10,tags:["arrays","loops","accumulators"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/sum-positives"},{id:"score-line",title:"Format a Score Line",summary:"Format a player score as a clear single line of text.",difficulty:"Easy",points:10,tags:["strings","formatting","functions"],prerequisites:["variables","strings","functions"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/score-line"},{id:"attendance-percent",title:"Attendance Percentage",summary:"Convert an attendance fraction into a whole-number percentage.",difficulty:"Easy",points:10,tags:["arithmetic","integer-division","functions"],prerequisites:["variables","functions","arithmetic"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/attendance-percent"},{id:"longest-win-streak",title:"Longest Winning Streak",summary:"Find the longest consecutive run of winning results.",difficulty:"Medium",points:15,tags:["arrays","loops","state"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/longest-win-streak"},{id:"confidence-total",title:"Confidence Pool Total",summary:"Compute the points earned from predictions.",difficulty:"Medium",points:15,tags:["arrays","loops","parallel-arrays"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/confidence-total"},{id:"second-largest-distinct",title:"Second Largest Distinct Value",summary:"Return the second-highest unique integer in a collection.",difficulty:"Medium",points:20,tags:["arrays","comparisons","distinct-values"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/second-largest-distinct"},{id:"target-pairs",title:"Count Pairs With Target Sum",summary:"Count pairs of positions that add to a target.",difficulty:"Hard",points:25,tags:["arrays","nested-loops","counting"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/target-pairs"},{id:"competition-ranks",title:"Competition Leaderboard Ranks",summary:"Assign ranks while handling tied scores and skipped positions.",difficulty:"Hard",points:25,tags:["arrays","sorting","ties"],prerequisites:["functions","loops","arrays","sorting"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/competition-ranks"}],Sg={languages:Dk,challenges:Mk},zk=Object.assign({"../challenge-bank/problems/attendance-percent/problem.md":cw,"../challenge-bank/problems/competition-ranks/problem.md":dw,"../challenge-bank/problems/confidence-total/problem.md":pw,"../challenge-bank/problems/count-matches/problem.md":hw,"../challenge-bank/problems/longest-win-streak/problem.md":fw,"../challenge-bank/problems/score-line/problem.md":mw,"../challenge-bank/problems/second-largest-distinct/problem.md":gw,"../challenge-bank/problems/sum-positives/problem.md":yw,"../challenge-bank/problems/target-pairs/problem.md":vw,"../challenge-bank/problems/temperature-alert/problem.md":xw}),Fk=Object.assign({"../challenge-bank/problems/attendance-percent/starters/Solution.cs":bw,"../challenge-bank/problems/attendance-percent/starters/Solution.java":ww,"../challenge-bank/problems/attendance-percent/starters/javascript.js":kw,"../challenge-bank/problems/attendance-percent/starters/python.py":Sw,"../challenge-bank/problems/competition-ranks/starters/Solution.cs":_w,"../challenge-bank/problems/competition-ranks/starters/Solution.java":Cw,"../challenge-bank/problems/competition-ranks/starters/javascript.js":Tw,"../challenge-bank/problems/competition-ranks/starters/python.py":jw,"../challenge-bank/problems/confidence-total/starters/Solution.cs":Nw,"../challenge-bank/problems/confidence-total/starters/Solution.java":Ew,"../challenge-bank/problems/confidence-total/starters/javascript.js":Pw,"../challenge-bank/problems/confidence-total/starters/python.py":Lw,"../challenge-bank/problems/count-matches/starters/Solution.cs":Aw,"../challenge-bank/problems/count-matches/starters/Solution.java":Rw,"../challenge-bank/problems/count-matches/starters/javascript.js":Iw,"../challenge-bank/problems/count-matches/starters/python.py":Ow,"../challenge-bank/problems/longest-win-streak/starters/Solution.cs":Dw,"../challenge-bank/problems/longest-win-streak/starters/Solution.java":Mw,"../challenge-bank/problems/longest-win-streak/starters/javascript.js":zw,"../challenge-bank/problems/longest-win-streak/starters/python.py":Fw,"../challenge-bank/problems/score-line/starters/Solution.cs":Ww,"../challenge-bank/problems/score-line/starters/Solution.java":Hw,"../challenge-bank/problems/score-line/starters/javascript.js":Bw,"../challenge-bank/problems/score-line/starters/python.py":Uw,"../challenge-bank/problems/second-largest-distinct/starters/Solution.cs":qw,"../challenge-bank/problems/second-largest-distinct/starters/Solution.java":$w,"../challenge-bank/problems/second-largest-distinct/starters/javascript.js":Kw,"../challenge-bank/problems/second-largest-distinct/starters/python.py":Gw,"../challenge-bank/problems/sum-positives/starters/Solution.cs":Yw,"../challenge-bank/problems/sum-positives/starters/Solution.java":Vw,"../challenge-bank/problems/sum-positives/starters/javascript.js":Jw,"../challenge-bank/problems/sum-positives/starters/python.py":Xw,"../challenge-bank/problems/target-pairs/starters/Solution.cs":Qw,"../challenge-bank/problems/target-pairs/starters/Solution.java":Zw,"../challenge-bank/problems/target-pairs/starters/javascript.js":ek,"../challenge-bank/problems/target-pairs/starters/python.py":tk,"../challenge-bank/problems/temperature-alert/starters/Solution.cs":nk,"../challenge-bank/problems/temperature-alert/starters/Solution.java":rk,"../challenge-bank/problems/temperature-alert/starters/javascript.js":ik,"../challenge-bank/problems/temperature-alert/starters/python.py":sk}),Wk=Object.assign({"../challenge-bank/problems/attendance-percent/examples.json":lk,"../challenge-bank/problems/competition-ranks/examples.json":dk,"../challenge-bank/problems/confidence-total/examples.json":fk,"../challenge-bank/problems/count-matches/examples.json":yk,"../challenge-bank/problems/longest-win-streak/examples.json":bk,"../challenge-bank/problems/score-line/examples.json":Sk,"../challenge-bank/problems/second-largest-distinct/examples.json":Tk,"../challenge-bank/problems/sum-positives/examples.json":Ek,"../challenge-bank/problems/target-pairs/examples.json":Ak,"../challenge-bank/problems/temperature-alert/examples.json":Ok}),Vd=Sg.challenges,dh=Sg.languages,_g={python:"Python",java:"Java",javascript:"JavaScript",csharp:"C#"},Hk={python:"python.py",java:"Solution.java",javascript:"javascript.js",csharp:"Solution.cs"};function Cg(l){return Vd.find(u=>u.id===l)||null}function Bk(l){return zk[`../challenge-bank/problems/${l}/problem.md`]??""}function Uk(l,u){return Fk[`../challenge-bank/problems/${l}/starters/${Hk[u]}`]??""}function qk(l){var u;return((u=Wk[`../challenge-bank/problems/${l}/examples.json`])==null?void 0:u.cases)??[]}const $k=[...new Set(Vd.flatMap(l=>l.tags))].sort((l,u)=>l.localeCompare(u)),Kk=["Very Easy","Easy","Medium","Hard"];function Gk({query:l="",topic:u="all",difficulty:d="all",course:f="all",language:m="all"}={}){const v=l.trim().toLocaleLowerCase();return Vd.filter(k=>(!v||[k.title,k.summary,...k.tags].join(" ").toLowerCase().includes(v))&&(u==="all"||k.tags.includes(u))&&(d==="all"||k.difficulty===d)&&(f==="all"||k.suggestedCourses.includes(f))&&(m==="all"||k.languages.includes(m))).slice().sort((k,_)=>k.title.localeCompare(_.title))}function Yk(l,u=""){const d=String(u).toLowerCase();if(d==="lesson"||d==="challenge")return d;const f=String(l||"");return f.startsWith("lesson:")?"lesson":f.startsWith("challenge:")?"challenge":null}function Vk({lessons:l=[],challenges:u=[],grades:d=[],completedLessons:f=[],completedChallenges:m=[]}={}){const v={lessons:{available:l.length,completed:0,earned:0,possible:0,graded:0},challenges:{available:u.length,completed:0,earned:0,possible:0,graded:0}},k={lesson:new Set(f),challenge:new Set(m)},_={lesson:new Set(l.map(C=>typeof C=="string"?C:C.id)),challenge:new Set(u.map(C=>typeof C=="string"?C:C.id))},w=new Map;for(const C of d){const N=String(C.activity_id||C.id||""),D=N.match(/^(lesson|challenge):/),P=D?N.slice(D[0].length):N,Y=Yk(N,C.activity_kind||C.kind)||(_.lesson.has(P)&&!_.challenge.has(P)?"lesson":_.challenge.has(P)&&!_.lesson.has(P)?"challenge":null);if(!Y)continue;const U=Y+":"+P,$=Number(C.earned??C.points??0),Q=Number(C.possible??0);if(!Number.isFinite($)||!Number.isFinite(Q))continue;const O=w.get(U);(!O||$>O.earned)&&w.set(U,{kind:Y,id:P,earned:$,possible:Q})}for(const C of w.values()){const N=v[C.kind==="lesson"?"lessons":"challenges"];N.earned+=C.earned,N.possible+=C.possible,N.graded++,k[C.kind].add(C.id)}return v.lessons.completed=k.lesson.size,v.challenges.completed=k.challenge.size,v}function xm(l,u){var v;const[d,...f]=l.split(":"),m=f.join(":");return d==="lesson"?fo(kr(u),m):((v=Cg(m))==null?void 0:v.title)||m}function Jk({grades:l=[],assignments:u=[],completedLessons:d=[],readOnlyMode:f=!1,weeklyPoints:m=[],accountStatus:v="disabled"}){const[k,_]=ge.useState("all"),w=k==="all"?l:l.filter($=>$.courseId===k),C=nh(w),N=Vk({grades:w,completedLessons:k==="all"||k==="computer-science-1"?d:[]}),D=f?k==="all"||k==="computer-science-1"?m:[]:jy(w),P=D[0],Y=rs.filter($=>!f||$.id==="computer-science-1").map($=>({...$,...nh(l.filter(Q=>Q.courseId===$.id))})),U=u.filter($=>k==="all"||$.courseId===k).map($=>({...$,status:Bd($.id,{assignments:u,grades:l,completedLessons:d})})).filter($=>$.status.state==="assigned"||$.status.state==="overdue").sort(($,Q)=>$.dueDate.localeCompare(Q.dueDate));return c.jsxs("div",{className:"main-content grades-screen",children:[c.jsxs("header",{className:"grades-heading",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Your progress"}),c.jsx("h1",{children:"Grades"}),c.jsx("p",{children:f?"Verified Computer Science I scores and weekly improvements. Assignments are not yet connected here.":"See your earned points, weekly scores, and work still due."})]}),c.jsxs("label",{className:"grades-filter",children:["Course",c.jsxs("select",{value:k,onChange:$=>_($.target.value),children:[c.jsx("option",{value:"all",children:"All courses"}),rs.map($=>c.jsx("option",{value:$.id,children:$.label},$.id))]})]})]}),c.jsx("p",{className:"grades-preview-note",children:f?v==="signed-in"?"Verified Computer Science I results from your existing Playground account. Submissions and grading remain in the current Playground.":"Sign in on the current Playground to see your own verified results here. No changes are made from this test build.":"This preview does not display real student grades or assignments. Verified scores remain in the current Playground."}),c.jsx("div",{className:"grades-summary","aria-label":"Separate lesson and challenge progress",children:[["Lessons",N.lessons],["Challenges",N.challenges]].map(([$,Q])=>c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(mo,{size:19}),c.jsx("span",{children:$}),c.jsxs("strong",{children:[Q.completed," completed"]}),c.jsxs("p",{children:[Q.graded," graded · ",Q.earned," / ",Q.possible," graded points"]})]},$))}),c.jsxs("div",{className:"grades-summary",children:[c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(tv,{size:19}),c.jsx("span",{children:"Points earned"}),c.jsxs("strong",{children:[C.earned," ",c.jsxs("small",{children:["/ ",C.possible]})]}),c.jsx("p",{children:C.percent===null?"No graded work yet":`${C.percent}% of graded points`})]}),c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(Im,{size:19}),c.jsx("span",{children:"Graded activities"}),c.jsx("strong",{children:C.count}),c.jsx("p",{children:"Combined graded activity count"})]}),c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(ev,{size:19}),c.jsx("span",{children:"Most recent scored week"}),c.jsx("strong",{children:P?f?`+${P.earned}`:`${P.earned} / ${P.possible}`:"—"}),c.jsx("p",{children:P?`Week of ${lc(P.week)}`:"No scores yet"})]})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:f?"Weekly verified point increases":"Weekly scores"}),D.length?c.jsx("div",{className:"grades-weeks",children:D.map($=>c.jsxs("div",{className:"grades-week",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:["Week of ",lc($.week)]}),c.jsxs("small",{children:[$.count," scored ",$.count===1?"activity":"activities"]})]}),c.jsxs("div",{className:"grades-week-score",children:[c.jsx("strong",{children:f?`+${$.earned} pts`:`${$.earned} / ${$.possible} pts`}),!f&&c.jsx("progress",{value:$.earned,max:Math.max($.possible,1),"aria-label":`Week of ${lc($.week)}: ${$.earned} of ${$.possible} points`})]})]},$.week))}):c.jsx("p",{children:"No graded work in this selection."})]}),k==="all"&&c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"By course"}),c.jsx("div",{className:"grades-course-list",children:Y.map($=>c.jsxs("div",{className:"grades-course-row","data-course":$.id,children:[c.jsx("span",{className:"grades-course-dot","aria-hidden":"true"}),c.jsx("strong",{children:$.label}),c.jsx("span",{children:$.count?`${$.earned} / ${$.possible} pts`:"No grades yet"})]},$.id))})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"Scored work"}),w.length?c.jsx("div",{className:"grades-entries",children:w.slice().sort(($,Q)=>Q.gradedAt.localeCompare($.gradedAt)).map($=>{var Q;return c.jsxs("div",{className:"grades-entry",children:[c.jsxs("div",{children:[c.jsx("strong",{children:xm($.id,$.courseId)}),c.jsxs("small",{children:[c.jsx(mo,{size:13}),((Q=kr($.courseId))==null?void 0:Q.label)||$.courseId," · ",Rd($.gradedAt)]})]}),c.jsxs("strong",{children:[$.earned," / ",$.possible," pts"]})]},$.id)})}):c.jsx("p",{children:"No scored lessons or challenges yet."})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"Still to complete"}),f?c.jsx("p",{children:"Assignment and due-date data will be connected in the next integration stage."}):U.length?c.jsx("div",{className:"grades-entries",children:U.map($=>{var Q;return c.jsxs("div",{className:"grades-entry",children:[c.jsxs("div",{children:[c.jsx("strong",{children:xm($.id,$.courseId)}),c.jsx("small",{children:((Q=kr($.courseId))==null?void 0:Q.label)||$.courseId})]}),c.jsxs("div",{className:"grades-due-meta",children:[c.jsx("span",{className:`assignment-status ${$.status.state}`,children:$.status.state==="overdue"?"Overdue":"Assigned"}),c.jsxs("small",{children:["Due ",Rd($.dueDate)]})]})]},$.id)})}):c.jsx("p",{children:"Nothing outstanding in this selection."})]})]})}function Xk({filterCourse:l,onSelect:u,onBrowseCourse:d,grades:f=[],catalog:m=null,pythonOnly:v=!1,loading:k=!1,error:_=null}){const[w,C]=ge.useState(""),[N,D]=ge.useState("all"),[P,Y]=ge.useState("all"),[U,$]=ge.useState("all"),Q=l||"all",O=v?(m||[]).filter(J=>J.kind!=="lesson"):Vd,z=v?["python"]:dh,W=v?[...new Set(O.flatMap(J=>J.tags))].sort((J,te)=>J.localeCompare(te)):$k,B=ge.useMemo(()=>v?By(O,{query:w,difficulty:N,topic:P,language:U,course:Q}):Gk({query:w,difficulty:N,topic:P,language:U,course:Q}),[w,N,P,U,Q,v,m]),q=()=>{C(""),D("all"),Y("all"),$("all"),d(null)};return c.jsxs("div",{className:"main-content challenge-bank-screen",children:[c.jsxs("header",{className:"challenge-bank-intro",children:[c.jsxs("div",{className:"eyebrow",children:[c.jsx($d,{size:15})," Shared programming practice"]}),c.jsx("h1",{children:"Challenge Bank"}),c.jsx("p",{children:v?"One shared challenge page, beginning with authentic Computer Science I Python problems.":"One problem library for every class. Choose Python, Java, JavaScript, or C# when solving—without duplicating problems across courses."}),c.jsxs("div",{className:"challenge-summary",children:[c.jsx("strong",{children:O.length})," published challenges · ",c.jsx("strong",{children:z.length})," available language",z.length===1?"":"s"," · ",c.jsx("strong",{children:"1"})," shared library"]}),v&&c.jsxs("p",{className:"challenge-python-notice",role:"note",children:[Cm," Run and Check use published examples; official submissions and grading remain in the existing workflow."]})]}),c.jsxs("section",{className:"challenge-filters surface-card","aria-label":"Filter challenges",children:[c.jsxs("div",{className:"filter-title",children:[c.jsx(ov,{size:17}),c.jsx("strong",{children:"Find a challenge"}),c.jsxs("button",{type:"button",className:"filter-clear",onClick:q,children:[c.jsx(Kd,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"challenge-filter-grid",children:[c.jsxs("label",{className:"challenge-search-label",children:["Search",c.jsxs("span",{className:"challenge-search",children:[c.jsx(Am,{size:16}),c.jsx("input",{type:"search",value:w,placeholder:"Problem, skill, or topic",onChange:J=>C(J.target.value)})]})]}),c.jsxs("label",{children:["Course view",c.jsxs("select",{value:Q,onChange:J=>d(J.target.value==="all"?null:J.target.value),children:[c.jsx("option",{value:"all",children:"All courses"}),rs.filter(J=>v?J.id==="computer-science-1":J.id!=="tsi-math").map(J=>c.jsx("option",{value:J.id,children:J.label},J.id))]})]}),c.jsxs("label",{children:["Difficulty",c.jsxs("select",{value:N,onChange:J=>D(J.target.value),children:[c.jsx("option",{value:"all",children:"Any difficulty"}),Kk.map(J=>c.jsx("option",{value:J,children:J},J))]})]}),c.jsxs("label",{children:["Topic",c.jsxs("select",{value:P,onChange:J=>Y(J.target.value),children:[c.jsx("option",{value:"all",children:"Any topic"}),W.map(J=>c.jsx("option",{value:J,children:J},J))]})]}),c.jsxs("label",{children:["Language",c.jsxs("select",{value:U,onChange:J=>$(J.target.value),children:[c.jsx("option",{value:"all",children:"Any language"}),z.map(J=>c.jsx("option",{value:J,children:_g[J]},J))]})]})]}),c.jsx("p",{className:"challenge-filter-note",children:"Course matching is informational. Confirm students have learned the prerequisite skills before assigning problems."})]}),c.jsxs("div",{className:"challenge-results-heading",children:[c.jsxs("h2",{children:["Available challenges ",c.jsxs("span",{children:["(",B.length,")"]})]}),c.jsx("span",{children:"Alphabetical order"})]}),k&&c.jsx("p",{className:"challenge-filter-note",role:"status",children:"Loading the published CS1 Python challenge catalog…"}),_&&v&&c.jsxs("p",{role:"alert",children:["Could not load the published CS1 challenges: ",_,". No demo problems were substituted."]}),B.length?c.jsx("div",{className:"challenge-card-grid",children:B.map(J=>c.jsxs("a",{className:"challenge-card surface-card",href:mh(J.id),onClick:te=>{te.button!==0||te.metaKey||te.ctrlKey||te.shiftKey||te.altKey||(te.preventDefault(),u(J.id))},children:[c.jsxs("div",{className:"challenge-card-top",children:[c.jsx("span",{className:"challenge-level level-"+J.difficulty.toLowerCase().replace(" ","-"),children:J.difficulty}),c.jsx("span",{className:"challenge-points",children:Td("challenge:"+J.id,f)?`${Td("challenge:"+J.id,f).earned} / ${Td("challenge:"+J.id,f).possible} pts earned`:v?J.practiceOnly?"Practice only":`${J.points} pts · practice only`:`${J.points} pts available`})]}),c.jsx("h3",{children:J.title}),c.jsx("p",{children:J.summary}),J.contentSource&&c.jsx("small",{children:J.contentSource.provider}),c.jsx("div",{className:"challenge-tags",children:J.tags.map(te=>c.jsx("span",{children:te},te))}),c.jsxs("div",{className:"challenge-course-tags",children:[J.suggestedCourses.slice(0,3).map(te=>{var ve,Ee;return c.jsx("span",{title:(ve=kr(te))==null?void 0:ve.label,children:((Ee=kr(te))==null?void 0:Ee.short)||te},te)}),J.suggestedCourses.length>3&&c.jsxs("span",{children:["+",J.suggestedCourses.length-3]})]}),c.jsxs("span",{className:"challenge-open",children:["Open challenge ",c.jsx(jd,{size:16})]})]},J.id))}):c.jsxs("div",{className:"challenge-empty surface-card",children:[c.jsx("h3",{children:"No matching challenges"}),c.jsx("p",{children:"Try a broader topic or clear the filters."}),c.jsx("button",{className:"btn",onClick:q,children:"Show all challenges"})]}),c.jsx("p",{className:"hint challenge-bottom-note",children:"Choose a problem, work through its examples, and compare your approach. Practice here does not submit code or award verified points."})]})}const Qk=(l,u)=>"designlab:challenge-code:"+l+":"+u;function Zk({challengeId:l,onBack:u,publishedChallenge:d=null,pythonOnly:f=!1}){const m=f?d:Cg(l),v=f&&(m==null?void 0:m.source)==="published-cs1",[k,_]=Gn("designlab:challenge-language","python"),w=f?"python":dh.includes(k)?k:"python",[C,N]=Gn("designlab:challenge-left-width",420),D=ge.useRef(null),[P,Y]=ge.useState("solve"),[U,$]=ge.useState(0);if(!m)return c.jsxs("div",{className:"main-content",children:[c.jsx("h1",{children:"Challenge not found"}),c.jsx("button",{className:"btn",onClick:u,children:"Back to bank"})]});const Q=v?m.starter:Uk(l,w),O={id:l,title:m.title,language:w,starter:Q,kind:"Challenge",challenge:m.summary,points:m.practiceOnly?null:m.points,console:"Run or Check executes published examples in your selected language.",storageKey:m.practiceOnly?"external-practice:python:"+l:v?qy(l):Qk(l,w),challengeExamples:v?m.examples:qk(l),publicPythonCases:v,mode:v?"function":void 0,isChallenge:!0,isPublished:v},z=te=>{if(!D.current)return;const ve=D.current.getBoundingClientRect();N(Math.max(280,Math.min(ve.width-360,te.clientX-ve.left)))},W=m.practiceOnly?m.introduction:m.skills||"Review the problem requirements, then try a published example.",B=Qm(W),q=Math.min(U,Math.max(0,B.steps.length-1)),J=m.practiceOnly?m.instructions+`

## Published examples

`+m.examples.map(te=>"```python\n"+te.call+`
# Expected: `+te.expected+"\n```").join(`

`):v?Uy({...m}):Bk(l);return c.jsxs("div",{className:"challenge-detail-page",children:[c.jsxs("div",{className:"challenge-breadcrumb",children:[c.jsxs("button",{onClick:u,children:[c.jsx(Nm,{size:16})," ",m.kind==="lesson"?"Computer Science I":"Challenge Bank"]}),c.jsx("span",{children:"/"}),c.jsx("span",{children:m.title})]}),c.jsxs("header",{className:"challenge-detail-heading surface-card",children:[c.jsxs("div",{className:"eyebrow",children:[m.kind==="lesson"?"Supplemental Lesson":"Shared challenge"," · ",m.difficulty," · ",m.practiceOnly?"Practice only":m.points+" published points"]}),c.jsx("h1",{children:m.title}),c.jsx("p",{children:m.summary}),c.jsx("p",{children:"Run and Check execute student code using only published examples. No submissions, official points or hidden grading are connected here."}),v&&c.jsxs("p",{className:"challenge-python-notice",role:"note",children:[Cm," ",m.practiceOnly?"This optional activity is not connected to official grading.":"Existing official challenge submissions still use the established GitHub workflow."]}),c.jsxs("div",{className:"challenge-prerequisites",children:[c.jsx("strong",{children:v?"Topics:":"Prerequisites:"}),(v?m.tags:m.prerequisites).map(te=>c.jsx("span",{children:te},te))]}),m.practiceOnly&&m.prerequisites.length>0&&c.jsxs("p",{children:["Recommended prerequisites: ",m.prerequisites.join(", ")]})]}),c.jsxs("div",{className:"challenge-workspace",ref:D,style:{"--challenge-left":C+"px"},children:[c.jsxs("section",{className:"challenge-instructions",children:[c.jsxs("div",{className:"pane-header",children:[c.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(te=>c.jsx("button",{role:"tab",className:P===te?"active":"","aria-selected":P===te,onClick:()=>{Y(te),$(0)},children:te==="solve"?"Solve":"Learn"},te))}),c.jsx("span",{className:"challenge-points",children:"Practice only"})]}),c.jsxs("div",{className:"markdown-preview challenge-markdown",role:"tabpanel",children:[c.jsx("div",{dangerouslySetInnerHTML:{__html:sl(P==="solve"?J:B.steps.length?B.intro+`

`+B.steps[q]:W)}}),P==="learn"&&B.steps.length>1&&c.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[q>0&&c.jsx("button",{className:"step-link previous",onClick:()=>$(q-1),children:"Previous"}),c.jsxs("span",{children:["Step ",q+1," of ",B.steps.length]}),q<B.steps.length-1&&c.jsx("button",{className:"step-link next",onClick:()=>$(q+1),children:"Next"})]}),c.jsx(Om,{task:m,showLinks:P==="learn"})]})]}),c.jsx(vc,{axis:"columns",onDrag:z}),c.jsxs("section",{className:"challenge-editor-panel",children:[c.jsxs("div",{className:"challenge-runtime-toolbar",children:[c.jsxs("label",{className:"challenge-language-selector",children:["Language",v?c.jsx("strong",{children:"Python"}):c.jsx("select",{"aria-label":"Solution language",value:w,onChange:te=>_(te.target.value),children:dh.map(te=>c.jsx("option",{value:te,children:_g[te]},te))})]}),c.jsx("span",{children:"Live public-example checks"})]}),c.jsx(ag,{lessonId:"challenge:"+l+":"+w,task:O},l+":"+w)]})]})]})}function e1(){var X;const[l,u]=ge.useState(()=>bd()),[d,f]=Gn("designlab:course","computer-science-1"),[m,v]=Gn("designlab:theme","dark"),[k,_]=Gn("designlab:course-colors",{}),[w,C]=Gn("designlab:sidebar",!0);Gn("designlab:completed-lessons",[]);const[N,D]=ge.useState({status:"loading",grades:[],weeklyPoints:[]}),P=N.grades,Y=[],U=Ny([],P),[$,Q]=ge.useState({}),[O,z]=ge.useState({}),[W,B]=ge.useState(!0),q=ge.useMemo(()=>rs.filter(T=>T.id==="computer-science-1").map(T=>{if(T.id==="computer-science-1")return Wy(T,$[T.id]);if(T.id==="test-prep")return T;if(T.id==="capstone")return{...T,units:[],lessons:[],lessonRecords:{},publishedContent:!1,projects:[]};const E=$[T.id];return E?{...T,...E,publishedContent:!0}:{...T,units:[],lessons:[],lessonRecords:{},projects:[],contentLoadingError:O[T.id]||null}}),[$,O]),J=ge.useMemo(()=>Hy($["computer-science-1"]),[$]);ge.useEffect(()=>{let T=!0;return My().then(E=>{T&&D(E)}).catch(()=>{T&&D({status:"unavailable",grades:[],weeklyPoints:[],message:"Account lookup unavailable. No production records were changed."})}),()=>{T=!1}},[]),ge.useEffect(()=>{const T=new AbortController;let E=!0;const H=["computer-science-1"];return Promise.all(H.map(async M=>{try{return{courseId:M,data:M==="computer-science-1"?await Fy({signal:T.signal}):await Dy(M,{signal:T.signal})}}catch(ee){return{courseId:M,error:String((ee==null?void 0:ee.message)||ee)}}})).then(M=>{if(!E)return;const ee={},Ce={};for(const Ae of M)Ae.data?ee[Ae.courseId]=Ae.data:Ce[Ae.courseId]=Ae.error;Q(ee),z(Ce),B(!1)}),()=>{E=!1,T.abort()}},[]),ge.useEffect(()=>{u(bd(window.location.pathname,q,J==null?void 0:J.map(T=>T.id)))},[q,J]),Gn("designlab:students",th);const[te,ve]=Gn("designlab:journal-submissions",sy);ge.useEffect(()=>{document.documentElement.dataset.theme=m},[m]),ge.useEffect(()=>{ky(k,rs)},[k]);function Ee(T,E){!rs.some(H=>H.id===T)||!Hd(E)||_(H=>({...H&&typeof H=="object"?H:{},[T]:E.toUpperCase()}))}function Se(T){_(E=>{const H={...E&&typeof E=="object"?E:{}};return delete H[T],H})}ge.useEffect(()=>{var E;l.page==="course"&&f(l.courseId);const T=l.page==="course"?(E=kr(l.courseId))==null?void 0:E.label:l.page==="admin"?"Admin Dashboard":l.page==="teacher"?"Teacher Dashboard":l.page==="grades"?"Grades":l.page==="journals"?"Weekly Journals":l.page==="challenges"?"Challenge Bank":l.page==="challenge"?"Coding Challenge":"Your Playgrounds";document.title=`${T||"Playground"} | Ms. Whitby's Playground — React Lab`},[l.page,l.courseId,f]),ge.useEffect(()=>{const T=()=>u(bd(window.location.pathname,q,J==null?void 0:J.map(E=>E.id)));return window.addEventListener("popstate",T),window.addEventListener("hashchange",T),()=>{window.removeEventListener("popstate",T),window.removeEventListener("hashchange",T)}},[q,J]);const ie=ge.useCallback(T=>{window.location.pathname!==T&&window.history.pushState({},"",T),u(bd(window.location.pathname,q,J==null?void 0:J.map(E=>E.id))),window.scrollTo({top:0,behavior:"auto"})},[q,J]);function De(T,E){if(!T)return ie(Ql());f(T),ie(dc(T,E))}function le(T,E,H=null){ie(Tm(T,E,H))}function be(T){T==="teacher"?ie(pf()):T==="admin"?ie(Yy()):T==="journals"?ie(Vy()):T==="grades"?ie(Jy()):T==="challenges"?ie(Xl()):T==="course"?De(l.page==="course"?l.courseId:d):ie(Ql())}const A=l.page,Z=l.courseId||d;return c.jsxs("div",{className:"app-shell",children:[c.jsx(kv,{sidebarOpen:w,onToggleSidebar:()=>C(!w),onHome:()=>ie(Ql()),theme:m,setTheme:v,readOnlyMode:tl,accountLabel:(X=N.user)==null?void 0:X.handle}),c.jsxs("div",{className:ga("app-layout",!w&&"sidebar-closed"),children:[c.jsx(_v,{open:w,page:A,courseId:Z,lessonId:l.page==="course"?l.lessonId:null,setPage:be,openCourse:De,completedLessons:U,assignments:Y,grades:P,availableCourses:q,readOnlyMode:tl,onOpenProject:le}),c.jsxs("main",{className:"main-panel",children:[c.jsxs("section",{className:"cs1-integration-notice",role:"status",children:[c.jsx("strong",{children:"Computer Science I · read-only integration test"}),c.jsx("span",{children:N.status==="loading"?"Checking your existing Playground session…":N.status==="signed-in"?"Signed in as "+N.user.handle+" · Your own verified grades are shown.":N.status==="signed-out"?"Sign in on the current Playground to view your existing results.":N.message||"Could not verify your existing session."}),c.jsx("a",{href:"/playground/",children:"Open current Playground"})]}),["home","course","grades","teacher","admin","challenges","challenge"].includes(A)?A==="home"?c.jsx(Ev,{availableCourses:q,completedLessons:U,openCourse:De,openTeacher:()=>ie(pf()),openChallenges:()=>ie(Xl()),readOnlyMode:tl}):A==="course"?c.jsx(w0,{courseId:l.courseId,lessonId:l.lessonId,projectId:l.projectId,projectStepId:l.stepId,availableCourses:q,openCourse:De,openProject:le,openChallenges:T=>ie(Xl(T)),completedLessons:U,assignments:Y,grades:P,readOnlyMode:tl,onToggleLessonComplete:void 0,courseColors:k,onSetCourseColor:Ee,onResetCourseColor:Se},l.courseId):A==="grades"?c.jsx(Jk,{grades:P,assignments:Y,completedLessons:U,readOnlyMode:tl,weeklyPoints:N.weeklyPoints,accountStatus:N.status}):A==="challenges"?c.jsx(Xk,{grades:P,filterCourse:l.filterCourse,onSelect:T=>ie(mh(T)),onBrowseCourse:T=>ie(Xl(T)),catalog:J,pythonOnly:tl,loading:W,error:O["computer-science-1"]}):A==="challenge"?c.jsx(Zk,{challengeId:l.challengeId,grades:P,onBack:()=>{var T;return ie(((T=J==null?void 0:J.find(E=>E.id===l.challengeId))==null?void 0:T.kind)==="lesson"?dc("computer-science-1"):Xl())},publishedChallenge:J==null?void 0:J.find(T=>T.id===l.challengeId),pythonOnly:tl},l.challengeId):A==="journals"?c.jsx(uw,{submissions:te,setSubmissions:ve}):A==="teacher"?c.jsx(q0,{}):A==="admin"?c.jsx(ow,{}):W?c.jsxs("div",{className:"main-content route-not-found",role:"status",children:[c.jsx("h1",{children:"Loading published course materials…"}),c.jsx("p",{children:"The lesson and project links will appear once the course catalogs are loaded."})]}):c.jsxs("div",{className:"main-content route-not-found",children:[c.jsx("div",{className:"eyebrow",children:"Link not found"}),c.jsx("h1",{children:"That playground page doesn't exist."}),c.jsx("p",{children:"Check the link or return to the list of playgrounds."}),c.jsx("button",{className:"btn primary",onClick:()=>ie(Ql()),children:"See all playgrounds"})]}):c.jsxs("div",{className:"main-content",children:[c.jsx("h1",{children:"Not enabled in this test build"}),c.jsx("p",{children:"Teacher tools, journals, challenges, and submissions remain in the current Playground until their permissions and data are integrated."}),c.jsx("a",{href:"/playground/",children:"Return to current Playground"})]})]})]}),c.jsx(Cv,{})]})}Zg.createRoot(document.getElementById("root")).render(c.jsx(Gg.StrictMode,{children:c.jsx(e1,{})}));
