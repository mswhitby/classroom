var Yg=Object.defineProperty;var Vg=(l,c,d)=>c in l?Yg(l,c,{enumerable:!0,configurable:!0,writable:!0,value:d}):l[c]=d;var ln=(l,c,d)=>Vg(l,typeof c!="symbol"?c+"":c,d);(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))f(m);new MutationObserver(m=>{for(const y of m)if(y.type==="childList")for(const k of y.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function d(m){const y={};return m.integrity&&(y.integrity=m.integrity),m.referrerPolicy&&(y.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?y.credentials="include":m.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function f(m){if(m.ep)return;m.ep=!0;const y=d(m);fetch(m.href,y)}})();function Nm(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var zp={exports:{}},Vu={},Fp={exports:{}},Lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lf;function Jg(){if(lf)return Lt;lf=1;var l=Symbol.for("react.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),k=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),z=Symbol.iterator;function N(D){return D===null||typeof D!="object"?null:(D=z&&D[z]||D["@@iterator"],typeof D=="function"?D:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,U={};function Z(D,Q,Se){this.props=D,this.context=Q,this.refs=U,this.updater=Se||Y}Z.prototype.isReactComponent={},Z.prototype.setState=function(D,Q){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Q,"setState")},Z.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function O(){}O.prototype=Z.prototype;function F(D,Q,Se){this.props=D,this.context=Q,this.refs=U,this.updater=Se||Y}var B=F.prototype=new O;B.constructor=F,H(B,Z.prototype),B.isPureReactComponent=!0;var $=Array.isArray,q=Object.prototype.hasOwnProperty,ce={current:null},V={key:!0,ref:!0,__self:!0,__source:!0};function le(D,Q,Se){var Ae,$e={},Te=null,Oe=null;if(Q!=null)for(Ae in Q.ref!==void 0&&(Oe=Q.ref),Q.key!==void 0&&(Te=""+Q.key),Q)q.call(Q,Ae)&&!V.hasOwnProperty(Ae)&&($e[Ae]=Q[Ae]);var qe=arguments.length-2;if(qe===1)$e.children=Se;else if(1<qe){for(var Ie=Array(qe),et=0;et<qe;et++)Ie[et]=arguments[et+2];$e.children=Ie}if(D&&D.defaultProps)for(Ae in qe=D.defaultProps,qe)$e[Ae]===void 0&&($e[Ae]=qe[Ae]);return{$$typeof:l,type:D,key:Te,ref:Oe,props:$e,_owner:ce.current}}function Pe(D,Q){return{$$typeof:l,type:D.type,key:Q,ref:D.ref,props:D.props,_owner:D._owner}}function we(D){return typeof D=="object"&&D!==null&&D.$$typeof===l}function oe(D){var Q={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Se){return Q[Se]})}var Fe=/\/+/g;function re(D,Q){return typeof D=="object"&&D!==null&&D.key!=null?oe(""+D.key):Q.toString(36)}function be(D,Q,Se,Ae,$e){var Te=typeof D;(Te==="undefined"||Te==="boolean")&&(D=null);var Oe=!1;if(D===null)Oe=!0;else switch(Te){case"string":case"number":Oe=!0;break;case"object":switch(D.$$typeof){case l:case c:Oe=!0}}if(Oe)return Oe=D,$e=$e(Oe),D=Ae===""?"."+re(Oe,0):Ae,$($e)?(Se="",D!=null&&(Se=D.replace(Fe,"$&/")+"/"),be($e,Q,Se,"",function(et){return et})):$e!=null&&(we($e)&&($e=Pe($e,Se+(!$e.key||Oe&&Oe.key===$e.key?"":(""+$e.key).replace(Fe,"$&/")+"/")+D)),Q.push($e)),1;if(Oe=0,Ae=Ae===""?".":Ae+":",$(D))for(var qe=0;qe<D.length;qe++){Te=D[qe];var Ie=Ae+re(Te,qe);Oe+=be(Te,Q,Se,Ie,$e)}else if(Ie=N(D),typeof Ie=="function")for(D=Ie.call(D),qe=0;!(Te=D.next()).done;)Te=Te.value,Ie=Ae+re(Te,qe++),Oe+=be(Te,Q,Se,Ie,$e);else if(Te==="object")throw Q=String(D),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Oe}function L(D,Q,Se){if(D==null)return D;var Ae=[],$e=0;return be(D,Ae,"","",function(Te){return Q.call(Se,Te,$e++)}),Ae}function ee(D){if(D._status===-1){var Q=D._result;Q=Q(),Q.then(function(Se){(D._status===0||D._status===-1)&&(D._status=1,D._result=Se)},function(Se){(D._status===0||D._status===-1)&&(D._status=2,D._result=Se)}),D._status===-1&&(D._status=0,D._result=Q)}if(D._status===1)return D._result.default;throw D._result}var X={current:null},A={transition:null},P={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:A,ReactCurrentOwner:ce};function M(){throw Error("act(...) is not supported in production builds of React.")}return Lt.Children={map:L,forEach:function(D,Q,Se){L(D,function(){Q.apply(this,arguments)},Se)},count:function(D){var Q=0;return L(D,function(){Q++}),Q},toArray:function(D){return L(D,function(Q){return Q})||[]},only:function(D){if(!we(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},Lt.Component=Z,Lt.Fragment=d,Lt.Profiler=m,Lt.PureComponent=F,Lt.StrictMode=f,Lt.Suspense=w,Lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=P,Lt.act=M,Lt.cloneElement=function(D,Q,Se){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var Ae=H({},D.props),$e=D.key,Te=D.ref,Oe=D._owner;if(Q!=null){if(Q.ref!==void 0&&(Te=Q.ref,Oe=ce.current),Q.key!==void 0&&($e=""+Q.key),D.type&&D.type.defaultProps)var qe=D.type.defaultProps;for(Ie in Q)q.call(Q,Ie)&&!V.hasOwnProperty(Ie)&&(Ae[Ie]=Q[Ie]===void 0&&qe!==void 0?qe[Ie]:Q[Ie])}var Ie=arguments.length-2;if(Ie===1)Ae.children=Se;else if(1<Ie){qe=Array(Ie);for(var et=0;et<Ie;et++)qe[et]=arguments[et+2];Ae.children=qe}return{$$typeof:l,type:D.type,key:$e,ref:Te,props:Ae,_owner:Oe}},Lt.createContext=function(D){return D={$$typeof:k,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:y,_context:D},D.Consumer=D},Lt.createElement=le,Lt.createFactory=function(D){var Q=le.bind(null,D);return Q.type=D,Q},Lt.createRef=function(){return{current:null}},Lt.forwardRef=function(D){return{$$typeof:C,render:D}},Lt.isValidElement=we,Lt.lazy=function(D){return{$$typeof:T,_payload:{_status:-1,_result:D},_init:ee}},Lt.memo=function(D,Q){return{$$typeof:S,type:D,compare:Q===void 0?null:Q}},Lt.startTransition=function(D){var Q=A.transition;A.transition={};try{D()}finally{A.transition=Q}},Lt.unstable_act=M,Lt.useCallback=function(D,Q){return X.current.useCallback(D,Q)},Lt.useContext=function(D){return X.current.useContext(D)},Lt.useDebugValue=function(){},Lt.useDeferredValue=function(D){return X.current.useDeferredValue(D)},Lt.useEffect=function(D,Q){return X.current.useEffect(D,Q)},Lt.useId=function(){return X.current.useId()},Lt.useImperativeHandle=function(D,Q,Se){return X.current.useImperativeHandle(D,Q,Se)},Lt.useInsertionEffect=function(D,Q){return X.current.useInsertionEffect(D,Q)},Lt.useLayoutEffect=function(D,Q){return X.current.useLayoutEffect(D,Q)},Lt.useMemo=function(D,Q){return X.current.useMemo(D,Q)},Lt.useReducer=function(D,Q,Se){return X.current.useReducer(D,Q,Se)},Lt.useRef=function(D){return X.current.useRef(D)},Lt.useState=function(D){return X.current.useState(D)},Lt.useSyncExternalStore=function(D,Q,Se){return X.current.useSyncExternalStore(D,Q,Se)},Lt.useTransition=function(){return X.current.useTransition()},Lt.version="18.3.1",Lt}var uf;function vh(){return uf||(uf=1,Fp.exports=Jg()),Fp.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cf;function Xg(){if(cf)return Vu;cf=1;var l=vh(),c=Symbol.for("react.element"),d=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,m=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y={key:!0,ref:!0,__self:!0,__source:!0};function k(C,w,S){var T,z={},N=null,Y=null;S!==void 0&&(N=""+S),w.key!==void 0&&(N=""+w.key),w.ref!==void 0&&(Y=w.ref);for(T in w)f.call(w,T)&&!y.hasOwnProperty(T)&&(z[T]=w[T]);if(C&&C.defaultProps)for(T in w=C.defaultProps,w)z[T]===void 0&&(z[T]=w[T]);return{$$typeof:c,type:C,key:N,ref:Y,props:z,_owner:m.current}}return Vu.Fragment=d,Vu.jsx=k,Vu.jsxs=k,Vu}var df;function Qg(){return df||(df=1,zp.exports=Xg()),zp.exports}var u=Qg(),me=vh();const Zg=Nm(me);var wd={},Wp={exports:{}},ei={},Hp={exports:{}},Bp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pf;function ey(){return pf||(pf=1,(function(l){function c(A,P){var M=A.length;A.push(P);e:for(;0<M;){var D=M-1>>>1,Q=A[D];if(0<m(Q,P))A[D]=P,A[M]=Q,M=D;else break e}}function d(A){return A.length===0?null:A[0]}function f(A){if(A.length===0)return null;var P=A[0],M=A.pop();if(M!==P){A[0]=M;e:for(var D=0,Q=A.length,Se=Q>>>1;D<Se;){var Ae=2*(D+1)-1,$e=A[Ae],Te=Ae+1,Oe=A[Te];if(0>m($e,M))Te<Q&&0>m(Oe,$e)?(A[D]=Oe,A[Te]=M,D=Te):(A[D]=$e,A[Ae]=M,D=Ae);else if(Te<Q&&0>m(Oe,M))A[D]=Oe,A[Te]=M,D=Te;else break e}}return P}function m(A,P){var M=A.sortIndex-P.sortIndex;return M!==0?M:A.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var y=performance;l.unstable_now=function(){return y.now()}}else{var k=Date,C=k.now();l.unstable_now=function(){return k.now()-C}}var w=[],S=[],T=1,z=null,N=3,Y=!1,H=!1,U=!1,Z=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function B(A){for(var P=d(S);P!==null;){if(P.callback===null)f(S);else if(P.startTime<=A)f(S),P.sortIndex=P.expirationTime,c(w,P);else break;P=d(S)}}function $(A){if(U=!1,B(A),!H)if(d(w)!==null)H=!0,ee(q);else{var P=d(S);P!==null&&X($,P.startTime-A)}}function q(A,P){H=!1,U&&(U=!1,O(le),le=-1),Y=!0;var M=N;try{for(B(P),z=d(w);z!==null&&(!(z.expirationTime>P)||A&&!oe());){var D=z.callback;if(typeof D=="function"){z.callback=null,N=z.priorityLevel;var Q=D(z.expirationTime<=P);P=l.unstable_now(),typeof Q=="function"?z.callback=Q:z===d(w)&&f(w),B(P)}else f(w);z=d(w)}if(z!==null)var Se=!0;else{var Ae=d(S);Ae!==null&&X($,Ae.startTime-P),Se=!1}return Se}finally{z=null,N=M,Y=!1}}var ce=!1,V=null,le=-1,Pe=5,we=-1;function oe(){return!(l.unstable_now()-we<Pe)}function Fe(){if(V!==null){var A=l.unstable_now();we=A;var P=!0;try{P=V(!0,A)}finally{P?re():(ce=!1,V=null)}}else ce=!1}var re;if(typeof F=="function")re=function(){F(Fe)};else if(typeof MessageChannel<"u"){var be=new MessageChannel,L=be.port2;be.port1.onmessage=Fe,re=function(){L.postMessage(null)}}else re=function(){Z(Fe,0)};function ee(A){V=A,ce||(ce=!0,re())}function X(A,P){le=Z(function(){A(l.unstable_now())},P)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(A){A.callback=null},l.unstable_continueExecution=function(){H||Y||(H=!0,ee(q))},l.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Pe=0<A?Math.floor(1e3/A):5},l.unstable_getCurrentPriorityLevel=function(){return N},l.unstable_getFirstCallbackNode=function(){return d(w)},l.unstable_next=function(A){switch(N){case 1:case 2:case 3:var P=3;break;default:P=N}var M=N;N=P;try{return A()}finally{N=M}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(A,P){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var M=N;N=A;try{return P()}finally{N=M}},l.unstable_scheduleCallback=function(A,P,M){var D=l.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?D+M:D):M=D,A){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=M+Q,A={id:T++,callback:P,priorityLevel:A,startTime:M,expirationTime:Q,sortIndex:-1},M>D?(A.sortIndex=M,c(S,A),d(w)===null&&A===d(S)&&(U?(O(le),le=-1):U=!0,X($,M-D))):(A.sortIndex=Q,c(w,A),H||Y||(H=!0,ee(q))),A},l.unstable_shouldYield=oe,l.unstable_wrapCallback=function(A){var P=N;return function(){var M=N;N=P;try{return A.apply(this,arguments)}finally{N=M}}}})(Bp)),Bp}var hf;function ty(){return hf||(hf=1,Hp.exports=ey()),Hp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ff;function ny(){if(ff)return ei;ff=1;var l=vh(),c=ty();function d(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,m={};function y(t,r){k(t,r),k(t+"Capture",r)}function k(t,r){for(m[t]=r,t=0;t<r.length;t++)f.add(r[t])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},z={};function N(t){return w.call(z,t)?!0:w.call(T,t)?!1:S.test(t)?z[t]=!0:(T[t]=!0,!1)}function Y(t,r,o,p){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return p?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function H(t,r,o,p){if(r===null||typeof r>"u"||Y(t,r,o,p))return!0;if(p)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function U(t,r,o,p,g,x,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=p,this.attributeNamespace=g,this.mustUseProperty=o,this.propertyName=t,this.type=r,this.sanitizeURL=x,this.removeEmptyString=R}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Z[t]=new U(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];Z[r]=new U(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){Z[t]=new U(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Z[t]=new U(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Z[t]=new U(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){Z[t]=new U(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){Z[t]=new U(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){Z[t]=new U(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){Z[t]=new U(t,5,!1,t.toLowerCase(),null,!1,!1)});var O=/[\-:]([a-z])/g;function F(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(O,F);Z[r]=new U(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(O,F);Z[r]=new U(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(O,F);Z[r]=new U(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){Z[t]=new U(t,1,!1,t.toLowerCase(),null,!1,!1)}),Z.xlinkHref=new U("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){Z[t]=new U(t,1,!1,t.toLowerCase(),null,!0,!0)});function B(t,r,o,p){var g=Z.hasOwnProperty(r)?Z[r]:null;(g!==null?g.type!==0:p||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(H(r,o,g,p)&&(o=null),p||g===null?N(r)&&(o===null?t.removeAttribute(r):t.setAttribute(r,""+o)):g.mustUseProperty?t[g.propertyName]=o===null?g.type===3?!1:"":o:(r=g.attributeName,p=g.attributeNamespace,o===null?t.removeAttribute(r):(g=g.type,o=g===3||g===4&&o===!0?"":""+o,p?t.setAttributeNS(p,r,o):t.setAttribute(r,o))))}var $=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),ce=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),le=Symbol.for("react.strict_mode"),Pe=Symbol.for("react.profiler"),we=Symbol.for("react.provider"),oe=Symbol.for("react.context"),Fe=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),be=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),A=Symbol.iterator;function P(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var M=Object.assign,D;function Q(t){if(D===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);D=r&&r[1]||""}return`
`+D+t}var Se=!1;function Ae(t,r){if(!t||Se)return"";Se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ye){var p=ye}Reflect.construct(t,[],r)}else{try{r.call()}catch(ye){p=ye}t.call(r.prototype)}else{try{throw Error()}catch(ye){p=ye}t()}}catch(ye){if(ye&&p&&typeof ye.stack=="string"){for(var g=ye.stack.split(`
`),x=p.stack.split(`
`),R=g.length-1,J=x.length-1;1<=R&&0<=J&&g[R]!==x[J];)J--;for(;1<=R&&0<=J;R--,J--)if(g[R]!==x[J]){if(R!==1||J!==1)do if(R--,J--,0>J||g[R]!==x[J]){var te=`
`+g[R].replace(" at new "," at ");return t.displayName&&te.includes("<anonymous>")&&(te=te.replace("<anonymous>",t.displayName)),te}while(1<=R&&0<=J);break}}}finally{Se=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?Q(t):""}function $e(t){switch(t.tag){case 5:return Q(t.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return t=Ae(t.type,!1),t;case 11:return t=Ae(t.type.render,!1),t;case 1:return t=Ae(t.type,!0),t;default:return""}}function Te(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ce:return"Portal";case Pe:return"Profiler";case le:return"StrictMode";case re:return"Suspense";case be:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case oe:return(t.displayName||"Context")+".Consumer";case we:return(t._context.displayName||"Context")+".Provider";case Fe:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case L:return r=t.displayName||null,r!==null?r:Te(t.type)||"Memo";case ee:r=t._payload,t=t._init;try{return Te(t(r))}catch{}}return null}function Oe(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(r);case 8:return r===le?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function qe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function et(t){var r=Ie(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),p=""+t[r];if(!t.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var g=o.get,x=o.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return g.call(this)},set:function(R){p=""+R,x.call(this,R)}}),Object.defineProperty(t,r,{enumerable:o.enumerable}),{getValue:function(){return p},setValue:function(R){p=""+R},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Ge(t){t._valueTracker||(t._valueTracker=et(t))}function Wt(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var o=r.getValue(),p="";return t&&(p=Ie(t)?t.checked?"true":"false":t.value),t=p,t!==o?(r.setValue(t),!0):!1}function Yt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ut(t,r){var o=r.checked;return M({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function jt(t,r){var o=r.defaultValue==null?"":r.defaultValue,p=r.checked!=null?r.checked:r.defaultChecked;o=qe(r.value!=null?r.value:o),t._wrapperState={initialChecked:p,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function tt(t,r){r=r.checked,r!=null&&B(t,"checked",r,!1)}function nt(t,r){tt(t,r);var o=qe(r.value),p=r.type;if(o!=null)p==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(p==="submit"||p==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?ct(t,r.type,o):r.hasOwnProperty("defaultValue")&&ct(t,r.type,qe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function ot(t,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var p=r.type;if(!(p!=="submit"&&p!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,o||r===t.value||(t.value=r),t.defaultValue=r}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function ct(t,r,o){(r!=="number"||Yt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Xe=Array.isArray;function rt(t,r,o,p){if(t=t.options,r){r={};for(var g=0;g<o.length;g++)r["$"+o[g]]=!0;for(o=0;o<t.length;o++)g=r.hasOwnProperty("$"+t[o].value),t[o].selected!==g&&(t[o].selected=g),g&&p&&(t[o].defaultSelected=!0)}else{for(o=""+qe(o),r=null,g=0;g<t.length;g++){if(t[g].value===o){t[g].selected=!0,p&&(t[g].defaultSelected=!0);return}r!==null||t[g].disabled||(r=t[g])}r!==null&&(r.selected=!0)}}function ue(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(d(91));return M({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ke(t,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(d(92));if(Xe(o)){if(1<o.length)throw Error(d(93));o=o[0]}r=o}r==null&&(r=""),o=r}t._wrapperState={initialValue:qe(o)}}function ge(t,r){var o=qe(r.value),p=qe(r.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),r.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),p!=null&&(t.defaultValue=""+p)}function St(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function Ke(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dt(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?Ke(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ze,Ct=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,p,g){MSApp.execUnsafeLocalFunction(function(){return t(r,o,p,g)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(Ze=Ze||document.createElement("div"),Ze.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ze.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function yt(t,r){if(r){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=r;return}}t.textContent=r}var Kt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nn=["Webkit","ms","Moz","O"];Object.keys(Kt).forEach(function(t){Nn.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),Kt[r]=Kt[t]})});function Zn(t,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||Kt.hasOwnProperty(t)&&Kt[t]?(""+r).trim():r+"px"}function Lr(t,r){t=t.style;for(var o in r)if(r.hasOwnProperty(o)){var p=o.indexOf("--")===0,g=Zn(o,r[o],p);o==="float"&&(o="cssFloat"),p?t.setProperty(o,g):t[o]=g}}var Ar=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yi(t,r){if(r){if(Ar[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(d(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(d(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(d(61))}if(r.style!=null&&typeof r.style!="object")throw Error(d(62))}}function kt(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rr=null;function st(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var dr=null,nn=null,zt=null;function Vt(t){if(t=fn(t)){if(typeof dr!="function")throw Error(d(280));var r=t.stateNode;r&&(r=bn(r),dr(t.stateNode,t.type,r))}}function er(t){nn?zt?zt.push(t):zt=[t]:nn=t}function On(){if(nn){var t=nn,r=zt;if(zt=nn=null,Vt(t),r)for(t=0;t<r.length;t++)Vt(r[t])}}function vn(t,r){return t(r)}function Qt(){}var pr=!1;function un(t,r,o){if(pr)return t(r,o);pr=!0;try{return vn(t,r,o)}finally{pr=!1,(nn!==null||zt!==null)&&(Qt(),On())}}function hr(t,r){var o=t.stateNode;if(o===null)return null;var p=bn(o);if(p===null)return null;o=p[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(p=!p.disabled)||(t=t.type,p=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!p;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(d(231,r,typeof o));return o}var vi=!1;if(C)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){vi=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{vi=!1}function wa(t,r,o,p,g,x,R,J,te){var ye=Array.prototype.slice.call(arguments,3);try{r.apply(o,ye)}catch(Re){this.onError(Re)}}var Ir=!1,$r=null,Or=!1,Sn=null,Dn={onError:function(t){Ir=!0,$r=t}};function Kr(t,r,o,p,g,x,R,J,te){Ir=!1,$r=null,wa.apply(Dn,arguments)}function Os(t,r,o,p,g,x,R,J,te){if(Kr.apply(this,arguments),Ir){if(Ir){var ye=$r;Ir=!1,$r=null}else throw Error(d(198));Or||(Or=!0,Sn=ye)}}function Mn(t){var r=t,o=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(o=r.return),t=r.return;while(t)}return r.tag===3?o:null}function ka(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function ni(t){if(Mn(t)!==t)throw Error(d(188))}function Dr(t){var r=t.alternate;if(!r){if(r=Mn(t),r===null)throw Error(d(188));return r!==t?null:t}for(var o=t,p=r;;){var g=o.return;if(g===null)break;var x=g.alternate;if(x===null){if(p=g.return,p!==null){o=p;continue}break}if(g.child===x.child){for(x=g.child;x;){if(x===o)return ni(g),t;if(x===p)return ni(g),r;x=x.sibling}throw Error(d(188))}if(o.return!==p.return)o=g,p=x;else{for(var R=!1,J=g.child;J;){if(J===o){R=!0,o=g,p=x;break}if(J===p){R=!0,p=g,o=x;break}J=J.sibling}if(!R){for(J=x.child;J;){if(J===o){R=!0,o=x,p=g;break}if(J===p){R=!0,p=x,o=g;break}J=J.sibling}if(!R)throw Error(d(189))}}if(o.alternate!==p)throw Error(d(190))}if(o.tag!==3)throw Error(d(188));return o.stateNode.current===o?t:r}function sr(t){return t=Dr(t),t!==null?xi(t):null}function xi(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=xi(t);if(r!==null)return r;t=t.sibling}return null}var zi=c.unstable_scheduleCallback,Sr=c.unstable_cancelCallback,bi=c.unstable_shouldYield,as=c.unstable_requestPaint,mt=c.unstable_now,ri=c.unstable_getCurrentPriorityLevel,Mr=c.unstable_ImmediatePriority,Zt=c.unstable_UserBlockingPriority,Ve=c.unstable_NormalPriority,_r=c.unstable_LowPriority,Fi=c.unstable_IdlePriority,zn=null,E=null;function K(t){if(E&&typeof E.onCommitFiberRoot=="function")try{E.onCommitFiberRoot(zn,t,void 0,(t.current.flags&128)===128)}catch{}}var xe=Math.clz32?Math.clz32:Ue,Ne=Math.log,pe=Math.LN2;function Ue(t){return t>>>=0,t===0?32:31-(Ne(t)/pe|0)|0}var Nt=64,qt=4194304;function hn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function zr(t,r){var o=t.pendingLanes;if(o===0)return 0;var p=0,g=t.suspendedLanes,x=t.pingedLanes,R=o&268435455;if(R!==0){var J=R&~g;J!==0?p=hn(J):(x&=R,x!==0&&(p=hn(x)))}else R=o&~g,R!==0?p=hn(R):x!==0&&(p=hn(x));if(p===0)return 0;if(r!==0&&r!==p&&(r&g)===0&&(g=p&-p,x=r&-r,g>=x||g===16&&(x&4194240)!==0))return r;if((p&4)!==0&&(p|=o&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=p;0<r;)o=31-xe(r),g=1<<o,p|=t[o],r&=~g;return p}function Sa(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(t,r){for(var o=t.suspendedLanes,p=t.pingedLanes,g=t.expirationTimes,x=t.pendingLanes;0<x;){var R=31-xe(x),J=1<<R,te=g[R];te===-1?((J&o)===0||(J&p)!==0)&&(g[R]=Sa(J,r)):te<=r&&(t.expiredLanes|=J),x&=~J}}function go(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function _a(){var t=Nt;return Nt<<=1,(Nt&4194240)===0&&(Nt=64),t}function wi(t){for(var r=[],o=0;31>o;o++)r.push(t);return r}function tr(t,r,o){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-xe(r),t[r]=o}function cl(t,r){var o=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var p=t.eventTimes;for(t=t.expirationTimes;0<o;){var g=31-xe(o),x=1<<g;r[g]=0,p[g]=-1,t[g]=-1,o&=~x}}function Ca(t,r){var o=t.entangledLanes|=r;for(t=t.entanglements;o;){var p=31-xe(o),g=1<<p;g&r|t[p]&r&&(t[p]|=r),o&=~g}}var At=0;function Ds(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var ja,Ms,Ta,os,ls,us=!1,Na=[],ki=null,ii=null,En=null,Si=new Map,cs=new Map,Vn=[],si="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fr(t,r){switch(t){case"focusin":case"focusout":ki=null;break;case"dragenter":case"dragleave":ii=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":Si.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":cs.delete(r.pointerId)}}function zs(t,r,o,p,g,x){return t===null||t.nativeEvent!==x?(t={blockedOn:r,domEventName:o,eventSystemFlags:p,nativeEvent:x,targetContainers:[g]},r!==null&&(r=fn(r),r!==null&&Ms(r)),t):(t.eventSystemFlags|=p,r=t.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),t)}function eu(t,r,o,p,g){switch(r){case"focusin":return ki=zs(ki,t,r,o,p,g),!0;case"dragenter":return ii=zs(ii,t,r,o,p,g),!0;case"mouseover":return En=zs(En,t,r,o,p,g),!0;case"pointerover":var x=g.pointerId;return Si.set(x,zs(Si.get(x)||null,t,r,o,p,g)),!0;case"gotpointercapture":return x=g.pointerId,cs.set(x,zs(cs.get(x)||null,t,r,o,p,g)),!0}return!1}function Fs(t){var r=Pn(t.target);if(r!==null){var o=Mn(r);if(o!==null){if(r=o.tag,r===13){if(r=ka(o),r!==null){t.blockedOn=r,ls(t.priority,function(){Ta(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ds(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var o=Bs(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var p=new o.constructor(o.type,o);Rr=p,o.target.dispatchEvent(p),Rr=null}else return r=fn(o),r!==null&&Ms(r),t.blockedOn=o,!1;r.shift()}return!0}function Ea(t,r,o){ds(t)&&o.delete(r)}function Ws(){us=!1,ki!==null&&ds(ki)&&(ki=null),ii!==null&&ds(ii)&&(ii=null),En!==null&&ds(En)&&(En=null),Si.forEach(Ea),cs.forEach(Ea)}function ps(t,r){t.blockedOn===r&&(t.blockedOn=null,us||(us=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Ws)))}function Wi(t){function r(g){return ps(g,t)}if(0<Na.length){ps(Na[0],t);for(var o=1;o<Na.length;o++){var p=Na[o];p.blockedOn===t&&(p.blockedOn=null)}}for(ki!==null&&ps(ki,t),ii!==null&&ps(ii,t),En!==null&&ps(En,t),Si.forEach(r),cs.forEach(r),o=0;o<Vn.length;o++)p=Vn[o],p.blockedOn===t&&(p.blockedOn=null);for(;0<Vn.length&&(o=Vn[0],o.blockedOn===null);)Fs(o),o.blockedOn===null&&Vn.shift()}var ai=$.ReactCurrentBatchConfig,_i=!0;function yo(t,r,o,p){var g=At,x=ai.transition;ai.transition=null;try{At=1,Hs(t,r,o,p)}finally{At=g,ai.transition=x}}function dl(t,r,o,p){var g=At,x=ai.transition;ai.transition=null;try{At=4,Hs(t,r,o,p)}finally{At=g,ai.transition=x}}function Hs(t,r,o,p){if(_i){var g=Bs(t,r,o,p);if(g===null)mu(t,r,p,Hi,o),Fr(t,p);else if(eu(g,t,r,o,p))p.stopPropagation();else if(Fr(t,p),r&4&&-1<si.indexOf(t)){for(;g!==null;){var x=fn(g);if(x!==null&&ja(x),x=Bs(t,r,o,p),x===null&&mu(t,r,p,Hi,o),x===g)break;g=x}g!==null&&p.stopPropagation()}else mu(t,r,p,null,o)}}var Hi=null;function Bs(t,r,o,p){if(Hi=null,t=st(p),t=Pn(t),t!==null)if(r=Mn(t),r===null)t=null;else if(o=r.tag,o===13){if(t=ka(r),t!==null)return t;t=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return Hi=t,null}function Us(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ri()){case Mr:return 1;case Zt:return 4;case Ve:case _r:return 16;case Fi:return 536870912;default:return 16}default:return 16}}var xn=null,vo=null,We=null;function I(){if(We)return We;var t,r=vo,o=r.length,p,g="value"in xn?xn.value:xn.textContent,x=g.length;for(t=0;t<o&&r[t]===g[t];t++);var R=o-t;for(p=1;p<=R&&r[o-p]===g[x-p];p++);return We=g.slice(t,1<p?1-p:void 0)}function ie(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function he(){return!0}function _e(){return!1}function ze(t){function r(o,p,g,x,R){this._reactName=o,this._targetInst=g,this.type=p,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var J in t)t.hasOwnProperty(J)&&(o=t[J],this[J]=o?o(x):x[J]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?he:_e,this.isPropagationStopped=_e,this}return M(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=he)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=he)},persist:function(){},isPersistent:he}),r}var it={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ut=ze(it),Tt=M({},it,{view:0,detail:0}),oi=ze(Tt),Cr,jr,Wr,Jt=M({},Tt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wr&&(Wr&&t.type==="mousemove"?(Cr=t.screenX-Wr.screenX,jr=t.screenY-Wr.screenY):jr=Cr=0,Wr=t),Cr)},movementY:function(t){return"movementY"in t?t.movementY:jr}}),Bi=ze(Jt),tp=M({},Jt,{dataTransfer:0}),np=ze(tp),rp=M({},Tt,{relatedTarget:0}),tu=ze(rp),kc=M({},it,{animationName:0,elapsedTime:0,pseudoElement:0}),ip=ze(kc),Sc=M({},it,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pl=ze(Sc),Pa=M({},it,{data:0}),_c=ze(Pa),sp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ap={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xo={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fn(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=xo[t])?!!r[t]:!1}function nu(){return Fn}var Cc=M({},Tt,{key:function(t){if(t.key){var r=sp[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=ie(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ap[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nu,charCode:function(t){return t.type==="keypress"?ie(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ie(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),bo=ze(Cc),op=M({},Jt,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ru=ze(op),lp=M({},Tt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nu}),iu=ze(lp),jc=M({},it,{propertyName:0,elapsedTime:0,pseudoElement:0}),up=ze(jc),cp=M({},Jt,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Tc=ze(cp),Nc=[9,13,27,32],su=C&&"CompositionEvent"in window,Ui=null;C&&"documentMode"in document&&(Ui=document.documentMode);var qi=C&&"TextEvent"in window&&!Ui,wo=C&&(!su||Ui&&8<Ui&&11>=Ui),hl=" ",au=!1;function li(t,r){switch(t){case"keyup":return Nc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hs(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function dp(t,r){switch(t){case"compositionend":return hs(r);case"keypress":return r.which!==32?null:(au=!0,hl);case"textInput":return t=r.data,t===hl&&au?null:t;default:return null}}function Ec(t,r){if(fs)return t==="compositionend"||!su&&li(t,r)?(t=I(),We=vo=xn=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return wo&&r.locale!=="ko"?null:r.data;default:return null}}var pp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ou(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!pp[t.type]:r==="textarea"}function fl(t,r,o,p){er(p),r=Da(r,"onChange"),0<r.length&&(o=new ut("onChange","change",null,o,p),t.push({event:o,listeners:r}))}var Ci=null,Tr=null;function Pc(t){_l(t,0)}function ko(t){var r=Cn(t);if(Wt(r))return t}function hp(t,r){if(t==="change")return r}var Lc=!1;if(C){var lu;if(C){var ml="oninput"in document;if(!ml){var uu=document.createElement("div");uu.setAttribute("oninput","return;"),ml=typeof uu.oninput=="function"}lu=ml}else lu=!1;Lc=lu&&(!document.documentMode||9<document.documentMode)}function La(){Ci&&(Ci.detachEvent("onpropertychange",cu),Tr=Ci=null)}function cu(t){if(t.propertyName==="value"&&ko(Tr)){var r=[];fl(r,Tr,t,st(t)),un(Pc,r)}}function Ac(t,r,o){t==="focusin"?(La(),Ci=r,Tr=o,Ci.attachEvent("onpropertychange",cu)):t==="focusout"&&La()}function du(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ko(Tr)}function gl(t,r){if(t==="click")return ko(r)}function Rc(t,r){if(t==="input"||t==="change")return ko(r)}function yl(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var _n=typeof Object.is=="function"?Object.is:yl;function Aa(t,r){if(_n(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var o=Object.keys(t),p=Object.keys(r);if(o.length!==p.length)return!1;for(p=0;p<o.length;p++){var g=o[p];if(!w.call(r,g)||!_n(t[g],r[g]))return!1}return!0}function vl(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function xl(t,r){var o=vl(t);t=0;for(var p;o;){if(o.nodeType===3){if(p=t+o.textContent.length,t<=r&&p>=r)return{node:o,offset:r-t};t=p}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=vl(o)}}function pu(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?pu(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function hu(){for(var t=window,r=Yt();r instanceof t.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)t=r.contentWindow;else break;r=Yt(t.document)}return r}function So(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function fp(t){var r=hu(),o=t.focusedElem,p=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&pu(o.ownerDocument.documentElement,o)){if(p!==null&&So(o)){if(r=p.start,t=p.end,t===void 0&&(t=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(t,o.value.length);else if(t=(r=o.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var g=o.textContent.length,x=Math.min(p.start,g);p=p.end===void 0?x:Math.min(p.end,g),!t.extend&&x>p&&(g=p,p=x,x=g),g=xl(o,x);var R=xl(o,p);g&&R&&(t.rangeCount!==1||t.anchorNode!==g.node||t.anchorOffset!==g.offset||t.focusNode!==R.node||t.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),t.removeAllRanges(),x>p?(t.addRange(r),t.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),t.addRange(r)))}}for(r=[],t=o;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)t=r[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var mp=C&&"documentMode"in document&&11>=document.documentMode,Ra=null,$i=null,ji=null,ms=!1;function bl(t,r,o){var p=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ms||Ra==null||Ra!==Yt(p)||(p=Ra,"selectionStart"in p&&So(p)?p={start:p.selectionStart,end:p.selectionEnd}:(p=(p.ownerDocument&&p.ownerDocument.defaultView||window).getSelection(),p={anchorNode:p.anchorNode,anchorOffset:p.anchorOffset,focusNode:p.focusNode,focusOffset:p.focusOffset}),ji&&Aa(ji,p)||(ji=p,p=Da($i,"onSelect"),0<p.length&&(r=new ut("onSelect","select",null,r,o),t.push({event:r,listeners:p}),r.target=Ra)))}function Ia(t,r){var o={};return o[t.toLowerCase()]=r.toLowerCase(),o["Webkit"+t]="webkit"+r,o["Moz"+t]="moz"+r,o}var qs={animationend:Ia("Animation","AnimationEnd"),animationiteration:Ia("Animation","AnimationIteration"),animationstart:Ia("Animation","AnimationStart"),transitionend:Ia("Transition","TransitionEnd")},_o={},gs={};C&&(gs=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Ti(t){if(_o[t])return _o[t];if(!qs[t])return t;var r=qs[t],o;for(o in r)if(r.hasOwnProperty(o)&&o in gs)return _o[t]=r[o];return t}var ar=Ti("animationend"),Ki=Ti("animationiteration"),Gi=Ti("animationstart"),Co=Ti("transitionend"),Ic=new Map,fu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(t,r){Ic.set(t,r),y(r,[t])}for(var wl=0;wl<fu.length;wl++){var jo=fu[wl],kl=jo.toLowerCase(),gp=jo[0].toUpperCase()+jo.slice(1);Gr(kl,"on"+gp)}Gr(ar,"onAnimationEnd"),Gr(Ki,"onAnimationIteration"),Gr(Gi,"onAnimationStart"),Gr("dblclick","onDoubleClick"),Gr("focusin","onFocus"),Gr("focusout","onBlur"),Gr(Co,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),y("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),y("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),y("onBeforeInput",["compositionend","keypress","textInput","paste"]),y("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Oc=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function Sl(t,r,o){var p=t.type||"unknown-event";t.currentTarget=o,Os(p,r,void 0,t),t.currentTarget=null}function _l(t,r){r=(r&4)!==0;for(var o=0;o<t.length;o++){var p=t[o],g=p.event;p=p.listeners;e:{var x=void 0;if(r)for(var R=p.length-1;0<=R;R--){var J=p[R],te=J.instance,ye=J.currentTarget;if(J=J.listener,te!==x&&g.isPropagationStopped())break e;Sl(g,J,ye),x=te}else for(R=0;R<p.length;R++){if(J=p[R],te=J.instance,ye=J.currentTarget,J=J.listener,te!==x&&g.isPropagationStopped())break e;Sl(g,J,ye),x=te}}}if(Or)throw t=Sn,Or=!1,Sn=null,t}function Ht(t,r){var o=r[gu];o===void 0&&(o=r[gu]=new Set);var p=t+"__bubble";o.has(p)||(Dc(r,t,2,!1),o.add(p))}function Oa(t,r,o){var p=0;r&&(p|=4),Dc(o,t,p,r)}var To="_reactListening"+Math.random().toString(36).slice(2);function ys(t){if(!t[To]){t[To]=!0,f.forEach(function(o){o!=="selectionchange"&&(Oc.has(o)||Oa(o,!1,t),Oa(o,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[To]||(r[To]=!0,Oa("selectionchange",!1,r))}}function Dc(t,r,o,p){switch(Us(r)){case 1:var g=yo;break;case 4:g=dl;break;default:g=Hs}o=g.bind(null,r,o,t),g=void 0,!vi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),p?g!==void 0?t.addEventListener(r,o,{capture:!0,passive:g}):t.addEventListener(r,o,!0):g!==void 0?t.addEventListener(r,o,{passive:g}):t.addEventListener(r,o,!1)}function mu(t,r,o,p,g){var x=p;if((r&1)===0&&(r&2)===0&&p!==null)e:for(;;){if(p===null)return;var R=p.tag;if(R===3||R===4){var J=p.stateNode.containerInfo;if(J===g||J.nodeType===8&&J.parentNode===g)break;if(R===4)for(R=p.return;R!==null;){var te=R.tag;if((te===3||te===4)&&(te=R.stateNode.containerInfo,te===g||te.nodeType===8&&te.parentNode===g))return;R=R.return}for(;J!==null;){if(R=Pn(J),R===null)return;if(te=R.tag,te===5||te===6){p=x=R;continue e}J=J.parentNode}}p=p.return}un(function(){var ye=x,Re=st(o),De=[];e:{var Ee=Ic.get(t);if(Ee!==void 0){var Qe=ut,at=t;switch(t){case"keypress":if(ie(o)===0)break e;case"keydown":case"keyup":Qe=bo;break;case"focusin":at="focus",Qe=tu;break;case"focusout":at="blur",Qe=tu;break;case"beforeblur":case"afterblur":Qe=tu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Qe=Bi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Qe=np;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Qe=iu;break;case ar:case Ki:case Gi:Qe=ip;break;case Co:Qe=up;break;case"scroll":Qe=oi;break;case"wheel":Qe=Tc;break;case"copy":case"cut":case"paste":Qe=pl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Qe=ru}var lt=(r&4)!==0,Kn=!lt&&t==="scroll",de=lt?Ee!==null?Ee+"Capture":null:Ee;lt=[];for(var se=ye,fe;se!==null;){fe=se;var Be=fe.stateNode;if(fe.tag===5&&Be!==null&&(fe=Be,de!==null&&(Be=hr(se,de),Be!=null&&lt.push(No(se,Be,fe)))),Kn)break;se=se.return}0<lt.length&&(Ee=new Qe(Ee,at,null,o,Re),De.push({event:Ee,listeners:lt}))}}if((r&7)===0){e:{if(Ee=t==="mouseover"||t==="pointerover",Qe=t==="mouseout"||t==="pointerout",Ee&&o!==Rr&&(at=o.relatedTarget||o.fromElement)&&(Pn(at)||at[Ji]))break e;if((Qe||Ee)&&(Ee=Re.window===Re?Re:(Ee=Re.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Qe?(at=o.relatedTarget||o.toElement,Qe=ye,at=at?Pn(at):null,at!==null&&(Kn=Mn(at),at!==Kn||at.tag!==5&&at.tag!==6)&&(at=null)):(Qe=null,at=ye),Qe!==at)){if(lt=Bi,Be="onMouseLeave",de="onMouseEnter",se="mouse",(t==="pointerout"||t==="pointerover")&&(lt=ru,Be="onPointerLeave",de="onPointerEnter",se="pointer"),Kn=Qe==null?Ee:Cn(Qe),fe=at==null?Ee:Cn(at),Ee=new lt(Be,se+"leave",Qe,o,Re),Ee.target=Kn,Ee.relatedTarget=fe,Be=null,Pn(Re)===ye&&(lt=new lt(de,se+"enter",at,o,Re),lt.target=fe,lt.relatedTarget=Kn,Be=lt),Kn=Be,Qe&&at)t:{for(lt=Qe,de=at,se=0,fe=lt;fe;fe=vs(fe))se++;for(fe=0,Be=de;Be;Be=vs(Be))fe++;for(;0<se-fe;)lt=vs(lt),se--;for(;0<fe-se;)de=vs(de),fe--;for(;se--;){if(lt===de||de!==null&&lt===de.alternate)break t;lt=vs(lt),de=vs(de)}lt=null}else lt=null;Qe!==null&&Ks(De,Ee,Qe,lt,!1),at!==null&&Kn!==null&&Ks(De,Kn,at,lt,!0)}}e:{if(Ee=ye?Cn(ye):window,Qe=Ee.nodeName&&Ee.nodeName.toLowerCase(),Qe==="select"||Qe==="input"&&Ee.type==="file")var ht=hp;else if(ou(Ee))if(Lc)ht=Rc;else{ht=du;var vt=Ac}else(Qe=Ee.nodeName)&&Qe.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(ht=gl);if(ht&&(ht=ht(t,ye))){fl(De,ht,o,Re);break e}vt&&vt(t,Ee,ye),t==="focusout"&&(vt=Ee._wrapperState)&&vt.controlled&&Ee.type==="number"&&ct(Ee,"number",Ee.value)}switch(vt=ye?Cn(ye):window,t){case"focusin":(ou(vt)||vt.contentEditable==="true")&&(Ra=vt,$i=ye,ji=null);break;case"focusout":ji=$i=Ra=null;break;case"mousedown":ms=!0;break;case"contextmenu":case"mouseup":case"dragend":ms=!1,bl(De,o,Re);break;case"selectionchange":if(mp)break;case"keydown":case"keyup":bl(De,o,Re)}var xt;if(su)e:{switch(t){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else fs?li(t,o)&&(wt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(wo&&o.locale!=="ko"&&(fs||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&fs&&(xt=I()):(xn=Re,vo="value"in xn?xn.value:xn.textContent,fs=!0)),vt=Da(ye,wt),0<vt.length&&(wt=new _c(wt,t,null,o,Re),De.push({event:wt,listeners:vt}),xt?wt.data=xt:(xt=hs(o),xt!==null&&(wt.data=xt)))),(xt=qi?dp(t,o):Ec(t,o))&&(ye=Da(ye,"onBeforeInput"),0<ye.length&&(Re=new _c("onBeforeInput","beforeinput",null,o,Re),De.push({event:Re,listeners:ye}),Re.data=xt))}_l(De,r)})}function No(t,r,o){return{instance:t,listener:r,currentTarget:o}}function Da(t,r){for(var o=r+"Capture",p=[];t!==null;){var g=t,x=g.stateNode;g.tag===5&&x!==null&&(g=x,x=hr(t,o),x!=null&&p.unshift(No(t,x,g)),x=hr(t,r),x!=null&&p.push(No(t,x,g))),t=t.return}return p}function vs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ks(t,r,o,p,g){for(var x=r._reactName,R=[];o!==null&&o!==p;){var J=o,te=J.alternate,ye=J.stateNode;if(te!==null&&te===p)break;J.tag===5&&ye!==null&&(J=ye,g?(te=hr(o,x),te!=null&&R.unshift(No(o,te,J))):g||(te=hr(o,x),te!=null&&R.push(No(o,te,J)))),o=o.return}R.length!==0&&t.push({event:r,listeners:R})}var Eo=/\r\n?/g,yp=/\u0000|\uFFFD/g;function Po(t){return(typeof t=="string"?t:""+t).replace(Eo,`
`).replace(yp,"")}function Lo(t,r,o){if(r=Po(r),Po(t)!==r&&o)throw Error(d(425))}function xs(){}var Cl=null,Yi=null;function Gs(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Vi=typeof setTimeout=="function"?setTimeout:void 0,Ao=typeof clearTimeout=="function"?clearTimeout:void 0,Ys=typeof Promise=="function"?Promise:void 0,Mc=typeof queueMicrotask=="function"?queueMicrotask:typeof Ys<"u"?function(t){return Ys.resolve(null).then(t).catch(zc)}:Vi;function zc(t){setTimeout(function(){throw t})}function jl(t,r){var o=r,p=0;do{var g=o.nextSibling;if(t.removeChild(o),g&&g.nodeType===8)if(o=g.data,o==="/$"){if(p===0){t.removeChild(g),Wi(r);return}p--}else o!=="$"&&o!=="$?"&&o!=="$!"||p++;o=g}while(o);Wi(r)}function bs(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function ws(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return t;r--}else o==="/$"&&r++}t=t.previousSibling}return null}var Yr=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Yr,Ro="__reactProps$"+Yr,Ji="__reactContainer$"+Yr,gu="__reactEvents$"+Yr,vp="__reactListeners$"+Yr,xp="__reactHandles$"+Yr;function Pn(t){var r=t[Ni];if(r)return r;for(var o=t.parentNode;o;){if(r=o[Ji]||o[Ni]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(t=ws(t);t!==null;){if(o=t[Ni])return o;t=ws(t)}return r}t=o,o=t.parentNode}return null}function fn(t){return t=t[Ni]||t[Ji],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Cn(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(d(33))}function bn(t){return t[Ro]||null}var Vs=[],Ma=-1;function ui(t){return{current:t}}function rn(t){0>Ma||(t.current=Vs[Ma],Vs[Ma]=null,Ma--)}function en(t,r){Ma++,Vs[Ma]=t.current,t.current=r}var ks={},Jn=ui(ks),fr=ui(!1),Xi=ks;function za(t,r){var o=t.type.contextTypes;if(!o)return ks;var p=t.stateNode;if(p&&p.__reactInternalMemoizedUnmaskedChildContext===r)return p.__reactInternalMemoizedMaskedChildContext;var g={},x;for(x in o)g[x]=r[x];return p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=g),g}function or(t){return t=t.childContextTypes,t!=null}function Fa(){rn(fr),rn(Jn)}function yu(t,r,o){if(Jn.current!==ks)throw Error(d(168));en(Jn,r),en(fr,o)}function vu(t,r,o){var p=t.stateNode;if(r=r.childContextTypes,typeof p.getChildContext!="function")return o;p=p.getChildContext();for(var g in p)if(!(g in r))throw Error(d(108,Oe(t)||"Unknown",g));return M({},o,p)}function Wa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ks,Xi=Jn.current,en(Jn,t),en(fr,fr.current),!0}function xu(t,r,o){var p=t.stateNode;if(!p)throw Error(d(169));o?(t=vu(t,r,Xi),p.__reactInternalMemoizedMergedChildContext=t,rn(fr),rn(Jn),en(Jn,t)):rn(fr),en(fr,o)}var Hr=null,Tl=!1,Ha=!1;function Ei(t){Hr===null?Hr=[t]:Hr.push(t)}function Fc(t){Tl=!0,Ei(t)}function Ss(){if(!Ha&&Hr!==null){Ha=!0;var t=0,r=At;try{var o=Hr;for(At=1;t<o.length;t++){var p=o[t];do p=p(!0);while(p!==null)}Hr=null,Tl=!1}catch(g){throw Hr!==null&&(Hr=Hr.slice(t+1)),zi(Mr,Ss),g}finally{At=r,Ha=!1}}return null}var Js=[],Xn=0,Rt=null,Nr=0,Wn=[],Hn=0,_s=null,ci=1,Pi="";function Xs(t,r){Js[Xn++]=Nr,Js[Xn++]=Rt,Rt=t,Nr=r}function Nl(t,r,o){Wn[Hn++]=ci,Wn[Hn++]=Pi,Wn[Hn++]=_s,_s=t;var p=ci;t=Pi;var g=32-xe(p)-1;p&=~(1<<g),o+=1;var x=32-xe(r)+g;if(30<x){var R=g-g%5;x=(p&(1<<R)-1).toString(32),p>>=R,g-=R,ci=1<<32-xe(r)+g|o<<g|p,Pi=x+t}else ci=1<<x|o<<g|p,Pi=t}function Qs(t){t.return!==null&&(Xs(t,1),Nl(t,1,0))}function El(t){for(;t===Rt;)Rt=Js[--Xn],Js[Xn]=null,Nr=Js[--Xn],Js[Xn]=null;for(;t===_s;)_s=Wn[--Hn],Wn[Hn]=null,Pi=Wn[--Hn],Wn[Hn]=null,ci=Wn[--Hn],Wn[Hn]=null}var mr=null,Ln=null,sn=!1,Vr=null;function Wc(t,r){var o=Mi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=t,r=t.deletions,r===null?(t.deletions=[o],t.flags|=16):r.push(o)}function Io(t,r){switch(t.tag){case 5:var o=t.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,mr=t,Ln=bs(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,mr=t,Ln=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=_s!==null?{id:ci,overflow:Pi}:null,t.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=Mi(18,null,null,0),o.stateNode=r,o.return=t,t.child=o,mr=t,Ln=null,!0):!1;default:return!1}}function Oo(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Pl(t){if(sn){var r=Ln;if(r){var o=r;if(!Io(t,r)){if(Oo(t))throw Error(d(418));r=bs(o.nextSibling);var p=mr;r&&Io(t,r)?Wc(p,o):(t.flags=t.flags&-4097|2,sn=!1,mr=t)}}else{if(Oo(t))throw Error(d(418));t.flags=t.flags&-4097|2,sn=!1,mr=t}}}function Hc(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;mr=t}function Do(t){if(t!==mr)return!1;if(!sn)return Hc(t),sn=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!Gs(t.type,t.memoizedProps)),r&&(r=Ln)){if(Oo(t))throw Bc(),Error(d(418));for(;r;)Wc(t,r),r=bs(r.nextSibling)}if(Hc(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(r===0){Ln=bs(t.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}t=t.nextSibling}Ln=null}}else Ln=mr?bs(t.stateNode.nextSibling):null;return!0}function Bc(){for(var t=Ln;t;)t=bs(t.nextSibling)}function Ba(){Ln=mr=null,sn=!1}function Ua(t){Vr===null?Vr=[t]:Vr.push(t)}var Uc=$.ReactCurrentBatchConfig;function Mo(t,r,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(d(309));var p=o.stateNode}if(!p)throw Error(d(147,t));var g=p,x=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(R){var J=g.refs;R===null?delete J[x]:J[x]=R},r._stringRef=x,r)}if(typeof t!="string")throw Error(d(284));if(!o._owner)throw Error(d(290,t))}return t}function Ll(t,r){throw t=Object.prototype.toString.call(r),Error(d(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function bu(t){var r=t._init;return r(t._payload)}function Zs(t){function r(de,se){if(t){var fe=de.deletions;fe===null?(de.deletions=[se],de.flags|=16):fe.push(se)}}function o(de,se){if(!t)return null;for(;se!==null;)r(de,se),se=se.sibling;return null}function p(de,se){for(de=new Map;se!==null;)se.key!==null?de.set(se.key,se):de.set(se.index,se),se=se.sibling;return de}function g(de,se){return de=oo(de,se),de.index=0,de.sibling=null,de}function x(de,se,fe){return de.index=fe,t?(fe=de.alternate,fe!==null?(fe=fe.index,fe<se?(de.flags|=2,se):fe):(de.flags|=2,se)):(de.flags|=1048576,se)}function R(de){return t&&de.alternate===null&&(de.flags|=2),de}function J(de,se,fe,Be){return se===null||se.tag!==6?(se=Ap(fe,de.mode,Be),se.return=de,se):(se=g(se,fe),se.return=de,se)}function te(de,se,fe,Be){var ht=fe.type;return ht===V?Re(de,se,fe.props.children,Be,fe.key):se!==null&&(se.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===ee&&bu(ht)===se.type)?(Be=g(se,fe.props),Be.ref=Mo(de,se,fe),Be.return=de,Be):(Be=hd(fe.type,fe.key,fe.props,null,de.mode,Be),Be.ref=Mo(de,se,fe),Be.return=de,Be)}function ye(de,se,fe,Be){return se===null||se.tag!==4||se.stateNode.containerInfo!==fe.containerInfo||se.stateNode.implementation!==fe.implementation?(se=Rp(fe,de.mode,Be),se.return=de,se):(se=g(se,fe.children||[]),se.return=de,se)}function Re(de,se,fe,Be,ht){return se===null||se.tag!==7?(se=el(fe,de.mode,Be,ht),se.return=de,se):(se=g(se,fe),se.return=de,se)}function De(de,se,fe){if(typeof se=="string"&&se!==""||typeof se=="number")return se=Ap(""+se,de.mode,fe),se.return=de,se;if(typeof se=="object"&&se!==null){switch(se.$$typeof){case q:return fe=hd(se.type,se.key,se.props,null,de.mode,fe),fe.ref=Mo(de,null,se),fe.return=de,fe;case ce:return se=Rp(se,de.mode,fe),se.return=de,se;case ee:var Be=se._init;return De(de,Be(se._payload),fe)}if(Xe(se)||P(se))return se=el(se,de.mode,fe,null),se.return=de,se;Ll(de,se)}return null}function Ee(de,se,fe,Be){var ht=se!==null?se.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return ht!==null?null:J(de,se,""+fe,Be);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case q:return fe.key===ht?te(de,se,fe,Be):null;case ce:return fe.key===ht?ye(de,se,fe,Be):null;case ee:return ht=fe._init,Ee(de,se,ht(fe._payload),Be)}if(Xe(fe)||P(fe))return ht!==null?null:Re(de,se,fe,Be,null);Ll(de,fe)}return null}function Qe(de,se,fe,Be,ht){if(typeof Be=="string"&&Be!==""||typeof Be=="number")return de=de.get(fe)||null,J(se,de,""+Be,ht);if(typeof Be=="object"&&Be!==null){switch(Be.$$typeof){case q:return de=de.get(Be.key===null?fe:Be.key)||null,te(se,de,Be,ht);case ce:return de=de.get(Be.key===null?fe:Be.key)||null,ye(se,de,Be,ht);case ee:var vt=Be._init;return Qe(de,se,fe,vt(Be._payload),ht)}if(Xe(Be)||P(Be))return de=de.get(fe)||null,Re(se,de,Be,ht,null);Ll(se,Be)}return null}function at(de,se,fe,Be){for(var ht=null,vt=null,xt=se,wt=se=0,cr=null;xt!==null&&wt<fe.length;wt++){xt.index>wt?(cr=xt,xt=null):cr=xt.sibling;var Bt=Ee(de,xt,fe[wt],Be);if(Bt===null){xt===null&&(xt=cr);break}t&&xt&&Bt.alternate===null&&r(de,xt),se=x(Bt,se,wt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt,xt=cr}if(wt===fe.length)return o(de,xt),sn&&Xs(de,wt),ht;if(xt===null){for(;wt<fe.length;wt++)xt=De(de,fe[wt],Be),xt!==null&&(se=x(xt,se,wt),vt===null?ht=xt:vt.sibling=xt,vt=xt);return sn&&Xs(de,wt),ht}for(xt=p(de,xt);wt<fe.length;wt++)cr=Qe(xt,de,wt,fe[wt],Be),cr!==null&&(t&&cr.alternate!==null&&xt.delete(cr.key===null?wt:cr.key),se=x(cr,se,wt),vt===null?ht=cr:vt.sibling=cr,vt=cr);return t&&xt.forEach(function(lo){return r(de,lo)}),sn&&Xs(de,wt),ht}function lt(de,se,fe,Be){var ht=P(fe);if(typeof ht!="function")throw Error(d(150));if(fe=ht.call(fe),fe==null)throw Error(d(151));for(var vt=ht=null,xt=se,wt=se=0,cr=null,Bt=fe.next();xt!==null&&!Bt.done;wt++,Bt=fe.next()){xt.index>wt?(cr=xt,xt=null):cr=xt.sibling;var lo=Ee(de,xt,Bt.value,Be);if(lo===null){xt===null&&(xt=cr);break}t&&xt&&lo.alternate===null&&r(de,xt),se=x(lo,se,wt),vt===null?ht=lo:vt.sibling=lo,vt=lo,xt=cr}if(Bt.done)return o(de,xt),sn&&Xs(de,wt),ht;if(xt===null){for(;!Bt.done;wt++,Bt=fe.next())Bt=De(de,Bt.value,Be),Bt!==null&&(se=x(Bt,se,wt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt);return sn&&Xs(de,wt),ht}for(xt=p(de,xt);!Bt.done;wt++,Bt=fe.next())Bt=Qe(xt,de,wt,Bt.value,Be),Bt!==null&&(t&&Bt.alternate!==null&&xt.delete(Bt.key===null?wt:Bt.key),se=x(Bt,se,wt),vt===null?ht=Bt:vt.sibling=Bt,vt=Bt);return t&&xt.forEach(function(Gg){return r(de,Gg)}),sn&&Xs(de,wt),ht}function Kn(de,se,fe,Be){if(typeof fe=="object"&&fe!==null&&fe.type===V&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case q:e:{for(var ht=fe.key,vt=se;vt!==null;){if(vt.key===ht){if(ht=fe.type,ht===V){if(vt.tag===7){o(de,vt.sibling),se=g(vt,fe.props.children),se.return=de,de=se;break e}}else if(vt.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===ee&&bu(ht)===vt.type){o(de,vt.sibling),se=g(vt,fe.props),se.ref=Mo(de,vt,fe),se.return=de,de=se;break e}o(de,vt);break}else r(de,vt);vt=vt.sibling}fe.type===V?(se=el(fe.props.children,de.mode,Be,fe.key),se.return=de,de=se):(Be=hd(fe.type,fe.key,fe.props,null,de.mode,Be),Be.ref=Mo(de,se,fe),Be.return=de,de=Be)}return R(de);case ce:e:{for(vt=fe.key;se!==null;){if(se.key===vt)if(se.tag===4&&se.stateNode.containerInfo===fe.containerInfo&&se.stateNode.implementation===fe.implementation){o(de,se.sibling),se=g(se,fe.children||[]),se.return=de,de=se;break e}else{o(de,se);break}else r(de,se);se=se.sibling}se=Rp(fe,de.mode,Be),se.return=de,de=se}return R(de);case ee:return vt=fe._init,Kn(de,se,vt(fe._payload),Be)}if(Xe(fe))return at(de,se,fe,Be);if(P(fe))return lt(de,se,fe,Be);Ll(de,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,se!==null&&se.tag===6?(o(de,se.sibling),se=g(se,fe),se.return=de,de=se):(o(de,se),se=Ap(fe,de.mode,Be),se.return=de,de=se),R(de)):o(de,se)}return Kn}var Cs=Zs(!0),zo=Zs(!1),Fo=ui(null),qa=null,ea=null,wu=null;function Al(){wu=ea=qa=null}function Bn(t){var r=Fo.current;rn(Fo),t._currentValue=r}function $a(t,r,o){for(;t!==null;){var p=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,p!==null&&(p.childLanes|=r)):p!==null&&(p.childLanes&r)!==r&&(p.childLanes|=r),t===o)break;t=t.return}}function ta(t,r){qa=t,wu=ea=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(rr=!0),t.firstContext=null)}function Br(t){var r=t._currentValue;if(wu!==t)if(t={context:t,memoizedValue:r,next:null},ea===null){if(qa===null)throw Error(d(308));ea=t,qa.dependencies={lanes:0,firstContext:t}}else ea=ea.next=t;return r}var js=null;function Ts(t){js===null?js=[t]:js.push(t)}function Wo(t,r,o,p){var g=r.interleaved;return g===null?(o.next=o,Ts(r)):(o.next=g.next,g.next=o),r.interleaved=o,Li(t,p)}function Li(t,r){t.lanes|=r;var o=t.alternate;for(o!==null&&(o.lanes|=r),o=t,t=t.return;t!==null;)t.childLanes|=r,o=t.alternate,o!==null&&(o.childLanes|=r),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Qi=!1;function Rl(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function na(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ai(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function di(t,r,o){var p=t.updateQueue;if(p===null)return null;if(p=p.shared,(ft&2)!==0){var g=p.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),p.pending=r,Li(t,o)}return g=p.interleaved,g===null?(r.next=r,Ts(p)):(r.next=g.next,g.next=r),p.interleaved=r,Li(t,o)}function Ho(t,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ca(t,o)}}function Ka(t,r){var o=t.updateQueue,p=t.alternate;if(p!==null&&(p=p.updateQueue,o===p)){var g=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var R={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?g=x=R:x=x.next=R,o=o.next}while(o!==null);x===null?g=x=r:x=x.next=r}else g=x=r;o={baseState:p.baseState,firstBaseUpdate:g,lastBaseUpdate:x,shared:p.shared,effects:p.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=r:t.next=r,o.lastBaseUpdate=r}function Il(t,r,o,p){var g=t.updateQueue;Qi=!1;var x=g.firstBaseUpdate,R=g.lastBaseUpdate,J=g.shared.pending;if(J!==null){g.shared.pending=null;var te=J,ye=te.next;te.next=null,R===null?x=ye:R.next=ye,R=te;var Re=t.alternate;Re!==null&&(Re=Re.updateQueue,J=Re.lastBaseUpdate,J!==R&&(J===null?Re.firstBaseUpdate=ye:J.next=ye,Re.lastBaseUpdate=te))}if(x!==null){var De=g.baseState;R=0,Re=ye=te=null,J=x;do{var Ee=J.lane,Qe=J.eventTime;if((p&Ee)===Ee){Re!==null&&(Re=Re.next={eventTime:Qe,lane:0,tag:J.tag,payload:J.payload,callback:J.callback,next:null});e:{var at=t,lt=J;switch(Ee=r,Qe=o,lt.tag){case 1:if(at=lt.payload,typeof at=="function"){De=at.call(Qe,De,Ee);break e}De=at;break e;case 3:at.flags=at.flags&-65537|128;case 0:if(at=lt.payload,Ee=typeof at=="function"?at.call(Qe,De,Ee):at,Ee==null)break e;De=M({},De,Ee);break e;case 2:Qi=!0}}J.callback!==null&&J.lane!==0&&(t.flags|=64,Ee=g.effects,Ee===null?g.effects=[J]:Ee.push(J))}else Qe={eventTime:Qe,lane:Ee,tag:J.tag,payload:J.payload,callback:J.callback,next:null},Re===null?(ye=Re=Qe,te=De):Re=Re.next=Qe,R|=Ee;if(J=J.next,J===null){if(J=g.shared.pending,J===null)break;Ee=J,J=Ee.next,Ee.next=null,g.lastBaseUpdate=Ee,g.shared.pending=null}}while(!0);if(Re===null&&(te=De),g.baseState=te,g.firstBaseUpdate=ye,g.lastBaseUpdate=Re,r=g.shared.interleaved,r!==null){g=r;do R|=g.lane,g=g.next;while(g!==r)}else x===null&&(g.shared.lanes=0);wr|=R,t.lanes=R,t.memoizedState=De}}function ra(t,r,o){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var p=t[r],g=p.callback;if(g!==null){if(p.callback=null,p=o,typeof g!="function")throw Error(d(191,g));g.call(p)}}}var Ga={},pi=ui(Ga),Ya=ui(Ga),Zi=ui(Ga);function hi(t){if(t===Ga)throw Error(d(174));return t}function ia(t,r){switch(en(Zi,r),en(Ya,t),en(pi,Ga),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:dt(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=dt(r,t)}rn(pi),en(pi,r)}function Ri(){rn(pi),rn(Ya),rn(Zi)}function ku(t){hi(Zi.current);var r=hi(pi.current),o=dt(r,t.type);r!==o&&(en(Ya,t),en(pi,o))}function Su(t){Ya.current===t&&(rn(pi),rn(Ya))}var cn=ui(0);function fi(t){for(var r=t;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Ns=[];function sa(){for(var t=0;t<Ns.length;t++)Ns[t]._workInProgressVersionPrimary=null;Ns.length=0}var Ol=$.ReactCurrentDispatcher,Dl=$.ReactCurrentBatchConfig,aa=0,mn=null,Un=null,It=null,Bo=!1,Uo=!1,qo=0,bp=0;function nr(){throw Error(d(321))}function Ml(t,r){if(r===null)return!1;for(var o=0;o<r.length&&o<t.length;o++)if(!_n(t[o],r[o]))return!1;return!0}function zl(t,r,o,p,g,x){if(aa=x,mn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Ol.current=t===null||t.memoizedState===null?kp:Ou,t=o(p,g),Uo){x=0;do{if(Uo=!1,qo=0,25<=x)throw Error(d(301));x+=1,It=Un=null,r.updateQueue=null,Ol.current=Ko,t=o(p,g)}while(Uo)}if(Ol.current=$o,r=Un!==null&&Un.next!==null,aa=0,It=Un=mn=null,Bo=!1,r)throw Error(d(300));return t}function _u(){var t=qo!==0;return qo=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return It===null?mn.memoizedState=It=t:It=It.next=t,It}function Jr(){if(Un===null){var t=mn.alternate;t=t!==null?t.memoizedState:null}else t=Un.next;var r=It===null?mn.memoizedState:It.next;if(r!==null)It=r,Un=t;else{if(t===null)throw Error(d(310));Un=t,t={memoizedState:Un.memoizedState,baseState:Un.baseState,baseQueue:Un.baseQueue,queue:Un.queue,next:null},It===null?mn.memoizedState=It=t:It=It.next=t}return It}function Xr(t,r){return typeof r=="function"?r(t):r}function oa(t){var r=Jr(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=Un,g=p.baseQueue,x=o.pending;if(x!==null){if(g!==null){var R=g.next;g.next=x.next,x.next=R}p.baseQueue=g=x,o.pending=null}if(g!==null){x=g.next,p=p.baseState;var J=R=null,te=null,ye=x;do{var Re=ye.lane;if((aa&Re)===Re)te!==null&&(te=te.next={lane:0,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null}),p=ye.hasEagerState?ye.eagerState:t(p,ye.action);else{var De={lane:Re,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null};te===null?(J=te=De,R=p):te=te.next=De,mn.lanes|=Re,wr|=Re}ye=ye.next}while(ye!==null&&ye!==x);te===null?R=p:te.next=J,_n(p,r.memoizedState)||(rr=!0),r.memoizedState=p,r.baseState=R,r.baseQueue=te,o.lastRenderedState=p}if(t=o.interleaved,t!==null){g=t;do x=g.lane,mn.lanes|=x,wr|=x,g=g.next;while(g!==t)}else g===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Va(t){var r=Jr(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=o.dispatch,g=o.pending,x=r.memoizedState;if(g!==null){o.pending=null;var R=g=g.next;do x=t(x,R.action),R=R.next;while(R!==g);_n(x,r.memoizedState)||(rr=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),o.lastRenderedState=x}return[x,p]}function Ja(){}function Oi(t,r){var o=mn,p=Jr(),g=r(),x=!_n(p.memoizedState,g);if(x&&(p.memoizedState=g,rr=!0),p=p.queue,Nu(la.bind(null,o,p,t),[t]),p.getSnapshot!==r||x||It!==null&&It.memoizedState.tag&1){if(o.flags|=2048,Es(9,$c.bind(null,o,p,g,r),void 0,null),Mt===null)throw Error(d(349));(aa&30)!==0||qc(o,r,g)}return g}function qc(t,r,o){t.flags|=16384,t={getSnapshot:r,value:o},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.stores=[t]):(o=r.stores,o===null?r.stores=[t]:o.push(t))}function $c(t,r,o,p){r.value=o,r.getSnapshot=p,Cu(r)&&ju(t)}function la(t,r,o){return o(function(){Cu(r)&&ju(t)})}function Cu(t){var r=t.getSnapshot;t=t.value;try{var o=r();return!_n(t,o)}catch{return!0}}function ju(t){var r=Li(t,1);r!==null&&ts(r,t,1,-1)}function Tu(t){var r=Ii();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xr,lastRenderedState:t},r.queue=t,t=t.dispatch=Au.bind(null,mn,t),[r.memoizedState,t]}function Es(t,r,o,p){return t={tag:t,create:r,destroy:o,deps:p,next:null},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.lastEffect=t.next=t):(o=r.lastEffect,o===null?r.lastEffect=t.next=t:(p=o.next,o.next=t,t.next=p,r.lastEffect=t)),t}function ua(){return Jr().memoizedState}function Xa(t,r,o,p){var g=Ii();mn.flags|=t,g.memoizedState=Es(1|r,o,void 0,p===void 0?null:p)}function Qa(t,r,o,p){var g=Jr();p=p===void 0?null:p;var x=void 0;if(Un!==null){var R=Un.memoizedState;if(x=R.destroy,p!==null&&Ml(p,R.deps)){g.memoizedState=Es(r,o,x,p);return}}mn.flags|=t,g.memoizedState=Es(1|r,o,x,p)}function Fl(t,r){return Xa(8390656,8,t,r)}function Nu(t,r){return Qa(2048,8,t,r)}function Za(t,r){return Qa(4,2,t,r)}function Eu(t,r){return Qa(4,4,t,r)}function Kc(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function Pu(t,r,o){return o=o!=null?o.concat([t]):null,Qa(4,4,Kc.bind(null,r,t),o)}function eo(){}function Gc(t,r){var o=Jr();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Ml(r,p[1])?p[0]:(o.memoizedState=[t,r],t)}function Yc(t,r){var o=Jr();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Ml(r,p[1])?p[0]:(t=t(),o.memoizedState=[t,r],t)}function to(t,r,o){return(aa&21)===0?(t.baseState&&(t.baseState=!1,rr=!0),t.memoizedState=o):(_n(o,r)||(o=_a(),mn.lanes|=o,wr|=o,t.baseState=!0),r)}function Vc(t,r){var o=At;At=o!==0&&4>o?o:4,t(!0);var p=Dl.transition;Dl.transition={};try{t(!1),r()}finally{At=o,Dl.transition=p}}function Lu(){return Jr().memoizedState}function wp(t,r,o){var p=so(t);if(o={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null},Ru(t))Jc(r,o);else if(o=Wo(t,r,o,p),o!==null){var g=Ur();ts(o,t,p,g),Iu(o,r,p)}}function Au(t,r,o){var p=so(t),g={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null};if(Ru(t))Jc(r,g);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var R=r.lastRenderedState,J=x(R,o);if(g.hasEagerState=!0,g.eagerState=J,_n(J,R)){var te=r.interleaved;te===null?(g.next=g,Ts(r)):(g.next=te.next,te.next=g),r.interleaved=g;return}}catch{}finally{}o=Wo(t,r,g,p),o!==null&&(g=Ur(),ts(o,t,p,g),Iu(o,r,p))}}function Ru(t){var r=t.alternate;return t===mn||r!==null&&r===mn}function Jc(t,r){Uo=Bo=!0;var o=t.pending;o===null?r.next=r:(r.next=o.next,o.next=r),t.pending=r}function Iu(t,r,o){if((o&4194240)!==0){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ca(t,o)}}var $o={readContext:Br,useCallback:nr,useContext:nr,useEffect:nr,useImperativeHandle:nr,useInsertionEffect:nr,useLayoutEffect:nr,useMemo:nr,useReducer:nr,useRef:nr,useState:nr,useDebugValue:nr,useDeferredValue:nr,useTransition:nr,useMutableSource:nr,useSyncExternalStore:nr,useId:nr,unstable_isNewReconciler:!1},kp={readContext:Br,useCallback:function(t,r){return Ii().memoizedState=[t,r===void 0?null:r],t},useContext:Br,useEffect:Fl,useImperativeHandle:function(t,r,o){return o=o!=null?o.concat([t]):null,Xa(4194308,4,Kc.bind(null,r,t),o)},useLayoutEffect:function(t,r){return Xa(4194308,4,t,r)},useInsertionEffect:function(t,r){return Xa(4,2,t,r)},useMemo:function(t,r){var o=Ii();return r=r===void 0?null:r,t=t(),o.memoizedState=[t,r],t},useReducer:function(t,r,o){var p=Ii();return r=o!==void 0?o(r):r,p.memoizedState=p.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},p.queue=t,t=t.dispatch=wp.bind(null,mn,t),[p.memoizedState,t]},useRef:function(t){var r=Ii();return t={current:t},r.memoizedState=t},useState:Tu,useDebugValue:eo,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=Tu(!1),r=t[0];return t=Vc.bind(null,t[1]),Ii().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,o){var p=mn,g=Ii();if(sn){if(o===void 0)throw Error(d(407));o=o()}else{if(o=r(),Mt===null)throw Error(d(349));(aa&30)!==0||qc(p,r,o)}g.memoizedState=o;var x={value:o,getSnapshot:r};return g.queue=x,Fl(la.bind(null,p,x,t),[t]),p.flags|=2048,Es(9,$c.bind(null,p,x,o,r),void 0,null),o},useId:function(){var t=Ii(),r=Mt.identifierPrefix;if(sn){var o=Pi,p=ci;o=(p&~(1<<32-xe(p)-1)).toString(32)+o,r=":"+r+"R"+o,o=qo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=bp++,r=":"+r+"r"+o.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},Ou={readContext:Br,useCallback:Gc,useContext:Br,useEffect:Nu,useImperativeHandle:Pu,useInsertionEffect:Za,useLayoutEffect:Eu,useMemo:Yc,useReducer:oa,useRef:ua,useState:function(){return oa(Xr)},useDebugValue:eo,useDeferredValue:function(t){var r=Jr();return to(r,Un.memoizedState,t)},useTransition:function(){var t=oa(Xr)[0],r=Jr().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Lu,unstable_isNewReconciler:!1},Ko={readContext:Br,useCallback:Gc,useContext:Br,useEffect:Nu,useImperativeHandle:Pu,useInsertionEffect:Za,useLayoutEffect:Eu,useMemo:Yc,useReducer:Va,useRef:ua,useState:function(){return Va(Xr)},useDebugValue:eo,useDeferredValue:function(t){var r=Jr();return Un===null?r.memoizedState=t:to(r,Un.memoizedState,t)},useTransition:function(){var t=Va(Xr)[0],r=Jr().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Lu,unstable_isNewReconciler:!1};function gr(t,r){if(t&&t.defaultProps){r=M({},r),t=t.defaultProps;for(var o in t)r[o]===void 0&&(r[o]=t[o]);return r}return r}function Du(t,r,o,p){r=t.memoizedState,o=o(p,r),o=o==null?r:M({},r,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Go={isMounted:function(t){return(t=t._reactInternals)?Mn(t)===t:!1},enqueueSetState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.payload=r,o!=null&&(x.callback=o),r=di(t,x,g),r!==null&&(ts(r,t,g,p),Ho(r,t,g))},enqueueReplaceState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.tag=1,x.payload=r,o!=null&&(x.callback=o),r=di(t,x,g),r!==null&&(ts(r,t,g,p),Ho(r,t,g))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var o=Ur(),p=so(t),g=Ai(o,p);g.tag=2,r!=null&&(g.callback=r),r=di(t,g,p),r!==null&&(ts(r,t,p,o),Ho(r,t,p))}};function Xc(t,r,o,p,g,x,R){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(p,x,R):r.prototype&&r.prototype.isPureReactComponent?!Aa(o,p)||!Aa(g,x):!0}function Qc(t,r,o){var p=!1,g=ks,x=r.contextType;return typeof x=="object"&&x!==null?x=Br(x):(g=or(r)?Xi:Jn.current,p=r.contextTypes,x=(p=p!=null)?za(t,g):ks),r=new r(o,x),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Go,t.stateNode=r,r._reactInternals=t,p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=g,t.__reactInternalMemoizedMaskedChildContext=x),r}function Zc(t,r,o,p){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,p),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,p),r.state!==t&&Go.enqueueReplaceState(r,r.state,null)}function Mu(t,r,o,p){var g=t.stateNode;g.props=o,g.state=t.memoizedState,g.refs={},Rl(t);var x=r.contextType;typeof x=="object"&&x!==null?g.context=Br(x):(x=or(r)?Xi:Jn.current,g.context=za(t,x)),g.state=t.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Du(t,r,x,o),g.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&Go.enqueueReplaceState(g,g.state,null),Il(t,o,g,p),g.state=t.memoizedState),typeof g.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,r){try{var o="",p=r;do o+=$e(p),p=p.return;while(p);var g=o}catch(x){g=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:r,stack:g,digest:null}}function zu(t,r,o){return{value:t,source:null,stack:o??null,digest:r??null}}function Fu(t,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var ed=typeof WeakMap=="function"?WeakMap:Map;function Wl(t,r,o){o=Ai(-1,o),o.tag=3,o.payload={element:null};var p=r.value;return o.callback=function(){od||(od=!0,_p=p),Fu(t,r)},o}function Wu(t,r,o){o=Ai(-1,o),o.tag=3;var p=t.type.getDerivedStateFromError;if(typeof p=="function"){var g=r.value;o.payload=function(){return p(g)},o.callback=function(){Fu(t,r)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Fu(t,r),typeof p!="function"&&(ro===null?ro=new Set([this]):ro.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),o}function td(t,r,o){var p=t.pingCache;if(p===null){p=t.pingCache=new ed;var g=new Set;p.set(r,g)}else g=p.get(r),g===void 0&&(g=new Set,p.set(r,g));g.has(o)||(g.add(o),t=Dg.bind(null,t,r,o),r.then(t,t))}function Hu(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function da(t,r,o,p,g){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Ai(-1,1),r.tag=2,di(o,r,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=g,t)}var nd=$.ReactCurrentOwner,rr=!1;function yr(t,r,o,p){r.child=t===null?zo(r,null,o,p):Cs(r,t.child,o,p)}function rd(t,r,o,p,g){o=o.render;var x=r.ref;return ta(r,g),p=zl(t,r,o,p,x,g),o=_u(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Er(t,r,g)):(sn&&o&&Qs(r),r.flags|=1,yr(t,r,p,g),r.child)}function id(t,r,o,p,g){if(t===null){var x=o.type;return typeof x=="function"&&!Lp(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=x,tn(t,r,x,p,g)):(t=hd(o.type,null,p,r,r.mode,g),t.ref=r.ref,t.return=r,r.child=t)}if(x=t.child,(t.lanes&g)===0){var R=x.memoizedProps;if(o=o.compare,o=o!==null?o:Aa,o(R,p)&&t.ref===r.ref)return Er(t,r,g)}return r.flags|=1,t=oo(x,p),t.ref=r.ref,t.return=r,r.child=t}function tn(t,r,o,p,g){if(t!==null){var x=t.memoizedProps;if(Aa(x,p)&&t.ref===r.ref)if(rr=!1,r.pendingProps=p=x,(t.lanes&g)!==0)(t.flags&131072)!==0&&(rr=!0);else return r.lanes=t.lanes,Er(t,r,g)}return pa(t,r,o,p,g)}function sd(t,r,o){var p=r.pendingProps,g=p.children,x=t!==null?t.memoizedState:null;if(p.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},en(br,$t),$t|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,en(br,$t),$t|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},p=x!==null?x.baseLanes:o,en(br,$t),$t|=p}else x!==null?(p=x.baseLanes|o,r.memoizedState=null):p=o,en(br,$t),$t|=p;return yr(t,r,g,o),r.child}function Hl(t,r){var o=r.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function pa(t,r,o,p,g){var x=or(o)?Xi:Jn.current;return x=za(r,x),ta(r,g),o=zl(t,r,o,p,x,g),p=_u(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Er(t,r,g)):(sn&&p&&Qs(r),r.flags|=1,yr(t,r,o,g),r.child)}function Qr(t,r,o,p,g){if(or(o)){var x=!0;Wa(r)}else x=!1;if(ta(r,g),r.stateNode===null)Yl(t,r),Qc(r,o,p),Mu(r,o,p,g),p=!0;else if(t===null){var R=r.stateNode,J=r.memoizedProps;R.props=J;var te=R.context,ye=o.contextType;typeof ye=="object"&&ye!==null?ye=Br(ye):(ye=or(o)?Xi:Jn.current,ye=za(r,ye));var Re=o.getDerivedStateFromProps,De=typeof Re=="function"||typeof R.getSnapshotBeforeUpdate=="function";De||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(J!==p||te!==ye)&&Zc(r,R,p,ye),Qi=!1;var Ee=r.memoizedState;R.state=Ee,Il(r,p,R,g),te=r.memoizedState,J!==p||Ee!==te||fr.current||Qi?(typeof Re=="function"&&(Du(r,o,Re,p),te=r.memoizedState),(J=Qi||Xc(r,o,J,p,Ee,te,ye))?(De||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=p,r.memoizedState=te),R.props=p,R.state=te,R.context=ye,p=J):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),p=!1)}else{R=r.stateNode,na(t,r),J=r.memoizedProps,ye=r.type===r.elementType?J:gr(r.type,J),R.props=ye,De=r.pendingProps,Ee=R.context,te=o.contextType,typeof te=="object"&&te!==null?te=Br(te):(te=or(o)?Xi:Jn.current,te=za(r,te));var Qe=o.getDerivedStateFromProps;(Re=typeof Qe=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(J!==De||Ee!==te)&&Zc(r,R,p,te),Qi=!1,Ee=r.memoizedState,R.state=Ee,Il(r,p,R,g);var at=r.memoizedState;J!==De||Ee!==at||fr.current||Qi?(typeof Qe=="function"&&(Du(r,o,Qe,p),at=r.memoizedState),(ye=Qi||Xc(r,o,ye,p,Ee,at,te)||!1)?(Re||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(p,at,te),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(p,at,te)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||J===t.memoizedProps&&Ee===t.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||J===t.memoizedProps&&Ee===t.memoizedState||(r.flags|=1024),r.memoizedProps=p,r.memoizedState=at),R.props=p,R.state=at,R.context=te,p=ye):(typeof R.componentDidUpdate!="function"||J===t.memoizedProps&&Ee===t.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||J===t.memoizedProps&&Ee===t.memoizedState||(r.flags|=1024),p=!1)}return no(t,r,o,p,x,g)}function no(t,r,o,p,g,x){Hl(t,r);var R=(r.flags&128)!==0;if(!p&&!R)return g&&xu(r,o,!1),Er(t,r,x);p=r.stateNode,nd.current=r;var J=R&&typeof o.getDerivedStateFromError!="function"?null:p.render();return r.flags|=1,t!==null&&R?(r.child=Cs(r,t.child,null,x),r.child=Cs(r,null,J,x)):yr(t,r,J,x),r.memoizedState=p.state,g&&xu(r,o,!0),r.child}function Bl(t){var r=t.stateNode;r.pendingContext?yu(t,r.pendingContext,r.pendingContext!==r.context):r.context&&yu(t,r.context,!1),ia(t,r.containerInfo)}function Bu(t,r,o,p,g){return Ba(),Ua(g),r.flags|=256,yr(t,r,o,p),r.child}var Ul={dehydrated:null,treeContext:null,retryLane:0};function ql(t){return{baseLanes:t,cachePool:null,transitions:null}}function $l(t,r,o){var p=r.pendingProps,g=cn.current,x=!1,R=(r.flags&128)!==0,J;if((J=R)||(J=t!==null&&t.memoizedState===null?!1:(g&2)!==0),J?(x=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(g|=1),en(cn,g&1),t===null)return Pl(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=p.children,t=p.fallback,x?(p=r.mode,x=r.child,R={mode:"hidden",children:R},(p&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=fd(R,p,0,null),t=el(t,p,o,null),x.return=r,t.return=r,x.sibling=t,r.child=x,r.child.memoizedState=ql(o),r.memoizedState=Ul,t):Kl(r,R));if(g=t.memoizedState,g!==null&&(J=g.dehydrated,J!==null))return Uu(t,r,R,p,J,g,o);if(x){x=p.fallback,R=r.mode,g=t.child,J=g.sibling;var te={mode:"hidden",children:p.children};return(R&1)===0&&r.child!==g?(p=r.child,p.childLanes=0,p.pendingProps=te,r.deletions=null):(p=oo(g,te),p.subtreeFlags=g.subtreeFlags&14680064),J!==null?x=oo(J,x):(x=el(x,R,o,null),x.flags|=2),x.return=r,p.return=r,p.sibling=x,r.child=p,p=x,x=r.child,R=t.child.memoizedState,R=R===null?ql(o):{baseLanes:R.baseLanes|o,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=t.childLanes&~o,r.memoizedState=Ul,p}return x=t.child,t=x.sibling,p=oo(x,{mode:"visible",children:p.children}),(r.mode&1)===0&&(p.lanes=o),p.return=r,p.sibling=null,t!==null&&(o=r.deletions,o===null?(r.deletions=[t],r.flags|=16):o.push(t)),r.child=p,r.memoizedState=null,p}function Kl(t,r){return r=fd({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Gl(t,r,o,p){return p!==null&&Ua(p),Cs(r,t.child,null,o),t=Kl(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function Uu(t,r,o,p,g,x,R){if(o)return r.flags&256?(r.flags&=-257,p=zu(Error(d(422))),Gl(t,r,R,p)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(x=p.fallback,g=r.mode,p=fd({mode:"visible",children:p.children},g,0,null),x=el(x,g,R,null),x.flags|=2,p.return=r,x.return=r,p.sibling=x,r.child=p,(r.mode&1)!==0&&Cs(r,t.child,null,R),r.child.memoizedState=ql(R),r.memoizedState=Ul,x);if((r.mode&1)===0)return Gl(t,r,R,null);if(g.data==="$!"){if(p=g.nextSibling&&g.nextSibling.dataset,p)var J=p.dgst;return p=J,x=Error(d(419)),p=zu(x,p,void 0),Gl(t,r,R,p)}if(J=(R&t.childLanes)!==0,rr||J){if(p=Mt,p!==null){switch(R&-R){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(p.suspendedLanes|R))!==0?0:g,g!==0&&g!==x.retryLane&&(x.retryLane=g,Li(t,g),ts(p,t,g,-1))}return Pp(),p=zu(Error(d(421))),Gl(t,r,R,p)}return g.data==="$?"?(r.flags|=128,r.child=t.child,r=Mg.bind(null,t),g._reactRetry=r,null):(t=x.treeContext,Ln=bs(g.nextSibling),mr=r,sn=!0,Vr=null,t!==null&&(Wn[Hn++]=ci,Wn[Hn++]=Pi,Wn[Hn++]=_s,ci=t.id,Pi=t.overflow,_s=r),r=Kl(r,p.children),r.flags|=4096,r)}function qu(t,r,o){t.lanes|=r;var p=t.alternate;p!==null&&(p.lanes|=r),$a(t.return,r,o)}function Ot(t,r,o,p,g){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:p,tail:o,tailMode:g}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=p,x.tail=o,x.tailMode=g)}function $u(t,r,o){var p=r.pendingProps,g=p.revealOrder,x=p.tail;if(yr(t,r,p.children,o),p=cn.current,(p&2)!==0)p=p&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qu(t,o,r);else if(t.tag===19)qu(t,o,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}p&=1}if(en(cn,p),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(o=r.child,g=null;o!==null;)t=o.alternate,t!==null&&fi(t)===null&&(g=o),o=o.sibling;o=g,o===null?(g=r.child,r.child=null):(g=o.sibling,o.sibling=null),Ot(r,!1,g,o,x);break;case"backwards":for(o=null,g=r.child,r.child=null;g!==null;){if(t=g.alternate,t!==null&&fi(t)===null){r.child=g;break}t=g.sibling,g.sibling=o,o=g,g=t}Ot(r,!0,o,null,x);break;case"together":Ot(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Yl(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function Er(t,r,o){if(t!==null&&(r.dependencies=t.dependencies),wr|=r.lanes,(o&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(d(153));if(r.child!==null){for(t=r.child,o=oo(t,t.pendingProps),r.child=o,o.return=r;t.sibling!==null;)t=t.sibling,o=o.sibling=oo(t,t.pendingProps),o.return=r;o.sibling=null}return r.child}function Sp(t,r,o){switch(r.tag){case 3:Bl(r),Ba();break;case 5:ku(r);break;case 1:or(r.type)&&Wa(r);break;case 4:ia(r,r.stateNode.containerInfo);break;case 10:var p=r.type._context,g=r.memoizedProps.value;en(Fo,p._currentValue),p._currentValue=g;break;case 13:if(p=r.memoizedState,p!==null)return p.dehydrated!==null?(en(cn,cn.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?$l(t,r,o):(en(cn,cn.current&1),t=Er(t,r,o),t!==null?t.sibling:null);en(cn,cn.current&1);break;case 19:if(p=(o&r.childLanes)!==0,(t.flags&128)!==0){if(p)return $u(t,r,o);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),en(cn,cn.current),p)break;return null;case 22:case 23:return r.lanes=0,sd(t,r,o)}return Er(t,r,o)}var Yo,Ku,gn,ad;Yo=function(t,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ku=function(){},gn=function(t,r,o,p){var g=t.memoizedProps;if(g!==p){t=r.stateNode,hi(pi.current);var x=null;switch(o){case"input":g=Ut(t,g),p=Ut(t,p),x=[];break;case"select":g=M({},g,{value:void 0}),p=M({},p,{value:void 0}),x=[];break;case"textarea":g=ue(t,g),p=ue(t,p),x=[];break;default:typeof g.onClick!="function"&&typeof p.onClick=="function"&&(t.onclick=xs)}yi(o,p);var R;o=null;for(ye in g)if(!p.hasOwnProperty(ye)&&g.hasOwnProperty(ye)&&g[ye]!=null)if(ye==="style"){var J=g[ye];for(R in J)J.hasOwnProperty(R)&&(o||(o={}),o[R]="")}else ye!=="dangerouslySetInnerHTML"&&ye!=="children"&&ye!=="suppressContentEditableWarning"&&ye!=="suppressHydrationWarning"&&ye!=="autoFocus"&&(m.hasOwnProperty(ye)?x||(x=[]):(x=x||[]).push(ye,null));for(ye in p){var te=p[ye];if(J=g!=null?g[ye]:void 0,p.hasOwnProperty(ye)&&te!==J&&(te!=null||J!=null))if(ye==="style")if(J){for(R in J)!J.hasOwnProperty(R)||te&&te.hasOwnProperty(R)||(o||(o={}),o[R]="");for(R in te)te.hasOwnProperty(R)&&J[R]!==te[R]&&(o||(o={}),o[R]=te[R])}else o||(x||(x=[]),x.push(ye,o)),o=te;else ye==="dangerouslySetInnerHTML"?(te=te?te.__html:void 0,J=J?J.__html:void 0,te!=null&&J!==te&&(x=x||[]).push(ye,te)):ye==="children"?typeof te!="string"&&typeof te!="number"||(x=x||[]).push(ye,""+te):ye!=="suppressContentEditableWarning"&&ye!=="suppressHydrationWarning"&&(m.hasOwnProperty(ye)?(te!=null&&ye==="onScroll"&&Ht("scroll",t),x||J===te||(x=[])):(x=x||[]).push(ye,te))}o&&(x=x||[]).push("style",o);var ye=x;(r.updateQueue=ye)&&(r.flags|=4)}},ad=function(t,r,o,p){o!==p&&(r.flags|=4)};function Vo(t,r){if(!sn)switch(t.tailMode){case"hidden":r=t.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var p=null;o!==null;)o.alternate!==null&&(p=o),o=o.sibling;p===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:p.sibling=null}}function lr(t){var r=t.alternate!==null&&t.alternate.child===t.child,o=0,p=0;if(r)for(var g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags&14680064,p|=g.flags&14680064,g.return=t,g=g.sibling;else for(g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags,p|=g.flags,g.return=t,g=g.sibling;return t.subtreeFlags|=p,t.childLanes=o,r}function Vl(t,r,o){var p=r.pendingProps;switch(El(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lr(r),null;case 1:return or(r.type)&&Fa(),lr(r),null;case 3:return p=r.stateNode,Ri(),rn(fr),rn(Jn),sa(),p.pendingContext&&(p.context=p.pendingContext,p.pendingContext=null),(t===null||t.child===null)&&(Do(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Vr!==null&&(Tp(Vr),Vr=null))),Ku(t,r),lr(r),null;case 5:Su(r);var g=hi(Zi.current);if(o=r.type,t!==null&&r.stateNode!=null)gn(t,r,o,p,g),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!p){if(r.stateNode===null)throw Error(d(166));return lr(r),null}if(t=hi(pi.current),Do(r)){p=r.stateNode,o=r.type;var x=r.memoizedProps;switch(p[Ni]=r,p[Ro]=x,t=(r.mode&1)!==0,o){case"dialog":Ht("cancel",p),Ht("close",p);break;case"iframe":case"object":case"embed":Ht("load",p);break;case"video":case"audio":for(g=0;g<$s.length;g++)Ht($s[g],p);break;case"source":Ht("error",p);break;case"img":case"image":case"link":Ht("error",p),Ht("load",p);break;case"details":Ht("toggle",p);break;case"input":jt(p,x),Ht("invalid",p);break;case"select":p._wrapperState={wasMultiple:!!x.multiple},Ht("invalid",p);break;case"textarea":ke(p,x),Ht("invalid",p)}yi(o,x),g=null;for(var R in x)if(x.hasOwnProperty(R)){var J=x[R];R==="children"?typeof J=="string"?p.textContent!==J&&(x.suppressHydrationWarning!==!0&&Lo(p.textContent,J,t),g=["children",J]):typeof J=="number"&&p.textContent!==""+J&&(x.suppressHydrationWarning!==!0&&Lo(p.textContent,J,t),g=["children",""+J]):m.hasOwnProperty(R)&&J!=null&&R==="onScroll"&&Ht("scroll",p)}switch(o){case"input":Ge(p),ot(p,x,!0);break;case"textarea":Ge(p),St(p);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(p.onclick=xs)}p=g,r.updateQueue=p,p!==null&&(r.flags|=4)}else{R=g.nodeType===9?g:g.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ke(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=R.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof p.is=="string"?t=R.createElement(o,{is:p.is}):(t=R.createElement(o),o==="select"&&(R=t,p.multiple?R.multiple=!0:p.size&&(R.size=p.size))):t=R.createElementNS(t,o),t[Ni]=r,t[Ro]=p,Yo(t,r,!1,!1),r.stateNode=t;e:{switch(R=kt(o,p),o){case"dialog":Ht("cancel",t),Ht("close",t),g=p;break;case"iframe":case"object":case"embed":Ht("load",t),g=p;break;case"video":case"audio":for(g=0;g<$s.length;g++)Ht($s[g],t);g=p;break;case"source":Ht("error",t),g=p;break;case"img":case"image":case"link":Ht("error",t),Ht("load",t),g=p;break;case"details":Ht("toggle",t),g=p;break;case"input":jt(t,p),g=Ut(t,p),Ht("invalid",t);break;case"option":g=p;break;case"select":t._wrapperState={wasMultiple:!!p.multiple},g=M({},p,{value:void 0}),Ht("invalid",t);break;case"textarea":ke(t,p),g=ue(t,p),Ht("invalid",t);break;default:g=p}yi(o,g),J=g;for(x in J)if(J.hasOwnProperty(x)){var te=J[x];x==="style"?Lr(t,te):x==="dangerouslySetInnerHTML"?(te=te?te.__html:void 0,te!=null&&Ct(t,te)):x==="children"?typeof te=="string"?(o!=="textarea"||te!=="")&&yt(t,te):typeof te=="number"&&yt(t,""+te):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(m.hasOwnProperty(x)?te!=null&&x==="onScroll"&&Ht("scroll",t):te!=null&&B(t,x,te,R))}switch(o){case"input":Ge(t),ot(t,p,!1);break;case"textarea":Ge(t),St(t);break;case"option":p.value!=null&&t.setAttribute("value",""+qe(p.value));break;case"select":t.multiple=!!p.multiple,x=p.value,x!=null?rt(t,!!p.multiple,x,!1):p.defaultValue!=null&&rt(t,!!p.multiple,p.defaultValue,!0);break;default:typeof g.onClick=="function"&&(t.onclick=xs)}switch(o){case"button":case"input":case"select":case"textarea":p=!!p.autoFocus;break e;case"img":p=!0;break e;default:p=!1}}p&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return lr(r),null;case 6:if(t&&r.stateNode!=null)ad(t,r,t.memoizedProps,p);else{if(typeof p!="string"&&r.stateNode===null)throw Error(d(166));if(o=hi(Zi.current),hi(pi.current),Do(r)){if(p=r.stateNode,o=r.memoizedProps,p[Ni]=r,(x=p.nodeValue!==o)&&(t=mr,t!==null))switch(t.tag){case 3:Lo(p.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Lo(p.nodeValue,o,(t.mode&1)!==0)}x&&(r.flags|=4)}else p=(o.nodeType===9?o:o.ownerDocument).createTextNode(p),p[Ni]=r,r.stateNode=p}return lr(r),null;case 13:if(rn(cn),p=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(sn&&Ln!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Bc(),Ba(),r.flags|=98560,x=!1;else if(x=Do(r),p!==null&&p.dehydrated!==null){if(t===null){if(!x)throw Error(d(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(d(317));x[Ni]=r}else Ba(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;lr(r),x=!1}else Vr!==null&&(Tp(Vr),Vr=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(p=p!==null,p!==(t!==null&&t.memoizedState!==null)&&p&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(cn.current&1)!==0?Pt===0&&(Pt=3):Pp())),r.updateQueue!==null&&(r.flags|=4),lr(r),null);case 4:return Ri(),Ku(t,r),t===null&&ys(r.stateNode.containerInfo),lr(r),null;case 10:return Bn(r.type._context),lr(r),null;case 17:return or(r.type)&&Fa(),lr(r),null;case 19:if(rn(cn),x=r.memoizedState,x===null)return lr(r),null;if(p=(r.flags&128)!==0,R=x.rendering,R===null)if(p)Vo(x,!1);else{if(Pt!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(R=fi(t),R!==null){for(r.flags|=128,Vo(x,!1),p=R.updateQueue,p!==null&&(r.updateQueue=p,r.flags|=4),r.subtreeFlags=0,p=o,o=r.child;o!==null;)x=o,t=p,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,t=R.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return en(cn,cn.current&1|2),r.child}t=t.sibling}x.tail!==null&&mt()>Jl&&(r.flags|=128,p=!0,Vo(x,!1),r.lanes=4194304)}else{if(!p)if(t=fi(R),t!==null){if(r.flags|=128,p=!0,o=t.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),Vo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!sn)return lr(r),null}else 2*mt()-x.renderingStartTime>Jl&&o!==1073741824&&(r.flags|=128,p=!0,Vo(x,!1),r.lanes=4194304);x.isBackwards?(R.sibling=r.child,r.child=R):(o=x.last,o!==null?o.sibling=R:r.child=R,x.last=R)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=mt(),r.sibling=null,o=cn.current,en(cn,p?o&1|2:o&1),r):(lr(r),null);case 22:case 23:return Ep(),p=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==p&&(r.flags|=8192),p&&(r.mode&1)!==0?($t&1073741824)!==0&&(lr(r),r.subtreeFlags&6&&(r.flags|=8192)):lr(r),null;case 24:return null;case 25:return null}throw Error(d(156,r.tag))}function e(t,r){switch(El(r),r.tag){case 1:return or(r.type)&&Fa(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Ri(),rn(fr),rn(Jn),sa(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return Su(r),null;case 13:if(rn(cn),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(d(340));Ba()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return rn(cn),null;case 4:return Ri(),null;case 10:return Bn(r.type._context),null;case 22:case 23:return Ep(),null;case 24:return null;default:return null}}var n=!1,s=!1,i=typeof WeakSet=="function"?WeakSet:Set,a=null;function h(t,r){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(p){Rn(t,r,p)}else o.current=null}function v(t,r,o){try{o()}catch(p){Rn(t,r,p)}}var b=!1;function _(t,r){if(Cl=_i,t=hu(),So(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var p=o.getSelection&&o.getSelection();if(p&&p.rangeCount!==0){o=p.anchorNode;var g=p.anchorOffset,x=p.focusNode;p=p.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var R=0,J=-1,te=-1,ye=0,Re=0,De=t,Ee=null;t:for(;;){for(var Qe;De!==o||g!==0&&De.nodeType!==3||(J=R+g),De!==x||p!==0&&De.nodeType!==3||(te=R+p),De.nodeType===3&&(R+=De.nodeValue.length),(Qe=De.firstChild)!==null;)Ee=De,De=Qe;for(;;){if(De===t)break t;if(Ee===o&&++ye===g&&(J=R),Ee===x&&++Re===p&&(te=R),(Qe=De.nextSibling)!==null)break;De=Ee,Ee=De.parentNode}De=Qe}o=J===-1||te===-1?null:{start:J,end:te}}else o=null}o=o||{start:0,end:0}}else o=null;for(Yi={focusedElem:t,selectionRange:o},_i=!1,a=r;a!==null;)if(r=a,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,a=t;else for(;a!==null;){r=a;try{var at=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(at!==null){var lt=at.memoizedProps,Kn=at.memoizedState,de=r.stateNode,se=de.getSnapshotBeforeUpdate(r.elementType===r.type?lt:gr(r.type,lt),Kn);de.__reactInternalSnapshotBeforeUpdate=se}break;case 3:var fe=r.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(Be){Rn(r,r.return,Be)}if(t=r.sibling,t!==null){t.return=r.return,a=t;break}a=r.return}return at=b,b=!1,at}function j(t,r,o){var p=r.updateQueue;if(p=p!==null?p.lastEffect:null,p!==null){var g=p=p.next;do{if((g.tag&t)===t){var x=g.destroy;g.destroy=void 0,x!==void 0&&v(r,o,x)}g=g.next}while(g!==p)}}function W(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&t)===t){var p=o.create;o.destroy=p()}o=o.next}while(o!==r)}}function G(t){var r=t.ref;if(r!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof r=="function"?r(t):r.current=t}}function ae(t){var r=t.alternate;r!==null&&(t.alternate=null,ae(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[Ni],delete r[Ro],delete r[gu],delete r[vp],delete r[xp])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ne(t){return t.tag===5||t.tag===3||t.tag===4}function ve(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ne(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ce(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(t,r):o.insertBefore(t,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(t,o)):(r=o,r.appendChild(t)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=xs));else if(p!==4&&(t=t.child,t!==null))for(Ce(t,r,o),t=t.sibling;t!==null;)Ce(t,r,o),t=t.sibling}function Le(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.insertBefore(t,r):o.appendChild(t);else if(p!==4&&(t=t.child,t!==null))for(Le(t,r,o),t=t.sibling;t!==null;)Le(t,r,o),t=t.sibling}var je=null,He=!1;function Me(t,r,o){for(o=o.child;o!==null;)Ye(t,r,o),o=o.sibling}function Ye(t,r,o){if(E&&typeof E.onCommitFiberUnmount=="function")try{E.onCommitFiberUnmount(zn,o)}catch{}switch(o.tag){case 5:s||h(o,r);case 6:var p=je,g=He;je=null,Me(t,r,o),je=p,He=g,je!==null&&(He?(t=je,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):je.removeChild(o.stateNode));break;case 18:je!==null&&(He?(t=je,o=o.stateNode,t.nodeType===8?jl(t.parentNode,o):t.nodeType===1&&jl(t,o),Wi(t)):jl(je,o.stateNode));break;case 4:p=je,g=He,je=o.stateNode.containerInfo,He=!0,Me(t,r,o),je=p,He=g;break;case 0:case 11:case 14:case 15:if(!s&&(p=o.updateQueue,p!==null&&(p=p.lastEffect,p!==null))){g=p=p.next;do{var x=g,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&v(o,r,R),g=g.next}while(g!==p)}Me(t,r,o);break;case 1:if(!s&&(h(o,r),p=o.stateNode,typeof p.componentWillUnmount=="function"))try{p.props=o.memoizedProps,p.state=o.memoizedState,p.componentWillUnmount()}catch(J){Rn(o,r,J)}Me(t,r,o);break;case 21:Me(t,r,o);break;case 22:o.mode&1?(s=(p=s)||o.memoizedState!==null,Me(t,r,o),s=p):Me(t,r,o);break;default:Me(t,r,o)}}function pt(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new i),r.forEach(function(p){var g=zg.bind(null,t,p);o.has(p)||(o.add(p),p.then(g,g))})}}function Je(t,r){var o=r.deletions;if(o!==null)for(var p=0;p<o.length;p++){var g=o[p];try{var x=t,R=r,J=R;e:for(;J!==null;){switch(J.tag){case 5:je=J.stateNode,He=!1;break e;case 3:je=J.stateNode.containerInfo,He=!0;break e;case 4:je=J.stateNode.containerInfo,He=!0;break e}J=J.return}if(je===null)throw Error(d(160));Ye(x,R,g),je=null,He=!1;var te=g.alternate;te!==null&&(te.return=null),g.return=null}catch(ye){Rn(g,r,ye)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)_t(r,t),r=r.sibling}function _t(t,r){var o=t.alternate,p=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Je(r,t),Et(t),p&4){try{j(3,t,t.return),W(3,t)}catch(lt){Rn(t,t.return,lt)}try{j(5,t,t.return)}catch(lt){Rn(t,t.return,lt)}}break;case 1:Je(r,t),Et(t),p&512&&o!==null&&h(o,o.return);break;case 5:if(Je(r,t),Et(t),p&512&&o!==null&&h(o,o.return),t.flags&32){var g=t.stateNode;try{yt(g,"")}catch(lt){Rn(t,t.return,lt)}}if(p&4&&(g=t.stateNode,g!=null)){var x=t.memoizedProps,R=o!==null?o.memoizedProps:x,J=t.type,te=t.updateQueue;if(t.updateQueue=null,te!==null)try{J==="input"&&x.type==="radio"&&x.name!=null&&tt(g,x),kt(J,R);var ye=kt(J,x);for(R=0;R<te.length;R+=2){var Re=te[R],De=te[R+1];Re==="style"?Lr(g,De):Re==="dangerouslySetInnerHTML"?Ct(g,De):Re==="children"?yt(g,De):B(g,Re,De,ye)}switch(J){case"input":nt(g,x);break;case"textarea":ge(g,x);break;case"select":var Ee=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!x.multiple;var Qe=x.value;Qe!=null?rt(g,!!x.multiple,Qe,!1):Ee!==!!x.multiple&&(x.defaultValue!=null?rt(g,!!x.multiple,x.defaultValue,!0):rt(g,!!x.multiple,x.multiple?[]:"",!1))}g[Ro]=x}catch(lt){Rn(t,t.return,lt)}}break;case 6:if(Je(r,t),Et(t),p&4){if(t.stateNode===null)throw Error(d(162));g=t.stateNode,x=t.memoizedProps;try{g.nodeValue=x}catch(lt){Rn(t,t.return,lt)}}break;case 3:if(Je(r,t),Et(t),p&4&&o!==null&&o.memoizedState.isDehydrated)try{Wi(r.containerInfo)}catch(lt){Rn(t,t.return,lt)}break;case 4:Je(r,t),Et(t);break;case 13:Je(r,t),Et(t),g=t.child,g.flags&8192&&(x=g.memoizedState!==null,g.stateNode.isHidden=x,!x||g.alternate!==null&&g.alternate.memoizedState!==null||(Jo=mt())),p&4&&pt(t);break;case 22:if(Re=o!==null&&o.memoizedState!==null,t.mode&1?(s=(ye=s)||Re,Je(r,t),s=ye):Je(r,t),Et(t),p&8192){if(ye=t.memoizedState!==null,(t.stateNode.isHidden=ye)&&!Re&&(t.mode&1)!==0)for(a=t,Re=t.child;Re!==null;){for(De=a=Re;a!==null;){switch(Ee=a,Qe=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:j(4,Ee,Ee.return);break;case 1:h(Ee,Ee.return);var at=Ee.stateNode;if(typeof at.componentWillUnmount=="function"){p=Ee,o=Ee.return;try{r=p,at.props=r.memoizedProps,at.state=r.memoizedState,at.componentWillUnmount()}catch(lt){Rn(p,o,lt)}}break;case 5:h(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){ur(De);continue}}Qe!==null?(Qe.return=Ee,a=Qe):ur(De)}Re=Re.sibling}e:for(Re=null,De=t;;){if(De.tag===5){if(Re===null){Re=De;try{g=De.stateNode,ye?(x=g.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(J=De.stateNode,te=De.memoizedProps.style,R=te!=null&&te.hasOwnProperty("display")?te.display:null,J.style.display=Zn("display",R))}catch(lt){Rn(t,t.return,lt)}}}else if(De.tag===6){if(Re===null)try{De.stateNode.nodeValue=ye?"":De.memoizedProps}catch(lt){Rn(t,t.return,lt)}}else if((De.tag!==22&&De.tag!==23||De.memoizedState===null||De===t)&&De.child!==null){De.child.return=De,De=De.child;continue}if(De===t)break e;for(;De.sibling===null;){if(De.return===null||De.return===t)break e;Re===De&&(Re=null),De=De.return}Re===De&&(Re=null),De.sibling.return=De.return,De=De.sibling}}break;case 19:Je(r,t),Et(t),p&4&&pt(t);break;case 21:break;default:Je(r,t),Et(t)}}function Et(t){var r=t.flags;if(r&2){try{e:{for(var o=t.return;o!==null;){if(ne(o)){var p=o;break e}o=o.return}throw Error(d(160))}switch(p.tag){case 5:var g=p.stateNode;p.flags&32&&(yt(g,""),p.flags&=-33);var x=ve(t);Le(t,x,g);break;case 3:case 4:var R=p.stateNode.containerInfo,J=ve(t);Ce(t,J,R);break;default:throw Error(d(161))}}catch(te){Rn(t,t.return,te)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function qn(t,r,o){a=t,an(t)}function an(t,r,o){for(var p=(t.mode&1)!==0;a!==null;){var g=a,x=g.child;if(g.tag===22&&p){var R=g.memoizedState!==null||n;if(!R){var J=g.alternate,te=J!==null&&J.memoizedState!==null||s;J=n;var ye=s;if(n=R,(s=te)&&!ye)for(a=g;a!==null;)R=a,te=R.child,R.tag===22&&R.memoizedState!==null?wn(g):te!==null?(te.return=R,a=te):wn(g);for(;x!==null;)a=x,an(x),x=x.sibling;a=g,n=J,s=ye}vr(t)}else(g.subtreeFlags&8772)!==0&&x!==null?(x.return=g,a=x):vr(t)}}function vr(t){for(;a!==null;){var r=a;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:s||W(5,r);break;case 1:var p=r.stateNode;if(r.flags&4&&!s)if(o===null)p.componentDidMount();else{var g=r.elementType===r.type?o.memoizedProps:gr(r.type,o.memoizedProps);p.componentDidUpdate(g,o.memoizedState,p.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&ra(r,x,p);break;case 3:var R=r.updateQueue;if(R!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}ra(r,R,o)}break;case 5:var J=r.stateNode;if(o===null&&r.flags&4){o=J;var te=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":te.autoFocus&&o.focus();break;case"img":te.src&&(o.src=te.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ye=r.alternate;if(ye!==null){var Re=ye.memoizedState;if(Re!==null){var De=Re.dehydrated;De!==null&&Wi(De)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}s||r.flags&512&&G(r)}catch(Ee){Rn(r,r.return,Ee)}}if(r===t){a=null;break}if(o=r.sibling,o!==null){o.return=r.return,a=o;break}a=r.return}}function ur(t){for(;a!==null;){var r=a;if(r===t){a=null;break}var o=r.sibling;if(o!==null){o.return=r.return,a=o;break}a=r.return}}function wn(t){for(;a!==null;){var r=a;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{W(4,r)}catch(te){Rn(r,o,te)}break;case 1:var p=r.stateNode;if(typeof p.componentDidMount=="function"){var g=r.return;try{p.componentDidMount()}catch(te){Rn(r,g,te)}}var x=r.return;try{G(r)}catch(te){Rn(r,x,te)}break;case 5:var R=r.return;try{G(r)}catch(te){Rn(r,R,te)}}}catch(te){Rn(r,r.return,te)}if(r===t){a=null;break}var J=r.sibling;if(J!==null){J.return=r.return,a=J;break}a=r.return}}var xr=Math.ceil,jn=$.ReactCurrentDispatcher,kn=$.ReactCurrentOwner,Dt=$.ReactCurrentBatchConfig,ft=0,Mt=null,on=null,dn=0,$t=0,br=ui(0),Pt=0,ha=null,wr=0,Di=0,es=0,An=null,$n=null,Jo=0,Jl=1/0,fa=null,od=!1,_p=null,ro=null,ld=!1,io=null,ud=0,Gu=0,Cp=null,cd=-1,dd=0;function Ur(){return(ft&6)!==0?mt():cd!==-1?cd:cd=mt()}function so(t){return(t.mode&1)===0?1:(ft&2)!==0&&dn!==0?dn&-dn:Uc.transition!==null?(dd===0&&(dd=_a()),dd):(t=At,t!==0||(t=window.event,t=t===void 0?16:Us(t.type)),t)}function ts(t,r,o,p){if(50<Gu)throw Gu=0,Cp=null,Error(d(185));tr(t,o,p),((ft&2)===0||t!==Mt)&&(t===Mt&&((ft&2)===0&&(Di|=o),Pt===4&&ao(t,dn)),Zr(t,p),o===1&&ft===0&&(r.mode&1)===0&&(Jl=mt()+500,Tl&&Ss()))}function Zr(t,r){var o=t.callbackNode;gt(t,r);var p=zr(t,t===Mt?dn:0);if(p===0)o!==null&&Sr(o),t.callbackNode=null,t.callbackPriority=0;else if(r=p&-p,t.callbackPriority!==r){if(o!=null&&Sr(o),r===1)t.tag===0?Fc(Gh.bind(null,t)):Ei(Gh.bind(null,t)),Mc(function(){(ft&6)===0&&Ss()}),o=null;else{switch(Ds(p)){case 1:o=Mr;break;case 4:o=Zt;break;case 16:o=Ve;break;case 536870912:o=Fi;break;default:o=Ve}o=tf(o,Kh.bind(null,t))}t.callbackPriority=r,t.callbackNode=o}}function Kh(t,r){if(cd=-1,dd=0,(ft&6)!==0)throw Error(d(327));var o=t.callbackNode;if(Xl()&&t.callbackNode!==o)return null;var p=zr(t,t===Mt?dn:0);if(p===0)return null;if((p&30)!==0||(p&t.expiredLanes)!==0||r)r=pd(t,p);else{r=p;var g=ft;ft|=2;var x=Vh();(Mt!==t||dn!==r)&&(fa=null,Jl=mt()+500,Qo(t,r));do try{Ig();break}catch(J){Yh(t,J)}while(!0);Al(),jn.current=x,ft=g,on!==null?r=0:(Mt=null,dn=0,r=Pt)}if(r!==0){if(r===2&&(g=go(t),g!==0&&(p=g,r=jp(t,g))),r===1)throw o=ha,Qo(t,0),ao(t,p),Zr(t,mt()),o;if(r===6)ao(t,p);else{if(g=t.current.alternate,(p&30)===0&&!Ag(g)&&(r=pd(t,p),r===2&&(x=go(t),x!==0&&(p=x,r=jp(t,x))),r===1))throw o=ha,Qo(t,0),ao(t,p),Zr(t,mt()),o;switch(t.finishedWork=g,t.finishedLanes=p,r){case 0:case 1:throw Error(d(345));case 2:Zo(t,$n,fa);break;case 3:if(ao(t,p),(p&130023424)===p&&(r=Jo+500-mt(),10<r)){if(zr(t,0)!==0)break;if(g=t.suspendedLanes,(g&p)!==p){Ur(),t.pingedLanes|=t.suspendedLanes&g;break}t.timeoutHandle=Vi(Zo.bind(null,t,$n,fa),r);break}Zo(t,$n,fa);break;case 4:if(ao(t,p),(p&4194240)===p)break;for(r=t.eventTimes,g=-1;0<p;){var R=31-xe(p);x=1<<R,R=r[R],R>g&&(g=R),p&=~x}if(p=g,p=mt()-p,p=(120>p?120:480>p?480:1080>p?1080:1920>p?1920:3e3>p?3e3:4320>p?4320:1960*xr(p/1960))-p,10<p){t.timeoutHandle=Vi(Zo.bind(null,t,$n,fa),p);break}Zo(t,$n,fa);break;case 5:Zo(t,$n,fa);break;default:throw Error(d(329))}}}return Zr(t,mt()),t.callbackNode===o?Kh.bind(null,t):null}function jp(t,r){var o=An;return t.current.memoizedState.isDehydrated&&(Qo(t,r).flags|=256),t=pd(t,r),t!==2&&(r=$n,$n=o,r!==null&&Tp(r)),t}function Tp(t){$n===null?$n=t:$n.push.apply($n,t)}function Ag(t){for(var r=t;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var p=0;p<o.length;p++){var g=o[p],x=g.getSnapshot;g=g.value;try{if(!_n(x(),g))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ao(t,r){for(r&=~es,r&=~Di,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var o=31-xe(r),p=1<<o;t[o]=-1,r&=~p}}function Gh(t){if((ft&6)!==0)throw Error(d(327));Xl();var r=zr(t,0);if((r&1)===0)return Zr(t,mt()),null;var o=pd(t,r);if(t.tag!==0&&o===2){var p=go(t);p!==0&&(r=p,o=jp(t,p))}if(o===1)throw o=ha,Qo(t,0),ao(t,r),Zr(t,mt()),o;if(o===6)throw Error(d(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,Zo(t,$n,fa),Zr(t,mt()),null}function Np(t,r){var o=ft;ft|=1;try{return t(r)}finally{ft=o,ft===0&&(Jl=mt()+500,Tl&&Ss())}}function Xo(t){io!==null&&io.tag===0&&(ft&6)===0&&Xl();var r=ft;ft|=1;var o=Dt.transition,p=At;try{if(Dt.transition=null,At=1,t)return t()}finally{At=p,Dt.transition=o,ft=r,(ft&6)===0&&Ss()}}function Ep(){$t=br.current,rn(br)}function Qo(t,r){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Ao(o)),on!==null)for(o=on.return;o!==null;){var p=o;switch(El(p),p.tag){case 1:p=p.type.childContextTypes,p!=null&&Fa();break;case 3:Ri(),rn(fr),rn(Jn),sa();break;case 5:Su(p);break;case 4:Ri();break;case 13:rn(cn);break;case 19:rn(cn);break;case 10:Bn(p.type._context);break;case 22:case 23:Ep()}o=o.return}if(Mt=t,on=t=oo(t.current,null),dn=$t=r,Pt=0,ha=null,es=Di=wr=0,$n=An=null,js!==null){for(r=0;r<js.length;r++)if(o=js[r],p=o.interleaved,p!==null){o.interleaved=null;var g=p.next,x=o.pending;if(x!==null){var R=x.next;x.next=g,p.next=R}o.pending=p}js=null}return t}function Yh(t,r){do{var o=on;try{if(Al(),Ol.current=$o,Bo){for(var p=mn.memoizedState;p!==null;){var g=p.queue;g!==null&&(g.pending=null),p=p.next}Bo=!1}if(aa=0,It=Un=mn=null,Uo=!1,qo=0,kn.current=null,o===null||o.return===null){Pt=1,ha=r,on=null;break}e:{var x=t,R=o.return,J=o,te=r;if(r=dn,J.flags|=32768,te!==null&&typeof te=="object"&&typeof te.then=="function"){var ye=te,Re=J,De=Re.tag;if((Re.mode&1)===0&&(De===0||De===11||De===15)){var Ee=Re.alternate;Ee?(Re.updateQueue=Ee.updateQueue,Re.memoizedState=Ee.memoizedState,Re.lanes=Ee.lanes):(Re.updateQueue=null,Re.memoizedState=null)}var Qe=Hu(R);if(Qe!==null){Qe.flags&=-257,da(Qe,R,J,x,r),Qe.mode&1&&td(x,ye,r),r=Qe,te=ye;var at=r.updateQueue;if(at===null){var lt=new Set;lt.add(te),r.updateQueue=lt}else at.add(te);break e}else{if((r&1)===0){td(x,ye,r),Pp();break e}te=Error(d(426))}}else if(sn&&J.mode&1){var Kn=Hu(R);if(Kn!==null){(Kn.flags&65536)===0&&(Kn.flags|=256),da(Kn,R,J,x,r),Ua(ca(te,J));break e}}x=te=ca(te,J),Pt!==4&&(Pt=2),An===null?An=[x]:An.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var de=Wl(x,te,r);Ka(x,de);break e;case 1:J=te;var se=x.type,fe=x.stateNode;if((x.flags&128)===0&&(typeof se.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(ro===null||!ro.has(fe)))){x.flags|=65536,r&=-r,x.lanes|=r;var Be=Wu(x,J,r);Ka(x,Be);break e}}x=x.return}while(x!==null)}Xh(o)}catch(ht){r=ht,on===o&&o!==null&&(on=o=o.return);continue}break}while(!0)}function Vh(){var t=jn.current;return jn.current=$o,t===null?$o:t}function Pp(){(Pt===0||Pt===3||Pt===2)&&(Pt=4),Mt===null||(wr&268435455)===0&&(Di&268435455)===0||ao(Mt,dn)}function pd(t,r){var o=ft;ft|=2;var p=Vh();(Mt!==t||dn!==r)&&(fa=null,Qo(t,r));do try{Rg();break}catch(g){Yh(t,g)}while(!0);if(Al(),ft=o,jn.current=p,on!==null)throw Error(d(261));return Mt=null,dn=0,Pt}function Rg(){for(;on!==null;)Jh(on)}function Ig(){for(;on!==null&&!bi();)Jh(on)}function Jh(t){var r=ef(t.alternate,t,$t);t.memoizedProps=t.pendingProps,r===null?Xh(t):on=r,kn.current=null}function Xh(t){var r=t;do{var o=r.alternate;if(t=r.return,(r.flags&32768)===0){if(o=Vl(o,r,$t),o!==null){on=o;return}}else{if(o=e(o,r),o!==null){o.flags&=32767,on=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Pt=6,on=null;return}}if(r=r.sibling,r!==null){on=r;return}on=r=t}while(r!==null);Pt===0&&(Pt=5)}function Zo(t,r,o){var p=At,g=Dt.transition;try{Dt.transition=null,At=1,Og(t,r,o,p)}finally{Dt.transition=g,At=p}return null}function Og(t,r,o,p){do Xl();while(io!==null);if((ft&6)!==0)throw Error(d(327));o=t.finishedWork;var g=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(d(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(cl(t,x),t===Mt&&(on=Mt=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ld||(ld=!0,tf(Ve,function(){return Xl(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=Dt.transition,Dt.transition=null;var R=At;At=1;var J=ft;ft|=4,kn.current=null,_(t,o),_t(o,t),fp(Yi),_i=!!Cl,Yi=Cl=null,t.current=o,qn(o),as(),ft=J,At=R,Dt.transition=x}else t.current=o;if(ld&&(ld=!1,io=t,ud=g),x=t.pendingLanes,x===0&&(ro=null),K(o.stateNode),Zr(t,mt()),r!==null)for(p=t.onRecoverableError,o=0;o<r.length;o++)g=r[o],p(g.value,{componentStack:g.stack,digest:g.digest});if(od)throw od=!1,t=_p,_p=null,t;return(ud&1)!==0&&t.tag!==0&&Xl(),x=t.pendingLanes,(x&1)!==0?t===Cp?Gu++:(Gu=0,Cp=t):Gu=0,Ss(),null}function Xl(){if(io!==null){var t=Ds(ud),r=Dt.transition,o=At;try{if(Dt.transition=null,At=16>t?16:t,io===null)var p=!1;else{if(t=io,io=null,ud=0,(ft&6)!==0)throw Error(d(331));var g=ft;for(ft|=4,a=t.current;a!==null;){var x=a,R=x.child;if((a.flags&16)!==0){var J=x.deletions;if(J!==null){for(var te=0;te<J.length;te++){var ye=J[te];for(a=ye;a!==null;){var Re=a;switch(Re.tag){case 0:case 11:case 15:j(8,Re,x)}var De=Re.child;if(De!==null)De.return=Re,a=De;else for(;a!==null;){Re=a;var Ee=Re.sibling,Qe=Re.return;if(ae(Re),Re===ye){a=null;break}if(Ee!==null){Ee.return=Qe,a=Ee;break}a=Qe}}}var at=x.alternate;if(at!==null){var lt=at.child;if(lt!==null){at.child=null;do{var Kn=lt.sibling;lt.sibling=null,lt=Kn}while(lt!==null)}}a=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,a=R;else e:for(;a!==null;){if(x=a,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:j(9,x,x.return)}var de=x.sibling;if(de!==null){de.return=x.return,a=de;break e}a=x.return}}var se=t.current;for(a=se;a!==null;){R=a;var fe=R.child;if((R.subtreeFlags&2064)!==0&&fe!==null)fe.return=R,a=fe;else e:for(R=se;a!==null;){if(J=a,(J.flags&2048)!==0)try{switch(J.tag){case 0:case 11:case 15:W(9,J)}}catch(ht){Rn(J,J.return,ht)}if(J===R){a=null;break e}var Be=J.sibling;if(Be!==null){Be.return=J.return,a=Be;break e}a=J.return}}if(ft=g,Ss(),E&&typeof E.onPostCommitFiberRoot=="function")try{E.onPostCommitFiberRoot(zn,t)}catch{}p=!0}return p}finally{At=o,Dt.transition=r}}return!1}function Qh(t,r,o){r=ca(o,r),r=Wl(t,r,1),t=di(t,r,1),r=Ur(),t!==null&&(tr(t,1,r),Zr(t,r))}function Rn(t,r,o){if(t.tag===3)Qh(t,t,o);else for(;r!==null;){if(r.tag===3){Qh(r,t,o);break}else if(r.tag===1){var p=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof p.componentDidCatch=="function"&&(ro===null||!ro.has(p))){t=ca(o,t),t=Wu(r,t,1),r=di(r,t,1),t=Ur(),r!==null&&(tr(r,1,t),Zr(r,t));break}}r=r.return}}function Dg(t,r,o){var p=t.pingCache;p!==null&&p.delete(r),r=Ur(),t.pingedLanes|=t.suspendedLanes&o,Mt===t&&(dn&o)===o&&(Pt===4||Pt===3&&(dn&130023424)===dn&&500>mt()-Jo?Qo(t,0):es|=o),Zr(t,r)}function Zh(t,r){r===0&&((t.mode&1)===0?r=1:(r=qt,qt<<=1,(qt&130023424)===0&&(qt=4194304)));var o=Ur();t=Li(t,r),t!==null&&(tr(t,r,o),Zr(t,o))}function Mg(t){var r=t.memoizedState,o=0;r!==null&&(o=r.retryLane),Zh(t,o)}function zg(t,r){var o=0;switch(t.tag){case 13:var p=t.stateNode,g=t.memoizedState;g!==null&&(o=g.retryLane);break;case 19:p=t.stateNode;break;default:throw Error(d(314))}p!==null&&p.delete(r),Zh(t,o)}var ef;ef=function(t,r,o){if(t!==null)if(t.memoizedProps!==r.pendingProps||fr.current)rr=!0;else{if((t.lanes&o)===0&&(r.flags&128)===0)return rr=!1,Sp(t,r,o);rr=(t.flags&131072)!==0}else rr=!1,sn&&(r.flags&1048576)!==0&&Nl(r,Nr,r.index);switch(r.lanes=0,r.tag){case 2:var p=r.type;Yl(t,r),t=r.pendingProps;var g=za(r,Jn.current);ta(r,o),g=zl(null,r,p,t,g,o);var x=_u();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,or(p)?(x=!0,Wa(r)):x=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,Rl(r),g.updater=Go,r.stateNode=g,g._reactInternals=r,Mu(r,p,t,o),r=no(null,r,p,!0,x,o)):(r.tag=0,sn&&x&&Qs(r),yr(null,r,g,o),r=r.child),r;case 16:p=r.elementType;e:{switch(Yl(t,r),t=r.pendingProps,g=p._init,p=g(p._payload),r.type=p,g=r.tag=Wg(p),t=gr(p,t),g){case 0:r=pa(null,r,p,t,o);break e;case 1:r=Qr(null,r,p,t,o);break e;case 11:r=rd(null,r,p,t,o);break e;case 14:r=id(null,r,p,gr(p.type,t),o);break e}throw Error(d(306,p,""))}return r;case 0:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),pa(t,r,p,g,o);case 1:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),Qr(t,r,p,g,o);case 3:e:{if(Bl(r),t===null)throw Error(d(387));p=r.pendingProps,x=r.memoizedState,g=x.element,na(t,r),Il(r,p,null,o);var R=r.memoizedState;if(p=R.element,x.isDehydrated)if(x={element:p,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){g=ca(Error(d(423)),r),r=Bu(t,r,p,o,g);break e}else if(p!==g){g=ca(Error(d(424)),r),r=Bu(t,r,p,o,g);break e}else for(Ln=bs(r.stateNode.containerInfo.firstChild),mr=r,sn=!0,Vr=null,o=zo(r,null,p,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ba(),p===g){r=Er(t,r,o);break e}yr(t,r,p,o)}r=r.child}return r;case 5:return ku(r),t===null&&Pl(r),p=r.type,g=r.pendingProps,x=t!==null?t.memoizedProps:null,R=g.children,Gs(p,g)?R=null:x!==null&&Gs(p,x)&&(r.flags|=32),Hl(t,r),yr(t,r,R,o),r.child;case 6:return t===null&&Pl(r),null;case 13:return $l(t,r,o);case 4:return ia(r,r.stateNode.containerInfo),p=r.pendingProps,t===null?r.child=Cs(r,null,p,o):yr(t,r,p,o),r.child;case 11:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),rd(t,r,p,g,o);case 7:return yr(t,r,r.pendingProps,o),r.child;case 8:return yr(t,r,r.pendingProps.children,o),r.child;case 12:return yr(t,r,r.pendingProps.children,o),r.child;case 10:e:{if(p=r.type._context,g=r.pendingProps,x=r.memoizedProps,R=g.value,en(Fo,p._currentValue),p._currentValue=R,x!==null)if(_n(x.value,R)){if(x.children===g.children&&!fr.current){r=Er(t,r,o);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var J=x.dependencies;if(J!==null){R=x.child;for(var te=J.firstContext;te!==null;){if(te.context===p){if(x.tag===1){te=Ai(-1,o&-o),te.tag=2;var ye=x.updateQueue;if(ye!==null){ye=ye.shared;var Re=ye.pending;Re===null?te.next=te:(te.next=Re.next,Re.next=te),ye.pending=te}}x.lanes|=o,te=x.alternate,te!==null&&(te.lanes|=o),$a(x.return,o,r),J.lanes|=o;break}te=te.next}}else if(x.tag===10)R=x.type===r.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(d(341));R.lanes|=o,J=R.alternate,J!==null&&(J.lanes|=o),$a(R,o,r),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===r){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}yr(t,r,g.children,o),r=r.child}return r;case 9:return g=r.type,p=r.pendingProps.children,ta(r,o),g=Br(g),p=p(g),r.flags|=1,yr(t,r,p,o),r.child;case 14:return p=r.type,g=gr(p,r.pendingProps),g=gr(p.type,g),id(t,r,p,g,o);case 15:return tn(t,r,r.type,r.pendingProps,o);case 17:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:gr(p,g),Yl(t,r),r.tag=1,or(p)?(t=!0,Wa(r)):t=!1,ta(r,o),Qc(r,p,g),Mu(r,p,g,o),no(null,r,p,!0,t,o);case 19:return $u(t,r,o);case 22:return sd(t,r,o)}throw Error(d(156,r.tag))};function tf(t,r){return zi(t,r)}function Fg(t,r,o,p){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=p,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,r,o,p){return new Fg(t,r,o,p)}function Lp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Wg(t){if(typeof t=="function")return Lp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Fe)return 11;if(t===L)return 14}return 2}function oo(t,r){var o=t.alternate;return o===null?(o=Mi(t.tag,r,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=r,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,r=t.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function hd(t,r,o,p,g,x){var R=2;if(p=t,typeof t=="function")Lp(t)&&(R=1);else if(typeof t=="string")R=5;else e:switch(t){case V:return el(o.children,g,x,r);case le:R=8,g|=8;break;case Pe:return t=Mi(12,o,r,g|2),t.elementType=Pe,t.lanes=x,t;case re:return t=Mi(13,o,r,g),t.elementType=re,t.lanes=x,t;case be:return t=Mi(19,o,r,g),t.elementType=be,t.lanes=x,t;case X:return fd(o,g,x,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case we:R=10;break e;case oe:R=9;break e;case Fe:R=11;break e;case L:R=14;break e;case ee:R=16,p=null;break e}throw Error(d(130,t==null?t:typeof t,""))}return r=Mi(R,o,r,g),r.elementType=t,r.type=p,r.lanes=x,r}function el(t,r,o,p){return t=Mi(7,t,p,r),t.lanes=o,t}function fd(t,r,o,p){return t=Mi(22,t,p,r),t.elementType=X,t.lanes=o,t.stateNode={isHidden:!1},t}function Ap(t,r,o){return t=Mi(6,t,null,r),t.lanes=o,t}function Rp(t,r,o){return r=Mi(4,t.children!==null?t.children:[],t.key,r),r.lanes=o,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function Hg(t,r,o,p,g){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wi(0),this.expirationTimes=wi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wi(0),this.identifierPrefix=p,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function Ip(t,r,o,p,g,x,R,J,te){return t=new Hg(t,r,o,J,te),r===1?(r=1,x===!0&&(r|=8)):r=0,x=Mi(3,null,null,r),t.current=x,x.stateNode=t,x.memoizedState={element:p,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rl(x),t}function Bg(t,r,o){var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ce,key:p==null?null:""+p,children:t,containerInfo:r,implementation:o}}function nf(t){if(!t)return ks;t=t._reactInternals;e:{if(Mn(t)!==t||t.tag!==1)throw Error(d(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(or(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(d(171))}if(t.tag===1){var o=t.type;if(or(o))return vu(t,o,r)}return r}function rf(t,r,o,p,g,x,R,J,te){return t=Ip(o,p,!0,t,g,x,R,J,te),t.context=nf(null),o=t.current,p=Ur(),g=so(o),x=Ai(p,g),x.callback=r??null,di(o,x,g),t.current.lanes=g,tr(t,g,p),Zr(t,p),t}function md(t,r,o,p){var g=r.current,x=Ur(),R=so(g);return o=nf(o),r.context===null?r.context=o:r.pendingContext=o,r=Ai(x,R),r.payload={element:t},p=p===void 0?null:p,p!==null&&(r.callback=p),t=di(g,r,R),t!==null&&(ts(t,g,R,x),Ho(t,g,R)),R}function gd(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function sf(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<r?o:r}}function Op(t,r){sf(t,r),(t=t.alternate)&&sf(t,r)}function Ug(){return null}var af=typeof reportError=="function"?reportError:function(t){console.error(t)};function Dp(t){this._internalRoot=t}yd.prototype.render=Dp.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(d(409));md(t,r,null,null)},yd.prototype.unmount=Dp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;Xo(function(){md(null,t,null,null)}),r[Ji]=null}};function yd(t){this._internalRoot=t}yd.prototype.unstable_scheduleHydration=function(t){if(t){var r=os();t={blockedOn:null,target:t,priority:r};for(var o=0;o<Vn.length&&r!==0&&r<Vn[o].priority;o++);Vn.splice(o,0,t),o===0&&Fs(t)}};function Mp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function of(){}function qg(t,r,o,p,g){if(g){if(typeof p=="function"){var x=p;p=function(){var ye=gd(R);x.call(ye)}}var R=rf(r,p,t,0,null,!1,!1,"",of);return t._reactRootContainer=R,t[Ji]=R.current,ys(t.nodeType===8?t.parentNode:t),Xo(),R}for(;g=t.lastChild;)t.removeChild(g);if(typeof p=="function"){var J=p;p=function(){var ye=gd(te);J.call(ye)}}var te=Ip(t,0,!1,null,null,!1,!1,"",of);return t._reactRootContainer=te,t[Ji]=te.current,ys(t.nodeType===8?t.parentNode:t),Xo(function(){md(r,te,o,p)}),te}function xd(t,r,o,p,g){var x=o._reactRootContainer;if(x){var R=x;if(typeof g=="function"){var J=g;g=function(){var te=gd(R);J.call(te)}}md(r,R,t,g)}else R=qg(o,r,t,g,p);return gd(R)}ja=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var o=hn(r.pendingLanes);o!==0&&(Ca(r,o|1),Zr(r,mt()),(ft&6)===0&&(Jl=mt()+500,Ss()))}break;case 13:Xo(function(){var p=Li(t,1);if(p!==null){var g=Ur();ts(p,t,1,g)}}),Op(t,1)}},Ms=function(t){if(t.tag===13){var r=Li(t,134217728);if(r!==null){var o=Ur();ts(r,t,134217728,o)}Op(t,134217728)}},Ta=function(t){if(t.tag===13){var r=so(t),o=Li(t,r);if(o!==null){var p=Ur();ts(o,t,r,p)}Op(t,r)}},os=function(){return At},ls=function(t,r){var o=At;try{return At=t,r()}finally{At=o}},dr=function(t,r,o){switch(r){case"input":if(nt(t,o),r=o.name,o.type==="radio"&&r!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var p=o[r];if(p!==t&&p.form===t.form){var g=bn(p);if(!g)throw Error(d(90));Wt(p),nt(p,g)}}}break;case"textarea":ge(t,o);break;case"select":r=o.value,r!=null&&rt(t,!!o.multiple,r,!1)}},vn=Np,Qt=Xo;var $g={usingClientEntryPoint:!1,Events:[fn,Cn,bn,er,On,Np]},Yu={findFiberByHostInstance:Pn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kg={bundleType:Yu.bundleType,version:Yu.version,rendererPackageName:Yu.rendererPackageName,rendererConfig:Yu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:$.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=sr(t),t===null?null:t.stateNode},findFiberByHostInstance:Yu.findFiberByHostInstance||Ug,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bd.isDisabled&&bd.supportsFiber)try{zn=bd.inject(Kg),E=bd}catch{}}return ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$g,ei.createPortal=function(t,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Mp(r))throw Error(d(200));return Bg(t,r,null,o)},ei.createRoot=function(t,r){if(!Mp(t))throw Error(d(299));var o=!1,p="",g=af;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(p=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=Ip(t,1,!1,null,null,o,!1,p,g),t[Ji]=r.current,ys(t.nodeType===8?t.parentNode:t),new Dp(r)},ei.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(d(188)):(t=Object.keys(t).join(","),Error(d(268,t)));return t=sr(r),t=t===null?null:t.stateNode,t},ei.flushSync=function(t){return Xo(t)},ei.hydrate=function(t,r,o){if(!vd(r))throw Error(d(200));return xd(null,t,r,!0,o)},ei.hydrateRoot=function(t,r,o){if(!Mp(t))throw Error(d(405));var p=o!=null&&o.hydratedSources||null,g=!1,x="",R=af;if(o!=null&&(o.unstable_strictMode===!0&&(g=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(R=o.onRecoverableError)),r=rf(r,null,t,1,o??null,g,!1,x,R),t[Ji]=r.current,ys(t),p)for(t=0;t<p.length;t++)o=p[t],g=o._getVersion,g=g(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,g]:r.mutableSourceEagerHydrationData.push(o,g);return new yd(r)},ei.render=function(t,r,o){if(!vd(r))throw Error(d(200));return xd(null,t,r,!1,o)},ei.unmountComponentAtNode=function(t){if(!vd(t))throw Error(d(40));return t._reactRootContainer?(Xo(function(){xd(null,null,t,!1,function(){t._reactRootContainer=null,t[Ji]=null})}),!0):!1},ei.unstable_batchedUpdates=Np,ei.unstable_renderSubtreeIntoContainer=function(t,r,o,p){if(!vd(o))throw Error(d(200));if(t==null||t._reactInternals===void 0)throw Error(d(38));return xd(t,r,o,!1,p)},ei.version="18.3.1-next-f1338f8080-20240426",ei}var mf;function ry(){if(mf)return Wp.exports;mf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(c){console.error(c)}}return l(),Wp.exports=ny(),Wp.exports}var gf;function iy(){if(gf)return wd;gf=1;var l=ry();return wd.createRoot=l.createRoot,wd.hydrateRoot=l.hydrateRoot,wd}var sy=iy();const ay=[["Avery","Morgan","averym","Avery","p1"],["Jordan","Brooks","jbrooks17","Jordan Brooks","p1"],["Taylor","Reed","treed","T. Reed","p1"],["Casey","Nguyen","cnguyen","Casey","p1"],["Riley","Davis","rileyd","Riley","p1"],["Maya","Patel","maya-p","Maya","p3"],["Cameron","Lee","clee","Cameron Lee","p3"],["Sydney","Wilson","sydneyw","Sydney","p3"],["Quinn","Martinez","qmartinez","Quinn","p3"],["Bailey","Adams","bailey_a","Bailey","p5"],["Sam","Rivera","rivera-s","Sam","p5"],["Charlie","Brown","charlieb","Charlie","p6"],["Drew","Johnson","drewj","Drew","p6"],["Alex","Kim","alexk","Alex","p7"],["Robin","Clark","robin-c","Robin","p7"],["Jamie","Flores","jflores","Jamie","p8"]],oh=ay.map(([l,c,d,f,m],y)=>({id:`sample-${y+1}`,first:l,last:c,sheetName:y===3||y===11?null:`${l} ${c}`,github:d,studentName:f,sections:y===0?["p1","p3"]:[m],status:y%5===0?"Active now":y%4===0?"Viewing page":"No recent signal",current:y%3===0?"Strings and Variables":y%3===1?"Format a Summary":"Intro to Arrays",assignments:[{id:"strings",name:"Strings and Variables",type:"Lesson",status:"Completed",score:y%4===0?null:8+y%3,possible:10,submitted:"2026-11-02"},{id:"summary",name:"Format a Summary",type:"Challenge",status:y%4===0?"Started":"Completed",score:y%4===0?null:11+y%5,possible:15,submitted:"2026-11-03"},{id:"decisions",name:"Decision Tree",type:"Challenge",status:y%3===0?"Submitted":"Needs revision",score:y%3===0?10:null,possible:20,submitted:"2026-10-28"},{id:"reflection",name:"Debugging Reflection",type:"Lesson",status:"Practice completed",score:null,possible:5,submitted:"2026-10-26"}],weekly:{"2026-11-02":y%4===0?0:19+y%6,"2026-10-26":y%3===0?12:8+y%5}})),oy=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Dd(l=new Date){const c=Object.fromEntries(oy.formatToParts(l).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(Date.UTC(Number(c.year),Number(c.month)-1,Number(c.day)));return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function ly(l=new Date,c=8){const d=new Date(Dd(l)+"T12:00:00Z");return Array.from({length:c},(f,m)=>{const y=new Date(d);return y.setUTCDate(y.getUTCDate()-m*7),y.toISOString().slice(0,10)})}const uc=l=>new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}),uy=(l,c,d)=>`${l}|${c}|${d}`;function cy({response:l,type:c,aiUse:d,aiDetails:f}){return["essay","logic-puzzle"].includes(c)?String(l).trim().length<10?"Write your answer and explain your thinking.":["none","disclosed"].includes(d)?d==="disclosed"&&String(f).trim().length<5?"Describe which parts involved AI.":"":"Complete the AI-use declaration.":"Select an essay or logic puzzle."}const dy=[{id:"seed-journal-1",sectionId:"p1",studentId:"sample-2",studentName:"Jordan Brooks",courseId:"computer-science-1",week:Dd(),type:"essay",response:"When I debug code, I first reproduce the problem and read the error carefully. Next I try one small change and test again. I keep notes so I can explain what fixed the problem and why.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()},{id:"seed-journal-2",sectionId:"p1",studentId:"sample-3",studentName:"Taylor Reed",courseId:"computer-science-1",week:Dd(),type:"logic-puzzle",response:"The differences are 4, 6, 8, and 10. The next difference is 12, so the next number is 42. This also follows the pattern n(n+1), starting at n = 1.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()}],Ps={"game-programming":[{id:"csharp-foundations",title:"C# Foundations",description:"Build the logic behind games.",lessons:["csharp-variables","csharp-conditionals"]},{id:"unity-systems",title:"Unity Gameplay",description:"Connect scripts and game mechanics.",lessons:["unity-colliders","unity-player-controller","unity-score"]}],"mobile-app-dev":[{id:"web-basics",title:"Web Foundations",description:"Create and style interface elements.",lessons:["web-layout","web-events"]},{id:"react-foundations",title:"React Essentials",description:"Build reusable and interactive UI.",lessons:["react-components","react-state"]}],uil:[{id:"java-language",title:"Java Language & Tracing",description:"Reason about loops and variables.",lessons:["uil-loops","uil-methods"]},{id:"java-data",title:"Data Structures",description:"Trace arrays and string operations.",lessons:["uil-arrays","uil-strings"]}],"tsi-math":[{id:"tsi-quantitative",title:"Quantitative Reasoning",description:"Rates, ratios, percentages, and proportions.",lessons:["tsi-ratios","tsi-percents"]},{id:"tsi-algebra",title:"Algebraic Reasoning",description:"Solve equations and interpret graphs.",lessons:["tsi-equations","tsi-slope"]}],capstone:[{id:"capstone-discover",title:"Discover the Problem",description:"Investigate a need worth solving.",lessons:["capstone-discovery","capstone-interviews"]},{id:"capstone-validate",title:"Prototype & Validate",description:"Turn evidence into an iterated prototype.",lessons:["capstone-prototype","capstone-feedback"]}]},yc=[{id:"asvab",title:"ASVAB",subtitle:"Military aptitude",description:"Start with the four AFQT subjects; technical subtests can be added later.",reference:"https://www.officialasvab.com/applicants/sample-questions/",topics:[{id:"asvab-ar",title:"Arithmetic Reasoning",description:"Use math to solve everyday word problems.",questions:[{id:"asvab-ar-sample-01",prompt:"A supply team divides 96 bolts equally among 8 tool kits. How many bolts go into each kit?",options:["8","10","12","16"],correct:2,explanation:"Divide 96 by 8. Each tool kit receives 12 bolts."},{id:"asvab-ar-sample-02",prompt:"A delivery vehicle travels 180 miles in 3 hours at a steady speed. What is its average speed?",options:["45 mph","60 mph","75 mph","90 mph"],correct:1,explanation:"Average speed equals distance divided by time: 180 ÷ 3 = 60 mph."}]},{id:"asvab-wk",title:"Word Knowledge",description:"Practice synonyms and vocabulary in context.",questions:[{id:"asvab-wk-sample-01",prompt:'In the sentence "The technician was meticulous when checking each connection," meticulous most nearly means:',options:["hurried","careful","uninterested","unprepared"],correct:1,explanation:"Meticulous describes someone who gives careful attention to detail."},{id:"asvab-wk-sample-02",prompt:'The word "scarce" most nearly means:',options:["plentiful","fragile","limited","unusual"],correct:2,explanation:"If something is scarce, there is not much of it available."}]},{id:"asvab-pc",title:"Paragraph Comprehension",description:"Identify main ideas and supporting details.",questions:[{id:"asvab-pc-sample-01",prompt:"Passage: The neighborhood library added Saturday hours because weekday attendance had increased. Staff hope the extra day will help working families visit. Why did the library extend its schedule?",options:["To replace weekday hours","To make visits easier for more people","To reduce staff","To host only weekend events"],correct:1,explanation:"The passage says Saturday hours respond to demand and help working families visit."},{id:"asvab-pc-sample-02",prompt:"Passage: Before using the lab, workers inspect equipment, record damaged items, and report problems. This routine helps prevent interruptions and injuries. What is the main purpose of the routine?",options:["Improving safety and reliability","Making the lab look new","Reducing all written records","Increasing equipment costs"],correct:0,explanation:"The checklist catches problems early and lowers risk to people and equipment."}]},{id:"asvab-mk",title:"Mathematics Knowledge",description:"Review algebra, geometry, and number sense.",questions:[{id:"asvab-mk-sample-01",prompt:"Solve for x: 3(x − 2) = 15.",options:["3","5","7","9"],correct:2,explanation:"Divide by 3: x − 2 = 5. Add 2: x = 7."},{id:"asvab-mk-sample-02",prompt:"What is the area of a triangle with a base of 10 units and a height of 7 units?",options:["17 square units","35 square units","70 square units","140 square units"],correct:1,explanation:"Triangle area is one-half times base times height: (10 × 7) ÷ 2 = 35."}]}]},{id:"sat",title:"SAT",subtitle:"Digital SAT",description:"Practice the Reading and Writing and Math sections. These samples are not adaptive and do not produce SAT scores.",reference:"https://satsuite.collegeboard.org/sat/practice-preparation",topics:[{id:"sat-rw",title:"Reading and Writing",description:"Interpret short passages, revise sentences, and choose transitions.",questions:[{id:"sat-rw-sample-01",prompt:'Choose the best transition: "Maya planned to bike to school. _____, heavy rain forced her to take the bus."',options:["For example","However","Similarly","Therefore"],correct:1,explanation:"However signals the contrast between Maya's plan and what happened."},{id:"sat-rw-sample-02",prompt:"Choose the grammatically correct sentence.",options:["Each of the notebooks have a label.","Each of the notebooks has a label.","Each of the notebooks are labeled.","Each of the notebook have labels."],correct:1,explanation:"The subject each is singular, so it takes has."}]},{id:"sat-math",title:"Math",description:"Use algebra and problem-solving strategies.",questions:[{id:"sat-math-sample-01",prompt:"If f(x) = 2x + 5, what is f(4)?",options:["9","11","13","18"],correct:2,explanation:"Substitute 4 for x: f(4) = 2(4) + 5 = 13."},{id:"sat-math-sample-02",prompt:"If 2x + y = 11 and y = 3, what is x?",options:["3","4","5","7"],correct:1,explanation:"Replace y with 3: 2x + 3 = 11, so 2x = 8 and x = 4."}]}]},{id:"act",title:"ACT",subtitle:"Enhanced ACT",description:"Practice English, Math, Reading, and optional Science using the updated ACT structure.",reference:"https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/act-exam-sections-and-structure.html",topics:[{id:"act-english",title:"English",description:"Revise sentences for grammar and clarity.",questions:[{id:"act-english-sample-01",prompt:'Choose the correct verb: "The team of engineers _____ ready to begin."',options:["are","is","were","have"],correct:1,explanation:"The singular subject team takes the singular verb is."},{id:"act-english-sample-02",prompt:"Choose the correctly punctuated sentence.",options:["After the storm the street was quiet.","After the storm, the street was quiet.","After, the storm the street was quiet.","After the storm the, street was quiet."],correct:1,explanation:"An introductory phrase is commonly followed by a comma."}]},{id:"act-math",title:"Math",description:"Practice algebra, geometry, and problem solving.",questions:[{id:"act-math-sample-01",prompt:"What is the slope of the line through (2, 1) and (6, 9)?",options:["1","2","4","8"],correct:1,explanation:"Slope = change in y ÷ change in x = (9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2."},{id:"act-math-sample-02",prompt:"A rectangle measures 8 inches by 5 inches. What is its perimeter?",options:["13 inches","26 inches","40 inches","80 inches"],correct:1,explanation:"Perimeter = 2(length + width) = 2(8 + 5) = 26 inches."}]},{id:"act-reading",title:"Reading",description:"Find key details and reasonable inferences.",questions:[{id:"act-reading-sample-01",prompt:"Passage: Lena repaired an old bicycle rather than buy a new one. She replaced the chain and adjusted the brakes so she could use it to commute. Which statement is supported?",options:["Lena sold the bike.","Lena intends to ride the repaired bike.","Lena cannot fix brakes.","Lena purchased a new bike."],correct:1,explanation:"The passage explicitly says Lena repaired the bike to use it for commuting."},{id:"act-reading-sample-02",prompt:"Passage: Residents created a neighborhood garden on an empty lot. Volunteers donated seeds, installed raised beds, and shared the harvest. What best describes the project?",options:["A commercial farm run by one company","A volunteer project that benefits neighbors","A plan to close the lot permanently","An indoor science experiment"],correct:1,explanation:"The volunteers worked together on a shared garden and harvest."}]},{id:"act-science",title:"Science (optional)",description:"Interpret experimental results, charts, and evidence.",questions:[{id:"act-science-sample-01",prompt:"In an experiment, a plant grew 2 cm at 10°C, 4 cm at 20°C, and 6 cm at 30°C over the same period. What pattern is shown?",options:["Growth decreases as temperature increases.","Growth remains constant.","Growth increases with temperature in these trials.","Temperature has no measurable relationship."],correct:2,explanation:"The recorded growth rises from 2 to 4 to 6 cm as temperature increases across these trials."},{id:"act-science-sample-02",prompt:"Two identical seedlings get the same light and water. One receives fertilizer and the other does not. Which variable is intentionally changed?",options:["Amount of light","Amount of water","Type of plant","Use of fertilizer"],correct:3,explanation:"Fertilizer is the independent variable; the other conditions are kept the same."}]}]}],yf=yc.map(l=>({id:l.id,title:l.title,description:l.description,lessons:l.topics.map(c=>c.id)})),py=Object.fromEntries(yc.flatMap(l=>l.topics.map(c=>[c.id,{id:c.id,title:c.title,summary:c.description,language:"text",kind:"Sample practice",trackId:l.id}]))),hy=l=>{for(const c of yc){const d=c.topics.find(f=>f.id===l);if(d)return{track:c,topic:d}}return null};yc.reduce((l,c)=>l+c.topics.reduce((d,f)=>d+f.questions.length,0),0);const fy=[{id:"01-how-programs-work/01-first-message",unit:1,unitName:"How Programs Work",lesson:1,slug:"01-first-message",title:"Instructions and Output",concept:"Output and strings",summary:"Tell a computer what to display using a simple Python instruction.",mode:"script",starter:`# Use print() to display the exact welcome message.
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
`}],my=[{id:"02-values-and-variables/01-meet-variables",unit:2,unitName:"Values, Variables & Expressions",lesson:1,slug:"01-meet-variables",title:"Names for Changing Information",concept:"Variables and assignment  ",summary:"Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.",mode:"script",starter:`# Name the player with a variable, then display the required message.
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
`}],gy=[{id:"03-functions-and-parameters/01-functions-return",unit:3,unitName:"Functions, Parameters & Return Values",lesson:1,slug:"01-functions-return",title:"Returning an Answer",concept:"Function definitions and return  ",summary:"A function packages instructions into a reusable operation. A function can give a result back with `return`.",mode:"function",starter:`def increment_number(number):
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
`}],yy=[{id:"04-comparisons-and-boolean-logic/01-comparisons",unit:4,unitName:"Comparisons & Boolean Logic",lesson:1,slug:"01-comparisons",title:"Ask Python a Question",concept:"Comparison operators and Boolean values  ",summary:"A comparison is a question that evaluates to a Boolean value: `True` or `False`.",mode:"function",starter:`def has_required_points(current, required):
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
`}],vy=[{id:"05-conditional-execution/01-first-if",unit:5,unitName:"Conditional Execution",lesson:1,slug:"01-first-if",title:"Make a Choice with if",concept:"If statements and indentation  ",summary:"Programs can make a choice based on a Boolean expression. Python executes the indented body of an if statement only when its condition is true.",mode:"function",starter:`def classify_temperature(temperature):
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
`}],xy=[{id:"06-iteration/01-for-ranges",unit:6,unitName:"Iteration & Accumulation",lesson:1,slug:"01-for-ranges",title:"Repeat an Instruction",concept:"For loops and ranges  ",summary:"A loop makes Python repeat an instruction without copying the same line over and over. `range()` produces a sequence of integer values.",mode:"script",starter:`# Use one loop to print the integers 1 through 4.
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
`}],by=[{id:"07-strings-and-text/01-index-and-length",unit:7,unitName:"Strings & Text Processing",lesson:1,slug:"01-index-and-length",title:"Read Characters by Position",concept:"String indexing and length",summary:"A string is an ordered sequence of characters. Positions start at zero, and negative indexes count from the end.",mode:"function",starter:`def edge_letters(text):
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
`}],wy=[{id:"08-lists-and-collections/01-list-indexing",unit:8,unitName:"Lists & Collections",lesson:1,slug:"01-list-indexing",title:"Read Values from a List",concept:"Lists, indexes, negative positions",summary:"A list stores several values in order, and each can be read using its position.",mode:"function",starter:`def end_points(values):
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
`}],ky=[{id:"09-dictionaries-and-data/01-keys-and-values",unit:9,unitName:"Dictionaries & Data",lesson:1,slug:"01-keys-and-values",title:"Look Up Information by Key",concept:"Dictionary lookup and get",summary:"Dictionaries connect unique keys with values, letting a program retrieve information by name.",mode:"function",starter:`def price_for(prices, item):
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
`}],Sy=[{id:"10-algorithms-and-testing/01-while-and-sentinels",unit:10,unitName:"Algorithms & Testing",lesson:1,slug:"01-while-and-sentinels",title:"Repeat Until a Stop Signal",concept:"While loops and sentinel values",summary:"A `while` loop repeats until a condition changes, making it useful when the stopping point is part of the input.",mode:"function",starter:`def before_stop(events):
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
`}],_y=[...fy,...my,...gy,...yy,...vy,...xy,...by,...wy,...ky,...Sy],Em={"python-strings":{title:"Strings and Variables",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Create a greeting using a name and a favorite topic.",starter:`name = "Jordan"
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
`,console:"Run, Check and Submit are simulated in this React design lab."},"tsi-percents":{title:"Percents and Discounts",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Use percentages in everyday situations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-equations":{title:"Solve Linear Equations",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Solve a one-variable equation with inverse operations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-slope":{title:"Slope and Rate of Change",kind:"Challenge",difficulty:"Medium",points:15,language:"text",challenge:"Interpret slope from a table of values.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."}};function po(l){return typeof l=="string"?l:typeof(l==null?void 0:l.id)=="string"?l.id:""}function Is(l){return String((l==null?void 0:l.title)||(l==null?void 0:l.unitName)||(l==null?void 0:l.name)||"Lessons")}function vc(l,c=1){return(l==null?void 0:l.number)??(l==null?void 0:l.unit)??c}function is(l){return((l==null?void 0:l.lessons)||[]).map(po).filter(Boolean)}function cc(l){return Array.isArray(l==null?void 0:l.units)?l.units.flatMap(is):Array.isArray(l==null?void 0:l.lessons)?l.lessons.map(po).filter(Boolean):[]}function Cy(l,c){return((l==null?void 0:l.units)||[]).some(d=>is(d).includes(c))}function ho(l,c,d=Em){var w,S;if(!c)return null;const f=((l==null?void 0:l.units)||[]).find(T=>is(T).includes(c)),m=((f==null?void 0:f.lessons)||[]).find(T=>po(T)===c),y=typeof m=="object"&&m||((w=f==null?void 0:f.lessonMeta)==null?void 0:w[c])||((S=l==null?void 0:l.lessonRecords)==null?void 0:S[c])||{},k=(d==null?void 0:d[c])||{},C=String(y.title||y.name||k.title||c.split("/").at(-1));return{...k,...y,id:c,title:C,kind:y.kind||k.kind||"Lesson",difficulty:y.difficulty||k.difficulty||"",points:y.points??k.points??null,language:y.language||k.language||(l==null?void 0:l.language)||"text",challenge:y.challenge||y.summary||k.challenge||"",starter:y.starter||k.starter||"",console:k.console||(y.markdownSource?y.language==="python"?"Run Python to see your output. Checks use published examples only.":"Preview-only workspace. Use the production Playground for functional language runners and verified checks.":""),ready:!!(d!=null&&d[c])||typeof y.markdownSource=="string"&&y.starter!==void 0,isPublished:typeof y.markdownSource=="string"&&y.starter!==void 0}}function fo(l,c,d=Em){var f;return((f=ho(l,c,d))==null?void 0:f.title)||""}function ll(l){const c=Array.isArray(l)?{lessons:l}:l||{},d=new Map,f=new Set,m=[],y=(w,S,T,z)=>{const N=String(w);let Y=m.find(H=>H.id===N);return Y||(Y={id:N,title:String(S||"Lessons"),description:String(T||""),number:z,lessons:[]},m.push(Y)),Y},k=(w,S)=>{const T=po(S);!T||f.has(T)||(f.add(T),w.lessons.push(T),d.set(T,typeof S=="string"?{id:T}:{...S}))};Array.isArray(c.units)?c.units.forEach((w,S)=>{const T=y(w.id||`unit-${S+1}`,Is(w),w.description||w.summary,vc(w,S+1));(w.lessons||[]).forEach(z=>k(T,z))}):Array.isArray(c.lessons)&&c.lessons.forEach((w,S)=>{if(!w||!po(w))return;const T=w.unit||null,z=po(w).indexOf("/"),N=T!=null?z>=0?po(w).slice(0,z):`unit-${T}`:w.competency?`topic-${String(w.competency).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`:"lessons",Y=w.unitName||w.competency||"Lessons",H=y(N,Y,"",T??m.length+1);k(H,w)});const C=Object.fromEntries((c.challenges||[]).filter(Boolean).map(w=>[po(w),{...w}]).filter(([w])=>w));return{units:m,lessonRecords:Object.fromEntries(d),lessons:m.flatMap(is),challengeRecords:C,challenges:Object.keys(C)}}const Up=ll(_y),rs=[{id:"computer-science-1",units:Up.units,lessonRecords:Up.lessonRecords,language:"python",publishedContent:!0,slug:"computer-science-1",label:"Computer Science I",short:"Python",glyph:"py",color:"#6366F1",description:"Build your problem-solving toolkit with Python.",lessons:Up.lessons,topics:["Variables","Strings","Formatting","Conditions","Lists"]},{id:"game-programming",units:Ps["game-programming"],slug:"game-programming",label:"Game Programming & Design",short:"C# · Unity",glyph:"C#",color:"#C052EB",description:"Make ideas playable with Unity and C#.",lessons:Ps["game-programming"].flatMap(l=>l.lessons),topics:["C# Basics","Rigidbody","Colliders"]},{id:"mobile-app-dev",units:Ps["mobile-app-dev"],slug:"mobile-app-web",label:"Mobile App & Web",short:"React · JavaScript",glyph:"js",color:"#27BBD2",description:"Create useful websites and mobile applications.",lessons:Ps["mobile-app-dev"].flatMap(l=>l.lessons),topics:["HTML","CSS","JavaScript","React"]},{id:"capstone",units:Ps.capstone,slug:"capstone",label:"Capstone",short:"Build for someone",glyph:"++",color:"#FF2D55",description:"Research a problem, prototype, and test a solution.",lessons:Ps.capstone.flatMap(l=>l.lessons),topics:["Research","Prototype","Pitch"]},{id:"uil",units:Ps.uil,slug:"uil",label:"UIL Computer Science",short:"Java",glyph:"jv",color:"#FF9F0A",description:"Trace Java, explain your reasoning, and practice.",lessons:Ps.uil.flatMap(l=>l.lessons),topics:["Java","Arrays","Written","Programming"]},{id:"test-prep",units:yf,lessonRecords:py,slug:"test-prep",label:"Test Prep",short:"TSI · ASVAB · SAT · ACT",glyph:"ex",color:"#15B7A3",description:"College readiness and military aptitude study, all in one place.",lessons:yf.flatMap(l=>l.lessons),topics:["TSI","ASVAB","SAT","ACT"]},{id:"tsi-math",units:Ps["tsi-math"],slug:"tsi-math",label:"TSI Math Advisory",short:"Math · Open access",glyph:"ma",color:"#30C85A",description:"Quantitative reasoning and algebra practice.",lessons:Ps["tsi-math"].flatMap(l=>l.lessons),topics:["Percents","Ratios","Equations"]}],kr=l=>rs.find(c=>c.id===l),Pm=l=>{var c;return(c=kr(l))==null?void 0:c.label};function $d(l){return typeof l=="string"&&/^#[0-9a-fA-F]{6}$/.test(l)}function jy(l,c={}){const d=c&&typeof c=="object"?c[l.id]:null;return $d(d)?d.toUpperCase():l.color}function Ty(l){if(!$d(l))return"#101012";const c=[1,3,5].map(f=>parseInt(l.slice(f,f+2),16)/255).map(f=>f<=.04045?f/12.92:((f+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722>.179?"#101012":"#FFFFFF"}function Ny(l,c,d=document.documentElement){for(const f of c){const m=`--student-course-color-${f.id}`,y=l&&typeof l=="object"?l[f.id]:null,k=`--student-course-ink-${f.id}`;$d(y)?(d.style.setProperty(m,y),d.style.setProperty(k,Ty(y))):(d.style.removeProperty(m),d.style.removeProperty(k))}}function In(l,c){const[d,f]=me.useState(()=>{try{const m=localStorage.getItem(l);return m===null?c:JSON.parse(m)}catch{return c}});return me.useEffect(()=>{try{localStorage.setItem(l,JSON.stringify(d))}catch{}},[l,d]),[d,f]}function Ey(l,c=[]){return Array.isArray(c)&&c.includes(l)}function Lm(l,c=[]){const d=cc(l),f=d.filter(m=>Ey(m,c)).length;return{completed:f,total:d.length,percent:d.length?Math.round(f/d.length*100):0}}const Py=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Ly(l=new Date){const c=Object.fromEntries(Py.formatToParts(l).filter(d=>d.type!=="literal").map(d=>[d.type,d.value]));return`${c.year}-${c.month}-${c.day}`}function Md(l){return l?new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}):""}function Pd(l,c=[]){return c.find(d=>d.id===l)||null}function Ay(l,c=[]){return c.find(d=>d.id===l)||null}function Kd(l,{assignments:c=[],grades:d=[],completedLessons:f=[],today:m=Ly()}={}){const y=Ay(l,c),k=Pd(l,d),C=l.startsWith("lesson:")&&f.includes(l.slice(7)),w=!!k||C;return y!=null&&y.dueDate?{state:w?"completed":y.dueDate<m?"overdue":"assigned",dueDate:y.dueDate,grade:k,completed:w}:{state:w?"completed":"unassigned",dueDate:null,grade:k,completed:w}}function lh(l=[]){const c=l.reduce((f,m)=>f+m.earned,0),d=l.reduce((f,m)=>f+m.possible,0);return{earned:c,possible:d,percent:d?Math.round(100*c/d):null,count:l.length}}function Ry(l=[]){const c=new Map;return l.forEach(d=>{const f=Dd(new Date(d.gradedAt+"T12:00:00Z"));c.has(f)||c.set(f,[]),c.get(f).push(d)}),[...c.entries()].map(([d,f])=>({week:d,...lh(f)})).sort((d,f)=>f.week.localeCompare(d.week))}function Iy(l=[],c=[]){return[...new Set([...Array.isArray(l)?l:[],...c.filter(d=>d.id.startsWith("lesson:")).map(d=>d.id.slice(7))])]}const Oy="/playground/data",Dy=new Set(["game-programming","mobile-app-dev","uil","tsi-math"]);function My(l){if(typeof l!="string"||!l||l.startsWith("/")||l.includes("\\")||l.includes("?")||l.includes("#")||l.split("/").some(c=>c===".."||c==="."||c===""))throw new Error("Invalid curriculum resource path");return l}function xc(l,c){if(!Dy.has(l))throw new Error("Unknown published course");return Oy+"/"+l+"/"+My(c)}async function ir(l,c,d,f,m=!1){const y=await d(xc(l,c),{signal:f,cache:"no-store"});if(!y.ok)throw new Error("Published "+l+" resource unavailable: "+c);return m?y.json():y.text()}function xh(l,c,d,f,m){var y,k,C;return{...l,markdownSource:c,starter:d??"",language:f,markdownUrl:xc(m,l.markdown),kind:"Lesson",challenge:((y=l.exercise)==null?void 0:y.prompt)||l.summary||l.objective||l.title||"",points:l.points??null,cases:((k=l.exercise)==null?void 0:k.examples)||l.cases||[],hints:((C=l.exercise)==null?void 0:C.hints)||l.hints||[],mode:l.exercise?"function":"script"}}async function zy(l,c){const d="game-programming",f=await ir(d,"course.json",l,c,!0),m=await Promise.all(f.units.map(async y=>({id:y.id,number:y.number,title:y.title,description:y.summary||"",lessons:await Promise.all(y.lessons.map(async k=>{var S,T,z,N,Y;const C=await ir(d,k.markdown,l,c);return{...xh(k,C,(S=k.exercise)==null?void 0:S.starter,"csharp",d),starter:((T=k.exercise)==null?void 0:T.starter)||"",kind:"Lesson",exerciseId:(z=k.exercise)==null?void 0:z.id,challenge:((N=k.exercise)==null?void 0:N.prompt)||k.title,unityTask:k.unityTask||[],markdownSource:C+((Y=k.unityTask)!=null&&Y.length?`

### Unity activity
`+k.unityTask.map(H=>"- "+H).join(`
`):"")}}))})));return{...ll({units:m}),source:"published",projects:[]}}async function vf(l,c,d,f){if(!c)return null;const m=Object.keys(c);if(!m.includes("index.html")||!m.includes("styles.css")||!m.includes("script.js")&&!m.includes("App.jsx"))throw Error("A Mobile App starterFiles entry requires index.html, styles.css and script.js (or App.jsx).");return Object.fromEntries(await Promise.all(m.map(async y=>[y,await ir(l,c[y],d,f)])))}async function Fy(l,c){const d="mobile-app-dev",f=await ir(d,"course.json",l,c,!0),m=await Promise.all(f.lessons.map(async k=>{const[C,w,S]=await Promise.all([ir(d,k.markdown,l,c),k.starterFile?ir(d,k.starterFile,l,c):Promise.resolve(""),vf(d,k.starterFiles,l,c)]);return{...xh(k,C,w,k.language==="react"?"jsx":k.language,d),...S?{starterFiles:S}:{}}})),y=await Promise.all((f.projects||[]).map(async k=>{const[C,w]=await Promise.all([k.starterFile?ir(d,k.starterFile,l,c):Promise.resolve(""),vf(d,k.starterFiles,l,c)]),S=await Promise.all(k.steps.map(async T=>({...T,focus:T.focus||T.title,markdownSource:await ir(d,T.markdown,l,c),markdownUrl:xc(d,T.markdown)})));return{id:k.id,title:k.title,summary:k.summary,skills:k.skills||[],starter:C,language:"html",steps:S,...w?{starterFiles:w}:{}}}));return{...ll({lessons:m}),projects:y,source:"published"}}async function Wy(l,c){const f=await ir("uil","course.json",l,c,!0),m=await ir("uil",f.written.markdown,l,c),y=await ir("uil",f.written.practice,l,c,!0),C=(Array.isArray(y)?y:y.questions||[]).map((z,N)=>{const Y=z.choices||z.options||[];return"### Practice question "+(N+1)+`

`+String(z.prompt||z.question||"")+`

`+Y.map((H,U)=>String.fromCharCode(65+U)+". "+H).join(`

`)}).join(`

`),w={id:"written",title:"Written practice",language:"text",markdown:f.written.markdown,markdownSource:m+`

## Published practice questions

`+C,markdownUrl:xc("uil",f.written.markdown),starter:"",kind:"Practice",challenge:"Review Java reasoning and the published written-practice questions."},S=await Promise.all(f.lessons.map(async z=>{const[N,Y]=await Promise.all([ir("uil",z.markdown,l,c),ir("uil",z.starterFile,l,c)]);return xh(z,N,Y,"java","uil")}));return{...ll({units:[{id:"written-preparation",number:1,title:"Written preparation",lessons:[w]},{id:"programming-practice",number:2,title:"Java programming practice",lessons:S}]}),source:"published",projects:[]}}async function Hy(l,c){const d="tsi-math",[f,m,y,k]=await Promise.all([ir(d,"content/20-day-program.json",l,c,!0),ir(d,"content/strand-lessons-v1.json",l,c,!0),ir(d,"content/diagnostic-24-mc-v2.json",l,c,!0),ir(d,"content/math-locator-profiles.json",l,c,!0)]),C=(f.days||[]).map(S=>({id:S.id,title:S.title,challenge:"Day "+S.day+" · "+S.strand+" · 30 minutes",kind:"Planned session",language:"text",starter:"",ready:!1,status:"planned"})),w=await Promise.all((m.lessons||[]).map(async S=>{const[T,z]=await Promise.all([ir(d,S.student_lesson,l,c),ir(d,S.teacher_key,l,c,!0)]);return{id:S.id,title:S.title,kind:"Draft practice",status:"draft",language:"text",markdown:S.student_lesson,markdownUrl:xc(d,S.student_lesson),markdownSource:T,tsiKey:z,tsiStrandDraft:!0,starter:"",challenge:"Currently authored draft lesson · "+S.minutes+" minutes"}}));return{...ll({units:[{id:"study-schedule",number:1,title:"20-day study schedule (in development)",lessons:C},{id:"authored-strands",number:2,title:"Available draft strand lessons",lessons:w}]}),source:"published-draft",projects:[],tsiDraft:!0,diagnosticItems:y.items||[],locatorProfiles:k.profiles||[]}}async function By(l,{fetchImpl:c=fetch,signal:d}={}){if(l==="game-programming")return zy(c,d);if(l==="mobile-app-dev")return Fy(c,d);if(l==="uil")return Wy(c,d);if(l==="tsi-math")return Hy(c,d);throw new Error("Unknown published course")}function Ju(l){if(typeof l!="string")return null;try{const c=new URL(l);return c.protocol==="https:"&&!c.username&&!c.password?c.href:null}catch{return null}}function bh(l){const c=l==null?void 0:l.source,d=c&&typeof c=="object"&&typeof c.provider=="string"&&Ju(c.url)?{provider:c.provider,id:String(c.id||""),uuid:String(c.uuid||""),url:Ju(c.url),repository:Ju(c.repository),revision:String(c.revision||""),license:String(c.license||""),licenseText:String(c.licenseText||"")}:null,f=(Array.isArray(l==null?void 0:l.learningResources)?l.learningResources:[]).filter(m=>m&&typeof m.title=="string"&&Ju(m.url)).map(m=>({title:m.title,provider:String(m.provider||""),type:String(m.type||""),url:Ju(m.url)}));return{contentSource:d,learningResources:f}}function Am(l){if((l==null?void 0:l.schemaVersion)!==1||!Array.isArray(l.activities))return[];const c=new Set;return l.activities.flatMap(d=>{var m;const f=bh(d);return!d||typeof d.id!="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id)||c.has(d.id)||d.practiceOnly!==!0||d.points!==0||d.language!=="python"||!["lesson","challenge"].includes(d.kind)||typeof d.title!="string"||typeof d.starter!="string"||typeof d.instructions!="string"||typeof d.introduction!="string"||!((m=f.contentSource)!=null&&m.licenseText)||!Array.isArray(d.cases)||!d.cases.length||!d.cases.every(y=>y&&typeof y.call=="string"&&typeof y.expected=="string")?[]:(c.add(d.id),[{id:d.id,title:d.title,kind:d.kind,practiceOnly:!0,points:0,difficulty:String(d.difficulty||"Easy"),starter:d.starter,source:"published-cs1",summary:d.kind==="lesson"?"Guided external concept lesson":"External practice challenge",instructions:d.instructions,introduction:d.introduction,examples:d.cases.map(y=>({call:y.call,expected:y.expected})),tags:(Array.isArray(d.skills)?d.skills:[]).filter(y=>typeof y=="string"),prerequisites:(Array.isArray(d.prerequisites)?d.prerequisites:[]).filter(y=>typeof y=="string"),suggestedCourses:["computer-science-1"],languages:["python"],...f}])})}const tl=!0;async function Uy(){const l="/playground/integration/account-bridge.js",{readOnlyCs1Snapshot:c}=await import(l);return c()}const qy="/playground/integration/data/computer-science-1/course.json";async function $y({fetchImpl:l=fetch,signal:c}={}){const d=await l(qy,{signal:c,cache:"no-store"});if(!d.ok)throw new Error("Published Computer Science I catalog is unavailable.");const f=await d.json();try{const m=await l("/playground/integration/data/computer-science-1/external-practice.json",{signal:c,cache:"no-store"});if(m.ok)return{...f,externalPractice:await m.json()};if(m.status!==404)return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}catch{return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}return f}function Ky(l,c){if(!l||!Array.isArray(c==null?void 0:c.lessons))return l;const d=new Map(c.lessons.filter(y=>y==null?void 0:y.id).map(y=>[y.id,y])),f=Object.fromEntries(Object.entries(l.lessonRecords||{}).map(([y,k])=>[y,{...k,...d.get(y)||{},id:y}])),m=(l.units||[]).map(y=>{const k=(y.lessons||[])[0],C=d.get(k);return{...y,title:(C==null?void 0:C.unitName)||y.title}});return{...l,units:m,lessonRecords:f,publishedContent:!0,externalActivities:Am(c.externalPractice),externalPracticeError:c.externalPracticeError}}const Rm="Python challenges are available now. More languages are coming later.";function Gy(l){if(!Array.isArray(l==null?void 0:l.challenges))return[];const c=l.challenges.filter(f=>f&&typeof f.id=="string"&&typeof f.starter=="string"&&Array.isArray(f.examples)&&f.examples.length>0&&f.examples.every(m=>typeof m.call=="string"&&typeof m.expected=="string")).map(f=>({id:f.id,title:String(f.title||f.id),difficulty:String(f.difficulty||"Easy"),points:Number(f.points)||0,scenario:String(f.scenario||""),parameters:String(f.parameters||""),behavior:String(f.behavior||""),starter:f.starter,examples:f.examples.map(m=>({call:m.call,expected:m.expected})),skills:typeof f.skills=="string"?f.skills:null,source:"published-cs1",summary:String(f.scenario||""),tags:Array.isArray(f.topics)?f.topics.filter(m=>typeof m=="string"):[],suggestedCourses:["computer-science-1"],languages:["python"],prerequisites:[],...bh(f)})).sort((f,m)=>f.title.localeCompare(m.title)),d=new Set(c.map(f=>f.id));return[...c,...Am(l.externalPractice).filter(f=>!d.has(f.id))].sort((f,m)=>f.title.localeCompare(m.title))}function Yy(l,{query:c="",topic:d="all",difficulty:f="all",course:m="all",language:y="all"}={}){const k=c.trim().toLocaleLowerCase();return l.filter(C=>(!k||[C.title,C.summary,...C.tags].join(" ").toLocaleLowerCase().includes(k))&&(d==="all"||C.tags.includes(d))&&(f==="all"||C.difficulty===f)&&(m==="all"||C.suggestedCourses.includes(m))&&(y==="all"||C.languages.includes(y)))}function Vy(l){if(!l||l.source!=="published-cs1")return"";const c=String(l.behavior||"").replace(/\[Review the optional skills guide\]\(skills\.md\)/g,"See the optional skills guide below."),d=(l.examples||[]).map((f,m)=>"### Example "+(m+1)+"\n\n```python\n"+f.call+`
# Expected: `+f.expected+"\n```").join(`

`);return["## Scenario",l.scenario||"","## Parameters",l.parameters||"","## Required behavior",c,"## Published examples",d,""].filter(Boolean).join(`

`)}function Jy(l){return"cs1:challenges:2026-10-26:draft:"+l}const ga=(...l)=>l.filter(Boolean).join(" "),Xy=["temperature-alert","count-matches","sum-positives","score-line","attendance-percent","longest-win-streak","confidence-total","second-largest-distinct","target-pairs","competition-ranks"],Qy="/playground/integration/",Zy="/"+Qy.replace(/^\/+|\/+$/g,""),ba=l=>`${Zy}/#${l}`,Ql=()=>ba("/"),xf=()=>ba("/teacher"),ev=()=>ba("/admin"),tv=()=>ba("/journals"),nv=()=>ba("/grades"),nl=(l=null)=>ba(l?`/challenges/course/${encodeURIComponent(l)}`:"/challenges"),wh=l=>ba(`/challenges/${encodeURIComponent(l)}`);function Im(l,c,d=null){const f=typeof l=="string"?kr(l):l;if(!f||!c)return Ql();const m=`/playgrounds/${encodeURIComponent(f.slug)}/projects/${encodeURIComponent(c)}`;return ba(d?`${m}/steps/${encodeURIComponent(d)}`:m)}function pc(l,c){const d=typeof l=="string"?kr(l):l;if(!d)return Ql();const f=`/playgrounds/${encodeURIComponent(d.slug)}`;return ba(c?`${f}/lessons/${encodeURIComponent(c)}`:f)}function kd(l,c=rs,d=Xy){const k=((typeof window<"u"&&window.location.hash.slice(1)||"/").replace(/\/+$/,"")||"/").slice("".length)||"/";if(k==="/")return{page:"home"};if(k==="/teacher")return{page:"teacher"};if(k==="/admin")return{page:"admin"};if(k==="/journals")return{page:"journals"};if(k==="/grades")return{page:"grades"};if(k==="/challenges")return{page:"challenges",filterCourse:null};if(k.startsWith("/challenges/")){const z=k.split("/").filter(Boolean);try{if(z.length===3&&z[1]==="course"){const N=decodeURIComponent(z[2]);return kr(N)?{page:"challenges",filterCourse:N}:{page:"not-found"}}if(z.length===2){const N=decodeURIComponent(z[1]);return d.includes(N)?{page:"challenge",challengeId:N}:{page:"not-found"}}}catch{return{page:"not-found"}}return{page:"not-found"}}const C=k.split("/").filter(Boolean);if(C[0]!=="playgrounds"||![2,4,6].includes(C.length))return{page:"not-found"};let w,S;try{w=decodeURIComponent(C[1]),S=C.length===4?decodeURIComponent(C[3]):void 0}catch{return{page:"not-found"}}const T=c.find(z=>z.slug===w);if(!T)return{page:"not-found"};if(C[2]==="projects"&&(C.length===4||C.length===6))try{const z=decodeURIComponent(C[3]),N=(T.projects||[]).find(H=>H.id===z),Y=C.length===6?decodeURIComponent(C[5]):null;return!N||Y&&(C[4]!=="steps"||!N.steps.some(H=>H.id===Y))?{page:"not-found"}:{page:"course",courseId:T.id,lessonId:null,projectId:z,stepId:Y}}catch{return{page:"not-found"}}return C.length!==2&&(C.length!==4||C[2]!=="lessons")?{page:"not-found"}:S&&!Cy(T,S)?{page:"not-found"}:{page:"course",courseId:T.id,lessonId:S??null}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Om=(...l)=>l.filter((c,d,f)=>!!c&&c.trim()!==""&&f.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=me.forwardRef(({color:l="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:f,className:m="",children:y,iconNode:k,...C},w)=>me.createElement("svg",{ref:w,...iv,width:c,height:c,stroke:l,strokeWidth:f?Number(d)*24/Number(c):d,className:Om("lucide",m),...C},[...k.map(([S,T])=>me.createElement(S,T)),...Array.isArray(y)?y:[y]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=(l,c)=>{const d=me.forwardRef(({className:f,...m},y)=>me.createElement(sv,{ref:y,iconNode:c,className:Om(`lucide-${rv(l)}`,f),...m}));return d.displayName=`${l}`,d};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=bt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ld=bt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=bt("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=bt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=bt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=bt("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=bt("ChartNoAxesColumnIncreasing",[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=bt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ti=bt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hc=bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=bt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=bt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=bt("ClipboardCheck",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=bt("ClipboardPenLine",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",key:"1oijnt"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5",key:"1but9f"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1",key:"1p8n7l"}],["path",{d:"M8 18h1",key:"13wk12"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=bt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=bt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=bt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=bt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=bt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=bt("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=bt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=bt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=bt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=bt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=bt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=bt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=bt("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=bt("LockKeyhole",[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=bt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=bt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=bt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=bt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=bt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=bt("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=bt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=bt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=bt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=bt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=bt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=bt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=bt("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=bt("StepBack",[["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["polygon",{points:"14,20 4,12 14,4",key:"ypakod"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=bt("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=bt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=bt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=bt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xd=bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function gi({children:l,tone:c=""}){return u.jsx("span",{className:ga("chip",c&&`chip-${c}`),children:l})}function Av({theme:l,setTheme:c}){const d=l==="dark";return u.jsx("button",{className:"icon-button",title:d?"Switch to light mode":"Switch to dark mode","aria-label":"Toggle light and dark mode",onClick:()=>c(d?"light":"dark"),children:d?u.jsx(Pv,{size:17}):u.jsx(wv,{size:17})})}function Rv({sidebarOpen:l,onToggleSidebar:c,onHome:d,theme:f,setTheme:m,readOnlyMode:y=!1,accountLabel:k=null}){var C;return u.jsx("header",{className:"topbar",children:u.jsxs("div",{className:"topbar-inner",children:[u.jsx("button",{className:"icon-button nav-toggle",onClick:c,"aria-label":"Toggle navigation",children:l?u.jsx(kv,{size:18}):u.jsx(bv,{size:18})}),u.jsxs("button",{className:"brand",onClick:d,children:[u.jsx("span",{className:"brand-logo",children:"{ }"}),u.jsx("strong",{children:"Ms. Whitby's Playground"}),u.jsx("span",{className:"brand-compact",children:"React Lab"})]}),u.jsx("div",{className:"topbar-spacer"}),u.jsx(gi,{children:y?"CS1 READ-ONLY TEST":"LOCAL DESIGN LAB"}),u.jsx(Av,{theme:f,setTheme:m}),u.jsx("span",{className:"user-circle",title:k||"Read-only preview",children:((C=k==null?void 0:k[0])==null?void 0:C.toUpperCase())||"W"})]})})}const Iv=[["home","Home",vv],["challenges","Challenge Bank",Vd],["journals","Weekly Journals",Sh],["grades","Grades",gv],["teacher","Teacher Dashboard",_h],["admin","Admin Dashboard",Wm]];function Ov({open:l,page:c,courseId:d,lessonId:f,setPage:m,openCourse:y,onOpenProject:k,availableCourses:C=rs,completedLessons:w=[],assignments:S=[],grades:T=[],readOnlyMode:z=!1}){var Y;const N=c==="course"?C.find(H=>H.id===d):null;return u.jsxs("aside",{className:ga("main-sidebar",!l&&"collapsed"),"aria-label":"Playground navigation",children:[u.jsx("div",{className:"side-title",children:"EXPLORE"}),Iv.filter(([H])=>!z||["home","challenges","grades","teacher","admin"].includes(H)).map(([H,U,Z])=>u.jsxs("button",{className:ga("nav-item",(c===H||H==="challenges"&&c==="challenge")&&"active"),onClick:()=>m(H),title:U,children:[u.jsx(Z,{size:19}),u.jsx("span",{children:U})]},H)),N&&u.jsxs("section",{className:"course-outline","data-course":N.id,"aria-label":`${N.label} outline`,children:[u.jsx("div",{className:"side-rule"}),u.jsx("div",{className:"side-title",children:"COURSE CONTENT"}),u.jsxs("button",{className:ga("outline-overview",!f&&"active"),onClick:()=>y(N.id),children:[u.jsx(mo,{size:16}),u.jsx("span",{children:"Course Overview"})]}),N.units.map((H,U)=>u.jsxs("details",{className:"outline-unit",open:is(H).includes(f)||!f&&U===0?!0:void 0,children:[u.jsxs("summary",{children:[u.jsx("span",{className:"outline-unit-number",children:String(vc(H,U+1)).padStart(2,"0")}),u.jsx("span",{className:"outline-unit-title",title:Is(H),children:Is(H)}),u.jsx(Mm,{size:14})]}),u.jsx("div",{className:"outline-lesson-list",children:is(H).map(Z=>{const O=fo(N,Z),F=Kd("lesson:"+Z,{assignments:S,grades:T,completedLessons:w}),B=F.completed?"completed":F.dueDate?F.state:"",$=B==="completed"?"Completed":B==="overdue"?"Overdue":B==="assigned"?"Assigned":"";return u.jsxs("button",{onClick:()=>y(N.id,Z),className:ga("outline-lesson",Z===f&&"selected"),"aria-label":$?`${O}, ${$.toLowerCase()}`:O,title:$?`${O} · ${$}`:O,"aria-current":Z===f?"page":void 0,children:[u.jsx("span",{className:"outline-lesson-name",children:O}),$&&u.jsx("span",{className:`assignment-dot ${B}`,"aria-hidden":"true"})]},Z)})})]},`${N.id}-${H.id}-${f||"overview"}`)),!!((Y=N.projects)!=null&&Y.length)&&u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"side-section-title",children:"PROJECTS"}),N.projects.map(H=>u.jsx("button",{type:"button",className:"outline-lesson",title:H.title,onClick:()=>k==null?void 0:k(N.id,H.id),children:u.jsx("span",{className:"outline-lesson-name",children:H.title})},H.id))]})]}),u.jsx("div",{className:"side-rule"}),u.jsx("div",{className:"side-title",children:"PLAYGROUNDS"}),C.filter(H=>H.id!=="tsi-math").map(H=>u.jsxs("button",{"data-course":H.id,className:ga("nav-item course-nav-item",c==="course"&&d===H.id&&"active"),onClick:()=>y(H.id),title:H.label,children:[u.jsx("span",{className:"nav-dot"}),u.jsx("span",{children:H.label})]},H.id)),u.jsxs("div",{className:"sidebar-bottom",children:[u.jsx(lv,{size:17}),u.jsx("span",{children:"Your learning spaces"})]})]})}function Dv(){return u.jsxs("footer",{className:"site-footer",children:[u.jsx("span",{children:"Ms. Whitby's Playground · React design lab"}),u.jsx("span",{children:"Fictional data · No authentication or backend · No real code execution"})]})}const Mv={"computer-science-1":Yd,"game-programming":mv,"mobile-app-dev":Tv,uil:Hm,"tsi-math":Dm,"test-prep":cv,capstone:Cv};function zv({course:l,onOpen:c,completedLessons:d=[]}){const{completed:f,total:m}=Lm(l,d),y=Mv[l.id]||Yd;function k(C){C.button!==0||C.metaKey||C.ctrlKey||C.shiftKey||C.altKey||(C.preventDefault(),c())}return u.jsxs("a",{className:"course-card","data-course":l.id,href:pc(l),onClick:k,children:[u.jsxs("div",{className:"course-card-heading",children:[u.jsx("span",{className:"course-glyph","aria-hidden":"true",children:u.jsx(y,{size:24,strokeWidth:2.2})}),u.jsxs("div",{children:[u.jsx("h2",{children:l.label}),u.jsx("p",{children:l.short})]})]}),u.jsx("p",{className:"course-description",children:l.description}),u.jsxs("div",{className:"course-card-footer",children:[u.jsxs("div",{className:"course-meta",children:[u.jsxs("span",{children:[m," ",m===1?"lesson":"lessons"]}),u.jsxs("span",{children:[f," completed"]})]}),u.jsx("progress",{className:"course-progress-track",value:f,max:Math.max(m,1),"aria-label":`${l.label}: ${f} of ${m} lessons completed`})]})]})}function Fv({onClick:l}){return u.jsxs("button",{className:"wide-shortcut",onClick:l,children:[u.jsx(_h,{size:18}),u.jsxs("span",{children:[u.jsx("strong",{children:"Teacher Dashboard preview"}),u.jsx("small",{children:"Section roster, expanded student assignments, account matching, and weekly points"})]}),u.jsx(ti,{size:18})]})}function Wv({openCourse:l,openTeacher:c,openChallenges:d,availableCourses:f=rs,completedLessons:m=[],readOnlyMode:y=!1}){return u.jsxs("div",{className:"main-content",children:[u.jsxs("div",{className:"welcome",children:[u.jsx("div",{className:"eyebrow",children:"Your learning spaces"}),u.jsx("h1",{children:"Your Playgrounds"}),u.jsxs("p",{children:["Choose a course to continue learning. ",y?"Review Computer Science I lessons and your existing verified results. Practice is local to this test build.":"Complete lessons to fill your progress bars."]})]}),u.jsx("div",{className:"course-card-grid",children:f.filter(k=>k.id!=="tsi-math").map(k=>u.jsx(zv,{course:k,completedLessons:m,onOpen:()=>l(k.id)},k.id))}),u.jsxs("button",{type:"button",className:"wide-shortcut challenge-bank-shortcut",onClick:d,children:[u.jsx(Vd,{size:23}),u.jsxs("span",{children:[u.jsx("strong",{children:"Shared Challenge Bank"}),u.jsx("small",{children:y?"Practice published Python challenges. More languages are coming later.":"Practice one problem in Python, Java, JavaScript, or C#."})]}),u.jsx("span",{"aria-hidden":"true",children:"→"})]}),!y&&u.jsx(Fv,{onClick:c})]})}function Hv({course:l,openCourse:c,openProject:d,openChallenges:f,completedLessons:m=[],assignments:y=[],grades:k=[],courseColors:C={},onSetCourseColor:w,onResetCourseColor:S,readOnlyMode:T=!1}){var U,Z;const z=Lm(l,m),[N,Y]=me.useState(!1),H=jy(l,C);return u.jsxs("div",{className:"course-landing",children:[u.jsxs("header",{className:"course-hero surface-card",children:[u.jsx("button",{type:"button",className:"icon-button course-color-settings",onClick:()=>Y(O=>!O),"aria-label":N?"Close course color settings":`Change ${l.label} color`,title:N?"Close settings":"Course color","aria-expanded":N,"aria-controls":"course-color-controls",children:N?u.jsx(Xd,{size:17}):u.jsx(jh,{size:17})}),u.jsx("div",{className:"eyebrow",children:"Course overview"}),u.jsx("h1",{children:l.label}),u.jsx("p",{children:l.description}),u.jsxs("div",{className:"course-hero-stats",children:[u.jsxs("span",{children:[u.jsx(xv,{size:16})," ",l.units.length," units"]}),u.jsxs("span",{children:[u.jsx(mo,{size:16})," ",cc(l).length," lessons"]})]}),u.jsxs("button",{className:"btn primary",disabled:!cc(l).length,onClick:()=>c(l.id,cc(l)[0]),children:["Start learning ",u.jsx(ti,{size:16})]}),N&&u.jsxs("section",{id:"course-color-controls",className:"course-color-controls","aria-label":"Choose a course color",children:[u.jsxs("div",{className:"course-color-control-copy",children:[u.jsx("strong",{children:"Course color"}),u.jsx("p",{children:"Make this course your own. The color updates throughout your Playground."})]}),u.jsxs("label",{className:"course-color-picker",children:[u.jsx("input",{type:"color",value:H,onChange:O=>w==null?void 0:w(l.id,O.target.value),"aria-label":`Choose a color for ${l.label}`}),u.jsx("span",{children:"Choose color"})]}),u.jsx("button",{type:"button",className:"btn",onClick:()=>S==null?void 0:S(l.id),children:"Reset to default"}),u.jsx("button",{type:"button",className:"btn",onClick:()=>Y(!1),children:"Done"})]})]}),l.publishedContent&&u.jsx("p",{className:"course-published-note",children:"Real published lessons are shown here. Practice in this preview does not change your grades."}),l.contentLoadingError&&u.jsxs("p",{className:"course-published-note",role:"alert",children:["Published course materials could not be loaded: ",l.contentLoadingError,". Sample lessons are not substituted."]}),!l.publishedContent&&!l.contentLoadingError&&u.jsx("p",{className:"course-published-note",children:"Course materials are not yet published here. This is a design preview, not a course to assign."}),l.tsiDraft&&u.jsx("p",{className:"course-published-note",children:"The 20-day TSI schedule is an outline; four strand lessons are drafts. Unwritten sessions are not available for practice."}),u.jsxs("p",{className:"course-landing-progress",children:[z.completed," of ",z.total," lessons ",T?"with verified grades":l.publishedContent?"marked complete in preview":"completed"," · ",z.percent,"%"]}),u.jsx("div",{className:"course-landing-heading",children:u.jsxs("div",{children:[u.jsx("h2",{children:"Units & lessons"}),u.jsx("p",{children:"Choose a unit or jump directly into a lesson."})]})}),u.jsx("div",{className:"unit-card-grid",children:l.units.map((O,F)=>u.jsxs("section",{className:"unit-card surface-card",children:[u.jsxs("header",{className:"unit-card-header",children:[u.jsxs("span",{className:"unit-badge",children:["UNIT ",String(vc(O,F+1)).padStart(2,"0")]}),u.jsx("h3",{title:Is(O),children:Is(O)}),O.description&&u.jsx("p",{children:O.description})]}),u.jsx("div",{className:"unit-lessons",children:is(O).map((B,$)=>u.jsxs("a",{className:"unit-lesson-link",href:pc(l,B),onClick:q=>{q.button!==0||q.metaKey||q.ctrlKey||q.shiftKey||q.altKey||(q.preventDefault(),c(l.id,B))},children:[u.jsx("span",{className:"unit-lesson-index",children:$+1}),u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{title:fo(l,B),children:fo(l,B)}),(()=>{var ce,V;const q=Kd("lesson:"+B,{assignments:y,grades:k,completedLessons:m});return q.dueDate||q.completed?u.jsxs("span",{className:"unit-assignment-meta",children:[u.jsxs("span",{className:`assignment-status ${q.state}`,children:[u.jsx("span",{className:`assignment-dot ${q.state}`,"aria-hidden":"true"}),q.completed?"Completed":q.state==="overdue"?"Overdue":"Assigned"]}),q.dueDate&&u.jsxs("small",{children:["Due ",Md(q.dueDate)]}),q.grade&&u.jsxs("small",{children:[q.grade.earned," / ",q.grade.possible," pts"]})]}):u.jsxs("small",{children:[(ce=ho(l,B))==null?void 0:ce.kind,(V=ho(l,B))!=null&&V.difficulty?` · ${ho(l,B).difficulty}`:""]})})()]}),u.jsx(Ld,{size:16})]},B))})]},O.id))}),!!((U=l.projects)!=null&&U.length)&&u.jsxs("section",{className:"course-projects surface-card",children:[u.jsx("div",{className:"eyebrow",children:"Published guided projects"}),u.jsx("h2",{children:"Projects"}),u.jsx("div",{className:"unit-card-grid",children:l.projects.map(O=>u.jsxs("a",{className:"unit-lesson-link",href:Im(l,O.id),onClick:F=>{F.button!==0||F.metaKey||F.ctrlKey||F.shiftKey||F.altKey||(F.preventDefault(),d(l.id,O.id))},children:[u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{children:O.title}),u.jsxs("small",{children:[O.steps.length," steps · ",O.summary]})]}),u.jsx(Ld,{size:16})]},O.id))})]}),l.externalPracticeError&&u.jsx("p",{role:"status",children:l.externalPracticeError}),!!((Z=l.externalActivities)!=null&&Z.some(O=>O.kind==="lesson"))&&u.jsxs("section",{className:"course-projects surface-card",children:[u.jsx("div",{className:"eyebrow",children:"Optional · ungraded"}),u.jsx("h2",{children:"Supplemental Lessons"}),u.jsx("p",{children:"Practice additional concepts with curated external content. These lessons do not change your required course progress."}),u.jsx("div",{className:"unit-card-grid",children:l.externalActivities.filter(O=>O.kind==="lesson").map(O=>u.jsxs("a",{className:"unit-lesson-link",href:wh(O.id),children:[u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{children:O.title}),u.jsxs("small",{children:[O.contentSource.provider," · ",O.tags.join(", ")]})]}),u.jsx(Ld,{size:16})]},O.id))})]}),u.jsxs("section",{className:"course-challenges-shelf surface-card",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Shared practice library"}),u.jsx("h2",{children:"Related programming challenges"}),u.jsx("p",{children:"Browse reusable problems suited to this course. Review each challenge's prerequisites before recommending it to students."})]}),u.jsxs("a",{href:nl(l.id),className:"btn",onClick:O=>{O.button!==0||O.metaKey||O.ctrlKey||O.shiftKey||O.altKey||(O.preventDefault(),f(l.id))},children:[u.jsx(Vd,{size:16})," Browse challenges"]})]})]})}function Bv({selectedTopic:l,attempts:c,setAttempts:d,openCourse:f,completedLessons:m,onToggleLessonComplete:y}){const{track:k,topic:C}=l,[w,S]=me.useState(0),[T,z]=me.useState(null),[N,Y]=me.useState(!1),H=C.questions[w],U=C.questions.filter($=>c[$.id]!==void 0).length,Z=m.includes(C.id);function O($){S($),z(null),Y(!1)}function F(){T===null||N||(Y(!0),d($=>({...$,[H.id]:{chosen:T,correct:T===H.correct}})))}const B=T===H.correct;return u.jsxs("section",{className:"test-prep-practice",children:[u.jsxs("button",{type:"button",className:"test-prep-back",onClick:()=>f("test-prep"),children:[u.jsx(kh,{size:16})," All Test Prep"]}),u.jsxs("div",{className:"surface-card test-prep-practice-header",children:[u.jsxs("div",{className:"eyebrow",children:[k.title," / ",C.title]}),u.jsx("h1",{children:C.title}),u.jsx("p",{children:C.description}),u.jsx("p",{className:"muted",children:"Original sample questions only. Your practice results are not official exam scores."}),u.jsxs("div",{className:"test-prep-practice-meta",children:[u.jsxs("span",{children:[U," of ",C.questions.length," attempted"]}),Z&&u.jsxs("span",{className:"test-prep-complete",children:[u.jsx(hc,{size:16})," Practiced"]})]})]}),u.jsxs("div",{className:"surface-card test-prep-question",children:[u.jsxs("div",{className:"test-prep-question-top",children:[u.jsxs("strong",{children:["Question ",w+1," of ",C.questions.length]}),u.jsx("span",{className:"muted",children:"Practice / multiple choice"})]}),u.jsx("h2",{children:H.prompt}),u.jsxs("fieldset",{className:"test-prep-options",disabled:N,children:[u.jsx("legend",{className:"sr-only",children:"Choose your answer"}),H.options.map(($,q)=>u.jsxs("label",{className:"test-prep-option "+(T===q?"selected ":"")+(N&&q===H.correct?"correct":""),children:[u.jsx("input",{type:"radio",name:H.id,checked:T===q,onChange:()=>z(q)}),u.jsx("span",{className:"test-prep-letter",children:String.fromCharCode(65+q)}),u.jsx("span",{children:$})]},q))]}),N&&u.jsxs("div",{className:"test-prep-feedback "+(B?"is-correct":"is-incorrect"),role:"status",children:[u.jsx("strong",{children:B?"Correct!":"Review this answer"}),u.jsx("p",{children:H.explanation})]}),u.jsxs("div",{className:"test-prep-actions",children:[u.jsx("button",{type:"button",className:"btn primary",disabled:T===null||N,onClick:F,children:"Check answer"}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>{z(null),Y(!1)},children:[u.jsx(Jd,{size:14})," Try again"]})]})]}),u.jsxs("nav",{className:"test-prep-topic-nav","aria-label":"Sample question navigation",children:[w>0?u.jsxs("button",{type:"button",className:"btn",onClick:()=>O(w-1),children:[u.jsx(Gd,{size:16})," Previous"]}):u.jsx("span",{}),w<C.questions.length-1?u.jsxs("button",{type:"button",className:"btn",onClick:()=>O(w+1),children:["Next question ",u.jsx(ti,{size:16})]}):u.jsx("span",{})]}),U===C.questions.length&&!Z&&u.jsxs("div",{className:"test-prep-completion surface-card",children:[u.jsx("span",{children:"You've attempted every sample in this subject."}),u.jsx("button",{type:"button",className:"btn primary",onClick:()=>y==null?void 0:y(C.id),children:"Mark topic practiced"})]}),u.jsxs("p",{className:"test-prep-official",children:["Need more questions? ",u.jsxs("a",{href:k.reference,target:"_blank",rel:"noreferrer",children:["Visit official ",k.title," preparation resources ",u.jsx(zm,{size:13})]})]})]})}function Uv({lessonId:l,openCourse:c,completedLessons:d=[],onToggleLessonComplete:f}){const[m,y]=In("designlab:test-prep-sample-answers",{}),k=l?hy(l):null;return u.jsx("div",{className:"course-layout integrated-course","data-course":"test-prep",children:u.jsxs("div",{className:"course-main",children:[u.jsxs("div",{className:"course-breadcrumb",children:[u.jsx("button",{type:"button",onClick:()=>c(null),children:"All playgrounds"}),u.jsx(ti,{size:14}),l?u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",onClick:()=>c("test-prep"),children:"Test Prep"}),u.jsx(ti,{size:14}),u.jsx("span",{children:k==null?void 0:k.topic.title})]}):u.jsx("span",{children:"Test Prep"})]}),k?u.jsx(Bv,{selectedTopic:k,attempts:m,setAttempts:y,openCourse:c,completedLessons:d,onToggleLessonComplete:f},l):u.jsxs("div",{className:"test-prep-hub",children:[u.jsxs("header",{className:"surface-card test-prep-hero",children:[u.jsx("div",{className:"eyebrow",children:"Test Prep / Self-study"}),u.jsx("h1",{children:"Choose a test to prepare for"}),u.jsx("p",{children:"Study in short sessions, answer original sample questions, and review the reasoning behind each answer. No class code required."}),u.jsx("p",{className:"muted",children:"This is a preview. Practice history stays in this browser. No scores are sent to a teacher, and no official exam scores are predicted."})]}),u.jsxs("div",{className:"test-prep-exams",children:[u.jsxs("section",{className:"surface-card test-prep-exam","data-exam":"tsi",children:[u.jsx("div",{className:"test-prep-exam-icon",children:u.jsx(bf,{size:23})}),u.jsx("div",{className:"eyebrow",children:"College readiness"}),u.jsx("h2",{children:"TSI Math"}),u.jsx("p",{children:"Continue the existing TSIA2 math curriculum and diagnostic work without changing old lesson links."}),u.jsx("p",{className:"test-prep-exam-meta",children:"Existing course / classroom study"}),u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>c("tsi-math"),children:["Open TSI Math ",u.jsx(ti,{size:16})]})]}),yc.map(C=>{const w=C.topics.reduce((T,z)=>T+z.questions.length,0),S=C.topics.reduce((T,z)=>T+z.questions.filter(N=>m[N.id]!==void 0).length,0);return u.jsxs("section",{className:"surface-card test-prep-exam","data-exam":C.id,children:[u.jsx("div",{className:"test-prep-exam-icon",children:C.id==="act"?u.jsx(fv,{size:23}):u.jsx(bf,{size:23})}),u.jsx("div",{className:"eyebrow",children:C.subtitle}),u.jsx("h2",{children:C.title}),u.jsx("p",{children:C.description}),u.jsxs("p",{className:"test-prep-exam-meta",children:[C.topics.length," subjects · ",S,"/",w," samples attempted"]}),u.jsx("progress",{className:"course-progress-track",value:S,max:w,"aria-label":C.title+" sample practice progress"}),u.jsx("div",{className:"test-prep-topic-links",children:C.topics.map(T=>u.jsxs("button",{type:"button",onClick:()=>c("test-prep",T.id),children:[u.jsx("span",{children:T.title}),u.jsx(ti,{size:15})]},T.id))}),u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>c("test-prep",C.topics[0].id),children:["Start ",C.title," samples ",u.jsx(ti,{size:16})]})]},C.id)})]})]})]})})}function bc({axis:l,onDrag:c}){const d=me.useRef(!1),f=l==="columns",m=()=>d.current=!1;return u.jsx("div",{className:ga("splitter",f?"column-split":"row-split"),role:"separator","aria-label":f?"Resize instructions and editor":"Resize editor and console","aria-orientation":f?"vertical":"horizontal",tabIndex:0,onPointerDown:y=>{y.preventDefault(),y.currentTarget.setPointerCapture(y.pointerId),d.current=!0},onPointerMove:y=>{d.current&&y.buttons===1&&c(y)},onPointerUp:m,onLostPointerCapture:m,children:u.jsx("span",{})})}function Th({eyebrow:l,children:c,actions:d}){return u.jsxs("div",{className:"page-title-row",children:[u.jsxs("div",{children:[l&&u.jsx("div",{className:"eyebrow",children:l}),u.jsx("h1",{children:c})]}),d&&u.jsx("div",{className:"page-actions",children:d})]})}function Xu({task:l,unit:c,unitNumber:d,isTsi:f,isCompleted:m=!1,assignment:y=null,grade:k=null,onToggleCompleted:C,readOnlyMode:w=!1}){const S=(y==null?void 0:y.id)||(k==null?void 0:k.id)||"",T=Kd(S,{assignments:y?[y]:[],grades:k?[k]:[],completedLessons:m?[S.replace(/^lesson:/,"")]:[]});return u.jsxs("div",{className:"lesson-header",children:[u.jsxs("div",{className:"eyebrow",children:["Unit ",vc(c,d)," · ",Is(c)," ",u.jsx("span",{className:"dot",children:"·"})," ",l.kind]}),u.jsx(Th,{actions:u.jsxs("div",{className:"lesson-heading-actions",children:[!f&&(l==null?void 0:l.points)!=null&&u.jsx("span",{className:"points-tag",children:k?`${k.earned} / ${k.possible} pts`:`${l.points} points available`}),w&&!k?u.jsx("span",{className:"points-tag",children:"Verified scores only"}):k?u.jsxs("span",{className:"btn completion-toggle completed",children:[u.jsx(hc,{size:16})," Completed"]}):u.jsxs("button",{type:"button",className:`btn completion-toggle ${m?"completed":""}`,"aria-pressed":m,onClick:C,children:[m?u.jsx(hc,{size:16}):u.jsx(uv,{size:16}),m?"Completed":"Mark complete"]})]}),children:l.title}),u.jsx("p",{children:l.challenge}),(y==null?void 0:y.dueDate)&&u.jsxs("div",{className:"lesson-assignment-info",children:[u.jsx("span",{className:`assignment-status ${T.state}`,children:T.state==="completed"?"Completed":T.state==="overdue"?"Overdue":"Assigned"}),u.jsxs("span",{children:["Due ",Md(y.dueDate)]})]})]})}function Bm({task:l,showLinks:c=!0}){const d=bh({...l,source:(l==null?void 0:l.contentSource)||(l==null?void 0:l.source)}),{contentSource:f,learningResources:m}=d;return!f&&!m.length?null:u.jsxs("section",{className:"learning-resources","aria-label":"Learning resources and attribution",children:[c&&m.length>0&&u.jsxs(u.Fragment,{children:[u.jsx("h3",{children:"Additional Learning Resources"}),u.jsx("p",{children:"Optional external support. You can complete the activity here."}),u.jsx("ul",{children:m.map((y,k)=>u.jsxs("li",{children:[u.jsx("a",{href:y.url,target:"_blank",rel:"noopener noreferrer",children:y.title}),y.provider&&u.jsxs("span",{children:[" · ",y.provider]})]},y.url+k))})]}),f&&u.jsxs("div",{className:"hint",children:["Source: ",u.jsx("a",{href:f.url,target:"_blank",rel:"noopener noreferrer",children:f.provider}),f.license&&u.jsxs(u.Fragment,{children:[" · ",f.license]}),f.licenseText&&u.jsxs("details",{children:[u.jsx("summary",{children:"Copyright and license"}),u.jsx("pre",{style:{whiteSpace:"pre-wrap"},children:f.licenseText}),f.repository&&u.jsx("a",{href:f.repository,target:"_blank",rel:"noopener noreferrer",children:"Source repository"}),f.revision&&u.jsxs("p",{children:["Revision: ",u.jsx("code",{children:f.revision})]})]})]})]})}const Nh={"tsi-ratios":{prompt:"A recipe uses 3 cups of water for every 5 cups of rice. How many cups of water are needed for 15 cups of rice?",options:["5 cups","9 cups","12 cups","25 cups"],correct:1,explanation:"15 is three times 5, so multiply the 3 cups of water by 3 to get 9."},"tsi-percents":{prompt:"A $60 backpack is discounted by 25%. What is the sale price?",options:["$15","$35","$45","$75"],correct:2,explanation:"25% of $60 is $15; subtract $15 from $60 to get $45."},"tsi-equations":{prompt:"Solve for x: 4x + 6 = 22.",options:["2","4","6","7"],correct:1,explanation:"Subtract 6 from both sides to get 4x = 16, then divide by 4: x = 4."},"tsi-slope":{prompt:"A table gives points (1, 3), (2, 5), and (3, 7). What is the slope?",options:["1","2","3","4"],correct:1,explanation:"As x goes up by 1, y goes up by 2, so slope = 2/1 = 2."}},qv=`# Find an Inefficiency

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
`,$v=`# Interpret User Feedback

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
`,Kv=`# Interview for Evidence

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
`,Gv=`# Make a Minimum Viable Prototype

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
`,Yv=`# Player Decisions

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
`,Vv=`# Variables for a Game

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
`,Jv=`# Decision Making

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
`,Xv=`# Format a Summary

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
`,Qv=`# Lists and Indexing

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
`,Zv=`# For Loops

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
`,ex=`# Strings and Variables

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
`,tx=`<!-- Learning example adapted from mswhitby/computer-science-1/docs/units/content/02-values-and-variables/lessons/01-meet-variables.md; displayed in independent React preview. -->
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
`,nx=`# Your First React Card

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
`,rx=`# Interactive React State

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
`,ix=`# Solve Linear Equations

## Learn

Solve an equation by doing the same operation to both sides. For 3x + 5 = 20, first subtract 5, then divide by 3.

### Example

Explain the quantities and operations before calculating.

## Practice

Solve 4x + 6 = 22. Explain each step.

Choose an answer in the practice card.
`,sx=`# Percents and Discounts

## Learn

A percent compares a quantity with 100. To find 20% of 50, multiply 0.20 × 50 = 10.

### Example

Explain the quantities and operations before calculating.

## Practice

A backpack costs $60 and is discounted by 25%. What is the sale price?

Choose an answer in the practice card.
`,ax=`# Ratios and Rates

## Learn

A ratio compares quantities. A **unit rate** tells us how many of one item correspond to one unit of another.

Example: If 3 markers are shared by 5 students, the number of markers per student is:

**3 ÷ 5 = 0.6 markers per student.**

## Practice

A group of 15 students needs markers at the same rate. How many markers are needed? Explain how you know.
`,ox=`# Slope and Rate of Change

## Learn

Slope is the change in y divided by the change in x. A constant rate makes a linear relationship.

### Example

Explain the quantities and operations before calculating.

## Practice

The table gives (1, 3), (2, 5), and (3, 7). What is the slope?

Choose an answer in the practice card.
`,lx=`# Trace a Java Array

## Learn

An array holds multiple values. Java arrays start at index **0**.

\`\`\`java
int[] scores = {2, 4, 6};
System.out.println(scores[0]); // 2
\`\`\`

## Practice

Trace the loop in the starter code. Record every index and the updated element value in a table. Then write the final array.
`,ux=`# Trace Java Loops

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
`,cx=`# Method Calls and Scope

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
`,dx=`# String Indexing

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
`,px=`# Collision Events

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
`,hx=`<!-- Learning example adapted from mswhitby/game-programming/samples/PlayerController.md (sample-lessons); displayed in independent React preview. -->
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
`,fx=`# Score and Feedback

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
`,mx=`# Events and Forms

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
`,gx=`# Responsive Layouts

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
`;function Eh(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ul=Eh();function Um(l){ul=l}var dc={exec:()=>null};function Gt(l,c=""){let d=typeof l=="string"?l:l.source;const f={replace:(m,y)=>{let k=typeof y=="string"?y:y.source;return k=k.replace(qr.caret,"$1"),d=d.replace(m,k),f},getRegex:()=>new RegExp(d,c)};return f}var qr={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i")},yx=/^(?:[ \t]*(?:\n|$))+/,vx=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,xx=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,wc=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,bx=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ph=/(?:[*+-]|\d{1,9}[.)])/,qm=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,$m=Gt(qm).replace(/bull/g,Ph).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),wx=Gt(qm).replace(/bull/g,Ph).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Lh=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,kx=/^[^\n]+/,Ah=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Sx=Gt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ah).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),_x=Gt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Ph).getRegex(),Qd="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Rh=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Cx=Gt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Rh).replace("tag",Qd).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Km=Gt(Lh).replace("hr",wc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Qd).getRegex(),jx=Gt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Km).getRegex(),Ih={blockquote:jx,code:vx,def:Sx,fences:xx,heading:bx,hr:wc,html:Cx,lheading:$m,list:_x,newline:yx,paragraph:Km,table:dc,text:kx},kf=Gt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",wc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Qd).getRegex(),Tx={...Ih,lheading:wx,table:kf,paragraph:Gt(Lh).replace("hr",wc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",kf).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Qd).getRegex()},Nx={...Ih,html:Gt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Rh).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:dc,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Gt(Lh).replace("hr",wc).replace("heading",` *#{1,6} *[^
]`).replace("lheading",$m).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Ex=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Px=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Gm=/^( {2,}|\\)\n(?!\s*$)/,Lx=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Zd=/[\p{P}\p{S}]/u,Oh=/[\s\p{P}\p{S}]/u,Ym=/[^\s\p{P}\p{S}]/u,Ax=Gt(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Oh).getRegex(),Vm=/(?!~)[\p{P}\p{S}]/u,Rx=/(?!~)[\s\p{P}\p{S}]/u,Ix=/(?:[^\s\p{P}\p{S}]|~)/u,Ox=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,Jm=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Dx=Gt(Jm,"u").replace(/punct/g,Zd).getRegex(),Mx=Gt(Jm,"u").replace(/punct/g,Vm).getRegex(),Xm="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",zx=Gt(Xm,"gu").replace(/notPunctSpace/g,Ym).replace(/punctSpace/g,Oh).replace(/punct/g,Zd).getRegex(),Fx=Gt(Xm,"gu").replace(/notPunctSpace/g,Ix).replace(/punctSpace/g,Rx).replace(/punct/g,Vm).getRegex(),Wx=Gt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Ym).replace(/punctSpace/g,Oh).replace(/punct/g,Zd).getRegex(),Hx=Gt(/\\(punct)/,"gu").replace(/punct/g,Zd).getRegex(),Bx=Gt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ux=Gt(Rh).replace("(?:-->|$)","-->").getRegex(),qx=Gt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ux).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Fd=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,$x=Gt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Fd).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Qm=Gt(/^!?\[(label)\]\[(ref)\]/).replace("label",Fd).replace("ref",Ah).getRegex(),Zm=Gt(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ah).getRegex(),Kx=Gt("reflink|nolink(?!\\()","g").replace("reflink",Qm).replace("nolink",Zm).getRegex(),Dh={_backpedal:dc,anyPunctuation:Hx,autolink:Bx,blockSkip:Ox,br:Gm,code:Px,del:dc,emStrongLDelim:Dx,emStrongRDelimAst:zx,emStrongRDelimUnd:Wx,escape:Ex,link:$x,nolink:Zm,punctuation:Ax,reflink:Qm,reflinkSearch:Kx,tag:qx,text:Lx,url:dc},Gx={...Dh,link:Gt(/^!?\[(label)\]\((.*?)\)/).replace("label",Fd).getRegex(),reflink:Gt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Fd).getRegex()},uh={...Dh,emStrongRDelimAst:Fx,emStrongLDelim:Mx,url:Gt(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Yx={...uh,br:Gt(Gm).replace("{2,}","*").getRegex(),text:Gt(uh.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Sd={normal:Ih,gfm:Tx,pedantic:Nx},Qu={normal:Dh,gfm:uh,breaks:Yx,pedantic:Gx},Vx={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Sf=l=>Vx[l];function As(l,c){if(c){if(qr.escapeTest.test(l))return l.replace(qr.escapeReplace,Sf)}else if(qr.escapeTestNoEncode.test(l))return l.replace(qr.escapeReplaceNoEncode,Sf);return l}function _f(l){try{l=encodeURI(l).replace(qr.percentDecode,"%")}catch{return null}return l}function Cf(l,c){var y;const d=l.replace(qr.findPipe,(k,C,w)=>{let S=!1,T=C;for(;--T>=0&&w[T]==="\\";)S=!S;return S?"|":" |"}),f=d.split(qr.splitPipe);let m=0;if(f[0].trim()||f.shift(),f.length>0&&!((y=f.at(-1))!=null&&y.trim())&&f.pop(),c)if(f.length>c)f.splice(c);else for(;f.length<c;)f.push("");for(;m<f.length;m++)f[m]=f[m].trim().replace(qr.slashPipe,"|");return f}function Zu(l,c,d){const f=l.length;if(f===0)return"";let m=0;for(;m<f&&l.charAt(f-m-1)===c;)m++;return l.slice(0,f-m)}function Jx(l,c){if(l.indexOf(c[1])===-1)return-1;let d=0;for(let f=0;f<l.length;f++)if(l[f]==="\\")f++;else if(l[f]===c[0])d++;else if(l[f]===c[1]&&(d--,d<0))return f;return d>0?-2:-1}function jf(l,c,d,f,m){const y=c.href,k=c.title||null,C=l[1].replace(m.other.outputLinkReplace,"$1");f.state.inLink=!0;const w={type:l[0].charAt(0)==="!"?"image":"link",raw:d,href:y,title:k,text:C,tokens:f.inlineTokens(C)};return f.state.inLink=!1,w}function Xx(l,c,d){const f=l.match(d.other.indentCodeCompensation);if(f===null)return c;const m=f[1];return c.split(`
`).map(y=>{const k=y.match(d.other.beginningSpace);if(k===null)return y;const[C]=k;return C.length>=m.length?y.slice(m.length):y}).join(`
`)}var Wd=class{constructor(l){ln(this,"options");ln(this,"rules");ln(this,"lexer");this.options=l||ul}space(l){const c=this.rules.block.newline.exec(l);if(c&&c[0].length>0)return{type:"space",raw:c[0]}}code(l){const c=this.rules.block.code.exec(l);if(c){const d=c[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:c[0],codeBlockStyle:"indented",text:this.options.pedantic?d:Zu(d,`
`)}}}fences(l){const c=this.rules.block.fences.exec(l);if(c){const d=c[0],f=Xx(d,c[3]||"",this.rules);return{type:"code",raw:d,lang:c[2]?c[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):c[2],text:f}}}heading(l){const c=this.rules.block.heading.exec(l);if(c){let d=c[2].trim();if(this.rules.other.endingHash.test(d)){const f=Zu(d,"#");(this.options.pedantic||!f||this.rules.other.endingSpaceChar.test(f))&&(d=f.trim())}return{type:"heading",raw:c[0],depth:c[1].length,text:d,tokens:this.lexer.inline(d)}}}hr(l){const c=this.rules.block.hr.exec(l);if(c)return{type:"hr",raw:Zu(c[0],`
`)}}blockquote(l){const c=this.rules.block.blockquote.exec(l);if(c){let d=Zu(c[0],`
`).split(`
`),f="",m="";const y=[];for(;d.length>0;){let k=!1;const C=[];let w;for(w=0;w<d.length;w++)if(this.rules.other.blockquoteStart.test(d[w]))C.push(d[w]),k=!0;else if(!k)C.push(d[w]);else break;d=d.slice(w);const S=C.join(`
`),T=S.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");f=f?`${f}
${S}`:S,m=m?`${m}
${T}`:T;const z=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(T,y,!0),this.lexer.state.top=z,d.length===0)break;const N=y.at(-1);if((N==null?void 0:N.type)==="code")break;if((N==null?void 0:N.type)==="blockquote"){const Y=N,H=Y.raw+`
`+d.join(`
`),U=this.blockquote(H);y[y.length-1]=U,f=f.substring(0,f.length-Y.raw.length)+U.raw,m=m.substring(0,m.length-Y.text.length)+U.text;break}else if((N==null?void 0:N.type)==="list"){const Y=N,H=Y.raw+`
`+d.join(`
`),U=this.list(H);y[y.length-1]=U,f=f.substring(0,f.length-N.raw.length)+U.raw,m=m.substring(0,m.length-Y.raw.length)+U.raw,d=H.substring(y.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:f,tokens:y,text:m}}}list(l){let c=this.rules.block.list.exec(l);if(c){let d=c[1].trim();const f=d.length>1,m={type:"list",raw:"",ordered:f,start:f?+d.slice(0,-1):"",loose:!1,items:[]};d=f?`\\d{1,9}\\${d.slice(-1)}`:`\\${d}`,this.options.pedantic&&(d=f?d:"[*+-]");const y=this.rules.other.listItemRegex(d);let k=!1;for(;l;){let w=!1,S="",T="";if(!(c=y.exec(l))||this.rules.block.hr.test(l))break;S=c[0],l=l.substring(S.length);let z=c[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,O=>" ".repeat(3*O.length)),N=l.split(`
`,1)[0],Y=!z.trim(),H=0;if(this.options.pedantic?(H=2,T=z.trimStart()):Y?H=c[1].length+1:(H=c[2].search(this.rules.other.nonSpaceChar),H=H>4?1:H,T=z.slice(H),H+=c[1].length),Y&&this.rules.other.blankLine.test(N)&&(S+=N+`
`,l=l.substring(N.length+1),w=!0),!w){const O=this.rules.other.nextBulletRegex(H),F=this.rules.other.hrRegex(H),B=this.rules.other.fencesBeginRegex(H),$=this.rules.other.headingBeginRegex(H),q=this.rules.other.htmlBeginRegex(H);for(;l;){const ce=l.split(`
`,1)[0];let V;if(N=ce,this.options.pedantic?(N=N.replace(this.rules.other.listReplaceNesting,"  "),V=N):V=N.replace(this.rules.other.tabCharGlobal,"    "),B.test(N)||$.test(N)||q.test(N)||O.test(N)||F.test(N))break;if(V.search(this.rules.other.nonSpaceChar)>=H||!N.trim())T+=`
`+V.slice(H);else{if(Y||z.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||B.test(z)||$.test(z)||F.test(z))break;T+=`
`+N}!Y&&!N.trim()&&(Y=!0),S+=ce+`
`,l=l.substring(ce.length+1),z=V.slice(H)}}m.loose||(k?m.loose=!0:this.rules.other.doubleBlankLine.test(S)&&(k=!0));let U=null,Z;this.options.gfm&&(U=this.rules.other.listIsTask.exec(T),U&&(Z=U[0]!=="[ ] ",T=T.replace(this.rules.other.listReplaceTask,""))),m.items.push({type:"list_item",raw:S,task:!!U,checked:Z,loose:!1,text:T,tokens:[]}),m.raw+=S}const C=m.items.at(-1);if(C)C.raw=C.raw.trimEnd(),C.text=C.text.trimEnd();else return;m.raw=m.raw.trimEnd();for(let w=0;w<m.items.length;w++)if(this.lexer.state.top=!1,m.items[w].tokens=this.lexer.blockTokens(m.items[w].text,[]),!m.loose){const S=m.items[w].tokens.filter(z=>z.type==="space"),T=S.length>0&&S.some(z=>this.rules.other.anyLine.test(z.raw));m.loose=T}if(m.loose)for(let w=0;w<m.items.length;w++)m.items[w].loose=!0;return m}}html(l){const c=this.rules.block.html.exec(l);if(c)return{type:"html",block:!0,raw:c[0],pre:c[1]==="pre"||c[1]==="script"||c[1]==="style",text:c[0]}}def(l){const c=this.rules.block.def.exec(l);if(c){const d=c[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),f=c[2]?c[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",m=c[3]?c[3].substring(1,c[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):c[3];return{type:"def",tag:d,raw:c[0],href:f,title:m}}}table(l){var k;const c=this.rules.block.table.exec(l);if(!c||!this.rules.other.tableDelimiter.test(c[2]))return;const d=Cf(c[1]),f=c[2].replace(this.rules.other.tableAlignChars,"").split("|"),m=(k=c[3])!=null&&k.trim()?c[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],y={type:"table",raw:c[0],header:[],align:[],rows:[]};if(d.length===f.length){for(const C of f)this.rules.other.tableAlignRight.test(C)?y.align.push("right"):this.rules.other.tableAlignCenter.test(C)?y.align.push("center"):this.rules.other.tableAlignLeft.test(C)?y.align.push("left"):y.align.push(null);for(let C=0;C<d.length;C++)y.header.push({text:d[C],tokens:this.lexer.inline(d[C]),header:!0,align:y.align[C]});for(const C of m)y.rows.push(Cf(C,y.header.length).map((w,S)=>({text:w,tokens:this.lexer.inline(w),header:!1,align:y.align[S]})));return y}}lheading(l){const c=this.rules.block.lheading.exec(l);if(c)return{type:"heading",raw:c[0],depth:c[2].charAt(0)==="="?1:2,text:c[1],tokens:this.lexer.inline(c[1])}}paragraph(l){const c=this.rules.block.paragraph.exec(l);if(c){const d=c[1].charAt(c[1].length-1)===`
`?c[1].slice(0,-1):c[1];return{type:"paragraph",raw:c[0],text:d,tokens:this.lexer.inline(d)}}}text(l){const c=this.rules.block.text.exec(l);if(c)return{type:"text",raw:c[0],text:c[0],tokens:this.lexer.inline(c[0])}}escape(l){const c=this.rules.inline.escape.exec(l);if(c)return{type:"escape",raw:c[0],text:c[1]}}tag(l){const c=this.rules.inline.tag.exec(l);if(c)return!this.lexer.state.inLink&&this.rules.other.startATag.test(c[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(c[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(c[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(c[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:c[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:c[0]}}link(l){const c=this.rules.inline.link.exec(l);if(c){const d=c[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;const y=Zu(d.slice(0,-1),"\\");if((d.length-y.length)%2===0)return}else{const y=Jx(c[2],"()");if(y===-2)return;if(y>-1){const C=(c[0].indexOf("!")===0?5:4)+c[1].length+y;c[2]=c[2].substring(0,y),c[0]=c[0].substring(0,C).trim(),c[3]=""}}let f=c[2],m="";if(this.options.pedantic){const y=this.rules.other.pedanticHrefTitle.exec(f);y&&(f=y[1],m=y[3])}else m=c[3]?c[3].slice(1,-1):"";return f=f.trim(),this.rules.other.startAngleBracket.test(f)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?f=f.slice(1):f=f.slice(1,-1)),jf(c,{href:f&&f.replace(this.rules.inline.anyPunctuation,"$1"),title:m&&m.replace(this.rules.inline.anyPunctuation,"$1")},c[0],this.lexer,this.rules)}}reflink(l,c){let d;if((d=this.rules.inline.reflink.exec(l))||(d=this.rules.inline.nolink.exec(l))){const f=(d[2]||d[1]).replace(this.rules.other.multipleSpaceGlobal," "),m=c[f.toLowerCase()];if(!m){const y=d[0].charAt(0);return{type:"text",raw:y,text:y}}return jf(d,m,d[0],this.lexer,this.rules)}}emStrong(l,c,d=""){let f=this.rules.inline.emStrongLDelim.exec(l);if(!f||f[3]&&d.match(this.rules.other.unicodeAlphaNumeric))return;if(!(f[1]||f[2]||"")||!d||this.rules.inline.punctuation.exec(d)){const y=[...f[0]].length-1;let k,C,w=y,S=0;const T=f[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(T.lastIndex=0,c=c.slice(-1*l.length+y);(f=T.exec(c))!=null;){if(k=f[1]||f[2]||f[3]||f[4]||f[5]||f[6],!k)continue;if(C=[...k].length,f[3]||f[4]){w+=C;continue}else if((f[5]||f[6])&&y%3&&!((y+C)%3)){S+=C;continue}if(w-=C,w>0)continue;C=Math.min(C,C+w+S);const z=[...f[0]][0].length,N=l.slice(0,y+f.index+z+C);if(Math.min(y,C)%2){const H=N.slice(1,-1);return{type:"em",raw:N,text:H,tokens:this.lexer.inlineTokens(H)}}const Y=N.slice(2,-2);return{type:"strong",raw:N,text:Y,tokens:this.lexer.inlineTokens(Y)}}}}codespan(l){const c=this.rules.inline.code.exec(l);if(c){let d=c[2].replace(this.rules.other.newLineCharGlobal," ");const f=this.rules.other.nonSpaceChar.test(d),m=this.rules.other.startingSpaceChar.test(d)&&this.rules.other.endingSpaceChar.test(d);return f&&m&&(d=d.substring(1,d.length-1)),{type:"codespan",raw:c[0],text:d}}}br(l){const c=this.rules.inline.br.exec(l);if(c)return{type:"br",raw:c[0]}}del(l){const c=this.rules.inline.del.exec(l);if(c)return{type:"del",raw:c[0],text:c[2],tokens:this.lexer.inlineTokens(c[2])}}autolink(l){const c=this.rules.inline.autolink.exec(l);if(c){let d,f;return c[2]==="@"?(d=c[1],f="mailto:"+d):(d=c[1],f=d),{type:"link",raw:c[0],text:d,href:f,tokens:[{type:"text",raw:d,text:d}]}}}url(l){var d;let c;if(c=this.rules.inline.url.exec(l)){let f,m;if(c[2]==="@")f=c[0],m="mailto:"+f;else{let y;do y=c[0],c[0]=((d=this.rules.inline._backpedal.exec(c[0]))==null?void 0:d[0])??"";while(y!==c[0]);f=c[0],c[1]==="www."?m="http://"+c[0]:m=c[0]}return{type:"link",raw:c[0],text:f,href:m,tokens:[{type:"text",raw:f,text:f}]}}}inlineText(l){const c=this.rules.inline.text.exec(l);if(c){const d=this.lexer.state.inRawBlock;return{type:"text",raw:c[0],text:c[0],escaped:d}}}},va=class ch{constructor(c){ln(this,"tokens");ln(this,"options");ln(this,"state");ln(this,"tokenizer");ln(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=c||ul,this.options.tokenizer=this.options.tokenizer||new Wd,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const d={other:qr,block:Sd.normal,inline:Qu.normal};this.options.pedantic?(d.block=Sd.pedantic,d.inline=Qu.pedantic):this.options.gfm&&(d.block=Sd.gfm,this.options.breaks?d.inline=Qu.breaks:d.inline=Qu.gfm),this.tokenizer.rules=d}static get rules(){return{block:Sd,inline:Qu}}static lex(c,d){return new ch(d).lex(c)}static lexInline(c,d){return new ch(d).inlineTokens(c)}lex(c){c=c.replace(qr.carriageReturn,`
`),this.blockTokens(c,this.tokens);for(let d=0;d<this.inlineQueue.length;d++){const f=this.inlineQueue[d];this.inlineTokens(f.src,f.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(c,d=[],f=!1){var m,y,k;for(this.options.pedantic&&(c=c.replace(qr.tabCharGlobal,"    ").replace(qr.spaceLine,""));c;){let C;if((y=(m=this.options.extensions)==null?void 0:m.block)!=null&&y.some(S=>(C=S.call({lexer:this},c,d))?(c=c.substring(C.raw.length),d.push(C),!0):!1))continue;if(C=this.tokenizer.space(c)){c=c.substring(C.raw.length);const S=d.at(-1);C.raw.length===1&&S!==void 0?S.raw+=`
`:d.push(C);continue}if(C=this.tokenizer.code(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="paragraph"||(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.at(-1).src=S.text):d.push(C);continue}if(C=this.tokenizer.fences(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.heading(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.hr(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.blockquote(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.list(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.html(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.def(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="paragraph"||(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.raw,this.inlineQueue.at(-1).src=S.text):this.tokens.links[C.tag]||(this.tokens.links[C.tag]={href:C.href,title:C.title});continue}if(C=this.tokenizer.table(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.lheading(c)){c=c.substring(C.raw.length),d.push(C);continue}let w=c;if((k=this.options.extensions)!=null&&k.startBlock){let S=1/0;const T=c.slice(1);let z;this.options.extensions.startBlock.forEach(N=>{z=N.call({lexer:this},T),typeof z=="number"&&z>=0&&(S=Math.min(S,z))}),S<1/0&&S>=0&&(w=c.substring(0,S+1))}if(this.state.top&&(C=this.tokenizer.paragraph(w))){const S=d.at(-1);f&&(S==null?void 0:S.type)==="paragraph"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=S.text):d.push(C),f=w.length!==c.length,c=c.substring(C.raw.length);continue}if(C=this.tokenizer.text(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=S.text):d.push(C);continue}if(c){const S="Infinite loop on byte: "+c.charCodeAt(0);if(this.options.silent){console.error(S);break}else throw new Error(S)}}return this.state.top=!0,d}inline(c,d=[]){return this.inlineQueue.push({src:c,tokens:d}),d}inlineTokens(c,d=[]){var C,w,S;let f=c,m=null;if(this.tokens.links){const T=Object.keys(this.tokens.links);if(T.length>0)for(;(m=this.tokenizer.rules.inline.reflinkSearch.exec(f))!=null;)T.includes(m[0].slice(m[0].lastIndexOf("[")+1,-1))&&(f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(m=this.tokenizer.rules.inline.anyPunctuation.exec(f))!=null;)f=f.slice(0,m.index)+"++"+f.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(m=this.tokenizer.rules.inline.blockSkip.exec(f))!=null;)f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let y=!1,k="";for(;c;){y||(k=""),y=!1;let T;if((w=(C=this.options.extensions)==null?void 0:C.inline)!=null&&w.some(N=>(T=N.call({lexer:this},c,d))?(c=c.substring(T.raw.length),d.push(T),!0):!1))continue;if(T=this.tokenizer.escape(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.tag(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.link(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.reflink(c,this.tokens.links)){c=c.substring(T.raw.length);const N=d.at(-1);T.type==="text"&&(N==null?void 0:N.type)==="text"?(N.raw+=T.raw,N.text+=T.text):d.push(T);continue}if(T=this.tokenizer.emStrong(c,f,k)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.codespan(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.br(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.del(c)){c=c.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.autolink(c)){c=c.substring(T.raw.length),d.push(T);continue}if(!this.state.inLink&&(T=this.tokenizer.url(c))){c=c.substring(T.raw.length),d.push(T);continue}let z=c;if((S=this.options.extensions)!=null&&S.startInline){let N=1/0;const Y=c.slice(1);let H;this.options.extensions.startInline.forEach(U=>{H=U.call({lexer:this},Y),typeof H=="number"&&H>=0&&(N=Math.min(N,H))}),N<1/0&&N>=0&&(z=c.substring(0,N+1))}if(T=this.tokenizer.inlineText(z)){c=c.substring(T.raw.length),T.raw.slice(-1)!=="_"&&(k=T.raw.slice(-1)),y=!0;const N=d.at(-1);(N==null?void 0:N.type)==="text"?(N.raw+=T.raw,N.text+=T.text):d.push(T);continue}if(c){const N="Infinite loop on byte: "+c.charCodeAt(0);if(this.options.silent){console.error(N);break}else throw new Error(N)}}return d}},Hd=class{constructor(l){ln(this,"options");ln(this,"parser");this.options=l||ul}space(l){return""}code({text:l,lang:c,escaped:d}){var y;const f=(y=(c||"").match(qr.notSpaceStart))==null?void 0:y[0],m=l.replace(qr.endingNewline,"")+`
`;return f?'<pre><code class="language-'+As(f)+'">'+(d?m:As(m,!0))+`</code></pre>
`:"<pre><code>"+(d?m:As(m,!0))+`</code></pre>
`}blockquote({tokens:l}){return`<blockquote>
${this.parser.parse(l)}</blockquote>
`}html({text:l}){return l}heading({tokens:l,depth:c}){return`<h${c}>${this.parser.parseInline(l)}</h${c}>
`}hr(l){return`<hr>
`}list(l){const c=l.ordered,d=l.start;let f="";for(let k=0;k<l.items.length;k++){const C=l.items[k];f+=this.listitem(C)}const m=c?"ol":"ul",y=c&&d!==1?' start="'+d+'"':"";return"<"+m+y+`>
`+f+"</"+m+`>
`}listitem(l){var d;let c="";if(l.task){const f=this.checkbox({checked:!!l.checked});l.loose?((d=l.tokens[0])==null?void 0:d.type)==="paragraph"?(l.tokens[0].text=f+" "+l.tokens[0].text,l.tokens[0].tokens&&l.tokens[0].tokens.length>0&&l.tokens[0].tokens[0].type==="text"&&(l.tokens[0].tokens[0].text=f+" "+As(l.tokens[0].tokens[0].text),l.tokens[0].tokens[0].escaped=!0)):l.tokens.unshift({type:"text",raw:f+" ",text:f+" ",escaped:!0}):c+=f+" "}return c+=this.parser.parse(l.tokens,!!l.loose),`<li>${c}</li>
`}checkbox({checked:l}){return"<input "+(l?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:l}){return`<p>${this.parser.parseInline(l)}</p>
`}table(l){let c="",d="";for(let m=0;m<l.header.length;m++)d+=this.tablecell(l.header[m]);c+=this.tablerow({text:d});let f="";for(let m=0;m<l.rows.length;m++){const y=l.rows[m];d="";for(let k=0;k<y.length;k++)d+=this.tablecell(y[k]);f+=this.tablerow({text:d})}return f&&(f=`<tbody>${f}</tbody>`),`<table>
<thead>
`+c+`</thead>
`+f+`</table>
`}tablerow({text:l}){return`<tr>
${l}</tr>
`}tablecell(l){const c=this.parser.parseInline(l.tokens),d=l.header?"th":"td";return(l.align?`<${d} align="${l.align}">`:`<${d}>`)+c+`</${d}>
`}strong({tokens:l}){return`<strong>${this.parser.parseInline(l)}</strong>`}em({tokens:l}){return`<em>${this.parser.parseInline(l)}</em>`}codespan({text:l}){return`<code>${As(l,!0)}</code>`}br(l){return"<br>"}del({tokens:l}){return`<del>${this.parser.parseInline(l)}</del>`}link({href:l,title:c,tokens:d}){const f=this.parser.parseInline(d),m=_f(l);if(m===null)return f;l=m;let y='<a href="'+l+'"';return c&&(y+=' title="'+As(c)+'"'),y+=">"+f+"</a>",y}image({href:l,title:c,text:d,tokens:f}){f&&(d=this.parser.parseInline(f,this.parser.textRenderer));const m=_f(l);if(m===null)return As(d);l=m;let y=`<img src="${l}" alt="${d}"`;return c&&(y+=` title="${As(c)}"`),y+=">",y}text(l){return"tokens"in l&&l.tokens?this.parser.parseInline(l.tokens):"escaped"in l&&l.escaped?l.text:As(l.text)}},Mh=class{strong({text:l}){return l}em({text:l}){return l}codespan({text:l}){return l}del({text:l}){return l}html({text:l}){return l}text({text:l}){return l}link({text:l}){return""+l}image({text:l}){return""+l}br(){return""}},xa=class dh{constructor(c){ln(this,"options");ln(this,"renderer");ln(this,"textRenderer");this.options=c||ul,this.options.renderer=this.options.renderer||new Hd,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Mh}static parse(c,d){return new dh(d).parse(c)}static parseInline(c,d){return new dh(d).parseInline(c)}parse(c,d=!0){var m,y;let f="";for(let k=0;k<c.length;k++){const C=c[k];if((y=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&y[C.type]){const S=C,T=this.options.extensions.renderers[S.type].call({parser:this},S);if(T!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(S.type)){f+=T||"";continue}}const w=C;switch(w.type){case"space":{f+=this.renderer.space(w);continue}case"hr":{f+=this.renderer.hr(w);continue}case"heading":{f+=this.renderer.heading(w);continue}case"code":{f+=this.renderer.code(w);continue}case"table":{f+=this.renderer.table(w);continue}case"blockquote":{f+=this.renderer.blockquote(w);continue}case"list":{f+=this.renderer.list(w);continue}case"html":{f+=this.renderer.html(w);continue}case"paragraph":{f+=this.renderer.paragraph(w);continue}case"text":{let S=w,T=this.renderer.text(S);for(;k+1<c.length&&c[k+1].type==="text";)S=c[++k],T+=`
`+this.renderer.text(S);d?f+=this.renderer.paragraph({type:"paragraph",raw:T,text:T,tokens:[{type:"text",raw:T,text:T,escaped:!0}]}):f+=T;continue}default:{const S='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(S),"";throw new Error(S)}}}return f}parseInline(c,d=this.renderer){var m,y;let f="";for(let k=0;k<c.length;k++){const C=c[k];if((y=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&y[C.type]){const S=this.options.extensions.renderers[C.type].call({parser:this},C);if(S!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(C.type)){f+=S||"";continue}}const w=C;switch(w.type){case"escape":{f+=d.text(w);break}case"html":{f+=d.html(w);break}case"link":{f+=d.link(w);break}case"image":{f+=d.image(w);break}case"strong":{f+=d.strong(w);break}case"em":{f+=d.em(w);break}case"codespan":{f+=d.codespan(w);break}case"br":{f+=d.br(w);break}case"del":{f+=d.del(w);break}case"text":{f+=d.text(w);break}default:{const S='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(S),"";throw new Error(S)}}}return f}},ah,Ad=(ah=class{constructor(l){ln(this,"options");ln(this,"block");this.options=l||ul}preprocess(l){return l}postprocess(l){return l}processAllTokens(l){return l}provideLexer(){return this.block?va.lex:va.lexInline}provideParser(){return this.block?xa.parse:xa.parseInline}},ln(ah,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),ah),Qx=class{constructor(...l){ln(this,"defaults",Eh());ln(this,"options",this.setOptions);ln(this,"parse",this.parseMarkdown(!0));ln(this,"parseInline",this.parseMarkdown(!1));ln(this,"Parser",xa);ln(this,"Renderer",Hd);ln(this,"TextRenderer",Mh);ln(this,"Lexer",va);ln(this,"Tokenizer",Wd);ln(this,"Hooks",Ad);this.use(...l)}walkTokens(l,c){var f,m;let d=[];for(const y of l)switch(d=d.concat(c.call(this,y)),y.type){case"table":{const k=y;for(const C of k.header)d=d.concat(this.walkTokens(C.tokens,c));for(const C of k.rows)for(const w of C)d=d.concat(this.walkTokens(w.tokens,c));break}case"list":{const k=y;d=d.concat(this.walkTokens(k.items,c));break}default:{const k=y;(m=(f=this.defaults.extensions)==null?void 0:f.childTokens)!=null&&m[k.type]?this.defaults.extensions.childTokens[k.type].forEach(C=>{const w=k[C].flat(1/0);d=d.concat(this.walkTokens(w,c))}):k.tokens&&(d=d.concat(this.walkTokens(k.tokens,c)))}}return d}use(...l){const c=this.defaults.extensions||{renderers:{},childTokens:{}};return l.forEach(d=>{const f={...d};if(f.async=this.defaults.async||f.async||!1,d.extensions&&(d.extensions.forEach(m=>{if(!m.name)throw new Error("extension name required");if("renderer"in m){const y=c.renderers[m.name];y?c.renderers[m.name]=function(...k){let C=m.renderer.apply(this,k);return C===!1&&(C=y.apply(this,k)),C}:c.renderers[m.name]=m.renderer}if("tokenizer"in m){if(!m.level||m.level!=="block"&&m.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const y=c[m.level];y?y.unshift(m.tokenizer):c[m.level]=[m.tokenizer],m.start&&(m.level==="block"?c.startBlock?c.startBlock.push(m.start):c.startBlock=[m.start]:m.level==="inline"&&(c.startInline?c.startInline.push(m.start):c.startInline=[m.start]))}"childTokens"in m&&m.childTokens&&(c.childTokens[m.name]=m.childTokens)}),f.extensions=c),d.renderer){const m=this.defaults.renderer||new Hd(this.defaults);for(const y in d.renderer){if(!(y in m))throw new Error(`renderer '${y}' does not exist`);if(["options","parser"].includes(y))continue;const k=y,C=d.renderer[k],w=m[k];m[k]=(...S)=>{let T=C.apply(m,S);return T===!1&&(T=w.apply(m,S)),T||""}}f.renderer=m}if(d.tokenizer){const m=this.defaults.tokenizer||new Wd(this.defaults);for(const y in d.tokenizer){if(!(y in m))throw new Error(`tokenizer '${y}' does not exist`);if(["options","rules","lexer"].includes(y))continue;const k=y,C=d.tokenizer[k],w=m[k];m[k]=(...S)=>{let T=C.apply(m,S);return T===!1&&(T=w.apply(m,S)),T}}f.tokenizer=m}if(d.hooks){const m=this.defaults.hooks||new Ad;for(const y in d.hooks){if(!(y in m))throw new Error(`hook '${y}' does not exist`);if(["options","block"].includes(y))continue;const k=y,C=d.hooks[k],w=m[k];Ad.passThroughHooks.has(y)?m[k]=S=>{if(this.defaults.async)return Promise.resolve(C.call(m,S)).then(z=>w.call(m,z));const T=C.call(m,S);return w.call(m,T)}:m[k]=(...S)=>{let T=C.apply(m,S);return T===!1&&(T=w.apply(m,S)),T}}f.hooks=m}if(d.walkTokens){const m=this.defaults.walkTokens,y=d.walkTokens;f.walkTokens=function(k){let C=[];return C.push(y.call(this,k)),m&&(C=C.concat(m.call(this,k))),C}}this.defaults={...this.defaults,...f}}),this}setOptions(l){return this.defaults={...this.defaults,...l},this}lexer(l,c){return va.lex(l,c??this.defaults)}parser(l,c){return xa.parse(l,c??this.defaults)}parseMarkdown(l){return(d,f)=>{const m={...f},y={...this.defaults,...m},k=this.onError(!!y.silent,!!y.async);if(this.defaults.async===!0&&m.async===!1)return k(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof d>"u"||d===null)return k(new Error("marked(): input parameter is undefined or null"));if(typeof d!="string")return k(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(d)+", string expected"));y.hooks&&(y.hooks.options=y,y.hooks.block=l);const C=y.hooks?y.hooks.provideLexer():l?va.lex:va.lexInline,w=y.hooks?y.hooks.provideParser():l?xa.parse:xa.parseInline;if(y.async)return Promise.resolve(y.hooks?y.hooks.preprocess(d):d).then(S=>C(S,y)).then(S=>y.hooks?y.hooks.processAllTokens(S):S).then(S=>y.walkTokens?Promise.all(this.walkTokens(S,y.walkTokens)).then(()=>S):S).then(S=>w(S,y)).then(S=>y.hooks?y.hooks.postprocess(S):S).catch(k);try{y.hooks&&(d=y.hooks.preprocess(d));let S=C(d,y);y.hooks&&(S=y.hooks.processAllTokens(S)),y.walkTokens&&this.walkTokens(S,y.walkTokens);let T=w(S,y);return y.hooks&&(T=y.hooks.postprocess(T)),T}catch(S){return k(S)}}}onError(l,c){return d=>{if(d.message+=`
Please report this to https://github.com/markedjs/marked.`,l){const f="<p>An error occurred:</p><pre>"+As(d.message+"",!0)+"</pre>";return c?Promise.resolve(f):f}if(c)return Promise.reject(d);throw d}}},sl=new Qx;function Xt(l,c){return sl.parse(l,c)}Xt.options=Xt.setOptions=function(l){return sl.setOptions(l),Xt.defaults=sl.defaults,Um(Xt.defaults),Xt};Xt.getDefaults=Eh;Xt.defaults=ul;Xt.use=function(...l){return sl.use(...l),Xt.defaults=sl.defaults,Um(Xt.defaults),Xt};Xt.walkTokens=function(l,c){return sl.walkTokens(l,c)};Xt.parseInline=sl.parseInline;Xt.Parser=xa;Xt.parser=xa.parse;Xt.Renderer=Hd;Xt.TextRenderer=Mh;Xt.Lexer=va;Xt.lexer=va.lex;Xt.Tokenizer=Wd;Xt.Hooks=Ad;Xt.parse=Xt;Xt.options;Xt.setOptions;Xt.use;Xt.walkTokens;Xt.parseInline;xa.parse;va.lex;/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */function Tf(l,c){(c==null||c>l.length)&&(c=l.length);for(var d=0,f=Array(c);d<c;d++)f[d]=l[d];return f}function Zx(l){if(Array.isArray(l))return l}function eb(l,c){var d=l==null?null:typeof Symbol<"u"&&l[Symbol.iterator]||l["@@iterator"];if(d!=null){var f,m,y,k,C=[],w=!0,S=!1;try{if(y=(d=d.call(l)).next,c!==0)for(;!(w=(f=y.call(d)).done)&&(C.push(f.value),C.length!==c);w=!0);}catch(T){S=!0,m=T}finally{try{if(!w&&d.return!=null&&(k=d.return(),Object(k)!==k))return}finally{if(S)throw m}}return C}}function tb(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function nb(l,c){return Zx(l)||eb(l,c)||rb(l,c)||tb()}function rb(l,c){if(l){if(typeof l=="string")return Tf(l,c);var d={}.toString.call(l).slice(8,-1);return d==="Object"&&l.constructor&&(d=l.constructor.name),d==="Map"||d==="Set"?Array.from(l):d==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)?Tf(l,c):void 0}}const eg=Object.entries,ib=Object.keys,Nf=Object.setPrototypeOf,sb=Object.isFrozen,tg=Object.getPrototypeOf,ng=Object.getOwnPropertyDescriptor;let Qn=Object.freeze,Tn=Object.seal,co=Object.create,rg=typeof Reflect<"u"&&Reflect,Bd=rg.apply,ph=rg.construct;Qn||(Qn=function(c){return c});Tn||(Tn=function(c){return c});Bd||(Bd=function(c,d){for(var f=arguments.length,m=new Array(f>2?f-2:0),y=2;y<f;y++)m[y-2]=arguments[y];return c.apply(d,m)});ph||(ph=function(c){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return new c(...f)});const ns=pn(Array.prototype.forEach),ab=pn(Array.prototype.lastIndexOf),Ef=pn(Array.prototype.pop),ec=pn(Array.prototype.push),Pf=pn(Array.prototype.slice),ob=pn(Array.prototype.splice),Zl=Array.isArray,qp=zh(Set),$p=pn(Set.prototype.add),tc=pn(Set.prototype.has),lb=pn(Set.prototype.delete),ub=zh(Map),Lf=pn(Map.prototype.get),Af=pn(Map.prototype.set),ma=pn(String.prototype.toLowerCase),Kp=pn(String.prototype.toString),cb=pn(String.prototype.match),nc=pn(String.prototype.replace),Gp=pn(String.prototype.indexOf),db=pn(String.prototype.trim),pb=pn(Number.prototype.toString),hb=pn(Boolean.prototype.toString),Rf=typeof BigInt>"u"?null:pn(BigInt.prototype.toString),If=typeof Symbol>"u"?null:pn(Symbol.prototype.toString),Pr=pn(Object.prototype.hasOwnProperty),rc=pn(Object.prototype.toString),fb=RegExp.prototype.test,Gn=function(c,d){return c instanceof RegExp&&(c.lastIndex=0),Bd(fb,c,[d])},Ls=zh(TypeError);function pn(l){return function(c){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return Bd(l,c,f)}}function zh(l){return function(){for(var c=arguments.length,d=new Array(c),f=0;f<c;f++)d[f]=arguments[f];return ph(l,d)}}function Ft(l,c){let d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ma;if(Nf&&Nf(l,null),!Zl(c))return l;let f=c.length;for(;f--;){let m=c[f];if(typeof m=="string"){const y=d(m);y!==m&&(sb(c)||(c[f]=y),m=y)}l[m]=!0}return l}function mb(l){for(let c=0;c<l.length;c++)Pr(l,c)||(l[c]=null);return l}function Ud(l){const c=co(null);for(const f of eg(l)){var d=nb(f,2);const m=d[0],y=d[1];Pr(l,m)&&(Zl(y)?c[m]=mb(y):y&&typeof y=="object"&&y.constructor===Object?c[m]=Ud(y):c[m]=y)}return c}function lc(l){const c=co(null),d=ib(l);let f=d.length;for(;f--;)c[d[f]]=l[d[f]];return c}function gb(l){switch(typeof l){case"string":return l;case"number":return pb(l);case"boolean":return hb(l);case"bigint":return Rf?Rf(l):"0";case"symbol":return If?If(l):"Symbol()";case"undefined":return rc(l);case"function":case"object":{if(l===null)return rc(l);const c=l,d=mi(c,"toString");if(typeof d=="function"){const f=d(c);return typeof f=="string"?f:rc(f)}return rc(l)}default:return rc(l)}}function mi(l,c){for(;l!==null;){const f=ng(l,c);if(f){if(f.get)return pn(f.get);if(typeof f.value=="function")return pn(f.value)}l=tg(l)}function d(){return null}return d}function yb(l,c){for(;l!==null;){const d=ng(l,c);if(d)return d.get?pn(d.get):null;l=tg(l)}return null}function vb(l){if(!l)return!1;try{return Gn(l,""),!0}catch{return!1}}const Of=Qn(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Yp=Qn(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Vp=Qn(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),xb=Qn(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Jp=Qn(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),bb=Qn(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Df=Qn(["#text"]),Mf=Qn(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Xp=Qn(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),zf=Qn(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),_d=Qn(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),wb=Tn(/{{[\w\W]*|^[\w\W]*}}/g),kb=Tn(/<%[\w\W]*|^[\w\W]*%>/g),Sb=Tn(/\${[\w\W]*/g),Ff=Tn(/{{|}}|\${|<%|%>/),_b=Tn(/[^\t\n\f\r ]/),Wf=Tn(/\u0000/g),Cb=Tn(/^data-[\-\w.\u00B7-\uFFFF]+$/),jb=Tn(/^aria-[\-\w]+$/),Hf=Tn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Tb=Tn(/^(?:\w+script|data):/i),Nb=Tn(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Eb=Tn(/^html$/i),Pb=Tn(/^[a-z][.\w]*(-[.\w]+)+$/i),Qp=Tn(/<[/\w!]/g),Lb=Tn(/<[/\w]/g),Ab=Tn(/<[/\w]|^-?>|--!?>|<!-$/g),Rb=Tn(/<\/no(script|embed|frames)/i),Bf=Tn(/\/>/i),Ib=Tn(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),Ob=Tn(/^[\r\n\t ]+/),yn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Db=Qn(Ft({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Mb=Qn(Ft({},["textarea","title"])),zb=Qn(Ft({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),Fb=function(){return typeof window>"u"?null:window},Wb=function(c,d){if(typeof c!="object"||typeof c.createPolicy!="function")return null;let f=null;const m="data-tt-policy-suffix";d&&d.hasAttribute(m)&&(f=d.getAttribute(m));const y="dompurify"+(f?"#"+f:"");try{return c.createPolicy(y,{createHTML(k){return k},createScriptURL(k){return k}})}catch{return console.warn("TrustedTypes policy "+y+" could not be created."),null}},Uf=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},uo=function(c,d,f,m){return Pr(c,d)&&Zl(c[d])?Ft(m.base?lc(m.base):{},c[d],m.transform):f},Zp=function(c,d,f){const m=Pr(c,d)?c[d]:void 0;return m&&typeof m=="object"?Ud(m):f};function ig(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Fb();const c=We=>ig(We);if(c.version="3.5.0",c.removed=[],!l||!l.document||l.document.nodeType!==yn.document||!l.Element)return c.isSupported=!1,c;let d=l.document;const f=d,m=f.currentScript,y=l.HTMLTemplateElement,k=l.Node,C=l.Element,w=l.NodeFilter,S=l.DOMParser,T=l.trustedTypes,z=C.prototype,N=mi(z,"cloneNode"),Y=mi(z,"remove"),H=mi(z,"removeChild"),U=mi(z,"removeAttributeNode"),Z=mi(z,"nextSibling"),O=mi(z,"childNodes"),F=mi(z,"parentNode"),B=mi(z,"shadowRoot"),$=mi(z,"attributes"),q=k&&k.prototype?mi(k.prototype,"nodeType"):null,ce=k&&k.prototype?mi(k.prototype,"nodeName"):null,V=k&&k.prototype?mi(k.prototype,"ownerDocument"):null,le=function(I){return q?q(I):I.nodeType},Pe=function(I){return ce?ce(I):I.nodeName},we=yb(z,"namespaceURI"),oe=function(I){return we?we(I):I.namespaceURI},Fe=function(I){return le(I)===yn.element?$(I):null};if(typeof y=="function"){const We=d.createElement("template");We.content&&We.content.ownerDocument&&(d=We.content.ownerDocument)}let re,be="",L,ee=!1,X=0;const A=function(){if(X>0)throw Ls('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},P=function(I){A(),X++;try{return re.createHTML(I)}finally{X--}},M=function(I){return re&&dr?P(I):I},D=function(I){A(),X++;try{return re.createScriptURL(I)}finally{X--}},Q=function(){return ee||(L=Wb(T,m),ee=!0),L},Se=d,Ae=Se.implementation,$e=Se.createNodeIterator,Te=Se.createDocumentFragment,Oe=Se.getElementsByTagName,qe=f.importNode;let Ie=Uf();c.isSupported=typeof eg=="function"&&typeof F=="function"&&Ae&&Ae.createHTMLDocument!==void 0;const et=wb,Ge=kb,Wt=Sb,Yt=Cb,Ut=jb,jt=Tb,tt=Nb,nt=Pb;let ot=Hf,ct=null;const Xe=Ft({},[...Of,...Yp,...Vp,...Jp,...Df]);let rt=null;const ue=Ft({},[...Mf,...Xp,...zf,..._d]);let ke=null,ge=null,St=null;const Ke=Object.seal(co(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let dt=!0,Ze=!0,Ct=!1,yt=!0,Kt=!1,Nn=!0,Zn=!1,Lr=!1,Ar=null,yi=null,kt=!1,Rr=!1,st=!1,dr=!1,nn=!0,zt=!1;const Vt="user-content-";let er=!0,On=!1,vn=null,Qt=null,pr=!1,un=null;const hr=Ft({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let vi=null;const Yn=Ft({},["audio","video","img","source","image","track"]);let wa=null;const Ir=Ft({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),$r="http://www.w3.org/1998/Math/MathML",Or="http://www.w3.org/2000/svg",Sn="http://www.w3.org/1999/xhtml";let Dn=Sn,Kr=!1,Os=null;const Mn=Ft({},[$r,Or,Sn],Kp),ka=Qn(Ft({},["mi","mo","mn","ms","mtext"]));let ni=null;const Dr=Qn(Ft({},["annotation-xml"]));let sr=null;const xi=Qn(co(null)),zi=Ft({},["title","style","font","a","script"]);let Sr=null;const bi=["application/xhtml+xml","text/html"],as="text/html";let mt=null,ri=null,Mr=null;const Zt=d.createElement("form"),Ve=function(I){return I instanceof RegExp||I instanceof Function},_r=function(){let I=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!I||typeof I!="object")&&(I={}),I=Ud(I),Sr=bi.indexOf(I.PARSER_MEDIA_TYPE)===-1?as:I.PARSER_MEDIA_TYPE,mt=Sr==="application/xhtml+xml"?Kp:ma,ct=uo(I,"ALLOWED_TAGS",Xe,{transform:mt}),rt=uo(I,"ALLOWED_ATTR",ue,{transform:mt}),Os=uo(I,"ALLOWED_NAMESPACES",Mn,{transform:Kp}),wa=uo(I,"ADD_URI_SAFE_ATTR",Ir,{transform:mt,base:Ir}),vi=uo(I,"ADD_DATA_URI_TAGS",Yn,{transform:mt,base:Yn}),un=uo(I,"FORBID_CONTENTS",hr,{transform:mt}),ge=uo(I,"FORBID_TAGS",co(null),{transform:mt}),St=uo(I,"FORBID_ATTR",co(null),{transform:mt}),pr=Pr(I,"USE_PROFILES")?I.USE_PROFILES&&typeof I.USE_PROFILES=="object"?Ud(I.USE_PROFILES):I.USE_PROFILES:!1,dt=I.ALLOW_ARIA_ATTR!==!1,Ze=I.ALLOW_DATA_ATTR!==!1,Ct=I.ALLOW_UNKNOWN_PROTOCOLS||!1,yt=I.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Kt=I.SAFE_FOR_TEMPLATES||!1,Nn=I.SAFE_FOR_XML!==!1,Zn=I.WHOLE_DOCUMENT||!1,Rr=I.RETURN_DOM||!1,st=I.RETURN_DOM_FRAGMENT||!1,dr=I.RETURN_TRUSTED_TYPE||!1,kt=I.FORCE_BODY||!1,nn=I.SANITIZE_DOM!==!1,zt=I.SANITIZE_NAMED_PROPS||!1,er=I.KEEP_CONTENT!==!1,On=I.IN_PLACE||!1,ot=vb(I.ALLOWED_URI_REGEXP)?I.ALLOWED_URI_REGEXP:Hf,Dn=typeof I.NAMESPACE=="string"?I.NAMESPACE:Sn,ni=Zp(I,"MATHML_TEXT_INTEGRATION_POINTS",ka),sr=Zp(I,"HTML_INTEGRATION_POINTS",Dr);const ie=Zp(I,"CUSTOM_ELEMENT_HANDLING",xi);if(ke=co(null),Pr(ie,"tagNameCheck")&&Ve(ie.tagNameCheck)&&(ke.tagNameCheck=ie.tagNameCheck),Pr(ie,"attributeNameCheck")&&Ve(ie.attributeNameCheck)&&(ke.attributeNameCheck=ie.attributeNameCheck),Pr(ie,"allowCustomizedBuiltInElements")&&typeof ie.allowCustomizedBuiltInElements=="boolean"&&(ke.allowCustomizedBuiltInElements=ie.allowCustomizedBuiltInElements),Tn(ke),Kt&&(Ze=!1),st&&(Rr=!0),pr&&((Pr(I,"ALLOWED_TAGS")||Pr(I,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),ct=Ft({},Df),rt=co(null),pr.html===!0&&(Ft(ct,Of),Ft(rt,Mf)),pr.svg===!0&&(Ft(ct,Yp),Ft(rt,Xp),Ft(rt,_d)),pr.svgFilters===!0&&(Ft(ct,Vp),Ft(rt,Xp),Ft(rt,_d)),pr.mathMl===!0&&(Ft(ct,Jp),Ft(rt,zf),Ft(rt,_d))),Ke.tagCheck=null,Ke.attributeCheck=null,Pr(I,"ADD_TAGS")&&(typeof I.ADD_TAGS=="function"?Ke.tagCheck=I.ADD_TAGS:Zl(I.ADD_TAGS)&&(ct===Xe&&(ct=lc(ct)),Ft(ct,I.ADD_TAGS,mt))),Pr(I,"ADD_ATTR")&&(typeof I.ADD_ATTR=="function"?Ke.attributeCheck=I.ADD_ATTR:Zl(I.ADD_ATTR)&&(rt===ue&&(rt=lc(rt)),Ft(rt,I.ADD_ATTR,mt))),Pr(I,"ADD_FORBID_CONTENTS")&&Zl(I.ADD_FORBID_CONTENTS)&&(un===hr&&(un=lc(un)),Ft(un,I.ADD_FORBID_CONTENTS,mt)),er&&(ct["#text"]=!0),Zn&&Ft(ct,["html","head","body"]),ct.table&&(ct.tbody=!0,delete ge.tbody),I.TRUSTED_TYPES_POLICY){if(typeof I.TRUSTED_TYPES_POLICY.createHTML!="function")throw Ls('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof I.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Ls('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const he=re;re=I.TRUSTED_TYPES_POLICY;try{be=P("")}catch(_e){throw re=he,_e}}else I.TRUSTED_TYPES_POLICY===null?(re=void 0,be=""):(re===void 0&&(re=Q()),re&&typeof be=="string"&&(be=P("")));ri=Qn(I)},Fi=Ft({},[...Yp,...Vp,...xb]),zn=Ft({},[...Jp,...bb]),E=function(I,ie,he){return ie===Sn?I==="svg":ie===$r?I==="svg"&&(he==="annotation-xml"||ni[he]):!!Fi[I]},K=function(I,ie,he){return ie===Sn?I==="math":ie===Or?I==="math"&&sr[he]:!!zn[I]},xe=function(I,ie,he){return ie===Or&&!sr[he]||ie===$r&&!ni[he]?!1:!zn[I]&&(zi[I]||!Fi[I])},Ne=function(I){const ie=oe(I),he=ma(Pe(I)),_e=F(I);let ze=Dn,it="template";return _e&&le(_e)===yn.element&&(ze=oe(_e),it=ma(Pe(_e))),Os[ie]?ie===Or?E(he,ze,it):ie===$r?K(he,ze,it):ie===Sn?xe(he,ze,it):Sr==="application/xhtml+xml":!1},pe=function(I){ec(c.removed,{element:I}),Ds(I);try{F(I).removeChild(I)}catch{if(Y(I),!F(I))throw Ls("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Ue=function(I,ie,he){try{U(I,ie)}catch{try{I.removeAttribute(he)}catch{}}},Nt=function(I){Sa(I);const ie=O(I);ie&&ns(Pf(ie),he=>{try{H(I,he)}catch{}}),le(I)===yn.element&&hn(I,!1)},qt=function(I,ie,he){if(!he)try{he=ie.getAttributeNode(I)}catch{he=null}if(ec(c.removed,{attribute:he||null,from:ie}),he)Ue(ie,he,I);else try{ie.removeAttribute(I)}catch{}if(I==="is")if(Rr||st)try{pe(ie)}catch{}else try{ie.setAttribute(I,"")}catch{}},hn=function(I,ie){const he=$(I);if(he)for(let _e=he.length-1;_e>=0;--_e){const ze=he[_e],it=ze&&ze.name;typeof it=="string"&&!(ie&&rt[mt(it)])&&Ue(I,ze,it)}},zr=function(I,ie){let he=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const _e=[I];for(;_e.length>0;){const ze=_e.pop();if(ie(ze)===!1)continue;if(he&&le(ze)===yn.element){const ut=B(ze);Vn(ut)&&_e.push(ut)}const it=O(ze);if(it)for(let ut=it.length-1;ut>=0;--ut)_e.push(it[ut])}},Sa=function(I){zr(I,ie=>{le(ie)===yn.element&&hn(ie,!0)})},gt=function(I){const ie=[];return zr(I,he=>{ie.push(he)},!0),ie},go=function(I,ie){const he=qp();ns(gt(I),_e=>{le(_e)===yn.element&&$p(he,_e)}),ns(ie,_e=>{le(_e)===yn.element&&!tc(he,_e)&&hn(_e,!0)})},_a=function(I,ie){let he=!1;return ns(c.removed,_e=>{_e.element&&(he=he||_e.element===I,Sa(_e.element))}),go(I,ie),he},wi=function(I,ie){Nt(I),_a(I,ie)},tr=8,cl=function(I,ie){const he=vn;let _e=null;const ze=()=>(_e||(_e=qp(),ns(ie,it=>{$p(_e,it)})),_e);for(let it=0;;it++){const ut=gt(I),Tt=[I];let oi=!1;if(ns(ut,Cr=>{le(Cr)===yn.documentFragment?ec(Tt,Cr):!oi&&!tc(he,Cr)&&(oi=tc(ze(),Cr))}),!oi)return;if(it>=tr)throw Ls("the tree kept changing during in-place sanitization; refusing to return it");ns(Tt,(Cr,jr)=>{Ca(Cr,jr>0,I,ze())})}},Ca=function(I,ie,he,_e){const ze=os(I);let it;for(;it=ze.nextNode();)!tc(_e,it)||tc(vn,it)||(ie&&Fr(Ie.uponSanitizeShadowNode,it,null),Bs(it,he))},At=function(I){if(!vn)return;$p(vn,I);const ie=Lf(Qt,I);if(ie!==void 0){if(ie>=tr)throw Ls("the tree kept changing during in-place sanitization; refusing to return it");Af(Qt,I,ie+1)}},Ds=function(I){vn&&(lb(vn,I),Lf(Qt,I)===void 0&&Af(Qt,I,0))},ja=function(I,ie){return Nn?I==="patchsrc"?!0:I==="for"&&ie!=="label"&&ie!=="output":!1},Ms=function(I){Nn&&zr(I,ie=>{const he=le(ie);if(he===yn.processingInstruction||he===yn.comment&&Gn(Lb,ie.data)){try{Y(ie)}catch{}return!1}if(he===yn.element){const _e=ie,ze=mt(Pe(ie));try{_e.hasAttribute&&_e.hasAttribute("patchsrc")&&_e.removeAttribute("patchsrc"),_e.hasAttribute&&_e.hasAttribute("for")&&ja("for",ze)&&_e.removeAttribute("for")}catch{}}return!0})},Ta=function(I){let ie=null,he=null;if(kt)I="<remove></remove>"+I;else{const it=cb(I,Ob);he=it&&it[0]}Sr==="application/xhtml+xml"&&Dn===Sn&&(I='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+I+"</body></html>");const _e=re?P(I):I;if(Dn===Sn)try{ie=new S().parseFromString(_e,Sr)}catch{}if(!ie||!ie.documentElement){ie=Ae.createDocument(Dn,"template",null);try{ie.documentElement.innerHTML=Kr?be:_e}catch{}}const ze=ie.body||ie.documentElement;return I&&he&&ze.insertBefore(d.createTextNode(he),ze.childNodes[0]||null),Dn===Sn?Oe.call(ie,Zn?"html":"body")[0]:Zn?ie.documentElement:ze},os=function(I){let ie=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const he=V?V(I):I.ownerDocument;return $e.call(he||I,I,(ie?0:w.SHOW_ELEMENT)|w.SHOW_COMMENT|w.SHOW_TEXT|w.SHOW_PROCESSING_INSTRUCTION|w.SHOW_CDATA_SECTION,null)},ls=function(I){return I=nc(I,et," "),I=nc(I,Ge," "),I=nc(I,Wt," "),I},us=function(I){var ie;En(I);const he=(ie=I.querySelectorAll)===null||ie===void 0?void 0:ie.call(I,"template");he&&ns(he,_e=>{Vn(_e.content)&&us(_e.content)})},Na="table,tbody,thead,tfoot,tr,colgroup",ki=Ft({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),ii=function(I){var ie;if(Sr==="application/xhtml+xml")return;const he=(ie=I.querySelectorAll)===null||ie===void 0?void 0:ie.call(I,Na);!he||he.length===0||ns(he,_e=>{ns(Pf(O(_e)),ze=>{const it=le(ze);if(!(it===yn.text?Gn(_b,ze.data):it===yn.element&&!ki[ma(Pe(ze))]))return;let ut=_e;for(;ut&&ma(Pe(ut))!=="table";)ut=ut===I?null:F(ut);const Tt=ut&&ut!==I?F(ut):null;if(Tt)try{Tt.insertBefore(ze,ut)}catch{}})})},En=function(I){ii(I),I.normalize();const ie=os(I,!0);let he=null,_e=ie.nextNode();for(;_e;){let ze=_e.data;if(Gn(Wf,ze)&&(ze=nc(ze,Wf,""),_e.data=ze),Gn(Ff,ze)&&(ze=ls(ze),_e.data=ze),ze&&le(_e)===yn.text){if(he){const it=he.data,ut=it[it.length-1]+ze[0];Gn(Ff,ut)&&(he.data=ls(it+ze[0]))}he=_e}_e=ie.nextNode()}},Si=function(I){const ie=ce?ce(I):null;return typeof ie!="string"||mt(ie)!=="form"?!1:typeof I.nodeName!="string"||typeof I.textContent!="string"||typeof I.removeChild!="function"||I.attributes!==$(I)||typeof I.removeAttribute!="function"||typeof I.removeAttributeNode!="function"||typeof I.getAttributeNode!="function"||typeof I.setAttribute!="function"||typeof I.namespaceURI!="string"||typeof I.insertBefore!="function"||typeof I.hasChildNodes!="function"||I.nodeType!==q(I)||I.childNodes!==O(I)},cs=function(I){if(!q||typeof I!="object"||I===null)return null;try{const ie=q(I);return typeof ie=="number"?ie:null}catch{return null}},Vn=function(I){return cs(I)===yn.documentFragment},si=function(I){return cs(I)!==null};function Fr(We,I,ie){We.length!==0&&ns(We,he=>{he.call(c,I,ie,ri)})}const zs=function(I,ie){const he=!!zb[ie],_e=!!Db[ie];return!he&&!_e&&!Mb[ie]||oe(I)!==Sn?!1:he?I.hasChildNodes():si(I.firstElementChild)?!0:_e&&typeof I.textContent=="string"&&Gn(Qp,I.textContent)},eu=function(I,ie,he){return!!(Nn&&he===yn.element&&I.hasChildNodes()&&!si(I.firstElementChild)&&Gn(Qp,I.textContent)&&Gn(Qp,I.innerHTML)||Nn&&he===yn.element&&zs(I,ie)||he===yn.processingInstruction||Nn&&he===yn.comment&&Gn(Ab,I.data))},Fs=function(I,ie){if(I instanceof RegExp)return Gn(I,ie);if(I instanceof Function){for(var he=arguments.length,_e=new Array(he>2?he-2:0),ze=2;ze<he;ze++)_e[ze-2]=arguments[ze];return!!I(ie,..._e)}return!1},ds=function(I,ie,he){if(!ge[ie]&&_i(ie)&&Fs(ke.tagNameCheck,ie))return!1;if(er&&!un[ie]&&!un[ma(ie)]){const _e=F(I),ze=O(I);if(ze&&_e){const it=ze.length;for(let ut=it-1;ut>=0;--ut){const Tt=I===he?N(ze[ut],!0):ze[ut];_e.insertBefore(Tt,Z(I))}}}return pe(I),!0},Ea=function(I,ie,he,_e){return I.length===0?ie:ie===he||ie===_e?lc(ie):ie},Ws=function(I,ie){return I===ie||F(I)!==null?!1:(On&&Sa(I),Ds(I),!0)},ps=function(I,ie){if(At(I),Fr(Ie.beforeSanitizeElements,I,null),Ws(I,ie))return!0;if(Si(I))return pe(I),!0;const he=mt(Pe(I)),_e=le(I);if(ct=Ea(Ie.uponSanitizeElement,ct,Xe,Ar),Fr(Ie.uponSanitizeElement,I,{tagName:he,allowedTags:ct}),Ws(I,ie))return!0;if(eu(I,he,_e))return pe(I),!0;if((ge[he]||!(Ke.tagCheck instanceof Function&&Ke.tagCheck(he))&&!ct[he])&&ds(I,he,ie))return!0;if(_e===yn.element&&!Ne(I)||(he==="noscript"||he==="noembed"||he==="noframes")&&Gn(Rb,I.innerHTML))return pe(I),!0;if(Kt&&_e===yn.text){const ze=I.textContent,it=ls(ze);ze!==it&&(ec(c.removed,{element:I.cloneNode()}),I.textContent=it)}return Fr(Ie.afterSanitizeElements,I,null),Ws(I,ie)},Wi=function(I,ie,he){if(St[ie]||ja(ie,I)||nn&&(ie==="id"||ie==="name")&&(he in d||he in Zt))return!1;const _e=rt[ie]||Ke.attributeCheck instanceof Function&&Ke.attributeCheck(ie,I);if(Ze&&Gn(Yt,ie)||dt&&Gn(Ut,ie))return!0;if(!_e)return _i(I)&&Fs(ke.tagNameCheck,I)&&Fs(ke.attributeNameCheck,ie,I)||ie==="is"&&ke.allowCustomizedBuiltInElements&&Fs(ke.tagNameCheck,he);if(wa[ie])return!0;const ze=nc(he,tt,"");return Gn(ot,ze)||(ie==="src"||ie==="xlink:href"||ie==="href")&&I!=="script"&&Gp(he,"data:")===0&&vi[I]||Ct&&!Gn(jt,ze)?!0:!he},ai=Ft({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),_i=function(I){return!ai[ma(I)]&&Gn(nt,I)},yo=function(I,ie,he,_e){if(re&&typeof T=="object"&&typeof T.getAttributeType=="function"&&!he)switch(T.getAttributeType(I,ie)){case"TrustedHTML":return P(_e);case"TrustedScriptURL":return D(_e)}return _e},dl=function(I,ie,he,_e){try{return he?I.setAttributeNS(he,ie,_e):I.setAttribute(ie,_e),Si(I)?(pe(I),!1):!0}catch{return qt(ie,I),!1}},Hs=function(I,ie){return Nn&&Gn(Ib,ie)?!0:ma(I)==="attributename"&&Gp(ie,"href")!==-1},Hi=function(I,ie){if(Fr(Ie.beforeSanitizeAttributes,I,null),Ws(I,ie))return;const he=Fe(I);if(!he||Si(I))return;rt=Ea(Ie.uponSanitizeAttribute,rt,ue,yi);const _e={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:rt,forceKeepAttr:void 0};let ze=he.length;const it=mt(Pe(I));for(;ze--;){const ut=he[ze];if(!ut)continue;const Tt=ut.name,oi=ut.namespaceURI,Cr=ut.value,jr=mt(Tt),Wr=Cr;let Jt=Tt==="value"?Wr:db(Wr),Bi=!1;if(_e.attrName=jr,_e.attrValue=Jt,_e.keepAttr=!0,_e.forceKeepAttr=void 0,Fr(Ie.uponSanitizeAttribute,I,_e),Jt=_e.attrValue,zt&&(jr==="id"||jr==="name")&&Gp(Jt,Vt)!==0&&(qt(Tt,I,ut),Jt=Vt+Jt,Bi=!0),Hs(Tt,Jt)){qt(Tt,I,ut);continue}if(!_e.forceKeepAttr){if(!_e.keepAttr){qt(Tt,I,ut);continue}if(!yt&&Gn(Bf,Jt)){qt(Tt,I,ut);continue}if(Kt&&(Jt=ls(Jt)),!Wi(it,jr,Jt)){qt(Tt,I,ut);continue}Jt=yo(it,jr,oi,Jt),Jt!==Wr&&dl(I,Tt,oi,Jt)&&Bi&&Ef(c.removed)}}Fr(Ie.afterSanitizeAttributes,I,null),Ws(I,ie)},Bs=function(I,ie){ps(I,ie),Hi(I,ie),Vn(I.content)&&Us(I.content)},Us=function(I){let ie=null;const he=os(I);for(Fr(Ie.beforeSanitizeShadowDOM,I,null);ie=he.nextNode();)if(Fr(Ie.uponSanitizeShadowNode,ie,null),Bs(ie,I),le(ie)===yn.element){const _e=B(ie);Vn(_e)&&(xn(_e),Us(_e))}Kt&&En(I),Fr(Ie.afterSanitizeShadowDOM,I,null)},xn=function(I){const ie=[{node:I,shadow:null}];for(;ie.length>0;){const he=ie.pop();if(he.shadow){Us(he.shadow);continue}const _e=he.node,ze=le(_e)===yn.element,it=O(_e);if(it)for(let ut=it.length-1;ut>=0;--ut)ie.push({node:it[ut],shadow:null});if(ze){const ut=ce?ce(_e):null;if(typeof ut=="string"&&mt(ut)==="template"){const Tt=_e.content;Vn(Tt)&&ie.push({node:Tt,shadow:null})}}if(ze){const ut=B(_e);Vn(ut)&&ie.push({node:null,shadow:ut},{node:ut,shadow:null})}}},vo=function(I){let ie=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},he=null,_e=null,ze=null,it=null;if(Kr=!I,Kr&&(I="<!-->"),typeof I!="string"&&!si(I)&&(I=gb(I),typeof I!="string"))throw Ls("dirty is not a string, aborting");if(!c.isSupported)return I;Lr?(ct=Ar,rt=yi):_r(ie),Mr=ri,c.removed=[];const ut=On&&typeof I!="string"&&si(I);let Tt=[];const oi=vn,Cr=Qt;if(ut){Ms(I),Tt=gt(I);const Jt=Pe(I);if(typeof Jt=="string"){const Bi=mt(Jt);if(!ct[Bi]||ge[Bi])throw wi(I,Tt),Ls("root node is forbidden and cannot be sanitized in-place")}if(Si(I))throw wi(I,Tt),Ls("root node is clobbered and cannot be sanitized in-place");vn=qp(),Qt=ub()}else if(si(I))he=Ta("<!---->"),_e=he.ownerDocument.importNode(I,!0),_e.nodeType===yn.element&&_e.nodeName==="BODY"||_e.nodeName==="HTML"?he=_e:he.appendChild(_e),xn(he);else{if(!Rr&&!Kt&&!Zn&&I.indexOf("<")===-1)return M(I);if(he=Ta(I),!he)return Rr?null:dr?be:""}he&&kt&&pe(he.firstChild);const jr=ut?I:he;try{ut&&xn(I);const Jt=os(jr);for(;ze=Jt.nextNode();)Bs(ze,jr);ut&&cl(I,Tt)}catch(Jt){throw ut&&wi(I,Tt),Jt}finally{vn=oi,Qt=Cr}if(ut){if(_a(I,Tt))throw Ls("a node selected for removal could not be safely returned; refusing to sanitize in place");return Kt&&us(I),I}if(Rr){if(Kt&&us(he),st)for(it=Te.call(he.ownerDocument);he.firstChild;)it.appendChild(he.firstChild);else it=he;return(rt.shadowroot||rt.shadowrootmode)&&(it=qe.call(f,it,!0)),it}Kt&&En(he);let Wr=Zn?he.outerHTML:he.innerHTML;return Zn&&ct["!doctype"]&&he.ownerDocument&&he.ownerDocument.doctype&&he.ownerDocument.doctype.name&&Gn(Eb,he.ownerDocument.doctype.name)&&(Wr="<!DOCTYPE "+he.ownerDocument.doctype.name+`>
`+Wr),M(Wr)};return c.sanitize=function(We){let I=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const ie=Mr,he=ct,_e=rt,ze=c.removed;Mr=null;try{return vo(We,I)}finally{Mr=ie,ie&&(Lr||_r(ie),ct=he,rt=_e,c.removed=ze)}},c.setConfig=function(){let We=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};_r(We),Lr=!0,Ar=ct,yi=rt},c.clearConfig=function(){ri=null,Lr=!1,Ar=null,yi=null,re=L,be=""},c.isValidAttribute=function(We,I,ie){ri||_r({});const he=mt(We),_e=mt(I);return typeof ie=="string"&&(Hs(I,ie)||!yt&&Gn(Bf,ie))?!1:Wi(he,_e,ie)},c.addHook=function(We,I){typeof I=="function"&&Pr(Ie,We)&&ec(Ie[We],I)},c.removeHook=function(We,I){if(Pr(Ie,We)){if(I!==void 0){const ie=ab(Ie[We],I);return ie===-1?void 0:ob(Ie[We],ie,1)[0]}return Ef(Ie[We])}},c.removeHooks=function(We){Pr(Ie,We)&&(Ie[We]=[])},c.removeAllHooks=function(){Ie=Uf()},c}var Hb=ig();function Bb(l,c=null){const d=String(l||""),f=d.split(`
`),m=f.findIndex(w=>/^##\s+(?:Practice|Solve)(?:\s*[:—-].*)?\s*$/i.test(w)),y=m===-1?-1:f.findIndex((w,S)=>S>m&&/^##\s+(?:Reflect(?:ion)?|Learn|Stop and think|Optional reading)(?:\b|\s*[:—-])/i.test(w)),k=m>=0?f.slice(m,y<0?f.length:y).join(`
`):`# Solve

${(c==null?void 0:c.challenge)||"Try the lesson task before looking at the guide."}`,C=m>=0?[...f.slice(0,m),...y<0?[]:f.slice(y)].join(`
`).trim():d;return{solve:k,learn:C}}function sg(l){const c=String(l||"").split(`
`),d=[];let f=null;c.forEach((k,C)=>{const w=k.trim(),S=/^(`{3,}|~{3,})/.exec(w);if(S){const Y=S[1];f?f.char===Y[0]&&Y.length>=f.length&&(f=null):f={char:Y[0],length:Y.length};return}if(f)return;const T=/^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(k);if(!T)return;const z=T[2],N=/\bStep\s+\d+(?=\s*(?:[:.·–—-]|$))/i.test(z);d.push({index:C,level:T[1].length,numbered:N})});const m=d.filter(k=>k.numbered),y=(m.length?m:d.filter(k=>k.level===2)).map(k=>k.index);return y.length?{intro:c.slice(0,y[0]).join(`
`).trim(),steps:y.map((k,C)=>c.slice(k,y[C+1]??c.length).join(`
`).trim())}:{intro:c.join(`
`),steps:[]}}const Ub=Object.assign({"../content/capstone-discovery.md":qv,"../content/capstone-feedback.md":$v,"../content/capstone-interviews.md":Kv,"../content/capstone-prototype.md":Gv,"../content/csharp-conditionals.md":Yv,"../content/csharp-variables.md":Vv,"../content/python-decisions.md":Jv,"../content/python-formatting.md":Xv,"../content/python-lists.md":Qv,"../content/python-loops.md":Zv,"../content/python-strings.md":ex,"../content/python-variables.md":tx,"../content/react-components.md":nx,"../content/react-state.md":rx,"../content/tsi-equations.md":ix,"../content/tsi-percents.md":sx,"../content/tsi-ratios.md":ax,"../content/tsi-slope.md":ox,"../content/uil-arrays.md":lx,"../content/uil-loops.md":ux,"../content/uil-methods.md":cx,"../content/uil-strings.md":dx,"../content/unity-colliders.md":px,"../content/unity-player-controller.md":hx,"../content/unity-score.md":fx,"../content/web-events.md":mx,"../content/web-layout.md":gx}),qb="# Add a Markdown lesson\n\nSave a new `.md` file inside `src/content/`.\n",$b=l=>Ub[`../content/${l}.md`]||qb,al=l=>Hb.sanitize(Xt.parse(l,{breaks:!1,gfm:!0}));function Kb(l,c=""){if(!(l!=null&&l.isPublished))return"";let d="";const f=Array.isArray(l.cases)?l.cases:[];f.length&&!/##\s+(?:Published )?Examples\b/i.test(c)&&(d+=`

### Published examples
`,f.forEach((y,k)=>{d+=`
**Example `+(k+1)+`**

`,y.call&&(d+="Input: `"+y.call+`\`

`),d+=l.mode==="function"?`Expected return:
`:`Expected output:
`,d+="\n```text\n"+String(y.expected??"")+"\n```\n"}));const m=Array.isArray(l.hints)?l.hints:[];return m.length&&!/<details(?:\s|>)/i.test(c)&&(d+=`

### Need a hint?
`,m.forEach((y,k)=>{d+=`
<details>
<summary>Hint `+(k+1)+`</summary>

`+String(y).replaceAll("<","&lt;")+`

</details>
`})),d}function qf(l,c){if(!c)return l;const d="https://github.com/mswhitby/computer-science-1/blob/main/units/",f=c.startsWith("/playground/data/")?new URL(c,"https://www.mswhitby.com"):new URL(c,d);return String(l).replace(/\]\(([^)]+)\)/g,(m,y)=>{if(/^(?:https?:|mailto:|#|data:)/i.test(y))return m;const[k,...C]=y.split(" ");try{const w=new URL(k,f);return w.origin!==f.origin?m:"]("+w.href+(C.length?" "+C.join(" "):"")+")"}catch{return m}})}const Fh={markdown:l=>`designlab:md:${l}`,code:l=>`designlab:code:${l}`};function qd(l){try{return localStorage.getItem(l)}catch{return null}}function ya(l,c){try{localStorage.setItem(l,c)}catch{}}function Gb(l){try{localStorage.removeItem(l)}catch{}}function $f({lessonId:l,task:c,isTsi:d=!1,tsiAnswer:f=null}){var $;const m=(c==null?void 0:c.markdownSource)||$b(l),y=Fh.markdown(l),[k,C]=me.useState(m),[w,S]=me.useState(d?"learn":"solve"),[T,z]=me.useState(0),[N,Y]=me.useState(!1);me.useEffect(()=>{C(qd(y)??m),S(d?"learn":"solve"),z(0),Y(!1)},[y,m,d]);const H=me.useMemo(()=>{const q=Bb(k,c),ce=q.solve+Kb(c,q.solve);return{solve:qf(ce,(c==null?void 0:c.markdownUrl)||(c==null?void 0:c.markdown)),learn:qf(q.learn,(c==null?void 0:c.markdownUrl)||(c==null?void 0:c.markdown))}},[k,c]),U=me.useMemo(()=>sg(H.learn),[H.learn]),Z=!d&&w==="learn"&&U.steps.length>0,O=Math.min(T,Math.max(0,U.steps.length-1)),F=d?H.learn:w==="solve"?H.solve:Z?U.intro+`

`+U.steps[O]:H.learn,B=me.useMemo(()=>al(F),[F]);return u.jsxs("section",{className:"instructions-pane",children:[u.jsxs("div",{className:"pane-header",children:[d?u.jsx("strong",{className:"tsi-learn-title",children:"Learn"}):u.jsxs("div",{className:"tabs compact",role:"tablist","aria-label":"Lesson views",children:[u.jsx("button",{role:"tab","aria-selected":w==="solve",className:w==="solve"?"active":"",onClick:()=>{S("solve"),z(0)},children:"Solve"}),u.jsx("button",{role:"tab","aria-selected":w==="learn",className:w==="learn"?"active":"",onClick:()=>{S("learn"),z(0)},children:"Learn"})]}),u.jsx("button",{type:"button",className:ga("icon-button",N&&"active"),title:"Edit lesson text","aria-label":"Edit lesson text",onClick:()=>Y(!N),children:u.jsx(pv,{size:16})})]}),N?u.jsxs("div",{className:"markdown-source",children:[u.jsx("p",{className:"hint",children:"Try editing these instructions. Changes here are just for your preview."}),u.jsx("textarea",{"aria-label":"Markdown source",value:k,onChange:q=>{C(q.target.value),z(0),ya(y,q.target.value)}}),u.jsx("button",{type:"button",className:"btn",onClick:()=>{Gb(y),C(m),z(0)},children:"Reset lesson text"})]}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"markdown-preview",role:"tabpanel",children:[u.jsx("div",{dangerouslySetInnerHTML:{__html:B}}),u.jsx(Bm,{task:c,showLinks:w==="learn"}),d&&f&&u.jsxs("section",{className:"tsi-worked-solution",role:"status",children:[u.jsx("h3",{children:f.correct?"Why that works":"Review the solution"}),u.jsx("p",{children:($=Nh[l])==null?void 0:$.explanation})]})]}),Z&&u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[O>0&&u.jsxs("button",{type:"button",className:"step-link previous",onClick:()=>z(q=>Math.max(0,q-1)),children:[u.jsx(Gd,{size:16,"aria-hidden":"true"})," Previous"]}),u.jsxs("span",{children:["Step ",O+1," of ",U.steps.length]}),O<U.steps.length-1&&u.jsxs("button",{type:"button",className:"step-link next",onClick:()=>z(q=>Math.min(U.steps.length-1,q+1)),children:["Next ",u.jsx(ti,{size:16,"aria-hidden":"true"})]})]})]})]})}var Rd={exports:{}},Yb=Rd.exports,Kf;function ss(){return Kf||(Kf=1,(function(l,c){(function(d,f){l.exports=f()})(Yb,(function(){var d=navigator.userAgent,f=navigator.platform,m=/gecko\/\d/i.test(d),y=/MSIE \d/.test(d),k=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(d),C=/Edge\/(\d+)/.exec(d),w=y||k||C,S=w&&(y?document.documentMode||6:+(C||k)[1]),T=!C&&/WebKit\//.test(d),z=T&&/Qt\/\d+\.\d+/.test(d),N=!C&&/Chrome\/(\d+)/.exec(d),Y=N&&+N[1],H=/Opera\//.test(d),U=/Apple Computer/.test(navigator.vendor),Z=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(d),O=/PhantomJS/.test(d),F=U&&(/Mobile\/\w+/.test(d)||navigator.maxTouchPoints>2),B=/Android/.test(d),$=F||B||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(d),q=F||/Mac/.test(f),ce=/\bCrOS\b/.test(d),V=/win/i.test(f),le=H&&d.match(/Version\/(\d*\.\d*)/);le&&(le=Number(le[1])),le&&le>=15&&(H=!1,T=!0);var Pe=q&&(z||H&&(le==null||le<12.11)),we=m||w&&S>=9;function oe(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var Fe=function(e,n){var s=e.className,i=oe(n).exec(s);if(i){var a=s.slice(i.index+i[0].length);e.className=s.slice(0,i.index)+(a?i[1]+a:"")}};function re(e){for(var n=e.childNodes.length;n>0;--n)e.removeChild(e.firstChild);return e}function be(e,n){return re(e).appendChild(n)}function L(e,n,s,i){var a=document.createElement(e);if(s&&(a.className=s),i&&(a.style.cssText=i),typeof n=="string")a.appendChild(document.createTextNode(n));else if(n)for(var h=0;h<n.length;++h)a.appendChild(n[h]);return a}function ee(e,n,s,i){var a=L(e,n,s,i);return a.setAttribute("role","presentation"),a}var X;document.createRange?X=function(e,n,s,i){var a=document.createRange();return a.setEnd(i||e,s),a.setStart(e,n),a}:X=function(e,n,s){var i=document.body.createTextRange();try{i.moveToElementText(e.parentNode)}catch{return i}return i.collapse(!0),i.moveEnd("character",s),i.moveStart("character",n),i};function A(e,n){if(n.nodeType==3&&(n=n.parentNode),e.contains)return e.contains(n);do if(n.nodeType==11&&(n=n.host),n==e)return!0;while(n=n.parentNode)}function P(e){var n=e.ownerDocument||e,s;try{s=e.activeElement}catch{s=n.body||null}for(;s&&s.shadowRoot&&s.shadowRoot.activeElement;)s=s.shadowRoot.activeElement;return s}function M(e,n){var s=e.className;oe(n).test(s)||(e.className+=(s?" ":"")+n)}function D(e,n){for(var s=e.split(" "),i=0;i<s.length;i++)s[i]&&!oe(s[i]).test(n)&&(n+=" "+s[i]);return n}var Q=function(e){e.select()};F?Q=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:w&&(Q=function(e){try{e.select()}catch{}});function Se(e){return e.display.wrapper.ownerDocument}function Ae(e){return $e(e.display.wrapper)}function $e(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function Te(e){return Se(e).defaultView}function Oe(e){var n=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,n)}}function qe(e,n,s){n||(n={});for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(s!==!1||!Object.prototype.hasOwnProperty.call(n,i))&&(n[i]=e[i]);return n}function Ie(e,n,s,i,a){n==null&&(n=e.search(/[^\s\u00a0]/),n==-1&&(n=e.length));for(var h=i||0,v=a||0;;){var b=e.indexOf("	",h);if(b<0||b>=n)return v+(n-h);v+=b-h,v+=s-v%s,h=b+1}}var et=function(){this.id=null,this.f=null,this.time=0,this.handler=Oe(this.onTimeout,this)};et.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},et.prototype.set=function(e,n){this.f=n;var s=+new Date+e;(!this.id||s<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=s)};function Ge(e,n){for(var s=0;s<e.length;++s)if(e[s]==n)return s;return-1}var Wt=50,Yt={toString:function(){return"CodeMirror.Pass"}},Ut={scroll:!1},jt={origin:"*mouse"},tt={origin:"+move"};function nt(e,n,s){for(var i=0,a=0;;){var h=e.indexOf("	",i);h==-1&&(h=e.length);var v=h-i;if(h==e.length||a+v>=n)return i+Math.min(v,n-a);if(a+=h-i,a+=s-a%s,i=h+1,a>=n)return i}}var ot=[""];function ct(e){for(;ot.length<=e;)ot.push(Xe(ot)+" ");return ot[e]}function Xe(e){return e[e.length-1]}function rt(e,n){for(var s=[],i=0;i<e.length;i++)s[i]=n(e[i],i);return s}function ue(e,n,s){for(var i=0,a=s(n);i<e.length&&s(e[i])<=a;)i++;e.splice(i,0,n)}function ke(){}function ge(e,n){var s;return Object.create?s=Object.create(e):(ke.prototype=e,s=new ke),n&&qe(n,s),s}var St=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function Ke(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||St.test(e))}function dt(e,n){return n?n.source.indexOf("\\w")>-1&&Ke(e)?!0:n.test(e):Ke(e)}function Ze(e){for(var n in e)if(e.hasOwnProperty(n)&&e[n])return!1;return!0}var Ct=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function yt(e){return e.charCodeAt(0)>=768&&Ct.test(e)}function Kt(e,n,s){for(;(s<0?n>0:n<e.length)&&yt(e.charAt(n));)n+=s;return n}function Nn(e,n,s){for(var i=n>s?-1:1;;){if(n==s)return n;var a=(n+s)/2,h=i<0?Math.ceil(a):Math.floor(a);if(h==n)return e(h)?n:s;e(h)?s=h:n=h+i}}function Zn(e,n,s,i){if(!e)return i(n,s,"ltr",0);for(var a=!1,h=0;h<e.length;++h){var v=e[h];(v.from<s&&v.to>n||n==s&&v.to==n)&&(i(Math.max(v.from,n),Math.min(v.to,s),v.level==1?"rtl":"ltr",h),a=!0)}a||i(n,s,"ltr")}var Lr=null;function Ar(e,n,s){var i;Lr=null;for(var a=0;a<e.length;++a){var h=e[a];if(h.from<n&&h.to>n)return a;h.to==n&&(h.from!=h.to&&s=="before"?i=a:Lr=a),h.from==n&&(h.from!=h.to&&s!="before"?i=a:Lr=a)}return i??Lr}var yi=(function(){var e="bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN",n="nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111";function s(j){return j<=247?e.charAt(j):1424<=j&&j<=1524?"R":1536<=j&&j<=1785?n.charAt(j-1536):1774<=j&&j<=2220?"r":8192<=j&&j<=8203?"w":j==8204?"b":"L"}var i=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,a=/[stwN]/,h=/[LRr]/,v=/[Lb1n]/,b=/[1n]/;function _(j,W,G){this.level=j,this.from=W,this.to=G}return function(j,W){var G=W=="ltr"?"L":"R";if(j.length==0||W=="ltr"&&!i.test(j))return!1;for(var ae=j.length,ne=[],ve=0;ve<ae;++ve)ne.push(s(j.charCodeAt(ve)));for(var Ce=0,Le=G;Ce<ae;++Ce){var je=ne[Ce];je=="m"?ne[Ce]=Le:Le=je}for(var He=0,Me=G;He<ae;++He){var Ye=ne[He];Ye=="1"&&Me=="r"?ne[He]="n":h.test(Ye)&&(Me=Ye,Ye=="r"&&(ne[He]="R"))}for(var pt=1,Je=ne[0];pt<ae-1;++pt){var _t=ne[pt];_t=="+"&&Je=="1"&&ne[pt+1]=="1"?ne[pt]="1":_t==","&&Je==ne[pt+1]&&(Je=="1"||Je=="n")&&(ne[pt]=Je),Je=_t}for(var Et=0;Et<ae;++Et){var qn=ne[Et];if(qn==",")ne[Et]="N";else if(qn=="%"){var an=void 0;for(an=Et+1;an<ae&&ne[an]=="%";++an);for(var vr=Et&&ne[Et-1]=="!"||an<ae&&ne[an]=="1"?"1":"N",ur=Et;ur<an;++ur)ne[ur]=vr;Et=an-1}}for(var wn=0,xr=G;wn<ae;++wn){var jn=ne[wn];xr=="L"&&jn=="1"?ne[wn]="L":h.test(jn)&&(xr=jn)}for(var kn=0;kn<ae;++kn)if(a.test(ne[kn])){var Dt=void 0;for(Dt=kn+1;Dt<ae&&a.test(ne[Dt]);++Dt);for(var ft=(kn?ne[kn-1]:G)=="L",Mt=(Dt<ae?ne[Dt]:G)=="L",on=ft==Mt?ft?"L":"R":G,dn=kn;dn<Dt;++dn)ne[dn]=on;kn=Dt-1}for(var $t=[],br,Pt=0;Pt<ae;)if(v.test(ne[Pt])){var ha=Pt;for(++Pt;Pt<ae&&v.test(ne[Pt]);++Pt);$t.push(new _(0,ha,Pt))}else{var wr=Pt,Di=$t.length,es=W=="rtl"?1:0;for(++Pt;Pt<ae&&ne[Pt]!="L";++Pt);for(var An=wr;An<Pt;)if(b.test(ne[An])){wr<An&&($t.splice(Di,0,new _(1,wr,An)),Di+=es);var $n=An;for(++An;An<Pt&&b.test(ne[An]);++An);$t.splice(Di,0,new _(2,$n,An)),Di+=es,wr=An}else++An;wr<Pt&&$t.splice(Di,0,new _(1,wr,Pt))}return W=="ltr"&&($t[0].level==1&&(br=j.match(/^\s+/))&&($t[0].from=br[0].length,$t.unshift(new _(0,0,br[0].length))),Xe($t).level==1&&(br=j.match(/\s+$/))&&(Xe($t).to-=br[0].length,$t.push(new _(0,ae-br[0].length,ae)))),W=="rtl"?$t.reverse():$t}})();function kt(e,n){var s=e.order;return s==null&&(s=e.order=yi(e.text,n)),s}var Rr=[],st=function(e,n,s){if(e.addEventListener)e.addEventListener(n,s,!1);else if(e.attachEvent)e.attachEvent("on"+n,s);else{var i=e._handlers||(e._handlers={});i[n]=(i[n]||Rr).concat(s)}};function dr(e,n){return e._handlers&&e._handlers[n]||Rr}function nn(e,n,s){if(e.removeEventListener)e.removeEventListener(n,s,!1);else if(e.detachEvent)e.detachEvent("on"+n,s);else{var i=e._handlers,a=i&&i[n];if(a){var h=Ge(a,s);h>-1&&(i[n]=a.slice(0,h).concat(a.slice(h+1)))}}}function zt(e,n){var s=dr(e,n);if(s.length)for(var i=Array.prototype.slice.call(arguments,2),a=0;a<s.length;++a)s[a].apply(null,i)}function Vt(e,n,s){return typeof n=="string"&&(n={type:n,preventDefault:function(){this.defaultPrevented=!0}}),zt(e,s||n.type,e,n),un(n)||n.codemirrorIgnore}function er(e){var n=e._handlers&&e._handlers.cursorActivity;if(n)for(var s=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),i=0;i<n.length;++i)Ge(s,n[i])==-1&&s.push(n[i])}function On(e,n){return dr(e,n).length>0}function vn(e){e.prototype.on=function(n,s){st(this,n,s)},e.prototype.off=function(n,s){nn(this,n,s)}}function Qt(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function pr(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function un(e){return e.defaultPrevented!=null?e.defaultPrevented:e.returnValue==!1}function hr(e){Qt(e),pr(e)}function vi(e){return e.target||e.srcElement}function Yn(e){var n=e.which;return n==null&&(e.button&1?n=1:e.button&2?n=3:e.button&4&&(n=2)),q&&e.ctrlKey&&n==1&&(n=3),n}var wa=(function(){if(w&&S<9)return!1;var e=L("div");return"draggable"in e||"dragDrop"in e})(),Ir;function $r(e){if(Ir==null){var n=L("span","​");be(e,L("span",[n,document.createTextNode("x")])),e.firstChild.offsetHeight!=0&&(Ir=n.offsetWidth<=1&&n.offsetHeight>2&&!(w&&S<8))}var s=Ir?L("span","​"):L("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return s.setAttribute("cm-text",""),s}var Or;function Sn(e){if(Or!=null)return Or;var n=be(e,document.createTextNode("AخA")),s=X(n,0,1).getBoundingClientRect(),i=X(n,1,2).getBoundingClientRect();return re(e),!s||s.left==s.right?!1:Or=i.right-s.right<3}var Dn=`

b`.split(/\n/).length!=3?function(e){for(var n=0,s=[],i=e.length;n<=i;){var a=e.indexOf(`
`,n);a==-1&&(a=e.length);var h=e.slice(n,e.charAt(a-1)=="\r"?a-1:a),v=h.indexOf("\r");v!=-1?(s.push(h.slice(0,v)),n+=v+1):(s.push(h),n=a+1)}return s}:function(e){return e.split(/\r\n?|\n/)},Kr=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch{return!1}}:function(e){var n;try{n=e.ownerDocument.selection.createRange()}catch{}return!n||n.parentElement()!=e?!1:n.compareEndPoints("StartToEnd",n)!=0},Os=(function(){var e=L("div");return"oncopy"in e?!0:(e.setAttribute("oncopy","return;"),typeof e.oncopy=="function")})(),Mn=null;function ka(e){if(Mn!=null)return Mn;var n=be(e,L("span","x")),s=n.getBoundingClientRect(),i=X(n,0,1).getBoundingClientRect();return Mn=Math.abs(s.left-i.left)>1}var ni={},Dr={};function sr(e,n){arguments.length>2&&(n.dependencies=Array.prototype.slice.call(arguments,2)),ni[e]=n}function xi(e,n){Dr[e]=n}function zi(e){if(typeof e=="string"&&Dr.hasOwnProperty(e))e=Dr[e];else if(e&&typeof e.name=="string"&&Dr.hasOwnProperty(e.name)){var n=Dr[e.name];typeof n=="string"&&(n={name:n}),e=ge(n,e),e.name=n.name}else{if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return zi("application/xml");if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return zi("application/json")}return typeof e=="string"?{name:e}:e||{name:"null"}}function Sr(e,n){n=zi(n);var s=ni[n.name];if(!s)return Sr(e,"text/plain");var i=s(e,n);if(bi.hasOwnProperty(n.name)){var a=bi[n.name];for(var h in a)a.hasOwnProperty(h)&&(i.hasOwnProperty(h)&&(i["_"+h]=i[h]),i[h]=a[h])}if(i.name=n.name,n.helperType&&(i.helperType=n.helperType),n.modeProps)for(var v in n.modeProps)i[v]=n.modeProps[v];return i}var bi={};function as(e,n){var s=bi.hasOwnProperty(e)?bi[e]:bi[e]={};qe(n,s)}function mt(e,n){if(n===!0)return n;if(e.copyState)return e.copyState(n);var s={};for(var i in n){var a=n[i];a instanceof Array&&(a=a.concat([])),s[i]=a}return s}function ri(e,n){for(var s;e.innerMode&&(s=e.innerMode(n),!(!s||s.mode==e));)n=s.state,e=s.mode;return s||{mode:e,state:n}}function Mr(e,n,s){return e.startState?e.startState(n,s):!0}var Zt=function(e,n,s){this.pos=this.start=0,this.string=e,this.tabSize=n||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=s};Zt.prototype.eol=function(){return this.pos>=this.string.length},Zt.prototype.sol=function(){return this.pos==this.lineStart},Zt.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},Zt.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},Zt.prototype.eat=function(e){var n=this.string.charAt(this.pos),s;if(typeof e=="string"?s=n==e:s=n&&(e.test?e.test(n):e(n)),s)return++this.pos,n},Zt.prototype.eatWhile=function(e){for(var n=this.pos;this.eat(e););return this.pos>n},Zt.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},Zt.prototype.skipToEnd=function(){this.pos=this.string.length},Zt.prototype.skipTo=function(e){var n=this.string.indexOf(e,this.pos);if(n>-1)return this.pos=n,!0},Zt.prototype.backUp=function(e){this.pos-=e},Zt.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=Ie(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Zt.prototype.indentation=function(){return Ie(this.string,null,this.tabSize)-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Zt.prototype.match=function(e,n,s){if(typeof e=="string"){var i=function(v){return s?v.toLowerCase():v},a=this.string.substr(this.pos,e.length);if(i(a)==i(e))return n!==!1&&(this.pos+=e.length),!0}else{var h=this.string.slice(this.pos).match(e);return h&&h.index>0?null:(h&&n!==!1&&(this.pos+=h[0].length),h)}},Zt.prototype.current=function(){return this.string.slice(this.start,this.pos)},Zt.prototype.hideFirstChars=function(e,n){this.lineStart+=e;try{return n()}finally{this.lineStart-=e}},Zt.prototype.lookAhead=function(e){var n=this.lineOracle;return n&&n.lookAhead(e)},Zt.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};function Ve(e,n){if(n-=e.first,n<0||n>=e.size)throw new Error("There is no line "+(n+e.first)+" in the document.");for(var s=e;!s.lines;)for(var i=0;;++i){var a=s.children[i],h=a.chunkSize();if(n<h){s=a;break}n-=h}return s.lines[n]}function _r(e,n,s){var i=[],a=n.line;return e.iter(n.line,s.line+1,function(h){var v=h.text;a==s.line&&(v=v.slice(0,s.ch)),a==n.line&&(v=v.slice(n.ch)),i.push(v),++a}),i}function Fi(e,n,s){var i=[];return e.iter(n,s,function(a){i.push(a.text)}),i}function zn(e,n){var s=n-e.height;if(s)for(var i=e;i;i=i.parent)i.height+=s}function E(e){if(e.parent==null)return null;for(var n=e.parent,s=Ge(n.lines,e),i=n.parent;i;n=i,i=i.parent)for(var a=0;i.children[a]!=n;++a)s+=i.children[a].chunkSize();return s+n.first}function K(e,n){var s=e.first;e:do{for(var i=0;i<e.children.length;++i){var a=e.children[i],h=a.height;if(n<h){e=a;continue e}n-=h,s+=a.chunkSize()}return s}while(!e.lines);for(var v=0;v<e.lines.length;++v){var b=e.lines[v],_=b.height;if(n<_)break;n-=_}return s+v}function xe(e,n){return n>=e.first&&n<e.first+e.size}function Ne(e,n){return String(e.lineNumberFormatter(n+e.firstLineNumber))}function pe(e,n,s){if(s===void 0&&(s=null),!(this instanceof pe))return new pe(e,n,s);this.line=e,this.ch=n,this.sticky=s}function Ue(e,n){return e.line-n.line||e.ch-n.ch}function Nt(e,n){return e.sticky==n.sticky&&Ue(e,n)==0}function qt(e){return pe(e.line,e.ch)}function hn(e,n){return Ue(e,n)<0?n:e}function zr(e,n){return Ue(e,n)<0?e:n}function Sa(e,n){return Math.max(e.first,Math.min(n,e.first+e.size-1))}function gt(e,n){if(n.line<e.first)return pe(e.first,0);var s=e.first+e.size-1;return n.line>s?pe(s,Ve(e,s).text.length):go(n,Ve(e,n.line).text.length)}function go(e,n){var s=e.ch;return s==null||s>n?pe(e.line,n):s<0?pe(e.line,0):e}function _a(e,n){for(var s=[],i=0;i<n.length;i++)s[i]=gt(e,n[i]);return s}var wi=function(e,n){this.state=e,this.lookAhead=n},tr=function(e,n,s,i){this.state=n,this.doc=e,this.line=s,this.maxLookAhead=i||0,this.baseTokens=null,this.baseTokenPos=1};tr.prototype.lookAhead=function(e){var n=this.doc.getLine(this.line+e);return n!=null&&e>this.maxLookAhead&&(this.maxLookAhead=e),n},tr.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var n=this.baseTokens[this.baseTokenPos+1];return{type:n&&n.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},tr.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},tr.fromSaved=function(e,n,s){return n instanceof wi?new tr(e,mt(e.mode,n.state),s,n.lookAhead):new tr(e,mt(e.mode,n),s)},tr.prototype.save=function(e){var n=e!==!1?mt(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new wi(n,this.maxLookAhead):n};function cl(e,n,s,i){var a=[e.state.modeGen],h={};us(e,n.text,e.doc.mode,s,function(j,W){return a.push(j,W)},h,i);for(var v=s.state,b=function(j){s.baseTokens=a;var W=e.state.overlays[j],G=1,ae=0;s.state=!0,us(e,n.text,W.mode,s,function(ne,ve){for(var Ce=G;ae<ne;){var Le=a[G];Le>ne&&a.splice(G,1,ne,a[G+1],Le),G+=2,ae=Math.min(ne,Le)}if(ve)if(W.opaque)a.splice(Ce,G-Ce,ne,"overlay "+ve),G=Ce+2;else for(;Ce<G;Ce+=2){var je=a[Ce+1];a[Ce+1]=(je?je+" ":"")+"overlay "+ve}},h),s.state=v,s.baseTokens=null,s.baseTokenPos=1},_=0;_<e.state.overlays.length;++_)b(_);return{styles:a,classes:h.bgClass||h.textClass?h:null}}function Ca(e,n,s){if(!n.styles||n.styles[0]!=e.state.modeGen){var i=At(e,E(n)),a=n.text.length>e.options.maxHighlightLength&&mt(e.doc.mode,i.state),h=cl(e,n,i);a&&(i.state=a),n.stateAfter=i.save(!a),n.styles=h.styles,h.classes?n.styleClasses=h.classes:n.styleClasses&&(n.styleClasses=null),s===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return n.styles}function At(e,n,s){var i=e.doc,a=e.display;if(!i.mode.startState)return new tr(i,!0,n);var h=Na(e,n,s),v=h>i.first&&Ve(i,h-1).stateAfter,b=v?tr.fromSaved(i,v,h):new tr(i,Mr(i.mode),h);return i.iter(h,n,function(_){Ds(e,_.text,b);var j=b.line;_.stateAfter=j==n-1||j%5==0||j>=a.viewFrom&&j<a.viewTo?b.save():null,b.nextLine()}),s&&(i.modeFrontier=b.line),b}function Ds(e,n,s,i){var a=e.doc.mode,h=new Zt(n,e.options.tabSize,s);for(h.start=h.pos=i||0,n==""&&ja(a,s.state);!h.eol();)Ms(a,h,s.state),h.start=h.pos}function ja(e,n){if(e.blankLine)return e.blankLine(n);if(e.innerMode){var s=ri(e,n);if(s.mode.blankLine)return s.mode.blankLine(s.state)}}function Ms(e,n,s,i){for(var a=0;a<10;a++){i&&(i[0]=ri(e,s).mode);var h=e.token(n,s);if(n.pos>n.start)return h}throw new Error("Mode "+e.name+" failed to advance stream.")}var Ta=function(e,n,s){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=n||null,this.state=s};function os(e,n,s,i){var a=e.doc,h=a.mode,v;n=gt(a,n);var b=Ve(a,n.line),_=At(e,n.line,s),j=new Zt(b.text,e.options.tabSize,_),W;for(i&&(W=[]);(i||j.pos<n.ch)&&!j.eol();)j.start=j.pos,v=Ms(h,j,_.state),i&&W.push(new Ta(j,v,mt(a.mode,_.state)));return i?W:new Ta(j,v,_.state)}function ls(e,n){if(e)for(;;){var s=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!s)break;e=e.slice(0,s.index)+e.slice(s.index+s[0].length);var i=s[1]?"bgClass":"textClass";n[i]==null?n[i]=s[2]:new RegExp("(?:^|\\s)"+s[2]+"(?:$|\\s)").test(n[i])||(n[i]+=" "+s[2])}return e}function us(e,n,s,i,a,h,v){var b=s.flattenSpans;b==null&&(b=e.options.flattenSpans);var _=0,j=null,W=new Zt(n,e.options.tabSize,i),G,ae=e.options.addModeClass&&[null];for(n==""&&ls(ja(s,i.state),h);!W.eol();){if(W.pos>e.options.maxHighlightLength?(b=!1,v&&Ds(e,n,i,W.pos),W.pos=n.length,G=null):G=ls(Ms(s,W,i.state,ae),h),ae){var ne=ae[0].name;ne&&(G="m-"+(G?ne+" "+G:ne))}if(!b||j!=G){for(;_<W.start;)_=Math.min(W.start,_+5e3),a(_,j);j=G}W.start=W.pos}for(;_<W.pos;){var ve=Math.min(W.pos,_+5e3);a(ve,j),_=ve}}function Na(e,n,s){for(var i,a,h=e.doc,v=s?-1:n-(e.doc.mode.innerMode?1e3:100),b=n;b>v;--b){if(b<=h.first)return h.first;var _=Ve(h,b-1),j=_.stateAfter;if(j&&(!s||b+(j instanceof wi?j.lookAhead:0)<=h.modeFrontier))return b;var W=Ie(_.text,null,e.options.tabSize);(a==null||i>W)&&(a=b-1,i=W)}return a}function ki(e,n){if(e.modeFrontier=Math.min(e.modeFrontier,n),!(e.highlightFrontier<n-10)){for(var s=e.first,i=n-1;i>s;i--){var a=Ve(e,i).stateAfter;if(a&&(!(a instanceof wi)||i+a.lookAhead<n)){s=i+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,s)}}var ii=!1,En=!1;function Si(){ii=!0}function cs(){En=!0}function Vn(e,n,s){this.marker=e,this.from=n,this.to=s}function si(e,n){if(e)for(var s=0;s<e.length;++s){var i=e[s];if(i.marker==n)return i}}function Fr(e,n){for(var s,i=0;i<e.length;++i)e[i]!=n&&(s||(s=[])).push(e[i]);return s}function zs(e,n,s){var i=s&&window.WeakSet&&(s.markedSpans||(s.markedSpans=new WeakSet));i&&e.markedSpans&&i.has(e.markedSpans)?e.markedSpans.push(n):(e.markedSpans=e.markedSpans?e.markedSpans.concat([n]):[n],i&&i.add(e.markedSpans)),n.marker.attachLine(e)}function eu(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],v=h.marker,b=h.from==null||(v.inclusiveLeft?h.from<=n:h.from<n);if(b||h.from==n&&v.type=="bookmark"&&(!s||!h.marker.insertLeft)){var _=h.to==null||(v.inclusiveRight?h.to>=n:h.to>n);(i||(i=[])).push(new Vn(v,h.from,_?null:h.to))}}return i}function Fs(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],v=h.marker,b=h.to==null||(v.inclusiveRight?h.to>=n:h.to>n);if(b||h.from==n&&v.type=="bookmark"&&(!s||h.marker.insertLeft)){var _=h.from==null||(v.inclusiveLeft?h.from<=n:h.from<n);(i||(i=[])).push(new Vn(v,_?null:h.from-n,h.to==null?null:h.to-n))}}return i}function ds(e,n){if(n.full)return null;var s=xe(e,n.from.line)&&Ve(e,n.from.line).markedSpans,i=xe(e,n.to.line)&&Ve(e,n.to.line).markedSpans;if(!s&&!i)return null;var a=n.from.ch,h=n.to.ch,v=Ue(n.from,n.to)==0,b=eu(s,a,v),_=Fs(i,h,v),j=n.text.length==1,W=Xe(n.text).length+(j?a:0);if(b)for(var G=0;G<b.length;++G){var ae=b[G];if(ae.to==null){var ne=si(_,ae.marker);ne?j&&(ae.to=ne.to==null?null:ne.to+W):ae.to=a}}if(_)for(var ve=0;ve<_.length;++ve){var Ce=_[ve];if(Ce.to!=null&&(Ce.to+=W),Ce.from==null){var Le=si(b,Ce.marker);Le||(Ce.from=W,j&&(b||(b=[])).push(Ce))}else Ce.from+=W,j&&(b||(b=[])).push(Ce)}b&&(b=Ea(b)),_&&_!=b&&(_=Ea(_));var je=[b];if(!j){var He=n.text.length-2,Me;if(He>0&&b)for(var Ye=0;Ye<b.length;++Ye)b[Ye].to==null&&(Me||(Me=[])).push(new Vn(b[Ye].marker,null,null));for(var pt=0;pt<He;++pt)je.push(Me);je.push(_)}return je}function Ea(e){for(var n=0;n<e.length;++n){var s=e[n];s.from!=null&&s.from==s.to&&s.marker.clearWhenEmpty!==!1&&e.splice(n--,1)}return e.length?e:null}function Ws(e,n,s){var i=null;if(e.iter(n.line,s.line+1,function(ne){if(ne.markedSpans)for(var ve=0;ve<ne.markedSpans.length;++ve){var Ce=ne.markedSpans[ve].marker;Ce.readOnly&&(!i||Ge(i,Ce)==-1)&&(i||(i=[])).push(Ce)}}),!i)return null;for(var a=[{from:n,to:s}],h=0;h<i.length;++h)for(var v=i[h],b=v.find(0),_=0;_<a.length;++_){var j=a[_];if(!(Ue(j.to,b.from)<0||Ue(j.from,b.to)>0)){var W=[_,1],G=Ue(j.from,b.from),ae=Ue(j.to,b.to);(G<0||!v.inclusiveLeft&&!G)&&W.push({from:j.from,to:b.from}),(ae>0||!v.inclusiveRight&&!ae)&&W.push({from:b.to,to:j.to}),a.splice.apply(a,W),_+=W.length-3}}return a}function ps(e){var n=e.markedSpans;if(n){for(var s=0;s<n.length;++s)n[s].marker.detachLine(e);e.markedSpans=null}}function Wi(e,n){if(n){for(var s=0;s<n.length;++s)n[s].marker.attachLine(e);e.markedSpans=n}}function ai(e){return e.inclusiveLeft?-1:0}function _i(e){return e.inclusiveRight?1:0}function yo(e,n){var s=e.lines.length-n.lines.length;if(s!=0)return s;var i=e.find(),a=n.find(),h=Ue(i.from,a.from)||ai(e)-ai(n);if(h)return-h;var v=Ue(i.to,a.to)||_i(e)-_i(n);return v||n.id-e.id}function dl(e,n){var s=En&&e.markedSpans,i;if(s)for(var a=void 0,h=0;h<s.length;++h)a=s[h],a.marker.collapsed&&(n?a.from:a.to)==null&&(!i||yo(i,a.marker)<0)&&(i=a.marker);return i}function Hs(e){return dl(e,!0)}function Hi(e){return dl(e,!1)}function Bs(e,n){var s=En&&e.markedSpans,i;if(s)for(var a=0;a<s.length;++a){var h=s[a];h.marker.collapsed&&(h.from==null||h.from<n)&&(h.to==null||h.to>n)&&(!i||yo(i,h.marker)<0)&&(i=h.marker)}return i}function Us(e,n,s,i,a){var h=Ve(e,n),v=En&&h.markedSpans;if(v)for(var b=0;b<v.length;++b){var _=v[b];if(_.marker.collapsed){var j=_.marker.find(0),W=Ue(j.from,s)||ai(_.marker)-ai(a),G=Ue(j.to,i)||_i(_.marker)-_i(a);if(!(W>=0&&G<=0||W<=0&&G>=0)&&(W<=0&&(_.marker.inclusiveRight&&a.inclusiveLeft?Ue(j.to,s)>=0:Ue(j.to,s)>0)||W>=0&&(_.marker.inclusiveRight&&a.inclusiveLeft?Ue(j.from,i)<=0:Ue(j.from,i)<0)))return!0}}}function xn(e){for(var n;n=Hs(e);)e=n.find(-1,!0).line;return e}function vo(e){for(var n;n=Hi(e);)e=n.find(1,!0).line;return e}function We(e){for(var n,s;n=Hi(e);)e=n.find(1,!0).line,(s||(s=[])).push(e);return s}function I(e,n){var s=Ve(e,n),i=xn(s);return s==i?n:E(i)}function ie(e,n){if(n>e.lastLine())return n;var s=Ve(e,n),i;if(!he(e,s))return n;for(;i=Hi(s);)s=i.find(1,!0).line;return E(s)+1}function he(e,n){var s=En&&n.markedSpans;if(s){for(var i=void 0,a=0;a<s.length;++a)if(i=s[a],!!i.marker.collapsed){if(i.from==null)return!0;if(!i.marker.widgetNode&&i.from==0&&i.marker.inclusiveLeft&&_e(e,n,i))return!0}}}function _e(e,n,s){if(s.to==null){var i=s.marker.find(1,!0);return _e(e,i.line,si(i.line.markedSpans,s.marker))}if(s.marker.inclusiveRight&&s.to==n.text.length)return!0;for(var a=void 0,h=0;h<n.markedSpans.length;++h)if(a=n.markedSpans[h],a.marker.collapsed&&!a.marker.widgetNode&&a.from==s.to&&(a.to==null||a.to!=s.from)&&(a.marker.inclusiveLeft||s.marker.inclusiveRight)&&_e(e,n,a))return!0}function ze(e){e=xn(e);for(var n=0,s=e.parent,i=0;i<s.lines.length;++i){var a=s.lines[i];if(a==e)break;n+=a.height}for(var h=s.parent;h;s=h,h=s.parent)for(var v=0;v<h.children.length;++v){var b=h.children[v];if(b==s)break;n+=b.height}return n}function it(e){if(e.height==0)return 0;for(var n=e.text.length,s,i=e;s=Hs(i);){var a=s.find(0,!0);i=a.from.line,n+=a.from.ch-a.to.ch}for(i=e;s=Hi(i);){var h=s.find(0,!0);n-=i.text.length-h.from.ch,i=h.to.line,n+=i.text.length-h.to.ch}return n}function ut(e){var n=e.display,s=e.doc;n.maxLine=Ve(s,s.first),n.maxLineLength=it(n.maxLine),n.maxLineChanged=!0,s.iter(function(i){var a=it(i);a>n.maxLineLength&&(n.maxLineLength=a,n.maxLine=i)})}var Tt=function(e,n,s){this.text=e,Wi(this,n),this.height=s?s(this):1};Tt.prototype.lineNo=function(){return E(this)},vn(Tt);function oi(e,n,s,i){e.text=n,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),e.order!=null&&(e.order=null),ps(e),Wi(e,s);var a=i?i(e):1;a!=e.height&&zn(e,a)}function Cr(e){e.parent=null,ps(e)}var jr={},Wr={};function Jt(e,n){if(!e||/^\s*$/.test(e))return null;var s=n.addModeClass?Wr:jr;return s[e]||(s[e]=e.replace(/\S+/g,"cm-$&"))}function Bi(e,n){var s=ee("span",null,null,T?"padding-right: .1px":null),i={pre:ee("pre",[s],"CodeMirror-line"),content:s,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};n.measure={};for(var a=0;a<=(n.rest?n.rest.length:0);a++){var h=a?n.rest[a-1]:n.line,v=void 0;i.pos=0,i.addToken=np,Sn(e.display.measure)&&(v=kt(h,e.doc.direction))&&(i.addToken=tu(i.addToken,v)),i.map=[];var b=n!=e.display.externalMeasured&&E(h);ip(h,i,Ca(e,h,b)),h.styleClasses&&(h.styleClasses.bgClass&&(i.bgClass=D(h.styleClasses.bgClass,i.bgClass||"")),h.styleClasses.textClass&&(i.textClass=D(h.styleClasses.textClass,i.textClass||""))),i.map.length==0&&i.map.push(0,0,i.content.appendChild($r(e.display.measure))),a==0?(n.measure.map=i.map,n.measure.cache={}):((n.measure.maps||(n.measure.maps=[])).push(i.map),(n.measure.caches||(n.measure.caches=[])).push({}))}if(T){var _=i.content.lastChild;(/\bcm-tab\b/.test(_.className)||_.querySelector&&_.querySelector(".cm-tab"))&&(i.content.className="cm-tab-wrap-hack")}return zt(e,"renderLine",e,n.line,i.pre),i.pre.className&&(i.textClass=D(i.pre.className,i.textClass||"")),i}function tp(e){var n=L("span","•","cm-invalidchar");return n.title="\\u"+e.charCodeAt(0).toString(16),n.setAttribute("aria-label",n.title),n}function np(e,n,s,i,a,h,v){if(n){var b=e.splitSpaces?rp(n,e.trailingSpace):n,_=e.cm.state.specialChars,j=!1,W;if(!_.test(n))e.col+=n.length,W=document.createTextNode(b),e.map.push(e.pos,e.pos+n.length,W),w&&S<9&&(j=!0),e.pos+=n.length;else{W=document.createDocumentFragment();for(var G=0;;){_.lastIndex=G;var ae=_.exec(n),ne=ae?ae.index-G:n.length-G;if(ne){var ve=document.createTextNode(b.slice(G,G+ne));w&&S<9?W.appendChild(L("span",[ve])):W.appendChild(ve),e.map.push(e.pos,e.pos+ne,ve),e.col+=ne,e.pos+=ne}if(!ae)break;G+=ne+1;var Ce=void 0;if(ae[0]=="	"){var Le=e.cm.options.tabSize,je=Le-e.col%Le;Ce=W.appendChild(L("span",ct(je),"cm-tab")),Ce.setAttribute("role","presentation"),Ce.setAttribute("cm-text","	"),e.col+=je}else ae[0]=="\r"||ae[0]==`
`?(Ce=W.appendChild(L("span",ae[0]=="\r"?"␍":"␤","cm-invalidchar")),Ce.setAttribute("cm-text",ae[0]),e.col+=1):(Ce=e.cm.options.specialCharPlaceholder(ae[0]),Ce.setAttribute("cm-text",ae[0]),w&&S<9?W.appendChild(L("span",[Ce])):W.appendChild(Ce),e.col+=1);e.map.push(e.pos,e.pos+1,Ce),e.pos++}}if(e.trailingSpace=b.charCodeAt(n.length-1)==32,s||i||a||j||h||v){var He=s||"";i&&(He+=i),a&&(He+=a);var Me=L("span",[W],He,h);if(v)for(var Ye in v)v.hasOwnProperty(Ye)&&Ye!="style"&&Ye!="class"&&Me.setAttribute(Ye,v[Ye]);return e.content.appendChild(Me)}e.content.appendChild(W)}}function rp(e,n){if(e.length>1&&!/  /.test(e))return e;for(var s=n,i="",a=0;a<e.length;a++){var h=e.charAt(a);h==" "&&s&&(a==e.length-1||e.charCodeAt(a+1)==32)&&(h=" "),i+=h,s=h==" "}return i}function tu(e,n){return function(s,i,a,h,v,b,_){a=a?a+" cm-force-border":"cm-force-border";for(var j=s.pos,W=j+i.length;;){for(var G=void 0,ae=0;ae<n.length&&(G=n[ae],!(G.to>j&&G.from<=j));ae++);if(G.to>=W)return e(s,i,a,h,v,b,_);e(s,i.slice(0,G.to-j),a,h,null,b,_),h=null,i=i.slice(G.to-j),j=G.to}}}function kc(e,n,s,i){var a=!i&&s.widgetNode;a&&e.map.push(e.pos,e.pos+n,a),!i&&e.cm.display.input.needsContentAttribute&&(a||(a=e.content.appendChild(document.createElement("span"))),a.setAttribute("cm-marker",s.id)),a&&(e.cm.display.input.setUneditable(a),e.content.appendChild(a)),e.pos+=n,e.trailingSpace=!1}function ip(e,n,s){var i=e.markedSpans,a=e.text,h=0;if(!i){for(var v=1;v<s.length;v+=2)n.addToken(n,a.slice(h,h=s[v]),Jt(s[v+1],n.cm.options));return}for(var b=a.length,_=0,j=1,W="",G,ae,ne=0,ve,Ce,Le,je,He;;){if(ne==_){ve=Ce=Le=ae="",He=null,je=null,ne=1/0;for(var Me=[],Ye=void 0,pt=0;pt<i.length;++pt){var Je=i[pt],_t=Je.marker;if(_t.type=="bookmark"&&Je.from==_&&_t.widgetNode)Me.push(_t);else if(Je.from<=_&&(Je.to==null||Je.to>_||_t.collapsed&&Je.to==_&&Je.from==_)){if(Je.to!=null&&Je.to!=_&&ne>Je.to&&(ne=Je.to,Ce=""),_t.className&&(ve+=" "+_t.className),_t.css&&(ae=(ae?ae+";":"")+_t.css),_t.startStyle&&Je.from==_&&(Le+=" "+_t.startStyle),_t.endStyle&&Je.to==ne&&(Ye||(Ye=[])).push(_t.endStyle,Je.to),_t.title&&((He||(He={})).title=_t.title),_t.attributes)for(var Et in _t.attributes)(He||(He={}))[Et]=_t.attributes[Et];_t.collapsed&&(!je||yo(je.marker,_t)<0)&&(je=Je)}else Je.from>_&&ne>Je.from&&(ne=Je.from)}if(Ye)for(var qn=0;qn<Ye.length;qn+=2)Ye[qn+1]==ne&&(Ce+=" "+Ye[qn]);if(!je||je.from==_)for(var an=0;an<Me.length;++an)kc(n,0,Me[an]);if(je&&(je.from||0)==_){if(kc(n,(je.to==null?b+1:je.to)-_,je.marker,je.from==null),je.to==null)return;je.to==_&&(je=!1)}}if(_>=b)break;for(var vr=Math.min(b,ne);;){if(W){var ur=_+W.length;if(!je){var wn=ur>vr?W.slice(0,vr-_):W;n.addToken(n,wn,G?G+ve:ve,Le,_+wn.length==ne?Ce:"",ae,He)}if(ur>=vr){W=W.slice(vr-_),_=vr;break}_=ur,Le=""}W=a.slice(h,h=s[j++]),G=Jt(s[j++],n.cm.options)}}}function Sc(e,n,s){this.line=n,this.rest=We(n),this.size=this.rest?E(Xe(this.rest))-s+1:1,this.node=this.text=null,this.hidden=he(e,n)}function pl(e,n,s){for(var i=[],a,h=n;h<s;h=a){var v=new Sc(e.doc,Ve(e.doc,h),h);a=h+v.size,i.push(v)}return i}var Pa=null;function _c(e){Pa?Pa.ops.push(e):e.ownsGroup=Pa={ops:[e],delayedCallbacks:[]}}function sp(e){var n=e.delayedCallbacks,s=0;do{for(;s<n.length;s++)n[s].call(null);for(var i=0;i<e.ops.length;i++){var a=e.ops[i];if(a.cursorActivityHandlers)for(;a.cursorActivityCalled<a.cursorActivityHandlers.length;)a.cursorActivityHandlers[a.cursorActivityCalled++].call(null,a.cm)}}while(s<n.length)}function ap(e,n){var s=e.ownsGroup;if(s)try{sp(s)}finally{Pa=null,n(s)}}var xo=null;function Fn(e,n){var s=dr(e,n);if(s.length){var i=Array.prototype.slice.call(arguments,2),a;Pa?a=Pa.delayedCallbacks:xo?a=xo:(a=xo=[],setTimeout(nu,0));for(var h=function(b){a.push(function(){return s[b].apply(null,i)})},v=0;v<s.length;++v)h(v)}}function nu(){var e=xo;xo=null;for(var n=0;n<e.length;++n)e[n]()}function Cc(e,n,s,i){for(var a=0;a<n.changes.length;a++){var h=n.changes[a];h=="text"?lp(e,n):h=="gutter"?jc(e,n,s,i):h=="class"?iu(e,n):h=="widget"&&up(e,n,i)}n.changes=null}function bo(e){return e.node==e.text&&(e.node=L("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),w&&S<8&&(e.node.style.zIndex=2)),e.node}function op(e,n){var s=n.bgClass?n.bgClass+" "+(n.line.bgClass||""):n.line.bgClass;if(s&&(s+=" CodeMirror-linebackground"),n.background)s?n.background.className=s:(n.background.parentNode.removeChild(n.background),n.background=null);else if(s){var i=bo(n);n.background=i.insertBefore(L("div",null,s),i.firstChild),e.display.input.setUneditable(n.background)}}function ru(e,n){var s=e.display.externalMeasured;return s&&s.line==n.line?(e.display.externalMeasured=null,n.measure=s.measure,s.built):Bi(e,n)}function lp(e,n){var s=n.text.className,i=ru(e,n);n.text==n.node&&(n.node=i.pre),n.text.parentNode.replaceChild(i.pre,n.text),n.text=i.pre,i.bgClass!=n.bgClass||i.textClass!=n.textClass?(n.bgClass=i.bgClass,n.textClass=i.textClass,iu(e,n)):s&&(n.text.className=s)}function iu(e,n){op(e,n),n.line.wrapClass?bo(n).className=n.line.wrapClass:n.node!=n.text&&(n.node.className="");var s=n.textClass?n.textClass+" "+(n.line.textClass||""):n.line.textClass;n.text.className=s||""}function jc(e,n,s,i){if(n.gutter&&(n.node.removeChild(n.gutter),n.gutter=null),n.gutterBackground&&(n.node.removeChild(n.gutterBackground),n.gutterBackground=null),n.line.gutterClass){var a=bo(n);n.gutterBackground=L("div",null,"CodeMirror-gutter-background "+n.line.gutterClass,"left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px; width: "+i.gutterTotalWidth+"px"),e.display.input.setUneditable(n.gutterBackground),a.insertBefore(n.gutterBackground,n.text)}var h=n.line.gutterMarkers;if(e.options.lineNumbers||h){var v=bo(n),b=n.gutter=L("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px");if(b.setAttribute("aria-hidden","true"),e.display.input.setUneditable(b),v.insertBefore(b,n.text),n.line.gutterClass&&(b.className+=" "+n.line.gutterClass),e.options.lineNumbers&&(!h||!h["CodeMirror-linenumbers"])&&(n.lineNumber=b.appendChild(L("div",Ne(e.options,s),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+i.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),h)for(var _=0;_<e.display.gutterSpecs.length;++_){var j=e.display.gutterSpecs[_].className,W=h.hasOwnProperty(j)&&h[j];W&&b.appendChild(L("div",[W],"CodeMirror-gutter-elt","left: "+i.gutterLeft[j]+"px; width: "+i.gutterWidth[j]+"px"))}}}function up(e,n,s){n.alignable&&(n.alignable=null);for(var i=oe("CodeMirror-linewidget"),a=n.node.firstChild,h=void 0;a;a=h)h=a.nextSibling,i.test(a.className)&&n.node.removeChild(a);Tc(e,n,s)}function cp(e,n,s,i){var a=ru(e,n);return n.text=n.node=a.pre,a.bgClass&&(n.bgClass=a.bgClass),a.textClass&&(n.textClass=a.textClass),iu(e,n),jc(e,n,s,i),Tc(e,n,i),n.node}function Tc(e,n,s){if(Nc(e,n.line,n,s,!0),n.rest)for(var i=0;i<n.rest.length;i++)Nc(e,n.rest[i],n,s,!1)}function Nc(e,n,s,i,a){if(n.widgets)for(var h=bo(s),v=0,b=n.widgets;v<b.length;++v){var _=b[v],j=L("div",[_.node],"CodeMirror-linewidget"+(_.className?" "+_.className:""));_.handleMouseEvents||j.setAttribute("cm-ignore-events","true"),su(_,j,s,i),e.display.input.setUneditable(j),a&&_.above?h.insertBefore(j,s.gutter||s.text):h.appendChild(j),Fn(_,"redraw")}}function su(e,n,s,i){if(e.noHScroll){(s.alignable||(s.alignable=[])).push(n);var a=i.wrapperWidth;n.style.left=i.fixedPos+"px",e.coverGutter||(a-=i.gutterTotalWidth,n.style.paddingLeft=i.gutterTotalWidth+"px"),n.style.width=a+"px"}e.coverGutter&&(n.style.zIndex=5,n.style.position="relative",e.noHScroll||(n.style.marginLeft=-i.gutterTotalWidth+"px"))}function Ui(e){if(e.height!=null)return e.height;var n=e.doc.cm;if(!n)return 0;if(!A(document.body,e.node)){var s="position: relative;";e.coverGutter&&(s+="margin-left: -"+n.display.gutters.offsetWidth+"px;"),e.noHScroll&&(s+="width: "+n.display.wrapper.clientWidth+"px;"),be(n.display.measure,L("div",[e.node],null,s))}return e.height=e.node.parentNode.offsetHeight}function qi(e,n){for(var s=vi(n);s!=e.wrapper;s=s.parentNode)if(!s||s.nodeType==1&&s.getAttribute("cm-ignore-events")=="true"||s.parentNode==e.sizer&&s!=e.mover)return!0}function wo(e){return e.lineSpace.offsetTop}function hl(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function au(e){if(e.cachedPaddingH)return e.cachedPaddingH;var n=be(e.measure,L("pre","x","CodeMirror-line-like")),s=window.getComputedStyle?window.getComputedStyle(n):n.currentStyle,i={left:parseInt(s.paddingLeft),right:parseInt(s.paddingRight)};return!isNaN(i.left)&&!isNaN(i.right)&&(e.cachedPaddingH=i),i}function li(e){return Wt-e.display.nativeBarWidth}function hs(e){return e.display.scroller.clientWidth-li(e)-e.display.barWidth}function fs(e){return e.display.scroller.clientHeight-li(e)-e.display.barHeight}function dp(e,n,s){var i=e.options.lineWrapping,a=i&&hs(e);if(!n.measure.heights||i&&n.measure.width!=a){var h=n.measure.heights=[];if(i){n.measure.width=a;for(var v=n.text.firstChild.getClientRects(),b=0;b<v.length-1;b++){var _=v[b],j=v[b+1];Math.abs(_.bottom-j.bottom)>2&&h.push((_.bottom+j.top)/2-s.top)}}h.push(s.bottom-s.top)}}function Ec(e,n,s){if(e.line==n)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var i=0;i<e.rest.length;i++)if(e.rest[i]==n)return{map:e.measure.maps[i],cache:e.measure.caches[i]};for(var a=0;a<e.rest.length;a++)if(E(e.rest[a])>s)return{map:e.measure.maps[a],cache:e.measure.caches[a],before:!0}}}function pp(e,n){n=xn(n);var s=E(n),i=e.display.externalMeasured=new Sc(e.doc,n,s);i.lineN=s;var a=i.built=Bi(e,i);return i.text=a.pre,be(e.display.lineMeasure,a.pre),i}function ou(e,n,s,i){return Tr(e,Ci(e,n),s,i)}function fl(e,n){if(n>=e.display.viewFrom&&n<e.display.viewTo)return e.display.view[Ti(e,n)];var s=e.display.externalMeasured;if(s&&n>=s.lineN&&n<s.lineN+s.size)return s}function Ci(e,n){var s=E(n),i=fl(e,s);i&&!i.text?i=null:i&&i.changes&&(Cc(e,i,s,bl(e)),e.curOp.forceUpdate=!0),i||(i=pp(e,n));var a=Ec(i,n,s);return{line:n,view:i,rect:null,map:a.map,cache:a.cache,before:a.before,hasHeights:!1}}function Tr(e,n,s,i,a){n.before&&(s=-1);var h=s+(i||""),v;return n.cache.hasOwnProperty(h)?v=n.cache[h]:(n.rect||(n.rect=n.view.text.getBoundingClientRect()),n.hasHeights||(dp(e,n.view,n.rect),n.hasHeights=!0),v=Lc(e,n,s,i),v.bogus||(n.cache[h]=v)),{left:v.left,right:v.right,top:a?v.rtop:v.top,bottom:a?v.rbottom:v.bottom}}var Pc={left:0,right:0,top:0,bottom:0};function ko(e,n,s){for(var i,a,h,v,b,_,j=0;j<e.length;j+=3)if(b=e[j],_=e[j+1],n<b?(a=0,h=1,v="left"):n<_?(a=n-b,h=a+1):(j==e.length-3||n==_&&e[j+3]>n)&&(h=_-b,a=h-1,n>=_&&(v="right")),a!=null){if(i=e[j+2],b==_&&s==(i.insertLeft?"left":"right")&&(v=s),s=="left"&&a==0)for(;j&&e[j-2]==e[j-3]&&e[j-1].insertLeft;)i=e[(j-=3)+2],v="left";if(s=="right"&&a==_-b)for(;j<e.length-3&&e[j+3]==e[j+4]&&!e[j+5].insertLeft;)i=e[(j+=3)+2],v="right";break}return{node:i,start:a,end:h,collapse:v,coverStart:b,coverEnd:_}}function hp(e,n){var s=Pc;if(n=="left")for(var i=0;i<e.length&&(s=e[i]).left==s.right;i++);else for(var a=e.length-1;a>=0&&(s=e[a]).left==s.right;a--);return s}function Lc(e,n,s,i){var a=ko(n.map,s,i),h=a.node,v=a.start,b=a.end,_=a.collapse,j;if(h.nodeType==3){for(var W=0;W<4;W++){for(;v&&yt(n.line.text.charAt(a.coverStart+v));)--v;for(;a.coverStart+b<a.coverEnd&&yt(n.line.text.charAt(a.coverStart+b));)++b;if(w&&S<9&&v==0&&b==a.coverEnd-a.coverStart?j=h.parentNode.getBoundingClientRect():j=hp(X(h,v,b).getClientRects(),i),j.left||j.right||v==0)break;b=v,v=v-1,_="right"}w&&S<11&&(j=lu(e.display.measure,j))}else{v>0&&(_=i="right");var G;e.options.lineWrapping&&(G=h.getClientRects()).length>1?j=G[i=="right"?G.length-1:0]:j=h.getBoundingClientRect()}if(w&&S<9&&!v&&(!j||!j.left&&!j.right)){var ae=h.parentNode.getClientRects()[0];ae?j={left:ae.left,right:ae.left+ms(e.display),top:ae.top,bottom:ae.bottom}:j=Pc}for(var ne=j.top-n.rect.top,ve=j.bottom-n.rect.top,Ce=(ne+ve)/2,Le=n.view.measure.heights,je=0;je<Le.length-1&&!(Ce<Le[je]);je++);var He=je?Le[je-1]:0,Me=Le[je],Ye={left:(_=="right"?j.right:j.left)-n.rect.left,right:(_=="left"?j.left:j.right)-n.rect.left,top:He,bottom:Me};return!j.left&&!j.right&&(Ye.bogus=!0),e.options.singleCursorHeightPerLine||(Ye.rtop=ne,Ye.rbottom=ve),Ye}function lu(e,n){if(!window.screen||screen.logicalXDPI==null||screen.logicalXDPI==screen.deviceXDPI||!ka(e))return n;var s=screen.logicalXDPI/screen.deviceXDPI,i=screen.logicalYDPI/screen.deviceYDPI;return{left:n.left*s,right:n.right*s,top:n.top*i,bottom:n.bottom*i}}function ml(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var n=0;n<e.rest.length;n++)e.measure.caches[n]={}}function uu(e){e.display.externalMeasure=null,re(e.display.lineMeasure);for(var n=0;n<e.display.view.length;n++)ml(e.display.view[n])}function La(e){uu(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function cu(e){return N&&B?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function Ac(e){return N&&B?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function du(e){var n=xn(e),s=n.widgets,i=0;if(s)for(var a=0;a<s.length;++a)s[a].above&&(i+=Ui(s[a]));return i}function gl(e,n,s,i,a){if(!a){var h=du(n);s.top+=h,s.bottom+=h}if(i=="line")return s;i||(i="local");var v=ze(n);if(i=="local"?v+=wo(e.display):v-=e.display.viewOffset,i=="page"||i=="window"){var b=e.display.lineSpace.getBoundingClientRect();v+=b.top+(i=="window"?0:Ac(Se(e)));var _=b.left+(i=="window"?0:cu(Se(e)));s.left+=_,s.right+=_}return s.top+=v,s.bottom+=v,s}function Rc(e,n,s){if(s=="div")return n;var i=n.left,a=n.top;if(s=="page")i-=cu(Se(e)),a-=Ac(Se(e));else if(s=="local"||!s){var h=e.display.sizer.getBoundingClientRect();i+=h.left,a+=h.top}var v=e.display.lineSpace.getBoundingClientRect();return{left:i-v.left,top:a-v.top}}function yl(e,n,s,i,a){return i||(i=Ve(e.doc,n.line)),gl(e,i,ou(e,i,n.ch,a),s)}function _n(e,n,s,i,a,h){i=i||Ve(e.doc,n.line),a||(a=Ci(e,i));function v(ve,Ce){var Le=Tr(e,a,ve,Ce?"right":"left",h);return Ce?Le.left=Le.right:Le.right=Le.left,gl(e,i,Le,s)}var b=kt(i,e.doc.direction),_=n.ch,j=n.sticky;if(_>=i.text.length?(_=i.text.length,j="before"):_<=0&&(_=0,j="after"),!b)return v(j=="before"?_-1:_,j=="before");function W(ve,Ce,Le){var je=b[Ce],He=je.level==1;return v(Le?ve-1:ve,He!=Le)}var G=Ar(b,_,j),ae=Lr,ne=W(_,G,j=="before");return ae!=null&&(ne.other=W(_,ae,j!="before")),ne}function Aa(e,n){var s=0;n=gt(e.doc,n),e.options.lineWrapping||(s=ms(e.display)*n.ch);var i=Ve(e.doc,n.line),a=ze(i)+wo(e.display);return{left:s,right:s,top:a,bottom:a+i.height}}function vl(e,n,s,i,a){var h=pe(e,n,s);return h.xRel=a,i&&(h.outside=i),h}function xl(e,n,s){var i=e.doc;if(s+=e.display.viewOffset,s<0)return vl(i.first,0,null,-1,-1);var a=K(i,s),h=i.first+i.size-1;if(a>h)return vl(i.first+i.size-1,Ve(i,h).text.length,null,1,1);n<0&&(n=0);for(var v=Ve(i,a);;){var b=fp(e,v,a,n,s),_=Bs(v,b.ch+(b.xRel>0||b.outside>0?1:0));if(!_)return b;var j=_.find(1);if(j.line==a)return j;v=Ve(i,a=j.line)}}function pu(e,n,s,i){i-=du(n);var a=n.text.length,h=Nn(function(v){return Tr(e,s,v-1).bottom<=i},a,0);return a=Nn(function(v){return Tr(e,s,v).top>i},h,a),{begin:h,end:a}}function hu(e,n,s,i){s||(s=Ci(e,n));var a=gl(e,n,Tr(e,s,i),"line").top;return pu(e,n,s,a)}function So(e,n,s,i){return e.bottom<=s?!1:e.top>s?!0:(i?e.left:e.right)>n}function fp(e,n,s,i,a){a-=ze(n);var h=Ci(e,n),v=du(n),b=0,_=n.text.length,j=!0,W=kt(n,e.doc.direction);if(W){var G=(e.options.lineWrapping?Ra:mp)(e,n,s,h,W,i,a);j=G.level!=1,b=j?G.from:G.to-1,_=j?G.to:G.from-1}var ae=null,ne=null,ve=Nn(function(pt){var Je=Tr(e,h,pt);return Je.top+=v,Je.bottom+=v,So(Je,i,a,!1)?(Je.top<=a&&Je.left<=i&&(ae=pt,ne=Je),!0):!1},b,_),Ce,Le,je=!1;if(ne){var He=i-ne.left<ne.right-i,Me=He==j;ve=ae+(Me?0:1),Le=Me?"after":"before",Ce=He?ne.left:ne.right}else{!j&&(ve==_||ve==b)&&ve++,Le=ve==0?"after":ve==n.text.length?"before":Tr(e,h,ve-(j?1:0)).bottom+v<=a==j?"after":"before";var Ye=_n(e,pe(s,ve,Le),"line",n,h);Ce=Ye.left,je=a<Ye.top?-1:a>=Ye.bottom?1:0}return ve=Kt(n.text,ve,1),vl(s,ve,Le,je,i-Ce)}function mp(e,n,s,i,a,h,v){var b=Nn(function(G){var ae=a[G],ne=ae.level!=1;return So(_n(e,pe(s,ne?ae.to:ae.from,ne?"before":"after"),"line",n,i),h,v,!0)},0,a.length-1),_=a[b];if(b>0){var j=_.level!=1,W=_n(e,pe(s,j?_.from:_.to,j?"after":"before"),"line",n,i);So(W,h,v,!0)&&W.top>v&&(_=a[b-1])}return _}function Ra(e,n,s,i,a,h,v){var b=pu(e,n,i,v),_=b.begin,j=b.end;/\s/.test(n.text.charAt(j-1))&&j--;for(var W=null,G=null,ae=0;ae<a.length;ae++){var ne=a[ae];if(!(ne.from>=j||ne.to<=_)){var ve=ne.level!=1,Ce=Tr(e,i,ve?Math.min(j,ne.to)-1:Math.max(_,ne.from)).right,Le=Ce<h?h-Ce+1e9:Ce-h;(!W||G>Le)&&(W=ne,G=Le)}}return W||(W=a[a.length-1]),W.from<_&&(W={from:_,to:W.to,level:W.level}),W.to>j&&(W={from:W.from,to:j,level:W.level}),W}var $i;function ji(e){if(e.cachedTextHeight!=null)return e.cachedTextHeight;if($i==null){$i=L("pre",null,"CodeMirror-line-like");for(var n=0;n<49;++n)$i.appendChild(document.createTextNode("x")),$i.appendChild(L("br"));$i.appendChild(document.createTextNode("x"))}be(e.measure,$i);var s=$i.offsetHeight/50;return s>3&&(e.cachedTextHeight=s),re(e.measure),s||1}function ms(e){if(e.cachedCharWidth!=null)return e.cachedCharWidth;var n=L("span","xxxxxxxxxx"),s=L("pre",[n],"CodeMirror-line-like");be(e.measure,s);var i=n.getBoundingClientRect(),a=(i.right-i.left)/10;return a>2&&(e.cachedCharWidth=a),a||10}function bl(e){for(var n=e.display,s={},i={},a=n.gutters.clientLeft,h=n.gutters.firstChild,v=0;h;h=h.nextSibling,++v){var b=e.display.gutterSpecs[v].className;s[b]=h.offsetLeft+h.clientLeft+a,i[b]=h.clientWidth}return{fixedPos:Ia(n),gutterTotalWidth:n.gutters.offsetWidth,gutterLeft:s,gutterWidth:i,wrapperWidth:n.wrapper.clientWidth}}function Ia(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function qs(e){var n=ji(e.display),s=e.options.lineWrapping,i=s&&Math.max(5,e.display.scroller.clientWidth/ms(e.display)-3);return function(a){if(he(e.doc,a))return 0;var h=0;if(a.widgets)for(var v=0;v<a.widgets.length;v++)a.widgets[v].height&&(h+=a.widgets[v].height);return s?h+(Math.ceil(a.text.length/i)||1)*n:h+n}}function _o(e){var n=e.doc,s=qs(e);n.iter(function(i){var a=s(i);a!=i.height&&zn(i,a)})}function gs(e,n,s,i){var a=e.display;if(!s&&vi(n).getAttribute("cm-not-content")=="true")return null;var h,v,b=a.lineSpace.getBoundingClientRect();try{h=n.clientX-b.left,v=n.clientY-b.top}catch{return null}var _=xl(e,h,v),j;if(i&&_.xRel>0&&(j=Ve(e.doc,_.line).text).length==_.ch){var W=Ie(j,j.length,e.options.tabSize)-j.length;_=pe(_.line,Math.max(0,Math.round((h-au(e.display).left)/ms(e.display))-W))}return _}function Ti(e,n){if(n>=e.display.viewTo||(n-=e.display.viewFrom,n<0))return null;for(var s=e.display.view,i=0;i<s.length;i++)if(n-=s[i].size,n<0)return i}function ar(e,n,s,i){n==null&&(n=e.doc.first),s==null&&(s=e.doc.first+e.doc.size),i||(i=0);var a=e.display;if(i&&s<a.viewTo&&(a.updateLineNumbers==null||a.updateLineNumbers>n)&&(a.updateLineNumbers=n),e.curOp.viewChanged=!0,n>=a.viewTo)En&&I(e.doc,n)<a.viewTo&&Gi(e);else if(s<=a.viewFrom)En&&ie(e.doc,s+i)>a.viewFrom?Gi(e):(a.viewFrom+=i,a.viewTo+=i);else if(n<=a.viewFrom&&s>=a.viewTo)Gi(e);else if(n<=a.viewFrom){var h=Co(e,s,s+i,1);h?(a.view=a.view.slice(h.index),a.viewFrom=h.lineN,a.viewTo+=i):Gi(e)}else if(s>=a.viewTo){var v=Co(e,n,n,-1);v?(a.view=a.view.slice(0,v.index),a.viewTo=v.lineN):Gi(e)}else{var b=Co(e,n,n,-1),_=Co(e,s,s+i,1);b&&_?(a.view=a.view.slice(0,b.index).concat(pl(e,b.lineN,_.lineN)).concat(a.view.slice(_.index)),a.viewTo+=i):Gi(e)}var j=a.externalMeasured;j&&(s<j.lineN?j.lineN+=i:n<j.lineN+j.size&&(a.externalMeasured=null))}function Ki(e,n,s){e.curOp.viewChanged=!0;var i=e.display,a=e.display.externalMeasured;if(a&&n>=a.lineN&&n<a.lineN+a.size&&(i.externalMeasured=null),!(n<i.viewFrom||n>=i.viewTo)){var h=i.view[Ti(e,n)];if(h.node!=null){var v=h.changes||(h.changes=[]);Ge(v,s)==-1&&v.push(s)}}}function Gi(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function Co(e,n,s,i){var a=Ti(e,n),h,v=e.display.view;if(!En||s==e.doc.first+e.doc.size)return{index:a,lineN:s};for(var b=e.display.viewFrom,_=0;_<a;_++)b+=v[_].size;if(b!=n){if(i>0){if(a==v.length-1)return null;h=b+v[a].size-n,a++}else h=b-n;n+=h,s+=h}for(;I(e.doc,s)!=s;){if(a==(i<0?0:v.length-1))return null;s+=i*v[a-(i<0?1:0)].size,a+=i}return{index:a,lineN:s}}function Ic(e,n,s){var i=e.display,a=i.view;a.length==0||n>=i.viewTo||s<=i.viewFrom?(i.view=pl(e,n,s),i.viewFrom=n):(i.viewFrom>n?i.view=pl(e,n,i.viewFrom).concat(i.view):i.viewFrom<n&&(i.view=i.view.slice(Ti(e,n))),i.viewFrom=n,i.viewTo<s?i.view=i.view.concat(pl(e,i.viewTo,s)):i.viewTo>s&&(i.view=i.view.slice(0,Ti(e,s)))),i.viewTo=s}function fu(e){for(var n=e.display.view,s=0,i=0;i<n.length;i++){var a=n[i];!a.hidden&&(!a.node||a.changes)&&++s}return s}function Gr(e){e.display.input.showSelection(e.display.input.prepareSelection())}function wl(e,n){n===void 0&&(n=!0);var s=e.doc,i={},a=i.cursors=document.createDocumentFragment(),h=i.selection=document.createDocumentFragment(),v=e.options.$customCursor;v&&(n=!0);for(var b=0;b<s.sel.ranges.length;b++)if(!(!n&&b==s.sel.primIndex)){var _=s.sel.ranges[b];if(!(_.from().line>=e.display.viewTo||_.to().line<e.display.viewFrom)){var j=_.empty();if(v){var W=v(e,_);W&&jo(e,W,a)}else(j||e.options.showCursorWhenSelecting)&&jo(e,_.head,a);j||gp(e,_,h)}}return i}function jo(e,n,s){var i=_n(e,n,"div",null,null,!e.options.singleCursorHeightPerLine),a=s.appendChild(L("div"," ","CodeMirror-cursor"));if(a.style.left=i.left+"px",a.style.top=i.top+"px",a.style.height=Math.max(0,i.bottom-i.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var h=yl(e,n,"div",null,null),v=h.right-h.left;a.style.width=(v>0?v:e.defaultCharWidth())+"px"}if(i.other){var b=s.appendChild(L("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));b.style.display="",b.style.left=i.other.left+"px",b.style.top=i.other.top+"px",b.style.height=(i.other.bottom-i.other.top)*.85+"px"}}function kl(e,n){return e.top-n.top||e.left-n.left}function gp(e,n,s){var i=e.display,a=e.doc,h=document.createDocumentFragment(),v=au(e.display),b=v.left,_=Math.max(i.sizerWidth,hs(e)-i.sizer.offsetLeft)-v.right,j=a.direction=="ltr";function W(Me,Ye,pt,Je){Ye<0&&(Ye=0),Ye=Math.round(Ye),Je=Math.round(Je),h.appendChild(L("div",null,"CodeMirror-selected","position: absolute; left: "+Me+`px;
                             top: `+Ye+"px; width: "+(pt??_-Me)+`px;
                             height: `+(Je-Ye)+"px"))}function G(Me,Ye,pt){var Je=Ve(a,Me),_t=Je.text.length,Et,qn;function an(wn,xr){return yl(e,pe(Me,wn),"div",Je,xr)}function vr(wn,xr,jn){var kn=hu(e,Je,null,wn),Dt=xr=="ltr"==(jn=="after")?"left":"right",ft=jn=="after"?kn.begin:kn.end-(/\s/.test(Je.text.charAt(kn.end-1))?2:1);return an(ft,Dt)[Dt]}var ur=kt(Je,a.direction);return Zn(ur,Ye||0,pt??_t,function(wn,xr,jn,kn){var Dt=jn=="ltr",ft=an(wn,Dt?"left":"right"),Mt=an(xr-1,Dt?"right":"left"),on=Ye==null&&wn==0,dn=pt==null&&xr==_t,$t=kn==0,br=!ur||kn==ur.length-1;if(Mt.top-ft.top<=3){var Pt=(j?on:dn)&&$t,ha=(j?dn:on)&&br,wr=Pt?b:(Dt?ft:Mt).left,Di=ha?_:(Dt?Mt:ft).right;W(wr,ft.top,Di-wr,ft.bottom)}else{var es,An,$n,Jo;Dt?(es=j&&on&&$t?b:ft.left,An=j?_:vr(wn,jn,"before"),$n=j?b:vr(xr,jn,"after"),Jo=j&&dn&&br?_:Mt.right):(es=j?vr(wn,jn,"before"):b,An=!j&&on&&$t?_:ft.right,$n=!j&&dn&&br?b:Mt.left,Jo=j?vr(xr,jn,"after"):_),W(es,ft.top,An-es,ft.bottom),ft.bottom<Mt.top&&W(b,ft.bottom,null,Mt.top),W($n,Mt.top,Jo-$n,Mt.bottom)}(!Et||kl(ft,Et)<0)&&(Et=ft),kl(Mt,Et)<0&&(Et=Mt),(!qn||kl(ft,qn)<0)&&(qn=ft),kl(Mt,qn)<0&&(qn=Mt)}),{start:Et,end:qn}}var ae=n.from(),ne=n.to();if(ae.line==ne.line)G(ae.line,ae.ch,ne.ch);else{var ve=Ve(a,ae.line),Ce=Ve(a,ne.line),Le=xn(ve)==xn(Ce),je=G(ae.line,ae.ch,Le?ve.text.length+1:null).end,He=G(ne.line,Le?0:null,ne.ch).start;Le&&(je.top<He.top-2?(W(je.right,je.top,null,je.bottom),W(b,He.top,He.left,He.bottom)):W(je.right,je.top,He.left-je.right,je.bottom)),je.bottom<He.top&&W(b,je.bottom,null,He.top)}s.appendChild(h)}function $s(e){if(e.state.focused){var n=e.display;clearInterval(n.blinker);var s=!0;n.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?n.blinker=setInterval(function(){e.hasFocus()||Ht(e),n.cursorDiv.style.visibility=(s=!s)?"":"hidden"},e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(n.cursorDiv.style.visibility="hidden")}}function Oc(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||_l(e))}function Sl(e){e.state.delayingBlurEvent=!0,setTimeout(function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&Ht(e))},100)}function _l(e,n){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),e.options.readOnly!="nocursor"&&(e.state.focused||(zt(e,"focus",e,n),e.state.focused=!0,M(e.display.wrapper,"CodeMirror-focused"),!e.curOp&&e.display.selForContextMenu!=e.doc.sel&&(e.display.input.reset(),T&&setTimeout(function(){return e.display.input.reset(!0)},20)),e.display.input.receivedFocus()),$s(e))}function Ht(e,n){e.state.delayingBlurEvent||(e.state.focused&&(zt(e,"blur",e,n),e.state.focused=!1,Fe(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout(function(){e.state.focused||(e.display.shift=!1)},150))}function Oa(e){for(var n=e.display,s=n.lineDiv.offsetTop,i=Math.max(0,n.scroller.getBoundingClientRect().top),a=n.lineDiv.getBoundingClientRect().top,h=0,v=0;v<n.view.length;v++){var b=n.view[v],_=e.options.lineWrapping,j=void 0,W=0;if(!b.hidden){if(a+=b.line.height,w&&S<8){var G=b.node.offsetTop+b.node.offsetHeight;j=G-s,s=G}else{var ae=b.node.getBoundingClientRect();j=ae.bottom-ae.top,!_&&b.text.firstChild&&(W=b.text.firstChild.getBoundingClientRect().right-ae.left-1)}var ne=b.line.height-j;if((ne>.005||ne<-.005)&&(a<i&&(h-=ne),zn(b.line,j),To(b.line),b.rest))for(var ve=0;ve<b.rest.length;ve++)To(b.rest[ve]);if(W>e.display.sizerWidth){var Ce=Math.ceil(W/ms(e.display));Ce>e.display.maxLineLength&&(e.display.maxLineLength=Ce,e.display.maxLine=b.line,e.display.maxLineChanged=!0)}}}Math.abs(h)>2&&(n.scroller.scrollTop+=h)}function To(e){if(e.widgets)for(var n=0;n<e.widgets.length;++n){var s=e.widgets[n],i=s.node.parentNode;i&&(s.height=i.offsetHeight)}}function ys(e,n,s){var i=s&&s.top!=null?Math.max(0,s.top):e.scroller.scrollTop;i=Math.floor(i-wo(e));var a=s&&s.bottom!=null?s.bottom:i+e.wrapper.clientHeight,h=K(n,i),v=K(n,a);if(s&&s.ensure){var b=s.ensure.from.line,_=s.ensure.to.line;b<h?(h=b,v=K(n,ze(Ve(n,b))+e.wrapper.clientHeight)):Math.min(_,n.lastLine())>=v&&(h=K(n,ze(Ve(n,_))-e.wrapper.clientHeight),v=_)}return{from:h,to:Math.max(v,h+1)}}function Dc(e,n){if(!Vt(e,"scrollCursorIntoView")){var s=e.display,i=s.sizer.getBoundingClientRect(),a=null,h=s.wrapper.ownerDocument;if(n.top+i.top<0?a=!0:n.bottom+i.top>(h.defaultView.innerHeight||h.documentElement.clientHeight)&&(a=!1),a!=null&&!O){var v=L("div","​",null,`position: absolute;
                         top: `+(n.top-s.viewOffset-wo(e.display))+`px;
                         height: `+(n.bottom-n.top+li(e)+s.barHeight)+`px;
                         left: `+n.left+"px; width: "+Math.max(2,n.right-n.left)+"px;");e.display.lineSpace.appendChild(v),v.scrollIntoView(a),e.display.lineSpace.removeChild(v)}}}function mu(e,n,s,i){i==null&&(i=0);var a;!e.options.lineWrapping&&n==s&&(s=n.sticky=="before"?pe(n.line,n.ch+1,"before"):n,n=n.ch?pe(n.line,n.sticky=="before"?n.ch-1:n.ch,"after"):n);for(var h=0;h<5;h++){var v=!1,b=_n(e,n),_=!s||s==n?b:_n(e,s);a={left:Math.min(b.left,_.left),top:Math.min(b.top,_.top)-i,right:Math.max(b.left,_.left),bottom:Math.max(b.bottom,_.bottom)+i};var j=Da(e,a),W=e.doc.scrollTop,G=e.doc.scrollLeft;if(j.scrollTop!=null&&(xs(e,j.scrollTop),Math.abs(e.doc.scrollTop-W)>1&&(v=!0)),j.scrollLeft!=null&&(Yi(e,j.scrollLeft),Math.abs(e.doc.scrollLeft-G)>1&&(v=!0)),!v)break}return a}function No(e,n){var s=Da(e,n);s.scrollTop!=null&&xs(e,s.scrollTop),s.scrollLeft!=null&&Yi(e,s.scrollLeft)}function Da(e,n){var s=e.display,i=ji(e.display);n.top<0&&(n.top=0);var a=e.curOp&&e.curOp.scrollTop!=null?e.curOp.scrollTop:s.scroller.scrollTop,h=fs(e),v={};n.bottom-n.top>h&&(n.bottom=n.top+h);var b=e.doc.height+hl(s),_=n.top<i,j=n.bottom>b-i;if(n.top<a)v.scrollTop=_?0:n.top;else if(n.bottom>a+h){var W=Math.min(n.top,(j?b:n.bottom)-h);W!=a&&(v.scrollTop=W)}var G=e.options.fixedGutter?0:s.gutters.offsetWidth,ae=e.curOp&&e.curOp.scrollLeft!=null?e.curOp.scrollLeft:s.scroller.scrollLeft-G,ne=hs(e)-s.gutters.offsetWidth,ve=n.right-n.left>ne;return ve&&(n.right=n.left+ne),n.left<10?v.scrollLeft=0:n.left<ae?v.scrollLeft=Math.max(0,n.left+G-(ve?0:10)):n.right>ne+ae-3&&(v.scrollLeft=n.right+(ve?0:10)-ne),v}function vs(e,n){n!=null&&(Po(e),e.curOp.scrollTop=(e.curOp.scrollTop==null?e.doc.scrollTop:e.curOp.scrollTop)+n)}function Ks(e){Po(e);var n=e.getCursor();e.curOp.scrollToPos={from:n,to:n,margin:e.options.cursorScrollMargin}}function Eo(e,n,s){(n!=null||s!=null)&&Po(e),n!=null&&(e.curOp.scrollLeft=n),s!=null&&(e.curOp.scrollTop=s)}function yp(e,n){Po(e),e.curOp.scrollToPos=n}function Po(e){var n=e.curOp.scrollToPos;if(n){e.curOp.scrollToPos=null;var s=Aa(e,n.from),i=Aa(e,n.to);Lo(e,s,i,n.margin)}}function Lo(e,n,s,i){var a=Da(e,{left:Math.min(n.left,s.left),top:Math.min(n.top,s.top)-i,right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)+i});Eo(e,a.scrollLeft,a.scrollTop)}function xs(e,n){Math.abs(e.doc.scrollTop-n)<2||(m||Xi(e,{top:n}),Cl(e,n,!0),m&&Xi(e),Vs(e,100))}function Cl(e,n,s){n=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,n)),!(e.display.scroller.scrollTop==n&&!s)&&(e.doc.scrollTop=n,e.display.scrollbars.setScrollTop(n),e.display.scroller.scrollTop!=n&&(e.display.scroller.scrollTop=n))}function Yi(e,n,s,i){n=Math.max(0,Math.min(n,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),!((s?n==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-n)<2)&&!i)&&(e.doc.scrollLeft=n,yu(e),e.display.scroller.scrollLeft!=n&&(e.display.scroller.scrollLeft=n),e.display.scrollbars.setScrollLeft(n))}function Gs(e){var n=e.display,s=n.gutters.offsetWidth,i=Math.round(e.doc.height+hl(e.display));return{clientHeight:n.scroller.clientHeight,viewHeight:n.wrapper.clientHeight,scrollWidth:n.scroller.scrollWidth,clientWidth:n.scroller.clientWidth,viewWidth:n.wrapper.clientWidth,barLeft:e.options.fixedGutter?s:0,docHeight:i,scrollHeight:i+li(e)+n.barHeight,nativeBarWidth:n.nativeBarWidth,gutterWidth:s}}var Vi=function(e,n,s){this.cm=s;var i=this.vert=L("div",[L("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),a=this.horiz=L("div",[L("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");i.tabIndex=a.tabIndex=-1,e(i),e(a),st(i,"scroll",function(){i.clientHeight&&n(i.scrollTop,"vertical")}),st(a,"scroll",function(){a.clientWidth&&n(a.scrollLeft,"horizontal")}),this.checkedZeroWidth=!1,w&&S<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};Vi.prototype.update=function(e){var n=e.scrollWidth>e.clientWidth+1,s=e.scrollHeight>e.clientHeight+1,i=e.nativeBarWidth;if(s){this.vert.style.display="block",this.vert.style.bottom=n?i+"px":"0";var a=e.viewHeight-(n?i:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+a)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(n){this.horiz.style.display="block",this.horiz.style.right=s?i+"px":"0",this.horiz.style.left=e.barLeft+"px";var h=e.viewWidth-e.barLeft-(s?i:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+h)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(i==0&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:s?i:0,bottom:n?i:0}},Vi.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},Vi.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},Vi.prototype.zeroWidthHack=function(){var e=q&&!Z?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new et,this.disableVert=new et},Vi.prototype.enableZeroWidthBar=function(e,n,s){e.style.visibility="";function i(){var a=e.getBoundingClientRect(),h=s=="vert"?document.elementFromPoint(a.right-1,(a.top+a.bottom)/2):document.elementFromPoint((a.right+a.left)/2,a.bottom-1);h!=e?e.style.visibility="hidden":n.set(1e3,i)}n.set(1e3,i)},Vi.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var Ao=function(){};Ao.prototype.update=function(){return{bottom:0,right:0}},Ao.prototype.setScrollLeft=function(){},Ao.prototype.setScrollTop=function(){},Ao.prototype.clear=function(){};function Ys(e,n){n||(n=Gs(e));var s=e.display.barWidth,i=e.display.barHeight;Mc(e,n);for(var a=0;a<4&&s!=e.display.barWidth||i!=e.display.barHeight;a++)s!=e.display.barWidth&&e.options.lineWrapping&&Oa(e),Mc(e,Gs(e)),s=e.display.barWidth,i=e.display.barHeight}function Mc(e,n){var s=e.display,i=s.scrollbars.update(n);s.sizer.style.paddingRight=(s.barWidth=i.right)+"px",s.sizer.style.paddingBottom=(s.barHeight=i.bottom)+"px",s.heightForcer.style.borderBottom=i.bottom+"px solid transparent",i.right&&i.bottom?(s.scrollbarFiller.style.display="block",s.scrollbarFiller.style.height=i.bottom+"px",s.scrollbarFiller.style.width=i.right+"px"):s.scrollbarFiller.style.display="",i.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(s.gutterFiller.style.display="block",s.gutterFiller.style.height=i.bottom+"px",s.gutterFiller.style.width=n.gutterWidth+"px"):s.gutterFiller.style.display=""}var zc={native:Vi,null:Ao};function jl(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&Fe(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new zc[e.options.scrollbarStyle](function(n){e.display.wrapper.insertBefore(n,e.display.scrollbarFiller),st(n,"mousedown",function(){e.state.focused&&setTimeout(function(){return e.display.input.focus()},0)}),n.setAttribute("cm-not-content","true")},function(n,s){s=="horizontal"?Yi(e,n):xs(e,n)},e),e.display.scrollbars.addClass&&M(e.display.wrapper,e.display.scrollbars.addClass)}var bs=0;function ws(e){e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++bs,markArrays:null},_c(e.curOp)}function Yr(e){var n=e.curOp;n&&ap(n,function(s){for(var i=0;i<s.ops.length;i++)s.ops[i].cm.curOp=null;Ni(s)})}function Ni(e){for(var n=e.ops,s=0;s<n.length;s++)Ro(n[s]);for(var i=0;i<n.length;i++)Ji(n[i]);for(var a=0;a<n.length;a++)gu(n[a]);for(var h=0;h<n.length;h++)vp(n[h]);for(var v=0;v<n.length;v++)xp(n[v])}function Ro(e){var n=e.cm,s=n.display;rn(n),e.updateMaxLine&&ut(n),e.mustUpdate=e.viewChanged||e.forceUpdate||e.scrollTop!=null||e.scrollToPos&&(e.scrollToPos.from.line<s.viewFrom||e.scrollToPos.to.line>=s.viewTo)||s.maxLineChanged&&n.options.lineWrapping,e.update=e.mustUpdate&&new ui(n,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function Ji(e){e.updatedDisplay=e.mustUpdate&&Jn(e.cm,e.update)}function gu(e){var n=e.cm,s=n.display;e.updatedDisplay&&Oa(n),e.barMeasure=Gs(n),s.maxLineChanged&&!n.options.lineWrapping&&(e.adjustWidthTo=ou(n,s.maxLine,s.maxLine.text.length).left+3,n.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(s.scroller.clientWidth,s.sizer.offsetLeft+e.adjustWidthTo+li(n)+n.display.barWidth),e.maxScrollLeft=Math.max(0,s.sizer.offsetLeft+e.adjustWidthTo-hs(n))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=s.input.prepareSelection())}function vp(e){var n=e.cm;e.adjustWidthTo!=null&&(n.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<n.doc.scrollLeft&&Yi(n,Math.min(n.display.scroller.scrollLeft,e.maxScrollLeft),!0),n.display.maxLineChanged=!1);var s=e.focus&&e.focus==P(Ae(n));e.preparedSelection&&n.display.input.showSelection(e.preparedSelection,s),(e.updatedDisplay||e.startHeight!=n.doc.height)&&Ys(n,e.barMeasure),e.updatedDisplay&&Fa(n,e.barMeasure),e.selectionChanged&&$s(n),n.state.focused&&e.updateInput&&n.display.input.reset(e.typing),s&&Oc(e.cm)}function xp(e){var n=e.cm,s=n.display,i=n.doc;if(e.updatedDisplay&&fr(n,e.update),s.wheelStartX!=null&&(e.scrollTop!=null||e.scrollLeft!=null||e.scrollToPos)&&(s.wheelStartX=s.wheelStartY=null),e.scrollTop!=null&&Cl(n,e.scrollTop,e.forceScroll),e.scrollLeft!=null&&Yi(n,e.scrollLeft,!0,!0),e.scrollToPos){var a=mu(n,gt(i,e.scrollToPos.from),gt(i,e.scrollToPos.to),e.scrollToPos.margin);Dc(n,a)}var h=e.maybeHiddenMarkers,v=e.maybeUnhiddenMarkers;if(h)for(var b=0;b<h.length;++b)h[b].lines.length||zt(h[b],"hide");if(v)for(var _=0;_<v.length;++_)v[_].lines.length&&zt(v[_],"unhide");s.wrapper.offsetHeight&&(i.scrollTop=n.display.scroller.scrollTop),e.changeObjs&&zt(n,"changes",n,e.changeObjs),e.update&&e.update.finish()}function Pn(e,n){if(e.curOp)return n();ws(e);try{return n()}finally{Yr(e)}}function fn(e,n){return function(){if(e.curOp)return n.apply(e,arguments);ws(e);try{return n.apply(e,arguments)}finally{Yr(e)}}}function Cn(e){return function(){if(this.curOp)return e.apply(this,arguments);ws(this);try{return e.apply(this,arguments)}finally{Yr(this)}}}function bn(e){return function(){var n=this.cm;if(!n||n.curOp)return e.apply(this,arguments);ws(n);try{return e.apply(this,arguments)}finally{Yr(n)}}}function Vs(e,n){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(n,Oe(Ma,e))}function Ma(e){var n=e.doc;if(!(n.highlightFrontier>=e.display.viewTo)){var s=+new Date+e.options.workTime,i=At(e,n.highlightFrontier),a=[];n.iter(i.line,Math.min(n.first+n.size,e.display.viewTo+500),function(h){if(i.line>=e.display.viewFrom){var v=h.styles,b=h.text.length>e.options.maxHighlightLength?mt(n.mode,i.state):null,_=cl(e,h,i,!0);b&&(i.state=b),h.styles=_.styles;var j=h.styleClasses,W=_.classes;W?h.styleClasses=W:j&&(h.styleClasses=null);for(var G=!v||v.length!=h.styles.length||j!=W&&(!j||!W||j.bgClass!=W.bgClass||j.textClass!=W.textClass),ae=0;!G&&ae<v.length;++ae)G=v[ae]!=h.styles[ae];G&&a.push(i.line),h.stateAfter=i.save(),i.nextLine()}else h.text.length<=e.options.maxHighlightLength&&Ds(e,h.text,i),h.stateAfter=i.line%5==0?i.save():null,i.nextLine();if(+new Date>s)return Vs(e,e.options.workDelay),!0}),n.highlightFrontier=i.line,n.modeFrontier=Math.max(n.modeFrontier,i.line),a.length&&Pn(e,function(){for(var h=0;h<a.length;h++)Ki(e,a[h],"text")})}}var ui=function(e,n,s){var i=e.display;this.viewport=n,this.visible=ys(i,e.doc,n),this.editorIsHidden=!i.wrapper.offsetWidth,this.wrapperHeight=i.wrapper.clientHeight,this.wrapperWidth=i.wrapper.clientWidth,this.oldDisplayWidth=hs(e),this.force=s,this.dims=bl(e),this.events=[]};ui.prototype.signal=function(e,n){On(e,n)&&this.events.push(arguments)},ui.prototype.finish=function(){for(var e=0;e<this.events.length;e++)zt.apply(null,this.events[e])};function rn(e){var n=e.display;!n.scrollbarsClipped&&n.scroller.offsetWidth&&(n.nativeBarWidth=n.scroller.offsetWidth-n.scroller.clientWidth,n.heightForcer.style.height=li(e)+"px",n.sizer.style.marginBottom=-n.nativeBarWidth+"px",n.sizer.style.borderRightWidth=li(e)+"px",n.scrollbarsClipped=!0)}function en(e){if(e.hasFocus())return null;var n=P(Ae(e));if(!n||!A(e.display.lineDiv,n))return null;var s={activeElt:n};if(window.getSelection){var i=Te(e).getSelection();i.anchorNode&&i.extend&&A(e.display.lineDiv,i.anchorNode)&&(s.anchorNode=i.anchorNode,s.anchorOffset=i.anchorOffset,s.focusNode=i.focusNode,s.focusOffset=i.focusOffset)}return s}function ks(e){if(!(!e||!e.activeElt||e.activeElt==P($e(e.activeElt)))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&A(document.body,e.anchorNode)&&A(document.body,e.focusNode))){var n=e.activeElt.ownerDocument,s=n.defaultView.getSelection(),i=n.createRange();i.setEnd(e.anchorNode,e.anchorOffset),i.collapse(!1),s.removeAllRanges(),s.addRange(i),s.extend(e.focusNode,e.focusOffset)}}function Jn(e,n){var s=e.display,i=e.doc;if(n.editorIsHidden)return Gi(e),!1;if(!n.force&&n.visible.from>=s.viewFrom&&n.visible.to<=s.viewTo&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo)&&s.renderedView==s.view&&fu(e)==0)return!1;vu(e)&&(Gi(e),n.dims=bl(e));var a=i.first+i.size,h=Math.max(n.visible.from-e.options.viewportMargin,i.first),v=Math.min(a,n.visible.to+e.options.viewportMargin);s.viewFrom<h&&h-s.viewFrom<20&&(h=Math.max(i.first,s.viewFrom)),s.viewTo>v&&s.viewTo-v<20&&(v=Math.min(a,s.viewTo)),En&&(h=I(e.doc,h),v=ie(e.doc,v));var b=h!=s.viewFrom||v!=s.viewTo||s.lastWrapHeight!=n.wrapperHeight||s.lastWrapWidth!=n.wrapperWidth;Ic(e,h,v),s.viewOffset=ze(Ve(e.doc,s.viewFrom)),e.display.mover.style.top=s.viewOffset+"px";var _=fu(e);if(!b&&_==0&&!n.force&&s.renderedView==s.view&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo))return!1;var j=en(e);return _>4&&(s.lineDiv.style.display="none"),za(e,s.updateLineNumbers,n.dims),_>4&&(s.lineDiv.style.display=""),s.renderedView=s.view,ks(j),re(s.cursorDiv),re(s.selectionDiv),s.gutters.style.height=s.sizer.style.minHeight=0,b&&(s.lastWrapHeight=n.wrapperHeight,s.lastWrapWidth=n.wrapperWidth,Vs(e,400)),s.updateLineNumbers=null,!0}function fr(e,n){for(var s=n.viewport,i=!0;;i=!1){if(!i||!e.options.lineWrapping||n.oldDisplayWidth==hs(e)){if(s&&s.top!=null&&(s={top:Math.min(e.doc.height+hl(e.display)-fs(e),s.top)}),n.visible=ys(e.display,e.doc,s),n.visible.from>=e.display.viewFrom&&n.visible.to<=e.display.viewTo)break}else i&&(n.visible=ys(e.display,e.doc,s));if(!Jn(e,n))break;Oa(e);var a=Gs(e);Gr(e),Ys(e,a),Fa(e,a),n.force=!1}n.signal(e,"update",e),(e.display.viewFrom!=e.display.reportedViewFrom||e.display.viewTo!=e.display.reportedViewTo)&&(n.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function Xi(e,n){var s=new ui(e,n);if(Jn(e,s)){Oa(e),fr(e,s);var i=Gs(e);Gr(e),Ys(e,i),Fa(e,i),s.finish()}}function za(e,n,s){var i=e.display,a=e.options.lineNumbers,h=i.lineDiv,v=h.firstChild;function b(ve){var Ce=ve.nextSibling;return T&&q&&e.display.currentWheelTarget==ve?ve.style.display="none":ve.parentNode.removeChild(ve),Ce}for(var _=i.view,j=i.viewFrom,W=0;W<_.length;W++){var G=_[W];if(!G.hidden)if(!G.node||G.node.parentNode!=h){var ae=cp(e,G,j,s);h.insertBefore(ae,v)}else{for(;v!=G.node;)v=b(v);var ne=a&&n!=null&&n<=j&&G.lineNumber;G.changes&&(Ge(G.changes,"gutter")>-1&&(ne=!1),Cc(e,G,j,s)),ne&&(re(G.lineNumber),G.lineNumber.appendChild(document.createTextNode(Ne(e.options,j)))),v=G.node.nextSibling}j+=G.size}for(;v;)v=b(v)}function or(e){var n=e.gutters.offsetWidth;e.sizer.style.marginLeft=n+"px",Fn(e,"gutterChanged",e)}function Fa(e,n){e.display.sizer.style.minHeight=n.docHeight+"px",e.display.heightForcer.style.top=n.docHeight+"px",e.display.gutters.style.height=n.docHeight+e.display.barHeight+li(e)+"px"}function yu(e){var n=e.display,s=n.view;if(!(!n.alignWidgets&&(!n.gutters.firstChild||!e.options.fixedGutter))){for(var i=Ia(n)-n.scroller.scrollLeft+e.doc.scrollLeft,a=n.gutters.offsetWidth,h=i+"px",v=0;v<s.length;v++)if(!s[v].hidden){e.options.fixedGutter&&(s[v].gutter&&(s[v].gutter.style.left=h),s[v].gutterBackground&&(s[v].gutterBackground.style.left=h));var b=s[v].alignable;if(b)for(var _=0;_<b.length;_++)b[_].style.left=h}e.options.fixedGutter&&(n.gutters.style.left=i+a+"px")}}function vu(e){if(!e.options.lineNumbers)return!1;var n=e.doc,s=Ne(e.options,n.first+n.size-1),i=e.display;if(s.length!=i.lineNumChars){var a=i.measure.appendChild(L("div",[L("div",s)],"CodeMirror-linenumber CodeMirror-gutter-elt")),h=a.firstChild.offsetWidth,v=a.offsetWidth-h;return i.lineGutter.style.width="",i.lineNumInnerWidth=Math.max(h,i.lineGutter.offsetWidth-v)+1,i.lineNumWidth=i.lineNumInnerWidth+v,i.lineNumChars=i.lineNumInnerWidth?s.length:-1,i.lineGutter.style.width=i.lineNumWidth+"px",or(e.display),!0}return!1}function Wa(e,n){for(var s=[],i=!1,a=0;a<e.length;a++){var h=e[a],v=null;if(typeof h!="string"&&(v=h.style,h=h.className),h=="CodeMirror-linenumbers")if(n)i=!0;else continue;s.push({className:h,style:v})}return n&&!i&&s.push({className:"CodeMirror-linenumbers",style:null}),s}function xu(e){var n=e.gutters,s=e.gutterSpecs;re(n),e.lineGutter=null;for(var i=0;i<s.length;++i){var a=s[i],h=a.className,v=a.style,b=n.appendChild(L("div",null,"CodeMirror-gutter "+h));v&&(b.style.cssText=v),h=="CodeMirror-linenumbers"&&(e.lineGutter=b,b.style.width=(e.lineNumWidth||1)+"px")}n.style.display=s.length?"":"none",or(e)}function Hr(e){xu(e.display),ar(e),yu(e)}function Tl(e,n,s,i){var a=this;this.input=s,a.scrollbarFiller=L("div",null,"CodeMirror-scrollbar-filler"),a.scrollbarFiller.setAttribute("cm-not-content","true"),a.gutterFiller=L("div",null,"CodeMirror-gutter-filler"),a.gutterFiller.setAttribute("cm-not-content","true"),a.lineDiv=ee("div",null,"CodeMirror-code"),a.selectionDiv=L("div",null,null,"position: relative; z-index: 1"),a.cursorDiv=L("div",null,"CodeMirror-cursors"),a.measure=L("div",null,"CodeMirror-measure"),a.lineMeasure=L("div",null,"CodeMirror-measure"),a.lineSpace=ee("div",[a.measure,a.lineMeasure,a.selectionDiv,a.cursorDiv,a.lineDiv],null,"position: relative; outline: none");var h=ee("div",[a.lineSpace],"CodeMirror-lines");a.mover=L("div",[h],null,"position: relative"),a.sizer=L("div",[a.mover],"CodeMirror-sizer"),a.sizerWidth=null,a.heightForcer=L("div",null,null,"position: absolute; height: "+Wt+"px; width: 1px;"),a.gutters=L("div",null,"CodeMirror-gutters"),a.lineGutter=null,a.scroller=L("div",[a.sizer,a.heightForcer,a.gutters],"CodeMirror-scroll"),a.scroller.setAttribute("tabIndex","-1"),a.wrapper=L("div",[a.scrollbarFiller,a.gutterFiller,a.scroller],"CodeMirror"),N&&Y===105&&(a.wrapper.style.clipPath="inset(0px)"),a.wrapper.setAttribute("translate","no"),w&&S<8&&(a.gutters.style.zIndex=-1,a.scroller.style.paddingRight=0),!T&&!(m&&$)&&(a.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(a.wrapper):e(a.wrapper)),a.viewFrom=a.viewTo=n.first,a.reportedViewFrom=a.reportedViewTo=n.first,a.view=[],a.renderedView=null,a.externalMeasured=null,a.viewOffset=0,a.lastWrapHeight=a.lastWrapWidth=0,a.updateLineNumbers=null,a.nativeBarWidth=a.barHeight=a.barWidth=0,a.scrollbarsClipped=!1,a.lineNumWidth=a.lineNumInnerWidth=a.lineNumChars=null,a.alignWidgets=!1,a.cachedCharWidth=a.cachedTextHeight=a.cachedPaddingH=null,a.maxLine=null,a.maxLineLength=0,a.maxLineChanged=!1,a.wheelDX=a.wheelDY=a.wheelStartX=a.wheelStartY=null,a.shift=!1,a.selForContextMenu=null,a.activeTouch=null,a.gutterSpecs=Wa(i.gutters,i.lineNumbers),xu(a),s.init(a)}var Ha=0,Ei=null;w?Ei=-.53:m?Ei=15:N?Ei=-.7:U&&(Ei=-1/3);function Fc(e){var n=e.wheelDeltaX,s=e.wheelDeltaY;return n==null&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(n=e.detail),s==null&&e.detail&&e.axis==e.VERTICAL_AXIS?s=e.detail:s==null&&(s=e.wheelDelta),{x:n,y:s}}function Ss(e){var n=Fc(e);return n.x*=Ei,n.y*=Ei,n}function Js(e,n){N&&Y==102&&(e.display.chromeScrollHack==null?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout(function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""},100));var s=Fc(n),i=s.x,a=s.y,h=Ei;n.deltaMode===0&&(i=n.deltaX,a=n.deltaY,h=1);var v=e.display,b=v.scroller,_=b.scrollWidth>b.clientWidth,j=b.scrollHeight>b.clientHeight;if(i&&_||a&&j){if(a&&q&&T){e:for(var W=n.target,G=v.view;W!=b;W=W.parentNode)for(var ae=0;ae<G.length;ae++)if(G[ae].node==W){e.display.currentWheelTarget=W;break e}}if(i&&!m&&!H&&h!=null){a&&j&&xs(e,Math.max(0,b.scrollTop+a*h)),Yi(e,Math.max(0,b.scrollLeft+i*h)),(!a||a&&j)&&Qt(n),v.wheelStartX=null;return}if(a&&h!=null){var ne=a*h,ve=e.doc.scrollTop,Ce=ve+v.wrapper.clientHeight;ne<0?ve=Math.max(0,ve+ne-50):Ce=Math.min(e.doc.height,Ce+ne+50),Xi(e,{top:ve,bottom:Ce})}Ha<20&&n.deltaMode!==0&&(v.wheelStartX==null?(v.wheelStartX=b.scrollLeft,v.wheelStartY=b.scrollTop,v.wheelDX=i,v.wheelDY=a,setTimeout(function(){if(v.wheelStartX!=null){var Le=b.scrollLeft-v.wheelStartX,je=b.scrollTop-v.wheelStartY,He=je&&v.wheelDY&&je/v.wheelDY||Le&&v.wheelDX&&Le/v.wheelDX;v.wheelStartX=v.wheelStartY=null,He&&(Ei=(Ei*Ha+He)/(Ha+1),++Ha)}},200)):(v.wheelDX+=i,v.wheelDY+=a))}}var Xn=function(e,n){this.ranges=e,this.primIndex=n};Xn.prototype.primary=function(){return this.ranges[this.primIndex]},Xn.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var n=0;n<this.ranges.length;n++){var s=this.ranges[n],i=e.ranges[n];if(!Nt(s.anchor,i.anchor)||!Nt(s.head,i.head))return!1}return!0},Xn.prototype.deepCopy=function(){for(var e=[],n=0;n<this.ranges.length;n++)e[n]=new Rt(qt(this.ranges[n].anchor),qt(this.ranges[n].head));return new Xn(e,this.primIndex)},Xn.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},Xn.prototype.contains=function(e,n){n||(n=e);for(var s=0;s<this.ranges.length;s++){var i=this.ranges[s];if(Ue(n,i.from())>=0&&Ue(e,i.to())<=0)return s}return-1};var Rt=function(e,n){this.anchor=e,this.head=n};Rt.prototype.from=function(){return zr(this.anchor,this.head)},Rt.prototype.to=function(){return hn(this.anchor,this.head)},Rt.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch};function Nr(e,n,s){var i=e&&e.options.selectionsMayTouch,a=n[s];n.sort(function(ae,ne){return Ue(ae.from(),ne.from())}),s=Ge(n,a);for(var h=1;h<n.length;h++){var v=n[h],b=n[h-1],_=Ue(b.to(),v.from());if(i&&!v.empty()?_>0:_>=0){var j=zr(b.from(),v.from()),W=hn(b.to(),v.to()),G=b.empty()?v.from()==v.head:b.from()==b.head;h<=s&&--s,n.splice(--h,2,new Rt(G?W:j,G?j:W))}}return new Xn(n,s)}function Wn(e,n){return new Xn([new Rt(e,n||e)],0)}function Hn(e){return e.text?pe(e.from.line+e.text.length-1,Xe(e.text).length+(e.text.length==1?e.from.ch:0)):e.to}function _s(e,n){if(Ue(e,n.from)<0)return e;if(Ue(e,n.to)<=0)return Hn(n);var s=e.line+n.text.length-(n.to.line-n.from.line)-1,i=e.ch;return e.line==n.to.line&&(i+=Hn(n).ch-n.to.ch),pe(s,i)}function ci(e,n){for(var s=[],i=0;i<e.sel.ranges.length;i++){var a=e.sel.ranges[i];s.push(new Rt(_s(a.anchor,n),_s(a.head,n)))}return Nr(e.cm,s,e.sel.primIndex)}function Pi(e,n,s){return e.line==n.line?pe(s.line,e.ch-n.ch+s.ch):pe(s.line+(e.line-n.line),e.ch)}function Xs(e,n,s){for(var i=[],a=pe(e.first,0),h=a,v=0;v<n.length;v++){var b=n[v],_=Pi(b.from,a,h),j=Pi(Hn(b),a,h);if(a=b.to,h=j,s=="around"){var W=e.sel.ranges[v],G=Ue(W.head,W.anchor)<0;i[v]=new Rt(G?j:_,G?_:j)}else i[v]=new Rt(_,_)}return new Xn(i,e.sel.primIndex)}function Nl(e){e.doc.mode=Sr(e.options,e.doc.modeOption),Qs(e)}function Qs(e){e.doc.iter(function(n){n.stateAfter&&(n.stateAfter=null),n.styles&&(n.styles=null)}),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,Vs(e,100),e.state.modeGen++,e.curOp&&ar(e)}function El(e,n){return n.from.ch==0&&n.to.ch==0&&Xe(n.text)==""&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function mr(e,n,s,i){function a(He){return s?s[He]:null}function h(He,Me,Ye){oi(He,Me,Ye,i),Fn(He,"change",He,n)}function v(He,Me){for(var Ye=[],pt=He;pt<Me;++pt)Ye.push(new Tt(j[pt],a(pt),i));return Ye}var b=n.from,_=n.to,j=n.text,W=Ve(e,b.line),G=Ve(e,_.line),ae=Xe(j),ne=a(j.length-1),ve=_.line-b.line;if(n.full)e.insert(0,v(0,j.length)),e.remove(j.length,e.size-j.length);else if(El(e,n)){var Ce=v(0,j.length-1);h(G,G.text,ne),ve&&e.remove(b.line,ve),Ce.length&&e.insert(b.line,Ce)}else if(W==G)if(j.length==1)h(W,W.text.slice(0,b.ch)+ae+W.text.slice(_.ch),ne);else{var Le=v(1,j.length-1);Le.push(new Tt(ae+W.text.slice(_.ch),ne,i)),h(W,W.text.slice(0,b.ch)+j[0],a(0)),e.insert(b.line+1,Le)}else if(j.length==1)h(W,W.text.slice(0,b.ch)+j[0]+G.text.slice(_.ch),a(0)),e.remove(b.line+1,ve);else{h(W,W.text.slice(0,b.ch)+j[0],a(0)),h(G,ae+G.text.slice(_.ch),ne);var je=v(1,j.length-1);ve>1&&e.remove(b.line+1,ve-1),e.insert(b.line+1,je)}Fn(e,"change",e,n)}function Ln(e,n,s){function i(a,h,v){if(a.linked)for(var b=0;b<a.linked.length;++b){var _=a.linked[b];if(_.doc!=h){var j=v&&_.sharedHist;s&&!j||(n(_.doc,j),i(_.doc,a,j))}}}i(e,null,!0)}function sn(e,n){if(n.cm)throw new Error("This document is already in use.");e.doc=n,n.cm=e,_o(e),Nl(e),Vr(e),e.options.direction=n.direction,e.options.lineWrapping||ut(e),e.options.mode=n.modeOption,ar(e)}function Vr(e){(e.doc.direction=="rtl"?M:Fe)(e.display.lineDiv,"CodeMirror-rtl")}function Wc(e){Pn(e,function(){Vr(e),ar(e)})}function Io(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function Oo(e,n){var s={from:qt(n.from),to:Hn(n),text:_r(e,n.from,n.to)};return Uc(e,s,n.from.line,n.to.line+1),Ln(e,function(i){return Uc(i,s,n.from.line,n.to.line+1)},!0),s}function Pl(e){for(;e.length;){var n=Xe(e);if(n.ranges)e.pop();else break}}function Hc(e,n){if(n)return Pl(e.done),Xe(e.done);if(e.done.length&&!Xe(e.done).ranges)return Xe(e.done);if(e.done.length>1&&!e.done[e.done.length-2].ranges)return e.done.pop(),Xe(e.done)}function Do(e,n,s,i){var a=e.history;a.undone.length=0;var h=+new Date,v,b;if((a.lastOp==i||a.lastOrigin==n.origin&&n.origin&&(n.origin.charAt(0)=="+"&&a.lastModTime>h-(e.cm?e.cm.options.historyEventDelay:500)||n.origin.charAt(0)=="*"))&&(v=Hc(a,a.lastOp==i)))b=Xe(v.changes),Ue(n.from,n.to)==0&&Ue(n.from,b.to)==0?b.to=Hn(n):v.changes.push(Oo(e,n));else{var _=Xe(a.done);for((!_||!_.ranges)&&Ua(e.sel,a.done),v={changes:[Oo(e,n)],generation:a.generation},a.done.push(v);a.done.length>a.undoDepth;)a.done.shift(),a.done[0].ranges||a.done.shift()}a.done.push(s),a.generation=++a.maxGeneration,a.lastModTime=a.lastSelTime=h,a.lastOp=a.lastSelOp=i,a.lastOrigin=a.lastSelOrigin=n.origin,b||zt(e,"historyAdded")}function Bc(e,n,s,i){var a=n.charAt(0);return a=="*"||a=="+"&&s.ranges.length==i.ranges.length&&s.somethingSelected()==i.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}function Ba(e,n,s,i){var a=e.history,h=i&&i.origin;s==a.lastSelOp||h&&a.lastSelOrigin==h&&(a.lastModTime==a.lastSelTime&&a.lastOrigin==h||Bc(e,h,Xe(a.done),n))?a.done[a.done.length-1]=n:Ua(n,a.done),a.lastSelTime=+new Date,a.lastSelOrigin=h,a.lastSelOp=s,i&&i.clearRedo!==!1&&Pl(a.undone)}function Ua(e,n){var s=Xe(n);s&&s.ranges&&s.equals(e)||n.push(e)}function Uc(e,n,s,i){var a=n["spans_"+e.id],h=0;e.iter(Math.max(e.first,s),Math.min(e.first+e.size,i),function(v){v.markedSpans&&((a||(a=n["spans_"+e.id]={}))[h]=v.markedSpans),++h})}function Mo(e){if(!e)return null;for(var n,s=0;s<e.length;++s)e[s].marker.explicitlyCleared?n||(n=e.slice(0,s)):n&&n.push(e[s]);return n?n.length?n:null:e}function Ll(e,n){var s=n["spans_"+e.id];if(!s)return null;for(var i=[],a=0;a<n.text.length;++a)i.push(Mo(s[a]));return i}function bu(e,n){var s=Ll(e,n),i=ds(e,n);if(!s)return i;if(!i)return s;for(var a=0;a<s.length;++a){var h=s[a],v=i[a];if(h&&v)e:for(var b=0;b<v.length;++b){for(var _=v[b],j=0;j<h.length;++j)if(h[j].marker==_.marker)continue e;h.push(_)}else v&&(s[a]=v)}return s}function Zs(e,n,s){for(var i=[],a=0;a<e.length;++a){var h=e[a];if(h.ranges){i.push(s?Xn.prototype.deepCopy.call(h):h);continue}var v=h.changes,b=[];i.push({changes:b});for(var _=0;_<v.length;++_){var j=v[_],W=void 0;if(b.push({from:j.from,to:j.to,text:j.text}),n)for(var G in j)(W=G.match(/^spans_(\d+)$/))&&Ge(n,Number(W[1]))>-1&&(Xe(b)[G]=j[G],delete j[G])}}return i}function Cs(e,n,s,i){if(i){var a=e.anchor;if(s){var h=Ue(n,a)<0;h!=Ue(s,a)<0?(a=n,n=s):h!=Ue(n,s)<0&&(n=s)}return new Rt(a,n)}else return new Rt(s||n,n)}function zo(e,n,s,i,a){a==null&&(a=e.cm&&(e.cm.display.shift||e.extend)),Bn(e,new Xn([Cs(e.sel.primary(),n,s,a)],0),i)}function Fo(e,n,s){for(var i=[],a=e.cm&&(e.cm.display.shift||e.extend),h=0;h<e.sel.ranges.length;h++)i[h]=Cs(e.sel.ranges[h],n[h],null,a);var v=Nr(e.cm,i,e.sel.primIndex);Bn(e,v,s)}function qa(e,n,s,i){var a=e.sel.ranges.slice(0);a[n]=s,Bn(e,Nr(e.cm,a,e.sel.primIndex),i)}function ea(e,n,s,i){Bn(e,Wn(n,s),i)}function wu(e,n,s){var i={ranges:n.ranges,update:function(a){this.ranges=[];for(var h=0;h<a.length;h++)this.ranges[h]=new Rt(gt(e,a[h].anchor),gt(e,a[h].head))},origin:s&&s.origin};return zt(e,"beforeSelectionChange",e,i),e.cm&&zt(e.cm,"beforeSelectionChange",e.cm,i),i.ranges!=n.ranges?Nr(e.cm,i.ranges,i.ranges.length-1):n}function Al(e,n,s){var i=e.history.done,a=Xe(i);a&&a.ranges?(i[i.length-1]=n,$a(e,n,s)):Bn(e,n,s)}function Bn(e,n,s){$a(e,n,s),Ba(e,e.sel,e.cm?e.cm.curOp.id:NaN,s)}function $a(e,n,s){(On(e,"beforeSelectionChange")||e.cm&&On(e.cm,"beforeSelectionChange"))&&(n=wu(e,n,s));var i=s&&s.bias||(Ue(n.primary().head,e.sel.primary().head)<0?-1:1);ta(e,js(e,n,i,!0)),!(s&&s.scroll===!1)&&e.cm&&e.cm.getOption("readOnly")!="nocursor"&&Ks(e.cm)}function ta(e,n){n.equals(e.sel)||(e.sel=n,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,er(e.cm)),Fn(e,"cursorActivity",e))}function Br(e){ta(e,js(e,e.sel,null,!1))}function js(e,n,s,i){for(var a,h=0;h<n.ranges.length;h++){var v=n.ranges[h],b=n.ranges.length==e.sel.ranges.length&&e.sel.ranges[h],_=Wo(e,v.anchor,b&&b.anchor,s,i),j=v.head==v.anchor?_:Wo(e,v.head,b&&b.head,s,i);(a||_!=v.anchor||j!=v.head)&&(a||(a=n.ranges.slice(0,h)),a[h]=new Rt(_,j))}return a?Nr(e.cm,a,n.primIndex):n}function Ts(e,n,s,i,a){var h=Ve(e,n.line);if(h.markedSpans)for(var v=0;v<h.markedSpans.length;++v){var b=h.markedSpans[v],_=b.marker,j="selectLeft"in _?!_.selectLeft:_.inclusiveLeft,W="selectRight"in _?!_.selectRight:_.inclusiveRight;if((b.from==null||(j?b.from<=n.ch:b.from<n.ch))&&(b.to==null||(W?b.to>=n.ch:b.to>n.ch))){if(a&&(zt(_,"beforeCursorEnter"),_.explicitlyCleared))if(h.markedSpans){--v;continue}else break;if(!_.atomic)continue;if(s){var G=_.find(i<0?1:-1),ae=void 0;if((i<0?W:j)&&(G=Li(e,G,-i,G&&G.line==n.line?h:null)),G&&G.line==n.line&&(ae=Ue(G,s))&&(i<0?ae<0:ae>0))return Ts(e,G,n,i,a)}var ne=_.find(i<0?-1:1);return(i<0?j:W)&&(ne=Li(e,ne,i,ne.line==n.line?h:null)),ne?Ts(e,ne,n,i,a):null}}return n}function Wo(e,n,s,i,a){var h=i||1,v=Ts(e,n,s,h,a)||!a&&Ts(e,n,s,h,!0)||Ts(e,n,s,-h,a)||!a&&Ts(e,n,s,-h,!0);return v||(e.cantEdit=!0,pe(e.first,0))}function Li(e,n,s,i){return s<0&&n.ch==0?n.line>e.first?gt(e,pe(n.line-1)):null:s>0&&n.ch==(i||Ve(e,n.line)).text.length?n.line<e.first+e.size-1?pe(n.line+1,0):null:new pe(n.line,n.ch+s)}function Qi(e){e.setSelection(pe(e.firstLine(),0),pe(e.lastLine()),Ut)}function Rl(e,n,s){var i={canceled:!1,from:n.from,to:n.to,text:n.text,origin:n.origin,cancel:function(){return i.canceled=!0}};return s&&(i.update=function(a,h,v,b){a&&(i.from=gt(e,a)),h&&(i.to=gt(e,h)),v&&(i.text=v),b!==void 0&&(i.origin=b)}),zt(e,"beforeChange",e,i),e.cm&&zt(e.cm,"beforeChange",e.cm,i),i.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:i.from,to:i.to,text:i.text,origin:i.origin}}function na(e,n,s){if(e.cm){if(!e.cm.curOp)return fn(e.cm,na)(e,n,s);if(e.cm.state.suppressEdits)return}if(!((On(e,"beforeChange")||e.cm&&On(e.cm,"beforeChange"))&&(n=Rl(e,n,!0),!n))){var i=ii&&!s&&Ws(e,n.from,n.to);if(i)for(var a=i.length-1;a>=0;--a)Ai(e,{from:i[a].from,to:i[a].to,text:a?[""]:n.text,origin:n.origin});else Ai(e,n)}}function Ai(e,n){if(!(n.text.length==1&&n.text[0]==""&&Ue(n.from,n.to)==0)){var s=ci(e,n);Do(e,n,s,e.cm?e.cm.curOp.id:NaN),Ka(e,n,s,ds(e,n));var i=[];Ln(e,function(a,h){!h&&Ge(i,a.history)==-1&&(Ya(a.history,n),i.push(a.history)),Ka(a,n,null,ds(a,n))})}}function di(e,n,s){var i=e.cm&&e.cm.state.suppressEdits;if(!(i&&!s)){for(var a=e.history,h,v=e.sel,b=n=="undo"?a.done:a.undone,_=n=="undo"?a.undone:a.done,j=0;j<b.length&&(h=b[j],!(s?h.ranges&&!h.equals(e.sel):!h.ranges));j++);if(j!=b.length){for(a.lastOrigin=a.lastSelOrigin=null;;)if(h=b.pop(),h.ranges){if(Ua(h,_),s&&!h.equals(e.sel)){Bn(e,h,{clearRedo:!1});return}v=h}else if(i){b.push(h);return}else break;var W=[];Ua(v,_),_.push({changes:W,generation:a.generation}),a.generation=h.generation||++a.maxGeneration;for(var G=On(e,"beforeChange")||e.cm&&On(e.cm,"beforeChange"),ae=function(Ce){var Le=h.changes[Ce];if(Le.origin=n,G&&!Rl(e,Le,!1))return b.length=0,{};W.push(Oo(e,Le));var je=Ce?ci(e,Le):Xe(b);Ka(e,Le,je,bu(e,Le)),!Ce&&e.cm&&e.cm.scrollIntoView({from:Le.from,to:Hn(Le)});var He=[];Ln(e,function(Me,Ye){!Ye&&Ge(He,Me.history)==-1&&(Ya(Me.history,Le),He.push(Me.history)),Ka(Me,Le,null,bu(Me,Le))})},ne=h.changes.length-1;ne>=0;--ne){var ve=ae(ne);if(ve)return ve.v}}}}function Ho(e,n){if(n!=0&&(e.first+=n,e.sel=new Xn(rt(e.sel.ranges,function(a){return new Rt(pe(a.anchor.line+n,a.anchor.ch),pe(a.head.line+n,a.head.ch))}),e.sel.primIndex),e.cm)){ar(e.cm,e.first,e.first-n,n);for(var s=e.cm.display,i=s.viewFrom;i<s.viewTo;i++)Ki(e.cm,i,"gutter")}}function Ka(e,n,s,i){if(e.cm&&!e.cm.curOp)return fn(e.cm,Ka)(e,n,s,i);if(n.to.line<e.first){Ho(e,n.text.length-1-(n.to.line-n.from.line));return}if(!(n.from.line>e.lastLine())){if(n.from.line<e.first){var a=n.text.length-1-(e.first-n.from.line);Ho(e,a),n={from:pe(e.first,0),to:pe(n.to.line+a,n.to.ch),text:[Xe(n.text)],origin:n.origin}}var h=e.lastLine();n.to.line>h&&(n={from:n.from,to:pe(h,Ve(e,h).text.length),text:[n.text[0]],origin:n.origin}),n.removed=_r(e,n.from,n.to),s||(s=ci(e,n)),e.cm?Il(e.cm,n,i):mr(e,n,i),$a(e,s,Ut),e.cantEdit&&Wo(e,pe(e.firstLine(),0))&&(e.cantEdit=!1)}}function Il(e,n,s){var i=e.doc,a=e.display,h=n.from,v=n.to,b=!1,_=h.line;e.options.lineWrapping||(_=E(xn(Ve(i,h.line))),i.iter(_,v.line+1,function(ne){if(ne==a.maxLine)return b=!0,!0})),i.sel.contains(n.from,n.to)>-1&&er(e),mr(i,n,s,qs(e)),e.options.lineWrapping||(i.iter(_,h.line+n.text.length,function(ne){var ve=it(ne);ve>a.maxLineLength&&(a.maxLine=ne,a.maxLineLength=ve,a.maxLineChanged=!0,b=!1)}),b&&(e.curOp.updateMaxLine=!0)),ki(i,h.line),Vs(e,400);var j=n.text.length-(v.line-h.line)-1;n.full?ar(e):h.line==v.line&&n.text.length==1&&!El(e.doc,n)?Ki(e,h.line,"text"):ar(e,h.line,v.line+1,j);var W=On(e,"changes"),G=On(e,"change");if(G||W){var ae={from:h,to:v,text:n.text,removed:n.removed,origin:n.origin};G&&Fn(e,"change",e,ae),W&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(ae)}e.display.selForContextMenu=null}function ra(e,n,s,i,a){var h;i||(i=s),Ue(i,s)<0&&(h=[i,s],s=h[0],i=h[1]),typeof n=="string"&&(n=e.splitLines(n)),na(e,{from:s,to:i,text:n,origin:a})}function Ga(e,n,s,i){s<e.line?e.line+=i:n<e.line&&(e.line=n,e.ch=0)}function pi(e,n,s,i){for(var a=0;a<e.length;++a){var h=e[a],v=!0;if(h.ranges){h.copied||(h=e[a]=h.deepCopy(),h.copied=!0);for(var b=0;b<h.ranges.length;b++)Ga(h.ranges[b].anchor,n,s,i),Ga(h.ranges[b].head,n,s,i);continue}for(var _=0;_<h.changes.length;++_){var j=h.changes[_];if(s<j.from.line)j.from=pe(j.from.line+i,j.from.ch),j.to=pe(j.to.line+i,j.to.ch);else if(n<=j.to.line){v=!1;break}}v||(e.splice(0,a+1),a=0)}}function Ya(e,n){var s=n.from.line,i=n.to.line,a=n.text.length-(i-s)-1;pi(e.done,s,i,a),pi(e.undone,s,i,a)}function Zi(e,n,s,i){var a=n,h=n;return typeof n=="number"?h=Ve(e,Sa(e,n)):a=E(n),a==null?null:(i(h,a)&&e.cm&&Ki(e.cm,a,s),h)}function hi(e){this.lines=e,this.parent=null;for(var n=0,s=0;s<e.length;++s)e[s].parent=this,n+=e[s].height;this.height=n}hi.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,n){for(var s=e,i=e+n;s<i;++s){var a=this.lines[s];this.height-=a.height,Cr(a),Fn(a,"delete")}this.lines.splice(e,n)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,n,s){this.height+=s,this.lines=this.lines.slice(0,e).concat(n).concat(this.lines.slice(e));for(var i=0;i<n.length;++i)n[i].parent=this},iterN:function(e,n,s){for(var i=e+n;e<i;++e)if(s(this.lines[e]))return!0}};function ia(e){this.children=e;for(var n=0,s=0,i=0;i<e.length;++i){var a=e[i];n+=a.chunkSize(),s+=a.height,a.parent=this}this.size=n,this.height=s,this.parent=null}ia.prototype={chunkSize:function(){return this.size},removeInner:function(e,n){this.size-=n;for(var s=0;s<this.children.length;++s){var i=this.children[s],a=i.chunkSize();if(e<a){var h=Math.min(n,a-e),v=i.height;if(i.removeInner(e,h),this.height-=v-i.height,a==h&&(this.children.splice(s--,1),i.parent=null),(n-=h)==0)break;e=0}else e-=a}if(this.size-n<25&&(this.children.length>1||!(this.children[0]instanceof hi))){var b=[];this.collapse(b),this.children=[new hi(b)],this.children[0].parent=this}},collapse:function(e){for(var n=0;n<this.children.length;++n)this.children[n].collapse(e)},insertInner:function(e,n,s){this.size+=n.length,this.height+=s;for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<=h){if(a.insertInner(e,n,s),a.lines&&a.lines.length>50){for(var v=a.lines.length%25+25,b=v;b<a.lines.length;){var _=new hi(a.lines.slice(b,b+=25));a.height-=_.height,this.children.splice(++i,0,_),_.parent=this}a.lines=a.lines.slice(0,v),this.maybeSpill()}break}e-=h}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var n=e.children.splice(e.children.length-5,5),s=new ia(n);if(e.parent){e.size-=s.size,e.height-=s.height;var a=Ge(e.parent.children,e);e.parent.children.splice(a+1,0,s)}else{var i=new ia(e.children);i.parent=e,e.children=[i,s],e=i}s.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,n,s){for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<h){var v=Math.min(n,h-e);if(a.iterN(e,v,s))return!0;if((n-=v)==0)break;e=0}else e-=h}}};var Ri=function(e,n,s){if(s)for(var i in s)s.hasOwnProperty(i)&&(this[i]=s[i]);this.doc=e,this.node=n};Ri.prototype.clear=function(){var e=this.doc.cm,n=this.line.widgets,s=this.line,i=E(s);if(!(i==null||!n)){for(var a=0;a<n.length;++a)n[a]==this&&n.splice(a--,1);n.length||(s.widgets=null);var h=Ui(this);zn(s,Math.max(0,s.height-h)),e&&(Pn(e,function(){ku(e,s,-h),Ki(e,i,"widget")}),Fn(e,"lineWidgetCleared",e,this,i))}},Ri.prototype.changed=function(){var e=this,n=this.height,s=this.doc.cm,i=this.line;this.height=null;var a=Ui(this)-n;a&&(he(this.doc,i)||zn(i,i.height+a),s&&Pn(s,function(){s.curOp.forceUpdate=!0,ku(s,i,a),Fn(s,"lineWidgetChanged",s,e,E(i))}))},vn(Ri);function ku(e,n,s){ze(n)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&vs(e,s)}function Su(e,n,s,i){var a=new Ri(e,s,i),h=e.cm;return h&&a.noHScroll&&(h.display.alignWidgets=!0),Zi(e,n,"widget",function(v){var b=v.widgets||(v.widgets=[]);if(a.insertAt==null?b.push(a):b.splice(Math.min(b.length,Math.max(0,a.insertAt)),0,a),a.line=v,h&&!he(e,v)){var _=ze(v)<e.scrollTop;zn(v,v.height+Ui(a)),_&&vs(h,a.height),h.curOp.forceUpdate=!0}return!0}),h&&Fn(h,"lineWidgetAdded",h,a,typeof n=="number"?n:E(n)),a}var cn=0,fi=function(e,n){this.lines=[],this.type=n,this.doc=e,this.id=++cn};fi.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,n=e&&!e.curOp;if(n&&ws(e),On(this,"clear")){var s=this.find();s&&Fn(this,"clear",s.from,s.to)}for(var i=null,a=null,h=0;h<this.lines.length;++h){var v=this.lines[h],b=si(v.markedSpans,this);e&&!this.collapsed?Ki(e,E(v),"text"):e&&(b.to!=null&&(a=E(v)),b.from!=null&&(i=E(v))),v.markedSpans=Fr(v.markedSpans,b),b.from==null&&this.collapsed&&!he(this.doc,v)&&e&&zn(v,ji(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var _=0;_<this.lines.length;++_){var j=xn(this.lines[_]),W=it(j);W>e.display.maxLineLength&&(e.display.maxLine=j,e.display.maxLineLength=W,e.display.maxLineChanged=!0)}i!=null&&e&&this.collapsed&&ar(e,i,a+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&Br(e.doc)),e&&Fn(e,"markerCleared",e,this,i,a),n&&Yr(e),this.parent&&this.parent.clear()}},fi.prototype.find=function(e,n){e==null&&this.type=="bookmark"&&(e=1);for(var s,i,a=0;a<this.lines.length;++a){var h=this.lines[a],v=si(h.markedSpans,this);if(v.from!=null&&(s=pe(n?h:E(h),v.from),e==-1))return s;if(v.to!=null&&(i=pe(n?h:E(h),v.to),e==1))return i}return s&&{from:s,to:i}},fi.prototype.changed=function(){var e=this,n=this.find(-1,!0),s=this,i=this.doc.cm;!n||!i||Pn(i,function(){var a=n.line,h=E(n.line),v=fl(i,h);if(v&&(ml(v),i.curOp.selectionChanged=i.curOp.forceUpdate=!0),i.curOp.updateMaxLine=!0,!he(s.doc,a)&&s.height!=null){var b=s.height;s.height=null;var _=Ui(s)-b;_&&zn(a,a.height+_)}Fn(i,"markerChanged",i,e)})},fi.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(!n.maybeHiddenMarkers||Ge(n.maybeHiddenMarkers,this)==-1)&&(n.maybeUnhiddenMarkers||(n.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},fi.prototype.detachLine=function(e){if(this.lines.splice(Ge(this.lines,e),1),!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(n.maybeHiddenMarkers||(n.maybeHiddenMarkers=[])).push(this)}},vn(fi);function Ns(e,n,s,i,a){if(i&&i.shared)return Ol(e,n,s,i,a);if(e.cm&&!e.cm.curOp)return fn(e.cm,Ns)(e,n,s,i,a);var h=new fi(e,a),v=Ue(n,s);if(i&&qe(i,h,!1),v>0||v==0&&h.clearWhenEmpty!==!1)return h;if(h.replacedWith&&(h.collapsed=!0,h.widgetNode=ee("span",[h.replacedWith],"CodeMirror-widget"),i.handleMouseEvents||h.widgetNode.setAttribute("cm-ignore-events","true"),i.insertLeft&&(h.widgetNode.insertLeft=!0)),h.collapsed){if(Us(e,n.line,n,s,h)||n.line!=s.line&&Us(e,s.line,n,s,h))throw new Error("Inserting collapsed marker partially overlapping an existing one");cs()}h.addToHistory&&Do(e,{from:n,to:s,origin:"markText"},e.sel,NaN);var b=n.line,_=e.cm,j;if(e.iter(b,s.line+1,function(G){_&&h.collapsed&&!_.options.lineWrapping&&xn(G)==_.display.maxLine&&(j=!0),h.collapsed&&b!=n.line&&zn(G,0),zs(G,new Vn(h,b==n.line?n.ch:null,b==s.line?s.ch:null),e.cm&&e.cm.curOp),++b}),h.collapsed&&e.iter(n.line,s.line+1,function(G){he(e,G)&&zn(G,0)}),h.clearOnEnter&&st(h,"beforeCursorEnter",function(){return h.clear()}),h.readOnly&&(Si(),(e.history.done.length||e.history.undone.length)&&e.clearHistory()),h.collapsed&&(h.id=++cn,h.atomic=!0),_){if(j&&(_.curOp.updateMaxLine=!0),h.collapsed)ar(_,n.line,s.line+1);else if(h.className||h.startStyle||h.endStyle||h.css||h.attributes||h.title)for(var W=n.line;W<=s.line;W++)Ki(_,W,"text");h.atomic&&Br(_.doc),Fn(_,"markerAdded",_,h)}return h}var sa=function(e,n){this.markers=e,this.primary=n;for(var s=0;s<e.length;++s)e[s].parent=this};sa.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();Fn(this,"clear")}},sa.prototype.find=function(e,n){return this.primary.find(e,n)},vn(sa);function Ol(e,n,s,i,a){i=qe(i),i.shared=!1;var h=[Ns(e,n,s,i,a)],v=h[0],b=i.widgetNode;return Ln(e,function(_){b&&(i.widgetNode=b.cloneNode(!0)),h.push(Ns(_,gt(_,n),gt(_,s),i,a));for(var j=0;j<_.linked.length;++j)if(_.linked[j].isParent)return;v=Xe(h)}),new sa(h,v)}function Dl(e){return e.findMarks(pe(e.first,0),e.clipPos(pe(e.lastLine())),function(n){return n.parent})}function aa(e,n){for(var s=0;s<n.length;s++){var i=n[s],a=i.find(),h=e.clipPos(a.from),v=e.clipPos(a.to);if(Ue(h,v)){var b=Ns(e,h,v,i.primary,i.primary.type);i.markers.push(b),b.parent=i}}}function mn(e){for(var n=function(i){var a=e[i],h=[a.primary.doc];Ln(a.primary.doc,function(_){return h.push(_)});for(var v=0;v<a.markers.length;v++){var b=a.markers[v];Ge(h,b.doc)==-1&&(b.parent=null,a.markers.splice(v--,1))}},s=0;s<e.length;s++)n(s)}var Un=0,It=function(e,n,s,i,a){if(!(this instanceof It))return new It(e,n,s,i,a);s==null&&(s=0),ia.call(this,[new hi([new Tt("",null)])]),this.first=s,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=s;var h=pe(s,0);this.sel=Wn(h),this.history=new Io(null),this.id=++Un,this.modeOption=n,this.lineSep=i,this.direction=a=="rtl"?"rtl":"ltr",this.extend=!1,typeof e=="string"&&(e=this.splitLines(e)),mr(this,{from:h,to:h,text:e}),Bn(this,Wn(h),Ut)};It.prototype=ge(ia.prototype,{constructor:It,iter:function(e,n,s){s?this.iterN(e-this.first,n-e,s):this.iterN(this.first,this.first+this.size,e)},insert:function(e,n){for(var s=0,i=0;i<n.length;++i)s+=n[i].height;this.insertInner(e-this.first,n,s)},remove:function(e,n){this.removeInner(e-this.first,n)},getValue:function(e){var n=Fi(this,this.first,this.first+this.size);return e===!1?n:n.join(e||this.lineSeparator())},setValue:bn(function(e){var n=pe(this.first,0),s=this.first+this.size-1;na(this,{from:n,to:pe(s,Ve(this,s).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Eo(this.cm,0,0),Bn(this,Wn(n),Ut)}),replaceRange:function(e,n,s,i){n=gt(this,n),s=s?gt(this,s):n,ra(this,e,n,s,i)},getRange:function(e,n,s){var i=_r(this,gt(this,e),gt(this,n));return s===!1?i:s===""?i.join(""):i.join(s||this.lineSeparator())},getLine:function(e){var n=this.getLineHandle(e);return n&&n.text},getLineHandle:function(e){if(xe(this,e))return Ve(this,e)},getLineNumber:function(e){return E(e)},getLineHandleVisualStart:function(e){return typeof e=="number"&&(e=Ve(this,e)),xn(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return gt(this,e)},getCursor:function(e){var n=this.sel.primary(),s;return e==null||e=="head"?s=n.head:e=="anchor"?s=n.anchor:e=="end"||e=="to"||e===!1?s=n.to():s=n.from(),s},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:bn(function(e,n,s){ea(this,gt(this,typeof e=="number"?pe(e,n||0):e),null,s)}),setSelection:bn(function(e,n,s){ea(this,gt(this,e),gt(this,n||e),s)}),extendSelection:bn(function(e,n,s){zo(this,gt(this,e),n&&gt(this,n),s)}),extendSelections:bn(function(e,n){Fo(this,_a(this,e),n)}),extendSelectionsBy:bn(function(e,n){var s=rt(this.sel.ranges,e);Fo(this,_a(this,s),n)}),setSelections:bn(function(e,n,s){if(e.length){for(var i=[],a=0;a<e.length;a++)i[a]=new Rt(gt(this,e[a].anchor),gt(this,e[a].head||e[a].anchor));n==null&&(n=Math.min(e.length-1,this.sel.primIndex)),Bn(this,Nr(this.cm,i,n),s)}}),addSelection:bn(function(e,n,s){var i=this.sel.ranges.slice(0);i.push(new Rt(gt(this,e),gt(this,n||e))),Bn(this,Nr(this.cm,i,i.length-1),s)}),getSelection:function(e){for(var n=this.sel.ranges,s,i=0;i<n.length;i++){var a=_r(this,n[i].from(),n[i].to());s=s?s.concat(a):a}return e===!1?s:s.join(e||this.lineSeparator())},getSelections:function(e){for(var n=[],s=this.sel.ranges,i=0;i<s.length;i++){var a=_r(this,s[i].from(),s[i].to());e!==!1&&(a=a.join(e||this.lineSeparator())),n[i]=a}return n},replaceSelection:function(e,n,s){for(var i=[],a=0;a<this.sel.ranges.length;a++)i[a]=e;this.replaceSelections(i,n,s||"+input")},replaceSelections:bn(function(e,n,s){for(var i=[],a=this.sel,h=0;h<a.ranges.length;h++){var v=a.ranges[h];i[h]={from:v.from(),to:v.to(),text:this.splitLines(e[h]),origin:s}}for(var b=n&&n!="end"&&Xs(this,i,n),_=i.length-1;_>=0;_--)na(this,i[_]);b?Al(this,b):this.cm&&Ks(this.cm)}),undo:bn(function(){di(this,"undo")}),redo:bn(function(){di(this,"redo")}),undoSelection:bn(function(){di(this,"undo",!0)}),redoSelection:bn(function(){di(this,"redo",!0)}),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,n=0,s=0,i=0;i<e.done.length;i++)e.done[i].ranges||++n;for(var a=0;a<e.undone.length;a++)e.undone[a].ranges||++s;return{undo:n,redo:s}},clearHistory:function(){var e=this;this.history=new Io(this.history),Ln(this,function(n){return n.history=e.history},!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Zs(this.history.done),undone:Zs(this.history.undone)}},setHistory:function(e){var n=this.history=new Io(this.history);n.done=Zs(e.done.slice(0),null,!0),n.undone=Zs(e.undone.slice(0),null,!0)},setGutterMarker:bn(function(e,n,s){return Zi(this,e,"gutter",function(i){var a=i.gutterMarkers||(i.gutterMarkers={});return a[n]=s,!s&&Ze(a)&&(i.gutterMarkers=null),!0})}),clearGutter:bn(function(e){var n=this;this.iter(function(s){s.gutterMarkers&&s.gutterMarkers[e]&&Zi(n,s,"gutter",function(){return s.gutterMarkers[e]=null,Ze(s.gutterMarkers)&&(s.gutterMarkers=null),!0})})}),lineInfo:function(e){var n;if(typeof e=="number"){if(!xe(this,e)||(n=e,e=Ve(this,e),!e))return null}else if(n=E(e),n==null)return null;return{line:n,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:bn(function(e,n,s){return Zi(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass";if(!i[a])i[a]=s;else{if(oe(s).test(i[a]))return!1;i[a]+=" "+s}return!0})}),removeLineClass:bn(function(e,n,s){return Zi(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass",h=i[a];if(h)if(s==null)i[a]=null;else{var v=h.match(oe(s));if(!v)return!1;var b=v.index+v[0].length;i[a]=h.slice(0,v.index)+(!v.index||b==h.length?"":" ")+h.slice(b)||null}else return!1;return!0})}),addLineWidget:bn(function(e,n,s){return Su(this,e,n,s)}),removeLineWidget:function(e){e.clear()},markText:function(e,n,s){return Ns(this,gt(this,e),gt(this,n),s,s&&s.type||"range")},setBookmark:function(e,n){var s={replacedWith:n&&(n.nodeType==null?n.widget:n),insertLeft:n&&n.insertLeft,clearWhenEmpty:!1,shared:n&&n.shared,handleMouseEvents:n&&n.handleMouseEvents};return e=gt(this,e),Ns(this,e,e,s,"bookmark")},findMarksAt:function(e){e=gt(this,e);var n=[],s=Ve(this,e.line).markedSpans;if(s)for(var i=0;i<s.length;++i){var a=s[i];(a.from==null||a.from<=e.ch)&&(a.to==null||a.to>=e.ch)&&n.push(a.marker.parent||a.marker)}return n},findMarks:function(e,n,s){e=gt(this,e),n=gt(this,n);var i=[],a=e.line;return this.iter(e.line,n.line+1,function(h){var v=h.markedSpans;if(v)for(var b=0;b<v.length;b++){var _=v[b];!(_.to!=null&&a==e.line&&e.ch>=_.to||_.from==null&&a!=e.line||_.from!=null&&a==n.line&&_.from>=n.ch)&&(!s||s(_.marker))&&i.push(_.marker.parent||_.marker)}++a}),i},getAllMarks:function(){var e=[];return this.iter(function(n){var s=n.markedSpans;if(s)for(var i=0;i<s.length;++i)s[i].from!=null&&e.push(s[i].marker)}),e},posFromIndex:function(e){var n,s=this.first,i=this.lineSeparator().length;return this.iter(function(a){var h=a.text.length+i;if(h>e)return n=e,!0;e-=h,++s}),gt(this,pe(s,n))},indexFromPos:function(e){e=gt(this,e);var n=e.ch;if(e.line<this.first||e.ch<0)return 0;var s=this.lineSeparator().length;return this.iter(this.first,e.line,function(i){n+=i.text.length+s}),n},copy:function(e){var n=new It(Fi(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return n.scrollTop=this.scrollTop,n.scrollLeft=this.scrollLeft,n.sel=this.sel,n.extend=!1,e&&(n.history.undoDepth=this.history.undoDepth,n.setHistory(this.getHistory())),n},linkedDoc:function(e){e||(e={});var n=this.first,s=this.first+this.size;e.from!=null&&e.from>n&&(n=e.from),e.to!=null&&e.to<s&&(s=e.to);var i=new It(Fi(this,n,s),e.mode||this.modeOption,n,this.lineSep,this.direction);return e.sharedHist&&(i.history=this.history),(this.linked||(this.linked=[])).push({doc:i,sharedHist:e.sharedHist}),i.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],aa(i,Dl(this)),i},unlinkDoc:function(e){if(e instanceof tn&&(e=e.doc),this.linked)for(var n=0;n<this.linked.length;++n){var s=this.linked[n];if(s.doc==e){this.linked.splice(n,1),e.unlinkDoc(this),mn(Dl(this));break}}if(e.history==this.history){var i=[e.id];Ln(e,function(a){return i.push(a.id)},!0),e.history=new Io(null),e.history.done=Zs(this.history.done,i),e.history.undone=Zs(this.history.undone,i)}},iterLinkedDocs:function(e){Ln(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):Dn(e)},lineSeparator:function(){return this.lineSep||`
`},setDirection:bn(function(e){e!="rtl"&&(e="ltr"),e!=this.direction&&(this.direction=e,this.iter(function(n){return n.order=null}),this.cm&&Wc(this.cm))})}),It.prototype.eachLine=It.prototype.iter;var Bo=0;function Uo(e){var n=this;if(nr(n),!(Vt(n,e)||qi(n.display,e))){Qt(e),w&&(Bo=+new Date);var s=gs(n,e,!0),i=e.dataTransfer.files;if(!(!s||n.isReadOnly()))if(i&&i.length&&window.FileReader&&window.File)for(var a=i.length,h=Array(a),v=0,b=function(){++v==a&&fn(n,function(){s=gt(n.doc,s);var ne={from:s,to:s,text:n.doc.splitLines(h.filter(function(ve){return ve!=null}).join(n.doc.lineSeparator())),origin:"paste"};na(n.doc,ne),Al(n.doc,Wn(gt(n.doc,s),gt(n.doc,Hn(ne))))})()},_=function(ne,ve){if(n.options.allowDropFileTypes&&Ge(n.options.allowDropFileTypes,ne.type)==-1){b();return}var Ce=new FileReader;Ce.onerror=function(){return b()},Ce.onload=function(){var Le=Ce.result;if(/[\x00-\x08\x0e-\x1f]{2}/.test(Le)){b();return}h[ve]=Le,b()},Ce.readAsText(ne)},j=0;j<i.length;j++)_(i[j],j);else{if(n.state.draggingText&&n.doc.sel.contains(s)>-1){n.state.draggingText(e),setTimeout(function(){return n.display.input.focus()},20);return}try{var W=e.dataTransfer.getData("Text");if(W){var G;if(n.state.draggingText&&!n.state.draggingText.copy&&(G=n.listSelections()),$a(n.doc,Wn(s,s)),G)for(var ae=0;ae<G.length;++ae)ra(n.doc,"",G[ae].anchor,G[ae].head,"drag");n.replaceSelection(W,"around","paste"),n.display.input.focus()}}catch{}}}}function qo(e,n){if(w&&(!e.state.draggingText||+new Date-Bo<100)){hr(n);return}if(!(Vt(e,n)||qi(e.display,n))&&(n.dataTransfer.setData("Text",e.getSelection()),n.dataTransfer.effectAllowed="copyMove",n.dataTransfer.setDragImage&&!U)){var s=L("img",null,null,"position: fixed; left: 0; top: 0;");s.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",H&&(s.width=s.height=1,e.display.wrapper.appendChild(s),s._top=s.offsetTop),n.dataTransfer.setDragImage(s,0,0),H&&s.parentNode.removeChild(s)}}function bp(e,n){var s=gs(e,n);if(s){var i=document.createDocumentFragment();jo(e,s,i),e.display.dragCursor||(e.display.dragCursor=L("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),be(e.display.dragCursor,i)}}function nr(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function Ml(e){if(document.getElementsByClassName){for(var n=document.getElementsByClassName("CodeMirror"),s=[],i=0;i<n.length;i++){var a=n[i].CodeMirror;a&&s.push(a)}s.length&&s[0].operation(function(){for(var h=0;h<s.length;h++)e(s[h])})}}var zl=!1;function _u(){zl||(Ii(),zl=!0)}function Ii(){var e;st(window,"resize",function(){e==null&&(e=setTimeout(function(){e=null,Ml(Jr)},100))}),st(window,"blur",function(){return Ml(Ht)})}function Jr(e){var n=e.display;n.cachedCharWidth=n.cachedTextHeight=n.cachedPaddingH=null,n.scrollbarsClipped=!1,e.setSize()}for(var Xr={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},oa=0;oa<10;oa++)Xr[oa+48]=Xr[oa+96]=String(oa);for(var Va=65;Va<=90;Va++)Xr[Va]=String.fromCharCode(Va);for(var Ja=1;Ja<=12;Ja++)Xr[Ja+111]=Xr[Ja+63235]="F"+Ja;var Oi={};Oi.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},Oi.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},Oi.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},Oi.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},Oi.default=q?Oi.macDefault:Oi.pcDefault;function qc(e){var n=e.split(/-(?!$)/);e=n[n.length-1];for(var s,i,a,h,v=0;v<n.length-1;v++){var b=n[v];if(/^(cmd|meta|m)$/i.test(b))h=!0;else if(/^a(lt)?$/i.test(b))s=!0;else if(/^(c|ctrl|control)$/i.test(b))i=!0;else if(/^s(hift)?$/i.test(b))a=!0;else throw new Error("Unrecognized modifier name: "+b)}return s&&(e="Alt-"+e),i&&(e="Ctrl-"+e),h&&(e="Cmd-"+e),a&&(e="Shift-"+e),e}function $c(e){var n={};for(var s in e)if(e.hasOwnProperty(s)){var i=e[s];if(/^(name|fallthrough|(de|at)tach)$/.test(s))continue;if(i=="..."){delete e[s];continue}for(var a=rt(s.split(" "),qc),h=0;h<a.length;h++){var v=void 0,b=void 0;h==a.length-1?(b=a.join(" "),v=i):(b=a.slice(0,h+1).join(" "),v="...");var _=n[b];if(!_)n[b]=v;else if(_!=v)throw new Error("Inconsistent bindings for "+b)}delete e[s]}for(var j in n)e[j]=n[j];return e}function la(e,n,s,i){n=Es(n);var a=n.call?n.call(e,i):n[e];if(a===!1)return"nothing";if(a==="...")return"multi";if(a!=null&&s(a))return"handled";if(n.fallthrough){if(Object.prototype.toString.call(n.fallthrough)!="[object Array]")return la(e,n.fallthrough,s,i);for(var h=0;h<n.fallthrough.length;h++){var v=la(e,n.fallthrough[h],s,i);if(v)return v}}}function Cu(e){var n=typeof e=="string"?e:Xr[e.keyCode];return n=="Ctrl"||n=="Alt"||n=="Shift"||n=="Mod"}function ju(e,n,s){var i=e;return n.altKey&&i!="Alt"&&(e="Alt-"+e),(Pe?n.metaKey:n.ctrlKey)&&i!="Ctrl"&&(e="Ctrl-"+e),(Pe?n.ctrlKey:n.metaKey)&&i!="Mod"&&(e="Cmd-"+e),!s&&n.shiftKey&&i!="Shift"&&(e="Shift-"+e),e}function Tu(e,n){if(H&&e.keyCode==34&&e.char)return!1;var s=Xr[e.keyCode];return s==null||e.altGraphKey?!1:(e.keyCode==3&&e.code&&(s=e.code),ju(s,e,n))}function Es(e){return typeof e=="string"?Oi[e]:e}function ua(e,n){for(var s=e.doc.sel.ranges,i=[],a=0;a<s.length;a++){for(var h=n(s[a]);i.length&&Ue(h.from,Xe(i).to)<=0;){var v=i.pop();if(Ue(v.from,h.from)<0){h.from=v.from;break}}i.push(h)}Pn(e,function(){for(var b=i.length-1;b>=0;b--)ra(e.doc,"",i[b].from,i[b].to,"+delete");Ks(e)})}function Xa(e,n,s){var i=Kt(e.text,n+s,s);return i<0||i>e.text.length?null:i}function Qa(e,n,s){var i=Xa(e,n.ch,s);return i==null?null:new pe(n.line,i,s<0?"after":"before")}function Fl(e,n,s,i,a){if(e){n.doc.direction=="rtl"&&(a=-a);var h=kt(s,n.doc.direction);if(h){var v=a<0?Xe(h):h[0],b=a<0==(v.level==1),_=b?"after":"before",j;if(v.level>0||n.doc.direction=="rtl"){var W=Ci(n,s);j=a<0?s.text.length-1:0;var G=Tr(n,W,j).top;j=Nn(function(ae){return Tr(n,W,ae).top==G},a<0==(v.level==1)?v.from:v.to-1,j),_=="before"&&(j=Xa(s,j,1))}else j=a<0?v.to:v.from;return new pe(i,j,_)}}return new pe(i,a<0?s.text.length:0,a<0?"before":"after")}function Nu(e,n,s,i){var a=kt(n,e.doc.direction);if(!a)return Qa(n,s,i);s.ch>=n.text.length?(s.ch=n.text.length,s.sticky="before"):s.ch<=0&&(s.ch=0,s.sticky="after");var h=Ar(a,s.ch,s.sticky),v=a[h];if(e.doc.direction=="ltr"&&v.level%2==0&&(i>0?v.to>s.ch:v.from<s.ch))return Qa(n,s,i);var b=function(je,He){return Xa(n,je instanceof pe?je.ch:je,He)},_,j=function(je){return e.options.lineWrapping?(_=_||Ci(e,n),hu(e,n,_,je)):{begin:0,end:n.text.length}},W=j(s.sticky=="before"?b(s,-1):s.ch);if(e.doc.direction=="rtl"||v.level==1){var G=v.level==1==i<0,ae=b(s,G?1:-1);if(ae!=null&&(G?ae<=v.to&&ae<=W.end:ae>=v.from&&ae>=W.begin)){var ne=G?"before":"after";return new pe(s.line,ae,ne)}}var ve=function(je,He,Me){for(var Ye=function(Et,qn){return qn?new pe(s.line,b(Et,1),"before"):new pe(s.line,Et,"after")};je>=0&&je<a.length;je+=He){var pt=a[je],Je=He>0==(pt.level!=1),_t=Je?Me.begin:b(Me.end,-1);if(pt.from<=_t&&_t<pt.to||(_t=Je?pt.from:b(pt.to,-1),Me.begin<=_t&&_t<Me.end))return Ye(_t,Je)}},Ce=ve(h+i,i,W);if(Ce)return Ce;var Le=i>0?W.end:b(W.begin,-1);return Le!=null&&!(i>0&&Le==n.text.length)&&(Ce=ve(i>0?0:a.length-1,i,j(Le)),Ce)?Ce:null}var Za={selectAll:Qi,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),Ut)},killLine:function(e){return ua(e,function(n){if(n.empty()){var s=Ve(e.doc,n.head.line).text.length;return n.head.ch==s&&n.head.line<e.lastLine()?{from:n.head,to:pe(n.head.line+1,0)}:{from:n.head,to:pe(n.head.line,s)}}else return{from:n.from(),to:n.to()}})},deleteLine:function(e){return ua(e,function(n){return{from:pe(n.from().line,0),to:gt(e.doc,pe(n.to().line+1,0))}})},delLineLeft:function(e){return ua(e,function(n){return{from:pe(n.from().line,0),to:n.from()}})},delWrappedLineLeft:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return{from:i,to:n.from()}})},delWrappedLineRight:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div");return{from:n.from(),to:i}})},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(pe(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(pe(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy(function(n){return Eu(e,n.head.line)},{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy(function(n){return Pu(e,n.head)},{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy(function(n){return Kc(e,n.head.line)},{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div")},tt)},goLineLeft:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:0,top:s},"div")},tt)},goLineLeftSmart:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return i.ch<e.getLine(i.line).search(/\S/)?Pu(e,n.head):i},tt)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("	")},insertSoftTab:function(e){for(var n=[],s=e.listSelections(),i=e.options.tabSize,a=0;a<s.length;a++){var h=s[a].from(),v=Ie(e.getLine(h.line),h.ch,i);n.push(ct(i-v%i))}e.replaceSelections(n)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return Pn(e,function(){for(var n=e.listSelections(),s=[],i=0;i<n.length;i++)if(n[i].empty()){var a=n[i].head,h=Ve(e.doc,a.line).text;if(h){if(a.ch==h.length&&(a=new pe(a.line,a.ch-1)),a.ch>0)a=new pe(a.line,a.ch+1),e.replaceRange(h.charAt(a.ch-1)+h.charAt(a.ch-2),pe(a.line,a.ch-2),a,"+transpose");else if(a.line>e.doc.first){var v=Ve(e.doc,a.line-1).text;v&&(a=new pe(a.line,1),e.replaceRange(h.charAt(0)+e.doc.lineSeparator()+v.charAt(v.length-1),pe(a.line-1,v.length-1),a,"+transpose"))}}s.push(new Rt(a,a))}e.setSelections(s)})},newlineAndIndent:function(e){return Pn(e,function(){for(var n=e.listSelections(),s=n.length-1;s>=0;s--)e.replaceRange(e.doc.lineSeparator(),n[s].anchor,n[s].head,"+input");n=e.listSelections();for(var i=0;i<n.length;i++)e.indentLine(n[i].from().line,null,!0);Ks(e)})},openLine:function(e){return e.replaceSelection(`
`,"start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function Eu(e,n){var s=Ve(e.doc,n),i=xn(s);return i!=s&&(n=E(i)),Fl(!0,e,i,n,1)}function Kc(e,n){var s=Ve(e.doc,n),i=vo(s);return i!=s&&(n=E(i)),Fl(!0,e,s,n,-1)}function Pu(e,n){var s=Eu(e,n.line),i=Ve(e.doc,s.line),a=kt(i,e.doc.direction);if(!a||a[0].level==0){var h=Math.max(s.ch,i.text.search(/\S/)),v=n.line==s.line&&n.ch<=h&&n.ch;return pe(s.line,v?0:h,s.sticky)}return s}function eo(e,n,s){if(typeof n=="string"&&(n=Za[n],!n))return!1;e.display.input.ensurePolled();var i=e.display.shift,a=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),s&&(e.display.shift=!1),a=n(e)!=Yt}finally{e.display.shift=i,e.state.suppressEdits=!1}return a}function Gc(e,n,s){for(var i=0;i<e.state.keyMaps.length;i++){var a=la(n,e.state.keyMaps[i],s,e);if(a)return a}return e.options.extraKeys&&la(n,e.options.extraKeys,s,e)||la(n,e.options.keyMap,s,e)}var Yc=new et;function to(e,n,s,i){var a=e.state.keySeq;if(a){if(Cu(n))return"handled";if(/\'$/.test(n)?e.state.keySeq=null:Yc.set(50,function(){e.state.keySeq==a&&(e.state.keySeq=null,e.display.input.reset())}),Vc(e,a+" "+n,s,i))return!0}return Vc(e,n,s,i)}function Vc(e,n,s,i){var a=Gc(e,n,i);return a=="multi"&&(e.state.keySeq=n),a=="handled"&&Fn(e,"keyHandled",e,n,s),(a=="handled"||a=="multi")&&(Qt(s),$s(e)),!!a}function Lu(e,n){var s=Tu(n,!0);return s?n.shiftKey&&!e.state.keySeq?to(e,"Shift-"+s,n,function(i){return eo(e,i,!0)})||to(e,s,n,function(i){if(typeof i=="string"?/^go[A-Z]/.test(i):i.motion)return eo(e,i)}):to(e,s,n,function(i){return eo(e,i)}):!1}function wp(e,n,s){return to(e,"'"+s+"'",n,function(i){return eo(e,i,!0)})}var Au=null;function Ru(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&(n.curOp.focus=P(Ae(n)),!Vt(n,e))){w&&S<11&&e.keyCode==27&&(e.returnValue=!1);var s=e.keyCode;n.display.shift=s==16||e.shiftKey;var i=Lu(n,e);H&&(Au=i?s:null,!i&&s==88&&!Os&&(q?e.metaKey:e.ctrlKey)&&n.replaceSelection("",null,"cut")),m&&!q&&!i&&s==46&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),s==18&&!/\bCodeMirror-crosshair\b/.test(n.display.lineDiv.className)&&Jc(n)}}function Jc(e){var n=e.display.lineDiv;M(n,"CodeMirror-crosshair");function s(i){(i.keyCode==18||!i.altKey)&&(Fe(n,"CodeMirror-crosshair"),nn(document,"keyup",s),nn(document,"mouseover",s))}st(document,"keyup",s),st(document,"mouseover",s)}function Iu(e){e.keyCode==16&&(this.doc.sel.shift=!1),Vt(this,e)}function $o(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&!(qi(n.display,e)||Vt(n,e)||e.ctrlKey&&!e.altKey||q&&e.metaKey)){var s=e.keyCode,i=e.charCode;if(H&&s==Au){Au=null,Qt(e);return}if(!(H&&(!e.which||e.which<10)&&Lu(n,e))){var a=String.fromCharCode(i??s);a!="\b"&&(wp(n,e,a)||n.display.input.onKeyPress(e))}}}var kp=400,Ou=function(e,n,s){this.time=e,this.pos=n,this.button=s};Ou.prototype.compare=function(e,n,s){return this.time+kp>e&&Ue(n,this.pos)==0&&s==this.button};var Ko,gr;function Du(e,n){var s=+new Date;return gr&&gr.compare(s,e,n)?(Ko=gr=null,"triple"):Ko&&Ko.compare(s,e,n)?(gr=new Ou(s,e,n),Ko=null,"double"):(Ko=new Ou(s,e,n),gr=null,"single")}function Go(e){var n=this,s=n.display;if(!(Vt(n,e)||s.activeTouch&&s.input.supportsTouch())){if(s.input.ensurePolled(),s.shift=e.shiftKey,qi(s,e)){T||(s.scroller.draggable=!1,setTimeout(function(){return s.scroller.draggable=!0},100));return}if(!Wl(n,e)){var i=gs(n,e),a=Yn(e),h=i?Du(i,a):"single";Te(n).focus(),a==1&&n.state.selectingText&&n.state.selectingText(e),!(i&&Xc(n,a,i,h,e))&&(a==1?i?Zc(n,i,h,e):vi(e)==s.scroller&&Qt(e):a==2?(i&&zo(n.doc,i),setTimeout(function(){return s.input.focus()},20)):a==3&&(we?n.display.input.onContextMenu(e):Sl(n)))}}}function Xc(e,n,s,i,a){var h="Click";return i=="double"?h="Double"+h:i=="triple"&&(h="Triple"+h),h=(n==1?"Left":n==2?"Middle":"Right")+h,to(e,ju(h,a),a,function(v){if(typeof v=="string"&&(v=Za[v]),!v)return!1;var b=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),b=v(e,s)!=Yt}finally{e.state.suppressEdits=!1}return b})}function Qc(e,n,s){var i=e.getOption("configureMouse"),a=i?i(e,n,s):{};if(a.unit==null){var h=ce?s.shiftKey&&s.metaKey:s.altKey;a.unit=h?"rectangle":n=="single"?"char":n=="double"?"word":"line"}return(a.extend==null||e.doc.extend)&&(a.extend=e.doc.extend||s.shiftKey),a.addNew==null&&(a.addNew=q?s.metaKey:s.ctrlKey),a.moveOnDrag==null&&(a.moveOnDrag=!(q?s.altKey:s.ctrlKey)),a}function Zc(e,n,s,i){w?setTimeout(Oe(Oc,e),0):e.curOp.focus=P(Ae(e));var a=Qc(e,s,i),h=e.doc.sel,v;e.options.dragDrop&&wa&&!e.isReadOnly()&&s=="single"&&(v=h.contains(n))>-1&&(Ue((v=h.ranges[v]).from(),n)<0||n.xRel>0)&&(Ue(v.to(),n)>0||n.xRel<0)?Mu(e,i,n,a):zu(e,i,n,a)}function Mu(e,n,s,i){var a=e.display,h=!1,v=fn(e,function(j){T&&(a.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:Sl(e)),nn(a.wrapper.ownerDocument,"mouseup",v),nn(a.wrapper.ownerDocument,"mousemove",b),nn(a.scroller,"dragstart",_),nn(a.scroller,"drop",v),h||(Qt(j),i.addNew||zo(e.doc,s,null,null,i.extend),T&&!U||w&&S==9?setTimeout(function(){a.wrapper.ownerDocument.body.focus({preventScroll:!0}),a.input.focus()},20):a.input.focus())}),b=function(j){h=h||Math.abs(n.clientX-j.clientX)+Math.abs(n.clientY-j.clientY)>=10},_=function(){return h=!0};T&&(a.scroller.draggable=!0),e.state.draggingText=v,v.copy=!i.moveOnDrag,st(a.wrapper.ownerDocument,"mouseup",v),st(a.wrapper.ownerDocument,"mousemove",b),st(a.scroller,"dragstart",_),st(a.scroller,"drop",v),e.state.delayingBlurEvent=!0,setTimeout(function(){return a.input.focus()},20),a.scroller.dragDrop&&a.scroller.dragDrop()}function ca(e,n,s){if(s=="char")return new Rt(n,n);if(s=="word")return e.findWordAt(n);if(s=="line")return new Rt(pe(n.line,0),gt(e.doc,pe(n.line+1,0)));var i=s(e,n);return new Rt(i.from,i.to)}function zu(e,n,s,i){w&&Sl(e);var a=e.display,h=e.doc;Qt(n);var v,b,_=h.sel,j=_.ranges;if(i.addNew&&!i.extend?(b=h.sel.contains(s),b>-1?v=j[b]:v=new Rt(s,s)):(v=h.sel.primary(),b=h.sel.primIndex),i.unit=="rectangle")i.addNew||(v=new Rt(s,s)),s=gs(e,n,!0,!0),b=-1;else{var W=ca(e,s,i.unit);i.extend?v=Cs(v,W.anchor,W.head,i.extend):v=W}i.addNew?b==-1?(b=j.length,Bn(h,Nr(e,j.concat([v]),b),{scroll:!1,origin:"*mouse"})):j.length>1&&j[b].empty()&&i.unit=="char"&&!i.extend?(Bn(h,Nr(e,j.slice(0,b).concat(j.slice(b+1)),0),{scroll:!1,origin:"*mouse"}),_=h.sel):qa(h,b,v,jt):(b=0,Bn(h,new Xn([v],0),jt),_=h.sel);var G=s;function ae(Me){if(Ue(G,Me)!=0)if(G=Me,i.unit=="rectangle"){for(var Ye=[],pt=e.options.tabSize,Je=Ie(Ve(h,s.line).text,s.ch,pt),_t=Ie(Ve(h,Me.line).text,Me.ch,pt),Et=Math.min(Je,_t),qn=Math.max(Je,_t),an=Math.min(s.line,Me.line),vr=Math.min(e.lastLine(),Math.max(s.line,Me.line));an<=vr;an++){var ur=Ve(h,an).text,wn=nt(ur,Et,pt);Et==qn?Ye.push(new Rt(pe(an,wn),pe(an,wn))):ur.length>wn&&Ye.push(new Rt(pe(an,wn),pe(an,nt(ur,qn,pt))))}Ye.length||Ye.push(new Rt(s,s)),Bn(h,Nr(e,_.ranges.slice(0,b).concat(Ye),b),{origin:"*mouse",scroll:!1}),e.scrollIntoView(Me)}else{var xr=v,jn=ca(e,Me,i.unit),kn=xr.anchor,Dt;Ue(jn.anchor,kn)>0?(Dt=jn.head,kn=zr(xr.from(),jn.anchor)):(Dt=jn.anchor,kn=hn(xr.to(),jn.head));var ft=_.ranges.slice(0);ft[b]=Fu(e,new Rt(gt(h,kn),Dt)),Bn(h,Nr(e,ft,b),jt)}}var ne=a.wrapper.getBoundingClientRect(),ve=0;function Ce(Me){var Ye=++ve,pt=gs(e,Me,!0,i.unit=="rectangle");if(pt)if(Ue(pt,G)!=0){e.curOp.focus=P(Ae(e)),ae(pt);var Je=ys(a,h);(pt.line>=Je.to||pt.line<Je.from)&&setTimeout(fn(e,function(){ve==Ye&&Ce(Me)}),150)}else{var _t=Me.clientY<ne.top?-20:Me.clientY>ne.bottom?20:0;_t&&setTimeout(fn(e,function(){ve==Ye&&(a.scroller.scrollTop+=_t,Ce(Me))}),50)}}function Le(Me){e.state.selectingText=!1,ve=1/0,Me&&(Qt(Me),a.input.focus()),nn(a.wrapper.ownerDocument,"mousemove",je),nn(a.wrapper.ownerDocument,"mouseup",He),h.history.lastSelOrigin=null}var je=fn(e,function(Me){Me.buttons===0||!Yn(Me)?Le(Me):Ce(Me)}),He=fn(e,Le);e.state.selectingText=He,st(a.wrapper.ownerDocument,"mousemove",je),st(a.wrapper.ownerDocument,"mouseup",He)}function Fu(e,n){var s=n.anchor,i=n.head,a=Ve(e.doc,s.line);if(Ue(s,i)==0&&s.sticky==i.sticky)return n;var h=kt(a);if(!h)return n;var v=Ar(h,s.ch,s.sticky),b=h[v];if(b.from!=s.ch&&b.to!=s.ch)return n;var _=v+(b.from==s.ch==(b.level!=1)?0:1);if(_==0||_==h.length)return n;var j;if(i.line!=s.line)j=(i.line-s.line)*(e.doc.direction=="ltr"?1:-1)>0;else{var W=Ar(h,i.ch,i.sticky),G=W-v||(i.ch-s.ch)*(b.level==1?-1:1);W==_-1||W==_?j=G<0:j=G>0}var ae=h[_+(j?-1:0)],ne=j==(ae.level==1),ve=ne?ae.from:ae.to,Ce=ne?"after":"before";return s.ch==ve&&s.sticky==Ce?n:new Rt(new pe(s.line,ve,Ce),i)}function ed(e,n,s,i){var a,h;if(n.touches)a=n.touches[0].clientX,h=n.touches[0].clientY;else try{a=n.clientX,h=n.clientY}catch{return!1}if(a>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;i&&Qt(n);var v=e.display,b=v.lineDiv.getBoundingClientRect();if(h>b.bottom||!On(e,s))return un(n);h-=b.top-v.viewOffset;for(var _=0;_<e.display.gutterSpecs.length;++_){var j=v.gutters.childNodes[_];if(j&&j.getBoundingClientRect().right>=a){var W=K(e.doc,h),G=e.display.gutterSpecs[_];return zt(e,s,e,W,G.className,n),un(n)}}}function Wl(e,n){return ed(e,n,"gutterClick",!0)}function Wu(e,n){qi(e.display,n)||td(e,n)||Vt(e,n,"contextmenu")||we||e.display.input.onContextMenu(n)}function td(e,n){return On(e,"gutterContextMenu")?ed(e,n,"gutterContextMenu",!1):!1}function Hu(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),La(e)}var da={toString:function(){return"CodeMirror.Init"}},nd={},rr={};function yr(e){var n=e.optionHandlers;function s(i,a,h,v){e.defaults[i]=a,h&&(n[i]=v?function(b,_,j){j!=da&&h(b,_,j)}:h)}e.defineOption=s,e.Init=da,s("value","",function(i,a){return i.setValue(a)},!0),s("mode",null,function(i,a){i.doc.modeOption=a,Nl(i)},!0),s("indentUnit",2,Nl,!0),s("indentWithTabs",!1),s("smartIndent",!0),s("tabSize",4,function(i){Qs(i),La(i),ar(i)},!0),s("lineSeparator",null,function(i,a){if(i.doc.lineSep=a,!!a){var h=[],v=i.doc.first;i.doc.iter(function(_){for(var j=0;;){var W=_.text.indexOf(a,j);if(W==-1)break;j=W+a.length,h.push(pe(v,W))}v++});for(var b=h.length-1;b>=0;b--)ra(i.doc,a,h[b],pe(h[b].line,h[b].ch+a.length))}}),s("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,function(i,a,h){i.state.specialChars=new RegExp(a.source+(a.test("	")?"":"|	"),"g"),h!=da&&i.refresh()}),s("specialCharPlaceholder",tp,function(i){return i.refresh()},!0),s("electricChars",!0),s("inputStyle",$?"contenteditable":"textarea",function(){throw new Error("inputStyle can not (yet) be changed in a running editor")},!0),s("spellcheck",!1,function(i,a){return i.getInputField().spellcheck=a},!0),s("autocorrect",!1,function(i,a){return i.getInputField().autocorrect=a},!0),s("autocapitalize",!1,function(i,a){return i.getInputField().autocapitalize=a},!0),s("rtlMoveVisually",!V),s("wholeLineUpdateBefore",!0),s("theme","default",function(i){Hu(i),Hr(i)},!0),s("keyMap","default",function(i,a,h){var v=Es(a),b=h!=da&&Es(h);b&&b.detach&&b.detach(i,v),v.attach&&v.attach(i,b||null)}),s("extraKeys",null),s("configureMouse",null),s("lineWrapping",!1,id,!0),s("gutters",[],function(i,a){i.display.gutterSpecs=Wa(a,i.options.lineNumbers),Hr(i)},!0),s("fixedGutter",!0,function(i,a){i.display.gutters.style.left=a?Ia(i.display)+"px":"0",i.refresh()},!0),s("coverGutterNextToScrollbar",!1,function(i){return Ys(i)},!0),s("scrollbarStyle","native",function(i){jl(i),Ys(i),i.display.scrollbars.setScrollTop(i.doc.scrollTop),i.display.scrollbars.setScrollLeft(i.doc.scrollLeft)},!0),s("lineNumbers",!1,function(i,a){i.display.gutterSpecs=Wa(i.options.gutters,a),Hr(i)},!0),s("firstLineNumber",1,Hr,!0),s("lineNumberFormatter",function(i){return i},Hr,!0),s("showCursorWhenSelecting",!1,Gr,!0),s("resetSelectionOnContextMenu",!0),s("lineWiseCopyCut",!0),s("pasteLinesPerSelection",!0),s("selectionsMayTouch",!1),s("readOnly",!1,function(i,a){a=="nocursor"&&(Ht(i),i.display.input.blur()),i.display.input.readOnlyChanged(a)}),s("screenReaderLabel",null,function(i,a){a=a===""?null:a,i.display.input.screenReaderLabelChanged(a)}),s("disableInput",!1,function(i,a){a||i.display.input.reset()},!0),s("dragDrop",!0,rd),s("allowDropFileTypes",null),s("cursorBlinkRate",530),s("cursorScrollMargin",0),s("cursorHeight",1,Gr,!0),s("singleCursorHeightPerLine",!0,Gr,!0),s("workTime",100),s("workDelay",100),s("flattenSpans",!0,Qs,!0),s("addModeClass",!1,Qs,!0),s("pollInterval",100),s("undoDepth",200,function(i,a){return i.doc.history.undoDepth=a}),s("historyEventDelay",1250),s("viewportMargin",10,function(i){return i.refresh()},!0),s("maxHighlightLength",1e4,Qs,!0),s("moveInputWithCursor",!0,function(i,a){a||i.display.input.resetPosition()}),s("tabindex",null,function(i,a){return i.display.input.getField().tabIndex=a||""}),s("autofocus",null),s("direction","ltr",function(i,a){return i.doc.setDirection(a)},!0),s("phrases",null)}function rd(e,n,s){var i=s&&s!=da;if(!n!=!i){var a=e.display.dragFunctions,h=n?st:nn;h(e.display.scroller,"dragstart",a.start),h(e.display.scroller,"dragenter",a.enter),h(e.display.scroller,"dragover",a.over),h(e.display.scroller,"dragleave",a.leave),h(e.display.scroller,"drop",a.drop)}}function id(e){e.options.lineWrapping?(M(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(Fe(e.display.wrapper,"CodeMirror-wrap"),ut(e)),_o(e),ar(e),La(e),setTimeout(function(){return Ys(e)},100)}function tn(e,n){var s=this;if(!(this instanceof tn))return new tn(e,n);this.options=n=n?qe(n):{},qe(nd,n,!1);var i=n.value;typeof i=="string"?i=new It(i,n.mode,null,n.lineSeparator,n.direction):n.mode&&(i.modeOption=n.mode),this.doc=i;var a=new tn.inputStyles[n.inputStyle](this),h=this.display=new Tl(e,i,a,n);h.wrapper.CodeMirror=this,Hu(this),n.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),jl(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new et,keySeq:null,specialChars:null},n.autofocus&&!$&&h.input.focus(),w&&S<11&&setTimeout(function(){return s.display.input.reset(!0)},20),sd(this),_u(),ws(this),this.curOp.forceUpdate=!0,sn(this,i),n.autofocus&&!$||this.hasFocus()?setTimeout(function(){s.hasFocus()&&!s.state.focused&&_l(s)},20):Ht(this);for(var v in rr)rr.hasOwnProperty(v)&&rr[v](this,n[v],da);vu(this),n.finishInit&&n.finishInit(this);for(var b=0;b<Hl.length;++b)Hl[b](this);Yr(this),T&&n.lineWrapping&&getComputedStyle(h.lineDiv).textRendering=="optimizelegibility"&&(h.lineDiv.style.textRendering="auto")}tn.defaults=nd,tn.optionHandlers=rr;function sd(e){var n=e.display;st(n.scroller,"mousedown",fn(e,Go)),w&&S<11?st(n.scroller,"dblclick",fn(e,function(_){if(!Vt(e,_)){var j=gs(e,_);if(!(!j||Wl(e,_)||qi(e.display,_))){Qt(_);var W=e.findWordAt(j);zo(e.doc,W.anchor,W.head)}}})):st(n.scroller,"dblclick",function(_){return Vt(e,_)||Qt(_)}),st(n.scroller,"contextmenu",function(_){return Wu(e,_)}),st(n.input.getField(),"contextmenu",function(_){n.scroller.contains(_.target)||Wu(e,_)});var s,i={end:0};function a(){n.activeTouch&&(s=setTimeout(function(){return n.activeTouch=null},1e3),i=n.activeTouch,i.end=+new Date)}function h(_){if(_.touches.length!=1)return!1;var j=_.touches[0];return j.radiusX<=1&&j.radiusY<=1}function v(_,j){if(j.left==null)return!0;var W=j.left-_.left,G=j.top-_.top;return W*W+G*G>400}st(n.scroller,"touchstart",function(_){if(!Vt(e,_)&&!h(_)&&!Wl(e,_)){n.input.ensurePolled(),clearTimeout(s);var j=+new Date;n.activeTouch={start:j,moved:!1,prev:j-i.end<=300?i:null},_.touches.length==1&&(n.activeTouch.left=_.touches[0].pageX,n.activeTouch.top=_.touches[0].pageY)}}),st(n.scroller,"touchmove",function(){n.activeTouch&&(n.activeTouch.moved=!0)}),st(n.scroller,"touchend",function(_){var j=n.activeTouch;if(j&&!qi(n,_)&&j.left!=null&&!j.moved&&new Date-j.start<300){var W=e.coordsChar(n.activeTouch,"page"),G;!j.prev||v(j,j.prev)?G=new Rt(W,W):!j.prev.prev||v(j,j.prev.prev)?G=e.findWordAt(W):G=new Rt(pe(W.line,0),gt(e.doc,pe(W.line+1,0))),e.setSelection(G.anchor,G.head),e.focus(),Qt(_)}a()}),st(n.scroller,"touchcancel",a),st(n.scroller,"scroll",function(){n.scroller.clientHeight&&(xs(e,n.scroller.scrollTop),Yi(e,n.scroller.scrollLeft,!0),zt(e,"scroll",e))}),st(n.scroller,"mousewheel",function(_){return Js(e,_)}),st(n.scroller,"DOMMouseScroll",function(_){return Js(e,_)}),st(n.wrapper,"scroll",function(){return n.wrapper.scrollTop=n.wrapper.scrollLeft=0}),n.dragFunctions={enter:function(_){Vt(e,_)||hr(_)},over:function(_){Vt(e,_)||(bp(e,_),hr(_))},start:function(_){return qo(e,_)},drop:fn(e,Uo),leave:function(_){Vt(e,_)||nr(e)}};var b=n.input.getField();st(b,"keyup",function(_){return Iu.call(e,_)}),st(b,"keydown",fn(e,Ru)),st(b,"keypress",fn(e,$o)),st(b,"focus",function(_){return _l(e,_)}),st(b,"blur",function(_){return Ht(e,_)})}var Hl=[];tn.defineInitHook=function(e){return Hl.push(e)};function pa(e,n,s,i){var a=e.doc,h;s==null&&(s="add"),s=="smart"&&(a.mode.indent?h=At(e,n).state:s="prev");var v=e.options.tabSize,b=Ve(a,n),_=Ie(b.text,null,v);b.stateAfter&&(b.stateAfter=null);var j=b.text.match(/^\s*/)[0],W;if(!i&&!/\S/.test(b.text))W=0,s="not";else if(s=="smart"&&(W=a.mode.indent(h,b.text.slice(j.length),b.text),W==Yt||W>150)){if(!i)return;s="prev"}s=="prev"?n>a.first?W=Ie(Ve(a,n-1).text,null,v):W=0:s=="add"?W=_+e.options.indentUnit:s=="subtract"?W=_-e.options.indentUnit:typeof s=="number"&&(W=_+s),W=Math.max(0,W);var G="",ae=0;if(e.options.indentWithTabs)for(var ne=Math.floor(W/v);ne;--ne)ae+=v,G+="	";if(ae<W&&(G+=ct(W-ae)),G!=j)return ra(a,G,pe(n,0),pe(n,j.length),"+input"),b.stateAfter=null,!0;for(var ve=0;ve<a.sel.ranges.length;ve++){var Ce=a.sel.ranges[ve];if(Ce.head.line==n&&Ce.head.ch<j.length){var Le=pe(n,j.length);qa(a,ve,new Rt(Le,Le));break}}}var Qr=null;function no(e){Qr=e}function Bl(e,n,s,i,a){var h=e.doc;e.display.shift=!1,i||(i=h.sel);var v=+new Date-200,b=a=="paste"||e.state.pasteIncoming>v,_=Dn(n),j=null;if(b&&i.ranges.length>1)if(Qr&&Qr.text.join(`
`)==n){if(i.ranges.length%Qr.text.length==0){j=[];for(var W=0;W<Qr.text.length;W++)j.push(h.splitLines(Qr.text[W]))}}else _.length==i.ranges.length&&e.options.pasteLinesPerSelection&&(j=rt(_,function(je){return[je]}));for(var G=e.curOp.updateInput,ae=i.ranges.length-1;ae>=0;ae--){var ne=i.ranges[ae],ve=ne.from(),Ce=ne.to();ne.empty()&&(s&&s>0?ve=pe(ve.line,ve.ch-s):e.state.overwrite&&!b?Ce=pe(Ce.line,Math.min(Ve(h,Ce.line).text.length,Ce.ch+Xe(_).length)):b&&Qr&&Qr.lineWise&&Qr.text.join(`
`)==_.join(`
`)&&(ve=Ce=pe(ve.line,0)));var Le={from:ve,to:Ce,text:j?j[ae%j.length]:_,origin:a||(b?"paste":e.state.cutIncoming>v?"cut":"+input")};na(e.doc,Le),Fn(e,"inputRead",e,Le)}n&&!b&&Ul(e,n),Ks(e),e.curOp.updateInput<2&&(e.curOp.updateInput=G),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function Bu(e,n){var s=e.clipboardData&&e.clipboardData.getData("Text");if(s)return e.preventDefault(),!n.isReadOnly()&&!n.options.disableInput&&n.hasFocus()&&Pn(n,function(){return Bl(n,s,0,null,"paste")}),!0}function Ul(e,n){if(!(!e.options.electricChars||!e.options.smartIndent))for(var s=e.doc.sel,i=s.ranges.length-1;i>=0;i--){var a=s.ranges[i];if(!(a.head.ch>100||i&&s.ranges[i-1].head.line==a.head.line)){var h=e.getModeAt(a.head),v=!1;if(h.electricChars){for(var b=0;b<h.electricChars.length;b++)if(n.indexOf(h.electricChars.charAt(b))>-1){v=pa(e,a.head.line,"smart");break}}else h.electricInput&&h.electricInput.test(Ve(e.doc,a.head.line).text.slice(0,a.head.ch))&&(v=pa(e,a.head.line,"smart"));v&&Fn(e,"electricInput",e,a.head.line)}}}function ql(e){for(var n=[],s=[],i=0;i<e.doc.sel.ranges.length;i++){var a=e.doc.sel.ranges[i].head.line,h={anchor:pe(a,0),head:pe(a+1,0)};s.push(h),n.push(e.getRange(h.anchor,h.head))}return{text:n,ranges:s}}function $l(e,n,s,i){e.setAttribute("autocorrect",s?"on":"off"),e.setAttribute("autocapitalize",i?"on":"off"),e.setAttribute("spellcheck",!!n)}function Kl(){var e=L("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),n=L("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return T?e.style.width="1000px":e.setAttribute("wrap","off"),F&&(e.style.border="1px solid black"),n}function Gl(e){var n=e.optionHandlers,s=e.helpers={};e.prototype={constructor:e,focus:function(){Te(this).focus(),this.display.input.focus()},setOption:function(i,a){var h=this.options,v=h[i];h[i]==a&&i!="mode"||(h[i]=a,n.hasOwnProperty(i)&&fn(this,n[i])(this,a,v),zt(this,"optionChange",this,i))},getOption:function(i){return this.options[i]},getDoc:function(){return this.doc},addKeyMap:function(i,a){this.state.keyMaps[a?"push":"unshift"](Es(i))},removeKeyMap:function(i){for(var a=this.state.keyMaps,h=0;h<a.length;++h)if(a[h]==i||a[h].name==i)return a.splice(h,1),!0},addOverlay:Cn(function(i,a){var h=i.token?i:e.getMode(this.options,i);if(h.startState)throw new Error("Overlays may not be stateful.");ue(this.state.overlays,{mode:h,modeSpec:i,opaque:a&&a.opaque,priority:a&&a.priority||0},function(v){return v.priority}),this.state.modeGen++,ar(this)}),removeOverlay:Cn(function(i){for(var a=this.state.overlays,h=0;h<a.length;++h){var v=a[h].modeSpec;if(v==i||typeof i=="string"&&v.name==i){a.splice(h,1),this.state.modeGen++,ar(this);return}}}),indentLine:Cn(function(i,a,h){typeof a!="string"&&typeof a!="number"&&(a==null?a=this.options.smartIndent?"smart":"prev":a=a?"add":"subtract"),xe(this.doc,i)&&pa(this,i,a,h)}),indentSelection:Cn(function(i){for(var a=this.doc.sel.ranges,h=-1,v=0;v<a.length;v++){var b=a[v];if(b.empty())b.head.line>h&&(pa(this,b.head.line,i,!0),h=b.head.line,v==this.doc.sel.primIndex&&Ks(this));else{var _=b.from(),j=b.to(),W=Math.max(h,_.line);h=Math.min(this.lastLine(),j.line-(j.ch?0:1))+1;for(var G=W;G<h;++G)pa(this,G,i);var ae=this.doc.sel.ranges;_.ch==0&&a.length==ae.length&&ae[v].from().ch>0&&qa(this.doc,v,new Rt(_,ae[v].to()),Ut)}}}),getTokenAt:function(i,a){return os(this,i,a)},getLineTokens:function(i,a){return os(this,pe(i),a,!0)},getTokenTypeAt:function(i){i=gt(this.doc,i);var a=Ca(this,Ve(this.doc,i.line)),h=0,v=(a.length-1)/2,b=i.ch,_;if(b==0)_=a[2];else for(;;){var j=h+v>>1;if((j?a[j*2-1]:0)>=b)v=j;else if(a[j*2+1]<b)h=j+1;else{_=a[j*2+2];break}}var W=_?_.indexOf("overlay "):-1;return W<0?_:W==0?null:_.slice(0,W-1)},getModeAt:function(i){var a=this.doc.mode;return a.innerMode?e.innerMode(a,this.getTokenAt(i).state).mode:a},getHelper:function(i,a){return this.getHelpers(i,a)[0]},getHelpers:function(i,a){var h=[];if(!s.hasOwnProperty(a))return h;var v=s[a],b=this.getModeAt(i);if(typeof b[a]=="string")v[b[a]]&&h.push(v[b[a]]);else if(b[a])for(var _=0;_<b[a].length;_++){var j=v[b[a][_]];j&&h.push(j)}else b.helperType&&v[b.helperType]?h.push(v[b.helperType]):v[b.name]&&h.push(v[b.name]);for(var W=0;W<v._global.length;W++){var G=v._global[W];G.pred(b,this)&&Ge(h,G.val)==-1&&h.push(G.val)}return h},getStateAfter:function(i,a){var h=this.doc;return i=Sa(h,i??h.first+h.size-1),At(this,i+1,a).state},cursorCoords:function(i,a){var h,v=this.doc.sel.primary();return i==null?h=v.head:typeof i=="object"?h=gt(this.doc,i):h=i?v.from():v.to(),_n(this,h,a||"page")},charCoords:function(i,a){return yl(this,gt(this.doc,i),a||"page")},coordsChar:function(i,a){return i=Rc(this,i,a||"page"),xl(this,i.left,i.top)},lineAtHeight:function(i,a){return i=Rc(this,{top:i,left:0},a||"page").top,K(this.doc,i+this.display.viewOffset)},heightAtLine:function(i,a,h){var v=!1,b;if(typeof i=="number"){var _=this.doc.first+this.doc.size-1;i<this.doc.first?i=this.doc.first:i>_&&(i=_,v=!0),b=Ve(this.doc,i)}else b=i;return gl(this,b,{top:0,left:0},a||"page",h||v).top+(v?this.doc.height-ze(b):0)},defaultTextHeight:function(){return ji(this.display)},defaultCharWidth:function(){return ms(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(i,a,h,v,b){var _=this.display;i=_n(this,gt(this.doc,i));var j=i.bottom,W=i.left;if(a.style.position="absolute",a.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(a),_.sizer.appendChild(a),v=="over")j=i.top;else if(v=="above"||v=="near"){var G=Math.max(_.wrapper.clientHeight,this.doc.height),ae=Math.max(_.sizer.clientWidth,_.lineSpace.clientWidth);(v=="above"||i.bottom+a.offsetHeight>G)&&i.top>a.offsetHeight?j=i.top-a.offsetHeight:i.bottom+a.offsetHeight<=G&&(j=i.bottom),W+a.offsetWidth>ae&&(W=ae-a.offsetWidth)}a.style.top=j+"px",a.style.left=a.style.right="",b=="right"?(W=_.sizer.clientWidth-a.offsetWidth,a.style.right="0px"):(b=="left"?W=0:b=="middle"&&(W=(_.sizer.clientWidth-a.offsetWidth)/2),a.style.left=W+"px"),h&&No(this,{left:W,top:j,right:W+a.offsetWidth,bottom:j+a.offsetHeight})},triggerOnKeyDown:Cn(Ru),triggerOnKeyPress:Cn($o),triggerOnKeyUp:Iu,triggerOnMouseDown:Cn(Go),execCommand:function(i){if(Za.hasOwnProperty(i))return Za[i].call(null,this)},triggerElectric:Cn(function(i){Ul(this,i)}),findPosH:function(i,a,h,v){var b=1;a<0&&(b=-1,a=-a);for(var _=gt(this.doc,i),j=0;j<a&&(_=Uu(this.doc,_,b,h,v),!_.hitSide);++j);return _},moveH:Cn(function(i,a){var h=this;this.extendSelectionsBy(function(v){return h.display.shift||h.doc.extend||v.empty()?Uu(h.doc,v.head,i,a,h.options.rtlMoveVisually):i<0?v.from():v.to()},tt)}),deleteH:Cn(function(i,a){var h=this.doc.sel,v=this.doc;h.somethingSelected()?v.replaceSelection("",null,"+delete"):ua(this,function(b){var _=Uu(v,b.head,i,a,!1);return i<0?{from:_,to:b.head}:{from:b.head,to:_}})}),findPosV:function(i,a,h,v){var b=1,_=v;a<0&&(b=-1,a=-a);for(var j=gt(this.doc,i),W=0;W<a;++W){var G=_n(this,j,"div");if(_==null?_=G.left:G.left=_,j=qu(this,G,b,h),j.hitSide)break}return j},moveV:Cn(function(i,a){var h=this,v=this.doc,b=[],_=!this.display.shift&&!v.extend&&v.sel.somethingSelected();if(v.extendSelectionsBy(function(W){if(_)return i<0?W.from():W.to();var G=_n(h,W.head,"div");W.goalColumn!=null&&(G.left=W.goalColumn),b.push(G.left);var ae=qu(h,G,i,a);return a=="page"&&W==v.sel.primary()&&vs(h,yl(h,ae,"div").top-G.top),ae},tt),b.length)for(var j=0;j<v.sel.ranges.length;j++)v.sel.ranges[j].goalColumn=b[j]}),findWordAt:function(i){var a=this.doc,h=Ve(a,i.line).text,v=i.ch,b=i.ch;if(h){var _=this.getHelper(i,"wordChars");(i.sticky=="before"||b==h.length)&&v?--v:++b;for(var j=h.charAt(v),W=dt(j,_)?function(G){return dt(G,_)}:/\s/.test(j)?function(G){return/\s/.test(G)}:function(G){return!/\s/.test(G)&&!dt(G)};v>0&&W(h.charAt(v-1));)--v;for(;b<h.length&&W(h.charAt(b));)++b}return new Rt(pe(i.line,v),pe(i.line,b))},toggleOverwrite:function(i){i!=null&&i==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?M(this.display.cursorDiv,"CodeMirror-overwrite"):Fe(this.display.cursorDiv,"CodeMirror-overwrite"),zt(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==P(Ae(this))},isReadOnly:function(){return!!(this.options.readOnly||this.doc.cantEdit)},scrollTo:Cn(function(i,a){Eo(this,i,a)}),getScrollInfo:function(){var i=this.display.scroller;return{left:i.scrollLeft,top:i.scrollTop,height:i.scrollHeight-li(this)-this.display.barHeight,width:i.scrollWidth-li(this)-this.display.barWidth,clientHeight:fs(this),clientWidth:hs(this)}},scrollIntoView:Cn(function(i,a){i==null?(i={from:this.doc.sel.primary().head,to:null},a==null&&(a=this.options.cursorScrollMargin)):typeof i=="number"?i={from:pe(i,0),to:null}:i.from==null&&(i={from:i,to:null}),i.to||(i.to=i.from),i.margin=a||0,i.from.line!=null?yp(this,i):Lo(this,i.from,i.to,i.margin)}),setSize:Cn(function(i,a){var h=this,v=function(_){return typeof _=="number"||/^\d+$/.test(String(_))?_+"px":_};i!=null&&(this.display.wrapper.style.width=v(i)),a!=null&&(this.display.wrapper.style.height=v(a)),this.options.lineWrapping&&uu(this);var b=this.display.viewFrom;this.doc.iter(b,this.display.viewTo,function(_){if(_.widgets){for(var j=0;j<_.widgets.length;j++)if(_.widgets[j].noHScroll){Ki(h,b,"widget");break}}++b}),this.curOp.forceUpdate=!0,zt(this,"refresh",this)}),operation:function(i){return Pn(this,i)},startOperation:function(){return ws(this)},endOperation:function(){return Yr(this)},refresh:Cn(function(){var i=this.display.cachedTextHeight;ar(this),this.curOp.forceUpdate=!0,La(this),Eo(this,this.doc.scrollLeft,this.doc.scrollTop),or(this.display),(i==null||Math.abs(i-ji(this.display))>.5||this.options.lineWrapping)&&_o(this),zt(this,"refresh",this)}),swapDoc:Cn(function(i){var a=this.doc;return a.cm=null,this.state.selectingText&&this.state.selectingText(),sn(this,i),La(this),this.display.input.reset(),Eo(this,i.scrollLeft,i.scrollTop),this.curOp.forceScroll=!0,Fn(this,"swapDoc",this,a),a}),phrase:function(i){var a=this.options.phrases;return a&&Object.prototype.hasOwnProperty.call(a,i)?a[i]:i},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},vn(e),e.registerHelper=function(i,a,h){s.hasOwnProperty(i)||(s[i]=e[i]={_global:[]}),s[i][a]=h},e.registerGlobalHelper=function(i,a,h,v){e.registerHelper(i,a,v),s[i]._global.push({pred:h,val:v})}}function Uu(e,n,s,i,a){var h=n,v=s,b=Ve(e,n.line),_=a&&e.direction=="rtl"?-s:s;function j(){var He=n.line+_;return He<e.first||He>=e.first+e.size?!1:(n=new pe(He,n.ch,n.sticky),b=Ve(e,He))}function W(He){var Me;if(i=="codepoint"){var Ye=b.text.charCodeAt(n.ch+(s>0?0:-1));if(isNaN(Ye))Me=null;else{var pt=s>0?Ye>=55296&&Ye<56320:Ye>=56320&&Ye<57343;Me=new pe(n.line,Math.max(0,Math.min(b.text.length,n.ch+s*(pt?2:1))),-s)}}else a?Me=Nu(e.cm,b,n,s):Me=Qa(b,n,s);if(Me==null)if(!He&&j())n=Fl(a,e.cm,b,n.line,_);else return!1;else n=Me;return!0}if(i=="char"||i=="codepoint")W();else if(i=="column")W(!0);else if(i=="word"||i=="group")for(var G=null,ae=i=="group",ne=e.cm&&e.cm.getHelper(n,"wordChars"),ve=!0;!(s<0&&!W(!ve));ve=!1){var Ce=b.text.charAt(n.ch)||`
`,Le=dt(Ce,ne)?"w":ae&&Ce==`
`?"n":!ae||/\s/.test(Ce)?null:"p";if(ae&&!ve&&!Le&&(Le="s"),G&&G!=Le){s<0&&(s=1,W(),n.sticky="after");break}if(Le&&(G=Le),s>0&&!W(!ve))break}var je=Wo(e,n,h,v,!0);return Nt(h,je)&&(je.hitSide=!0),je}function qu(e,n,s,i){var a=e.doc,h=n.left,v;if(i=="page"){var b=Math.min(e.display.wrapper.clientHeight,Te(e).innerHeight||a(e).documentElement.clientHeight),_=Math.max(b-.5*ji(e.display),3);v=(s>0?n.bottom:n.top)+s*_}else i=="line"&&(v=s>0?n.bottom+3:n.top-3);for(var j;j=xl(e,h,v),!!j.outside;){if(s<0?v<=0:v>=a.height){j.hitSide=!0;break}v+=s*5}return j}var Ot=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new et,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};Ot.prototype.init=function(e){var n=this,s=this,i=s.cm,a=s.div=e.lineDiv;a.contentEditable=!0,$l(a,i.options.spellcheck,i.options.autocorrect,i.options.autocapitalize);function h(b){for(var _=b.target;_;_=_.parentNode){if(_==a)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(_.className))break}return!1}st(a,"paste",function(b){!h(b)||Vt(i,b)||Bu(b,i)||S<=11&&setTimeout(fn(i,function(){return n.updateFromDOM()}),20)}),st(a,"compositionstart",function(b){n.composing={data:b.data,done:!1}}),st(a,"compositionupdate",function(b){n.composing||(n.composing={data:b.data,done:!1})}),st(a,"compositionend",function(b){n.composing&&(b.data!=n.composing.data&&n.readFromDOMSoon(),n.composing.done=!0)}),st(a,"touchstart",function(){return s.forceCompositionEnd()}),st(a,"input",function(){n.composing||n.readFromDOMSoon()});function v(b){if(!(!h(b)||Vt(i,b))){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()}),b.type=="cut"&&i.replaceSelection("",null,"cut");else if(i.options.lineWiseCopyCut){var _=ql(i);no({lineWise:!0,text:_.text}),b.type=="cut"&&i.operation(function(){i.setSelections(_.ranges,0,Ut),i.replaceSelection("",null,"cut")})}else return;if(b.clipboardData){b.clipboardData.clearData();var j=Qr.text.join(`
`);if(b.clipboardData.setData("Text",j),b.clipboardData.getData("Text")==j){b.preventDefault();return}}var W=Kl(),G=W.firstChild;$l(G),i.display.lineSpace.insertBefore(W,i.display.lineSpace.firstChild),G.value=Qr.text.join(`
`);var ae=P($e(a));Q(G),setTimeout(function(){i.display.lineSpace.removeChild(W),ae.focus(),ae==a&&s.showPrimarySelection()},50)}}st(a,"copy",v),st(a,"cut",v)},Ot.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},Ot.prototype.prepareSelection=function(){var e=wl(this.cm,!1);return e.focus=P($e(this.div))==this.div,e},Ot.prototype.showSelection=function(e,n){!e||!this.cm.display.view.length||((e.focus||n)&&this.showPrimarySelection(),this.showMultipleSelections(e))},Ot.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},Ot.prototype.showPrimarySelection=function(){var e=this.getSelection(),n=this.cm,s=n.doc.sel.primary(),i=s.from(),a=s.to();if(n.display.viewTo==n.display.viewFrom||i.line>=n.display.viewTo||a.line<n.display.viewFrom){e.removeAllRanges();return}var h=Yo(n,e.anchorNode,e.anchorOffset),v=Yo(n,e.focusNode,e.focusOffset);if(!(h&&!h.bad&&v&&!v.bad&&Ue(zr(h,v),i)==0&&Ue(hn(h,v),a)==0)){var b=n.display.view,_=i.line>=n.display.viewFrom&&$u(n,i)||{node:b[0].measure.map[2],offset:0},j=a.line<n.display.viewTo&&$u(n,a);if(!j){var W=b[b.length-1].measure,G=W.maps?W.maps[W.maps.length-1]:W.map;j={node:G[G.length-1],offset:G[G.length-2]-G[G.length-3]}}if(!_||!j){e.removeAllRanges();return}var ae=e.rangeCount&&e.getRangeAt(0),ne;try{ne=X(_.node,_.offset,j.offset,j.node)}catch{}ne&&(!m&&n.state.focused?(e.collapse(_.node,_.offset),ne.collapsed||(e.removeAllRanges(),e.addRange(ne))):(e.removeAllRanges(),e.addRange(ne)),ae&&e.anchorNode==null?e.addRange(ae):m&&this.startGracePeriod()),this.rememberSelection()}},Ot.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout(function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation(function(){return e.cm.curOp.selectionChanged=!0})},20)},Ot.prototype.showMultipleSelections=function(e){be(this.cm.display.cursorDiv,e.cursors),be(this.cm.display.selectionDiv,e.selection)},Ot.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},Ot.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var n=e.getRangeAt(0).commonAncestorContainer;return A(this.div,n)},Ot.prototype.focus=function(){this.cm.options.readOnly!="nocursor"&&((!this.selectionInEditor()||P($e(this.div))!=this.div)&&this.showSelection(this.prepareSelection(),!0),this.div.focus())},Ot.prototype.blur=function(){this.div.blur()},Ot.prototype.getField=function(){return this.div},Ot.prototype.supportsTouch=function(){return!0},Ot.prototype.receivedFocus=function(){var e=this,n=this;this.selectionInEditor()?setTimeout(function(){return e.pollSelection()},20):Pn(this.cm,function(){return n.cm.curOp.selectionChanged=!0});function s(){n.cm.state.focused&&(n.pollSelection(),n.polling.set(n.cm.options.pollInterval,s))}this.polling.set(this.cm.options.pollInterval,s)},Ot.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},Ot.prototype.pollSelection=function(){if(!(this.readDOMTimeout!=null||this.gracePeriod||!this.selectionChanged())){var e=this.getSelection(),n=this.cm;if(B&&N&&this.cm.display.gutterSpecs.length&&Yl(e.anchorNode)){this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),this.focus();return}if(!this.composing){this.rememberSelection();var s=Yo(n,e.anchorNode,e.anchorOffset),i=Yo(n,e.focusNode,e.focusOffset);s&&i&&Pn(n,function(){Bn(n.doc,Wn(s,i),Ut),(s.bad||i.bad)&&(n.curOp.selectionChanged=!0)})}}},Ot.prototype.pollContent=function(){this.readDOMTimeout!=null&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e=this.cm,n=e.display,s=e.doc.sel.primary(),i=s.from(),a=s.to();if(i.ch==0&&i.line>e.firstLine()&&(i=pe(i.line-1,Ve(e.doc,i.line-1).length)),a.ch==Ve(e.doc,a.line).text.length&&a.line<e.lastLine()&&(a=pe(a.line+1,0)),i.line<n.viewFrom||a.line>n.viewTo-1)return!1;var h,v,b;i.line==n.viewFrom||(h=Ti(e,i.line))==0?(v=E(n.view[0].line),b=n.view[0].node):(v=E(n.view[h].line),b=n.view[h-1].node.nextSibling);var _=Ti(e,a.line),j,W;if(_==n.view.length-1?(j=n.viewTo-1,W=n.lineDiv.lastChild):(j=E(n.view[_+1].line)-1,W=n.view[_+1].node.previousSibling),!b)return!1;for(var G=e.doc.splitLines(Sp(e,b,W,v,j)),ae=_r(e.doc,pe(v,0),pe(j,Ve(e.doc,j).text.length));G.length>1&&ae.length>1;)if(Xe(G)==Xe(ae))G.pop(),ae.pop(),j--;else if(G[0]==ae[0])G.shift(),ae.shift(),v++;else break;for(var ne=0,ve=0,Ce=G[0],Le=ae[0],je=Math.min(Ce.length,Le.length);ne<je&&Ce.charCodeAt(ne)==Le.charCodeAt(ne);)++ne;for(var He=Xe(G),Me=Xe(ae),Ye=Math.min(He.length-(G.length==1?ne:0),Me.length-(ae.length==1?ne:0));ve<Ye&&He.charCodeAt(He.length-ve-1)==Me.charCodeAt(Me.length-ve-1);)++ve;if(G.length==1&&ae.length==1&&v==i.line)for(;ne&&ne>i.ch&&He.charCodeAt(He.length-ve-1)==Me.charCodeAt(Me.length-ve-1);)ne--,ve++;G[G.length-1]=He.slice(0,He.length-ve).replace(/^\u200b+/,""),G[0]=G[0].slice(ne).replace(/\u200b+$/,"");var pt=pe(v,ne),Je=pe(j,ae.length?Xe(ae).length-ve:0);if(G.length>1||G[0]||Ue(pt,Je))return ra(e.doc,G,pt,Je,"+input"),!0},Ot.prototype.ensurePolled=function(){this.forceCompositionEnd()},Ot.prototype.reset=function(){this.forceCompositionEnd()},Ot.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},Ot.prototype.readFromDOMSoon=function(){var e=this;this.readDOMTimeout==null&&(this.readDOMTimeout=setTimeout(function(){if(e.readDOMTimeout=null,e.composing)if(e.composing.done)e.composing=null;else return;e.updateFromDOM()},80))},Ot.prototype.updateFromDOM=function(){var e=this;(this.cm.isReadOnly()||!this.pollContent())&&Pn(this.cm,function(){return ar(e.cm)})},Ot.prototype.setUneditable=function(e){e.contentEditable="false"},Ot.prototype.onKeyPress=function(e){e.charCode==0||this.composing||(e.preventDefault(),this.cm.isReadOnly()||fn(this.cm,Bl)(this.cm,String.fromCharCode(e.charCode==null?e.keyCode:e.charCode),0))},Ot.prototype.readOnlyChanged=function(e){this.div.contentEditable=String(e!="nocursor")},Ot.prototype.onContextMenu=function(){},Ot.prototype.resetPosition=function(){},Ot.prototype.needsContentAttribute=!0;function $u(e,n){var s=fl(e,n.line);if(!s||s.hidden)return null;var i=Ve(e.doc,n.line),a=Ec(s,i,n.line),h=kt(i,e.doc.direction),v="left";if(h){var b=Ar(h,n.ch);v=b%2?"right":"left"}var _=ko(a.map,n.ch,v);return _.offset=_.collapse=="right"?_.end:_.start,_}function Yl(e){for(var n=e;n;n=n.parentNode)if(/CodeMirror-gutter-wrapper/.test(n.className))return!0;return!1}function Er(e,n){return n&&(e.bad=!0),e}function Sp(e,n,s,i,a){var h="",v=!1,b=e.doc.lineSeparator(),_=!1;function j(ne){return function(ve){return ve.id==ne}}function W(){v&&(h+=b,_&&(h+=b),v=_=!1)}function G(ne){ne&&(W(),h+=ne)}function ae(ne){if(ne.nodeType==1){var ve=ne.getAttribute("cm-text");if(ve){G(ve);return}var Ce=ne.getAttribute("cm-marker"),Le;if(Ce){var je=e.findMarks(pe(i,0),pe(a+1,0),j(+Ce));je.length&&(Le=je[0].find(0))&&G(_r(e.doc,Le.from,Le.to).join(b));return}if(ne.getAttribute("contenteditable")=="false")return;var He=/^(pre|div|p|li|table|br)$/i.test(ne.nodeName);if(!/^br$/i.test(ne.nodeName)&&ne.textContent.length==0)return;He&&W();for(var Me=0;Me<ne.childNodes.length;Me++)ae(ne.childNodes[Me]);/^(pre|p)$/i.test(ne.nodeName)&&(_=!0),He&&(v=!0)}else ne.nodeType==3&&G(ne.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;ae(n),n!=s;)n=n.nextSibling,_=!1;return h}function Yo(e,n,s){var i;if(n==e.display.lineDiv){if(i=e.display.lineDiv.childNodes[s],!i)return Er(e.clipPos(pe(e.display.viewTo-1)),!0);n=null,s=0}else for(i=n;;i=i.parentNode){if(!i||i==e.display.lineDiv)return null;if(i.parentNode&&i.parentNode==e.display.lineDiv)break}for(var a=0;a<e.display.view.length;a++){var h=e.display.view[a];if(h.node==i)return Ku(h,n,s)}}function Ku(e,n,s){var i=e.text.firstChild,a=!1;if(!n||!A(i,n))return Er(pe(E(e.line),0),!0);if(n==i&&(a=!0,n=i.childNodes[s],s=0,!n)){var h=e.rest?Xe(e.rest):e.line;return Er(pe(E(h),h.text.length),a)}var v=n.nodeType==3?n:null,b=n;for(!v&&n.childNodes.length==1&&n.firstChild.nodeType==3&&(v=n.firstChild,s&&(s=v.nodeValue.length));b.parentNode!=i;)b=b.parentNode;var _=e.measure,j=_.maps;function W(Le,je,He){for(var Me=-1;Me<(j?j.length:0);Me++)for(var Ye=Me<0?_.map:j[Me],pt=0;pt<Ye.length;pt+=3){var Je=Ye[pt+2];if(Je==Le||Je==je){var _t=E(Me<0?e.line:e.rest[Me]),Et=Ye[pt]+He;return(He<0||Je!=Le)&&(Et=Ye[pt+(He?1:0)]),pe(_t,Et)}}}var G=W(v,b,s);if(G)return Er(G,a);for(var ae=b.nextSibling,ne=v?v.nodeValue.length-s:0;ae;ae=ae.nextSibling){if(G=W(ae,ae.firstChild,0),G)return Er(pe(G.line,G.ch-ne),a);ne+=ae.textContent.length}for(var ve=b.previousSibling,Ce=s;ve;ve=ve.previousSibling){if(G=W(ve,ve.firstChild,-1),G)return Er(pe(G.line,G.ch+Ce),a);Ce+=ve.textContent.length}}var gn=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new et,this.hasSelection=!1,this.composing=null,this.resetting=!1};gn.prototype.init=function(e){var n=this,s=this,i=this.cm;this.createField(e);var a=this.textarea;e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),F&&(a.style.width="0px"),st(a,"input",function(){w&&S>=9&&n.hasSelection&&(n.hasSelection=null),s.poll()}),st(a,"paste",function(v){Vt(i,v)||Bu(v,i)||(i.state.pasteIncoming=+new Date,s.fastPoll())});function h(v){if(!Vt(i,v)){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()});else if(i.options.lineWiseCopyCut){var b=ql(i);no({lineWise:!0,text:b.text}),v.type=="cut"?i.setSelections(b.ranges,null,Ut):(s.prevInput="",a.value=b.text.join(`
`),Q(a))}else return;v.type=="cut"&&(i.state.cutIncoming=+new Date)}}st(a,"cut",h),st(a,"copy",h),st(e.scroller,"paste",function(v){if(!(qi(e,v)||Vt(i,v))){if(!a.dispatchEvent){i.state.pasteIncoming=+new Date,s.focus();return}var b=new Event("paste");b.clipboardData=v.clipboardData,a.dispatchEvent(b)}}),st(e.lineSpace,"selectstart",function(v){qi(e,v)||Qt(v)}),st(a,"compositionstart",function(){var v=i.getCursor("from");s.composing&&s.composing.range.clear(),s.composing={start:v,range:i.markText(v,i.getCursor("to"),{className:"CodeMirror-composing"})}}),st(a,"compositionend",function(){s.composing&&(s.poll(),s.composing.range.clear(),s.composing=null)})},gn.prototype.createField=function(e){this.wrapper=Kl(),this.textarea=this.wrapper.firstChild;var n=this.cm.options;$l(this.textarea,n.spellcheck,n.autocorrect,n.autocapitalize)},gn.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},gn.prototype.prepareSelection=function(){var e=this.cm,n=e.display,s=e.doc,i=wl(e);if(e.options.moveInputWithCursor){var a=_n(e,s.sel.primary().head,"div"),h=n.wrapper.getBoundingClientRect(),v=n.lineDiv.getBoundingClientRect();i.teTop=Math.max(0,Math.min(n.wrapper.clientHeight-10,a.top+v.top-h.top)),i.teLeft=Math.max(0,Math.min(n.wrapper.clientWidth-10,a.left+v.left-h.left))}return i},gn.prototype.showSelection=function(e){var n=this.cm,s=n.display;be(s.cursorDiv,e.cursors),be(s.selectionDiv,e.selection),e.teTop!=null&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},gn.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var n=this.cm;if(this.resetting=!0,n.somethingSelected()){this.prevInput="";var s=n.getSelection();this.textarea.value=s,n.state.focused&&Q(this.textarea),w&&S>=9&&(this.hasSelection=s)}else e||(this.prevInput=this.textarea.value="",w&&S>=9&&(this.hasSelection=null));this.resetting=!1}},gn.prototype.getField=function(){return this.textarea},gn.prototype.supportsTouch=function(){return!1},gn.prototype.focus=function(){if(this.cm.options.readOnly!="nocursor"&&(!$||P($e(this.textarea))!=this.textarea))try{this.textarea.focus()}catch{}},gn.prototype.blur=function(){this.textarea.blur()},gn.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},gn.prototype.receivedFocus=function(){this.slowPoll()},gn.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,function(){e.poll(),e.cm.state.focused&&e.slowPoll()})},gn.prototype.fastPoll=function(){var e=!1,n=this;n.pollingFast=!0;function s(){var i=n.poll();!i&&!e?(e=!0,n.polling.set(60,s)):(n.pollingFast=!1,n.slowPoll())}n.polling.set(20,s)},gn.prototype.poll=function(){var e=this,n=this.cm,s=this.textarea,i=this.prevInput;if(this.contextMenuPending||this.resetting||!n.state.focused||Kr(s)&&!i&&!this.composing||n.isReadOnly()||n.options.disableInput||n.state.keySeq)return!1;var a=s.value;if(a==i&&!n.somethingSelected())return!1;if(w&&S>=9&&this.hasSelection===a||q&&/[\uf700-\uf7ff]/.test(a))return n.display.input.reset(),!1;if(n.doc.sel==n.display.selForContextMenu){var h=a.charCodeAt(0);if(h==8203&&!i&&(i="​"),h==8666)return this.reset(),this.cm.execCommand("undo")}for(var v=0,b=Math.min(i.length,a.length);v<b&&i.charCodeAt(v)==a.charCodeAt(v);)++v;return Pn(n,function(){Bl(n,a.slice(v),i.length-v,null,e.composing?"*compose":null),a.length>1e3||a.indexOf(`
`)>-1?s.value=e.prevInput="":e.prevInput=a,e.composing&&(e.composing.range.clear(),e.composing.range=n.markText(e.composing.start,n.getCursor("to"),{className:"CodeMirror-composing"}))}),!0},gn.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},gn.prototype.onKeyPress=function(){w&&S>=9&&(this.hasSelection=null),this.fastPoll()},gn.prototype.onContextMenu=function(e){var n=this,s=n.cm,i=s.display,a=n.textarea;n.contextMenuPending&&n.contextMenuPending();var h=gs(s,e),v=i.scroller.scrollTop;if(!h||H)return;var b=s.options.resetSelectionOnContextMenu;b&&s.doc.sel.contains(h)==-1&&fn(s,Bn)(s.doc,Wn(h),Ut);var _=a.style.cssText,j=n.wrapper.style.cssText,W=n.wrapper.offsetParent.getBoundingClientRect();n.wrapper.style.cssText="position: static",a.style.cssText=`position: absolute; width: 30px; height: 30px;
      top: `+(e.clientY-W.top-5)+"px; left: "+(e.clientX-W.left-5)+`px;
      z-index: 1000; background: `+(w?"rgba(255, 255, 255, .05)":"transparent")+`;
      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);`;var G;T&&(G=a.ownerDocument.defaultView.scrollY),i.input.focus(),T&&a.ownerDocument.defaultView.scrollTo(null,G),i.input.reset(),s.somethingSelected()||(a.value=n.prevInput=" "),n.contextMenuPending=ne,i.selForContextMenu=s.doc.sel,clearTimeout(i.detectingSelectAll);function ae(){if(a.selectionStart!=null){var Ce=s.somethingSelected(),Le="​"+(Ce?a.value:"");a.value="⇚",a.value=Le,n.prevInput=Ce?"":"​",a.selectionStart=1,a.selectionEnd=Le.length,i.selForContextMenu=s.doc.sel}}function ne(){if(n.contextMenuPending==ne&&(n.contextMenuPending=!1,n.wrapper.style.cssText=j,a.style.cssText=_,w&&S<9&&i.scrollbars.setScrollTop(i.scroller.scrollTop=v),a.selectionStart!=null)){(!w||w&&S<9)&&ae();var Ce=0,Le=function(){i.selForContextMenu==s.doc.sel&&a.selectionStart==0&&a.selectionEnd>0&&n.prevInput=="​"?fn(s,Qi)(s):Ce++<10?i.detectingSelectAll=setTimeout(Le,500):(i.selForContextMenu=null,i.input.reset())};i.detectingSelectAll=setTimeout(Le,200)}}if(w&&S>=9&&ae(),we){hr(e);var ve=function(){nn(window,"mouseup",ve),setTimeout(ne,20)};st(window,"mouseup",ve)}else setTimeout(ne,50)},gn.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled=e=="nocursor",this.textarea.readOnly=!!e},gn.prototype.setUneditable=function(){},gn.prototype.needsContentAttribute=!1;function ad(e,n){if(n=n?qe(n):{},n.value=e.value,!n.tabindex&&e.tabIndex&&(n.tabindex=e.tabIndex),!n.placeholder&&e.placeholder&&(n.placeholder=e.placeholder),n.autofocus==null){var s=P($e(e));n.autofocus=s==e||e.getAttribute("autofocus")!=null&&s==document.body}function i(){e.value=b.getValue()}var a;if(e.form&&(st(e.form,"submit",i),!n.leaveSubmitMethodAlone)){var h=e.form;a=h.submit;try{var v=h.submit=function(){i(),h.submit=a,h.submit(),h.submit=v}}catch{}}n.finishInit=function(_){_.save=i,_.getTextArea=function(){return e},_.toTextArea=function(){_.toTextArea=isNaN,i(),e.parentNode.removeChild(_.getWrapperElement()),e.style.display="",e.form&&(nn(e.form,"submit",i),!n.leaveSubmitMethodAlone&&typeof e.form.submit=="function"&&(e.form.submit=a))}},e.style.display="none";var b=tn(function(_){return e.parentNode.insertBefore(_,e.nextSibling)},n);return b}function Vo(e){e.off=nn,e.on=st,e.wheelEventPixels=Ss,e.Doc=It,e.splitLines=Dn,e.countColumn=Ie,e.findColumn=nt,e.isWordChar=Ke,e.Pass=Yt,e.signal=zt,e.Line=Tt,e.changeEnd=Hn,e.scrollbarModel=zc,e.Pos=pe,e.cmpPos=Ue,e.modes=ni,e.mimeModes=Dr,e.resolveMode=zi,e.getMode=Sr,e.modeExtensions=bi,e.extendMode=as,e.copyState=mt,e.startState=Mr,e.innerMode=ri,e.commands=Za,e.keyMap=Oi,e.keyName=Tu,e.isModifierKey=Cu,e.lookupKey=la,e.normalizeKeyMap=$c,e.StringStream=Zt,e.SharedTextMarker=sa,e.TextMarker=fi,e.LineWidget=Ri,e.e_preventDefault=Qt,e.e_stopPropagation=pr,e.e_stop=hr,e.addClass=M,e.contains=A,e.rmClass=Fe,e.keyNames=Xr}yr(tn),Gl(tn);var lr="iter insert remove copy getEditor constructor".split(" ");for(var Vl in It.prototype)It.prototype.hasOwnProperty(Vl)&&Ge(lr,Vl)<0&&(tn.prototype[Vl]=(function(e){return function(){return e.apply(this.doc,arguments)}})(It.prototype[Vl]));return vn(It),tn.inputStyles={textarea:gn,contenteditable:Ot},tn.defineMode=function(e){!tn.defaults.mode&&e!="null"&&(tn.defaults.mode=e),sr.apply(this,arguments)},tn.defineMIME=xi,tn.defineMode("null",function(){return{token:function(e){return e.skipToEnd()}}}),tn.defineMIME("text/plain","null"),tn.defineExtension=function(e,n){tn.prototype[e]=n},tn.defineDocExtension=function(e,n){It.prototype[e]=n},tn.fromTextArea=ad,Vo(tn),tn.version="5.65.21",tn}))})(Rd)),Rd.exports}var Vb=ss();const Gf=Nm(Vb);var Yf={exports:{}},Vf;function Jb(){return Vf||(Vf=1,(function(l,c){(function(d){d(ss())})(function(d){function f(S){return new RegExp("^(("+S.join(")|(")+"))\\b")}var m=f(["and","or","not","is"]),y=["as","assert","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","lambda","pass","raise","return","try","while","with","yield","in","False","True"],k=["abs","all","any","bin","bool","bytearray","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip","__import__","NotImplemented","Ellipsis","__debug__"];d.registerHelper("hintWords","python",y.concat(k).concat(["exec","print"]));function C(S){return S.scopes[S.scopes.length-1]}d.defineMode("python",function(S,T){for(var z="error",N=T.delimiters||T.singleDelimiters||/^[\(\)\[\]\{\}@,:`=;\.\\]/,Y=[T.singleOperators,T.doubleOperators,T.doubleDelimiters,T.tripleDelimiters,T.operators||/^([-+*/%\/&|^]=?|[<>=]+|\/\/=?|\*\*=?|!=|[~!@]|\.\.\.)/],H=0;H<Y.length;H++)Y[H]||Y.splice(H--,1);var U=T.hangingIndent||S.indentUnit,Z=y,O=k;T.extra_keywords!=null&&(Z=Z.concat(T.extra_keywords)),T.extra_builtins!=null&&(O=O.concat(T.extra_builtins));var F=!(T.version&&Number(T.version)<3);if(F){var B=T.identifiers||/^[_A-Za-z\u00A1-\uFFFF][_A-Za-z0-9\u00A1-\uFFFF]*/;Z=Z.concat(["nonlocal","None","aiter","anext","async","await","breakpoint","match","case"]),O=O.concat(["ascii","bytes","exec","print"]);var $=new RegExp(`^(([rbuf]|(br)|(rb)|(fr)|(rf))?('{3}|"{3}|['"]))`,"i")}else{var B=T.identifiers||/^[_A-Za-z][_A-Za-z0-9]*/;Z=Z.concat(["exec","print"]),O=O.concat(["apply","basestring","buffer","cmp","coerce","execfile","file","intern","long","raw_input","reduce","reload","unichr","unicode","xrange","None"]);var $=new RegExp(`^(([rubf]|(ur)|(br))?('{3}|"{3}|['"]))`,"i")}var q=f(Z),ce=f(O);function V(ee,X){var A=ee.sol()&&X.lastToken!="\\";if(A&&(X.indent=ee.indentation()),A&&C(X).type=="py"){var P=C(X).offset;if(ee.eatSpace()){var M=ee.indentation();return M>P?oe(X):M<P&&re(ee,X)&&ee.peek()!="#"&&(X.errorToken=!0),null}else{var D=le(ee,X);return P>0&&re(ee,X)&&(D+=" "+z),D}}return le(ee,X)}function le(ee,X,A){if(ee.eatSpace())return null;if(!A&&ee.match(/^#.*/))return"comment";if(ee.match(/^[0-9\.]/,!1)){var P=!1;if(ee.match(/^[\d_]*\.\d+(e[\+\-]?\d+)?/i)&&(P=!0),ee.match(/^[\d_]+\.\d*/)&&(P=!0),ee.match(/^\.\d+/)&&(P=!0),P)return ee.eat(/J/i),"number";var M=!1;if(ee.match(/^0x[0-9a-f_]+/i)&&(M=!0),ee.match(/^0b[01_]+/i)&&(M=!0),ee.match(/^0o[0-7_]+/i)&&(M=!0),ee.match(/^[1-9][\d_]*(e[\+\-]?[\d_]+)?/)&&(ee.eat(/J/i),M=!0),ee.match(/^0(?![\dx])/i)&&(M=!0),M)return ee.eat(/L/i),"number"}if(ee.match($)){var D=ee.current().toLowerCase().indexOf("f")!==-1;return D?(X.tokenize=Pe(ee.current(),X.tokenize),X.tokenize(ee,X)):(X.tokenize=we(ee.current(),X.tokenize),X.tokenize(ee,X))}for(var Q=0;Q<Y.length;Q++)if(ee.match(Y[Q]))return"operator";return ee.match(N)?"punctuation":X.lastToken=="."&&ee.match(B)?"property":ee.match(q)||ee.match(m)?"keyword":ee.match(ce)?"builtin":ee.match(/^(self|cls)\b/)?"variable-2":ee.match(B)?X.lastToken=="def"||X.lastToken=="class"?"def":"variable":(ee.next(),A?null:z)}function Pe(ee,X){for(;"rubf".indexOf(ee.charAt(0).toLowerCase())>=0;)ee=ee.substr(1);var A=ee.length==1,P="string";function M(Q){return function(Se,Ae){var $e=le(Se,Ae,!0);return $e=="punctuation"&&(Se.current()=="{"?Ae.tokenize=M(Q+1):Se.current()=="}"&&(Q>1?Ae.tokenize=M(Q-1):Ae.tokenize=D)),$e}}function D(Q,Se){for(;!Q.eol();)if(Q.eatWhile(/[^'"\{\}\\]/),Q.eat("\\")){if(Q.next(),A&&Q.eol())return P}else{if(Q.match(ee))return Se.tokenize=X,P;if(Q.match("{{"))return P;if(Q.match("{",!1))return Se.tokenize=M(0),Q.current()?P:Se.tokenize(Q,Se);if(Q.match("}}"))return P;if(Q.match("}"))return z;Q.eat(/['"]/)}if(A){if(T.singleLineStringErrors)return z;Se.tokenize=X}return P}return D.isString=!0,D}function we(ee,X){for(;"rubf".indexOf(ee.charAt(0).toLowerCase())>=0;)ee=ee.substr(1);var A=ee.length==1,P="string";function M(D,Q){for(;!D.eol();)if(D.eatWhile(/[^'"\\]/),D.eat("\\")){if(D.next(),A&&D.eol())return P}else{if(D.match(ee))return Q.tokenize=X,P;D.eat(/['"]/)}if(A){if(T.singleLineStringErrors)return z;Q.tokenize=X}return P}return M.isString=!0,M}function oe(ee){for(;C(ee).type!="py";)ee.scopes.pop();ee.scopes.push({offset:C(ee).offset+S.indentUnit,type:"py",align:null})}function Fe(ee,X,A){var P=ee.match(/^[\s\[\{\(]*(?:#|$)/,!1)?null:ee.column()+1;X.scopes.push({offset:X.indent+U,type:A,align:P})}function re(ee,X){for(var A=ee.indentation();X.scopes.length>1&&C(X).offset>A;){if(C(X).type!="py")return!0;X.scopes.pop()}return C(X).offset!=A}function be(ee,X){ee.sol()&&(X.beginningOfLine=!0,X.dedent=!1);var A=X.tokenize(ee,X),P=ee.current();if(X.beginningOfLine&&P=="@")return ee.match(B,!1)?"meta":F?"operator":z;if(/\S/.test(P)&&(X.beginningOfLine=!1),(A=="variable"||A=="builtin")&&X.lastToken=="meta"&&(A="meta"),(P=="pass"||P=="return")&&(X.dedent=!0),P=="lambda"&&(X.lambda=!0),P==":"&&!X.lambda&&C(X).type=="py"&&ee.match(/^\s*(?:#|$)/,!1)&&oe(X),P.length==1&&!/string|comment/.test(A)){var M="[({".indexOf(P);if(M!=-1&&Fe(ee,X,"])}".slice(M,M+1)),M="])}".indexOf(P),M!=-1)if(C(X).type==P)X.indent=X.scopes.pop().offset-U;else return z}return X.dedent&&ee.eol()&&C(X).type=="py"&&X.scopes.length>1&&X.scopes.pop(),A}var L={startState:function(ee){return{tokenize:V,scopes:[{offset:ee||0,type:"py",align:null}],indent:ee||0,lastToken:null,lambda:!1,dedent:0}},token:function(ee,X){var A=X.errorToken;A&&(X.errorToken=!1);var P=be(ee,X);return P&&P!="comment"&&(X.lastToken=P=="keyword"||P=="punctuation"?ee.current():P),P=="punctuation"&&(P=null),ee.eol()&&X.lambda&&(X.lambda=!1),A?P+" "+z:P},indent:function(ee,X){if(ee.tokenize!=V)return ee.tokenize.isString?d.Pass:0;var A=C(ee),P=A.type==X.charAt(0)||A.type=="py"&&!ee.dedent&&/^(else:|elif |except |finally:)/.test(X);return A.align!=null?A.align-(P?1:0):A.offset-(P?U:0)},electricInput:/^\s*([\}\]\)]|else:|elif |except |finally:)$/,closeBrackets:{triples:`'"`},lineComment:"#",fold:"indent"};return L}),d.defineMIME("text/x-python","python");var w=function(S){return S.split(" ")};d.defineMIME("text/x-cython",{name:"python",extra_keywords:w("by cdef cimport cpdef ctypedef enum except extern gil include nogil property public readonly struct union DEF IF ELIF ELSE")})})})()),Yf.exports}Jb();var Jf={exports:{}},Xf;function ag(){return Xf||(Xf=1,(function(l,c){(function(d){d(ss())})(function(d){d.defineMode("javascript",function(f,m){var y=f.indentUnit,k=m.statementIndent,C=m.jsonld,w=m.json||C,S=m.trackScope!==!1,T=m.typescript,z=m.wordCharacters||/[\w$\xa1-\uffff]/,N=(function(){function E(qt){return{type:qt,style:"keyword"}}var K=E("keyword a"),xe=E("keyword b"),Ne=E("keyword c"),pe=E("keyword d"),Ue=E("operator"),Nt={type:"atom",style:"atom"};return{if:E("if"),while:K,with:K,else:xe,do:xe,try:xe,finally:xe,return:pe,break:pe,continue:pe,new:E("new"),delete:Ne,void:Ne,throw:Ne,debugger:E("debugger"),var:E("var"),const:E("var"),let:E("var"),function:E("function"),catch:E("catch"),for:E("for"),switch:E("switch"),case:E("case"),default:E("default"),in:Ue,typeof:Ue,instanceof:Ue,true:Nt,false:Nt,null:Nt,undefined:Nt,NaN:Nt,Infinity:Nt,this:E("this"),class:E("class"),super:E("atom"),yield:Ne,export:E("export"),import:E("import"),extends:Ne,await:Ne}})(),Y=/[+\-*&%=<>!?|~^@]/,H=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function U(E){for(var K=!1,xe,Ne=!1;(xe=E.next())!=null;){if(!K){if(xe=="/"&&!Ne)return;xe=="["?Ne=!0:Ne&&xe=="]"&&(Ne=!1)}K=!K&&xe=="\\"}}var Z,O;function F(E,K,xe){return Z=E,O=xe,K}function B(E,K){var xe=E.next();if(xe=='"'||xe=="'")return K.tokenize=$(xe),K.tokenize(E,K);if(xe=="."&&E.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return F("number","number");if(xe=="."&&E.match(".."))return F("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(xe))return F(xe);if(xe=="="&&E.eat(">"))return F("=>","operator");if(xe=="0"&&E.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return F("number","number");if(/\d/.test(xe))return E.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),F("number","number");if(xe=="/")return E.eat("*")?(K.tokenize=q,q(E,K)):E.eat("/")?(E.skipToEnd(),F("comment","comment")):zn(E,K,1)?(U(E),E.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),F("regexp","string-2")):(E.eat("="),F("operator","operator",E.current()));if(xe=="`")return K.tokenize=ce,ce(E,K);if(xe=="#"&&E.peek()=="!")return E.skipToEnd(),F("meta","meta");if(xe=="#"&&E.eatWhile(z))return F("variable","property");if(xe=="<"&&E.match("!--")||xe=="-"&&E.match("->")&&!/\S/.test(E.string.slice(0,E.start)))return E.skipToEnd(),F("comment","comment");if(Y.test(xe))return(xe!=">"||!K.lexical||K.lexical.type!=">")&&(E.eat("=")?(xe=="!"||xe=="=")&&E.eat("="):/[<>*+\-|&?]/.test(xe)&&(E.eat(xe),xe==">"&&E.eat(xe))),xe=="?"&&E.eat(".")?F("."):F("operator","operator",E.current());if(z.test(xe)){E.eatWhile(z);var Ne=E.current();if(K.lastType!="."){if(N.propertyIsEnumerable(Ne)){var pe=N[Ne];return F(pe.type,pe.style,Ne)}if(Ne=="async"&&E.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return F("async","keyword",Ne)}return F("variable","variable",Ne)}}function $(E){return function(K,xe){var Ne=!1,pe;if(C&&K.peek()=="@"&&K.match(H))return xe.tokenize=B,F("jsonld-keyword","meta");for(;(pe=K.next())!=null&&!(pe==E&&!Ne);)Ne=!Ne&&pe=="\\";return Ne||(xe.tokenize=B),F("string","string")}}function q(E,K){for(var xe=!1,Ne;Ne=E.next();){if(Ne=="/"&&xe){K.tokenize=B;break}xe=Ne=="*"}return F("comment","comment")}function ce(E,K){for(var xe=!1,Ne;(Ne=E.next())!=null;){if(!xe&&(Ne=="`"||Ne=="$"&&E.eat("{"))){K.tokenize=B;break}xe=!xe&&Ne=="\\"}return F("quasi","string-2",E.current())}var V="([{}])";function le(E,K){K.fatArrowAt&&(K.fatArrowAt=null);var xe=E.string.indexOf("=>",E.start);if(!(xe<0)){if(T){var Ne=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(E.string.slice(E.start,xe));Ne&&(xe=Ne.index)}for(var pe=0,Ue=!1,Nt=xe-1;Nt>=0;--Nt){var qt=E.string.charAt(Nt),hn=V.indexOf(qt);if(hn>=0&&hn<3){if(!pe){++Nt;break}if(--pe==0){qt=="("&&(Ue=!0);break}}else if(hn>=3&&hn<6)++pe;else if(z.test(qt))Ue=!0;else if(/["'\/`]/.test(qt))for(;;--Nt){if(Nt==0)return;var zr=E.string.charAt(Nt-1);if(zr==qt&&E.string.charAt(Nt-2)!="\\"){Nt--;break}}else if(Ue&&!pe){++Nt;break}}Ue&&!pe&&(K.fatArrowAt=Nt)}}var Pe={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function we(E,K,xe,Ne,pe,Ue){this.indented=E,this.column=K,this.type=xe,this.prev=pe,this.info=Ue,Ne!=null&&(this.align=Ne)}function oe(E,K){if(!S)return!1;for(var xe=E.localVars;xe;xe=xe.next)if(xe.name==K)return!0;for(var Ne=E.context;Ne;Ne=Ne.prev)for(var xe=Ne.vars;xe;xe=xe.next)if(xe.name==K)return!0}function Fe(E,K,xe,Ne,pe){var Ue=E.cc;for(re.state=E,re.stream=pe,re.marked=null,re.cc=Ue,re.style=K,E.lexical.hasOwnProperty("align")||(E.lexical.align=!0);;){var Nt=Ue.length?Ue.pop():w?Ge:Ie;if(Nt(xe,Ne)){for(;Ue.length&&Ue[Ue.length-1].lex;)Ue.pop()();return re.marked?re.marked:xe=="variable"&&oe(E,Ne)?"variable-2":K}}}var re={state:null,marked:null,cc:null};function be(){for(var E=arguments.length-1;E>=0;E--)re.cc.push(arguments[E])}function L(){return be.apply(null,arguments),!0}function ee(E,K){for(var xe=K;xe;xe=xe.next)if(xe.name==E)return!0;return!1}function X(E){var K=re.state;if(re.marked="def",!!S){if(K.context){if(K.lexical.info=="var"&&K.context&&K.context.block){var xe=A(E,K.context);if(xe!=null){K.context=xe;return}}else if(!ee(E,K.localVars)){K.localVars=new D(E,K.localVars);return}}m.globalVars&&!ee(E,K.globalVars)&&(K.globalVars=new D(E,K.globalVars))}}function A(E,K){if(K)if(K.block){var xe=A(E,K.prev);return xe?xe==K.prev?K:new M(xe,K.vars,!0):null}else return ee(E,K.vars)?K:new M(K.prev,new D(E,K.vars),!1);else return null}function P(E){return E=="public"||E=="private"||E=="protected"||E=="abstract"||E=="readonly"}function M(E,K,xe){this.prev=E,this.vars=K,this.block=xe}function D(E,K){this.name=E,this.next=K}var Q=new D("this",new D("arguments",null));function Se(){re.state.context=new M(re.state.context,re.state.localVars,!1),re.state.localVars=Q}function Ae(){re.state.context=new M(re.state.context,re.state.localVars,!0),re.state.localVars=null}Se.lex=Ae.lex=!0;function $e(){re.state.localVars=re.state.context.vars,re.state.context=re.state.context.prev}$e.lex=!0;function Te(E,K){var xe=function(){var Ne=re.state,pe=Ne.indented;if(Ne.lexical.type=="stat")pe=Ne.lexical.indented;else for(var Ue=Ne.lexical;Ue&&Ue.type==")"&&Ue.align;Ue=Ue.prev)pe=Ue.indented;Ne.lexical=new we(pe,re.stream.column(),E,null,Ne.lexical,K)};return xe.lex=!0,xe}function Oe(){var E=re.state;E.lexical.prev&&(E.lexical.type==")"&&(E.indented=E.lexical.indented),E.lexical=E.lexical.prev)}Oe.lex=!0;function qe(E){function K(xe){return xe==E?L():E==";"||xe=="}"||xe==")"||xe=="]"?be():L(K)}return K}function Ie(E,K){return E=="var"?L(Te("vardef",K),pr,qe(";"),Oe):E=="keyword a"?L(Te("form"),Yt,Ie,Oe):E=="keyword b"?L(Te("form"),Ie,Oe):E=="keyword d"?re.stream.match(/^\s*$/,!1)?L():L(Te("stat"),jt,qe(";"),Oe):E=="debugger"?L(qe(";")):E=="{"?L(Te("}"),Ae,Nn,Oe,$e):E==";"?L():E=="if"?(re.state.lexical.info=="else"&&re.state.cc[re.state.cc.length-1]==Oe&&re.state.cc.pop()(),L(Te("form"),Yt,Ie,Oe,Ir)):E=="function"?L(Dn):E=="for"?L(Te("form"),Ae,$r,Ie,$e,Oe):E=="class"||T&&K=="interface"?(re.marked="keyword",L(Te("form",E=="class"?E:K),ni,Oe)):E=="variable"?T&&K=="declare"?(re.marked="keyword",L(Ie)):T&&(K=="module"||K=="enum"||K=="type")&&re.stream.match(/^\s*\w/,!1)?(re.marked="keyword",K=="enum"?L(Ve):K=="type"?L(Os,qe("operator"),kt,qe(";")):L(Te("form"),un,qe("{"),Te("}"),Nn,Oe,Oe)):T&&K=="namespace"?(re.marked="keyword",L(Te("form"),Ge,Ie,Oe)):T&&K=="abstract"?(re.marked="keyword",L(Ie)):L(Te("stat"),St):E=="switch"?L(Te("form"),Yt,qe("{"),Te("}","switch"),Ae,Nn,Oe,Oe,$e):E=="case"?L(Ge,qe(":")):E=="default"?L(qe(":")):E=="catch"?L(Te("form"),Se,et,Ie,Oe,$e):E=="export"?L(Te("stat"),zi,Oe):E=="import"?L(Te("stat"),bi,Oe):E=="async"?L(Ie):K=="@"?L(Ge,Ie):be(Te("stat"),Ge,qe(";"),Oe)}function et(E){if(E=="(")return L(Mn,qe(")"))}function Ge(E,K){return Ut(E,K,!1)}function Wt(E,K){return Ut(E,K,!0)}function Yt(E){return E!="("?be():L(Te(")"),jt,qe(")"),Oe)}function Ut(E,K,xe){if(re.state.fatArrowAt==re.stream.start){var Ne=xe?rt:Xe;if(E=="(")return L(Se,Te(")"),yt(Mn,")"),Oe,qe("=>"),Ne,$e);if(E=="variable")return be(Se,un,qe("=>"),Ne,$e)}var pe=xe?nt:tt;return Pe.hasOwnProperty(E)?L(pe):E=="function"?L(Dn,pe):E=="class"||T&&K=="interface"?(re.marked="keyword",L(Te("form"),ka,Oe)):E=="keyword c"||E=="async"?L(xe?Wt:Ge):E=="("?L(Te(")"),jt,qe(")"),Oe,pe):E=="operator"||E=="spread"?L(xe?Wt:Ge):E=="["?L(Te("]"),Zt,Oe,pe):E=="{"?Kt(dt,"}",null,pe):E=="quasi"?be(ot,pe):E=="new"?L(ue(xe)):L()}function jt(E){return E.match(/[;\}\)\],]/)?be():be(Ge)}function tt(E,K){return E==","?L(jt):nt(E,K,!1)}function nt(E,K,xe){var Ne=xe==!1?tt:nt,pe=xe==!1?Ge:Wt;if(E=="=>")return L(Se,xe?rt:Xe,$e);if(E=="operator")return/\+\+|--/.test(K)||T&&K=="!"?L(Ne):T&&K=="<"&&re.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?L(Te(">"),yt(kt,">"),Oe,Ne):K=="?"?L(Ge,qe(":"),pe):L(pe);if(E=="quasi")return be(ot,Ne);if(E!=";"){if(E=="(")return Kt(Wt,")","call",Ne);if(E==".")return L(Ke,Ne);if(E=="[")return L(Te("]"),jt,qe("]"),Oe,Ne);if(T&&K=="as")return re.marked="keyword",L(kt,Ne);if(E=="regexp")return re.state.lastType=re.marked="operator",re.stream.backUp(re.stream.pos-re.stream.start-1),L(pe)}}function ot(E,K){return E!="quasi"?be():K.slice(K.length-2)!="${"?L(ot):L(jt,ct)}function ct(E){if(E=="}")return re.marked="string-2",re.state.tokenize=ce,L(ot)}function Xe(E){return le(re.stream,re.state),be(E=="{"?Ie:Ge)}function rt(E){return le(re.stream,re.state),be(E=="{"?Ie:Wt)}function ue(E){return function(K){return K=="."?L(E?ge:ke):K=="variable"&&T?L(On,E?nt:tt):be(E?Wt:Ge)}}function ke(E,K){if(K=="target")return re.marked="keyword",L(tt)}function ge(E,K){if(K=="target")return re.marked="keyword",L(nt)}function St(E){return E==":"?L(Oe,Ie):be(tt,qe(";"),Oe)}function Ke(E){if(E=="variable")return re.marked="property",L()}function dt(E,K){if(E=="async")return re.marked="property",L(dt);if(E=="variable"||re.style=="keyword"){if(re.marked="property",K=="get"||K=="set")return L(Ze);var xe;return T&&re.state.fatArrowAt==re.stream.start&&(xe=re.stream.match(/^\s*:\s*/,!1))&&(re.state.fatArrowAt=re.stream.pos+xe[0].length),L(Ct)}else{if(E=="number"||E=="string")return re.marked=C?"property":re.style+" property",L(Ct);if(E=="jsonld-keyword")return L(Ct);if(T&&P(K))return re.marked="keyword",L(dt);if(E=="[")return L(Ge,Zn,qe("]"),Ct);if(E=="spread")return L(Wt,Ct);if(K=="*")return re.marked="keyword",L(dt);if(E==":")return be(Ct)}}function Ze(E){return E!="variable"?be(Ct):(re.marked="property",L(Dn))}function Ct(E){if(E==":")return L(Wt);if(E=="(")return be(Dn)}function yt(E,K,xe){function Ne(pe,Ue){if(xe?xe.indexOf(pe)>-1:pe==","){var Nt=re.state.lexical;return Nt.info=="call"&&(Nt.pos=(Nt.pos||0)+1),L(function(qt,hn){return qt==K||hn==K?be():be(E)},Ne)}return pe==K||Ue==K?L():xe&&xe.indexOf(";")>-1?be(E):L(qe(K))}return function(pe,Ue){return pe==K||Ue==K?L():be(E,Ne)}}function Kt(E,K,xe){for(var Ne=3;Ne<arguments.length;Ne++)re.cc.push(arguments[Ne]);return L(Te(K,xe),yt(E,K),Oe)}function Nn(E){return E=="}"?L():be(Ie,Nn)}function Zn(E,K){if(T){if(E==":")return L(kt);if(K=="?")return L(Zn)}}function Lr(E,K){if(T&&(E==":"||K=="in"))return L(kt)}function Ar(E){if(T&&E==":")return re.stream.match(/^\s*\w+\s+is\b/,!1)?L(Ge,yi,kt):L(kt)}function yi(E,K){if(K=="is")return re.marked="keyword",L()}function kt(E,K){if(K=="keyof"||K=="typeof"||K=="infer"||K=="readonly")return re.marked="keyword",L(K=="typeof"?Wt:kt);if(E=="variable"||K=="void")return re.marked="type",L(er);if(K=="|"||K=="&")return L(kt);if(E=="string"||E=="number"||E=="atom")return L(er);if(E=="[")return L(Te("]"),yt(kt,"]",","),Oe,er);if(E=="{")return L(Te("}"),st,Oe,er);if(E=="(")return L(yt(Vt,")"),Rr,er);if(E=="<")return L(yt(kt,">"),kt);if(E=="quasi")return be(nn,er)}function Rr(E){if(E=="=>")return L(kt)}function st(E){return E.match(/[\}\)\]]/)?L():E==","||E==";"?L(st):be(dr,st)}function dr(E,K){if(E=="variable"||re.style=="keyword")return re.marked="property",L(dr);if(K=="?"||E=="number"||E=="string")return L(dr);if(E==":")return L(kt);if(E=="[")return L(qe("variable"),Lr,qe("]"),dr);if(E=="(")return be(Kr,dr);if(!E.match(/[;\}\)\],]/))return L()}function nn(E,K){return E!="quasi"?be():K.slice(K.length-2)!="${"?L(nn):L(kt,zt)}function zt(E){if(E=="}")return re.marked="string-2",re.state.tokenize=ce,L(nn)}function Vt(E,K){return E=="variable"&&re.stream.match(/^\s*[?:]/,!1)||K=="?"?L(Vt):E==":"?L(kt):E=="spread"?L(Vt):be(kt)}function er(E,K){if(K=="<")return L(Te(">"),yt(kt,">"),Oe,er);if(K=="|"||E=="."||K=="&")return L(kt);if(E=="[")return L(kt,qe("]"),er);if(K=="extends"||K=="implements")return re.marked="keyword",L(kt);if(K=="?")return L(kt,qe(":"),kt)}function On(E,K){if(K=="<")return L(Te(">"),yt(kt,">"),Oe,er)}function vn(){return be(kt,Qt)}function Qt(E,K){if(K=="=")return L(kt)}function pr(E,K){return K=="enum"?(re.marked="keyword",L(Ve)):be(un,Zn,Yn,wa)}function un(E,K){if(T&&P(K))return re.marked="keyword",L(un);if(E=="variable")return X(K),L();if(E=="spread")return L(un);if(E=="[")return Kt(vi,"]");if(E=="{")return Kt(hr,"}")}function hr(E,K){return E=="variable"&&!re.stream.match(/^\s*:/,!1)?(X(K),L(Yn)):(E=="variable"&&(re.marked="property"),E=="spread"?L(un):E=="}"?be():E=="["?L(Ge,qe("]"),qe(":"),hr):L(qe(":"),un,Yn))}function vi(){return be(un,Yn)}function Yn(E,K){if(K=="=")return L(Wt)}function wa(E){if(E==",")return L(pr)}function Ir(E,K){if(E=="keyword b"&&K=="else")return L(Te("form","else"),Ie,Oe)}function $r(E,K){if(K=="await")return L($r);if(E=="(")return L(Te(")"),Or,Oe)}function Or(E){return E=="var"?L(pr,Sn):E=="variable"?L(Sn):be(Sn)}function Sn(E,K){return E==")"?L():E==";"?L(Sn):K=="in"||K=="of"?(re.marked="keyword",L(Ge,Sn)):be(Ge,Sn)}function Dn(E,K){if(K=="*")return re.marked="keyword",L(Dn);if(E=="variable")return X(K),L(Dn);if(E=="(")return L(Se,Te(")"),yt(Mn,")"),Oe,Ar,Ie,$e);if(T&&K=="<")return L(Te(">"),yt(vn,">"),Oe,Dn)}function Kr(E,K){if(K=="*")return re.marked="keyword",L(Kr);if(E=="variable")return X(K),L(Kr);if(E=="(")return L(Se,Te(")"),yt(Mn,")"),Oe,Ar,$e);if(T&&K=="<")return L(Te(">"),yt(vn,">"),Oe,Kr)}function Os(E,K){if(E=="keyword"||E=="variable")return re.marked="type",L(Os);if(K=="<")return L(Te(">"),yt(vn,">"),Oe)}function Mn(E,K){return K=="@"&&L(Ge,Mn),E=="spread"?L(Mn):T&&P(K)?(re.marked="keyword",L(Mn)):T&&E=="this"?L(Zn,Yn):be(un,Zn,Yn)}function ka(E,K){return E=="variable"?ni(E,K):Dr(E,K)}function ni(E,K){if(E=="variable")return X(K),L(Dr)}function Dr(E,K){if(K=="<")return L(Te(">"),yt(vn,">"),Oe,Dr);if(K=="extends"||K=="implements"||T&&E==",")return K=="implements"&&(re.marked="keyword"),L(T?kt:Ge,Dr);if(E=="{")return L(Te("}"),sr,Oe)}function sr(E,K){if(E=="async"||E=="variable"&&(K=="static"||K=="get"||K=="set"||T&&P(K))&&re.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1))return re.marked="keyword",L(sr);if(E=="variable"||re.style=="keyword")return re.marked="property",L(xi,sr);if(E=="number"||E=="string")return L(xi,sr);if(E=="[")return L(Ge,Zn,qe("]"),xi,sr);if(K=="*")return re.marked="keyword",L(sr);if(T&&E=="(")return be(Kr,sr);if(E==";"||E==",")return L(sr);if(E=="}")return L();if(K=="@")return L(Ge,sr)}function xi(E,K){if(K=="!"||K=="?")return L(xi);if(E==":")return L(kt,Yn);if(K=="=")return L(Wt);var xe=re.state.lexical.prev,Ne=xe&&xe.info=="interface";return be(Ne?Kr:Dn)}function zi(E,K){return K=="*"?(re.marked="keyword",L(Mr,qe(";"))):K=="default"?(re.marked="keyword",L(Ge,qe(";"))):E=="{"?L(yt(Sr,"}"),Mr,qe(";")):be(Ie)}function Sr(E,K){if(K=="as")return re.marked="keyword",L(qe("variable"));if(E=="variable")return be(Wt,Sr)}function bi(E){return E=="string"?L():E=="("?be(Ge):E=="."?be(tt):be(as,mt,Mr)}function as(E,K){return E=="{"?Kt(as,"}"):(E=="variable"&&X(K),K=="*"&&(re.marked="keyword"),L(ri))}function mt(E){if(E==",")return L(as,mt)}function ri(E,K){if(K=="as")return re.marked="keyword",L(as)}function Mr(E,K){if(K=="from")return re.marked="keyword",L(Ge)}function Zt(E){return E=="]"?L():be(yt(Wt,"]"))}function Ve(){return be(Te("form"),un,qe("{"),Te("}"),yt(_r,"}"),Oe,Oe)}function _r(){return be(un,Yn)}function Fi(E,K){return E.lastType=="operator"||E.lastType==","||Y.test(K.charAt(0))||/[,.]/.test(K.charAt(0))}function zn(E,K,xe){return K.tokenize==B&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(K.lastType)||K.lastType=="quasi"&&/\{\s*$/.test(E.string.slice(0,E.pos-(xe||0)))}return{startState:function(E){var K={tokenize:B,lastType:"sof",cc:[],lexical:new we((E||0)-y,0,"block",!1),localVars:m.localVars,context:m.localVars&&new M(null,null,!1),indented:E||0};return m.globalVars&&typeof m.globalVars=="object"&&(K.globalVars=m.globalVars),K},token:function(E,K){if(E.sol()&&(K.lexical.hasOwnProperty("align")||(K.lexical.align=!1),K.indented=E.indentation(),le(E,K)),K.tokenize!=q&&E.eatSpace())return null;var xe=K.tokenize(E,K);return Z=="comment"?xe:(K.lastType=Z=="operator"&&(O=="++"||O=="--")?"incdec":Z,Fe(K,xe,Z,O,E))},indent:function(E,K){if(E.tokenize==q||E.tokenize==ce)return d.Pass;if(E.tokenize!=B)return 0;var xe=K&&K.charAt(0),Ne=E.lexical,pe;if(!/^\s*else\b/.test(K))for(var Ue=E.cc.length-1;Ue>=0;--Ue){var Nt=E.cc[Ue];if(Nt==Oe)Ne=Ne.prev;else if(Nt!=Ir&&Nt!=$e)break}for(;(Ne.type=="stat"||Ne.type=="form")&&(xe=="}"||(pe=E.cc[E.cc.length-1])&&(pe==tt||pe==nt)&&!/^[,\.=+\-*:?[\(]/.test(K));)Ne=Ne.prev;k&&Ne.type==")"&&Ne.prev.type=="stat"&&(Ne=Ne.prev);var qt=Ne.type,hn=xe==qt;return qt=="vardef"?Ne.indented+(E.lastType=="operator"||E.lastType==","?Ne.info.length+1:0):qt=="form"&&xe=="{"?Ne.indented:qt=="form"?Ne.indented+y:qt=="stat"?Ne.indented+(Fi(E,K)?k||y:0):Ne.info=="switch"&&!hn&&m.doubleIndentSwitch!=!1?Ne.indented+(/^(?:case|default)\b/.test(K)?y:2*y):Ne.align?Ne.column+(hn?0:1):Ne.indented+(hn?0:y)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:w?null:"/*",blockCommentEnd:w?null:"*/",blockCommentContinue:w?null:" * ",lineComment:w?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:w?"json":"javascript",jsonldMode:C,jsonMode:w,expressionAllowed:zn,skipExpression:function(E){Fe(E,"atom","atom","true",new d.StringStream("",2,null))}}}),d.registerHelper("wordChars","javascript",/[\w$]/),d.defineMIME("text/javascript","javascript"),d.defineMIME("text/ecmascript","javascript"),d.defineMIME("application/javascript","javascript"),d.defineMIME("application/x-javascript","javascript"),d.defineMIME("application/ecmascript","javascript"),d.defineMIME("application/json",{name:"javascript",json:!0}),d.defineMIME("application/x-json",{name:"javascript",json:!0}),d.defineMIME("application/manifest+json",{name:"javascript",json:!0}),d.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),d.defineMIME("text/typescript",{name:"javascript",typescript:!0}),d.defineMIME("application/typescript",{name:"javascript",typescript:!0})})})()),Jf.exports}ag();var Qf={exports:{}},Zf;function Xb(){return Zf||(Zf=1,(function(l,c){(function(d){d(ss())})(function(d){function f(A,P,M,D,Q,Se){this.indented=A,this.column=P,this.type=M,this.info=D,this.align=Q,this.prev=Se}function m(A,P,M,D){var Q=A.indented;return A.context&&A.context.type=="statement"&&M!="statement"&&(Q=A.context.indented),A.context=new f(Q,P,M,D,null,A.context)}function y(A){var P=A.context.type;return(P==")"||P=="]"||P=="}")&&(A.indented=A.context.indented),A.context=A.context.prev}function k(A,P,M){if(P.prevToken=="variable"||P.prevToken=="type"||/\S(?:[^- ]>|[*\]])\s*$|\*$/.test(A.string.slice(0,M))||P.typeAtEndOfLine&&A.column()==A.indentation())return!0}function C(A){for(;;){if(!A||A.type=="top")return!0;if(A.type=="}"&&A.prev.info!="namespace")return!1;A=A.prev}}d.defineMode("clike",function(A,P){var M=A.indentUnit,D=P.statementIndentUnit||M,Q=P.dontAlignCalls,Se=P.keywords||{},Ae=P.types||{},$e=P.builtin||{},Te=P.blockKeywords||{},Oe=P.defKeywords||{},qe=P.atoms||{},Ie=P.hooks||{},et=P.multiLineStrings,Ge=P.indentStatements!==!1,Wt=P.indentSwitch!==!1,Yt=P.namespaceSeparator,Ut=P.isPunctuationChar||/[\[\]{}\(\),;\:\.]/,jt=P.numberStart||/[\d\.]/,tt=P.number||/^(?:0x[a-f\d]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,nt=P.isOperatorChar||/[+\-*&%=<>!?|\/]/,ot=P.isIdentifierChar||/[\w\$_\xa1-\uffff]/,ct=P.isReservedIdentifier||!1,Xe,rt;function ue(Ke,dt){var Ze=Ke.next();if(Ie[Ze]){var Ct=Ie[Ze](Ke,dt);if(Ct!==!1)return Ct}if(Ze=='"'||Ze=="'")return dt.tokenize=ke(Ze),dt.tokenize(Ke,dt);if(jt.test(Ze)){if(Ke.backUp(1),Ke.match(tt))return"number";Ke.next()}if(Ut.test(Ze))return Xe=Ze,null;if(Ze=="/"){if(Ke.eat("*"))return dt.tokenize=ge,ge(Ke,dt);if(Ke.eat("/"))return Ke.skipToEnd(),"comment"}if(nt.test(Ze)){for(;!Ke.match(/^\/[\/*]/,!1)&&Ke.eat(nt););return"operator"}if(Ke.eatWhile(ot),Yt)for(;Ke.match(Yt);)Ke.eatWhile(ot);var yt=Ke.current();return S(Se,yt)?(S(Te,yt)&&(Xe="newstatement"),S(Oe,yt)&&(rt=!0),"keyword"):S(Ae,yt)?"type":S($e,yt)||ct&&ct(yt)?(S(Te,yt)&&(Xe="newstatement"),"builtin"):S(qe,yt)?"atom":"variable"}function ke(Ke){return function(dt,Ze){for(var Ct=!1,yt,Kt=!1;(yt=dt.next())!=null;){if(yt==Ke&&!Ct){Kt=!0;break}Ct=!Ct&&yt=="\\"}return(Kt||!(Ct||et))&&(Ze.tokenize=null),"string"}}function ge(Ke,dt){for(var Ze=!1,Ct;Ct=Ke.next();){if(Ct=="/"&&Ze){dt.tokenize=null;break}Ze=Ct=="*"}return"comment"}function St(Ke,dt){P.typeFirstDefinitions&&Ke.eol()&&C(dt.context)&&(dt.typeAtEndOfLine=k(Ke,dt,Ke.pos))}return{startState:function(Ke){return{tokenize:null,context:new f((Ke||0)-M,0,"top",null,!1),indented:0,startOfLine:!0,prevToken:null}},token:function(Ke,dt){var Ze=dt.context;if(Ke.sol()&&(Ze.align==null&&(Ze.align=!1),dt.indented=Ke.indentation(),dt.startOfLine=!0),Ke.eatSpace())return St(Ke,dt),null;Xe=rt=null;var Ct=(dt.tokenize||ue)(Ke,dt);if(Ct=="comment"||Ct=="meta")return Ct;if(Ze.align==null&&(Ze.align=!0),Xe==";"||Xe==":"||Xe==","&&Ke.match(/^\s*(?:\/\/.*)?$/,!1))for(;dt.context.type=="statement";)y(dt);else if(Xe=="{")m(dt,Ke.column(),"}");else if(Xe=="[")m(dt,Ke.column(),"]");else if(Xe=="(")m(dt,Ke.column(),")");else if(Xe=="}"){for(;Ze.type=="statement";)Ze=y(dt);for(Ze.type=="}"&&(Ze=y(dt));Ze.type=="statement";)Ze=y(dt)}else Xe==Ze.type?y(dt):Ge&&((Ze.type=="}"||Ze.type=="top")&&Xe!=";"||Ze.type=="statement"&&Xe=="newstatement")&&m(dt,Ke.column(),"statement",Ke.current());if(Ct=="variable"&&(dt.prevToken=="def"||P.typeFirstDefinitions&&k(Ke,dt,Ke.start)&&C(dt.context)&&Ke.match(/^\s*\(/,!1))&&(Ct="def"),Ie.token){var yt=Ie.token(Ke,dt,Ct);yt!==void 0&&(Ct=yt)}return Ct=="def"&&P.styleDefs===!1&&(Ct="variable"),dt.startOfLine=!1,dt.prevToken=rt?"def":Ct||Xe,St(Ke,dt),Ct},indent:function(Ke,dt){if(Ke.tokenize!=ue&&Ke.tokenize!=null||Ke.typeAtEndOfLine&&C(Ke.context))return d.Pass;var Ze=Ke.context,Ct=dt&&dt.charAt(0),yt=Ct==Ze.type;if(Ze.type=="statement"&&Ct=="}"&&(Ze=Ze.prev),P.dontIndentStatements)for(;Ze.type=="statement"&&P.dontIndentStatements.test(Ze.info);)Ze=Ze.prev;if(Ie.indent){var Kt=Ie.indent(Ke,Ze,dt,M);if(typeof Kt=="number")return Kt}var Nn=Ze.prev&&Ze.prev.info=="switch";if(P.allmanIndentation&&/[{(]/.test(Ct)){for(;Ze.type!="top"&&Ze.type!="}";)Ze=Ze.prev;return Ze.indented}return Ze.type=="statement"?Ze.indented+(Ct=="{"?0:D):Ze.align&&(!Q||Ze.type!=")")?Ze.column+(yt?0:1):Ze.type==")"&&!yt?Ze.indented+D:Ze.indented+(yt?0:M)+(!yt&&Nn&&!/^(?:case|default)\b/.test(dt)?M:0)},electricInput:Wt?/^\s*(?:case .*?:|default:|\{\}?|\})$/:/^\s*[{}]$/,blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:"//",fold:"brace"}});function w(A){for(var P={},M=A.split(" "),D=0;D<M.length;++D)P[M[D]]=!0;return P}function S(A,P){return typeof A=="function"?A(P):A.propertyIsEnumerable(P)}var T="auto if break case register continue return default do sizeof static else struct switch extern typedef union for goto while enum const volatile inline restrict asm fortran",z="alignas alignof and and_eq audit axiom bitand bitor catch class compl concept constexpr const_cast decltype delete dynamic_cast explicit export final friend import module mutable namespace new noexcept not not_eq operator or or_eq override private protected public reinterpret_cast requires static_assert static_cast template this thread_local throw try typeid typename using virtual xor xor_eq",N="bycopy byref in inout oneway out self super atomic nonatomic retain copy readwrite readonly strong weak assign typeof nullable nonnull null_resettable _cmd @interface @implementation @end @protocol @encode @property @synthesize @dynamic @class @public @package @private @protected @required @optional @try @catch @finally @import @selector @encode @defs @synchronized @autoreleasepool @compatibility_alias @available",Y="FOUNDATION_EXPORT FOUNDATION_EXTERN NS_INLINE NS_FORMAT_FUNCTION  NS_RETURNS_RETAINEDNS_ERROR_ENUM NS_RETURNS_NOT_RETAINED NS_RETURNS_INNER_POINTER NS_DESIGNATED_INITIALIZER NS_ENUM NS_OPTIONS NS_REQUIRES_NIL_TERMINATION NS_ASSUME_NONNULL_BEGIN NS_ASSUME_NONNULL_END NS_SWIFT_NAME NS_REFINED_FOR_SWIFT",H=w("int long char short double float unsigned signed void bool"),U=w("SEL instancetype id Class Protocol BOOL");function Z(A){return S(H,A)||/.+_t$/.test(A)}function O(A){return Z(A)||S(U,A)}var F="case do else for if switch while struct enum union",B="struct enum union";function $(A,P){if(!P.startOfLine)return!1;for(var M,D=null;M=A.peek();){if(M=="\\"&&A.match(/^.$/)){D=$;break}else if(M=="/"&&A.match(/^\/[\/\*]/,!1))break;A.next()}return P.tokenize=D,"meta"}function q(A,P){return P.prevToken=="type"?"type":!1}function ce(A){return!A||A.length<2||A[0]!="_"?!1:A[1]=="_"||A[1]!==A[1].toLowerCase()}function V(A){return A.eatWhile(/[\w\.']/),"number"}function le(A,P){if(A.backUp(1),A.match(/^(?:R|u8R|uR|UR|LR)/)){var M=A.match(/^"([^\s\\()]{0,16})\(/);return M?(P.cpp11RawStringDelim=M[1],P.tokenize=oe,oe(A,P)):!1}return A.match(/^(?:u8|u|U|L)/)?A.match(/^["']/,!1)?"string":!1:(A.next(),!1)}function Pe(A){var P=/(\w+)::~?(\w+)$/.exec(A);return P&&P[1]==P[2]}function we(A,P){for(var M;(M=A.next())!=null;)if(M=='"'&&!A.eat('"')){P.tokenize=null;break}return"string"}function oe(A,P){var M=P.cpp11RawStringDelim.replace(/[^\w\s]/g,"\\$&"),D=A.match(new RegExp(".*?\\)"+M+'"'));return D?P.tokenize=null:A.skipToEnd(),"string"}function Fe(A,P){typeof A=="string"&&(A=[A]);var M=[];function D(Se){if(Se)for(var Ae in Se)Se.hasOwnProperty(Ae)&&M.push(Ae)}D(P.keywords),D(P.types),D(P.builtin),D(P.atoms),M.length&&(P.helperType=A[0],d.registerHelper("hintWords",A[0],M));for(var Q=0;Q<A.length;++Q)d.defineMIME(A[Q],P)}Fe(["text/x-csrc","text/x-c","text/x-chdr"],{name:"clike",keywords:w(T),types:Z,blockKeywords:w(F),defKeywords:w(B),typeFirstDefinitions:!0,atoms:w("NULL true false"),isReservedIdentifier:ce,hooks:{"#":$,"*":q},modeProps:{fold:["brace","include"]}}),Fe(["text/x-c++src","text/x-c++hdr"],{name:"clike",keywords:w(T+" "+z),types:Z,blockKeywords:w(F+" class try catch"),defKeywords:w(B+" class namespace"),typeFirstDefinitions:!0,atoms:w("true false NULL nullptr"),dontIndentStatements:/^template$/,isIdentifierChar:/[\w\$_~\xa1-\uffff]/,isReservedIdentifier:ce,hooks:{"#":$,"*":q,u:le,U:le,L:le,R:le,0:V,1:V,2:V,3:V,4:V,5:V,6:V,7:V,8:V,9:V,token:function(A,P,M){if(M=="variable"&&A.peek()=="("&&(P.prevToken==";"||P.prevToken==null||P.prevToken=="}")&&Pe(A.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Fe("text/x-java",{name:"clike",keywords:w("abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try volatile while @interface"),types:w("var byte short int long float double boolean char void Boolean Byte Character Double Float Integer Long Number Object Short String StringBuffer StringBuilder Void"),blockKeywords:w("catch class do else finally for if switch try while"),defKeywords:w("class interface enum @interface"),typeFirstDefinitions:!0,atoms:w("true false null"),number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+\.?\d*|\.\d+)(?:e[-+]?[\d_]+)?)(u|ll?|l|f)?/i,hooks:{"@":function(A){return A.match("interface",!1)?!1:(A.eatWhile(/[\w\$_]/),"meta")},'"':function(A,P){return A.match(/""$/)?(P.tokenize=re,P.tokenize(A,P)):!1}},modeProps:{fold:["brace","import"]}}),Fe("text/x-csharp",{name:"clike",keywords:w("abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in init interface internal is lock namespace new operator out override params private protected public readonly record ref required return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual void volatile while add alias ascending descending dynamic from get global group into join let orderby partial remove select set value var yield"),types:w("Action Boolean Byte Char DateTime DateTimeOffset Decimal Double Func Guid Int16 Int32 Int64 Object SByte Single String Task TimeSpan UInt16 UInt32 UInt64 bool byte char decimal double short int long object sbyte float string ushort uint ulong"),blockKeywords:w("catch class do else finally for foreach if struct switch try while"),defKeywords:w("class interface namespace record struct var"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"@":function(A,P){return A.eat('"')?(P.tokenize=we,we(A,P)):(A.eatWhile(/[\w\$_]/),"meta")}}});function re(A,P){for(var M=!1;!A.eol();){if(!M&&A.match('"""')){P.tokenize=null;break}M=A.next()=="\\"&&!M}return"string"}function be(A){return function(P,M){for(var D;D=P.next();)if(D=="*"&&P.eat("/"))if(A==1){M.tokenize=null;break}else return M.tokenize=be(A-1),M.tokenize(P,M);else if(D=="/"&&P.eat("*"))return M.tokenize=be(A+1),M.tokenize(P,M);return"comment"}}Fe("text/x-scala",{name:"clike",keywords:w("abstract case catch class def do else extends final finally for forSome if implicit import lazy match new null object override package private protected return sealed super this throw trait try type val var while with yield _ assert assume require print println printf readLine readBoolean readByte readShort readChar readInt readLong readFloat readDouble"),types:w("AnyVal App Application Array BufferedIterator BigDecimal BigInt Char Console Either Enumeration Equiv Error Exception Fractional Function IndexedSeq Int Integral Iterable Iterator List Map Numeric Nil NotNull Option Ordered Ordering PartialFunction PartialOrdering Product Proxy Range Responder Seq Serializable Set Specializable Stream StringBuilder StringContext Symbol Throwable Traversable TraversableOnce Tuple Unit Vector Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void"),multiLineStrings:!0,blockKeywords:w("catch class enum do else finally for forSome if match switch try while"),defKeywords:w("class enum def object package trait type val var"),atoms:w("true false null"),indentStatements:!1,indentSwitch:!1,isOperatorChar:/[+\-*&%=<>!?|\/#:@]/,hooks:{"@":function(A){return A.eatWhile(/[\w\$_]/),"meta"},'"':function(A,P){return A.match('""')?(P.tokenize=re,P.tokenize(A,P)):!1},"'":function(A){return A.match(/^(\\[^'\s]+|[^\\'])'/)?"string-2":(A.eatWhile(/[\w\$_\xa1-\uffff]/),"atom")},"=":function(A,P){var M=P.context;return M.type=="}"&&M.align&&A.eat(">")?(P.context=new f(M.indented,M.column,M.type,M.info,null,M.prev),"operator"):!1},"/":function(A,P){return A.eat("*")?(P.tokenize=be(1),P.tokenize(A,P)):!1}},modeProps:{closeBrackets:{pairs:'()[]{}""',triples:'"'}}});function L(A){return function(P,M){for(var D=!1,Q,Se=!1;!P.eol();){if(!A&&!D&&P.match('"')){Se=!0;break}if(A&&P.match('"""')){Se=!0;break}Q=P.next(),!D&&Q=="$"&&P.match("{")&&P.skipTo("}"),D=!D&&Q=="\\"&&!A}return(Se||!A)&&(M.tokenize=null),"string"}}Fe("text/x-kotlin",{name:"clike",keywords:w("package as typealias class interface this super val operator var fun for is in This throw return annotation break continue object if else while do try when !in !is as? file import where by get set abstract enum open inner override private public internal protected catch finally out final vararg reified dynamic companion constructor init sealed field property receiver param sparam lateinit data inline noinline tailrec external annotation crossinline const operator infix suspend actual expect setparam value"),types:w("Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void Annotation Any BooleanArray ByteArray Char CharArray DeprecationLevel DoubleArray Enum FloatArray Function Int IntArray Lazy LazyThreadSafetyMode LongArray Nothing ShortArray Unit"),indentSwitch:!1,indentStatements:!1,multiLineStrings:!0,number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+(\.\d+)?|\.\d+)(?:e[-+]?[\d_]+)?)(ul?|l|f)?/i,blockKeywords:w("catch class do else finally for if where try while enum"),defKeywords:w("class val var object interface fun"),atoms:w("true false null this"),hooks:{"@":function(A){return A.eatWhile(/[\w\$_]/),"meta"},"*":function(A,P){return P.prevToken=="."?"variable":"operator"},'"':function(A,P){return P.tokenize=L(A.match('""')),P.tokenize(A,P)},"/":function(A,P){return A.eat("*")?(P.tokenize=be(1),P.tokenize(A,P)):!1},indent:function(A,P,M,D){var Q=M&&M.charAt(0);if((A.prevToken=="}"||A.prevToken==")")&&M=="")return A.indented;if(A.prevToken=="operator"&&M!="}"&&A.context.type!="}"||A.prevToken=="variable"&&Q=="."||(A.prevToken=="}"||A.prevToken==")")&&Q==".")return D*2+P.indented;if(P.align&&P.type=="}")return P.indented+(A.context.type==(M||"").charAt(0)?0:D)}},modeProps:{closeBrackets:{triples:'"'}}}),Fe(["x-shader/x-vertex","x-shader/x-fragment"],{name:"clike",keywords:w("sampler1D sampler2D sampler3D samplerCube sampler1DShadow sampler2DShadow const attribute uniform varying break continue discard return for while do if else struct in out inout"),types:w("float int bool void vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 mat2 mat3 mat4"),blockKeywords:w("for while do if else struct"),builtin:w("radians degrees sin cos tan asin acos atan pow exp log exp2 sqrt inversesqrt abs sign floor ceil fract mod min max clamp mix step smoothstep length distance dot cross normalize ftransform faceforward reflect refract matrixCompMult lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not texture1D texture1DProj texture1DLod texture1DProjLod texture2D texture2DProj texture2DLod texture2DProjLod texture3D texture3DProj texture3DLod texture3DProjLod textureCube textureCubeLod shadow1D shadow2D shadow1DProj shadow2DProj shadow1DLod shadow2DLod shadow1DProjLod shadow2DProjLod dFdx dFdy fwidth noise1 noise2 noise3 noise4"),atoms:w("true false gl_FragColor gl_SecondaryColor gl_Normal gl_Vertex gl_MultiTexCoord0 gl_MultiTexCoord1 gl_MultiTexCoord2 gl_MultiTexCoord3 gl_MultiTexCoord4 gl_MultiTexCoord5 gl_MultiTexCoord6 gl_MultiTexCoord7 gl_FogCoord gl_PointCoord gl_Position gl_PointSize gl_ClipVertex gl_FrontColor gl_BackColor gl_FrontSecondaryColor gl_BackSecondaryColor gl_TexCoord gl_FogFragCoord gl_FragCoord gl_FrontFacing gl_FragData gl_FragDepth gl_ModelViewMatrix gl_ProjectionMatrix gl_ModelViewProjectionMatrix gl_TextureMatrix gl_NormalMatrix gl_ModelViewMatrixInverse gl_ProjectionMatrixInverse gl_ModelViewProjectionMatrixInverse gl_TextureMatrixTranspose gl_ModelViewMatrixInverseTranspose gl_ProjectionMatrixInverseTranspose gl_ModelViewProjectionMatrixInverseTranspose gl_TextureMatrixInverseTranspose gl_NormalScale gl_DepthRange gl_ClipPlane gl_Point gl_FrontMaterial gl_BackMaterial gl_LightSource gl_LightModel gl_FrontLightModelProduct gl_BackLightModelProduct gl_TextureColor gl_EyePlaneS gl_EyePlaneT gl_EyePlaneR gl_EyePlaneQ gl_FogParameters gl_MaxLights gl_MaxClipPlanes gl_MaxTextureUnits gl_MaxTextureCoords gl_MaxVertexAttribs gl_MaxVertexUniformComponents gl_MaxVaryingFloats gl_MaxVertexTextureImageUnits gl_MaxTextureImageUnits gl_MaxFragmentUniformComponents gl_MaxCombineTextureImageUnits gl_MaxDrawBuffers"),indentSwitch:!1,hooks:{"#":$},modeProps:{fold:["brace","include"]}}),Fe("text/x-nesc",{name:"clike",keywords:w(T+" as atomic async call command component components configuration event generic implementation includes interface module new norace nx_struct nx_union post provides signal task uses abstract extends"),types:Z,blockKeywords:w(F),atoms:w("null true false"),hooks:{"#":$},modeProps:{fold:["brace","include"]}}),Fe("text/x-objectivec",{name:"clike",keywords:w(T+" "+N),types:O,builtin:w(Y),blockKeywords:w(F+" @synthesize @try @catch @finally @autoreleasepool @synchronized"),defKeywords:w(B+" @interface @implementation @protocol @class"),dontIndentStatements:/^@.*$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:ce,hooks:{"#":$,"*":q},modeProps:{fold:["brace","include"]}}),Fe("text/x-objectivec++",{name:"clike",keywords:w(T+" "+N+" "+z),types:O,builtin:w(Y),blockKeywords:w(F+" @synthesize @try @catch @finally @autoreleasepool @synchronized class try catch"),defKeywords:w(B+" @interface @implementation @protocol @class class namespace"),dontIndentStatements:/^@.*$|^template$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:ce,hooks:{"#":$,"*":q,u:le,U:le,L:le,R:le,0:V,1:V,2:V,3:V,4:V,5:V,6:V,7:V,8:V,9:V,token:function(A,P,M){if(M=="variable"&&A.peek()=="("&&(P.prevToken==";"||P.prevToken==null||P.prevToken=="}")&&Pe(A.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Fe("text/x-squirrel",{name:"clike",keywords:w("base break clone continue const default delete enum extends function in class foreach local resume return this throw typeof yield constructor instanceof static"),types:Z,blockKeywords:w("case catch class else for foreach if switch try while"),defKeywords:w("function local class"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"#":$},modeProps:{fold:["brace","include"]}});var ee=null;function X(A){return function(P,M){for(var D=!1,Q,Se=!1;!P.eol();){if(!D&&P.match('"')&&(A=="single"||P.match('""'))){Se=!0;break}if(!D&&P.match("``")){ee=X(A),Se=!0;break}Q=P.next(),D=A=="single"&&!D&&Q=="\\"}return Se&&(M.tokenize=null),"string"}}Fe("text/x-ceylon",{name:"clike",keywords:w("abstracts alias assembly assert assign break case catch class continue dynamic else exists extends finally for function given if import in interface is let module new nonempty object of out outer package return satisfies super switch then this throw try value void while"),types:function(A){var P=A.charAt(0);return P===P.toUpperCase()&&P!==P.toLowerCase()},blockKeywords:w("case catch class dynamic else finally for function if interface module new object switch try while"),defKeywords:w("class dynamic function interface module object package value"),builtin:w("abstract actual aliased annotation by default deprecated doc final formal late license native optional sealed see serializable shared suppressWarnings tagged throws variable"),isPunctuationChar:/[\[\]{}\(\),;\:\.`]/,isOperatorChar:/[+\-*&%=<>!?|^~:\/]/,numberStart:/[\d#$]/,number:/^(?:#[\da-fA-F_]+|\$[01_]+|[\d_]+[kMGTPmunpf]?|[\d_]+\.[\d_]+(?:[eE][-+]?\d+|[kMGTPmunpf]|)|)/i,multiLineStrings:!0,typeFirstDefinitions:!0,atoms:w("true false null larger smaller equal empty finished"),indentSwitch:!1,styleDefs:!1,hooks:{"@":function(A){return A.eatWhile(/[\w\$_]/),"meta"},'"':function(A,P){return P.tokenize=X(A.match('""')?"triple":"single"),P.tokenize(A,P)},"`":function(A,P){return!ee||!A.match("`")?!1:(P.tokenize=ee,ee=null,P.tokenize(A,P))},"'":function(A){return A.eatWhile(/[\w\$_\xa1-\uffff]/),"atom"},token:function(A,P,M){if((M=="variable"||M=="type")&&P.prevToken==".")return"variable-2"}},modeProps:{fold:["brace","import"],closeBrackets:{triples:'"'}}})})})()),Qf.exports}Xb();var em={exports:{}},tm;function og(){return tm||(tm=1,(function(l,c){(function(d){d(ss())})(function(d){var f={autoSelfClosers:{area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},implicitlyClosed:{dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},contextGrabbers:{dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}},doNotIndent:{pre:!0},allowUnquoted:!0,allowMissing:!0,caseFold:!0},m={autoSelfClosers:{},implicitlyClosed:{},contextGrabbers:{},doNotIndent:{},allowUnquoted:!1,allowMissing:!1,allowMissingTagName:!1,caseFold:!1};d.defineMode("xml",function(y,k){var C=y.indentUnit,w={},S=k.htmlMode?f:m;for(var T in S)w[T]=S[T];for(var T in k)w[T]=k[T];var z,N;function Y(L,ee){function X(M){return ee.tokenize=M,M(L,ee)}var A=L.next();if(A=="<")return L.eat("!")?L.eat("[")?L.match("CDATA[")?X(Z("atom","]]>")):null:L.match("--")?X(Z("comment","-->")):L.match("DOCTYPE",!0,!0)?(L.eatWhile(/[\w\._\-]/),X(O(1))):null:L.eat("?")?(L.eatWhile(/[\w\._\-]/),ee.tokenize=Z("meta","?>"),"meta"):(z=L.eat("/")?"closeTag":"openTag",ee.tokenize=H,"tag bracket");if(A=="&"){var P;return L.eat("#")?L.eat("x")?P=L.eatWhile(/[a-fA-F\d]/)&&L.eat(";"):P=L.eatWhile(/[\d]/)&&L.eat(";"):P=L.eatWhile(/[\w\.\-:]/)&&L.eat(";"),P?"atom":"error"}else return L.eatWhile(/[^&<]/),null}Y.isInText=!0;function H(L,ee){var X=L.next();if(X==">"||X=="/"&&L.eat(">"))return ee.tokenize=Y,z=X==">"?"endTag":"selfcloseTag","tag bracket";if(X=="=")return z="equals",null;if(X=="<"){ee.tokenize=Y,ee.state=ce,ee.tagName=ee.tagStart=null;var A=ee.tokenize(L,ee);return A?A+" tag error":"tag error"}else return/[\'\"]/.test(X)?(ee.tokenize=U(X),ee.stringStartCol=L.column(),ee.tokenize(L,ee)):(L.match(/^[^\s\u00a0=<>\"\']*[^\s\u00a0=<>\"\'\/]/),"word")}function U(L){var ee=function(X,A){for(;!X.eol();)if(X.next()==L){A.tokenize=H;break}return"string"};return ee.isInAttribute=!0,ee}function Z(L,ee){return function(X,A){for(;!X.eol();){if(X.match(ee)){A.tokenize=Y;break}X.next()}return L}}function O(L){return function(ee,X){for(var A;(A=ee.next())!=null;){if(A=="<")return X.tokenize=O(L+1),X.tokenize(ee,X);if(A==">")if(L==1){X.tokenize=Y;break}else return X.tokenize=O(L-1),X.tokenize(ee,X)}return"meta"}}function F(L){return L&&L.toLowerCase()}function B(L,ee,X){this.prev=L.context,this.tagName=ee||"",this.indent=L.indented,this.startOfLine=X,(w.doNotIndent.hasOwnProperty(ee)||L.context&&L.context.noIndent)&&(this.noIndent=!0)}function $(L){L.context&&(L.context=L.context.prev)}function q(L,ee){for(var X;;){if(!L.context||(X=L.context.tagName,!w.contextGrabbers.hasOwnProperty(F(X))||!w.contextGrabbers[F(X)].hasOwnProperty(F(ee))))return;$(L)}}function ce(L,ee,X){return L=="openTag"?(X.tagStart=ee.column(),V):L=="closeTag"?le:ce}function V(L,ee,X){return L=="word"?(X.tagName=ee.current(),N="tag",oe):w.allowMissingTagName&&L=="endTag"?(N="tag bracket",oe(L,ee,X)):(N="error",V)}function le(L,ee,X){if(L=="word"){var A=ee.current();return X.context&&X.context.tagName!=A&&w.implicitlyClosed.hasOwnProperty(F(X.context.tagName))&&$(X),X.context&&X.context.tagName==A||w.matchClosing===!1?(N="tag",Pe):(N="tag error",we)}else return w.allowMissingTagName&&L=="endTag"?(N="tag bracket",Pe(L,ee,X)):(N="error",we)}function Pe(L,ee,X){return L!="endTag"?(N="error",Pe):($(X),ce)}function we(L,ee,X){return N="error",Pe(L,ee,X)}function oe(L,ee,X){if(L=="word")return N="attribute",Fe;if(L=="endTag"||L=="selfcloseTag"){var A=X.tagName,P=X.tagStart;return X.tagName=X.tagStart=null,L=="selfcloseTag"||w.autoSelfClosers.hasOwnProperty(F(A))?q(X,A):(q(X,A),X.context=new B(X,A,P==X.indented)),ce}return N="error",oe}function Fe(L,ee,X){return L=="equals"?re:(w.allowMissing||(N="error"),oe(L,ee,X))}function re(L,ee,X){return L=="string"?be:L=="word"&&w.allowUnquoted?(N="string",oe):(N="error",oe(L,ee,X))}function be(L,ee,X){return L=="string"?be:oe(L,ee,X)}return{startState:function(L){var ee={tokenize:Y,state:ce,indented:L||0,tagName:null,tagStart:null,context:null};return L!=null&&(ee.baseIndent=L),ee},token:function(L,ee){if(!ee.tagName&&L.sol()&&(ee.indented=L.indentation()),L.eatSpace())return null;z=null;var X=ee.tokenize(L,ee);return(X||z)&&X!="comment"&&(N=null,ee.state=ee.state(z||X,L,ee),N&&(X=N=="error"?X+" error":N)),X},indent:function(L,ee,X){var A=L.context;if(L.tokenize.isInAttribute)return L.tagStart==L.indented?L.stringStartCol+1:L.indented+C;if(A&&A.noIndent)return d.Pass;if(L.tokenize!=H&&L.tokenize!=Y)return X?X.match(/^(\s*)/)[0].length:0;if(L.tagName)return w.multilineTagIndentPastTag!==!1?L.tagStart+L.tagName.length+2:L.tagStart+C*(w.multilineTagIndentFactor||1);if(w.alignCDATA&&/<!\[CDATA\[/.test(ee))return 0;var P=ee&&/^<(\/)?([\w_:\.-]*)/.exec(ee);if(P&&P[1])for(;A;)if(A.tagName==P[2]){A=A.prev;break}else if(w.implicitlyClosed.hasOwnProperty(F(A.tagName)))A=A.prev;else break;else if(P)for(;A;){var M=w.contextGrabbers[F(A.tagName)];if(M&&M.hasOwnProperty(F(P[2])))A=A.prev;else break}for(;A&&A.prev&&!A.startOfLine;)A=A.prev;return A?A.indent+C:L.baseIndent||0},electricInput:/<\/[\s\w:]+>$/,blockCommentStart:"<!--",blockCommentEnd:"-->",configuration:w.htmlMode?"html":"xml",helperType:w.htmlMode?"html":"xml",skipAttribute:function(L){L.state==re&&(L.state=oe)},xmlCurrentTag:function(L){return L.tagName?{name:L.tagName,close:L.type=="closeTag"}:null},xmlCurrentContext:function(L){for(var ee=[],X=L.context;X;X=X.prev)ee.push(X.tagName);return ee.reverse()}}}),d.defineMIME("text/xml","xml"),d.defineMIME("application/xml","xml"),d.mimeModes.hasOwnProperty("text/html")||d.defineMIME("text/html",{name:"xml",htmlMode:!0})})})()),em.exports}og();var nm={exports:{}},rm;function lg(){return rm||(rm=1,(function(l,c){(function(d){d(ss())})(function(d){d.defineMode("css",function(we,oe){var Fe=oe.inline;oe.propertyKeywords||(oe=d.resolveMode("text/css"));var re=we.indentUnit,be=oe.tokenHooks,L=oe.documentTypes||{},ee=oe.mediaTypes||{},X=oe.mediaFeatures||{},A=oe.mediaValueKeywords||{},P=oe.propertyKeywords||{},M=oe.nonStandardPropertyKeywords||{},D=oe.fontProperties||{},Q=oe.counterDescriptors||{},Se=oe.colorKeywords||{},Ae=oe.valueKeywords||{},$e=oe.allowNested,Te=oe.lineComment,Oe=oe.supportsAtComponent===!0,qe=we.highlightNonStandardPropertyKeywords!==!1,Ie,et;function Ge(ue,ke){return Ie=ke,ue}function Wt(ue,ke){var ge=ue.next();if(be[ge]){var St=be[ge](ue,ke);if(St!==!1)return St}if(ge=="@")return ue.eatWhile(/[\w\\\-]/),Ge("def",ue.current());if(ge=="="||(ge=="~"||ge=="|")&&ue.eat("="))return Ge(null,"compare");if(ge=='"'||ge=="'")return ke.tokenize=Yt(ge),ke.tokenize(ue,ke);if(ge=="#")return ue.eatWhile(/[\w\\\-]/),Ge("atom","hash");if(ge=="!")return ue.match(/^\s*\w*/),Ge("keyword","important");if(/\d/.test(ge)||ge=="."&&ue.eat(/\d/))return ue.eatWhile(/[\w.%]/),Ge("number","unit");if(ge==="-"){if(/[\d.]/.test(ue.peek()))return ue.eatWhile(/[\w.%]/),Ge("number","unit");if(ue.match(/^-[\w\\\-]*/))return ue.eatWhile(/[\w\\\-]/),ue.match(/^\s*:/,!1)?Ge("variable-2","variable-definition"):Ge("variable-2","variable");if(ue.match(/^\w+-/))return Ge("meta","meta")}else return/[,+>*\/]/.test(ge)?Ge(null,"select-op"):ge=="."&&ue.match(/^-?[_a-z][_a-z0-9-]*/i)?Ge("qualifier","qualifier"):/[:;{}\[\]\(\)]/.test(ge)?Ge(null,ge):ue.match(/^[\w-.]+(?=\()/)?(/^(url(-prefix)?|domain|regexp)$/i.test(ue.current())&&(ke.tokenize=Ut),Ge("variable callee","variable")):/[\w\\\-]/.test(ge)?(ue.eatWhile(/[\w\\\-]/),Ge("property","word")):Ge(null,null)}function Yt(ue){return function(ke,ge){for(var St=!1,Ke;(Ke=ke.next())!=null;){if(Ke==ue&&!St){ue==")"&&ke.backUp(1);break}St=!St&&Ke=="\\"}return(Ke==ue||!St&&ue!=")")&&(ge.tokenize=null),Ge("string","string")}}function Ut(ue,ke){return ue.next(),ue.match(/^\s*[\"\')]/,!1)?ke.tokenize=null:ke.tokenize=Yt(")"),Ge(null,"(")}function jt(ue,ke,ge){this.type=ue,this.indent=ke,this.prev=ge}function tt(ue,ke,ge,St){return ue.context=new jt(ge,ke.indentation()+(St===!1?0:re),ue.context),ge}function nt(ue){return ue.context.prev&&(ue.context=ue.context.prev),ue.context.type}function ot(ue,ke,ge){return rt[ge.context.type](ue,ke,ge)}function ct(ue,ke,ge,St){for(var Ke=St||1;Ke>0;Ke--)ge.context=ge.context.prev;return ot(ue,ke,ge)}function Xe(ue){var ke=ue.current().toLowerCase();Ae.hasOwnProperty(ke)?et="atom":Se.hasOwnProperty(ke)?et="keyword":et="variable"}var rt={};return rt.top=function(ue,ke,ge){if(ue=="{")return tt(ge,ke,"block");if(ue=="}"&&ge.context.prev)return nt(ge);if(Oe&&/@component/i.test(ue))return tt(ge,ke,"atComponentBlock");if(/^@(-moz-)?document$/i.test(ue))return tt(ge,ke,"documentTypes");if(/^@(media|supports|(-moz-)?document|import)$/i.test(ue))return tt(ge,ke,"atBlock");if(/^@(font-face|counter-style)/i.test(ue))return ge.stateArg=ue,"restricted_atBlock_before";if(/^@(-(moz|ms|o|webkit)-)?keyframes$/i.test(ue))return"keyframes";if(ue&&ue.charAt(0)=="@")return tt(ge,ke,"at");if(ue=="hash")et="builtin";else if(ue=="word")et="tag";else{if(ue=="variable-definition")return"maybeprop";if(ue=="interpolation")return tt(ge,ke,"interpolation");if(ue==":")return"pseudo";if($e&&ue=="(")return tt(ge,ke,"parens")}return ge.context.type},rt.block=function(ue,ke,ge){if(ue=="word"){var St=ke.current().toLowerCase();return P.hasOwnProperty(St)?(et="property","maybeprop"):M.hasOwnProperty(St)?(et=qe?"string-2":"property","maybeprop"):$e?(et=ke.match(/^\s*:(?:\s|$)/,!1)?"property":"tag","block"):(et+=" error","maybeprop")}else return ue=="meta"?"block":!$e&&(ue=="hash"||ue=="qualifier")?(et="error","block"):rt.top(ue,ke,ge)},rt.maybeprop=function(ue,ke,ge){return ue==":"?tt(ge,ke,"prop"):ot(ue,ke,ge)},rt.prop=function(ue,ke,ge){if(ue==";")return nt(ge);if(ue=="{"&&$e)return tt(ge,ke,"propBlock");if(ue=="}"||ue=="{")return ct(ue,ke,ge);if(ue=="(")return tt(ge,ke,"parens");if(ue=="hash"&&!/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(ke.current()))et+=" error";else if(ue=="word")Xe(ke);else if(ue=="interpolation")return tt(ge,ke,"interpolation");return"prop"},rt.propBlock=function(ue,ke,ge){return ue=="}"?nt(ge):ue=="word"?(et="property","maybeprop"):ge.context.type},rt.parens=function(ue,ke,ge){return ue=="{"||ue=="}"?ct(ue,ke,ge):ue==")"?nt(ge):ue=="("?tt(ge,ke,"parens"):ue=="interpolation"?tt(ge,ke,"interpolation"):(ue=="word"&&Xe(ke),"parens")},rt.pseudo=function(ue,ke,ge){return ue=="meta"?"pseudo":ue=="word"?(et="variable-3",ge.context.type):ot(ue,ke,ge)},rt.documentTypes=function(ue,ke,ge){return ue=="word"&&L.hasOwnProperty(ke.current())?(et="tag",ge.context.type):rt.atBlock(ue,ke,ge)},rt.atBlock=function(ue,ke,ge){if(ue=="(")return tt(ge,ke,"atBlock_parens");if(ue=="}"||ue==";")return ct(ue,ke,ge);if(ue=="{")return nt(ge)&&tt(ge,ke,$e?"block":"top");if(ue=="interpolation")return tt(ge,ke,"interpolation");if(ue=="word"){var St=ke.current().toLowerCase();St=="only"||St=="not"||St=="and"||St=="or"?et="keyword":ee.hasOwnProperty(St)?et="attribute":X.hasOwnProperty(St)?et="property":A.hasOwnProperty(St)?et="keyword":P.hasOwnProperty(St)?et="property":M.hasOwnProperty(St)?et=qe?"string-2":"property":Ae.hasOwnProperty(St)?et="atom":Se.hasOwnProperty(St)?et="keyword":et="error"}return ge.context.type},rt.atComponentBlock=function(ue,ke,ge){return ue=="}"?ct(ue,ke,ge):ue=="{"?nt(ge)&&tt(ge,ke,$e?"block":"top",!1):(ue=="word"&&(et="error"),ge.context.type)},rt.atBlock_parens=function(ue,ke,ge){return ue==")"?nt(ge):ue=="{"||ue=="}"?ct(ue,ke,ge,2):rt.atBlock(ue,ke,ge)},rt.restricted_atBlock_before=function(ue,ke,ge){return ue=="{"?tt(ge,ke,"restricted_atBlock"):ue=="word"&&ge.stateArg=="@counter-style"?(et="variable","restricted_atBlock_before"):ot(ue,ke,ge)},rt.restricted_atBlock=function(ue,ke,ge){return ue=="}"?(ge.stateArg=null,nt(ge)):ue=="word"?(ge.stateArg=="@font-face"&&!D.hasOwnProperty(ke.current().toLowerCase())||ge.stateArg=="@counter-style"&&!Q.hasOwnProperty(ke.current().toLowerCase())?et="error":et="property","maybeprop"):"restricted_atBlock"},rt.keyframes=function(ue,ke,ge){return ue=="word"?(et="variable","keyframes"):ue=="{"?tt(ge,ke,"top"):ot(ue,ke,ge)},rt.at=function(ue,ke,ge){return ue==";"?nt(ge):ue=="{"||ue=="}"?ct(ue,ke,ge):(ue=="word"?et="tag":ue=="hash"&&(et="builtin"),"at")},rt.interpolation=function(ue,ke,ge){return ue=="}"?nt(ge):ue=="{"||ue==";"?ct(ue,ke,ge):(ue=="word"?et="variable":ue!="variable"&&ue!="("&&ue!=")"&&(et="error"),"interpolation")},{startState:function(ue){return{tokenize:null,state:Fe?"block":"top",stateArg:null,context:new jt(Fe?"block":"top",ue||0,null)}},token:function(ue,ke){if(!ke.tokenize&&ue.eatSpace())return null;var ge=(ke.tokenize||Wt)(ue,ke);return ge&&typeof ge=="object"&&(Ie=ge[1],ge=ge[0]),et=ge,Ie!="comment"&&(ke.state=rt[ke.state](Ie,ue,ke)),et},indent:function(ue,ke){var ge=ue.context,St=ke&&ke.charAt(0),Ke=ge.indent;return ge.type=="prop"&&(St=="}"||St==")")&&(ge=ge.prev),ge.prev&&(St=="}"&&(ge.type=="block"||ge.type=="top"||ge.type=="interpolation"||ge.type=="restricted_atBlock")?(ge=ge.prev,Ke=ge.indent):(St==")"&&(ge.type=="parens"||ge.type=="atBlock_parens")||St=="{"&&(ge.type=="at"||ge.type=="atBlock"))&&(Ke=Math.max(0,ge.indent-re))),Ke},electricChars:"}",blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:Te,fold:"brace"}});function f(we){for(var oe={},Fe=0;Fe<we.length;++Fe)oe[we[Fe].toLowerCase()]=!0;return oe}var m=["domain","regexp","url","url-prefix"],y=f(m),k=["all","aural","braille","handheld","print","projection","screen","tty","tv","embossed"],C=f(k),w=["width","min-width","max-width","height","min-height","max-height","device-width","min-device-width","max-device-width","device-height","min-device-height","max-device-height","aspect-ratio","min-aspect-ratio","max-aspect-ratio","device-aspect-ratio","min-device-aspect-ratio","max-device-aspect-ratio","color","min-color","max-color","color-index","min-color-index","max-color-index","monochrome","min-monochrome","max-monochrome","resolution","min-resolution","max-resolution","scan","grid","orientation","device-pixel-ratio","min-device-pixel-ratio","max-device-pixel-ratio","pointer","any-pointer","hover","any-hover","prefers-color-scheme","dynamic-range","video-dynamic-range"],S=f(w),T=["landscape","portrait","none","coarse","fine","on-demand","hover","interlace","progressive","dark","light","standard","high"],z=f(T),N=["align-content","align-items","align-self","alignment-adjust","alignment-baseline","all","anchor-point","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","appearance","azimuth","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","binding","bleed","block-size","bookmark-label","bookmark-level","bookmark-state","bookmark-target","border","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","color","color-profile","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","counter-increment","counter-reset","crop","cue","cue-after","cue-before","cursor","direction","display","dominant-baseline","drop-initial-after-adjust","drop-initial-after-align","drop-initial-before-adjust","drop-initial-before-align","drop-initial-size","drop-initial-value","elevation","empty-cells","fit","fit-content","fit-position","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","float-offset","flow-from","flow-into","font","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-size","font-size-adjust","font-stretch","font-style","font-synthesis","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-gap","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-gap","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","inline-box-align","inset","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","left","letter-spacing","line-break","line-height","line-height-step","line-stacking","line-stacking-ruby","line-stacking-shift","line-stacking-strategy","list-style","list-style-image","list-style-position","list-style-type","margin","margin-bottom","margin-left","margin-right","margin-top","marks","marquee-direction","marquee-loop","marquee-play-count","marquee-speed","marquee-style","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","move-to","nav-down","nav-index","nav-left","nav-right","nav-up","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-style","overflow-wrap","overflow-x","overflow-y","padding","padding-bottom","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","page-policy","pause","pause-after","pause-before","perspective","perspective-origin","pitch","pitch-range","place-content","place-items","place-self","play-during","position","presentation-level","punctuation-trim","quotes","region-break-after","region-break-before","region-break-inside","region-fragment","rendering-intent","resize","rest","rest-after","rest-before","richness","right","rotate","rotation","rotation-point","row-gap","ruby-align","ruby-overhang","ruby-position","ruby-span","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-type","shape-image-threshold","shape-inside","shape-margin","shape-outside","size","speak","speak-as","speak-header","speak-numeral","speak-punctuation","speech-rate","stress","string-set","tab-size","table-layout","target","target-name","target-new","target-position","text-align","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-height","text-indent","text-justify","text-orientation","text-outline","text-overflow","text-rendering","text-shadow","text-size-adjust","text-space-collapse","text-transform","text-underline-position","text-wrap","top","touch-action","transform","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-select","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index","clip-path","clip-rule","mask","enable-background","filter","flood-color","flood-opacity","lighting-color","stop-color","stop-opacity","pointer-events","color-interpolation","color-interpolation-filters","color-rendering","fill","fill-opacity","fill-rule","image-rendering","marker","marker-end","marker-mid","marker-start","paint-order","shape-rendering","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","text-rendering","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","text-anchor","writing-mode"],Y=f(N),H=["accent-color","aspect-ratio","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","content-visibility","margin-block","margin-block-end","margin-block-start","margin-inline","margin-inline-end","margin-inline-start","overflow-anchor","overscroll-behavior","padding-block","padding-block-end","padding-block-start","padding-inline","padding-inline-end","padding-inline-start","scroll-snap-stop","scrollbar-3d-light-color","scrollbar-arrow-color","scrollbar-base-color","scrollbar-dark-shadow-color","scrollbar-face-color","scrollbar-highlight-color","scrollbar-shadow-color","scrollbar-track-color","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","shape-inside","zoom"],U=f(H),Z=["font-display","font-family","src","unicode-range","font-variant","font-feature-settings","font-stretch","font-weight","font-style"],O=f(Z),F=["additive-symbols","fallback","negative","pad","prefix","range","speak-as","suffix","symbols","system"],B=f(F),$=["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"],q=f($),ce=["above","absolute","activeborder","additive","activecaption","afar","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","amharic","amharic-abegede","antialiased","appworkspace","arabic-indic","armenian","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","binary","bengali","blink","block","block-axis","blur","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","brightness","bullets","button","buttonface","buttonhighlight","buttonshadow","buttontext","calc","cambodian","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","cjk-earthly-branch","cjk-heavenly-stem","cjk-ideographic","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","conic-gradient","contain","content","contents","content-box","context-menu","continuous","contrast","copy","counter","counters","cover","crop","cross","crosshair","cubic-bezier","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","devanagari","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","drop-shadow","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic","ethiopic-abegede","ethiopic-abegede-am-et","ethiopic-abegede-gez","ethiopic-abegede-ti-er","ethiopic-abegede-ti-et","ethiopic-halehame-aa-er","ethiopic-halehame-aa-et","ethiopic-halehame-am-et","ethiopic-halehame-gez","ethiopic-halehame-om-et","ethiopic-halehame-sid-et","ethiopic-halehame-so-et","ethiopic-halehame-ti-er","ethiopic-halehame-ti-et","ethiopic-halehame-tig","ethiopic-numeric","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","georgian","grayscale","graytext","grid","groove","gujarati","gurmukhi","hand","hangul","hangul-consonant","hard-light","hebrew","help","hidden","hide","higher","highlight","highlighttext","hiragana","hiragana-iroha","horizontal","hsl","hsla","hue","hue-rotate","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","japanese-formal","japanese-informal","justify","kannada","katakana","katakana-iroha","keep-all","khmer","korean-hangul-formal","korean-hanja-formal","korean-hanja-informal","landscape","lao","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-alpha","lower-armenian","lower-greek","lower-hexadecimal","lower-latin","lower-norwegian","lower-roman","lowercase","ltr","luminosity","malayalam","manipulation","match","matrix","matrix3d","media-play-button","media-slider","media-sliderthumb","media-volume-slider","media-volume-sliderthumb","medium","menu","menulist","menulist-button","menutext","message-box","middle","min-intrinsic","mix","mongolian","monospace","move","multiple","multiple_mask_images","multiply","myanmar","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","octal","opacity","open-quote","optimizeLegibility","optimizeSpeed","oriya","oromo","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","persian","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturate","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","searchfield","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","self-start","self-end","semi-condensed","semi-expanded","separate","sepia","serif","show","sidama","simp-chinese-formal","simp-chinese-informal","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","somali","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","square-button","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","tamil","telugu","text","text-bottom","text-top","textarea","textfield","thai","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","tibetan","tigre","tigrinya-er","tigrinya-er-abegede","tigrinya-et","tigrinya-et-abegede","to","top","trad-chinese-formal","trad-chinese-informal","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-alpha","upper-armenian","upper-greek","upper-hexadecimal","upper-latin","upper-norwegian","upper-roman","uppercase","urdu","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"],V=f(ce),le=m.concat(k).concat(w).concat(T).concat(N).concat(H).concat($).concat(ce);d.registerHelper("hintWords","css",le);function Pe(we,oe){for(var Fe=!1,re;(re=we.next())!=null;){if(Fe&&re=="/"){oe.tokenize=null;break}Fe=re=="*"}return["comment","comment"]}d.defineMIME("text/css",{documentTypes:y,mediaTypes:C,mediaFeatures:S,mediaValueKeywords:z,propertyKeywords:Y,nonStandardPropertyKeywords:U,fontProperties:O,counterDescriptors:B,colorKeywords:q,valueKeywords:V,tokenHooks:{"/":function(we,oe){return we.eat("*")?(oe.tokenize=Pe,Pe(we,oe)):!1}},name:"css"}),d.defineMIME("text/x-scss",{mediaTypes:C,mediaFeatures:S,mediaValueKeywords:z,propertyKeywords:Y,nonStandardPropertyKeywords:U,colorKeywords:q,valueKeywords:V,fontProperties:O,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(we,oe){return we.eat("/")?(we.skipToEnd(),["comment","comment"]):we.eat("*")?(oe.tokenize=Pe,Pe(we,oe)):["operator","operator"]},":":function(we){return we.match(/^\s*\{/,!1)?[null,null]:!1},$:function(we){return we.match(/^[\w-]+/),we.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"]},"#":function(we){return we.eat("{")?[null,"interpolation"]:!1}},name:"css",helperType:"scss"}),d.defineMIME("text/x-less",{mediaTypes:C,mediaFeatures:S,mediaValueKeywords:z,propertyKeywords:Y,nonStandardPropertyKeywords:U,colorKeywords:q,valueKeywords:V,fontProperties:O,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(we,oe){return we.eat("/")?(we.skipToEnd(),["comment","comment"]):we.eat("*")?(oe.tokenize=Pe,Pe(we,oe)):["operator","operator"]},"@":function(we){return we.eat("{")?[null,"interpolation"]:we.match(/^(charset|document|font-face|import|(-(moz|ms|o|webkit)-)?keyframes|media|namespace|page|supports)\b/i,!1)?!1:(we.eatWhile(/[\w\\\-]/),we.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"])},"&":function(){return["atom","atom"]}},name:"css",helperType:"less"}),d.defineMIME("text/x-gss",{documentTypes:y,mediaTypes:C,mediaFeatures:S,propertyKeywords:Y,nonStandardPropertyKeywords:U,fontProperties:O,counterDescriptors:B,colorKeywords:q,valueKeywords:V,supportsAtComponent:!0,tokenHooks:{"/":function(we,oe){return we.eat("*")?(oe.tokenize=Pe,Pe(we,oe)):!1}},name:"css",helperType:"gss"})})})()),nm.exports}lg();var im={exports:{}},sm;function Qb(){return sm||(sm=1,(function(l,c){(function(d){d(ss(),og(),ag(),lg())})(function(d){var f={script:[["lang",/(javascript|babel)/i,"javascript"],["type",/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i,"javascript"],["type",/./,"text/plain"],[null,null,"javascript"]],style:[["lang",/^css$/i,"css"],["type",/^(text\/)?(x-)?(stylesheet|css)$/i,"css"],["type",/./,"text/plain"],[null,null,"css"]]};function m(z,N,Y){var H=z.current(),U=H.search(N);return U>-1?z.backUp(H.length-U):H.match(/<\/?$/)&&(z.backUp(H.length),z.match(N,!1)||z.match(H)),Y}var y={};function k(z){var N=y[z];return N||(y[z]=new RegExp("\\s+"+z+`\\s*=\\s*('|")?([^'"]+)('|")?\\s*`))}function C(z,N){var Y=z.match(k(N));return Y?/^\s*(.*?)\s*$/.exec(Y[2])[1]:""}function w(z,N){return new RegExp((N?"^":"")+"</\\s*"+z+"\\s*>","i")}function S(z,N){for(var Y in z)for(var H=N[Y]||(N[Y]=[]),U=z[Y],Z=U.length-1;Z>=0;Z--)H.unshift(U[Z])}function T(z,N){for(var Y=0;Y<z.length;Y++){var H=z[Y];if(!H[0]||H[1].test(C(N,H[0])))return H[2]}}d.defineMode("htmlmixed",function(z,N){var Y=d.getMode(z,{name:"xml",htmlMode:!0,multilineTagIndentFactor:N.multilineTagIndentFactor,multilineTagIndentPastTag:N.multilineTagIndentPastTag,allowMissingTagName:N.allowMissingTagName}),H={},U=N&&N.tags,Z=N&&N.scriptTypes;if(S(f,H),U&&S(U,H),Z)for(var O=Z.length-1;O>=0;O--)H.script.unshift(["type",Z[O].matches,Z[O].mode]);function F(B,$){var q=Y.token(B,$.htmlState),ce=/\btag\b/.test(q),V;if(ce&&!/[<>\s\/]/.test(B.current())&&(V=$.htmlState.tagName&&$.htmlState.tagName.toLowerCase())&&H.hasOwnProperty(V))$.inTag=V+" ";else if($.inTag&&ce&&/>$/.test(B.current())){var le=/^([\S]+) (.*)/.exec($.inTag);$.inTag=null;var Pe=B.current()==">"&&T(H[le[1]],le[2]),we=d.getMode(z,Pe),oe=w(le[1],!0),Fe=w(le[1],!1);$.token=function(re,be){return re.match(oe,!1)?(be.token=F,be.localState=be.localMode=null,null):m(re,Fe,be.localMode.token(re,be.localState))},$.localMode=we,$.localState=d.startState(we,Y.indent($.htmlState,"",""))}else $.inTag&&($.inTag+=B.current(),B.eol()&&($.inTag+=" "));return q}return{startState:function(){var B=d.startState(Y);return{token:F,inTag:null,localMode:null,localState:null,htmlState:B}},copyState:function(B){var $;return B.localState&&($=d.copyState(B.localMode,B.localState)),{token:B.token,inTag:B.inTag,localMode:B.localMode,localState:$,htmlState:d.copyState(Y,B.htmlState)}},token:function(B,$){return $.token(B,$)},indent:function(B,$,q){return!B.localMode||/^\s*<\//.test($)?Y.indent(B.htmlState,$,q):B.localMode.indent?B.localMode.indent(B.localState,$,q):d.Pass},innerMode:function(B){return{state:B.localState||B.htmlState,mode:B.localMode||Y}}}},"xml","javascript","css"),d.defineMIME("text/html","htmlmixed")})})()),im.exports}Qb();var am={exports:{}},om;function Zb(){return om||(om=1,(function(l,c){(function(d){d(ss())})(function(d){var f={pairs:`()[]{}''""`,closeBefore:`)]}'":;>`,triples:"",explode:"[]{}"},m=d.Pos;d.defineOption("autoCloseBrackets",!1,function(O,F,B){B&&B!=d.Init&&(O.removeKeyMap(k),O.state.closeBrackets=null),F&&(C(y(F,"pairs")),O.state.closeBrackets=F,O.addKeyMap(k))});function y(O,F){return F=="pairs"&&typeof O=="string"?O:typeof O=="object"&&O[F]!=null?O[F]:f[F]}var k={Backspace:T,Enter:z};function C(O){for(var F=0;F<O.length;F++){var B=O.charAt(F),$="'"+B+"'";k[$]||(k[$]=w(B))}}C(f.pairs+"`");function w(O){return function(F){return H(F,O)}}function S(O){var F=O.state.closeBrackets;if(!F||F.override)return F;var B=O.getModeAt(O.getCursor());return B.closeBrackets||F}function T(O){var F=S(O);if(!F||O.getOption("disableInput"))return d.Pass;for(var B=y(F,"pairs"),$=O.listSelections(),q=0;q<$.length;q++){if(!$[q].empty())return d.Pass;var ce=U(O,$[q].head);if(!ce||B.indexOf(ce)%2!=0)return d.Pass}for(var q=$.length-1;q>=0;q--){var V=$[q].head;O.replaceRange("",m(V.line,V.ch-1),m(V.line,V.ch+1),"+delete")}}function z(O){var F=S(O),B=F&&y(F,"explode");if(!B||O.getOption("disableInput"))return d.Pass;for(var $=O.listSelections(),q=0;q<$.length;q++){if(!$[q].empty())return d.Pass;var ce=U(O,$[q].head);if(!ce||B.indexOf(ce)%2!=0)return d.Pass}O.operation(function(){var V=O.lineSeparator()||`
`;O.replaceSelection(V+V,null),N(O,-1),$=O.listSelections();for(var le=0;le<$.length;le++){var Pe=$[le].head.line;O.indentLine(Pe,null,!0),O.indentLine(Pe+1,null,!0)}})}function N(O,F){for(var B=[],$=O.listSelections(),q=0,ce=0;ce<$.length;ce++){var V=$[ce];V.head==O.getCursor()&&(q=ce);var le=V.head.ch||F>0?{line:V.head.line,ch:V.head.ch+F}:{line:V.head.line-1};B.push({anchor:le,head:le})}O.setSelections(B,q)}function Y(O){var F=d.cmpPos(O.anchor,O.head)>0;return{anchor:new m(O.anchor.line,O.anchor.ch+(F?-1:1)),head:new m(O.head.line,O.head.ch+(F?1:-1))}}function H(O,F){var B=S(O);if(!B||O.getOption("disableInput"))return d.Pass;var $=y(B,"pairs"),q=$.indexOf(F);if(q==-1)return d.Pass;for(var ce=y(B,"closeBefore"),V=y(B,"triples"),le=$.charAt(q+1)==F,Pe=O.listSelections(),we=q%2==0,oe,Fe=0;Fe<Pe.length;Fe++){var re=Pe[Fe],be=re.head,L,ee=O.getRange(be,m(be.line,be.ch+1));if(we&&!re.empty())L="surround";else if((le||!we)&&ee==F)le&&Z(O,be)?L="both":V.indexOf(F)>=0&&O.getRange(be,m(be.line,be.ch+3))==F+F+F?L="skipThree":L="skip";else if(le&&be.ch>1&&V.indexOf(F)>=0&&O.getRange(m(be.line,be.ch-2),be)==F+F){if(be.ch>2&&/\bstring/.test(O.getTokenTypeAt(m(be.line,be.ch-2))))return d.Pass;L="addFour"}else if(le){var X=be.ch==0?" ":O.getRange(m(be.line,be.ch-1),be);if(!d.isWordChar(ee)&&X!=F&&!d.isWordChar(X))L="both";else return d.Pass}else if(we&&(ee.length===0||/\s/.test(ee)||ce.indexOf(ee)>-1))L="both";else return d.Pass;if(!oe)oe=L;else if(oe!=L)return d.Pass}var A=q%2?$.charAt(q-1):F,P=q%2?F:$.charAt(q+1);O.operation(function(){if(oe=="skip")N(O,1);else if(oe=="skipThree")N(O,3);else if(oe=="surround"){for(var M=O.getSelections(),D=0;D<M.length;D++)M[D]=A+M[D]+P;O.replaceSelections(M,"around"),M=O.listSelections().slice();for(var D=0;D<M.length;D++)M[D]=Y(M[D]);O.setSelections(M)}else oe=="both"?(O.replaceSelection(A+P,null),O.triggerElectric(A+P),N(O,-1)):oe=="addFour"&&(O.replaceSelection(A+A+A+A,"before"),N(O,1))})}function U(O,F){var B=O.getRange(m(F.line,F.ch-1),m(F.line,F.ch+1));return B.length==2?B:null}function Z(O,F){var B=O.getTokenAt(m(F.line,F.ch+1));return/\bstring/.test(B.type)&&B.start==F.ch&&(F.ch==0||!/\bstring/.test(O.getTokenTypeAt(F)))}})})()),am.exports}Zb();var lm={exports:{}},um;function e0(){return um||(um=1,(function(l,c){(function(d){d(ss())})(function(d){var f=/MSIE \d/.test(navigator.userAgent)&&(document.documentMode==null||document.documentMode<8),m=d.Pos,y={"(":")>",")":"(<","[":"]>","]":"[<","{":"}>","}":"{<","<":">>",">":"<<"};function k(N){return N&&N.bracketRegex||/[(){}[\]]/}function C(N,Y,H){var U=N.getLineHandle(Y.line),Z=Y.ch-1,O=H&&H.afterCursor;O==null&&(O=/(^| )cm-fat-cursor($| )/.test(N.getWrapperElement().className));var F=k(H),B=!O&&Z>=0&&F.test(U.text.charAt(Z))&&y[U.text.charAt(Z)]||F.test(U.text.charAt(Z+1))&&y[U.text.charAt(++Z)];if(!B)return null;var $=B.charAt(1)==">"?1:-1;if(H&&H.strict&&$>0!=(Z==Y.ch))return null;var q=N.getTokenTypeAt(m(Y.line,Z+1)),ce=w(N,m(Y.line,Z+($>0?1:0)),$,q,H);return ce==null?null:{from:m(Y.line,Z),to:ce&&ce.pos,match:ce&&ce.ch==B.charAt(0),forward:$>0}}function w(N,Y,H,U,Z){for(var O=Z&&Z.maxScanLineLength||1e4,F=Z&&Z.maxScanLines||1e3,B=[],$=k(Z),q=H>0?Math.min(Y.line+F,N.lastLine()+1):Math.max(N.firstLine()-1,Y.line-F),ce=Y.line;ce!=q;ce+=H){var V=N.getLine(ce);if(V){var le=H>0?0:V.length-1,Pe=H>0?V.length:-1;if(!(V.length>O))for(ce==Y.line&&(le=Y.ch-(H<0?1:0));le!=Pe;le+=H){var we=V.charAt(le);if($.test(we)&&(U===void 0||(N.getTokenTypeAt(m(ce,le+1))||"")==(U||""))){var oe=y[we];if(oe&&oe.charAt(1)==">"==H>0)B.push(we);else if(B.length)B.pop();else return{pos:m(ce,le),ch:we}}}}}return ce-H==(H>0?N.lastLine():N.firstLine())?!1:null}function S(N,Y,H){for(var U=N.state.matchBrackets.maxHighlightLineLength||1e3,Z=H&&H.highlightNonMatching,O=[],F=N.listSelections(),B=0;B<F.length;B++){var $=F[B].empty()&&C(N,F[B].head,H);if($&&($.match||Z!==!1)&&N.getLine($.from.line).length<=U){var q=$.match?"CodeMirror-matchingbracket":"CodeMirror-nonmatchingbracket";O.push(N.markText($.from,m($.from.line,$.from.ch+1),{className:q})),$.to&&N.getLine($.to.line).length<=U&&O.push(N.markText($.to,m($.to.line,$.to.ch+1),{className:q}))}}if(O.length){f&&N.state.focused&&N.focus();var ce=function(){N.operation(function(){for(var V=0;V<O.length;V++)O[V].clear()})};if(Y)setTimeout(ce,800);else return ce}}function T(N){N.operation(function(){N.state.matchBrackets.currentlyHighlighted&&(N.state.matchBrackets.currentlyHighlighted(),N.state.matchBrackets.currentlyHighlighted=null),N.state.matchBrackets.currentlyHighlighted=S(N,!1,N.state.matchBrackets)})}function z(N){N.state.matchBrackets&&N.state.matchBrackets.currentlyHighlighted&&(N.state.matchBrackets.currentlyHighlighted(),N.state.matchBrackets.currentlyHighlighted=null)}d.defineOption("matchBrackets",!1,function(N,Y,H){H&&H!=d.Init&&(N.off("cursorActivity",T),N.off("focus",T),N.off("blur",z),z(N)),Y&&(N.state.matchBrackets=typeof Y=="object"?Y:{},N.on("cursorActivity",T),N.on("focus",T),N.on("blur",z))}),d.defineExtension("matchBrackets",function(){S(this,!0)}),d.defineExtension("findMatchingBracket",function(N,Y,H){return(H||typeof Y=="boolean")&&(H?(H.strict=Y,Y=H):Y=Y?{strict:!0}:null),C(this,N,Y)}),d.defineExtension("scanForBracket",function(N,Y,H,U){return w(this,N,Y,H,U)})})})()),lm.exports}e0();var cm={exports:{}},dm;function t0(){return dm||(dm=1,(function(l,c){(function(d){d(ss())})(function(d){var f="CodeMirror-hint",m="CodeMirror-hint-active";d.showHint=function(O,F,B){if(!F)return O.showHint(B);B&&B.async&&(F.async=!0);var $={hint:F};if(B)for(var q in B)$[q]=B[q];return O.showHint($)},d.defineExtension("showHint",function(O){O=w(this,this.getCursor("start"),O);var F=this.listSelections();if(!(F.length>1)){if(this.somethingSelected()){if(!O.hint.supportsSelection)return;for(var B=0;B<F.length;B++)if(F[B].head.line!=F[B].anchor.line)return}this.state.completionActive&&this.state.completionActive.close();var $=this.state.completionActive=new y(this,O);$.options.hint&&(d.signal(this,"startCompletion",this),$.update(!0))}}),d.defineExtension("closeHint",function(){this.state.completionActive&&this.state.completionActive.close()});function y(O,F){if(this.cm=O,this.options=F,this.widget=null,this.debounce=0,this.tick=0,this.startPos=this.cm.getCursor("start"),this.startLen=this.cm.getLine(this.startPos.line).length-this.cm.getSelection().length,this.options.updateOnCursorActivity){var B=this;O.on("cursorActivity",this.activityFunc=function(){B.cursorActivity()})}}var k=window.requestAnimationFrame||function(O){return setTimeout(O,1e3/60)},C=window.cancelAnimationFrame||clearTimeout;y.prototype={close:function(){this.active()&&(this.cm.state.completionActive=null,this.tick=null,this.options.updateOnCursorActivity&&this.cm.off("cursorActivity",this.activityFunc),this.widget&&this.data&&d.signal(this.data,"close"),this.widget&&this.widget.close(),d.signal(this.cm,"endCompletion",this.cm))},active:function(){return this.cm.state.completionActive==this},pick:function(O,F){var B=O.list[F],$=this;this.cm.operation(function(){B.hint?B.hint($.cm,O,B):$.cm.replaceRange(S(B),B.from||O.from,B.to||O.to,"complete"),d.signal(O,"pick",B),$.cm.scrollIntoView()}),this.options.closeOnPick&&this.close()},cursorActivity:function(){this.debounce&&(C(this.debounce),this.debounce=0);var O=this.startPos;this.data&&(O=this.data.from);var F=this.cm.getCursor(),B=this.cm.getLine(F.line);if(F.line!=this.startPos.line||B.length-F.ch!=this.startLen-this.startPos.ch||F.ch<O.ch||this.cm.somethingSelected()||!F.ch||this.options.closeCharacters.test(B.charAt(F.ch-1)))this.close();else{var $=this;this.debounce=k(function(){$.update()}),this.widget&&this.widget.disable()}},update:function(O){if(this.tick!=null){var F=this,B=++this.tick;H(this.options.hint,this.cm,this.options,function($){F.tick==B&&F.finishUpdate($,O)})}},finishUpdate:function(O,F){this.data&&d.signal(this.data,"update");var B=this.widget&&this.widget.picked||F&&this.options.completeSingle;this.widget&&this.widget.close(),this.data=O,O&&O.list.length&&(B&&O.list.length==1?this.pick(O,0):(this.widget=new N(this,O),d.signal(O,"shown")))}};function w(O,F,B){var $=O.options.hintOptions,q={};for(var ce in Z)q[ce]=Z[ce];if($)for(var ce in $)$[ce]!==void 0&&(q[ce]=$[ce]);if(B)for(var ce in B)B[ce]!==void 0&&(q[ce]=B[ce]);return q.hint.resolve&&(q.hint=q.hint.resolve(O,F)),q}function S(O){return typeof O=="string"?O:O.text}function T(O,F){var B={Up:function(){F.moveFocus(-1)},Down:function(){F.moveFocus(1)},PageUp:function(){F.moveFocus(-F.menuSize()+1,!0)},PageDown:function(){F.moveFocus(F.menuSize()-1,!0)},Home:function(){F.setFocus(0)},End:function(){F.setFocus(F.length-1)},Enter:F.pick,Tab:F.pick,Esc:F.close},$=/Mac/.test(navigator.platform);$&&(B["Ctrl-P"]=function(){F.moveFocus(-1)},B["Ctrl-N"]=function(){F.moveFocus(1)});var q=O.options.customKeys,ce=q?{}:B;function V(we,oe){var Fe;typeof oe!="string"?Fe=function(re){return oe(re,F)}:B.hasOwnProperty(oe)?Fe=B[oe]:Fe=oe,ce[we]=Fe}if(q)for(var le in q)q.hasOwnProperty(le)&&V(le,q[le]);var Pe=O.options.extraKeys;if(Pe)for(var le in Pe)Pe.hasOwnProperty(le)&&V(le,Pe[le]);return ce}function z(O,F){for(;F&&F!=O;){if(F.nodeName.toUpperCase()==="LI"&&F.parentNode==O)return F;F=F.parentNode}}function N(O,F){this.id="cm-complete-"+Math.floor(Math.random(1e6)),this.completion=O,this.data=F,this.picked=!1;var B=this,$=O.cm,q=$.getInputField().ownerDocument,ce=q.defaultView||q.parentWindow,V=this.hints=q.createElement("ul");V.setAttribute("role","listbox"),V.setAttribute("aria-expanded","true"),V.id=this.id;var le=O.cm.options.theme;V.className="CodeMirror-hints "+le,this.selectedHint=F.selectedHint||0;for(var Pe=F.list,we=0;we<Pe.length;++we){var oe=V.appendChild(q.createElement("li")),Fe=Pe[we],re=f+(we!=this.selectedHint?"":" "+m);Fe.className!=null&&(re=Fe.className+" "+re),oe.className=re,we==this.selectedHint&&oe.setAttribute("aria-selected","true"),oe.id=this.id+"-"+we,oe.setAttribute("role","option"),Fe.render?Fe.render(oe,F,Fe):oe.appendChild(q.createTextNode(Fe.displayText||S(Fe))),oe.hintId=we}var be=O.options.container||q.body,L=$.cursorCoords(O.options.alignWithWord?F.from:null),ee=L.left,X=L.bottom,A=!0,P=0,M=0;if(be!==q.body){var D=["absolute","relative","fixed"].indexOf(ce.getComputedStyle(be).position)!==-1,Q=D?be:be.offsetParent,Se=Q.getBoundingClientRect(),Ae=q.body.getBoundingClientRect();P=Se.left-Ae.left-Q.scrollLeft,M=Se.top-Ae.top-Q.scrollTop}V.style.left=ee-P+"px",V.style.top=X-M+"px";var $e=ce.innerWidth||Math.max(q.body.offsetWidth,q.documentElement.offsetWidth),Te=ce.innerHeight||Math.max(q.body.offsetHeight,q.documentElement.offsetHeight);be.appendChild(V),$.getInputField().setAttribute("aria-autocomplete","list"),$.getInputField().setAttribute("aria-owns",this.id),$.getInputField().setAttribute("aria-activedescendant",this.id+"-"+this.selectedHint);var Oe=O.options.moveOnOverlap?V.getBoundingClientRect():new DOMRect,qe=O.options.paddingForScrollbar?V.scrollHeight>V.clientHeight+1:!1,Ie;setTimeout(function(){Ie=$.getScrollInfo()});var et=Oe.bottom-Te;if(et>0){var Ge=Oe.bottom-Oe.top,Wt=Oe.top-(L.bottom-L.top)-2;Te-Oe.top<Wt?(Ge>Wt&&(V.style.height=(Ge=Wt)+"px"),V.style.top=(X=L.top-Ge)-M+"px",A=!1):V.style.height=Te-Oe.top-2+"px"}var Yt=Oe.right-$e;if(qe&&(Yt+=$.display.nativeBarWidth),Yt>0&&(Oe.right-Oe.left>$e&&(V.style.width=$e-5+"px",Yt-=Oe.right-Oe.left-$e),V.style.left=(ee=Math.max(L.left-Yt-P,0))+"px"),qe)for(var Ut=V.firstChild;Ut;Ut=Ut.nextSibling)Ut.style.paddingRight=$.display.nativeBarWidth+"px";if($.addKeyMap(this.keyMap=T(O,{moveFocus:function(nt,ot){B.changeActive(B.selectedHint+nt,ot)},setFocus:function(nt){B.changeActive(nt)},menuSize:function(){return B.screenAmount()},length:Pe.length,close:function(){O.close()},pick:function(){B.pick()},data:F})),O.options.closeOnUnfocus){var jt;$.on("blur",this.onBlur=function(){jt=setTimeout(function(){O.close()},100)}),$.on("focus",this.onFocus=function(){clearTimeout(jt)})}$.on("scroll",this.onScroll=function(){var nt=$.getScrollInfo(),ot=$.getWrapperElement().getBoundingClientRect();Ie||(Ie=$.getScrollInfo());var ct=X+Ie.top-nt.top,Xe=ct-(ce.pageYOffset||(q.documentElement||q.body).scrollTop);if(A||(Xe+=V.offsetHeight),Xe<=ot.top||Xe>=ot.bottom)return O.close();V.style.top=ct+"px",V.style.left=ee+Ie.left-nt.left+"px"}),d.on(V,"dblclick",function(nt){var ot=z(V,nt.target||nt.srcElement);ot&&ot.hintId!=null&&(B.changeActive(ot.hintId),B.pick())}),d.on(V,"click",function(nt){var ot=z(V,nt.target||nt.srcElement);ot&&ot.hintId!=null&&(B.changeActive(ot.hintId),O.options.completeOnSingleClick&&B.pick())}),d.on(V,"mousedown",function(){setTimeout(function(){$.focus()},20)});var tt=this.getSelectedHintRange();return(tt.from!==0||tt.to!==0)&&this.scrollToActive(),d.signal(F,"select",Pe[this.selectedHint],V.childNodes[this.selectedHint]),!0}N.prototype={close:function(){if(this.completion.widget==this){this.completion.widget=null,this.hints.parentNode&&this.hints.parentNode.removeChild(this.hints),this.completion.cm.removeKeyMap(this.keyMap);var O=this.completion.cm.getInputField();O.removeAttribute("aria-activedescendant"),O.removeAttribute("aria-owns");var F=this.completion.cm;this.completion.options.closeOnUnfocus&&(F.off("blur",this.onBlur),F.off("focus",this.onFocus)),F.off("scroll",this.onScroll)}},disable:function(){this.completion.cm.removeKeyMap(this.keyMap);var O=this;this.keyMap={Enter:function(){O.picked=!0}},this.completion.cm.addKeyMap(this.keyMap)},pick:function(){this.completion.pick(this.data,this.selectedHint)},changeActive:function(O,F){if(O>=this.data.list.length?O=F?this.data.list.length-1:0:O<0&&(O=F?0:this.data.list.length-1),this.selectedHint!=O){var B=this.hints.childNodes[this.selectedHint];B&&(B.className=B.className.replace(" "+m,""),B.removeAttribute("aria-selected")),B=this.hints.childNodes[this.selectedHint=O],B.className+=" "+m,B.setAttribute("aria-selected","true"),this.completion.cm.getInputField().setAttribute("aria-activedescendant",B.id),this.scrollToActive(),d.signal(this.data,"select",this.data.list[this.selectedHint],B)}},scrollToActive:function(){var O=this.getSelectedHintRange(),F=this.hints.childNodes[O.from],B=this.hints.childNodes[O.to],$=this.hints.firstChild;F.offsetTop<this.hints.scrollTop?this.hints.scrollTop=F.offsetTop-$.offsetTop:B.offsetTop+B.offsetHeight>this.hints.scrollTop+this.hints.clientHeight&&(this.hints.scrollTop=B.offsetTop+B.offsetHeight-this.hints.clientHeight+$.offsetTop)},screenAmount:function(){return Math.floor(this.hints.clientHeight/this.hints.firstChild.offsetHeight)||1},getSelectedHintRange:function(){var O=this.completion.options.scrollMargin||0;return{from:Math.max(0,this.selectedHint-O),to:Math.min(this.data.list.length-1,this.selectedHint+O)}}};function Y(O,F){if(!O.somethingSelected())return F;for(var B=[],$=0;$<F.length;$++)F[$].supportsSelection&&B.push(F[$]);return B}function H(O,F,B,$){if(O.async)O(F,$,B);else{var q=O(F,B);q&&q.then?q.then($):$(q)}}function U(O,F){var B=O.getHelpers(F,"hint"),$;if(B.length){var q=function(ce,V,le){var Pe=Y(ce,B);function we(oe){if(oe==Pe.length)return V(null);H(Pe[oe],ce,le,function(Fe){Fe&&Fe.list.length>0?V(Fe):we(oe+1)})}we(0)};return q.async=!0,q.supportsSelection=!0,q}else return($=O.getHelper(O.getCursor(),"hintWords"))?function(ce){return d.hint.fromList(ce,{words:$})}:d.hint.anyword?function(ce,V){return d.hint.anyword(ce,V)}:function(){}}d.registerHelper("hint","auto",{resolve:U}),d.registerHelper("hint","fromList",function(O,F){var B=O.getCursor(),$=O.getTokenAt(B),q,ce=d.Pos(B.line,$.start),V=B;$.start<B.ch&&/\w/.test($.string.charAt(B.ch-$.start-1))?q=$.string.substr(0,B.ch-$.start):(q="",ce=B);for(var le=[],Pe=0;Pe<F.words.length;Pe++){var we=F.words[Pe];we.slice(0,q.length)==q&&le.push(we)}if(le.length)return{list:le,from:ce,to:V}}),d.commands.autocomplete=d.showHint;var Z={hint:d.hint.auto,completeSingle:!0,alignWithWord:!0,closeCharacters:/[\s()\[\]{};:>,]/,closeOnPick:!0,closeOnUnfocus:!0,updateOnCursorActivity:!0,completeOnSingleClick:!0,container:null,customKeys:null,extraKeys:null,paddingForScrollbar:!0,moveOnOverlap:!0};d.defineOption("hintOptions",null)})})()),cm.exports}t0();var pm={exports:{}},hm;function n0(){return hm||(hm=1,(function(l,c){(function(d){d(ss())})(function(d){var f=/[\w$]+/,m=500;d.registerHelper("hint","anyword",function(y,k){for(var C=k&&k.word||f,w=k&&k.range||m,S=y.getCursor(),T=y.getLine(S.line),z=S.ch,N=z;N&&C.test(T.charAt(N-1));)--N;for(var Y=N!=z&&T.slice(N,z),H=k&&k.list||[],U={},Z=new RegExp(C.source,"g"),O=-1;O<=1;O+=2)for(var F=S.line,B=Math.min(Math.max(F+O*w,y.firstLine()),y.lastLine())+O;F!=B;F+=O)for(var $=y.getLine(F),q;q=Z.exec($);)F==S.line&&q[0]===Y||(!Y||q[0].lastIndexOf(Y,0)==0)&&!Object.prototype.hasOwnProperty.call(U,q[0])&&(U[q[0]]=!0,H.push(q[0]));return{list:H,from:d.Pos(S.line,N),to:d.Pos(S.line,z)}})})})()),pm.exports}n0();function r0(l){return l==="python"?"python":l==="csharp"?"text/x-csharp":l==="java"?"text/x-java":l==="jsx"?{name:"javascript",jsx:!0}:l==="javascript"?"javascript":l==="html"?"htmlmixed":l==="css"?"css":"text/plain"}function Wh({value:l,onChange:c,language:d}){const f=me.useRef(null),m=me.useRef(null),y=me.useRef(c);return y.current=c,me.useEffect(()=>{const k=Gf.fromTextArea(f.current,{mode:r0(d),lineNumbers:!0,lineWrapping:!1,indentUnit:4,tabSize:4,indentWithTabs:!1,smartIndent:!0,electricChars:!0,autoCloseBrackets:!0,matchBrackets:!0,showCursorWhenSelecting:!0,extraKeys:{Tab(w){if(w.somethingSelected())w.execCommand("indentMore");else{const S=w.getOption("indentUnit")-w.getCursor().ch%w.getOption("indentUnit");w.replaceSelection(" ".repeat(S),"end")}},"Shift-Tab":w=>w.execCommand("indentLess"),"Ctrl-Space":w=>w.showHint({hint:Gf.hint.anyword,completeSingle:!1})}});k.getInputField().setAttribute("aria-label","Code editor"),k.on("change",w=>{var S;return(S=y.current)==null?void 0:S.call(y,w.getValue())}),m.current=k;const C=typeof ResizeObserver<"u"?new ResizeObserver(()=>k.refresh()):null;return C==null||C.observe(k.getWrapperElement()),()=>{C==null||C.disconnect(),k.toTextArea(),m.current=null}},[d]),me.useEffect(()=>{const k=m.current;if(k&&k.getValue()!==l){const C=k.getCursor();k.setValue(l??""),k.setCursor(C)}},[l]),u.jsx("div",{className:"code-editor-wrap",children:u.jsx("textarea",{ref:f,"aria-label":"Code editor",defaultValue:l,spellCheck:!1})})}const Cd=l=>String(l??"").replace(/\r\n/g,`
`).replace(/\n$/,"");function i0(l){const c=Array.isArray(l)?l:[];return{passed:c.filter(d=>d.passed===!0).length,total:c.length}}function fm(l,c){const d=String(l||"").split(/\r?\n/).find(m=>m.startsWith("PUBLIC_CHECK_RESULTS="));if(!d)throw new Error("Python returned no example-check results. See Console for errors.");const f=JSON.parse(d.slice(21));if(!Array.isArray(f)||f.length!==c.length)throw new Error("Python did not finish every published example.");return c.map((m,y)=>({call:m.call||"Example "+(y+1),expected:String(m.expected??""),received:String(f[y].actual??""),error:String(f[y].error||""),passed:f[y].ok===!0}))}function s0(l,c){return c.map((d,f)=>{var m,y,k,C;return{call:"main("+JSON.stringify(d.args||[])+")",expected:Cd(d.expected),received:Cd((m=l[f])==null?void 0:m.stdout),error:String(((y=l[f])==null?void 0:y.diagnostics)||((k=l[f])==null?void 0:k.stderr)||""),passed:((C=l[f])==null?void 0:C.success)===!0&&Cd(l[f].stdout)===Cd(d.expected)}})}function a0(l,c,d){return d(l,c.length).map(m=>({call:c[m.index].call,expected:m.expected,received:m.received,error:m.error,passed:m.passed}))}function ug(l){return(l||[]).map((c,d)=>({call:String(c.call||c.label||"Check "+(d+1)),expected:String(c.expected??"Requirement met"),received:String(c.received??(c.pass===!0||c.passed===!0?"Requirement met":"Not yet met")),error:String(c.error||""),passed:c.pass===!0||c.passed===!0}))}function o0(l){var c;return((c=/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/m.exec(l))==null?void 0:c[1])||null}function fc(l,c){var d,f,m;return c==="python"?o0(l):c==="javascript"?((d=/(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:d[1])||null:c==="csharp"?((f=/\b(?:public\s+)?static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:f[1])||null:c==="java"&&((m=/\bpublic\s+static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:m[1])||null}const l0=fc;function hh(l,c,d=null){if(typeof l=="string")return JSON.stringify(l);if(l===null)return"null";if(typeof l=="boolean")return String(l);if(typeof l=="number")return Number.isFinite(l)?String(l):"0";if(Array.isArray(l)){const f=l.every(w=>Number.isInteger(w)),m=l.every(w=>typeof w=="string"),y=l.every(w=>typeof w=="boolean"),k=l.length===0&&d?d:f?"int":m?"string":y?"bool":"double";return"new "+(c==="java"?k==="string"?"String":k==="bool"?"boolean":k:k)+"[]{"+l.map(w=>hh(w,c)).join(",")+"}"}throw new Error("This example uses a data type unsupported by the browser checker.")}function fh(l,c,d){var k;const f=fc(d,c)||fc(l.starter||"",c);if(!f)throw new Error("The checker could not find a function declaration.");const m=l.challengeExamples||[],y=(((k=m[0])==null?void 0:k.input)||[]).map((C,w)=>{const S=m.map(T=>{var z;return(z=T.input)==null?void 0:z[w]}).find(T=>Array.isArray(T)&&T.length>0);return Array.isArray(S)?typeof S[0]=="boolean"?"bool":typeof S[0]=="string"?"string":Number.isInteger(S[0])?"int":"double":null});return m.map(C=>({...C,call:f+"("+(C.input||[]).map((w,S)=>hh(w,c,y[S])).join(", ")+")",expectedLiteral:hh(C.expected,c),expected:String(C.expected)}))}function u0(l,c,d=!0){const f=fc(l,"python")||fc(c.starter||"","python");if(!f)throw new Error("Define the challenge function before running it.");const m=c.challengeExamples||[];return["import json as __json, io as __io, contextlib as __ctx","__source = "+JSON.stringify(l),"__cases = __json.loads("+JSON.stringify(JSON.stringify(d?m:m.slice(0,1)))+")","__results = []","for __case in __cases:","    try:",'        __env = {"__name__":"student"}','        with __ctx.redirect_stdout(__io.StringIO()): exec(compile(__source,"main.py","exec"),__env)',"        __actual = __env["+JSON.stringify(f)+'](*__case["input"])','        __ok = type(__actual) is type(__case["expected"]) and __actual == __case["expected"]','        __results.append({"ok":__ok,"actual":repr(__actual)[:300],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","error":type(__error).__name__+": "+str(__error)[:300]})','print("PUBLIC_CHECK_RESULTS="+__json.dumps(__results))'].join(`
`)}function c0(l,c){const d=fh(c,"java",l);if(!d.length)throw new Error("No visible examples are available.");const f=d.map((m,y)=>`try{Object actual=Solution.${m.call}; Object expected=${m.expectedLiteral}; boolean ok=java.util.Objects.deepEquals(actual,expected); String received=java.util.Arrays.deepToString(new Object[]{actual}); received=received.substring(1,received.length()-1); System.out.println("PLAYGROUND_CASE:${y}:"+(ok?"1":"0")+":"+received);}catch(Throwable error){System.out.println("PLAYGROUND_CASE:${y}:0:ERROR "+error.getClass().getSimpleName()+" "+error.getMessage());}`);return l+`
class __PlaygroundPracticeChecks {public static void main(String[] args) {`+f.join(`
`)+"}}"}function d0(l,c){const d=String(l||"").split(/\r?\n/).filter(f=>f.startsWith("PLAYGROUND_CASE:"));if(d.length!==c.length)throw new Error("Java did not return all published examples.");return c.map((f,m)=>{const y=d[m],k=/^PLAYGROUND_CASE:(\d+):([01]):([\s\S]*)$/.exec(y);if(!k||Number(k[1])!==m)throw Error("Java returned invalid check data.");return{call:f.call,expected:f.expected,received:k[3],passed:k[2]==="1",error:k[3].startsWith("ERROR ")?k[3]:""}})}function cg({text:l="",checksText:c="",checkRows:d=null,points:f=null,language:m,activeTab:y,onTabChange:k,previewEnabled:C=!1,previewDoc:w="",previewRef:S}){const T=C?["Preview","Console","Checks"]:["Console","Checks"],z=Array.isArray(d),{passed:N,total:Y}=i0(d),H=Number.isFinite(Number(f))&&f!==null&&Y?Number(f)*N/Y:null;return u.jsxs("section",{className:"console-pane","aria-label":"Workspace output",children:[u.jsxs("div",{className:"console-heading",children:[u.jsx("div",{className:"console-tabs",role:"tablist","aria-label":"Output views",children:T.map(U=>u.jsxs("button",{type:"button",role:"tab","aria-selected":y===U,className:y===U?"active":"",onClick:()=>k(U),children:[U==="Console"&&u.jsx(Lv,{size:14}),U]},U))}),u.jsx("span",{children:"Practice · no submissions"})]}),["html","css","javascript","jsx"].includes(m)&&u.jsx("div",{className:"console-preview",hidden:!C||y!=="Preview",children:u.jsx("iframe",{ref:S,title:"Live student code preview",className:"live-preview-frame",sandbox:"allow-scripts allow-forms",srcDoc:w||"<p>Choose Run to preview your code.</p>"})}),y==="Checks"?u.jsx("div",{className:"practice-check-content",role:"tabpanel","aria-label":"Check feedback",children:z?u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:"check-summary",children:["Checks ",u.jsxs("strong",{children:[N," of ",Y," passing"]})]}),u.jsx("p",{className:"check-next",children:N===Y?"All published practice checks passed.":"Revise your code, then check again."}),u.jsx("div",{className:"practice-check-cards",children:d.map((U,Z)=>u.jsxs("article",{className:"practice-check-card "+(U.passed?"passed":"needs-revision"),children:[u.jsxs("header",{children:[u.jsx("code",{children:U.call||"Example "+(Z+1)}),u.jsx("span",{children:U.passed?"Pass":"Review"})]}),u.jsxs("dl",{children:[u.jsx("dt",{children:"Expected"}),u.jsx("dd",{children:u.jsx("pre",{children:U.expected??""})}),u.jsx("dt",{children:U.error?"Error":"Received"}),u.jsx("dd",{children:u.jsx("pre",{children:U.error||U.received||"None"})})]})]},Z))}),H!==null&&u.jsxs("p",{className:"check-practice-score",children:["Public-check score: ",Number(H.toFixed(2)),"/",f," practice points · ",N,"/",Y," examples passed."]}),u.jsx("p",{className:"check-disclaimer",children:"Public examples only. These results do not award grades, completion, or earned points."})]}):u.jsx("pre",{className:"practice-check-message",children:c})}):y==="Console"?u.jsx("pre",{role:"tabpanel","aria-label":"Console output",children:l}):null]})}const p0="PUBLIC_CHECK_RESULTS=";function mm(l,c){const d=Array.isArray(l==null?void 0:l.cases)?l.cases:[],f=JSON.stringify(String(c)),m=JSON.stringify(JSON.stringify(d));return["import ast as __ast","import io as __io","import json as __json","import contextlib as __ctx","import traceback as __trace","__student = "+f,"__cases = __json.loads("+m+")","__results = []","for __example in __cases:","    __out = __io.StringIO()","    try:",'        __env = {"__name__": "__main__"}',"        with __ctx.redirect_stdout(__out), __ctx.redirect_stderr(__out):",'            exec(compile(__student, "main.py", "exec"), __env)',(l==null?void 0:l.mode)==="function"?'            __actual = eval(compile(__ast.parse(__example["call"], mode="eval"), "example", "eval"), __env)':'            __actual = __out.getvalue().rstrip("\\n")',(l==null?void 0:l.mode)==="function"?'        __expected = __ast.literal_eval(__example["expected"])':'        __expected = __example["expected"].rstrip("\\n")',(l==null?void 0:l.mode)==="function"?"        __ok = type(__actual) is type(__expected) and __actual == __expected":"        __ok = __actual == __expected",'        __results.append({"ok":__ok,"actual":str(__actual)[:240],"expected":str(__expected)[:240],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","expected":str(__example.get("expected",""))[:240],"error":type(__error).__name__+": "+str(__error)[:200]})','print("'+p0+'"+__json.dumps(__results))'].join(`
`)+`
`}function gm(l,c){const d=String(c).split("(",1)[0].trim();return["import ast as __ast, io as __io, json as __json, contextlib as __ctx",'__env={"__name__":"student"}',"__stream=__io.StringIO()","with __ctx.redirect_stdout(__stream):","    exec(compile("+JSON.stringify(String(l))+',"main.py","exec"),__env)',"    __name="+JSON.stringify(d),'    if __name not in __env and callable(__env.get("solution")): __env[__name]=__env["solution"]',"    __value=eval(compile(__ast.parse("+JSON.stringify(String(c))+',mode="eval"),"sample call","eval"),__env)','print("PLAYGROUND_PREVIEW="+__json.dumps({"call":'+JSON.stringify(String(c))+',"returned":repr(__value)[:5000],"printed":__stream.getvalue()[:10000]}))'].join(`
`)}const h0="modulepreload",f0=function(l){return"/playground/integration/"+l},ym={},dg=function(c,d,f){let m=Promise.resolve();if(d&&d.length>0){let k=function(S){return Promise.all(S.map(T=>Promise.resolve(T).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};document.getElementsByTagName("link");const C=document.querySelector("meta[property=csp-nonce]"),w=(C==null?void 0:C.nonce)||(C==null?void 0:C.getAttribute("nonce"));m=k(d.map(S=>{if(S=f0(S),S in ym)return;ym[S]=!0;const T=S.endsWith(".css"),z=T?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${S}"]${z}`))return;const N=document.createElement("link");if(N.rel=T?"stylesheet":h0,T||(N.as="script"),N.crossOrigin="",N.href=S,w&&N.setAttribute("nonce",w),document.head.appendChild(N),T)return new Promise((Y,H)=>{N.addEventListener("load",Y),N.addEventListener("error",()=>H(new Error(`Unable to preload CSS for ${S}`)))})}))}function y(k){const C=new Event("vite:preloadError",{cancelable:!0});if(C.payload=k,window.dispatchEvent(C),!C.defaultPrevented)throw k}return m.then(k=>{for(const C of k||[])C.status==="rejected"&&y(C.reason);return c().catch(y)})},Rs="/playground/";async function m0(l,c=()=>{}){if(l==="python"){const{PythonRunner:d}=await dg(async()=>{const{PythonRunner:f}=await import("./pythonRunner-Camw9ZBH.js");return{PythonRunner:f}},[]);return{kind:"python",instance:new d({onStatus:c})}}if(l==="java"){const{JavaRunner:d}=await import(Rs+"java-runner.mjs");return{kind:"java",instance:new d(c)}}if(l==="csharp"){const[{CSharpRunner:d},f]=await Promise.all([import(Rs+"csharp-runner.mjs"),import(Rs+"csharp-protocol.mjs")]);return{kind:"csharp",instance:new d({onStatus:c}),protocol:f}}throw Error("No code compiler for "+l)}function g0(l){var c;return((c=/\b(?:public\s+)?(?:static\s+)?class\s+([A-Za-z_]\w*)/.exec(String(l||"")))==null?void 0:c[1])||""}const vm='<main class="event-card"><h1>Robotics meetup</h1><p>Thursday at 4 PM in the lab.</p><p>Attendees: <span id="count">0</span></p><button id="join">Join</button></main>',Id=l=>JSON.stringify(String(l)).replace(/</g,"\\u003c");function y0(l){return l==="html"?`(()=>{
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
  })();`}function v0(l,c,d){var k;const f=(c.challengeExamples||[]).slice(0,d?void 0:1);if(!f.length)throw Error("No public challenge examples were published.");const m=(k=/\b(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:k[1];if(!m)throw Error("Define and export the challenge function.");const y=String(l).replace(/\bexport\s+(?=(?:async\s+)?function|const|let|class)/g,"");return`(()=>{
    const cases=${JSON.stringify(f)};
    const results=[];
    try{
      const fn=new Function(${Id(y+"; return "+m+";")})();
      for(const row of cases){
        try{
          const got=fn(...row.input);
          const expected=row.expected;
          const pass=JSON.stringify(got)===JSON.stringify(expected);
          results.push({label:${Id(m)}+'('+row.input.map(x=>JSON.stringify(x)).join(', ')+')',
            expected:JSON.stringify(expected),received:JSON.stringify(got),pass});
        }catch(e){results.push({label:${Id(m)}+'(...)',expected:JSON.stringify(row.expected),
          received:'',error:e.name+': '+e.message,pass:false});}
      }
      if(${d?"true":"false"})send('checks',{results});
      else results.forEach(row=>send('log',{level:row.pass?'info':'warn',text:row.label+' → '+(row.error || row.received)+' (expected '+row.expected+')'}));
    }catch(e){send('error',{text:e.name+': '+e.message});}
  })();`}function x0(l){return"<script>"+l.replace(/<\/script/gi,"<\\/script")+"<\/script>"}async function Hh({code:l,language:c,lessonId:d,task:f={},token:m,check:y=!0}){if(!m)throw Error("A preview token is required.");if(f.webFiles){const{assembleWebFiles:U}=await dg(async()=>{const{assembleWebFiles:V}=await Promise.resolve().then(()=>S0);return{assembleWebFiles:V}},[]),Z=c==="jsx"?"App.jsx":"script.js";let O=null;c==="jsx"&&(typeof window.PlaygroundJSX!="function"&&await new Promise((V,le)=>{const Pe=document.createElement("script");Pe.src=Rs+"vendor/learning/jsx.js",Pe.onload=V,Pe.onerror=()=>le(Error("React JSX compiler could not load.")),document.head.append(Pe)}),O=window.PlaygroundJSX(f.webFiles["App.jsx"]||""));const{html:F,linkedStyle:B,linkedScript:$}=U(f.webFiles,{scriptName:Z,scriptOverride:O});if(f.projectId){const{buildProjectPreview:V}=await import(Rs+"project-preview.mjs");return V(F,{token:m,step:f.stepId,projectId:f.projectId,check:y})}const q='<script src="'+Rs+'vendor/learning/react.js"><\/script>',ce=c==="jsx"?/<\/head\s*>/i.test(F)?F.replace(/<\/head\s*>/i,q+"</head>"):q+F:F;return Hh({code:ce,language:"html",lessonId:d,task:{},token:m,check:y})}if(f.projectId){const{buildProjectPreview:U}=await import(Rs+"project-preview.mjs");return U(l,{token:m,step:f.stepId,projectId:f.projectId,check:y})}const{previewConsoleBridge:k}=await import(Rs+"console-drawer.mjs"),C=x0(k(m)),w=Id;let S="",T="",z="";if(f.isChallenge&&c==="javascript")S="<main><h2>JavaScript challenge</h2><p>See the Checks and Console tabs for actual function results.</p></main>",T=v0(l,f,y);else if(c==="html")S=String(l);else if(c==="css")S="<style>"+String(l).replace(/<\/style/gi,"")+"</style>"+vm;else if(c==="javascript")S=vm,T=l;else if(c==="jsx")S='<div id="root"></div>',typeof window.PlaygroundJSX!="function"&&await new Promise((U,Z)=>{const O=document.createElement("script");O.src=Rs+"vendor/learning/jsx.js",O.onload=U,O.onerror=()=>Z(Error("React JSX compiler could not load.")),document.head.append(O)}),T=window.PlaygroundJSX(l),z='<script src="'+Rs+'vendor/learning/react.js"><\/script>';else throw Error("Preview is not supported for "+c);const N=f.isChallenge&&c==="javascript"?"":y0(d),Y=f.isChallenge&&c==="javascript"?"<script>try{"+T+';send("ready");}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>':"<script>try{(0,eval)("+w(T)+');setTimeout(()=>{send("ready");'+(y?N:"")+'},180)}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>',H='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action &apos;none&apos;"><style>body{font:16px/1.55 system-ui,sans-serif;padding:16px}button{padding:8px 15px}</style>'+C+z;if(c==="html"){const U=String(S).replace(/^\s*<!doctype[^>]*>/i,"");return"<!doctype html>"+(/<head(?:\s[^>]*)?>/i.test(U)?U.replace(/<head(?:\s[^>]*)?>/i,O=>O+H):"<head>"+H+"</head>"+U)+Y}return"<!doctype html><html><head>"+H+"</head><body>"+S+Y+"</body></html>"}function pg({lessonId:l,task:c}){const d=c.storageKey||Fh.code(l),f=!!c.projectDraft,m=!!c.isChallenge,y=me.useRef(null),k=me.useRef(null),C=me.useRef(null),w=me.useRef(null),S=me.useRef(null),[T,z]=me.useState(!1),[N,Y]=me.useState(c.starter||""),[H,U]=me.useState(c.console||"Press Run to execute the code."),[Z,O]=me.useState(""),[F,B]=me.useState("Choose Check to run the published examples. Your scores are not recorded."),[$,q]=me.useState(null),[ce,V]=me.useState(""),le=["html","css","javascript","jsx"].includes(c.language),Pe=le&&!m,[we,oe]=me.useState(Pe?"Preview":"Console"),[Fe,re]=In("designlab:editor-height",300);me.useEffect(()=>{Y(qd(d)??c.starter??""),U(c.console||"Run to see your program output."),B("Choose Check to run the published examples. Your scores are not recorded."),q(null),oe(le&&!m?"Preview":"Console"),V(""),O("")},[d,c.language,c.starter,c.console,le,m]),me.useEffect(()=>()=>{var P;clearTimeout(S.current),w.current=null,(P=k.current)==null||P.instance.dispose(),k.current=null},[]),me.useEffect(()=>{function P(M){var Se;const D=w.current;if(!D||!C.current||M.source!==C.current.contentWindow||((Se=M.data)==null?void 0:Se.token)!==D.token)return;const Q=M.data;Q.kind==="log"&&U(Ae=>(Ae==="Run to see your program output."?"":Ae)+"["+(Q.level||"log")+"] "+Q.text+`
`),Q.kind==="clear"&&U(""),Q.kind==="error"&&(clearTimeout(S.current),U(Ae=>Ae+"Error: "+Q.text+`
`),D.check&&B("Fix the runtime error, then try Check again."),w.current=null,z(!1),oe("Console")),(Q.kind==="checks"||Q.kind==="project-checks")&&(clearTimeout(S.current),q(ug(Q.results||(Q.text?[{label:Q.text,pass:Q.pass}]:[]))),w.current=null,z(!1),oe("Checks")),Q.kind==="ready"&&!D.check&&(clearTimeout(S.current),w.current=null,z(!1))}return window.addEventListener("message",P),()=>window.removeEventListener("message",P)},[]);function be(P){if(!y.current)return;const M=y.current.getBoundingClientRect();re(Math.max(160,Math.min(M.height-120,P.clientY-M.top)))}async function L(){var P;if(!k.current||k.current.language!==c.language){(P=k.current)==null||P.instance.dispose();const M=await m0(c.language,D=>U(D));k.current={...M,language:c.language}}return k.current}async function ee(P){var Q,Se,Ae,$e,Te,Oe,qe,Ie,et,Ge,Wt,Yt,Ut;const M=c.language;if(M==="java"&&c.environment==="ide")throw Error("This activity uses Java 26 file I/O and requires a full Java IDE. Browser execution is not supported for this exercise.");const D=await L();if(M==="python"){let jt=N;if(m)if(c.publicPythonCases){if(!((Q=c.challengeExamples)!=null&&Q.length))throw Error("This challenge has no published Python examples.");jt=P?mm({cases:c.challengeExamples,mode:"function"},N):gm(N,c.challengeExamples[0].call)}else jt=u0(N,{...c,starter:c.starter},P);else if(P){if(!((Se=c.cases)!=null&&Se.length))throw Error("This lesson has no published examples.");jt=mm(c,N)}else c.mode==="function"&&(($e=(Ae=c.cases)==null?void 0:Ae[0])!=null&&$e.call)&&(jt=gm(N,c.cases[0].call));const tt=await D.instance.run(jt);if(P){const nt=m?c.publicPythonCases?c.challengeExamples:c.challengeExamples.map(ot=>({call:(l0(N,"python")||"Function")+"("+ot.input.map(ct=>JSON.stringify(ct)).join(", ")+")",expected:JSON.stringify(ot.expected)})):c.cases;q(fm(tt.output,nt)),U("Python completed the public checks. Review individual results in Checks.")}else if(m)if(c.publicPythonCases){const nt=String(tt.output||"").split(`
`).find(ct=>ct.startsWith("PLAYGROUND_PREVIEW="));if(!nt)throw Error("The Python example did not return a result. Review your code and retry.");const ot=JSON.parse(nt.slice(19));U(ot.call+`
Returned: `+ot.returned+(ot.printed?`
Printed: `+ot.printed:""))}else{const nt=fm(tt.output,[{call:"First published example",expected:JSON.stringify(c.challengeExamples[0].expected)}]);U(nt[0].error||"First example returned "+nt[0].received+". Expected "+nt[0].expected+".")}else if(c.mode==="function"&&((Oe=(Te=c.cases)==null?void 0:Te[0])!=null&&Oe.call)){const nt=String(tt.output||"").split(`
`).find(ot=>ot.startsWith("PLAYGROUND_PREVIEW="));if(nt){const ot=JSON.parse(nt.slice(19));U(ot.call+`
Returned: `+ot.returned+(ot.printed?`
Printed: `+ot.printed:""))}else U(tt.output||"No return value was captured. See your code and retry.")}else U(tt.output||(tt.success?"Program finished with no printed output.":"The Python program stopped."))}if(M==="java"){if(c.environment==="ide")throw Error("This lesson uses Java 26 file input and must run in a full Java IDE. Browser execution is not supported.");if(m){const jt=fh(c,"java",N),tt=P?jt:jt.slice(0,1),nt=await D.instance.run(c0(N,{...c,challengeExamples:tt}),[]);if(!nt.success)throw Error([nt.stdout,nt.stderr,nt.diagnostics].filter(Boolean).join(`
`));const ot=d0(nt.stdout,tt);P?q(ot):U(ot.map(ct=>ct.call+`
Received: `+ct.received+`
Expected: `+ct.expected).join(`
`))}else{const jt=P?c.cases||[]:[{args:c.runArgs||((Ie=(qe=c.cases)==null?void 0:qe[0])==null?void 0:Ie.args)||[]}];if(P&&!jt.length)throw Error("No public Java examples are available for this exercise.");const tt=[];for(const nt of jt){const ot=await D.instance.run(N,nt.args||[]);if(tt.push(ot),!ot.success)break}if(P){const nt=s0(tt,jt);if(tt.length!==jt.length)throw Error("Java stopped before completing all published examples: "+(((et=tt.at(-1))==null?void 0:et.diagnostics)||((Ge=tt.at(-1))==null?void 0:Ge.stderr)||"Unknown error"));q(nt),U("Java completed the published checks. Review the Checks tab.")}else U([(Wt=tt[0])==null?void 0:Wt.stdout,(Yt=tt[0])==null?void 0:Yt.stderr,(Ut=tt[0])==null?void 0:Ut.diagnostics].filter(Boolean).join(`
`)||"Java ran without printed output.")}}if(M==="csharp"){const jt=D.protocol,tt=m?fh(c,"csharp",N).map(ke=>({...ke,call:Array.isArray(ke.expected)?ke.call+".SequenceEqual("+ke.expectedLiteral+")":ke.call,arrayResult:Array.isArray(ke.expected),expected:Array.isArray(ke.expected)?"true":ke.expectedLiteral})):c.cases||[],nt=m?"Solution":g0(N),ot=P||m&&tt.length>0;if(P&&!tt.length)throw Error("No public C# examples are available for this exercise.");if(ot&&!nt)throw Error("The C# checker could not find the public class name.");const ct=P?tt:tt.slice(0,1),Xe=ot?jt.buildChecks(ct,nt):null,rt=Xe&&ct.some(ke=>ke.arrayResult)?`using System.Linq;
`+Xe:Xe,ue=await D.instance.run(N,rt);if(!ue.compiled||!ue.success)throw Error([ue.diagnostics,ue.stderr].filter(Boolean).join(`
`)||"C# could not execute.");if(ot){const ke=a0(ue.stdout,ct,jt.parseChecks);P?q(ke):U(ke.map(ge=>ge.call+`
Received: `+ge.received+`
Expected: `+ge.expected).join(`
`))}else U(ue.stdout||"C# executed without printed output.")}}async function X(P){if(!T){z(!0),O(""),q(null),P?(B("Running published example checks…"),oe("Checks")):(U("Preparing runner…"),oe(Pe?"Preview":"Console"));try{if(le){const M=crypto.randomUUID();w.current={token:M,check:P};const D=await Hh({code:N,language:c.language,lessonId:l,task:c,token:M,check:P});V(D),U(""),clearTimeout(S.current),S.current=setTimeout(()=>{var Q;((Q=w.current)==null?void 0:Q.token)===M&&(w.current=null,z(!1),U("The preview did not finish within 7 seconds. Check for errors or an infinite loop."),B("Practice timed out. No result was recorded."),C.current&&(C.current.srcdoc="<p>Preview stopped after timeout.</p>"),oe("Console"))},7e3)}else await ee(P),z(!1)}catch(M){clearTimeout(S.current),w.current=null,z(!1);const D=String((M==null?void 0:M.message)||M);U(D),oe("Console"),P&&B("Check unavailable: "+D)}}}function A(P){if(!T){if(P==="Run"||P==="Check"){X(P==="Check");return}if(P==="Save"){ya(d,N),O("Draft saved in this browser only.");return}P==="Reset"&&(Y(c.starter||""),ya(d,c.starter||""),q(null),V(""),B("Choose Check to run published examples again."),U("Starter code restored. No points were recorded."),oe(Pe?"Preview":"Console"))}}return u.jsxs("div",{className:"code-pane",children:[u.jsxs("div",{className:"pane-header",children:[u.jsxs("strong",{children:[u.jsx(Yd,{size:16})," Editor"]}),u.jsxs("div",{className:"right-meta",children:[c.language.toUpperCase()," ",u.jsx(gi,{children:"Live practice"})]})]}),u.jsxs("div",{className:"code-workspace",ref:y,style:{"--editor-height":Fe+"px"},children:[u.jsx(Wh,{value:N,language:c.language,onChange:P=>{Y(P),(f||m)&&ya(d,P),O(""),q(null),B("Code changed. Choose Check to run fresh examples.")}}),u.jsx(bc,{axis:"rows",onDrag:be}),u.jsx(cg,{text:H,checksText:F,checkRows:$,points:c.points,language:c.language,lessonId:l,previewEnabled:Pe,previewDoc:ce,previewRef:C,activeTab:we,onTabChange:oe})]}),u.jsxs("div",{className:"editor-controls",children:[u.jsxs("div",{children:[["Run","Check","Reset"].map(P=>u.jsx("button",{type:"button",className:"btn",disabled:T,onClick:()=>A(P),children:P},P)),T&&u.jsx("button",{type:"button",className:"btn",onClick:()=>{var P,M,D;(D=(P=k.current)==null?void 0:(M=P.instance).stop)==null||D.call(M),w.current=null,clearTimeout(S.current),z(!1),U("Execution stopped.")},children:"Stop"})]}),u.jsxs("div",{children:[u.jsxs("button",{type:"button",className:"btn",disabled:T,onClick:()=>A("Save"),children:[u.jsx(zd,{size:15})," Save"]}),u.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submission and official grading are not connected in this preview",children:[u.jsx(Ch,{size:15})," Submit (not enabled)"]})]})]}),u.jsx("div",{className:"editor-note",role:"status",children:Z||"Run executes code locally; Check tests public examples only. No grades, points or hand-ins are recorded."})]})}const Bh=Object.freeze(["index.html","styles.css","script.js"]),Uh=Object.freeze(["index.html","styles.css","App.jsx"]),hg=l=>l==="jsx"?Uh:Bh,mh=`<!doctype html>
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
</html>`,b0=`<!doctype html>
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
</html>`;function fg(l){return l.endsWith(".html")?"html":l.endsWith(".css")?"css":l.endsWith(".jsx")?"jsx":"javascript"}function gh(l,c=""){const d=String(c).toLowerCase();return l==="jsx"||d==="react"?"App.jsx":l==="css"||/css|style|readable|responsive/.test(d)?"styles.css":l==="javascript"||/\bjs\b|javascript|script|function|array|object|dom|event|state|team|matchup|pick|scor|leaderboard|test|integrat|interact/.test(d)?"script.js":"index.html"}function w0(l,c="script.js"){if(!l.trim())return"";let d=l;if(!/<link\b[^>]*href\s*=\s*["']styles\.css["'][^>]*>/i.test(d)){const f=`  <link rel="stylesheet" href="styles.css">
`;d=/<\/head\s*>/i.test(d)?d.replace(/<\/head\s*>/i,f+"</head>"):f+d}if(!d.includes('src="'+c+'"')&&!d.includes("src='"+c+"'")){const f='  <script src="'+c+`" defer><\/script>
`;d=/<\/body\s*>/i.test(d)?d.replace(/<\/body\s*>/i,f+"</body>"):d+`
`+f}return d}function mc(l){let c=String(l??"");const d=[],f=[];return c=c.replace(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi,(m,y)=>(d.push(y.trim().replace(/^(?: {4}|\t)/gm,"")),"")),c=c.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,y,k)=>/\bsrc\s*=/.test(y)||/\btype\s*=\s*["'](?:application\/json|application\/ld\+json|importmap)["']/i.test(y)?m:(f.push(k.trim().replace(/^(?: {4}|\t)/gm,"")),"")),{"index.html":w0(c.replace(/\n{3,}/g,`

`).trim(),"script.js"),"styles.css":d.join(`

`),"script.js":f.join(`

`)}}function mg(l,c){const d=String(c??"");if(l==="jsx")return{"index.html":b0,"styles.css":"","App.jsx":d};if(l==="html")return mc(d);if(l==="css")return{"index.html":mh,"styles.css":d,"script.js":""};if(l==="javascript")return{"index.html":mh,"styles.css":"","script.js":d};throw Error("Not a web lesson: "+l)}const gg=l=>mc(l);function rl(l,c){if(![...Bh,...Uh].includes(c))throw Error("Unknown workspace file");return l+":file:"+c}function yg({base:l,starters:c,legacy:d,read:f,write:m}){const y=Object.keys(c),k=Object.fromEntries(y.map(T=>[T,f(rl(l,T))]));if(y.some(T=>k[T]!==null&&k[T]!==void 0))return Object.fromEntries(y.map(T=>[T,k[T]??c[T]??""]));const w=d!=null?c["App.jsx"]!==void 0?{...c,"App.jsx":d}:Object.prototype.hasOwnProperty.call(c,"index.html")&&(c["styles.css"]||c["script.js"])&&/<html|<style|<script/i.test(d)||c["index.html"]!==void 0&&/<html|<!doctype|<body/i.test(d)?mc(d):{...c,[c["index.html"]===mh?c["script.js"]?"script.js":"styles.css":"index.html"]:d}:c,S=Object.fromEntries(y.map(T=>[T,w[T]??c[T]??""]));return y.forEach(T=>m(rl(l,T),S[T])),S}function xm(l,c){return String(l??"").replace(new RegExp("</"+c,"gi"),"<\\/"+c)}function k0(l,{scriptName:c="script.js",scriptOverride:d=null}={}){let f=String((l==null?void 0:l["index.html"])??"");const m=String((l==null?void 0:l["styles.css"])??""),y=String(d===null?(l==null?void 0:l[c])??"":d);let k=!1,C=!1;if(f=f.replace(/<link\b[^>]*>/gi,w=>/\bhref\s*=\s*["'](?:\.\/)?styles\.css["']/i.test(w)&&/\brel\s*=\s*["']stylesheet["']/i.test(w)?(k=!0,'<style data-web-file="styles.css">'+xm(m,"style")+"</style>"):w),f=f.replace(/<script\b([^>]*)>\s*<\/script\s*>/gi,(w,S)=>{const T=/\bsrc\s*=\s*["']([^"']+)["']/i.exec(S);return T&&T[1].replace(/^\.\//,"")===c?(C=!0,""):w}),C){const w='<script data-web-file="'+c+'">'+xm(y,"script")+"<\/script>";f=/<\/body\s*>/i.test(f)?f.replace(/<\/body\s*>/i,w+`
</body>`):f+`
`+w}return{html:f,linkedStyle:k,linkedScript:C}}const S0=Object.freeze(Object.defineProperty({__proto__:null,REACT_FILE_NAMES:Uh,WEB_FILE_NAMES:Bh,assembleWebFiles:k0,fileLanguage:fg,fileNamesFor:hg,initialFocus:gh,lessonStarterFiles:mg,loadWebDrafts:yg,projectStarterFiles:gg,splitEmbeddedWebSource:mc,webDraftKey:rl},Symbol.toStringTag,{value:"Module"}));function vg({lessonId:l,task:c}){const d=Fh.code(l),f=hg(c.language),m=c.starterFiles||(c.projectDraft?gg(c.starter):mg(c.language,c.starter)),[y,k]=me.useState(()=>yg({base:d,starters:m,legacy:qd(d),read:qd,write:ya})),[C,w]=me.useState(()=>gh(c.language,c.focus)),[S,T]=me.useState("Run to render all your linked files together."),[z,N]=me.useState("Check runs the current published practice requirements."),[Y,H]=me.useState(null),[U,Z]=me.useState(""),[O,F]=me.useState("Preview"),[B,$]=me.useState(""),[q,ce]=me.useState(!1),[V,le]=In("designlab:web-files-editor-height",310),Pe=me.useRef(null),we=me.useRef(null),oe=me.useRef(null),Fe=me.useRef(null);me.useEffect(()=>{const D=gh(c.language,c.focus);w(f.includes(D)?D:"index.html")},[c.stepId,c.focus,c.language]),me.useEffect(()=>{const D=Q=>{var $e;const Se=we.current;if(!Se||!Pe.current||Q.source!==Pe.current.contentWindow||(($e=Q.data)==null?void 0:$e.token)!==Se.token)return;const Ae=Q.data;Ae.kind==="log"&&T(Te=>Te+(Ae.level==="error"?"Error: ":"")+Ae.text+`
`),Ae.kind==="clear"&&T(""),Ae.kind==="error"&&(clearTimeout(oe.current),we.current=null,T(Te=>Te+"Error: "+Ae.text+`
`),N("Fix the error reported in Console before checking again."),F("Console"),ce(!1)),(Ae.kind==="checks"||Ae.kind==="project-checks")&&(clearTimeout(oe.current),we.current=null,H(ug(Ae.results||(Ae.text?[{label:Ae.text,pass:Ae.pass}]:[]))),F("Checks"),ce(!1)),Ae.kind==="ready"&&!Se.check&&(clearTimeout(oe.current),we.current=null,ce(!1))};return window.addEventListener("message",D),()=>{clearTimeout(oe.current),we.current=null,window.removeEventListener("message",D)}},[]);function re(D){k(Q=>({...Q,[C]:D})),ya(rl(d,C),D),$(""),H(null),N("Code changed. Check again to update the results.")}function be(){f.forEach(D=>ya(rl(d,D),y[D]??"")),$("All three files saved in this browser only.")}function L(){window.confirm("Restore all three starter files? Your current saved changes will be replaced.")&&(k({...m}),f.forEach(D=>ya(rl(d,D),m[D]??"")),H(null),Z(""),T("Starter files restored."),N("Run Check to evaluate the restored files."),F("Preview"),$("Starter files restored for this lesson or project."))}function ee(){const D=y[C]||"",Q=document.createElement("a"),Se=URL.createObjectURL(new Blob([D],{type:"text/plain;charset=utf-8"}));Q.href=Se,Q.download=C,document.body.append(Q),Q.click(),Q.remove(),setTimeout(()=>URL.revokeObjectURL(Se),2e3)}function X(){clearTimeout(oe.current),we.current=null,ce(!1),Z("<p>Preview stopped.</p>"),T("Preview stopped. Check your script for an endless loop."),F("Console")}async function A(D){var Q;if(!q){ce(!0),H(null),$(""),T(""),N(D?"Checking the published requirements…":"Run Check to review the published requirements."),F(D?"Checks":"Preview");try{P();const Se=crypto.randomUUID();we.current={token:Se,check:D};const Ae=await Hh({language:c.language,code:y[C]||"",lessonId:c.lessonFocus||l,task:{...c,webFiles:y},token:Se,check:D});if(((Q=we.current)==null?void 0:Q.token)!==Se)return;Z(Ae),clearTimeout(oe.current),oe.current=setTimeout(()=>{var $e;(($e=we.current)==null?void 0:$e.token)===Se&&(X(),N("The preview timed out. No result was recorded."))},7e3)}catch(Se){clearTimeout(oe.current),we.current=null,ce(!1),T(String((Se==null?void 0:Se.message)||Se)),N("Checks unavailable: "+String((Se==null?void 0:Se.message)||Se)),F("Console")}}}function P(){f.forEach(D=>ya(rl(d,D),y[D]||""))}function M(D){if(!Fe.current)return;const Q=Fe.current.getBoundingClientRect();le(Math.max(160,Math.min(Q.height-120,D.clientY-Q.top)))}return u.jsxs("div",{className:"code-pane web-files-pane",children:[u.jsxs("div",{className:"pane-header",children:[u.jsxs("strong",{children:[u.jsx(Yd,{size:16})," Project files"]}),u.jsxs("span",{className:"web-file-badge",children:["HTML + CSS + ",c.language==="jsx"?"React":"JavaScript"]})]}),u.jsx("div",{className:"web-file-tabs",role:"tablist","aria-label":"Source files",children:f.map(D=>u.jsx("button",{type:"button",role:"tab","aria-selected":D===C,className:D===C?"active":"",onClick:()=>w(D),children:D},D))}),u.jsxs("div",{className:"code-workspace",ref:Fe,style:{"--editor-height":V+"px"},children:[u.jsx(Wh,{value:y[C]??"",language:fg(C),onChange:re},C),u.jsx(bc,{axis:"rows",onDrag:M}),u.jsx(cg,{text:S,checksText:z,checkRows:Y,points:null,language:"html",previewEnabled:!0,previewDoc:U,previewRef:Pe,activeTab:O,onTabChange:F})]}),u.jsxs("div",{className:"editor-controls",children:[u.jsxs("div",{children:[u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>A(!1),children:"Run"}),u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>A(!0),children:"Check"}),u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:L,children:"Reset"}),q&&u.jsx("button",{type:"button",className:"btn",onClick:X,children:"Stop"})]}),u.jsxs("div",{children:[u.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:ee,children:[u.jsx(dv,{size:15})," Download file"]}),u.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:be,children:[u.jsx(zd,{size:15})," Save"]}),u.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submissions and grading are not connected",children:[u.jsx(Ch,{size:15})," Submit (not enabled)"]})]})]}),u.jsx("div",{className:"editor-note",role:"status",children:B||"Edit one file at a time. The HTML link to styles.css and script tag for script.js (or App.jsx) connect the files. Drafts save locally; practice checks award no points."})]})}function _0({lessonId:l,onAnswerChecked:c}){const d=Nh[l],[f,m]=me.useState(null),[y,k]=me.useState(!1);function C(){k(!0),c==null||c({selected:f,correct:f===d.correct})}function w(){m(null),k(!1),c==null||c(null)}return u.jsxs("section",{className:"tsi-practice","aria-label":"Math question",children:[u.jsxs("div",{className:"tsi-practice-heading",children:[u.jsx(Dm,{size:20}),u.jsxs("div",{children:[u.jsx("h2",{children:"Try this question"}),u.jsx("p",{children:"Choose an answer, then review the explanation on the right."})]})]}),u.jsxs("div",{className:"tsi-question-card",children:[u.jsx("div",{className:"eyebrow",children:"Question"}),u.jsx("h3",{children:d.prompt}),u.jsx("div",{className:"tsi-answers",role:"radiogroup","aria-label":"Choose the correct answer",children:d.options.map((S,T)=>u.jsxs("label",{className:`tsi-choice ${f===T?"selected":""} ${y&&T===d.correct?"correct":""}`,children:[u.jsx("input",{type:"radio",name:`tsi-${l}`,checked:f===T,disabled:y,onChange:()=>m(T)}),u.jsx("span",{className:"tsi-letter",children:String.fromCharCode(65+T)}),u.jsx("span",{children:S})]},S))}),y&&u.jsx("p",{className:"tsi-answer-status",role:"status",children:f===d.correct?"Correct! Read why on the right.":"Not quite. Review the explanation on the right."}),u.jsxs("div",{className:"tsi-buttons",children:[u.jsx("button",{className:"btn primary",disabled:f===null||y,onClick:C,children:"Check answer"}),u.jsxs("button",{className:"btn",onClick:w,children:[u.jsx(Jd,{size:15})," Try again"]})]})]})]})}function C0(l){const c=String(l||""),d=c.indexOf("## Learn"),f=c.indexOf("## Practice"),m=c.indexOf("## Reflect");if(d<0||f<d)return{learn:"",reflect:"",questions:[]};const y=c.slice(d,f).trim(),k=c.slice(f,m>f?m:void 0),C=m>f?c.slice(m).trim():"",w=[...k.matchAll(/###\s+(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n###\s+\d+\.|$)/g)].map(S=>({number:Number(S[1]),prompt:S[2].trim(),options:[...S[3].matchAll(/-\s+\*\*([A-D])\.\*\*\s+([^\n]+)/g)].map(T=>({letter:T[1],text:T[2].trim()}))}));return{learn:y,reflect:C,questions:w}}function j0({task:l}){var T;const c=me.useMemo(()=>C0(l.markdownSource),[l.markdownSource]),d=((T=l.tsiKey)==null?void 0:T.items)||[],[f,m]=me.useState({}),[y,k]=me.useState(!1),C=c.questions.filter(z=>{var N;return f[z.number]===((N=d.find(Y=>Y.question===z.number))==null?void 0:N.correct)}).length,w=c.questions.length===4&&c.questions.every(z=>z.options.length===4),S=w&&d.length===4&&Object.keys(f).length===4;return w?u.jsxs("div",{className:"tsi-strand-workspace",children:[u.jsxs("section",{className:"surface-card tsi-strand-questions","aria-label":"TSI math questions",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsx("span",{className:"eyebrow",children:"Practice"}),u.jsx("h2",{children:"Questions"}),u.jsx("p",{children:"Solve each problem, then check your answers against the explanations on the right."})]}),u.jsxs("form",{onSubmit:z=>{z.preventDefault(),S&&k(!0)},children:[c.questions.map(z=>{var Y;const N=(Y=d.find(H=>H.question===z.number))==null?void 0:Y.correct;return u.jsxs("fieldset",{className:"tsi-strand-question",disabled:y,children:[u.jsxs("legend",{children:[u.jsx("span",{className:"tsi-strand-question-number",children:z.number})," ",z.prompt]}),u.jsx("div",{className:"tsi-strand-options",children:z.options.map(H=>u.jsxs("label",{className:["tsi-strand-option",f[z.number]===H.letter?"selected":"",y&&N===H.letter?"correct":""].filter(Boolean).join(" "),children:[u.jsx("input",{type:"radio",name:l.id+"-q"+z.number,value:H.letter,checked:f[z.number]===H.letter,onChange:()=>{m(U=>({...U,[z.number]:H.letter})),k(!1)}}),u.jsx("span",{className:"tsi-strand-letter",children:H.letter}),u.jsx("span",{children:H.text})]},H.letter))}),y&&u.jsx("p",{className:"tsi-strand-question-status",role:"status",children:f[z.number]===N?"Correct":"Review question "+z.number+" on the right"})]},z.number)}),u.jsxs("div",{className:"tsi-strand-actions",children:[u.jsx("button",{type:"submit",className:"btn primary",disabled:!S||y,children:"Check answers"}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>{m({}),k(!1)},children:[u.jsx(Jd,{size:15})," Try again"]})]}),u.jsx("p",{className:"tsi-strand-progress",role:"status",children:y?C+" of 4 correct · instructional practice only":Object.keys(f).length+" of 4 answered"})]})]}),u.jsxs("section",{className:"surface-card tsi-strand-explanations","aria-label":"Math explanations",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsx("span",{className:"eyebrow",children:"Learn"}),u.jsxs("h2",{children:[u.jsx(mo,{size:20,"aria-hidden":"true"})," Worked explanations"]})]}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:al(c.learn)}}),u.jsxs("div",{className:"tsi-strand-review","aria-live":"polite",children:[u.jsx("h3",{children:y?u.jsxs(u.Fragment,{children:[u.jsx(hc,{size:18})," Answer explanations"]}):"Review your answers"}),y?c.questions.map(z=>{const N=d.find(Y=>Y.question===z.number);return u.jsxs("article",{className:"tsi-strand-answer",children:[u.jsxs("h4",{children:["Question ",z.number," · ",f[z.number]===(N==null?void 0:N.correct)?"Correct":"Needs review"]}),u.jsxs("p",{children:["Your choice: ",f[z.number]," · Correct: ",N==null?void 0:N.correct]}),u.jsx("p",{children:(N==null?void 0:N.explanation)||"A worked explanation is not yet available."})]},z.number)}):u.jsxs("p",{children:["Complete all four questions and choose ",u.jsx("strong",{children:"Check answers"})," to see the explanations for each."]})]}),c.reflect&&u.jsx("div",{className:"tsi-strand-reflect markdown-preview",dangerouslySetInnerHTML:{__html:al(c.reflect)}})]}),u.jsx("p",{className:"tsi-strand-disclaimer",children:"Draft TSI instructional practice · 30 minutes · Not an official TSIA2 assessment. Answers in this React preview are not submitted or graded."})]}):u.jsxs("section",{className:"surface-card tsi-strand-error",role:"alert",children:[u.jsx("h2",{children:"Practice questions unavailable"}),u.jsx("p",{children:"This draft lesson's multiple-choice questions could not be loaded. No sample questions were substituted."})]})}const Od=[["quantitative","Quantitative Reasoning"],["algebraic","Algebraic Reasoning"],["geometry","Geometric and Spatial Reasoning"],["statistics","Probabilistic and Statistical Reasoning"]];function T0(l){const c=l.answer,d=Number.isInteger(c)?Math.max(1,Math.round(Math.abs(c)*.15)):Math.max(.125,Math.round(Math.abs(c)*.2*1e3)/1e3),f=[c+d,c-d,c+2*d].map(m=>Number(m.toFixed(4)));return f.splice(l.correct_index??0,0,c),f}function N0(l,c){return Object.fromEntries(Od.map(([d])=>{const f=l.filter(y=>y.strand===d),m=f.filter(y=>c[y.id]!=="skip"&&Number(c[y.id])===y.answer).length;return[d,{correct:m,total:f.length,level:m===f.length?"Advanced":m>=Math.ceil(f.length*.6)?"Proficient":"Basic"}]}))}function E0({items:l=[],profiles:c=[]}){var Z,O,F;const[d,f]=me.useState({}),[m,y]=me.useState(""),[k,C]=me.useState(""),[w,S]=In("designlab:tsi-math-placement",{}),[T,z]=me.useState(null),N=me.useMemo(()=>Od.map(([B,$])=>({id:B,title:$,items:l.filter(q=>q.strand===B)})),[l]),Y=T||((Z=w.diagnostic)==null?void 0:Z.latest)&&w.diagnostic.latest.placement;function H(B){B.preventDefault();const $=c.find(q=>q.code===m.trim().toUpperCase());if(!$){C("Enter a valid MATH01–MATH81 study code.");return}S(q=>({...q,code:$.code,levels:$.levels})),C("Study code applied in this browser. It does not enroll you in a class.")}function U(B){if(B.preventDefault(),l.some(V=>d[V.id]===void 0)){C("Answer or select Not sure for every question.");return}const $=N0(l,d),q=Object.fromEntries(Object.entries($).map(([V,le])=>[V,le.level])),ce={at:new Date().toISOString(),placement:$,levels:q,answers:d};S(V=>{var le;return{...V,levels:q,diagnostic:{first:((le=V.diagnostic)==null?void 0:le.first)||ce,latest:ce}}}),z($),C("Your recommended starting levels are ready. Results are stored in this browser only.")}return u.jsxs("div",{className:"published-reading surface-card tsi-diagnostic",children:[u.jsx("h2",{children:"Find your starting point"}),u.jsx("p",{children:"This is the existing 24-question, four-strand practice diagnostic. It suggests what to study; it does not predict an official TSIA2 score or assign an enrolled class."}),u.jsxs("form",{onSubmit:H,className:"tsi-code-entry",children:[u.jsx("label",{htmlFor:"math-locator-code",children:"Pearson study code (MATH01–MATH81)"}),u.jsx("input",{id:"math-locator-code",type:"text",placeholder:"MATH01",maxLength:6,value:m,onChange:B=>y(B.target.value)}),u.jsx("button",{className:"btn",type:"submit",children:"Apply code"})]}),!!w.code&&u.jsxs("p",{role:"status",children:["Current code: ",u.jsx("strong",{children:w.code}),"."," ","Recommended levels: ",Od.map(([B,$])=>{var q;return $+": "+((q=w.levels)==null?void 0:q[B])}).join(" · ")]}),u.jsxs("form",{onSubmit:U,children:[u.jsx("h3",{children:"Take the diagnostic"}),u.jsxs("p",{children:["Choose one answer or Not sure for all ",l.length," questions. This open practice records your first and latest attempts in this browser, not the live gradebook."]}),N.map((B,$)=>u.jsxs("section",{className:"tsi-diagnostic-strand surface-card",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsxs("span",{className:"eyebrow",children:["Strand ",$+1," of ",N.length]}),u.jsx("h3",{children:B.title}),u.jsxs("p",{children:[B.items.length," questions · Choose an answer or Not sure for each question."]})]}),B.items.map((q,ce)=>u.jsxs("fieldset",{className:"tsi-strand-question",children:[u.jsxs("legend",{children:[u.jsx("span",{className:"tsi-strand-question-number",children:ce+1})," ",q.prompt]}),u.jsxs("div",{className:"tsi-strand-options",children:[T0(q).map((V,le)=>u.jsxs("label",{className:"tsi-strand-option "+(d[q.id]===String(V)?"selected":""),children:[u.jsx("input",{type:"radio",name:q.id,value:V,checked:d[q.id]===String(V),onChange:()=>f(Pe=>({...Pe,[q.id]:String(V)}))}),u.jsx("span",{className:"tsi-strand-letter",children:String.fromCharCode(65+le)}),u.jsx("span",{children:V})]},le)),u.jsxs("label",{className:"tsi-strand-option tsi-diagnostic-unsure "+(d[q.id]==="skip"?"selected":""),children:[u.jsx("input",{type:"radio",name:q.id,value:"skip",checked:d[q.id]==="skip",onChange:()=>f(V=>({...V,[q.id]:"skip"}))}),u.jsx("span",{className:"tsi-strand-letter",children:"?"}),u.jsx("span",{children:"Not sure"})]})]})]},q.id))]},B.id)),u.jsx("button",{type:"submit",className:"btn primary",children:"Get my recommended levels"})]}),!!k&&u.jsx("p",{role:"status",children:k}),Y&&u.jsxs("section",{className:"tsi-diagnostic-results","aria-label":"Diagnostic results",children:[u.jsx("h3",{children:"Recommended starting levels"}),Od.map(([B,$])=>u.jsxs("p",{children:[u.jsxs("strong",{children:[$,": ",Y[B].level]})," (",Y[B].correct," of ",Y[B].total," correct)"]},B)),u.jsx("p",{children:"This diagnostic is instructional, not a verified measure of college readiness. All published lessons remain available regardless of recommendation."}),!!((O=w.diagnostic)!=null&&O.first)&&!!((F=w.diagnostic)!=null&&F.latest)&&u.jsxs("p",{children:["First attempt: ",new Date(w.diagnostic.first.at).toLocaleDateString()," · Latest: ",new Date(w.diagnostic.latest.at).toLocaleDateString()]})]})]})}function P0({lessonId:l,course:c,unit:d,unitNumber:f,isCompleted:m=!1,assignment:y=null,grade:k=null,onToggleCompleted:C,readOnlyMode:w=!1}){var O;const S=ho(c,l),T=me.useRef(null),[z,N]=me.useState(null),[Y,H]=In("designlab:left-width",420);function U(F){if(!T.current)return;const B=T.current.getBoundingClientRect();H(Math.max(260,Math.min(B.width-340,F.clientX-B.left)))}const Z=c.id==="tsi-math";return Z&&l==="tsi-20d-d01"&&((O=c.diagnosticItems)!=null&&O.length)?u.jsxs("div",{className:"lesson-screen",children:[u.jsxs("header",{className:"lesson-header",children:[u.jsx("div",{className:"eyebrow",children:"Day 1 · TSI Math Advisory"}),u.jsx("h1",{children:S.title}),u.jsx("p",{children:"Diagnostic placement · 30-minute advisory plan"})]}),u.jsx(E0,{items:c.diagnosticItems,profiles:c.locatorProfiles})]}):S!=null&&S.ready?Z&&S.tsiStrandDraft?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(Xu,{task:S,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsx(j0,{task:S})]}):S.language==="text"&&!Z?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(Xu,{task:S,unit:d,unitNumber:f,isTsi:!1,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"surface-card published-reading",children:[u.jsx("p",{className:"muted",children:"Published written-practice material. Answer checking and verified scores remain on the current Playground."}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:al(S.markdownSource)}})]})]}):Z&&!Nh[l]?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(Xu,{task:S,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"surface-card published-reading",children:[u.jsx("p",{className:"muted",children:"Published draft lesson · practice shown for learning, not an official TSIA2 score predictor."}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:al(S.markdownSource)}})]})]}):u.jsxs("div",{className:"lesson-screen",children:[u.jsx(Xu,{task:S,unit:d,unitNumber:f,isTsi:Z,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("div",{className:`workspace-grid ${Z?"tsi-workspace":""}`,ref:T,style:{"--left-pane":`${Y}px`},children:[Z?u.jsx(_0,{lessonId:l,onAnswerChecked:N}):u.jsx($f,{lessonId:l,task:S}),u.jsx(bc,{axis:"columns",onDrag:U}),Z?u.jsx($f,{lessonId:l,task:S,isTsi:!0,tsiAnswer:z}):c.id==="mobile-app-dev"&&["html","css","javascript","jsx"].includes(S.language)?u.jsx(vg,{lessonId:l,task:{...S,lessonFocus:l}},l):u.jsx(pg,{lessonId:l,task:S})]})]}):u.jsxs("div",{className:"lesson-screen",children:[u.jsx(Xu,{task:S,unit:d,unitNumber:f,isTsi:Z,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"lesson-content-pending surface-card",children:[u.jsx("h2",{children:"Lesson coming soon"}),u.jsx("p",{children:"This scheduled lesson has not been authored yet. No practice or scores are available."})]})]})}function L0({course:l,project:c,stepId:d,openProject:f}){const m=c.steps||[],y=Math.max(0,m.findIndex(Y=>Y.id===d)),k=m[y],C=me.useRef(null),[w,S]=In("designlab:project-left-width",430),T="project:"+l.id+":"+c.id,z={id:T,title:c.title,language:c.language||"html",starter:c.starter||"",starterFiles:c.starterFiles||null,challenge:c.summary||"",console:"Run to see your actual page. Check tests the published step requirements in a sandboxed browser preview.",projectDraft:!0,isPublished:!1,projectId:c.id,stepId:k.id,focus:k.focus};function N(Y){if(!C.current)return;const H=C.current.getBoundingClientRect();S(Math.max(260,Math.min(H.width-340,Y.clientX-H.left)))}return u.jsxs("div",{className:"lesson-screen project-workspace",children:[u.jsxs("header",{className:"lesson-header",children:[u.jsxs("div",{className:"eyebrow",children:["Published guided project · ",m.length," steps"]}),u.jsx("h1",{children:c.title}),u.jsx("p",{children:c.summary}),u.jsx("p",{className:"muted",children:"Run renders your actual project and Check tests the current step. Drafts save in this browser; Submit and verified grading remain disabled."})]}),u.jsx("nav",{className:"project-step-list","aria-label":"Project steps",children:m.map((Y,H)=>u.jsxs("button",{type:"button","aria-current":H===y?"step":void 0,className:H===y?"btn primary":"btn",onClick:()=>f(l.id,c.id,Y.id),children:[H+1,". ",Y.title]},Y.id))}),u.jsxs("div",{className:"workspace-grid",ref:C,style:{"--left-pane":w+"px"},children:[u.jsxs("section",{className:"instructions-pane project-reading",children:[u.jsx("div",{className:"pane-header",children:u.jsxs("strong",{children:["Step ",y+1,": ",k.title]})}),u.jsxs("p",{className:"web-files-reading-note",children:["This published walkthrough was originally written for one HTML file. When it says to add a <style> or <script> block, put that code in",u.jsx("code",{children:"styles.css"})," or ",u.jsx("code",{children:"script.js"})," instead. Keep the file links in",u.jsx("code",{children:"index.html"}),"; Run connects them automatically."]}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:al(k.markdownSource)}})]}),u.jsx(bc,{axis:"columns",onDrag:N}),u.jsx(vg,{lessonId:T,task:z})]}),u.jsxs("nav",{className:"lesson-next-bar","aria-label":"Project step navigation",children:[y>0&&u.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>f(l.id,c.id,m[y-1].id),children:[u.jsx(Gd,{size:16})," ",u.jsxs("span",{children:["Prev: ",m[y-1].title]})]}),y<m.length-1&&u.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>f(l.id,c.id,m[y+1].id),children:[u.jsxs("span",{children:["Next: ",m[y+1].title]})," ",u.jsx(ti,{size:16})]})]})]})}function A0({courseId:l,lessonId:c,projectId:d,projectStepId:f,availableCourses:m=rs,openCourse:y,openProject:k,openChallenges:C,completedLessons:w=[],assignments:S=[],grades:T=[],onToggleLessonComplete:z,courseColors:N={},onSetCourseColor:Y,onResetCourseColor:H,readOnlyMode:U=!1}){const Z=m.find(ce=>ce.id===l)||m[0];if(Z.id==="test-prep")return u.jsx(Uv,{lessonId:c,openCourse:y,completedLessons:w,onToggleLessonComplete:z});const O=(Z.projects||[]).find(ce=>ce.id===d),F=cc(Z),B=Z.units.findIndex(ce=>is(ce).includes(c)),$=Z.units[B],q=F.indexOf(c);return u.jsx("div",{className:"course-layout integrated-course","data-course":Z.id,children:u.jsxs("div",{className:"course-main",children:[u.jsxs("div",{className:"course-breadcrumb",children:[u.jsx("button",{onClick:()=>y(null),children:"All playgrounds"}),u.jsx(ti,{size:14}),c||O?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:()=>y(Z.id),children:Z.label}),u.jsx(ti,{size:14}),u.jsx("span",{className:"breadcrumb-unit-name",title:$?Is($):"",children:$?Is($):(O==null?void 0:O.title)||""})]}):u.jsx("span",{children:Z.label})]}),O?u.jsx(L0,{course:Z,project:O,stepId:f,openProject:k},O.id):c?u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"lesson-mobile-navigation",children:[u.jsx("label",{htmlFor:"lesson-select",children:"Lesson"}),u.jsx("select",{id:"lesson-select",value:c,onChange:ce=>y(Z.id,ce.target.value),children:Z.units.map((ce,V)=>u.jsx("optgroup",{label:`Unit ${V+1} · ${Is(ce)}`,children:is(ce).map(le=>u.jsx("option",{value:le,children:fo(Z,le)},le))},ce.id))})]}),u.jsx(P0,{lessonId:c,course:Z,unit:$,unitNumber:B+1,isCompleted:w.includes(c),assignment:S.find(ce=>ce.id==="lesson:"+c),grade:T.find(ce=>ce.id==="lesson:"+c),onToggleCompleted:()=>z==null?void 0:z(c),readOnlyMode:U},c),u.jsxs("nav",{className:"lesson-next-bar","aria-label":"Lesson sequence",children:[q>0&&u.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>y(Z.id,F[q-1]),children:[u.jsx(Gd,{size:16,"aria-hidden":"true"}),u.jsxs("span",{children:["Prev: ",fo(Z,F[q-1])]})]}),q>=0&&q<F.length-1&&u.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>y(Z.id,F[q+1]),children:[u.jsxs("span",{children:["Next: ",fo(Z,F[q+1])]}),u.jsx(ti,{size:16,"aria-hidden":"true"})]})]})]}):u.jsx(Hv,{course:Z,openCourse:y,openProject:k,openChallenges:C,completedLessons:w,assignments:S,grades:T,courseColors:N,onSetCourseColor:Y,onResetCourseColor:H,readOnlyMode:U})]})})}const il=[{id:"p1",period:"1",name:"Period 1",course:"computer-science-1"},{id:"p3",period:"3",name:"Period 3",course:"computer-science-1"},{id:"p5",period:"5",name:"Period 5",course:"mobile-app-dev"},{id:"p6",period:"6",name:"Period 6",course:"game-programming"},{id:"p7",period:"7",name:"Period 7",course:"mobile-app-dev"},{id:"p8",period:"8",name:"Period 8",course:"computer-science-1"}],R0=l=>il.find(c=>c.id===l),xg=l=>{var c;return(c=R0(l))==null?void 0:c.period},I0=[...new Set(il.map(l=>l.period))].sort((l,c)=>Number(l)-Number(c)),O0=[{key:"2026-11-02",label:"Nov 2 – Nov 8, 2026"},{key:"2026-10-26",label:"Oct 26 – Nov 1, 2026"}],ol=l=>{var c,d,f;return((c=l.teacherName)==null?void 0:c.trim())||((d=l.sheetName)==null?void 0:d.trim())||((f=l.studentName)==null?void 0:f.trim())||l.github},bm=l=>(l.teacherName||l.sheetName||l.studentName||"").trim().split(/\s+/),bg=(l,c,d)=>{const f=m=>d==="github"?m.github.toLowerCase():d==="first"?(bm(m)[0]||m.github).toLowerCase():(bm(m).at(-1)||m.github).toLowerCase();return f(l).localeCompare(f(c),void 0,{numeric:!0})||l.github.localeCompare(c.github)},D0=[["last","Last name"],["first","First name"],["github","GitHub username"]];function M0({sectionId:l,onSectionChange:c,setupOpen:d,onToggleSetup:f,sections:m=il,readOnlyMode:y=!1}){return u.jsxs("div",{className:"teacher-toolbar",children:[u.jsxs("label",{children:["Class section",u.jsx("select",{value:l,onChange:k=>c(k.target.value),children:m.map(k=>u.jsxs("option",{value:k.id,children:[k.name," · ",Pm(k.course)]},k.id))})]}),!y&&u.jsxs("button",{type:"button",className:"btn section-setup-toggle","aria-expanded":d,"aria-controls":"teacher-section-setup",onClick:f,children:[d?u.jsx(Xd,{size:16}):u.jsx(jh,{size:16}),d?"Close section setup":"Section setup"]})]})}const z0=[["overview","Class Overview",_h],["curriculum","Curriculum",mo],["journals","Journals",Sh]];function F0({tab:l,onChange:c}){return u.jsx("div",{className:"tabs teacher-tabs",role:"tablist","aria-label":"Teacher dashboard tabs",children:z0.map(([d,f,m])=>u.jsxs("button",{type:"button",role:"tab","aria-selected":l===d,className:l===d?"active":"",onClick:()=>c(d),children:[u.jsx(m,{size:16}),f]},d))})}function wm({section:l}){const c=(l==null?void 0:l.join_code)||(l==null?void 0:l.joinCode);return u.jsxs("div",{className:"section-banner",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Selected section"}),u.jsxs("h2",{children:[l.name," ",u.jsxs("span",{className:"muted",children:["· ",Pm(l.course)]})]})]}),c?u.jsxs(gi,{children:["Join code: ",c]}):u.jsx(gi,{children:"Join code unavailable"})]})}function W0({students:l,week:c,setWeek:d,availableWeeks:f=O0,readOnlyMode:m=!1}){const y=me.useMemo(()=>[...l].sort((k,C)=>(C.weekly[c]||0)-(k.weekly[c]||0)),[l,c]);return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Weekly points"}),u.jsx("p",{children:m?"Server-verified score improvements · Monday–Sunday in Central Time":"Mock verified points · Monday–Sunday in Central Time"})]}),u.jsxs("label",{children:["Week",u.jsx("select",{value:c,onChange:k=>d(k.target.value),children:f.map(k=>u.jsx("option",{value:k.key,children:k.label},k.key))})]})]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Student"}),u.jsx("th",{children:"Weekly points"}),u.jsx("th",{children:m?"Improved assignments":"Sample assignments"})]})}),u.jsx("tbody",{children:y.map(k=>{var C;return u.jsxs("tr",{children:[u.jsxs("th",{children:[ol(k),u.jsxs("small",{children:["@",k.github]})]}),u.jsx("td",{children:u.jsx("strong",{children:k.weekly[c]||0})}),u.jsx("td",{children:m?((C=k.weeklyAssignments)==null?void 0:C[c])||0:k.assignments.filter(w=>w.score!==null).length})]},k.id)})})]})})]})}function wg({label:l,value:c,onChange:d}){return u.jsxs("label",{children:[l,u.jsx("select",{value:c,onChange:f=>d(f.target.value),children:D0.map(([f,m])=>u.jsx("option",{value:f,children:m},f))})]})}function H0(l={}){const c=String(l.type||l.activity_kind||"").trim().toLowerCase(),d=String(l.id||l.activity_id||"").trim().toLowerCase();return c.includes("challenge")||d.startsWith("challenge:")?"challenge":c.includes("lesson")||d.startsWith("lesson:")?"lesson":"other"}function km(l=[]){const c=()=>({completed:0,graded:0,tracked:0,earned:0,possible:0}),d={lessons:c(),challenges:c(),other:c()};for(const f of l||[]){const m=H0(f),y=m==="lesson"?d.lessons:m==="challenge"?d.challenges:d.other;if(y.tracked++,(f.status==="Completed"||f.status==="Practice completed")&&y.completed++,f.score!==null&&f.score!==void 0){y.graded++;const k=Number(f.score),C=Number(f.possible);Number.isFinite(k)&&(y.earned+=k),Number.isFinite(C)&&(y.possible+=C)}}return d}const B0=l=>l.includes("Completed")?"success":l==="Needs revision"?"warning":"";function U0({student:l,week:c,readOnlyMode:d=!1}){const[f,m]=me.useState(null),y=l.assignments,k=km(y),C=y.reduce((z,N)=>{const Y=N.week||"undated";return(z[Y]||(z[Y]=[])).push(N),z},{}),w=Object.keys(C).sort((z,N)=>N.localeCompare(z)),S=z=>{var N;return Number((N=l.weekly)==null?void 0:N[z])||0},T=z=>{if(z==="undated")return"Earlier / undated activity";const N=new Date(z+"T12:00:00Z"),Y=new Date(N);Y.setUTCDate(Y.getUTCDate()+6);const H=U=>U.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return H(N)+" – "+H(Y)+", "+Y.getUTCFullYear()};return u.jsxs("div",{className:"expanded-student",children:[u.jsxs("div",{className:"expanded-header",children:[u.jsxs("div",{children:[u.jsx("h3",{children:"Assignment history"}),u.jsx("p",{className:"muted",children:d?`Verified submission history for ${ol(l)}. Practice checks are not grades.`:`Sample records for ${ol(l)}. No student data is loaded.`})]}),u.jsx(gi,{tone:"success",children:d?Object.values(l.weekly||{}).reduce((z,N)=>z+(Number(N)||0),0)+" total verified pts":(l.weekly[c]||0)+" verified pts this week"})]}),u.jsxs("div",{className:"assignment-kind-summary","aria-label":"Lesson and challenge history totals",children:[u.jsxs("div",{className:"assignment-kind-row",children:[u.jsx("small",{className:"assignment-kind-label",children:"Lessons"}),u.jsxs("div",{className:"mini-stats",children:[u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.completed})," completed"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.graded})," graded"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.tracked})," tracked"]})]})]}),u.jsxs("div",{className:"assignment-kind-row",children:[u.jsx("small",{className:"assignment-kind-label",children:"Challenges"}),u.jsxs("div",{className:"mini-stats",children:[u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.completed})," completed"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.graded})," graded"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.tracked})," tracked"]})]})]})]}),(d?w:["all"]).map(z=>u.jsxs("details",{open:d?void 0:!0,className:d?"panel":"assignment-history-all",style:d?{marginTop:12,padding:12}:{},children:[u.jsxs("summary",{style:d?{cursor:"pointer",fontWeight:600}:{display:"none"},children:[T(z)," · ",(()=>{const N=km(C[z]||[]);return N.lessons.completed+" lessons · "+N.challenges.completed+" challenges"})()," · ",z==="undated"?"No weekly points":S(z)+" verified pts"]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table assignment-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Assignment"}),u.jsx("th",{children:"Status"}),u.jsx("th",{children:"Score"}),u.jsx("th",{children:"Updated"}),u.jsx("th",{children:"Action"})]})}),u.jsx("tbody",{children:(d?C[z]:y).map(N=>{const Y=f===N.id;return u.jsxs(me.Fragment,{children:[u.jsxs("tr",{children:[u.jsxs("th",{children:[N.name,u.jsx("small",{children:N.type})]}),u.jsx("td",{children:u.jsx(gi,{tone:B0(N.status),children:N.status})}),u.jsx("td",{children:N.score===null?"—":`${N.score} / ${N.possible}`}),u.jsx("td",{children:N.submitted}),u.jsx("td",{children:u.jsx("button",{className:"small-link",onClick:()=>m(Y?null:N.id),children:Y?"Hide details":"View details"})})]}),Y&&u.jsx("tr",{className:"receipt-preview",children:u.jsxs("td",{colSpan:"5",children:[u.jsx("strong",{children:d?"Submission details":"Sample assignment detail"}),u.jsx("p",{children:d?"Submitted code and protected receipts are not loaded in this read-only integration.":"This is a mock submitted-copy preview for layout testing, not the student's actual code."})]})})]},N.id)})})]})})]},z))]})}function q0({students:l,week:c,sort:d,setSort:f,expanded:m,setExpanded:y,readOnlyMode:k=!1,historyLoading:C=!1,onExpand:w}){return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Section roster & activity"}),u.jsx("p",{children:"Click a student's name to expand their assignments directly inside the roster."})]}),u.jsx(wg,{label:"Sort students by",value:d,onChange:f})]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table roster-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Student"}),u.jsx("th",{children:"Activity signal"}),u.jsx("th",{children:"Current activity"}),u.jsx("th",{children:"Practice"}),u.jsx("th",{children:"Hand-ins"})]})}),u.jsx("tbody",{children:l.map(S=>{const T=m===S.id;return u.jsxs(me.Fragment,{children:[u.jsxs("tr",{className:T?"selected-row":"",children:[u.jsxs("th",{children:[u.jsxs("button",{className:"student-name-button","aria-expanded":T,onClick:()=>{y(T?null:S.id),T||w==null||w(S.id)},children:[T?u.jsx(Mm,{size:16}):u.jsx(ti,{size:16})," ",ol(S)]}),u.jsxs("small",{children:["@",S.github,!k&&S.sections.length>1?" · Sheet periods 1, 3":""]})]}),u.jsx("td",{children:u.jsx(gi,{tone:S.status==="Active now"?"success":"",children:S.status})}),u.jsx("td",{children:S.current}),u.jsx("td",{children:k?S.practiceCount+" checks":S.assignments.filter(z=>z.status.includes("Completed")).length+" complete"}),u.jsx("td",{children:k?S.handinCount===null?"Expand to view":S.handinCount:S.assignments.filter(z=>z.score!==null).length})]}),T&&u.jsx("tr",{className:"expansion-row",children:u.jsx("td",{colSpan:"5",children:C?u.jsx("p",{role:"status",children:"Loading assignment history…"}):u.jsx(U0,{student:S,week:c,readOnlyMode:k})})})]},S.id)})})]})})]})}function kg(l,c){return l+"::"+c}function $0(l,c=[]){if(!(l!=null&&l.sectionId)||!l.lessonId)return"Choose a section and lesson.";if(l.sectionCourseId&&l.sectionCourseId!=="computer-science-1")return"This section uses a different course. Only Computer Science I is connected.";if(!/^\d{4}-\d{2}-\d{2}$/.test(l.dueDate||""))return"Choose a valid due date.";const[d,f,m]=l.dueDate.split("-").map(Number);if(new Date(Date.UTC(d,f-1,m)).toISOString().slice(0,10)!==l.dueDate)return"Choose a valid due date.";const k=Number(l.points);if(!Number.isFinite(k)||!Number.isInteger(k)||k<0||k>1e3)return"Points must be a whole number between 0 and 1,000.";if(l.scope!=="section"&&l.scope!=="selected")return"Choose who receives the assignment.";if(l.scope==="selected"){const C=new Set(c.map(S=>S.id)),w=[...new Set(l.studentIds||[])];if(!w.length||w.some(S=>!C.has(S)))return"Select at least one student from this section."}return null}function K0(l,c=[]){const d=$0(l,c);if(d)throw new Error(d);return{id:kg(l.sectionId,l.lessonId),sectionId:l.sectionId,courseId:"computer-science-1",lessonId:l.lessonId,scope:l.scope,studentIds:l.scope==="selected"?[...new Set(l.studentIds)].sort():[],dueDate:l.dueDate,points:Number(l.points)}}function G0(l,c){return[...(Array.isArray(l)?l:[]).filter(d=>d.id!==c.id),c]}function eh(l,c,d){return(l||[]).find(f=>f.id===kg(c,d))||null}const ic=kr("computer-science-1");function Y0({section:l,students:c=[],assignments:d=[],setAssignments:f,readOnlyMode:m=!1}){const y=m?"/playground/integration/data/computer-science-1/course.json":"/playground/data/computer-science-1/course.json",[k,C]=me.useState(null),[w,S]=me.useState("loading"),[T,z]=me.useState(ic.lessons[0]),[N,Y]=me.useState("section"),[H,U]=me.useState([]),[Z,O]=me.useState(""),[F,B]=me.useState(""),[$,q]=me.useState("starter"),[ce,V]=me.useState("");me.useEffect(()=>{const P=new AbortController;return fetch(y,{signal:P.signal,cache:"no-store"}).then(M=>{if(!M.ok)throw new Error("Curriculum unavailable");return M.json()}).then(M=>{if(!Array.isArray(M.lessons)||!M.lessons.length)throw new Error("Unexpected curriculum response");C(ll(M)),S("live")}).catch(M=>{M.name!=="AbortError"&&S("snapshot")}),()=>P.abort()},[]);const le=me.useMemo(()=>k?{...ic,...k}:ic,[k]),Pe=le.lessons,we=Pe.includes(T)?T:Pe[0],oe=ho(le,we),Fe=Pe.reduce((P,M)=>{var D;return P+(Number((D=ho(le,M))==null?void 0:D.points)||0)},0),re=ic.lessons.includes(we),be=(l==null?void 0:l.course)==="computer-science-1",L=eh(d,l==null?void 0:l.id,we),ee=c.filter(P=>P.sections.includes(l==null?void 0:l.id));me.useEffect(()=>{var M;const P=eh(d,l==null?void 0:l.id,we);Y((P==null?void 0:P.scope)||"section"),U((P==null?void 0:P.studentIds)||[]),O((P==null?void 0:P.dueDate)||""),B(String((P==null?void 0:P.points)??((M=ho(le,we))==null?void 0:M.points)??0)),V(""),q("starter")},[we,l==null?void 0:l.id]);function X(P){P.preventDefault();try{const M=K0({sectionId:l==null?void 0:l.id,sectionCourseId:l==null?void 0:l.course,lessonId:we,scope:N,studentIds:H,dueDate:Z,points:F},ee);if(m)throw Error("Assignment changes are disabled in this integration test.");f==null||f(D=>G0(D,M)),V("Preview assignment saved in this browser. No students were notified.")}catch(M){V(M.message)}}function A(){if(m){V("Assignment changes are disabled in this integration test.");return}f==null||f(P=>(P||[]).filter(M=>M.id!==(L==null?void 0:L.id))),V("Preview assignment cleared. Live student records were not changed.")}return u.jsxs("section",{className:"panel curriculum-panel","aria-label":"Published curriculum",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsxs("h2",{children:[u.jsx(mo,{size:18})," Computer Science I curriculum"]}),u.jsxs("p",{children:[le.units.length," original units · ",Pe.length," lessons · ",Fe," available lesson points"]})]}),u.jsx("span",{className:"curriculum-source",role:"status",children:w==="live"?"Published course • current":w==="loading"?"Checking published course…":"Bundled preview snapshot"})]}),u.jsx("p",{className:"curriculum-explanation",children:"Lesson titles, published points, starter code, and unit order come from the real CS1 catalog. Assignment controls below are a browser-only preview and do not affect live students."}),u.jsxs("div",{className:"curriculum-grid",children:[u.jsx("div",{className:"curriculum-units","aria-label":"Unit and lesson list",children:le.units.map((P,M)=>u.jsxs("details",{open:is(P).includes(we)||M===0,children:[u.jsxs("summary",{children:["Unit ",vc(P,M+1)," · ",Is(P)]}),u.jsx("div",{children:is(P).map(D=>u.jsxs("button",{type:"button",className:D===we?"curriculum-lesson selected":"curriculum-lesson","aria-current":D===we?"true":void 0,onClick:()=>z(D),children:[fo(le,D),eh(d,l==null?void 0:l.id,D)&&u.jsx("small",{children:" · Assigned in preview"})]},D))})]},P.id))}),u.jsxs("article",{className:"curriculum-lesson-preview",children:[u.jsx("div",{className:"eyebrow",children:"Published lesson"}),u.jsx("h3",{children:oe.title}),u.jsx("p",{children:oe.summary||oe.challenge||"Practice the skills from this unit."}),u.jsxs("div",{className:"curriculum-meta",children:[u.jsxs("span",{children:[oe.points??0," published points"]}),u.jsxs("span",{children:[oe.mode==="function"?"Function":"Script"," · Python"]})]}),u.jsxs("div",{className:"curriculum-code-tabs",role:"tablist","aria-label":"Lesson code",children:[u.jsx("button",{type:"button",role:"tab","aria-selected":$==="starter",className:$==="starter"?"active":"",onClick:()=>q("starter"),children:"Starter code"}),u.jsxs("button",{type:"button",role:"tab","aria-selected":$==="solution",className:$==="solution"?"active":"",onClick:()=>q("solution"),children:[u.jsx(wf,{size:14})," Solution"]})]}),$==="starter"?u.jsx("pre",{className:"curriculum-code",children:u.jsx("code",{children:oe.starter||"# No starter code provided"})}):u.jsxs("div",{className:"curriculum-solution-locked",role:"status",children:[u.jsx(wf,{size:20}),u.jsxs("div",{children:[u.jsx("strong",{children:"Teacher-only solutions"}),u.jsx("p",{children:"Solutions must be loaded from protected storage after teacher sign-in and authorization. Answer keys are not included in the public React preview."})]})]}),re?u.jsxs("a",{className:"btn",href:pc(ic,we),children:["Open lesson in React preview ",u.jsx(zm,{size:14})]}):u.jsx("p",{className:"muted",children:"This newer published lesson is not yet in the React snapshot."}),u.jsxs("div",{className:"curriculum-assignment-editor",children:[u.jsx("h4",{children:"Assign lesson"}),be?u.jsxs(u.Fragment,{children:[u.jsx("p",{className:"curriculum-assignment-warning",children:m?"Read-only integration: assignments cannot be saved or changed.":"Preview only. Assignments are saved in this browser, not sent to students or the live gradebook."}),u.jsx("form",{onSubmit:X,className:"curriculum-assignment-form",children:u.jsxs("fieldset",{disabled:m,style:{border:0,padding:0,margin:0,minWidth:0},children:[u.jsxs("label",{children:["Assign to",u.jsxs("select",{value:N,onChange:P=>Y(P.target.value),children:[u.jsxs("option",{value:"section",children:["Whole class · ",ee.length," students"]}),u.jsx("option",{value:"selected",children:"Selected students"})]})]}),N==="selected"&&u.jsxs("fieldset",{className:"curriculum-recipient-picker",children:[u.jsx("legend",{children:"Choose students"}),ee.length?ee.map(P=>u.jsxs("label",{children:[u.jsx("input",{type:"checkbox",checked:H.includes(P.id),onChange:M=>U(D=>M.target.checked?[...D,P.id]:D.filter(Q=>Q!==P.id))}),u.jsx("span",{children:ol(P)})]},P.id)):u.jsx("p",{children:"No students are enrolled in this section."})]}),u.jsxs("div",{className:"curriculum-assignment-fields",children:[u.jsxs("label",{children:["Due date",u.jsx("input",{type:"date",required:!0,value:Z,onChange:P=>O(P.target.value)})]}),u.jsxs("label",{children:["Points",u.jsx("input",{type:"number",required:!0,min:"0",max:"1000",step:"1",value:F,onChange:P=>B(P.target.value)})]})]}),u.jsxs("div",{className:"curriculum-assignment-actions",children:[u.jsx("button",{type:"submit",className:"btn primary",children:L?"Update preview assignment":"Save preview assignment"}),L&&u.jsx("button",{type:"button",className:"btn",onClick:A,children:"Remove assignment"})]})]})}),L&&u.jsxs("p",{className:"curriculum-current-assignment",children:["Saved for ",L.scope==="section"?"whole class":L.studentIds.length+" selected students"," · ","Due ",L.dueDate," · ",L.points," points"]}),ce&&u.jsx("p",{className:"curriculum-assignment-feedback",role:"status",children:ce})]}):u.jsxs("p",{className:"curriculum-assignment-warning",children:[(l==null?void 0:l.name)||"This section"," uses a different course. Choose a Computer Science I section to assign CS1 lessons."]})]})]})]})]})}function V0(l){const c=(l==null?void 0:l.lessonRecords)||{},d=new Map;for(const[m,y]of Object.entries(c)){const k=y.stableId||y.id||m;for(const C of[m,y.id,k,...y.legacyIds||[]].filter(Boolean)){if(d.has(C)&&d.get(C)!==m)throw Error("Ambiguous lesson alias: "+C);d.set(C,m)}}function f(m){const y=String(m||"").trim(),k=y.replace(/^(lesson|challenge|project):/,""),C=d.get(y)||d.get(k);return C?{key:C,record:c[C],stableId:c[C].stableId||C}:null}return{resolve:f,canonicalId:m=>{var y;return((y=f(m))==null?void 0:y.stableId)||m},title:m=>{var y;return((y=f(m))==null?void 0:y.record.title)||null}}}const th=()=>({teacher:new Map,sheet:new Map,directory:[],loading:!0,error:""}),Sg=l=>String(l||"").trim().replace(/^@/,"").toLowerCase();function J0(l=[],c=[],d=[]){const f=new Map((Array.isArray(l)?l:[]).filter(w=>{var S;return w.user_id&&((S=w.display_name)==null?void 0:S.trim())}).map(w=>[w.user_id,w.display_name.trim()])),m=new Map((Array.isArray(c)?c:[]).filter(w=>w.user_id).map(w=>[w.user_id,w])),y=Array.isArray(d)?d:[],k=new Map(y.filter(w=>w.user_id).map(w=>[w.user_id,w])),C=new Map(y.filter(w=>w.github_account).map(w=>[Sg(w.github_account),w]));return{teacher:f,sheet:m,directory:y,byId:k,byGithub:C,loading:!1,error:""}}function _g(l,c){var C,w,S,T;const d=c.user_id||c.id,f=((C=l.byId)==null?void 0:C.get(d))||((w=l.byGithub)==null?void 0:w.get(Sg(c.github_account||c.github)))||{},m=f.user_id||d,y=c.github_account||f.github_account||c.github||"",k=(S=l.sheet)==null?void 0:S.get(m);return{teacherName:((T=l.teacher)==null?void 0:T.get(m))||"",sheetName:(k==null?void 0:k.name)||"",studentName:f.student_name||c.student_name||c.display_name||"",github:y}}function Cg(l,c=0){const[d,f]=me.useState(th);return me.useEffect(()=>{if((l==null?void 0:l.status)!=="ready"){f(th());return}let m=!0;return Promise.all([l.rpc("playground_teacher_names"),l.rpc("playground_teacher_sheet_roster"),l.rpc("playground_teacher_directory")]).then(([y,k,C])=>{m&&f(J0(y,k,C))}).catch(()=>{m&&f({...th(),loading:!1,error:"Names and account directory could not be loaded."})}),()=>{m=!1}},[l,c]),d}const X0="/playground/integration/teacher-bridge.js";function nh(l,c=kr("computer-science-1")){var T;const d=String(l||"").trim(),f=d.replace(/^(lesson|challenge|project):/,""),m=V0(c).title(f);if(m)return m;const y=(c==null?void 0:c.lessonRecords)||{},k=(c==null?void 0:c.challengeRecords)||{},C=[d,f,f.split("/").at(-1)];if(d.startsWith("challenge:")||k[f]){for(const z of C){const N=k[z];if(N!=null&&N.title)return N.title}for(const z of Object.values(k))if((z==null?void 0:z.stableId)===f||((z==null?void 0:z.legacyIds)||[]).includes(f))return z.title||f}for(const z of C){const N=y[z];if(N!=null&&N.title)return N.title}const w=f.split("/").at(-1),S=Object.entries(y).filter(([z])=>z.split("/").at(-1)===w);return S.length===1&&((T=S[0][1])!=null&&T.title)?S[0][1].title:w.replace(/^\\d+-/,"").replace(/[-_]/g," ").replace(/\b[a-z]/g,z=>z.toUpperCase())||"Untitled activity"}function Q0(l){if(!l||Number.isNaN(Date.parse(l)))return null;const c=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(l)).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(c.year+"-"+c.month+"-"+c.day+"T12:00:00Z");return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function Z0(l){const c=new Date(l+"T12:00:00Z");if(Number.isNaN(c.getTime()))return l;const d=new Date(c);d.setUTCDate(d.getUTCDate()+6);const f=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return f.format(c)+" – "+f.format(d)+", "+d.getUTCFullYear()}function ew(){const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date).filter(d=>d.type!=="literal").map(d=>[d.type,d.value])),c=new Date(l.year+"-"+l.month+"-"+l.day+"T12:00:00Z");return c.setUTCDate(c.getUTCDate()-(c.getUTCDay()+6)%7),c.toISOString().slice(0,10)}function tw(){var X;const[l,c]=me.useState(null),[d,f]=me.useState("loading"),[m,y]=me.useState(""),[k,C]=me.useState("overview"),[w,S]=me.useState(null),[T,z]=me.useState(null),[N,Y]=me.useState(null),[H,U]=me.useState(ew),[Z,O]=me.useState("last"),[F,B]=me.useState(null),[$,q]=me.useState(null),[ce,V]=me.useState("");me.useEffect(()=>{let A=!0;return fetch("/playground/integration/data/computer-science-1/course.json",{cache:"no-store"}).then(P=>{if(!P.ok)throw Error("catalog");return P.json()}).then(P=>{A&&Y(ll(P))}).catch(()=>{A&&Y(null)}),()=>{A=!1}},[]),me.useEffect(()=>{let A=!0;return import(X0).then(P=>P.teacherReadOnlyClient()).then(P=>{var M;A&&(c(P),f(P.status),P.status==="ready"&&y(((M=P.classes[0])==null?void 0:M.id)||""))}).catch(()=>{A&&f("unavailable")}),()=>{A=!1}},[]),me.useEffect(()=>{if(!m||(l==null?void 0:l.status)!=="ready")return;let A=!0;return S(null),z(null),B(null),q(null),V(""),Promise.all([l.rpc("playground_teacher_snapshot",{p_class:m}),l.rpc("playground_teacher_weekly_points",{p_class:m})]).then(([P,M])=>{A&&(S(P),z(M))}).catch(()=>{A&&V("Could not load this section. No records were changed.")}),()=>{A=!1}},[m,l]),me.useEffect(()=>{if(!F||!m||!l)return;let A=!0;return q(null),l.rpc("playground_teacher_student_history",{p_class:m,p_student:F}).then(P=>{A&&q(P)}).catch(()=>{A&&q({error:"Student history unavailable"})}),()=>{A=!1}},[F,m,l]);const le=Cg(l),Pe=(X=l==null?void 0:l.classes)==null?void 0:X.find(A=>A.id===m),we=((w==null?void 0:w.roster)||[]).filter(A=>A.status==="approved"),oe=((w==null?void 0:w.roster)||[]).filter(A=>A.status==="pending"),Fe=[...new Set([H,...((T==null?void 0:T.weeks)||[]).map(A=>A.week_start)])].sort().reverse(),re=new Map(((T==null?void 0:T.weeks)||[]).filter(A=>A.week_start===H).map(A=>[A.user_id,A])),be=new Map(((w==null?void 0:w.checks)||[]).map(A=>[A.user_id,A])),L=we.map(A=>{var P;return{id:A.user_id,..._g(le,A),sections:[m],status:"Not connected",current:"—",weekly:Object.fromEntries(((T==null?void 0:T.weeks)||[]).filter(M=>M.user_id===A.user_id).map(M=>[M.week_start,Number(M.points)||0])),weeklyAssignments:Object.fromEntries(((T==null?void 0:T.weeks)||[]).filter(M=>M.user_id===A.user_id).map(M=>[M.week_start,Number(M.assignments)||0])),assignments:F===A.user_id&&$&&!$.error?nw($,N):[],practiceCount:Number((P=be.get(A.user_id))==null?void 0:P.checks)||0,handinCount:F===A.user_id&&$&&!$.error?($.submissions||[]).length:null}}).sort((A,P)=>bg(A,P,Z)),ee=Pe?{id:Pe.id,name:Pe.name,course:Pe.course_id,join_code:Pe.join_code}:null;return u.jsxs("div",{className:"main-content teacher-screen",children:[u.jsx(Th,{eyebrow:"Your classroom · Connected integration",actions:u.jsx(gi,{children:"Authorized teacher · Read only"}),children:"Teacher Dashboard"}),u.jsx("p",{className:"page-subtitle",children:"The original React dashboard layout, connected to your existing authorized class data. No student records can be changed here."}),d==="loading"?u.jsx("p",{role:"status",children:"Checking your teacher session…"}):d==="signed-out"?u.jsxs("p",{children:["Sign in through the ",u.jsx("a",{href:"/playground/",children:"current Playground"}),", then return here."]}):d==="forbidden"?u.jsx("p",{role:"alert",children:"This account does not have teacher access."}):d!=="ready"?u.jsx("p",{role:"alert",children:"Teacher data is unavailable."}):u.jsxs(u.Fragment,{children:[u.jsx(M0,{sectionId:m,sections:l.classes.map(A=>({id:A.id,name:A.name,course:A.course_id,join_code:A.join_code})),onSectionChange:A=>{y(A),B(null)},readOnlyMode:!0}),u.jsx(F0,{tab:k,onChange:A=>{C(A),B(null)}}),ce||le.error?u.jsx("p",{role:"alert",children:ce||le.error}):!w||!T||le.loading?u.jsx("p",{role:"status",children:"Loading section information and verified names…"}):u.jsxs(u.Fragment,{children:[k==="overview"&&u.jsxs(u.Fragment,{children:[u.jsx(wm,{section:ee}),u.jsxs("div",{className:"stat-grid",children:[u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:we.length}),u.jsx("span",{children:"Enrolled students"})]}),u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:oe.length}),u.jsx("span",{children:"Pending enrollment requests"})]}),u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:we.reduce((A,P)=>{var M;return A+(Number((M=re.get(P.user_id))==null?void 0:M.points)||0)},0)}),u.jsx("span",{children:"Verified weekly points"})]})]}),u.jsx(W0,{students:L,week:H,setWeek:U,readOnlyMode:!0,availableWeeks:Fe.map(A=>({key:A,label:Z0(A)}))}),u.jsx(q0,{students:L,week:H,sort:Z,setSort:O,expanded:F,setExpanded:B,readOnlyMode:!0,historyLoading:!!(F&&!$)})]}),k==="curriculum"&&u.jsxs(u.Fragment,{children:[u.jsx(wm,{section:ee}),(ee==null?void 0:ee.course)==="computer-science-1"?u.jsx(Y0,{section:ee,students:L,assignments:[],readOnlyMode:!0}):u.jsxs("section",{className:"panel",children:[u.jsxs("h2",{children:[u.jsx(mo,{size:18})," Curriculum"]}),u.jsx("p",{children:"Course-specific assignments will be connected after authorization and content verification."})]})]}),k==="journals"&&u.jsxs("section",{className:"panel",children:[u.jsx("div",{className:"section-heading",children:u.jsxs("h2",{children:[u.jsx(Sh,{size:18})," Weekly Journal Submissions"]})}),u.jsx("p",{children:"Journal access will be connected to authorized section records. No fictional student submissions are shown."})]})]})]})]})}function nw(l,c){const d=new Map;for(const f of l.practice||[]){const m=f.activity_id;if(!m)continue;const y=d.get(m)||{id:m,name:nh(m,c||kr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Started",score:null,possible:null,submitted:"—"};f.status==="completed"?y.status="Practice completed":f.status==="needs_revision"&&y.status==="Started"&&(y.status="Needs revision"),y.submitted=f.updated_at||y.submitted,d.set(m,y)}for(const f of l.submissions||[]){const m=f.activity_id;if(!m)continue;const y=d.get(m)||{id:m,name:nh(m,c||kr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Submitted",score:null,possible:null,submitted:"—"};f.grade_status==="graded"&&Number.isFinite(Number(f.points))&&Number.isFinite(Number(f.possible))?((y.score===null||Number(f.points)>y.score)&&(y.score=Number(f.points),y.possible=Number(f.possible)),y.status="Completed"):y.score===null&&(y.status="Submitted"),(!y.submitted||y.submitted==="—"||Date.parse(f.submitted_at)>Date.parse(y.submitted))&&(y.submitted=f.submitted_at),d.set(m,y)}for(const f of l.checks||[]){const m=f.activity_id;m&&(d.has(m)||d.set(m,{id:m,name:nh(m,c||kr("computer-science-1")),type:"Practice",status:"Started",score:null,possible:null,submitted:f.last_check||"—"}))}return[...d.values()].sort((f,m)=>Date.parse(m.submitted||0)-Date.parse(f.submitted||0)).map(f=>({...f,week:Q0(f.submitted),submitted:f.submitted==="—"?"—":new Date(f.submitted).toLocaleDateString("en-US")}))}const jg=l=>{const c=String(l||"").trim(),d=c.match(/^https?:\/\/(?:www\.)?github\.com\/([^/?#\s]+)\/?$/i);return(d?d[1]:c).replace(/^@/,"").trim().toLowerCase()},qh=l=>{const c=String(l??"").trim();return/^\d{1,2}$/.test(c)?String(Number(c)):null};function rw(l){const c=String(l??"").match(/\bperiod\s*#?\s*(\d{1,2})\b/i);return c?qh(c[1]):null}function Tg(l=[]){return(Array.isArray(l)?l:[]).filter(c=>c.status==="approved"||c.status==="pending")}function iw(l=[],c=[]){const d=[...(Array.isArray(l)?l:[]).map(qh),...Tg(c).map(f=>rw(f.name))];return[...new Set(d.filter(Boolean))].sort((f,m)=>Number(f)-Number(m))}function sw(l=[]){return[...new Set((l||[]).flatMap(c=>Array.isArray(c.periods)?c.periods.map(qh):[]).filter(Boolean))].sort((c,d)=>Number(c)-Number(d))}function aw(l=[]){const c=new Map,d=new Set;for(const f of Array.isArray(l)?l:[]){const m=jg(f==null?void 0:f.github);m&&(c.has(m)?(d.add(m),c.delete(m)):d.has(m)||c.set(m,f))}return{byGithub:c,duplicates:d}}function ow({children:l}){return u.jsx("div",{className:"empty",children:l})}function lw({student:l,isEditing:c,onToggleEdit:d,onDone:f,onPatch:m,readOnlyMode:y=!1}){const k=ol(l);return u.jsxs("article",{className:"account-card",children:[u.jsxs("div",{className:"account-row",children:[u.jsx("span",{className:"avatar",children:k.slice(0,1).toUpperCase()}),u.jsxs("div",{className:"account-identity",children:[u.jsx("h3",{children:k}),u.jsxs("small",{children:["@",l.github]})]}),!y&&u.jsx("button",{className:"icon-button","aria-label":`Edit ${k}`,onClick:d,children:c?u.jsx(Xd,{size:17}):u.jsx(jh,{size:17})})]}),u.jsxs("div",{className:"account-footer",children:[u.jsx(gi,{tone:l.teacherName||l.sheetName?"success":"",children:l.teacherName?"Teacher name":l.sheetName?"Sheet matched":l.studentName?"Signup name":"GitHub fallback"}),(y?l.periods||[]:l.sections.map(C=>xg(C)).filter(Boolean)).map(C=>u.jsxs(gi,{children:["Period ",C]},C)),y&&l.kind==="client"&&u.jsx(gi,{children:"Private client"})]}),c&&u.jsxs("div",{className:"account-edit",children:[u.jsxs("label",{children:["Google Sheet name",u.jsx("input",{value:l.sheetName||"",onChange:C=>m({sheetName:C.target.value||null})})]}),u.jsxs("label",{children:["Student-provided backup",u.jsx("input",{value:l.studentName||"",onChange:C=>m({studentName:C.target.value})})]}),u.jsx("button",{className:"btn",onClick:f,children:"Done"})]})]})}function uw({students:l,sort:c,setSort:d,patchStudent:f,readOnlyMode:m=!1,onRefresh:y,sheetDuplicateCount:k=0}){const[C,w]=In("designlab:period-filter","all"),[S,T]=In("designlab:account-filter","all"),[z,N]=me.useState(""),[Y,H]=me.useState(null),U=me.useMemo(()=>m?sw(l):I0,[l,m]),Z=me.useMemo(()=>{const O=z.trim().toLowerCase();return l.filter(F=>{const B=F.memberships||[],$=B.length>0;return S==="enrolled"&&(F.kind!=="student"||!$)||S==="unassigned"&&(F.kind!=="student"||$)||S==="client"&&F.kind!=="client"||S==="without-sheet"&&F.sheetMatched||C!=="all"&&(m?!(F.periods||[]).includes(C):!F.sections.some(q=>xg(q)===C))?!1:O?[ol(F),F.github,F.studentName,F.sheetName,...F.periods||[],...B.map(q=>q.name),...B.map(q=>q.course_id)].some(q=>String(q||"").toLowerCase().includes(O)):!0}).sort((F,B)=>bg(F,B,c))},[l,C,S,c,z,m]);return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Accounts"}),u.jsx("p",{children:"Teacher name, then connected Sheet, signup name, and GitHub fallback."})]}),u.jsxs(gi,{children:[Z.length," accounts"]})]}),u.jsxs("div",{className:"filters",children:[u.jsxs("label",{children:[u.jsx(Fm,{size:16})," ",u.jsx("input",{"aria-label":"Search accounts",value:z,placeholder:"Search name or GitHub username",onChange:O=>N(O.target.value)})]}),u.jsxs("label",{children:["Show",u.jsxs("select",{value:S,onChange:O=>T(O.target.value),children:[u.jsx("option",{value:"all",children:"All accounts"}),u.jsx("option",{value:"enrolled",children:"Enrolled students"}),u.jsx("option",{value:"unassigned",children:"Unassigned students"}),u.jsx("option",{value:"client",children:"Private clients"}),u.jsx("option",{value:"without-sheet",children:"No Sheet match"})]})]}),u.jsxs("label",{children:["Class period",u.jsxs("select",{value:U.includes(C)?C:"all",onChange:O=>w(O.target.value),children:[u.jsx("option",{value:"all",children:"All periods"}),U.map(O=>u.jsx("option",{children:O},O))]})]}),u.jsx(wg,{label:"Sort",value:c,onChange:d}),m&&u.jsx("button",{type:"button",className:"btn secondary",onClick:y,children:"Refresh accounts"})]}),u.jsx("p",{className:"info-text",children:m?"Authorized account directory · read-only. Sheet names and periods can be refreshed here; account and section edits remain disabled."+(k?" "+k+" duplicate Sheet GitHub "+(k===1?"username was":"usernames were")+" skipped.":""):"Sample account edits are saved only in browser storage."}),u.jsx("div",{className:"account-grid",children:Z.map(O=>u.jsx(lw,{student:O,isEditing:Y===O.id,onToggleEdit:()=>H(Y===O.id?null:O.id),onDone:()=>H(null),onPatch:F=>f==null?void 0:f(O.id,F),readOnlyMode:m},O.id))}),!Z.length&&u.jsx(ow,{children:"No accounts match those filters."})]})}const cw="https://www.googleapis.com/auth/spreadsheets.readonly",rh="playground:google-sheets-client-id",sc="playground:teacher-google-sheet-url";function $h(l){let c;try{c=new URL(String(l||"").trim())}catch{throw Error("Paste a full Google Sheets link.")}if(c.protocol!=="https:"||c.hostname!=="docs.google.com")throw Error("Use a Google Sheets URL from docs.google.com.");const d=c.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);if(!d)throw Error("This URL does not contain a spreadsheet ID.");const f=new URLSearchParams(c.hash.replace(/^#/,"")),m=c.searchParams.get("gid")||f.get("gid");if(m!==null&&!/^\d+$/.test(m))throw Error("Invalid sheet tab (gid).");return{id:d[1],gid:m===null?null:Number(m)}}const Sm=l=>String(l||"").replace(/\s+/g," ").trim().toLowerCase();function Ng(l){const d=["class period","first name","last name","github username"].map(m=>l.findIndex(y=>Sm(y)===m));if(d.some(m=>m<0))throw Error("The Sheet must have Class Period, First Name, Last Name and GitHub Username headers.");const f=l.findIndex(m=>/^class period 2(?:\b|\s|\()/i.test(Sm(m)));return[...d,...f>=0?[f]:[]]}const dw=l=>String(l||"").trim().replace(/^@/,"").replace(/^https?:\/\/(?:www\.)?github\.com\//i,"").replace(/\/$/,"").toLowerCase();function pw(l,c){Ng(l);const[d,f,m,y,k]=c,C=Math.max(...c.map(S=>(S==null?void 0:S.length)||0),0),w=[];for(let S=0;S<C;S++){const T=dw(y==null?void 0:y[S]);if(!T)continue;const z=String((f==null?void 0:f[S])||"").trim(),N=String((m==null?void 0:m[S])||"").trim(),Y=String((d==null?void 0:d[S])||"").trim(),H=String((k==null?void 0:k[S])||"").trim();w.push({github:T,period:Y,periods:[...new Set([Y,H].filter(Boolean))],firstName:z,lastName:N,name:[z,N].filter(Boolean).join(" "),row:S+2})}return w}function _m(l){let c=l+1,d="";for(;c;)c--,d=String.fromCharCode(65+c%26)+d,c=Math.floor(c/26);return d}async function ih(l,c){const d=await fetch(l,{headers:{Authorization:"Bearer "+c},cache:"no-store"});if(!d.ok)throw d.status===401?Error("Google session expired. Connect Google again."):d.status===403?Error("Google denied access. Check Sheet access and the Sheets API."):d.status===404?Error("Google could not find this spreadsheet or tab."):Error("Google Sheets request failed ("+d.status+").");return d.json()}async function hw(l,c){var U;const d=$h(l),f="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(d.id),m=await ih(f+"?fields=sheets(properties(sheetId,title))",c),y=m.sheets||[],k=d.gid===null?y[0]:y.find(Z=>Z.properties.sheetId===d.gid);if(!k)throw Error("The selected sheet tab was not found.");const C=k.properties.title,w="'"+C.replace(/'/g,"''")+"'",S=await ih(f+"/values/"+encodeURIComponent(w+"!1:1"),c),T=((U=S.values)==null?void 0:U[0])||[],z=Ng(T),N=new URLSearchParams({majorDimension:"COLUMNS"});for(const Z of z)N.append("ranges",w+"!"+_m(Z)+"2:"+_m(Z));const Y=await ih(f+"/values:batchGet?"+N.toString(),c),H=(Y.valueRanges||[]).map(Z=>{var O;return((O=Z.values)==null?void 0:O[0])||[]});return{rows:pw(T,H),title:C}}let ac;function fw(){var l,c;return(c=(l=globalThis.google)==null?void 0:l.accounts)!=null&&c.oauth2?Promise.resolve():ac||(ac=new Promise((d,f)=>{const m=document.createElement("script");m.src="https://accounts.google.com/gsi/client",m.async=!0,m.onload=()=>{var y,k;return(k=(y=globalThis.google)==null?void 0:y.accounts)!=null&&k.oauth2?d():f(Error("Google sign-in did not load."))},m.onerror=()=>f(Error("Google sign-in is blocked or unavailable on this network.")),document.head.append(m)}).catch(d=>{throw ac=null,d}),ac)}async function mw(l,c){if($h(l),!/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(String(c||"").trim()))throw Error("Enter a valid Google Cloud Web OAuth client ID.");return await fw(),new Promise((d,f)=>{globalThis.google.accounts.oauth2.initTokenClient({client_id:c.trim(),scope:cw,callback:async y=>{if(y.error||!y.access_token){f(Error("Google authorization was not completed."));return}try{d(await hw(l,y.access_token))}catch(k){f(k)}},error_callback:()=>f(Error("Google authorization popup was closed or blocked."))}).requestAccessToken({prompt:""})})}const jd=l=>{try{return localStorage.getItem(l)||""}catch{return""}},Td=(l,c)=>{try{return c?localStorage.setItem(l,c):localStorage.removeItem(l),!0}catch{return!1}};function gw({onRows:l=()=>{}}){const[c,d]=me.useState(()=>jd(sc)),[f,m]=me.useState(()=>jd(rh)),[y,k]=me.useState(c?"Saved Sheet link restored from this browser. Reconnect Google to refresh names and periods.":""),[C,w]=me.useState(!1);async function S(){try{$h(c)}catch(z){k(z.message);return}Td(sc,c.trim()),Td(rh,f.trim()),w(!0),k("Opening Google authorization…");try{const z=await mw(c,f);l(z.rows||[]),k("Sheet loaded: "+z.title+" · "+(z.rows||[]).length+" rows with GitHub usernames. Read-only integration: nothing was synchronized to the database.")}catch(z){k(z.message||"Could not load the Google Sheet.")}finally{w(!1)}}function T(){Td(sc,""),d(""),l([]),k("Saved Sheet link cleared from this browser. Google permissions remain managed in your Google account.")}return u.jsxs("details",{className:"panel admin-sheet-panel",children:[u.jsx("summary",{children:"Google Sheet roster (optional)"}),u.jsx("p",{children:"Use the same private roster connection as the live dashboard. This integration reads names, GitHub usernames, and up to two class periods in your browser only; it does not synchronize or change account records."}),u.jsxs("label",{children:["Google Sheet link",u.jsx("input",{type:"url",value:c,onChange:z=>d(z.target.value),placeholder:"https://docs.google.com/spreadsheets/d/...",autoComplete:"off"})]}),u.jsxs("div",{className:"admin-sheet-actions",children:[u.jsx("button",{type:"button",className:"btn",disabled:C,onClick:S,children:C?"Connecting…":c===jd(sc)&&c?"Reconnect Google & load saved sheet":"Connect Google & load sheet"}),jd(sc)&&u.jsx("button",{type:"button",className:"btn secondary",disabled:C,onClick:T,children:"Forget saved link"})]}),u.jsxs("details",{children:[u.jsx("summary",{children:"One-time Google authorization setup"}),u.jsx("p",{children:"Use the same Google Cloud Web OAuth client configured for the live Playground. The client ID is public configuration, not a secret."}),u.jsxs("label",{children:["Google OAuth client ID",u.jsx("input",{type:"text",value:f,onChange:z=>m(z.target.value),placeholder:"12345-abc.apps.googleusercontent.com",autoComplete:"off"})]}),u.jsx("button",{type:"button",className:"btn secondary",onClick:()=>{Td(rh,f.trim()),k("Google OAuth client ID saved on this browser.")},children:"Save browser configuration"})]}),y&&u.jsx("p",{className:"info-text",role:"status",children:y})]})}const yw="/playground/integration/teacher-bridge.js";function vw(){const[l,c]=me.useState(null),[d,f]=me.useState("loading"),[m,y]=me.useState("last"),[k,C]=me.useState([]),[w,S]=me.useState(0);me.useEffect(()=>{let Y=!0;return import(yw).then(H=>H.teacherReadOnlyClient()).then(H=>{Y&&(c(H),f(H.status))}).catch(()=>{Y&&f("unavailable")}),()=>{Y=!1}},[]);const T=Cg(l,w),z=aw(k),N=T.directory.map(Y=>{var B;const H=Tg(Y.memberships||[]),U=(B=T.sheet)==null?void 0:B.get(Y.user_id),O=z.byGithub.get(jg(Y.github_account))||U,F=_g(T,Y);return{id:Y.user_id,...F,sheetName:(O==null?void 0:O.name)||F.sheetName||"",sections:H.map($=>$.class_id),memberships:H,periods:iw((O==null?void 0:O.periods)||[],H),sheetMatched:!!O,kind:Y.kind||"student"}});return u.jsxs("div",{className:"main-content teacher-screen admin-screen",children:[u.jsx(Th,{eyebrow:"Global management · Connected integration",actions:u.jsx(gi,{children:"Teacher/Admin · Read only"}),children:"Admin Dashboard"}),u.jsx("p",{className:"page-subtitle",children:"Connected account management for the current sole teacher/admin account. This integration remains read only; no account records can be changed here."}),d==="loading"?u.jsx("p",{role:"status",children:"Checking access…"}):d!=="ready"?u.jsx("p",{role:"alert",children:d==="signed-out"?"Sign in through the current Playground first.":"Account directory is unavailable or access was denied."}):T.loading?u.jsx("p",{role:"status",children:"Loading account directory…"}):T.error?u.jsx("p",{role:"alert",children:T.error}):u.jsxs(u.Fragment,{children:[u.jsx(gw,{onRows:C}),u.jsx(uw,{students:N,sort:m,setSort:y,readOnlyMode:!0,onRefresh:()=>S(Y=>Y+1),sheetDuplicateCount:z.duplicates.size})]})]})}const xw={essay:"Think about a time you solved a difficult problem. Explain what you tried first, how you changed your approach, and what you learned. Use specific evidence.","logic-puzzle":"A robot follows this pattern: 2, 6, 12, 20, 30, __. Find the next number. Explain the pattern and show why your answer fits."},Cm={response:"",type:"essay",aiUse:"",aiDetails:""};function bw({submissions:l,setSubmissions:c}){var we;const[d,f]=In("designlab:journal-section",il[0].id),m=il.find(oe=>oe.id===d)||il[0],y=oh.filter(oe=>oe.sections.includes(m.id)),[k,C]=In("designlab:journal-student",oh[0].id),w=y.find(oe=>oe.id===k)||y[0],S=me.useMemo(()=>ly(),[]),[T,z]=In("designlab:journal-week",S[0]),N=S.includes(T)?T:S[0],[Y,H]=In("designlab:journal-drafts",{}),[U,Z]=me.useState(""),[O,F]=me.useState(!1),B=uy(m.id,w.id,N),$=Y[B]||Cm,q=l.filter(oe=>oe.studentId===w.id&&oe.sectionId===m.id&&oe.week===N),ce=q.at(-1),V=$.response.trim()?$.response.trim().split(/\s+/).length:0;function le(oe,Fe){H(re=>({...re,[B]:{...re[B]||Cm,[oe]:Fe}})),Z("Draft saved in this browser.")}function Pe(oe){oe.preventDefault();const Fe=cy($);if(Fe){Z(Fe);return}const re={id:`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,sectionId:m.id,studentId:w.id,studentName:`${w.first} ${w.last}`,courseId:m.course,week:N,response:$.response.trim(),type:$.type,aiUse:$.aiUse,aiDetails:$.aiDetails.trim(),submittedAt:new Date().toISOString()};c(be=>[...be,re]),Z("Demo submission saved locally. Check the Teacher Dashboard → Journals tab to review it.")}return u.jsxs("div",{className:"main-content journal-screen",children:[u.jsx("div",{className:"eyebrow",children:"Your classes · Written work"}),u.jsxs("header",{className:"journal-heading",children:[u.jsxs("div",{children:[u.jsx("h1",{children:"Weekly Journals"}),u.jsx("p",{children:"Essay responses, reflections, and logic puzzles—all in one place."})]}),u.jsxs("span",{className:"chip",children:[u.jsx(Wm,{size:14})," Local demo only"]})]}),u.jsxs("section",{className:"journal-card journal-selection","aria-label":"Select a journal",children:[u.jsxs("label",{children:["Class section",u.jsx("select",{value:m.id,onChange:oe=>{f(oe.target.value),Z("")},children:il.map(oe=>{var Fe;return u.jsxs("option",{value:oe.id,children:[oe.name," · ",(Fe=kr(oe.course))==null?void 0:Fe.label]},oe.id)})})]}),u.jsxs("label",{children:["Preview as student",u.jsx("select",{value:w.id,onChange:oe=>{C(oe.target.value),Z("")},children:y.map(oe=>u.jsxs("option",{value:oe.id,children:[oe.first," ",oe.last," (sample)"]},oe.id))})]}),u.jsxs("label",{children:["Journal week",u.jsx("select",{value:N,onChange:oe=>{z(oe.target.value),Z("")},children:S.map(oe=>u.jsxs("option",{value:oe,children:["Week of ",uc(oe)]},oe))})]})]}),u.jsxs("section",{className:"journal-card journal-editor-card",children:[u.jsxs("div",{className:"journal-section-heading",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"eyebrow",children:[(we=kr(m.course))==null?void 0:we.label," · ",m.name]}),u.jsxs("h2",{children:["Journal · Week of ",uc(N)]})]}),u.jsx("span",{className:`journal-status-pill ${ce?"submitted":""}`,children:ce?"Submitted":"Not submitted"})]}),u.jsx("p",{className:"journal-instructions",children:"This is a fictional prompt for design testing. In production, your teacher would publish the weekly assignment."}),u.jsxs("form",{onSubmit:Pe,children:[u.jsxs("label",{children:["Response type",u.jsxs("select",{value:$.type,onChange:oe=>le("type",oe.target.value),children:[u.jsx("option",{value:"essay",children:"Essay or written reflection"}),u.jsx("option",{value:"logic-puzzle",children:"Logic puzzle or reasoning task"})]})]}),u.jsxs("div",{className:"journal-prompt",children:[u.jsx("strong",{children:"Sample prompt"}),u.jsx("p",{children:xw[$.type]})]}),u.jsx("label",{htmlFor:"journal-answer",children:"Your response"}),u.jsx("textarea",{id:"journal-answer",rows:"13",maxLength:"100000",spellCheck:!0,placeholder:"Write your explanation here. Show steps and reasoning for logic puzzles.",value:$.response,onChange:oe=>le("response",oe.target.value)}),u.jsxs("div",{className:"journal-writing-meta",children:[u.jsxs("span",{children:[V," words"]}),u.jsxs("span",{children:[u.jsx(zd,{size:13})," Autosaved in this browser"]})]}),u.jsxs("div",{className:"journal-integrity",children:[u.jsxs("label",{children:["AI-use declaration",u.jsxs("select",{value:$.aiUse,onChange:oe=>le("aiUse",oe.target.value),children:[u.jsx("option",{value:"",children:"Choose one"}),u.jsx("option",{value:"none",children:"I did not use AI-generated content"}),u.jsx("option",{value:"disclosed",children:"I used AI and will explain how"})]})]}),u.jsx("p",{className:"hint",children:"This is a declaration for review, not an automatic grade. Follow your teacher's classroom AI policy."}),$.aiUse==="disclosed"&&u.jsxs("label",{children:["Describe the AI assistance",u.jsx("textarea",{rows:"3",value:$.aiDetails,onChange:oe=>le("aiDetails",oe.target.value),placeholder:"Identify which parts involved AI assistance."})]})]}),u.jsxs("div",{className:"journal-actions",children:[u.jsxs("button",{type:"button",className:"btn",onClick:()=>{Z("Draft saved in this browser.")},children:[u.jsx(zd,{size:15})," Save draft"]}),u.jsxs("button",{type:"submit",className:"btn submit",children:[u.jsx(Ch,{size:15})," Demo submit"]})]}),u.jsx("p",{role:"status",className:"journal-submit-status",children:U})]}),u.jsxs("div",{className:"journal-bottom-row",children:[u.jsx("p",{className:"hint",children:"No real submissions are sent. Each demo submission records a separate copy; drafts remain editable."}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>F(oe=>!oe),children:[u.jsx(yv,{size:15})," ",O?"Hide history":`Submission history (${q.length})`]})]}),O&&u.jsx("div",{className:"journal-history",children:q.length?q.map(oe=>u.jsxs("details",{className:"journal-history-item",children:[u.jsxs("summary",{children:[u.jsx(hc,{size:16})," Submitted ",new Date(oe.submittedAt).toLocaleString()," · ",oe.type]}),u.jsx("div",{className:"journal-history-answer",children:oe.response})]},oe.id)):u.jsx("p",{className:"muted",children:"No submissions yet for this week."})})]})]})}const ww=`# Attendance Percentage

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
`,kw=`# Competition Leaderboard Ranks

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
`,Sw=`# Confidence Pool Total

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
`,_w=`# Count Matching Events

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
`,Cw=`# Longest Winning Streak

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
`,jw=`# Format a Score Line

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
`,Tw=`# Second Largest Distinct Value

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
`,Nw=`# Sum Positive Values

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
`,Ew=`# Count Pairs With Target Sum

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
`,Pw=`# Temperature Alert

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
`,Lw=`using System;

public static class Solution {
    public static int AttendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Aw=`public class Solution {
    public static int attendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Rw=`export function attendancePercent(present, total) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Iw=`def attendance_percent(present: int, total: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Ow=`using System;

public static class Solution {
    public static int[] CompetitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Dw=`public class Solution {
    public static int[] competitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Mw=`export function competitionRanks(scores) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,zw=`def competition_ranks(scores: list[int]) -> list[int]:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Fw=`using System;

public static class Solution {
    public static int ConfidenceTotal(bool[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Ww=`public class Solution {
    public static int confidenceTotal(boolean[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Hw=`export function confidenceTotal(correct, weights) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Bw=`def confidence_total(correct: list[bool], weights: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Uw=`using System;

public static class Solution {
    public static int CountMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,qw=`public class Solution {
    public static int countMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,$w=`export function countMatches(events, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Kw=`def count_matches(events: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Gw=`using System;

public static class Solution {
    public static int LongestWinStreak(bool[] wins) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Yw=`public class Solution {
    public static int longestWinStreak(boolean[] wins) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Vw=`export function longestWinStreak(wins) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Jw=`def longest_win_streak(wins: list[bool]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Xw=`using System;

public static class Solution {
    public static string ScoreLine(string name, int points) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Qw=`public class Solution {
    public static String scoreLine(String name, int points) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Zw=`export function scoreLine(name, points) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,ek=`def score_line(name: str, points: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,tk=`using System;

public static class Solution {
    public static int? SecondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,nk=`public class Solution {
    public static Integer secondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,rk=`export function secondLargestDistinct(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,ik=`def second_largest_distinct(numbers: list[int]) -> int | None:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,sk=`using System;

public static class Solution {
    public static int SumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,ak=`public class Solution {
    public static int sumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ok=`export function sumPositives(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,lk=`def sum_positives(numbers: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,uk=`using System;

public static class Solution {
    public static int TargetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,ck=`public class Solution {
    public static int targetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,dk=`export function targetPairs(numbers, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,pk=`def target_pairs(numbers: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,hk=`using System;

public static class Solution {
    public static string TemperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,fk=`public class Solution {
    public static String temperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,mk=`export function temperatureAlert(degrees) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,gk=`def temperature_alert(degrees: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,yk="attendance-percent",vk=[{input:[18,20],expected:90},{input:[2,3],expected:66},{input:[0,30],expected:0},{input:[7,7],expected:100}],xk={challengeId:yk,cases:vk},bk="competition-ranks",wk=[{input:[[50,50,40,20,40]],expected:[1,1,3,5,3]},{input:[[7,12,9]],expected:[3,1,2]},{input:[[5,5,5]],expected:[1,1,1]},{input:[[]],expected:[]}],kk={challengeId:bk,cases:wk},Sk="confidence-total",_k=[{input:[[!0,!1,!0],[20,18,15]],expected:35},{input:[[!1,!1],[5,8]],expected:0},{input:[[],[]],expected:0}],Ck={challengeId:Sk,cases:_k},jk="count-matches",Tk=[{input:[[2,1,2,3,2],2],expected:3},{input:[[],7],expected:0},{input:[[3,4],5],expected:0}],Nk={challengeId:jk,cases:Tk},Ek="longest-win-streak",Pk=[{input:[[!0,!0,!1,!0,!0,!0]],expected:3},{input:[[!1,!1]],expected:0},{input:[[]],expected:0},{input:[[!0,!0]],expected:2}],Lk={challengeId:Ek,cases:Pk},Ak="score-line",Rk=[{input:["Avery",18],expected:"Avery: 18 points"},{input:["Jordan Lee",0],expected:"Jordan Lee: 0 points"},{input:["Mia",-2],expected:"Mia: -2 points"}],Ik={challengeId:Ak,cases:Rk},Ok="second-largest-distinct",Dk=[{input:[[3,1,3,2]],expected:2},{input:[[5,5]],expected:null},{input:[[-10,-7,-7,-2]],expected:-7},{input:[[1]],expected:null}],Mk={challengeId:Ok,cases:Dk},zk="sum-positives",Fk=[{input:[[-3,6,0,2,-1]],expected:8},{input:[[-5,0,-1]],expected:0},{input:[[]],expected:0}],Wk={challengeId:zk,cases:Fk},Hk="target-pairs",Bk=[{input:[[1,3,2,2,4],4],expected:2},{input:[[2,2,2],4],expected:3},{input:[[1,2,3],9],expected:0},{input:[[],1],expected:0}],Uk={challengeId:Hk,cases:Bk},qk="temperature-alert",$k=[{input:[32],expected:"Freeze"},{input:[90],expected:"Heat"},{input:[72],expected:"Normal"},{input:[-5],expected:"Freeze"}],Kk={challengeId:qk,cases:$k},Gk=["python","java","javascript","csharp"],Yk=[{id:"temperature-alert",title:"Temperature Alert",summary:"Choose a status label based on a temperature reading.",difficulty:"Very Easy",points:5,tags:["conditionals","comparisons","functions"],prerequisites:["functions","conditionals"],suggestedCourses:["computer-science-1","game-programming","uil"],languages:["python","java","javascript","csharp"],path:"problems/temperature-alert"},{id:"count-matches",title:"Count Matching Events",summary:"Count how often a particular event code appears.",difficulty:"Easy",points:10,tags:["arrays","loops","comparisons"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/count-matches"},{id:"sum-positives",title:"Sum Positive Values",summary:"Add only the positive values in a data set.",difficulty:"Easy",points:10,tags:["arrays","loops","accumulators"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/sum-positives"},{id:"score-line",title:"Format a Score Line",summary:"Format a player score as a clear single line of text.",difficulty:"Easy",points:10,tags:["strings","formatting","functions"],prerequisites:["variables","strings","functions"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/score-line"},{id:"attendance-percent",title:"Attendance Percentage",summary:"Convert an attendance fraction into a whole-number percentage.",difficulty:"Easy",points:10,tags:["arithmetic","integer-division","functions"],prerequisites:["variables","functions","arithmetic"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/attendance-percent"},{id:"longest-win-streak",title:"Longest Winning Streak",summary:"Find the longest consecutive run of winning results.",difficulty:"Medium",points:15,tags:["arrays","loops","state"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/longest-win-streak"},{id:"confidence-total",title:"Confidence Pool Total",summary:"Compute the points earned from predictions.",difficulty:"Medium",points:15,tags:["arrays","loops","parallel-arrays"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/confidence-total"},{id:"second-largest-distinct",title:"Second Largest Distinct Value",summary:"Return the second-highest unique integer in a collection.",difficulty:"Medium",points:20,tags:["arrays","comparisons","distinct-values"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/second-largest-distinct"},{id:"target-pairs",title:"Count Pairs With Target Sum",summary:"Count pairs of positions that add to a target.",difficulty:"Hard",points:25,tags:["arrays","nested-loops","counting"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/target-pairs"},{id:"competition-ranks",title:"Competition Leaderboard Ranks",summary:"Assign ranks while handling tied scores and skipped positions.",difficulty:"Hard",points:25,tags:["arrays","sorting","ties"],prerequisites:["functions","loops","arrays","sorting"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/competition-ranks"}],Eg={languages:Gk,challenges:Yk},Vk=Object.assign({"../challenge-bank/problems/attendance-percent/problem.md":ww,"../challenge-bank/problems/competition-ranks/problem.md":kw,"../challenge-bank/problems/confidence-total/problem.md":Sw,"../challenge-bank/problems/count-matches/problem.md":_w,"../challenge-bank/problems/longest-win-streak/problem.md":Cw,"../challenge-bank/problems/score-line/problem.md":jw,"../challenge-bank/problems/second-largest-distinct/problem.md":Tw,"../challenge-bank/problems/sum-positives/problem.md":Nw,"../challenge-bank/problems/target-pairs/problem.md":Ew,"../challenge-bank/problems/temperature-alert/problem.md":Pw}),Jk=Object.assign({"../challenge-bank/problems/attendance-percent/starters/Solution.cs":Lw,"../challenge-bank/problems/attendance-percent/starters/Solution.java":Aw,"../challenge-bank/problems/attendance-percent/starters/javascript.js":Rw,"../challenge-bank/problems/attendance-percent/starters/python.py":Iw,"../challenge-bank/problems/competition-ranks/starters/Solution.cs":Ow,"../challenge-bank/problems/competition-ranks/starters/Solution.java":Dw,"../challenge-bank/problems/competition-ranks/starters/javascript.js":Mw,"../challenge-bank/problems/competition-ranks/starters/python.py":zw,"../challenge-bank/problems/confidence-total/starters/Solution.cs":Fw,"../challenge-bank/problems/confidence-total/starters/Solution.java":Ww,"../challenge-bank/problems/confidence-total/starters/javascript.js":Hw,"../challenge-bank/problems/confidence-total/starters/python.py":Bw,"../challenge-bank/problems/count-matches/starters/Solution.cs":Uw,"../challenge-bank/problems/count-matches/starters/Solution.java":qw,"../challenge-bank/problems/count-matches/starters/javascript.js":$w,"../challenge-bank/problems/count-matches/starters/python.py":Kw,"../challenge-bank/problems/longest-win-streak/starters/Solution.cs":Gw,"../challenge-bank/problems/longest-win-streak/starters/Solution.java":Yw,"../challenge-bank/problems/longest-win-streak/starters/javascript.js":Vw,"../challenge-bank/problems/longest-win-streak/starters/python.py":Jw,"../challenge-bank/problems/score-line/starters/Solution.cs":Xw,"../challenge-bank/problems/score-line/starters/Solution.java":Qw,"../challenge-bank/problems/score-line/starters/javascript.js":Zw,"../challenge-bank/problems/score-line/starters/python.py":ek,"../challenge-bank/problems/second-largest-distinct/starters/Solution.cs":tk,"../challenge-bank/problems/second-largest-distinct/starters/Solution.java":nk,"../challenge-bank/problems/second-largest-distinct/starters/javascript.js":rk,"../challenge-bank/problems/second-largest-distinct/starters/python.py":ik,"../challenge-bank/problems/sum-positives/starters/Solution.cs":sk,"../challenge-bank/problems/sum-positives/starters/Solution.java":ak,"../challenge-bank/problems/sum-positives/starters/javascript.js":ok,"../challenge-bank/problems/sum-positives/starters/python.py":lk,"../challenge-bank/problems/target-pairs/starters/Solution.cs":uk,"../challenge-bank/problems/target-pairs/starters/Solution.java":ck,"../challenge-bank/problems/target-pairs/starters/javascript.js":dk,"../challenge-bank/problems/target-pairs/starters/python.py":pk,"../challenge-bank/problems/temperature-alert/starters/Solution.cs":hk,"../challenge-bank/problems/temperature-alert/starters/Solution.java":fk,"../challenge-bank/problems/temperature-alert/starters/javascript.js":mk,"../challenge-bank/problems/temperature-alert/starters/python.py":gk}),Xk=Object.assign({"../challenge-bank/problems/attendance-percent/examples.json":xk,"../challenge-bank/problems/competition-ranks/examples.json":kk,"../challenge-bank/problems/confidence-total/examples.json":Ck,"../challenge-bank/problems/count-matches/examples.json":Nk,"../challenge-bank/problems/longest-win-streak/examples.json":Lk,"../challenge-bank/problems/score-line/examples.json":Ik,"../challenge-bank/problems/second-largest-distinct/examples.json":Mk,"../challenge-bank/problems/sum-positives/examples.json":Wk,"../challenge-bank/problems/target-pairs/examples.json":Uk,"../challenge-bank/problems/temperature-alert/examples.json":Kk}),ep=Eg.challenges,yh=Eg.languages,Pg={python:"Python",java:"Java",javascript:"JavaScript",csharp:"C#"},Qk={python:"python.py",java:"Solution.java",javascript:"javascript.js",csharp:"Solution.cs"};function Lg(l){return ep.find(c=>c.id===l)||null}function Zk(l){return Vk[`../challenge-bank/problems/${l}/problem.md`]??""}function e1(l,c){return Jk[`../challenge-bank/problems/${l}/starters/${Qk[c]}`]??""}function t1(l){var c;return((c=Xk[`../challenge-bank/problems/${l}/examples.json`])==null?void 0:c.cases)??[]}const n1=[...new Set(ep.flatMap(l=>l.tags))].sort((l,c)=>l.localeCompare(c)),r1=["Very Easy","Easy","Medium","Hard"];function i1({query:l="",topic:c="all",difficulty:d="all",course:f="all",language:m="all"}={}){const y=l.trim().toLocaleLowerCase();return ep.filter(k=>(!y||[k.title,k.summary,...k.tags].join(" ").toLowerCase().includes(y))&&(c==="all"||k.tags.includes(c))&&(d==="all"||k.difficulty===d)&&(f==="all"||k.suggestedCourses.includes(f))&&(m==="all"||k.languages.includes(m))).slice().sort((k,C)=>k.title.localeCompare(C.title))}function s1(l,c=""){const d=String(c).toLowerCase();if(d==="lesson"||d==="challenge")return d;const f=String(l||"");return f.startsWith("lesson:")?"lesson":f.startsWith("challenge:")?"challenge":null}function a1({lessons:l=[],challenges:c=[],grades:d=[],completedLessons:f=[],completedChallenges:m=[]}={}){const y={lessons:{available:l.length,completed:0,earned:0,possible:0,graded:0},challenges:{available:c.length,completed:0,earned:0,possible:0,graded:0}},k={lesson:new Set(f),challenge:new Set(m)},C={lesson:new Set(l.map(S=>typeof S=="string"?S:S.id)),challenge:new Set(c.map(S=>typeof S=="string"?S:S.id))},w=new Map;for(const S of d){const T=String(S.activity_id||S.id||""),z=T.match(/^(lesson|challenge):/),N=z?T.slice(z[0].length):T,Y=s1(T,S.activity_kind||S.kind)||(C.lesson.has(N)&&!C.challenge.has(N)?"lesson":C.challenge.has(N)&&!C.lesson.has(N)?"challenge":null);if(!Y)continue;const H=Y+":"+N,U=Number(S.earned??S.points??0),Z=Number(S.possible??0);if(!Number.isFinite(U)||!Number.isFinite(Z))continue;const O=w.get(H);(!O||U>O.earned)&&w.set(H,{kind:Y,id:N,earned:U,possible:Z})}for(const S of w.values()){const T=y[S.kind==="lesson"?"lessons":"challenges"];T.earned+=S.earned,T.possible+=S.possible,T.graded++,k[S.kind].add(S.id)}return y.lessons.completed=k.lesson.size,y.challenges.completed=k.challenge.size,y}function jm(l,c){var y;const[d,...f]=l.split(":"),m=f.join(":");return d==="lesson"?fo(kr(c),m):((y=Lg(m))==null?void 0:y.title)||m}function o1({grades:l=[],assignments:c=[],completedLessons:d=[],readOnlyMode:f=!1,weeklyPoints:m=[],accountStatus:y="disabled"}){const[k,C]=me.useState("all"),w=k==="all"?l:l.filter(U=>U.courseId===k),S=lh(w),T=a1({grades:w,completedLessons:k==="all"||k==="computer-science-1"?d:[]}),z=f?k==="all"||k==="computer-science-1"?m:[]:Ry(w),N=z[0],Y=rs.filter(U=>!f||U.id==="computer-science-1").map(U=>({...U,...lh(l.filter(Z=>Z.courseId===U.id))})),H=c.filter(U=>k==="all"||U.courseId===k).map(U=>({...U,status:Kd(U.id,{assignments:c,grades:l,completedLessons:d})})).filter(U=>U.status.state==="assigned"||U.status.state==="overdue").sort((U,Z)=>U.dueDate.localeCompare(Z.dueDate));return u.jsxs("div",{className:"main-content grades-screen",children:[u.jsxs("header",{className:"grades-heading",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Your progress"}),u.jsx("h1",{children:"Grades"}),u.jsx("p",{children:f?"Verified Computer Science I scores and weekly improvements. Assignments are not yet connected here.":"See your earned points, weekly scores, and work still due."})]}),u.jsxs("label",{className:"grades-filter",children:["Course",u.jsxs("select",{value:k,onChange:U=>C(U.target.value),children:[u.jsx("option",{value:"all",children:"All courses"}),rs.map(U=>u.jsx("option",{value:U.id,children:U.label},U.id))]})]})]}),u.jsx("p",{className:"grades-preview-note",children:f?y==="signed-in"?"Verified Computer Science I results from your existing Playground account. Submissions and grading remain in the current Playground.":"Sign in on the current Playground to see your own verified results here. No changes are made from this test build.":"This preview does not display real student grades or assignments. Verified scores remain in the current Playground."}),u.jsx("div",{className:"grades-summary","aria-label":"Separate lesson and challenge progress",children:[["Lessons",T.lessons],["Challenges",T.challenges]].map(([U,Z])=>u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(mo,{size:19}),u.jsx("span",{children:U}),u.jsxs("strong",{children:[Z.completed," completed"]}),u.jsxs("p",{children:[Z.graded," graded · ",Z.earned," / ",Z.possible," graded points"]})]},U))}),u.jsxs("div",{className:"grades-summary",children:[u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(ov,{size:19}),u.jsx("span",{children:"Points earned"}),u.jsxs("strong",{children:[S.earned," ",u.jsxs("small",{children:["/ ",S.possible]})]}),u.jsx("p",{children:S.percent===null?"No graded work yet":`${S.percent}% of graded points`})]}),u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(Hm,{size:19}),u.jsx("span",{children:"Graded activities"}),u.jsx("strong",{children:S.count}),u.jsx("p",{children:"Combined graded activity count"})]}),u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(av,{size:19}),u.jsx("span",{children:"Most recent scored week"}),u.jsx("strong",{children:N?f?`+${N.earned}`:`${N.earned} / ${N.possible}`:"—"}),u.jsx("p",{children:N?`Week of ${uc(N.week)}`:"No scores yet"})]})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:f?"Weekly verified point increases":"Weekly scores"}),z.length?u.jsx("div",{className:"grades-weeks",children:z.map(U=>u.jsxs("div",{className:"grades-week",children:[u.jsxs("div",{children:[u.jsxs("strong",{children:["Week of ",uc(U.week)]}),u.jsxs("small",{children:[U.count," scored ",U.count===1?"activity":"activities"]})]}),u.jsxs("div",{className:"grades-week-score",children:[u.jsx("strong",{children:f?`+${U.earned} pts`:`${U.earned} / ${U.possible} pts`}),!f&&u.jsx("progress",{value:U.earned,max:Math.max(U.possible,1),"aria-label":`Week of ${uc(U.week)}: ${U.earned} of ${U.possible} points`})]})]},U.week))}):u.jsx("p",{children:"No graded work in this selection."})]}),k==="all"&&u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"By course"}),u.jsx("div",{className:"grades-course-list",children:Y.map(U=>u.jsxs("div",{className:"grades-course-row","data-course":U.id,children:[u.jsx("span",{className:"grades-course-dot","aria-hidden":"true"}),u.jsx("strong",{children:U.label}),u.jsx("span",{children:U.count?`${U.earned} / ${U.possible} pts`:"No grades yet"})]},U.id))})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"Scored work"}),w.length?u.jsx("div",{className:"grades-entries",children:w.slice().sort((U,Z)=>Z.gradedAt.localeCompare(U.gradedAt)).map(U=>{var Z;return u.jsxs("div",{className:"grades-entry",children:[u.jsxs("div",{children:[u.jsx("strong",{children:jm(U.id,U.courseId)}),u.jsxs("small",{children:[u.jsx(mo,{size:13}),((Z=kr(U.courseId))==null?void 0:Z.label)||U.courseId," · ",Md(U.gradedAt)]})]}),u.jsxs("strong",{children:[U.earned," / ",U.possible," pts"]})]},U.id)})}):u.jsx("p",{children:"No scored lessons or challenges yet."})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"Still to complete"}),f?u.jsx("p",{children:"Assignment and due-date data will be connected in the next integration stage."}):H.length?u.jsx("div",{className:"grades-entries",children:H.map(U=>{var Z;return u.jsxs("div",{className:"grades-entry",children:[u.jsxs("div",{children:[u.jsx("strong",{children:jm(U.id,U.courseId)}),u.jsx("small",{children:((Z=kr(U.courseId))==null?void 0:Z.label)||U.courseId})]}),u.jsxs("div",{className:"grades-due-meta",children:[u.jsx("span",{className:`assignment-status ${U.status.state}`,children:U.status.state==="overdue"?"Overdue":"Assigned"}),u.jsxs("small",{children:["Due ",Md(U.dueDate)]})]})]},U.id)})}):u.jsx("p",{children:"Nothing outstanding in this selection."})]})]})}function l1({filterCourse:l,onSelect:c,onBrowseCourse:d,grades:f=[],catalog:m=null,pythonOnly:y=!1,graphicalPilot:k=!1,loading:C=!1,error:w=null}){const[S,T]=me.useState(""),[z,N]=me.useState("all"),[Y,H]=me.useState("all"),[U,Z]=me.useState("all"),O=l||"all",F=y?(m||[]).filter(V=>V.kind!=="lesson"):ep,B=y?k?["python","csharp"]:["python"]:yh,$=y?[...new Set(F.flatMap(V=>V.tags))].sort((V,le)=>V.localeCompare(le)):n1,q=me.useMemo(()=>y?Yy(F,{query:S,difficulty:z,topic:Y,language:U,course:O}):i1({query:S,difficulty:z,topic:Y,language:U,course:O}),[S,z,Y,U,O,y,m]),ce=()=>{T(""),N("all"),H("all"),Z("all"),d(null)};return u.jsxs("div",{className:"main-content challenge-bank-screen",children:[u.jsxs("header",{className:"challenge-bank-intro",children:[u.jsxs("div",{className:"eyebrow",children:[u.jsx(Vd,{size:15})," Shared programming practice"]}),u.jsx("h1",{children:"Challenge Bank"}),u.jsx("p",{children:y?k?"One shared challenge page: authentic CS1 Python problems and original C# graphical practice.":"One shared challenge page, beginning with authentic Computer Science I Python problems.":"One problem library for every class. Choose Python, Java, JavaScript, or C# when solving—without duplicating problems across courses."}),u.jsxs("div",{className:"challenge-summary",children:[u.jsx("strong",{children:F.length})," ",k?"available challenges":"published challenges"," · ",u.jsx("strong",{children:B.length})," available language",B.length===1?"":"s"," · ",u.jsx("strong",{children:"1"})," shared library"]}),y&&u.jsxs("p",{className:"challenge-python-notice",role:"note",children:[k?"Python challenges support public-example checks. C# graphical practice uses recorded examples only; code execution is not enabled.":Rm," Official submissions and grading remain in the existing workflow."]})]}),u.jsxs("section",{className:"challenge-filters surface-card","aria-label":"Filter challenges",children:[u.jsxs("div",{className:"filter-title",children:[u.jsx(hv,{size:17}),u.jsx("strong",{children:"Find a challenge"}),u.jsxs("button",{type:"button",className:"filter-clear",onClick:ce,children:[u.jsx(Xd,{size:14})," Clear filters"]})]}),u.jsxs("div",{className:"challenge-filter-grid",children:[u.jsxs("label",{className:"challenge-search-label",children:["Search",u.jsxs("span",{className:"challenge-search",children:[u.jsx(Fm,{size:16}),u.jsx("input",{type:"search",value:S,placeholder:"Problem, skill, or topic",onChange:V=>T(V.target.value)})]})]}),u.jsxs("label",{children:["Course view",u.jsxs("select",{value:O,onChange:V=>d(V.target.value==="all"?null:V.target.value),children:[u.jsx("option",{value:"all",children:"All courses"}),rs.filter(V=>y?V.id==="computer-science-1"||k&&V.id==="game-programming":V.id!=="tsi-math").map(V=>u.jsx("option",{value:V.id,children:V.label},V.id))]})]}),u.jsxs("label",{children:["Difficulty",u.jsxs("select",{value:z,onChange:V=>N(V.target.value),children:[u.jsx("option",{value:"all",children:"Any difficulty"}),r1.map(V=>u.jsx("option",{value:V,children:V},V))]})]}),u.jsxs("label",{children:["Topic",u.jsxs("select",{value:Y,onChange:V=>H(V.target.value),children:[u.jsx("option",{value:"all",children:"Any topic"}),$.map(V=>u.jsx("option",{value:V,children:V},V))]})]}),u.jsxs("label",{children:["Language",u.jsxs("select",{value:U,onChange:V=>Z(V.target.value),children:[u.jsx("option",{value:"all",children:"Any language"}),B.map(V=>u.jsx("option",{value:V,children:Pg[V]},V))]})]})]}),u.jsx("p",{className:"challenge-filter-note",children:"Course matching is informational. Confirm students have learned the prerequisite skills before assigning problems."})]}),u.jsxs("div",{className:"challenge-results-heading",children:[u.jsxs("h2",{children:["Available challenges ",u.jsxs("span",{children:["(",q.length,")"]})]}),u.jsx("span",{children:"Alphabetical order"})]}),C&&u.jsx("p",{className:"challenge-filter-note",role:"status",children:"Loading the published CS1 Python challenge catalog…"}),w&&y&&u.jsxs("p",{role:"alert",children:["Could not load the published CS1 challenges: ",w,". No demo problems were substituted."]}),q.length?u.jsx("div",{className:"challenge-card-grid",children:q.map(V=>u.jsxs("a",{className:"challenge-card surface-card",href:wh(V.id),onClick:le=>{le.button!==0||le.metaKey||le.ctrlKey||le.shiftKey||le.altKey||(le.preventDefault(),c(V.id))},children:[u.jsxs("div",{className:"challenge-card-top",children:[u.jsx("span",{className:"challenge-level level-"+V.difficulty.toLowerCase().replace(" ","-"),children:V.difficulty}),u.jsx("span",{className:"challenge-points",children:V.source==="signal-relay-pilot"?"Replay practice":Pd("challenge:"+V.id,f)?`${Pd("challenge:"+V.id,f).earned} / ${Pd("challenge:"+V.id,f).possible} pts earned`:y?V.practiceOnly?"Practice only":`${V.points} pts · practice only`:`${V.points} pts available`})]}),u.jsx("h3",{children:V.title}),u.jsx("p",{children:V.summary}),V.contentSource&&u.jsx("small",{children:V.contentSource.provider}),u.jsx("div",{className:"challenge-tags",children:V.tags.map(le=>u.jsx("span",{children:le},le))}),u.jsxs("div",{className:"challenge-course-tags",children:[V.suggestedCourses.slice(0,3).map(le=>{var Pe,we;return u.jsx("span",{title:(Pe=kr(le))==null?void 0:Pe.label,children:((we=kr(le))==null?void 0:we.short)||le},le)}),V.suggestedCourses.length>3&&u.jsxs("span",{children:["+",V.suggestedCourses.length-3]})]}),u.jsxs("span",{className:"challenge-open",children:["Open challenge ",u.jsx(Ld,{size:16})]})]},V.id))}):u.jsxs("div",{className:"challenge-empty surface-card",children:[u.jsx("h3",{children:"No matching challenges"}),u.jsx("p",{children:"Try a broader topic or clear the filters."}),u.jsx("button",{className:"btn",onClick:ce,children:"Show all challenges"})]}),u.jsx("p",{className:"hint challenge-bottom-note",children:"Choose a problem, work through its examples, and compare your approach. Practice here does not submit code or award verified points."})]})}const u1=(l,c)=>"designlab:challenge-code:"+l+":"+c;function c1({challengeId:l,onBack:c,publishedChallenge:d=null,pythonOnly:f=!1}){const m=f?d:Lg(l),y=f&&(m==null?void 0:m.source)==="published-cs1",[k,C]=In("designlab:challenge-language","python"),w=f?"python":yh.includes(k)?k:"python",[S,T]=In("designlab:challenge-left-width",420),z=me.useRef(null),[N,Y]=me.useState("solve"),[H,U]=me.useState(0);if(!m)return u.jsxs("div",{className:"main-content",children:[u.jsx("h1",{children:"Challenge not found"}),u.jsx("button",{className:"btn",onClick:c,children:"Back to bank"})]});const Z=y?m.starter:e1(l,w),O={id:l,title:m.title,language:w,starter:Z,kind:"Challenge",challenge:m.summary,points:m.practiceOnly?null:m.points,console:"Run or Check executes published examples in your selected language.",storageKey:m.practiceOnly?"external-practice:python:"+l:y?Jy(l):u1(l,w),challengeExamples:y?m.examples:t1(l),publicPythonCases:y,mode:y?"function":void 0,isChallenge:!0,isPublished:y},F=V=>{if(!z.current)return;const le=z.current.getBoundingClientRect();T(Math.max(280,Math.min(le.width-360,V.clientX-le.left)))},B=m.practiceOnly?m.introduction:m.skills||"Review the problem requirements, then try a published example.",$=sg(B),q=Math.min(H,Math.max(0,$.steps.length-1)),ce=m.practiceOnly?m.instructions+`

## Published examples

`+m.examples.map(V=>"```python\n"+V.call+`
# Expected: `+V.expected+"\n```").join(`

`):y?Vy({...m}):Zk(l);return u.jsxs("div",{className:"challenge-detail-page",children:[u.jsxs("div",{className:"challenge-breadcrumb",children:[u.jsxs("button",{onClick:c,children:[u.jsx(kh,{size:16})," ",m.kind==="lesson"?"Computer Science I":"Challenge Bank"]}),u.jsx("span",{children:"/"}),u.jsx("span",{children:m.title})]}),u.jsxs("header",{className:"challenge-detail-heading surface-card",children:[u.jsxs("div",{className:"eyebrow",children:[m.kind==="lesson"?"Supplemental Lesson":"Shared challenge"," · ",m.difficulty," · ",m.practiceOnly?"Practice only":m.points+" published points"]}),u.jsx("h1",{children:m.title}),u.jsx("p",{children:m.summary}),u.jsx("p",{children:"Run and Check execute student code using only published examples. No submissions, official points or hidden grading are connected here."}),y&&u.jsxs("p",{className:"challenge-python-notice",role:"note",children:[Rm," ",m.practiceOnly?"This optional activity is not connected to official grading.":"Existing official challenge submissions still use the established GitHub workflow."]}),u.jsxs("div",{className:"challenge-prerequisites",children:[u.jsx("strong",{children:y?"Topics:":"Prerequisites:"}),(y?m.tags:m.prerequisites).map(V=>u.jsx("span",{children:V},V))]}),m.practiceOnly&&m.prerequisites.length>0&&u.jsxs("p",{children:["Recommended prerequisites: ",m.prerequisites.join(", ")]})]}),u.jsxs("div",{className:"challenge-workspace",ref:z,style:{"--challenge-left":S+"px"},children:[u.jsxs("section",{className:"challenge-instructions",children:[u.jsxs("div",{className:"pane-header",children:[u.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(V=>u.jsx("button",{role:"tab",className:N===V?"active":"","aria-selected":N===V,onClick:()=>{Y(V),U(0)},children:V==="solve"?"Solve":"Learn"},V))}),u.jsx("span",{className:"challenge-points",children:"Practice only"})]}),u.jsxs("div",{className:"markdown-preview challenge-markdown",role:"tabpanel",children:[u.jsx("div",{dangerouslySetInnerHTML:{__html:al(N==="solve"?ce:$.steps.length?$.intro+`

`+$.steps[q]:B)}}),N==="learn"&&$.steps.length>1&&u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[q>0&&u.jsx("button",{className:"step-link previous",onClick:()=>U(q-1),children:"Previous"}),u.jsxs("span",{children:["Step ",q+1," of ",$.steps.length]}),q<$.steps.length-1&&u.jsx("button",{className:"step-link next",onClick:()=>U(q+1),children:"Next"})]}),u.jsx(Bm,{task:m,showLinks:N==="learn"})]})]}),u.jsx(bc,{axis:"columns",onDrag:F}),u.jsxs("section",{className:"challenge-editor-panel",children:[u.jsxs("div",{className:"challenge-runtime-toolbar",children:[u.jsxs("label",{className:"challenge-language-selector",children:["Language",y?u.jsx("strong",{children:"Python"}):u.jsx("select",{"aria-label":"Solution language",value:w,onChange:V=>C(V.target.value),children:yh.map(V=>u.jsx("option",{value:V,children:Pg[V]},V))})]}),u.jsx("span",{children:"Live public-example checks"})]}),u.jsx(pg,{lessonId:"challenge:"+l+":"+w,task:O},l+":"+w)]})]})]})}const gc="pilot-signal-relay-v1",d1="designlab:signal-relay:draft:v1",Tm={LEFT:-1,HOLD:0,RIGHT:1},sh=l=>Number.isInteger(l)&&l>=0&&l<=2;function p1(l){if((l==null?void 0:l.schema)!==1||l.id!==gc||typeof l.starter!="string"||!l.starter.includes("ChooseMove(")||l.starter.length>1e4||!Array.isArray(l.replays)||l.replays.length!==2)return null;const c=[];for(let d=0;d<2;d++){const f=l.replays[d],m=d===0?"winning":"unsuccessful";if((f==null?void 0:f.id)!==m||f.agent!=="Trusted C# fixture"||f.score!==(d===0?1:0)||!Array.isArray(f.gates)||f.gates.length!==6||!Array.isArray(f.frames)||f.frames.length!==7)return null;const y=[];for(const w of f.gates){if(!sh(w==null?void 0:w.beacon)||!sh(w==null?void 0:w.jammer)||w.beacon===w.jammer)return null;y.push({beacon:w.beacon,jammer:w.jammer})}const k=[];let C=0;for(let w=0;w<7;w++){const S=f.frames[w];if((S==null?void 0:S.turn)!==w||!sh(S.lane)||!Number.isInteger(S.collected))return null;if(w===0){if(S.lane!==1||S.collected!==0||S.move!==null)return null}else if(!Object.hasOwn(Tm,S.move)||S.lane!==k[w-1].lane+Tm[S.move]||S.lane===y[w-1].jammer||(C+=+(S.lane===y[w-1].beacon),S.collected!==C))return null;k.push({turn:w,lane:S.lane,collected:S.collected,move:S.move})}if(+(C>=4)!==f.score)return null;c.push({id:m,agent:f.agent,score:f.score,gates:y,frames:k})}return{id:gc,starter:l.starter,replays:c}}async function h1({fetchImpl:l=fetch,signal:c}={}){try{const d=await l("/playground/integration/data/game-programming/signal-relay.json",{signal:c,cache:"no-store"});return d.ok?p1(await d.json()):null}catch{return null}}function f1(l){return l?{id:gc,title:"Signal Relay",summary:"Guide a drone through three lanes, collect signals, and avoid jammers using C# decisions.",difficulty:"Easy",points:0,practiceOnly:!0,source:"signal-relay-pilot",kind:"challenge",tags:["Conditionals","Game Logic","State"],suggestedCourses:["game-programming"],languages:["csharp"],prerequisites:[],contentSource:{provider:"Original Playground graphical practice"}}:null}const Nd=l=>200+240*l,oc=l=>320+220*l,Ed=[{title:"Read the game state",body:"Each turn gives ChooseMove five integers: lane, beacon, jammer, collected, and roundsLeft. Lanes 0, 1 and 2 are shown from top to bottom. Before writing any code, use Next frame on the recorded example to trace those values."},{title:"Make one legal decision",body:"LEFT decreases the lane by one, HOLD keeps the lane, and RIGHT increases the lane by one. Think about the boundary lanes and the jammer before deciding where to move. Return the action as an uppercase string."},{title:"Trace and compare strategies",body:"A safe move is not always a scoring move. Compare both recorded examples. In each frame, identify the target beacon, decide whether it is reachable, and consider the effect on your signal count. What would you change about your strategy?"}];function m1({data:l}){const[c,d]=me.useState(0),[f,m]=me.useState(0),[y,k]=me.useState(!1),C=l.replays[c],w=C.frames[f],S=f===C.frames.length-1;me.useEffect(()=>{if(!y)return;if(S){k(!1);return}const H=setTimeout(()=>m(U=>Math.min(U+1,C.frames.length-1)),600);return()=>clearTimeout(H)},[y,f,S,C]);function T(H){k(!1),m(Math.max(0,Math.min(6,H)))}function z(){if(y){k(!1);return}S&&m(0),k(!0)}const N=f>0?C.frames[f-1]:null,Y=f>0?C.gates[f-1]:C.gates[0];return u.jsxs("section",{className:"signal-panel signal-replay","aria-label":"Recorded example replay",children:[u.jsxs("div",{className:"signal-headed",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Verified C# example"}),u.jsx("h2",{children:"Game Replay"})]}),u.jsx("span",{className:"signal-pill",children:"Recorded · not your code"})]}),u.jsxs("label",{className:"signal-example-label",children:["Example ",u.jsxs("select",{"aria-label":"Replay example",value:c,onChange:H=>{k(!1),m(0),d(Number(H.target.value))},children:[u.jsx("option",{value:0,children:"Successful relay"}),u.jsx("option",{value:1,children:"Unsuccessful relay"})]})]}),u.jsx("div",{className:"signal-board-wrap",children:u.jsxs("svg",{className:"signal-board",viewBox:"0 160 1920 780",role:"img","aria-label":"Signal Relay board, turn "+f+", drone in lane "+w.lane,children:[u.jsx("rect",{x:"0",y:"160",width:"1920",height:"780",rx:"60",fill:"#182432"}),[0,1,2].map(H=>u.jsxs("g",{children:[u.jsx("rect",{x:"95",y:oc(H)-70,width:"1700",height:"140",rx:"30",fill:"#294153"}),u.jsxs("text",{x:"100",y:oc(H)-86,fill:"#dbeafe",fontSize:"37",fontWeight:"600",children:["LANE ",H]})]},H)),C.gates.map((H,U)=>u.jsxs("g",{opacity:f>U+1?.64:1,children:[u.jsx("circle",{cx:Nd(U+1),cy:oc(H.beacon),r:"38",fill:"#38d9a9"}),u.jsx("rect",{x:Nd(U+1)-36,y:oc(H.jammer)-36,width:"72",height:"72",rx:"10",fill:"#ef4444"}),u.jsx("text",{x:Nd(U+1),y:"901",fill:"#cbd5e1",fontSize:"34",textAnchor:"middle",children:U+1})]},U)),u.jsx("circle",{"data-testid":"relay-drone",className:"signal-drone",cx:Nd(f),cy:oc(w.lane),r:"58",stroke:"#dbeafe",strokeWidth:"7",fill:"#60a5fa"})]})}),u.jsxs("div",{className:"signal-legend",children:[u.jsxs("span",{children:[u.jsx("i",{className:"drone"})," Drone"]}),u.jsxs("span",{children:[u.jsx("i",{className:"beacon"})," Signal"]}),u.jsxs("span",{children:[u.jsx("i",{className:"jammer"})," Jammer"]})]}),u.jsxs("div",{className:"signal-stats","aria-live":"polite",children:[u.jsxs("span",{children:["Turn ",u.jsxs("strong",{"data-testid":"relay-turn",children:[f,"/6"]})]}),u.jsxs("span",{children:["Signals ",u.jsxs("strong",{"data-testid":"relay-signals",children:[w.collected,"/4"]})]}),u.jsx("span",{className:S?C.score?"signal-win":"signal-loss":"",children:S?C.score?"Relay complete":"Not enough signals":"In progress"})]}),u.jsxs("div",{className:"signal-controls",children:[u.jsx("button",{type:"button",className:"btn",title:"Restart replay","aria-label":"Restart replay",onClick:()=>T(0),children:u.jsx(jv,{size:16})}),u.jsx("button",{type:"button",className:"btn","aria-label":"Previous frame",disabled:f===0,onClick:()=>T(f-1),children:u.jsx(Nv,{size:16})}),u.jsxs("button",{type:"button",className:"btn primary",onClick:z,children:[y?u.jsx(Sv,{size:16}):u.jsx(_v,{size:16})," ",y?"Pause example":"Play example"]}),u.jsx("button",{type:"button",className:"btn","aria-label":"Next frame",disabled:S,onClick:()=>T(f+1),children:u.jsx(Ev,{size:16})}),u.jsx("input",{type:"range",min:"0",max:"6",step:"1","aria-label":"Replay frame",value:f,onChange:H=>T(Number(H.target.value))})]}),u.jsxs("div",{className:"signal-turn-info",children:[u.jsx("strong",{children:f===0?"Ready for turn 1":"Turn "+f+" decision: "+w.move}),u.jsx("span",{children:f===0?"Starting in lane 1.":"Lane "+N.lane+" → "+w.lane+" · Beacon "+Y.beacon+" · Jammer "+Y.jammer}),u.jsx("code",{children:f===0?[1,Y.beacon,Y.jammer,0,6].join(" "):[N.lane,Y.beacon,Y.jammer,N.collected,7-f].join(" ")}),u.jsx("small",{children:"Input read by the example bot"})]})]})}function g1({data:l,onBack:c}){const[d,f]=me.useState("solve"),[m,y]=me.useState(0),[k,C]=In(d1,l.starter),w=typeof k=="string"?k:l.starter;return u.jsxs("div",{className:"challenge-detail-page signal-page","data-course":"game-programming",children:[u.jsxs("div",{className:"challenge-breadcrumb",children:[u.jsxs("button",{onClick:c,children:[u.jsx(kh,{size:16})," Challenge Bank"]}),u.jsx("span",{children:"/"}),u.jsx("span",{children:"Signal Relay"})]}),u.jsxs("header",{className:"challenge-detail-heading signal-heading",children:[u.jsx("div",{className:"eyebrow",children:"Game Programming & Design · C# · Practice only"}),u.jsx("h1",{children:"Signal Relay"}),u.jsx("p",{children:"Collect four signals in six turns. Guide the drone with C# conditional logic and avoid the jammers."}),u.jsx("div",{className:"signal-pilot-notice",role:"note",children:"Replay preview: edit and save a local draft, then explore recorded examples. Running your own code and official submissions are not enabled yet."})]}),u.jsxs("div",{className:"signal-workspace",children:[u.jsxs("div",{className:"signal-left",children:[u.jsxs("section",{className:"signal-panel signal-instructions",children:[u.jsxs("div",{className:"pane-header",children:[u.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(S=>u.jsx("button",{role:"tab","aria-selected":d===S,className:d===S?"active":"",onClick:()=>{f(S),y(0)},children:S==="solve"?"Solve":"Learn"},S))}),u.jsx("span",{className:"challenge-points",children:"No official points"})]}),u.jsxs("div",{className:"signal-copy",role:"tabpanel",children:[d==="solve"?u.jsxs(u.Fragment,{children:[u.jsx("h2",{children:"Mission"}),u.jsx("p",{children:"Write the ChooseMove method to collect at least four signals without leaving the three lanes or hitting a jammer."}),u.jsx("h3",{children:"Inputs"}),u.jsxs("dl",{children:[u.jsx("dt",{children:"lane"}),u.jsx("dd",{children:"Current lane (0–2)"}),u.jsx("dt",{children:"beacon"}),u.jsx("dd",{children:"Signal lane (0–2)"}),u.jsx("dt",{children:"jammer"}),u.jsx("dd",{children:"Danger lane (0–2)"}),u.jsx("dt",{children:"collected"}),u.jsx("dd",{children:"Signals already collected"}),u.jsx("dt",{children:"roundsLeft"}),u.jsx("dd",{children:"Turns remaining, including this turn"})]}),u.jsx("h3",{children:"Return One Action"}),u.jsxs("div",{className:"signal-moves",children:[u.jsxs("div",{children:[u.jsx("code",{children:"LEFT"}),u.jsx("span",{children:"Lane − 1"})]}),u.jsxs("div",{children:[u.jsx("code",{children:"HOLD"}),u.jsx("span",{children:"Stay"})]}),u.jsxs("div",{children:[u.jsx("code",{children:"RIGHT"}),u.jsx("span",{children:"Lane + 1"})]})]}),u.jsx("p",{children:"Use the recorded replay to trace game state. The Java referee owns the actual rules and score; this preview does not execute your draft."})]}):u.jsxs(u.Fragment,{children:[u.jsx("h2",{children:Ed[m].title}),u.jsx("p",{children:Ed[m].body}),u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[m>0&&u.jsx("button",{className:"step-link previous",onClick:()=>y(S=>S-1),children:"Previous"}),u.jsxs("span",{children:["Step ",m+1," of ",Ed.length]}),m<Ed.length-1&&u.jsx("button",{className:"step-link next",onClick:()=>y(S=>S+1),children:"Next"})]})]}),u.jsxs("p",{className:"signal-attribution",children:["Original Playground game. Example runs generated with ",u.jsx("a",{href:"https://github.com/CodinGame/codingame-game-engine",target:"_blank",rel:"noreferrer",children:"CodinGame SDK 4.6.0"})," (",u.jsx("a",{href:"https://creativecommons.org/licenses/by-nc/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY-NC 4.0"}),"). Noncommercial educational practice."]})]})]}),u.jsxs("section",{className:"signal-panel signal-editor","aria-label":"C# draft editor",children:[u.jsxs("div",{className:"signal-headed",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"C#"}),u.jsx("h2",{children:"Bot.cs"})]}),u.jsx("span",{className:"signal-pill",children:"Local draft"})]}),u.jsx("div",{className:"signal-code-box",children:u.jsx(Wh,{language:"csharp",value:w,onChange:C})}),u.jsxs("div",{className:"signal-editor-controls",children:[u.jsxs("button",{className:"btn",onClick:()=>{(w===l.starter||window.confirm("Reset this local draft to the starter?"))&&C(l.starter)},children:[u.jsx(Jd,{size:15})," Reset starter"]}),u.jsx("button",{className:"btn primary",disabled:!0,children:"Run your code (not enabled)"}),u.jsx("button",{className:"btn",disabled:!0,children:"Submit (not enabled)"})]}),u.jsx("p",{className:"signal-hint",children:"Your draft stays in this browser. The examples are independent of your edits."})]})]}),u.jsx(m1,{data:l})]})]})}function y1(){var P;const[l,c]=me.useState(()=>kd()),[d,f]=In("designlab:course","computer-science-1"),[m,y]=In("designlab:theme","dark"),[k,C]=In("designlab:course-colors",{}),[w,S]=In("designlab:sidebar",!0);In("designlab:completed-lessons",[]);const[T,z]=me.useState({status:"loading",grades:[],weeklyPoints:[]}),N=T.grades,Y=[],H=Iy([],N),[U,Z]=me.useState({}),[O,F]=me.useState({}),[B,$]=me.useState(!0),q=me.useMemo(()=>rs.filter(M=>M.id==="computer-science-1").map(M=>{if(M.id==="computer-science-1")return Ky(M,U[M.id]);if(M.id==="test-prep")return M;if(M.id==="capstone")return{...M,units:[],lessons:[],lessonRecords:{},publishedContent:!1,projects:[]};const D=U[M.id];return D?{...M,...D,publishedContent:!0}:{...M,units:[],lessons:[],lessonRecords:{},projects:[],contentLoadingError:O[M.id]||null}}),[U,O]),[ce,V]=me.useState(null);me.useEffect(()=>{const M=new AbortController;return h1({signal:M.signal}).then(D=>{M.signal.aborted||V(D)}),()=>M.abort()},[]);const le=me.useMemo(()=>{const M=Gy(U["computer-science-1"]),D=f1(ce);return D&&!M.some(Q=>Q.id===D.id)?[...M,D].sort((Q,Se)=>Q.title.localeCompare(Se.title)):M},[U,ce]);me.useEffect(()=>{let M=!0;return Uy().then(D=>{M&&z(D)}).catch(()=>{M&&z({status:"unavailable",grades:[],weeklyPoints:[],message:"Account lookup unavailable. No production records were changed."})}),()=>{M=!1}},[]),me.useEffect(()=>{const M=new AbortController;let D=!0;const Q=["computer-science-1"];return Promise.all(Q.map(async Se=>{try{return{courseId:Se,data:Se==="computer-science-1"?await $y({signal:M.signal}):await By(Se,{signal:M.signal})}}catch(Ae){return{courseId:Se,error:String((Ae==null?void 0:Ae.message)||Ae)}}})).then(Se=>{if(!D)return;const Ae={},$e={};for(const Te of Se)Te.data?Ae[Te.courseId]=Te.data:$e[Te.courseId]=Te.error;Z(Ae),F($e),$(!1)}),()=>{D=!1,M.abort()}},[]),me.useEffect(()=>{c(kd(window.location.pathname,q,le==null?void 0:le.map(M=>M.id)))},[q,le]),In("designlab:students",oh);const[Pe,we]=In("designlab:journal-submissions",dy);me.useEffect(()=>{document.documentElement.dataset.theme=m},[m]),me.useEffect(()=>{Ny(k,rs)},[k]);function oe(M,D){!rs.some(Q=>Q.id===M)||!$d(D)||C(Q=>({...Q&&typeof Q=="object"?Q:{},[M]:D.toUpperCase()}))}function Fe(M){C(D=>{const Q={...D&&typeof D=="object"?D:{}};return delete Q[M],Q})}me.useEffect(()=>{var D;l.page==="course"&&f(l.courseId);const M=l.page==="course"?(D=kr(l.courseId))==null?void 0:D.label:l.page==="admin"?"Admin Dashboard":l.page==="teacher"?"Teacher Dashboard":l.page==="grades"?"Grades":l.page==="journals"?"Weekly Journals":l.page==="challenges"?"Challenge Bank":l.page==="challenge"?"Coding Challenge":"Your Playgrounds";document.title=`${M||"Playground"} | Ms. Whitby's Playground — React Lab`},[l.page,l.courseId,f]),me.useEffect(()=>{const M=()=>c(kd(window.location.pathname,q,le==null?void 0:le.map(D=>D.id)));return window.addEventListener("popstate",M),window.addEventListener("hashchange",M),()=>{window.removeEventListener("popstate",M),window.removeEventListener("hashchange",M)}},[q,le]);const re=me.useCallback(M=>{window.location.pathname!==M&&window.history.pushState({},"",M),c(kd(window.location.pathname,q,le==null?void 0:le.map(D=>D.id))),window.scrollTo({top:0,behavior:"auto"})},[q,le]);function be(M,D){if(!M)return re(Ql());f(M),re(pc(M,D))}function L(M,D,Q=null){re(Im(M,D,Q))}function ee(M){M==="teacher"?re(xf()):M==="admin"?re(ev()):M==="journals"?re(tv()):M==="grades"?re(nv()):M==="challenges"?re(nl()):M==="course"?be(l.page==="course"?l.courseId:d):re(Ql())}const X=l.page,A=l.courseId||d;return u.jsxs("div",{className:"app-shell",children:[u.jsx(Rv,{sidebarOpen:w,onToggleSidebar:()=>S(!w),onHome:()=>re(Ql()),theme:m,setTheme:y,readOnlyMode:tl,accountLabel:(P=T.user)==null?void 0:P.handle}),u.jsxs("div",{className:ga("app-layout",!w&&"sidebar-closed"),children:[u.jsx(Ov,{open:w,page:X,courseId:A,lessonId:l.page==="course"?l.lessonId:null,setPage:ee,openCourse:be,completedLessons:H,assignments:Y,grades:N,availableCourses:q,readOnlyMode:tl,onOpenProject:L}),u.jsxs("main",{className:"main-panel",children:[u.jsxs("section",{className:"cs1-integration-notice",role:"status",children:[u.jsx("strong",{children:"Computer Science I · read-only integration test"}),u.jsx("span",{children:T.status==="loading"?"Checking your existing Playground session…":T.status==="signed-in"?"Signed in as "+T.user.handle+" · Your own verified grades are shown.":T.status==="signed-out"?"Sign in on the current Playground to view your existing results.":T.message||"Could not verify your existing session."}),u.jsx("a",{href:"/playground/",children:"Open current Playground"})]}),["home","course","grades","teacher","admin","challenges","challenge"].includes(X)?X==="home"?u.jsx(Wv,{availableCourses:q,completedLessons:H,openCourse:be,openTeacher:()=>re(xf()),openChallenges:()=>re(nl()),readOnlyMode:tl}):X==="course"?u.jsx(A0,{courseId:l.courseId,lessonId:l.lessonId,projectId:l.projectId,projectStepId:l.stepId,availableCourses:q,openCourse:be,openProject:L,openChallenges:M=>re(nl(M)),completedLessons:H,assignments:Y,grades:N,readOnlyMode:tl,onToggleLessonComplete:void 0,courseColors:k,onSetCourseColor:oe,onResetCourseColor:Fe},l.courseId):X==="grades"?u.jsx(o1,{grades:N,assignments:Y,completedLessons:H,readOnlyMode:tl,weeklyPoints:T.weeklyPoints,accountStatus:T.status}):X==="challenges"?u.jsx(l1,{grades:N,filterCourse:l.filterCourse,onSelect:M=>re(wh(M)),onBrowseCourse:M=>re(nl(M)),catalog:le,pythonOnly:tl,graphicalPilot:!!ce,loading:B,error:O["computer-science-1"]}):X==="challenge"?ce&&l.challengeId===gc&&(le!=null&&le.some(M=>M.id===gc&&M.source==="signal-relay-pilot"))?u.jsx(g1,{data:ce,onBack:()=>re(nl())},l.challengeId):u.jsx(c1,{challengeId:l.challengeId,grades:N,onBack:()=>{var M;return re(((M=le==null?void 0:le.find(D=>D.id===l.challengeId))==null?void 0:M.kind)==="lesson"?pc("computer-science-1"):nl())},publishedChallenge:le==null?void 0:le.find(M=>M.id===l.challengeId),pythonOnly:tl},l.challengeId):X==="journals"?u.jsx(bw,{submissions:Pe,setSubmissions:we}):X==="teacher"?u.jsx(tw,{}):X==="admin"?u.jsx(vw,{}):B?u.jsxs("div",{className:"main-content route-not-found",role:"status",children:[u.jsx("h1",{children:"Loading published course materials…"}),u.jsx("p",{children:"The lesson and project links will appear once the course catalogs are loaded."})]}):u.jsxs("div",{className:"main-content route-not-found",children:[u.jsx("div",{className:"eyebrow",children:"Link not found"}),u.jsx("h1",{children:"That playground page doesn't exist."}),u.jsx("p",{children:"Check the link or return to the list of playgrounds."}),u.jsx("button",{className:"btn primary",onClick:()=>re(Ql()),children:"See all playgrounds"})]}):u.jsxs("div",{className:"main-content",children:[u.jsx("h1",{children:"Not enabled in this test build"}),u.jsx("p",{children:"Teacher tools, journals, challenges, and submissions remain in the current Playground until their permissions and data are integrated."}),u.jsx("a",{href:"/playground/",children:"Return to current Playground"})]})]})]}),u.jsx(Dv,{})]})}sy.createRoot(document.getElementById("root")).render(u.jsx(Zg.StrictMode,{children:u.jsx(y1,{})}));
