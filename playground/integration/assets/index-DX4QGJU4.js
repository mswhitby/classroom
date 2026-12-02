var Vg=Object.defineProperty;var Jg=(l,c,d)=>c in l?Vg(l,c,{enumerable:!0,configurable:!0,writable:!0,value:d}):l[c]=d;var an=(l,c,d)=>Jg(l,typeof c!="symbol"?c+"":c,d);(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))f(m);new MutationObserver(m=>{for(const y of m)if(y.type==="childList")for(const k of y.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function d(m){const y={};return m.integrity&&(y.integrity=m.integrity),m.referrerPolicy&&(y.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?y.credentials="include":m.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function f(m){if(m.ep)return;m.ep=!0;const y=d(m);fetch(m.href,y)}})();function Nm(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var zp={exports:{}},Qu={},Fp={exports:{}},Et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lf;function Xg(){if(lf)return Et;lf=1;var l=Symbol.for("react.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),k=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),M=Symbol.iterator;function j(O){return O===null||typeof O!="object"?null:(O=M&&O[M]||O["@@iterator"],typeof O=="function"?O:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},W=Object.assign,$={};function Z(O,X,be){this.props=O,this.context=X,this.refs=$,this.updater=be||U}Z.prototype.isReactComponent={},Z.prototype.setState=function(O,X){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,X,"setState")},Z.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function A(){}A.prototype=Z.prototype;function F(O,X,be){this.props=O,this.context=X,this.refs=$,this.updater=be||U}var B=F.prototype=new A;B.constructor=F,W(B,Z.prototype),B.isPureReactComponent=!0;var K=Array.isArray,q=Object.prototype.hasOwnProperty,ue={current:null},J={key:!0,ref:!0,__self:!0,__source:!0};function le(O,X,be){var Te,Ue={},Ne=null,Oe=null;if(X!=null)for(Te in X.ref!==void 0&&(Oe=X.ref),X.key!==void 0&&(Ne=""+X.key),X)q.call(X,Te)&&!J.hasOwnProperty(Te)&&(Ue[Te]=X[Te]);var $e=arguments.length-2;if($e===1)Ue.children=be;else if(1<$e){for(var Ie=Array($e),nt=0;nt<$e;nt++)Ie[nt]=arguments[nt+2];Ue.children=Ie}if(O&&O.defaultProps)for(Te in $e=O.defaultProps,$e)Ue[Te]===void 0&&(Ue[Te]=$e[Te]);return{$$typeof:l,type:O,key:Ne,ref:Oe,props:Ue,_owner:ue.current}}function Ce(O,X){return{$$typeof:l,type:O.type,key:X,ref:O.ref,props:O.props,_owner:O._owner}}function Se(O){return typeof O=="object"&&O!==null&&O.$$typeof===l}function oe(O){var X={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(be){return X[be]})}var Fe=/\/+/g;function ne(O,X){return typeof O=="object"&&O!==null&&O.key!=null?oe(""+O.key):X.toString(36)}function we(O,X,be,Te,Ue){var Ne=typeof O;(Ne==="undefined"||Ne==="boolean")&&(O=null);var Oe=!1;if(O===null)Oe=!0;else switch(Ne){case"string":case"number":Oe=!0;break;case"object":switch(O.$$typeof){case l:case c:Oe=!0}}if(Oe)return Oe=O,Ue=Ue(Oe),O=Te===""?"."+ne(Oe,0):Te,K(Ue)?(be="",O!=null&&(be=O.replace(Fe,"$&/")+"/"),we(Ue,X,be,"",function(nt){return nt})):Ue!=null&&(Se(Ue)&&(Ue=Ce(Ue,be+(!Ue.key||Oe&&Oe.key===Ue.key?"":(""+Ue.key).replace(Fe,"$&/")+"/")+O)),X.push(Ue)),1;if(Oe=0,Te=Te===""?".":Te+":",K(O))for(var $e=0;$e<O.length;$e++){Ne=O[$e];var Ie=Te+ne(Ne,$e);Oe+=we(Ne,X,be,Ie,Ue)}else if(Ie=j(O),typeof Ie=="function")for(O=Ie.call(O),$e=0;!(Ne=O.next()).done;)Ne=Ne.value,Ie=Te+ne(Ne,$e++),Oe+=we(Ne,X,be,Ie,Ue);else if(Ne==="object")throw X=String(O),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.");return Oe}function P(O,X,be){if(O==null)return O;var Te=[],Ue=0;return we(O,Te,"","",function(Ne){return X.call(be,Ne,Ue++)}),Te}function ee(O){if(O._status===-1){var X=O._result;X=X(),X.then(function(be){(O._status===0||O._status===-1)&&(O._status=1,O._result=be)},function(be){(O._status===0||O._status===-1)&&(O._status=2,O._result=be)}),O._status===-1&&(O._status=0,O._result=X)}if(O._status===1)return O._result.default;throw O._result}var Q={current:null},L={transition:null},D={ReactCurrentDispatcher:Q,ReactCurrentBatchConfig:L,ReactCurrentOwner:ue};function z(){throw Error("act(...) is not supported in production builds of React.")}return Et.Children={map:P,forEach:function(O,X,be){P(O,function(){X.apply(this,arguments)},be)},count:function(O){var X=0;return P(O,function(){X++}),X},toArray:function(O){return P(O,function(X){return X})||[]},only:function(O){if(!Se(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Et.Component=Z,Et.Fragment=d,Et.Profiler=m,Et.PureComponent=F,Et.StrictMode=f,Et.Suspense=w,Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D,Et.act=z,Et.cloneElement=function(O,X,be){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var Te=W({},O.props),Ue=O.key,Ne=O.ref,Oe=O._owner;if(X!=null){if(X.ref!==void 0&&(Ne=X.ref,Oe=ue.current),X.key!==void 0&&(Ue=""+X.key),O.type&&O.type.defaultProps)var $e=O.type.defaultProps;for(Ie in X)q.call(X,Ie)&&!J.hasOwnProperty(Ie)&&(Te[Ie]=X[Ie]===void 0&&$e!==void 0?$e[Ie]:X[Ie])}var Ie=arguments.length-2;if(Ie===1)Te.children=be;else if(1<Ie){$e=Array(Ie);for(var nt=0;nt<Ie;nt++)$e[nt]=arguments[nt+2];Te.children=$e}return{$$typeof:l,type:O.type,key:Ue,ref:Ne,props:Te,_owner:Oe}},Et.createContext=function(O){return O={$$typeof:k,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:y,_context:O},O.Consumer=O},Et.createElement=le,Et.createFactory=function(O){var X=le.bind(null,O);return X.type=O,X},Et.createRef=function(){return{current:null}},Et.forwardRef=function(O){return{$$typeof:C,render:O}},Et.isValidElement=Se,Et.lazy=function(O){return{$$typeof:N,_payload:{_status:-1,_result:O},_init:ee}},Et.memo=function(O,X){return{$$typeof:S,type:O,compare:X===void 0?null:X}},Et.startTransition=function(O){var X=L.transition;L.transition={};try{O()}finally{L.transition=X}},Et.unstable_act=z,Et.useCallback=function(O,X){return Q.current.useCallback(O,X)},Et.useContext=function(O){return Q.current.useContext(O)},Et.useDebugValue=function(){},Et.useDeferredValue=function(O){return Q.current.useDeferredValue(O)},Et.useEffect=function(O,X){return Q.current.useEffect(O,X)},Et.useId=function(){return Q.current.useId()},Et.useImperativeHandle=function(O,X,be){return Q.current.useImperativeHandle(O,X,be)},Et.useInsertionEffect=function(O,X){return Q.current.useInsertionEffect(O,X)},Et.useLayoutEffect=function(O,X){return Q.current.useLayoutEffect(O,X)},Et.useMemo=function(O,X){return Q.current.useMemo(O,X)},Et.useReducer=function(O,X,be){return Q.current.useReducer(O,X,be)},Et.useRef=function(O){return Q.current.useRef(O)},Et.useState=function(O){return Q.current.useState(O)},Et.useSyncExternalStore=function(O,X,be){return Q.current.useSyncExternalStore(O,X,be)},Et.useTransition=function(){return Q.current.useTransition()},Et.version="18.3.1",Et}var uf;function vh(){return uf||(uf=1,Fp.exports=Xg()),Fp.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cf;function Qg(){if(cf)return Qu;cf=1;var l=vh(),c=Symbol.for("react.element"),d=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,m=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y={key:!0,ref:!0,__self:!0,__source:!0};function k(C,w,S){var N,M={},j=null,U=null;S!==void 0&&(j=""+S),w.key!==void 0&&(j=""+w.key),w.ref!==void 0&&(U=w.ref);for(N in w)f.call(w,N)&&!y.hasOwnProperty(N)&&(M[N]=w[N]);if(C&&C.defaultProps)for(N in w=C.defaultProps,w)M[N]===void 0&&(M[N]=w[N]);return{$$typeof:c,type:C,key:j,ref:U,props:M,_owner:m.current}}return Qu.Fragment=d,Qu.jsx=k,Qu.jsxs=k,Qu}var df;function Zg(){return df||(df=1,zp.exports=Qg()),zp.exports}var u=Zg(),fe=vh();const ey=Nm(fe);var jd={},Wp={exports:{}},si={},Hp={exports:{}},Bp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pf;function ty(){return pf||(pf=1,(function(l){function c(L,D){var z=L.length;L.push(D);e:for(;0<z;){var O=z-1>>>1,X=L[O];if(0<m(X,D))L[O]=D,L[z]=X,z=O;else break e}}function d(L){return L.length===0?null:L[0]}function f(L){if(L.length===0)return null;var D=L[0],z=L.pop();if(z!==D){L[0]=z;e:for(var O=0,X=L.length,be=X>>>1;O<be;){var Te=2*(O+1)-1,Ue=L[Te],Ne=Te+1,Oe=L[Ne];if(0>m(Ue,z))Ne<X&&0>m(Oe,Ue)?(L[O]=Oe,L[Ne]=z,O=Ne):(L[O]=Ue,L[Te]=z,O=Te);else if(Ne<X&&0>m(Oe,z))L[O]=Oe,L[Ne]=z,O=Ne;else break e}}return D}function m(L,D){var z=L.sortIndex-D.sortIndex;return z!==0?z:L.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var y=performance;l.unstable_now=function(){return y.now()}}else{var k=Date,C=k.now();l.unstable_now=function(){return k.now()-C}}var w=[],S=[],N=1,M=null,j=3,U=!1,W=!1,$=!1,Z=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function B(L){for(var D=d(S);D!==null;){if(D.callback===null)f(S);else if(D.startTime<=L)f(S),D.sortIndex=D.expirationTime,c(w,D);else break;D=d(S)}}function K(L){if($=!1,B(L),!W)if(d(w)!==null)W=!0,ee(q);else{var D=d(S);D!==null&&Q(K,D.startTime-L)}}function q(L,D){W=!1,$&&($=!1,A(le),le=-1),U=!0;var z=j;try{for(B(D),M=d(w);M!==null&&(!(M.expirationTime>D)||L&&!oe());){var O=M.callback;if(typeof O=="function"){M.callback=null,j=M.priorityLevel;var X=O(M.expirationTime<=D);D=l.unstable_now(),typeof X=="function"?M.callback=X:M===d(w)&&f(w),B(D)}else f(w);M=d(w)}if(M!==null)var be=!0;else{var Te=d(S);Te!==null&&Q(K,Te.startTime-D),be=!1}return be}finally{M=null,j=z,U=!1}}var ue=!1,J=null,le=-1,Ce=5,Se=-1;function oe(){return!(l.unstable_now()-Se<Ce)}function Fe(){if(J!==null){var L=l.unstable_now();Se=L;var D=!0;try{D=J(!0,L)}finally{D?ne():(ue=!1,J=null)}}else ue=!1}var ne;if(typeof F=="function")ne=function(){F(Fe)};else if(typeof MessageChannel<"u"){var we=new MessageChannel,P=we.port2;we.port1.onmessage=Fe,ne=function(){P.postMessage(null)}}else ne=function(){Z(Fe,0)};function ee(L){J=L,ue||(ue=!0,ne())}function Q(L,D){le=Z(function(){L(l.unstable_now())},D)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(L){L.callback=null},l.unstable_continueExecution=function(){W||U||(W=!0,ee(q))},l.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ce=0<L?Math.floor(1e3/L):5},l.unstable_getCurrentPriorityLevel=function(){return j},l.unstable_getFirstCallbackNode=function(){return d(w)},l.unstable_next=function(L){switch(j){case 1:case 2:case 3:var D=3;break;default:D=j}var z=j;j=D;try{return L()}finally{j=z}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(L,D){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var z=j;j=L;try{return D()}finally{j=z}},l.unstable_scheduleCallback=function(L,D,z){var O=l.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?O+z:O):z=O,L){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=z+X,L={id:N++,callback:D,priorityLevel:L,startTime:z,expirationTime:X,sortIndex:-1},z>O?(L.sortIndex=z,c(S,L),d(w)===null&&L===d(S)&&($?(A(le),le=-1):$=!0,Q(K,z-O))):(L.sortIndex=X,c(w,L),W||U||(W=!0,ee(q))),L},l.unstable_shouldYield=oe,l.unstable_wrapCallback=function(L){var D=j;return function(){var z=j;j=D;try{return L.apply(this,arguments)}finally{j=z}}}})(Bp)),Bp}var hf;function ny(){return hf||(hf=1,Hp.exports=ty()),Hp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ff;function ry(){if(ff)return si;ff=1;var l=vh(),c=ny();function d(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,m={};function y(t,r){k(t,r),k(t+"Capture",r)}function k(t,r){for(m[t]=r,t=0;t<r.length;t++)f.add(r[t])}var C=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),w=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},M={};function j(t){return w.call(M,t)?!0:w.call(N,t)?!1:S.test(t)?M[t]=!0:(N[t]=!0,!1)}function U(t,r,o,p){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return p?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function W(t,r,o,p){if(r===null||typeof r>"u"||U(t,r,o,p))return!0;if(p)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function $(t,r,o,p,g,x,I){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=p,this.attributeNamespace=g,this.mustUseProperty=o,this.propertyName=t,this.type=r,this.sanitizeURL=x,this.removeEmptyString=I}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Z[t]=new $(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];Z[r]=new $(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){Z[t]=new $(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Z[t]=new $(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Z[t]=new $(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){Z[t]=new $(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){Z[t]=new $(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){Z[t]=new $(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){Z[t]=new $(t,5,!1,t.toLowerCase(),null,!1,!1)});var A=/[\-:]([a-z])/g;function F(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(A,F);Z[r]=new $(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(A,F);Z[r]=new $(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(A,F);Z[r]=new $(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){Z[t]=new $(t,1,!1,t.toLowerCase(),null,!1,!1)}),Z.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){Z[t]=new $(t,1,!1,t.toLowerCase(),null,!0,!0)});function B(t,r,o,p){var g=Z.hasOwnProperty(r)?Z[r]:null;(g!==null?g.type!==0:p||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(W(r,o,g,p)&&(o=null),p||g===null?j(r)&&(o===null?t.removeAttribute(r):t.setAttribute(r,""+o)):g.mustUseProperty?t[g.propertyName]=o===null?g.type===3?!1:"":o:(r=g.attributeName,p=g.attributeNamespace,o===null?t.removeAttribute(r):(g=g.type,o=g===3||g===4&&o===!0?"":""+o,p?t.setAttributeNS(p,r,o):t.setAttribute(r,o))))}var K=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),ue=Symbol.for("react.portal"),J=Symbol.for("react.fragment"),le=Symbol.for("react.strict_mode"),Ce=Symbol.for("react.profiler"),Se=Symbol.for("react.provider"),oe=Symbol.for("react.context"),Fe=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),we=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),Q=Symbol.for("react.offscreen"),L=Symbol.iterator;function D(t){return t===null||typeof t!="object"?null:(t=L&&t[L]||t["@@iterator"],typeof t=="function"?t:null)}var z=Object.assign,O;function X(t){if(O===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);O=r&&r[1]||""}return`
`+O+t}var be=!1;function Te(t,r){if(!t||be)return"";be=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ye){var p=ye}Reflect.construct(t,[],r)}else{try{r.call()}catch(ye){p=ye}t.call(r.prototype)}else{try{throw Error()}catch(ye){p=ye}t()}}catch(ye){if(ye&&p&&typeof ye.stack=="string"){for(var g=ye.stack.split(`
`),x=p.stack.split(`
`),I=g.length-1,V=x.length-1;1<=I&&0<=V&&g[I]!==x[V];)V--;for(;1<=I&&0<=V;I--,V--)if(g[I]!==x[V]){if(I!==1||V!==1)do if(I--,V--,0>V||g[I]!==x[V]){var te=`
`+g[I].replace(" at new "," at ");return t.displayName&&te.includes("<anonymous>")&&(te=te.replace("<anonymous>",t.displayName)),te}while(1<=I&&0<=V);break}}}finally{be=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?X(t):""}function Ue(t){switch(t.tag){case 5:return X(t.type);case 16:return X("Lazy");case 13:return X("Suspense");case 19:return X("SuspenseList");case 0:case 2:case 15:return t=Te(t.type,!1),t;case 11:return t=Te(t.type.render,!1),t;case 1:return t=Te(t.type,!0),t;default:return""}}function Ne(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case J:return"Fragment";case ue:return"Portal";case Ce:return"Profiler";case le:return"StrictMode";case ne:return"Suspense";case we:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case oe:return(t.displayName||"Context")+".Consumer";case Se:return(t._context.displayName||"Context")+".Provider";case Fe:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return r=t.displayName||null,r!==null?r:Ne(t.type)||"Memo";case ee:r=t._payload,t=t._init;try{return Ne(t(r))}catch{}}return null}function Oe(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ne(r);case 8:return r===le?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function $e(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function nt(t){var r=Ie(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),p=""+t[r];if(!t.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var g=o.get,x=o.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return g.call(this)},set:function(I){p=""+I,x.call(this,I)}}),Object.defineProperty(t,r,{enumerable:o.enumerable}),{getValue:function(){return p},setValue:function(I){p=""+I},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Ve(t){t._valueTracker||(t._valueTracker=nt(t))}function zt(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var o=r.getValue(),p="";return t&&(p=Ie(t)?t.checked?"true":"false":t.value),t=p,t!==o?(r.setValue(t),!0):!1}function Gt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Bt(t,r){var o=r.checked;return z({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function on(t,r){var o=r.defaultValue==null?"":r.defaultValue,p=r.checked!=null?r.checked:r.defaultChecked;o=$e(r.value!=null?r.value:o),t._wrapperState={initialChecked:p,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function kt(t,r){r=r.checked,r!=null&&B(t,"checked",r,!1)}function lt(t,r){kt(t,r);var o=$e(r.value),p=r.type;if(o!=null)p==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(p==="submit"||p==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?Xe(t,r.type,o):r.hasOwnProperty("defaultValue")&&Xe(t,r.type,$e(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function at(t,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var p=r.type;if(!(p!=="submit"&&p!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,o||r===t.value||(t.value=r),t.defaultValue=r}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Xe(t,r,o){(r!=="number"||Gt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var We=Array.isArray;function Ge(t,r,o,p){if(t=t.options,r){r={};for(var g=0;g<o.length;g++)r["$"+o[g]]=!0;for(o=0;o<t.length;o++)g=r.hasOwnProperty("$"+t[o].value),t[o].selected!==g&&(t[o].selected=g),g&&p&&(t[o].defaultSelected=!0)}else{for(o=""+$e(o),r=null,g=0;g<t.length;g++){if(t[g].value===o){t[g].selected=!0,p&&(t[g].defaultSelected=!0);return}r!==null||t[g].disabled||(r=t[g])}r!==null&&(r.selected=!0)}}function ce(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(d(91));return z({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function je(t,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(d(92));if(We(o)){if(1<o.length)throw Error(d(93));o=o[0]}r=o}r==null&&(r=""),o=r}t._wrapperState={initialValue:$e(o)}}function ge(t,r){var o=$e(r.value),p=$e(r.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),r.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),p!=null&&(t.defaultValue=""+p)}function pt(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function Ke(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ut(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?Ke(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tt,Ct=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,p,g){MSApp.execUnsafeLocalFunction(function(){return t(r,o,p,g)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(tt=tt||document.createElement("div"),tt.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=tt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function yt(t,r){if(r){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=r;return}}t.textContent=r}var $t={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Tn=["Webkit","ms","Moz","O"];Object.keys($t).forEach(function(t){Tn.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),$t[r]=$t[t]})});function Zn(t,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||$t.hasOwnProperty(t)&&$t[t]?(""+r).trim():r+"px"}function Ar(t,r){t=t.style;for(var o in r)if(r.hasOwnProperty(o)){var p=o.indexOf("--")===0,g=Zn(o,r[o],p);o==="float"&&(o="cssFloat"),p?t.setProperty(o,g):t[o]=g}}var Rr=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bi(t,r){if(r){if(Rr[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(d(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(d(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(d(61))}if(r.style!=null&&typeof r.style!="object")throw Error(d(62))}}function St(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ir=null;function it(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fr=null,en=null,Dt=null;function Yt(t){if(t=fn(t)){if(typeof fr!="function")throw Error(d(280));var r=t.stateNode;r&&(r=bn(r),fr(t.stateNode,t.type,r))}}function er(t){en?Dt?Dt.push(t):Dt=[t]:en=t}function In(){if(en){var t=en,r=Dt;if(Dt=en=null,Yt(t),r)for(t=0;t<r.length;t++)Yt(r[t])}}function yn(t,r){return t(r)}function Jt(){}var mr=!1;function ln(t,r,o){if(mr)return t(r,o);mr=!0;try{return yn(t,r,o)}finally{mr=!1,(en!==null||Dt!==null)&&(Jt(),In())}}function gr(t,r){var o=t.stateNode;if(o===null)return null;var p=bn(o);if(p===null)return null;o=p[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(p=!p.disabled)||(t=t.type,p=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!p;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(d(231,r,typeof o));return o}var wi=!1;if(C)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){wi=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{wi=!1}function wa(t,r,o,p,g,x,I,V,te){var ye=Array.prototype.slice.call(arguments,3);try{r.apply(o,ye)}catch(Re){this.onError(Re)}}var Or=!1,Gr=null,Dr=!1,vn=null,On={onError:function(t){Or=!0,Gr=t}};function Yr(t,r,o,p,g,x,I,V,te){Or=!1,Gr=null,wa.apply(On,arguments)}function Fs(t,r,o,p,g,x,I,V,te){if(Yr.apply(this,arguments),Or){if(Or){var ye=Gr;Or=!1,Gr=null}else throw Error(d(198));Dr||(Dr=!0,vn=ye)}}function Dn(t){var r=t,o=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(o=r.return),t=r.return;while(t)}return r.tag===3?o:null}function ka(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function ai(t){if(Dn(t)!==t)throw Error(d(188))}function Mr(t){var r=t.alternate;if(!r){if(r=Dn(t),r===null)throw Error(d(188));return r!==t?null:t}for(var o=t,p=r;;){var g=o.return;if(g===null)break;var x=g.alternate;if(x===null){if(p=g.return,p!==null){o=p;continue}break}if(g.child===x.child){for(x=g.child;x;){if(x===o)return ai(g),t;if(x===p)return ai(g),r;x=x.sibling}throw Error(d(188))}if(o.return!==p.return)o=g,p=x;else{for(var I=!1,V=g.child;V;){if(V===o){I=!0,o=g,p=x;break}if(V===p){I=!0,p=g,o=x;break}V=V.sibling}if(!I){for(V=x.child;V;){if(V===o){I=!0,o=x,p=g;break}if(V===p){I=!0,p=x,o=g;break}V=V.sibling}if(!I)throw Error(d(189))}}if(o.alternate!==p)throw Error(d(190))}if(o.tag!==3)throw Error(d(188));return o.stateNode.current===o?t:r}function sr(t){return t=Mr(t),t!==null?ki(t):null}function ki(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=ki(t);if(r!==null)return r;t=t.sibling}return null}var Fi=c.unstable_scheduleCallback,jr=c.unstable_cancelCallback,Si=c.unstable_shouldYield,us=c.unstable_requestPaint,mt=c.unstable_now,oi=c.unstable_getCurrentPriorityLevel,zr=c.unstable_ImmediatePriority,Xt=c.unstable_UserBlockingPriority,Qe=c.unstable_NormalPriority,Tr=c.unstable_LowPriority,Wi=c.unstable_IdlePriority,Mn=null,E=null;function G(t){if(E&&typeof E.onCommitFiberRoot=="function")try{E.onCommitFiberRoot(Mn,t,void 0,(t.current.flags&128)===128)}catch{}}var xe=Math.clz32?Math.clz32:qe,Pe=Math.log,he=Math.LN2;function qe(t){return t>>>=0,t===0?32:31-(Pe(t)/he|0)|0}var jt=64,Ut=4194304;function hn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fr(t,r){var o=t.pendingLanes;if(o===0)return 0;var p=0,g=t.suspendedLanes,x=t.pingedLanes,I=o&268435455;if(I!==0){var V=I&~g;V!==0?p=hn(V):(x&=I,x!==0&&(p=hn(x)))}else I=o&~g,I!==0?p=hn(I):x!==0&&(p=hn(x));if(p===0)return 0;if(r!==0&&r!==p&&(r&g)===0&&(g=p&-p,x=r&-r,g>=x||g===16&&(x&4194240)!==0))return r;if((p&4)!==0&&(p|=o&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=p;0<r;)o=31-xe(r),g=1<<o,p|=t[o],r&=~g;return p}function cs(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(t,r){for(var o=t.suspendedLanes,p=t.pingedLanes,g=t.expirationTimes,x=t.pendingLanes;0<x;){var I=31-xe(x),V=1<<I,te=g[I];te===-1?((V&o)===0||(V&p)!==0)&&(g[I]=cs(V,r)):te<=r&&(t.expiredLanes|=V),x&=~V}}function go(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function yo(){var t=jt;return jt<<=1,(jt&4194240)===0&&(jt=64),t}function ds(t){for(var r=[],o=0;31>o;o++)r.push(t);return r}function tr(t,r,o){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-xe(r),t[r]=o}function Sa(t,r){var o=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var p=t.eventTimes;for(t=t.expirationTimes;0<o;){var g=31-xe(o),x=1<<g;r[g]=0,p[g]=-1,t[g]=-1,o&=~x}}function Ws(t,r){var o=t.entangledLanes|=r;for(t=t.entanglements;o;){var p=31-xe(o),g=1<<p;g&r|t[p]&r&&(t[p]|=r),o&=~g}}var Pt=0;function _a(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var vo,ps,Ca,xo,ja,Hi=!1,Bi=[],Vr=null,li=null,Yn=null,Hs=new Map,Ui=new Map,ar=[],hs="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qi(t,r){switch(t){case"focusin":case"focusout":Vr=null;break;case"dragenter":case"dragleave":li=null;break;case"mouseover":case"mouseout":Yn=null;break;case"pointerover":case"pointerout":Hs.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ui.delete(r.pointerId)}}function ui(t,r,o,p,g,x){return t===null||t.nativeEvent!==x?(t={blockedOn:r,domEventName:o,eventSystemFlags:p,nativeEvent:x,targetContainers:[g]},r!==null&&(r=fn(r),r!==null&&ps(r)),t):(t.eventSystemFlags|=p,r=t.targetContainers,g!==null&&r.indexOf(g)===-1&&r.push(g),t)}function Jr(t,r,o,p,g){switch(r){case"focusin":return Vr=ui(Vr,t,r,o,p,g),!0;case"dragenter":return li=ui(li,t,r,o,p,g),!0;case"mouseover":return Yn=ui(Yn,t,r,o,p,g),!0;case"pointerover":var x=g.pointerId;return Hs.set(x,ui(Hs.get(x)||null,t,r,o,p,g)),!0;case"gotpointercapture":return x=g.pointerId,Ui.set(x,ui(Ui.get(x)||null,t,r,o,p,g)),!0}return!1}function fl(t){var r=En(t.target);if(r!==null){var o=Dn(r);if(o!==null){if(r=o.tag,r===13){if(r=ka(o),r!==null){t.blockedOn=r,ja(t.priority,function(){Ca(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fs(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var o=Na(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var p=new o.constructor(o.type,o);Ir=p,o.target.dispatchEvent(p),Ir=null}else return r=fn(o),r!==null&&ps(r),t.blockedOn=o,!1;r.shift()}return!0}function ms(t,r,o){fs(t)&&o.delete(r)}function ru(){Hi=!1,Vr!==null&&fs(Vr)&&(Vr=null),li!==null&&fs(li)&&(li=null),Yn!==null&&fs(Yn)&&(Yn=null),Hs.forEach(ms),Ui.forEach(ms)}function $i(t,r){t.blockedOn===r&&(t.blockedOn=null,Hi||(Hi=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,ru)))}function Xr(t){function r(g){return $i(g,t)}if(0<Bi.length){$i(Bi[0],t);for(var o=1;o<Bi.length;o++){var p=Bi[o];p.blockedOn===t&&(p.blockedOn=null)}}for(Vr!==null&&$i(Vr,t),li!==null&&$i(li,t),Yn!==null&&$i(Yn,t),Hs.forEach(r),Ui.forEach(r),o=0;o<ar.length;o++)p=ar[o],p.blockedOn===t&&(p.blockedOn=null);for(;0<ar.length&&(o=ar[0],o.blockedOn===null);)fl(o),o.blockedOn===null&&ar.shift()}var ci=K.ReactCurrentBatchConfig,_i=!0;function bo(t,r,o,p){var g=Pt,x=ci.transition;ci.transition=null;try{Pt=1,Ta(t,r,o,p)}finally{Pt=g,ci.transition=x}}function wo(t,r,o,p){var g=Pt,x=ci.transition;ci.transition=null;try{Pt=4,Ta(t,r,o,p)}finally{Pt=g,ci.transition=x}}function Ta(t,r,o,p){if(_i){var g=Na(t,r,o,p);if(g===null)vu(t,r,p,Ki,o),qi(t,p);else if(Jr(g,t,r,o,p))p.stopPropagation();else if(qi(t,p),r&4&&-1<hs.indexOf(t)){for(;g!==null;){var x=fn(g);if(x!==null&&vo(x),x=Na(t,r,o,p),x===null&&vu(t,r,p,Ki,o),x===g)break;g=x}g!==null&&p.stopPropagation()}else vu(t,r,p,null,o)}}var Ki=null;function Na(t,r,o,p){if(Ki=null,t=it(p),t=En(t),t!==null)if(r=Dn(t),r===null)t=null;else if(o=r.tag,o===13){if(t=ka(r),t!==null)return t;t=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return Ki=t,null}function ko(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(oi()){case zr:return 1;case Xt:return 4;case Qe:case Tr:return 16;case Wi:return 536870912;default:return 16}default:return 16}}var xn=null,Bs=null,gs=null;function Ea(){if(gs)return gs;var t,r=Bs,o=r.length,p,g="value"in xn?xn.value:xn.textContent,x=g.length;for(t=0;t<o&&r[t]===g[t];t++);var I=o-t;for(p=1;p<=I&&r[o-p]===g[x-p];p++);return gs=g.slice(t,1<p?1-p:void 0)}function ze(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function R(){return!0}function ie(){return!1}function de(t){function r(o,p,g,x,I){this._reactName=o,this._targetInst=g,this.type=p,this.nativeEvent=x,this.target=I,this.currentTarget=null;for(var V in t)t.hasOwnProperty(V)&&(o=t[V],this[V]=o?o(x):x[V]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?R:ie,this.isPropagationStopped=ie,this}return z(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=R)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=R)},persist:function(){},isPersistent:R}),r}var ke={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ye=de(ke),rt=z({},ke,{view:0,detail:0}),ft=de(rt),Ft,Wr,or,lr=z({},rt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:su,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==or&&(or&&t.type==="mousemove"?(Ft=t.screenX-or.screenX,Wr=t.screenY-or.screenY):Wr=Ft=0,or=t),Ft)},movementY:function(t){return"movementY"in t?t.movementY:Wr}}),di=de(lr),Nn=z({},lr,{dataTransfer:0}),Vn=de(Nn),Us=z({},rt,{relatedTarget:0}),iu=de(Us),Tc=z({},ke,{animationName:0,elapsedTime:0,pseudoElement:0}),ip=de(Tc),Nc=z({},ke,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ml=de(Nc),Pa=z({},ke,{data:0}),Ec=de(Pa),sp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ap={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},So={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zn(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=So[t])?!!r[t]:!1}function su(){return zn}var Pc=z({},rt,{key:function(t){if(t.key){var r=sp[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=ze(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ap[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:su,charCode:function(t){return t.type==="keypress"?ze(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ze(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_o=de(Pc),op=z({},lr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),au=de(op),lp=z({},rt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:su}),ou=de(lp),Lc=z({},ke,{propertyName:0,elapsedTime:0,pseudoElement:0}),up=de(Lc),cp=z({},lr,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ac=de(cp),Rc=[9,13,27,32],lu=C&&"CompositionEvent"in window,Gi=null;C&&"documentMode"in document&&(Gi=document.documentMode);var Yi=C&&"TextEvent"in window&&!Gi,Co=C&&(!lu||Gi&&8<Gi&&11>=Gi),gl=" ",uu=!1;function pi(t,r){switch(t){case"keyup":return Rc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ys(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function dp(t,r){switch(t){case"compositionend":return ys(r);case"keypress":return r.which!==32?null:(uu=!0,gl);case"textInput":return t=r.data,t===gl&&uu?null:t;default:return null}}function Ic(t,r){if(vs)return t==="compositionend"||!lu&&pi(t,r)?(t=Ea(),gs=Bs=xn=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Co&&r.locale!=="ko"?null:r.data;default:return null}}var pp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cu(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!pp[t.type]:r==="textarea"}function yl(t,r,o,p){er(p),r=Da(r,"onChange"),0<r.length&&(o=new Ye("onChange","change",null,o,p),t.push({event:o,listeners:r}))}var Ci=null,Nr=null;function Oc(t){Tl(t,0)}function jo(t){var r=_n(t);if(zt(r))return t}function hp(t,r){if(t==="change")return r}var Dc=!1;if(C){var du;if(C){var vl="oninput"in document;if(!vl){var pu=document.createElement("div");pu.setAttribute("oninput","return;"),vl=typeof pu.oninput=="function"}du=vl}else du=!1;Dc=du&&(!document.documentMode||9<document.documentMode)}function La(){Ci&&(Ci.detachEvent("onpropertychange",hu),Nr=Ci=null)}function hu(t){if(t.propertyName==="value"&&jo(Nr)){var r=[];yl(r,Nr,t,it(t)),ln(Oc,r)}}function Mc(t,r,o){t==="focusin"?(La(),Ci=r,Nr=o,Ci.attachEvent("onpropertychange",hu)):t==="focusout"&&La()}function fu(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jo(Nr)}function xl(t,r){if(t==="click")return jo(r)}function zc(t,r){if(t==="input"||t==="change")return jo(r)}function bl(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var Sn=typeof Object.is=="function"?Object.is:bl;function Aa(t,r){if(Sn(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var o=Object.keys(t),p=Object.keys(r);if(o.length!==p.length)return!1;for(p=0;p<o.length;p++){var g=o[p];if(!w.call(r,g)||!Sn(t[g],r[g]))return!1}return!0}function wl(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function kl(t,r){var o=wl(t);t=0;for(var p;o;){if(o.nodeType===3){if(p=t+o.textContent.length,t<=r&&p>=r)return{node:o,offset:r-t};t=p}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=wl(o)}}function mu(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?mu(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function gu(){for(var t=window,r=Gt();r instanceof t.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)t=r.contentWindow;else break;r=Gt(t.document)}return r}function To(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function fp(t){var r=gu(),o=t.focusedElem,p=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&mu(o.ownerDocument.documentElement,o)){if(p!==null&&To(o)){if(r=p.start,t=p.end,t===void 0&&(t=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(t,o.value.length);else if(t=(r=o.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var g=o.textContent.length,x=Math.min(p.start,g);p=p.end===void 0?x:Math.min(p.end,g),!t.extend&&x>p&&(g=p,p=x,x=g),g=kl(o,x);var I=kl(o,p);g&&I&&(t.rangeCount!==1||t.anchorNode!==g.node||t.anchorOffset!==g.offset||t.focusNode!==I.node||t.focusOffset!==I.offset)&&(r=r.createRange(),r.setStart(g.node,g.offset),t.removeAllRanges(),x>p?(t.addRange(r),t.extend(I.node,I.offset)):(r.setEnd(I.node,I.offset),t.addRange(r)))}}for(r=[],t=o;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)t=r[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var mp=C&&"documentMode"in document&&11>=document.documentMode,Ra=null,Vi=null,ji=null,xs=!1;function Sl(t,r,o){var p=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;xs||Ra==null||Ra!==Gt(p)||(p=Ra,"selectionStart"in p&&To(p)?p={start:p.selectionStart,end:p.selectionEnd}:(p=(p.ownerDocument&&p.ownerDocument.defaultView||window).getSelection(),p={anchorNode:p.anchorNode,anchorOffset:p.anchorOffset,focusNode:p.focusNode,focusOffset:p.focusOffset}),ji&&Aa(ji,p)||(ji=p,p=Da(Vi,"onSelect"),0<p.length&&(r=new Ye("onSelect","select",null,r,o),t.push({event:r,listeners:p}),r.target=Ra)))}function Ia(t,r){var o={};return o[t.toLowerCase()]=r.toLowerCase(),o["Webkit"+t]="webkit"+r,o["Moz"+t]="moz"+r,o}var qs={animationend:Ia("Animation","AnimationEnd"),animationiteration:Ia("Animation","AnimationIteration"),animationstart:Ia("Animation","AnimationStart"),transitionend:Ia("Transition","TransitionEnd")},No={},bs={};C&&(bs=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Ti(t){if(No[t])return No[t];if(!qs[t])return t;var r=qs[t],o;for(o in r)if(r.hasOwnProperty(o)&&o in bs)return No[t]=r[o];return t}var ur=Ti("animationend"),Ji=Ti("animationiteration"),Xi=Ti("animationstart"),Eo=Ti("transitionend"),Fc=new Map,yu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(t,r){Fc.set(t,r),y(r,[t])}for(var _l=0;_l<yu.length;_l++){var Po=yu[_l],Cl=Po.toLowerCase(),gp=Po[0].toUpperCase()+Po.slice(1);Qr(Cl,"on"+gp)}Qr(ur,"onAnimationEnd"),Qr(Ji,"onAnimationIteration"),Qr(Xi,"onAnimationStart"),Qr("dblclick","onDoubleClick"),Qr("focusin","onFocus"),Qr("focusout","onBlur"),Qr(Eo,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),y("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),y("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),y("onBeforeInput",["compositionend","keypress","textInput","paste"]),y("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),y("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wc=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function jl(t,r,o){var p=t.type||"unknown-event";t.currentTarget=o,Fs(p,r,void 0,t),t.currentTarget=null}function Tl(t,r){r=(r&4)!==0;for(var o=0;o<t.length;o++){var p=t[o],g=p.event;p=p.listeners;e:{var x=void 0;if(r)for(var I=p.length-1;0<=I;I--){var V=p[I],te=V.instance,ye=V.currentTarget;if(V=V.listener,te!==x&&g.isPropagationStopped())break e;jl(g,V,ye),x=te}else for(I=0;I<p.length;I++){if(V=p[I],te=V.instance,ye=V.currentTarget,V=V.listener,te!==x&&g.isPropagationStopped())break e;jl(g,V,ye),x=te}}}if(Dr)throw t=vn,Dr=!1,vn=null,t}function Wt(t,r){var o=r[xu];o===void 0&&(o=r[xu]=new Set);var p=t+"__bubble";o.has(p)||(Hc(r,t,2,!1),o.add(p))}function Oa(t,r,o){var p=0;r&&(p|=4),Hc(o,t,p,r)}var Lo="_reactListening"+Math.random().toString(36).slice(2);function ws(t){if(!t[Lo]){t[Lo]=!0,f.forEach(function(o){o!=="selectionchange"&&(Wc.has(o)||Oa(o,!1,t),Oa(o,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[Lo]||(r[Lo]=!0,Oa("selectionchange",!1,r))}}function Hc(t,r,o,p){switch(ko(r)){case 1:var g=bo;break;case 4:g=wo;break;default:g=Ta}o=g.bind(null,r,o,t),g=void 0,!wi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(g=!0),p?g!==void 0?t.addEventListener(r,o,{capture:!0,passive:g}):t.addEventListener(r,o,!0):g!==void 0?t.addEventListener(r,o,{passive:g}):t.addEventListener(r,o,!1)}function vu(t,r,o,p,g){var x=p;if((r&1)===0&&(r&2)===0&&p!==null)e:for(;;){if(p===null)return;var I=p.tag;if(I===3||I===4){var V=p.stateNode.containerInfo;if(V===g||V.nodeType===8&&V.parentNode===g)break;if(I===4)for(I=p.return;I!==null;){var te=I.tag;if((te===3||te===4)&&(te=I.stateNode.containerInfo,te===g||te.nodeType===8&&te.parentNode===g))return;I=I.return}for(;V!==null;){if(I=En(V),I===null)return;if(te=I.tag,te===5||te===6){p=x=I;continue e}V=V.parentNode}}p=p.return}ln(function(){var ye=x,Re=it(o),De=[];e:{var Le=Fc.get(t);if(Le!==void 0){var et=Ye,st=t;switch(t){case"keypress":if(ze(o)===0)break e;case"keydown":case"keyup":et=_o;break;case"focusin":st="focus",et=iu;break;case"focusout":st="blur",et=iu;break;case"beforeblur":case"afterblur":et=iu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=di;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Vn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=ou;break;case ur:case Ji:case Xi:et=ip;break;case Eo:et=up;break;case"scroll":et=ft;break;case"wheel":et=Ac;break;case"copy":case"cut":case"paste":et=ml;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=au}var ot=(r&4)!==0,$n=!ot&&t==="scroll",pe=ot?Le!==null?Le+"Capture":null:Le;ot=[];for(var se=ye,me;se!==null;){me=se;var Be=me.stateNode;if(me.tag===5&&Be!==null&&(me=Be,pe!==null&&(Be=gr(se,pe),Be!=null&&ot.push(Ao(se,Be,me)))),$n)break;se=se.return}0<ot.length&&(Le=new et(Le,st,null,o,Re),De.push({event:Le,listeners:ot}))}}if((r&7)===0){e:{if(Le=t==="mouseover"||t==="pointerover",et=t==="mouseout"||t==="pointerout",Le&&o!==Ir&&(st=o.relatedTarget||o.fromElement)&&(En(st)||st[es]))break e;if((et||Le)&&(Le=Re.window===Re?Re:(Le=Re.ownerDocument)?Le.defaultView||Le.parentWindow:window,et?(st=o.relatedTarget||o.toElement,et=ye,st=st?En(st):null,st!==null&&($n=Dn(st),st!==$n||st.tag!==5&&st.tag!==6)&&(st=null)):(et=null,st=ye),et!==st)){if(ot=di,Be="onMouseLeave",pe="onMouseEnter",se="mouse",(t==="pointerout"||t==="pointerover")&&(ot=au,Be="onPointerLeave",pe="onPointerEnter",se="pointer"),$n=et==null?Le:_n(et),me=st==null?Le:_n(st),Le=new ot(Be,se+"leave",et,o,Re),Le.target=$n,Le.relatedTarget=me,Be=null,En(Re)===ye&&(ot=new ot(pe,se+"enter",st,o,Re),ot.target=me,ot.relatedTarget=$n,Be=ot),$n=Be,et&&st)t:{for(ot=et,pe=st,se=0,me=ot;me;me=ks(me))se++;for(me=0,Be=pe;Be;Be=ks(Be))me++;for(;0<se-me;)ot=ks(ot),se--;for(;0<me-se;)pe=ks(pe),me--;for(;se--;){if(ot===pe||pe!==null&&ot===pe.alternate)break t;ot=ks(ot),pe=ks(pe)}ot=null}else ot=null;et!==null&&Ks(De,Le,et,ot,!1),st!==null&&$n!==null&&Ks(De,$n,st,ot,!0)}}e:{if(Le=ye?_n(ye):window,et=Le.nodeName&&Le.nodeName.toLowerCase(),et==="select"||et==="input"&&Le.type==="file")var dt=hp;else if(cu(Le))if(Dc)dt=zc;else{dt=fu;var vt=Mc}else(et=Le.nodeName)&&et.toLowerCase()==="input"&&(Le.type==="checkbox"||Le.type==="radio")&&(dt=xl);if(dt&&(dt=dt(t,ye))){yl(De,dt,o,Re);break e}vt&&vt(t,Le,ye),t==="focusout"&&(vt=Le._wrapperState)&&vt.controlled&&Le.type==="number"&&Xe(Le,"number",Le.value)}switch(vt=ye?_n(ye):window,t){case"focusin":(cu(vt)||vt.contentEditable==="true")&&(Ra=vt,Vi=ye,ji=null);break;case"focusout":ji=Vi=Ra=null;break;case"mousedown":xs=!0;break;case"contextmenu":case"mouseup":case"dragend":xs=!1,Sl(De,o,Re);break;case"selectionchange":if(mp)break;case"keydown":case"keyup":Sl(De,o,Re)}var xt;if(lu)e:{switch(t){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else vs?pi(t,o)&&(wt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(Co&&o.locale!=="ko"&&(vs||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&vs&&(xt=Ea()):(xn=Re,Bs="value"in xn?xn.value:xn.textContent,vs=!0)),vt=Da(ye,wt),0<vt.length&&(wt=new Ec(wt,t,null,o,Re),De.push({event:wt,listeners:vt}),xt?wt.data=xt:(xt=ys(o),xt!==null&&(wt.data=xt)))),(xt=Yi?dp(t,o):Ic(t,o))&&(ye=Da(ye,"onBeforeInput"),0<ye.length&&(Re=new Ec("onBeforeInput","beforeinput",null,o,Re),De.push({event:Re,listeners:ye}),Re.data=xt))}Tl(De,r)})}function Ao(t,r,o){return{instance:t,listener:r,currentTarget:o}}function Da(t,r){for(var o=r+"Capture",p=[];t!==null;){var g=t,x=g.stateNode;g.tag===5&&x!==null&&(g=x,x=gr(t,o),x!=null&&p.unshift(Ao(t,x,g)),x=gr(t,r),x!=null&&p.push(Ao(t,x,g))),t=t.return}return p}function ks(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ks(t,r,o,p,g){for(var x=r._reactName,I=[];o!==null&&o!==p;){var V=o,te=V.alternate,ye=V.stateNode;if(te!==null&&te===p)break;V.tag===5&&ye!==null&&(V=ye,g?(te=gr(o,x),te!=null&&I.unshift(Ao(o,te,V))):g||(te=gr(o,x),te!=null&&I.push(Ao(o,te,V)))),o=o.return}I.length!==0&&t.push({event:r,listeners:I})}var Ro=/\r\n?/g,yp=/\u0000|\uFFFD/g;function Io(t){return(typeof t=="string"?t:""+t).replace(Ro,`
`).replace(yp,"")}function Oo(t,r,o){if(r=Io(r),Io(t)!==r&&o)throw Error(d(425))}function Ss(){}var Nl=null,Qi=null;function Gs(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Zi=typeof setTimeout=="function"?setTimeout:void 0,Do=typeof clearTimeout=="function"?clearTimeout:void 0,Ys=typeof Promise=="function"?Promise:void 0,Bc=typeof queueMicrotask=="function"?queueMicrotask:typeof Ys<"u"?function(t){return Ys.resolve(null).then(t).catch(Uc)}:Zi;function Uc(t){setTimeout(function(){throw t})}function El(t,r){var o=r,p=0;do{var g=o.nextSibling;if(t.removeChild(o),g&&g.nodeType===8)if(o=g.data,o==="/$"){if(p===0){t.removeChild(g),Xr(r);return}p--}else o!=="$"&&o!=="$?"&&o!=="$!"||p++;o=g}while(o);Xr(r)}function _s(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function Cs(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return t;r--}else o==="/$"&&r++}t=t.previousSibling}return null}var Zr=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Zr,Mo="__reactProps$"+Zr,es="__reactContainer$"+Zr,xu="__reactEvents$"+Zr,vp="__reactListeners$"+Zr,xp="__reactHandles$"+Zr;function En(t){var r=t[Ni];if(r)return r;for(var o=t.parentNode;o;){if(r=o[es]||o[Ni]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(t=Cs(t);t!==null;){if(o=t[Ni])return o;t=Cs(t)}return r}t=o,o=t.parentNode}return null}function fn(t){return t=t[Ni]||t[es],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function _n(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(d(33))}function bn(t){return t[Mo]||null}var Vs=[],Ma=-1;function hi(t){return{current:t}}function tn(t){0>Ma||(t.current=Vs[Ma],Vs[Ma]=null,Ma--)}function Qt(t,r){Ma++,Vs[Ma]=t.current,t.current=r}var js={},Jn=hi(js),yr=hi(!1),ts=js;function za(t,r){var o=t.type.contextTypes;if(!o)return js;var p=t.stateNode;if(p&&p.__reactInternalMemoizedUnmaskedChildContext===r)return p.__reactInternalMemoizedMaskedChildContext;var g={},x;for(x in o)g[x]=r[x];return p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=g),g}function cr(t){return t=t.childContextTypes,t!=null}function Fa(){tn(yr),tn(Jn)}function bu(t,r,o){if(Jn.current!==js)throw Error(d(168));Qt(Jn,r),Qt(yr,o)}function wu(t,r,o){var p=t.stateNode;if(r=r.childContextTypes,typeof p.getChildContext!="function")return o;p=p.getChildContext();for(var g in p)if(!(g in r))throw Error(d(108,Oe(t)||"Unknown",g));return z({},o,p)}function Wa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||js,ts=Jn.current,Qt(Jn,t),Qt(yr,yr.current),!0}function ku(t,r,o){var p=t.stateNode;if(!p)throw Error(d(169));o?(t=wu(t,r,ts),p.__reactInternalMemoizedMergedChildContext=t,tn(yr),tn(Jn),Qt(Jn,t)):tn(yr),Qt(yr,o)}var Hr=null,Pl=!1,Ha=!1;function Ei(t){Hr===null?Hr=[t]:Hr.push(t)}function qc(t){Pl=!0,Ei(t)}function Ts(){if(!Ha&&Hr!==null){Ha=!0;var t=0,r=Pt;try{var o=Hr;for(Pt=1;t<o.length;t++){var p=o[t];do p=p(!0);while(p!==null)}Hr=null,Pl=!1}catch(g){throw Hr!==null&&(Hr=Hr.slice(t+1)),Fi(zr,Ts),g}finally{Pt=r,Ha=!1}}return null}var Js=[],Xn=0,Lt=null,Er=0,Fn=[],Wn=0,Ns=null,fi=1,Pi="";function Xs(t,r){Js[Xn++]=Er,Js[Xn++]=Lt,Lt=t,Er=r}function Ll(t,r,o){Fn[Wn++]=fi,Fn[Wn++]=Pi,Fn[Wn++]=Ns,Ns=t;var p=fi;t=Pi;var g=32-xe(p)-1;p&=~(1<<g),o+=1;var x=32-xe(r)+g;if(30<x){var I=g-g%5;x=(p&(1<<I)-1).toString(32),p>>=I,g-=I,fi=1<<32-xe(r)+g|o<<g|p,Pi=x+t}else fi=1<<x|o<<g|p,Pi=t}function Qs(t){t.return!==null&&(Xs(t,1),Ll(t,1,0))}function Al(t){for(;t===Lt;)Lt=Js[--Xn],Js[Xn]=null,Er=Js[--Xn],Js[Xn]=null;for(;t===Ns;)Ns=Fn[--Wn],Fn[Wn]=null,Pi=Fn[--Wn],Fn[Wn]=null,fi=Fn[--Wn],Fn[Wn]=null}var vr=null,Pn=null,nn=!1,ei=null;function $c(t,r){var o=Mi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=t,r=t.deletions,r===null?(t.deletions=[o],t.flags|=16):r.push(o)}function zo(t,r){switch(t.tag){case 5:var o=t.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,vr=t,Pn=_s(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,vr=t,Pn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=Ns!==null?{id:fi,overflow:Pi}:null,t.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=Mi(18,null,null,0),o.stateNode=r,o.return=t,t.child=o,vr=t,Pn=null,!0):!1;default:return!1}}function Fo(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Rl(t){if(nn){var r=Pn;if(r){var o=r;if(!zo(t,r)){if(Fo(t))throw Error(d(418));r=_s(o.nextSibling);var p=vr;r&&zo(t,r)?$c(p,o):(t.flags=t.flags&-4097|2,nn=!1,vr=t)}}else{if(Fo(t))throw Error(d(418));t.flags=t.flags&-4097|2,nn=!1,vr=t}}}function Kc(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;vr=t}function Wo(t){if(t!==vr)return!1;if(!nn)return Kc(t),nn=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!Gs(t.type,t.memoizedProps)),r&&(r=Pn)){if(Fo(t))throw Gc(),Error(d(418));for(;r;)$c(t,r),r=_s(r.nextSibling)}if(Kc(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(r===0){Pn=_s(t.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}t=t.nextSibling}Pn=null}}else Pn=vr?_s(t.stateNode.nextSibling):null;return!0}function Gc(){for(var t=Pn;t;)t=_s(t.nextSibling)}function Ba(){Pn=vr=null,nn=!1}function Ua(t){ei===null?ei=[t]:ei.push(t)}var Yc=K.ReactCurrentBatchConfig;function Ho(t,r,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(d(309));var p=o.stateNode}if(!p)throw Error(d(147,t));var g=p,x=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(I){var V=g.refs;I===null?delete V[x]:V[x]=I},r._stringRef=x,r)}if(typeof t!="string")throw Error(d(284));if(!o._owner)throw Error(d(290,t))}return t}function Il(t,r){throw t=Object.prototype.toString.call(r),Error(d(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function Su(t){var r=t._init;return r(t._payload)}function Zs(t){function r(pe,se){if(t){var me=pe.deletions;me===null?(pe.deletions=[se],pe.flags|=16):me.push(se)}}function o(pe,se){if(!t)return null;for(;se!==null;)r(pe,se),se=se.sibling;return null}function p(pe,se){for(pe=new Map;se!==null;)se.key!==null?pe.set(se.key,se):pe.set(se.index,se),se=se.sibling;return pe}function g(pe,se){return pe=oo(pe,se),pe.index=0,pe.sibling=null,pe}function x(pe,se,me){return pe.index=me,t?(me=pe.alternate,me!==null?(me=me.index,me<se?(pe.flags|=2,se):me):(pe.flags|=2,se)):(pe.flags|=1048576,se)}function I(pe){return t&&pe.alternate===null&&(pe.flags|=2),pe}function V(pe,se,me,Be){return se===null||se.tag!==6?(se=Ap(me,pe.mode,Be),se.return=pe,se):(se=g(se,me),se.return=pe,se)}function te(pe,se,me,Be){var dt=me.type;return dt===J?Re(pe,se,me.props.children,Be,me.key):se!==null&&(se.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===ee&&Su(dt)===se.type)?(Be=g(se,me.props),Be.ref=Ho(pe,se,me),Be.return=pe,Be):(Be=vd(me.type,me.key,me.props,null,pe.mode,Be),Be.ref=Ho(pe,se,me),Be.return=pe,Be)}function ye(pe,se,me,Be){return se===null||se.tag!==4||se.stateNode.containerInfo!==me.containerInfo||se.stateNode.implementation!==me.implementation?(se=Rp(me,pe.mode,Be),se.return=pe,se):(se=g(se,me.children||[]),se.return=pe,se)}function Re(pe,se,me,Be,dt){return se===null||se.tag!==7?(se=il(me,pe.mode,Be,dt),se.return=pe,se):(se=g(se,me),se.return=pe,se)}function De(pe,se,me){if(typeof se=="string"&&se!==""||typeof se=="number")return se=Ap(""+se,pe.mode,me),se.return=pe,se;if(typeof se=="object"&&se!==null){switch(se.$$typeof){case q:return me=vd(se.type,se.key,se.props,null,pe.mode,me),me.ref=Ho(pe,null,se),me.return=pe,me;case ue:return se=Rp(se,pe.mode,me),se.return=pe,se;case ee:var Be=se._init;return De(pe,Be(se._payload),me)}if(We(se)||D(se))return se=il(se,pe.mode,me,null),se.return=pe,se;Il(pe,se)}return null}function Le(pe,se,me,Be){var dt=se!==null?se.key:null;if(typeof me=="string"&&me!==""||typeof me=="number")return dt!==null?null:V(pe,se,""+me,Be);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case q:return me.key===dt?te(pe,se,me,Be):null;case ue:return me.key===dt?ye(pe,se,me,Be):null;case ee:return dt=me._init,Le(pe,se,dt(me._payload),Be)}if(We(me)||D(me))return dt!==null?null:Re(pe,se,me,Be,null);Il(pe,me)}return null}function et(pe,se,me,Be,dt){if(typeof Be=="string"&&Be!==""||typeof Be=="number")return pe=pe.get(me)||null,V(se,pe,""+Be,dt);if(typeof Be=="object"&&Be!==null){switch(Be.$$typeof){case q:return pe=pe.get(Be.key===null?me:Be.key)||null,te(se,pe,Be,dt);case ue:return pe=pe.get(Be.key===null?me:Be.key)||null,ye(se,pe,Be,dt);case ee:var vt=Be._init;return et(pe,se,me,vt(Be._payload),dt)}if(We(Be)||D(Be))return pe=pe.get(me)||null,Re(se,pe,Be,dt,null);Il(se,Be)}return null}function st(pe,se,me,Be){for(var dt=null,vt=null,xt=se,wt=se=0,hr=null;xt!==null&&wt<me.length;wt++){xt.index>wt?(hr=xt,xt=null):hr=xt.sibling;var Ht=Le(pe,xt,me[wt],Be);if(Ht===null){xt===null&&(xt=hr);break}t&&xt&&Ht.alternate===null&&r(pe,xt),se=x(Ht,se,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht,xt=hr}if(wt===me.length)return o(pe,xt),nn&&Xs(pe,wt),dt;if(xt===null){for(;wt<me.length;wt++)xt=De(pe,me[wt],Be),xt!==null&&(se=x(xt,se,wt),vt===null?dt=xt:vt.sibling=xt,vt=xt);return nn&&Xs(pe,wt),dt}for(xt=p(pe,xt);wt<me.length;wt++)hr=et(xt,pe,wt,me[wt],Be),hr!==null&&(t&&hr.alternate!==null&&xt.delete(hr.key===null?wt:hr.key),se=x(hr,se,wt),vt===null?dt=hr:vt.sibling=hr,vt=hr);return t&&xt.forEach(function(lo){return r(pe,lo)}),nn&&Xs(pe,wt),dt}function ot(pe,se,me,Be){var dt=D(me);if(typeof dt!="function")throw Error(d(150));if(me=dt.call(me),me==null)throw Error(d(151));for(var vt=dt=null,xt=se,wt=se=0,hr=null,Ht=me.next();xt!==null&&!Ht.done;wt++,Ht=me.next()){xt.index>wt?(hr=xt,xt=null):hr=xt.sibling;var lo=Le(pe,xt,Ht.value,Be);if(lo===null){xt===null&&(xt=hr);break}t&&xt&&lo.alternate===null&&r(pe,xt),se=x(lo,se,wt),vt===null?dt=lo:vt.sibling=lo,vt=lo,xt=hr}if(Ht.done)return o(pe,xt),nn&&Xs(pe,wt),dt;if(xt===null){for(;!Ht.done;wt++,Ht=me.next())Ht=De(pe,Ht.value,Be),Ht!==null&&(se=x(Ht,se,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht);return nn&&Xs(pe,wt),dt}for(xt=p(pe,xt);!Ht.done;wt++,Ht=me.next())Ht=et(xt,pe,wt,Ht.value,Be),Ht!==null&&(t&&Ht.alternate!==null&&xt.delete(Ht.key===null?wt:Ht.key),se=x(Ht,se,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht);return t&&xt.forEach(function(Yg){return r(pe,Yg)}),nn&&Xs(pe,wt),dt}function $n(pe,se,me,Be){if(typeof me=="object"&&me!==null&&me.type===J&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case q:e:{for(var dt=me.key,vt=se;vt!==null;){if(vt.key===dt){if(dt=me.type,dt===J){if(vt.tag===7){o(pe,vt.sibling),se=g(vt,me.props.children),se.return=pe,pe=se;break e}}else if(vt.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===ee&&Su(dt)===vt.type){o(pe,vt.sibling),se=g(vt,me.props),se.ref=Ho(pe,vt,me),se.return=pe,pe=se;break e}o(pe,vt);break}else r(pe,vt);vt=vt.sibling}me.type===J?(se=il(me.props.children,pe.mode,Be,me.key),se.return=pe,pe=se):(Be=vd(me.type,me.key,me.props,null,pe.mode,Be),Be.ref=Ho(pe,se,me),Be.return=pe,pe=Be)}return I(pe);case ue:e:{for(vt=me.key;se!==null;){if(se.key===vt)if(se.tag===4&&se.stateNode.containerInfo===me.containerInfo&&se.stateNode.implementation===me.implementation){o(pe,se.sibling),se=g(se,me.children||[]),se.return=pe,pe=se;break e}else{o(pe,se);break}else r(pe,se);se=se.sibling}se=Rp(me,pe.mode,Be),se.return=pe,pe=se}return I(pe);case ee:return vt=me._init,$n(pe,se,vt(me._payload),Be)}if(We(me))return st(pe,se,me,Be);if(D(me))return ot(pe,se,me,Be);Il(pe,me)}return typeof me=="string"&&me!==""||typeof me=="number"?(me=""+me,se!==null&&se.tag===6?(o(pe,se.sibling),se=g(se,me),se.return=pe,pe=se):(o(pe,se),se=Ap(me,pe.mode,Be),se.return=pe,pe=se),I(pe)):o(pe,se)}return $n}var Es=Zs(!0),Bo=Zs(!1),Uo=hi(null),qa=null,ea=null,_u=null;function Ol(){_u=ea=qa=null}function Hn(t){var r=Uo.current;tn(Uo),t._currentValue=r}function $a(t,r,o){for(;t!==null;){var p=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,p!==null&&(p.childLanes|=r)):p!==null&&(p.childLanes&r)!==r&&(p.childLanes|=r),t===o)break;t=t.return}}function ta(t,r){qa=t,_u=ea=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(rr=!0),t.firstContext=null)}function Br(t){var r=t._currentValue;if(_u!==t)if(t={context:t,memoizedValue:r,next:null},ea===null){if(qa===null)throw Error(d(308));ea=t,qa.dependencies={lanes:0,firstContext:t}}else ea=ea.next=t;return r}var Ps=null;function Ls(t){Ps===null?Ps=[t]:Ps.push(t)}function qo(t,r,o,p){var g=r.interleaved;return g===null?(o.next=o,Ls(r)):(o.next=g.next,g.next=o),r.interleaved=o,Li(t,p)}function Li(t,r){t.lanes|=r;var o=t.alternate;for(o!==null&&(o.lanes|=r),o=t,t=t.return;t!==null;)t.childLanes|=r,o=t.alternate,o!==null&&(o.childLanes|=r),o=t,t=t.return;return o.tag===3?o.stateNode:null}var ns=!1;function Dl(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function na(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ai(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function mi(t,r,o){var p=t.updateQueue;if(p===null)return null;if(p=p.shared,(ht&2)!==0){var g=p.pending;return g===null?r.next=r:(r.next=g.next,g.next=r),p.pending=r,Li(t,o)}return g=p.interleaved,g===null?(r.next=r,Ls(p)):(r.next=g.next,g.next=r),p.interleaved=r,Li(t,o)}function $o(t,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ws(t,o)}}function Ka(t,r){var o=t.updateQueue,p=t.alternate;if(p!==null&&(p=p.updateQueue,o===p)){var g=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var I={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?g=x=I:x=x.next=I,o=o.next}while(o!==null);x===null?g=x=r:x=x.next=r}else g=x=r;o={baseState:p.baseState,firstBaseUpdate:g,lastBaseUpdate:x,shared:p.shared,effects:p.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=r:t.next=r,o.lastBaseUpdate=r}function Ml(t,r,o,p){var g=t.updateQueue;ns=!1;var x=g.firstBaseUpdate,I=g.lastBaseUpdate,V=g.shared.pending;if(V!==null){g.shared.pending=null;var te=V,ye=te.next;te.next=null,I===null?x=ye:I.next=ye,I=te;var Re=t.alternate;Re!==null&&(Re=Re.updateQueue,V=Re.lastBaseUpdate,V!==I&&(V===null?Re.firstBaseUpdate=ye:V.next=ye,Re.lastBaseUpdate=te))}if(x!==null){var De=g.baseState;I=0,Re=ye=te=null,V=x;do{var Le=V.lane,et=V.eventTime;if((p&Le)===Le){Re!==null&&(Re=Re.next={eventTime:et,lane:0,tag:V.tag,payload:V.payload,callback:V.callback,next:null});e:{var st=t,ot=V;switch(Le=r,et=o,ot.tag){case 1:if(st=ot.payload,typeof st=="function"){De=st.call(et,De,Le);break e}De=st;break e;case 3:st.flags=st.flags&-65537|128;case 0:if(st=ot.payload,Le=typeof st=="function"?st.call(et,De,Le):st,Le==null)break e;De=z({},De,Le);break e;case 2:ns=!0}}V.callback!==null&&V.lane!==0&&(t.flags|=64,Le=g.effects,Le===null?g.effects=[V]:Le.push(V))}else et={eventTime:et,lane:Le,tag:V.tag,payload:V.payload,callback:V.callback,next:null},Re===null?(ye=Re=et,te=De):Re=Re.next=et,I|=Le;if(V=V.next,V===null){if(V=g.shared.pending,V===null)break;Le=V,V=Le.next,Le.next=null,g.lastBaseUpdate=Le,g.shared.pending=null}}while(!0);if(Re===null&&(te=De),g.baseState=te,g.firstBaseUpdate=ye,g.lastBaseUpdate=Re,r=g.shared.interleaved,r!==null){g=r;do I|=g.lane,g=g.next;while(g!==r)}else x===null&&(g.shared.lanes=0);_r|=I,t.lanes=I,t.memoizedState=De}}function ra(t,r,o){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var p=t[r],g=p.callback;if(g!==null){if(p.callback=null,p=o,typeof g!="function")throw Error(d(191,g));g.call(p)}}}var Ga={},gi=hi(Ga),Ya=hi(Ga),rs=hi(Ga);function yi(t){if(t===Ga)throw Error(d(174));return t}function ia(t,r){switch(Qt(rs,r),Qt(Ya,t),Qt(gi,Ga),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:ut(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=ut(r,t)}tn(gi),Qt(gi,r)}function Ri(){tn(gi),tn(Ya),tn(rs)}function Cu(t){yi(rs.current);var r=yi(gi.current),o=ut(r,t.type);r!==o&&(Qt(Ya,t),Qt(gi,o))}function ju(t){Ya.current===t&&(tn(gi),tn(Ya))}var un=hi(0);function vi(t){for(var r=t;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var As=[];function sa(){for(var t=0;t<As.length;t++)As[t]._workInProgressVersionPrimary=null;As.length=0}var zl=K.ReactCurrentDispatcher,Fl=K.ReactCurrentBatchConfig,aa=0,mn=null,Bn=null,At=null,Ko=!1,Go=!1,Yo=0,bp=0;function nr(){throw Error(d(321))}function Wl(t,r){if(r===null)return!1;for(var o=0;o<r.length&&o<t.length;o++)if(!Sn(t[o],r[o]))return!1;return!0}function Hl(t,r,o,p,g,x){if(aa=x,mn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,zl.current=t===null||t.memoizedState===null?kp:zu,t=o(p,g),Go){x=0;do{if(Go=!1,Yo=0,25<=x)throw Error(d(301));x+=1,At=Bn=null,r.updateQueue=null,zl.current=Jo,t=o(p,g)}while(Go)}if(zl.current=Vo,r=Bn!==null&&Bn.next!==null,aa=0,At=Bn=mn=null,Ko=!1,r)throw Error(d(300));return t}function Tu(){var t=Yo!==0;return Yo=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return At===null?mn.memoizedState=At=t:At=At.next=t,At}function ti(){if(Bn===null){var t=mn.alternate;t=t!==null?t.memoizedState:null}else t=Bn.next;var r=At===null?mn.memoizedState:At.next;if(r!==null)At=r,Bn=t;else{if(t===null)throw Error(d(310));Bn=t,t={memoizedState:Bn.memoizedState,baseState:Bn.baseState,baseQueue:Bn.baseQueue,queue:Bn.queue,next:null},At===null?mn.memoizedState=At=t:At=At.next=t}return At}function ni(t,r){return typeof r=="function"?r(t):r}function oa(t){var r=ti(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=Bn,g=p.baseQueue,x=o.pending;if(x!==null){if(g!==null){var I=g.next;g.next=x.next,x.next=I}p.baseQueue=g=x,o.pending=null}if(g!==null){x=g.next,p=p.baseState;var V=I=null,te=null,ye=x;do{var Re=ye.lane;if((aa&Re)===Re)te!==null&&(te=te.next={lane:0,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null}),p=ye.hasEagerState?ye.eagerState:t(p,ye.action);else{var De={lane:Re,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null};te===null?(V=te=De,I=p):te=te.next=De,mn.lanes|=Re,_r|=Re}ye=ye.next}while(ye!==null&&ye!==x);te===null?I=p:te.next=V,Sn(p,r.memoizedState)||(rr=!0),r.memoizedState=p,r.baseState=I,r.baseQueue=te,o.lastRenderedState=p}if(t=o.interleaved,t!==null){g=t;do x=g.lane,mn.lanes|=x,_r|=x,g=g.next;while(g!==t)}else g===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Va(t){var r=ti(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=o.dispatch,g=o.pending,x=r.memoizedState;if(g!==null){o.pending=null;var I=g=g.next;do x=t(x,I.action),I=I.next;while(I!==g);Sn(x,r.memoizedState)||(rr=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),o.lastRenderedState=x}return[x,p]}function Ja(){}function Oi(t,r){var o=mn,p=ti(),g=r(),x=!Sn(p.memoizedState,g);if(x&&(p.memoizedState=g,rr=!0),p=p.queue,Lu(la.bind(null,o,p,t),[t]),p.getSnapshot!==r||x||At!==null&&At.memoizedState.tag&1){if(o.flags|=2048,Rs(9,Jc.bind(null,o,p,g,r),void 0,null),Ot===null)throw Error(d(349));(aa&30)!==0||Vc(o,r,g)}return g}function Vc(t,r,o){t.flags|=16384,t={getSnapshot:r,value:o},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.stores=[t]):(o=r.stores,o===null?r.stores=[t]:o.push(t))}function Jc(t,r,o,p){r.value=o,r.getSnapshot=p,Nu(r)&&Eu(t)}function la(t,r,o){return o(function(){Nu(r)&&Eu(t)})}function Nu(t){var r=t.getSnapshot;t=t.value;try{var o=r();return!Sn(t,o)}catch{return!0}}function Eu(t){var r=Li(t,1);r!==null&&ss(r,t,1,-1)}function Pu(t){var r=Ii();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ni,lastRenderedState:t},r.queue=t,t=t.dispatch=Ou.bind(null,mn,t),[r.memoizedState,t]}function Rs(t,r,o,p){return t={tag:t,create:r,destroy:o,deps:p,next:null},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.lastEffect=t.next=t):(o=r.lastEffect,o===null?r.lastEffect=t.next=t:(p=o.next,o.next=t,t.next=p,r.lastEffect=t)),t}function ua(){return ti().memoizedState}function Xa(t,r,o,p){var g=Ii();mn.flags|=t,g.memoizedState=Rs(1|r,o,void 0,p===void 0?null:p)}function Qa(t,r,o,p){var g=ti();p=p===void 0?null:p;var x=void 0;if(Bn!==null){var I=Bn.memoizedState;if(x=I.destroy,p!==null&&Wl(p,I.deps)){g.memoizedState=Rs(r,o,x,p);return}}mn.flags|=t,g.memoizedState=Rs(1|r,o,x,p)}function Bl(t,r){return Xa(8390656,8,t,r)}function Lu(t,r){return Qa(2048,8,t,r)}function Za(t,r){return Qa(4,2,t,r)}function Au(t,r){return Qa(4,4,t,r)}function Xc(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function Ru(t,r,o){return o=o!=null?o.concat([t]):null,Qa(4,4,Xc.bind(null,r,t),o)}function eo(){}function Qc(t,r){var o=ti();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Wl(r,p[1])?p[0]:(o.memoizedState=[t,r],t)}function Zc(t,r){var o=ti();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Wl(r,p[1])?p[0]:(t=t(),o.memoizedState=[t,r],t)}function to(t,r,o){return(aa&21)===0?(t.baseState&&(t.baseState=!1,rr=!0),t.memoizedState=o):(Sn(o,r)||(o=yo(),mn.lanes|=o,_r|=o,t.baseState=!0),r)}function ed(t,r){var o=Pt;Pt=o!==0&&4>o?o:4,t(!0);var p=Fl.transition;Fl.transition={};try{t(!1),r()}finally{Pt=o,Fl.transition=p}}function Iu(){return ti().memoizedState}function wp(t,r,o){var p=so(t);if(o={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null},Du(t))td(r,o);else if(o=qo(t,r,o,p),o!==null){var g=Ur();ss(o,t,p,g),Mu(o,r,p)}}function Ou(t,r,o){var p=so(t),g={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null};if(Du(t))td(r,g);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var I=r.lastRenderedState,V=x(I,o);if(g.hasEagerState=!0,g.eagerState=V,Sn(V,I)){var te=r.interleaved;te===null?(g.next=g,Ls(r)):(g.next=te.next,te.next=g),r.interleaved=g;return}}catch{}finally{}o=qo(t,r,g,p),o!==null&&(g=Ur(),ss(o,t,p,g),Mu(o,r,p))}}function Du(t){var r=t.alternate;return t===mn||r!==null&&r===mn}function td(t,r){Go=Ko=!0;var o=t.pending;o===null?r.next=r:(r.next=o.next,o.next=r),t.pending=r}function Mu(t,r,o){if((o&4194240)!==0){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ws(t,o)}}var Vo={readContext:Br,useCallback:nr,useContext:nr,useEffect:nr,useImperativeHandle:nr,useInsertionEffect:nr,useLayoutEffect:nr,useMemo:nr,useReducer:nr,useRef:nr,useState:nr,useDebugValue:nr,useDeferredValue:nr,useTransition:nr,useMutableSource:nr,useSyncExternalStore:nr,useId:nr,unstable_isNewReconciler:!1},kp={readContext:Br,useCallback:function(t,r){return Ii().memoizedState=[t,r===void 0?null:r],t},useContext:Br,useEffect:Bl,useImperativeHandle:function(t,r,o){return o=o!=null?o.concat([t]):null,Xa(4194308,4,Xc.bind(null,r,t),o)},useLayoutEffect:function(t,r){return Xa(4194308,4,t,r)},useInsertionEffect:function(t,r){return Xa(4,2,t,r)},useMemo:function(t,r){var o=Ii();return r=r===void 0?null:r,t=t(),o.memoizedState=[t,r],t},useReducer:function(t,r,o){var p=Ii();return r=o!==void 0?o(r):r,p.memoizedState=p.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},p.queue=t,t=t.dispatch=wp.bind(null,mn,t),[p.memoizedState,t]},useRef:function(t){var r=Ii();return t={current:t},r.memoizedState=t},useState:Pu,useDebugValue:eo,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=Pu(!1),r=t[0];return t=ed.bind(null,t[1]),Ii().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,o){var p=mn,g=Ii();if(nn){if(o===void 0)throw Error(d(407));o=o()}else{if(o=r(),Ot===null)throw Error(d(349));(aa&30)!==0||Vc(p,r,o)}g.memoizedState=o;var x={value:o,getSnapshot:r};return g.queue=x,Bl(la.bind(null,p,x,t),[t]),p.flags|=2048,Rs(9,Jc.bind(null,p,x,o,r),void 0,null),o},useId:function(){var t=Ii(),r=Ot.identifierPrefix;if(nn){var o=Pi,p=fi;o=(p&~(1<<32-xe(p)-1)).toString(32)+o,r=":"+r+"R"+o,o=Yo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=bp++,r=":"+r+"r"+o.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},zu={readContext:Br,useCallback:Qc,useContext:Br,useEffect:Lu,useImperativeHandle:Ru,useInsertionEffect:Za,useLayoutEffect:Au,useMemo:Zc,useReducer:oa,useRef:ua,useState:function(){return oa(ni)},useDebugValue:eo,useDeferredValue:function(t){var r=ti();return to(r,Bn.memoizedState,t)},useTransition:function(){var t=oa(ni)[0],r=ti().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Iu,unstable_isNewReconciler:!1},Jo={readContext:Br,useCallback:Qc,useContext:Br,useEffect:Lu,useImperativeHandle:Ru,useInsertionEffect:Za,useLayoutEffect:Au,useMemo:Zc,useReducer:Va,useRef:ua,useState:function(){return Va(ni)},useDebugValue:eo,useDeferredValue:function(t){var r=ti();return Bn===null?r.memoizedState=t:to(r,Bn.memoizedState,t)},useTransition:function(){var t=Va(ni)[0],r=ti().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Oi,useId:Iu,unstable_isNewReconciler:!1};function xr(t,r){if(t&&t.defaultProps){r=z({},r),t=t.defaultProps;for(var o in t)r[o]===void 0&&(r[o]=t[o]);return r}return r}function Fu(t,r,o,p){r=t.memoizedState,o=o(p,r),o=o==null?r:z({},r,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Xo={isMounted:function(t){return(t=t._reactInternals)?Dn(t)===t:!1},enqueueSetState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.payload=r,o!=null&&(x.callback=o),r=mi(t,x,g),r!==null&&(ss(r,t,g,p),$o(r,t,g))},enqueueReplaceState:function(t,r,o){t=t._reactInternals;var p=Ur(),g=so(t),x=Ai(p,g);x.tag=1,x.payload=r,o!=null&&(x.callback=o),r=mi(t,x,g),r!==null&&(ss(r,t,g,p),$o(r,t,g))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var o=Ur(),p=so(t),g=Ai(o,p);g.tag=2,r!=null&&(g.callback=r),r=mi(t,g,p),r!==null&&(ss(r,t,p,o),$o(r,t,p))}};function nd(t,r,o,p,g,x,I){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(p,x,I):r.prototype&&r.prototype.isPureReactComponent?!Aa(o,p)||!Aa(g,x):!0}function rd(t,r,o){var p=!1,g=js,x=r.contextType;return typeof x=="object"&&x!==null?x=Br(x):(g=cr(r)?ts:Jn.current,p=r.contextTypes,x=(p=p!=null)?za(t,g):js),r=new r(o,x),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Xo,t.stateNode=r,r._reactInternals=t,p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=g,t.__reactInternalMemoizedMaskedChildContext=x),r}function id(t,r,o,p){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,p),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,p),r.state!==t&&Xo.enqueueReplaceState(r,r.state,null)}function Wu(t,r,o,p){var g=t.stateNode;g.props=o,g.state=t.memoizedState,g.refs={},Dl(t);var x=r.contextType;typeof x=="object"&&x!==null?g.context=Br(x):(x=cr(r)?ts:Jn.current,g.context=za(t,x)),g.state=t.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Fu(t,r,x,o),g.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(r=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),r!==g.state&&Xo.enqueueReplaceState(g,g.state,null),Ml(t,o,g,p),g.state=t.memoizedState),typeof g.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,r){try{var o="",p=r;do o+=Ue(p),p=p.return;while(p);var g=o}catch(x){g=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:r,stack:g,digest:null}}function Hu(t,r,o){return{value:t,source:null,stack:o??null,digest:r??null}}function Bu(t,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var sd=typeof WeakMap=="function"?WeakMap:Map;function Ul(t,r,o){o=Ai(-1,o),o.tag=3,o.payload={element:null};var p=r.value;return o.callback=function(){pd||(pd=!0,_p=p),Bu(t,r)},o}function Uu(t,r,o){o=Ai(-1,o),o.tag=3;var p=t.type.getDerivedStateFromError;if(typeof p=="function"){var g=r.value;o.payload=function(){return p(g)},o.callback=function(){Bu(t,r)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Bu(t,r),typeof p!="function"&&(ro===null?ro=new Set([this]):ro.add(this));var I=r.stack;this.componentDidCatch(r.value,{componentStack:I!==null?I:""})}),o}function ad(t,r,o){var p=t.pingCache;if(p===null){p=t.pingCache=new sd;var g=new Set;p.set(r,g)}else g=p.get(r),g===void 0&&(g=new Set,p.set(r,g));g.has(o)||(g.add(o),t=Mg.bind(null,t,r,o),r.then(t,t))}function qu(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function da(t,r,o,p,g){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Ai(-1,1),r.tag=2,mi(o,r,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=g,t)}var od=K.ReactCurrentOwner,rr=!1;function br(t,r,o,p){r.child=t===null?Bo(r,null,o,p):Es(r,t.child,o,p)}function ld(t,r,o,p,g){o=o.render;var x=r.ref;return ta(r,g),p=Hl(t,r,o,p,x,g),o=Tu(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Pr(t,r,g)):(nn&&o&&Qs(r),r.flags|=1,br(t,r,p,g),r.child)}function ud(t,r,o,p,g){if(t===null){var x=o.type;return typeof x=="function"&&!Lp(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=x,Zt(t,r,x,p,g)):(t=vd(o.type,null,p,r,r.mode,g),t.ref=r.ref,t.return=r,r.child=t)}if(x=t.child,(t.lanes&g)===0){var I=x.memoizedProps;if(o=o.compare,o=o!==null?o:Aa,o(I,p)&&t.ref===r.ref)return Pr(t,r,g)}return r.flags|=1,t=oo(x,p),t.ref=r.ref,t.return=r,r.child=t}function Zt(t,r,o,p,g){if(t!==null){var x=t.memoizedProps;if(Aa(x,p)&&t.ref===r.ref)if(rr=!1,r.pendingProps=p=x,(t.lanes&g)!==0)(t.flags&131072)!==0&&(rr=!0);else return r.lanes=t.lanes,Pr(t,r,g)}return pa(t,r,o,p,g)}function cd(t,r,o){var p=r.pendingProps,g=p.children,x=t!==null?t.memoizedState:null;if(p.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Qt(Sr,qt),qt|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,Qt(Sr,qt),qt|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},p=x!==null?x.baseLanes:o,Qt(Sr,qt),qt|=p}else x!==null?(p=x.baseLanes|o,r.memoizedState=null):p=o,Qt(Sr,qt),qt|=p;return br(t,r,g,o),r.child}function ql(t,r){var o=r.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function pa(t,r,o,p,g){var x=cr(o)?ts:Jn.current;return x=za(r,x),ta(r,g),o=Hl(t,r,o,p,x,g),p=Tu(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~g,Pr(t,r,g)):(nn&&p&&Qs(r),r.flags|=1,br(t,r,o,g),r.child)}function ri(t,r,o,p,g){if(cr(o)){var x=!0;Wa(r)}else x=!1;if(ta(r,g),r.stateNode===null)Xl(t,r),rd(r,o,p),Wu(r,o,p,g),p=!0;else if(t===null){var I=r.stateNode,V=r.memoizedProps;I.props=V;var te=I.context,ye=o.contextType;typeof ye=="object"&&ye!==null?ye=Br(ye):(ye=cr(o)?ts:Jn.current,ye=za(r,ye));var Re=o.getDerivedStateFromProps,De=typeof Re=="function"||typeof I.getSnapshotBeforeUpdate=="function";De||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(V!==p||te!==ye)&&id(r,I,p,ye),ns=!1;var Le=r.memoizedState;I.state=Le,Ml(r,p,I,g),te=r.memoizedState,V!==p||Le!==te||yr.current||ns?(typeof Re=="function"&&(Fu(r,o,Re,p),te=r.memoizedState),(V=ns||nd(r,o,V,p,Le,te,ye))?(De||typeof I.UNSAFE_componentWillMount!="function"&&typeof I.componentWillMount!="function"||(typeof I.componentWillMount=="function"&&I.componentWillMount(),typeof I.UNSAFE_componentWillMount=="function"&&I.UNSAFE_componentWillMount()),typeof I.componentDidMount=="function"&&(r.flags|=4194308)):(typeof I.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=p,r.memoizedState=te),I.props=p,I.state=te,I.context=ye,p=V):(typeof I.componentDidMount=="function"&&(r.flags|=4194308),p=!1)}else{I=r.stateNode,na(t,r),V=r.memoizedProps,ye=r.type===r.elementType?V:xr(r.type,V),I.props=ye,De=r.pendingProps,Le=I.context,te=o.contextType,typeof te=="object"&&te!==null?te=Br(te):(te=cr(o)?ts:Jn.current,te=za(r,te));var et=o.getDerivedStateFromProps;(Re=typeof et=="function"||typeof I.getSnapshotBeforeUpdate=="function")||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(V!==De||Le!==te)&&id(r,I,p,te),ns=!1,Le=r.memoizedState,I.state=Le,Ml(r,p,I,g);var st=r.memoizedState;V!==De||Le!==st||yr.current||ns?(typeof et=="function"&&(Fu(r,o,et,p),st=r.memoizedState),(ye=ns||nd(r,o,ye,p,Le,st,te)||!1)?(Re||typeof I.UNSAFE_componentWillUpdate!="function"&&typeof I.componentWillUpdate!="function"||(typeof I.componentWillUpdate=="function"&&I.componentWillUpdate(p,st,te),typeof I.UNSAFE_componentWillUpdate=="function"&&I.UNSAFE_componentWillUpdate(p,st,te)),typeof I.componentDidUpdate=="function"&&(r.flags|=4),typeof I.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof I.componentDidUpdate!="function"||V===t.memoizedProps&&Le===t.memoizedState||(r.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||V===t.memoizedProps&&Le===t.memoizedState||(r.flags|=1024),r.memoizedProps=p,r.memoizedState=st),I.props=p,I.state=st,I.context=te,p=ye):(typeof I.componentDidUpdate!="function"||V===t.memoizedProps&&Le===t.memoizedState||(r.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||V===t.memoizedProps&&Le===t.memoizedState||(r.flags|=1024),p=!1)}return no(t,r,o,p,x,g)}function no(t,r,o,p,g,x){ql(t,r);var I=(r.flags&128)!==0;if(!p&&!I)return g&&ku(r,o,!1),Pr(t,r,x);p=r.stateNode,od.current=r;var V=I&&typeof o.getDerivedStateFromError!="function"?null:p.render();return r.flags|=1,t!==null&&I?(r.child=Es(r,t.child,null,x),r.child=Es(r,null,V,x)):br(t,r,V,x),r.memoizedState=p.state,g&&ku(r,o,!0),r.child}function $l(t){var r=t.stateNode;r.pendingContext?bu(t,r.pendingContext,r.pendingContext!==r.context):r.context&&bu(t,r.context,!1),ia(t,r.containerInfo)}function $u(t,r,o,p,g){return Ba(),Ua(g),r.flags|=256,br(t,r,o,p),r.child}var Kl={dehydrated:null,treeContext:null,retryLane:0};function Gl(t){return{baseLanes:t,cachePool:null,transitions:null}}function Yl(t,r,o){var p=r.pendingProps,g=un.current,x=!1,I=(r.flags&128)!==0,V;if((V=I)||(V=t!==null&&t.memoizedState===null?!1:(g&2)!==0),V?(x=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(g|=1),Qt(un,g&1),t===null)return Rl(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(I=p.children,t=p.fallback,x?(p=r.mode,x=r.child,I={mode:"hidden",children:I},(p&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=I):x=xd(I,p,0,null),t=il(t,p,o,null),x.return=r,t.return=r,x.sibling=t,r.child=x,r.child.memoizedState=Gl(o),r.memoizedState=Kl,t):Vl(r,I));if(g=t.memoizedState,g!==null&&(V=g.dehydrated,V!==null))return Ku(t,r,I,p,V,g,o);if(x){x=p.fallback,I=r.mode,g=t.child,V=g.sibling;var te={mode:"hidden",children:p.children};return(I&1)===0&&r.child!==g?(p=r.child,p.childLanes=0,p.pendingProps=te,r.deletions=null):(p=oo(g,te),p.subtreeFlags=g.subtreeFlags&14680064),V!==null?x=oo(V,x):(x=il(x,I,o,null),x.flags|=2),x.return=r,p.return=r,p.sibling=x,r.child=p,p=x,x=r.child,I=t.child.memoizedState,I=I===null?Gl(o):{baseLanes:I.baseLanes|o,cachePool:null,transitions:I.transitions},x.memoizedState=I,x.childLanes=t.childLanes&~o,r.memoizedState=Kl,p}return x=t.child,t=x.sibling,p=oo(x,{mode:"visible",children:p.children}),(r.mode&1)===0&&(p.lanes=o),p.return=r,p.sibling=null,t!==null&&(o=r.deletions,o===null?(r.deletions=[t],r.flags|=16):o.push(t)),r.child=p,r.memoizedState=null,p}function Vl(t,r){return r=xd({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Jl(t,r,o,p){return p!==null&&Ua(p),Es(r,t.child,null,o),t=Vl(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function Ku(t,r,o,p,g,x,I){if(o)return r.flags&256?(r.flags&=-257,p=Hu(Error(d(422))),Jl(t,r,I,p)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(x=p.fallback,g=r.mode,p=xd({mode:"visible",children:p.children},g,0,null),x=il(x,g,I,null),x.flags|=2,p.return=r,x.return=r,p.sibling=x,r.child=p,(r.mode&1)!==0&&Es(r,t.child,null,I),r.child.memoizedState=Gl(I),r.memoizedState=Kl,x);if((r.mode&1)===0)return Jl(t,r,I,null);if(g.data==="$!"){if(p=g.nextSibling&&g.nextSibling.dataset,p)var V=p.dgst;return p=V,x=Error(d(419)),p=Hu(x,p,void 0),Jl(t,r,I,p)}if(V=(I&t.childLanes)!==0,rr||V){if(p=Ot,p!==null){switch(I&-I){case 4:g=2;break;case 16:g=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:g=32;break;case 536870912:g=268435456;break;default:g=0}g=(g&(p.suspendedLanes|I))!==0?0:g,g!==0&&g!==x.retryLane&&(x.retryLane=g,Li(t,g),ss(p,t,g,-1))}return Pp(),p=Hu(Error(d(421))),Jl(t,r,I,p)}return g.data==="$?"?(r.flags|=128,r.child=t.child,r=zg.bind(null,t),g._reactRetry=r,null):(t=x.treeContext,Pn=_s(g.nextSibling),vr=r,nn=!0,ei=null,t!==null&&(Fn[Wn++]=fi,Fn[Wn++]=Pi,Fn[Wn++]=Ns,fi=t.id,Pi=t.overflow,Ns=r),r=Vl(r,p.children),r.flags|=4096,r)}function Gu(t,r,o){t.lanes|=r;var p=t.alternate;p!==null&&(p.lanes|=r),$a(t.return,r,o)}function Rt(t,r,o,p,g){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:p,tail:o,tailMode:g}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=p,x.tail=o,x.tailMode=g)}function Yu(t,r,o){var p=r.pendingProps,g=p.revealOrder,x=p.tail;if(br(t,r,p.children,o),p=un.current,(p&2)!==0)p=p&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Gu(t,o,r);else if(t.tag===19)Gu(t,o,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}p&=1}if(Qt(un,p),(r.mode&1)===0)r.memoizedState=null;else switch(g){case"forwards":for(o=r.child,g=null;o!==null;)t=o.alternate,t!==null&&vi(t)===null&&(g=o),o=o.sibling;o=g,o===null?(g=r.child,r.child=null):(g=o.sibling,o.sibling=null),Rt(r,!1,g,o,x);break;case"backwards":for(o=null,g=r.child,r.child=null;g!==null;){if(t=g.alternate,t!==null&&vi(t)===null){r.child=g;break}t=g.sibling,g.sibling=o,o=g,g=t}Rt(r,!0,o,null,x);break;case"together":Rt(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Xl(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function Pr(t,r,o){if(t!==null&&(r.dependencies=t.dependencies),_r|=r.lanes,(o&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(d(153));if(r.child!==null){for(t=r.child,o=oo(t,t.pendingProps),r.child=o,o.return=r;t.sibling!==null;)t=t.sibling,o=o.sibling=oo(t,t.pendingProps),o.return=r;o.sibling=null}return r.child}function Sp(t,r,o){switch(r.tag){case 3:$l(r),Ba();break;case 5:Cu(r);break;case 1:cr(r.type)&&Wa(r);break;case 4:ia(r,r.stateNode.containerInfo);break;case 10:var p=r.type._context,g=r.memoizedProps.value;Qt(Uo,p._currentValue),p._currentValue=g;break;case 13:if(p=r.memoizedState,p!==null)return p.dehydrated!==null?(Qt(un,un.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?Yl(t,r,o):(Qt(un,un.current&1),t=Pr(t,r,o),t!==null?t.sibling:null);Qt(un,un.current&1);break;case 19:if(p=(o&r.childLanes)!==0,(t.flags&128)!==0){if(p)return Yu(t,r,o);r.flags|=128}if(g=r.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),Qt(un,un.current),p)break;return null;case 22:case 23:return r.lanes=0,cd(t,r,o)}return Pr(t,r,o)}var Qo,Vu,gn,dd;Qo=function(t,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Vu=function(){},gn=function(t,r,o,p){var g=t.memoizedProps;if(g!==p){t=r.stateNode,yi(gi.current);var x=null;switch(o){case"input":g=Bt(t,g),p=Bt(t,p),x=[];break;case"select":g=z({},g,{value:void 0}),p=z({},p,{value:void 0}),x=[];break;case"textarea":g=ce(t,g),p=ce(t,p),x=[];break;default:typeof g.onClick!="function"&&typeof p.onClick=="function"&&(t.onclick=Ss)}bi(o,p);var I;o=null;for(ye in g)if(!p.hasOwnProperty(ye)&&g.hasOwnProperty(ye)&&g[ye]!=null)if(ye==="style"){var V=g[ye];for(I in V)V.hasOwnProperty(I)&&(o||(o={}),o[I]="")}else ye!=="dangerouslySetInnerHTML"&&ye!=="children"&&ye!=="suppressContentEditableWarning"&&ye!=="suppressHydrationWarning"&&ye!=="autoFocus"&&(m.hasOwnProperty(ye)?x||(x=[]):(x=x||[]).push(ye,null));for(ye in p){var te=p[ye];if(V=g!=null?g[ye]:void 0,p.hasOwnProperty(ye)&&te!==V&&(te!=null||V!=null))if(ye==="style")if(V){for(I in V)!V.hasOwnProperty(I)||te&&te.hasOwnProperty(I)||(o||(o={}),o[I]="");for(I in te)te.hasOwnProperty(I)&&V[I]!==te[I]&&(o||(o={}),o[I]=te[I])}else o||(x||(x=[]),x.push(ye,o)),o=te;else ye==="dangerouslySetInnerHTML"?(te=te?te.__html:void 0,V=V?V.__html:void 0,te!=null&&V!==te&&(x=x||[]).push(ye,te)):ye==="children"?typeof te!="string"&&typeof te!="number"||(x=x||[]).push(ye,""+te):ye!=="suppressContentEditableWarning"&&ye!=="suppressHydrationWarning"&&(m.hasOwnProperty(ye)?(te!=null&&ye==="onScroll"&&Wt("scroll",t),x||V===te||(x=[])):(x=x||[]).push(ye,te))}o&&(x=x||[]).push("style",o);var ye=x;(r.updateQueue=ye)&&(r.flags|=4)}},dd=function(t,r,o,p){o!==p&&(r.flags|=4)};function Zo(t,r){if(!nn)switch(t.tailMode){case"hidden":r=t.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var p=null;o!==null;)o.alternate!==null&&(p=o),o=o.sibling;p===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:p.sibling=null}}function dr(t){var r=t.alternate!==null&&t.alternate.child===t.child,o=0,p=0;if(r)for(var g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags&14680064,p|=g.flags&14680064,g.return=t,g=g.sibling;else for(g=t.child;g!==null;)o|=g.lanes|g.childLanes,p|=g.subtreeFlags,p|=g.flags,g.return=t,g=g.sibling;return t.subtreeFlags|=p,t.childLanes=o,r}function Ql(t,r,o){var p=r.pendingProps;switch(Al(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dr(r),null;case 1:return cr(r.type)&&Fa(),dr(r),null;case 3:return p=r.stateNode,Ri(),tn(yr),tn(Jn),sa(),p.pendingContext&&(p.context=p.pendingContext,p.pendingContext=null),(t===null||t.child===null)&&(Wo(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,ei!==null&&(Tp(ei),ei=null))),Vu(t,r),dr(r),null;case 5:ju(r);var g=yi(rs.current);if(o=r.type,t!==null&&r.stateNode!=null)gn(t,r,o,p,g),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!p){if(r.stateNode===null)throw Error(d(166));return dr(r),null}if(t=yi(gi.current),Wo(r)){p=r.stateNode,o=r.type;var x=r.memoizedProps;switch(p[Ni]=r,p[Mo]=x,t=(r.mode&1)!==0,o){case"dialog":Wt("cancel",p),Wt("close",p);break;case"iframe":case"object":case"embed":Wt("load",p);break;case"video":case"audio":for(g=0;g<$s.length;g++)Wt($s[g],p);break;case"source":Wt("error",p);break;case"img":case"image":case"link":Wt("error",p),Wt("load",p);break;case"details":Wt("toggle",p);break;case"input":on(p,x),Wt("invalid",p);break;case"select":p._wrapperState={wasMultiple:!!x.multiple},Wt("invalid",p);break;case"textarea":je(p,x),Wt("invalid",p)}bi(o,x),g=null;for(var I in x)if(x.hasOwnProperty(I)){var V=x[I];I==="children"?typeof V=="string"?p.textContent!==V&&(x.suppressHydrationWarning!==!0&&Oo(p.textContent,V,t),g=["children",V]):typeof V=="number"&&p.textContent!==""+V&&(x.suppressHydrationWarning!==!0&&Oo(p.textContent,V,t),g=["children",""+V]):m.hasOwnProperty(I)&&V!=null&&I==="onScroll"&&Wt("scroll",p)}switch(o){case"input":Ve(p),at(p,x,!0);break;case"textarea":Ve(p),pt(p);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(p.onclick=Ss)}p=g,r.updateQueue=p,p!==null&&(r.flags|=4)}else{I=g.nodeType===9?g:g.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ke(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=I.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof p.is=="string"?t=I.createElement(o,{is:p.is}):(t=I.createElement(o),o==="select"&&(I=t,p.multiple?I.multiple=!0:p.size&&(I.size=p.size))):t=I.createElementNS(t,o),t[Ni]=r,t[Mo]=p,Qo(t,r,!1,!1),r.stateNode=t;e:{switch(I=St(o,p),o){case"dialog":Wt("cancel",t),Wt("close",t),g=p;break;case"iframe":case"object":case"embed":Wt("load",t),g=p;break;case"video":case"audio":for(g=0;g<$s.length;g++)Wt($s[g],t);g=p;break;case"source":Wt("error",t),g=p;break;case"img":case"image":case"link":Wt("error",t),Wt("load",t),g=p;break;case"details":Wt("toggle",t),g=p;break;case"input":on(t,p),g=Bt(t,p),Wt("invalid",t);break;case"option":g=p;break;case"select":t._wrapperState={wasMultiple:!!p.multiple},g=z({},p,{value:void 0}),Wt("invalid",t);break;case"textarea":je(t,p),g=ce(t,p),Wt("invalid",t);break;default:g=p}bi(o,g),V=g;for(x in V)if(V.hasOwnProperty(x)){var te=V[x];x==="style"?Ar(t,te):x==="dangerouslySetInnerHTML"?(te=te?te.__html:void 0,te!=null&&Ct(t,te)):x==="children"?typeof te=="string"?(o!=="textarea"||te!=="")&&yt(t,te):typeof te=="number"&&yt(t,""+te):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(m.hasOwnProperty(x)?te!=null&&x==="onScroll"&&Wt("scroll",t):te!=null&&B(t,x,te,I))}switch(o){case"input":Ve(t),at(t,p,!1);break;case"textarea":Ve(t),pt(t);break;case"option":p.value!=null&&t.setAttribute("value",""+$e(p.value));break;case"select":t.multiple=!!p.multiple,x=p.value,x!=null?Ge(t,!!p.multiple,x,!1):p.defaultValue!=null&&Ge(t,!!p.multiple,p.defaultValue,!0);break;default:typeof g.onClick=="function"&&(t.onclick=Ss)}switch(o){case"button":case"input":case"select":case"textarea":p=!!p.autoFocus;break e;case"img":p=!0;break e;default:p=!1}}p&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return dr(r),null;case 6:if(t&&r.stateNode!=null)dd(t,r,t.memoizedProps,p);else{if(typeof p!="string"&&r.stateNode===null)throw Error(d(166));if(o=yi(rs.current),yi(gi.current),Wo(r)){if(p=r.stateNode,o=r.memoizedProps,p[Ni]=r,(x=p.nodeValue!==o)&&(t=vr,t!==null))switch(t.tag){case 3:Oo(p.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Oo(p.nodeValue,o,(t.mode&1)!==0)}x&&(r.flags|=4)}else p=(o.nodeType===9?o:o.ownerDocument).createTextNode(p),p[Ni]=r,r.stateNode=p}return dr(r),null;case 13:if(tn(un),p=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(nn&&Pn!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Gc(),Ba(),r.flags|=98560,x=!1;else if(x=Wo(r),p!==null&&p.dehydrated!==null){if(t===null){if(!x)throw Error(d(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(d(317));x[Ni]=r}else Ba(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;dr(r),x=!1}else ei!==null&&(Tp(ei),ei=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(p=p!==null,p!==(t!==null&&t.memoizedState!==null)&&p&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(un.current&1)!==0?Nt===0&&(Nt=3):Pp())),r.updateQueue!==null&&(r.flags|=4),dr(r),null);case 4:return Ri(),Vu(t,r),t===null&&ws(r.stateNode.containerInfo),dr(r),null;case 10:return Hn(r.type._context),dr(r),null;case 17:return cr(r.type)&&Fa(),dr(r),null;case 19:if(tn(un),x=r.memoizedState,x===null)return dr(r),null;if(p=(r.flags&128)!==0,I=x.rendering,I===null)if(p)Zo(x,!1);else{if(Nt!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(I=vi(t),I!==null){for(r.flags|=128,Zo(x,!1),p=I.updateQueue,p!==null&&(r.updateQueue=p,r.flags|=4),r.subtreeFlags=0,p=o,o=r.child;o!==null;)x=o,t=p,x.flags&=14680066,I=x.alternate,I===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=I.childLanes,x.lanes=I.lanes,x.child=I.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=I.memoizedProps,x.memoizedState=I.memoizedState,x.updateQueue=I.updateQueue,x.type=I.type,t=I.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Qt(un,un.current&1|2),r.child}t=t.sibling}x.tail!==null&&mt()>Zl&&(r.flags|=128,p=!0,Zo(x,!1),r.lanes=4194304)}else{if(!p)if(t=vi(I),t!==null){if(r.flags|=128,p=!0,o=t.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),Zo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!I.alternate&&!nn)return dr(r),null}else 2*mt()-x.renderingStartTime>Zl&&o!==1073741824&&(r.flags|=128,p=!0,Zo(x,!1),r.lanes=4194304);x.isBackwards?(I.sibling=r.child,r.child=I):(o=x.last,o!==null?o.sibling=I:r.child=I,x.last=I)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=mt(),r.sibling=null,o=un.current,Qt(un,p?o&1|2:o&1),r):(dr(r),null);case 22:case 23:return Ep(),p=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==p&&(r.flags|=8192),p&&(r.mode&1)!==0?(qt&1073741824)!==0&&(dr(r),r.subtreeFlags&6&&(r.flags|=8192)):dr(r),null;case 24:return null;case 25:return null}throw Error(d(156,r.tag))}function e(t,r){switch(Al(r),r.tag){case 1:return cr(r.type)&&Fa(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Ri(),tn(yr),tn(Jn),sa(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return ju(r),null;case 13:if(tn(un),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(d(340));Ba()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return tn(un),null;case 4:return Ri(),null;case 10:return Hn(r.type._context),null;case 22:case 23:return Ep(),null;case 24:return null;default:return null}}var n=!1,s=!1,i=typeof WeakSet=="function"?WeakSet:Set,a=null;function h(t,r){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(p){An(t,r,p)}else o.current=null}function v(t,r,o){try{o()}catch(p){An(t,r,p)}}var b=!1;function _(t,r){if(Nl=_i,t=gu(),To(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var p=o.getSelection&&o.getSelection();if(p&&p.rangeCount!==0){o=p.anchorNode;var g=p.anchorOffset,x=p.focusNode;p=p.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var I=0,V=-1,te=-1,ye=0,Re=0,De=t,Le=null;t:for(;;){for(var et;De!==o||g!==0&&De.nodeType!==3||(V=I+g),De!==x||p!==0&&De.nodeType!==3||(te=I+p),De.nodeType===3&&(I+=De.nodeValue.length),(et=De.firstChild)!==null;)Le=De,De=et;for(;;){if(De===t)break t;if(Le===o&&++ye===g&&(V=I),Le===x&&++Re===p&&(te=I),(et=De.nextSibling)!==null)break;De=Le,Le=De.parentNode}De=et}o=V===-1||te===-1?null:{start:V,end:te}}else o=null}o=o||{start:0,end:0}}else o=null;for(Qi={focusedElem:t,selectionRange:o},_i=!1,a=r;a!==null;)if(r=a,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,a=t;else for(;a!==null;){r=a;try{var st=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(st!==null){var ot=st.memoizedProps,$n=st.memoizedState,pe=r.stateNode,se=pe.getSnapshotBeforeUpdate(r.elementType===r.type?ot:xr(r.type,ot),$n);pe.__reactInternalSnapshotBeforeUpdate=se}break;case 3:var me=r.stateNode.containerInfo;me.nodeType===1?me.textContent="":me.nodeType===9&&me.documentElement&&me.removeChild(me.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(Be){An(r,r.return,Be)}if(t=r.sibling,t!==null){t.return=r.return,a=t;break}a=r.return}return st=b,b=!1,st}function T(t,r,o){var p=r.updateQueue;if(p=p!==null?p.lastEffect:null,p!==null){var g=p=p.next;do{if((g.tag&t)===t){var x=g.destroy;g.destroy=void 0,x!==void 0&&v(r,o,x)}g=g.next}while(g!==p)}}function H(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&t)===t){var p=o.create;o.destroy=p()}o=o.next}while(o!==r)}}function Y(t){var r=t.ref;if(r!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof r=="function"?r(t):r.current=t}}function ae(t){var r=t.alternate;r!==null&&(t.alternate=null,ae(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[Ni],delete r[Mo],delete r[xu],delete r[vp],delete r[xp])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function re(t){return t.tag===5||t.tag===3||t.tag===4}function ve(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||re(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _e(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(t,r):o.insertBefore(t,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(t,o)):(r=o,r.appendChild(t)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=Ss));else if(p!==4&&(t=t.child,t!==null))for(_e(t,r,o),t=t.sibling;t!==null;)_e(t,r,o),t=t.sibling}function Ae(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.insertBefore(t,r):o.appendChild(t);else if(p!==4&&(t=t.child,t!==null))for(Ae(t,r,o),t=t.sibling;t!==null;)Ae(t,r,o),t=t.sibling}var Ee=null,He=!1;function Me(t,r,o){for(o=o.child;o!==null;)Je(t,r,o),o=o.sibling}function Je(t,r,o){if(E&&typeof E.onCommitFiberUnmount=="function")try{E.onCommitFiberUnmount(Mn,o)}catch{}switch(o.tag){case 5:s||h(o,r);case 6:var p=Ee,g=He;Ee=null,Me(t,r,o),Ee=p,He=g,Ee!==null&&(He?(t=Ee,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Ee.removeChild(o.stateNode));break;case 18:Ee!==null&&(He?(t=Ee,o=o.stateNode,t.nodeType===8?El(t.parentNode,o):t.nodeType===1&&El(t,o),Xr(t)):El(Ee,o.stateNode));break;case 4:p=Ee,g=He,Ee=o.stateNode.containerInfo,He=!0,Me(t,r,o),Ee=p,He=g;break;case 0:case 11:case 14:case 15:if(!s&&(p=o.updateQueue,p!==null&&(p=p.lastEffect,p!==null))){g=p=p.next;do{var x=g,I=x.destroy;x=x.tag,I!==void 0&&((x&2)!==0||(x&4)!==0)&&v(o,r,I),g=g.next}while(g!==p)}Me(t,r,o);break;case 1:if(!s&&(h(o,r),p=o.stateNode,typeof p.componentWillUnmount=="function"))try{p.props=o.memoizedProps,p.state=o.memoizedState,p.componentWillUnmount()}catch(V){An(o,r,V)}Me(t,r,o);break;case 21:Me(t,r,o);break;case 22:o.mode&1?(s=(p=s)||o.memoizedState!==null,Me(t,r,o),s=p):Me(t,r,o);break;default:Me(t,r,o)}}function ct(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new i),r.forEach(function(p){var g=Fg.bind(null,t,p);o.has(p)||(o.add(p),p.then(g,g))})}}function Ze(t,r){var o=r.deletions;if(o!==null)for(var p=0;p<o.length;p++){var g=o[p];try{var x=t,I=r,V=I;e:for(;V!==null;){switch(V.tag){case 5:Ee=V.stateNode,He=!1;break e;case 3:Ee=V.stateNode.containerInfo,He=!0;break e;case 4:Ee=V.stateNode.containerInfo,He=!0;break e}V=V.return}if(Ee===null)throw Error(d(160));Je(x,I,g),Ee=null,He=!1;var te=g.alternate;te!==null&&(te.return=null),g.return=null}catch(ye){An(g,r,ye)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)_t(r,t),r=r.sibling}function _t(t,r){var o=t.alternate,p=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ze(r,t),Tt(t),p&4){try{T(3,t,t.return),H(3,t)}catch(ot){An(t,t.return,ot)}try{T(5,t,t.return)}catch(ot){An(t,t.return,ot)}}break;case 1:Ze(r,t),Tt(t),p&512&&o!==null&&h(o,o.return);break;case 5:if(Ze(r,t),Tt(t),p&512&&o!==null&&h(o,o.return),t.flags&32){var g=t.stateNode;try{yt(g,"")}catch(ot){An(t,t.return,ot)}}if(p&4&&(g=t.stateNode,g!=null)){var x=t.memoizedProps,I=o!==null?o.memoizedProps:x,V=t.type,te=t.updateQueue;if(t.updateQueue=null,te!==null)try{V==="input"&&x.type==="radio"&&x.name!=null&&kt(g,x),St(V,I);var ye=St(V,x);for(I=0;I<te.length;I+=2){var Re=te[I],De=te[I+1];Re==="style"?Ar(g,De):Re==="dangerouslySetInnerHTML"?Ct(g,De):Re==="children"?yt(g,De):B(g,Re,De,ye)}switch(V){case"input":lt(g,x);break;case"textarea":ge(g,x);break;case"select":var Le=g._wrapperState.wasMultiple;g._wrapperState.wasMultiple=!!x.multiple;var et=x.value;et!=null?Ge(g,!!x.multiple,et,!1):Le!==!!x.multiple&&(x.defaultValue!=null?Ge(g,!!x.multiple,x.defaultValue,!0):Ge(g,!!x.multiple,x.multiple?[]:"",!1))}g[Mo]=x}catch(ot){An(t,t.return,ot)}}break;case 6:if(Ze(r,t),Tt(t),p&4){if(t.stateNode===null)throw Error(d(162));g=t.stateNode,x=t.memoizedProps;try{g.nodeValue=x}catch(ot){An(t,t.return,ot)}}break;case 3:if(Ze(r,t),Tt(t),p&4&&o!==null&&o.memoizedState.isDehydrated)try{Xr(r.containerInfo)}catch(ot){An(t,t.return,ot)}break;case 4:Ze(r,t),Tt(t);break;case 13:Ze(r,t),Tt(t),g=t.child,g.flags&8192&&(x=g.memoizedState!==null,g.stateNode.isHidden=x,!x||g.alternate!==null&&g.alternate.memoizedState!==null||(el=mt())),p&4&&ct(t);break;case 22:if(Re=o!==null&&o.memoizedState!==null,t.mode&1?(s=(ye=s)||Re,Ze(r,t),s=ye):Ze(r,t),Tt(t),p&8192){if(ye=t.memoizedState!==null,(t.stateNode.isHidden=ye)&&!Re&&(t.mode&1)!==0)for(a=t,Re=t.child;Re!==null;){for(De=a=Re;a!==null;){switch(Le=a,et=Le.child,Le.tag){case 0:case 11:case 14:case 15:T(4,Le,Le.return);break;case 1:h(Le,Le.return);var st=Le.stateNode;if(typeof st.componentWillUnmount=="function"){p=Le,o=Le.return;try{r=p,st.props=r.memoizedProps,st.state=r.memoizedState,st.componentWillUnmount()}catch(ot){An(p,o,ot)}}break;case 5:h(Le,Le.return);break;case 22:if(Le.memoizedState!==null){pr(De);continue}}et!==null?(et.return=Le,a=et):pr(De)}Re=Re.sibling}e:for(Re=null,De=t;;){if(De.tag===5){if(Re===null){Re=De;try{g=De.stateNode,ye?(x=g.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(V=De.stateNode,te=De.memoizedProps.style,I=te!=null&&te.hasOwnProperty("display")?te.display:null,V.style.display=Zn("display",I))}catch(ot){An(t,t.return,ot)}}}else if(De.tag===6){if(Re===null)try{De.stateNode.nodeValue=ye?"":De.memoizedProps}catch(ot){An(t,t.return,ot)}}else if((De.tag!==22&&De.tag!==23||De.memoizedState===null||De===t)&&De.child!==null){De.child.return=De,De=De.child;continue}if(De===t)break e;for(;De.sibling===null;){if(De.return===null||De.return===t)break e;Re===De&&(Re=null),De=De.return}Re===De&&(Re=null),De.sibling.return=De.return,De=De.sibling}}break;case 19:Ze(r,t),Tt(t),p&4&&ct(t);break;case 21:break;default:Ze(r,t),Tt(t)}}function Tt(t){var r=t.flags;if(r&2){try{e:{for(var o=t.return;o!==null;){if(re(o)){var p=o;break e}o=o.return}throw Error(d(160))}switch(p.tag){case 5:var g=p.stateNode;p.flags&32&&(yt(g,""),p.flags&=-33);var x=ve(t);Ae(t,x,g);break;case 3:case 4:var I=p.stateNode.containerInfo,V=ve(t);_e(t,V,I);break;default:throw Error(d(161))}}catch(te){An(t,t.return,te)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function Un(t,r,o){a=t,rn(t)}function rn(t,r,o){for(var p=(t.mode&1)!==0;a!==null;){var g=a,x=g.child;if(g.tag===22&&p){var I=g.memoizedState!==null||n;if(!I){var V=g.alternate,te=V!==null&&V.memoizedState!==null||s;V=n;var ye=s;if(n=I,(s=te)&&!ye)for(a=g;a!==null;)I=a,te=I.child,I.tag===22&&I.memoizedState!==null?wn(g):te!==null?(te.return=I,a=te):wn(g);for(;x!==null;)a=x,rn(x),x=x.sibling;a=g,n=V,s=ye}wr(t)}else(g.subtreeFlags&8772)!==0&&x!==null?(x.return=g,a=x):wr(t)}}function wr(t){for(;a!==null;){var r=a;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:s||H(5,r);break;case 1:var p=r.stateNode;if(r.flags&4&&!s)if(o===null)p.componentDidMount();else{var g=r.elementType===r.type?o.memoizedProps:xr(r.type,o.memoizedProps);p.componentDidUpdate(g,o.memoizedState,p.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&ra(r,x,p);break;case 3:var I=r.updateQueue;if(I!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}ra(r,I,o)}break;case 5:var V=r.stateNode;if(o===null&&r.flags&4){o=V;var te=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":te.autoFocus&&o.focus();break;case"img":te.src&&(o.src=te.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ye=r.alternate;if(ye!==null){var Re=ye.memoizedState;if(Re!==null){var De=Re.dehydrated;De!==null&&Xr(De)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}s||r.flags&512&&Y(r)}catch(Le){An(r,r.return,Le)}}if(r===t){a=null;break}if(o=r.sibling,o!==null){o.return=r.return,a=o;break}a=r.return}}function pr(t){for(;a!==null;){var r=a;if(r===t){a=null;break}var o=r.sibling;if(o!==null){o.return=r.return,a=o;break}a=r.return}}function wn(t){for(;a!==null;){var r=a;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{H(4,r)}catch(te){An(r,o,te)}break;case 1:var p=r.stateNode;if(typeof p.componentDidMount=="function"){var g=r.return;try{p.componentDidMount()}catch(te){An(r,g,te)}}var x=r.return;try{Y(r)}catch(te){An(r,x,te)}break;case 5:var I=r.return;try{Y(r)}catch(te){An(r,I,te)}}}catch(te){An(r,r.return,te)}if(r===t){a=null;break}var V=r.sibling;if(V!==null){V.return=r.return,a=V;break}a=r.return}}var kr=Math.ceil,Cn=K.ReactCurrentDispatcher,kn=K.ReactCurrentOwner,It=K.ReactCurrentBatchConfig,ht=0,Ot=null,sn=null,cn=0,qt=0,Sr=hi(0),Nt=0,ha=null,_r=0,Di=0,is=0,Ln=null,qn=null,el=0,Zl=1/0,fa=null,pd=!1,_p=null,ro=null,hd=!1,io=null,fd=0,Ju=0,Cp=null,md=-1,gd=0;function Ur(){return(ht&6)!==0?mt():md!==-1?md:md=mt()}function so(t){return(t.mode&1)===0?1:(ht&2)!==0&&cn!==0?cn&-cn:Yc.transition!==null?(gd===0&&(gd=yo()),gd):(t=Pt,t!==0||(t=window.event,t=t===void 0?16:ko(t.type)),t)}function ss(t,r,o,p){if(50<Ju)throw Ju=0,Cp=null,Error(d(185));tr(t,o,p),((ht&2)===0||t!==Ot)&&(t===Ot&&((ht&2)===0&&(Di|=o),Nt===4&&ao(t,cn)),ii(t,p),o===1&&ht===0&&(r.mode&1)===0&&(Zl=mt()+500,Pl&&Ts()))}function ii(t,r){var o=t.callbackNode;gt(t,r);var p=Fr(t,t===Ot?cn:0);if(p===0)o!==null&&jr(o),t.callbackNode=null,t.callbackPriority=0;else if(r=p&-p,t.callbackPriority!==r){if(o!=null&&jr(o),r===1)t.tag===0?qc(Gh.bind(null,t)):Ei(Gh.bind(null,t)),Bc(function(){(ht&6)===0&&Ts()}),o=null;else{switch(_a(p)){case 1:o=zr;break;case 4:o=Xt;break;case 16:o=Qe;break;case 536870912:o=Wi;break;default:o=Qe}o=tf(o,Kh.bind(null,t))}t.callbackPriority=r,t.callbackNode=o}}function Kh(t,r){if(md=-1,gd=0,(ht&6)!==0)throw Error(d(327));var o=t.callbackNode;if(eu()&&t.callbackNode!==o)return null;var p=Fr(t,t===Ot?cn:0);if(p===0)return null;if((p&30)!==0||(p&t.expiredLanes)!==0||r)r=yd(t,p);else{r=p;var g=ht;ht|=2;var x=Vh();(Ot!==t||cn!==r)&&(fa=null,Zl=mt()+500,nl(t,r));do try{Og();break}catch(V){Yh(t,V)}while(!0);Ol(),Cn.current=x,ht=g,sn!==null?r=0:(Ot=null,cn=0,r=Nt)}if(r!==0){if(r===2&&(g=go(t),g!==0&&(p=g,r=jp(t,g))),r===1)throw o=ha,nl(t,0),ao(t,p),ii(t,mt()),o;if(r===6)ao(t,p);else{if(g=t.current.alternate,(p&30)===0&&!Rg(g)&&(r=yd(t,p),r===2&&(x=go(t),x!==0&&(p=x,r=jp(t,x))),r===1))throw o=ha,nl(t,0),ao(t,p),ii(t,mt()),o;switch(t.finishedWork=g,t.finishedLanes=p,r){case 0:case 1:throw Error(d(345));case 2:rl(t,qn,fa);break;case 3:if(ao(t,p),(p&130023424)===p&&(r=el+500-mt(),10<r)){if(Fr(t,0)!==0)break;if(g=t.suspendedLanes,(g&p)!==p){Ur(),t.pingedLanes|=t.suspendedLanes&g;break}t.timeoutHandle=Zi(rl.bind(null,t,qn,fa),r);break}rl(t,qn,fa);break;case 4:if(ao(t,p),(p&4194240)===p)break;for(r=t.eventTimes,g=-1;0<p;){var I=31-xe(p);x=1<<I,I=r[I],I>g&&(g=I),p&=~x}if(p=g,p=mt()-p,p=(120>p?120:480>p?480:1080>p?1080:1920>p?1920:3e3>p?3e3:4320>p?4320:1960*kr(p/1960))-p,10<p){t.timeoutHandle=Zi(rl.bind(null,t,qn,fa),p);break}rl(t,qn,fa);break;case 5:rl(t,qn,fa);break;default:throw Error(d(329))}}}return ii(t,mt()),t.callbackNode===o?Kh.bind(null,t):null}function jp(t,r){var o=Ln;return t.current.memoizedState.isDehydrated&&(nl(t,r).flags|=256),t=yd(t,r),t!==2&&(r=qn,qn=o,r!==null&&Tp(r)),t}function Tp(t){qn===null?qn=t:qn.push.apply(qn,t)}function Rg(t){for(var r=t;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var p=0;p<o.length;p++){var g=o[p],x=g.getSnapshot;g=g.value;try{if(!Sn(x(),g))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ao(t,r){for(r&=~is,r&=~Di,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var o=31-xe(r),p=1<<o;t[o]=-1,r&=~p}}function Gh(t){if((ht&6)!==0)throw Error(d(327));eu();var r=Fr(t,0);if((r&1)===0)return ii(t,mt()),null;var o=yd(t,r);if(t.tag!==0&&o===2){var p=go(t);p!==0&&(r=p,o=jp(t,p))}if(o===1)throw o=ha,nl(t,0),ao(t,r),ii(t,mt()),o;if(o===6)throw Error(d(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,rl(t,qn,fa),ii(t,mt()),null}function Np(t,r){var o=ht;ht|=1;try{return t(r)}finally{ht=o,ht===0&&(Zl=mt()+500,Pl&&Ts())}}function tl(t){io!==null&&io.tag===0&&(ht&6)===0&&eu();var r=ht;ht|=1;var o=It.transition,p=Pt;try{if(It.transition=null,Pt=1,t)return t()}finally{Pt=p,It.transition=o,ht=r,(ht&6)===0&&Ts()}}function Ep(){qt=Sr.current,tn(Sr)}function nl(t,r){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Do(o)),sn!==null)for(o=sn.return;o!==null;){var p=o;switch(Al(p),p.tag){case 1:p=p.type.childContextTypes,p!=null&&Fa();break;case 3:Ri(),tn(yr),tn(Jn),sa();break;case 5:ju(p);break;case 4:Ri();break;case 13:tn(un);break;case 19:tn(un);break;case 10:Hn(p.type._context);break;case 22:case 23:Ep()}o=o.return}if(Ot=t,sn=t=oo(t.current,null),cn=qt=r,Nt=0,ha=null,is=Di=_r=0,qn=Ln=null,Ps!==null){for(r=0;r<Ps.length;r++)if(o=Ps[r],p=o.interleaved,p!==null){o.interleaved=null;var g=p.next,x=o.pending;if(x!==null){var I=x.next;x.next=g,p.next=I}o.pending=p}Ps=null}return t}function Yh(t,r){do{var o=sn;try{if(Ol(),zl.current=Vo,Ko){for(var p=mn.memoizedState;p!==null;){var g=p.queue;g!==null&&(g.pending=null),p=p.next}Ko=!1}if(aa=0,At=Bn=mn=null,Go=!1,Yo=0,kn.current=null,o===null||o.return===null){Nt=1,ha=r,sn=null;break}e:{var x=t,I=o.return,V=o,te=r;if(r=cn,V.flags|=32768,te!==null&&typeof te=="object"&&typeof te.then=="function"){var ye=te,Re=V,De=Re.tag;if((Re.mode&1)===0&&(De===0||De===11||De===15)){var Le=Re.alternate;Le?(Re.updateQueue=Le.updateQueue,Re.memoizedState=Le.memoizedState,Re.lanes=Le.lanes):(Re.updateQueue=null,Re.memoizedState=null)}var et=qu(I);if(et!==null){et.flags&=-257,da(et,I,V,x,r),et.mode&1&&ad(x,ye,r),r=et,te=ye;var st=r.updateQueue;if(st===null){var ot=new Set;ot.add(te),r.updateQueue=ot}else st.add(te);break e}else{if((r&1)===0){ad(x,ye,r),Pp();break e}te=Error(d(426))}}else if(nn&&V.mode&1){var $n=qu(I);if($n!==null){($n.flags&65536)===0&&($n.flags|=256),da($n,I,V,x,r),Ua(ca(te,V));break e}}x=te=ca(te,V),Nt!==4&&(Nt=2),Ln===null?Ln=[x]:Ln.push(x),x=I;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var pe=Ul(x,te,r);Ka(x,pe);break e;case 1:V=te;var se=x.type,me=x.stateNode;if((x.flags&128)===0&&(typeof se.getDerivedStateFromError=="function"||me!==null&&typeof me.componentDidCatch=="function"&&(ro===null||!ro.has(me)))){x.flags|=65536,r&=-r,x.lanes|=r;var Be=Uu(x,V,r);Ka(x,Be);break e}}x=x.return}while(x!==null)}Xh(o)}catch(dt){r=dt,sn===o&&o!==null&&(sn=o=o.return);continue}break}while(!0)}function Vh(){var t=Cn.current;return Cn.current=Vo,t===null?Vo:t}function Pp(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),Ot===null||(_r&268435455)===0&&(Di&268435455)===0||ao(Ot,cn)}function yd(t,r){var o=ht;ht|=2;var p=Vh();(Ot!==t||cn!==r)&&(fa=null,nl(t,r));do try{Ig();break}catch(g){Yh(t,g)}while(!0);if(Ol(),ht=o,Cn.current=p,sn!==null)throw Error(d(261));return Ot=null,cn=0,Nt}function Ig(){for(;sn!==null;)Jh(sn)}function Og(){for(;sn!==null&&!Si();)Jh(sn)}function Jh(t){var r=ef(t.alternate,t,qt);t.memoizedProps=t.pendingProps,r===null?Xh(t):sn=r,kn.current=null}function Xh(t){var r=t;do{var o=r.alternate;if(t=r.return,(r.flags&32768)===0){if(o=Ql(o,r,qt),o!==null){sn=o;return}}else{if(o=e(o,r),o!==null){o.flags&=32767,sn=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Nt=6,sn=null;return}}if(r=r.sibling,r!==null){sn=r;return}sn=r=t}while(r!==null);Nt===0&&(Nt=5)}function rl(t,r,o){var p=Pt,g=It.transition;try{It.transition=null,Pt=1,Dg(t,r,o,p)}finally{It.transition=g,Pt=p}return null}function Dg(t,r,o,p){do eu();while(io!==null);if((ht&6)!==0)throw Error(d(327));o=t.finishedWork;var g=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(d(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(Sa(t,x),t===Ot&&(sn=Ot=null,cn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||hd||(hd=!0,tf(Qe,function(){return eu(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=It.transition,It.transition=null;var I=Pt;Pt=1;var V=ht;ht|=4,kn.current=null,_(t,o),_t(o,t),fp(Qi),_i=!!Nl,Qi=Nl=null,t.current=o,Un(o),us(),ht=V,Pt=I,It.transition=x}else t.current=o;if(hd&&(hd=!1,io=t,fd=g),x=t.pendingLanes,x===0&&(ro=null),G(o.stateNode),ii(t,mt()),r!==null)for(p=t.onRecoverableError,o=0;o<r.length;o++)g=r[o],p(g.value,{componentStack:g.stack,digest:g.digest});if(pd)throw pd=!1,t=_p,_p=null,t;return(fd&1)!==0&&t.tag!==0&&eu(),x=t.pendingLanes,(x&1)!==0?t===Cp?Ju++:(Ju=0,Cp=t):Ju=0,Ts(),null}function eu(){if(io!==null){var t=_a(fd),r=It.transition,o=Pt;try{if(It.transition=null,Pt=16>t?16:t,io===null)var p=!1;else{if(t=io,io=null,fd=0,(ht&6)!==0)throw Error(d(331));var g=ht;for(ht|=4,a=t.current;a!==null;){var x=a,I=x.child;if((a.flags&16)!==0){var V=x.deletions;if(V!==null){for(var te=0;te<V.length;te++){var ye=V[te];for(a=ye;a!==null;){var Re=a;switch(Re.tag){case 0:case 11:case 15:T(8,Re,x)}var De=Re.child;if(De!==null)De.return=Re,a=De;else for(;a!==null;){Re=a;var Le=Re.sibling,et=Re.return;if(ae(Re),Re===ye){a=null;break}if(Le!==null){Le.return=et,a=Le;break}a=et}}}var st=x.alternate;if(st!==null){var ot=st.child;if(ot!==null){st.child=null;do{var $n=ot.sibling;ot.sibling=null,ot=$n}while(ot!==null)}}a=x}}if((x.subtreeFlags&2064)!==0&&I!==null)I.return=x,a=I;else e:for(;a!==null;){if(x=a,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:T(9,x,x.return)}var pe=x.sibling;if(pe!==null){pe.return=x.return,a=pe;break e}a=x.return}}var se=t.current;for(a=se;a!==null;){I=a;var me=I.child;if((I.subtreeFlags&2064)!==0&&me!==null)me.return=I,a=me;else e:for(I=se;a!==null;){if(V=a,(V.flags&2048)!==0)try{switch(V.tag){case 0:case 11:case 15:H(9,V)}}catch(dt){An(V,V.return,dt)}if(V===I){a=null;break e}var Be=V.sibling;if(Be!==null){Be.return=V.return,a=Be;break e}a=V.return}}if(ht=g,Ts(),E&&typeof E.onPostCommitFiberRoot=="function")try{E.onPostCommitFiberRoot(Mn,t)}catch{}p=!0}return p}finally{Pt=o,It.transition=r}}return!1}function Qh(t,r,o){r=ca(o,r),r=Ul(t,r,1),t=mi(t,r,1),r=Ur(),t!==null&&(tr(t,1,r),ii(t,r))}function An(t,r,o){if(t.tag===3)Qh(t,t,o);else for(;r!==null;){if(r.tag===3){Qh(r,t,o);break}else if(r.tag===1){var p=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof p.componentDidCatch=="function"&&(ro===null||!ro.has(p))){t=ca(o,t),t=Uu(r,t,1),r=mi(r,t,1),t=Ur(),r!==null&&(tr(r,1,t),ii(r,t));break}}r=r.return}}function Mg(t,r,o){var p=t.pingCache;p!==null&&p.delete(r),r=Ur(),t.pingedLanes|=t.suspendedLanes&o,Ot===t&&(cn&o)===o&&(Nt===4||Nt===3&&(cn&130023424)===cn&&500>mt()-el?nl(t,0):is|=o),ii(t,r)}function Zh(t,r){r===0&&((t.mode&1)===0?r=1:(r=Ut,Ut<<=1,(Ut&130023424)===0&&(Ut=4194304)));var o=Ur();t=Li(t,r),t!==null&&(tr(t,r,o),ii(t,o))}function zg(t){var r=t.memoizedState,o=0;r!==null&&(o=r.retryLane),Zh(t,o)}function Fg(t,r){var o=0;switch(t.tag){case 13:var p=t.stateNode,g=t.memoizedState;g!==null&&(o=g.retryLane);break;case 19:p=t.stateNode;break;default:throw Error(d(314))}p!==null&&p.delete(r),Zh(t,o)}var ef;ef=function(t,r,o){if(t!==null)if(t.memoizedProps!==r.pendingProps||yr.current)rr=!0;else{if((t.lanes&o)===0&&(r.flags&128)===0)return rr=!1,Sp(t,r,o);rr=(t.flags&131072)!==0}else rr=!1,nn&&(r.flags&1048576)!==0&&Ll(r,Er,r.index);switch(r.lanes=0,r.tag){case 2:var p=r.type;Xl(t,r),t=r.pendingProps;var g=za(r,Jn.current);ta(r,o),g=Hl(null,r,p,t,g,o);var x=Tu();return r.flags|=1,typeof g=="object"&&g!==null&&typeof g.render=="function"&&g.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,cr(p)?(x=!0,Wa(r)):x=!1,r.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,Dl(r),g.updater=Xo,r.stateNode=g,g._reactInternals=r,Wu(r,p,t,o),r=no(null,r,p,!0,x,o)):(r.tag=0,nn&&x&&Qs(r),br(null,r,g,o),r=r.child),r;case 16:p=r.elementType;e:{switch(Xl(t,r),t=r.pendingProps,g=p._init,p=g(p._payload),r.type=p,g=r.tag=Hg(p),t=xr(p,t),g){case 0:r=pa(null,r,p,t,o);break e;case 1:r=ri(null,r,p,t,o);break e;case 11:r=ld(null,r,p,t,o);break e;case 14:r=ud(null,r,p,xr(p.type,t),o);break e}throw Error(d(306,p,""))}return r;case 0:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:xr(p,g),pa(t,r,p,g,o);case 1:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:xr(p,g),ri(t,r,p,g,o);case 3:e:{if($l(r),t===null)throw Error(d(387));p=r.pendingProps,x=r.memoizedState,g=x.element,na(t,r),Ml(r,p,null,o);var I=r.memoizedState;if(p=I.element,x.isDehydrated)if(x={element:p,isDehydrated:!1,cache:I.cache,pendingSuspenseBoundaries:I.pendingSuspenseBoundaries,transitions:I.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){g=ca(Error(d(423)),r),r=$u(t,r,p,o,g);break e}else if(p!==g){g=ca(Error(d(424)),r),r=$u(t,r,p,o,g);break e}else for(Pn=_s(r.stateNode.containerInfo.firstChild),vr=r,nn=!0,ei=null,o=Bo(r,null,p,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ba(),p===g){r=Pr(t,r,o);break e}br(t,r,p,o)}r=r.child}return r;case 5:return Cu(r),t===null&&Rl(r),p=r.type,g=r.pendingProps,x=t!==null?t.memoizedProps:null,I=g.children,Gs(p,g)?I=null:x!==null&&Gs(p,x)&&(r.flags|=32),ql(t,r),br(t,r,I,o),r.child;case 6:return t===null&&Rl(r),null;case 13:return Yl(t,r,o);case 4:return ia(r,r.stateNode.containerInfo),p=r.pendingProps,t===null?r.child=Es(r,null,p,o):br(t,r,p,o),r.child;case 11:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:xr(p,g),ld(t,r,p,g,o);case 7:return br(t,r,r.pendingProps,o),r.child;case 8:return br(t,r,r.pendingProps.children,o),r.child;case 12:return br(t,r,r.pendingProps.children,o),r.child;case 10:e:{if(p=r.type._context,g=r.pendingProps,x=r.memoizedProps,I=g.value,Qt(Uo,p._currentValue),p._currentValue=I,x!==null)if(Sn(x.value,I)){if(x.children===g.children&&!yr.current){r=Pr(t,r,o);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var V=x.dependencies;if(V!==null){I=x.child;for(var te=V.firstContext;te!==null;){if(te.context===p){if(x.tag===1){te=Ai(-1,o&-o),te.tag=2;var ye=x.updateQueue;if(ye!==null){ye=ye.shared;var Re=ye.pending;Re===null?te.next=te:(te.next=Re.next,Re.next=te),ye.pending=te}}x.lanes|=o,te=x.alternate,te!==null&&(te.lanes|=o),$a(x.return,o,r),V.lanes|=o;break}te=te.next}}else if(x.tag===10)I=x.type===r.type?null:x.child;else if(x.tag===18){if(I=x.return,I===null)throw Error(d(341));I.lanes|=o,V=I.alternate,V!==null&&(V.lanes|=o),$a(I,o,r),I=x.sibling}else I=x.child;if(I!==null)I.return=x;else for(I=x;I!==null;){if(I===r){I=null;break}if(x=I.sibling,x!==null){x.return=I.return,I=x;break}I=I.return}x=I}br(t,r,g.children,o),r=r.child}return r;case 9:return g=r.type,p=r.pendingProps.children,ta(r,o),g=Br(g),p=p(g),r.flags|=1,br(t,r,p,o),r.child;case 14:return p=r.type,g=xr(p,r.pendingProps),g=xr(p.type,g),ud(t,r,p,g,o);case 15:return Zt(t,r,r.type,r.pendingProps,o);case 17:return p=r.type,g=r.pendingProps,g=r.elementType===p?g:xr(p,g),Xl(t,r),r.tag=1,cr(p)?(t=!0,Wa(r)):t=!1,ta(r,o),rd(r,p,g),Wu(r,p,g,o),no(null,r,p,!0,t,o);case 19:return Yu(t,r,o);case 22:return cd(t,r,o)}throw Error(d(156,r.tag))};function tf(t,r){return Fi(t,r)}function Wg(t,r,o,p){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=p,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,r,o,p){return new Wg(t,r,o,p)}function Lp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Hg(t){if(typeof t=="function")return Lp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Fe)return 11;if(t===P)return 14}return 2}function oo(t,r){var o=t.alternate;return o===null?(o=Mi(t.tag,r,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=r,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,r=t.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function vd(t,r,o,p,g,x){var I=2;if(p=t,typeof t=="function")Lp(t)&&(I=1);else if(typeof t=="string")I=5;else e:switch(t){case J:return il(o.children,g,x,r);case le:I=8,g|=8;break;case Ce:return t=Mi(12,o,r,g|2),t.elementType=Ce,t.lanes=x,t;case ne:return t=Mi(13,o,r,g),t.elementType=ne,t.lanes=x,t;case we:return t=Mi(19,o,r,g),t.elementType=we,t.lanes=x,t;case Q:return xd(o,g,x,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Se:I=10;break e;case oe:I=9;break e;case Fe:I=11;break e;case P:I=14;break e;case ee:I=16,p=null;break e}throw Error(d(130,t==null?t:typeof t,""))}return r=Mi(I,o,r,g),r.elementType=t,r.type=p,r.lanes=x,r}function il(t,r,o,p){return t=Mi(7,t,p,r),t.lanes=o,t}function xd(t,r,o,p){return t=Mi(22,t,p,r),t.elementType=Q,t.lanes=o,t.stateNode={isHidden:!1},t}function Ap(t,r,o){return t=Mi(6,t,null,r),t.lanes=o,t}function Rp(t,r,o){return r=Mi(4,t.children!==null?t.children:[],t.key,r),r.lanes=o,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function Bg(t,r,o,p,g){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ds(0),this.expirationTimes=ds(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.identifierPrefix=p,this.onRecoverableError=g,this.mutableSourceEagerHydrationData=null}function Ip(t,r,o,p,g,x,I,V,te){return t=new Bg(t,r,o,V,te),r===1?(r=1,x===!0&&(r|=8)):r=0,x=Mi(3,null,null,r),t.current=x,x.stateNode=t,x.memoizedState={element:p,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dl(x),t}function Ug(t,r,o){var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ue,key:p==null?null:""+p,children:t,containerInfo:r,implementation:o}}function nf(t){if(!t)return js;t=t._reactInternals;e:{if(Dn(t)!==t||t.tag!==1)throw Error(d(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(cr(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(d(171))}if(t.tag===1){var o=t.type;if(cr(o))return wu(t,o,r)}return r}function rf(t,r,o,p,g,x,I,V,te){return t=Ip(o,p,!0,t,g,x,I,V,te),t.context=nf(null),o=t.current,p=Ur(),g=so(o),x=Ai(p,g),x.callback=r??null,mi(o,x,g),t.current.lanes=g,tr(t,g,p),ii(t,p),t}function bd(t,r,o,p){var g=r.current,x=Ur(),I=so(g);return o=nf(o),r.context===null?r.context=o:r.pendingContext=o,r=Ai(x,I),r.payload={element:t},p=p===void 0?null:p,p!==null&&(r.callback=p),t=mi(g,r,I),t!==null&&(ss(t,g,I,x),$o(t,g,I)),I}function wd(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function sf(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<r?o:r}}function Op(t,r){sf(t,r),(t=t.alternate)&&sf(t,r)}function qg(){return null}var af=typeof reportError=="function"?reportError:function(t){console.error(t)};function Dp(t){this._internalRoot=t}kd.prototype.render=Dp.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(d(409));bd(t,r,null,null)},kd.prototype.unmount=Dp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;tl(function(){bd(null,t,null,null)}),r[es]=null}};function kd(t){this._internalRoot=t}kd.prototype.unstable_scheduleHydration=function(t){if(t){var r=xo();t={blockedOn:null,target:t,priority:r};for(var o=0;o<ar.length&&r!==0&&r<ar[o].priority;o++);ar.splice(o,0,t),o===0&&fl(t)}};function Mp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Sd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function of(){}function $g(t,r,o,p,g){if(g){if(typeof p=="function"){var x=p;p=function(){var ye=wd(I);x.call(ye)}}var I=rf(r,p,t,0,null,!1,!1,"",of);return t._reactRootContainer=I,t[es]=I.current,ws(t.nodeType===8?t.parentNode:t),tl(),I}for(;g=t.lastChild;)t.removeChild(g);if(typeof p=="function"){var V=p;p=function(){var ye=wd(te);V.call(ye)}}var te=Ip(t,0,!1,null,null,!1,!1,"",of);return t._reactRootContainer=te,t[es]=te.current,ws(t.nodeType===8?t.parentNode:t),tl(function(){bd(r,te,o,p)}),te}function _d(t,r,o,p,g){var x=o._reactRootContainer;if(x){var I=x;if(typeof g=="function"){var V=g;g=function(){var te=wd(I);V.call(te)}}bd(r,I,t,g)}else I=$g(o,r,t,g,p);return wd(I)}vo=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var o=hn(r.pendingLanes);o!==0&&(Ws(r,o|1),ii(r,mt()),(ht&6)===0&&(Zl=mt()+500,Ts()))}break;case 13:tl(function(){var p=Li(t,1);if(p!==null){var g=Ur();ss(p,t,1,g)}}),Op(t,1)}},ps=function(t){if(t.tag===13){var r=Li(t,134217728);if(r!==null){var o=Ur();ss(r,t,134217728,o)}Op(t,134217728)}},Ca=function(t){if(t.tag===13){var r=so(t),o=Li(t,r);if(o!==null){var p=Ur();ss(o,t,r,p)}Op(t,r)}},xo=function(){return Pt},ja=function(t,r){var o=Pt;try{return Pt=t,r()}finally{Pt=o}},fr=function(t,r,o){switch(r){case"input":if(lt(t,o),r=o.name,o.type==="radio"&&r!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var p=o[r];if(p!==t&&p.form===t.form){var g=bn(p);if(!g)throw Error(d(90));zt(p),lt(p,g)}}}break;case"textarea":ge(t,o);break;case"select":r=o.value,r!=null&&Ge(t,!!o.multiple,r,!1)}},yn=Np,Jt=tl;var Kg={usingClientEntryPoint:!1,Events:[fn,_n,bn,er,In,Np]},Xu={findFiberByHostInstance:En,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gg={bundleType:Xu.bundleType,version:Xu.version,rendererPackageName:Xu.rendererPackageName,rendererConfig:Xu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:K.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=sr(t),t===null?null:t.stateNode},findFiberByHostInstance:Xu.findFiberByHostInstance||qg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cd.isDisabled&&Cd.supportsFiber)try{Mn=Cd.inject(Gg),E=Cd}catch{}}return si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Kg,si.createPortal=function(t,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Mp(r))throw Error(d(200));return Ug(t,r,null,o)},si.createRoot=function(t,r){if(!Mp(t))throw Error(d(299));var o=!1,p="",g=af;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(p=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),r=Ip(t,1,!1,null,null,o,!1,p,g),t[es]=r.current,ws(t.nodeType===8?t.parentNode:t),new Dp(r)},si.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(d(188)):(t=Object.keys(t).join(","),Error(d(268,t)));return t=sr(r),t=t===null?null:t.stateNode,t},si.flushSync=function(t){return tl(t)},si.hydrate=function(t,r,o){if(!Sd(r))throw Error(d(200));return _d(null,t,r,!0,o)},si.hydrateRoot=function(t,r,o){if(!Mp(t))throw Error(d(405));var p=o!=null&&o.hydratedSources||null,g=!1,x="",I=af;if(o!=null&&(o.unstable_strictMode===!0&&(g=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(I=o.onRecoverableError)),r=rf(r,null,t,1,o??null,g,!1,x,I),t[es]=r.current,ws(t),p)for(t=0;t<p.length;t++)o=p[t],g=o._getVersion,g=g(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,g]:r.mutableSourceEagerHydrationData.push(o,g);return new kd(r)},si.render=function(t,r,o){if(!Sd(r))throw Error(d(200));return _d(null,t,r,!1,o)},si.unmountComponentAtNode=function(t){if(!Sd(t))throw Error(d(40));return t._reactRootContainer?(tl(function(){_d(null,null,t,!1,function(){t._reactRootContainer=null,t[es]=null})}),!0):!1},si.unstable_batchedUpdates=Np,si.unstable_renderSubtreeIntoContainer=function(t,r,o,p){if(!Sd(o))throw Error(d(200));if(t==null||t._reactInternals===void 0)throw Error(d(38));return _d(t,r,o,!1,p)},si.version="18.3.1-next-f1338f8080-20240426",si}var mf;function iy(){if(mf)return Wp.exports;mf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(c){console.error(c)}}return l(),Wp.exports=ry(),Wp.exports}var gf;function sy(){if(gf)return jd;gf=1;var l=iy();return jd.createRoot=l.createRoot,jd.hydrateRoot=l.hydrateRoot,jd}var ay=sy();const oy=[["Avery","Morgan","averym","Avery","p1"],["Jordan","Brooks","jbrooks17","Jordan Brooks","p1"],["Taylor","Reed","treed","T. Reed","p1"],["Casey","Nguyen","cnguyen","Casey","p1"],["Riley","Davis","rileyd","Riley","p1"],["Maya","Patel","maya-p","Maya","p3"],["Cameron","Lee","clee","Cameron Lee","p3"],["Sydney","Wilson","sydneyw","Sydney","p3"],["Quinn","Martinez","qmartinez","Quinn","p3"],["Bailey","Adams","bailey_a","Bailey","p5"],["Sam","Rivera","rivera-s","Sam","p5"],["Charlie","Brown","charlieb","Charlie","p6"],["Drew","Johnson","drewj","Drew","p6"],["Alex","Kim","alexk","Alex","p7"],["Robin","Clark","robin-c","Robin","p7"],["Jamie","Flores","jflores","Jamie","p8"]],oh=oy.map(([l,c,d,f,m],y)=>({id:`sample-${y+1}`,first:l,last:c,sheetName:y===3||y===11?null:`${l} ${c}`,github:d,studentName:f,sections:y===0?["p1","p3"]:[m],status:y%5===0?"Active now":y%4===0?"Viewing page":"No recent signal",current:y%3===0?"Strings and Variables":y%3===1?"Format a Summary":"Intro to Arrays",assignments:[{id:"strings",name:"Strings and Variables",type:"Lesson",status:"Completed",score:y%4===0?null:8+y%3,possible:10,submitted:"2026-11-02"},{id:"summary",name:"Format a Summary",type:"Challenge",status:y%4===0?"Started":"Completed",score:y%4===0?null:11+y%5,possible:15,submitted:"2026-11-03"},{id:"decisions",name:"Decision Tree",type:"Challenge",status:y%3===0?"Submitted":"Needs revision",score:y%3===0?10:null,possible:20,submitted:"2026-10-28"},{id:"reflection",name:"Debugging Reflection",type:"Lesson",status:"Practice completed",score:null,possible:5,submitted:"2026-10-26"}],weekly:{"2026-11-02":y%4===0?0:19+y%6,"2026-10-26":y%3===0?12:8+y%5}})),ly=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Hd(l=new Date){const c=Object.fromEntries(ly.formatToParts(l).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(Date.UTC(Number(c.year),Number(c.month)-1,Number(c.day)));return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function uy(l=new Date,c=8){const d=new Date(Hd(l)+"T12:00:00Z");return Array.from({length:c},(f,m)=>{const y=new Date(d);return y.setUTCDate(y.getUTCDate()-m*7),y.toISOString().slice(0,10)})}const pc=l=>new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}),cy=(l,c,d)=>`${l}|${c}|${d}`;function dy({response:l,type:c,aiUse:d,aiDetails:f}){return["essay","logic-puzzle"].includes(c)?String(l).trim().length<10?"Write your answer and explain your thinking.":["none","disclosed"].includes(d)?d==="disclosed"&&String(f).trim().length<5?"Describe which parts involved AI.":"":"Complete the AI-use declaration.":"Select an essay or logic puzzle."}const py=[{id:"seed-journal-1",sectionId:"p1",studentId:"sample-2",studentName:"Jordan Brooks",courseId:"computer-science-1",week:Hd(),type:"essay",response:"When I debug code, I first reproduce the problem and read the error carefully. Next I try one small change and test again. I keep notes so I can explain what fixed the problem and why.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()},{id:"seed-journal-2",sectionId:"p1",studentId:"sample-3",studentName:"Taylor Reed",courseId:"computer-science-1",week:Hd(),type:"logic-puzzle",response:"The differences are 4, 6, 8, and 10. The next difference is 12, so the next number is 42. This also follows the pattern n(n+1), starting at n = 1.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()}],Is={"game-programming":[{id:"csharp-foundations",title:"C# Foundations",description:"Build the logic behind games.",lessons:["csharp-variables","csharp-conditionals"]},{id:"unity-systems",title:"Unity Gameplay",description:"Connect scripts and game mechanics.",lessons:["unity-colliders","unity-player-controller","unity-score"]}],"mobile-app-dev":[{id:"web-basics",title:"Web Foundations",description:"Create and style interface elements.",lessons:["web-layout","web-events"]},{id:"react-foundations",title:"React Essentials",description:"Build reusable and interactive UI.",lessons:["react-components","react-state"]}],uil:[{id:"java-language",title:"Java Language & Tracing",description:"Reason about loops and variables.",lessons:["uil-loops","uil-methods"]},{id:"java-data",title:"Data Structures",description:"Trace arrays and string operations.",lessons:["uil-arrays","uil-strings"]}],"tsi-math":[{id:"tsi-quantitative",title:"Quantitative Reasoning",description:"Rates, ratios, percentages, and proportions.",lessons:["tsi-ratios","tsi-percents"]},{id:"tsi-algebra",title:"Algebraic Reasoning",description:"Solve equations and interpret graphs.",lessons:["tsi-equations","tsi-slope"]}],capstone:[{id:"capstone-discover",title:"Discover the Problem",description:"Investigate a need worth solving.",lessons:["capstone-discovery","capstone-interviews"]},{id:"capstone-validate",title:"Prototype & Validate",description:"Turn evidence into an iterated prototype.",lessons:["capstone-prototype","capstone-feedback"]}]},wc=[{id:"asvab",title:"ASVAB",subtitle:"Military aptitude",description:"Start with the four AFQT subjects; technical subtests can be added later.",reference:"https://www.officialasvab.com/applicants/sample-questions/",topics:[{id:"asvab-ar",title:"Arithmetic Reasoning",description:"Use math to solve everyday word problems.",questions:[{id:"asvab-ar-sample-01",prompt:"A supply team divides 96 bolts equally among 8 tool kits. How many bolts go into each kit?",options:["8","10","12","16"],correct:2,explanation:"Divide 96 by 8. Each tool kit receives 12 bolts."},{id:"asvab-ar-sample-02",prompt:"A delivery vehicle travels 180 miles in 3 hours at a steady speed. What is its average speed?",options:["45 mph","60 mph","75 mph","90 mph"],correct:1,explanation:"Average speed equals distance divided by time: 180 ÷ 3 = 60 mph."}]},{id:"asvab-wk",title:"Word Knowledge",description:"Practice synonyms and vocabulary in context.",questions:[{id:"asvab-wk-sample-01",prompt:'In the sentence "The technician was meticulous when checking each connection," meticulous most nearly means:',options:["hurried","careful","uninterested","unprepared"],correct:1,explanation:"Meticulous describes someone who gives careful attention to detail."},{id:"asvab-wk-sample-02",prompt:'The word "scarce" most nearly means:',options:["plentiful","fragile","limited","unusual"],correct:2,explanation:"If something is scarce, there is not much of it available."}]},{id:"asvab-pc",title:"Paragraph Comprehension",description:"Identify main ideas and supporting details.",questions:[{id:"asvab-pc-sample-01",prompt:"Passage: The neighborhood library added Saturday hours because weekday attendance had increased. Staff hope the extra day will help working families visit. Why did the library extend its schedule?",options:["To replace weekday hours","To make visits easier for more people","To reduce staff","To host only weekend events"],correct:1,explanation:"The passage says Saturday hours respond to demand and help working families visit."},{id:"asvab-pc-sample-02",prompt:"Passage: Before using the lab, workers inspect equipment, record damaged items, and report problems. This routine helps prevent interruptions and injuries. What is the main purpose of the routine?",options:["Improving safety and reliability","Making the lab look new","Reducing all written records","Increasing equipment costs"],correct:0,explanation:"The checklist catches problems early and lowers risk to people and equipment."}]},{id:"asvab-mk",title:"Mathematics Knowledge",description:"Review algebra, geometry, and number sense.",questions:[{id:"asvab-mk-sample-01",prompt:"Solve for x: 3(x − 2) = 15.",options:["3","5","7","9"],correct:2,explanation:"Divide by 3: x − 2 = 5. Add 2: x = 7."},{id:"asvab-mk-sample-02",prompt:"What is the area of a triangle with a base of 10 units and a height of 7 units?",options:["17 square units","35 square units","70 square units","140 square units"],correct:1,explanation:"Triangle area is one-half times base times height: (10 × 7) ÷ 2 = 35."}]}]},{id:"sat",title:"SAT",subtitle:"Digital SAT",description:"Practice the Reading and Writing and Math sections. These samples are not adaptive and do not produce SAT scores.",reference:"https://satsuite.collegeboard.org/sat/practice-preparation",topics:[{id:"sat-rw",title:"Reading and Writing",description:"Interpret short passages, revise sentences, and choose transitions.",questions:[{id:"sat-rw-sample-01",prompt:'Choose the best transition: "Maya planned to bike to school. _____, heavy rain forced her to take the bus."',options:["For example","However","Similarly","Therefore"],correct:1,explanation:"However signals the contrast between Maya's plan and what happened."},{id:"sat-rw-sample-02",prompt:"Choose the grammatically correct sentence.",options:["Each of the notebooks have a label.","Each of the notebooks has a label.","Each of the notebooks are labeled.","Each of the notebook have labels."],correct:1,explanation:"The subject each is singular, so it takes has."}]},{id:"sat-math",title:"Math",description:"Use algebra and problem-solving strategies.",questions:[{id:"sat-math-sample-01",prompt:"If f(x) = 2x + 5, what is f(4)?",options:["9","11","13","18"],correct:2,explanation:"Substitute 4 for x: f(4) = 2(4) + 5 = 13."},{id:"sat-math-sample-02",prompt:"If 2x + y = 11 and y = 3, what is x?",options:["3","4","5","7"],correct:1,explanation:"Replace y with 3: 2x + 3 = 11, so 2x = 8 and x = 4."}]}]},{id:"act",title:"ACT",subtitle:"Enhanced ACT",description:"Practice English, Math, Reading, and optional Science using the updated ACT structure.",reference:"https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/act-exam-sections-and-structure.html",topics:[{id:"act-english",title:"English",description:"Revise sentences for grammar and clarity.",questions:[{id:"act-english-sample-01",prompt:'Choose the correct verb: "The team of engineers _____ ready to begin."',options:["are","is","were","have"],correct:1,explanation:"The singular subject team takes the singular verb is."},{id:"act-english-sample-02",prompt:"Choose the correctly punctuated sentence.",options:["After the storm the street was quiet.","After the storm, the street was quiet.","After, the storm the street was quiet.","After the storm the, street was quiet."],correct:1,explanation:"An introductory phrase is commonly followed by a comma."}]},{id:"act-math",title:"Math",description:"Practice algebra, geometry, and problem solving.",questions:[{id:"act-math-sample-01",prompt:"What is the slope of the line through (2, 1) and (6, 9)?",options:["1","2","4","8"],correct:1,explanation:"Slope = change in y ÷ change in x = (9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2."},{id:"act-math-sample-02",prompt:"A rectangle measures 8 inches by 5 inches. What is its perimeter?",options:["13 inches","26 inches","40 inches","80 inches"],correct:1,explanation:"Perimeter = 2(length + width) = 2(8 + 5) = 26 inches."}]},{id:"act-reading",title:"Reading",description:"Find key details and reasonable inferences.",questions:[{id:"act-reading-sample-01",prompt:"Passage: Lena repaired an old bicycle rather than buy a new one. She replaced the chain and adjusted the brakes so she could use it to commute. Which statement is supported?",options:["Lena sold the bike.","Lena intends to ride the repaired bike.","Lena cannot fix brakes.","Lena purchased a new bike."],correct:1,explanation:"The passage explicitly says Lena repaired the bike to use it for commuting."},{id:"act-reading-sample-02",prompt:"Passage: Residents created a neighborhood garden on an empty lot. Volunteers donated seeds, installed raised beds, and shared the harvest. What best describes the project?",options:["A commercial farm run by one company","A volunteer project that benefits neighbors","A plan to close the lot permanently","An indoor science experiment"],correct:1,explanation:"The volunteers worked together on a shared garden and harvest."}]},{id:"act-science",title:"Science (optional)",description:"Interpret experimental results, charts, and evidence.",questions:[{id:"act-science-sample-01",prompt:"In an experiment, a plant grew 2 cm at 10°C, 4 cm at 20°C, and 6 cm at 30°C over the same period. What pattern is shown?",options:["Growth decreases as temperature increases.","Growth remains constant.","Growth increases with temperature in these trials.","Temperature has no measurable relationship."],correct:2,explanation:"The recorded growth rises from 2 to 4 to 6 cm as temperature increases across these trials."},{id:"act-science-sample-02",prompt:"Two identical seedlings get the same light and water. One receives fertilizer and the other does not. Which variable is intentionally changed?",options:["Amount of light","Amount of water","Type of plant","Use of fertilizer"],correct:3,explanation:"Fertilizer is the independent variable; the other conditions are kept the same."}]}]}],yf=wc.map(l=>({id:l.id,title:l.title,description:l.description,lessons:l.topics.map(c=>c.id)})),hy=Object.fromEntries(wc.flatMap(l=>l.topics.map(c=>[c.id,{id:c.id,title:c.title,summary:c.description,language:"text",kind:"Sample practice",trackId:l.id}]))),fy=l=>{for(const c of wc){const d=c.topics.find(f=>f.id===l);if(d)return{track:c,topic:d}}return null};wc.reduce((l,c)=>l+c.topics.reduce((d,f)=>d+f.questions.length,0),0);const my=[{id:"01-how-programs-work/01-first-message",unit:1,unitName:"How Programs Work",lesson:1,slug:"01-first-message",title:"Instructions and Output",concept:"Output and strings",summary:"Tell a computer what to display using a simple Python instruction.",mode:"script",starter:`# Use print() to display the exact welcome message.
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
`}],gy=[{id:"02-values-and-variables/01-meet-variables",unit:2,unitName:"Values, Variables & Expressions",lesson:1,slug:"01-meet-variables",title:"Names for Changing Information",concept:"Variables and assignment  ",summary:"Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.",mode:"script",starter:`# Name the player with a variable, then display the required message.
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
`}],yy=[{id:"03-functions-and-parameters/01-functions-return",unit:3,unitName:"Functions, Parameters & Return Values",lesson:1,slug:"01-functions-return",title:"Returning an Answer",concept:"Function definitions and return  ",summary:"A function packages instructions into a reusable operation. A function can give a result back with `return`.",mode:"function",starter:`def increment_number(number):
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
`}],vy=[{id:"04-comparisons-and-boolean-logic/01-comparisons",unit:4,unitName:"Comparisons & Boolean Logic",lesson:1,slug:"01-comparisons",title:"Ask Python a Question",concept:"Comparison operators and Boolean values  ",summary:"A comparison is a question that evaluates to a Boolean value: `True` or `False`.",mode:"function",starter:`def has_required_points(current, required):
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
`}],xy=[{id:"05-conditional-execution/01-first-if",unit:5,unitName:"Conditional Execution",lesson:1,slug:"01-first-if",title:"Make a Choice with if",concept:"If statements and indentation  ",summary:"Programs can make a choice based on a Boolean expression. Python executes the indented body of an if statement only when its condition is true.",mode:"function",starter:`def classify_temperature(temperature):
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
`}],by=[{id:"06-iteration/01-for-ranges",unit:6,unitName:"Iteration & Accumulation",lesson:1,slug:"01-for-ranges",title:"Repeat an Instruction",concept:"For loops and ranges  ",summary:"A loop makes Python repeat an instruction without copying the same line over and over. `range()` produces a sequence of integer values.",mode:"script",starter:`# Use one loop to print the integers 1 through 4.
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
`}],wy=[{id:"07-strings-and-text/01-index-and-length",unit:7,unitName:"Strings & Text Processing",lesson:1,slug:"01-index-and-length",title:"Read Characters by Position",concept:"String indexing and length",summary:"A string is an ordered sequence of characters. Positions start at zero, and negative indexes count from the end.",mode:"function",starter:`def edge_letters(text):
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
`}],ky=[{id:"08-lists-and-collections/01-list-indexing",unit:8,unitName:"Lists & Collections",lesson:1,slug:"01-list-indexing",title:"Read Values from a List",concept:"Lists, indexes, negative positions",summary:"A list stores several values in order, and each can be read using its position.",mode:"function",starter:`def end_points(values):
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
`}],Sy=[{id:"09-dictionaries-and-data/01-keys-and-values",unit:9,unitName:"Dictionaries & Data",lesson:1,slug:"01-keys-and-values",title:"Look Up Information by Key",concept:"Dictionary lookup and get",summary:"Dictionaries connect unique keys with values, letting a program retrieve information by name.",mode:"function",starter:`def price_for(prices, item):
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
`}],_y=[{id:"10-algorithms-and-testing/01-while-and-sentinels",unit:10,unitName:"Algorithms & Testing",lesson:1,slug:"01-while-and-sentinels",title:"Repeat Until a Stop Signal",concept:"While loops and sentinel values",summary:"A `while` loop repeats until a condition changes, making it useful when the stopping point is part of the input.",mode:"function",starter:`def before_stop(events):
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
`}],Cy=[...my,...gy,...yy,...vy,...xy,...by,...wy,...ky,...Sy,..._y],Em={"python-strings":{title:"Strings and Variables",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Create a greeting using a name and a favorite topic.",starter:`name = "Jordan"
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
`,console:"Run, Check and Submit are simulated in this React design lab."},"tsi-percents":{title:"Percents and Discounts",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Use percentages in everyday situations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-equations":{title:"Solve Linear Equations",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Solve a one-variable equation with inverse operations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-slope":{title:"Slope and Rate of Change",kind:"Challenge",difficulty:"Medium",points:15,language:"text",challenge:"Interpret slope from a table of values.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."}};function po(l){return typeof l=="string"?l:typeof(l==null?void 0:l.id)=="string"?l.id:""}function zs(l){return String((l==null?void 0:l.title)||(l==null?void 0:l.unitName)||(l==null?void 0:l.name)||"Lessons")}function kc(l,c=1){return(l==null?void 0:l.number)??(l==null?void 0:l.unit)??c}function os(l){return((l==null?void 0:l.lessons)||[]).map(po).filter(Boolean)}function hc(l){return Array.isArray(l==null?void 0:l.units)?l.units.flatMap(os):Array.isArray(l==null?void 0:l.lessons)?l.lessons.map(po).filter(Boolean):[]}function jy(l,c){return((l==null?void 0:l.units)||[]).some(d=>os(d).includes(c))}function ho(l,c,d=Em){var w,S;if(!c)return null;const f=((l==null?void 0:l.units)||[]).find(N=>os(N).includes(c)),m=((f==null?void 0:f.lessons)||[]).find(N=>po(N)===c),y=typeof m=="object"&&m||((w=f==null?void 0:f.lessonMeta)==null?void 0:w[c])||((S=l==null?void 0:l.lessonRecords)==null?void 0:S[c])||{},k=(d==null?void 0:d[c])||{},C=String(y.title||y.name||k.title||c.split("/").at(-1));return{...k,...y,id:c,title:C,kind:y.kind||k.kind||"Lesson",difficulty:y.difficulty||k.difficulty||"",points:y.points??k.points??null,language:y.language||k.language||(l==null?void 0:l.language)||"text",challenge:y.challenge||y.summary||k.challenge||"",starter:y.starter||k.starter||"",console:k.console||(y.markdownSource?y.language==="python"?"Run Python to see your output. Checks use published examples only.":"Preview-only workspace. Use the production Playground for functional language runners and verified checks.":""),ready:!!(d!=null&&d[c])||typeof y.markdownSource=="string"&&y.starter!==void 0,isPublished:typeof y.markdownSource=="string"&&y.starter!==void 0}}function fo(l,c,d=Em){var f;return((f=ho(l,c,d))==null?void 0:f.title)||""}function pl(l){const c=Array.isArray(l)?{lessons:l}:l||{},d=new Map,f=new Set,m=[],y=(w,S,N,M)=>{const j=String(w);let U=m.find(W=>W.id===j);return U||(U={id:j,title:String(S||"Lessons"),description:String(N||""),number:M,lessons:[]},m.push(U)),U},k=(w,S)=>{const N=po(S);!N||f.has(N)||(f.add(N),w.lessons.push(N),d.set(N,typeof S=="string"?{id:N}:{...S}))};Array.isArray(c.units)?c.units.forEach((w,S)=>{const N=y(w.id||`unit-${S+1}`,zs(w),w.description||w.summary,kc(w,S+1));(w.lessons||[]).forEach(M=>k(N,M))}):Array.isArray(c.lessons)&&c.lessons.forEach((w,S)=>{if(!w||!po(w))return;const N=w.unit||null,M=po(w).indexOf("/"),j=N!=null?M>=0?po(w).slice(0,M):`unit-${N}`:w.competency?`topic-${String(w.competency).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`:"lessons",U=w.unitName||w.competency||"Lessons",W=y(j,U,"",N??m.length+1);k(W,w)});const C=Object.fromEntries((c.challenges||[]).filter(Boolean).map(w=>[po(w),{...w}]).filter(([w])=>w));return{units:m,lessonRecords:Object.fromEntries(d),lessons:m.flatMap(os),challengeRecords:C,challenges:Object.keys(C)}}const Up=pl(Cy),as=[{id:"computer-science-1",units:Up.units,lessonRecords:Up.lessonRecords,language:"python",publishedContent:!0,slug:"computer-science-1",label:"Computer Science I",short:"Python",glyph:"py",color:"#6366F1",description:"Build your problem-solving toolkit with Python.",lessons:Up.lessons,topics:["Variables","Strings","Formatting","Conditions","Lists"]},{id:"game-programming",units:Is["game-programming"],slug:"game-programming",label:"Game Programming & Design",short:"C# · Unity",glyph:"C#",color:"#C052EB",description:"Make ideas playable with Unity and C#.",lessons:Is["game-programming"].flatMap(l=>l.lessons),topics:["C# Basics","Rigidbody","Colliders"]},{id:"mobile-app-dev",units:Is["mobile-app-dev"],slug:"mobile-app-web",label:"Mobile App & Web",short:"React · JavaScript",glyph:"js",color:"#27BBD2",description:"Create useful websites and mobile applications.",lessons:Is["mobile-app-dev"].flatMap(l=>l.lessons),topics:["HTML","CSS","JavaScript","React"]},{id:"capstone",units:Is.capstone,slug:"capstone",label:"Capstone",short:"Build for someone",glyph:"++",color:"#FF2D55",description:"Research a problem, prototype, and test a solution.",lessons:Is.capstone.flatMap(l=>l.lessons),topics:["Research","Prototype","Pitch"]},{id:"uil",units:Is.uil,slug:"uil",label:"UIL Computer Science",short:"Java",glyph:"jv",color:"#FF9F0A",description:"Trace Java, explain your reasoning, and practice.",lessons:Is.uil.flatMap(l=>l.lessons),topics:["Java","Arrays","Written","Programming"]},{id:"test-prep",units:yf,lessonRecords:hy,slug:"test-prep",label:"Test Prep",short:"TSI · ASVAB · SAT · ACT",glyph:"ex",color:"#15B7A3",description:"College readiness and military aptitude study, all in one place.",lessons:yf.flatMap(l=>l.lessons),topics:["TSI","ASVAB","SAT","ACT"]},{id:"tsi-math",units:Is["tsi-math"],slug:"tsi-math",label:"TSI Math Advisory",short:"Math · Open access",glyph:"ma",color:"#30C85A",description:"Quantitative reasoning and algebra practice.",lessons:Is["tsi-math"].flatMap(l=>l.lessons),topics:["Percents","Ratios","Equations"]}],Cr=l=>as.find(c=>c.id===l),Pm=l=>{var c;return(c=Cr(l))==null?void 0:c.label};function Vd(l){return typeof l=="string"&&/^#[0-9a-fA-F]{6}$/.test(l)}function Ty(l,c={}){const d=c&&typeof c=="object"?c[l.id]:null;return Vd(d)?d.toUpperCase():l.color}function Ny(l){if(!Vd(l))return"#101012";const c=[1,3,5].map(f=>parseInt(l.slice(f,f+2),16)/255).map(f=>f<=.04045?f/12.92:((f+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722>.179?"#101012":"#FFFFFF"}function Ey(l,c,d=document.documentElement){for(const f of c){const m=`--student-course-color-${f.id}`,y=l&&typeof l=="object"?l[f.id]:null,k=`--student-course-ink-${f.id}`;Vd(y)?(d.style.setProperty(m,y),d.style.setProperty(k,Ny(y))):(d.style.removeProperty(m),d.style.removeProperty(k))}}function Rn(l,c){const[d,f]=fe.useState(()=>{try{const m=localStorage.getItem(l);return m===null?c:JSON.parse(m)}catch{return c}});return fe.useEffect(()=>{try{localStorage.setItem(l,JSON.stringify(d))}catch{}},[l,d]),[d,f]}function Py(l,c=[]){return Array.isArray(c)&&c.includes(l)}function Lm(l,c=[]){const d=hc(l),f=d.filter(m=>Py(m,c)).length;return{completed:f,total:d.length,percent:d.length?Math.round(f/d.length*100):0}}const Ly=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Ay(l=new Date){const c=Object.fromEntries(Ly.formatToParts(l).filter(d=>d.type!=="literal").map(d=>[d.type,d.value]));return`${c.year}-${c.month}-${c.day}`}function Bd(l){return l?new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}):""}function Od(l,c=[]){return c.find(d=>d.id===l)||null}function Ry(l,c=[]){return c.find(d=>d.id===l)||null}function Jd(l,{assignments:c=[],grades:d=[],completedLessons:f=[],today:m=Ay()}={}){const y=Ry(l,c),k=Od(l,d),C=l.startsWith("lesson:")&&f.includes(l.slice(7)),w=!!k||C;return y!=null&&y.dueDate?{state:w?"completed":y.dueDate<m?"overdue":"assigned",dueDate:y.dueDate,grade:k,completed:w}:{state:w?"completed":"unassigned",dueDate:null,grade:k,completed:w}}function lh(l=[]){const c=l.reduce((f,m)=>f+m.earned,0),d=l.reduce((f,m)=>f+m.possible,0);return{earned:c,possible:d,percent:d?Math.round(100*c/d):null,count:l.length}}function Iy(l=[]){const c=new Map;return l.forEach(d=>{const f=Hd(new Date(d.gradedAt+"T12:00:00Z"));c.has(f)||c.set(f,[]),c.get(f).push(d)}),[...c.entries()].map(([d,f])=>({week:d,...lh(f)})).sort((d,f)=>f.week.localeCompare(d.week))}function Oy(l=[],c=[]){return[...new Set([...Array.isArray(l)?l:[],...c.filter(d=>d.id.startsWith("lesson:")).map(d=>d.id.slice(7))])]}const Dy="/playground/data",My=new Set(["game-programming","mobile-app-dev","uil","tsi-math"]);function zy(l){if(typeof l!="string"||!l||l.startsWith("/")||l.includes("\\")||l.includes("?")||l.includes("#")||l.split("/").some(c=>c===".."||c==="."||c===""))throw new Error("Invalid curriculum resource path");return l}function Sc(l,c){if(!My.has(l))throw new Error("Unknown published course");return Dy+"/"+l+"/"+zy(c)}async function ir(l,c,d,f,m=!1){const y=await d(Sc(l,c),{signal:f,cache:"no-store"});if(!y.ok)throw new Error("Published "+l+" resource unavailable: "+c);return m?y.json():y.text()}function xh(l,c,d,f,m){var y,k,C;return{...l,markdownSource:c,starter:d??"",language:f,markdownUrl:Sc(m,l.markdown),kind:"Lesson",challenge:((y=l.exercise)==null?void 0:y.prompt)||l.summary||l.objective||l.title||"",points:l.points??null,cases:((k=l.exercise)==null?void 0:k.examples)||l.cases||[],hints:((C=l.exercise)==null?void 0:C.hints)||l.hints||[],mode:l.exercise?"function":"script"}}async function Fy(l,c){const d="game-programming",f=await ir(d,"course.json",l,c,!0),m=await Promise.all(f.units.map(async y=>({id:y.id,number:y.number,title:y.title,description:y.summary||"",lessons:await Promise.all(y.lessons.map(async k=>{var S,N,M,j,U;const C=await ir(d,k.markdown,l,c);return{...xh(k,C,(S=k.exercise)==null?void 0:S.starter,"csharp",d),starter:((N=k.exercise)==null?void 0:N.starter)||"",kind:"Lesson",exerciseId:(M=k.exercise)==null?void 0:M.id,challenge:((j=k.exercise)==null?void 0:j.prompt)||k.title,unityTask:k.unityTask||[],markdownSource:C+((U=k.unityTask)!=null&&U.length?`

### Unity activity
`+k.unityTask.map(W=>"- "+W).join(`
`):"")}}))})));return{...pl({units:m}),source:"published",projects:[]}}async function vf(l,c,d,f){if(!c)return null;const m=Object.keys(c);if(!m.includes("index.html")||!m.includes("styles.css")||!m.includes("script.js")&&!m.includes("App.jsx"))throw Error("A Mobile App starterFiles entry requires index.html, styles.css and script.js (or App.jsx).");return Object.fromEntries(await Promise.all(m.map(async y=>[y,await ir(l,c[y],d,f)])))}async function Wy(l,c){const d="mobile-app-dev",f=await ir(d,"course.json",l,c,!0),m=await Promise.all(f.lessons.map(async k=>{const[C,w,S]=await Promise.all([ir(d,k.markdown,l,c),k.starterFile?ir(d,k.starterFile,l,c):Promise.resolve(""),vf(d,k.starterFiles,l,c)]);return{...xh(k,C,w,k.language==="react"?"jsx":k.language,d),...S?{starterFiles:S}:{}}})),y=await Promise.all((f.projects||[]).map(async k=>{const[C,w]=await Promise.all([k.starterFile?ir(d,k.starterFile,l,c):Promise.resolve(""),vf(d,k.starterFiles,l,c)]),S=await Promise.all(k.steps.map(async N=>({...N,focus:N.focus||N.title,markdownSource:await ir(d,N.markdown,l,c),markdownUrl:Sc(d,N.markdown)})));return{id:k.id,title:k.title,summary:k.summary,skills:k.skills||[],starter:C,language:"html",steps:S,...w?{starterFiles:w}:{}}}));return{...pl({lessons:m}),projects:y,source:"published"}}async function Hy(l,c){const f=await ir("uil","course.json",l,c,!0),m=await ir("uil",f.written.markdown,l,c),y=await ir("uil",f.written.practice,l,c,!0),C=(Array.isArray(y)?y:y.questions||[]).map((M,j)=>{const U=M.choices||M.options||[];return"### Practice question "+(j+1)+`

`+String(M.prompt||M.question||"")+`

`+U.map((W,$)=>String.fromCharCode(65+$)+". "+W).join(`

`)}).join(`

`),w={id:"written",title:"Written practice",language:"text",markdown:f.written.markdown,markdownSource:m+`

## Published practice questions

`+C,markdownUrl:Sc("uil",f.written.markdown),starter:"",kind:"Practice",challenge:"Review Java reasoning and the published written-practice questions."},S=await Promise.all(f.lessons.map(async M=>{const[j,U]=await Promise.all([ir("uil",M.markdown,l,c),ir("uil",M.starterFile,l,c)]);return xh(M,j,U,"java","uil")}));return{...pl({units:[{id:"written-preparation",number:1,title:"Written preparation",lessons:[w]},{id:"programming-practice",number:2,title:"Java programming practice",lessons:S}]}),source:"published",projects:[]}}async function By(l,c){const d="tsi-math",[f,m,y,k]=await Promise.all([ir(d,"content/20-day-program.json",l,c,!0),ir(d,"content/strand-lessons-v1.json",l,c,!0),ir(d,"content/diagnostic-24-mc-v2.json",l,c,!0),ir(d,"content/math-locator-profiles.json",l,c,!0)]),C=(f.days||[]).map(S=>({id:S.id,title:S.title,challenge:"Day "+S.day+" · "+S.strand+" · 30 minutes",kind:"Planned session",language:"text",starter:"",ready:!1,status:"planned"})),w=await Promise.all((m.lessons||[]).map(async S=>{const[N,M]=await Promise.all([ir(d,S.student_lesson,l,c),ir(d,S.teacher_key,l,c,!0)]);return{id:S.id,title:S.title,kind:"Draft practice",status:"draft",language:"text",markdown:S.student_lesson,markdownUrl:Sc(d,S.student_lesson),markdownSource:N,tsiKey:M,tsiStrandDraft:!0,starter:"",challenge:"Currently authored draft lesson · "+S.minutes+" minutes"}}));return{...pl({units:[{id:"study-schedule",number:1,title:"20-day study schedule (in development)",lessons:C},{id:"authored-strands",number:2,title:"Available draft strand lessons",lessons:w}]}),source:"published-draft",projects:[],tsiDraft:!0,diagnosticItems:y.items||[],locatorProfiles:k.profiles||[]}}async function Uy(l,{fetchImpl:c=fetch,signal:d}={}){if(l==="game-programming")return Fy(c,d);if(l==="mobile-app-dev")return Wy(c,d);if(l==="uil")return Hy(c,d);if(l==="tsi-math")return By(c,d);throw new Error("Unknown published course")}function Zu(l){if(typeof l!="string")return null;try{const c=new URL(l);return c.protocol==="https:"&&!c.username&&!c.password?c.href:null}catch{return null}}function bh(l){const c=l==null?void 0:l.source,d=c&&typeof c=="object"&&typeof c.provider=="string"&&Zu(c.url)?{provider:c.provider,id:String(c.id||""),uuid:String(c.uuid||""),url:Zu(c.url),repository:Zu(c.repository),revision:String(c.revision||""),license:String(c.license||""),licenseText:String(c.licenseText||"")}:null,f=(Array.isArray(l==null?void 0:l.learningResources)?l.learningResources:[]).filter(m=>m&&typeof m.title=="string"&&Zu(m.url)).map(m=>({title:m.title,provider:String(m.provider||""),type:String(m.type||""),url:Zu(m.url)}));return{contentSource:d,learningResources:f}}function Am(l){if((l==null?void 0:l.schemaVersion)!==1||!Array.isArray(l.activities))return[];const c=new Set;return l.activities.flatMap(d=>{var m;const f=bh(d);return!d||typeof d.id!="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id)||c.has(d.id)||d.practiceOnly!==!0||d.points!==0||d.language!=="python"||!["lesson","challenge"].includes(d.kind)||typeof d.title!="string"||typeof d.starter!="string"||typeof d.instructions!="string"||typeof d.introduction!="string"||!((m=f.contentSource)!=null&&m.licenseText)||!Array.isArray(d.cases)||!d.cases.length||!d.cases.every(y=>y&&typeof y.call=="string"&&typeof y.expected=="string")?[]:(c.add(d.id),[{id:d.id,title:d.title,kind:d.kind,practiceOnly:!0,points:0,difficulty:String(d.difficulty||"Easy"),starter:d.starter,source:"published-cs1",summary:d.kind==="lesson"?"Guided external concept lesson":"External practice challenge",instructions:d.instructions,introduction:d.introduction,solve:typeof d.solve=="string"&&d.solve.trim()?d.solve:null,starterFolds:Ky(d.starter,d.starterFolds),examples:d.cases.map(y=>({call:y.call,expected:y.expected})),tags:(Array.isArray(d.skills)?d.skills:[]).filter(y=>typeof y=="string"),prerequisites:(Array.isArray(d.prerequisites)?d.prerequisites:[]).filter(y=>typeof y=="string"),suggestedCourses:["computer-science-1"],languages:["python"],...f}])})}function Rm(l){const c=[[]],d=[];let f=null,m=null;for(const w of l.split(/\r?\n/)){const S=w.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);if(f)S&&S[1][0]===f[0]&&S[1].length>=f.length&&!S[2].trim()&&(f=null);else if(S)f=S[1];else if(/^ {0,3}\[[^\]]+\]:\s+/.test(w)){d.push(w);continue}else/^ {0,3}##\s+\d+[.)]\s+/.test(w)?c.push([]):c.length===1&&m===null&&/^ {0,3}(?:[-+*]|\d+[.)])\s+/.test(w)&&(m=c[0].length);c[c.length-1].push(w)}const y=c.map(w=>w.join(`
`).trim()).filter(Boolean),k=w=>w+(d.length?`

`+d.join(`
`):""),C=c.length>1?c[0].join(`
`).trim():m!==null?c[0].slice(0,m).join(`
`).trim().replace(/\n+The objectives are simple:\s*$/i,""):"";return{sections:y.map(k),overview:C?k(C):""}}function qy(l,c){const d=l.trim();return[/^#\s/.test(d)?d:`# Introduction

`+d,...Rm(c).sections]}function $y(l){const c=typeof l.solve=="string"?l.solve.trim():"",d="Use Check to run the published examples. Open Learn for the full instructions and task examples.";if(!c)return l.instructions+`

`+d;const{overview:f}=Rm(l.instructions);return[f,`## Tasks

`+c,d].filter(Boolean).join(`

`)}function Ky(l,c){if(!Array.isArray(c))return[];const d=l.split(`
`),f=[];let m=-1;for(const y of c){if(!Number.isInteger(y==null?void 0:y.start)||!Number.isInteger(y==null?void 0:y.end)||y.start<=m||y.start<0||y.end<=y.start||y.end>=d.length)return[];f.push({start:y.start,end:y.end}),m=y.end}return f}const sl=!0;async function Gy(){const l="/playground/integration/account-bridge.js",{readOnlyCs1Snapshot:c}=await import(l);return c()}const Yy="/playground/integration/data/computer-science-1/course.json";async function Vy({fetchImpl:l=fetch,signal:c}={}){const d=await l(Yy,{signal:c,cache:"no-store"});if(!d.ok)throw new Error("Published Computer Science I catalog is unavailable.");const f=await d.json();try{const m=await l("/playground/integration/data/computer-science-1/external-practice.json",{signal:c,cache:"no-store"});if(m.ok)return{...f,externalPractice:await m.json()};if(m.status!==404)return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}catch{return{...f,externalPracticeError:"Supplemental content is temporarily unavailable."}}return f}function Jy(l,c){if(!l||!Array.isArray(c==null?void 0:c.lessons))return l;const d=new Map(c.lessons.filter(y=>y==null?void 0:y.id).map(y=>[y.id,y])),f=Object.fromEntries(Object.entries(l.lessonRecords||{}).map(([y,k])=>[y,{...k,...d.get(y)||{},id:y}])),m=(l.units||[]).map(y=>{const k=(y.lessons||[])[0],C=d.get(k);return{...y,title:(C==null?void 0:C.unitName)||y.title}});return{...l,units:m,lessonRecords:f,publishedContent:!0,externalActivities:Am(c.externalPractice),externalPracticeError:c.externalPracticeError}}const Im="Python challenges are available now. More languages are coming later.";function Xy(l){if(!Array.isArray(l==null?void 0:l.challenges))return[];const c=l.challenges.filter(f=>f&&typeof f.id=="string"&&typeof f.starter=="string"&&Array.isArray(f.examples)&&f.examples.length>0&&f.examples.every(m=>typeof m.call=="string"&&typeof m.expected=="string")).map(f=>({id:f.id,title:String(f.title||f.id),difficulty:String(f.difficulty||"Easy"),points:Number(f.points)||0,scenario:String(f.scenario||""),parameters:String(f.parameters||""),behavior:String(f.behavior||""),starter:f.starter,examples:f.examples.map(m=>({call:m.call,expected:m.expected})),skills:typeof f.skills=="string"?f.skills:null,source:"published-cs1",summary:String(f.scenario||""),tags:Array.isArray(f.topics)?f.topics.filter(m=>typeof m=="string"):[],suggestedCourses:["computer-science-1"],languages:["python"],prerequisites:[],...bh(f)})).sort((f,m)=>f.title.localeCompare(m.title)),d=new Set(c.map(f=>f.id));return[...c,...Am(l.externalPractice).filter(f=>!d.has(f.id))].sort((f,m)=>f.title.localeCompare(m.title))}function Qy(l,{query:c="",topic:d="all",difficulty:f="all",course:m="all",language:y="all"}={}){const k=c.trim().toLocaleLowerCase();return l.filter(C=>(!k||[C.title,C.summary,...C.tags].join(" ").toLocaleLowerCase().includes(k))&&(d==="all"||C.tags.includes(d))&&(f==="all"||C.difficulty===f)&&(m==="all"||C.suggestedCourses.includes(m))&&(y==="all"||C.languages.includes(y)))}function Zy(l){if(!l||l.source!=="published-cs1")return"";const c=String(l.behavior||"").replace(/\[Review the optional skills guide\]\(skills\.md\)/g,"See the optional skills guide below."),d=(l.examples||[]).map((f,m)=>"### Example "+(m+1)+"\n\n```python\n"+f.call+`
# Expected: `+f.expected+"\n```").join(`

`);return["## Scenario",l.scenario||"","## Parameters",l.parameters||"","## Required behavior",c,"## Published examples",d,""].filter(Boolean).join(`

`)}function ev(l){return"cs1:challenges:2026-10-26:draft:"+l}const ga=(...l)=>l.filter(Boolean).join(" "),tv=["temperature-alert","count-matches","sum-positives","score-line","attendance-percent","longest-win-streak","confidence-total","second-largest-distinct","target-pairs","competition-ranks"],nv="/playground/integration/",rv="/"+nv.replace(/^\/+|\/+$/g,""),ba=l=>`${rv}/#${l}`,tu=()=>ba("/"),xf=()=>ba("/teacher"),iv=()=>ba("/admin"),sv=()=>ba("/journals"),av=()=>ba("/grades"),al=(l=null)=>ba(l?`/challenges/course/${encodeURIComponent(l)}`:"/challenges"),wh=l=>ba(`/challenges/${encodeURIComponent(l)}`);function Om(l,c,d=null){const f=typeof l=="string"?Cr(l):l;if(!f||!c)return tu();const m=`/playgrounds/${encodeURIComponent(f.slug)}/projects/${encodeURIComponent(c)}`;return ba(d?`${m}/steps/${encodeURIComponent(d)}`:m)}function mc(l,c){const d=typeof l=="string"?Cr(l):l;if(!d)return tu();const f=`/playgrounds/${encodeURIComponent(d.slug)}`;return ba(c?`${f}/lessons/${encodeURIComponent(c)}`:f)}function Td(l,c=as,d=tv){const k=((typeof window<"u"&&window.location.hash.slice(1)||"/").replace(/\/+$/,"")||"/").slice("".length)||"/";if(k==="/")return{page:"home"};if(k==="/teacher")return{page:"teacher"};if(k==="/admin")return{page:"admin"};if(k==="/journals")return{page:"journals"};if(k==="/grades")return{page:"grades"};if(k==="/challenges")return{page:"challenges",filterCourse:null};if(k.startsWith("/challenges/")){const M=k.split("/").filter(Boolean);try{if(M.length===3&&M[1]==="course"){const j=decodeURIComponent(M[2]);return Cr(j)?{page:"challenges",filterCourse:j}:{page:"not-found"}}if(M.length===2){const j=decodeURIComponent(M[1]);return d.includes(j)?{page:"challenge",challengeId:j}:{page:"not-found"}}}catch{return{page:"not-found"}}return{page:"not-found"}}const C=k.split("/").filter(Boolean);if(C[0]!=="playgrounds"||![2,4,6].includes(C.length))return{page:"not-found"};let w,S;try{w=decodeURIComponent(C[1]),S=C.length===4?decodeURIComponent(C[3]):void 0}catch{return{page:"not-found"}}const N=c.find(M=>M.slug===w);if(!N)return{page:"not-found"};if(C[2]==="projects"&&(C.length===4||C.length===6))try{const M=decodeURIComponent(C[3]),j=(N.projects||[]).find(W=>W.id===M),U=C.length===6?decodeURIComponent(C[5]):null;return!j||U&&(C[4]!=="steps"||!j.steps.some(W=>W.id===U))?{page:"not-found"}:{page:"course",courseId:N.id,lessonId:null,projectId:M,stepId:U}}catch{return{page:"not-found"}}return C.length!==2&&(C.length!==4||C[2]!=="lessons")?{page:"not-found"}:S&&!jy(N,S)?{page:"not-found"}:{page:"course",courseId:N.id,lessonId:S??null}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dm=(...l)=>l.filter((c,d,f)=>!!c&&c.trim()!==""&&f.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=fe.forwardRef(({color:l="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:f,className:m="",children:y,iconNode:k,...C},w)=>fe.createElement("svg",{ref:w,...lv,width:c,height:c,stroke:l,strokeWidth:f?Number(d)*24/Number(c):d,className:Dm("lucide",m),...C},[...k.map(([S,N])=>fe.createElement(S,N)),...Array.isArray(y)?y:[y]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=(l,c)=>{const d=fe.forwardRef(({className:f,...m},y)=>fe.createElement(uv,{ref:y,iconNode:c,className:Dm(`lucide-${ov(l)}`,f),...m}));return d.displayName=`${l}`,d};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=bt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dd=bt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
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
 */const Mm=bt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=bt("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=bt("ChartNoAxesColumnIncreasing",[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _c=bt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $r=bt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gc=bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=bt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=bt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=bt("ClipboardCheck",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=bt("ClipboardPenLine",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",key:"1oijnt"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5",key:"1but9f"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1",key:"1p8n7l"}],["path",{d:"M8 18h1",key:"13wk12"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xd=bt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=bt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=bt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=bt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=bt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=bt("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=bt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=bt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=bt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=bt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=bt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=bt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=bt("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=bt("LockKeyhole",[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=bt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=bt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=bt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=bt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=bt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=bt("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zd=bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=bt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=bt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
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
 */const Hm=bt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=bt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=bt("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=bt("StepBack",[["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["polygon",{points:"14,20 4,12 14,4",key:"ypakod"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=bt("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=bt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=bt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=bt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function xi({children:l,tone:c=""}){return u.jsx("span",{className:ga("chip",c&&`chip-${c}`),children:l})}function Dv({theme:l,setTheme:c}){const d=l==="dark";return u.jsx("button",{className:"icon-button",title:d?"Switch to light mode":"Switch to dark mode","aria-label":"Toggle light and dark mode",onClick:()=>c(d?"light":"dark"),children:d?u.jsx(Iv,{size:17}):u.jsx(Cv,{size:17})})}function Mv({sidebarOpen:l,onToggleSidebar:c,onHome:d,theme:f,setTheme:m,readOnlyMode:y=!1,accountLabel:k=null}){var C;return u.jsx("header",{className:"topbar",children:u.jsxs("div",{className:"topbar-inner",children:[u.jsx("button",{className:"icon-button nav-toggle",onClick:c,"aria-label":"Toggle navigation",children:l?u.jsx(jv,{size:18}):u.jsx(_v,{size:18})}),u.jsxs("button",{className:"brand",onClick:d,children:[u.jsx("span",{className:"brand-logo",children:"{ }"}),u.jsx("strong",{children:"Ms. Whitby's Playground"}),u.jsx("span",{className:"brand-compact",children:"React Lab"})]}),u.jsx("div",{className:"topbar-spacer"}),u.jsx(xi,{children:y?"CS1 READ-ONLY TEST":"LOCAL DESIGN LAB"}),u.jsx(Dv,{theme:f,setTheme:m}),u.jsx("span",{className:"user-circle",title:k||"Read-only preview",children:((C=k==null?void 0:k[0])==null?void 0:C.toUpperCase())||"W"})]})})}const zv=[["home","Home",kv],["challenges","Challenge Bank",Qd],["journals","Weekly Journals",Sh],["grades","Grades",bv],["teacher","Teacher Dashboard",_h],["admin","Admin Dashboard",Hm]];function Fv({open:l,page:c,courseId:d,lessonId:f,setPage:m,openCourse:y,onOpenProject:k,availableCourses:C=as,completedLessons:w=[],assignments:S=[],grades:N=[],readOnlyMode:M=!1}){var U;const j=c==="course"?C.find(W=>W.id===d):null;return u.jsxs("aside",{className:ga("main-sidebar",!l&&"collapsed"),"aria-label":"Playground navigation",children:[u.jsx("div",{className:"side-title",children:"EXPLORE"}),zv.filter(([W])=>!M||["home","challenges","grades","teacher","admin"].includes(W)).map(([W,$,Z])=>u.jsxs("button",{className:ga("nav-item",(c===W||W==="challenges"&&c==="challenge")&&"active"),onClick:()=>m(W),title:$,children:[u.jsx(Z,{size:19}),u.jsx("span",{children:$})]},W)),j&&u.jsxs("section",{className:"course-outline","data-course":j.id,"aria-label":`${j.label} outline`,children:[u.jsx("div",{className:"side-rule"}),u.jsx("div",{className:"side-title",children:"COURSE CONTENT"}),u.jsxs("button",{className:ga("outline-overview",!f&&"active"),onClick:()=>y(j.id),children:[u.jsx(mo,{size:16}),u.jsx("span",{children:"Course Overview"})]}),j.units.map((W,$)=>u.jsxs("details",{className:"outline-unit",open:os(W).includes(f)||!f&&$===0?!0:void 0,children:[u.jsxs("summary",{children:[u.jsx("span",{className:"outline-unit-number",children:String(kc(W,$+1)).padStart(2,"0")}),u.jsx("span",{className:"outline-unit-title",title:zs(W),children:zs(W)}),u.jsx(zm,{size:14})]}),u.jsx("div",{className:"outline-lesson-list",children:os(W).map(Z=>{const A=fo(j,Z),F=Jd("lesson:"+Z,{assignments:S,grades:N,completedLessons:w}),B=F.completed?"completed":F.dueDate?F.state:"",K=B==="completed"?"Completed":B==="overdue"?"Overdue":B==="assigned"?"Assigned":"";return u.jsxs("button",{onClick:()=>y(j.id,Z),className:ga("outline-lesson",Z===f&&"selected"),"aria-label":K?`${A}, ${K.toLowerCase()}`:A,title:K?`${A} · ${K}`:A,"aria-current":Z===f?"page":void 0,children:[u.jsx("span",{className:"outline-lesson-name",children:A}),K&&u.jsx("span",{className:`assignment-dot ${B}`,"aria-hidden":"true"})]},Z)})})]},`${j.id}-${W.id}-${f||"overview"}`)),!!((U=j.projects)!=null&&U.length)&&u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"side-section-title",children:"PROJECTS"}),j.projects.map(W=>u.jsx("button",{type:"button",className:"outline-lesson",title:W.title,onClick:()=>k==null?void 0:k(j.id,W.id),children:u.jsx("span",{className:"outline-lesson-name",children:W.title})},W.id))]})]}),u.jsx("div",{className:"side-rule"}),u.jsx("div",{className:"side-title",children:"PLAYGROUNDS"}),C.filter(W=>W.id!=="tsi-math").map(W=>u.jsxs("button",{"data-course":W.id,className:ga("nav-item course-nav-item",c==="course"&&d===W.id&&"active"),onClick:()=>y(W.id),title:W.label,children:[u.jsx("span",{className:"nav-dot"}),u.jsx("span",{children:W.label})]},W.id)),u.jsxs("div",{className:"sidebar-bottom",children:[u.jsx(pv,{size:17}),u.jsx("span",{children:"Your learning spaces"})]})]})}function Wv(){return u.jsxs("footer",{className:"site-footer",children:[u.jsx("span",{children:"Ms. Whitby's Playground · React design lab"}),u.jsx("span",{children:"Fictional data · No authentication or backend · No real code execution"})]})}const Hv={"computer-science-1":Xd,"game-programming":xv,"mobile-app-dev":Lv,uil:Bm,"tsi-math":Mm,"test-prep":fv,capstone:Ev};function Bv({course:l,onOpen:c,completedLessons:d=[]}){const{completed:f,total:m}=Lm(l,d),y=Hv[l.id]||Xd;function k(C){C.button!==0||C.metaKey||C.ctrlKey||C.shiftKey||C.altKey||(C.preventDefault(),c())}return u.jsxs("a",{className:"course-card","data-course":l.id,href:mc(l),onClick:k,children:[u.jsxs("div",{className:"course-card-heading",children:[u.jsx("span",{className:"course-glyph","aria-hidden":"true",children:u.jsx(y,{size:24,strokeWidth:2.2})}),u.jsxs("div",{children:[u.jsx("h2",{children:l.label}),u.jsx("p",{children:l.short})]})]}),u.jsx("p",{className:"course-description",children:l.description}),u.jsxs("div",{className:"course-card-footer",children:[u.jsxs("div",{className:"course-meta",children:[u.jsxs("span",{children:[m," ",m===1?"lesson":"lessons"]}),u.jsxs("span",{children:[f," completed"]})]}),u.jsx("progress",{className:"course-progress-track",value:f,max:Math.max(m,1),"aria-label":`${l.label}: ${f} of ${m} lessons completed`})]})]})}function Uv({onClick:l}){return u.jsxs("button",{className:"wide-shortcut",onClick:l,children:[u.jsx(_h,{size:18}),u.jsxs("span",{children:[u.jsx("strong",{children:"Teacher Dashboard preview"}),u.jsx("small",{children:"Section roster, expanded student assignments, account matching, and weekly points"})]}),u.jsx($r,{size:18})]})}function qv({openCourse:l,openTeacher:c,openChallenges:d,availableCourses:f=as,completedLessons:m=[],readOnlyMode:y=!1}){return u.jsxs("div",{className:"main-content",children:[u.jsxs("div",{className:"welcome",children:[u.jsx("div",{className:"eyebrow",children:"Your learning spaces"}),u.jsx("h1",{children:"Your Playgrounds"}),u.jsxs("p",{children:["Choose a course to continue learning. ",y?"Review Computer Science I lessons and your existing verified results. Practice is local to this test build.":"Complete lessons to fill your progress bars."]})]}),u.jsx("div",{className:"course-card-grid",children:f.filter(k=>k.id!=="tsi-math").map(k=>u.jsx(Bv,{course:k,completedLessons:m,onOpen:()=>l(k.id)},k.id))}),u.jsxs("button",{type:"button",className:"wide-shortcut challenge-bank-shortcut",onClick:d,children:[u.jsx(Qd,{size:23}),u.jsxs("span",{children:[u.jsx("strong",{children:"Shared Challenge Bank"}),u.jsx("small",{children:y?"Practice published Python challenges. More languages are coming later.":"Practice one problem in Python, Java, JavaScript, or C#."})]}),u.jsx("span",{"aria-hidden":"true",children:"→"})]}),!y&&u.jsx(Uv,{onClick:c})]})}function $v({course:l,openCourse:c,openProject:d,openChallenges:f,completedLessons:m=[],assignments:y=[],grades:k=[],courseColors:C={},onSetCourseColor:w,onResetCourseColor:S,readOnlyMode:N=!1}){var $,Z;const M=Lm(l,m),[j,U]=fe.useState(!1),W=Ty(l,C);return u.jsxs("div",{className:"course-landing",children:[u.jsxs("header",{className:"course-hero surface-card",children:[u.jsx("button",{type:"button",className:"icon-button course-color-settings",onClick:()=>U(A=>!A),"aria-label":j?"Close course color settings":`Change ${l.label} color`,title:j?"Close settings":"Course color","aria-expanded":j,"aria-controls":"course-color-controls",children:j?u.jsx(ep,{size:17}):u.jsx(jh,{size:17})}),u.jsx("div",{className:"eyebrow",children:"Course overview"}),u.jsx("h1",{children:l.label}),u.jsx("p",{children:l.description}),u.jsxs("div",{className:"course-hero-stats",children:[u.jsxs("span",{children:[u.jsx(Sv,{size:16})," ",l.units.length," units"]}),u.jsxs("span",{children:[u.jsx(mo,{size:16})," ",hc(l).length," lessons"]})]}),u.jsxs("button",{className:"btn primary",disabled:!hc(l).length,onClick:()=>c(l.id,hc(l)[0]),children:["Start learning ",u.jsx($r,{size:16})]}),j&&u.jsxs("section",{id:"course-color-controls",className:"course-color-controls","aria-label":"Choose a course color",children:[u.jsxs("div",{className:"course-color-control-copy",children:[u.jsx("strong",{children:"Course color"}),u.jsx("p",{children:"Make this course your own. The color updates throughout your Playground."})]}),u.jsxs("label",{className:"course-color-picker",children:[u.jsx("input",{type:"color",value:W,onChange:A=>w==null?void 0:w(l.id,A.target.value),"aria-label":`Choose a color for ${l.label}`}),u.jsx("span",{children:"Choose color"})]}),u.jsx("button",{type:"button",className:"btn",onClick:()=>S==null?void 0:S(l.id),children:"Reset to default"}),u.jsx("button",{type:"button",className:"btn",onClick:()=>U(!1),children:"Done"})]})]}),l.publishedContent&&u.jsx("p",{className:"course-published-note",children:"Real published lessons are shown here. Practice in this preview does not change your grades."}),l.contentLoadingError&&u.jsxs("p",{className:"course-published-note",role:"alert",children:["Published course materials could not be loaded: ",l.contentLoadingError,". Sample lessons are not substituted."]}),!l.publishedContent&&!l.contentLoadingError&&u.jsx("p",{className:"course-published-note",children:"Course materials are not yet published here. This is a design preview, not a course to assign."}),l.tsiDraft&&u.jsx("p",{className:"course-published-note",children:"The 20-day TSI schedule is an outline; four strand lessons are drafts. Unwritten sessions are not available for practice."}),u.jsxs("p",{className:"course-landing-progress",children:[M.completed," of ",M.total," lessons ",N?"with verified grades":l.publishedContent?"marked complete in preview":"completed"," · ",M.percent,"%"]}),u.jsx("div",{className:"course-landing-heading",children:u.jsxs("div",{children:[u.jsx("h2",{children:"Units & lessons"}),u.jsx("p",{children:"Choose a unit or jump directly into a lesson."})]})}),u.jsx("div",{className:"unit-card-grid",children:l.units.map((A,F)=>u.jsxs("section",{className:"unit-card surface-card",children:[u.jsxs("header",{className:"unit-card-header",children:[u.jsxs("span",{className:"unit-badge",children:["UNIT ",String(kc(A,F+1)).padStart(2,"0")]}),u.jsx("h3",{title:zs(A),children:zs(A)}),A.description&&u.jsx("p",{children:A.description})]}),u.jsx("div",{className:"unit-lessons",children:os(A).map((B,K)=>u.jsxs("a",{className:"unit-lesson-link",href:mc(l,B),onClick:q=>{q.button!==0||q.metaKey||q.ctrlKey||q.shiftKey||q.altKey||(q.preventDefault(),c(l.id,B))},children:[u.jsx("span",{className:"unit-lesson-index",children:K+1}),u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{title:fo(l,B),children:fo(l,B)}),(()=>{var ue,J;const q=Jd("lesson:"+B,{assignments:y,grades:k,completedLessons:m});return q.dueDate||q.completed?u.jsxs("span",{className:"unit-assignment-meta",children:[u.jsxs("span",{className:`assignment-status ${q.state}`,children:[u.jsx("span",{className:`assignment-dot ${q.state}`,"aria-hidden":"true"}),q.completed?"Completed":q.state==="overdue"?"Overdue":"Assigned"]}),q.dueDate&&u.jsxs("small",{children:["Due ",Bd(q.dueDate)]}),q.grade&&u.jsxs("small",{children:[q.grade.earned," / ",q.grade.possible," pts"]})]}):u.jsxs("small",{children:[(ue=ho(l,B))==null?void 0:ue.kind,(J=ho(l,B))!=null&&J.difficulty?` · ${ho(l,B).difficulty}`:""]})})()]}),u.jsx(Dd,{size:16})]},B))})]},A.id))}),!!(($=l.projects)!=null&&$.length)&&u.jsxs("section",{className:"course-projects surface-card",children:[u.jsx("div",{className:"eyebrow",children:"Published guided projects"}),u.jsx("h2",{children:"Projects"}),u.jsx("div",{className:"unit-card-grid",children:l.projects.map(A=>u.jsxs("a",{className:"unit-lesson-link",href:Om(l,A.id),onClick:F=>{F.button!==0||F.metaKey||F.ctrlKey||F.shiftKey||F.altKey||(F.preventDefault(),d(l.id,A.id))},children:[u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{children:A.title}),u.jsxs("small",{children:[A.steps.length," steps · ",A.summary]})]}),u.jsx(Dd,{size:16})]},A.id))})]}),l.externalPracticeError&&u.jsx("p",{role:"status",children:l.externalPracticeError}),!!((Z=l.externalActivities)!=null&&Z.some(A=>A.kind==="lesson"))&&u.jsxs("section",{className:"course-projects surface-card",children:[u.jsx("div",{className:"eyebrow",children:"Optional · ungraded"}),u.jsx("h2",{children:"Supplemental Lessons"}),u.jsx("p",{children:"Practice additional concepts with curated external content. These lessons do not change your required course progress."}),u.jsx("div",{className:"unit-card-grid",children:l.externalActivities.filter(A=>A.kind==="lesson").map(A=>u.jsxs("a",{className:"unit-lesson-link",href:wh(A.id),children:[u.jsxs("span",{className:"unit-lesson-label",children:[u.jsx("strong",{children:A.title}),u.jsxs("small",{children:[A.contentSource.provider," · ",A.tags.join(", ")]})]}),u.jsx(Dd,{size:16})]},A.id))})]}),u.jsxs("section",{className:"course-challenges-shelf surface-card",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Shared practice library"}),u.jsx("h2",{children:"Related programming challenges"}),u.jsx("p",{children:"Browse reusable problems suited to this course. Review each challenge's prerequisites before recommending it to students."})]}),u.jsxs("a",{href:al(l.id),className:"btn",onClick:A=>{A.button!==0||A.metaKey||A.ctrlKey||A.shiftKey||A.altKey||(A.preventDefault(),f(l.id))},children:[u.jsx(Qd,{size:16})," Browse challenges"]})]})]})}function Kv({selectedTopic:l,attempts:c,setAttempts:d,openCourse:f,completedLessons:m,onToggleLessonComplete:y}){const{track:k,topic:C}=l,[w,S]=fe.useState(0),[N,M]=fe.useState(null),[j,U]=fe.useState(!1),W=C.questions[w],$=C.questions.filter(K=>c[K.id]!==void 0).length,Z=m.includes(C.id);function A(K){S(K),M(null),U(!1)}function F(){N===null||j||(U(!0),d(K=>({...K,[W.id]:{chosen:N,correct:N===W.correct}})))}const B=N===W.correct;return u.jsxs("section",{className:"test-prep-practice",children:[u.jsxs("button",{type:"button",className:"test-prep-back",onClick:()=>f("test-prep"),children:[u.jsx(kh,{size:16})," All Test Prep"]}),u.jsxs("div",{className:"surface-card test-prep-practice-header",children:[u.jsxs("div",{className:"eyebrow",children:[k.title," / ",C.title]}),u.jsx("h1",{children:C.title}),u.jsx("p",{children:C.description}),u.jsx("p",{className:"muted",children:"Original sample questions only. Your practice results are not official exam scores."}),u.jsxs("div",{className:"test-prep-practice-meta",children:[u.jsxs("span",{children:[$," of ",C.questions.length," attempted"]}),Z&&u.jsxs("span",{className:"test-prep-complete",children:[u.jsx(gc,{size:16})," Practiced"]})]})]}),u.jsxs("div",{className:"surface-card test-prep-question",children:[u.jsxs("div",{className:"test-prep-question-top",children:[u.jsxs("strong",{children:["Question ",w+1," of ",C.questions.length]}),u.jsx("span",{className:"muted",children:"Practice / multiple choice"})]}),u.jsx("h2",{children:W.prompt}),u.jsxs("fieldset",{className:"test-prep-options",disabled:j,children:[u.jsx("legend",{className:"sr-only",children:"Choose your answer"}),W.options.map((K,q)=>u.jsxs("label",{className:"test-prep-option "+(N===q?"selected ":"")+(j&&q===W.correct?"correct":""),children:[u.jsx("input",{type:"radio",name:W.id,checked:N===q,onChange:()=>M(q)}),u.jsx("span",{className:"test-prep-letter",children:String.fromCharCode(65+q)}),u.jsx("span",{children:K})]},q))]}),j&&u.jsxs("div",{className:"test-prep-feedback "+(B?"is-correct":"is-incorrect"),role:"status",children:[u.jsx("strong",{children:B?"Correct!":"Review this answer"}),u.jsx("p",{children:W.explanation})]}),u.jsxs("div",{className:"test-prep-actions",children:[u.jsx("button",{type:"button",className:"btn primary",disabled:N===null||j,onClick:F,children:"Check answer"}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>{M(null),U(!1)},children:[u.jsx(Zd,{size:14})," Try again"]})]})]}),u.jsxs("nav",{className:"test-prep-topic-nav","aria-label":"Sample question navigation",children:[w>0?u.jsxs("button",{type:"button",className:"btn",onClick:()=>A(w-1),children:[u.jsx(_c,{size:16})," Previous"]}):u.jsx("span",{}),w<C.questions.length-1?u.jsxs("button",{type:"button",className:"btn",onClick:()=>A(w+1),children:["Next question ",u.jsx($r,{size:16})]}):u.jsx("span",{})]}),$===C.questions.length&&!Z&&u.jsxs("div",{className:"test-prep-completion surface-card",children:[u.jsx("span",{children:"You've attempted every sample in this subject."}),u.jsx("button",{type:"button",className:"btn primary",onClick:()=>y==null?void 0:y(C.id),children:"Mark topic practiced"})]}),u.jsxs("p",{className:"test-prep-official",children:["Need more questions? ",u.jsxs("a",{href:k.reference,target:"_blank",rel:"noreferrer",children:["Visit official ",k.title," preparation resources ",u.jsx(Fm,{size:13})]})]})]})}function Gv({lessonId:l,openCourse:c,completedLessons:d=[],onToggleLessonComplete:f}){const[m,y]=Rn("designlab:test-prep-sample-answers",{}),k=l?fy(l):null;return u.jsx("div",{className:"course-layout integrated-course","data-course":"test-prep",children:u.jsxs("div",{className:"course-main",children:[u.jsxs("div",{className:"course-breadcrumb",children:[u.jsx("button",{type:"button",onClick:()=>c(null),children:"All playgrounds"}),u.jsx($r,{size:14}),l?u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",onClick:()=>c("test-prep"),children:"Test Prep"}),u.jsx($r,{size:14}),u.jsx("span",{children:k==null?void 0:k.topic.title})]}):u.jsx("span",{children:"Test Prep"})]}),k?u.jsx(Kv,{selectedTopic:k,attempts:m,setAttempts:y,openCourse:c,completedLessons:d,onToggleLessonComplete:f},l):u.jsxs("div",{className:"test-prep-hub",children:[u.jsxs("header",{className:"surface-card test-prep-hero",children:[u.jsx("div",{className:"eyebrow",children:"Test Prep / Self-study"}),u.jsx("h1",{children:"Choose a test to prepare for"}),u.jsx("p",{children:"Study in short sessions, answer original sample questions, and review the reasoning behind each answer. No class code required."}),u.jsx("p",{className:"muted",children:"This is a preview. Practice history stays in this browser. No scores are sent to a teacher, and no official exam scores are predicted."})]}),u.jsxs("div",{className:"test-prep-exams",children:[u.jsxs("section",{className:"surface-card test-prep-exam","data-exam":"tsi",children:[u.jsx("div",{className:"test-prep-exam-icon",children:u.jsx(bf,{size:23})}),u.jsx("div",{className:"eyebrow",children:"College readiness"}),u.jsx("h2",{children:"TSI Math"}),u.jsx("p",{children:"Continue the existing TSIA2 math curriculum and diagnostic work without changing old lesson links."}),u.jsx("p",{className:"test-prep-exam-meta",children:"Existing course / classroom study"}),u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>c("tsi-math"),children:["Open TSI Math ",u.jsx($r,{size:16})]})]}),wc.map(C=>{const w=C.topics.reduce((N,M)=>N+M.questions.length,0),S=C.topics.reduce((N,M)=>N+M.questions.filter(j=>m[j.id]!==void 0).length,0);return u.jsxs("section",{className:"surface-card test-prep-exam","data-exam":C.id,children:[u.jsx("div",{className:"test-prep-exam-icon",children:C.id==="act"?u.jsx(vv,{size:23}):u.jsx(bf,{size:23})}),u.jsx("div",{className:"eyebrow",children:C.subtitle}),u.jsx("h2",{children:C.title}),u.jsx("p",{children:C.description}),u.jsxs("p",{className:"test-prep-exam-meta",children:[C.topics.length," subjects · ",S,"/",w," samples attempted"]}),u.jsx("progress",{className:"course-progress-track",value:S,max:w,"aria-label":C.title+" sample practice progress"}),u.jsx("div",{className:"test-prep-topic-links",children:C.topics.map(N=>u.jsxs("button",{type:"button",onClick:()=>c("test-prep",N.id),children:[u.jsx("span",{children:N.title}),u.jsx($r,{size:15})]},N.id))}),u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>c("test-prep",C.topics[0].id),children:["Start ",C.title," samples ",u.jsx($r,{size:16})]})]},C.id)})]})]})]})})}function Cc({axis:l,onDrag:c}){const d=fe.useRef(!1),f=l==="columns",m=()=>d.current=!1;return u.jsx("div",{className:ga("splitter",f?"column-split":"row-split"),role:"separator","aria-label":f?"Resize instructions and editor":"Resize editor and console","aria-orientation":f?"vertical":"horizontal",tabIndex:0,onPointerDown:y=>{y.preventDefault(),y.currentTarget.setPointerCapture(y.pointerId),d.current=!0},onPointerMove:y=>{d.current&&y.buttons===1&&c(y)},onPointerUp:m,onLostPointerCapture:m,children:u.jsx("span",{})})}function Th({eyebrow:l,children:c,actions:d}){return u.jsxs("div",{className:"page-title-row",children:[u.jsxs("div",{children:[l&&u.jsx("div",{className:"eyebrow",children:l}),u.jsx("h1",{children:c})]}),d&&u.jsx("div",{className:"page-actions",children:d})]})}function ec({task:l,unit:c,unitNumber:d,isTsi:f,isCompleted:m=!1,assignment:y=null,grade:k=null,onToggleCompleted:C,readOnlyMode:w=!1}){const S=(y==null?void 0:y.id)||(k==null?void 0:k.id)||"",N=Jd(S,{assignments:y?[y]:[],grades:k?[k]:[],completedLessons:m?[S.replace(/^lesson:/,"")]:[]});return u.jsxs("div",{className:"lesson-header",children:[u.jsxs("div",{className:"eyebrow",children:["Unit ",kc(c,d)," · ",zs(c)," ",u.jsx("span",{className:"dot",children:"·"})," ",l.kind]}),u.jsx(Th,{actions:u.jsxs("div",{className:"lesson-heading-actions",children:[!f&&(l==null?void 0:l.points)!=null&&u.jsx("span",{className:"points-tag",children:k?`${k.earned} / ${k.possible} pts`:`${l.points} points available`}),w&&!k?u.jsx("span",{className:"points-tag",children:"Verified scores only"}):k?u.jsxs("span",{className:"btn completion-toggle completed",children:[u.jsx(gc,{size:16})," Completed"]}):u.jsxs("button",{type:"button",className:`btn completion-toggle ${m?"completed":""}`,"aria-pressed":m,onClick:C,children:[m?u.jsx(gc,{size:16}):u.jsx(hv,{size:16}),m?"Completed":"Mark complete"]})]}),children:l.title}),u.jsx("p",{children:l.challenge}),(y==null?void 0:y.dueDate)&&u.jsxs("div",{className:"lesson-assignment-info",children:[u.jsx("span",{className:`assignment-status ${N.state}`,children:N.state==="completed"?"Completed":N.state==="overdue"?"Overdue":"Assigned"}),u.jsxs("span",{children:["Due ",Bd(y.dueDate)]})]})]})}function Um({task:l,showLinks:c=!0}){const d=bh({...l,source:(l==null?void 0:l.contentSource)||(l==null?void 0:l.source)}),{contentSource:f,learningResources:m}=d;if(!f&&!m.length)return null;const y=l!=null&&l.practiceOnly&&(f!=null&&f.licenseText)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.id||"")?"/playground/integration/licenses.html#"+encodeURIComponent(l.id):null;return u.jsxs("section",{className:"learning-resources","aria-label":"Learning resources and attribution",children:[c&&m.length>0&&u.jsxs(u.Fragment,{children:[u.jsx("h3",{children:"Additional Learning Resources"}),u.jsx("p",{children:"Optional external support. You can complete the activity here."}),u.jsx("ul",{children:m.map((k,C)=>u.jsxs("li",{children:[u.jsx("a",{href:k.url,target:"_blank",rel:"noopener noreferrer",children:k.title}),k.provider&&u.jsxs("span",{children:[" · ",k.provider]})]},k.url+C))})]}),f&&u.jsxs("div",{className:"hint",children:["Source: ",u.jsx("a",{href:f.url,target:"_blank",rel:"noopener noreferrer",children:f.provider}),f.license&&u.jsxs(u.Fragment,{children:[" · License: ",y?u.jsx("a",{href:y,target:"_blank",rel:"noopener noreferrer",children:f.license}):f.license]}),f.licenseText&&!y&&u.jsxs("details",{children:[u.jsx("summary",{children:"Copyright and license"}),u.jsx("pre",{style:{whiteSpace:"pre-wrap"},children:f.licenseText}),f.repository&&u.jsx("a",{href:f.repository,target:"_blank",rel:"noopener noreferrer",children:"Source repository"}),f.revision&&u.jsxs("p",{children:["Revision: ",u.jsx("code",{children:f.revision})]})]})]})]})}const Nh={"tsi-ratios":{prompt:"A recipe uses 3 cups of water for every 5 cups of rice. How many cups of water are needed for 15 cups of rice?",options:["5 cups","9 cups","12 cups","25 cups"],correct:1,explanation:"15 is three times 5, so multiply the 3 cups of water by 3 to get 9."},"tsi-percents":{prompt:"A $60 backpack is discounted by 25%. What is the sale price?",options:["$15","$35","$45","$75"],correct:2,explanation:"25% of $60 is $15; subtract $15 from $60 to get $45."},"tsi-equations":{prompt:"Solve for x: 4x + 6 = 22.",options:["2","4","6","7"],correct:1,explanation:"Subtract 6 from both sides to get 4x = 16, then divide by 4: x = 4."},"tsi-slope":{prompt:"A table gives points (1, 3), (2, 5), and (3, 7). What is the slope?",options:["1","2","3","4"],correct:1,explanation:"As x goes up by 1, y goes up by 2, so slope = 2/1 = 2."}},Yv=`# Find an Inefficiency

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
`,Vv=`# Interpret User Feedback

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
`,Jv=`# Interview for Evidence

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
`,Xv=`# Make a Minimum Viable Prototype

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
`,Qv=`# Player Decisions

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
`,Zv=`# Variables for a Game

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
`,ex=`# Decision Making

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
`,tx=`# Format a Summary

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
`,nx=`# Lists and Indexing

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
`,rx=`# For Loops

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
`,ix=`# Strings and Variables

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
`,sx=`<!-- Learning example adapted from mswhitby/computer-science-1/docs/units/content/02-values-and-variables/lessons/01-meet-variables.md; displayed in independent React preview. -->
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
`,ax=`# Your First React Card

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
`,ox=`# Interactive React State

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
`,lx=`# Solve Linear Equations

## Learn

Solve an equation by doing the same operation to both sides. For 3x + 5 = 20, first subtract 5, then divide by 3.

### Example

Explain the quantities and operations before calculating.

## Practice

Solve 4x + 6 = 22. Explain each step.

Choose an answer in the practice card.
`,ux=`# Percents and Discounts

## Learn

A percent compares a quantity with 100. To find 20% of 50, multiply 0.20 × 50 = 10.

### Example

Explain the quantities and operations before calculating.

## Practice

A backpack costs $60 and is discounted by 25%. What is the sale price?

Choose an answer in the practice card.
`,cx=`# Ratios and Rates

## Learn

A ratio compares quantities. A **unit rate** tells us how many of one item correspond to one unit of another.

Example: If 3 markers are shared by 5 students, the number of markers per student is:

**3 ÷ 5 = 0.6 markers per student.**

## Practice

A group of 15 students needs markers at the same rate. How many markers are needed? Explain how you know.
`,dx=`# Slope and Rate of Change

## Learn

Slope is the change in y divided by the change in x. A constant rate makes a linear relationship.

### Example

Explain the quantities and operations before calculating.

## Practice

The table gives (1, 3), (2, 5), and (3, 7). What is the slope?

Choose an answer in the practice card.
`,px=`# Trace a Java Array

## Learn

An array holds multiple values. Java arrays start at index **0**.

\`\`\`java
int[] scores = {2, 4, 6};
System.out.println(scores[0]); // 2
\`\`\`

## Practice

Trace the loop in the starter code. Record every index and the updated element value in a table. Then write the final array.
`,hx=`# Trace Java Loops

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
`,fx=`# Method Calls and Scope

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
`,mx=`# String Indexing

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
`,gx=`# Collision Events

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
`,yx=`<!-- Learning example adapted from mswhitby/game-programming/samples/PlayerController.md (sample-lessons); displayed in independent React preview. -->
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
`,vx=`# Score and Feedback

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
`,xx=`# Events and Forms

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
`,bx=`# Responsive Layouts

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
`;function Eh(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var hl=Eh();function qm(l){hl=l}var fc={exec:()=>null};function Kt(l,c=""){let d=typeof l=="string"?l:l.source;const f={replace:(m,y)=>{let k=typeof y=="string"?y:y.source;return k=k.replace(Kr.caret,"$1"),d=d.replace(m,k),f},getRegex:()=>new RegExp(d,c)};return f}var Kr={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i")},wx=/^(?:[ \t]*(?:\n|$))+/,kx=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Sx=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,jc=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,_x=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Ph=/(?:[*+-]|\d{1,9}[.)])/,$m=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Km=Kt($m).replace(/bull/g,Ph).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Cx=Kt($m).replace(/bull/g,Ph).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Lh=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,jx=/^[^\n]+/,Ah=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Tx=Kt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ah).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Nx=Kt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Ph).getRegex(),tp="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Rh=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Ex=Kt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Rh).replace("tag",tp).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Gm=Kt(Lh).replace("hr",jc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",tp).getRegex(),Px=Kt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Gm).getRegex(),Ih={blockquote:Px,code:kx,def:Tx,fences:Sx,heading:_x,hr:jc,html:Ex,lheading:Km,list:Nx,newline:wx,paragraph:Gm,table:fc,text:jx},kf=Kt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",jc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",tp).getRegex(),Lx={...Ih,lheading:Cx,table:kf,paragraph:Kt(Lh).replace("hr",jc).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",kf).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",tp).getRegex()},Ax={...Ih,html:Kt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",Rh).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:fc,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Kt(Lh).replace("hr",jc).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Km).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Rx=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Ix=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ym=/^( {2,}|\\)\n(?!\s*$)/,Ox=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,np=/[\p{P}\p{S}]/u,Oh=/[\s\p{P}\p{S}]/u,Vm=/[^\s\p{P}\p{S}]/u,Dx=Kt(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Oh).getRegex(),Jm=/(?!~)[\p{P}\p{S}]/u,Mx=/(?!~)[\s\p{P}\p{S}]/u,zx=/(?:[^\s\p{P}\p{S}]|~)/u,Fx=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,Xm=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Wx=Kt(Xm,"u").replace(/punct/g,np).getRegex(),Hx=Kt(Xm,"u").replace(/punct/g,Jm).getRegex(),Qm="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Bx=Kt(Qm,"gu").replace(/notPunctSpace/g,Vm).replace(/punctSpace/g,Oh).replace(/punct/g,np).getRegex(),Ux=Kt(Qm,"gu").replace(/notPunctSpace/g,zx).replace(/punctSpace/g,Mx).replace(/punct/g,Jm).getRegex(),qx=Kt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Vm).replace(/punctSpace/g,Oh).replace(/punct/g,np).getRegex(),$x=Kt(/\\(punct)/,"gu").replace(/punct/g,np).getRegex(),Kx=Kt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Gx=Kt(Rh).replace("(?:-->|$)","-->").getRegex(),Yx=Kt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Gx).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),qd=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,Vx=Kt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",qd).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Zm=Kt(/^!?\[(label)\]\[(ref)\]/).replace("label",qd).replace("ref",Ah).getRegex(),eg=Kt(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ah).getRegex(),Jx=Kt("reflink|nolink(?!\\()","g").replace("reflink",Zm).replace("nolink",eg).getRegex(),Dh={_backpedal:fc,anyPunctuation:$x,autolink:Kx,blockSkip:Fx,br:Ym,code:Ix,del:fc,emStrongLDelim:Wx,emStrongRDelimAst:Bx,emStrongRDelimUnd:qx,escape:Rx,link:Vx,nolink:eg,punctuation:Dx,reflink:Zm,reflinkSearch:Jx,tag:Yx,text:Ox,url:fc},Xx={...Dh,link:Kt(/^!?\[(label)\]\((.*?)\)/).replace("label",qd).getRegex(),reflink:Kt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",qd).getRegex()},uh={...Dh,emStrongRDelimAst:Ux,emStrongLDelim:Hx,url:Kt(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Qx={...uh,br:Kt(Ym).replace("{2,}","*").getRegex(),text:Kt(uh.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Nd={normal:Ih,gfm:Lx,pedantic:Ax},tc={normal:Dh,gfm:uh,breaks:Qx,pedantic:Xx},Zx={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Sf=l=>Zx[l];function Ds(l,c){if(c){if(Kr.escapeTest.test(l))return l.replace(Kr.escapeReplace,Sf)}else if(Kr.escapeTestNoEncode.test(l))return l.replace(Kr.escapeReplaceNoEncode,Sf);return l}function _f(l){try{l=encodeURI(l).replace(Kr.percentDecode,"%")}catch{return null}return l}function Cf(l,c){var y;const d=l.replace(Kr.findPipe,(k,C,w)=>{let S=!1,N=C;for(;--N>=0&&w[N]==="\\";)S=!S;return S?"|":" |"}),f=d.split(Kr.splitPipe);let m=0;if(f[0].trim()||f.shift(),f.length>0&&!((y=f.at(-1))!=null&&y.trim())&&f.pop(),c)if(f.length>c)f.splice(c);else for(;f.length<c;)f.push("");for(;m<f.length;m++)f[m]=f[m].trim().replace(Kr.slashPipe,"|");return f}function nc(l,c,d){const f=l.length;if(f===0)return"";let m=0;for(;m<f&&l.charAt(f-m-1)===c;)m++;return l.slice(0,f-m)}function eb(l,c){if(l.indexOf(c[1])===-1)return-1;let d=0;for(let f=0;f<l.length;f++)if(l[f]==="\\")f++;else if(l[f]===c[0])d++;else if(l[f]===c[1]&&(d--,d<0))return f;return d>0?-2:-1}function jf(l,c,d,f,m){const y=c.href,k=c.title||null,C=l[1].replace(m.other.outputLinkReplace,"$1");f.state.inLink=!0;const w={type:l[0].charAt(0)==="!"?"image":"link",raw:d,href:y,title:k,text:C,tokens:f.inlineTokens(C)};return f.state.inLink=!1,w}function tb(l,c,d){const f=l.match(d.other.indentCodeCompensation);if(f===null)return c;const m=f[1];return c.split(`
`).map(y=>{const k=y.match(d.other.beginningSpace);if(k===null)return y;const[C]=k;return C.length>=m.length?y.slice(m.length):y}).join(`
`)}var $d=class{constructor(l){an(this,"options");an(this,"rules");an(this,"lexer");this.options=l||hl}space(l){const c=this.rules.block.newline.exec(l);if(c&&c[0].length>0)return{type:"space",raw:c[0]}}code(l){const c=this.rules.block.code.exec(l);if(c){const d=c[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:c[0],codeBlockStyle:"indented",text:this.options.pedantic?d:nc(d,`
`)}}}fences(l){const c=this.rules.block.fences.exec(l);if(c){const d=c[0],f=tb(d,c[3]||"",this.rules);return{type:"code",raw:d,lang:c[2]?c[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):c[2],text:f}}}heading(l){const c=this.rules.block.heading.exec(l);if(c){let d=c[2].trim();if(this.rules.other.endingHash.test(d)){const f=nc(d,"#");(this.options.pedantic||!f||this.rules.other.endingSpaceChar.test(f))&&(d=f.trim())}return{type:"heading",raw:c[0],depth:c[1].length,text:d,tokens:this.lexer.inline(d)}}}hr(l){const c=this.rules.block.hr.exec(l);if(c)return{type:"hr",raw:nc(c[0],`
`)}}blockquote(l){const c=this.rules.block.blockquote.exec(l);if(c){let d=nc(c[0],`
`).split(`
`),f="",m="";const y=[];for(;d.length>0;){let k=!1;const C=[];let w;for(w=0;w<d.length;w++)if(this.rules.other.blockquoteStart.test(d[w]))C.push(d[w]),k=!0;else if(!k)C.push(d[w]);else break;d=d.slice(w);const S=C.join(`
`),N=S.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");f=f?`${f}
${S}`:S,m=m?`${m}
${N}`:N;const M=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(N,y,!0),this.lexer.state.top=M,d.length===0)break;const j=y.at(-1);if((j==null?void 0:j.type)==="code")break;if((j==null?void 0:j.type)==="blockquote"){const U=j,W=U.raw+`
`+d.join(`
`),$=this.blockquote(W);y[y.length-1]=$,f=f.substring(0,f.length-U.raw.length)+$.raw,m=m.substring(0,m.length-U.text.length)+$.text;break}else if((j==null?void 0:j.type)==="list"){const U=j,W=U.raw+`
`+d.join(`
`),$=this.list(W);y[y.length-1]=$,f=f.substring(0,f.length-j.raw.length)+$.raw,m=m.substring(0,m.length-U.raw.length)+$.raw,d=W.substring(y.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:f,tokens:y,text:m}}}list(l){let c=this.rules.block.list.exec(l);if(c){let d=c[1].trim();const f=d.length>1,m={type:"list",raw:"",ordered:f,start:f?+d.slice(0,-1):"",loose:!1,items:[]};d=f?`\\d{1,9}\\${d.slice(-1)}`:`\\${d}`,this.options.pedantic&&(d=f?d:"[*+-]");const y=this.rules.other.listItemRegex(d);let k=!1;for(;l;){let w=!1,S="",N="";if(!(c=y.exec(l))||this.rules.block.hr.test(l))break;S=c[0],l=l.substring(S.length);let M=c[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,A=>" ".repeat(3*A.length)),j=l.split(`
`,1)[0],U=!M.trim(),W=0;if(this.options.pedantic?(W=2,N=M.trimStart()):U?W=c[1].length+1:(W=c[2].search(this.rules.other.nonSpaceChar),W=W>4?1:W,N=M.slice(W),W+=c[1].length),U&&this.rules.other.blankLine.test(j)&&(S+=j+`
`,l=l.substring(j.length+1),w=!0),!w){const A=this.rules.other.nextBulletRegex(W),F=this.rules.other.hrRegex(W),B=this.rules.other.fencesBeginRegex(W),K=this.rules.other.headingBeginRegex(W),q=this.rules.other.htmlBeginRegex(W);for(;l;){const ue=l.split(`
`,1)[0];let J;if(j=ue,this.options.pedantic?(j=j.replace(this.rules.other.listReplaceNesting,"  "),J=j):J=j.replace(this.rules.other.tabCharGlobal,"    "),B.test(j)||K.test(j)||q.test(j)||A.test(j)||F.test(j))break;if(J.search(this.rules.other.nonSpaceChar)>=W||!j.trim())N+=`
`+J.slice(W);else{if(U||M.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||B.test(M)||K.test(M)||F.test(M))break;N+=`
`+j}!U&&!j.trim()&&(U=!0),S+=ue+`
`,l=l.substring(ue.length+1),M=J.slice(W)}}m.loose||(k?m.loose=!0:this.rules.other.doubleBlankLine.test(S)&&(k=!0));let $=null,Z;this.options.gfm&&($=this.rules.other.listIsTask.exec(N),$&&(Z=$[0]!=="[ ] ",N=N.replace(this.rules.other.listReplaceTask,""))),m.items.push({type:"list_item",raw:S,task:!!$,checked:Z,loose:!1,text:N,tokens:[]}),m.raw+=S}const C=m.items.at(-1);if(C)C.raw=C.raw.trimEnd(),C.text=C.text.trimEnd();else return;m.raw=m.raw.trimEnd();for(let w=0;w<m.items.length;w++)if(this.lexer.state.top=!1,m.items[w].tokens=this.lexer.blockTokens(m.items[w].text,[]),!m.loose){const S=m.items[w].tokens.filter(M=>M.type==="space"),N=S.length>0&&S.some(M=>this.rules.other.anyLine.test(M.raw));m.loose=N}if(m.loose)for(let w=0;w<m.items.length;w++)m.items[w].loose=!0;return m}}html(l){const c=this.rules.block.html.exec(l);if(c)return{type:"html",block:!0,raw:c[0],pre:c[1]==="pre"||c[1]==="script"||c[1]==="style",text:c[0]}}def(l){const c=this.rules.block.def.exec(l);if(c){const d=c[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),f=c[2]?c[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",m=c[3]?c[3].substring(1,c[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):c[3];return{type:"def",tag:d,raw:c[0],href:f,title:m}}}table(l){var k;const c=this.rules.block.table.exec(l);if(!c||!this.rules.other.tableDelimiter.test(c[2]))return;const d=Cf(c[1]),f=c[2].replace(this.rules.other.tableAlignChars,"").split("|"),m=(k=c[3])!=null&&k.trim()?c[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],y={type:"table",raw:c[0],header:[],align:[],rows:[]};if(d.length===f.length){for(const C of f)this.rules.other.tableAlignRight.test(C)?y.align.push("right"):this.rules.other.tableAlignCenter.test(C)?y.align.push("center"):this.rules.other.tableAlignLeft.test(C)?y.align.push("left"):y.align.push(null);for(let C=0;C<d.length;C++)y.header.push({text:d[C],tokens:this.lexer.inline(d[C]),header:!0,align:y.align[C]});for(const C of m)y.rows.push(Cf(C,y.header.length).map((w,S)=>({text:w,tokens:this.lexer.inline(w),header:!1,align:y.align[S]})));return y}}lheading(l){const c=this.rules.block.lheading.exec(l);if(c)return{type:"heading",raw:c[0],depth:c[2].charAt(0)==="="?1:2,text:c[1],tokens:this.lexer.inline(c[1])}}paragraph(l){const c=this.rules.block.paragraph.exec(l);if(c){const d=c[1].charAt(c[1].length-1)===`
`?c[1].slice(0,-1):c[1];return{type:"paragraph",raw:c[0],text:d,tokens:this.lexer.inline(d)}}}text(l){const c=this.rules.block.text.exec(l);if(c)return{type:"text",raw:c[0],text:c[0],tokens:this.lexer.inline(c[0])}}escape(l){const c=this.rules.inline.escape.exec(l);if(c)return{type:"escape",raw:c[0],text:c[1]}}tag(l){const c=this.rules.inline.tag.exec(l);if(c)return!this.lexer.state.inLink&&this.rules.other.startATag.test(c[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(c[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(c[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(c[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:c[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:c[0]}}link(l){const c=this.rules.inline.link.exec(l);if(c){const d=c[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;const y=nc(d.slice(0,-1),"\\");if((d.length-y.length)%2===0)return}else{const y=eb(c[2],"()");if(y===-2)return;if(y>-1){const C=(c[0].indexOf("!")===0?5:4)+c[1].length+y;c[2]=c[2].substring(0,y),c[0]=c[0].substring(0,C).trim(),c[3]=""}}let f=c[2],m="";if(this.options.pedantic){const y=this.rules.other.pedanticHrefTitle.exec(f);y&&(f=y[1],m=y[3])}else m=c[3]?c[3].slice(1,-1):"";return f=f.trim(),this.rules.other.startAngleBracket.test(f)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?f=f.slice(1):f=f.slice(1,-1)),jf(c,{href:f&&f.replace(this.rules.inline.anyPunctuation,"$1"),title:m&&m.replace(this.rules.inline.anyPunctuation,"$1")},c[0],this.lexer,this.rules)}}reflink(l,c){let d;if((d=this.rules.inline.reflink.exec(l))||(d=this.rules.inline.nolink.exec(l))){const f=(d[2]||d[1]).replace(this.rules.other.multipleSpaceGlobal," "),m=c[f.toLowerCase()];if(!m){const y=d[0].charAt(0);return{type:"text",raw:y,text:y}}return jf(d,m,d[0],this.lexer,this.rules)}}emStrong(l,c,d=""){let f=this.rules.inline.emStrongLDelim.exec(l);if(!f||f[3]&&d.match(this.rules.other.unicodeAlphaNumeric))return;if(!(f[1]||f[2]||"")||!d||this.rules.inline.punctuation.exec(d)){const y=[...f[0]].length-1;let k,C,w=y,S=0;const N=f[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(N.lastIndex=0,c=c.slice(-1*l.length+y);(f=N.exec(c))!=null;){if(k=f[1]||f[2]||f[3]||f[4]||f[5]||f[6],!k)continue;if(C=[...k].length,f[3]||f[4]){w+=C;continue}else if((f[5]||f[6])&&y%3&&!((y+C)%3)){S+=C;continue}if(w-=C,w>0)continue;C=Math.min(C,C+w+S);const M=[...f[0]][0].length,j=l.slice(0,y+f.index+M+C);if(Math.min(y,C)%2){const W=j.slice(1,-1);return{type:"em",raw:j,text:W,tokens:this.lexer.inlineTokens(W)}}const U=j.slice(2,-2);return{type:"strong",raw:j,text:U,tokens:this.lexer.inlineTokens(U)}}}}codespan(l){const c=this.rules.inline.code.exec(l);if(c){let d=c[2].replace(this.rules.other.newLineCharGlobal," ");const f=this.rules.other.nonSpaceChar.test(d),m=this.rules.other.startingSpaceChar.test(d)&&this.rules.other.endingSpaceChar.test(d);return f&&m&&(d=d.substring(1,d.length-1)),{type:"codespan",raw:c[0],text:d}}}br(l){const c=this.rules.inline.br.exec(l);if(c)return{type:"br",raw:c[0]}}del(l){const c=this.rules.inline.del.exec(l);if(c)return{type:"del",raw:c[0],text:c[2],tokens:this.lexer.inlineTokens(c[2])}}autolink(l){const c=this.rules.inline.autolink.exec(l);if(c){let d,f;return c[2]==="@"?(d=c[1],f="mailto:"+d):(d=c[1],f=d),{type:"link",raw:c[0],text:d,href:f,tokens:[{type:"text",raw:d,text:d}]}}}url(l){var d;let c;if(c=this.rules.inline.url.exec(l)){let f,m;if(c[2]==="@")f=c[0],m="mailto:"+f;else{let y;do y=c[0],c[0]=((d=this.rules.inline._backpedal.exec(c[0]))==null?void 0:d[0])??"";while(y!==c[0]);f=c[0],c[1]==="www."?m="http://"+c[0]:m=c[0]}return{type:"link",raw:c[0],text:f,href:m,tokens:[{type:"text",raw:f,text:f}]}}}inlineText(l){const c=this.rules.inline.text.exec(l);if(c){const d=this.lexer.state.inRawBlock;return{type:"text",raw:c[0],text:c[0],escaped:d}}}},va=class ch{constructor(c){an(this,"tokens");an(this,"options");an(this,"state");an(this,"tokenizer");an(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=c||hl,this.options.tokenizer=this.options.tokenizer||new $d,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const d={other:Kr,block:Nd.normal,inline:tc.normal};this.options.pedantic?(d.block=Nd.pedantic,d.inline=tc.pedantic):this.options.gfm&&(d.block=Nd.gfm,this.options.breaks?d.inline=tc.breaks:d.inline=tc.gfm),this.tokenizer.rules=d}static get rules(){return{block:Nd,inline:tc}}static lex(c,d){return new ch(d).lex(c)}static lexInline(c,d){return new ch(d).inlineTokens(c)}lex(c){c=c.replace(Kr.carriageReturn,`
`),this.blockTokens(c,this.tokens);for(let d=0;d<this.inlineQueue.length;d++){const f=this.inlineQueue[d];this.inlineTokens(f.src,f.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(c,d=[],f=!1){var m,y,k;for(this.options.pedantic&&(c=c.replace(Kr.tabCharGlobal,"    ").replace(Kr.spaceLine,""));c;){let C;if((y=(m=this.options.extensions)==null?void 0:m.block)!=null&&y.some(S=>(C=S.call({lexer:this},c,d))?(c=c.substring(C.raw.length),d.push(C),!0):!1))continue;if(C=this.tokenizer.space(c)){c=c.substring(C.raw.length);const S=d.at(-1);C.raw.length===1&&S!==void 0?S.raw+=`
`:d.push(C);continue}if(C=this.tokenizer.code(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="paragraph"||(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.at(-1).src=S.text):d.push(C);continue}if(C=this.tokenizer.fences(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.heading(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.hr(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.blockquote(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.list(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.html(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.def(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="paragraph"||(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.raw,this.inlineQueue.at(-1).src=S.text):this.tokens.links[C.tag]||(this.tokens.links[C.tag]={href:C.href,title:C.title});continue}if(C=this.tokenizer.table(c)){c=c.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.lheading(c)){c=c.substring(C.raw.length),d.push(C);continue}let w=c;if((k=this.options.extensions)!=null&&k.startBlock){let S=1/0;const N=c.slice(1);let M;this.options.extensions.startBlock.forEach(j=>{M=j.call({lexer:this},N),typeof M=="number"&&M>=0&&(S=Math.min(S,M))}),S<1/0&&S>=0&&(w=c.substring(0,S+1))}if(this.state.top&&(C=this.tokenizer.paragraph(w))){const S=d.at(-1);f&&(S==null?void 0:S.type)==="paragraph"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=S.text):d.push(C),f=w.length!==c.length,c=c.substring(C.raw.length);continue}if(C=this.tokenizer.text(c)){c=c.substring(C.raw.length);const S=d.at(-1);(S==null?void 0:S.type)==="text"?(S.raw+=`
`+C.raw,S.text+=`
`+C.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=S.text):d.push(C);continue}if(c){const S="Infinite loop on byte: "+c.charCodeAt(0);if(this.options.silent){console.error(S);break}else throw new Error(S)}}return this.state.top=!0,d}inline(c,d=[]){return this.inlineQueue.push({src:c,tokens:d}),d}inlineTokens(c,d=[]){var C,w,S;let f=c,m=null;if(this.tokens.links){const N=Object.keys(this.tokens.links);if(N.length>0)for(;(m=this.tokenizer.rules.inline.reflinkSearch.exec(f))!=null;)N.includes(m[0].slice(m[0].lastIndexOf("[")+1,-1))&&(f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(m=this.tokenizer.rules.inline.anyPunctuation.exec(f))!=null;)f=f.slice(0,m.index)+"++"+f.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(m=this.tokenizer.rules.inline.blockSkip.exec(f))!=null;)f=f.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+f.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let y=!1,k="";for(;c;){y||(k=""),y=!1;let N;if((w=(C=this.options.extensions)==null?void 0:C.inline)!=null&&w.some(j=>(N=j.call({lexer:this},c,d))?(c=c.substring(N.raw.length),d.push(N),!0):!1))continue;if(N=this.tokenizer.escape(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.tag(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.link(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.reflink(c,this.tokens.links)){c=c.substring(N.raw.length);const j=d.at(-1);N.type==="text"&&(j==null?void 0:j.type)==="text"?(j.raw+=N.raw,j.text+=N.text):d.push(N);continue}if(N=this.tokenizer.emStrong(c,f,k)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.codespan(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.br(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.del(c)){c=c.substring(N.raw.length),d.push(N);continue}if(N=this.tokenizer.autolink(c)){c=c.substring(N.raw.length),d.push(N);continue}if(!this.state.inLink&&(N=this.tokenizer.url(c))){c=c.substring(N.raw.length),d.push(N);continue}let M=c;if((S=this.options.extensions)!=null&&S.startInline){let j=1/0;const U=c.slice(1);let W;this.options.extensions.startInline.forEach($=>{W=$.call({lexer:this},U),typeof W=="number"&&W>=0&&(j=Math.min(j,W))}),j<1/0&&j>=0&&(M=c.substring(0,j+1))}if(N=this.tokenizer.inlineText(M)){c=c.substring(N.raw.length),N.raw.slice(-1)!=="_"&&(k=N.raw.slice(-1)),y=!0;const j=d.at(-1);(j==null?void 0:j.type)==="text"?(j.raw+=N.raw,j.text+=N.text):d.push(N);continue}if(c){const j="Infinite loop on byte: "+c.charCodeAt(0);if(this.options.silent){console.error(j);break}else throw new Error(j)}}return d}},Kd=class{constructor(l){an(this,"options");an(this,"parser");this.options=l||hl}space(l){return""}code({text:l,lang:c,escaped:d}){var y;const f=(y=(c||"").match(Kr.notSpaceStart))==null?void 0:y[0],m=l.replace(Kr.endingNewline,"")+`
`;return f?'<pre><code class="language-'+Ds(f)+'">'+(d?m:Ds(m,!0))+`</code></pre>
`:"<pre><code>"+(d?m:Ds(m,!0))+`</code></pre>
`}blockquote({tokens:l}){return`<blockquote>
${this.parser.parse(l)}</blockquote>
`}html({text:l}){return l}heading({tokens:l,depth:c}){return`<h${c}>${this.parser.parseInline(l)}</h${c}>
`}hr(l){return`<hr>
`}list(l){const c=l.ordered,d=l.start;let f="";for(let k=0;k<l.items.length;k++){const C=l.items[k];f+=this.listitem(C)}const m=c?"ol":"ul",y=c&&d!==1?' start="'+d+'"':"";return"<"+m+y+`>
`+f+"</"+m+`>
`}listitem(l){var d;let c="";if(l.task){const f=this.checkbox({checked:!!l.checked});l.loose?((d=l.tokens[0])==null?void 0:d.type)==="paragraph"?(l.tokens[0].text=f+" "+l.tokens[0].text,l.tokens[0].tokens&&l.tokens[0].tokens.length>0&&l.tokens[0].tokens[0].type==="text"&&(l.tokens[0].tokens[0].text=f+" "+Ds(l.tokens[0].tokens[0].text),l.tokens[0].tokens[0].escaped=!0)):l.tokens.unshift({type:"text",raw:f+" ",text:f+" ",escaped:!0}):c+=f+" "}return c+=this.parser.parse(l.tokens,!!l.loose),`<li>${c}</li>
`}checkbox({checked:l}){return"<input "+(l?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:l}){return`<p>${this.parser.parseInline(l)}</p>
`}table(l){let c="",d="";for(let m=0;m<l.header.length;m++)d+=this.tablecell(l.header[m]);c+=this.tablerow({text:d});let f="";for(let m=0;m<l.rows.length;m++){const y=l.rows[m];d="";for(let k=0;k<y.length;k++)d+=this.tablecell(y[k]);f+=this.tablerow({text:d})}return f&&(f=`<tbody>${f}</tbody>`),`<table>
<thead>
`+c+`</thead>
`+f+`</table>
`}tablerow({text:l}){return`<tr>
${l}</tr>
`}tablecell(l){const c=this.parser.parseInline(l.tokens),d=l.header?"th":"td";return(l.align?`<${d} align="${l.align}">`:`<${d}>`)+c+`</${d}>
`}strong({tokens:l}){return`<strong>${this.parser.parseInline(l)}</strong>`}em({tokens:l}){return`<em>${this.parser.parseInline(l)}</em>`}codespan({text:l}){return`<code>${Ds(l,!0)}</code>`}br(l){return"<br>"}del({tokens:l}){return`<del>${this.parser.parseInline(l)}</del>`}link({href:l,title:c,tokens:d}){const f=this.parser.parseInline(d),m=_f(l);if(m===null)return f;l=m;let y='<a href="'+l+'"';return c&&(y+=' title="'+Ds(c)+'"'),y+=">"+f+"</a>",y}image({href:l,title:c,text:d,tokens:f}){f&&(d=this.parser.parseInline(f,this.parser.textRenderer));const m=_f(l);if(m===null)return Ds(d);l=m;let y=`<img src="${l}" alt="${d}"`;return c&&(y+=` title="${Ds(c)}"`),y+=">",y}text(l){return"tokens"in l&&l.tokens?this.parser.parseInline(l.tokens):"escaped"in l&&l.escaped?l.text:Ds(l.text)}},Mh=class{strong({text:l}){return l}em({text:l}){return l}codespan({text:l}){return l}del({text:l}){return l}html({text:l}){return l}text({text:l}){return l}link({text:l}){return""+l}image({text:l}){return""+l}br(){return""}},xa=class dh{constructor(c){an(this,"options");an(this,"renderer");an(this,"textRenderer");this.options=c||hl,this.options.renderer=this.options.renderer||new Kd,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Mh}static parse(c,d){return new dh(d).parse(c)}static parseInline(c,d){return new dh(d).parseInline(c)}parse(c,d=!0){var m,y;let f="";for(let k=0;k<c.length;k++){const C=c[k];if((y=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&y[C.type]){const S=C,N=this.options.extensions.renderers[S.type].call({parser:this},S);if(N!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(S.type)){f+=N||"";continue}}const w=C;switch(w.type){case"space":{f+=this.renderer.space(w);continue}case"hr":{f+=this.renderer.hr(w);continue}case"heading":{f+=this.renderer.heading(w);continue}case"code":{f+=this.renderer.code(w);continue}case"table":{f+=this.renderer.table(w);continue}case"blockquote":{f+=this.renderer.blockquote(w);continue}case"list":{f+=this.renderer.list(w);continue}case"html":{f+=this.renderer.html(w);continue}case"paragraph":{f+=this.renderer.paragraph(w);continue}case"text":{let S=w,N=this.renderer.text(S);for(;k+1<c.length&&c[k+1].type==="text";)S=c[++k],N+=`
`+this.renderer.text(S);d?f+=this.renderer.paragraph({type:"paragraph",raw:N,text:N,tokens:[{type:"text",raw:N,text:N,escaped:!0}]}):f+=N;continue}default:{const S='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(S),"";throw new Error(S)}}}return f}parseInline(c,d=this.renderer){var m,y;let f="";for(let k=0;k<c.length;k++){const C=c[k];if((y=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&y[C.type]){const S=this.options.extensions.renderers[C.type].call({parser:this},C);if(S!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(C.type)){f+=S||"";continue}}const w=C;switch(w.type){case"escape":{f+=d.text(w);break}case"html":{f+=d.html(w);break}case"link":{f+=d.link(w);break}case"image":{f+=d.image(w);break}case"strong":{f+=d.strong(w);break}case"em":{f+=d.em(w);break}case"codespan":{f+=d.codespan(w);break}case"br":{f+=d.br(w);break}case"del":{f+=d.del(w);break}case"text":{f+=d.text(w);break}default:{const S='Token with "'+w.type+'" type was not found.';if(this.options.silent)return console.error(S),"";throw new Error(S)}}}return f}},ah,Md=(ah=class{constructor(l){an(this,"options");an(this,"block");this.options=l||hl}preprocess(l){return l}postprocess(l){return l}processAllTokens(l){return l}provideLexer(){return this.block?va.lex:va.lexInline}provideParser(){return this.block?xa.parse:xa.parseInline}},an(ah,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),ah),nb=class{constructor(...l){an(this,"defaults",Eh());an(this,"options",this.setOptions);an(this,"parse",this.parseMarkdown(!0));an(this,"parseInline",this.parseMarkdown(!1));an(this,"Parser",xa);an(this,"Renderer",Kd);an(this,"TextRenderer",Mh);an(this,"Lexer",va);an(this,"Tokenizer",$d);an(this,"Hooks",Md);this.use(...l)}walkTokens(l,c){var f,m;let d=[];for(const y of l)switch(d=d.concat(c.call(this,y)),y.type){case"table":{const k=y;for(const C of k.header)d=d.concat(this.walkTokens(C.tokens,c));for(const C of k.rows)for(const w of C)d=d.concat(this.walkTokens(w.tokens,c));break}case"list":{const k=y;d=d.concat(this.walkTokens(k.items,c));break}default:{const k=y;(m=(f=this.defaults.extensions)==null?void 0:f.childTokens)!=null&&m[k.type]?this.defaults.extensions.childTokens[k.type].forEach(C=>{const w=k[C].flat(1/0);d=d.concat(this.walkTokens(w,c))}):k.tokens&&(d=d.concat(this.walkTokens(k.tokens,c)))}}return d}use(...l){const c=this.defaults.extensions||{renderers:{},childTokens:{}};return l.forEach(d=>{const f={...d};if(f.async=this.defaults.async||f.async||!1,d.extensions&&(d.extensions.forEach(m=>{if(!m.name)throw new Error("extension name required");if("renderer"in m){const y=c.renderers[m.name];y?c.renderers[m.name]=function(...k){let C=m.renderer.apply(this,k);return C===!1&&(C=y.apply(this,k)),C}:c.renderers[m.name]=m.renderer}if("tokenizer"in m){if(!m.level||m.level!=="block"&&m.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const y=c[m.level];y?y.unshift(m.tokenizer):c[m.level]=[m.tokenizer],m.start&&(m.level==="block"?c.startBlock?c.startBlock.push(m.start):c.startBlock=[m.start]:m.level==="inline"&&(c.startInline?c.startInline.push(m.start):c.startInline=[m.start]))}"childTokens"in m&&m.childTokens&&(c.childTokens[m.name]=m.childTokens)}),f.extensions=c),d.renderer){const m=this.defaults.renderer||new Kd(this.defaults);for(const y in d.renderer){if(!(y in m))throw new Error(`renderer '${y}' does not exist`);if(["options","parser"].includes(y))continue;const k=y,C=d.renderer[k],w=m[k];m[k]=(...S)=>{let N=C.apply(m,S);return N===!1&&(N=w.apply(m,S)),N||""}}f.renderer=m}if(d.tokenizer){const m=this.defaults.tokenizer||new $d(this.defaults);for(const y in d.tokenizer){if(!(y in m))throw new Error(`tokenizer '${y}' does not exist`);if(["options","rules","lexer"].includes(y))continue;const k=y,C=d.tokenizer[k],w=m[k];m[k]=(...S)=>{let N=C.apply(m,S);return N===!1&&(N=w.apply(m,S)),N}}f.tokenizer=m}if(d.hooks){const m=this.defaults.hooks||new Md;for(const y in d.hooks){if(!(y in m))throw new Error(`hook '${y}' does not exist`);if(["options","block"].includes(y))continue;const k=y,C=d.hooks[k],w=m[k];Md.passThroughHooks.has(y)?m[k]=S=>{if(this.defaults.async)return Promise.resolve(C.call(m,S)).then(M=>w.call(m,M));const N=C.call(m,S);return w.call(m,N)}:m[k]=(...S)=>{let N=C.apply(m,S);return N===!1&&(N=w.apply(m,S)),N}}f.hooks=m}if(d.walkTokens){const m=this.defaults.walkTokens,y=d.walkTokens;f.walkTokens=function(k){let C=[];return C.push(y.call(this,k)),m&&(C=C.concat(m.call(this,k))),C}}this.defaults={...this.defaults,...f}}),this}setOptions(l){return this.defaults={...this.defaults,...l},this}lexer(l,c){return va.lex(l,c??this.defaults)}parser(l,c){return xa.parse(l,c??this.defaults)}parseMarkdown(l){return(d,f)=>{const m={...f},y={...this.defaults,...m},k=this.onError(!!y.silent,!!y.async);if(this.defaults.async===!0&&m.async===!1)return k(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof d>"u"||d===null)return k(new Error("marked(): input parameter is undefined or null"));if(typeof d!="string")return k(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(d)+", string expected"));y.hooks&&(y.hooks.options=y,y.hooks.block=l);const C=y.hooks?y.hooks.provideLexer():l?va.lex:va.lexInline,w=y.hooks?y.hooks.provideParser():l?xa.parse:xa.parseInline;if(y.async)return Promise.resolve(y.hooks?y.hooks.preprocess(d):d).then(S=>C(S,y)).then(S=>y.hooks?y.hooks.processAllTokens(S):S).then(S=>y.walkTokens?Promise.all(this.walkTokens(S,y.walkTokens)).then(()=>S):S).then(S=>w(S,y)).then(S=>y.hooks?y.hooks.postprocess(S):S).catch(k);try{y.hooks&&(d=y.hooks.preprocess(d));let S=C(d,y);y.hooks&&(S=y.hooks.processAllTokens(S)),y.walkTokens&&this.walkTokens(S,y.walkTokens);let N=w(S,y);return y.hooks&&(N=y.hooks.postprocess(N)),N}catch(S){return k(S)}}}onError(l,c){return d=>{if(d.message+=`
Please report this to https://github.com/markedjs/marked.`,l){const f="<p>An error occurred:</p><pre>"+Ds(d.message+"",!0)+"</pre>";return c?Promise.resolve(f):f}if(c)return Promise.reject(d);throw d}}},ul=new nb;function Vt(l,c){return ul.parse(l,c)}Vt.options=Vt.setOptions=function(l){return ul.setOptions(l),Vt.defaults=ul.defaults,qm(Vt.defaults),Vt};Vt.getDefaults=Eh;Vt.defaults=hl;Vt.use=function(...l){return ul.use(...l),Vt.defaults=ul.defaults,qm(Vt.defaults),Vt};Vt.walkTokens=function(l,c){return ul.walkTokens(l,c)};Vt.parseInline=ul.parseInline;Vt.Parser=xa;Vt.parser=xa.parse;Vt.Renderer=Kd;Vt.TextRenderer=Mh;Vt.Lexer=va;Vt.lexer=va.lex;Vt.Tokenizer=$d;Vt.Hooks=Md;Vt.parse=Vt;Vt.options;Vt.setOptions;Vt.use;Vt.walkTokens;Vt.parseInline;xa.parse;va.lex;/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */function Tf(l,c){(c==null||c>l.length)&&(c=l.length);for(var d=0,f=Array(c);d<c;d++)f[d]=l[d];return f}function rb(l,c){var d=l==null?null:typeof Symbol<"u"&&l[Symbol.iterator]||l["@@iterator"];if(Array.isArray(l)&&(d==null||d===(typeof Symbol<"u"&&[][Symbol.iterator])||d===[]["@@iterator"]))return l;if(d!=null){var f,m,y,k,C=[],w=!0,S=!1;try{if(y=(d=d.call(l)).next,c!==0)for(;!(w=(f=y.call(d)).done)&&(C.push(f.value),C.length!==c);w=!0);}catch(N){S=!0,m=N}finally{try{if(!w&&d.return!=null&&(k=d.return(),Object(k)!==k))return}finally{if(S)throw m}}return C}}function ib(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function sb(l,c){return rb(l,c)||ab(l,c)||ib()}function ab(l,c){if(l){if(typeof l=="string")return Tf(l,c);var d={}.toString.call(l).slice(8,-1);return d==="Object"&&l.constructor&&(d=l.constructor.name),d==="Map"||d==="Set"?Array.from(l):d==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)?Tf(l,c):void 0}}const tg=Object.entries,ob=Object.keys,Nf=Object.setPrototypeOf,lb=Object.isFrozen,ng=Object.getPrototypeOf,rg=Object.getOwnPropertyDescriptor;let Qn=Object.freeze,jn=Object.seal,co=Object.create,ig=typeof Reflect<"u"&&Reflect,Gd=ig.apply,ph=ig.construct;Qn||(Qn=function(c){return c});jn||(jn=function(c){return c});Gd||(Gd=function(c,d){for(var f=arguments.length,m=new Array(f>2?f-2:0),y=2;y<f;y++)m[y-2]=arguments[y];return c.apply(d,m)});ph||(ph=function(c){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return new c(...f)});const qr=pn(Array.prototype.forEach),ub=pn(Array.prototype.lastIndexOf),Ef=pn(Array.prototype.pop),rc=pn(Array.prototype.push),Pf=pn(Array.prototype.slice),cb=pn(Array.prototype.splice),nu=Array.isArray,qp=zh(Set),$p=pn(Set.prototype.add),ic=pn(Set.prototype.has),db=pn(Set.prototype.delete),pb=zh(Map),Lf=pn(Map.prototype.get),Af=pn(Map.prototype.set),ma=pn(String.prototype.toLowerCase),Kp=pn(String.prototype.toString),hb=pn(String.prototype.match),sc=pn(String.prototype.replace),Gp=pn(String.prototype.indexOf),fb=pn(String.prototype.trim),mb=pn(Number.prototype.toString),gb=pn(Boolean.prototype.toString),Rf=typeof BigInt>"u"?null:pn(BigInt.prototype.toString),If=typeof Symbol>"u"?null:pn(Symbol.prototype.toString),Lr=pn(Object.prototype.hasOwnProperty),ac=pn(Object.prototype.toString),yb=RegExp.prototype.test,Kn=function(c,d){return c instanceof RegExp&&(c.lastIndex=0),Gd(yb,c,[d])},Os=zh(TypeError);function pn(l){return function(c){for(var d=arguments.length,f=new Array(d>1?d-1:0),m=1;m<d;m++)f[m-1]=arguments[m];return Gd(l,c,f)}}function zh(l){return function(){for(var c=arguments.length,d=new Array(c),f=0;f<c;f++)d[f]=arguments[f];return ph(l,d)}}function Mt(l,c){let d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ma;if(Nf&&Nf(l,null),!nu(c))return l;let f=c.length;for(;f--;){let m=c[f];if(typeof m=="string"){const y=d(m);y!==m&&(lb(c)||(c[f]=y),m=y)}l[m]=!0}return l}function vb(l){for(let c=0;c<l.length;c++)Lr(l,c)||(l[c]=null);return l}function Yd(l){const c=co(null);for(const f of tg(l)){var d=sb(f,2);const m=d[0],y=d[1];Lr(l,m)&&(nu(y)?c[m]=vb(y):y&&typeof y=="object"&&y.constructor===Object?c[m]=Yd(y):c[m]=y)}return c}function dc(l){const c=co(null),d=ob(l);let f=d.length;for(;f--;)c[d[f]]=l[d[f]];return c}function xb(l){switch(typeof l){case"string":return l;case"number":return mb(l);case"boolean":return gb(l);case"bigint":return Rf?Rf(l):"0";case"symbol":return If?If(l):"Symbol()";case"undefined":return ac(l);case"function":case"object":{if(l===null)return ac(l);const c=l,d=zi(c,"toString");if(typeof d=="function"){const f=d(c);return typeof f=="string"?f:ac(f)}return ac(l)}default:return ac(l)}}function zi(l,c){for(;l!==null;){const f=rg(l,c);if(f){if(f.get)return pn(f.get);if(typeof f.value=="function")return pn(f.value)}l=ng(l)}function d(){return null}return d}function bb(l,c){for(;l!==null;){const d=rg(l,c);if(d)return d.get?pn(d.get):null;l=ng(l)}return null}function wb(l){if(!l)return!1;try{return Kn(l,""),!0}catch{return!1}}const Of=Qn(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Yp=Qn(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Vp=Qn(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),kb=Qn(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Jp=Qn(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Sb=Qn(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Df=Qn(["#text"]),Mf=Qn(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Xp=Qn(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),zf=Qn(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ed=Qn(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),_b=jn(/{{[\w\W]*|^[\w\W]*}}/g),Cb=jn(/<%[\w\W]*|^[\w\W]*%>/g),jb=jn(/\${[\w\W]*/g),Ff=jn(/{{|}}|\${|<%|%>/),Tb=jn(/[^\t\n\f\r ]/),Wf=jn(/\u0000/g),Nb=jn(/^data-[\-\w.\u00B7-\uFFFF]+$/),Eb=jn(/^aria-[\-\w]+$/),Hf=jn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Pb=jn(/^(?:\w+script|data):/i),Lb=jn(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ab=jn(/^html$/i),Rb=jn(/^[a-z][.\w]*(-[.\w]+)+$/i),Qp=jn(/<[/\w!]/g),Ib=jn(/<[/\w]/g),Ob=jn(/<[/\w]|^-?>|--!?>|<!-$/g),Db=jn(/<\/no(script|embed|frames)/i),Bf=jn(/\/>/i),Mb=jn(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),zb=jn(/^[\r\n\t ]+/),dn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Fb=Qn(Mt({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Wb=Qn(Mt({},["textarea","title"])),Hb=Qn(Mt({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),Bb=function(){return typeof window>"u"?null:window},Ub=function(c,d){if(typeof c!="object"||typeof c.createPolicy!="function")return null;let f=null;const m="data-tt-policy-suffix";d&&d.hasAttribute(m)&&(f=d.getAttribute(m));const y="dompurify"+(f?"#"+f:"");try{return c.createPolicy(y,{createHTML(k){return k},createScriptURL(k){return k}})}catch{return console.warn("TrustedTypes policy "+y+" could not be created."),null}},Uf=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},uo=function(c,d,f,m){return Lr(c,d)&&nu(c[d])?Mt(m.base?dc(m.base):{},c[d],m.transform):f},Zp=function(c,d,f){const m=Lr(c,d)?c[d]:void 0;return m&&typeof m=="object"?Yd(m):f};function sg(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Bb();const c=ze=>sg(ze);if(c.version="3.5.1",c.removed=[],!l||!l.document||l.document.nodeType!==dn.document||!l.Element)return c.isSupported=!1,c;let d=l.document;const f=d,m=f.currentScript,y=l.HTMLTemplateElement,k=l.Node,C=l.Element,w=l.NodeFilter,S=l.DOMParser,N=l.MutationObserver,M=l.trustedTypes,j=C.prototype,U=zi(j,"remove"),W=zi(j,"removeChild"),$=zi(j,"removeAttributeNode"),Z=zi(j,"nextSibling"),A=zi(j,"childNodes"),F=zi(j,"parentNode"),B=zi(j,"shadowRoot"),K=zi(j,"attributes"),q=k&&k.prototype?zi(k.prototype,"nodeType"):null,ue=k&&k.prototype?zi(k.prototype,"nodeName"):null,J=k&&k.prototype?zi(k.prototype,"ownerDocument"):null,le=function(R){return q?q(R):R.nodeType},Ce=function(R){return ue?ue(R):R.nodeName},Se=bb(j,"namespaceURI"),oe=function(R){return Se?Se(R):R.namespaceURI},Fe=function(R){return le(R)===dn.element?K(R):null};if(typeof y=="function"){const ze=d.createElement("template");ze.content&&ze.content.ownerDocument&&(d=ze.content.ownerDocument)}let ne,we="",P,ee=!1,Q=0;const L=function(){if(Q>0)throw Os('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},D=function(R){L(),Q++;try{return ne.createHTML(R)}finally{Q--}},z=function(R){return ne&&fr?D(R):R},O=function(R){L(),Q++;try{return ne.createScriptURL(R)}finally{Q--}},X=function(){return ee||(P=Ub(M,m),ee=!0),P},be=d,Te=be.implementation,Ue=be.createNodeIterator,Ne=be.createDocumentFragment,Oe=be.getElementsByTagName,$e=f.importNode;let Ie=Uf();c.isSupported=typeof tg=="function"&&typeof F=="function"&&Te&&Te.createHTMLDocument!==void 0;const nt=_b,Ve=Cb,zt=jb,Gt=Nb,Bt=Eb,on=Pb,kt=Lb,lt=Rb;let at=Hf,Xe=null;const We=Mt({},[...Of,...Yp,...Vp,...Jp,...Df]);let Ge=null;const ce=Mt({},[...Mf,...Xp,...zf,...Ed]);let je=null,ge=null,pt=null;const Ke=Object.seal(co(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ut=!0,tt=!0,Ct=!1,yt=!0,$t=!1,Tn=!0,Zn=!1,Ar=!1,Rr=null,bi=null,St=!1,Ir=!1,it=!1,fr=!1,en=!0,Dt=!1;const Yt="user-content-";let er=!0,In=!1,yn=null,Jt=null,mr=!1,ln=null;const gr=Mt({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let wi=null;const Gn=Mt({},["audio","video","img","source","image","track"]);let wa=null;const Or=Mt({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Gr="http://www.w3.org/1998/Math/MathML",Dr="http://www.w3.org/2000/svg",vn="http://www.w3.org/1999/xhtml";let On=vn,Yr=!1,Fs=null;const Dn=Mt({},[Gr,Dr,vn],Kp),ka=Qn(Mt({},["mi","mo","mn","ms","mtext"]));let ai=null;const Mr=Qn(Mt({},["annotation-xml"]));let sr=null;const ki=Qn(co(null)),Fi=Mt({},["title","style","font","a","script"]);let jr=null;const Si=["application/xhtml+xml","text/html"],us="text/html";let mt=null,oi=null,zr=null;const Xt=d.createElement("form"),Qe=function(R){return R instanceof RegExp||R instanceof Function},Tr=function(){let R=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!R||typeof R!="object")&&(R={}),R=Yd(R),jr=Si.indexOf(R.PARSER_MEDIA_TYPE)===-1?us:R.PARSER_MEDIA_TYPE,mt=jr==="application/xhtml+xml"?Kp:ma,Xe=uo(R,"ALLOWED_TAGS",We,{transform:mt}),Ge=uo(R,"ALLOWED_ATTR",ce,{transform:mt}),Fs=uo(R,"ALLOWED_NAMESPACES",Dn,{transform:Kp}),wa=uo(R,"ADD_URI_SAFE_ATTR",Or,{transform:mt,base:Or}),wi=uo(R,"ADD_DATA_URI_TAGS",Gn,{transform:mt,base:Gn}),ln=uo(R,"FORBID_CONTENTS",gr,{transform:mt}),ge=uo(R,"FORBID_TAGS",co(null),{transform:mt}),pt=uo(R,"FORBID_ATTR",co(null),{transform:mt}),mr=Lr(R,"USE_PROFILES")?R.USE_PROFILES&&typeof R.USE_PROFILES=="object"?Yd(R.USE_PROFILES):R.USE_PROFILES:!1,ut=R.ALLOW_ARIA_ATTR!==!1,tt=R.ALLOW_DATA_ATTR!==!1,Ct=R.ALLOW_UNKNOWN_PROTOCOLS||!1,yt=R.ALLOW_SELF_CLOSE_IN_ATTR!==!1,$t=R.SAFE_FOR_TEMPLATES||!1,Tn=R.SAFE_FOR_XML!==!1,Zn=R.WHOLE_DOCUMENT||!1,Ir=R.RETURN_DOM||!1,it=R.RETURN_DOM_FRAGMENT||!1,fr=R.RETURN_TRUSTED_TYPE||!1,St=R.FORCE_BODY||!1,en=R.SANITIZE_DOM!==!1,Dt=R.SANITIZE_NAMED_PROPS||!1,er=R.KEEP_CONTENT!==!1,In=R.IN_PLACE||!1,at=wb(R.ALLOWED_URI_REGEXP)?R.ALLOWED_URI_REGEXP:Hf,On=typeof R.NAMESPACE=="string"?R.NAMESPACE:vn,ai=Zp(R,"MATHML_TEXT_INTEGRATION_POINTS",ka),sr=Zp(R,"HTML_INTEGRATION_POINTS",Mr);const ie=Zp(R,"CUSTOM_ELEMENT_HANDLING",ki);if(je=co(null),Lr(ie,"tagNameCheck")&&Qe(ie.tagNameCheck)&&(je.tagNameCheck=ie.tagNameCheck),Lr(ie,"attributeNameCheck")&&Qe(ie.attributeNameCheck)&&(je.attributeNameCheck=ie.attributeNameCheck),Lr(ie,"allowCustomizedBuiltInElements")&&typeof ie.allowCustomizedBuiltInElements=="boolean"&&(je.allowCustomizedBuiltInElements=ie.allowCustomizedBuiltInElements),jn(je),$t&&(tt=!1),it&&(Ir=!0),mr&&((Lr(R,"ALLOWED_TAGS")||Lr(R,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Xe=Mt({},Df),Ge=co(null),mr.html===!0&&(Mt(Xe,Of),Mt(Ge,Mf)),mr.svg===!0&&(Mt(Xe,Yp),Mt(Ge,Xp),Mt(Ge,Ed)),mr.svgFilters===!0&&(Mt(Xe,Vp),Mt(Ge,Xp),Mt(Ge,Ed)),mr.mathMl===!0&&(Mt(Xe,Jp),Mt(Ge,zf),Mt(Ge,Ed))),Ke.tagCheck=null,Ke.attributeCheck=null,Lr(R,"ADD_TAGS")&&(typeof R.ADD_TAGS=="function"?Ke.tagCheck=R.ADD_TAGS:nu(R.ADD_TAGS)&&(Xe===We&&(Xe=dc(Xe)),Mt(Xe,R.ADD_TAGS,mt))),Lr(R,"ADD_ATTR")&&(typeof R.ADD_ATTR=="function"?Ke.attributeCheck=R.ADD_ATTR:nu(R.ADD_ATTR)&&(Ge===ce&&(Ge=dc(Ge)),Mt(Ge,R.ADD_ATTR,mt))),Lr(R,"ADD_FORBID_CONTENTS")&&nu(R.ADD_FORBID_CONTENTS)&&(ln===gr&&(ln=dc(ln)),Mt(ln,R.ADD_FORBID_CONTENTS,mt)),er&&(Xe["#text"]=!0),Zn&&Mt(Xe,["html","head","body"]),Xe.table&&(Xe.tbody=!0,delete ge.tbody),R.TRUSTED_TYPES_POLICY){if(typeof R.TRUSTED_TYPES_POLICY.createHTML!="function")throw Os('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof R.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Os('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const de=ne;ne=R.TRUSTED_TYPES_POLICY;try{we=D("")}catch(ke){throw ne=de,ke}}else R.TRUSTED_TYPES_POLICY===null?(ne=void 0,we=""):(ne===void 0&&(ne=X()),ne&&typeof we=="string"&&(we=D("")));oi=Qn(R)},Wi=Mt({},[...Yp,...Vp,...kb]),Mn=Mt({},[...Jp,...Sb]),E=function(R,ie,de){return ie===vn?R==="svg":ie===Gr?R==="svg"&&(de==="annotation-xml"||ai[de]):!!Wi[R]},G=function(R,ie,de){return ie===vn?R==="math":ie===Dr?R==="math"&&sr[de]:!!Mn[R]},xe=function(R,ie,de){return ie===Dr&&!sr[de]||ie===Gr&&!ai[de]?!1:!Mn[R]&&(Fi[R]||!Wi[R])},Pe=function(R){const ie=oe(R),de=ma(Ce(R)),ke=F(R);let Ye=On,rt="template";return ke&&le(ke)===dn.element&&(Ye=oe(ke),rt=ma(Ce(ke))),Fs[ie]?ie===Dr?E(de,Ye,rt):ie===Gr?G(de,Ye,rt):ie===vn?xe(de,Ye,rt):jr==="application/xhtml+xml":!1},he=function(R){rc(c.removed,{element:R}),ps(R);try{F(R).removeChild(R)}catch{if(U(R),!F(R))throw Os("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},qe=function(R,ie,de){try{$(R,ie)}catch{try{R.removeAttribute(de)}catch{}}},jt=function(R){cs(R);const ie=A(R);ie&&qr(Pf(ie),de=>{try{W(R,de)}catch{}}),le(R)===dn.element&&hn(R,!1)},Ut=function(R,ie,de){if(!de)try{de=ie.getAttributeNode(R)}catch{de=null}if(rc(c.removed,{attribute:de||null,from:ie}),de)qe(ie,de,R);else try{ie.removeAttribute(R)}catch{}if(R==="is")if(Ir||it)try{he(ie)}catch{}else try{ie.setAttribute(R,"")}catch{}},hn=function(R,ie){const de=K(R);if(de)for(let ke=de.length-1;ke>=0;--ke){const Ye=de[ke],rt=Ye&&Ye.name;typeof rt=="string"&&!(ie&&Ge[mt(rt)])&&qe(R,Ye,rt)}},Fr=function(R,ie){let de=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const ke=[R];for(;ke.length>0;){const Ye=ke.pop();if(ie(Ye)===!1)continue;if(de&&le(Ye)===dn.element){const ft=B(Ye);qi(ft)&&ke.push(ft)}const rt=A(Ye);if(rt)for(let ft=rt.length-1;ft>=0;--ft)ke.push(rt[ft])}},cs=function(R){Fr(R,ie=>{le(ie)===dn.element&&hn(ie,!0)})},gt=function(R){const ie=[];return Fr(R,de=>{ie.push(de)},!0),ie},go=function(R){let ie=null;return N&&qr(R,de=>{le(de)===dn.element&&mt(Ce(de))==="selectedcontent"&&(ie=ie||new N(()=>{}),ie.observe(de,{childList:!0}))}),ie},yo=function(R){qr(R.takeRecords(),ie=>{qr(ie.addedNodes,cs),qr(ie.removedNodes,cs)}),R.disconnect()},ds=function(R,ie){const de=qp();qr(gt(R),ke=>{le(ke)===dn.element&&$p(de,ke)}),qr(ie,ke=>{le(ke)===dn.element&&!ic(de,ke)&&hn(ke,!0)})},tr=function(R,ie){let de=!1;return qr(c.removed,ke=>{ke.element&&(de=de||ke.element===R,cs(ke.element))}),ds(R,ie),de},Sa=function(R,ie){jt(R),tr(R,ie)},Ws=8,Pt=function(R,ie){const de=yn;let ke=null;const Ye=()=>(ke||(ke=qp(),qr(ie,rt=>{$p(ke,rt)})),ke);for(let rt=0;;rt++){const ft=gt(R),Ft=[R];let Wr=!1;if(qr(ft,or=>{le(or)===dn.documentFragment?rc(Ft,or):!Wr&&!ic(de,or)&&(Wr=ic(Ye(),or))}),!Wr)return;if(rt>=Ws)throw Os("the tree kept changing during in-place sanitization; refusing to return it");qr(Ft,(or,lr)=>{_a(or,lr>0,R,Ye())})}},_a=function(R,ie,de,ke){const Ye=Hi(R);let rt;for(;rt=Ye.nextNode();)!ic(ke,rt)||ic(yn,rt)||(ie&&Jr(Ie.uponSanitizeShadowNode,rt,null),xn(rt,de))},vo=function(R){if(!yn)return;$p(yn,R);const ie=Lf(Jt,R);if(ie!==void 0){if(ie>=Ws)throw Os("the tree kept changing during in-place sanitization; refusing to return it");Af(Jt,R,ie+1)}},ps=function(R){yn&&(db(yn,R),Lf(Jt,R)===void 0&&Af(Jt,R,0))},Ca=function(R,ie){return Tn?R==="patchsrc"?!0:R==="for"&&ie!=="label"&&ie!=="output":!1},xo=function(R){Tn&&Fr(R,ie=>{const de=le(ie);if(de===dn.processingInstruction||de===dn.comment&&Kn(Ib,ie.data)){try{U(ie)}catch{}return!1}if(de===dn.element){const ke=ie,Ye=mt(Ce(ie));try{ke.hasAttribute&&ke.hasAttribute("patchsrc")&&ke.removeAttribute("patchsrc"),ke.hasAttribute&&ke.hasAttribute("for")&&Ca("for",Ye)&&ke.removeAttribute("for")}catch{}}return!0})},ja=function(R){let ie=null,de=null;if(St)R="<remove></remove>"+R;else{const rt=hb(R,zb);de=rt&&rt[0]}jr==="application/xhtml+xml"&&On===vn&&(R='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+R+"</body></html>");const ke=ne?D(R):R;if(On===vn)try{ie=new S().parseFromString(ke,jr)}catch{}if(!ie||!ie.documentElement){ie=Te.createDocument(On,"template",null);try{ie.documentElement.innerHTML=Yr?we:ke}catch{}}const Ye=ie.body||ie.documentElement;return R&&de&&Ye.insertBefore(d.createTextNode(de),Ye.childNodes[0]||null),On===vn?Oe.call(ie,Zn?"html":"body")[0]:Zn?ie.documentElement:Ye},Hi=function(R){let ie=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const de=J?J(R):R.ownerDocument;return Ue.call(de||R,R,(ie?0:w.SHOW_ELEMENT)|w.SHOW_COMMENT|w.SHOW_TEXT|w.SHOW_PROCESSING_INSTRUCTION|w.SHOW_CDATA_SECTION,null)},Bi=function(R){return R=sc(R,nt," "),R=sc(R,Ve," "),R=sc(R,zt," "),R},Vr=function(R){var ie;Ui(R);const de=(ie=R.querySelectorAll)===null||ie===void 0?void 0:ie.call(R,"template");de&&qr(de,ke=>{qi(ke.content)&&Vr(ke.content)})},li="table,tbody,thead,tfoot,tr,colgroup",Yn=Mt({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Hs=function(R){var ie;if(jr==="application/xhtml+xml")return;const de=(ie=R.querySelectorAll)===null||ie===void 0?void 0:ie.call(R,li);!de||de.length===0||qr(de,ke=>{qr(Pf(A(ke)),Ye=>{const rt=le(Ye);if(!(rt===dn.text?Kn(Tb,Ye.data):rt===dn.element&&!Yn[ma(Ce(Ye))]))return;let ft=ke;for(;ft&&ma(Ce(ft))!=="table";)ft=ft===R?null:F(ft);const Ft=ft&&ft!==R?F(ft):null;if(Ft)try{Ft.insertBefore(Ye,ft)}catch{}})})},Ui=function(R){Hs(R),R.normalize();const ie=Hi(R,!0);let de=null,ke=ie.nextNode();for(;ke;){let Ye=ke.data;if(Kn(Wf,Ye)&&(Ye=sc(Ye,Wf,""),ke.data=Ye),Kn(Ff,Ye)&&(Ye=Bi(Ye),ke.data=Ye),Ye&&le(ke)===dn.text){if(de){const rt=de.data,ft=rt[rt.length-1]+Ye[0];Kn(Ff,ft)&&(de.data=Bi(rt+Ye[0]))}de=ke}ke=ie.nextNode()}},ar=function(R){const ie=ue?ue(R):null;return typeof ie!="string"||mt(ie)!=="form"?!1:typeof R.nodeName!="string"||typeof R.textContent!="string"||typeof R.removeChild!="function"||R.attributes!==K(R)||typeof R.removeAttribute!="function"||typeof R.removeAttributeNode!="function"||typeof R.getAttributeNode!="function"||typeof R.setAttribute!="function"||typeof R.namespaceURI!="string"||typeof R.insertBefore!="function"||typeof R.hasChildNodes!="function"||R.nodeType!==q(R)||R.childNodes!==A(R)},hs=function(R){if(!q||typeof R!="object"||R===null)return null;try{const ie=q(R);return typeof ie=="number"?ie:null}catch{return null}},qi=function(R){return hs(R)===dn.documentFragment},ui=function(R){return hs(R)!==null};function Jr(ze,R,ie){ze.length!==0&&qr(ze,de=>{de.call(c,R,ie,oi)})}const fl=function(R,ie){const de=!!Hb[ie],ke=!!Fb[ie];return!de&&!ke&&!Wb[ie]||oe(R)!==vn?!1:de?R.hasChildNodes():ui(R.firstElementChild)?!0:ke&&typeof R.textContent=="string"&&Kn(Qp,R.textContent)},fs=function(R,ie,de,ke){return!!(Tn&&de===dn.element&&!(ie==="body"&&F(R)===ke)&&R.hasChildNodes()&&!ui(R.firstElementChild)&&Kn(Qp,R.textContent)&&Kn(Qp,R.innerHTML)||Tn&&de===dn.element&&fl(R,ie)||de===dn.processingInstruction||Tn&&de===dn.comment&&Kn(Ob,R.data))},ms=function(R,ie){if(R instanceof RegExp)return Kn(R,ie);if(R instanceof Function){for(var de=arguments.length,ke=new Array(de>2?de-2:0),Ye=2;Ye<de;Ye++)ke[Ye-2]=arguments[Ye];return!!R(ie,...ke)}return!1},ru=function(R,ie,de){if(!ge[ie]&&wo(ie)&&ms(je.tagNameCheck,ie))return!1;if(er&&!ln[ie]&&!ln[ma(ie)]){const ke=F(R),Ye=A(R);if(Ye&&ke&&R!==de){const rt=Ye.length;for(let ft=rt-1;ft>=0;--ft)ke.insertBefore(Ye[ft],Z(R))}}return he(R),!0},$i=function(R,ie,de,ke){return R.length===0?ie:ie===de||ie===ke?dc(ie):ie},Xr=function(R,ie){return R===ie||F(R)!==null?!1:(In&&cs(R),ps(R),!0)},ci=function(R,ie){if(vo(R),Jr(Ie.beforeSanitizeElements,R,null),Xr(R,ie))return!0;if(ar(R))return he(R),!0;const de=mt(Ce(R)),ke=le(R);if(Xe=$i(Ie.uponSanitizeElement,Xe,We,Rr),Jr(Ie.uponSanitizeElement,R,{tagName:de,allowedTags:Xe}),Xr(R,ie))return!0;if(fs(R,de,ke,ie))return he(R),!0;if((ge[de]||!(Ke.tagCheck instanceof Function&&Ke.tagCheck(de))&&!Xe[de])&&ru(R,de,ie))return!0;if(ke===dn.element&&!Pe(R)||(de==="noscript"||de==="noembed"||de==="noframes")&&Kn(Db,R.innerHTML))return he(R),!0;if($t&&ke===dn.text){const Ye=R.textContent,rt=Bi(Ye);Ye!==rt&&(rc(c.removed,{element:R.cloneNode()}),R.textContent=rt)}return Jr(Ie.afterSanitizeElements,R,null),Xr(R,ie)},_i=function(R,ie,de){if(pt[ie]||Ca(ie,R)||en&&(ie==="id"||ie==="name")&&(de in d||de in Xt))return!1;const ke=Ge[ie]||Ke.attributeCheck instanceof Function&&Ke.attributeCheck(ie,R);if(tt&&Kn(Gt,ie)||ut&&Kn(Bt,ie))return!0;if(!ke)return wo(R)&&ms(je.tagNameCheck,R)&&ms(je.attributeNameCheck,ie,R)||ie==="is"&&je.allowCustomizedBuiltInElements&&ms(je.tagNameCheck,de);if(wa[ie])return!0;const Ye=sc(de,kt,"");return Kn(at,Ye)||(ie==="src"||ie==="xlink:href"||ie==="href")&&R!=="script"&&Gp(de,"data:")===0&&wi[R]||Ct&&!Kn(on,Ye)?!0:!de},bo=Mt({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),wo=function(R){return!bo[ma(R)]&&Kn(lt,R)},Ta=function(R,ie,de,ke){if(ne&&typeof M=="object"&&typeof M.getAttributeType=="function"&&!de)switch(M.getAttributeType(R,ie)){case"TrustedHTML":return D(ke);case"TrustedScriptURL":return O(ke)}return ke},Ki=function(R,ie,de,ke){try{return de?R.setAttributeNS(de,ie,ke):R.setAttribute(ie,ke),ar(R)?(he(R),!1):!0}catch{return Ut(ie,R),!1}},Na=function(R,ie){return Tn&&Kn(Mb,ie)?!0:ma(R)==="attributename"&&Gp(ie,"href")!==-1},ko=function(R,ie){if(Jr(Ie.beforeSanitizeAttributes,R,null),Xr(R,ie))return;const de=Fe(R);if(!de||ar(R))return;Ge=$i(Ie.uponSanitizeAttribute,Ge,ce,bi);const ke={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Ge,forceKeepAttr:void 0};let Ye=de.length;const rt=mt(Ce(R));for(;Ye--;){const ft=de[Ye];if(!ft)continue;const Ft=ft.name,Wr=ft.namespaceURI,or=ft.value,lr=mt(Ft),di=or;let Nn=Ft==="value"?di:fb(di),Vn=!1;if(ke.attrName=lr,ke.attrValue=Nn,ke.keepAttr=!0,ke.forceKeepAttr=void 0,Jr(Ie.uponSanitizeAttribute,R,ke),Nn=ke.attrValue,Dt&&(lr==="id"||lr==="name")&&Gp(Nn,Yt)!==0&&(Ut(Ft,R,ft),Nn=Yt+Nn,Vn=!0),Na(Ft,Nn)){Ut(Ft,R,ft);continue}if(!ke.forceKeepAttr){if(!ke.keepAttr){Ut(Ft,R,ft);continue}if(!yt&&Kn(Bf,Nn)){Ut(Ft,R,ft);continue}if($t&&(Nn=Bi(Nn)),!_i(rt,lr,Nn)){Ut(Ft,R,ft);continue}Nn=Ta(rt,lr,Wr,Nn),Nn!==di&&Ki(R,Ft,Wr,Nn)&&Vn&&Ef(c.removed)}}Jr(Ie.afterSanitizeAttributes,R,null),Xr(R,ie)},xn=function(R,ie){ci(R,ie),ko(R,ie),qi(R.content)&&Bs(R.content)},Bs=function(R){let ie=null;const de=Hi(R);for(Jr(Ie.beforeSanitizeShadowDOM,R,null);ie=de.nextNode();)if(Jr(Ie.uponSanitizeShadowNode,ie,null),xn(ie,R),le(ie)===dn.element){const ke=B(ie);qi(ke)&&(gs(ke),Bs(ke))}$t&&Ui(R),Jr(Ie.afterSanitizeShadowDOM,R,null)},gs=function(R){const ie=[{node:R,shadow:null}];for(;ie.length>0;){const de=ie.pop();if(de.shadow){Bs(de.shadow);continue}const ke=de.node,Ye=le(ke)===dn.element,rt=A(ke);if(rt)for(let ft=rt.length-1;ft>=0;--ft)ie.push({node:rt[ft],shadow:null});if(Ye){const ft=ue?ue(ke):null;if(typeof ft=="string"&&mt(ft)==="template"){const Ft=ke.content;qi(Ft)&&ie.push({node:Ft,shadow:null})}}if(Ye){const ft=B(ke);qi(ft)&&ie.push({node:null,shadow:ft},{node:ft,shadow:null})}}},Ea=function(R){let ie=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},de=null,ke=null,Ye=null,rt=null;if(Yr=!R,Yr&&(R="<!-->"),typeof R!="string"&&!ui(R)&&(R=xb(R),typeof R!="string"))throw Os("dirty is not a string, aborting");if(!c.isSupported)return R;Ar?(Xe=Rr,Ge=bi):Tr(ie),zr=oi,c.removed=[];const ft=In&&typeof R!="string"&&ui(R);let Ft=[];const Wr=yn,or=Jt;if(ft){xo(R),Ft=gt(R);const Vn=Ce(R);if(typeof Vn=="string"){const Us=mt(Vn);if(!Xe[Us]||ge[Us])throw Sa(R,Ft),Os("root node is forbidden and cannot be sanitized in-place")}if(ar(R))throw Sa(R,Ft),Os("root node is clobbered and cannot be sanitized in-place");yn=qp(),Jt=pb()}else if(ui(R)){de=ja("<!---->");const Vn=de.ownerDocument;ke=Vn.importNode(R,!0);const Us=ke.nodeType===dn.element&&oe(ke)===vn;Us&&Vn.body&&ke.nodeName==="BODY"?(Vn.documentElement.replaceChild(ke,Vn.body),de=ke):Us&&ke.nodeName==="HTML"?(Vn.replaceChild(ke,Vn.documentElement),de=ke):de.appendChild(ke),gs(de)}else{if(!Ir&&!$t&&!Zn&&R.indexOf("<")===-1)return z(R);if(de=ja(R),!de)return Ir?null:fr?we:""}de&&St&&he(de.firstChild);const lr=ft?R:de;let di=null;try{ft&&(di=go(Ft),gs(R));const Vn=Hi(lr);for(;Ye=Vn.nextNode();)xn(Ye,lr);ft&&Pt(R,Ft)}catch(Vn){throw ft&&Sa(R,Ft),Vn}finally{di&&yo(di),yn=Wr,Jt=or}if(ft){if(tr(R,Ft))throw Os("a node selected for removal could not be safely returned; refusing to sanitize in place");return $t&&Vr(R),R}if(Ir){if($t&&Vr(de),it)for(rt=Ne.call(de.ownerDocument);de.firstChild;)rt.appendChild(de.firstChild);else rt=de;return(Ge.shadowroot||Ge.shadowrootmode)&&(rt=$e.call(f,rt,!0)),rt}$t&&Ui(de);let Nn=Zn?de.outerHTML:de.innerHTML;return Zn&&Xe["!doctype"]&&de.ownerDocument&&de.ownerDocument.doctype&&de.ownerDocument.doctype.name&&Kn(Ab,de.ownerDocument.doctype.name)&&(Nn="<!DOCTYPE "+de.ownerDocument.doctype.name+`>
`+Nn),z(Nn)};return c.sanitize=function(ze){let R=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const ie=zr,de=Xe,ke=Ge,Ye=c.removed;zr=null;try{return Ea(ze,R)}finally{zr=ie,ie&&(Ar||Tr(ie),Xe=de,Ge=ke,c.removed=Ye)}},c.setConfig=function(){let ze=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Tr(ze),Ar=!0,Rr=Xe,bi=Ge},c.clearConfig=function(){oi=null,Ar=!1,Rr=null,bi=null,ne=P,we=""},c.isValidAttribute=function(ze,R,ie){oi||Tr({});const de=mt(ze),ke=mt(R);return typeof ie=="string"&&(Na(R,ie)||!yt&&Kn(Bf,ie))?!1:_i(de,ke,ie)},c.addHook=function(ze,R){typeof R=="function"&&Lr(Ie,ze)&&rc(Ie[ze],R)},c.removeHook=function(ze,R){if(Lr(Ie,ze)){if(R!==void 0){const ie=ub(Ie[ze],R);return ie===-1?void 0:cb(Ie[ze],ie,1)[0]}return Ef(Ie[ze])}},c.removeHooks=function(ze){Lr(Ie,ze)&&(Ie[ze]=[])},c.removeAllHooks=function(){Ie=Uf()},c}var qb=sg();function $b(l,c=null){const d=String(l||""),f=d.split(`
`),m=f.findIndex(w=>/^##\s+(?:Practice|Solve)(?:\s*[:—-].*)?\s*$/i.test(w)),y=m===-1?-1:f.findIndex((w,S)=>S>m&&/^##\s+(?:Reflect(?:ion)?|Learn|Stop and think|Optional reading)(?:\b|\s*[:—-])/i.test(w)),k=m>=0?f.slice(m,y<0?f.length:y).join(`
`):`# Solve

${(c==null?void 0:c.challenge)||"Try the lesson task before looking at the guide."}`,C=m>=0?[...f.slice(0,m),...y<0?[]:f.slice(y)].join(`
`).trim():d;return{solve:k,learn:C}}function ag(l){const c=String(l||"").split(`
`),d=[];let f=null;c.forEach((k,C)=>{const w=k.trim(),S=/^(`{3,}|~{3,})/.exec(w);if(S){const U=S[1];f?f.char===U[0]&&U.length>=f.length&&(f=null):f={char:U[0],length:U.length};return}if(f)return;const N=/^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(k);if(!N)return;const M=N[2],j=/\bStep\s+\d+(?=\s*(?:[:.·–—-]|$))/i.test(M);d.push({index:C,level:N[1].length,numbered:j})});const m=d.filter(k=>k.numbered),y=(m.length?m:d.filter(k=>k.level===2)).map(k=>k.index);return y.length?{intro:c.slice(0,y[0]).join(`
`).trim(),steps:y.map((k,C)=>c.slice(k,y[C+1]??c.length).join(`
`).trim())}:{intro:c.join(`
`),steps:[]}}const Kb=Object.assign({"../content/capstone-discovery.md":Yv,"../content/capstone-feedback.md":Vv,"../content/capstone-interviews.md":Jv,"../content/capstone-prototype.md":Xv,"../content/csharp-conditionals.md":Qv,"../content/csharp-variables.md":Zv,"../content/python-decisions.md":ex,"../content/python-formatting.md":tx,"../content/python-lists.md":nx,"../content/python-loops.md":rx,"../content/python-strings.md":ix,"../content/python-variables.md":sx,"../content/react-components.md":ax,"../content/react-state.md":ox,"../content/tsi-equations.md":lx,"../content/tsi-percents.md":ux,"../content/tsi-ratios.md":cx,"../content/tsi-slope.md":dx,"../content/uil-arrays.md":px,"../content/uil-loops.md":hx,"../content/uil-methods.md":fx,"../content/uil-strings.md":mx,"../content/unity-colliders.md":gx,"../content/unity-player-controller.md":yx,"../content/unity-score.md":vx,"../content/web-events.md":xx,"../content/web-layout.md":bx}),Gb="# Add a Markdown lesson\n\nSave a new `.md` file inside `src/content/`.\n",Yb=l=>Kb[`../content/${l}.md`]||Gb,cl=l=>qb.sanitize(Vt.parse(l,{breaks:!1,gfm:!0}));function Vb(l,c=""){if(!(l!=null&&l.isPublished))return"";let d="";const f=Array.isArray(l.cases)?l.cases:[];f.length&&!/##\s+(?:Published )?Examples\b/i.test(c)&&(d+=`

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
`})),d}function qf(l,c){if(!c)return l;const d="https://github.com/mswhitby/computer-science-1/blob/main/units/",f=c.startsWith("/playground/data/")?new URL(c,"https://www.mswhitby.com"):new URL(c,d);return String(l).replace(/\]\(([^)]+)\)/g,(m,y)=>{if(/^(?:https?:|mailto:|#|data:)/i.test(y))return m;const[k,...C]=y.split(" ");try{const w=new URL(k,f);return w.origin!==f.origin?m:"]("+w.href+(C.length?" "+C.join(" "):"")+")"}catch{return m}})}const Fh={markdown:l=>`designlab:md:${l}`,code:l=>`designlab:code:${l}`};function yc(l){try{return localStorage.getItem(l)}catch{return null}}function ya(l,c){try{localStorage.setItem(l,c)}catch{}}function Jb(l){try{localStorage.removeItem(l)}catch{}}function $f({lessonId:l,task:c,isTsi:d=!1,tsiAnswer:f=null}){var K;const m=(c==null?void 0:c.markdownSource)||Yb(l),y=Fh.markdown(l),[k,C]=fe.useState(m),[w,S]=fe.useState(d?"learn":"solve"),[N,M]=fe.useState(0),[j,U]=fe.useState(!1);fe.useEffect(()=>{C(yc(y)??m),S(d?"learn":"solve"),M(0),U(!1)},[y,m,d]);const W=fe.useMemo(()=>{const q=$b(k,c),ue=q.solve+Vb(c,q.solve);return{solve:qf(ue,(c==null?void 0:c.markdownUrl)||(c==null?void 0:c.markdown)),learn:qf(q.learn,(c==null?void 0:c.markdownUrl)||(c==null?void 0:c.markdown))}},[k,c]),$=fe.useMemo(()=>ag(W.learn),[W.learn]),Z=!d&&w==="learn"&&$.steps.length>0,A=Math.min(N,Math.max(0,$.steps.length-1)),F=d?W.learn:w==="solve"?W.solve:Z?$.intro+`

`+$.steps[A]:W.learn,B=fe.useMemo(()=>cl(F),[F]);return u.jsxs("section",{className:"instructions-pane",children:[u.jsxs("div",{className:"pane-header",children:[d?u.jsx("strong",{className:"tsi-learn-title",children:"Learn"}):u.jsxs("div",{className:"tabs compact",role:"tablist","aria-label":"Lesson views",children:[u.jsx("button",{role:"tab","aria-selected":w==="solve",className:w==="solve"?"active":"",onClick:()=>S("solve"),children:"Solve"}),u.jsx("button",{role:"tab","aria-selected":w==="learn",className:w==="learn"?"active":"",onClick:()=>S("learn"),children:"Learn"})]}),u.jsx("button",{type:"button",className:ga("icon-button",j&&"active"),title:"Edit lesson text","aria-label":"Edit lesson text",onClick:()=>U(!j),children:u.jsx(gv,{size:16})})]}),j?u.jsxs("div",{className:"markdown-source",children:[u.jsx("p",{className:"hint",children:"Try editing these instructions. Changes here are just for your preview."}),u.jsx("textarea",{"aria-label":"Markdown source",value:k,onChange:q=>{C(q.target.value),M(0),ya(y,q.target.value)}}),u.jsx("button",{type:"button",className:"btn",onClick:()=>{Jb(y),C(m),M(0)},children:"Reset lesson text"})]}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"markdown-preview",role:"tabpanel",children:[u.jsx("div",{dangerouslySetInnerHTML:{__html:B}}),u.jsx(Um,{task:c,showLinks:w==="learn"}),d&&f&&u.jsxs("section",{className:"tsi-worked-solution",role:"status",children:[u.jsx("h3",{children:f.correct?"Why that works":"Review the solution"}),u.jsx("p",{children:(K=Nh[l])==null?void 0:K.explanation})]})]}),Z&&u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[A>0&&u.jsxs("button",{type:"button",className:"step-link previous",onClick:()=>M(q=>Math.max(0,q-1)),children:[u.jsx(_c,{size:16,"aria-hidden":"true"})," Previous"]}),u.jsxs("span",{children:["Step ",A+1," of ",$.steps.length]}),A<$.steps.length-1&&u.jsxs("button",{type:"button",className:"step-link next",onClick:()=>M(q=>Math.min($.steps.length-1,q+1)),children:["Next ",u.jsx($r,{size:16,"aria-hidden":"true"})]})]})]})]})}var zd={exports:{}},Xb=zd.exports,Kf;function ls(){return Kf||(Kf=1,(function(l,c){(function(d,f){l.exports=f()})(Xb,(function(){var d=navigator.userAgent,f=navigator.platform,m=/gecko\/\d/i.test(d),y=/MSIE \d/.test(d),k=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(d),C=/Edge\/(\d+)/.exec(d),w=y||k||C,S=w&&(y?document.documentMode||6:+(C||k)[1]),N=!C&&/WebKit\//.test(d),M=N&&/Qt\/\d+\.\d+/.test(d),j=!C&&/Chrome\/(\d+)/.exec(d),U=j&&+j[1],W=/Opera\//.test(d),$=/Apple Computer/.test(navigator.vendor),Z=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(d),A=/PhantomJS/.test(d),F=$&&(/Mobile\/\w+/.test(d)||navigator.maxTouchPoints>2),B=/Android/.test(d),K=F||B||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(d),q=F||/Mac/.test(f),ue=/\bCrOS\b/.test(d),J=/win/i.test(f),le=W&&d.match(/Version\/(\d*\.\d*)/);le&&(le=Number(le[1])),le&&le>=15&&(W=!1,N=!0);var Ce=q&&(M||W&&(le==null||le<12.11)),Se=m||w&&S>=9;function oe(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var Fe=function(e,n){var s=e.className,i=oe(n).exec(s);if(i){var a=s.slice(i.index+i[0].length);e.className=s.slice(0,i.index)+(a?i[1]+a:"")}};function ne(e){for(var n=e.childNodes.length;n>0;--n)e.removeChild(e.firstChild);return e}function we(e,n){return ne(e).appendChild(n)}function P(e,n,s,i){var a=document.createElement(e);if(s&&(a.className=s),i&&(a.style.cssText=i),typeof n=="string")a.appendChild(document.createTextNode(n));else if(n)for(var h=0;h<n.length;++h)a.appendChild(n[h]);return a}function ee(e,n,s,i){var a=P(e,n,s,i);return a.setAttribute("role","presentation"),a}var Q;document.createRange?Q=function(e,n,s,i){var a=document.createRange();return a.setEnd(i||e,s),a.setStart(e,n),a}:Q=function(e,n,s){var i=document.body.createTextRange();try{i.moveToElementText(e.parentNode)}catch{return i}return i.collapse(!0),i.moveEnd("character",s),i.moveStart("character",n),i};function L(e,n){if(n.nodeType==3&&(n=n.parentNode),e.contains)return e.contains(n);do if(n.nodeType==11&&(n=n.host),n==e)return!0;while(n=n.parentNode)}function D(e){var n=e.ownerDocument||e,s;try{s=e.activeElement}catch{s=n.body||null}for(;s&&s.shadowRoot&&s.shadowRoot.activeElement;)s=s.shadowRoot.activeElement;return s}function z(e,n){var s=e.className;oe(n).test(s)||(e.className+=(s?" ":"")+n)}function O(e,n){for(var s=e.split(" "),i=0;i<s.length;i++)s[i]&&!oe(s[i]).test(n)&&(n+=" "+s[i]);return n}var X=function(e){e.select()};F?X=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:w&&(X=function(e){try{e.select()}catch{}});function be(e){return e.display.wrapper.ownerDocument}function Te(e){return Ue(e.display.wrapper)}function Ue(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function Ne(e){return be(e).defaultView}function Oe(e){var n=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,n)}}function $e(e,n,s){n||(n={});for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(s!==!1||!Object.prototype.hasOwnProperty.call(n,i))&&(n[i]=e[i]);return n}function Ie(e,n,s,i,a){n==null&&(n=e.search(/[^\s\u00a0]/),n==-1&&(n=e.length));for(var h=i||0,v=a||0;;){var b=e.indexOf("	",h);if(b<0||b>=n)return v+(n-h);v+=b-h,v+=s-v%s,h=b+1}}var nt=function(){this.id=null,this.f=null,this.time=0,this.handler=Oe(this.onTimeout,this)};nt.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},nt.prototype.set=function(e,n){this.f=n;var s=+new Date+e;(!this.id||s<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=s)};function Ve(e,n){for(var s=0;s<e.length;++s)if(e[s]==n)return s;return-1}var zt=50,Gt={toString:function(){return"CodeMirror.Pass"}},Bt={scroll:!1},on={origin:"*mouse"},kt={origin:"+move"};function lt(e,n,s){for(var i=0,a=0;;){var h=e.indexOf("	",i);h==-1&&(h=e.length);var v=h-i;if(h==e.length||a+v>=n)return i+Math.min(v,n-a);if(a+=h-i,a+=s-a%s,i=h+1,a>=n)return i}}var at=[""];function Xe(e){for(;at.length<=e;)at.push(We(at)+" ");return at[e]}function We(e){return e[e.length-1]}function Ge(e,n){for(var s=[],i=0;i<e.length;i++)s[i]=n(e[i],i);return s}function ce(e,n,s){for(var i=0,a=s(n);i<e.length&&s(e[i])<=a;)i++;e.splice(i,0,n)}function je(){}function ge(e,n){var s;return Object.create?s=Object.create(e):(je.prototype=e,s=new je),n&&$e(n,s),s}var pt=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function Ke(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||pt.test(e))}function ut(e,n){return n?n.source.indexOf("\\w")>-1&&Ke(e)?!0:n.test(e):Ke(e)}function tt(e){for(var n in e)if(e.hasOwnProperty(n)&&e[n])return!1;return!0}var Ct=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function yt(e){return e.charCodeAt(0)>=768&&Ct.test(e)}function $t(e,n,s){for(;(s<0?n>0:n<e.length)&&yt(e.charAt(n));)n+=s;return n}function Tn(e,n,s){for(var i=n>s?-1:1;;){if(n==s)return n;var a=(n+s)/2,h=i<0?Math.ceil(a):Math.floor(a);if(h==n)return e(h)?n:s;e(h)?s=h:n=h+i}}function Zn(e,n,s,i){if(!e)return i(n,s,"ltr",0);for(var a=!1,h=0;h<e.length;++h){var v=e[h];(v.from<s&&v.to>n||n==s&&v.to==n)&&(i(Math.max(v.from,n),Math.min(v.to,s),v.level==1?"rtl":"ltr",h),a=!0)}a||i(n,s,"ltr")}var Ar=null;function Rr(e,n,s){var i;Ar=null;for(var a=0;a<e.length;++a){var h=e[a];if(h.from<n&&h.to>n)return a;h.to==n&&(h.from!=h.to&&s=="before"?i=a:Ar=a),h.from==n&&(h.from!=h.to&&s!="before"?i=a:Ar=a)}return i??Ar}var bi=(function(){var e="bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN",n="nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111";function s(T){return T<=247?e.charAt(T):1424<=T&&T<=1524?"R":1536<=T&&T<=1785?n.charAt(T-1536):1774<=T&&T<=2220?"r":8192<=T&&T<=8203?"w":T==8204?"b":"L"}var i=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,a=/[stwN]/,h=/[LRr]/,v=/[Lb1n]/,b=/[1n]/;function _(T,H,Y){this.level=T,this.from=H,this.to=Y}return function(T,H){var Y=H=="ltr"?"L":"R";if(T.length==0||H=="ltr"&&!i.test(T))return!1;for(var ae=T.length,re=[],ve=0;ve<ae;++ve)re.push(s(T.charCodeAt(ve)));for(var _e=0,Ae=Y;_e<ae;++_e){var Ee=re[_e];Ee=="m"?re[_e]=Ae:Ae=Ee}for(var He=0,Me=Y;He<ae;++He){var Je=re[He];Je=="1"&&Me=="r"?re[He]="n":h.test(Je)&&(Me=Je,Je=="r"&&(re[He]="R"))}for(var ct=1,Ze=re[0];ct<ae-1;++ct){var _t=re[ct];_t=="+"&&Ze=="1"&&re[ct+1]=="1"?re[ct]="1":_t==","&&Ze==re[ct+1]&&(Ze=="1"||Ze=="n")&&(re[ct]=Ze),Ze=_t}for(var Tt=0;Tt<ae;++Tt){var Un=re[Tt];if(Un==",")re[Tt]="N";else if(Un=="%"){var rn=void 0;for(rn=Tt+1;rn<ae&&re[rn]=="%";++rn);for(var wr=Tt&&re[Tt-1]=="!"||rn<ae&&re[rn]=="1"?"1":"N",pr=Tt;pr<rn;++pr)re[pr]=wr;Tt=rn-1}}for(var wn=0,kr=Y;wn<ae;++wn){var Cn=re[wn];kr=="L"&&Cn=="1"?re[wn]="L":h.test(Cn)&&(kr=Cn)}for(var kn=0;kn<ae;++kn)if(a.test(re[kn])){var It=void 0;for(It=kn+1;It<ae&&a.test(re[It]);++It);for(var ht=(kn?re[kn-1]:Y)=="L",Ot=(It<ae?re[It]:Y)=="L",sn=ht==Ot?ht?"L":"R":Y,cn=kn;cn<It;++cn)re[cn]=sn;kn=It-1}for(var qt=[],Sr,Nt=0;Nt<ae;)if(v.test(re[Nt])){var ha=Nt;for(++Nt;Nt<ae&&v.test(re[Nt]);++Nt);qt.push(new _(0,ha,Nt))}else{var _r=Nt,Di=qt.length,is=H=="rtl"?1:0;for(++Nt;Nt<ae&&re[Nt]!="L";++Nt);for(var Ln=_r;Ln<Nt;)if(b.test(re[Ln])){_r<Ln&&(qt.splice(Di,0,new _(1,_r,Ln)),Di+=is);var qn=Ln;for(++Ln;Ln<Nt&&b.test(re[Ln]);++Ln);qt.splice(Di,0,new _(2,qn,Ln)),Di+=is,_r=Ln}else++Ln;_r<Nt&&qt.splice(Di,0,new _(1,_r,Nt))}return H=="ltr"&&(qt[0].level==1&&(Sr=T.match(/^\s+/))&&(qt[0].from=Sr[0].length,qt.unshift(new _(0,0,Sr[0].length))),We(qt).level==1&&(Sr=T.match(/\s+$/))&&(We(qt).to-=Sr[0].length,qt.push(new _(0,ae-Sr[0].length,ae)))),H=="rtl"?qt.reverse():qt}})();function St(e,n){var s=e.order;return s==null&&(s=e.order=bi(e.text,n)),s}var Ir=[],it=function(e,n,s){if(e.addEventListener)e.addEventListener(n,s,!1);else if(e.attachEvent)e.attachEvent("on"+n,s);else{var i=e._handlers||(e._handlers={});i[n]=(i[n]||Ir).concat(s)}};function fr(e,n){return e._handlers&&e._handlers[n]||Ir}function en(e,n,s){if(e.removeEventListener)e.removeEventListener(n,s,!1);else if(e.detachEvent)e.detachEvent("on"+n,s);else{var i=e._handlers,a=i&&i[n];if(a){var h=Ve(a,s);h>-1&&(i[n]=a.slice(0,h).concat(a.slice(h+1)))}}}function Dt(e,n){var s=fr(e,n);if(s.length)for(var i=Array.prototype.slice.call(arguments,2),a=0;a<s.length;++a)s[a].apply(null,i)}function Yt(e,n,s){return typeof n=="string"&&(n={type:n,preventDefault:function(){this.defaultPrevented=!0}}),Dt(e,s||n.type,e,n),ln(n)||n.codemirrorIgnore}function er(e){var n=e._handlers&&e._handlers.cursorActivity;if(n)for(var s=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),i=0;i<n.length;++i)Ve(s,n[i])==-1&&s.push(n[i])}function In(e,n){return fr(e,n).length>0}function yn(e){e.prototype.on=function(n,s){it(this,n,s)},e.prototype.off=function(n,s){en(this,n,s)}}function Jt(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function mr(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function ln(e){return e.defaultPrevented!=null?e.defaultPrevented:e.returnValue==!1}function gr(e){Jt(e),mr(e)}function wi(e){return e.target||e.srcElement}function Gn(e){var n=e.which;return n==null&&(e.button&1?n=1:e.button&2?n=3:e.button&4&&(n=2)),q&&e.ctrlKey&&n==1&&(n=3),n}var wa=(function(){if(w&&S<9)return!1;var e=P("div");return"draggable"in e||"dragDrop"in e})(),Or;function Gr(e){if(Or==null){var n=P("span","​");we(e,P("span",[n,document.createTextNode("x")])),e.firstChild.offsetHeight!=0&&(Or=n.offsetWidth<=1&&n.offsetHeight>2&&!(w&&S<8))}var s=Or?P("span","​"):P("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return s.setAttribute("cm-text",""),s}var Dr;function vn(e){if(Dr!=null)return Dr;var n=we(e,document.createTextNode("AخA")),s=Q(n,0,1).getBoundingClientRect(),i=Q(n,1,2).getBoundingClientRect();return ne(e),!s||s.left==s.right?!1:Dr=i.right-s.right<3}var On=`

b`.split(/\n/).length!=3?function(e){for(var n=0,s=[],i=e.length;n<=i;){var a=e.indexOf(`
`,n);a==-1&&(a=e.length);var h=e.slice(n,e.charAt(a-1)=="\r"?a-1:a),v=h.indexOf("\r");v!=-1?(s.push(h.slice(0,v)),n+=v+1):(s.push(h),n=a+1)}return s}:function(e){return e.split(/\r\n?|\n/)},Yr=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch{return!1}}:function(e){var n;try{n=e.ownerDocument.selection.createRange()}catch{}return!n||n.parentElement()!=e?!1:n.compareEndPoints("StartToEnd",n)!=0},Fs=(function(){var e=P("div");return"oncopy"in e?!0:(e.setAttribute("oncopy","return;"),typeof e.oncopy=="function")})(),Dn=null;function ka(e){if(Dn!=null)return Dn;var n=we(e,P("span","x")),s=n.getBoundingClientRect(),i=Q(n,0,1).getBoundingClientRect();return Dn=Math.abs(s.left-i.left)>1}var ai={},Mr={};function sr(e,n){arguments.length>2&&(n.dependencies=Array.prototype.slice.call(arguments,2)),ai[e]=n}function ki(e,n){Mr[e]=n}function Fi(e){if(typeof e=="string"&&Mr.hasOwnProperty(e))e=Mr[e];else if(e&&typeof e.name=="string"&&Mr.hasOwnProperty(e.name)){var n=Mr[e.name];typeof n=="string"&&(n={name:n}),e=ge(n,e),e.name=n.name}else{if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return Fi("application/xml");if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return Fi("application/json")}return typeof e=="string"?{name:e}:e||{name:"null"}}function jr(e,n){n=Fi(n);var s=ai[n.name];if(!s)return jr(e,"text/plain");var i=s(e,n);if(Si.hasOwnProperty(n.name)){var a=Si[n.name];for(var h in a)a.hasOwnProperty(h)&&(i.hasOwnProperty(h)&&(i["_"+h]=i[h]),i[h]=a[h])}if(i.name=n.name,n.helperType&&(i.helperType=n.helperType),n.modeProps)for(var v in n.modeProps)i[v]=n.modeProps[v];return i}var Si={};function us(e,n){var s=Si.hasOwnProperty(e)?Si[e]:Si[e]={};$e(n,s)}function mt(e,n){if(n===!0)return n;if(e.copyState)return e.copyState(n);var s={};for(var i in n){var a=n[i];a instanceof Array&&(a=a.concat([])),s[i]=a}return s}function oi(e,n){for(var s;e.innerMode&&(s=e.innerMode(n),!(!s||s.mode==e));)n=s.state,e=s.mode;return s||{mode:e,state:n}}function zr(e,n,s){return e.startState?e.startState(n,s):!0}var Xt=function(e,n,s){this.pos=this.start=0,this.string=e,this.tabSize=n||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=s};Xt.prototype.eol=function(){return this.pos>=this.string.length},Xt.prototype.sol=function(){return this.pos==this.lineStart},Xt.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},Xt.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},Xt.prototype.eat=function(e){var n=this.string.charAt(this.pos),s;if(typeof e=="string"?s=n==e:s=n&&(e.test?e.test(n):e(n)),s)return++this.pos,n},Xt.prototype.eatWhile=function(e){for(var n=this.pos;this.eat(e););return this.pos>n},Xt.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},Xt.prototype.skipToEnd=function(){this.pos=this.string.length},Xt.prototype.skipTo=function(e){var n=this.string.indexOf(e,this.pos);if(n>-1)return this.pos=n,!0},Xt.prototype.backUp=function(e){this.pos-=e},Xt.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=Ie(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Xt.prototype.indentation=function(){return Ie(this.string,null,this.tabSize)-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Xt.prototype.match=function(e,n,s){if(typeof e=="string"){var i=function(v){return s?v.toLowerCase():v},a=this.string.substr(this.pos,e.length);if(i(a)==i(e))return n!==!1&&(this.pos+=e.length),!0}else{var h=this.string.slice(this.pos).match(e);return h&&h.index>0?null:(h&&n!==!1&&(this.pos+=h[0].length),h)}},Xt.prototype.current=function(){return this.string.slice(this.start,this.pos)},Xt.prototype.hideFirstChars=function(e,n){this.lineStart+=e;try{return n()}finally{this.lineStart-=e}},Xt.prototype.lookAhead=function(e){var n=this.lineOracle;return n&&n.lookAhead(e)},Xt.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};function Qe(e,n){if(n-=e.first,n<0||n>=e.size)throw new Error("There is no line "+(n+e.first)+" in the document.");for(var s=e;!s.lines;)for(var i=0;;++i){var a=s.children[i],h=a.chunkSize();if(n<h){s=a;break}n-=h}return s.lines[n]}function Tr(e,n,s){var i=[],a=n.line;return e.iter(n.line,s.line+1,function(h){var v=h.text;a==s.line&&(v=v.slice(0,s.ch)),a==n.line&&(v=v.slice(n.ch)),i.push(v),++a}),i}function Wi(e,n,s){var i=[];return e.iter(n,s,function(a){i.push(a.text)}),i}function Mn(e,n){var s=n-e.height;if(s)for(var i=e;i;i=i.parent)i.height+=s}function E(e){if(e.parent==null)return null;for(var n=e.parent,s=Ve(n.lines,e),i=n.parent;i;n=i,i=i.parent)for(var a=0;i.children[a]!=n;++a)s+=i.children[a].chunkSize();return s+n.first}function G(e,n){var s=e.first;e:do{for(var i=0;i<e.children.length;++i){var a=e.children[i],h=a.height;if(n<h){e=a;continue e}n-=h,s+=a.chunkSize()}return s}while(!e.lines);for(var v=0;v<e.lines.length;++v){var b=e.lines[v],_=b.height;if(n<_)break;n-=_}return s+v}function xe(e,n){return n>=e.first&&n<e.first+e.size}function Pe(e,n){return String(e.lineNumberFormatter(n+e.firstLineNumber))}function he(e,n,s){if(s===void 0&&(s=null),!(this instanceof he))return new he(e,n,s);this.line=e,this.ch=n,this.sticky=s}function qe(e,n){return e.line-n.line||e.ch-n.ch}function jt(e,n){return e.sticky==n.sticky&&qe(e,n)==0}function Ut(e){return he(e.line,e.ch)}function hn(e,n){return qe(e,n)<0?n:e}function Fr(e,n){return qe(e,n)<0?e:n}function cs(e,n){return Math.max(e.first,Math.min(n,e.first+e.size-1))}function gt(e,n){if(n.line<e.first)return he(e.first,0);var s=e.first+e.size-1;return n.line>s?he(s,Qe(e,s).text.length):go(n,Qe(e,n.line).text.length)}function go(e,n){var s=e.ch;return s==null||s>n?he(e.line,n):s<0?he(e.line,0):e}function yo(e,n){for(var s=[],i=0;i<n.length;i++)s[i]=gt(e,n[i]);return s}var ds=function(e,n){this.state=e,this.lookAhead=n},tr=function(e,n,s,i){this.state=n,this.doc=e,this.line=s,this.maxLookAhead=i||0,this.baseTokens=null,this.baseTokenPos=1};tr.prototype.lookAhead=function(e){var n=this.doc.getLine(this.line+e);return n!=null&&e>this.maxLookAhead&&(this.maxLookAhead=e),n},tr.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var n=this.baseTokens[this.baseTokenPos+1];return{type:n&&n.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},tr.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},tr.fromSaved=function(e,n,s){return n instanceof ds?new tr(e,mt(e.mode,n.state),s,n.lookAhead):new tr(e,mt(e.mode,n),s)},tr.prototype.save=function(e){var n=e!==!1?mt(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new ds(n,this.maxLookAhead):n};function Sa(e,n,s,i){var a=[e.state.modeGen],h={};Hi(e,n.text,e.doc.mode,s,function(T,H){return a.push(T,H)},h,i);for(var v=s.state,b=function(T){s.baseTokens=a;var H=e.state.overlays[T],Y=1,ae=0;s.state=!0,Hi(e,n.text,H.mode,s,function(re,ve){for(var _e=Y;ae<re;){var Ae=a[Y];Ae>re&&a.splice(Y,1,re,a[Y+1],Ae),Y+=2,ae=Math.min(re,Ae)}if(ve)if(H.opaque)a.splice(_e,Y-_e,re,"overlay "+ve),Y=_e+2;else for(;_e<Y;_e+=2){var Ee=a[_e+1];a[_e+1]=(Ee?Ee+" ":"")+"overlay "+ve}},h),s.state=v,s.baseTokens=null,s.baseTokenPos=1},_=0;_<e.state.overlays.length;++_)b(_);return{styles:a,classes:h.bgClass||h.textClass?h:null}}function Ws(e,n,s){if(!n.styles||n.styles[0]!=e.state.modeGen){var i=Pt(e,E(n)),a=n.text.length>e.options.maxHighlightLength&&mt(e.doc.mode,i.state),h=Sa(e,n,i);a&&(i.state=a),n.stateAfter=i.save(!a),n.styles=h.styles,h.classes?n.styleClasses=h.classes:n.styleClasses&&(n.styleClasses=null),s===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return n.styles}function Pt(e,n,s){var i=e.doc,a=e.display;if(!i.mode.startState)return new tr(i,!0,n);var h=Bi(e,n,s),v=h>i.first&&Qe(i,h-1).stateAfter,b=v?tr.fromSaved(i,v,h):new tr(i,zr(i.mode),h);return i.iter(h,n,function(_){_a(e,_.text,b);var T=b.line;_.stateAfter=T==n-1||T%5==0||T>=a.viewFrom&&T<a.viewTo?b.save():null,b.nextLine()}),s&&(i.modeFrontier=b.line),b}function _a(e,n,s,i){var a=e.doc.mode,h=new Xt(n,e.options.tabSize,s);for(h.start=h.pos=i||0,n==""&&vo(a,s.state);!h.eol();)ps(a,h,s.state),h.start=h.pos}function vo(e,n){if(e.blankLine)return e.blankLine(n);if(e.innerMode){var s=oi(e,n);if(s.mode.blankLine)return s.mode.blankLine(s.state)}}function ps(e,n,s,i){for(var a=0;a<10;a++){i&&(i[0]=oi(e,s).mode);var h=e.token(n,s);if(n.pos>n.start)return h}throw new Error("Mode "+e.name+" failed to advance stream.")}var Ca=function(e,n,s){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=n||null,this.state=s};function xo(e,n,s,i){var a=e.doc,h=a.mode,v;n=gt(a,n);var b=Qe(a,n.line),_=Pt(e,n.line,s),T=new Xt(b.text,e.options.tabSize,_),H;for(i&&(H=[]);(i||T.pos<n.ch)&&!T.eol();)T.start=T.pos,v=ps(h,T,_.state),i&&H.push(new Ca(T,v,mt(a.mode,_.state)));return i?H:new Ca(T,v,_.state)}function ja(e,n){if(e)for(;;){var s=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!s)break;e=e.slice(0,s.index)+e.slice(s.index+s[0].length);var i=s[1]?"bgClass":"textClass";n[i]==null?n[i]=s[2]:new RegExp("(?:^|\\s)"+s[2]+"(?:$|\\s)").test(n[i])||(n[i]+=" "+s[2])}return e}function Hi(e,n,s,i,a,h,v){var b=s.flattenSpans;b==null&&(b=e.options.flattenSpans);var _=0,T=null,H=new Xt(n,e.options.tabSize,i),Y,ae=e.options.addModeClass&&[null];for(n==""&&ja(vo(s,i.state),h);!H.eol();){if(H.pos>e.options.maxHighlightLength?(b=!1,v&&_a(e,n,i,H.pos),H.pos=n.length,Y=null):Y=ja(ps(s,H,i.state,ae),h),ae){var re=ae[0].name;re&&(Y="m-"+(Y?re+" "+Y:re))}if(!b||T!=Y){for(;_<H.start;)_=Math.min(H.start,_+5e3),a(_,T);T=Y}H.start=H.pos}for(;_<H.pos;){var ve=Math.min(H.pos,_+5e3);a(ve,T),_=ve}}function Bi(e,n,s){for(var i,a,h=e.doc,v=s?-1:n-(e.doc.mode.innerMode?1e3:100),b=n;b>v;--b){if(b<=h.first)return h.first;var _=Qe(h,b-1),T=_.stateAfter;if(T&&(!s||b+(T instanceof ds?T.lookAhead:0)<=h.modeFrontier))return b;var H=Ie(_.text,null,e.options.tabSize);(a==null||i>H)&&(a=b-1,i=H)}return a}function Vr(e,n){if(e.modeFrontier=Math.min(e.modeFrontier,n),!(e.highlightFrontier<n-10)){for(var s=e.first,i=n-1;i>s;i--){var a=Qe(e,i).stateAfter;if(a&&(!(a instanceof ds)||i+a.lookAhead<n)){s=i+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,s)}}var li=!1,Yn=!1;function Hs(){li=!0}function Ui(){Yn=!0}function ar(e,n,s){this.marker=e,this.from=n,this.to=s}function hs(e,n){if(e)for(var s=0;s<e.length;++s){var i=e[s];if(i.marker==n)return i}}function qi(e,n){for(var s,i=0;i<e.length;++i)e[i]!=n&&(s||(s=[])).push(e[i]);return s}function ui(e,n,s){var i=s&&window.WeakSet&&(s.markedSpans||(s.markedSpans=new WeakSet));i&&e.markedSpans&&i.has(e.markedSpans)?e.markedSpans.push(n):(e.markedSpans=e.markedSpans?e.markedSpans.concat([n]):[n],i&&i.add(e.markedSpans)),n.marker.attachLine(e)}function Jr(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],v=h.marker,b=h.from==null||(v.inclusiveLeft?h.from<=n:h.from<n);if(b||h.from==n&&v.type=="bookmark"&&(!s||!h.marker.insertLeft)){var _=h.to==null||(v.inclusiveRight?h.to>=n:h.to>n);(i||(i=[])).push(new ar(v,h.from,_?null:h.to))}}return i}function fl(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var h=e[a],v=h.marker,b=h.to==null||(v.inclusiveRight?h.to>=n:h.to>n);if(b||h.from==n&&v.type=="bookmark"&&(!s||h.marker.insertLeft)){var _=h.from==null||(v.inclusiveLeft?h.from<=n:h.from<n);(i||(i=[])).push(new ar(v,_?null:h.from-n,h.to==null?null:h.to-n))}}return i}function fs(e,n){if(n.full)return null;var s=xe(e,n.from.line)&&Qe(e,n.from.line).markedSpans,i=xe(e,n.to.line)&&Qe(e,n.to.line).markedSpans;if(!s&&!i)return null;var a=n.from.ch,h=n.to.ch,v=qe(n.from,n.to)==0,b=Jr(s,a,v),_=fl(i,h,v),T=n.text.length==1,H=We(n.text).length+(T?a:0);if(b)for(var Y=0;Y<b.length;++Y){var ae=b[Y];if(ae.to==null){var re=hs(_,ae.marker);re?T&&(ae.to=re.to==null?null:re.to+H):ae.to=a}}if(_)for(var ve=0;ve<_.length;++ve){var _e=_[ve];if(_e.to!=null&&(_e.to+=H),_e.from==null){var Ae=hs(b,_e.marker);Ae||(_e.from=H,T&&(b||(b=[])).push(_e))}else _e.from+=H,T&&(b||(b=[])).push(_e)}b&&(b=ms(b)),_&&_!=b&&(_=ms(_));var Ee=[b];if(!T){var He=n.text.length-2,Me;if(He>0&&b)for(var Je=0;Je<b.length;++Je)b[Je].to==null&&(Me||(Me=[])).push(new ar(b[Je].marker,null,null));for(var ct=0;ct<He;++ct)Ee.push(Me);Ee.push(_)}return Ee}function ms(e){for(var n=0;n<e.length;++n){var s=e[n];s.from!=null&&s.from==s.to&&s.marker.clearWhenEmpty!==!1&&e.splice(n--,1)}return e.length?e:null}function ru(e,n,s){var i=null;if(e.iter(n.line,s.line+1,function(re){if(re.markedSpans)for(var ve=0;ve<re.markedSpans.length;++ve){var _e=re.markedSpans[ve].marker;_e.readOnly&&(!i||Ve(i,_e)==-1)&&(i||(i=[])).push(_e)}}),!i)return null;for(var a=[{from:n,to:s}],h=0;h<i.length;++h)for(var v=i[h],b=v.find(0),_=0;_<a.length;++_){var T=a[_];if(!(qe(T.to,b.from)<0||qe(T.from,b.to)>0)){var H=[_,1],Y=qe(T.from,b.from),ae=qe(T.to,b.to);(Y<0||!v.inclusiveLeft&&!Y)&&H.push({from:T.from,to:b.from}),(ae>0||!v.inclusiveRight&&!ae)&&H.push({from:b.to,to:T.to}),a.splice.apply(a,H),_+=H.length-3}}return a}function $i(e){var n=e.markedSpans;if(n){for(var s=0;s<n.length;++s)n[s].marker.detachLine(e);e.markedSpans=null}}function Xr(e,n){if(n){for(var s=0;s<n.length;++s)n[s].marker.attachLine(e);e.markedSpans=n}}function ci(e){return e.inclusiveLeft?-1:0}function _i(e){return e.inclusiveRight?1:0}function bo(e,n){var s=e.lines.length-n.lines.length;if(s!=0)return s;var i=e.find(),a=n.find(),h=qe(i.from,a.from)||ci(e)-ci(n);if(h)return-h;var v=qe(i.to,a.to)||_i(e)-_i(n);return v||n.id-e.id}function wo(e,n){var s=Yn&&e.markedSpans,i;if(s)for(var a=void 0,h=0;h<s.length;++h)a=s[h],a.marker.collapsed&&(n?a.from:a.to)==null&&(!i||bo(i,a.marker)<0)&&(i=a.marker);return i}function Ta(e){return wo(e,!0)}function Ki(e){return wo(e,!1)}function Na(e,n){var s=Yn&&e.markedSpans,i;if(s)for(var a=0;a<s.length;++a){var h=s[a];h.marker.collapsed&&(h.from==null||h.from<n)&&(h.to==null||h.to>n)&&(!i||bo(i,h.marker)<0)&&(i=h.marker)}return i}function ko(e,n,s,i,a){var h=Qe(e,n),v=Yn&&h.markedSpans;if(v)for(var b=0;b<v.length;++b){var _=v[b];if(_.marker.collapsed){var T=_.marker.find(0),H=qe(T.from,s)||ci(_.marker)-ci(a),Y=qe(T.to,i)||_i(_.marker)-_i(a);if(!(H>=0&&Y<=0||H<=0&&Y>=0)&&(H<=0&&(_.marker.inclusiveRight&&a.inclusiveLeft?qe(T.to,s)>=0:qe(T.to,s)>0)||H>=0&&(_.marker.inclusiveRight&&a.inclusiveLeft?qe(T.from,i)<=0:qe(T.from,i)<0)))return!0}}}function xn(e){for(var n;n=Ta(e);)e=n.find(-1,!0).line;return e}function Bs(e){for(var n;n=Ki(e);)e=n.find(1,!0).line;return e}function gs(e){for(var n,s;n=Ki(e);)e=n.find(1,!0).line,(s||(s=[])).push(e);return s}function Ea(e,n){var s=Qe(e,n),i=xn(s);return s==i?n:E(i)}function ze(e,n){if(n>e.lastLine())return n;var s=Qe(e,n),i;if(!R(e,s))return n;for(;i=Ki(s);)s=i.find(1,!0).line;return E(s)+1}function R(e,n){var s=Yn&&n.markedSpans;if(s){for(var i=void 0,a=0;a<s.length;++a)if(i=s[a],!!i.marker.collapsed){if(i.from==null)return!0;if(!i.marker.widgetNode&&i.from==0&&i.marker.inclusiveLeft&&ie(e,n,i))return!0}}}function ie(e,n,s){if(s.to==null){var i=s.marker.find(1,!0);return ie(e,i.line,hs(i.line.markedSpans,s.marker))}if(s.marker.inclusiveRight&&s.to==n.text.length)return!0;for(var a=void 0,h=0;h<n.markedSpans.length;++h)if(a=n.markedSpans[h],a.marker.collapsed&&!a.marker.widgetNode&&a.from==s.to&&(a.to==null||a.to!=s.from)&&(a.marker.inclusiveLeft||s.marker.inclusiveRight)&&ie(e,n,a))return!0}function de(e){e=xn(e);for(var n=0,s=e.parent,i=0;i<s.lines.length;++i){var a=s.lines[i];if(a==e)break;n+=a.height}for(var h=s.parent;h;s=h,h=s.parent)for(var v=0;v<h.children.length;++v){var b=h.children[v];if(b==s)break;n+=b.height}return n}function ke(e){if(e.height==0)return 0;for(var n=e.text.length,s,i=e;s=Ta(i);){var a=s.find(0,!0);i=a.from.line,n+=a.from.ch-a.to.ch}for(i=e;s=Ki(i);){var h=s.find(0,!0);n-=i.text.length-h.from.ch,i=h.to.line,n+=i.text.length-h.to.ch}return n}function Ye(e){var n=e.display,s=e.doc;n.maxLine=Qe(s,s.first),n.maxLineLength=ke(n.maxLine),n.maxLineChanged=!0,s.iter(function(i){var a=ke(i);a>n.maxLineLength&&(n.maxLineLength=a,n.maxLine=i)})}var rt=function(e,n,s){this.text=e,Xr(this,n),this.height=s?s(this):1};rt.prototype.lineNo=function(){return E(this)},yn(rt);function ft(e,n,s,i){e.text=n,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),e.order!=null&&(e.order=null),$i(e),Xr(e,s);var a=i?i(e):1;a!=e.height&&Mn(e,a)}function Ft(e){e.parent=null,$i(e)}var Wr={},or={};function lr(e,n){if(!e||/^\s*$/.test(e))return null;var s=n.addModeClass?or:Wr;return s[e]||(s[e]=e.replace(/\S+/g,"cm-$&"))}function di(e,n){var s=ee("span",null,null,N?"padding-right: .1px":null),i={pre:ee("pre",[s],"CodeMirror-line"),content:s,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};n.measure={};for(var a=0;a<=(n.rest?n.rest.length:0);a++){var h=a?n.rest[a-1]:n.line,v=void 0;i.pos=0,i.addToken=Vn,vn(e.display.measure)&&(v=St(h,e.doc.direction))&&(i.addToken=iu(i.addToken,v)),i.map=[];var b=n!=e.display.externalMeasured&&E(h);ip(h,i,Ws(e,h,b)),h.styleClasses&&(h.styleClasses.bgClass&&(i.bgClass=O(h.styleClasses.bgClass,i.bgClass||"")),h.styleClasses.textClass&&(i.textClass=O(h.styleClasses.textClass,i.textClass||""))),i.map.length==0&&i.map.push(0,0,i.content.appendChild(Gr(e.display.measure))),a==0?(n.measure.map=i.map,n.measure.cache={}):((n.measure.maps||(n.measure.maps=[])).push(i.map),(n.measure.caches||(n.measure.caches=[])).push({}))}if(N){var _=i.content.lastChild;(/\bcm-tab\b/.test(_.className)||_.querySelector&&_.querySelector(".cm-tab"))&&(i.content.className="cm-tab-wrap-hack")}return Dt(e,"renderLine",e,n.line,i.pre),i.pre.className&&(i.textClass=O(i.pre.className,i.textClass||"")),i}function Nn(e){var n=P("span","•","cm-invalidchar");return n.title="\\u"+e.charCodeAt(0).toString(16),n.setAttribute("aria-label",n.title),n}function Vn(e,n,s,i,a,h,v){if(n){var b=e.splitSpaces?Us(n,e.trailingSpace):n,_=e.cm.state.specialChars,T=!1,H;if(!_.test(n))e.col+=n.length,H=document.createTextNode(b),e.map.push(e.pos,e.pos+n.length,H),w&&S<9&&(T=!0),e.pos+=n.length;else{H=document.createDocumentFragment();for(var Y=0;;){_.lastIndex=Y;var ae=_.exec(n),re=ae?ae.index-Y:n.length-Y;if(re){var ve=document.createTextNode(b.slice(Y,Y+re));w&&S<9?H.appendChild(P("span",[ve])):H.appendChild(ve),e.map.push(e.pos,e.pos+re,ve),e.col+=re,e.pos+=re}if(!ae)break;Y+=re+1;var _e=void 0;if(ae[0]=="	"){var Ae=e.cm.options.tabSize,Ee=Ae-e.col%Ae;_e=H.appendChild(P("span",Xe(Ee),"cm-tab")),_e.setAttribute("role","presentation"),_e.setAttribute("cm-text","	"),e.col+=Ee}else ae[0]=="\r"||ae[0]==`
`?(_e=H.appendChild(P("span",ae[0]=="\r"?"␍":"␤","cm-invalidchar")),_e.setAttribute("cm-text",ae[0]),e.col+=1):(_e=e.cm.options.specialCharPlaceholder(ae[0]),_e.setAttribute("cm-text",ae[0]),w&&S<9?H.appendChild(P("span",[_e])):H.appendChild(_e),e.col+=1);e.map.push(e.pos,e.pos+1,_e),e.pos++}}if(e.trailingSpace=b.charCodeAt(n.length-1)==32,s||i||a||T||h||v){var He=s||"";i&&(He+=i),a&&(He+=a);var Me=P("span",[H],He,h);if(v)for(var Je in v)v.hasOwnProperty(Je)&&Je!="style"&&Je!="class"&&Me.setAttribute(Je,v[Je]);return e.content.appendChild(Me)}e.content.appendChild(H)}}function Us(e,n){if(e.length>1&&!/  /.test(e))return e;for(var s=n,i="",a=0;a<e.length;a++){var h=e.charAt(a);h==" "&&s&&(a==e.length-1||e.charCodeAt(a+1)==32)&&(h=" "),i+=h,s=h==" "}return i}function iu(e,n){return function(s,i,a,h,v,b,_){a=a?a+" cm-force-border":"cm-force-border";for(var T=s.pos,H=T+i.length;;){for(var Y=void 0,ae=0;ae<n.length&&(Y=n[ae],!(Y.to>T&&Y.from<=T));ae++);if(Y.to>=H)return e(s,i,a,h,v,b,_);e(s,i.slice(0,Y.to-T),a,h,null,b,_),h=null,i=i.slice(Y.to-T),T=Y.to}}}function Tc(e,n,s,i){var a=!i&&s.widgetNode;a&&e.map.push(e.pos,e.pos+n,a),!i&&e.cm.display.input.needsContentAttribute&&(a||(a=e.content.appendChild(document.createElement("span"))),a.setAttribute("cm-marker",s.id)),a&&(e.cm.display.input.setUneditable(a),e.content.appendChild(a)),e.pos+=n,e.trailingSpace=!1}function ip(e,n,s){var i=e.markedSpans,a=e.text,h=0;if(!i){for(var v=1;v<s.length;v+=2)n.addToken(n,a.slice(h,h=s[v]),lr(s[v+1],n.cm.options));return}for(var b=a.length,_=0,T=1,H="",Y,ae,re=0,ve,_e,Ae,Ee,He;;){if(re==_){ve=_e=Ae=ae="",He=null,Ee=null,re=1/0;for(var Me=[],Je=void 0,ct=0;ct<i.length;++ct){var Ze=i[ct],_t=Ze.marker;if(_t.type=="bookmark"&&Ze.from==_&&_t.widgetNode)Me.push(_t);else if(Ze.from<=_&&(Ze.to==null||Ze.to>_||_t.collapsed&&Ze.to==_&&Ze.from==_)){if(Ze.to!=null&&Ze.to!=_&&re>Ze.to&&(re=Ze.to,_e=""),_t.className&&(ve+=" "+_t.className),_t.css&&(ae=(ae?ae+";":"")+_t.css),_t.startStyle&&Ze.from==_&&(Ae+=" "+_t.startStyle),_t.endStyle&&Ze.to==re&&(Je||(Je=[])).push(_t.endStyle,Ze.to),_t.title&&((He||(He={})).title=_t.title),_t.attributes)for(var Tt in _t.attributes)(He||(He={}))[Tt]=_t.attributes[Tt];_t.collapsed&&(!Ee||bo(Ee.marker,_t)<0)&&(Ee=Ze)}else Ze.from>_&&re>Ze.from&&(re=Ze.from)}if(Je)for(var Un=0;Un<Je.length;Un+=2)Je[Un+1]==re&&(_e+=" "+Je[Un]);if(!Ee||Ee.from==_)for(var rn=0;rn<Me.length;++rn)Tc(n,0,Me[rn]);if(Ee&&(Ee.from||0)==_){if(Tc(n,(Ee.to==null?b+1:Ee.to)-_,Ee.marker,Ee.from==null),Ee.to==null)return;Ee.to==_&&(Ee=!1)}}if(_>=b)break;for(var wr=Math.min(b,re);;){if(H){var pr=_+H.length;if(!Ee){var wn=pr>wr?H.slice(0,wr-_):H;n.addToken(n,wn,Y?Y+ve:ve,Ae,_+wn.length==re?_e:"",ae,He)}if(pr>=wr){H=H.slice(wr-_),_=wr;break}_=pr,Ae=""}H=a.slice(h,h=s[T++]),Y=lr(s[T++],n.cm.options)}}}function Nc(e,n,s){this.line=n,this.rest=gs(n),this.size=this.rest?E(We(this.rest))-s+1:1,this.node=this.text=null,this.hidden=R(e,n)}function ml(e,n,s){for(var i=[],a,h=n;h<s;h=a){var v=new Nc(e.doc,Qe(e.doc,h),h);a=h+v.size,i.push(v)}return i}var Pa=null;function Ec(e){Pa?Pa.ops.push(e):e.ownsGroup=Pa={ops:[e],delayedCallbacks:[]}}function sp(e){var n=e.delayedCallbacks,s=0;do{for(;s<n.length;s++)n[s].call(null);for(var i=0;i<e.ops.length;i++){var a=e.ops[i];if(a.cursorActivityHandlers)for(;a.cursorActivityCalled<a.cursorActivityHandlers.length;)a.cursorActivityHandlers[a.cursorActivityCalled++].call(null,a.cm)}}while(s<n.length)}function ap(e,n){var s=e.ownsGroup;if(s)try{sp(s)}finally{Pa=null,n(s)}}var So=null;function zn(e,n){var s=fr(e,n);if(s.length){var i=Array.prototype.slice.call(arguments,2),a;Pa?a=Pa.delayedCallbacks:So?a=So:(a=So=[],setTimeout(su,0));for(var h=function(b){a.push(function(){return s[b].apply(null,i)})},v=0;v<s.length;++v)h(v)}}function su(){var e=So;So=null;for(var n=0;n<e.length;++n)e[n]()}function Pc(e,n,s,i){for(var a=0;a<n.changes.length;a++){var h=n.changes[a];h=="text"?lp(e,n):h=="gutter"?Lc(e,n,s,i):h=="class"?ou(e,n):h=="widget"&&up(e,n,i)}n.changes=null}function _o(e){return e.node==e.text&&(e.node=P("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),w&&S<8&&(e.node.style.zIndex=2)),e.node}function op(e,n){var s=n.bgClass?n.bgClass+" "+(n.line.bgClass||""):n.line.bgClass;if(s&&(s+=" CodeMirror-linebackground"),n.background)s?n.background.className=s:(n.background.parentNode.removeChild(n.background),n.background=null);else if(s){var i=_o(n);n.background=i.insertBefore(P("div",null,s),i.firstChild),e.display.input.setUneditable(n.background)}}function au(e,n){var s=e.display.externalMeasured;return s&&s.line==n.line?(e.display.externalMeasured=null,n.measure=s.measure,s.built):di(e,n)}function lp(e,n){var s=n.text.className,i=au(e,n);n.text==n.node&&(n.node=i.pre),n.text.parentNode.replaceChild(i.pre,n.text),n.text=i.pre,i.bgClass!=n.bgClass||i.textClass!=n.textClass?(n.bgClass=i.bgClass,n.textClass=i.textClass,ou(e,n)):s&&(n.text.className=s)}function ou(e,n){op(e,n),n.line.wrapClass?_o(n).className=n.line.wrapClass:n.node!=n.text&&(n.node.className="");var s=n.textClass?n.textClass+" "+(n.line.textClass||""):n.line.textClass;n.text.className=s||""}function Lc(e,n,s,i){if(n.gutter&&(n.node.removeChild(n.gutter),n.gutter=null),n.gutterBackground&&(n.node.removeChild(n.gutterBackground),n.gutterBackground=null),n.line.gutterClass){var a=_o(n);n.gutterBackground=P("div",null,"CodeMirror-gutter-background "+n.line.gutterClass,"left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px; width: "+i.gutterTotalWidth+"px"),e.display.input.setUneditable(n.gutterBackground),a.insertBefore(n.gutterBackground,n.text)}var h=n.line.gutterMarkers;if(e.options.lineNumbers||h){var v=_o(n),b=n.gutter=P("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px");if(b.setAttribute("aria-hidden","true"),e.display.input.setUneditable(b),v.insertBefore(b,n.text),n.line.gutterClass&&(b.className+=" "+n.line.gutterClass),e.options.lineNumbers&&(!h||!h["CodeMirror-linenumbers"])&&(n.lineNumber=b.appendChild(P("div",Pe(e.options,s),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+i.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),h)for(var _=0;_<e.display.gutterSpecs.length;++_){var T=e.display.gutterSpecs[_].className,H=h.hasOwnProperty(T)&&h[T];H&&b.appendChild(P("div",[H],"CodeMirror-gutter-elt","left: "+i.gutterLeft[T]+"px; width: "+i.gutterWidth[T]+"px"))}}}function up(e,n,s){n.alignable&&(n.alignable=null);for(var i=oe("CodeMirror-linewidget"),a=n.node.firstChild,h=void 0;a;a=h)h=a.nextSibling,i.test(a.className)&&n.node.removeChild(a);Ac(e,n,s)}function cp(e,n,s,i){var a=au(e,n);return n.text=n.node=a.pre,a.bgClass&&(n.bgClass=a.bgClass),a.textClass&&(n.textClass=a.textClass),ou(e,n),Lc(e,n,s,i),Ac(e,n,i),n.node}function Ac(e,n,s){if(Rc(e,n.line,n,s,!0),n.rest)for(var i=0;i<n.rest.length;i++)Rc(e,n.rest[i],n,s,!1)}function Rc(e,n,s,i,a){if(n.widgets)for(var h=_o(s),v=0,b=n.widgets;v<b.length;++v){var _=b[v],T=P("div",[_.node],"CodeMirror-linewidget"+(_.className?" "+_.className:""));_.handleMouseEvents||T.setAttribute("cm-ignore-events","true"),lu(_,T,s,i),e.display.input.setUneditable(T),a&&_.above?h.insertBefore(T,s.gutter||s.text):h.appendChild(T),zn(_,"redraw")}}function lu(e,n,s,i){if(e.noHScroll){(s.alignable||(s.alignable=[])).push(n);var a=i.wrapperWidth;n.style.left=i.fixedPos+"px",e.coverGutter||(a-=i.gutterTotalWidth,n.style.paddingLeft=i.gutterTotalWidth+"px"),n.style.width=a+"px"}e.coverGutter&&(n.style.zIndex=5,n.style.position="relative",e.noHScroll||(n.style.marginLeft=-i.gutterTotalWidth+"px"))}function Gi(e){if(e.height!=null)return e.height;var n=e.doc.cm;if(!n)return 0;if(!L(document.body,e.node)){var s="position: relative;";e.coverGutter&&(s+="margin-left: -"+n.display.gutters.offsetWidth+"px;"),e.noHScroll&&(s+="width: "+n.display.wrapper.clientWidth+"px;"),we(n.display.measure,P("div",[e.node],null,s))}return e.height=e.node.parentNode.offsetHeight}function Yi(e,n){for(var s=wi(n);s!=e.wrapper;s=s.parentNode)if(!s||s.nodeType==1&&s.getAttribute("cm-ignore-events")=="true"||s.parentNode==e.sizer&&s!=e.mover)return!0}function Co(e){return e.lineSpace.offsetTop}function gl(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function uu(e){if(e.cachedPaddingH)return e.cachedPaddingH;var n=we(e.measure,P("pre","x","CodeMirror-line-like")),s=window.getComputedStyle?window.getComputedStyle(n):n.currentStyle,i={left:parseInt(s.paddingLeft),right:parseInt(s.paddingRight)};return!isNaN(i.left)&&!isNaN(i.right)&&(e.cachedPaddingH=i),i}function pi(e){return zt-e.display.nativeBarWidth}function ys(e){return e.display.scroller.clientWidth-pi(e)-e.display.barWidth}function vs(e){return e.display.scroller.clientHeight-pi(e)-e.display.barHeight}function dp(e,n,s){var i=e.options.lineWrapping,a=i&&ys(e);if(!n.measure.heights||i&&n.measure.width!=a){var h=n.measure.heights=[];if(i){n.measure.width=a;for(var v=n.text.firstChild.getClientRects(),b=0;b<v.length-1;b++){var _=v[b],T=v[b+1];Math.abs(_.bottom-T.bottom)>2&&h.push((_.bottom+T.top)/2-s.top)}}h.push(s.bottom-s.top)}}function Ic(e,n,s){if(e.line==n)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var i=0;i<e.rest.length;i++)if(e.rest[i]==n)return{map:e.measure.maps[i],cache:e.measure.caches[i]};for(var a=0;a<e.rest.length;a++)if(E(e.rest[a])>s)return{map:e.measure.maps[a],cache:e.measure.caches[a],before:!0}}}function pp(e,n){n=xn(n);var s=E(n),i=e.display.externalMeasured=new Nc(e.doc,n,s);i.lineN=s;var a=i.built=di(e,i);return i.text=a.pre,we(e.display.lineMeasure,a.pre),i}function cu(e,n,s,i){return Nr(e,Ci(e,n),s,i)}function yl(e,n){if(n>=e.display.viewFrom&&n<e.display.viewTo)return e.display.view[Ti(e,n)];var s=e.display.externalMeasured;if(s&&n>=s.lineN&&n<s.lineN+s.size)return s}function Ci(e,n){var s=E(n),i=yl(e,s);i&&!i.text?i=null:i&&i.changes&&(Pc(e,i,s,Sl(e)),e.curOp.forceUpdate=!0),i||(i=pp(e,n));var a=Ic(i,n,s);return{line:n,view:i,rect:null,map:a.map,cache:a.cache,before:a.before,hasHeights:!1}}function Nr(e,n,s,i,a){n.before&&(s=-1);var h=s+(i||""),v;return n.cache.hasOwnProperty(h)?v=n.cache[h]:(n.rect||(n.rect=n.view.text.getBoundingClientRect()),n.hasHeights||(dp(e,n.view,n.rect),n.hasHeights=!0),v=Dc(e,n,s,i),v.bogus||(n.cache[h]=v)),{left:v.left,right:v.right,top:a?v.rtop:v.top,bottom:a?v.rbottom:v.bottom}}var Oc={left:0,right:0,top:0,bottom:0};function jo(e,n,s){for(var i,a,h,v,b,_,T=0;T<e.length;T+=3)if(b=e[T],_=e[T+1],n<b?(a=0,h=1,v="left"):n<_?(a=n-b,h=a+1):(T==e.length-3||n==_&&e[T+3]>n)&&(h=_-b,a=h-1,n>=_&&(v="right")),a!=null){if(i=e[T+2],b==_&&s==(i.insertLeft?"left":"right")&&(v=s),s=="left"&&a==0)for(;T&&e[T-2]==e[T-3]&&e[T-1].insertLeft;)i=e[(T-=3)+2],v="left";if(s=="right"&&a==_-b)for(;T<e.length-3&&e[T+3]==e[T+4]&&!e[T+5].insertLeft;)i=e[(T+=3)+2],v="right";break}return{node:i,start:a,end:h,collapse:v,coverStart:b,coverEnd:_}}function hp(e,n){var s=Oc;if(n=="left")for(var i=0;i<e.length&&(s=e[i]).left==s.right;i++);else for(var a=e.length-1;a>=0&&(s=e[a]).left==s.right;a--);return s}function Dc(e,n,s,i){var a=jo(n.map,s,i),h=a.node,v=a.start,b=a.end,_=a.collapse,T;if(h.nodeType==3){for(var H=0;H<4;H++){for(;v&&yt(n.line.text.charAt(a.coverStart+v));)--v;for(;a.coverStart+b<a.coverEnd&&yt(n.line.text.charAt(a.coverStart+b));)++b;if(w&&S<9&&v==0&&b==a.coverEnd-a.coverStart?T=h.parentNode.getBoundingClientRect():T=hp(Q(h,v,b).getClientRects(),i),T.left||T.right||v==0)break;b=v,v=v-1,_="right"}w&&S<11&&(T=du(e.display.measure,T))}else{v>0&&(_=i="right");var Y;e.options.lineWrapping&&(Y=h.getClientRects()).length>1?T=Y[i=="right"?Y.length-1:0]:T=h.getBoundingClientRect()}if(w&&S<9&&!v&&(!T||!T.left&&!T.right)){var ae=h.parentNode.getClientRects()[0];ae?T={left:ae.left,right:ae.left+xs(e.display),top:ae.top,bottom:ae.bottom}:T=Oc}for(var re=T.top-n.rect.top,ve=T.bottom-n.rect.top,_e=(re+ve)/2,Ae=n.view.measure.heights,Ee=0;Ee<Ae.length-1&&!(_e<Ae[Ee]);Ee++);var He=Ee?Ae[Ee-1]:0,Me=Ae[Ee],Je={left:(_=="right"?T.right:T.left)-n.rect.left,right:(_=="left"?T.left:T.right)-n.rect.left,top:He,bottom:Me};return!T.left&&!T.right&&(Je.bogus=!0),e.options.singleCursorHeightPerLine||(Je.rtop=re,Je.rbottom=ve),Je}function du(e,n){if(!window.screen||screen.logicalXDPI==null||screen.logicalXDPI==screen.deviceXDPI||!ka(e))return n;var s=screen.logicalXDPI/screen.deviceXDPI,i=screen.logicalYDPI/screen.deviceYDPI;return{left:n.left*s,right:n.right*s,top:n.top*i,bottom:n.bottom*i}}function vl(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var n=0;n<e.rest.length;n++)e.measure.caches[n]={}}function pu(e){e.display.externalMeasure=null,ne(e.display.lineMeasure);for(var n=0;n<e.display.view.length;n++)vl(e.display.view[n])}function La(e){pu(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function hu(e){return j&&B?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function Mc(e){return j&&B?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function fu(e){var n=xn(e),s=n.widgets,i=0;if(s)for(var a=0;a<s.length;++a)s[a].above&&(i+=Gi(s[a]));return i}function xl(e,n,s,i,a){if(!a){var h=fu(n);s.top+=h,s.bottom+=h}if(i=="line")return s;i||(i="local");var v=de(n);if(i=="local"?v+=Co(e.display):v-=e.display.viewOffset,i=="page"||i=="window"){var b=e.display.lineSpace.getBoundingClientRect();v+=b.top+(i=="window"?0:Mc(be(e)));var _=b.left+(i=="window"?0:hu(be(e)));s.left+=_,s.right+=_}return s.top+=v,s.bottom+=v,s}function zc(e,n,s){if(s=="div")return n;var i=n.left,a=n.top;if(s=="page")i-=hu(be(e)),a-=Mc(be(e));else if(s=="local"||!s){var h=e.display.sizer.getBoundingClientRect();i+=h.left,a+=h.top}var v=e.display.lineSpace.getBoundingClientRect();return{left:i-v.left,top:a-v.top}}function bl(e,n,s,i,a){return i||(i=Qe(e.doc,n.line)),xl(e,i,cu(e,i,n.ch,a),s)}function Sn(e,n,s,i,a,h){i=i||Qe(e.doc,n.line),a||(a=Ci(e,i));function v(ve,_e){var Ae=Nr(e,a,ve,_e?"right":"left",h);return _e?Ae.left=Ae.right:Ae.right=Ae.left,xl(e,i,Ae,s)}var b=St(i,e.doc.direction),_=n.ch,T=n.sticky;if(_>=i.text.length?(_=i.text.length,T="before"):_<=0&&(_=0,T="after"),!b)return v(T=="before"?_-1:_,T=="before");function H(ve,_e,Ae){var Ee=b[_e],He=Ee.level==1;return v(Ae?ve-1:ve,He!=Ae)}var Y=Rr(b,_,T),ae=Ar,re=H(_,Y,T=="before");return ae!=null&&(re.other=H(_,ae,T!="before")),re}function Aa(e,n){var s=0;n=gt(e.doc,n),e.options.lineWrapping||(s=xs(e.display)*n.ch);var i=Qe(e.doc,n.line),a=de(i)+Co(e.display);return{left:s,right:s,top:a,bottom:a+i.height}}function wl(e,n,s,i,a){var h=he(e,n,s);return h.xRel=a,i&&(h.outside=i),h}function kl(e,n,s){var i=e.doc;if(s+=e.display.viewOffset,s<0)return wl(i.first,0,null,-1,-1);var a=G(i,s),h=i.first+i.size-1;if(a>h)return wl(i.first+i.size-1,Qe(i,h).text.length,null,1,1);n<0&&(n=0);for(var v=Qe(i,a);;){var b=fp(e,v,a,n,s),_=Na(v,b.ch+(b.xRel>0||b.outside>0?1:0));if(!_)return b;var T=_.find(1);if(T.line==a)return T;v=Qe(i,a=T.line)}}function mu(e,n,s,i){i-=fu(n);var a=n.text.length,h=Tn(function(v){return Nr(e,s,v-1).bottom<=i},a,0);return a=Tn(function(v){return Nr(e,s,v).top>i},h,a),{begin:h,end:a}}function gu(e,n,s,i){s||(s=Ci(e,n));var a=xl(e,n,Nr(e,s,i),"line").top;return mu(e,n,s,a)}function To(e,n,s,i){return e.bottom<=s?!1:e.top>s?!0:(i?e.left:e.right)>n}function fp(e,n,s,i,a){a-=de(n);var h=Ci(e,n),v=fu(n),b=0,_=n.text.length,T=!0,H=St(n,e.doc.direction);if(H){var Y=(e.options.lineWrapping?Ra:mp)(e,n,s,h,H,i,a);T=Y.level!=1,b=T?Y.from:Y.to-1,_=T?Y.to:Y.from-1}var ae=null,re=null,ve=Tn(function(ct){var Ze=Nr(e,h,ct);return Ze.top+=v,Ze.bottom+=v,To(Ze,i,a,!1)?(Ze.top<=a&&Ze.left<=i&&(ae=ct,re=Ze),!0):!1},b,_),_e,Ae,Ee=!1;if(re){var He=i-re.left<re.right-i,Me=He==T;ve=ae+(Me?0:1),Ae=Me?"after":"before",_e=He?re.left:re.right}else{!T&&(ve==_||ve==b)&&ve++,Ae=ve==0?"after":ve==n.text.length?"before":Nr(e,h,ve-(T?1:0)).bottom+v<=a==T?"after":"before";var Je=Sn(e,he(s,ve,Ae),"line",n,h);_e=Je.left,Ee=a<Je.top?-1:a>=Je.bottom?1:0}return ve=$t(n.text,ve,1),wl(s,ve,Ae,Ee,i-_e)}function mp(e,n,s,i,a,h,v){var b=Tn(function(Y){var ae=a[Y],re=ae.level!=1;return To(Sn(e,he(s,re?ae.to:ae.from,re?"before":"after"),"line",n,i),h,v,!0)},0,a.length-1),_=a[b];if(b>0){var T=_.level!=1,H=Sn(e,he(s,T?_.from:_.to,T?"after":"before"),"line",n,i);To(H,h,v,!0)&&H.top>v&&(_=a[b-1])}return _}function Ra(e,n,s,i,a,h,v){var b=mu(e,n,i,v),_=b.begin,T=b.end;/\s/.test(n.text.charAt(T-1))&&T--;for(var H=null,Y=null,ae=0;ae<a.length;ae++){var re=a[ae];if(!(re.from>=T||re.to<=_)){var ve=re.level!=1,_e=Nr(e,i,ve?Math.min(T,re.to)-1:Math.max(_,re.from)).right,Ae=_e<h?h-_e+1e9:_e-h;(!H||Y>Ae)&&(H=re,Y=Ae)}}return H||(H=a[a.length-1]),H.from<_&&(H={from:_,to:H.to,level:H.level}),H.to>T&&(H={from:H.from,to:T,level:H.level}),H}var Vi;function ji(e){if(e.cachedTextHeight!=null)return e.cachedTextHeight;if(Vi==null){Vi=P("pre",null,"CodeMirror-line-like");for(var n=0;n<49;++n)Vi.appendChild(document.createTextNode("x")),Vi.appendChild(P("br"));Vi.appendChild(document.createTextNode("x"))}we(e.measure,Vi);var s=Vi.offsetHeight/50;return s>3&&(e.cachedTextHeight=s),ne(e.measure),s||1}function xs(e){if(e.cachedCharWidth!=null)return e.cachedCharWidth;var n=P("span","xxxxxxxxxx"),s=P("pre",[n],"CodeMirror-line-like");we(e.measure,s);var i=n.getBoundingClientRect(),a=(i.right-i.left)/10;return a>2&&(e.cachedCharWidth=a),a||10}function Sl(e){for(var n=e.display,s={},i={},a=n.gutters.clientLeft,h=n.gutters.firstChild,v=0;h;h=h.nextSibling,++v){var b=e.display.gutterSpecs[v].className;s[b]=h.offsetLeft+h.clientLeft+a,i[b]=h.clientWidth}return{fixedPos:Ia(n),gutterTotalWidth:n.gutters.offsetWidth,gutterLeft:s,gutterWidth:i,wrapperWidth:n.wrapper.clientWidth}}function Ia(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function qs(e){var n=ji(e.display),s=e.options.lineWrapping,i=s&&Math.max(5,e.display.scroller.clientWidth/xs(e.display)-3);return function(a){if(R(e.doc,a))return 0;var h=0;if(a.widgets)for(var v=0;v<a.widgets.length;v++)a.widgets[v].height&&(h+=a.widgets[v].height);return s?h+(Math.ceil(a.text.length/i)||1)*n:h+n}}function No(e){var n=e.doc,s=qs(e);n.iter(function(i){var a=s(i);a!=i.height&&Mn(i,a)})}function bs(e,n,s,i){var a=e.display;if(!s&&wi(n).getAttribute("cm-not-content")=="true")return null;var h,v,b=a.lineSpace.getBoundingClientRect();try{h=n.clientX-b.left,v=n.clientY-b.top}catch{return null}var _=kl(e,h,v),T;if(i&&_.xRel>0&&(T=Qe(e.doc,_.line).text).length==_.ch){var H=Ie(T,T.length,e.options.tabSize)-T.length;_=he(_.line,Math.max(0,Math.round((h-uu(e.display).left)/xs(e.display))-H))}return _}function Ti(e,n){if(n>=e.display.viewTo||(n-=e.display.viewFrom,n<0))return null;for(var s=e.display.view,i=0;i<s.length;i++)if(n-=s[i].size,n<0)return i}function ur(e,n,s,i){n==null&&(n=e.doc.first),s==null&&(s=e.doc.first+e.doc.size),i||(i=0);var a=e.display;if(i&&s<a.viewTo&&(a.updateLineNumbers==null||a.updateLineNumbers>n)&&(a.updateLineNumbers=n),e.curOp.viewChanged=!0,n>=a.viewTo)Yn&&Ea(e.doc,n)<a.viewTo&&Xi(e);else if(s<=a.viewFrom)Yn&&ze(e.doc,s+i)>a.viewFrom?Xi(e):(a.viewFrom+=i,a.viewTo+=i);else if(n<=a.viewFrom&&s>=a.viewTo)Xi(e);else if(n<=a.viewFrom){var h=Eo(e,s,s+i,1);h?(a.view=a.view.slice(h.index),a.viewFrom=h.lineN,a.viewTo+=i):Xi(e)}else if(s>=a.viewTo){var v=Eo(e,n,n,-1);v?(a.view=a.view.slice(0,v.index),a.viewTo=v.lineN):Xi(e)}else{var b=Eo(e,n,n,-1),_=Eo(e,s,s+i,1);b&&_?(a.view=a.view.slice(0,b.index).concat(ml(e,b.lineN,_.lineN)).concat(a.view.slice(_.index)),a.viewTo+=i):Xi(e)}var T=a.externalMeasured;T&&(s<T.lineN?T.lineN+=i:n<T.lineN+T.size&&(a.externalMeasured=null))}function Ji(e,n,s){e.curOp.viewChanged=!0;var i=e.display,a=e.display.externalMeasured;if(a&&n>=a.lineN&&n<a.lineN+a.size&&(i.externalMeasured=null),!(n<i.viewFrom||n>=i.viewTo)){var h=i.view[Ti(e,n)];if(h.node!=null){var v=h.changes||(h.changes=[]);Ve(v,s)==-1&&v.push(s)}}}function Xi(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function Eo(e,n,s,i){var a=Ti(e,n),h,v=e.display.view;if(!Yn||s==e.doc.first+e.doc.size)return{index:a,lineN:s};for(var b=e.display.viewFrom,_=0;_<a;_++)b+=v[_].size;if(b!=n){if(i>0){if(a==v.length-1)return null;h=b+v[a].size-n,a++}else h=b-n;n+=h,s+=h}for(;Ea(e.doc,s)!=s;){if(a==(i<0?0:v.length-1))return null;s+=i*v[a-(i<0?1:0)].size,a+=i}return{index:a,lineN:s}}function Fc(e,n,s){var i=e.display,a=i.view;a.length==0||n>=i.viewTo||s<=i.viewFrom?(i.view=ml(e,n,s),i.viewFrom=n):(i.viewFrom>n?i.view=ml(e,n,i.viewFrom).concat(i.view):i.viewFrom<n&&(i.view=i.view.slice(Ti(e,n))),i.viewFrom=n,i.viewTo<s?i.view=i.view.concat(ml(e,i.viewTo,s)):i.viewTo>s&&(i.view=i.view.slice(0,Ti(e,s)))),i.viewTo=s}function yu(e){for(var n=e.display.view,s=0,i=0;i<n.length;i++){var a=n[i];!a.hidden&&(!a.node||a.changes)&&++s}return s}function Qr(e){e.display.input.showSelection(e.display.input.prepareSelection())}function _l(e,n){n===void 0&&(n=!0);var s=e.doc,i={},a=i.cursors=document.createDocumentFragment(),h=i.selection=document.createDocumentFragment(),v=e.options.$customCursor;v&&(n=!0);for(var b=0;b<s.sel.ranges.length;b++)if(!(!n&&b==s.sel.primIndex)){var _=s.sel.ranges[b];if(!(_.from().line>=e.display.viewTo||_.to().line<e.display.viewFrom)){var T=_.empty();if(v){var H=v(e,_);H&&Po(e,H,a)}else(T||e.options.showCursorWhenSelecting)&&Po(e,_.head,a);T||gp(e,_,h)}}return i}function Po(e,n,s){var i=Sn(e,n,"div",null,null,!e.options.singleCursorHeightPerLine),a=s.appendChild(P("div"," ","CodeMirror-cursor"));if(a.style.left=i.left+"px",a.style.top=i.top+"px",a.style.height=Math.max(0,i.bottom-i.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var h=bl(e,n,"div",null,null),v=h.right-h.left;a.style.width=(v>0?v:e.defaultCharWidth())+"px"}if(i.other){var b=s.appendChild(P("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));b.style.display="",b.style.left=i.other.left+"px",b.style.top=i.other.top+"px",b.style.height=(i.other.bottom-i.other.top)*.85+"px"}}function Cl(e,n){return e.top-n.top||e.left-n.left}function gp(e,n,s){var i=e.display,a=e.doc,h=document.createDocumentFragment(),v=uu(e.display),b=v.left,_=Math.max(i.sizerWidth,ys(e)-i.sizer.offsetLeft)-v.right,T=a.direction=="ltr";function H(Me,Je,ct,Ze){Je<0&&(Je=0),Je=Math.round(Je),Ze=Math.round(Ze),h.appendChild(P("div",null,"CodeMirror-selected","position: absolute; left: "+Me+`px;
                             top: `+Je+"px; width: "+(ct??_-Me)+`px;
                             height: `+(Ze-Je)+"px"))}function Y(Me,Je,ct){var Ze=Qe(a,Me),_t=Ze.text.length,Tt,Un;function rn(wn,kr){return bl(e,he(Me,wn),"div",Ze,kr)}function wr(wn,kr,Cn){var kn=gu(e,Ze,null,wn),It=kr=="ltr"==(Cn=="after")?"left":"right",ht=Cn=="after"?kn.begin:kn.end-(/\s/.test(Ze.text.charAt(kn.end-1))?2:1);return rn(ht,It)[It]}var pr=St(Ze,a.direction);return Zn(pr,Je||0,ct??_t,function(wn,kr,Cn,kn){var It=Cn=="ltr",ht=rn(wn,It?"left":"right"),Ot=rn(kr-1,It?"right":"left"),sn=Je==null&&wn==0,cn=ct==null&&kr==_t,qt=kn==0,Sr=!pr||kn==pr.length-1;if(Ot.top-ht.top<=3){var Nt=(T?sn:cn)&&qt,ha=(T?cn:sn)&&Sr,_r=Nt?b:(It?ht:Ot).left,Di=ha?_:(It?Ot:ht).right;H(_r,ht.top,Di-_r,ht.bottom)}else{var is,Ln,qn,el;It?(is=T&&sn&&qt?b:ht.left,Ln=T?_:wr(wn,Cn,"before"),qn=T?b:wr(kr,Cn,"after"),el=T&&cn&&Sr?_:Ot.right):(is=T?wr(wn,Cn,"before"):b,Ln=!T&&sn&&qt?_:ht.right,qn=!T&&cn&&Sr?b:Ot.left,el=T?wr(kr,Cn,"after"):_),H(is,ht.top,Ln-is,ht.bottom),ht.bottom<Ot.top&&H(b,ht.bottom,null,Ot.top),H(qn,Ot.top,el-qn,Ot.bottom)}(!Tt||Cl(ht,Tt)<0)&&(Tt=ht),Cl(Ot,Tt)<0&&(Tt=Ot),(!Un||Cl(ht,Un)<0)&&(Un=ht),Cl(Ot,Un)<0&&(Un=Ot)}),{start:Tt,end:Un}}var ae=n.from(),re=n.to();if(ae.line==re.line)Y(ae.line,ae.ch,re.ch);else{var ve=Qe(a,ae.line),_e=Qe(a,re.line),Ae=xn(ve)==xn(_e),Ee=Y(ae.line,ae.ch,Ae?ve.text.length+1:null).end,He=Y(re.line,Ae?0:null,re.ch).start;Ae&&(Ee.top<He.top-2?(H(Ee.right,Ee.top,null,Ee.bottom),H(b,He.top,He.left,He.bottom)):H(Ee.right,Ee.top,He.left-Ee.right,Ee.bottom)),Ee.bottom<He.top&&H(b,Ee.bottom,null,He.top)}s.appendChild(h)}function $s(e){if(e.state.focused){var n=e.display;clearInterval(n.blinker);var s=!0;n.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?n.blinker=setInterval(function(){e.hasFocus()||Wt(e),n.cursorDiv.style.visibility=(s=!s)?"":"hidden"},e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(n.cursorDiv.style.visibility="hidden")}}function Wc(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||Tl(e))}function jl(e){e.state.delayingBlurEvent=!0,setTimeout(function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&Wt(e))},100)}function Tl(e,n){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),e.options.readOnly!="nocursor"&&(e.state.focused||(Dt(e,"focus",e,n),e.state.focused=!0,z(e.display.wrapper,"CodeMirror-focused"),!e.curOp&&e.display.selForContextMenu!=e.doc.sel&&(e.display.input.reset(),N&&setTimeout(function(){return e.display.input.reset(!0)},20)),e.display.input.receivedFocus()),$s(e))}function Wt(e,n){e.state.delayingBlurEvent||(e.state.focused&&(Dt(e,"blur",e,n),e.state.focused=!1,Fe(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout(function(){e.state.focused||(e.display.shift=!1)},150))}function Oa(e){for(var n=e.display,s=n.lineDiv.offsetTop,i=Math.max(0,n.scroller.getBoundingClientRect().top),a=n.lineDiv.getBoundingClientRect().top,h=0,v=0;v<n.view.length;v++){var b=n.view[v],_=e.options.lineWrapping,T=void 0,H=0;if(!b.hidden){if(a+=b.line.height,w&&S<8){var Y=b.node.offsetTop+b.node.offsetHeight;T=Y-s,s=Y}else{var ae=b.node.getBoundingClientRect();T=ae.bottom-ae.top,!_&&b.text.firstChild&&(H=b.text.firstChild.getBoundingClientRect().right-ae.left-1)}var re=b.line.height-T;if((re>.005||re<-.005)&&(a<i&&(h-=re),Mn(b.line,T),Lo(b.line),b.rest))for(var ve=0;ve<b.rest.length;ve++)Lo(b.rest[ve]);if(H>e.display.sizerWidth){var _e=Math.ceil(H/xs(e.display));_e>e.display.maxLineLength&&(e.display.maxLineLength=_e,e.display.maxLine=b.line,e.display.maxLineChanged=!0)}}}Math.abs(h)>2&&(n.scroller.scrollTop+=h)}function Lo(e){if(e.widgets)for(var n=0;n<e.widgets.length;++n){var s=e.widgets[n],i=s.node.parentNode;i&&(s.height=i.offsetHeight)}}function ws(e,n,s){var i=s&&s.top!=null?Math.max(0,s.top):e.scroller.scrollTop;i=Math.floor(i-Co(e));var a=s&&s.bottom!=null?s.bottom:i+e.wrapper.clientHeight,h=G(n,i),v=G(n,a);if(s&&s.ensure){var b=s.ensure.from.line,_=s.ensure.to.line;b<h?(h=b,v=G(n,de(Qe(n,b))+e.wrapper.clientHeight)):Math.min(_,n.lastLine())>=v&&(h=G(n,de(Qe(n,_))-e.wrapper.clientHeight),v=_)}return{from:h,to:Math.max(v,h+1)}}function Hc(e,n){if(!Yt(e,"scrollCursorIntoView")){var s=e.display,i=s.sizer.getBoundingClientRect(),a=null,h=s.wrapper.ownerDocument;if(n.top+i.top<0?a=!0:n.bottom+i.top>(h.defaultView.innerHeight||h.documentElement.clientHeight)&&(a=!1),a!=null&&!A){var v=P("div","​",null,`position: absolute;
                         top: `+(n.top-s.viewOffset-Co(e.display))+`px;
                         height: `+(n.bottom-n.top+pi(e)+s.barHeight)+`px;
                         left: `+n.left+"px; width: "+Math.max(2,n.right-n.left)+"px;");e.display.lineSpace.appendChild(v),v.scrollIntoView(a),e.display.lineSpace.removeChild(v)}}}function vu(e,n,s,i){i==null&&(i=0);var a;!e.options.lineWrapping&&n==s&&(s=n.sticky=="before"?he(n.line,n.ch+1,"before"):n,n=n.ch?he(n.line,n.sticky=="before"?n.ch-1:n.ch,"after"):n);for(var h=0;h<5;h++){var v=!1,b=Sn(e,n),_=!s||s==n?b:Sn(e,s);a={left:Math.min(b.left,_.left),top:Math.min(b.top,_.top)-i,right:Math.max(b.left,_.left),bottom:Math.max(b.bottom,_.bottom)+i};var T=Da(e,a),H=e.doc.scrollTop,Y=e.doc.scrollLeft;if(T.scrollTop!=null&&(Ss(e,T.scrollTop),Math.abs(e.doc.scrollTop-H)>1&&(v=!0)),T.scrollLeft!=null&&(Qi(e,T.scrollLeft),Math.abs(e.doc.scrollLeft-Y)>1&&(v=!0)),!v)break}return a}function Ao(e,n){var s=Da(e,n);s.scrollTop!=null&&Ss(e,s.scrollTop),s.scrollLeft!=null&&Qi(e,s.scrollLeft)}function Da(e,n){var s=e.display,i=ji(e.display);n.top<0&&(n.top=0);var a=e.curOp&&e.curOp.scrollTop!=null?e.curOp.scrollTop:s.scroller.scrollTop,h=vs(e),v={};n.bottom-n.top>h&&(n.bottom=n.top+h);var b=e.doc.height+gl(s),_=n.top<i,T=n.bottom>b-i;if(n.top<a)v.scrollTop=_?0:n.top;else if(n.bottom>a+h){var H=Math.min(n.top,(T?b:n.bottom)-h);H!=a&&(v.scrollTop=H)}var Y=e.options.fixedGutter?0:s.gutters.offsetWidth,ae=e.curOp&&e.curOp.scrollLeft!=null?e.curOp.scrollLeft:s.scroller.scrollLeft-Y,re=ys(e)-s.gutters.offsetWidth,ve=n.right-n.left>re;return ve&&(n.right=n.left+re),n.left<10?v.scrollLeft=0:n.left<ae?v.scrollLeft=Math.max(0,n.left+Y-(ve?0:10)):n.right>re+ae-3&&(v.scrollLeft=n.right+(ve?0:10)-re),v}function ks(e,n){n!=null&&(Io(e),e.curOp.scrollTop=(e.curOp.scrollTop==null?e.doc.scrollTop:e.curOp.scrollTop)+n)}function Ks(e){Io(e);var n=e.getCursor();e.curOp.scrollToPos={from:n,to:n,margin:e.options.cursorScrollMargin}}function Ro(e,n,s){(n!=null||s!=null)&&Io(e),n!=null&&(e.curOp.scrollLeft=n),s!=null&&(e.curOp.scrollTop=s)}function yp(e,n){Io(e),e.curOp.scrollToPos=n}function Io(e){var n=e.curOp.scrollToPos;if(n){e.curOp.scrollToPos=null;var s=Aa(e,n.from),i=Aa(e,n.to);Oo(e,s,i,n.margin)}}function Oo(e,n,s,i){var a=Da(e,{left:Math.min(n.left,s.left),top:Math.min(n.top,s.top)-i,right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)+i});Ro(e,a.scrollLeft,a.scrollTop)}function Ss(e,n){Math.abs(e.doc.scrollTop-n)<2||(m||ts(e,{top:n}),Nl(e,n,!0),m&&ts(e),Vs(e,100))}function Nl(e,n,s){n=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,n)),!(e.display.scroller.scrollTop==n&&!s)&&(e.doc.scrollTop=n,e.display.scrollbars.setScrollTop(n),e.display.scroller.scrollTop!=n&&(e.display.scroller.scrollTop=n))}function Qi(e,n,s,i){n=Math.max(0,Math.min(n,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),!((s?n==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-n)<2)&&!i)&&(e.doc.scrollLeft=n,bu(e),e.display.scroller.scrollLeft!=n&&(e.display.scroller.scrollLeft=n),e.display.scrollbars.setScrollLeft(n))}function Gs(e){var n=e.display,s=n.gutters.offsetWidth,i=Math.round(e.doc.height+gl(e.display));return{clientHeight:n.scroller.clientHeight,viewHeight:n.wrapper.clientHeight,scrollWidth:n.scroller.scrollWidth,clientWidth:n.scroller.clientWidth,viewWidth:n.wrapper.clientWidth,barLeft:e.options.fixedGutter?s:0,docHeight:i,scrollHeight:i+pi(e)+n.barHeight,nativeBarWidth:n.nativeBarWidth,gutterWidth:s}}var Zi=function(e,n,s){this.cm=s;var i=this.vert=P("div",[P("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),a=this.horiz=P("div",[P("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");i.tabIndex=a.tabIndex=-1,e(i),e(a),it(i,"scroll",function(){i.clientHeight&&n(i.scrollTop,"vertical")}),it(a,"scroll",function(){a.clientWidth&&n(a.scrollLeft,"horizontal")}),this.checkedZeroWidth=!1,w&&S<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};Zi.prototype.update=function(e){var n=e.scrollWidth>e.clientWidth+1,s=e.scrollHeight>e.clientHeight+1,i=e.nativeBarWidth;if(s){this.vert.style.display="block",this.vert.style.bottom=n?i+"px":"0";var a=e.viewHeight-(n?i:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+a)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(n){this.horiz.style.display="block",this.horiz.style.right=s?i+"px":"0",this.horiz.style.left=e.barLeft+"px";var h=e.viewWidth-e.barLeft-(s?i:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+h)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(i==0&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:s?i:0,bottom:n?i:0}},Zi.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},Zi.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},Zi.prototype.zeroWidthHack=function(){var e=q&&!Z?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new nt,this.disableVert=new nt},Zi.prototype.enableZeroWidthBar=function(e,n,s){e.style.visibility="";function i(){var a=e.getBoundingClientRect(),h=s=="vert"?document.elementFromPoint(a.right-1,(a.top+a.bottom)/2):document.elementFromPoint((a.right+a.left)/2,a.bottom-1);h!=e?e.style.visibility="hidden":n.set(1e3,i)}n.set(1e3,i)},Zi.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var Do=function(){};Do.prototype.update=function(){return{bottom:0,right:0}},Do.prototype.setScrollLeft=function(){},Do.prototype.setScrollTop=function(){},Do.prototype.clear=function(){};function Ys(e,n){n||(n=Gs(e));var s=e.display.barWidth,i=e.display.barHeight;Bc(e,n);for(var a=0;a<4&&s!=e.display.barWidth||i!=e.display.barHeight;a++)s!=e.display.barWidth&&e.options.lineWrapping&&Oa(e),Bc(e,Gs(e)),s=e.display.barWidth,i=e.display.barHeight}function Bc(e,n){var s=e.display,i=s.scrollbars.update(n);s.sizer.style.paddingRight=(s.barWidth=i.right)+"px",s.sizer.style.paddingBottom=(s.barHeight=i.bottom)+"px",s.heightForcer.style.borderBottom=i.bottom+"px solid transparent",i.right&&i.bottom?(s.scrollbarFiller.style.display="block",s.scrollbarFiller.style.height=i.bottom+"px",s.scrollbarFiller.style.width=i.right+"px"):s.scrollbarFiller.style.display="",i.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(s.gutterFiller.style.display="block",s.gutterFiller.style.height=i.bottom+"px",s.gutterFiller.style.width=n.gutterWidth+"px"):s.gutterFiller.style.display=""}var Uc={native:Zi,null:Do};function El(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&Fe(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new Uc[e.options.scrollbarStyle](function(n){e.display.wrapper.insertBefore(n,e.display.scrollbarFiller),it(n,"mousedown",function(){e.state.focused&&setTimeout(function(){return e.display.input.focus()},0)}),n.setAttribute("cm-not-content","true")},function(n,s){s=="horizontal"?Qi(e,n):Ss(e,n)},e),e.display.scrollbars.addClass&&z(e.display.wrapper,e.display.scrollbars.addClass)}var _s=0;function Cs(e){e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++_s,markArrays:null},Ec(e.curOp)}function Zr(e){var n=e.curOp;n&&ap(n,function(s){for(var i=0;i<s.ops.length;i++)s.ops[i].cm.curOp=null;Ni(s)})}function Ni(e){for(var n=e.ops,s=0;s<n.length;s++)Mo(n[s]);for(var i=0;i<n.length;i++)es(n[i]);for(var a=0;a<n.length;a++)xu(n[a]);for(var h=0;h<n.length;h++)vp(n[h]);for(var v=0;v<n.length;v++)xp(n[v])}function Mo(e){var n=e.cm,s=n.display;tn(n),e.updateMaxLine&&Ye(n),e.mustUpdate=e.viewChanged||e.forceUpdate||e.scrollTop!=null||e.scrollToPos&&(e.scrollToPos.from.line<s.viewFrom||e.scrollToPos.to.line>=s.viewTo)||s.maxLineChanged&&n.options.lineWrapping,e.update=e.mustUpdate&&new hi(n,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function es(e){e.updatedDisplay=e.mustUpdate&&Jn(e.cm,e.update)}function xu(e){var n=e.cm,s=n.display;e.updatedDisplay&&Oa(n),e.barMeasure=Gs(n),s.maxLineChanged&&!n.options.lineWrapping&&(e.adjustWidthTo=cu(n,s.maxLine,s.maxLine.text.length).left+3,n.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(s.scroller.clientWidth,s.sizer.offsetLeft+e.adjustWidthTo+pi(n)+n.display.barWidth),e.maxScrollLeft=Math.max(0,s.sizer.offsetLeft+e.adjustWidthTo-ys(n))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=s.input.prepareSelection())}function vp(e){var n=e.cm;e.adjustWidthTo!=null&&(n.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<n.doc.scrollLeft&&Qi(n,Math.min(n.display.scroller.scrollLeft,e.maxScrollLeft),!0),n.display.maxLineChanged=!1);var s=e.focus&&e.focus==D(Te(n));e.preparedSelection&&n.display.input.showSelection(e.preparedSelection,s),(e.updatedDisplay||e.startHeight!=n.doc.height)&&Ys(n,e.barMeasure),e.updatedDisplay&&Fa(n,e.barMeasure),e.selectionChanged&&$s(n),n.state.focused&&e.updateInput&&n.display.input.reset(e.typing),s&&Wc(e.cm)}function xp(e){var n=e.cm,s=n.display,i=n.doc;if(e.updatedDisplay&&yr(n,e.update),s.wheelStartX!=null&&(e.scrollTop!=null||e.scrollLeft!=null||e.scrollToPos)&&(s.wheelStartX=s.wheelStartY=null),e.scrollTop!=null&&Nl(n,e.scrollTop,e.forceScroll),e.scrollLeft!=null&&Qi(n,e.scrollLeft,!0,!0),e.scrollToPos){var a=vu(n,gt(i,e.scrollToPos.from),gt(i,e.scrollToPos.to),e.scrollToPos.margin);Hc(n,a)}var h=e.maybeHiddenMarkers,v=e.maybeUnhiddenMarkers;if(h)for(var b=0;b<h.length;++b)h[b].lines.length||Dt(h[b],"hide");if(v)for(var _=0;_<v.length;++_)v[_].lines.length&&Dt(v[_],"unhide");s.wrapper.offsetHeight&&(i.scrollTop=n.display.scroller.scrollTop),e.changeObjs&&Dt(n,"changes",n,e.changeObjs),e.update&&e.update.finish()}function En(e,n){if(e.curOp)return n();Cs(e);try{return n()}finally{Zr(e)}}function fn(e,n){return function(){if(e.curOp)return n.apply(e,arguments);Cs(e);try{return n.apply(e,arguments)}finally{Zr(e)}}}function _n(e){return function(){if(this.curOp)return e.apply(this,arguments);Cs(this);try{return e.apply(this,arguments)}finally{Zr(this)}}}function bn(e){return function(){var n=this.cm;if(!n||n.curOp)return e.apply(this,arguments);Cs(n);try{return e.apply(this,arguments)}finally{Zr(n)}}}function Vs(e,n){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(n,Oe(Ma,e))}function Ma(e){var n=e.doc;if(!(n.highlightFrontier>=e.display.viewTo)){var s=+new Date+e.options.workTime,i=Pt(e,n.highlightFrontier),a=[];n.iter(i.line,Math.min(n.first+n.size,e.display.viewTo+500),function(h){if(i.line>=e.display.viewFrom){var v=h.styles,b=h.text.length>e.options.maxHighlightLength?mt(n.mode,i.state):null,_=Sa(e,h,i,!0);b&&(i.state=b),h.styles=_.styles;var T=h.styleClasses,H=_.classes;H?h.styleClasses=H:T&&(h.styleClasses=null);for(var Y=!v||v.length!=h.styles.length||T!=H&&(!T||!H||T.bgClass!=H.bgClass||T.textClass!=H.textClass),ae=0;!Y&&ae<v.length;++ae)Y=v[ae]!=h.styles[ae];Y&&a.push(i.line),h.stateAfter=i.save(),i.nextLine()}else h.text.length<=e.options.maxHighlightLength&&_a(e,h.text,i),h.stateAfter=i.line%5==0?i.save():null,i.nextLine();if(+new Date>s)return Vs(e,e.options.workDelay),!0}),n.highlightFrontier=i.line,n.modeFrontier=Math.max(n.modeFrontier,i.line),a.length&&En(e,function(){for(var h=0;h<a.length;h++)Ji(e,a[h],"text")})}}var hi=function(e,n,s){var i=e.display;this.viewport=n,this.visible=ws(i,e.doc,n),this.editorIsHidden=!i.wrapper.offsetWidth,this.wrapperHeight=i.wrapper.clientHeight,this.wrapperWidth=i.wrapper.clientWidth,this.oldDisplayWidth=ys(e),this.force=s,this.dims=Sl(e),this.events=[]};hi.prototype.signal=function(e,n){In(e,n)&&this.events.push(arguments)},hi.prototype.finish=function(){for(var e=0;e<this.events.length;e++)Dt.apply(null,this.events[e])};function tn(e){var n=e.display;!n.scrollbarsClipped&&n.scroller.offsetWidth&&(n.nativeBarWidth=n.scroller.offsetWidth-n.scroller.clientWidth,n.heightForcer.style.height=pi(e)+"px",n.sizer.style.marginBottom=-n.nativeBarWidth+"px",n.sizer.style.borderRightWidth=pi(e)+"px",n.scrollbarsClipped=!0)}function Qt(e){if(e.hasFocus())return null;var n=D(Te(e));if(!n||!L(e.display.lineDiv,n))return null;var s={activeElt:n};if(window.getSelection){var i=Ne(e).getSelection();i.anchorNode&&i.extend&&L(e.display.lineDiv,i.anchorNode)&&(s.anchorNode=i.anchorNode,s.anchorOffset=i.anchorOffset,s.focusNode=i.focusNode,s.focusOffset=i.focusOffset)}return s}function js(e){if(!(!e||!e.activeElt||e.activeElt==D(Ue(e.activeElt)))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&L(document.body,e.anchorNode)&&L(document.body,e.focusNode))){var n=e.activeElt.ownerDocument,s=n.defaultView.getSelection(),i=n.createRange();i.setEnd(e.anchorNode,e.anchorOffset),i.collapse(!1),s.removeAllRanges(),s.addRange(i),s.extend(e.focusNode,e.focusOffset)}}function Jn(e,n){var s=e.display,i=e.doc;if(n.editorIsHidden)return Xi(e),!1;if(!n.force&&n.visible.from>=s.viewFrom&&n.visible.to<=s.viewTo&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo)&&s.renderedView==s.view&&yu(e)==0)return!1;wu(e)&&(Xi(e),n.dims=Sl(e));var a=i.first+i.size,h=Math.max(n.visible.from-e.options.viewportMargin,i.first),v=Math.min(a,n.visible.to+e.options.viewportMargin);s.viewFrom<h&&h-s.viewFrom<20&&(h=Math.max(i.first,s.viewFrom)),s.viewTo>v&&s.viewTo-v<20&&(v=Math.min(a,s.viewTo)),Yn&&(h=Ea(e.doc,h),v=ze(e.doc,v));var b=h!=s.viewFrom||v!=s.viewTo||s.lastWrapHeight!=n.wrapperHeight||s.lastWrapWidth!=n.wrapperWidth;Fc(e,h,v),s.viewOffset=de(Qe(e.doc,s.viewFrom)),e.display.mover.style.top=s.viewOffset+"px";var _=yu(e);if(!b&&_==0&&!n.force&&s.renderedView==s.view&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo))return!1;var T=Qt(e);return _>4&&(s.lineDiv.style.display="none"),za(e,s.updateLineNumbers,n.dims),_>4&&(s.lineDiv.style.display=""),s.renderedView=s.view,js(T),ne(s.cursorDiv),ne(s.selectionDiv),s.gutters.style.height=s.sizer.style.minHeight=0,b&&(s.lastWrapHeight=n.wrapperHeight,s.lastWrapWidth=n.wrapperWidth,Vs(e,400)),s.updateLineNumbers=null,!0}function yr(e,n){for(var s=n.viewport,i=!0;;i=!1){if(!i||!e.options.lineWrapping||n.oldDisplayWidth==ys(e)){if(s&&s.top!=null&&(s={top:Math.min(e.doc.height+gl(e.display)-vs(e),s.top)}),n.visible=ws(e.display,e.doc,s),n.visible.from>=e.display.viewFrom&&n.visible.to<=e.display.viewTo)break}else i&&(n.visible=ws(e.display,e.doc,s));if(!Jn(e,n))break;Oa(e);var a=Gs(e);Qr(e),Ys(e,a),Fa(e,a),n.force=!1}n.signal(e,"update",e),(e.display.viewFrom!=e.display.reportedViewFrom||e.display.viewTo!=e.display.reportedViewTo)&&(n.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function ts(e,n){var s=new hi(e,n);if(Jn(e,s)){Oa(e),yr(e,s);var i=Gs(e);Qr(e),Ys(e,i),Fa(e,i),s.finish()}}function za(e,n,s){var i=e.display,a=e.options.lineNumbers,h=i.lineDiv,v=h.firstChild;function b(ve){var _e=ve.nextSibling;return N&&q&&e.display.currentWheelTarget==ve?ve.style.display="none":ve.parentNode.removeChild(ve),_e}for(var _=i.view,T=i.viewFrom,H=0;H<_.length;H++){var Y=_[H];if(!Y.hidden)if(!Y.node||Y.node.parentNode!=h){var ae=cp(e,Y,T,s);h.insertBefore(ae,v)}else{for(;v!=Y.node;)v=b(v);var re=a&&n!=null&&n<=T&&Y.lineNumber;Y.changes&&(Ve(Y.changes,"gutter")>-1&&(re=!1),Pc(e,Y,T,s)),re&&(ne(Y.lineNumber),Y.lineNumber.appendChild(document.createTextNode(Pe(e.options,T)))),v=Y.node.nextSibling}T+=Y.size}for(;v;)v=b(v)}function cr(e){var n=e.gutters.offsetWidth;e.sizer.style.marginLeft=n+"px",zn(e,"gutterChanged",e)}function Fa(e,n){e.display.sizer.style.minHeight=n.docHeight+"px",e.display.heightForcer.style.top=n.docHeight+"px",e.display.gutters.style.height=n.docHeight+e.display.barHeight+pi(e)+"px"}function bu(e){var n=e.display,s=n.view;if(!(!n.alignWidgets&&(!n.gutters.firstChild||!e.options.fixedGutter))){for(var i=Ia(n)-n.scroller.scrollLeft+e.doc.scrollLeft,a=n.gutters.offsetWidth,h=i+"px",v=0;v<s.length;v++)if(!s[v].hidden){e.options.fixedGutter&&(s[v].gutter&&(s[v].gutter.style.left=h),s[v].gutterBackground&&(s[v].gutterBackground.style.left=h));var b=s[v].alignable;if(b)for(var _=0;_<b.length;_++)b[_].style.left=h}e.options.fixedGutter&&(n.gutters.style.left=i+a+"px")}}function wu(e){if(!e.options.lineNumbers)return!1;var n=e.doc,s=Pe(e.options,n.first+n.size-1),i=e.display;if(s.length!=i.lineNumChars){var a=i.measure.appendChild(P("div",[P("div",s)],"CodeMirror-linenumber CodeMirror-gutter-elt")),h=a.firstChild.offsetWidth,v=a.offsetWidth-h;return i.lineGutter.style.width="",i.lineNumInnerWidth=Math.max(h,i.lineGutter.offsetWidth-v)+1,i.lineNumWidth=i.lineNumInnerWidth+v,i.lineNumChars=i.lineNumInnerWidth?s.length:-1,i.lineGutter.style.width=i.lineNumWidth+"px",cr(e.display),!0}return!1}function Wa(e,n){for(var s=[],i=!1,a=0;a<e.length;a++){var h=e[a],v=null;if(typeof h!="string"&&(v=h.style,h=h.className),h=="CodeMirror-linenumbers")if(n)i=!0;else continue;s.push({className:h,style:v})}return n&&!i&&s.push({className:"CodeMirror-linenumbers",style:null}),s}function ku(e){var n=e.gutters,s=e.gutterSpecs;ne(n),e.lineGutter=null;for(var i=0;i<s.length;++i){var a=s[i],h=a.className,v=a.style,b=n.appendChild(P("div",null,"CodeMirror-gutter "+h));v&&(b.style.cssText=v),h=="CodeMirror-linenumbers"&&(e.lineGutter=b,b.style.width=(e.lineNumWidth||1)+"px")}n.style.display=s.length?"":"none",cr(e)}function Hr(e){ku(e.display),ur(e),bu(e)}function Pl(e,n,s,i){var a=this;this.input=s,a.scrollbarFiller=P("div",null,"CodeMirror-scrollbar-filler"),a.scrollbarFiller.setAttribute("cm-not-content","true"),a.gutterFiller=P("div",null,"CodeMirror-gutter-filler"),a.gutterFiller.setAttribute("cm-not-content","true"),a.lineDiv=ee("div",null,"CodeMirror-code"),a.selectionDiv=P("div",null,null,"position: relative; z-index: 1"),a.cursorDiv=P("div",null,"CodeMirror-cursors"),a.measure=P("div",null,"CodeMirror-measure"),a.lineMeasure=P("div",null,"CodeMirror-measure"),a.lineSpace=ee("div",[a.measure,a.lineMeasure,a.selectionDiv,a.cursorDiv,a.lineDiv],null,"position: relative; outline: none");var h=ee("div",[a.lineSpace],"CodeMirror-lines");a.mover=P("div",[h],null,"position: relative"),a.sizer=P("div",[a.mover],"CodeMirror-sizer"),a.sizerWidth=null,a.heightForcer=P("div",null,null,"position: absolute; height: "+zt+"px; width: 1px;"),a.gutters=P("div",null,"CodeMirror-gutters"),a.lineGutter=null,a.scroller=P("div",[a.sizer,a.heightForcer,a.gutters],"CodeMirror-scroll"),a.scroller.setAttribute("tabIndex","-1"),a.wrapper=P("div",[a.scrollbarFiller,a.gutterFiller,a.scroller],"CodeMirror"),j&&U===105&&(a.wrapper.style.clipPath="inset(0px)"),a.wrapper.setAttribute("translate","no"),w&&S<8&&(a.gutters.style.zIndex=-1,a.scroller.style.paddingRight=0),!N&&!(m&&K)&&(a.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(a.wrapper):e(a.wrapper)),a.viewFrom=a.viewTo=n.first,a.reportedViewFrom=a.reportedViewTo=n.first,a.view=[],a.renderedView=null,a.externalMeasured=null,a.viewOffset=0,a.lastWrapHeight=a.lastWrapWidth=0,a.updateLineNumbers=null,a.nativeBarWidth=a.barHeight=a.barWidth=0,a.scrollbarsClipped=!1,a.lineNumWidth=a.lineNumInnerWidth=a.lineNumChars=null,a.alignWidgets=!1,a.cachedCharWidth=a.cachedTextHeight=a.cachedPaddingH=null,a.maxLine=null,a.maxLineLength=0,a.maxLineChanged=!1,a.wheelDX=a.wheelDY=a.wheelStartX=a.wheelStartY=null,a.shift=!1,a.selForContextMenu=null,a.activeTouch=null,a.gutterSpecs=Wa(i.gutters,i.lineNumbers),ku(a),s.init(a)}var Ha=0,Ei=null;w?Ei=-.53:m?Ei=15:j?Ei=-.7:$&&(Ei=-1/3);function qc(e){var n=e.wheelDeltaX,s=e.wheelDeltaY;return n==null&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(n=e.detail),s==null&&e.detail&&e.axis==e.VERTICAL_AXIS?s=e.detail:s==null&&(s=e.wheelDelta),{x:n,y:s}}function Ts(e){var n=qc(e);return n.x*=Ei,n.y*=Ei,n}function Js(e,n){j&&U==102&&(e.display.chromeScrollHack==null?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout(function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""},100));var s=qc(n),i=s.x,a=s.y,h=Ei;n.deltaMode===0&&(i=n.deltaX,a=n.deltaY,h=1);var v=e.display,b=v.scroller,_=b.scrollWidth>b.clientWidth,T=b.scrollHeight>b.clientHeight;if(i&&_||a&&T){if(a&&q&&N){e:for(var H=n.target,Y=v.view;H!=b;H=H.parentNode)for(var ae=0;ae<Y.length;ae++)if(Y[ae].node==H){e.display.currentWheelTarget=H;break e}}if(i&&!m&&!W&&h!=null){a&&T&&Ss(e,Math.max(0,b.scrollTop+a*h)),Qi(e,Math.max(0,b.scrollLeft+i*h)),(!a||a&&T)&&Jt(n),v.wheelStartX=null;return}if(a&&h!=null){var re=a*h,ve=e.doc.scrollTop,_e=ve+v.wrapper.clientHeight;re<0?ve=Math.max(0,ve+re-50):_e=Math.min(e.doc.height,_e+re+50),ts(e,{top:ve,bottom:_e})}Ha<20&&n.deltaMode!==0&&(v.wheelStartX==null?(v.wheelStartX=b.scrollLeft,v.wheelStartY=b.scrollTop,v.wheelDX=i,v.wheelDY=a,setTimeout(function(){if(v.wheelStartX!=null){var Ae=b.scrollLeft-v.wheelStartX,Ee=b.scrollTop-v.wheelStartY,He=Ee&&v.wheelDY&&Ee/v.wheelDY||Ae&&v.wheelDX&&Ae/v.wheelDX;v.wheelStartX=v.wheelStartY=null,He&&(Ei=(Ei*Ha+He)/(Ha+1),++Ha)}},200)):(v.wheelDX+=i,v.wheelDY+=a))}}var Xn=function(e,n){this.ranges=e,this.primIndex=n};Xn.prototype.primary=function(){return this.ranges[this.primIndex]},Xn.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var n=0;n<this.ranges.length;n++){var s=this.ranges[n],i=e.ranges[n];if(!jt(s.anchor,i.anchor)||!jt(s.head,i.head))return!1}return!0},Xn.prototype.deepCopy=function(){for(var e=[],n=0;n<this.ranges.length;n++)e[n]=new Lt(Ut(this.ranges[n].anchor),Ut(this.ranges[n].head));return new Xn(e,this.primIndex)},Xn.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},Xn.prototype.contains=function(e,n){n||(n=e);for(var s=0;s<this.ranges.length;s++){var i=this.ranges[s];if(qe(n,i.from())>=0&&qe(e,i.to())<=0)return s}return-1};var Lt=function(e,n){this.anchor=e,this.head=n};Lt.prototype.from=function(){return Fr(this.anchor,this.head)},Lt.prototype.to=function(){return hn(this.anchor,this.head)},Lt.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch};function Er(e,n,s){var i=e&&e.options.selectionsMayTouch,a=n[s];n.sort(function(ae,re){return qe(ae.from(),re.from())}),s=Ve(n,a);for(var h=1;h<n.length;h++){var v=n[h],b=n[h-1],_=qe(b.to(),v.from());if(i&&!v.empty()?_>0:_>=0){var T=Fr(b.from(),v.from()),H=hn(b.to(),v.to()),Y=b.empty()?v.from()==v.head:b.from()==b.head;h<=s&&--s,n.splice(--h,2,new Lt(Y?H:T,Y?T:H))}}return new Xn(n,s)}function Fn(e,n){return new Xn([new Lt(e,n||e)],0)}function Wn(e){return e.text?he(e.from.line+e.text.length-1,We(e.text).length+(e.text.length==1?e.from.ch:0)):e.to}function Ns(e,n){if(qe(e,n.from)<0)return e;if(qe(e,n.to)<=0)return Wn(n);var s=e.line+n.text.length-(n.to.line-n.from.line)-1,i=e.ch;return e.line==n.to.line&&(i+=Wn(n).ch-n.to.ch),he(s,i)}function fi(e,n){for(var s=[],i=0;i<e.sel.ranges.length;i++){var a=e.sel.ranges[i];s.push(new Lt(Ns(a.anchor,n),Ns(a.head,n)))}return Er(e.cm,s,e.sel.primIndex)}function Pi(e,n,s){return e.line==n.line?he(s.line,e.ch-n.ch+s.ch):he(s.line+(e.line-n.line),e.ch)}function Xs(e,n,s){for(var i=[],a=he(e.first,0),h=a,v=0;v<n.length;v++){var b=n[v],_=Pi(b.from,a,h),T=Pi(Wn(b),a,h);if(a=b.to,h=T,s=="around"){var H=e.sel.ranges[v],Y=qe(H.head,H.anchor)<0;i[v]=new Lt(Y?T:_,Y?_:T)}else i[v]=new Lt(_,_)}return new Xn(i,e.sel.primIndex)}function Ll(e){e.doc.mode=jr(e.options,e.doc.modeOption),Qs(e)}function Qs(e){e.doc.iter(function(n){n.stateAfter&&(n.stateAfter=null),n.styles&&(n.styles=null)}),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,Vs(e,100),e.state.modeGen++,e.curOp&&ur(e)}function Al(e,n){return n.from.ch==0&&n.to.ch==0&&We(n.text)==""&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function vr(e,n,s,i){function a(He){return s?s[He]:null}function h(He,Me,Je){ft(He,Me,Je,i),zn(He,"change",He,n)}function v(He,Me){for(var Je=[],ct=He;ct<Me;++ct)Je.push(new rt(T[ct],a(ct),i));return Je}var b=n.from,_=n.to,T=n.text,H=Qe(e,b.line),Y=Qe(e,_.line),ae=We(T),re=a(T.length-1),ve=_.line-b.line;if(n.full)e.insert(0,v(0,T.length)),e.remove(T.length,e.size-T.length);else if(Al(e,n)){var _e=v(0,T.length-1);h(Y,Y.text,re),ve&&e.remove(b.line,ve),_e.length&&e.insert(b.line,_e)}else if(H==Y)if(T.length==1)h(H,H.text.slice(0,b.ch)+ae+H.text.slice(_.ch),re);else{var Ae=v(1,T.length-1);Ae.push(new rt(ae+H.text.slice(_.ch),re,i)),h(H,H.text.slice(0,b.ch)+T[0],a(0)),e.insert(b.line+1,Ae)}else if(T.length==1)h(H,H.text.slice(0,b.ch)+T[0]+Y.text.slice(_.ch),a(0)),e.remove(b.line+1,ve);else{h(H,H.text.slice(0,b.ch)+T[0],a(0)),h(Y,ae+Y.text.slice(_.ch),re);var Ee=v(1,T.length-1);ve>1&&e.remove(b.line+1,ve-1),e.insert(b.line+1,Ee)}zn(e,"change",e,n)}function Pn(e,n,s){function i(a,h,v){if(a.linked)for(var b=0;b<a.linked.length;++b){var _=a.linked[b];if(_.doc!=h){var T=v&&_.sharedHist;s&&!T||(n(_.doc,T),i(_.doc,a,T))}}}i(e,null,!0)}function nn(e,n){if(n.cm)throw new Error("This document is already in use.");e.doc=n,n.cm=e,No(e),Ll(e),ei(e),e.options.direction=n.direction,e.options.lineWrapping||Ye(e),e.options.mode=n.modeOption,ur(e)}function ei(e){(e.doc.direction=="rtl"?z:Fe)(e.display.lineDiv,"CodeMirror-rtl")}function $c(e){En(e,function(){ei(e),ur(e)})}function zo(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function Fo(e,n){var s={from:Ut(n.from),to:Wn(n),text:Tr(e,n.from,n.to)};return Yc(e,s,n.from.line,n.to.line+1),Pn(e,function(i){return Yc(i,s,n.from.line,n.to.line+1)},!0),s}function Rl(e){for(;e.length;){var n=We(e);if(n.ranges)e.pop();else break}}function Kc(e,n){if(n)return Rl(e.done),We(e.done);if(e.done.length&&!We(e.done).ranges)return We(e.done);if(e.done.length>1&&!e.done[e.done.length-2].ranges)return e.done.pop(),We(e.done)}function Wo(e,n,s,i){var a=e.history;a.undone.length=0;var h=+new Date,v,b;if((a.lastOp==i||a.lastOrigin==n.origin&&n.origin&&(n.origin.charAt(0)=="+"&&a.lastModTime>h-(e.cm?e.cm.options.historyEventDelay:500)||n.origin.charAt(0)=="*"))&&(v=Kc(a,a.lastOp==i)))b=We(v.changes),qe(n.from,n.to)==0&&qe(n.from,b.to)==0?b.to=Wn(n):v.changes.push(Fo(e,n));else{var _=We(a.done);for((!_||!_.ranges)&&Ua(e.sel,a.done),v={changes:[Fo(e,n)],generation:a.generation},a.done.push(v);a.done.length>a.undoDepth;)a.done.shift(),a.done[0].ranges||a.done.shift()}a.done.push(s),a.generation=++a.maxGeneration,a.lastModTime=a.lastSelTime=h,a.lastOp=a.lastSelOp=i,a.lastOrigin=a.lastSelOrigin=n.origin,b||Dt(e,"historyAdded")}function Gc(e,n,s,i){var a=n.charAt(0);return a=="*"||a=="+"&&s.ranges.length==i.ranges.length&&s.somethingSelected()==i.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}function Ba(e,n,s,i){var a=e.history,h=i&&i.origin;s==a.lastSelOp||h&&a.lastSelOrigin==h&&(a.lastModTime==a.lastSelTime&&a.lastOrigin==h||Gc(e,h,We(a.done),n))?a.done[a.done.length-1]=n:Ua(n,a.done),a.lastSelTime=+new Date,a.lastSelOrigin=h,a.lastSelOp=s,i&&i.clearRedo!==!1&&Rl(a.undone)}function Ua(e,n){var s=We(n);s&&s.ranges&&s.equals(e)||n.push(e)}function Yc(e,n,s,i){var a=n["spans_"+e.id],h=0;e.iter(Math.max(e.first,s),Math.min(e.first+e.size,i),function(v){v.markedSpans&&((a||(a=n["spans_"+e.id]={}))[h]=v.markedSpans),++h})}function Ho(e){if(!e)return null;for(var n,s=0;s<e.length;++s)e[s].marker.explicitlyCleared?n||(n=e.slice(0,s)):n&&n.push(e[s]);return n?n.length?n:null:e}function Il(e,n){var s=n["spans_"+e.id];if(!s)return null;for(var i=[],a=0;a<n.text.length;++a)i.push(Ho(s[a]));return i}function Su(e,n){var s=Il(e,n),i=fs(e,n);if(!s)return i;if(!i)return s;for(var a=0;a<s.length;++a){var h=s[a],v=i[a];if(h&&v)e:for(var b=0;b<v.length;++b){for(var _=v[b],T=0;T<h.length;++T)if(h[T].marker==_.marker)continue e;h.push(_)}else v&&(s[a]=v)}return s}function Zs(e,n,s){for(var i=[],a=0;a<e.length;++a){var h=e[a];if(h.ranges){i.push(s?Xn.prototype.deepCopy.call(h):h);continue}var v=h.changes,b=[];i.push({changes:b});for(var _=0;_<v.length;++_){var T=v[_],H=void 0;if(b.push({from:T.from,to:T.to,text:T.text}),n)for(var Y in T)(H=Y.match(/^spans_(\d+)$/))&&Ve(n,Number(H[1]))>-1&&(We(b)[Y]=T[Y],delete T[Y])}}return i}function Es(e,n,s,i){if(i){var a=e.anchor;if(s){var h=qe(n,a)<0;h!=qe(s,a)<0?(a=n,n=s):h!=qe(n,s)<0&&(n=s)}return new Lt(a,n)}else return new Lt(s||n,n)}function Bo(e,n,s,i,a){a==null&&(a=e.cm&&(e.cm.display.shift||e.extend)),Hn(e,new Xn([Es(e.sel.primary(),n,s,a)],0),i)}function Uo(e,n,s){for(var i=[],a=e.cm&&(e.cm.display.shift||e.extend),h=0;h<e.sel.ranges.length;h++)i[h]=Es(e.sel.ranges[h],n[h],null,a);var v=Er(e.cm,i,e.sel.primIndex);Hn(e,v,s)}function qa(e,n,s,i){var a=e.sel.ranges.slice(0);a[n]=s,Hn(e,Er(e.cm,a,e.sel.primIndex),i)}function ea(e,n,s,i){Hn(e,Fn(n,s),i)}function _u(e,n,s){var i={ranges:n.ranges,update:function(a){this.ranges=[];for(var h=0;h<a.length;h++)this.ranges[h]=new Lt(gt(e,a[h].anchor),gt(e,a[h].head))},origin:s&&s.origin};return Dt(e,"beforeSelectionChange",e,i),e.cm&&Dt(e.cm,"beforeSelectionChange",e.cm,i),i.ranges!=n.ranges?Er(e.cm,i.ranges,i.ranges.length-1):n}function Ol(e,n,s){var i=e.history.done,a=We(i);a&&a.ranges?(i[i.length-1]=n,$a(e,n,s)):Hn(e,n,s)}function Hn(e,n,s){$a(e,n,s),Ba(e,e.sel,e.cm?e.cm.curOp.id:NaN,s)}function $a(e,n,s){(In(e,"beforeSelectionChange")||e.cm&&In(e.cm,"beforeSelectionChange"))&&(n=_u(e,n,s));var i=s&&s.bias||(qe(n.primary().head,e.sel.primary().head)<0?-1:1);ta(e,Ps(e,n,i,!0)),!(s&&s.scroll===!1)&&e.cm&&e.cm.getOption("readOnly")!="nocursor"&&Ks(e.cm)}function ta(e,n){n.equals(e.sel)||(e.sel=n,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,er(e.cm)),zn(e,"cursorActivity",e))}function Br(e){ta(e,Ps(e,e.sel,null,!1))}function Ps(e,n,s,i){for(var a,h=0;h<n.ranges.length;h++){var v=n.ranges[h],b=n.ranges.length==e.sel.ranges.length&&e.sel.ranges[h],_=qo(e,v.anchor,b&&b.anchor,s,i),T=v.head==v.anchor?_:qo(e,v.head,b&&b.head,s,i);(a||_!=v.anchor||T!=v.head)&&(a||(a=n.ranges.slice(0,h)),a[h]=new Lt(_,T))}return a?Er(e.cm,a,n.primIndex):n}function Ls(e,n,s,i,a){var h=Qe(e,n.line);if(h.markedSpans)for(var v=0;v<h.markedSpans.length;++v){var b=h.markedSpans[v],_=b.marker,T="selectLeft"in _?!_.selectLeft:_.inclusiveLeft,H="selectRight"in _?!_.selectRight:_.inclusiveRight;if((b.from==null||(T?b.from<=n.ch:b.from<n.ch))&&(b.to==null||(H?b.to>=n.ch:b.to>n.ch))){if(a&&(Dt(_,"beforeCursorEnter"),_.explicitlyCleared))if(h.markedSpans){--v;continue}else break;if(!_.atomic)continue;if(s){var Y=_.find(i<0?1:-1),ae=void 0;if((i<0?H:T)&&(Y=Li(e,Y,-i,Y&&Y.line==n.line?h:null)),Y&&Y.line==n.line&&(ae=qe(Y,s))&&(i<0?ae<0:ae>0))return Ls(e,Y,n,i,a)}var re=_.find(i<0?-1:1);return(i<0?T:H)&&(re=Li(e,re,i,re.line==n.line?h:null)),re?Ls(e,re,n,i,a):null}}return n}function qo(e,n,s,i,a){var h=i||1,v=Ls(e,n,s,h,a)||!a&&Ls(e,n,s,h,!0)||Ls(e,n,s,-h,a)||!a&&Ls(e,n,s,-h,!0);return v||(e.cantEdit=!0,he(e.first,0))}function Li(e,n,s,i){return s<0&&n.ch==0?n.line>e.first?gt(e,he(n.line-1)):null:s>0&&n.ch==(i||Qe(e,n.line)).text.length?n.line<e.first+e.size-1?he(n.line+1,0):null:new he(n.line,n.ch+s)}function ns(e){e.setSelection(he(e.firstLine(),0),he(e.lastLine()),Bt)}function Dl(e,n,s){var i={canceled:!1,from:n.from,to:n.to,text:n.text,origin:n.origin,cancel:function(){return i.canceled=!0}};return s&&(i.update=function(a,h,v,b){a&&(i.from=gt(e,a)),h&&(i.to=gt(e,h)),v&&(i.text=v),b!==void 0&&(i.origin=b)}),Dt(e,"beforeChange",e,i),e.cm&&Dt(e.cm,"beforeChange",e.cm,i),i.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:i.from,to:i.to,text:i.text,origin:i.origin}}function na(e,n,s){if(e.cm){if(!e.cm.curOp)return fn(e.cm,na)(e,n,s);if(e.cm.state.suppressEdits)return}if(!((In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"))&&(n=Dl(e,n,!0),!n))){var i=li&&!s&&ru(e,n.from,n.to);if(i)for(var a=i.length-1;a>=0;--a)Ai(e,{from:i[a].from,to:i[a].to,text:a?[""]:n.text,origin:n.origin});else Ai(e,n)}}function Ai(e,n){if(!(n.text.length==1&&n.text[0]==""&&qe(n.from,n.to)==0)){var s=fi(e,n);Wo(e,n,s,e.cm?e.cm.curOp.id:NaN),Ka(e,n,s,fs(e,n));var i=[];Pn(e,function(a,h){!h&&Ve(i,a.history)==-1&&(Ya(a.history,n),i.push(a.history)),Ka(a,n,null,fs(a,n))})}}function mi(e,n,s){var i=e.cm&&e.cm.state.suppressEdits;if(!(i&&!s)){for(var a=e.history,h,v=e.sel,b=n=="undo"?a.done:a.undone,_=n=="undo"?a.undone:a.done,T=0;T<b.length&&(h=b[T],!(s?h.ranges&&!h.equals(e.sel):!h.ranges));T++);if(T!=b.length){for(a.lastOrigin=a.lastSelOrigin=null;;)if(h=b.pop(),h.ranges){if(Ua(h,_),s&&!h.equals(e.sel)){Hn(e,h,{clearRedo:!1});return}v=h}else if(i){b.push(h);return}else break;var H=[];Ua(v,_),_.push({changes:H,generation:a.generation}),a.generation=h.generation||++a.maxGeneration;for(var Y=In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"),ae=function(_e){var Ae=h.changes[_e];if(Ae.origin=n,Y&&!Dl(e,Ae,!1))return b.length=0,{};H.push(Fo(e,Ae));var Ee=_e?fi(e,Ae):We(b);Ka(e,Ae,Ee,Su(e,Ae)),!_e&&e.cm&&e.cm.scrollIntoView({from:Ae.from,to:Wn(Ae)});var He=[];Pn(e,function(Me,Je){!Je&&Ve(He,Me.history)==-1&&(Ya(Me.history,Ae),He.push(Me.history)),Ka(Me,Ae,null,Su(Me,Ae))})},re=h.changes.length-1;re>=0;--re){var ve=ae(re);if(ve)return ve.v}}}}function $o(e,n){if(n!=0&&(e.first+=n,e.sel=new Xn(Ge(e.sel.ranges,function(a){return new Lt(he(a.anchor.line+n,a.anchor.ch),he(a.head.line+n,a.head.ch))}),e.sel.primIndex),e.cm)){ur(e.cm,e.first,e.first-n,n);for(var s=e.cm.display,i=s.viewFrom;i<s.viewTo;i++)Ji(e.cm,i,"gutter")}}function Ka(e,n,s,i){if(e.cm&&!e.cm.curOp)return fn(e.cm,Ka)(e,n,s,i);if(n.to.line<e.first){$o(e,n.text.length-1-(n.to.line-n.from.line));return}if(!(n.from.line>e.lastLine())){if(n.from.line<e.first){var a=n.text.length-1-(e.first-n.from.line);$o(e,a),n={from:he(e.first,0),to:he(n.to.line+a,n.to.ch),text:[We(n.text)],origin:n.origin}}var h=e.lastLine();n.to.line>h&&(n={from:n.from,to:he(h,Qe(e,h).text.length),text:[n.text[0]],origin:n.origin}),n.removed=Tr(e,n.from,n.to),s||(s=fi(e,n)),e.cm?Ml(e.cm,n,i):vr(e,n,i),$a(e,s,Bt),e.cantEdit&&qo(e,he(e.firstLine(),0))&&(e.cantEdit=!1)}}function Ml(e,n,s){var i=e.doc,a=e.display,h=n.from,v=n.to,b=!1,_=h.line;e.options.lineWrapping||(_=E(xn(Qe(i,h.line))),i.iter(_,v.line+1,function(re){if(re==a.maxLine)return b=!0,!0})),i.sel.contains(n.from,n.to)>-1&&er(e),vr(i,n,s,qs(e)),e.options.lineWrapping||(i.iter(_,h.line+n.text.length,function(re){var ve=ke(re);ve>a.maxLineLength&&(a.maxLine=re,a.maxLineLength=ve,a.maxLineChanged=!0,b=!1)}),b&&(e.curOp.updateMaxLine=!0)),Vr(i,h.line),Vs(e,400);var T=n.text.length-(v.line-h.line)-1;n.full?ur(e):h.line==v.line&&n.text.length==1&&!Al(e.doc,n)?Ji(e,h.line,"text"):ur(e,h.line,v.line+1,T);var H=In(e,"changes"),Y=In(e,"change");if(Y||H){var ae={from:h,to:v,text:n.text,removed:n.removed,origin:n.origin};Y&&zn(e,"change",e,ae),H&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(ae)}e.display.selForContextMenu=null}function ra(e,n,s,i,a){var h;i||(i=s),qe(i,s)<0&&(h=[i,s],s=h[0],i=h[1]),typeof n=="string"&&(n=e.splitLines(n)),na(e,{from:s,to:i,text:n,origin:a})}function Ga(e,n,s,i){s<e.line?e.line+=i:n<e.line&&(e.line=n,e.ch=0)}function gi(e,n,s,i){for(var a=0;a<e.length;++a){var h=e[a],v=!0;if(h.ranges){h.copied||(h=e[a]=h.deepCopy(),h.copied=!0);for(var b=0;b<h.ranges.length;b++)Ga(h.ranges[b].anchor,n,s,i),Ga(h.ranges[b].head,n,s,i);continue}for(var _=0;_<h.changes.length;++_){var T=h.changes[_];if(s<T.from.line)T.from=he(T.from.line+i,T.from.ch),T.to=he(T.to.line+i,T.to.ch);else if(n<=T.to.line){v=!1;break}}v||(e.splice(0,a+1),a=0)}}function Ya(e,n){var s=n.from.line,i=n.to.line,a=n.text.length-(i-s)-1;gi(e.done,s,i,a),gi(e.undone,s,i,a)}function rs(e,n,s,i){var a=n,h=n;return typeof n=="number"?h=Qe(e,cs(e,n)):a=E(n),a==null?null:(i(h,a)&&e.cm&&Ji(e.cm,a,s),h)}function yi(e){this.lines=e,this.parent=null;for(var n=0,s=0;s<e.length;++s)e[s].parent=this,n+=e[s].height;this.height=n}yi.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,n){for(var s=e,i=e+n;s<i;++s){var a=this.lines[s];this.height-=a.height,Ft(a),zn(a,"delete")}this.lines.splice(e,n)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,n,s){this.height+=s,this.lines=this.lines.slice(0,e).concat(n).concat(this.lines.slice(e));for(var i=0;i<n.length;++i)n[i].parent=this},iterN:function(e,n,s){for(var i=e+n;e<i;++e)if(s(this.lines[e]))return!0}};function ia(e){this.children=e;for(var n=0,s=0,i=0;i<e.length;++i){var a=e[i];n+=a.chunkSize(),s+=a.height,a.parent=this}this.size=n,this.height=s,this.parent=null}ia.prototype={chunkSize:function(){return this.size},removeInner:function(e,n){this.size-=n;for(var s=0;s<this.children.length;++s){var i=this.children[s],a=i.chunkSize();if(e<a){var h=Math.min(n,a-e),v=i.height;if(i.removeInner(e,h),this.height-=v-i.height,a==h&&(this.children.splice(s--,1),i.parent=null),(n-=h)==0)break;e=0}else e-=a}if(this.size-n<25&&(this.children.length>1||!(this.children[0]instanceof yi))){var b=[];this.collapse(b),this.children=[new yi(b)],this.children[0].parent=this}},collapse:function(e){for(var n=0;n<this.children.length;++n)this.children[n].collapse(e)},insertInner:function(e,n,s){this.size+=n.length,this.height+=s;for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<=h){if(a.insertInner(e,n,s),a.lines&&a.lines.length>50){for(var v=a.lines.length%25+25,b=v;b<a.lines.length;){var _=new yi(a.lines.slice(b,b+=25));a.height-=_.height,this.children.splice(++i,0,_),_.parent=this}a.lines=a.lines.slice(0,v),this.maybeSpill()}break}e-=h}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var n=e.children.splice(e.children.length-5,5),s=new ia(n);if(e.parent){e.size-=s.size,e.height-=s.height;var a=Ve(e.parent.children,e);e.parent.children.splice(a+1,0,s)}else{var i=new ia(e.children);i.parent=e,e.children=[i,s],e=i}s.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,n,s){for(var i=0;i<this.children.length;++i){var a=this.children[i],h=a.chunkSize();if(e<h){var v=Math.min(n,h-e);if(a.iterN(e,v,s))return!0;if((n-=v)==0)break;e=0}else e-=h}}};var Ri=function(e,n,s){if(s)for(var i in s)s.hasOwnProperty(i)&&(this[i]=s[i]);this.doc=e,this.node=n};Ri.prototype.clear=function(){var e=this.doc.cm,n=this.line.widgets,s=this.line,i=E(s);if(!(i==null||!n)){for(var a=0;a<n.length;++a)n[a]==this&&n.splice(a--,1);n.length||(s.widgets=null);var h=Gi(this);Mn(s,Math.max(0,s.height-h)),e&&(En(e,function(){Cu(e,s,-h),Ji(e,i,"widget")}),zn(e,"lineWidgetCleared",e,this,i))}},Ri.prototype.changed=function(){var e=this,n=this.height,s=this.doc.cm,i=this.line;this.height=null;var a=Gi(this)-n;a&&(R(this.doc,i)||Mn(i,i.height+a),s&&En(s,function(){s.curOp.forceUpdate=!0,Cu(s,i,a),zn(s,"lineWidgetChanged",s,e,E(i))}))},yn(Ri);function Cu(e,n,s){de(n)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&ks(e,s)}function ju(e,n,s,i){var a=new Ri(e,s,i),h=e.cm;return h&&a.noHScroll&&(h.display.alignWidgets=!0),rs(e,n,"widget",function(v){var b=v.widgets||(v.widgets=[]);if(a.insertAt==null?b.push(a):b.splice(Math.min(b.length,Math.max(0,a.insertAt)),0,a),a.line=v,h&&!R(e,v)){var _=de(v)<e.scrollTop;Mn(v,v.height+Gi(a)),_&&ks(h,a.height),h.curOp.forceUpdate=!0}return!0}),h&&zn(h,"lineWidgetAdded",h,a,typeof n=="number"?n:E(n)),a}var un=0,vi=function(e,n){this.lines=[],this.type=n,this.doc=e,this.id=++un};vi.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,n=e&&!e.curOp;if(n&&Cs(e),In(this,"clear")){var s=this.find();s&&zn(this,"clear",s.from,s.to)}for(var i=null,a=null,h=0;h<this.lines.length;++h){var v=this.lines[h],b=hs(v.markedSpans,this);e&&!this.collapsed?Ji(e,E(v),"text"):e&&(b.to!=null&&(a=E(v)),b.from!=null&&(i=E(v))),v.markedSpans=qi(v.markedSpans,b),b.from==null&&this.collapsed&&!R(this.doc,v)&&e&&Mn(v,ji(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var _=0;_<this.lines.length;++_){var T=xn(this.lines[_]),H=ke(T);H>e.display.maxLineLength&&(e.display.maxLine=T,e.display.maxLineLength=H,e.display.maxLineChanged=!0)}i!=null&&e&&this.collapsed&&ur(e,i,a+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&Br(e.doc)),e&&zn(e,"markerCleared",e,this,i,a),n&&Zr(e),this.parent&&this.parent.clear()}},vi.prototype.find=function(e,n){e==null&&this.type=="bookmark"&&(e=1);for(var s,i,a=0;a<this.lines.length;++a){var h=this.lines[a],v=hs(h.markedSpans,this);if(v.from!=null&&(s=he(n?h:E(h),v.from),e==-1))return s;if(v.to!=null&&(i=he(n?h:E(h),v.to),e==1))return i}return s&&{from:s,to:i}},vi.prototype.changed=function(){var e=this,n=this.find(-1,!0),s=this,i=this.doc.cm;!n||!i||En(i,function(){var a=n.line,h=E(n.line),v=yl(i,h);if(v&&(vl(v),i.curOp.selectionChanged=i.curOp.forceUpdate=!0),i.curOp.updateMaxLine=!0,!R(s.doc,a)&&s.height!=null){var b=s.height;s.height=null;var _=Gi(s)-b;_&&Mn(a,a.height+_)}zn(i,"markerChanged",i,e)})},vi.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(!n.maybeHiddenMarkers||Ve(n.maybeHiddenMarkers,this)==-1)&&(n.maybeUnhiddenMarkers||(n.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},vi.prototype.detachLine=function(e){if(this.lines.splice(Ve(this.lines,e),1),!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(n.maybeHiddenMarkers||(n.maybeHiddenMarkers=[])).push(this)}},yn(vi);function As(e,n,s,i,a){if(i&&i.shared)return zl(e,n,s,i,a);if(e.cm&&!e.cm.curOp)return fn(e.cm,As)(e,n,s,i,a);var h=new vi(e,a),v=qe(n,s);if(i&&$e(i,h,!1),v>0||v==0&&h.clearWhenEmpty!==!1)return h;if(h.replacedWith&&(h.collapsed=!0,h.widgetNode=ee("span",[h.replacedWith],"CodeMirror-widget"),i.handleMouseEvents||h.widgetNode.setAttribute("cm-ignore-events","true"),i.insertLeft&&(h.widgetNode.insertLeft=!0)),h.collapsed){if(ko(e,n.line,n,s,h)||n.line!=s.line&&ko(e,s.line,n,s,h))throw new Error("Inserting collapsed marker partially overlapping an existing one");Ui()}h.addToHistory&&Wo(e,{from:n,to:s,origin:"markText"},e.sel,NaN);var b=n.line,_=e.cm,T;if(e.iter(b,s.line+1,function(Y){_&&h.collapsed&&!_.options.lineWrapping&&xn(Y)==_.display.maxLine&&(T=!0),h.collapsed&&b!=n.line&&Mn(Y,0),ui(Y,new ar(h,b==n.line?n.ch:null,b==s.line?s.ch:null),e.cm&&e.cm.curOp),++b}),h.collapsed&&e.iter(n.line,s.line+1,function(Y){R(e,Y)&&Mn(Y,0)}),h.clearOnEnter&&it(h,"beforeCursorEnter",function(){return h.clear()}),h.readOnly&&(Hs(),(e.history.done.length||e.history.undone.length)&&e.clearHistory()),h.collapsed&&(h.id=++un,h.atomic=!0),_){if(T&&(_.curOp.updateMaxLine=!0),h.collapsed)ur(_,n.line,s.line+1);else if(h.className||h.startStyle||h.endStyle||h.css||h.attributes||h.title)for(var H=n.line;H<=s.line;H++)Ji(_,H,"text");h.atomic&&Br(_.doc),zn(_,"markerAdded",_,h)}return h}var sa=function(e,n){this.markers=e,this.primary=n;for(var s=0;s<e.length;++s)e[s].parent=this};sa.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();zn(this,"clear")}},sa.prototype.find=function(e,n){return this.primary.find(e,n)},yn(sa);function zl(e,n,s,i,a){i=$e(i),i.shared=!1;var h=[As(e,n,s,i,a)],v=h[0],b=i.widgetNode;return Pn(e,function(_){b&&(i.widgetNode=b.cloneNode(!0)),h.push(As(_,gt(_,n),gt(_,s),i,a));for(var T=0;T<_.linked.length;++T)if(_.linked[T].isParent)return;v=We(h)}),new sa(h,v)}function Fl(e){return e.findMarks(he(e.first,0),e.clipPos(he(e.lastLine())),function(n){return n.parent})}function aa(e,n){for(var s=0;s<n.length;s++){var i=n[s],a=i.find(),h=e.clipPos(a.from),v=e.clipPos(a.to);if(qe(h,v)){var b=As(e,h,v,i.primary,i.primary.type);i.markers.push(b),b.parent=i}}}function mn(e){for(var n=function(i){var a=e[i],h=[a.primary.doc];Pn(a.primary.doc,function(_){return h.push(_)});for(var v=0;v<a.markers.length;v++){var b=a.markers[v];Ve(h,b.doc)==-1&&(b.parent=null,a.markers.splice(v--,1))}},s=0;s<e.length;s++)n(s)}var Bn=0,At=function(e,n,s,i,a){if(!(this instanceof At))return new At(e,n,s,i,a);s==null&&(s=0),ia.call(this,[new yi([new rt("",null)])]),this.first=s,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=s;var h=he(s,0);this.sel=Fn(h),this.history=new zo(null),this.id=++Bn,this.modeOption=n,this.lineSep=i,this.direction=a=="rtl"?"rtl":"ltr",this.extend=!1,typeof e=="string"&&(e=this.splitLines(e)),vr(this,{from:h,to:h,text:e}),Hn(this,Fn(h),Bt)};At.prototype=ge(ia.prototype,{constructor:At,iter:function(e,n,s){s?this.iterN(e-this.first,n-e,s):this.iterN(this.first,this.first+this.size,e)},insert:function(e,n){for(var s=0,i=0;i<n.length;++i)s+=n[i].height;this.insertInner(e-this.first,n,s)},remove:function(e,n){this.removeInner(e-this.first,n)},getValue:function(e){var n=Wi(this,this.first,this.first+this.size);return e===!1?n:n.join(e||this.lineSeparator())},setValue:bn(function(e){var n=he(this.first,0),s=this.first+this.size-1;na(this,{from:n,to:he(s,Qe(this,s).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Ro(this.cm,0,0),Hn(this,Fn(n),Bt)}),replaceRange:function(e,n,s,i){n=gt(this,n),s=s?gt(this,s):n,ra(this,e,n,s,i)},getRange:function(e,n,s){var i=Tr(this,gt(this,e),gt(this,n));return s===!1?i:s===""?i.join(""):i.join(s||this.lineSeparator())},getLine:function(e){var n=this.getLineHandle(e);return n&&n.text},getLineHandle:function(e){if(xe(this,e))return Qe(this,e)},getLineNumber:function(e){return E(e)},getLineHandleVisualStart:function(e){return typeof e=="number"&&(e=Qe(this,e)),xn(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return gt(this,e)},getCursor:function(e){var n=this.sel.primary(),s;return e==null||e=="head"?s=n.head:e=="anchor"?s=n.anchor:e=="end"||e=="to"||e===!1?s=n.to():s=n.from(),s},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:bn(function(e,n,s){ea(this,gt(this,typeof e=="number"?he(e,n||0):e),null,s)}),setSelection:bn(function(e,n,s){ea(this,gt(this,e),gt(this,n||e),s)}),extendSelection:bn(function(e,n,s){Bo(this,gt(this,e),n&&gt(this,n),s)}),extendSelections:bn(function(e,n){Uo(this,yo(this,e),n)}),extendSelectionsBy:bn(function(e,n){var s=Ge(this.sel.ranges,e);Uo(this,yo(this,s),n)}),setSelections:bn(function(e,n,s){if(e.length){for(var i=[],a=0;a<e.length;a++)i[a]=new Lt(gt(this,e[a].anchor),gt(this,e[a].head||e[a].anchor));n==null&&(n=Math.min(e.length-1,this.sel.primIndex)),Hn(this,Er(this.cm,i,n),s)}}),addSelection:bn(function(e,n,s){var i=this.sel.ranges.slice(0);i.push(new Lt(gt(this,e),gt(this,n||e))),Hn(this,Er(this.cm,i,i.length-1),s)}),getSelection:function(e){for(var n=this.sel.ranges,s,i=0;i<n.length;i++){var a=Tr(this,n[i].from(),n[i].to());s=s?s.concat(a):a}return e===!1?s:s.join(e||this.lineSeparator())},getSelections:function(e){for(var n=[],s=this.sel.ranges,i=0;i<s.length;i++){var a=Tr(this,s[i].from(),s[i].to());e!==!1&&(a=a.join(e||this.lineSeparator())),n[i]=a}return n},replaceSelection:function(e,n,s){for(var i=[],a=0;a<this.sel.ranges.length;a++)i[a]=e;this.replaceSelections(i,n,s||"+input")},replaceSelections:bn(function(e,n,s){for(var i=[],a=this.sel,h=0;h<a.ranges.length;h++){var v=a.ranges[h];i[h]={from:v.from(),to:v.to(),text:this.splitLines(e[h]),origin:s}}for(var b=n&&n!="end"&&Xs(this,i,n),_=i.length-1;_>=0;_--)na(this,i[_]);b?Ol(this,b):this.cm&&Ks(this.cm)}),undo:bn(function(){mi(this,"undo")}),redo:bn(function(){mi(this,"redo")}),undoSelection:bn(function(){mi(this,"undo",!0)}),redoSelection:bn(function(){mi(this,"redo",!0)}),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,n=0,s=0,i=0;i<e.done.length;i++)e.done[i].ranges||++n;for(var a=0;a<e.undone.length;a++)e.undone[a].ranges||++s;return{undo:n,redo:s}},clearHistory:function(){var e=this;this.history=new zo(this.history),Pn(this,function(n){return n.history=e.history},!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Zs(this.history.done),undone:Zs(this.history.undone)}},setHistory:function(e){var n=this.history=new zo(this.history);n.done=Zs(e.done.slice(0),null,!0),n.undone=Zs(e.undone.slice(0),null,!0)},setGutterMarker:bn(function(e,n,s){return rs(this,e,"gutter",function(i){var a=i.gutterMarkers||(i.gutterMarkers={});return a[n]=s,!s&&tt(a)&&(i.gutterMarkers=null),!0})}),clearGutter:bn(function(e){var n=this;this.iter(function(s){s.gutterMarkers&&s.gutterMarkers[e]&&rs(n,s,"gutter",function(){return s.gutterMarkers[e]=null,tt(s.gutterMarkers)&&(s.gutterMarkers=null),!0})})}),lineInfo:function(e){var n;if(typeof e=="number"){if(!xe(this,e)||(n=e,e=Qe(this,e),!e))return null}else if(n=E(e),n==null)return null;return{line:n,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:bn(function(e,n,s){return rs(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass";if(!i[a])i[a]=s;else{if(oe(s).test(i[a]))return!1;i[a]+=" "+s}return!0})}),removeLineClass:bn(function(e,n,s){return rs(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass",h=i[a];if(h)if(s==null)i[a]=null;else{var v=h.match(oe(s));if(!v)return!1;var b=v.index+v[0].length;i[a]=h.slice(0,v.index)+(!v.index||b==h.length?"":" ")+h.slice(b)||null}else return!1;return!0})}),addLineWidget:bn(function(e,n,s){return ju(this,e,n,s)}),removeLineWidget:function(e){e.clear()},markText:function(e,n,s){return As(this,gt(this,e),gt(this,n),s,s&&s.type||"range")},setBookmark:function(e,n){var s={replacedWith:n&&(n.nodeType==null?n.widget:n),insertLeft:n&&n.insertLeft,clearWhenEmpty:!1,shared:n&&n.shared,handleMouseEvents:n&&n.handleMouseEvents};return e=gt(this,e),As(this,e,e,s,"bookmark")},findMarksAt:function(e){e=gt(this,e);var n=[],s=Qe(this,e.line).markedSpans;if(s)for(var i=0;i<s.length;++i){var a=s[i];(a.from==null||a.from<=e.ch)&&(a.to==null||a.to>=e.ch)&&n.push(a.marker.parent||a.marker)}return n},findMarks:function(e,n,s){e=gt(this,e),n=gt(this,n);var i=[],a=e.line;return this.iter(e.line,n.line+1,function(h){var v=h.markedSpans;if(v)for(var b=0;b<v.length;b++){var _=v[b];!(_.to!=null&&a==e.line&&e.ch>=_.to||_.from==null&&a!=e.line||_.from!=null&&a==n.line&&_.from>=n.ch)&&(!s||s(_.marker))&&i.push(_.marker.parent||_.marker)}++a}),i},getAllMarks:function(){var e=[];return this.iter(function(n){var s=n.markedSpans;if(s)for(var i=0;i<s.length;++i)s[i].from!=null&&e.push(s[i].marker)}),e},posFromIndex:function(e){var n,s=this.first,i=this.lineSeparator().length;return this.iter(function(a){var h=a.text.length+i;if(h>e)return n=e,!0;e-=h,++s}),gt(this,he(s,n))},indexFromPos:function(e){e=gt(this,e);var n=e.ch;if(e.line<this.first||e.ch<0)return 0;var s=this.lineSeparator().length;return this.iter(this.first,e.line,function(i){n+=i.text.length+s}),n},copy:function(e){var n=new At(Wi(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return n.scrollTop=this.scrollTop,n.scrollLeft=this.scrollLeft,n.sel=this.sel,n.extend=!1,e&&(n.history.undoDepth=this.history.undoDepth,n.setHistory(this.getHistory())),n},linkedDoc:function(e){e||(e={});var n=this.first,s=this.first+this.size;e.from!=null&&e.from>n&&(n=e.from),e.to!=null&&e.to<s&&(s=e.to);var i=new At(Wi(this,n,s),e.mode||this.modeOption,n,this.lineSep,this.direction);return e.sharedHist&&(i.history=this.history),(this.linked||(this.linked=[])).push({doc:i,sharedHist:e.sharedHist}),i.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],aa(i,Fl(this)),i},unlinkDoc:function(e){if(e instanceof Zt&&(e=e.doc),this.linked)for(var n=0;n<this.linked.length;++n){var s=this.linked[n];if(s.doc==e){this.linked.splice(n,1),e.unlinkDoc(this),mn(Fl(this));break}}if(e.history==this.history){var i=[e.id];Pn(e,function(a){return i.push(a.id)},!0),e.history=new zo(null),e.history.done=Zs(this.history.done,i),e.history.undone=Zs(this.history.undone,i)}},iterLinkedDocs:function(e){Pn(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):On(e)},lineSeparator:function(){return this.lineSep||`
`},setDirection:bn(function(e){e!="rtl"&&(e="ltr"),e!=this.direction&&(this.direction=e,this.iter(function(n){return n.order=null}),this.cm&&$c(this.cm))})}),At.prototype.eachLine=At.prototype.iter;var Ko=0;function Go(e){var n=this;if(nr(n),!(Yt(n,e)||Yi(n.display,e))){Jt(e),w&&(Ko=+new Date);var s=bs(n,e,!0),i=e.dataTransfer.files;if(!(!s||n.isReadOnly()))if(i&&i.length&&window.FileReader&&window.File)for(var a=i.length,h=Array(a),v=0,b=function(){++v==a&&fn(n,function(){s=gt(n.doc,s);var re={from:s,to:s,text:n.doc.splitLines(h.filter(function(ve){return ve!=null}).join(n.doc.lineSeparator())),origin:"paste"};na(n.doc,re),Ol(n.doc,Fn(gt(n.doc,s),gt(n.doc,Wn(re))))})()},_=function(re,ve){if(n.options.allowDropFileTypes&&Ve(n.options.allowDropFileTypes,re.type)==-1){b();return}var _e=new FileReader;_e.onerror=function(){return b()},_e.onload=function(){var Ae=_e.result;if(/[\x00-\x08\x0e-\x1f]{2}/.test(Ae)){b();return}h[ve]=Ae,b()},_e.readAsText(re)},T=0;T<i.length;T++)_(i[T],T);else{if(n.state.draggingText&&n.doc.sel.contains(s)>-1){n.state.draggingText(e),setTimeout(function(){return n.display.input.focus()},20);return}try{var H=e.dataTransfer.getData("Text");if(H){var Y;if(n.state.draggingText&&!n.state.draggingText.copy&&(Y=n.listSelections()),$a(n.doc,Fn(s,s)),Y)for(var ae=0;ae<Y.length;++ae)ra(n.doc,"",Y[ae].anchor,Y[ae].head,"drag");n.replaceSelection(H,"around","paste"),n.display.input.focus()}}catch{}}}}function Yo(e,n){if(w&&(!e.state.draggingText||+new Date-Ko<100)){gr(n);return}if(!(Yt(e,n)||Yi(e.display,n))&&(n.dataTransfer.setData("Text",e.getSelection()),n.dataTransfer.effectAllowed="copyMove",n.dataTransfer.setDragImage&&!$)){var s=P("img",null,null,"position: fixed; left: 0; top: 0;");s.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",W&&(s.width=s.height=1,e.display.wrapper.appendChild(s),s._top=s.offsetTop),n.dataTransfer.setDragImage(s,0,0),W&&s.parentNode.removeChild(s)}}function bp(e,n){var s=bs(e,n);if(s){var i=document.createDocumentFragment();Po(e,s,i),e.display.dragCursor||(e.display.dragCursor=P("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),we(e.display.dragCursor,i)}}function nr(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function Wl(e){if(document.getElementsByClassName){for(var n=document.getElementsByClassName("CodeMirror"),s=[],i=0;i<n.length;i++){var a=n[i].CodeMirror;a&&s.push(a)}s.length&&s[0].operation(function(){for(var h=0;h<s.length;h++)e(s[h])})}}var Hl=!1;function Tu(){Hl||(Ii(),Hl=!0)}function Ii(){var e;it(window,"resize",function(){e==null&&(e=setTimeout(function(){e=null,Wl(ti)},100))}),it(window,"blur",function(){return Wl(Wt)})}function ti(e){var n=e.display;n.cachedCharWidth=n.cachedTextHeight=n.cachedPaddingH=null,n.scrollbarsClipped=!1,e.setSize()}for(var ni={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},oa=0;oa<10;oa++)ni[oa+48]=ni[oa+96]=String(oa);for(var Va=65;Va<=90;Va++)ni[Va]=String.fromCharCode(Va);for(var Ja=1;Ja<=12;Ja++)ni[Ja+111]=ni[Ja+63235]="F"+Ja;var Oi={};Oi.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},Oi.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},Oi.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},Oi.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},Oi.default=q?Oi.macDefault:Oi.pcDefault;function Vc(e){var n=e.split(/-(?!$)/);e=n[n.length-1];for(var s,i,a,h,v=0;v<n.length-1;v++){var b=n[v];if(/^(cmd|meta|m)$/i.test(b))h=!0;else if(/^a(lt)?$/i.test(b))s=!0;else if(/^(c|ctrl|control)$/i.test(b))i=!0;else if(/^s(hift)?$/i.test(b))a=!0;else throw new Error("Unrecognized modifier name: "+b)}return s&&(e="Alt-"+e),i&&(e="Ctrl-"+e),h&&(e="Cmd-"+e),a&&(e="Shift-"+e),e}function Jc(e){var n={};for(var s in e)if(e.hasOwnProperty(s)){var i=e[s];if(/^(name|fallthrough|(de|at)tach)$/.test(s))continue;if(i=="..."){delete e[s];continue}for(var a=Ge(s.split(" "),Vc),h=0;h<a.length;h++){var v=void 0,b=void 0;h==a.length-1?(b=a.join(" "),v=i):(b=a.slice(0,h+1).join(" "),v="...");var _=n[b];if(!_)n[b]=v;else if(_!=v)throw new Error("Inconsistent bindings for "+b)}delete e[s]}for(var T in n)e[T]=n[T];return e}function la(e,n,s,i){n=Rs(n);var a=n.call?n.call(e,i):n[e];if(a===!1)return"nothing";if(a==="...")return"multi";if(a!=null&&s(a))return"handled";if(n.fallthrough){if(Object.prototype.toString.call(n.fallthrough)!="[object Array]")return la(e,n.fallthrough,s,i);for(var h=0;h<n.fallthrough.length;h++){var v=la(e,n.fallthrough[h],s,i);if(v)return v}}}function Nu(e){var n=typeof e=="string"?e:ni[e.keyCode];return n=="Ctrl"||n=="Alt"||n=="Shift"||n=="Mod"}function Eu(e,n,s){var i=e;return n.altKey&&i!="Alt"&&(e="Alt-"+e),(Ce?n.metaKey:n.ctrlKey)&&i!="Ctrl"&&(e="Ctrl-"+e),(Ce?n.ctrlKey:n.metaKey)&&i!="Mod"&&(e="Cmd-"+e),!s&&n.shiftKey&&i!="Shift"&&(e="Shift-"+e),e}function Pu(e,n){if(W&&e.keyCode==34&&e.char)return!1;var s=ni[e.keyCode];return s==null||e.altGraphKey?!1:(e.keyCode==3&&e.code&&(s=e.code),Eu(s,e,n))}function Rs(e){return typeof e=="string"?Oi[e]:e}function ua(e,n){for(var s=e.doc.sel.ranges,i=[],a=0;a<s.length;a++){for(var h=n(s[a]);i.length&&qe(h.from,We(i).to)<=0;){var v=i.pop();if(qe(v.from,h.from)<0){h.from=v.from;break}}i.push(h)}En(e,function(){for(var b=i.length-1;b>=0;b--)ra(e.doc,"",i[b].from,i[b].to,"+delete");Ks(e)})}function Xa(e,n,s){var i=$t(e.text,n+s,s);return i<0||i>e.text.length?null:i}function Qa(e,n,s){var i=Xa(e,n.ch,s);return i==null?null:new he(n.line,i,s<0?"after":"before")}function Bl(e,n,s,i,a){if(e){n.doc.direction=="rtl"&&(a=-a);var h=St(s,n.doc.direction);if(h){var v=a<0?We(h):h[0],b=a<0==(v.level==1),_=b?"after":"before",T;if(v.level>0||n.doc.direction=="rtl"){var H=Ci(n,s);T=a<0?s.text.length-1:0;var Y=Nr(n,H,T).top;T=Tn(function(ae){return Nr(n,H,ae).top==Y},a<0==(v.level==1)?v.from:v.to-1,T),_=="before"&&(T=Xa(s,T,1))}else T=a<0?v.to:v.from;return new he(i,T,_)}}return new he(i,a<0?s.text.length:0,a<0?"before":"after")}function Lu(e,n,s,i){var a=St(n,e.doc.direction);if(!a)return Qa(n,s,i);s.ch>=n.text.length?(s.ch=n.text.length,s.sticky="before"):s.ch<=0&&(s.ch=0,s.sticky="after");var h=Rr(a,s.ch,s.sticky),v=a[h];if(e.doc.direction=="ltr"&&v.level%2==0&&(i>0?v.to>s.ch:v.from<s.ch))return Qa(n,s,i);var b=function(Ee,He){return Xa(n,Ee instanceof he?Ee.ch:Ee,He)},_,T=function(Ee){return e.options.lineWrapping?(_=_||Ci(e,n),gu(e,n,_,Ee)):{begin:0,end:n.text.length}},H=T(s.sticky=="before"?b(s,-1):s.ch);if(e.doc.direction=="rtl"||v.level==1){var Y=v.level==1==i<0,ae=b(s,Y?1:-1);if(ae!=null&&(Y?ae<=v.to&&ae<=H.end:ae>=v.from&&ae>=H.begin)){var re=Y?"before":"after";return new he(s.line,ae,re)}}var ve=function(Ee,He,Me){for(var Je=function(Tt,Un){return Un?new he(s.line,b(Tt,1),"before"):new he(s.line,Tt,"after")};Ee>=0&&Ee<a.length;Ee+=He){var ct=a[Ee],Ze=He>0==(ct.level!=1),_t=Ze?Me.begin:b(Me.end,-1);if(ct.from<=_t&&_t<ct.to||(_t=Ze?ct.from:b(ct.to,-1),Me.begin<=_t&&_t<Me.end))return Je(_t,Ze)}},_e=ve(h+i,i,H);if(_e)return _e;var Ae=i>0?H.end:b(H.begin,-1);return Ae!=null&&!(i>0&&Ae==n.text.length)&&(_e=ve(i>0?0:a.length-1,i,T(Ae)),_e)?_e:null}var Za={selectAll:ns,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),Bt)},killLine:function(e){return ua(e,function(n){if(n.empty()){var s=Qe(e.doc,n.head.line).text.length;return n.head.ch==s&&n.head.line<e.lastLine()?{from:n.head,to:he(n.head.line+1,0)}:{from:n.head,to:he(n.head.line,s)}}else return{from:n.from(),to:n.to()}})},deleteLine:function(e){return ua(e,function(n){return{from:he(n.from().line,0),to:gt(e.doc,he(n.to().line+1,0))}})},delLineLeft:function(e){return ua(e,function(n){return{from:he(n.from().line,0),to:n.from()}})},delWrappedLineLeft:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return{from:i,to:n.from()}})},delWrappedLineRight:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div");return{from:n.from(),to:i}})},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(he(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(he(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy(function(n){return Au(e,n.head.line)},{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy(function(n){return Ru(e,n.head)},{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy(function(n){return Xc(e,n.head.line)},{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div")},kt)},goLineLeft:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:0,top:s},"div")},kt)},goLineLeftSmart:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return i.ch<e.getLine(i.line).search(/\S/)?Ru(e,n.head):i},kt)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("	")},insertSoftTab:function(e){for(var n=[],s=e.listSelections(),i=e.options.tabSize,a=0;a<s.length;a++){var h=s[a].from(),v=Ie(e.getLine(h.line),h.ch,i);n.push(Xe(i-v%i))}e.replaceSelections(n)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return En(e,function(){for(var n=e.listSelections(),s=[],i=0;i<n.length;i++)if(n[i].empty()){var a=n[i].head,h=Qe(e.doc,a.line).text;if(h){if(a.ch==h.length&&(a=new he(a.line,a.ch-1)),a.ch>0)a=new he(a.line,a.ch+1),e.replaceRange(h.charAt(a.ch-1)+h.charAt(a.ch-2),he(a.line,a.ch-2),a,"+transpose");else if(a.line>e.doc.first){var v=Qe(e.doc,a.line-1).text;v&&(a=new he(a.line,1),e.replaceRange(h.charAt(0)+e.doc.lineSeparator()+v.charAt(v.length-1),he(a.line-1,v.length-1),a,"+transpose"))}}s.push(new Lt(a,a))}e.setSelections(s)})},newlineAndIndent:function(e){return En(e,function(){for(var n=e.listSelections(),s=n.length-1;s>=0;s--)e.replaceRange(e.doc.lineSeparator(),n[s].anchor,n[s].head,"+input");n=e.listSelections();for(var i=0;i<n.length;i++)e.indentLine(n[i].from().line,null,!0);Ks(e)})},openLine:function(e){return e.replaceSelection(`
`,"start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function Au(e,n){var s=Qe(e.doc,n),i=xn(s);return i!=s&&(n=E(i)),Bl(!0,e,i,n,1)}function Xc(e,n){var s=Qe(e.doc,n),i=Bs(s);return i!=s&&(n=E(i)),Bl(!0,e,s,n,-1)}function Ru(e,n){var s=Au(e,n.line),i=Qe(e.doc,s.line),a=St(i,e.doc.direction);if(!a||a[0].level==0){var h=Math.max(s.ch,i.text.search(/\S/)),v=n.line==s.line&&n.ch<=h&&n.ch;return he(s.line,v?0:h,s.sticky)}return s}function eo(e,n,s){if(typeof n=="string"&&(n=Za[n],!n))return!1;e.display.input.ensurePolled();var i=e.display.shift,a=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),s&&(e.display.shift=!1),a=n(e)!=Gt}finally{e.display.shift=i,e.state.suppressEdits=!1}return a}function Qc(e,n,s){for(var i=0;i<e.state.keyMaps.length;i++){var a=la(n,e.state.keyMaps[i],s,e);if(a)return a}return e.options.extraKeys&&la(n,e.options.extraKeys,s,e)||la(n,e.options.keyMap,s,e)}var Zc=new nt;function to(e,n,s,i){var a=e.state.keySeq;if(a){if(Nu(n))return"handled";if(/\'$/.test(n)?e.state.keySeq=null:Zc.set(50,function(){e.state.keySeq==a&&(e.state.keySeq=null,e.display.input.reset())}),ed(e,a+" "+n,s,i))return!0}return ed(e,n,s,i)}function ed(e,n,s,i){var a=Qc(e,n,i);return a=="multi"&&(e.state.keySeq=n),a=="handled"&&zn(e,"keyHandled",e,n,s),(a=="handled"||a=="multi")&&(Jt(s),$s(e)),!!a}function Iu(e,n){var s=Pu(n,!0);return s?n.shiftKey&&!e.state.keySeq?to(e,"Shift-"+s,n,function(i){return eo(e,i,!0)})||to(e,s,n,function(i){if(typeof i=="string"?/^go[A-Z]/.test(i):i.motion)return eo(e,i)}):to(e,s,n,function(i){return eo(e,i)}):!1}function wp(e,n,s){return to(e,"'"+s+"'",n,function(i){return eo(e,i,!0)})}var Ou=null;function Du(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&(n.curOp.focus=D(Te(n)),!Yt(n,e))){w&&S<11&&e.keyCode==27&&(e.returnValue=!1);var s=e.keyCode;n.display.shift=s==16||e.shiftKey;var i=Iu(n,e);W&&(Ou=i?s:null,!i&&s==88&&!Fs&&(q?e.metaKey:e.ctrlKey)&&n.replaceSelection("",null,"cut")),m&&!q&&!i&&s==46&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),s==18&&!/\bCodeMirror-crosshair\b/.test(n.display.lineDiv.className)&&td(n)}}function td(e){var n=e.display.lineDiv;z(n,"CodeMirror-crosshair");function s(i){(i.keyCode==18||!i.altKey)&&(Fe(n,"CodeMirror-crosshair"),en(document,"keyup",s),en(document,"mouseover",s))}it(document,"keyup",s),it(document,"mouseover",s)}function Mu(e){e.keyCode==16&&(this.doc.sel.shift=!1),Yt(this,e)}function Vo(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&!(Yi(n.display,e)||Yt(n,e)||e.ctrlKey&&!e.altKey||q&&e.metaKey)){var s=e.keyCode,i=e.charCode;if(W&&s==Ou){Ou=null,Jt(e);return}if(!(W&&(!e.which||e.which<10)&&Iu(n,e))){var a=String.fromCharCode(i??s);a!="\b"&&(wp(n,e,a)||n.display.input.onKeyPress(e))}}}var kp=400,zu=function(e,n,s){this.time=e,this.pos=n,this.button=s};zu.prototype.compare=function(e,n,s){return this.time+kp>e&&qe(n,this.pos)==0&&s==this.button};var Jo,xr;function Fu(e,n){var s=+new Date;return xr&&xr.compare(s,e,n)?(Jo=xr=null,"triple"):Jo&&Jo.compare(s,e,n)?(xr=new zu(s,e,n),Jo=null,"double"):(Jo=new zu(s,e,n),xr=null,"single")}function Xo(e){var n=this,s=n.display;if(!(Yt(n,e)||s.activeTouch&&s.input.supportsTouch())){if(s.input.ensurePolled(),s.shift=e.shiftKey,Yi(s,e)){N||(s.scroller.draggable=!1,setTimeout(function(){return s.scroller.draggable=!0},100));return}if(!Ul(n,e)){var i=bs(n,e),a=Gn(e),h=i?Fu(i,a):"single";Ne(n).focus(),a==1&&n.state.selectingText&&n.state.selectingText(e),!(i&&nd(n,a,i,h,e))&&(a==1?i?id(n,i,h,e):wi(e)==s.scroller&&Jt(e):a==2?(i&&Bo(n.doc,i),setTimeout(function(){return s.input.focus()},20)):a==3&&(Se?n.display.input.onContextMenu(e):jl(n)))}}}function nd(e,n,s,i,a){var h="Click";return i=="double"?h="Double"+h:i=="triple"&&(h="Triple"+h),h=(n==1?"Left":n==2?"Middle":"Right")+h,to(e,Eu(h,a),a,function(v){if(typeof v=="string"&&(v=Za[v]),!v)return!1;var b=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),b=v(e,s)!=Gt}finally{e.state.suppressEdits=!1}return b})}function rd(e,n,s){var i=e.getOption("configureMouse"),a=i?i(e,n,s):{};if(a.unit==null){var h=ue?s.shiftKey&&s.metaKey:s.altKey;a.unit=h?"rectangle":n=="single"?"char":n=="double"?"word":"line"}return(a.extend==null||e.doc.extend)&&(a.extend=e.doc.extend||s.shiftKey),a.addNew==null&&(a.addNew=q?s.metaKey:s.ctrlKey),a.moveOnDrag==null&&(a.moveOnDrag=!(q?s.altKey:s.ctrlKey)),a}function id(e,n,s,i){w?setTimeout(Oe(Wc,e),0):e.curOp.focus=D(Te(e));var a=rd(e,s,i),h=e.doc.sel,v;e.options.dragDrop&&wa&&!e.isReadOnly()&&s=="single"&&(v=h.contains(n))>-1&&(qe((v=h.ranges[v]).from(),n)<0||n.xRel>0)&&(qe(v.to(),n)>0||n.xRel<0)?Wu(e,i,n,a):Hu(e,i,n,a)}function Wu(e,n,s,i){var a=e.display,h=!1,v=fn(e,function(T){N&&(a.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:jl(e)),en(a.wrapper.ownerDocument,"mouseup",v),en(a.wrapper.ownerDocument,"mousemove",b),en(a.scroller,"dragstart",_),en(a.scroller,"drop",v),h||(Jt(T),i.addNew||Bo(e.doc,s,null,null,i.extend),N&&!$||w&&S==9?setTimeout(function(){a.wrapper.ownerDocument.body.focus({preventScroll:!0}),a.input.focus()},20):a.input.focus())}),b=function(T){h=h||Math.abs(n.clientX-T.clientX)+Math.abs(n.clientY-T.clientY)>=10},_=function(){return h=!0};N&&(a.scroller.draggable=!0),e.state.draggingText=v,v.copy=!i.moveOnDrag,it(a.wrapper.ownerDocument,"mouseup",v),it(a.wrapper.ownerDocument,"mousemove",b),it(a.scroller,"dragstart",_),it(a.scroller,"drop",v),e.state.delayingBlurEvent=!0,setTimeout(function(){return a.input.focus()},20),a.scroller.dragDrop&&a.scroller.dragDrop()}function ca(e,n,s){if(s=="char")return new Lt(n,n);if(s=="word")return e.findWordAt(n);if(s=="line")return new Lt(he(n.line,0),gt(e.doc,he(n.line+1,0)));var i=s(e,n);return new Lt(i.from,i.to)}function Hu(e,n,s,i){w&&jl(e);var a=e.display,h=e.doc;Jt(n);var v,b,_=h.sel,T=_.ranges;if(i.addNew&&!i.extend?(b=h.sel.contains(s),b>-1?v=T[b]:v=new Lt(s,s)):(v=h.sel.primary(),b=h.sel.primIndex),i.unit=="rectangle")i.addNew||(v=new Lt(s,s)),s=bs(e,n,!0,!0),b=-1;else{var H=ca(e,s,i.unit);i.extend?v=Es(v,H.anchor,H.head,i.extend):v=H}i.addNew?b==-1?(b=T.length,Hn(h,Er(e,T.concat([v]),b),{scroll:!1,origin:"*mouse"})):T.length>1&&T[b].empty()&&i.unit=="char"&&!i.extend?(Hn(h,Er(e,T.slice(0,b).concat(T.slice(b+1)),0),{scroll:!1,origin:"*mouse"}),_=h.sel):qa(h,b,v,on):(b=0,Hn(h,new Xn([v],0),on),_=h.sel);var Y=s;function ae(Me){if(qe(Y,Me)!=0)if(Y=Me,i.unit=="rectangle"){for(var Je=[],ct=e.options.tabSize,Ze=Ie(Qe(h,s.line).text,s.ch,ct),_t=Ie(Qe(h,Me.line).text,Me.ch,ct),Tt=Math.min(Ze,_t),Un=Math.max(Ze,_t),rn=Math.min(s.line,Me.line),wr=Math.min(e.lastLine(),Math.max(s.line,Me.line));rn<=wr;rn++){var pr=Qe(h,rn).text,wn=lt(pr,Tt,ct);Tt==Un?Je.push(new Lt(he(rn,wn),he(rn,wn))):pr.length>wn&&Je.push(new Lt(he(rn,wn),he(rn,lt(pr,Un,ct))))}Je.length||Je.push(new Lt(s,s)),Hn(h,Er(e,_.ranges.slice(0,b).concat(Je),b),{origin:"*mouse",scroll:!1}),e.scrollIntoView(Me)}else{var kr=v,Cn=ca(e,Me,i.unit),kn=kr.anchor,It;qe(Cn.anchor,kn)>0?(It=Cn.head,kn=Fr(kr.from(),Cn.anchor)):(It=Cn.anchor,kn=hn(kr.to(),Cn.head));var ht=_.ranges.slice(0);ht[b]=Bu(e,new Lt(gt(h,kn),It)),Hn(h,Er(e,ht,b),on)}}var re=a.wrapper.getBoundingClientRect(),ve=0;function _e(Me){var Je=++ve,ct=bs(e,Me,!0,i.unit=="rectangle");if(ct)if(qe(ct,Y)!=0){e.curOp.focus=D(Te(e)),ae(ct);var Ze=ws(a,h);(ct.line>=Ze.to||ct.line<Ze.from)&&setTimeout(fn(e,function(){ve==Je&&_e(Me)}),150)}else{var _t=Me.clientY<re.top?-20:Me.clientY>re.bottom?20:0;_t&&setTimeout(fn(e,function(){ve==Je&&(a.scroller.scrollTop+=_t,_e(Me))}),50)}}function Ae(Me){e.state.selectingText=!1,ve=1/0,Me&&(Jt(Me),a.input.focus()),en(a.wrapper.ownerDocument,"mousemove",Ee),en(a.wrapper.ownerDocument,"mouseup",He),h.history.lastSelOrigin=null}var Ee=fn(e,function(Me){Me.buttons===0||!Gn(Me)?Ae(Me):_e(Me)}),He=fn(e,Ae);e.state.selectingText=He,it(a.wrapper.ownerDocument,"mousemove",Ee),it(a.wrapper.ownerDocument,"mouseup",He)}function Bu(e,n){var s=n.anchor,i=n.head,a=Qe(e.doc,s.line);if(qe(s,i)==0&&s.sticky==i.sticky)return n;var h=St(a);if(!h)return n;var v=Rr(h,s.ch,s.sticky),b=h[v];if(b.from!=s.ch&&b.to!=s.ch)return n;var _=v+(b.from==s.ch==(b.level!=1)?0:1);if(_==0||_==h.length)return n;var T;if(i.line!=s.line)T=(i.line-s.line)*(e.doc.direction=="ltr"?1:-1)>0;else{var H=Rr(h,i.ch,i.sticky),Y=H-v||(i.ch-s.ch)*(b.level==1?-1:1);H==_-1||H==_?T=Y<0:T=Y>0}var ae=h[_+(T?-1:0)],re=T==(ae.level==1),ve=re?ae.from:ae.to,_e=re?"after":"before";return s.ch==ve&&s.sticky==_e?n:new Lt(new he(s.line,ve,_e),i)}function sd(e,n,s,i){var a,h;if(n.touches)a=n.touches[0].clientX,h=n.touches[0].clientY;else try{a=n.clientX,h=n.clientY}catch{return!1}if(a>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;i&&Jt(n);var v=e.display,b=v.lineDiv.getBoundingClientRect();if(h>b.bottom||!In(e,s))return ln(n);h-=b.top-v.viewOffset;for(var _=0;_<e.display.gutterSpecs.length;++_){var T=v.gutters.childNodes[_];if(T&&T.getBoundingClientRect().right>=a){var H=G(e.doc,h),Y=e.display.gutterSpecs[_];return Dt(e,s,e,H,Y.className,n),ln(n)}}}function Ul(e,n){return sd(e,n,"gutterClick",!0)}function Uu(e,n){Yi(e.display,n)||ad(e,n)||Yt(e,n,"contextmenu")||Se||e.display.input.onContextMenu(n)}function ad(e,n){return In(e,"gutterContextMenu")?sd(e,n,"gutterContextMenu",!1):!1}function qu(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),La(e)}var da={toString:function(){return"CodeMirror.Init"}},od={},rr={};function br(e){var n=e.optionHandlers;function s(i,a,h,v){e.defaults[i]=a,h&&(n[i]=v?function(b,_,T){T!=da&&h(b,_,T)}:h)}e.defineOption=s,e.Init=da,s("value","",function(i,a){return i.setValue(a)},!0),s("mode",null,function(i,a){i.doc.modeOption=a,Ll(i)},!0),s("indentUnit",2,Ll,!0),s("indentWithTabs",!1),s("smartIndent",!0),s("tabSize",4,function(i){Qs(i),La(i),ur(i)},!0),s("lineSeparator",null,function(i,a){if(i.doc.lineSep=a,!!a){var h=[],v=i.doc.first;i.doc.iter(function(_){for(var T=0;;){var H=_.text.indexOf(a,T);if(H==-1)break;T=H+a.length,h.push(he(v,H))}v++});for(var b=h.length-1;b>=0;b--)ra(i.doc,a,h[b],he(h[b].line,h[b].ch+a.length))}}),s("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,function(i,a,h){i.state.specialChars=new RegExp(a.source+(a.test("	")?"":"|	"),"g"),h!=da&&i.refresh()}),s("specialCharPlaceholder",Nn,function(i){return i.refresh()},!0),s("electricChars",!0),s("inputStyle",K?"contenteditable":"textarea",function(){throw new Error("inputStyle can not (yet) be changed in a running editor")},!0),s("spellcheck",!1,function(i,a){return i.getInputField().spellcheck=a},!0),s("autocorrect",!1,function(i,a){return i.getInputField().autocorrect=a},!0),s("autocapitalize",!1,function(i,a){return i.getInputField().autocapitalize=a},!0),s("rtlMoveVisually",!J),s("wholeLineUpdateBefore",!0),s("theme","default",function(i){qu(i),Hr(i)},!0),s("keyMap","default",function(i,a,h){var v=Rs(a),b=h!=da&&Rs(h);b&&b.detach&&b.detach(i,v),v.attach&&v.attach(i,b||null)}),s("extraKeys",null),s("configureMouse",null),s("lineWrapping",!1,ud,!0),s("gutters",[],function(i,a){i.display.gutterSpecs=Wa(a,i.options.lineNumbers),Hr(i)},!0),s("fixedGutter",!0,function(i,a){i.display.gutters.style.left=a?Ia(i.display)+"px":"0",i.refresh()},!0),s("coverGutterNextToScrollbar",!1,function(i){return Ys(i)},!0),s("scrollbarStyle","native",function(i){El(i),Ys(i),i.display.scrollbars.setScrollTop(i.doc.scrollTop),i.display.scrollbars.setScrollLeft(i.doc.scrollLeft)},!0),s("lineNumbers",!1,function(i,a){i.display.gutterSpecs=Wa(i.options.gutters,a),Hr(i)},!0),s("firstLineNumber",1,Hr,!0),s("lineNumberFormatter",function(i){return i},Hr,!0),s("showCursorWhenSelecting",!1,Qr,!0),s("resetSelectionOnContextMenu",!0),s("lineWiseCopyCut",!0),s("pasteLinesPerSelection",!0),s("selectionsMayTouch",!1),s("readOnly",!1,function(i,a){a=="nocursor"&&(Wt(i),i.display.input.blur()),i.display.input.readOnlyChanged(a)}),s("screenReaderLabel",null,function(i,a){a=a===""?null:a,i.display.input.screenReaderLabelChanged(a)}),s("disableInput",!1,function(i,a){a||i.display.input.reset()},!0),s("dragDrop",!0,ld),s("allowDropFileTypes",null),s("cursorBlinkRate",530),s("cursorScrollMargin",0),s("cursorHeight",1,Qr,!0),s("singleCursorHeightPerLine",!0,Qr,!0),s("workTime",100),s("workDelay",100),s("flattenSpans",!0,Qs,!0),s("addModeClass",!1,Qs,!0),s("pollInterval",100),s("undoDepth",200,function(i,a){return i.doc.history.undoDepth=a}),s("historyEventDelay",1250),s("viewportMargin",10,function(i){return i.refresh()},!0),s("maxHighlightLength",1e4,Qs,!0),s("moveInputWithCursor",!0,function(i,a){a||i.display.input.resetPosition()}),s("tabindex",null,function(i,a){return i.display.input.getField().tabIndex=a||""}),s("autofocus",null),s("direction","ltr",function(i,a){return i.doc.setDirection(a)},!0),s("phrases",null)}function ld(e,n,s){var i=s&&s!=da;if(!n!=!i){var a=e.display.dragFunctions,h=n?it:en;h(e.display.scroller,"dragstart",a.start),h(e.display.scroller,"dragenter",a.enter),h(e.display.scroller,"dragover",a.over),h(e.display.scroller,"dragleave",a.leave),h(e.display.scroller,"drop",a.drop)}}function ud(e){e.options.lineWrapping?(z(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(Fe(e.display.wrapper,"CodeMirror-wrap"),Ye(e)),No(e),ur(e),La(e),setTimeout(function(){return Ys(e)},100)}function Zt(e,n){var s=this;if(!(this instanceof Zt))return new Zt(e,n);this.options=n=n?$e(n):{},$e(od,n,!1);var i=n.value;typeof i=="string"?i=new At(i,n.mode,null,n.lineSeparator,n.direction):n.mode&&(i.modeOption=n.mode),this.doc=i;var a=new Zt.inputStyles[n.inputStyle](this),h=this.display=new Pl(e,i,a,n);h.wrapper.CodeMirror=this,qu(this),n.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),El(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new nt,keySeq:null,specialChars:null},n.autofocus&&!K&&h.input.focus(),w&&S<11&&setTimeout(function(){return s.display.input.reset(!0)},20),cd(this),Tu(),Cs(this),this.curOp.forceUpdate=!0,nn(this,i),n.autofocus&&!K||this.hasFocus()?setTimeout(function(){s.hasFocus()&&!s.state.focused&&Tl(s)},20):Wt(this);for(var v in rr)rr.hasOwnProperty(v)&&rr[v](this,n[v],da);wu(this),n.finishInit&&n.finishInit(this);for(var b=0;b<ql.length;++b)ql[b](this);Zr(this),N&&n.lineWrapping&&getComputedStyle(h.lineDiv).textRendering=="optimizelegibility"&&(h.lineDiv.style.textRendering="auto")}Zt.defaults=od,Zt.optionHandlers=rr;function cd(e){var n=e.display;it(n.scroller,"mousedown",fn(e,Xo)),w&&S<11?it(n.scroller,"dblclick",fn(e,function(_){if(!Yt(e,_)){var T=bs(e,_);if(!(!T||Ul(e,_)||Yi(e.display,_))){Jt(_);var H=e.findWordAt(T);Bo(e.doc,H.anchor,H.head)}}})):it(n.scroller,"dblclick",function(_){return Yt(e,_)||Jt(_)}),it(n.scroller,"contextmenu",function(_){return Uu(e,_)}),it(n.input.getField(),"contextmenu",function(_){n.scroller.contains(_.target)||Uu(e,_)});var s,i={end:0};function a(){n.activeTouch&&(s=setTimeout(function(){return n.activeTouch=null},1e3),i=n.activeTouch,i.end=+new Date)}function h(_){if(_.touches.length!=1)return!1;var T=_.touches[0];return T.radiusX<=1&&T.radiusY<=1}function v(_,T){if(T.left==null)return!0;var H=T.left-_.left,Y=T.top-_.top;return H*H+Y*Y>400}it(n.scroller,"touchstart",function(_){if(!Yt(e,_)&&!h(_)&&!Ul(e,_)){n.input.ensurePolled(),clearTimeout(s);var T=+new Date;n.activeTouch={start:T,moved:!1,prev:T-i.end<=300?i:null},_.touches.length==1&&(n.activeTouch.left=_.touches[0].pageX,n.activeTouch.top=_.touches[0].pageY)}}),it(n.scroller,"touchmove",function(){n.activeTouch&&(n.activeTouch.moved=!0)}),it(n.scroller,"touchend",function(_){var T=n.activeTouch;if(T&&!Yi(n,_)&&T.left!=null&&!T.moved&&new Date-T.start<300){var H=e.coordsChar(n.activeTouch,"page"),Y;!T.prev||v(T,T.prev)?Y=new Lt(H,H):!T.prev.prev||v(T,T.prev.prev)?Y=e.findWordAt(H):Y=new Lt(he(H.line,0),gt(e.doc,he(H.line+1,0))),e.setSelection(Y.anchor,Y.head),e.focus(),Jt(_)}a()}),it(n.scroller,"touchcancel",a),it(n.scroller,"scroll",function(){n.scroller.clientHeight&&(Ss(e,n.scroller.scrollTop),Qi(e,n.scroller.scrollLeft,!0),Dt(e,"scroll",e))}),it(n.scroller,"mousewheel",function(_){return Js(e,_)}),it(n.scroller,"DOMMouseScroll",function(_){return Js(e,_)}),it(n.wrapper,"scroll",function(){return n.wrapper.scrollTop=n.wrapper.scrollLeft=0}),n.dragFunctions={enter:function(_){Yt(e,_)||gr(_)},over:function(_){Yt(e,_)||(bp(e,_),gr(_))},start:function(_){return Yo(e,_)},drop:fn(e,Go),leave:function(_){Yt(e,_)||nr(e)}};var b=n.input.getField();it(b,"keyup",function(_){return Mu.call(e,_)}),it(b,"keydown",fn(e,Du)),it(b,"keypress",fn(e,Vo)),it(b,"focus",function(_){return Tl(e,_)}),it(b,"blur",function(_){return Wt(e,_)})}var ql=[];Zt.defineInitHook=function(e){return ql.push(e)};function pa(e,n,s,i){var a=e.doc,h;s==null&&(s="add"),s=="smart"&&(a.mode.indent?h=Pt(e,n).state:s="prev");var v=e.options.tabSize,b=Qe(a,n),_=Ie(b.text,null,v);b.stateAfter&&(b.stateAfter=null);var T=b.text.match(/^\s*/)[0],H;if(!i&&!/\S/.test(b.text))H=0,s="not";else if(s=="smart"&&(H=a.mode.indent(h,b.text.slice(T.length),b.text),H==Gt||H>150)){if(!i)return;s="prev"}s=="prev"?n>a.first?H=Ie(Qe(a,n-1).text,null,v):H=0:s=="add"?H=_+e.options.indentUnit:s=="subtract"?H=_-e.options.indentUnit:typeof s=="number"&&(H=_+s),H=Math.max(0,H);var Y="",ae=0;if(e.options.indentWithTabs)for(var re=Math.floor(H/v);re;--re)ae+=v,Y+="	";if(ae<H&&(Y+=Xe(H-ae)),Y!=T)return ra(a,Y,he(n,0),he(n,T.length),"+input"),b.stateAfter=null,!0;for(var ve=0;ve<a.sel.ranges.length;ve++){var _e=a.sel.ranges[ve];if(_e.head.line==n&&_e.head.ch<T.length){var Ae=he(n,T.length);qa(a,ve,new Lt(Ae,Ae));break}}}var ri=null;function no(e){ri=e}function $l(e,n,s,i,a){var h=e.doc;e.display.shift=!1,i||(i=h.sel);var v=+new Date-200,b=a=="paste"||e.state.pasteIncoming>v,_=On(n),T=null;if(b&&i.ranges.length>1)if(ri&&ri.text.join(`
`)==n){if(i.ranges.length%ri.text.length==0){T=[];for(var H=0;H<ri.text.length;H++)T.push(h.splitLines(ri.text[H]))}}else _.length==i.ranges.length&&e.options.pasteLinesPerSelection&&(T=Ge(_,function(Ee){return[Ee]}));for(var Y=e.curOp.updateInput,ae=i.ranges.length-1;ae>=0;ae--){var re=i.ranges[ae],ve=re.from(),_e=re.to();re.empty()&&(s&&s>0?ve=he(ve.line,ve.ch-s):e.state.overwrite&&!b?_e=he(_e.line,Math.min(Qe(h,_e.line).text.length,_e.ch+We(_).length)):b&&ri&&ri.lineWise&&ri.text.join(`
`)==_.join(`
`)&&(ve=_e=he(ve.line,0)));var Ae={from:ve,to:_e,text:T?T[ae%T.length]:_,origin:a||(b?"paste":e.state.cutIncoming>v?"cut":"+input")};na(e.doc,Ae),zn(e,"inputRead",e,Ae)}n&&!b&&Kl(e,n),Ks(e),e.curOp.updateInput<2&&(e.curOp.updateInput=Y),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function $u(e,n){var s=e.clipboardData&&e.clipboardData.getData("Text");if(s)return e.preventDefault(),!n.isReadOnly()&&!n.options.disableInput&&n.hasFocus()&&En(n,function(){return $l(n,s,0,null,"paste")}),!0}function Kl(e,n){if(!(!e.options.electricChars||!e.options.smartIndent))for(var s=e.doc.sel,i=s.ranges.length-1;i>=0;i--){var a=s.ranges[i];if(!(a.head.ch>100||i&&s.ranges[i-1].head.line==a.head.line)){var h=e.getModeAt(a.head),v=!1;if(h.electricChars){for(var b=0;b<h.electricChars.length;b++)if(n.indexOf(h.electricChars.charAt(b))>-1){v=pa(e,a.head.line,"smart");break}}else h.electricInput&&h.electricInput.test(Qe(e.doc,a.head.line).text.slice(0,a.head.ch))&&(v=pa(e,a.head.line,"smart"));v&&zn(e,"electricInput",e,a.head.line)}}}function Gl(e){for(var n=[],s=[],i=0;i<e.doc.sel.ranges.length;i++){var a=e.doc.sel.ranges[i].head.line,h={anchor:he(a,0),head:he(a+1,0)};s.push(h),n.push(e.getRange(h.anchor,h.head))}return{text:n,ranges:s}}function Yl(e,n,s,i){e.setAttribute("autocorrect",s?"on":"off"),e.setAttribute("autocapitalize",i?"on":"off"),e.setAttribute("spellcheck",!!n)}function Vl(){var e=P("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),n=P("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return N?e.style.width="1000px":e.setAttribute("wrap","off"),F&&(e.style.border="1px solid black"),n}function Jl(e){var n=e.optionHandlers,s=e.helpers={};e.prototype={constructor:e,focus:function(){Ne(this).focus(),this.display.input.focus()},setOption:function(i,a){var h=this.options,v=h[i];h[i]==a&&i!="mode"||(h[i]=a,n.hasOwnProperty(i)&&fn(this,n[i])(this,a,v),Dt(this,"optionChange",this,i))},getOption:function(i){return this.options[i]},getDoc:function(){return this.doc},addKeyMap:function(i,a){this.state.keyMaps[a?"push":"unshift"](Rs(i))},removeKeyMap:function(i){for(var a=this.state.keyMaps,h=0;h<a.length;++h)if(a[h]==i||a[h].name==i)return a.splice(h,1),!0},addOverlay:_n(function(i,a){var h=i.token?i:e.getMode(this.options,i);if(h.startState)throw new Error("Overlays may not be stateful.");ce(this.state.overlays,{mode:h,modeSpec:i,opaque:a&&a.opaque,priority:a&&a.priority||0},function(v){return v.priority}),this.state.modeGen++,ur(this)}),removeOverlay:_n(function(i){for(var a=this.state.overlays,h=0;h<a.length;++h){var v=a[h].modeSpec;if(v==i||typeof i=="string"&&v.name==i){a.splice(h,1),this.state.modeGen++,ur(this);return}}}),indentLine:_n(function(i,a,h){typeof a!="string"&&typeof a!="number"&&(a==null?a=this.options.smartIndent?"smart":"prev":a=a?"add":"subtract"),xe(this.doc,i)&&pa(this,i,a,h)}),indentSelection:_n(function(i){for(var a=this.doc.sel.ranges,h=-1,v=0;v<a.length;v++){var b=a[v];if(b.empty())b.head.line>h&&(pa(this,b.head.line,i,!0),h=b.head.line,v==this.doc.sel.primIndex&&Ks(this));else{var _=b.from(),T=b.to(),H=Math.max(h,_.line);h=Math.min(this.lastLine(),T.line-(T.ch?0:1))+1;for(var Y=H;Y<h;++Y)pa(this,Y,i);var ae=this.doc.sel.ranges;_.ch==0&&a.length==ae.length&&ae[v].from().ch>0&&qa(this.doc,v,new Lt(_,ae[v].to()),Bt)}}}),getTokenAt:function(i,a){return xo(this,i,a)},getLineTokens:function(i,a){return xo(this,he(i),a,!0)},getTokenTypeAt:function(i){i=gt(this.doc,i);var a=Ws(this,Qe(this.doc,i.line)),h=0,v=(a.length-1)/2,b=i.ch,_;if(b==0)_=a[2];else for(;;){var T=h+v>>1;if((T?a[T*2-1]:0)>=b)v=T;else if(a[T*2+1]<b)h=T+1;else{_=a[T*2+2];break}}var H=_?_.indexOf("overlay "):-1;return H<0?_:H==0?null:_.slice(0,H-1)},getModeAt:function(i){var a=this.doc.mode;return a.innerMode?e.innerMode(a,this.getTokenAt(i).state).mode:a},getHelper:function(i,a){return this.getHelpers(i,a)[0]},getHelpers:function(i,a){var h=[];if(!s.hasOwnProperty(a))return h;var v=s[a],b=this.getModeAt(i);if(typeof b[a]=="string")v[b[a]]&&h.push(v[b[a]]);else if(b[a])for(var _=0;_<b[a].length;_++){var T=v[b[a][_]];T&&h.push(T)}else b.helperType&&v[b.helperType]?h.push(v[b.helperType]):v[b.name]&&h.push(v[b.name]);for(var H=0;H<v._global.length;H++){var Y=v._global[H];Y.pred(b,this)&&Ve(h,Y.val)==-1&&h.push(Y.val)}return h},getStateAfter:function(i,a){var h=this.doc;return i=cs(h,i??h.first+h.size-1),Pt(this,i+1,a).state},cursorCoords:function(i,a){var h,v=this.doc.sel.primary();return i==null?h=v.head:typeof i=="object"?h=gt(this.doc,i):h=i?v.from():v.to(),Sn(this,h,a||"page")},charCoords:function(i,a){return bl(this,gt(this.doc,i),a||"page")},coordsChar:function(i,a){return i=zc(this,i,a||"page"),kl(this,i.left,i.top)},lineAtHeight:function(i,a){return i=zc(this,{top:i,left:0},a||"page").top,G(this.doc,i+this.display.viewOffset)},heightAtLine:function(i,a,h){var v=!1,b;if(typeof i=="number"){var _=this.doc.first+this.doc.size-1;i<this.doc.first?i=this.doc.first:i>_&&(i=_,v=!0),b=Qe(this.doc,i)}else b=i;return xl(this,b,{top:0,left:0},a||"page",h||v).top+(v?this.doc.height-de(b):0)},defaultTextHeight:function(){return ji(this.display)},defaultCharWidth:function(){return xs(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(i,a,h,v,b){var _=this.display;i=Sn(this,gt(this.doc,i));var T=i.bottom,H=i.left;if(a.style.position="absolute",a.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(a),_.sizer.appendChild(a),v=="over")T=i.top;else if(v=="above"||v=="near"){var Y=Math.max(_.wrapper.clientHeight,this.doc.height),ae=Math.max(_.sizer.clientWidth,_.lineSpace.clientWidth);(v=="above"||i.bottom+a.offsetHeight>Y)&&i.top>a.offsetHeight?T=i.top-a.offsetHeight:i.bottom+a.offsetHeight<=Y&&(T=i.bottom),H+a.offsetWidth>ae&&(H=ae-a.offsetWidth)}a.style.top=T+"px",a.style.left=a.style.right="",b=="right"?(H=_.sizer.clientWidth-a.offsetWidth,a.style.right="0px"):(b=="left"?H=0:b=="middle"&&(H=(_.sizer.clientWidth-a.offsetWidth)/2),a.style.left=H+"px"),h&&Ao(this,{left:H,top:T,right:H+a.offsetWidth,bottom:T+a.offsetHeight})},triggerOnKeyDown:_n(Du),triggerOnKeyPress:_n(Vo),triggerOnKeyUp:Mu,triggerOnMouseDown:_n(Xo),execCommand:function(i){if(Za.hasOwnProperty(i))return Za[i].call(null,this)},triggerElectric:_n(function(i){Kl(this,i)}),findPosH:function(i,a,h,v){var b=1;a<0&&(b=-1,a=-a);for(var _=gt(this.doc,i),T=0;T<a&&(_=Ku(this.doc,_,b,h,v),!_.hitSide);++T);return _},moveH:_n(function(i,a){var h=this;this.extendSelectionsBy(function(v){return h.display.shift||h.doc.extend||v.empty()?Ku(h.doc,v.head,i,a,h.options.rtlMoveVisually):i<0?v.from():v.to()},kt)}),deleteH:_n(function(i,a){var h=this.doc.sel,v=this.doc;h.somethingSelected()?v.replaceSelection("",null,"+delete"):ua(this,function(b){var _=Ku(v,b.head,i,a,!1);return i<0?{from:_,to:b.head}:{from:b.head,to:_}})}),findPosV:function(i,a,h,v){var b=1,_=v;a<0&&(b=-1,a=-a);for(var T=gt(this.doc,i),H=0;H<a;++H){var Y=Sn(this,T,"div");if(_==null?_=Y.left:Y.left=_,T=Gu(this,Y,b,h),T.hitSide)break}return T},moveV:_n(function(i,a){var h=this,v=this.doc,b=[],_=!this.display.shift&&!v.extend&&v.sel.somethingSelected();if(v.extendSelectionsBy(function(H){if(_)return i<0?H.from():H.to();var Y=Sn(h,H.head,"div");H.goalColumn!=null&&(Y.left=H.goalColumn),b.push(Y.left);var ae=Gu(h,Y,i,a);return a=="page"&&H==v.sel.primary()&&ks(h,bl(h,ae,"div").top-Y.top),ae},kt),b.length)for(var T=0;T<v.sel.ranges.length;T++)v.sel.ranges[T].goalColumn=b[T]}),findWordAt:function(i){var a=this.doc,h=Qe(a,i.line).text,v=i.ch,b=i.ch;if(h){var _=this.getHelper(i,"wordChars");(i.sticky=="before"||b==h.length)&&v?--v:++b;for(var T=h.charAt(v),H=ut(T,_)?function(Y){return ut(Y,_)}:/\s/.test(T)?function(Y){return/\s/.test(Y)}:function(Y){return!/\s/.test(Y)&&!ut(Y)};v>0&&H(h.charAt(v-1));)--v;for(;b<h.length&&H(h.charAt(b));)++b}return new Lt(he(i.line,v),he(i.line,b))},toggleOverwrite:function(i){i!=null&&i==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?z(this.display.cursorDiv,"CodeMirror-overwrite"):Fe(this.display.cursorDiv,"CodeMirror-overwrite"),Dt(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==D(Te(this))},isReadOnly:function(){return!!(this.options.readOnly||this.doc.cantEdit)},scrollTo:_n(function(i,a){Ro(this,i,a)}),getScrollInfo:function(){var i=this.display.scroller;return{left:i.scrollLeft,top:i.scrollTop,height:i.scrollHeight-pi(this)-this.display.barHeight,width:i.scrollWidth-pi(this)-this.display.barWidth,clientHeight:vs(this),clientWidth:ys(this)}},scrollIntoView:_n(function(i,a){i==null?(i={from:this.doc.sel.primary().head,to:null},a==null&&(a=this.options.cursorScrollMargin)):typeof i=="number"?i={from:he(i,0),to:null}:i.from==null&&(i={from:i,to:null}),i.to||(i.to=i.from),i.margin=a||0,i.from.line!=null?yp(this,i):Oo(this,i.from,i.to,i.margin)}),setSize:_n(function(i,a){var h=this,v=function(_){return typeof _=="number"||/^\d+$/.test(String(_))?_+"px":_};i!=null&&(this.display.wrapper.style.width=v(i)),a!=null&&(this.display.wrapper.style.height=v(a)),this.options.lineWrapping&&pu(this);var b=this.display.viewFrom;this.doc.iter(b,this.display.viewTo,function(_){if(_.widgets){for(var T=0;T<_.widgets.length;T++)if(_.widgets[T].noHScroll){Ji(h,b,"widget");break}}++b}),this.curOp.forceUpdate=!0,Dt(this,"refresh",this)}),operation:function(i){return En(this,i)},startOperation:function(){return Cs(this)},endOperation:function(){return Zr(this)},refresh:_n(function(){var i=this.display.cachedTextHeight;ur(this),this.curOp.forceUpdate=!0,La(this),Ro(this,this.doc.scrollLeft,this.doc.scrollTop),cr(this.display),(i==null||Math.abs(i-ji(this.display))>.5||this.options.lineWrapping)&&No(this),Dt(this,"refresh",this)}),swapDoc:_n(function(i){var a=this.doc;return a.cm=null,this.state.selectingText&&this.state.selectingText(),nn(this,i),La(this),this.display.input.reset(),Ro(this,i.scrollLeft,i.scrollTop),this.curOp.forceScroll=!0,zn(this,"swapDoc",this,a),a}),phrase:function(i){var a=this.options.phrases;return a&&Object.prototype.hasOwnProperty.call(a,i)?a[i]:i},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},yn(e),e.registerHelper=function(i,a,h){s.hasOwnProperty(i)||(s[i]=e[i]={_global:[]}),s[i][a]=h},e.registerGlobalHelper=function(i,a,h,v){e.registerHelper(i,a,v),s[i]._global.push({pred:h,val:v})}}function Ku(e,n,s,i,a){var h=n,v=s,b=Qe(e,n.line),_=a&&e.direction=="rtl"?-s:s;function T(){var He=n.line+_;return He<e.first||He>=e.first+e.size?!1:(n=new he(He,n.ch,n.sticky),b=Qe(e,He))}function H(He){var Me;if(i=="codepoint"){var Je=b.text.charCodeAt(n.ch+(s>0?0:-1));if(isNaN(Je))Me=null;else{var ct=s>0?Je>=55296&&Je<56320:Je>=56320&&Je<57343;Me=new he(n.line,Math.max(0,Math.min(b.text.length,n.ch+s*(ct?2:1))),-s)}}else a?Me=Lu(e.cm,b,n,s):Me=Qa(b,n,s);if(Me==null)if(!He&&T())n=Bl(a,e.cm,b,n.line,_);else return!1;else n=Me;return!0}if(i=="char"||i=="codepoint")H();else if(i=="column")H(!0);else if(i=="word"||i=="group")for(var Y=null,ae=i=="group",re=e.cm&&e.cm.getHelper(n,"wordChars"),ve=!0;!(s<0&&!H(!ve));ve=!1){var _e=b.text.charAt(n.ch)||`
`,Ae=ut(_e,re)?"w":ae&&_e==`
`?"n":!ae||/\s/.test(_e)?null:"p";if(ae&&!ve&&!Ae&&(Ae="s"),Y&&Y!=Ae){s<0&&(s=1,H(),n.sticky="after");break}if(Ae&&(Y=Ae),s>0&&!H(!ve))break}var Ee=qo(e,n,h,v,!0);return jt(h,Ee)&&(Ee.hitSide=!0),Ee}function Gu(e,n,s,i){var a=e.doc,h=n.left,v;if(i=="page"){var b=Math.min(e.display.wrapper.clientHeight,Ne(e).innerHeight||a(e).documentElement.clientHeight),_=Math.max(b-.5*ji(e.display),3);v=(s>0?n.bottom:n.top)+s*_}else i=="line"&&(v=s>0?n.bottom+3:n.top-3);for(var T;T=kl(e,h,v),!!T.outside;){if(s<0?v<=0:v>=a.height){T.hitSide=!0;break}v+=s*5}return T}var Rt=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new nt,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};Rt.prototype.init=function(e){var n=this,s=this,i=s.cm,a=s.div=e.lineDiv;a.contentEditable=!0,Yl(a,i.options.spellcheck,i.options.autocorrect,i.options.autocapitalize);function h(b){for(var _=b.target;_;_=_.parentNode){if(_==a)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(_.className))break}return!1}it(a,"paste",function(b){!h(b)||Yt(i,b)||$u(b,i)||S<=11&&setTimeout(fn(i,function(){return n.updateFromDOM()}),20)}),it(a,"compositionstart",function(b){n.composing={data:b.data,done:!1}}),it(a,"compositionupdate",function(b){n.composing||(n.composing={data:b.data,done:!1})}),it(a,"compositionend",function(b){n.composing&&(b.data!=n.composing.data&&n.readFromDOMSoon(),n.composing.done=!0)}),it(a,"touchstart",function(){return s.forceCompositionEnd()}),it(a,"input",function(){n.composing||n.readFromDOMSoon()});function v(b){if(!(!h(b)||Yt(i,b))){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()}),b.type=="cut"&&i.replaceSelection("",null,"cut");else if(i.options.lineWiseCopyCut){var _=Gl(i);no({lineWise:!0,text:_.text}),b.type=="cut"&&i.operation(function(){i.setSelections(_.ranges,0,Bt),i.replaceSelection("",null,"cut")})}else return;if(b.clipboardData){b.clipboardData.clearData();var T=ri.text.join(`
`);if(b.clipboardData.setData("Text",T),b.clipboardData.getData("Text")==T){b.preventDefault();return}}var H=Vl(),Y=H.firstChild;Yl(Y),i.display.lineSpace.insertBefore(H,i.display.lineSpace.firstChild),Y.value=ri.text.join(`
`);var ae=D(Ue(a));X(Y),setTimeout(function(){i.display.lineSpace.removeChild(H),ae.focus(),ae==a&&s.showPrimarySelection()},50)}}it(a,"copy",v),it(a,"cut",v)},Rt.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},Rt.prototype.prepareSelection=function(){var e=_l(this.cm,!1);return e.focus=D(Ue(this.div))==this.div,e},Rt.prototype.showSelection=function(e,n){!e||!this.cm.display.view.length||((e.focus||n)&&this.showPrimarySelection(),this.showMultipleSelections(e))},Rt.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},Rt.prototype.showPrimarySelection=function(){var e=this.getSelection(),n=this.cm,s=n.doc.sel.primary(),i=s.from(),a=s.to();if(n.display.viewTo==n.display.viewFrom||i.line>=n.display.viewTo||a.line<n.display.viewFrom){e.removeAllRanges();return}var h=Qo(n,e.anchorNode,e.anchorOffset),v=Qo(n,e.focusNode,e.focusOffset);if(!(h&&!h.bad&&v&&!v.bad&&qe(Fr(h,v),i)==0&&qe(hn(h,v),a)==0)){var b=n.display.view,_=i.line>=n.display.viewFrom&&Yu(n,i)||{node:b[0].measure.map[2],offset:0},T=a.line<n.display.viewTo&&Yu(n,a);if(!T){var H=b[b.length-1].measure,Y=H.maps?H.maps[H.maps.length-1]:H.map;T={node:Y[Y.length-1],offset:Y[Y.length-2]-Y[Y.length-3]}}if(!_||!T){e.removeAllRanges();return}var ae=e.rangeCount&&e.getRangeAt(0),re;try{re=Q(_.node,_.offset,T.offset,T.node)}catch{}re&&(!m&&n.state.focused?(e.collapse(_.node,_.offset),re.collapsed||(e.removeAllRanges(),e.addRange(re))):(e.removeAllRanges(),e.addRange(re)),ae&&e.anchorNode==null?e.addRange(ae):m&&this.startGracePeriod()),this.rememberSelection()}},Rt.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout(function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation(function(){return e.cm.curOp.selectionChanged=!0})},20)},Rt.prototype.showMultipleSelections=function(e){we(this.cm.display.cursorDiv,e.cursors),we(this.cm.display.selectionDiv,e.selection)},Rt.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},Rt.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var n=e.getRangeAt(0).commonAncestorContainer;return L(this.div,n)},Rt.prototype.focus=function(){this.cm.options.readOnly!="nocursor"&&((!this.selectionInEditor()||D(Ue(this.div))!=this.div)&&this.showSelection(this.prepareSelection(),!0),this.div.focus())},Rt.prototype.blur=function(){this.div.blur()},Rt.prototype.getField=function(){return this.div},Rt.prototype.supportsTouch=function(){return!0},Rt.prototype.receivedFocus=function(){var e=this,n=this;this.selectionInEditor()?setTimeout(function(){return e.pollSelection()},20):En(this.cm,function(){return n.cm.curOp.selectionChanged=!0});function s(){n.cm.state.focused&&(n.pollSelection(),n.polling.set(n.cm.options.pollInterval,s))}this.polling.set(this.cm.options.pollInterval,s)},Rt.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},Rt.prototype.pollSelection=function(){if(!(this.readDOMTimeout!=null||this.gracePeriod||!this.selectionChanged())){var e=this.getSelection(),n=this.cm;if(B&&j&&this.cm.display.gutterSpecs.length&&Xl(e.anchorNode)){this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),this.focus();return}if(!this.composing){this.rememberSelection();var s=Qo(n,e.anchorNode,e.anchorOffset),i=Qo(n,e.focusNode,e.focusOffset);s&&i&&En(n,function(){Hn(n.doc,Fn(s,i),Bt),(s.bad||i.bad)&&(n.curOp.selectionChanged=!0)})}}},Rt.prototype.pollContent=function(){this.readDOMTimeout!=null&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e=this.cm,n=e.display,s=e.doc.sel.primary(),i=s.from(),a=s.to();if(i.ch==0&&i.line>e.firstLine()&&(i=he(i.line-1,Qe(e.doc,i.line-1).length)),a.ch==Qe(e.doc,a.line).text.length&&a.line<e.lastLine()&&(a=he(a.line+1,0)),i.line<n.viewFrom||a.line>n.viewTo-1)return!1;var h,v,b;i.line==n.viewFrom||(h=Ti(e,i.line))==0?(v=E(n.view[0].line),b=n.view[0].node):(v=E(n.view[h].line),b=n.view[h-1].node.nextSibling);var _=Ti(e,a.line),T,H;if(_==n.view.length-1?(T=n.viewTo-1,H=n.lineDiv.lastChild):(T=E(n.view[_+1].line)-1,H=n.view[_+1].node.previousSibling),!b)return!1;for(var Y=e.doc.splitLines(Sp(e,b,H,v,T)),ae=Tr(e.doc,he(v,0),he(T,Qe(e.doc,T).text.length));Y.length>1&&ae.length>1;)if(We(Y)==We(ae))Y.pop(),ae.pop(),T--;else if(Y[0]==ae[0])Y.shift(),ae.shift(),v++;else break;for(var re=0,ve=0,_e=Y[0],Ae=ae[0],Ee=Math.min(_e.length,Ae.length);re<Ee&&_e.charCodeAt(re)==Ae.charCodeAt(re);)++re;for(var He=We(Y),Me=We(ae),Je=Math.min(He.length-(Y.length==1?re:0),Me.length-(ae.length==1?re:0));ve<Je&&He.charCodeAt(He.length-ve-1)==Me.charCodeAt(Me.length-ve-1);)++ve;if(Y.length==1&&ae.length==1&&v==i.line)for(;re&&re>i.ch&&He.charCodeAt(He.length-ve-1)==Me.charCodeAt(Me.length-ve-1);)re--,ve++;Y[Y.length-1]=He.slice(0,He.length-ve).replace(/^\u200b+/,""),Y[0]=Y[0].slice(re).replace(/\u200b+$/,"");var ct=he(v,re),Ze=he(T,ae.length?We(ae).length-ve:0);if(Y.length>1||Y[0]||qe(ct,Ze))return ra(e.doc,Y,ct,Ze,"+input"),!0},Rt.prototype.ensurePolled=function(){this.forceCompositionEnd()},Rt.prototype.reset=function(){this.forceCompositionEnd()},Rt.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},Rt.prototype.readFromDOMSoon=function(){var e=this;this.readDOMTimeout==null&&(this.readDOMTimeout=setTimeout(function(){if(e.readDOMTimeout=null,e.composing)if(e.composing.done)e.composing=null;else return;e.updateFromDOM()},80))},Rt.prototype.updateFromDOM=function(){var e=this;(this.cm.isReadOnly()||!this.pollContent())&&En(this.cm,function(){return ur(e.cm)})},Rt.prototype.setUneditable=function(e){e.contentEditable="false"},Rt.prototype.onKeyPress=function(e){e.charCode==0||this.composing||(e.preventDefault(),this.cm.isReadOnly()||fn(this.cm,$l)(this.cm,String.fromCharCode(e.charCode==null?e.keyCode:e.charCode),0))},Rt.prototype.readOnlyChanged=function(e){this.div.contentEditable=String(e!="nocursor")},Rt.prototype.onContextMenu=function(){},Rt.prototype.resetPosition=function(){},Rt.prototype.needsContentAttribute=!0;function Yu(e,n){var s=yl(e,n.line);if(!s||s.hidden)return null;var i=Qe(e.doc,n.line),a=Ic(s,i,n.line),h=St(i,e.doc.direction),v="left";if(h){var b=Rr(h,n.ch);v=b%2?"right":"left"}var _=jo(a.map,n.ch,v);return _.offset=_.collapse=="right"?_.end:_.start,_}function Xl(e){for(var n=e;n;n=n.parentNode)if(/CodeMirror-gutter-wrapper/.test(n.className))return!0;return!1}function Pr(e,n){return n&&(e.bad=!0),e}function Sp(e,n,s,i,a){var h="",v=!1,b=e.doc.lineSeparator(),_=!1;function T(re){return function(ve){return ve.id==re}}function H(){v&&(h+=b,_&&(h+=b),v=_=!1)}function Y(re){re&&(H(),h+=re)}function ae(re){if(re.nodeType==1){var ve=re.getAttribute("cm-text");if(ve){Y(ve);return}var _e=re.getAttribute("cm-marker"),Ae;if(_e){var Ee=e.findMarks(he(i,0),he(a+1,0),T(+_e));Ee.length&&(Ae=Ee[0].find(0))&&Y(Tr(e.doc,Ae.from,Ae.to).join(b));return}if(re.getAttribute("contenteditable")=="false")return;var He=/^(pre|div|p|li|table|br)$/i.test(re.nodeName);if(!/^br$/i.test(re.nodeName)&&re.textContent.length==0)return;He&&H();for(var Me=0;Me<re.childNodes.length;Me++)ae(re.childNodes[Me]);/^(pre|p)$/i.test(re.nodeName)&&(_=!0),He&&(v=!0)}else re.nodeType==3&&Y(re.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;ae(n),n!=s;)n=n.nextSibling,_=!1;return h}function Qo(e,n,s){var i;if(n==e.display.lineDiv){if(i=e.display.lineDiv.childNodes[s],!i)return Pr(e.clipPos(he(e.display.viewTo-1)),!0);n=null,s=0}else for(i=n;;i=i.parentNode){if(!i||i==e.display.lineDiv)return null;if(i.parentNode&&i.parentNode==e.display.lineDiv)break}for(var a=0;a<e.display.view.length;a++){var h=e.display.view[a];if(h.node==i)return Vu(h,n,s)}}function Vu(e,n,s){var i=e.text.firstChild,a=!1;if(!n||!L(i,n))return Pr(he(E(e.line),0),!0);if(n==i&&(a=!0,n=i.childNodes[s],s=0,!n)){var h=e.rest?We(e.rest):e.line;return Pr(he(E(h),h.text.length),a)}var v=n.nodeType==3?n:null,b=n;for(!v&&n.childNodes.length==1&&n.firstChild.nodeType==3&&(v=n.firstChild,s&&(s=v.nodeValue.length));b.parentNode!=i;)b=b.parentNode;var _=e.measure,T=_.maps;function H(Ae,Ee,He){for(var Me=-1;Me<(T?T.length:0);Me++)for(var Je=Me<0?_.map:T[Me],ct=0;ct<Je.length;ct+=3){var Ze=Je[ct+2];if(Ze==Ae||Ze==Ee){var _t=E(Me<0?e.line:e.rest[Me]),Tt=Je[ct]+He;return(He<0||Ze!=Ae)&&(Tt=Je[ct+(He?1:0)]),he(_t,Tt)}}}var Y=H(v,b,s);if(Y)return Pr(Y,a);for(var ae=b.nextSibling,re=v?v.nodeValue.length-s:0;ae;ae=ae.nextSibling){if(Y=H(ae,ae.firstChild,0),Y)return Pr(he(Y.line,Y.ch-re),a);re+=ae.textContent.length}for(var ve=b.previousSibling,_e=s;ve;ve=ve.previousSibling){if(Y=H(ve,ve.firstChild,-1),Y)return Pr(he(Y.line,Y.ch+_e),a);_e+=ve.textContent.length}}var gn=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new nt,this.hasSelection=!1,this.composing=null,this.resetting=!1};gn.prototype.init=function(e){var n=this,s=this,i=this.cm;this.createField(e);var a=this.textarea;e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),F&&(a.style.width="0px"),it(a,"input",function(){w&&S>=9&&n.hasSelection&&(n.hasSelection=null),s.poll()}),it(a,"paste",function(v){Yt(i,v)||$u(v,i)||(i.state.pasteIncoming=+new Date,s.fastPoll())});function h(v){if(!Yt(i,v)){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()});else if(i.options.lineWiseCopyCut){var b=Gl(i);no({lineWise:!0,text:b.text}),v.type=="cut"?i.setSelections(b.ranges,null,Bt):(s.prevInput="",a.value=b.text.join(`
`),X(a))}else return;v.type=="cut"&&(i.state.cutIncoming=+new Date)}}it(a,"cut",h),it(a,"copy",h),it(e.scroller,"paste",function(v){if(!(Yi(e,v)||Yt(i,v))){if(!a.dispatchEvent){i.state.pasteIncoming=+new Date,s.focus();return}var b=new Event("paste");b.clipboardData=v.clipboardData,a.dispatchEvent(b)}}),it(e.lineSpace,"selectstart",function(v){Yi(e,v)||Jt(v)}),it(a,"compositionstart",function(){var v=i.getCursor("from");s.composing&&s.composing.range.clear(),s.composing={start:v,range:i.markText(v,i.getCursor("to"),{className:"CodeMirror-composing"})}}),it(a,"compositionend",function(){s.composing&&(s.poll(),s.composing.range.clear(),s.composing=null)})},gn.prototype.createField=function(e){this.wrapper=Vl(),this.textarea=this.wrapper.firstChild;var n=this.cm.options;Yl(this.textarea,n.spellcheck,n.autocorrect,n.autocapitalize)},gn.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},gn.prototype.prepareSelection=function(){var e=this.cm,n=e.display,s=e.doc,i=_l(e);if(e.options.moveInputWithCursor){var a=Sn(e,s.sel.primary().head,"div"),h=n.wrapper.getBoundingClientRect(),v=n.lineDiv.getBoundingClientRect();i.teTop=Math.max(0,Math.min(n.wrapper.clientHeight-10,a.top+v.top-h.top)),i.teLeft=Math.max(0,Math.min(n.wrapper.clientWidth-10,a.left+v.left-h.left))}return i},gn.prototype.showSelection=function(e){var n=this.cm,s=n.display;we(s.cursorDiv,e.cursors),we(s.selectionDiv,e.selection),e.teTop!=null&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},gn.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var n=this.cm;if(this.resetting=!0,n.somethingSelected()){this.prevInput="";var s=n.getSelection();this.textarea.value=s,n.state.focused&&X(this.textarea),w&&S>=9&&(this.hasSelection=s)}else e||(this.prevInput=this.textarea.value="",w&&S>=9&&(this.hasSelection=null));this.resetting=!1}},gn.prototype.getField=function(){return this.textarea},gn.prototype.supportsTouch=function(){return!1},gn.prototype.focus=function(){if(this.cm.options.readOnly!="nocursor"&&(!K||D(Ue(this.textarea))!=this.textarea))try{this.textarea.focus()}catch{}},gn.prototype.blur=function(){this.textarea.blur()},gn.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},gn.prototype.receivedFocus=function(){this.slowPoll()},gn.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,function(){e.poll(),e.cm.state.focused&&e.slowPoll()})},gn.prototype.fastPoll=function(){var e=!1,n=this;n.pollingFast=!0;function s(){var i=n.poll();!i&&!e?(e=!0,n.polling.set(60,s)):(n.pollingFast=!1,n.slowPoll())}n.polling.set(20,s)},gn.prototype.poll=function(){var e=this,n=this.cm,s=this.textarea,i=this.prevInput;if(this.contextMenuPending||this.resetting||!n.state.focused||Yr(s)&&!i&&!this.composing||n.isReadOnly()||n.options.disableInput||n.state.keySeq)return!1;var a=s.value;if(a==i&&!n.somethingSelected())return!1;if(w&&S>=9&&this.hasSelection===a||q&&/[\uf700-\uf7ff]/.test(a))return n.display.input.reset(),!1;if(n.doc.sel==n.display.selForContextMenu){var h=a.charCodeAt(0);if(h==8203&&!i&&(i="​"),h==8666)return this.reset(),this.cm.execCommand("undo")}for(var v=0,b=Math.min(i.length,a.length);v<b&&i.charCodeAt(v)==a.charCodeAt(v);)++v;return En(n,function(){$l(n,a.slice(v),i.length-v,null,e.composing?"*compose":null),a.length>1e3||a.indexOf(`
`)>-1?s.value=e.prevInput="":e.prevInput=a,e.composing&&(e.composing.range.clear(),e.composing.range=n.markText(e.composing.start,n.getCursor("to"),{className:"CodeMirror-composing"}))}),!0},gn.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},gn.prototype.onKeyPress=function(){w&&S>=9&&(this.hasSelection=null),this.fastPoll()},gn.prototype.onContextMenu=function(e){var n=this,s=n.cm,i=s.display,a=n.textarea;n.contextMenuPending&&n.contextMenuPending();var h=bs(s,e),v=i.scroller.scrollTop;if(!h||W)return;var b=s.options.resetSelectionOnContextMenu;b&&s.doc.sel.contains(h)==-1&&fn(s,Hn)(s.doc,Fn(h),Bt);var _=a.style.cssText,T=n.wrapper.style.cssText,H=n.wrapper.offsetParent.getBoundingClientRect();n.wrapper.style.cssText="position: static",a.style.cssText=`position: absolute; width: 30px; height: 30px;
      top: `+(e.clientY-H.top-5)+"px; left: "+(e.clientX-H.left-5)+`px;
      z-index: 1000; background: `+(w?"rgba(255, 255, 255, .05)":"transparent")+`;
      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);`;var Y;N&&(Y=a.ownerDocument.defaultView.scrollY),i.input.focus(),N&&a.ownerDocument.defaultView.scrollTo(null,Y),i.input.reset(),s.somethingSelected()||(a.value=n.prevInput=" "),n.contextMenuPending=re,i.selForContextMenu=s.doc.sel,clearTimeout(i.detectingSelectAll);function ae(){if(a.selectionStart!=null){var _e=s.somethingSelected(),Ae="​"+(_e?a.value:"");a.value="⇚",a.value=Ae,n.prevInput=_e?"":"​",a.selectionStart=1,a.selectionEnd=Ae.length,i.selForContextMenu=s.doc.sel}}function re(){if(n.contextMenuPending==re&&(n.contextMenuPending=!1,n.wrapper.style.cssText=T,a.style.cssText=_,w&&S<9&&i.scrollbars.setScrollTop(i.scroller.scrollTop=v),a.selectionStart!=null)){(!w||w&&S<9)&&ae();var _e=0,Ae=function(){i.selForContextMenu==s.doc.sel&&a.selectionStart==0&&a.selectionEnd>0&&n.prevInput=="​"?fn(s,ns)(s):_e++<10?i.detectingSelectAll=setTimeout(Ae,500):(i.selForContextMenu=null,i.input.reset())};i.detectingSelectAll=setTimeout(Ae,200)}}if(w&&S>=9&&ae(),Se){gr(e);var ve=function(){en(window,"mouseup",ve),setTimeout(re,20)};it(window,"mouseup",ve)}else setTimeout(re,50)},gn.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled=e=="nocursor",this.textarea.readOnly=!!e},gn.prototype.setUneditable=function(){},gn.prototype.needsContentAttribute=!1;function dd(e,n){if(n=n?$e(n):{},n.value=e.value,!n.tabindex&&e.tabIndex&&(n.tabindex=e.tabIndex),!n.placeholder&&e.placeholder&&(n.placeholder=e.placeholder),n.autofocus==null){var s=D(Ue(e));n.autofocus=s==e||e.getAttribute("autofocus")!=null&&s==document.body}function i(){e.value=b.getValue()}var a;if(e.form&&(it(e.form,"submit",i),!n.leaveSubmitMethodAlone)){var h=e.form;a=h.submit;try{var v=h.submit=function(){i(),h.submit=a,h.submit(),h.submit=v}}catch{}}n.finishInit=function(_){_.save=i,_.getTextArea=function(){return e},_.toTextArea=function(){_.toTextArea=isNaN,i(),e.parentNode.removeChild(_.getWrapperElement()),e.style.display="",e.form&&(en(e.form,"submit",i),!n.leaveSubmitMethodAlone&&typeof e.form.submit=="function"&&(e.form.submit=a))}},e.style.display="none";var b=Zt(function(_){return e.parentNode.insertBefore(_,e.nextSibling)},n);return b}function Zo(e){e.off=en,e.on=it,e.wheelEventPixels=Ts,e.Doc=At,e.splitLines=On,e.countColumn=Ie,e.findColumn=lt,e.isWordChar=Ke,e.Pass=Gt,e.signal=Dt,e.Line=rt,e.changeEnd=Wn,e.scrollbarModel=Uc,e.Pos=he,e.cmpPos=qe,e.modes=ai,e.mimeModes=Mr,e.resolveMode=Fi,e.getMode=jr,e.modeExtensions=Si,e.extendMode=us,e.copyState=mt,e.startState=zr,e.innerMode=oi,e.commands=Za,e.keyMap=Oi,e.keyName=Pu,e.isModifierKey=Nu,e.lookupKey=la,e.normalizeKeyMap=Jc,e.StringStream=Xt,e.SharedTextMarker=sa,e.TextMarker=vi,e.LineWidget=Ri,e.e_preventDefault=Jt,e.e_stopPropagation=mr,e.e_stop=gr,e.addClass=z,e.contains=L,e.rmClass=Fe,e.keyNames=ni}br(Zt),Jl(Zt);var dr="iter insert remove copy getEditor constructor".split(" ");for(var Ql in At.prototype)At.prototype.hasOwnProperty(Ql)&&Ve(dr,Ql)<0&&(Zt.prototype[Ql]=(function(e){return function(){return e.apply(this.doc,arguments)}})(At.prototype[Ql]));return yn(At),Zt.inputStyles={textarea:gn,contenteditable:Rt},Zt.defineMode=function(e){!Zt.defaults.mode&&e!="null"&&(Zt.defaults.mode=e),sr.apply(this,arguments)},Zt.defineMIME=ki,Zt.defineMode("null",function(){return{token:function(e){return e.skipToEnd()}}}),Zt.defineMIME("text/plain","null"),Zt.defineExtension=function(e,n){Zt.prototype[e]=n},Zt.defineDocExtension=function(e,n){At.prototype[e]=n},Zt.fromTextArea=dd,Zo(Zt),Zt.version="5.65.21",Zt}))})(zd)),zd.exports}var Qb=ls();const Gf=Nm(Qb);var Yf={exports:{}},Vf;function Zb(){return Vf||(Vf=1,(function(l,c){(function(d){d(ls())})(function(d){function f(S){return new RegExp("^(("+S.join(")|(")+"))\\b")}var m=f(["and","or","not","is"]),y=["as","assert","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","lambda","pass","raise","return","try","while","with","yield","in","False","True"],k=["abs","all","any","bin","bool","bytearray","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip","__import__","NotImplemented","Ellipsis","__debug__"];d.registerHelper("hintWords","python",y.concat(k).concat(["exec","print"]));function C(S){return S.scopes[S.scopes.length-1]}d.defineMode("python",function(S,N){for(var M="error",j=N.delimiters||N.singleDelimiters||/^[\(\)\[\]\{\}@,:`=;\.\\]/,U=[N.singleOperators,N.doubleOperators,N.doubleDelimiters,N.tripleDelimiters,N.operators||/^([-+*/%\/&|^]=?|[<>=]+|\/\/=?|\*\*=?|!=|[~!@]|\.\.\.)/],W=0;W<U.length;W++)U[W]||U.splice(W--,1);var $=N.hangingIndent||S.indentUnit,Z=y,A=k;N.extra_keywords!=null&&(Z=Z.concat(N.extra_keywords)),N.extra_builtins!=null&&(A=A.concat(N.extra_builtins));var F=!(N.version&&Number(N.version)<3);if(F){var B=N.identifiers||/^[_A-Za-z\u00A1-\uFFFF][_A-Za-z0-9\u00A1-\uFFFF]*/;Z=Z.concat(["nonlocal","None","aiter","anext","async","await","breakpoint","match","case"]),A=A.concat(["ascii","bytes","exec","print"]);var K=new RegExp(`^(([rbuf]|(br)|(rb)|(fr)|(rf))?('{3}|"{3}|['"]))`,"i")}else{var B=N.identifiers||/^[_A-Za-z][_A-Za-z0-9]*/;Z=Z.concat(["exec","print"]),A=A.concat(["apply","basestring","buffer","cmp","coerce","execfile","file","intern","long","raw_input","reduce","reload","unichr","unicode","xrange","None"]);var K=new RegExp(`^(([rubf]|(ur)|(br))?('{3}|"{3}|['"]))`,"i")}var q=f(Z),ue=f(A);function J(ee,Q){var L=ee.sol()&&Q.lastToken!="\\";if(L&&(Q.indent=ee.indentation()),L&&C(Q).type=="py"){var D=C(Q).offset;if(ee.eatSpace()){var z=ee.indentation();return z>D?oe(Q):z<D&&ne(ee,Q)&&ee.peek()!="#"&&(Q.errorToken=!0),null}else{var O=le(ee,Q);return D>0&&ne(ee,Q)&&(O+=" "+M),O}}return le(ee,Q)}function le(ee,Q,L){if(ee.eatSpace())return null;if(!L&&ee.match(/^#.*/))return"comment";if(ee.match(/^[0-9\.]/,!1)){var D=!1;if(ee.match(/^[\d_]*\.\d+(e[\+\-]?\d+)?/i)&&(D=!0),ee.match(/^[\d_]+\.\d*/)&&(D=!0),ee.match(/^\.\d+/)&&(D=!0),D)return ee.eat(/J/i),"number";var z=!1;if(ee.match(/^0x[0-9a-f_]+/i)&&(z=!0),ee.match(/^0b[01_]+/i)&&(z=!0),ee.match(/^0o[0-7_]+/i)&&(z=!0),ee.match(/^[1-9][\d_]*(e[\+\-]?[\d_]+)?/)&&(ee.eat(/J/i),z=!0),ee.match(/^0(?![\dx])/i)&&(z=!0),z)return ee.eat(/L/i),"number"}if(ee.match(K)){var O=ee.current().toLowerCase().indexOf("f")!==-1;return O?(Q.tokenize=Ce(ee.current(),Q.tokenize),Q.tokenize(ee,Q)):(Q.tokenize=Se(ee.current(),Q.tokenize),Q.tokenize(ee,Q))}for(var X=0;X<U.length;X++)if(ee.match(U[X]))return"operator";return ee.match(j)?"punctuation":Q.lastToken=="."&&ee.match(B)?"property":ee.match(q)||ee.match(m)?"keyword":ee.match(ue)?"builtin":ee.match(/^(self|cls)\b/)?"variable-2":ee.match(B)?Q.lastToken=="def"||Q.lastToken=="class"?"def":"variable":(ee.next(),L?null:M)}function Ce(ee,Q){for(;"rubf".indexOf(ee.charAt(0).toLowerCase())>=0;)ee=ee.substr(1);var L=ee.length==1,D="string";function z(X){return function(be,Te){var Ue=le(be,Te,!0);return Ue=="punctuation"&&(be.current()=="{"?Te.tokenize=z(X+1):be.current()=="}"&&(X>1?Te.tokenize=z(X-1):Te.tokenize=O)),Ue}}function O(X,be){for(;!X.eol();)if(X.eatWhile(/[^'"\{\}\\]/),X.eat("\\")){if(X.next(),L&&X.eol())return D}else{if(X.match(ee))return be.tokenize=Q,D;if(X.match("{{"))return D;if(X.match("{",!1))return be.tokenize=z(0),X.current()?D:be.tokenize(X,be);if(X.match("}}"))return D;if(X.match("}"))return M;X.eat(/['"]/)}if(L){if(N.singleLineStringErrors)return M;be.tokenize=Q}return D}return O.isString=!0,O}function Se(ee,Q){for(;"rubf".indexOf(ee.charAt(0).toLowerCase())>=0;)ee=ee.substr(1);var L=ee.length==1,D="string";function z(O,X){for(;!O.eol();)if(O.eatWhile(/[^'"\\]/),O.eat("\\")){if(O.next(),L&&O.eol())return D}else{if(O.match(ee))return X.tokenize=Q,D;O.eat(/['"]/)}if(L){if(N.singleLineStringErrors)return M;X.tokenize=Q}return D}return z.isString=!0,z}function oe(ee){for(;C(ee).type!="py";)ee.scopes.pop();ee.scopes.push({offset:C(ee).offset+S.indentUnit,type:"py",align:null})}function Fe(ee,Q,L){var D=ee.match(/^[\s\[\{\(]*(?:#|$)/,!1)?null:ee.column()+1;Q.scopes.push({offset:Q.indent+$,type:L,align:D})}function ne(ee,Q){for(var L=ee.indentation();Q.scopes.length>1&&C(Q).offset>L;){if(C(Q).type!="py")return!0;Q.scopes.pop()}return C(Q).offset!=L}function we(ee,Q){ee.sol()&&(Q.beginningOfLine=!0,Q.dedent=!1);var L=Q.tokenize(ee,Q),D=ee.current();if(Q.beginningOfLine&&D=="@")return ee.match(B,!1)?"meta":F?"operator":M;if(/\S/.test(D)&&(Q.beginningOfLine=!1),(L=="variable"||L=="builtin")&&Q.lastToken=="meta"&&(L="meta"),(D=="pass"||D=="return")&&(Q.dedent=!0),D=="lambda"&&(Q.lambda=!0),D==":"&&!Q.lambda&&C(Q).type=="py"&&ee.match(/^\s*(?:#|$)/,!1)&&oe(Q),D.length==1&&!/string|comment/.test(L)){var z="[({".indexOf(D);if(z!=-1&&Fe(ee,Q,"])}".slice(z,z+1)),z="])}".indexOf(D),z!=-1)if(C(Q).type==D)Q.indent=Q.scopes.pop().offset-$;else return M}return Q.dedent&&ee.eol()&&C(Q).type=="py"&&Q.scopes.length>1&&Q.scopes.pop(),L}var P={startState:function(ee){return{tokenize:J,scopes:[{offset:ee||0,type:"py",align:null}],indent:ee||0,lastToken:null,lambda:!1,dedent:0}},token:function(ee,Q){var L=Q.errorToken;L&&(Q.errorToken=!1);var D=we(ee,Q);return D&&D!="comment"&&(Q.lastToken=D=="keyword"||D=="punctuation"?ee.current():D),D=="punctuation"&&(D=null),ee.eol()&&Q.lambda&&(Q.lambda=!1),L?D+" "+M:D},indent:function(ee,Q){if(ee.tokenize!=J)return ee.tokenize.isString?d.Pass:0;var L=C(ee),D=L.type==Q.charAt(0)||L.type=="py"&&!ee.dedent&&/^(else:|elif |except |finally:)/.test(Q);return L.align!=null?L.align-(D?1:0):L.offset-(D?$:0)},electricInput:/^\s*([\}\]\)]|else:|elif |except |finally:)$/,closeBrackets:{triples:`'"`},lineComment:"#",fold:"indent"};return P}),d.defineMIME("text/x-python","python");var w=function(S){return S.split(" ")};d.defineMIME("text/x-cython",{name:"python",extra_keywords:w("by cdef cimport cpdef ctypedef enum except extern gil include nogil property public readonly struct union DEF IF ELIF ELSE")})})})()),Yf.exports}Zb();var Jf={exports:{}},Xf;function og(){return Xf||(Xf=1,(function(l,c){(function(d){d(ls())})(function(d){d.defineMode("javascript",function(f,m){var y=f.indentUnit,k=m.statementIndent,C=m.jsonld,w=m.json||C,S=m.trackScope!==!1,N=m.typescript,M=m.wordCharacters||/[\w$\xa1-\uffff]/,j=(function(){function E(Ut){return{type:Ut,style:"keyword"}}var G=E("keyword a"),xe=E("keyword b"),Pe=E("keyword c"),he=E("keyword d"),qe=E("operator"),jt={type:"atom",style:"atom"};return{if:E("if"),while:G,with:G,else:xe,do:xe,try:xe,finally:xe,return:he,break:he,continue:he,new:E("new"),delete:Pe,void:Pe,throw:Pe,debugger:E("debugger"),var:E("var"),const:E("var"),let:E("var"),function:E("function"),catch:E("catch"),for:E("for"),switch:E("switch"),case:E("case"),default:E("default"),in:qe,typeof:qe,instanceof:qe,true:jt,false:jt,null:jt,undefined:jt,NaN:jt,Infinity:jt,this:E("this"),class:E("class"),super:E("atom"),yield:Pe,export:E("export"),import:E("import"),extends:Pe,await:Pe}})(),U=/[+\-*&%=<>!?|~^@]/,W=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function $(E){for(var G=!1,xe,Pe=!1;(xe=E.next())!=null;){if(!G){if(xe=="/"&&!Pe)return;xe=="["?Pe=!0:Pe&&xe=="]"&&(Pe=!1)}G=!G&&xe=="\\"}}var Z,A;function F(E,G,xe){return Z=E,A=xe,G}function B(E,G){var xe=E.next();if(xe=='"'||xe=="'")return G.tokenize=K(xe),G.tokenize(E,G);if(xe=="."&&E.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return F("number","number");if(xe=="."&&E.match(".."))return F("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(xe))return F(xe);if(xe=="="&&E.eat(">"))return F("=>","operator");if(xe=="0"&&E.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return F("number","number");if(/\d/.test(xe))return E.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),F("number","number");if(xe=="/")return E.eat("*")?(G.tokenize=q,q(E,G)):E.eat("/")?(E.skipToEnd(),F("comment","comment")):Mn(E,G,1)?($(E),E.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),F("regexp","string-2")):(E.eat("="),F("operator","operator",E.current()));if(xe=="`")return G.tokenize=ue,ue(E,G);if(xe=="#"&&E.peek()=="!")return E.skipToEnd(),F("meta","meta");if(xe=="#"&&E.eatWhile(M))return F("variable","property");if(xe=="<"&&E.match("!--")||xe=="-"&&E.match("->")&&!/\S/.test(E.string.slice(0,E.start)))return E.skipToEnd(),F("comment","comment");if(U.test(xe))return(xe!=">"||!G.lexical||G.lexical.type!=">")&&(E.eat("=")?(xe=="!"||xe=="=")&&E.eat("="):/[<>*+\-|&?]/.test(xe)&&(E.eat(xe),xe==">"&&E.eat(xe))),xe=="?"&&E.eat(".")?F("."):F("operator","operator",E.current());if(M.test(xe)){E.eatWhile(M);var Pe=E.current();if(G.lastType!="."){if(j.propertyIsEnumerable(Pe)){var he=j[Pe];return F(he.type,he.style,Pe)}if(Pe=="async"&&E.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return F("async","keyword",Pe)}return F("variable","variable",Pe)}}function K(E){return function(G,xe){var Pe=!1,he;if(C&&G.peek()=="@"&&G.match(W))return xe.tokenize=B,F("jsonld-keyword","meta");for(;(he=G.next())!=null&&!(he==E&&!Pe);)Pe=!Pe&&he=="\\";return Pe||(xe.tokenize=B),F("string","string")}}function q(E,G){for(var xe=!1,Pe;Pe=E.next();){if(Pe=="/"&&xe){G.tokenize=B;break}xe=Pe=="*"}return F("comment","comment")}function ue(E,G){for(var xe=!1,Pe;(Pe=E.next())!=null;){if(!xe&&(Pe=="`"||Pe=="$"&&E.eat("{"))){G.tokenize=B;break}xe=!xe&&Pe=="\\"}return F("quasi","string-2",E.current())}var J="([{}])";function le(E,G){G.fatArrowAt&&(G.fatArrowAt=null);var xe=E.string.indexOf("=>",E.start);if(!(xe<0)){if(N){var Pe=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(E.string.slice(E.start,xe));Pe&&(xe=Pe.index)}for(var he=0,qe=!1,jt=xe-1;jt>=0;--jt){var Ut=E.string.charAt(jt),hn=J.indexOf(Ut);if(hn>=0&&hn<3){if(!he){++jt;break}if(--he==0){Ut=="("&&(qe=!0);break}}else if(hn>=3&&hn<6)++he;else if(M.test(Ut))qe=!0;else if(/["'\/`]/.test(Ut))for(;;--jt){if(jt==0)return;var Fr=E.string.charAt(jt-1);if(Fr==Ut&&E.string.charAt(jt-2)!="\\"){jt--;break}}else if(qe&&!he){++jt;break}}qe&&!he&&(G.fatArrowAt=jt)}}var Ce={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function Se(E,G,xe,Pe,he,qe){this.indented=E,this.column=G,this.type=xe,this.prev=he,this.info=qe,Pe!=null&&(this.align=Pe)}function oe(E,G){if(!S)return!1;for(var xe=E.localVars;xe;xe=xe.next)if(xe.name==G)return!0;for(var Pe=E.context;Pe;Pe=Pe.prev)for(var xe=Pe.vars;xe;xe=xe.next)if(xe.name==G)return!0}function Fe(E,G,xe,Pe,he){var qe=E.cc;for(ne.state=E,ne.stream=he,ne.marked=null,ne.cc=qe,ne.style=G,E.lexical.hasOwnProperty("align")||(E.lexical.align=!0);;){var jt=qe.length?qe.pop():w?Ve:Ie;if(jt(xe,Pe)){for(;qe.length&&qe[qe.length-1].lex;)qe.pop()();return ne.marked?ne.marked:xe=="variable"&&oe(E,Pe)?"variable-2":G}}}var ne={state:null,marked:null,cc:null};function we(){for(var E=arguments.length-1;E>=0;E--)ne.cc.push(arguments[E])}function P(){return we.apply(null,arguments),!0}function ee(E,G){for(var xe=G;xe;xe=xe.next)if(xe.name==E)return!0;return!1}function Q(E){var G=ne.state;if(ne.marked="def",!!S){if(G.context){if(G.lexical.info=="var"&&G.context&&G.context.block){var xe=L(E,G.context);if(xe!=null){G.context=xe;return}}else if(!ee(E,G.localVars)){G.localVars=new O(E,G.localVars);return}}m.globalVars&&!ee(E,G.globalVars)&&(G.globalVars=new O(E,G.globalVars))}}function L(E,G){if(G)if(G.block){var xe=L(E,G.prev);return xe?xe==G.prev?G:new z(xe,G.vars,!0):null}else return ee(E,G.vars)?G:new z(G.prev,new O(E,G.vars),!1);else return null}function D(E){return E=="public"||E=="private"||E=="protected"||E=="abstract"||E=="readonly"}function z(E,G,xe){this.prev=E,this.vars=G,this.block=xe}function O(E,G){this.name=E,this.next=G}var X=new O("this",new O("arguments",null));function be(){ne.state.context=new z(ne.state.context,ne.state.localVars,!1),ne.state.localVars=X}function Te(){ne.state.context=new z(ne.state.context,ne.state.localVars,!0),ne.state.localVars=null}be.lex=Te.lex=!0;function Ue(){ne.state.localVars=ne.state.context.vars,ne.state.context=ne.state.context.prev}Ue.lex=!0;function Ne(E,G){var xe=function(){var Pe=ne.state,he=Pe.indented;if(Pe.lexical.type=="stat")he=Pe.lexical.indented;else for(var qe=Pe.lexical;qe&&qe.type==")"&&qe.align;qe=qe.prev)he=qe.indented;Pe.lexical=new Se(he,ne.stream.column(),E,null,Pe.lexical,G)};return xe.lex=!0,xe}function Oe(){var E=ne.state;E.lexical.prev&&(E.lexical.type==")"&&(E.indented=E.lexical.indented),E.lexical=E.lexical.prev)}Oe.lex=!0;function $e(E){function G(xe){return xe==E?P():E==";"||xe=="}"||xe==")"||xe=="]"?we():P(G)}return G}function Ie(E,G){return E=="var"?P(Ne("vardef",G),mr,$e(";"),Oe):E=="keyword a"?P(Ne("form"),Gt,Ie,Oe):E=="keyword b"?P(Ne("form"),Ie,Oe):E=="keyword d"?ne.stream.match(/^\s*$/,!1)?P():P(Ne("stat"),on,$e(";"),Oe):E=="debugger"?P($e(";")):E=="{"?P(Ne("}"),Te,Tn,Oe,Ue):E==";"?P():E=="if"?(ne.state.lexical.info=="else"&&ne.state.cc[ne.state.cc.length-1]==Oe&&ne.state.cc.pop()(),P(Ne("form"),Gt,Ie,Oe,Or)):E=="function"?P(On):E=="for"?P(Ne("form"),Te,Gr,Ie,Ue,Oe):E=="class"||N&&G=="interface"?(ne.marked="keyword",P(Ne("form",E=="class"?E:G),ai,Oe)):E=="variable"?N&&G=="declare"?(ne.marked="keyword",P(Ie)):N&&(G=="module"||G=="enum"||G=="type")&&ne.stream.match(/^\s*\w/,!1)?(ne.marked="keyword",G=="enum"?P(Qe):G=="type"?P(Fs,$e("operator"),St,$e(";")):P(Ne("form"),ln,$e("{"),Ne("}"),Tn,Oe,Oe)):N&&G=="namespace"?(ne.marked="keyword",P(Ne("form"),Ve,Ie,Oe)):N&&G=="abstract"?(ne.marked="keyword",P(Ie)):P(Ne("stat"),pt):E=="switch"?P(Ne("form"),Gt,$e("{"),Ne("}","switch"),Te,Tn,Oe,Oe,Ue):E=="case"?P(Ve,$e(":")):E=="default"?P($e(":")):E=="catch"?P(Ne("form"),be,nt,Ie,Oe,Ue):E=="export"?P(Ne("stat"),Fi,Oe):E=="import"?P(Ne("stat"),Si,Oe):E=="async"?P(Ie):G=="@"?P(Ve,Ie):we(Ne("stat"),Ve,$e(";"),Oe)}function nt(E){if(E=="(")return P(Dn,$e(")"))}function Ve(E,G){return Bt(E,G,!1)}function zt(E,G){return Bt(E,G,!0)}function Gt(E){return E!="("?we():P(Ne(")"),on,$e(")"),Oe)}function Bt(E,G,xe){if(ne.state.fatArrowAt==ne.stream.start){var Pe=xe?Ge:We;if(E=="(")return P(be,Ne(")"),yt(Dn,")"),Oe,$e("=>"),Pe,Ue);if(E=="variable")return we(be,ln,$e("=>"),Pe,Ue)}var he=xe?lt:kt;return Ce.hasOwnProperty(E)?P(he):E=="function"?P(On,he):E=="class"||N&&G=="interface"?(ne.marked="keyword",P(Ne("form"),ka,Oe)):E=="keyword c"||E=="async"?P(xe?zt:Ve):E=="("?P(Ne(")"),on,$e(")"),Oe,he):E=="operator"||E=="spread"?P(xe?zt:Ve):E=="["?P(Ne("]"),Xt,Oe,he):E=="{"?$t(ut,"}",null,he):E=="quasi"?we(at,he):E=="new"?P(ce(xe)):P()}function on(E){return E.match(/[;\}\)\],]/)?we():we(Ve)}function kt(E,G){return E==","?P(on):lt(E,G,!1)}function lt(E,G,xe){var Pe=xe==!1?kt:lt,he=xe==!1?Ve:zt;if(E=="=>")return P(be,xe?Ge:We,Ue);if(E=="operator")return/\+\+|--/.test(G)||N&&G=="!"?P(Pe):N&&G=="<"&&ne.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?P(Ne(">"),yt(St,">"),Oe,Pe):G=="?"?P(Ve,$e(":"),he):P(he);if(E=="quasi")return we(at,Pe);if(E!=";"){if(E=="(")return $t(zt,")","call",Pe);if(E==".")return P(Ke,Pe);if(E=="[")return P(Ne("]"),on,$e("]"),Oe,Pe);if(N&&G=="as")return ne.marked="keyword",P(St,Pe);if(E=="regexp")return ne.state.lastType=ne.marked="operator",ne.stream.backUp(ne.stream.pos-ne.stream.start-1),P(he)}}function at(E,G){return E!="quasi"?we():G.slice(G.length-2)!="${"?P(at):P(on,Xe)}function Xe(E){if(E=="}")return ne.marked="string-2",ne.state.tokenize=ue,P(at)}function We(E){return le(ne.stream,ne.state),we(E=="{"?Ie:Ve)}function Ge(E){return le(ne.stream,ne.state),we(E=="{"?Ie:zt)}function ce(E){return function(G){return G=="."?P(E?ge:je):G=="variable"&&N?P(In,E?lt:kt):we(E?zt:Ve)}}function je(E,G){if(G=="target")return ne.marked="keyword",P(kt)}function ge(E,G){if(G=="target")return ne.marked="keyword",P(lt)}function pt(E){return E==":"?P(Oe,Ie):we(kt,$e(";"),Oe)}function Ke(E){if(E=="variable")return ne.marked="property",P()}function ut(E,G){if(E=="async")return ne.marked="property",P(ut);if(E=="variable"||ne.style=="keyword"){if(ne.marked="property",G=="get"||G=="set")return P(tt);var xe;return N&&ne.state.fatArrowAt==ne.stream.start&&(xe=ne.stream.match(/^\s*:\s*/,!1))&&(ne.state.fatArrowAt=ne.stream.pos+xe[0].length),P(Ct)}else{if(E=="number"||E=="string")return ne.marked=C?"property":ne.style+" property",P(Ct);if(E=="jsonld-keyword")return P(Ct);if(N&&D(G))return ne.marked="keyword",P(ut);if(E=="[")return P(Ve,Zn,$e("]"),Ct);if(E=="spread")return P(zt,Ct);if(G=="*")return ne.marked="keyword",P(ut);if(E==":")return we(Ct)}}function tt(E){return E!="variable"?we(Ct):(ne.marked="property",P(On))}function Ct(E){if(E==":")return P(zt);if(E=="(")return we(On)}function yt(E,G,xe){function Pe(he,qe){if(xe?xe.indexOf(he)>-1:he==","){var jt=ne.state.lexical;return jt.info=="call"&&(jt.pos=(jt.pos||0)+1),P(function(Ut,hn){return Ut==G||hn==G?we():we(E)},Pe)}return he==G||qe==G?P():xe&&xe.indexOf(";")>-1?we(E):P($e(G))}return function(he,qe){return he==G||qe==G?P():we(E,Pe)}}function $t(E,G,xe){for(var Pe=3;Pe<arguments.length;Pe++)ne.cc.push(arguments[Pe]);return P(Ne(G,xe),yt(E,G),Oe)}function Tn(E){return E=="}"?P():we(Ie,Tn)}function Zn(E,G){if(N){if(E==":")return P(St);if(G=="?")return P(Zn)}}function Ar(E,G){if(N&&(E==":"||G=="in"))return P(St)}function Rr(E){if(N&&E==":")return ne.stream.match(/^\s*\w+\s+is\b/,!1)?P(Ve,bi,St):P(St)}function bi(E,G){if(G=="is")return ne.marked="keyword",P()}function St(E,G){if(G=="keyof"||G=="typeof"||G=="infer"||G=="readonly")return ne.marked="keyword",P(G=="typeof"?zt:St);if(E=="variable"||G=="void")return ne.marked="type",P(er);if(G=="|"||G=="&")return P(St);if(E=="string"||E=="number"||E=="atom")return P(er);if(E=="[")return P(Ne("]"),yt(St,"]",","),Oe,er);if(E=="{")return P(Ne("}"),it,Oe,er);if(E=="(")return P(yt(Yt,")"),Ir,er);if(E=="<")return P(yt(St,">"),St);if(E=="quasi")return we(en,er)}function Ir(E){if(E=="=>")return P(St)}function it(E){return E.match(/[\}\)\]]/)?P():E==","||E==";"?P(it):we(fr,it)}function fr(E,G){if(E=="variable"||ne.style=="keyword")return ne.marked="property",P(fr);if(G=="?"||E=="number"||E=="string")return P(fr);if(E==":")return P(St);if(E=="[")return P($e("variable"),Ar,$e("]"),fr);if(E=="(")return we(Yr,fr);if(!E.match(/[;\}\)\],]/))return P()}function en(E,G){return E!="quasi"?we():G.slice(G.length-2)!="${"?P(en):P(St,Dt)}function Dt(E){if(E=="}")return ne.marked="string-2",ne.state.tokenize=ue,P(en)}function Yt(E,G){return E=="variable"&&ne.stream.match(/^\s*[?:]/,!1)||G=="?"?P(Yt):E==":"?P(St):E=="spread"?P(Yt):we(St)}function er(E,G){if(G=="<")return P(Ne(">"),yt(St,">"),Oe,er);if(G=="|"||E=="."||G=="&")return P(St);if(E=="[")return P(St,$e("]"),er);if(G=="extends"||G=="implements")return ne.marked="keyword",P(St);if(G=="?")return P(St,$e(":"),St)}function In(E,G){if(G=="<")return P(Ne(">"),yt(St,">"),Oe,er)}function yn(){return we(St,Jt)}function Jt(E,G){if(G=="=")return P(St)}function mr(E,G){return G=="enum"?(ne.marked="keyword",P(Qe)):we(ln,Zn,Gn,wa)}function ln(E,G){if(N&&D(G))return ne.marked="keyword",P(ln);if(E=="variable")return Q(G),P();if(E=="spread")return P(ln);if(E=="[")return $t(wi,"]");if(E=="{")return $t(gr,"}")}function gr(E,G){return E=="variable"&&!ne.stream.match(/^\s*:/,!1)?(Q(G),P(Gn)):(E=="variable"&&(ne.marked="property"),E=="spread"?P(ln):E=="}"?we():E=="["?P(Ve,$e("]"),$e(":"),gr):P($e(":"),ln,Gn))}function wi(){return we(ln,Gn)}function Gn(E,G){if(G=="=")return P(zt)}function wa(E){if(E==",")return P(mr)}function Or(E,G){if(E=="keyword b"&&G=="else")return P(Ne("form","else"),Ie,Oe)}function Gr(E,G){if(G=="await")return P(Gr);if(E=="(")return P(Ne(")"),Dr,Oe)}function Dr(E){return E=="var"?P(mr,vn):E=="variable"?P(vn):we(vn)}function vn(E,G){return E==")"?P():E==";"?P(vn):G=="in"||G=="of"?(ne.marked="keyword",P(Ve,vn)):we(Ve,vn)}function On(E,G){if(G=="*")return ne.marked="keyword",P(On);if(E=="variable")return Q(G),P(On);if(E=="(")return P(be,Ne(")"),yt(Dn,")"),Oe,Rr,Ie,Ue);if(N&&G=="<")return P(Ne(">"),yt(yn,">"),Oe,On)}function Yr(E,G){if(G=="*")return ne.marked="keyword",P(Yr);if(E=="variable")return Q(G),P(Yr);if(E=="(")return P(be,Ne(")"),yt(Dn,")"),Oe,Rr,Ue);if(N&&G=="<")return P(Ne(">"),yt(yn,">"),Oe,Yr)}function Fs(E,G){if(E=="keyword"||E=="variable")return ne.marked="type",P(Fs);if(G=="<")return P(Ne(">"),yt(yn,">"),Oe)}function Dn(E,G){return G=="@"&&P(Ve,Dn),E=="spread"?P(Dn):N&&D(G)?(ne.marked="keyword",P(Dn)):N&&E=="this"?P(Zn,Gn):we(ln,Zn,Gn)}function ka(E,G){return E=="variable"?ai(E,G):Mr(E,G)}function ai(E,G){if(E=="variable")return Q(G),P(Mr)}function Mr(E,G){if(G=="<")return P(Ne(">"),yt(yn,">"),Oe,Mr);if(G=="extends"||G=="implements"||N&&E==",")return G=="implements"&&(ne.marked="keyword"),P(N?St:Ve,Mr);if(E=="{")return P(Ne("}"),sr,Oe)}function sr(E,G){if(E=="async"||E=="variable"&&(G=="static"||G=="get"||G=="set"||N&&D(G))&&ne.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1))return ne.marked="keyword",P(sr);if(E=="variable"||ne.style=="keyword")return ne.marked="property",P(ki,sr);if(E=="number"||E=="string")return P(ki,sr);if(E=="[")return P(Ve,Zn,$e("]"),ki,sr);if(G=="*")return ne.marked="keyword",P(sr);if(N&&E=="(")return we(Yr,sr);if(E==";"||E==",")return P(sr);if(E=="}")return P();if(G=="@")return P(Ve,sr)}function ki(E,G){if(G=="!"||G=="?")return P(ki);if(E==":")return P(St,Gn);if(G=="=")return P(zt);var xe=ne.state.lexical.prev,Pe=xe&&xe.info=="interface";return we(Pe?Yr:On)}function Fi(E,G){return G=="*"?(ne.marked="keyword",P(zr,$e(";"))):G=="default"?(ne.marked="keyword",P(Ve,$e(";"))):E=="{"?P(yt(jr,"}"),zr,$e(";")):we(Ie)}function jr(E,G){if(G=="as")return ne.marked="keyword",P($e("variable"));if(E=="variable")return we(zt,jr)}function Si(E){return E=="string"?P():E=="("?we(Ve):E=="."?we(kt):we(us,mt,zr)}function us(E,G){return E=="{"?$t(us,"}"):(E=="variable"&&Q(G),G=="*"&&(ne.marked="keyword"),P(oi))}function mt(E){if(E==",")return P(us,mt)}function oi(E,G){if(G=="as")return ne.marked="keyword",P(us)}function zr(E,G){if(G=="from")return ne.marked="keyword",P(Ve)}function Xt(E){return E=="]"?P():we(yt(zt,"]"))}function Qe(){return we(Ne("form"),ln,$e("{"),Ne("}"),yt(Tr,"}"),Oe,Oe)}function Tr(){return we(ln,Gn)}function Wi(E,G){return E.lastType=="operator"||E.lastType==","||U.test(G.charAt(0))||/[,.]/.test(G.charAt(0))}function Mn(E,G,xe){return G.tokenize==B&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(G.lastType)||G.lastType=="quasi"&&/\{\s*$/.test(E.string.slice(0,E.pos-(xe||0)))}return{startState:function(E){var G={tokenize:B,lastType:"sof",cc:[],lexical:new Se((E||0)-y,0,"block",!1),localVars:m.localVars,context:m.localVars&&new z(null,null,!1),indented:E||0};return m.globalVars&&typeof m.globalVars=="object"&&(G.globalVars=m.globalVars),G},token:function(E,G){if(E.sol()&&(G.lexical.hasOwnProperty("align")||(G.lexical.align=!1),G.indented=E.indentation(),le(E,G)),G.tokenize!=q&&E.eatSpace())return null;var xe=G.tokenize(E,G);return Z=="comment"?xe:(G.lastType=Z=="operator"&&(A=="++"||A=="--")?"incdec":Z,Fe(G,xe,Z,A,E))},indent:function(E,G){if(E.tokenize==q||E.tokenize==ue)return d.Pass;if(E.tokenize!=B)return 0;var xe=G&&G.charAt(0),Pe=E.lexical,he;if(!/^\s*else\b/.test(G))for(var qe=E.cc.length-1;qe>=0;--qe){var jt=E.cc[qe];if(jt==Oe)Pe=Pe.prev;else if(jt!=Or&&jt!=Ue)break}for(;(Pe.type=="stat"||Pe.type=="form")&&(xe=="}"||(he=E.cc[E.cc.length-1])&&(he==kt||he==lt)&&!/^[,\.=+\-*:?[\(]/.test(G));)Pe=Pe.prev;k&&Pe.type==")"&&Pe.prev.type=="stat"&&(Pe=Pe.prev);var Ut=Pe.type,hn=xe==Ut;return Ut=="vardef"?Pe.indented+(E.lastType=="operator"||E.lastType==","?Pe.info.length+1:0):Ut=="form"&&xe=="{"?Pe.indented:Ut=="form"?Pe.indented+y:Ut=="stat"?Pe.indented+(Wi(E,G)?k||y:0):Pe.info=="switch"&&!hn&&m.doubleIndentSwitch!=!1?Pe.indented+(/^(?:case|default)\b/.test(G)?y:2*y):Pe.align?Pe.column+(hn?0:1):Pe.indented+(hn?0:y)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:w?null:"/*",blockCommentEnd:w?null:"*/",blockCommentContinue:w?null:" * ",lineComment:w?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:w?"json":"javascript",jsonldMode:C,jsonMode:w,expressionAllowed:Mn,skipExpression:function(E){Fe(E,"atom","atom","true",new d.StringStream("",2,null))}}}),d.registerHelper("wordChars","javascript",/[\w$]/),d.defineMIME("text/javascript","javascript"),d.defineMIME("text/ecmascript","javascript"),d.defineMIME("application/javascript","javascript"),d.defineMIME("application/x-javascript","javascript"),d.defineMIME("application/ecmascript","javascript"),d.defineMIME("application/json",{name:"javascript",json:!0}),d.defineMIME("application/x-json",{name:"javascript",json:!0}),d.defineMIME("application/manifest+json",{name:"javascript",json:!0}),d.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),d.defineMIME("text/typescript",{name:"javascript",typescript:!0}),d.defineMIME("application/typescript",{name:"javascript",typescript:!0})})})()),Jf.exports}og();var Qf={exports:{}},Zf;function e0(){return Zf||(Zf=1,(function(l,c){(function(d){d(ls())})(function(d){function f(L,D,z,O,X,be){this.indented=L,this.column=D,this.type=z,this.info=O,this.align=X,this.prev=be}function m(L,D,z,O){var X=L.indented;return L.context&&L.context.type=="statement"&&z!="statement"&&(X=L.context.indented),L.context=new f(X,D,z,O,null,L.context)}function y(L){var D=L.context.type;return(D==")"||D=="]"||D=="}")&&(L.indented=L.context.indented),L.context=L.context.prev}function k(L,D,z){if(D.prevToken=="variable"||D.prevToken=="type"||/\S(?:[^- ]>|[*\]])\s*$|\*$/.test(L.string.slice(0,z))||D.typeAtEndOfLine&&L.column()==L.indentation())return!0}function C(L){for(;;){if(!L||L.type=="top")return!0;if(L.type=="}"&&L.prev.info!="namespace")return!1;L=L.prev}}d.defineMode("clike",function(L,D){var z=L.indentUnit,O=D.statementIndentUnit||z,X=D.dontAlignCalls,be=D.keywords||{},Te=D.types||{},Ue=D.builtin||{},Ne=D.blockKeywords||{},Oe=D.defKeywords||{},$e=D.atoms||{},Ie=D.hooks||{},nt=D.multiLineStrings,Ve=D.indentStatements!==!1,zt=D.indentSwitch!==!1,Gt=D.namespaceSeparator,Bt=D.isPunctuationChar||/[\[\]{}\(\),;\:\.]/,on=D.numberStart||/[\d\.]/,kt=D.number||/^(?:0x[a-f\d]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,lt=D.isOperatorChar||/[+\-*&%=<>!?|\/]/,at=D.isIdentifierChar||/[\w\$_\xa1-\uffff]/,Xe=D.isReservedIdentifier||!1,We,Ge;function ce(Ke,ut){var tt=Ke.next();if(Ie[tt]){var Ct=Ie[tt](Ke,ut);if(Ct!==!1)return Ct}if(tt=='"'||tt=="'")return ut.tokenize=je(tt),ut.tokenize(Ke,ut);if(on.test(tt)){if(Ke.backUp(1),Ke.match(kt))return"number";Ke.next()}if(Bt.test(tt))return We=tt,null;if(tt=="/"){if(Ke.eat("*"))return ut.tokenize=ge,ge(Ke,ut);if(Ke.eat("/"))return Ke.skipToEnd(),"comment"}if(lt.test(tt)){for(;!Ke.match(/^\/[\/*]/,!1)&&Ke.eat(lt););return"operator"}if(Ke.eatWhile(at),Gt)for(;Ke.match(Gt);)Ke.eatWhile(at);var yt=Ke.current();return S(be,yt)?(S(Ne,yt)&&(We="newstatement"),S(Oe,yt)&&(Ge=!0),"keyword"):S(Te,yt)?"type":S(Ue,yt)||Xe&&Xe(yt)?(S(Ne,yt)&&(We="newstatement"),"builtin"):S($e,yt)?"atom":"variable"}function je(Ke){return function(ut,tt){for(var Ct=!1,yt,$t=!1;(yt=ut.next())!=null;){if(yt==Ke&&!Ct){$t=!0;break}Ct=!Ct&&yt=="\\"}return($t||!(Ct||nt))&&(tt.tokenize=null),"string"}}function ge(Ke,ut){for(var tt=!1,Ct;Ct=Ke.next();){if(Ct=="/"&&tt){ut.tokenize=null;break}tt=Ct=="*"}return"comment"}function pt(Ke,ut){D.typeFirstDefinitions&&Ke.eol()&&C(ut.context)&&(ut.typeAtEndOfLine=k(Ke,ut,Ke.pos))}return{startState:function(Ke){return{tokenize:null,context:new f((Ke||0)-z,0,"top",null,!1),indented:0,startOfLine:!0,prevToken:null}},token:function(Ke,ut){var tt=ut.context;if(Ke.sol()&&(tt.align==null&&(tt.align=!1),ut.indented=Ke.indentation(),ut.startOfLine=!0),Ke.eatSpace())return pt(Ke,ut),null;We=Ge=null;var Ct=(ut.tokenize||ce)(Ke,ut);if(Ct=="comment"||Ct=="meta")return Ct;if(tt.align==null&&(tt.align=!0),We==";"||We==":"||We==","&&Ke.match(/^\s*(?:\/\/.*)?$/,!1))for(;ut.context.type=="statement";)y(ut);else if(We=="{")m(ut,Ke.column(),"}");else if(We=="[")m(ut,Ke.column(),"]");else if(We=="(")m(ut,Ke.column(),")");else if(We=="}"){for(;tt.type=="statement";)tt=y(ut);for(tt.type=="}"&&(tt=y(ut));tt.type=="statement";)tt=y(ut)}else We==tt.type?y(ut):Ve&&((tt.type=="}"||tt.type=="top")&&We!=";"||tt.type=="statement"&&We=="newstatement")&&m(ut,Ke.column(),"statement",Ke.current());if(Ct=="variable"&&(ut.prevToken=="def"||D.typeFirstDefinitions&&k(Ke,ut,Ke.start)&&C(ut.context)&&Ke.match(/^\s*\(/,!1))&&(Ct="def"),Ie.token){var yt=Ie.token(Ke,ut,Ct);yt!==void 0&&(Ct=yt)}return Ct=="def"&&D.styleDefs===!1&&(Ct="variable"),ut.startOfLine=!1,ut.prevToken=Ge?"def":Ct||We,pt(Ke,ut),Ct},indent:function(Ke,ut){if(Ke.tokenize!=ce&&Ke.tokenize!=null||Ke.typeAtEndOfLine&&C(Ke.context))return d.Pass;var tt=Ke.context,Ct=ut&&ut.charAt(0),yt=Ct==tt.type;if(tt.type=="statement"&&Ct=="}"&&(tt=tt.prev),D.dontIndentStatements)for(;tt.type=="statement"&&D.dontIndentStatements.test(tt.info);)tt=tt.prev;if(Ie.indent){var $t=Ie.indent(Ke,tt,ut,z);if(typeof $t=="number")return $t}var Tn=tt.prev&&tt.prev.info=="switch";if(D.allmanIndentation&&/[{(]/.test(Ct)){for(;tt.type!="top"&&tt.type!="}";)tt=tt.prev;return tt.indented}return tt.type=="statement"?tt.indented+(Ct=="{"?0:O):tt.align&&(!X||tt.type!=")")?tt.column+(yt?0:1):tt.type==")"&&!yt?tt.indented+O:tt.indented+(yt?0:z)+(!yt&&Tn&&!/^(?:case|default)\b/.test(ut)?z:0)},electricInput:zt?/^\s*(?:case .*?:|default:|\{\}?|\})$/:/^\s*[{}]$/,blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:"//",fold:"brace"}});function w(L){for(var D={},z=L.split(" "),O=0;O<z.length;++O)D[z[O]]=!0;return D}function S(L,D){return typeof L=="function"?L(D):L.propertyIsEnumerable(D)}var N="auto if break case register continue return default do sizeof static else struct switch extern typedef union for goto while enum const volatile inline restrict asm fortran",M="alignas alignof and and_eq audit axiom bitand bitor catch class compl concept constexpr const_cast decltype delete dynamic_cast explicit export final friend import module mutable namespace new noexcept not not_eq operator or or_eq override private protected public reinterpret_cast requires static_assert static_cast template this thread_local throw try typeid typename using virtual xor xor_eq",j="bycopy byref in inout oneway out self super atomic nonatomic retain copy readwrite readonly strong weak assign typeof nullable nonnull null_resettable _cmd @interface @implementation @end @protocol @encode @property @synthesize @dynamic @class @public @package @private @protected @required @optional @try @catch @finally @import @selector @encode @defs @synchronized @autoreleasepool @compatibility_alias @available",U="FOUNDATION_EXPORT FOUNDATION_EXTERN NS_INLINE NS_FORMAT_FUNCTION  NS_RETURNS_RETAINEDNS_ERROR_ENUM NS_RETURNS_NOT_RETAINED NS_RETURNS_INNER_POINTER NS_DESIGNATED_INITIALIZER NS_ENUM NS_OPTIONS NS_REQUIRES_NIL_TERMINATION NS_ASSUME_NONNULL_BEGIN NS_ASSUME_NONNULL_END NS_SWIFT_NAME NS_REFINED_FOR_SWIFT",W=w("int long char short double float unsigned signed void bool"),$=w("SEL instancetype id Class Protocol BOOL");function Z(L){return S(W,L)||/.+_t$/.test(L)}function A(L){return Z(L)||S($,L)}var F="case do else for if switch while struct enum union",B="struct enum union";function K(L,D){if(!D.startOfLine)return!1;for(var z,O=null;z=L.peek();){if(z=="\\"&&L.match(/^.$/)){O=K;break}else if(z=="/"&&L.match(/^\/[\/\*]/,!1))break;L.next()}return D.tokenize=O,"meta"}function q(L,D){return D.prevToken=="type"?"type":!1}function ue(L){return!L||L.length<2||L[0]!="_"?!1:L[1]=="_"||L[1]!==L[1].toLowerCase()}function J(L){return L.eatWhile(/[\w\.']/),"number"}function le(L,D){if(L.backUp(1),L.match(/^(?:R|u8R|uR|UR|LR)/)){var z=L.match(/^"([^\s\\()]{0,16})\(/);return z?(D.cpp11RawStringDelim=z[1],D.tokenize=oe,oe(L,D)):!1}return L.match(/^(?:u8|u|U|L)/)?L.match(/^["']/,!1)?"string":!1:(L.next(),!1)}function Ce(L){var D=/(\w+)::~?(\w+)$/.exec(L);return D&&D[1]==D[2]}function Se(L,D){for(var z;(z=L.next())!=null;)if(z=='"'&&!L.eat('"')){D.tokenize=null;break}return"string"}function oe(L,D){var z=D.cpp11RawStringDelim.replace(/[^\w\s]/g,"\\$&"),O=L.match(new RegExp(".*?\\)"+z+'"'));return O?D.tokenize=null:L.skipToEnd(),"string"}function Fe(L,D){typeof L=="string"&&(L=[L]);var z=[];function O(be){if(be)for(var Te in be)be.hasOwnProperty(Te)&&z.push(Te)}O(D.keywords),O(D.types),O(D.builtin),O(D.atoms),z.length&&(D.helperType=L[0],d.registerHelper("hintWords",L[0],z));for(var X=0;X<L.length;++X)d.defineMIME(L[X],D)}Fe(["text/x-csrc","text/x-c","text/x-chdr"],{name:"clike",keywords:w(N),types:Z,blockKeywords:w(F),defKeywords:w(B),typeFirstDefinitions:!0,atoms:w("NULL true false"),isReservedIdentifier:ue,hooks:{"#":K,"*":q},modeProps:{fold:["brace","include"]}}),Fe(["text/x-c++src","text/x-c++hdr"],{name:"clike",keywords:w(N+" "+M),types:Z,blockKeywords:w(F+" class try catch"),defKeywords:w(B+" class namespace"),typeFirstDefinitions:!0,atoms:w("true false NULL nullptr"),dontIndentStatements:/^template$/,isIdentifierChar:/[\w\$_~\xa1-\uffff]/,isReservedIdentifier:ue,hooks:{"#":K,"*":q,u:le,U:le,L:le,R:le,0:J,1:J,2:J,3:J,4:J,5:J,6:J,7:J,8:J,9:J,token:function(L,D,z){if(z=="variable"&&L.peek()=="("&&(D.prevToken==";"||D.prevToken==null||D.prevToken=="}")&&Ce(L.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Fe("text/x-java",{name:"clike",keywords:w("abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try volatile while @interface"),types:w("var byte short int long float double boolean char void Boolean Byte Character Double Float Integer Long Number Object Short String StringBuffer StringBuilder Void"),blockKeywords:w("catch class do else finally for if switch try while"),defKeywords:w("class interface enum @interface"),typeFirstDefinitions:!0,atoms:w("true false null"),number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+\.?\d*|\.\d+)(?:e[-+]?[\d_]+)?)(u|ll?|l|f)?/i,hooks:{"@":function(L){return L.match("interface",!1)?!1:(L.eatWhile(/[\w\$_]/),"meta")},'"':function(L,D){return L.match(/""$/)?(D.tokenize=ne,D.tokenize(L,D)):!1}},modeProps:{fold:["brace","import"]}}),Fe("text/x-csharp",{name:"clike",keywords:w("abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in init interface internal is lock namespace new operator out override params private protected public readonly record ref required return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual void volatile while add alias ascending descending dynamic from get global group into join let orderby partial remove select set value var yield"),types:w("Action Boolean Byte Char DateTime DateTimeOffset Decimal Double Func Guid Int16 Int32 Int64 Object SByte Single String Task TimeSpan UInt16 UInt32 UInt64 bool byte char decimal double short int long object sbyte float string ushort uint ulong"),blockKeywords:w("catch class do else finally for foreach if struct switch try while"),defKeywords:w("class interface namespace record struct var"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"@":function(L,D){return L.eat('"')?(D.tokenize=Se,Se(L,D)):(L.eatWhile(/[\w\$_]/),"meta")}}});function ne(L,D){for(var z=!1;!L.eol();){if(!z&&L.match('"""')){D.tokenize=null;break}z=L.next()=="\\"&&!z}return"string"}function we(L){return function(D,z){for(var O;O=D.next();)if(O=="*"&&D.eat("/"))if(L==1){z.tokenize=null;break}else return z.tokenize=we(L-1),z.tokenize(D,z);else if(O=="/"&&D.eat("*"))return z.tokenize=we(L+1),z.tokenize(D,z);return"comment"}}Fe("text/x-scala",{name:"clike",keywords:w("abstract case catch class def do else extends final finally for forSome if implicit import lazy match new null object override package private protected return sealed super this throw trait try type val var while with yield _ assert assume require print println printf readLine readBoolean readByte readShort readChar readInt readLong readFloat readDouble"),types:w("AnyVal App Application Array BufferedIterator BigDecimal BigInt Char Console Either Enumeration Equiv Error Exception Fractional Function IndexedSeq Int Integral Iterable Iterator List Map Numeric Nil NotNull Option Ordered Ordering PartialFunction PartialOrdering Product Proxy Range Responder Seq Serializable Set Specializable Stream StringBuilder StringContext Symbol Throwable Traversable TraversableOnce Tuple Unit Vector Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void"),multiLineStrings:!0,blockKeywords:w("catch class enum do else finally for forSome if match switch try while"),defKeywords:w("class enum def object package trait type val var"),atoms:w("true false null"),indentStatements:!1,indentSwitch:!1,isOperatorChar:/[+\-*&%=<>!?|\/#:@]/,hooks:{"@":function(L){return L.eatWhile(/[\w\$_]/),"meta"},'"':function(L,D){return L.match('""')?(D.tokenize=ne,D.tokenize(L,D)):!1},"'":function(L){return L.match(/^(\\[^'\s]+|[^\\'])'/)?"string-2":(L.eatWhile(/[\w\$_\xa1-\uffff]/),"atom")},"=":function(L,D){var z=D.context;return z.type=="}"&&z.align&&L.eat(">")?(D.context=new f(z.indented,z.column,z.type,z.info,null,z.prev),"operator"):!1},"/":function(L,D){return L.eat("*")?(D.tokenize=we(1),D.tokenize(L,D)):!1}},modeProps:{closeBrackets:{pairs:'()[]{}""',triples:'"'}}});function P(L){return function(D,z){for(var O=!1,X,be=!1;!D.eol();){if(!L&&!O&&D.match('"')){be=!0;break}if(L&&D.match('"""')){be=!0;break}X=D.next(),!O&&X=="$"&&D.match("{")&&D.skipTo("}"),O=!O&&X=="\\"&&!L}return(be||!L)&&(z.tokenize=null),"string"}}Fe("text/x-kotlin",{name:"clike",keywords:w("package as typealias class interface this super val operator var fun for is in This throw return annotation break continue object if else while do try when !in !is as? file import where by get set abstract enum open inner override private public internal protected catch finally out final vararg reified dynamic companion constructor init sealed field property receiver param sparam lateinit data inline noinline tailrec external annotation crossinline const operator infix suspend actual expect setparam value"),types:w("Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void Annotation Any BooleanArray ByteArray Char CharArray DeprecationLevel DoubleArray Enum FloatArray Function Int IntArray Lazy LazyThreadSafetyMode LongArray Nothing ShortArray Unit"),indentSwitch:!1,indentStatements:!1,multiLineStrings:!0,number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+(\.\d+)?|\.\d+)(?:e[-+]?[\d_]+)?)(ul?|l|f)?/i,blockKeywords:w("catch class do else finally for if where try while enum"),defKeywords:w("class val var object interface fun"),atoms:w("true false null this"),hooks:{"@":function(L){return L.eatWhile(/[\w\$_]/),"meta"},"*":function(L,D){return D.prevToken=="."?"variable":"operator"},'"':function(L,D){return D.tokenize=P(L.match('""')),D.tokenize(L,D)},"/":function(L,D){return L.eat("*")?(D.tokenize=we(1),D.tokenize(L,D)):!1},indent:function(L,D,z,O){var X=z&&z.charAt(0);if((L.prevToken=="}"||L.prevToken==")")&&z=="")return L.indented;if(L.prevToken=="operator"&&z!="}"&&L.context.type!="}"||L.prevToken=="variable"&&X=="."||(L.prevToken=="}"||L.prevToken==")")&&X==".")return O*2+D.indented;if(D.align&&D.type=="}")return D.indented+(L.context.type==(z||"").charAt(0)?0:O)}},modeProps:{closeBrackets:{triples:'"'}}}),Fe(["x-shader/x-vertex","x-shader/x-fragment"],{name:"clike",keywords:w("sampler1D sampler2D sampler3D samplerCube sampler1DShadow sampler2DShadow const attribute uniform varying break continue discard return for while do if else struct in out inout"),types:w("float int bool void vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 mat2 mat3 mat4"),blockKeywords:w("for while do if else struct"),builtin:w("radians degrees sin cos tan asin acos atan pow exp log exp2 sqrt inversesqrt abs sign floor ceil fract mod min max clamp mix step smoothstep length distance dot cross normalize ftransform faceforward reflect refract matrixCompMult lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not texture1D texture1DProj texture1DLod texture1DProjLod texture2D texture2DProj texture2DLod texture2DProjLod texture3D texture3DProj texture3DLod texture3DProjLod textureCube textureCubeLod shadow1D shadow2D shadow1DProj shadow2DProj shadow1DLod shadow2DLod shadow1DProjLod shadow2DProjLod dFdx dFdy fwidth noise1 noise2 noise3 noise4"),atoms:w("true false gl_FragColor gl_SecondaryColor gl_Normal gl_Vertex gl_MultiTexCoord0 gl_MultiTexCoord1 gl_MultiTexCoord2 gl_MultiTexCoord3 gl_MultiTexCoord4 gl_MultiTexCoord5 gl_MultiTexCoord6 gl_MultiTexCoord7 gl_FogCoord gl_PointCoord gl_Position gl_PointSize gl_ClipVertex gl_FrontColor gl_BackColor gl_FrontSecondaryColor gl_BackSecondaryColor gl_TexCoord gl_FogFragCoord gl_FragCoord gl_FrontFacing gl_FragData gl_FragDepth gl_ModelViewMatrix gl_ProjectionMatrix gl_ModelViewProjectionMatrix gl_TextureMatrix gl_NormalMatrix gl_ModelViewMatrixInverse gl_ProjectionMatrixInverse gl_ModelViewProjectionMatrixInverse gl_TextureMatrixTranspose gl_ModelViewMatrixInverseTranspose gl_ProjectionMatrixInverseTranspose gl_ModelViewProjectionMatrixInverseTranspose gl_TextureMatrixInverseTranspose gl_NormalScale gl_DepthRange gl_ClipPlane gl_Point gl_FrontMaterial gl_BackMaterial gl_LightSource gl_LightModel gl_FrontLightModelProduct gl_BackLightModelProduct gl_TextureColor gl_EyePlaneS gl_EyePlaneT gl_EyePlaneR gl_EyePlaneQ gl_FogParameters gl_MaxLights gl_MaxClipPlanes gl_MaxTextureUnits gl_MaxTextureCoords gl_MaxVertexAttribs gl_MaxVertexUniformComponents gl_MaxVaryingFloats gl_MaxVertexTextureImageUnits gl_MaxTextureImageUnits gl_MaxFragmentUniformComponents gl_MaxCombineTextureImageUnits gl_MaxDrawBuffers"),indentSwitch:!1,hooks:{"#":K},modeProps:{fold:["brace","include"]}}),Fe("text/x-nesc",{name:"clike",keywords:w(N+" as atomic async call command component components configuration event generic implementation includes interface module new norace nx_struct nx_union post provides signal task uses abstract extends"),types:Z,blockKeywords:w(F),atoms:w("null true false"),hooks:{"#":K},modeProps:{fold:["brace","include"]}}),Fe("text/x-objectivec",{name:"clike",keywords:w(N+" "+j),types:A,builtin:w(U),blockKeywords:w(F+" @synthesize @try @catch @finally @autoreleasepool @synchronized"),defKeywords:w(B+" @interface @implementation @protocol @class"),dontIndentStatements:/^@.*$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:ue,hooks:{"#":K,"*":q},modeProps:{fold:["brace","include"]}}),Fe("text/x-objectivec++",{name:"clike",keywords:w(N+" "+j+" "+M),types:A,builtin:w(U),blockKeywords:w(F+" @synthesize @try @catch @finally @autoreleasepool @synchronized class try catch"),defKeywords:w(B+" @interface @implementation @protocol @class class namespace"),dontIndentStatements:/^@.*$|^template$/,typeFirstDefinitions:!0,atoms:w("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:ue,hooks:{"#":K,"*":q,u:le,U:le,L:le,R:le,0:J,1:J,2:J,3:J,4:J,5:J,6:J,7:J,8:J,9:J,token:function(L,D,z){if(z=="variable"&&L.peek()=="("&&(D.prevToken==";"||D.prevToken==null||D.prevToken=="}")&&Ce(L.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Fe("text/x-squirrel",{name:"clike",keywords:w("base break clone continue const default delete enum extends function in class foreach local resume return this throw typeof yield constructor instanceof static"),types:Z,blockKeywords:w("case catch class else for foreach if switch try while"),defKeywords:w("function local class"),typeFirstDefinitions:!0,atoms:w("true false null"),hooks:{"#":K},modeProps:{fold:["brace","include"]}});var ee=null;function Q(L){return function(D,z){for(var O=!1,X,be=!1;!D.eol();){if(!O&&D.match('"')&&(L=="single"||D.match('""'))){be=!0;break}if(!O&&D.match("``")){ee=Q(L),be=!0;break}X=D.next(),O=L=="single"&&!O&&X=="\\"}return be&&(z.tokenize=null),"string"}}Fe("text/x-ceylon",{name:"clike",keywords:w("abstracts alias assembly assert assign break case catch class continue dynamic else exists extends finally for function given if import in interface is let module new nonempty object of out outer package return satisfies super switch then this throw try value void while"),types:function(L){var D=L.charAt(0);return D===D.toUpperCase()&&D!==D.toLowerCase()},blockKeywords:w("case catch class dynamic else finally for function if interface module new object switch try while"),defKeywords:w("class dynamic function interface module object package value"),builtin:w("abstract actual aliased annotation by default deprecated doc final formal late license native optional sealed see serializable shared suppressWarnings tagged throws variable"),isPunctuationChar:/[\[\]{}\(\),;\:\.`]/,isOperatorChar:/[+\-*&%=<>!?|^~:\/]/,numberStart:/[\d#$]/,number:/^(?:#[\da-fA-F_]+|\$[01_]+|[\d_]+[kMGTPmunpf]?|[\d_]+\.[\d_]+(?:[eE][-+]?\d+|[kMGTPmunpf]|)|)/i,multiLineStrings:!0,typeFirstDefinitions:!0,atoms:w("true false null larger smaller equal empty finished"),indentSwitch:!1,styleDefs:!1,hooks:{"@":function(L){return L.eatWhile(/[\w\$_]/),"meta"},'"':function(L,D){return D.tokenize=Q(L.match('""')?"triple":"single"),D.tokenize(L,D)},"`":function(L,D){return!ee||!L.match("`")?!1:(D.tokenize=ee,ee=null,D.tokenize(L,D))},"'":function(L){return L.eatWhile(/[\w\$_\xa1-\uffff]/),"atom"},token:function(L,D,z){if((z=="variable"||z=="type")&&D.prevToken==".")return"variable-2"}},modeProps:{fold:["brace","import"],closeBrackets:{triples:'"'}}})})})()),Qf.exports}e0();var em={exports:{}},tm;function lg(){return tm||(tm=1,(function(l,c){(function(d){d(ls())})(function(d){var f={autoSelfClosers:{area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},implicitlyClosed:{dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},contextGrabbers:{dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}},doNotIndent:{pre:!0},allowUnquoted:!0,allowMissing:!0,caseFold:!0},m={autoSelfClosers:{},implicitlyClosed:{},contextGrabbers:{},doNotIndent:{},allowUnquoted:!1,allowMissing:!1,allowMissingTagName:!1,caseFold:!1};d.defineMode("xml",function(y,k){var C=y.indentUnit,w={},S=k.htmlMode?f:m;for(var N in S)w[N]=S[N];for(var N in k)w[N]=k[N];var M,j;function U(P,ee){function Q(z){return ee.tokenize=z,z(P,ee)}var L=P.next();if(L=="<")return P.eat("!")?P.eat("[")?P.match("CDATA[")?Q(Z("atom","]]>")):null:P.match("--")?Q(Z("comment","-->")):P.match("DOCTYPE",!0,!0)?(P.eatWhile(/[\w\._\-]/),Q(A(1))):null:P.eat("?")?(P.eatWhile(/[\w\._\-]/),ee.tokenize=Z("meta","?>"),"meta"):(M=P.eat("/")?"closeTag":"openTag",ee.tokenize=W,"tag bracket");if(L=="&"){var D;return P.eat("#")?P.eat("x")?D=P.eatWhile(/[a-fA-F\d]/)&&P.eat(";"):D=P.eatWhile(/[\d]/)&&P.eat(";"):D=P.eatWhile(/[\w\.\-:]/)&&P.eat(";"),D?"atom":"error"}else return P.eatWhile(/[^&<]/),null}U.isInText=!0;function W(P,ee){var Q=P.next();if(Q==">"||Q=="/"&&P.eat(">"))return ee.tokenize=U,M=Q==">"?"endTag":"selfcloseTag","tag bracket";if(Q=="=")return M="equals",null;if(Q=="<"){ee.tokenize=U,ee.state=ue,ee.tagName=ee.tagStart=null;var L=ee.tokenize(P,ee);return L?L+" tag error":"tag error"}else return/[\'\"]/.test(Q)?(ee.tokenize=$(Q),ee.stringStartCol=P.column(),ee.tokenize(P,ee)):(P.match(/^[^\s\u00a0=<>\"\']*[^\s\u00a0=<>\"\'\/]/),"word")}function $(P){var ee=function(Q,L){for(;!Q.eol();)if(Q.next()==P){L.tokenize=W;break}return"string"};return ee.isInAttribute=!0,ee}function Z(P,ee){return function(Q,L){for(;!Q.eol();){if(Q.match(ee)){L.tokenize=U;break}Q.next()}return P}}function A(P){return function(ee,Q){for(var L;(L=ee.next())!=null;){if(L=="<")return Q.tokenize=A(P+1),Q.tokenize(ee,Q);if(L==">")if(P==1){Q.tokenize=U;break}else return Q.tokenize=A(P-1),Q.tokenize(ee,Q)}return"meta"}}function F(P){return P&&P.toLowerCase()}function B(P,ee,Q){this.prev=P.context,this.tagName=ee||"",this.indent=P.indented,this.startOfLine=Q,(w.doNotIndent.hasOwnProperty(ee)||P.context&&P.context.noIndent)&&(this.noIndent=!0)}function K(P){P.context&&(P.context=P.context.prev)}function q(P,ee){for(var Q;;){if(!P.context||(Q=P.context.tagName,!w.contextGrabbers.hasOwnProperty(F(Q))||!w.contextGrabbers[F(Q)].hasOwnProperty(F(ee))))return;K(P)}}function ue(P,ee,Q){return P=="openTag"?(Q.tagStart=ee.column(),J):P=="closeTag"?le:ue}function J(P,ee,Q){return P=="word"?(Q.tagName=ee.current(),j="tag",oe):w.allowMissingTagName&&P=="endTag"?(j="tag bracket",oe(P,ee,Q)):(j="error",J)}function le(P,ee,Q){if(P=="word"){var L=ee.current();return Q.context&&Q.context.tagName!=L&&w.implicitlyClosed.hasOwnProperty(F(Q.context.tagName))&&K(Q),Q.context&&Q.context.tagName==L||w.matchClosing===!1?(j="tag",Ce):(j="tag error",Se)}else return w.allowMissingTagName&&P=="endTag"?(j="tag bracket",Ce(P,ee,Q)):(j="error",Se)}function Ce(P,ee,Q){return P!="endTag"?(j="error",Ce):(K(Q),ue)}function Se(P,ee,Q){return j="error",Ce(P,ee,Q)}function oe(P,ee,Q){if(P=="word")return j="attribute",Fe;if(P=="endTag"||P=="selfcloseTag"){var L=Q.tagName,D=Q.tagStart;return Q.tagName=Q.tagStart=null,P=="selfcloseTag"||w.autoSelfClosers.hasOwnProperty(F(L))?q(Q,L):(q(Q,L),Q.context=new B(Q,L,D==Q.indented)),ue}return j="error",oe}function Fe(P,ee,Q){return P=="equals"?ne:(w.allowMissing||(j="error"),oe(P,ee,Q))}function ne(P,ee,Q){return P=="string"?we:P=="word"&&w.allowUnquoted?(j="string",oe):(j="error",oe(P,ee,Q))}function we(P,ee,Q){return P=="string"?we:oe(P,ee,Q)}return{startState:function(P){var ee={tokenize:U,state:ue,indented:P||0,tagName:null,tagStart:null,context:null};return P!=null&&(ee.baseIndent=P),ee},token:function(P,ee){if(!ee.tagName&&P.sol()&&(ee.indented=P.indentation()),P.eatSpace())return null;M=null;var Q=ee.tokenize(P,ee);return(Q||M)&&Q!="comment"&&(j=null,ee.state=ee.state(M||Q,P,ee),j&&(Q=j=="error"?Q+" error":j)),Q},indent:function(P,ee,Q){var L=P.context;if(P.tokenize.isInAttribute)return P.tagStart==P.indented?P.stringStartCol+1:P.indented+C;if(L&&L.noIndent)return d.Pass;if(P.tokenize!=W&&P.tokenize!=U)return Q?Q.match(/^(\s*)/)[0].length:0;if(P.tagName)return w.multilineTagIndentPastTag!==!1?P.tagStart+P.tagName.length+2:P.tagStart+C*(w.multilineTagIndentFactor||1);if(w.alignCDATA&&/<!\[CDATA\[/.test(ee))return 0;var D=ee&&/^<(\/)?([\w_:\.-]*)/.exec(ee);if(D&&D[1])for(;L;)if(L.tagName==D[2]){L=L.prev;break}else if(w.implicitlyClosed.hasOwnProperty(F(L.tagName)))L=L.prev;else break;else if(D)for(;L;){var z=w.contextGrabbers[F(L.tagName)];if(z&&z.hasOwnProperty(F(D[2])))L=L.prev;else break}for(;L&&L.prev&&!L.startOfLine;)L=L.prev;return L?L.indent+C:P.baseIndent||0},electricInput:/<\/[\s\w:]+>$/,blockCommentStart:"<!--",blockCommentEnd:"-->",configuration:w.htmlMode?"html":"xml",helperType:w.htmlMode?"html":"xml",skipAttribute:function(P){P.state==ne&&(P.state=oe)},xmlCurrentTag:function(P){return P.tagName?{name:P.tagName,close:P.type=="closeTag"}:null},xmlCurrentContext:function(P){for(var ee=[],Q=P.context;Q;Q=Q.prev)ee.push(Q.tagName);return ee.reverse()}}}),d.defineMIME("text/xml","xml"),d.defineMIME("application/xml","xml"),d.mimeModes.hasOwnProperty("text/html")||d.defineMIME("text/html",{name:"xml",htmlMode:!0})})})()),em.exports}lg();var nm={exports:{}},rm;function ug(){return rm||(rm=1,(function(l,c){(function(d){d(ls())})(function(d){d.defineMode("css",function(Se,oe){var Fe=oe.inline;oe.propertyKeywords||(oe=d.resolveMode("text/css"));var ne=Se.indentUnit,we=oe.tokenHooks,P=oe.documentTypes||{},ee=oe.mediaTypes||{},Q=oe.mediaFeatures||{},L=oe.mediaValueKeywords||{},D=oe.propertyKeywords||{},z=oe.nonStandardPropertyKeywords||{},O=oe.fontProperties||{},X=oe.counterDescriptors||{},be=oe.colorKeywords||{},Te=oe.valueKeywords||{},Ue=oe.allowNested,Ne=oe.lineComment,Oe=oe.supportsAtComponent===!0,$e=Se.highlightNonStandardPropertyKeywords!==!1,Ie,nt;function Ve(ce,je){return Ie=je,ce}function zt(ce,je){var ge=ce.next();if(we[ge]){var pt=we[ge](ce,je);if(pt!==!1)return pt}if(ge=="@")return ce.eatWhile(/[\w\\\-]/),Ve("def",ce.current());if(ge=="="||(ge=="~"||ge=="|")&&ce.eat("="))return Ve(null,"compare");if(ge=='"'||ge=="'")return je.tokenize=Gt(ge),je.tokenize(ce,je);if(ge=="#")return ce.eatWhile(/[\w\\\-]/),Ve("atom","hash");if(ge=="!")return ce.match(/^\s*\w*/),Ve("keyword","important");if(/\d/.test(ge)||ge=="."&&ce.eat(/\d/))return ce.eatWhile(/[\w.%]/),Ve("number","unit");if(ge==="-"){if(/[\d.]/.test(ce.peek()))return ce.eatWhile(/[\w.%]/),Ve("number","unit");if(ce.match(/^-[\w\\\-]*/))return ce.eatWhile(/[\w\\\-]/),ce.match(/^\s*:/,!1)?Ve("variable-2","variable-definition"):Ve("variable-2","variable");if(ce.match(/^\w+-/))return Ve("meta","meta")}else return/[,+>*\/]/.test(ge)?Ve(null,"select-op"):ge=="."&&ce.match(/^-?[_a-z][_a-z0-9-]*/i)?Ve("qualifier","qualifier"):/[:;{}\[\]\(\)]/.test(ge)?Ve(null,ge):ce.match(/^[\w-.]+(?=\()/)?(/^(url(-prefix)?|domain|regexp)$/i.test(ce.current())&&(je.tokenize=Bt),Ve("variable callee","variable")):/[\w\\\-]/.test(ge)?(ce.eatWhile(/[\w\\\-]/),Ve("property","word")):Ve(null,null)}function Gt(ce){return function(je,ge){for(var pt=!1,Ke;(Ke=je.next())!=null;){if(Ke==ce&&!pt){ce==")"&&je.backUp(1);break}pt=!pt&&Ke=="\\"}return(Ke==ce||!pt&&ce!=")")&&(ge.tokenize=null),Ve("string","string")}}function Bt(ce,je){return ce.next(),ce.match(/^\s*[\"\')]/,!1)?je.tokenize=null:je.tokenize=Gt(")"),Ve(null,"(")}function on(ce,je,ge){this.type=ce,this.indent=je,this.prev=ge}function kt(ce,je,ge,pt){return ce.context=new on(ge,je.indentation()+(pt===!1?0:ne),ce.context),ge}function lt(ce){return ce.context.prev&&(ce.context=ce.context.prev),ce.context.type}function at(ce,je,ge){return Ge[ge.context.type](ce,je,ge)}function Xe(ce,je,ge,pt){for(var Ke=pt||1;Ke>0;Ke--)ge.context=ge.context.prev;return at(ce,je,ge)}function We(ce){var je=ce.current().toLowerCase();Te.hasOwnProperty(je)?nt="atom":be.hasOwnProperty(je)?nt="keyword":nt="variable"}var Ge={};return Ge.top=function(ce,je,ge){if(ce=="{")return kt(ge,je,"block");if(ce=="}"&&ge.context.prev)return lt(ge);if(Oe&&/@component/i.test(ce))return kt(ge,je,"atComponentBlock");if(/^@(-moz-)?document$/i.test(ce))return kt(ge,je,"documentTypes");if(/^@(media|supports|(-moz-)?document|import)$/i.test(ce))return kt(ge,je,"atBlock");if(/^@(font-face|counter-style)/i.test(ce))return ge.stateArg=ce,"restricted_atBlock_before";if(/^@(-(moz|ms|o|webkit)-)?keyframes$/i.test(ce))return"keyframes";if(ce&&ce.charAt(0)=="@")return kt(ge,je,"at");if(ce=="hash")nt="builtin";else if(ce=="word")nt="tag";else{if(ce=="variable-definition")return"maybeprop";if(ce=="interpolation")return kt(ge,je,"interpolation");if(ce==":")return"pseudo";if(Ue&&ce=="(")return kt(ge,je,"parens")}return ge.context.type},Ge.block=function(ce,je,ge){if(ce=="word"){var pt=je.current().toLowerCase();return D.hasOwnProperty(pt)?(nt="property","maybeprop"):z.hasOwnProperty(pt)?(nt=$e?"string-2":"property","maybeprop"):Ue?(nt=je.match(/^\s*:(?:\s|$)/,!1)?"property":"tag","block"):(nt+=" error","maybeprop")}else return ce=="meta"?"block":!Ue&&(ce=="hash"||ce=="qualifier")?(nt="error","block"):Ge.top(ce,je,ge)},Ge.maybeprop=function(ce,je,ge){return ce==":"?kt(ge,je,"prop"):at(ce,je,ge)},Ge.prop=function(ce,je,ge){if(ce==";")return lt(ge);if(ce=="{"&&Ue)return kt(ge,je,"propBlock");if(ce=="}"||ce=="{")return Xe(ce,je,ge);if(ce=="(")return kt(ge,je,"parens");if(ce=="hash"&&!/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(je.current()))nt+=" error";else if(ce=="word")We(je);else if(ce=="interpolation")return kt(ge,je,"interpolation");return"prop"},Ge.propBlock=function(ce,je,ge){return ce=="}"?lt(ge):ce=="word"?(nt="property","maybeprop"):ge.context.type},Ge.parens=function(ce,je,ge){return ce=="{"||ce=="}"?Xe(ce,je,ge):ce==")"?lt(ge):ce=="("?kt(ge,je,"parens"):ce=="interpolation"?kt(ge,je,"interpolation"):(ce=="word"&&We(je),"parens")},Ge.pseudo=function(ce,je,ge){return ce=="meta"?"pseudo":ce=="word"?(nt="variable-3",ge.context.type):at(ce,je,ge)},Ge.documentTypes=function(ce,je,ge){return ce=="word"&&P.hasOwnProperty(je.current())?(nt="tag",ge.context.type):Ge.atBlock(ce,je,ge)},Ge.atBlock=function(ce,je,ge){if(ce=="(")return kt(ge,je,"atBlock_parens");if(ce=="}"||ce==";")return Xe(ce,je,ge);if(ce=="{")return lt(ge)&&kt(ge,je,Ue?"block":"top");if(ce=="interpolation")return kt(ge,je,"interpolation");if(ce=="word"){var pt=je.current().toLowerCase();pt=="only"||pt=="not"||pt=="and"||pt=="or"?nt="keyword":ee.hasOwnProperty(pt)?nt="attribute":Q.hasOwnProperty(pt)?nt="property":L.hasOwnProperty(pt)?nt="keyword":D.hasOwnProperty(pt)?nt="property":z.hasOwnProperty(pt)?nt=$e?"string-2":"property":Te.hasOwnProperty(pt)?nt="atom":be.hasOwnProperty(pt)?nt="keyword":nt="error"}return ge.context.type},Ge.atComponentBlock=function(ce,je,ge){return ce=="}"?Xe(ce,je,ge):ce=="{"?lt(ge)&&kt(ge,je,Ue?"block":"top",!1):(ce=="word"&&(nt="error"),ge.context.type)},Ge.atBlock_parens=function(ce,je,ge){return ce==")"?lt(ge):ce=="{"||ce=="}"?Xe(ce,je,ge,2):Ge.atBlock(ce,je,ge)},Ge.restricted_atBlock_before=function(ce,je,ge){return ce=="{"?kt(ge,je,"restricted_atBlock"):ce=="word"&&ge.stateArg=="@counter-style"?(nt="variable","restricted_atBlock_before"):at(ce,je,ge)},Ge.restricted_atBlock=function(ce,je,ge){return ce=="}"?(ge.stateArg=null,lt(ge)):ce=="word"?(ge.stateArg=="@font-face"&&!O.hasOwnProperty(je.current().toLowerCase())||ge.stateArg=="@counter-style"&&!X.hasOwnProperty(je.current().toLowerCase())?nt="error":nt="property","maybeprop"):"restricted_atBlock"},Ge.keyframes=function(ce,je,ge){return ce=="word"?(nt="variable","keyframes"):ce=="{"?kt(ge,je,"top"):at(ce,je,ge)},Ge.at=function(ce,je,ge){return ce==";"?lt(ge):ce=="{"||ce=="}"?Xe(ce,je,ge):(ce=="word"?nt="tag":ce=="hash"&&(nt="builtin"),"at")},Ge.interpolation=function(ce,je,ge){return ce=="}"?lt(ge):ce=="{"||ce==";"?Xe(ce,je,ge):(ce=="word"?nt="variable":ce!="variable"&&ce!="("&&ce!=")"&&(nt="error"),"interpolation")},{startState:function(ce){return{tokenize:null,state:Fe?"block":"top",stateArg:null,context:new on(Fe?"block":"top",ce||0,null)}},token:function(ce,je){if(!je.tokenize&&ce.eatSpace())return null;var ge=(je.tokenize||zt)(ce,je);return ge&&typeof ge=="object"&&(Ie=ge[1],ge=ge[0]),nt=ge,Ie!="comment"&&(je.state=Ge[je.state](Ie,ce,je)),nt},indent:function(ce,je){var ge=ce.context,pt=je&&je.charAt(0),Ke=ge.indent;return ge.type=="prop"&&(pt=="}"||pt==")")&&(ge=ge.prev),ge.prev&&(pt=="}"&&(ge.type=="block"||ge.type=="top"||ge.type=="interpolation"||ge.type=="restricted_atBlock")?(ge=ge.prev,Ke=ge.indent):(pt==")"&&(ge.type=="parens"||ge.type=="atBlock_parens")||pt=="{"&&(ge.type=="at"||ge.type=="atBlock"))&&(Ke=Math.max(0,ge.indent-ne))),Ke},electricChars:"}",blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:Ne,fold:"brace"}});function f(Se){for(var oe={},Fe=0;Fe<Se.length;++Fe)oe[Se[Fe].toLowerCase()]=!0;return oe}var m=["domain","regexp","url","url-prefix"],y=f(m),k=["all","aural","braille","handheld","print","projection","screen","tty","tv","embossed"],C=f(k),w=["width","min-width","max-width","height","min-height","max-height","device-width","min-device-width","max-device-width","device-height","min-device-height","max-device-height","aspect-ratio","min-aspect-ratio","max-aspect-ratio","device-aspect-ratio","min-device-aspect-ratio","max-device-aspect-ratio","color","min-color","max-color","color-index","min-color-index","max-color-index","monochrome","min-monochrome","max-monochrome","resolution","min-resolution","max-resolution","scan","grid","orientation","device-pixel-ratio","min-device-pixel-ratio","max-device-pixel-ratio","pointer","any-pointer","hover","any-hover","prefers-color-scheme","dynamic-range","video-dynamic-range"],S=f(w),N=["landscape","portrait","none","coarse","fine","on-demand","hover","interlace","progressive","dark","light","standard","high"],M=f(N),j=["align-content","align-items","align-self","alignment-adjust","alignment-baseline","all","anchor-point","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","appearance","azimuth","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","binding","bleed","block-size","bookmark-label","bookmark-level","bookmark-state","bookmark-target","border","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","color","color-profile","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","counter-increment","counter-reset","crop","cue","cue-after","cue-before","cursor","direction","display","dominant-baseline","drop-initial-after-adjust","drop-initial-after-align","drop-initial-before-adjust","drop-initial-before-align","drop-initial-size","drop-initial-value","elevation","empty-cells","fit","fit-content","fit-position","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","float-offset","flow-from","flow-into","font","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-size","font-size-adjust","font-stretch","font-style","font-synthesis","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-gap","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-gap","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","inline-box-align","inset","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","left","letter-spacing","line-break","line-height","line-height-step","line-stacking","line-stacking-ruby","line-stacking-shift","line-stacking-strategy","list-style","list-style-image","list-style-position","list-style-type","margin","margin-bottom","margin-left","margin-right","margin-top","marks","marquee-direction","marquee-loop","marquee-play-count","marquee-speed","marquee-style","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","move-to","nav-down","nav-index","nav-left","nav-right","nav-up","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-style","overflow-wrap","overflow-x","overflow-y","padding","padding-bottom","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","page-policy","pause","pause-after","pause-before","perspective","perspective-origin","pitch","pitch-range","place-content","place-items","place-self","play-during","position","presentation-level","punctuation-trim","quotes","region-break-after","region-break-before","region-break-inside","region-fragment","rendering-intent","resize","rest","rest-after","rest-before","richness","right","rotate","rotation","rotation-point","row-gap","ruby-align","ruby-overhang","ruby-position","ruby-span","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-type","shape-image-threshold","shape-inside","shape-margin","shape-outside","size","speak","speak-as","speak-header","speak-numeral","speak-punctuation","speech-rate","stress","string-set","tab-size","table-layout","target","target-name","target-new","target-position","text-align","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-height","text-indent","text-justify","text-orientation","text-outline","text-overflow","text-rendering","text-shadow","text-size-adjust","text-space-collapse","text-transform","text-underline-position","text-wrap","top","touch-action","transform","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-select","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index","clip-path","clip-rule","mask","enable-background","filter","flood-color","flood-opacity","lighting-color","stop-color","stop-opacity","pointer-events","color-interpolation","color-interpolation-filters","color-rendering","fill","fill-opacity","fill-rule","image-rendering","marker","marker-end","marker-mid","marker-start","paint-order","shape-rendering","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","text-rendering","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","text-anchor","writing-mode"],U=f(j),W=["accent-color","aspect-ratio","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","content-visibility","margin-block","margin-block-end","margin-block-start","margin-inline","margin-inline-end","margin-inline-start","overflow-anchor","overscroll-behavior","padding-block","padding-block-end","padding-block-start","padding-inline","padding-inline-end","padding-inline-start","scroll-snap-stop","scrollbar-3d-light-color","scrollbar-arrow-color","scrollbar-base-color","scrollbar-dark-shadow-color","scrollbar-face-color","scrollbar-highlight-color","scrollbar-shadow-color","scrollbar-track-color","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","shape-inside","zoom"],$=f(W),Z=["font-display","font-family","src","unicode-range","font-variant","font-feature-settings","font-stretch","font-weight","font-style"],A=f(Z),F=["additive-symbols","fallback","negative","pad","prefix","range","speak-as","suffix","symbols","system"],B=f(F),K=["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"],q=f(K),ue=["above","absolute","activeborder","additive","activecaption","afar","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","amharic","amharic-abegede","antialiased","appworkspace","arabic-indic","armenian","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","binary","bengali","blink","block","block-axis","blur","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","brightness","bullets","button","buttonface","buttonhighlight","buttonshadow","buttontext","calc","cambodian","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","cjk-earthly-branch","cjk-heavenly-stem","cjk-ideographic","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","conic-gradient","contain","content","contents","content-box","context-menu","continuous","contrast","copy","counter","counters","cover","crop","cross","crosshair","cubic-bezier","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","devanagari","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","drop-shadow","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic","ethiopic-abegede","ethiopic-abegede-am-et","ethiopic-abegede-gez","ethiopic-abegede-ti-er","ethiopic-abegede-ti-et","ethiopic-halehame-aa-er","ethiopic-halehame-aa-et","ethiopic-halehame-am-et","ethiopic-halehame-gez","ethiopic-halehame-om-et","ethiopic-halehame-sid-et","ethiopic-halehame-so-et","ethiopic-halehame-ti-er","ethiopic-halehame-ti-et","ethiopic-halehame-tig","ethiopic-numeric","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","georgian","grayscale","graytext","grid","groove","gujarati","gurmukhi","hand","hangul","hangul-consonant","hard-light","hebrew","help","hidden","hide","higher","highlight","highlighttext","hiragana","hiragana-iroha","horizontal","hsl","hsla","hue","hue-rotate","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","japanese-formal","japanese-informal","justify","kannada","katakana","katakana-iroha","keep-all","khmer","korean-hangul-formal","korean-hanja-formal","korean-hanja-informal","landscape","lao","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-alpha","lower-armenian","lower-greek","lower-hexadecimal","lower-latin","lower-norwegian","lower-roman","lowercase","ltr","luminosity","malayalam","manipulation","match","matrix","matrix3d","media-play-button","media-slider","media-sliderthumb","media-volume-slider","media-volume-sliderthumb","medium","menu","menulist","menulist-button","menutext","message-box","middle","min-intrinsic","mix","mongolian","monospace","move","multiple","multiple_mask_images","multiply","myanmar","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","octal","opacity","open-quote","optimizeLegibility","optimizeSpeed","oriya","oromo","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","persian","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturate","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","searchfield","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","self-start","self-end","semi-condensed","semi-expanded","separate","sepia","serif","show","sidama","simp-chinese-formal","simp-chinese-informal","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","somali","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","square-button","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","tamil","telugu","text","text-bottom","text-top","textarea","textfield","thai","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","tibetan","tigre","tigrinya-er","tigrinya-er-abegede","tigrinya-et","tigrinya-et-abegede","to","top","trad-chinese-formal","trad-chinese-informal","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-alpha","upper-armenian","upper-greek","upper-hexadecimal","upper-latin","upper-norwegian","upper-roman","uppercase","urdu","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"],J=f(ue),le=m.concat(k).concat(w).concat(N).concat(j).concat(W).concat(K).concat(ue);d.registerHelper("hintWords","css",le);function Ce(Se,oe){for(var Fe=!1,ne;(ne=Se.next())!=null;){if(Fe&&ne=="/"){oe.tokenize=null;break}Fe=ne=="*"}return["comment","comment"]}d.defineMIME("text/css",{documentTypes:y,mediaTypes:C,mediaFeatures:S,mediaValueKeywords:M,propertyKeywords:U,nonStandardPropertyKeywords:$,fontProperties:A,counterDescriptors:B,colorKeywords:q,valueKeywords:J,tokenHooks:{"/":function(Se,oe){return Se.eat("*")?(oe.tokenize=Ce,Ce(Se,oe)):!1}},name:"css"}),d.defineMIME("text/x-scss",{mediaTypes:C,mediaFeatures:S,mediaValueKeywords:M,propertyKeywords:U,nonStandardPropertyKeywords:$,colorKeywords:q,valueKeywords:J,fontProperties:A,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(Se,oe){return Se.eat("/")?(Se.skipToEnd(),["comment","comment"]):Se.eat("*")?(oe.tokenize=Ce,Ce(Se,oe)):["operator","operator"]},":":function(Se){return Se.match(/^\s*\{/,!1)?[null,null]:!1},$:function(Se){return Se.match(/^[\w-]+/),Se.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"]},"#":function(Se){return Se.eat("{")?[null,"interpolation"]:!1}},name:"css",helperType:"scss"}),d.defineMIME("text/x-less",{mediaTypes:C,mediaFeatures:S,mediaValueKeywords:M,propertyKeywords:U,nonStandardPropertyKeywords:$,colorKeywords:q,valueKeywords:J,fontProperties:A,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(Se,oe){return Se.eat("/")?(Se.skipToEnd(),["comment","comment"]):Se.eat("*")?(oe.tokenize=Ce,Ce(Se,oe)):["operator","operator"]},"@":function(Se){return Se.eat("{")?[null,"interpolation"]:Se.match(/^(charset|document|font-face|import|(-(moz|ms|o|webkit)-)?keyframes|media|namespace|page|supports)\b/i,!1)?!1:(Se.eatWhile(/[\w\\\-]/),Se.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"])},"&":function(){return["atom","atom"]}},name:"css",helperType:"less"}),d.defineMIME("text/x-gss",{documentTypes:y,mediaTypes:C,mediaFeatures:S,propertyKeywords:U,nonStandardPropertyKeywords:$,fontProperties:A,counterDescriptors:B,colorKeywords:q,valueKeywords:J,supportsAtComponent:!0,tokenHooks:{"/":function(Se,oe){return Se.eat("*")?(oe.tokenize=Ce,Ce(Se,oe)):!1}},name:"css",helperType:"gss"})})})()),nm.exports}ug();var im={exports:{}},sm;function t0(){return sm||(sm=1,(function(l,c){(function(d){d(ls(),lg(),og(),ug())})(function(d){var f={script:[["lang",/(javascript|babel)/i,"javascript"],["type",/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i,"javascript"],["type",/./,"text/plain"],[null,null,"javascript"]],style:[["lang",/^css$/i,"css"],["type",/^(text\/)?(x-)?(stylesheet|css)$/i,"css"],["type",/./,"text/plain"],[null,null,"css"]]};function m(M,j,U){var W=M.current(),$=W.search(j);return $>-1?M.backUp(W.length-$):W.match(/<\/?$/)&&(M.backUp(W.length),M.match(j,!1)||M.match(W)),U}var y={};function k(M){var j=y[M];return j||(y[M]=new RegExp("\\s+"+M+`\\s*=\\s*('|")?([^'"]+)('|")?\\s*`))}function C(M,j){var U=M.match(k(j));return U?/^\s*(.*?)\s*$/.exec(U[2])[1]:""}function w(M,j){return new RegExp((j?"^":"")+"</\\s*"+M+"\\s*>","i")}function S(M,j){for(var U in M)for(var W=j[U]||(j[U]=[]),$=M[U],Z=$.length-1;Z>=0;Z--)W.unshift($[Z])}function N(M,j){for(var U=0;U<M.length;U++){var W=M[U];if(!W[0]||W[1].test(C(j,W[0])))return W[2]}}d.defineMode("htmlmixed",function(M,j){var U=d.getMode(M,{name:"xml",htmlMode:!0,multilineTagIndentFactor:j.multilineTagIndentFactor,multilineTagIndentPastTag:j.multilineTagIndentPastTag,allowMissingTagName:j.allowMissingTagName}),W={},$=j&&j.tags,Z=j&&j.scriptTypes;if(S(f,W),$&&S($,W),Z)for(var A=Z.length-1;A>=0;A--)W.script.unshift(["type",Z[A].matches,Z[A].mode]);function F(B,K){var q=U.token(B,K.htmlState),ue=/\btag\b/.test(q),J;if(ue&&!/[<>\s\/]/.test(B.current())&&(J=K.htmlState.tagName&&K.htmlState.tagName.toLowerCase())&&W.hasOwnProperty(J))K.inTag=J+" ";else if(K.inTag&&ue&&/>$/.test(B.current())){var le=/^([\S]+) (.*)/.exec(K.inTag);K.inTag=null;var Ce=B.current()==">"&&N(W[le[1]],le[2]),Se=d.getMode(M,Ce),oe=w(le[1],!0),Fe=w(le[1],!1);K.token=function(ne,we){return ne.match(oe,!1)?(we.token=F,we.localState=we.localMode=null,null):m(ne,Fe,we.localMode.token(ne,we.localState))},K.localMode=Se,K.localState=d.startState(Se,U.indent(K.htmlState,"",""))}else K.inTag&&(K.inTag+=B.current(),B.eol()&&(K.inTag+=" "));return q}return{startState:function(){var B=d.startState(U);return{token:F,inTag:null,localMode:null,localState:null,htmlState:B}},copyState:function(B){var K;return B.localState&&(K=d.copyState(B.localMode,B.localState)),{token:B.token,inTag:B.inTag,localMode:B.localMode,localState:K,htmlState:d.copyState(U,B.htmlState)}},token:function(B,K){return K.token(B,K)},indent:function(B,K,q){return!B.localMode||/^\s*<\//.test(K)?U.indent(B.htmlState,K,q):B.localMode.indent?B.localMode.indent(B.localState,K,q):d.Pass},innerMode:function(B){return{state:B.localState||B.htmlState,mode:B.localMode||U}}}},"xml","javascript","css"),d.defineMIME("text/html","htmlmixed")})})()),im.exports}t0();var am={exports:{}},om;function n0(){return om||(om=1,(function(l,c){(function(d){d(ls())})(function(d){var f={pairs:`()[]{}''""`,closeBefore:`)]}'":;>`,triples:"",explode:"[]{}"},m=d.Pos;d.defineOption("autoCloseBrackets",!1,function(A,F,B){B&&B!=d.Init&&(A.removeKeyMap(k),A.state.closeBrackets=null),F&&(C(y(F,"pairs")),A.state.closeBrackets=F,A.addKeyMap(k))});function y(A,F){return F=="pairs"&&typeof A=="string"?A:typeof A=="object"&&A[F]!=null?A[F]:f[F]}var k={Backspace:N,Enter:M};function C(A){for(var F=0;F<A.length;F++){var B=A.charAt(F),K="'"+B+"'";k[K]||(k[K]=w(B))}}C(f.pairs+"`");function w(A){return function(F){return W(F,A)}}function S(A){var F=A.state.closeBrackets;if(!F||F.override)return F;var B=A.getModeAt(A.getCursor());return B.closeBrackets||F}function N(A){var F=S(A);if(!F||A.getOption("disableInput"))return d.Pass;for(var B=y(F,"pairs"),K=A.listSelections(),q=0;q<K.length;q++){if(!K[q].empty())return d.Pass;var ue=$(A,K[q].head);if(!ue||B.indexOf(ue)%2!=0)return d.Pass}for(var q=K.length-1;q>=0;q--){var J=K[q].head;A.replaceRange("",m(J.line,J.ch-1),m(J.line,J.ch+1),"+delete")}}function M(A){var F=S(A),B=F&&y(F,"explode");if(!B||A.getOption("disableInput"))return d.Pass;for(var K=A.listSelections(),q=0;q<K.length;q++){if(!K[q].empty())return d.Pass;var ue=$(A,K[q].head);if(!ue||B.indexOf(ue)%2!=0)return d.Pass}A.operation(function(){var J=A.lineSeparator()||`
`;A.replaceSelection(J+J,null),j(A,-1),K=A.listSelections();for(var le=0;le<K.length;le++){var Ce=K[le].head.line;A.indentLine(Ce,null,!0),A.indentLine(Ce+1,null,!0)}})}function j(A,F){for(var B=[],K=A.listSelections(),q=0,ue=0;ue<K.length;ue++){var J=K[ue];J.head==A.getCursor()&&(q=ue);var le=J.head.ch||F>0?{line:J.head.line,ch:J.head.ch+F}:{line:J.head.line-1};B.push({anchor:le,head:le})}A.setSelections(B,q)}function U(A){var F=d.cmpPos(A.anchor,A.head)>0;return{anchor:new m(A.anchor.line,A.anchor.ch+(F?-1:1)),head:new m(A.head.line,A.head.ch+(F?1:-1))}}function W(A,F){var B=S(A);if(!B||A.getOption("disableInput"))return d.Pass;var K=y(B,"pairs"),q=K.indexOf(F);if(q==-1)return d.Pass;for(var ue=y(B,"closeBefore"),J=y(B,"triples"),le=K.charAt(q+1)==F,Ce=A.listSelections(),Se=q%2==0,oe,Fe=0;Fe<Ce.length;Fe++){var ne=Ce[Fe],we=ne.head,P,ee=A.getRange(we,m(we.line,we.ch+1));if(Se&&!ne.empty())P="surround";else if((le||!Se)&&ee==F)le&&Z(A,we)?P="both":J.indexOf(F)>=0&&A.getRange(we,m(we.line,we.ch+3))==F+F+F?P="skipThree":P="skip";else if(le&&we.ch>1&&J.indexOf(F)>=0&&A.getRange(m(we.line,we.ch-2),we)==F+F){if(we.ch>2&&/\bstring/.test(A.getTokenTypeAt(m(we.line,we.ch-2))))return d.Pass;P="addFour"}else if(le){var Q=we.ch==0?" ":A.getRange(m(we.line,we.ch-1),we);if(!d.isWordChar(ee)&&Q!=F&&!d.isWordChar(Q))P="both";else return d.Pass}else if(Se&&(ee.length===0||/\s/.test(ee)||ue.indexOf(ee)>-1))P="both";else return d.Pass;if(!oe)oe=P;else if(oe!=P)return d.Pass}var L=q%2?K.charAt(q-1):F,D=q%2?F:K.charAt(q+1);A.operation(function(){if(oe=="skip")j(A,1);else if(oe=="skipThree")j(A,3);else if(oe=="surround"){for(var z=A.getSelections(),O=0;O<z.length;O++)z[O]=L+z[O]+D;A.replaceSelections(z,"around"),z=A.listSelections().slice();for(var O=0;O<z.length;O++)z[O]=U(z[O]);A.setSelections(z)}else oe=="both"?(A.replaceSelection(L+D,null),A.triggerElectric(L+D),j(A,-1)):oe=="addFour"&&(A.replaceSelection(L+L+L+L,"before"),j(A,1))})}function $(A,F){var B=A.getRange(m(F.line,F.ch-1),m(F.line,F.ch+1));return B.length==2?B:null}function Z(A,F){var B=A.getTokenAt(m(F.line,F.ch+1));return/\bstring/.test(B.type)&&B.start==F.ch&&(F.ch==0||!/\bstring/.test(A.getTokenTypeAt(F)))}})})()),am.exports}n0();var lm={exports:{}},um;function r0(){return um||(um=1,(function(l,c){(function(d){d(ls())})(function(d){var f=/MSIE \d/.test(navigator.userAgent)&&(document.documentMode==null||document.documentMode<8),m=d.Pos,y={"(":")>",")":"(<","[":"]>","]":"[<","{":"}>","}":"{<","<":">>",">":"<<"};function k(j){return j&&j.bracketRegex||/[(){}[\]]/}function C(j,U,W){var $=j.getLineHandle(U.line),Z=U.ch-1,A=W&&W.afterCursor;A==null&&(A=/(^| )cm-fat-cursor($| )/.test(j.getWrapperElement().className));var F=k(W),B=!A&&Z>=0&&F.test($.text.charAt(Z))&&y[$.text.charAt(Z)]||F.test($.text.charAt(Z+1))&&y[$.text.charAt(++Z)];if(!B)return null;var K=B.charAt(1)==">"?1:-1;if(W&&W.strict&&K>0!=(Z==U.ch))return null;var q=j.getTokenTypeAt(m(U.line,Z+1)),ue=w(j,m(U.line,Z+(K>0?1:0)),K,q,W);return ue==null?null:{from:m(U.line,Z),to:ue&&ue.pos,match:ue&&ue.ch==B.charAt(0),forward:K>0}}function w(j,U,W,$,Z){for(var A=Z&&Z.maxScanLineLength||1e4,F=Z&&Z.maxScanLines||1e3,B=[],K=k(Z),q=W>0?Math.min(U.line+F,j.lastLine()+1):Math.max(j.firstLine()-1,U.line-F),ue=U.line;ue!=q;ue+=W){var J=j.getLine(ue);if(J){var le=W>0?0:J.length-1,Ce=W>0?J.length:-1;if(!(J.length>A))for(ue==U.line&&(le=U.ch-(W<0?1:0));le!=Ce;le+=W){var Se=J.charAt(le);if(K.test(Se)&&($===void 0||(j.getTokenTypeAt(m(ue,le+1))||"")==($||""))){var oe=y[Se];if(oe&&oe.charAt(1)==">"==W>0)B.push(Se);else if(B.length)B.pop();else return{pos:m(ue,le),ch:Se}}}}}return ue-W==(W>0?j.lastLine():j.firstLine())?!1:null}function S(j,U,W){for(var $=j.state.matchBrackets.maxHighlightLineLength||1e3,Z=W&&W.highlightNonMatching,A=[],F=j.listSelections(),B=0;B<F.length;B++){var K=F[B].empty()&&C(j,F[B].head,W);if(K&&(K.match||Z!==!1)&&j.getLine(K.from.line).length<=$){var q=K.match?"CodeMirror-matchingbracket":"CodeMirror-nonmatchingbracket";A.push(j.markText(K.from,m(K.from.line,K.from.ch+1),{className:q})),K.to&&j.getLine(K.to.line).length<=$&&A.push(j.markText(K.to,m(K.to.line,K.to.ch+1),{className:q}))}}if(A.length){f&&j.state.focused&&j.focus();var ue=function(){j.operation(function(){for(var J=0;J<A.length;J++)A[J].clear()})};if(U)setTimeout(ue,800);else return ue}}function N(j){j.operation(function(){j.state.matchBrackets.currentlyHighlighted&&(j.state.matchBrackets.currentlyHighlighted(),j.state.matchBrackets.currentlyHighlighted=null),j.state.matchBrackets.currentlyHighlighted=S(j,!1,j.state.matchBrackets)})}function M(j){j.state.matchBrackets&&j.state.matchBrackets.currentlyHighlighted&&(j.state.matchBrackets.currentlyHighlighted(),j.state.matchBrackets.currentlyHighlighted=null)}d.defineOption("matchBrackets",!1,function(j,U,W){W&&W!=d.Init&&(j.off("cursorActivity",N),j.off("focus",N),j.off("blur",M),M(j)),U&&(j.state.matchBrackets=typeof U=="object"?U:{},j.on("cursorActivity",N),j.on("focus",N),j.on("blur",M))}),d.defineExtension("matchBrackets",function(){S(this,!0)}),d.defineExtension("findMatchingBracket",function(j,U,W){return(W||typeof U=="boolean")&&(W?(W.strict=U,U=W):U=U?{strict:!0}:null),C(this,j,U)}),d.defineExtension("scanForBracket",function(j,U,W,$){return w(this,j,U,W,$)})})})()),lm.exports}r0();var cm={exports:{}},dm;function i0(){return dm||(dm=1,(function(l,c){(function(d){d(ls())})(function(d){var f="CodeMirror-hint",m="CodeMirror-hint-active";d.showHint=function(A,F,B){if(!F)return A.showHint(B);B&&B.async&&(F.async=!0);var K={hint:F};if(B)for(var q in B)K[q]=B[q];return A.showHint(K)},d.defineExtension("showHint",function(A){A=w(this,this.getCursor("start"),A);var F=this.listSelections();if(!(F.length>1)){if(this.somethingSelected()){if(!A.hint.supportsSelection)return;for(var B=0;B<F.length;B++)if(F[B].head.line!=F[B].anchor.line)return}this.state.completionActive&&this.state.completionActive.close();var K=this.state.completionActive=new y(this,A);K.options.hint&&(d.signal(this,"startCompletion",this),K.update(!0))}}),d.defineExtension("closeHint",function(){this.state.completionActive&&this.state.completionActive.close()});function y(A,F){if(this.cm=A,this.options=F,this.widget=null,this.debounce=0,this.tick=0,this.startPos=this.cm.getCursor("start"),this.startLen=this.cm.getLine(this.startPos.line).length-this.cm.getSelection().length,this.options.updateOnCursorActivity){var B=this;A.on("cursorActivity",this.activityFunc=function(){B.cursorActivity()})}}var k=window.requestAnimationFrame||function(A){return setTimeout(A,1e3/60)},C=window.cancelAnimationFrame||clearTimeout;y.prototype={close:function(){this.active()&&(this.cm.state.completionActive=null,this.tick=null,this.options.updateOnCursorActivity&&this.cm.off("cursorActivity",this.activityFunc),this.widget&&this.data&&d.signal(this.data,"close"),this.widget&&this.widget.close(),d.signal(this.cm,"endCompletion",this.cm))},active:function(){return this.cm.state.completionActive==this},pick:function(A,F){var B=A.list[F],K=this;this.cm.operation(function(){B.hint?B.hint(K.cm,A,B):K.cm.replaceRange(S(B),B.from||A.from,B.to||A.to,"complete"),d.signal(A,"pick",B),K.cm.scrollIntoView()}),this.options.closeOnPick&&this.close()},cursorActivity:function(){this.debounce&&(C(this.debounce),this.debounce=0);var A=this.startPos;this.data&&(A=this.data.from);var F=this.cm.getCursor(),B=this.cm.getLine(F.line);if(F.line!=this.startPos.line||B.length-F.ch!=this.startLen-this.startPos.ch||F.ch<A.ch||this.cm.somethingSelected()||!F.ch||this.options.closeCharacters.test(B.charAt(F.ch-1)))this.close();else{var K=this;this.debounce=k(function(){K.update()}),this.widget&&this.widget.disable()}},update:function(A){if(this.tick!=null){var F=this,B=++this.tick;W(this.options.hint,this.cm,this.options,function(K){F.tick==B&&F.finishUpdate(K,A)})}},finishUpdate:function(A,F){this.data&&d.signal(this.data,"update");var B=this.widget&&this.widget.picked||F&&this.options.completeSingle;this.widget&&this.widget.close(),this.data=A,A&&A.list.length&&(B&&A.list.length==1?this.pick(A,0):(this.widget=new j(this,A),d.signal(A,"shown")))}};function w(A,F,B){var K=A.options.hintOptions,q={};for(var ue in Z)q[ue]=Z[ue];if(K)for(var ue in K)K[ue]!==void 0&&(q[ue]=K[ue]);if(B)for(var ue in B)B[ue]!==void 0&&(q[ue]=B[ue]);return q.hint.resolve&&(q.hint=q.hint.resolve(A,F)),q}function S(A){return typeof A=="string"?A:A.text}function N(A,F){var B={Up:function(){F.moveFocus(-1)},Down:function(){F.moveFocus(1)},PageUp:function(){F.moveFocus(-F.menuSize()+1,!0)},PageDown:function(){F.moveFocus(F.menuSize()-1,!0)},Home:function(){F.setFocus(0)},End:function(){F.setFocus(F.length-1)},Enter:F.pick,Tab:F.pick,Esc:F.close},K=/Mac/.test(navigator.platform);K&&(B["Ctrl-P"]=function(){F.moveFocus(-1)},B["Ctrl-N"]=function(){F.moveFocus(1)});var q=A.options.customKeys,ue=q?{}:B;function J(Se,oe){var Fe;typeof oe!="string"?Fe=function(ne){return oe(ne,F)}:B.hasOwnProperty(oe)?Fe=B[oe]:Fe=oe,ue[Se]=Fe}if(q)for(var le in q)q.hasOwnProperty(le)&&J(le,q[le]);var Ce=A.options.extraKeys;if(Ce)for(var le in Ce)Ce.hasOwnProperty(le)&&J(le,Ce[le]);return ue}function M(A,F){for(;F&&F!=A;){if(F.nodeName.toUpperCase()==="LI"&&F.parentNode==A)return F;F=F.parentNode}}function j(A,F){this.id="cm-complete-"+Math.floor(Math.random(1e6)),this.completion=A,this.data=F,this.picked=!1;var B=this,K=A.cm,q=K.getInputField().ownerDocument,ue=q.defaultView||q.parentWindow,J=this.hints=q.createElement("ul");J.setAttribute("role","listbox"),J.setAttribute("aria-expanded","true"),J.id=this.id;var le=A.cm.options.theme;J.className="CodeMirror-hints "+le,this.selectedHint=F.selectedHint||0;for(var Ce=F.list,Se=0;Se<Ce.length;++Se){var oe=J.appendChild(q.createElement("li")),Fe=Ce[Se],ne=f+(Se!=this.selectedHint?"":" "+m);Fe.className!=null&&(ne=Fe.className+" "+ne),oe.className=ne,Se==this.selectedHint&&oe.setAttribute("aria-selected","true"),oe.id=this.id+"-"+Se,oe.setAttribute("role","option"),Fe.render?Fe.render(oe,F,Fe):oe.appendChild(q.createTextNode(Fe.displayText||S(Fe))),oe.hintId=Se}var we=A.options.container||q.body,P=K.cursorCoords(A.options.alignWithWord?F.from:null),ee=P.left,Q=P.bottom,L=!0,D=0,z=0;if(we!==q.body){var O=["absolute","relative","fixed"].indexOf(ue.getComputedStyle(we).position)!==-1,X=O?we:we.offsetParent,be=X.getBoundingClientRect(),Te=q.body.getBoundingClientRect();D=be.left-Te.left-X.scrollLeft,z=be.top-Te.top-X.scrollTop}J.style.left=ee-D+"px",J.style.top=Q-z+"px";var Ue=ue.innerWidth||Math.max(q.body.offsetWidth,q.documentElement.offsetWidth),Ne=ue.innerHeight||Math.max(q.body.offsetHeight,q.documentElement.offsetHeight);we.appendChild(J),K.getInputField().setAttribute("aria-autocomplete","list"),K.getInputField().setAttribute("aria-owns",this.id),K.getInputField().setAttribute("aria-activedescendant",this.id+"-"+this.selectedHint);var Oe=A.options.moveOnOverlap?J.getBoundingClientRect():new DOMRect,$e=A.options.paddingForScrollbar?J.scrollHeight>J.clientHeight+1:!1,Ie;setTimeout(function(){Ie=K.getScrollInfo()});var nt=Oe.bottom-Ne;if(nt>0){var Ve=Oe.bottom-Oe.top,zt=Oe.top-(P.bottom-P.top)-2;Ne-Oe.top<zt?(Ve>zt&&(J.style.height=(Ve=zt)+"px"),J.style.top=(Q=P.top-Ve)-z+"px",L=!1):J.style.height=Ne-Oe.top-2+"px"}var Gt=Oe.right-Ue;if($e&&(Gt+=K.display.nativeBarWidth),Gt>0&&(Oe.right-Oe.left>Ue&&(J.style.width=Ue-5+"px",Gt-=Oe.right-Oe.left-Ue),J.style.left=(ee=Math.max(P.left-Gt-D,0))+"px"),$e)for(var Bt=J.firstChild;Bt;Bt=Bt.nextSibling)Bt.style.paddingRight=K.display.nativeBarWidth+"px";if(K.addKeyMap(this.keyMap=N(A,{moveFocus:function(lt,at){B.changeActive(B.selectedHint+lt,at)},setFocus:function(lt){B.changeActive(lt)},menuSize:function(){return B.screenAmount()},length:Ce.length,close:function(){A.close()},pick:function(){B.pick()},data:F})),A.options.closeOnUnfocus){var on;K.on("blur",this.onBlur=function(){on=setTimeout(function(){A.close()},100)}),K.on("focus",this.onFocus=function(){clearTimeout(on)})}K.on("scroll",this.onScroll=function(){var lt=K.getScrollInfo(),at=K.getWrapperElement().getBoundingClientRect();Ie||(Ie=K.getScrollInfo());var Xe=Q+Ie.top-lt.top,We=Xe-(ue.pageYOffset||(q.documentElement||q.body).scrollTop);if(L||(We+=J.offsetHeight),We<=at.top||We>=at.bottom)return A.close();J.style.top=Xe+"px",J.style.left=ee+Ie.left-lt.left+"px"}),d.on(J,"dblclick",function(lt){var at=M(J,lt.target||lt.srcElement);at&&at.hintId!=null&&(B.changeActive(at.hintId),B.pick())}),d.on(J,"click",function(lt){var at=M(J,lt.target||lt.srcElement);at&&at.hintId!=null&&(B.changeActive(at.hintId),A.options.completeOnSingleClick&&B.pick())}),d.on(J,"mousedown",function(){setTimeout(function(){K.focus()},20)});var kt=this.getSelectedHintRange();return(kt.from!==0||kt.to!==0)&&this.scrollToActive(),d.signal(F,"select",Ce[this.selectedHint],J.childNodes[this.selectedHint]),!0}j.prototype={close:function(){if(this.completion.widget==this){this.completion.widget=null,this.hints.parentNode&&this.hints.parentNode.removeChild(this.hints),this.completion.cm.removeKeyMap(this.keyMap);var A=this.completion.cm.getInputField();A.removeAttribute("aria-activedescendant"),A.removeAttribute("aria-owns");var F=this.completion.cm;this.completion.options.closeOnUnfocus&&(F.off("blur",this.onBlur),F.off("focus",this.onFocus)),F.off("scroll",this.onScroll)}},disable:function(){this.completion.cm.removeKeyMap(this.keyMap);var A=this;this.keyMap={Enter:function(){A.picked=!0}},this.completion.cm.addKeyMap(this.keyMap)},pick:function(){this.completion.pick(this.data,this.selectedHint)},changeActive:function(A,F){if(A>=this.data.list.length?A=F?this.data.list.length-1:0:A<0&&(A=F?0:this.data.list.length-1),this.selectedHint!=A){var B=this.hints.childNodes[this.selectedHint];B&&(B.className=B.className.replace(" "+m,""),B.removeAttribute("aria-selected")),B=this.hints.childNodes[this.selectedHint=A],B.className+=" "+m,B.setAttribute("aria-selected","true"),this.completion.cm.getInputField().setAttribute("aria-activedescendant",B.id),this.scrollToActive(),d.signal(this.data,"select",this.data.list[this.selectedHint],B)}},scrollToActive:function(){var A=this.getSelectedHintRange(),F=this.hints.childNodes[A.from],B=this.hints.childNodes[A.to],K=this.hints.firstChild;F.offsetTop<this.hints.scrollTop?this.hints.scrollTop=F.offsetTop-K.offsetTop:B.offsetTop+B.offsetHeight>this.hints.scrollTop+this.hints.clientHeight&&(this.hints.scrollTop=B.offsetTop+B.offsetHeight-this.hints.clientHeight+K.offsetTop)},screenAmount:function(){return Math.floor(this.hints.clientHeight/this.hints.firstChild.offsetHeight)||1},getSelectedHintRange:function(){var A=this.completion.options.scrollMargin||0;return{from:Math.max(0,this.selectedHint-A),to:Math.min(this.data.list.length-1,this.selectedHint+A)}}};function U(A,F){if(!A.somethingSelected())return F;for(var B=[],K=0;K<F.length;K++)F[K].supportsSelection&&B.push(F[K]);return B}function W(A,F,B,K){if(A.async)A(F,K,B);else{var q=A(F,B);q&&q.then?q.then(K):K(q)}}function $(A,F){var B=A.getHelpers(F,"hint"),K;if(B.length){var q=function(ue,J,le){var Ce=U(ue,B);function Se(oe){if(oe==Ce.length)return J(null);W(Ce[oe],ue,le,function(Fe){Fe&&Fe.list.length>0?J(Fe):Se(oe+1)})}Se(0)};return q.async=!0,q.supportsSelection=!0,q}else return(K=A.getHelper(A.getCursor(),"hintWords"))?function(ue){return d.hint.fromList(ue,{words:K})}:d.hint.anyword?function(ue,J){return d.hint.anyword(ue,J)}:function(){}}d.registerHelper("hint","auto",{resolve:$}),d.registerHelper("hint","fromList",function(A,F){var B=A.getCursor(),K=A.getTokenAt(B),q,ue=d.Pos(B.line,K.start),J=B;K.start<B.ch&&/\w/.test(K.string.charAt(B.ch-K.start-1))?q=K.string.substr(0,B.ch-K.start):(q="",ue=B);for(var le=[],Ce=0;Ce<F.words.length;Ce++){var Se=F.words[Ce];Se.slice(0,q.length)==q&&le.push(Se)}if(le.length)return{list:le,from:ue,to:J}}),d.commands.autocomplete=d.showHint;var Z={hint:d.hint.auto,completeSingle:!0,alignWithWord:!0,closeCharacters:/[\s()\[\]{};:>,]/,closeOnPick:!0,closeOnUnfocus:!0,updateOnCursorActivity:!0,completeOnSingleClick:!0,container:null,customKeys:null,extraKeys:null,paddingForScrollbar:!0,moveOnOverlap:!0};d.defineOption("hintOptions",null)})})()),cm.exports}i0();var pm={exports:{}},hm;function s0(){return hm||(hm=1,(function(l,c){(function(d){d(ls())})(function(d){var f=/[\w$]+/,m=500;d.registerHelper("hint","anyword",function(y,k){for(var C=k&&k.word||f,w=k&&k.range||m,S=y.getCursor(),N=y.getLine(S.line),M=S.ch,j=M;j&&C.test(N.charAt(j-1));)--j;for(var U=j!=M&&N.slice(j,M),W=k&&k.list||[],$={},Z=new RegExp(C.source,"g"),A=-1;A<=1;A+=2)for(var F=S.line,B=Math.min(Math.max(F+A*w,y.firstLine()),y.lastLine())+A;F!=B;F+=A)for(var K=y.getLine(F),q;q=Z.exec(K);)F==S.line&&q[0]===U||(!U||q[0].lastIndexOf(U,0)==0)&&!Object.prototype.hasOwnProperty.call($,q[0])&&($[q[0]]=!0,W.push(q[0]));return{list:W,from:d.Pos(S.line,j),to:d.Pos(S.line,M)}})})})()),pm.exports}s0();function a0(l){return l==="python"?"python":l==="csharp"?"text/x-csharp":l==="java"?"text/x-java":l==="jsx"?{name:"javascript",jsx:!0}:l==="javascript"?"javascript":l==="html"?"htmlmixed":l==="css"?"css":"text/plain"}function Wh({value:l,onChange:c,language:d,starter:f,starterFolds:m,foldReset:y}){const k=fe.useRef(null),C=fe.useRef(null),w=fe.useRef(c),S=fe.useRef({starter:f,starterFolds:m});S.current={starter:f,starterFolds:m};const N=fe.useRef([]);function M(j){const{starter:U,starterFolds:W}=S.current;!(W!=null&&W.length)||j.getValue()!==U||j.operation(()=>{N.current.forEach($=>$.clear()),N.current=W.map(({start:$,end:Z})=>{const A=j.getLine($),F=j.getLine(Z),B=document.createElement("button");B.type="button",B.className="starter-comment-fold",B.textContent="… documentation ("+(Z-$+1)+" lines)",B.title="Expand starter documentation",B.setAttribute("aria-label","Expand starter documentation, "+(Z-$+1)+" lines");const K=j.markText({line:$,ch:A.match(/^\s*/)[0].length},{line:Z,ch:F.length},{collapsed:!0,replacedWith:B,clearOnEnter:!0});return B.addEventListener("click",q=>{q.preventDefault(),q.stopPropagation(),K.clear(),j.refresh()}),K})})}return w.current=c,fe.useEffect(()=>{const j=Gf.fromTextArea(k.current,{mode:a0(d),lineNumbers:!0,lineWrapping:!1,indentUnit:4,tabSize:4,indentWithTabs:!1,smartIndent:!0,electricChars:!0,autoCloseBrackets:!0,matchBrackets:!0,showCursorWhenSelecting:!0,extraKeys:{Tab(W){if(W.somethingSelected())W.execCommand("indentMore");else{const $=W.getOption("indentUnit")-W.getCursor().ch%W.getOption("indentUnit");W.replaceSelection(" ".repeat($),"end")}},"Shift-Tab":W=>W.execCommand("indentLess"),"Ctrl-Space":W=>W.showHint({hint:Gf.hint.anyword,completeSingle:!1})}});j.getInputField().setAttribute("aria-label","Code editor"),j.on("change",W=>{var $;return($=w.current)==null?void 0:$.call(w,W.getValue())}),C.current=j,M(j);const U=typeof ResizeObserver<"u"?new ResizeObserver(()=>j.refresh()):null;return U==null||U.observe(j.getWrapperElement()),()=>{U==null||U.disconnect(),N.current.forEach(W=>W.clear()),N.current=[],j.toTextArea(),C.current=null}},[d]),fe.useEffect(()=>{const j=C.current;if(j&&j.getValue()!==l){const U=j.getCursor();N.current.forEach(W=>W.clear()),N.current=[],j.setValue(l??""),j.setCursor(U),M(j)}},[l]),fe.useEffect(()=>{y&&C.current&&M(C.current)},[y]),u.jsx("div",{className:"code-editor-wrap",children:u.jsx("textarea",{ref:k,"aria-label":"Code editor",defaultValue:l,spellCheck:!1})})}const Pd=l=>String(l??"").replace(/\r\n/g,`
`).replace(/\n$/,"");function o0(l){const c=Array.isArray(l)?l:[];return{passed:c.filter(d=>d.passed===!0).length,total:c.length}}function fm(l,c){const d=String(l||"").split(/\r?\n/).find(m=>m.startsWith("PUBLIC_CHECK_RESULTS="));if(!d)throw new Error("Python returned no example-check results. See Console for errors.");const f=JSON.parse(d.slice(21));if(!Array.isArray(f)||f.length!==c.length)throw new Error("Python did not finish every published example.");return c.map((m,y)=>({call:m.call||"Example "+(y+1),expected:String(m.expected??""),received:String(f[y].actual??""),error:String(f[y].error||""),passed:f[y].ok===!0}))}function l0(l,c){return c.map((d,f)=>{var m,y,k,C;return{call:"main("+JSON.stringify(d.args||[])+")",expected:Pd(d.expected),received:Pd((m=l[f])==null?void 0:m.stdout),error:String(((y=l[f])==null?void 0:y.diagnostics)||((k=l[f])==null?void 0:k.stderr)||""),passed:((C=l[f])==null?void 0:C.success)===!0&&Pd(l[f].stdout)===Pd(d.expected)}})}function u0(l,c,d){return d(l,c.length).map(m=>({call:c[m.index].call,expected:m.expected,received:m.received,error:m.error,passed:m.passed}))}function cg(l){return(l||[]).map((c,d)=>({call:String(c.call||c.label||"Check "+(d+1)),expected:String(c.expected??"Requirement met"),received:String(c.received??(c.pass===!0||c.passed===!0?"Requirement met":"Not yet met")),error:String(c.error||""),passed:c.pass===!0||c.passed===!0}))}function c0(l){var c;return((c=/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/m.exec(l))==null?void 0:c[1])||null}function vc(l,c){var d,f,m;return c==="python"?c0(l):c==="javascript"?((d=/(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:d[1])||null:c==="csharp"?((f=/\b(?:public\s+)?static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:f[1])||null:c==="java"&&((m=/\bpublic\s+static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:m[1])||null}const d0=vc;function hh(l,c,d=null){if(typeof l=="string")return JSON.stringify(l);if(l===null)return"null";if(typeof l=="boolean")return String(l);if(typeof l=="number")return Number.isFinite(l)?String(l):"0";if(Array.isArray(l)){const f=l.every(w=>Number.isInteger(w)),m=l.every(w=>typeof w=="string"),y=l.every(w=>typeof w=="boolean"),k=l.length===0&&d?d:f?"int":m?"string":y?"bool":"double";return"new "+(c==="java"?k==="string"?"String":k==="bool"?"boolean":k:k)+"[]{"+l.map(w=>hh(w,c)).join(",")+"}"}throw new Error("This example uses a data type unsupported by the browser checker.")}function fh(l,c,d){var k;const f=vc(d,c)||vc(l.starter||"",c);if(!f)throw new Error("The checker could not find a function declaration.");const m=l.challengeExamples||[],y=(((k=m[0])==null?void 0:k.input)||[]).map((C,w)=>{const S=m.map(N=>{var M;return(M=N.input)==null?void 0:M[w]}).find(N=>Array.isArray(N)&&N.length>0);return Array.isArray(S)?typeof S[0]=="boolean"?"bool":typeof S[0]=="string"?"string":Number.isInteger(S[0])?"int":"double":null});return m.map(C=>({...C,call:f+"("+(C.input||[]).map((w,S)=>hh(w,c,y[S])).join(", ")+")",expectedLiteral:hh(C.expected,c),expected:String(C.expected)}))}function p0(l,c,d=!0){const f=vc(l,"python")||vc(c.starter||"","python");if(!f)throw new Error("Define the challenge function before running it.");const m=c.challengeExamples||[];return["import json as __json, io as __io, contextlib as __ctx","__source = "+JSON.stringify(l),"__cases = __json.loads("+JSON.stringify(JSON.stringify(d?m:m.slice(0,1)))+")","__results = []","for __case in __cases:","    try:",'        __env = {"__name__":"student"}','        with __ctx.redirect_stdout(__io.StringIO()): exec(compile(__source,"main.py","exec"),__env)',"        __actual = __env["+JSON.stringify(f)+'](*__case["input"])','        __ok = type(__actual) is type(__case["expected"]) and __actual == __case["expected"]','        __results.append({"ok":__ok,"actual":repr(__actual)[:300],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","error":type(__error).__name__+": "+str(__error)[:300]})','print("PUBLIC_CHECK_RESULTS="+__json.dumps(__results))'].join(`
`)}function h0(l,c){const d=fh(c,"java",l);if(!d.length)throw new Error("No visible examples are available.");const f=d.map((m,y)=>`try{Object actual=Solution.${m.call}; Object expected=${m.expectedLiteral}; boolean ok=java.util.Objects.deepEquals(actual,expected); String received=java.util.Arrays.deepToString(new Object[]{actual}); received=received.substring(1,received.length()-1); System.out.println("PLAYGROUND_CASE:${y}:"+(ok?"1":"0")+":"+received);}catch(Throwable error){System.out.println("PLAYGROUND_CASE:${y}:0:ERROR "+error.getClass().getSimpleName()+" "+error.getMessage());}`);return l+`
class __PlaygroundPracticeChecks {public static void main(String[] args) {`+f.join(`
`)+"}}"}function f0(l,c){const d=String(l||"").split(/\r?\n/).filter(f=>f.startsWith("PLAYGROUND_CASE:"));if(d.length!==c.length)throw new Error("Java did not return all published examples.");return c.map((f,m)=>{const y=d[m],k=/^PLAYGROUND_CASE:(\d+):([01]):([\s\S]*)$/.exec(y);if(!k||Number(k[1])!==m)throw Error("Java returned invalid check data.");return{call:f.call,expected:f.expected,received:k[3],passed:k[2]==="1",error:k[3].startsWith("ERROR ")?k[3]:""}})}function dg({text:l="",checksText:c="",checkRows:d=null,points:f=null,language:m,activeTab:y,onTabChange:k,previewEnabled:C=!1,previewDoc:w="",previewRef:S}){const N=C?["Preview","Console","Checks"]:["Console","Checks"],M=Array.isArray(d),{passed:j,total:U}=o0(d),W=Number.isFinite(Number(f))&&f!==null&&U?Number(f)*j/U:null;return u.jsxs("section",{className:"console-pane","aria-label":"Workspace output",children:[u.jsxs("div",{className:"console-heading",children:[u.jsx("div",{className:"console-tabs",role:"tablist","aria-label":"Output views",children:N.map($=>u.jsxs("button",{type:"button",role:"tab","aria-selected":y===$,className:y===$?"active":"",onClick:()=>k($),children:[$==="Console"&&u.jsx(Ov,{size:14}),$]},$))}),u.jsx("span",{children:"Practice · no submissions"})]}),["html","css","javascript","jsx"].includes(m)&&u.jsx("div",{className:"console-preview",hidden:!C||y!=="Preview",children:u.jsx("iframe",{ref:S,title:"Live student code preview",className:"live-preview-frame",sandbox:"allow-scripts allow-forms",srcDoc:w||"<p>Choose Run to preview your code.</p>"})}),y==="Checks"?u.jsx("div",{className:"practice-check-content",role:"tabpanel","aria-label":"Check feedback",children:M?u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:"check-summary",children:["Checks ",u.jsxs("strong",{children:[j," of ",U," passing"]})]}),u.jsx("p",{className:"check-next",children:j===U?"All published practice checks passed.":"Revise your code, then check again."}),u.jsx("div",{className:"practice-check-cards",children:d.map(($,Z)=>u.jsxs("article",{className:"practice-check-card "+($.passed?"passed":"needs-revision"),children:[u.jsxs("header",{children:[u.jsx("code",{children:$.call||"Example "+(Z+1)}),u.jsx("span",{children:$.passed?"Pass":"Review"})]}),u.jsxs("dl",{children:[u.jsx("dt",{children:"Expected"}),u.jsx("dd",{children:u.jsx("pre",{children:$.expected??""})}),u.jsx("dt",{children:$.error?"Error":"Received"}),u.jsx("dd",{children:u.jsx("pre",{children:$.error||$.received||"None"})})]})]},Z))}),W!==null&&u.jsxs("p",{className:"check-practice-score",children:["Public-check score: ",Number(W.toFixed(2)),"/",f," practice points · ",j,"/",U," examples passed."]}),u.jsx("p",{className:"check-disclaimer",children:"Public examples only. These results do not award grades, completion, or earned points."})]}):u.jsx("pre",{className:"practice-check-message",children:c})}):y==="Console"?u.jsx("pre",{role:"tabpanel","aria-label":"Console output",children:l}):null]})}const m0="PUBLIC_CHECK_RESULTS=";function mm(l,c){const d=Array.isArray(l==null?void 0:l.cases)?l.cases:[],f=JSON.stringify(String(c)),m=JSON.stringify(JSON.stringify(d));return["import ast as __ast","import io as __io","import json as __json","import contextlib as __ctx","import traceback as __trace","__student = "+f,"__cases = __json.loads("+m+")","__results = []","for __example in __cases:","    __out = __io.StringIO()","    try:",'        __env = {"__name__": "__main__"}',"        with __ctx.redirect_stdout(__out), __ctx.redirect_stderr(__out):",'            exec(compile(__student, "main.py", "exec"), __env)',(l==null?void 0:l.mode)==="function"?'            __actual = eval(compile(__ast.parse(__example["call"], mode="eval"), "example", "eval"), __env)':'            __actual = __out.getvalue().rstrip("\\n")',(l==null?void 0:l.mode)==="function"?'        __expected = __ast.literal_eval(__example["expected"])':'        __expected = __example["expected"].rstrip("\\n")',(l==null?void 0:l.mode)==="function"?"        __ok = type(__actual) is type(__expected) and __actual == __expected":"        __ok = __actual == __expected",'        __results.append({"ok":__ok,"actual":str(__actual)[:240],"expected":str(__expected)[:240],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","expected":str(__example.get("expected",""))[:240],"error":type(__error).__name__+": "+str(__error)[:200]})','print("'+m0+'"+__json.dumps(__results))'].join(`
`)+`
`}function gm(l,c){const d=String(c).split("(",1)[0].trim();return["import ast as __ast, io as __io, json as __json, contextlib as __ctx",'__env={"__name__":"student"}',"__stream=__io.StringIO()","with __ctx.redirect_stdout(__stream):","    exec(compile("+JSON.stringify(String(l))+',"main.py","exec"),__env)',"    __name="+JSON.stringify(d),'    if __name not in __env and callable(__env.get("solution")): __env[__name]=__env["solution"]',"    __value=eval(compile(__ast.parse("+JSON.stringify(String(c))+',mode="eval"),"sample call","eval"),__env)','print("PLAYGROUND_PREVIEW="+__json.dumps({"call":'+JSON.stringify(String(c))+',"returned":repr(__value)[:5000],"printed":__stream.getvalue()[:10000]}))'].join(`
`)}const g0="modulepreload",y0=function(l){return"/playground/integration/"+l},ym={},pg=function(c,d,f){let m=Promise.resolve();if(d&&d.length>0){let k=function(S){return Promise.all(S.map(N=>Promise.resolve(N).then(M=>({status:"fulfilled",value:M}),M=>({status:"rejected",reason:M}))))};document.getElementsByTagName("link");const C=document.querySelector("meta[property=csp-nonce]"),w=(C==null?void 0:C.nonce)||(C==null?void 0:C.getAttribute("nonce"));m=k(d.map(S=>{if(S=y0(S),S in ym)return;ym[S]=!0;const N=S.endsWith(".css"),M=N?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${S}"]${M}`))return;const j=document.createElement("link");if(j.rel=N?"stylesheet":g0,N||(j.as="script"),j.crossOrigin="",j.href=S,w&&j.setAttribute("nonce",w),document.head.appendChild(j),N)return new Promise((U,W)=>{j.addEventListener("load",U),j.addEventListener("error",()=>W(new Error(`Unable to preload CSS for ${S}`)))})}))}function y(k){const C=new Event("vite:preloadError",{cancelable:!0});if(C.payload=k,window.dispatchEvent(C),!C.defaultPrevented)throw k}return m.then(k=>{for(const C of k||[])C.status==="rejected"&&y(C.reason);return c().catch(y)})},Ms="/playground/";async function v0(l,c=()=>{}){if(l==="python"){const{PythonRunner:d}=await pg(async()=>{const{PythonRunner:f}=await import("./pythonRunner-Camw9ZBH.js");return{PythonRunner:f}},[]);return{kind:"python",instance:new d({onStatus:c})}}if(l==="java"){const{JavaRunner:d}=await import(Ms+"java-runner.mjs");return{kind:"java",instance:new d(c)}}if(l==="csharp"){const[{CSharpRunner:d},f]=await Promise.all([import(Ms+"csharp-runner.mjs"),import(Ms+"csharp-protocol.mjs")]);return{kind:"csharp",instance:new d({onStatus:c}),protocol:f}}throw Error("No code compiler for "+l)}function x0(l){var c;return((c=/\b(?:public\s+)?(?:static\s+)?class\s+([A-Za-z_]\w*)/.exec(String(l||"")))==null?void 0:c[1])||""}const vm='<main class="event-card"><h1>Robotics meetup</h1><p>Thursday at 4 PM in the lab.</p><p>Attendees: <span id="count">0</span></p><button id="join">Join</button></main>',Fd=l=>JSON.stringify(String(l)).replace(/</g,"\\u003c");function b0(l){return l==="html"?`(()=>{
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
  })();`}function w0(l,c,d){var k;const f=(c.challengeExamples||[]).slice(0,d?void 0:1);if(!f.length)throw Error("No public challenge examples were published.");const m=(k=/\b(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:k[1];if(!m)throw Error("Define and export the challenge function.");const y=String(l).replace(/\bexport\s+(?=(?:async\s+)?function|const|let|class)/g,"");return`(()=>{
    const cases=${JSON.stringify(f)};
    const results=[];
    try{
      const fn=new Function(${Fd(y+"; return "+m+";")})();
      for(const row of cases){
        try{
          const got=fn(...row.input);
          const expected=row.expected;
          const pass=JSON.stringify(got)===JSON.stringify(expected);
          results.push({label:${Fd(m)}+'('+row.input.map(x=>JSON.stringify(x)).join(', ')+')',
            expected:JSON.stringify(expected),received:JSON.stringify(got),pass});
        }catch(e){results.push({label:${Fd(m)}+'(...)',expected:JSON.stringify(row.expected),
          received:'',error:e.name+': '+e.message,pass:false});}
      }
      if(${d?"true":"false"})send('checks',{results});
      else results.forEach(row=>send('log',{level:row.pass?'info':'warn',text:row.label+' → '+(row.error || row.received)+' (expected '+row.expected+')'}));
    }catch(e){send('error',{text:e.name+': '+e.message});}
  })();`}function k0(l){return"<script>"+l.replace(/<\/script/gi,"<\\/script")+"<\/script>"}async function Hh({code:l,language:c,lessonId:d,task:f={},token:m,check:y=!0}){if(!m)throw Error("A preview token is required.");if(f.webFiles){const{assembleWebFiles:$}=await pg(async()=>{const{assembleWebFiles:J}=await Promise.resolve().then(()=>j0);return{assembleWebFiles:J}},[]),Z=c==="jsx"?"App.jsx":"script.js";let A=null;c==="jsx"&&(typeof window.PlaygroundJSX!="function"&&await new Promise((J,le)=>{const Ce=document.createElement("script");Ce.src=Ms+"vendor/learning/jsx.js",Ce.onload=J,Ce.onerror=()=>le(Error("React JSX compiler could not load.")),document.head.append(Ce)}),A=window.PlaygroundJSX(f.webFiles["App.jsx"]||""));const{html:F,linkedStyle:B,linkedScript:K}=$(f.webFiles,{scriptName:Z,scriptOverride:A});if(f.projectId){const{buildProjectPreview:J}=await import(Ms+"project-preview.mjs");return J(F,{token:m,step:f.stepId,projectId:f.projectId,check:y})}const q='<script src="'+Ms+'vendor/learning/react.js"><\/script>',ue=c==="jsx"?/<\/head\s*>/i.test(F)?F.replace(/<\/head\s*>/i,q+"</head>"):q+F:F;return Hh({code:ue,language:"html",lessonId:d,task:{},token:m,check:y})}if(f.projectId){const{buildProjectPreview:$}=await import(Ms+"project-preview.mjs");return $(l,{token:m,step:f.stepId,projectId:f.projectId,check:y})}const{previewConsoleBridge:k}=await import(Ms+"console-drawer.mjs"),C=k0(k(m)),w=Fd;let S="",N="",M="";if(f.isChallenge&&c==="javascript")S="<main><h2>JavaScript challenge</h2><p>See the Checks and Console tabs for actual function results.</p></main>",N=w0(l,f,y);else if(c==="html")S=String(l);else if(c==="css")S="<style>"+String(l).replace(/<\/style/gi,"")+"</style>"+vm;else if(c==="javascript")S=vm,N=l;else if(c==="jsx")S='<div id="root"></div>',typeof window.PlaygroundJSX!="function"&&await new Promise(($,Z)=>{const A=document.createElement("script");A.src=Ms+"vendor/learning/jsx.js",A.onload=$,A.onerror=()=>Z(Error("React JSX compiler could not load.")),document.head.append(A)}),N=window.PlaygroundJSX(l),M='<script src="'+Ms+'vendor/learning/react.js"><\/script>';else throw Error("Preview is not supported for "+c);const j=f.isChallenge&&c==="javascript"?"":b0(d),U=f.isChallenge&&c==="javascript"?"<script>try{"+N+';send("ready");}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>':"<script>try{(0,eval)("+w(N)+');setTimeout(()=>{send("ready");'+(y?j:"")+'},180)}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>',W='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action &apos;none&apos;"><style>body{font:16px/1.55 system-ui,sans-serif;padding:16px}button{padding:8px 15px}</style>'+C+M;if(c==="html"){const $=String(S).replace(/^\s*<!doctype[^>]*>/i,"");return"<!doctype html>"+(/<head(?:\s[^>]*)?>/i.test($)?$.replace(/<head(?:\s[^>]*)?>/i,A=>A+W):"<head>"+W+"</head>"+$)+U}return"<!doctype html><html><head>"+W+"</head><body>"+S+U+"</body></html>"}function hg({lessonId:l,task:c}){const d=c.storageKey||Fh.code(l),f=!!c.projectDraft,m=!!c.isChallenge,y=fe.useRef(null),k=fe.useRef(null),C=fe.useRef(null),w=fe.useRef(null),S=fe.useRef(null),[N,M]=fe.useState(!1),[j,U]=fe.useState(()=>yc(d)??c.starter??""),[W,$]=fe.useState(0),[Z,A]=fe.useState(c.console||"Press Run to execute the code."),[F,B]=fe.useState(""),[K,q]=fe.useState("Choose Check to run the published examples. Your scores are not recorded."),[ue,J]=fe.useState(null),[le,Ce]=fe.useState(""),Se=["html","css","javascript","jsx"].includes(c.language),oe=Se&&!m,[Fe,ne]=fe.useState(oe?"Preview":"Console"),[we,P]=Rn("designlab:editor-height",300);fe.useEffect(()=>{U(yc(d)??c.starter??""),A(c.console||"Run to see your program output."),q("Choose Check to run the published examples. Your scores are not recorded."),J(null),ne(Se&&!m?"Preview":"Console"),Ce(""),B("")},[d,c.language,c.starter,c.console,Se,m]),fe.useEffect(()=>()=>{var O;clearTimeout(S.current),w.current=null,(O=k.current)==null||O.instance.dispose(),k.current=null},[]),fe.useEffect(()=>{function O(X){var Ue;const be=w.current;if(!be||!C.current||X.source!==C.current.contentWindow||((Ue=X.data)==null?void 0:Ue.token)!==be.token)return;const Te=X.data;Te.kind==="log"&&A(Ne=>(Ne==="Run to see your program output."?"":Ne)+"["+(Te.level||"log")+"] "+Te.text+`
`),Te.kind==="clear"&&A(""),Te.kind==="error"&&(clearTimeout(S.current),A(Ne=>Ne+"Error: "+Te.text+`
`),be.check&&q("Fix the runtime error, then try Check again."),w.current=null,M(!1),ne("Console")),(Te.kind==="checks"||Te.kind==="project-checks")&&(clearTimeout(S.current),J(cg(Te.results||(Te.text?[{label:Te.text,pass:Te.pass}]:[]))),w.current=null,M(!1),ne("Checks")),Te.kind==="ready"&&!be.check&&(clearTimeout(S.current),w.current=null,M(!1))}return window.addEventListener("message",O),()=>window.removeEventListener("message",O)},[]);function ee(O){if(!y.current)return;const X=y.current.getBoundingClientRect();P(Math.max(160,Math.min(X.height-120,O.clientY-X.top)))}async function Q(){var O;if(!k.current||k.current.language!==c.language){(O=k.current)==null||O.instance.dispose();const X=await v0(c.language,be=>A(be));k.current={...X,language:c.language}}return k.current}async function L(O){var Te,Ue,Ne,Oe,$e,Ie,nt,Ve,zt,Gt,Bt,on,kt;const X=c.language;if(X==="java"&&c.environment==="ide")throw Error("This activity uses Java 26 file I/O and requires a full Java IDE. Browser execution is not supported for this exercise.");const be=await Q();if(X==="python"){let lt=j;if(m)if(c.publicPythonCases){if(!((Te=c.challengeExamples)!=null&&Te.length))throw Error("This challenge has no published Python examples.");lt=O?mm({cases:c.challengeExamples,mode:"function"},j):gm(j,c.challengeExamples[0].call)}else lt=p0(j,{...c,starter:c.starter},O);else if(O){if(!((Ue=c.cases)!=null&&Ue.length))throw Error("This lesson has no published examples.");lt=mm(c,j)}else c.mode==="function"&&((Oe=(Ne=c.cases)==null?void 0:Ne[0])!=null&&Oe.call)&&(lt=gm(j,c.cases[0].call));const at=await be.instance.run(lt);if(O){const Xe=m?c.publicPythonCases?c.challengeExamples:c.challengeExamples.map(We=>({call:(d0(j,"python")||"Function")+"("+We.input.map(Ge=>JSON.stringify(Ge)).join(", ")+")",expected:JSON.stringify(We.expected)})):c.cases;J(fm(at.output,Xe)),A("Python completed the public checks. Review individual results in Checks.")}else if(m)if(c.publicPythonCases){const Xe=String(at.output||"").split(`
`).find(Ge=>Ge.startsWith("PLAYGROUND_PREVIEW="));if(!Xe)throw Error("The Python example did not return a result. Review your code and retry.");const We=JSON.parse(Xe.slice(19));A(We.call+`
Returned: `+We.returned+(We.printed?`
Printed: `+We.printed:""))}else{const Xe=fm(at.output,[{call:"First published example",expected:JSON.stringify(c.challengeExamples[0].expected)}]);A(Xe[0].error||"First example returned "+Xe[0].received+". Expected "+Xe[0].expected+".")}else if(c.mode==="function"&&((Ie=($e=c.cases)==null?void 0:$e[0])!=null&&Ie.call)){const Xe=String(at.output||"").split(`
`).find(We=>We.startsWith("PLAYGROUND_PREVIEW="));if(Xe){const We=JSON.parse(Xe.slice(19));A(We.call+`
Returned: `+We.returned+(We.printed?`
Printed: `+We.printed:""))}else A(at.output||"No return value was captured. See your code and retry.")}else A(at.output||(at.success?"Program finished with no printed output.":"The Python program stopped."))}if(X==="java"){if(c.environment==="ide")throw Error("This lesson uses Java 26 file input and must run in a full Java IDE. Browser execution is not supported.");if(m){const lt=fh(c,"java",j),at=O?lt:lt.slice(0,1),Xe=await be.instance.run(h0(j,{...c,challengeExamples:at}),[]);if(!Xe.success)throw Error([Xe.stdout,Xe.stderr,Xe.diagnostics].filter(Boolean).join(`
`));const We=f0(Xe.stdout,at);O?J(We):A(We.map(Ge=>Ge.call+`
Received: `+Ge.received+`
Expected: `+Ge.expected).join(`
`))}else{const lt=O?c.cases||[]:[{args:c.runArgs||((Ve=(nt=c.cases)==null?void 0:nt[0])==null?void 0:Ve.args)||[]}];if(O&&!lt.length)throw Error("No public Java examples are available for this exercise.");const at=[];for(const Xe of lt){const We=await be.instance.run(j,Xe.args||[]);if(at.push(We),!We.success)break}if(O){const Xe=l0(at,lt);if(at.length!==lt.length)throw Error("Java stopped before completing all published examples: "+(((zt=at.at(-1))==null?void 0:zt.diagnostics)||((Gt=at.at(-1))==null?void 0:Gt.stderr)||"Unknown error"));J(Xe),A("Java completed the published checks. Review the Checks tab.")}else A([(Bt=at[0])==null?void 0:Bt.stdout,(on=at[0])==null?void 0:on.stderr,(kt=at[0])==null?void 0:kt.diagnostics].filter(Boolean).join(`
`)||"Java ran without printed output.")}}if(X==="csharp"){const lt=be.protocol,at=m?fh(c,"csharp",j).map(pt=>({...pt,call:Array.isArray(pt.expected)?pt.call+".SequenceEqual("+pt.expectedLiteral+")":pt.call,arrayResult:Array.isArray(pt.expected),expected:Array.isArray(pt.expected)?"true":pt.expectedLiteral})):c.cases||[],Xe=m?"Solution":x0(j),We=O||m&&at.length>0;if(O&&!at.length)throw Error("No public C# examples are available for this exercise.");if(We&&!Xe)throw Error("The C# checker could not find the public class name.");const Ge=O?at:at.slice(0,1),ce=We?lt.buildChecks(Ge,Xe):null,je=ce&&Ge.some(pt=>pt.arrayResult)?`using System.Linq;
`+ce:ce,ge=await be.instance.run(j,je);if(!ge.compiled||!ge.success)throw Error([ge.diagnostics,ge.stderr].filter(Boolean).join(`
`)||"C# could not execute.");if(We){const pt=u0(ge.stdout,Ge,lt.parseChecks);O?J(pt):A(pt.map(Ke=>Ke.call+`
Received: `+Ke.received+`
Expected: `+Ke.expected).join(`
`))}else A(ge.stdout||"C# executed without printed output.")}}async function D(O){if(!N){M(!0),B(""),J(null),O?(q("Running published example checks…"),ne("Checks")):(A("Preparing runner…"),ne(oe?"Preview":"Console"));try{if(Se){const X=crypto.randomUUID();w.current={token:X,check:O};const be=await Hh({code:j,language:c.language,lessonId:l,task:c,token:X,check:O});Ce(be),A(""),clearTimeout(S.current),S.current=setTimeout(()=>{var Te;((Te=w.current)==null?void 0:Te.token)===X&&(w.current=null,M(!1),A("The preview did not finish within 7 seconds. Check for errors or an infinite loop."),q("Practice timed out. No result was recorded."),C.current&&(C.current.srcdoc="<p>Preview stopped after timeout.</p>"),ne("Console"))},7e3)}else await L(O),M(!1)}catch(X){clearTimeout(S.current),w.current=null,M(!1);const be=String((X==null?void 0:X.message)||X);A(be),ne("Console"),O&&q("Check unavailable: "+be)}}}function z(O){if(!N){if(O==="Run"||O==="Check"){D(O==="Check");return}if(O==="Save"){ya(d,j),B("Draft saved in this browser only.");return}O==="Reset"&&(U(c.starter||""),$(X=>X+1),ya(d,c.starter||""),J(null),Ce(""),q("Choose Check to run published examples again."),A("Starter code restored. No points were recorded."),ne(oe?"Preview":"Console"))}}return u.jsxs("div",{className:"code-pane",children:[u.jsxs("div",{className:"pane-header",children:[u.jsxs("strong",{children:[u.jsx(Xd,{size:16})," Editor"]}),u.jsxs("div",{className:"right-meta",children:[c.language.toUpperCase()," ",u.jsx(xi,{children:"Live practice"})]})]}),u.jsxs("div",{className:"code-workspace",ref:y,style:{"--editor-height":we+"px"},children:[u.jsx(Wh,{value:j,language:c.language,starter:c.starter,starterFolds:c.starterFolds,foldReset:W,onChange:O=>{U(O),(f||m)&&ya(d,O),B(""),J(null),q("Code changed. Choose Check to run fresh examples.")}}),u.jsx(Cc,{axis:"rows",onDrag:ee}),u.jsx(dg,{text:Z,checksText:K,checkRows:ue,points:c.points,language:c.language,lessonId:l,previewEnabled:oe,previewDoc:le,previewRef:C,activeTab:Fe,onTabChange:ne})]}),u.jsxs("div",{className:"editor-controls",children:[u.jsxs("div",{children:[["Run","Check","Reset"].map(O=>u.jsx("button",{type:"button",className:"btn",disabled:N,onClick:()=>z(O),children:O},O)),N&&u.jsx("button",{type:"button",className:"btn",onClick:()=>{var O,X,be;(be=(O=k.current)==null?void 0:(X=O.instance).stop)==null||be.call(X),w.current=null,clearTimeout(S.current),M(!1),A("Execution stopped.")},children:"Stop"})]}),u.jsxs("div",{children:[u.jsxs("button",{type:"button",className:"btn",disabled:N,onClick:()=>z("Save"),children:[u.jsx(Ud,{size:15})," Save"]}),u.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submission and official grading are not connected in this preview",children:[u.jsx(Ch,{size:15})," Submit (not enabled)"]})]})]}),u.jsx("div",{className:"editor-note",role:"status",children:F||"Run executes code locally; Check tests public examples only. No grades, points or hand-ins are recorded."})]})}const Bh=Object.freeze(["index.html","styles.css","script.js"]),Uh=Object.freeze(["index.html","styles.css","App.jsx"]),fg=l=>l==="jsx"?Uh:Bh,mh=`<!doctype html>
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
</html>`,S0=`<!doctype html>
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
</html>`;function mg(l){return l.endsWith(".html")?"html":l.endsWith(".css")?"css":l.endsWith(".jsx")?"jsx":"javascript"}function gh(l,c=""){const d=String(c).toLowerCase();return l==="jsx"||d==="react"?"App.jsx":l==="css"||/css|style|readable|responsive/.test(d)?"styles.css":l==="javascript"||/\bjs\b|javascript|script|function|array|object|dom|event|state|team|matchup|pick|scor|leaderboard|test|integrat|interact/.test(d)?"script.js":"index.html"}function _0(l,c="script.js"){if(!l.trim())return"";let d=l;if(!/<link\b[^>]*href\s*=\s*["']styles\.css["'][^>]*>/i.test(d)){const f=`  <link rel="stylesheet" href="styles.css">
`;d=/<\/head\s*>/i.test(d)?d.replace(/<\/head\s*>/i,f+"</head>"):f+d}if(!d.includes('src="'+c+'"')&&!d.includes("src='"+c+"'")){const f='  <script src="'+c+`" defer><\/script>
`;d=/<\/body\s*>/i.test(d)?d.replace(/<\/body\s*>/i,f+"</body>"):d+`
`+f}return d}function xc(l){let c=String(l??"");const d=[],f=[];return c=c.replace(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi,(m,y)=>(d.push(y.trim().replace(/^(?: {4}|\t)/gm,"")),"")),c=c.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,y,k)=>/\bsrc\s*=/.test(y)||/\btype\s*=\s*["'](?:application\/json|application\/ld\+json|importmap)["']/i.test(y)?m:(f.push(k.trim().replace(/^(?: {4}|\t)/gm,"")),"")),{"index.html":_0(c.replace(/\n{3,}/g,`

`).trim(),"script.js"),"styles.css":d.join(`

`),"script.js":f.join(`

`)}}function gg(l,c){const d=String(c??"");if(l==="jsx")return{"index.html":S0,"styles.css":"","App.jsx":d};if(l==="html")return xc(d);if(l==="css")return{"index.html":mh,"styles.css":d,"script.js":""};if(l==="javascript")return{"index.html":mh,"styles.css":"","script.js":d};throw Error("Not a web lesson: "+l)}const yg=l=>xc(l);function ol(l,c){if(![...Bh,...Uh].includes(c))throw Error("Unknown workspace file");return l+":file:"+c}function vg({base:l,starters:c,legacy:d,read:f,write:m}){const y=Object.keys(c),k=Object.fromEntries(y.map(N=>[N,f(ol(l,N))]));if(y.some(N=>k[N]!==null&&k[N]!==void 0))return Object.fromEntries(y.map(N=>[N,k[N]??c[N]??""]));const w=d!=null?c["App.jsx"]!==void 0?{...c,"App.jsx":d}:Object.prototype.hasOwnProperty.call(c,"index.html")&&(c["styles.css"]||c["script.js"])&&/<html|<style|<script/i.test(d)||c["index.html"]!==void 0&&/<html|<!doctype|<body/i.test(d)?xc(d):{...c,[c["index.html"]===mh?c["script.js"]?"script.js":"styles.css":"index.html"]:d}:c,S=Object.fromEntries(y.map(N=>[N,w[N]??c[N]??""]));return y.forEach(N=>m(ol(l,N),S[N])),S}function xm(l,c){return String(l??"").replace(new RegExp("</"+c,"gi"),"<\\/"+c)}function C0(l,{scriptName:c="script.js",scriptOverride:d=null}={}){let f=String((l==null?void 0:l["index.html"])??"");const m=String((l==null?void 0:l["styles.css"])??""),y=String(d===null?(l==null?void 0:l[c])??"":d);let k=!1,C=!1;if(f=f.replace(/<link\b[^>]*>/gi,w=>/\bhref\s*=\s*["'](?:\.\/)?styles\.css["']/i.test(w)&&/\brel\s*=\s*["']stylesheet["']/i.test(w)?(k=!0,'<style data-web-file="styles.css">'+xm(m,"style")+"</style>"):w),f=f.replace(/<script\b([^>]*)>\s*<\/script\s*>/gi,(w,S)=>{const N=/\bsrc\s*=\s*["']([^"']+)["']/i.exec(S);return N&&N[1].replace(/^\.\//,"")===c?(C=!0,""):w}),C){const w='<script data-web-file="'+c+'">'+xm(y,"script")+"<\/script>";f=/<\/body\s*>/i.test(f)?f.replace(/<\/body\s*>/i,w+`
</body>`):f+`
`+w}return{html:f,linkedStyle:k,linkedScript:C}}const j0=Object.freeze(Object.defineProperty({__proto__:null,REACT_FILE_NAMES:Uh,WEB_FILE_NAMES:Bh,assembleWebFiles:C0,fileLanguage:mg,fileNamesFor:fg,initialFocus:gh,lessonStarterFiles:gg,loadWebDrafts:vg,projectStarterFiles:yg,splitEmbeddedWebSource:xc,webDraftKey:ol},Symbol.toStringTag,{value:"Module"}));function xg({lessonId:l,task:c}){const d=Fh.code(l),f=fg(c.language),m=c.starterFiles||(c.projectDraft?yg(c.starter):gg(c.language,c.starter)),[y,k]=fe.useState(()=>vg({base:d,starters:m,legacy:yc(d),read:yc,write:ya})),[C,w]=fe.useState(()=>gh(c.language,c.focus)),[S,N]=fe.useState("Run to render all your linked files together."),[M,j]=fe.useState("Check runs the current published practice requirements."),[U,W]=fe.useState(null),[$,Z]=fe.useState(""),[A,F]=fe.useState("Preview"),[B,K]=fe.useState(""),[q,ue]=fe.useState(!1),[J,le]=Rn("designlab:web-files-editor-height",310),Ce=fe.useRef(null),Se=fe.useRef(null),oe=fe.useRef(null),Fe=fe.useRef(null);fe.useEffect(()=>{const O=gh(c.language,c.focus);w(f.includes(O)?O:"index.html")},[c.stepId,c.focus,c.language]),fe.useEffect(()=>{const O=X=>{var Ue;const be=Se.current;if(!be||!Ce.current||X.source!==Ce.current.contentWindow||((Ue=X.data)==null?void 0:Ue.token)!==be.token)return;const Te=X.data;Te.kind==="log"&&N(Ne=>Ne+(Te.level==="error"?"Error: ":"")+Te.text+`
`),Te.kind==="clear"&&N(""),Te.kind==="error"&&(clearTimeout(oe.current),Se.current=null,N(Ne=>Ne+"Error: "+Te.text+`
`),j("Fix the error reported in Console before checking again."),F("Console"),ue(!1)),(Te.kind==="checks"||Te.kind==="project-checks")&&(clearTimeout(oe.current),Se.current=null,W(cg(Te.results||(Te.text?[{label:Te.text,pass:Te.pass}]:[]))),F("Checks"),ue(!1)),Te.kind==="ready"&&!be.check&&(clearTimeout(oe.current),Se.current=null,ue(!1))};return window.addEventListener("message",O),()=>{clearTimeout(oe.current),Se.current=null,window.removeEventListener("message",O)}},[]);function ne(O){k(X=>({...X,[C]:O})),ya(ol(d,C),O),K(""),W(null),j("Code changed. Check again to update the results.")}function we(){f.forEach(O=>ya(ol(d,O),y[O]??"")),K("All three files saved in this browser only.")}function P(){window.confirm("Restore all three starter files? Your current saved changes will be replaced.")&&(k({...m}),f.forEach(O=>ya(ol(d,O),m[O]??"")),W(null),Z(""),N("Starter files restored."),j("Run Check to evaluate the restored files."),F("Preview"),K("Starter files restored for this lesson or project."))}function ee(){const O=y[C]||"",X=document.createElement("a"),be=URL.createObjectURL(new Blob([O],{type:"text/plain;charset=utf-8"}));X.href=be,X.download=C,document.body.append(X),X.click(),X.remove(),setTimeout(()=>URL.revokeObjectURL(be),2e3)}function Q(){clearTimeout(oe.current),Se.current=null,ue(!1),Z("<p>Preview stopped.</p>"),N("Preview stopped. Check your script for an endless loop."),F("Console")}async function L(O){var X;if(!q){ue(!0),W(null),K(""),N(""),j(O?"Checking the published requirements…":"Run Check to review the published requirements."),F(O?"Checks":"Preview");try{D();const be=crypto.randomUUID();Se.current={token:be,check:O};const Te=await Hh({language:c.language,code:y[C]||"",lessonId:c.lessonFocus||l,task:{...c,webFiles:y},token:be,check:O});if(((X=Se.current)==null?void 0:X.token)!==be)return;Z(Te),clearTimeout(oe.current),oe.current=setTimeout(()=>{var Ue;((Ue=Se.current)==null?void 0:Ue.token)===be&&(Q(),j("The preview timed out. No result was recorded."))},7e3)}catch(be){clearTimeout(oe.current),Se.current=null,ue(!1),N(String((be==null?void 0:be.message)||be)),j("Checks unavailable: "+String((be==null?void 0:be.message)||be)),F("Console")}}}function D(){f.forEach(O=>ya(ol(d,O),y[O]||""))}function z(O){if(!Fe.current)return;const X=Fe.current.getBoundingClientRect();le(Math.max(160,Math.min(X.height-120,O.clientY-X.top)))}return u.jsxs("div",{className:"code-pane web-files-pane",children:[u.jsxs("div",{className:"pane-header",children:[u.jsxs("strong",{children:[u.jsx(Xd,{size:16})," Project files"]}),u.jsxs("span",{className:"web-file-badge",children:["HTML + CSS + ",c.language==="jsx"?"React":"JavaScript"]})]}),u.jsx("div",{className:"web-file-tabs",role:"tablist","aria-label":"Source files",children:f.map(O=>u.jsx("button",{type:"button",role:"tab","aria-selected":O===C,className:O===C?"active":"",onClick:()=>w(O),children:O},O))}),u.jsxs("div",{className:"code-workspace",ref:Fe,style:{"--editor-height":J+"px"},children:[u.jsx(Wh,{value:y[C]??"",language:mg(C),onChange:ne},C),u.jsx(Cc,{axis:"rows",onDrag:z}),u.jsx(dg,{text:S,checksText:M,checkRows:U,points:null,language:"html",previewEnabled:!0,previewDoc:$,previewRef:Ce,activeTab:A,onTabChange:F})]}),u.jsxs("div",{className:"editor-controls",children:[u.jsxs("div",{children:[u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>L(!1),children:"Run"}),u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:()=>L(!0),children:"Check"}),u.jsx("button",{type:"button",className:"btn",disabled:q,onClick:P,children:"Reset"}),q&&u.jsx("button",{type:"button",className:"btn",onClick:Q,children:"Stop"})]}),u.jsxs("div",{children:[u.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:ee,children:[u.jsx(mv,{size:15})," Download file"]}),u.jsxs("button",{type:"button",className:"btn",disabled:q,onClick:we,children:[u.jsx(Ud,{size:15})," Save"]}),u.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submissions and grading are not connected",children:[u.jsx(Ch,{size:15})," Submit (not enabled)"]})]})]}),u.jsx("div",{className:"editor-note",role:"status",children:B||"Edit one file at a time. The HTML link to styles.css and script tag for script.js (or App.jsx) connect the files. Drafts save locally; practice checks award no points."})]})}function T0({lessonId:l,onAnswerChecked:c}){const d=Nh[l],[f,m]=fe.useState(null),[y,k]=fe.useState(!1);function C(){k(!0),c==null||c({selected:f,correct:f===d.correct})}function w(){m(null),k(!1),c==null||c(null)}return u.jsxs("section",{className:"tsi-practice","aria-label":"Math question",children:[u.jsxs("div",{className:"tsi-practice-heading",children:[u.jsx(Mm,{size:20}),u.jsxs("div",{children:[u.jsx("h2",{children:"Try this question"}),u.jsx("p",{children:"Choose an answer, then review the explanation on the right."})]})]}),u.jsxs("div",{className:"tsi-question-card",children:[u.jsx("div",{className:"eyebrow",children:"Question"}),u.jsx("h3",{children:d.prompt}),u.jsx("div",{className:"tsi-answers",role:"radiogroup","aria-label":"Choose the correct answer",children:d.options.map((S,N)=>u.jsxs("label",{className:`tsi-choice ${f===N?"selected":""} ${y&&N===d.correct?"correct":""}`,children:[u.jsx("input",{type:"radio",name:`tsi-${l}`,checked:f===N,disabled:y,onChange:()=>m(N)}),u.jsx("span",{className:"tsi-letter",children:String.fromCharCode(65+N)}),u.jsx("span",{children:S})]},S))}),y&&u.jsx("p",{className:"tsi-answer-status",role:"status",children:f===d.correct?"Correct! Read why on the right.":"Not quite. Review the explanation on the right."}),u.jsxs("div",{className:"tsi-buttons",children:[u.jsx("button",{className:"btn primary",disabled:f===null||y,onClick:C,children:"Check answer"}),u.jsxs("button",{className:"btn",onClick:w,children:[u.jsx(Zd,{size:15})," Try again"]})]})]})]})}function N0(l){const c=String(l||""),d=c.indexOf("## Learn"),f=c.indexOf("## Practice"),m=c.indexOf("## Reflect");if(d<0||f<d)return{learn:"",reflect:"",questions:[]};const y=c.slice(d,f).trim(),k=c.slice(f,m>f?m:void 0),C=m>f?c.slice(m).trim():"",w=[...k.matchAll(/###\s+(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n###\s+\d+\.|$)/g)].map(S=>({number:Number(S[1]),prompt:S[2].trim(),options:[...S[3].matchAll(/-\s+\*\*([A-D])\.\*\*\s+([^\n]+)/g)].map(N=>({letter:N[1],text:N[2].trim()}))}));return{learn:y,reflect:C,questions:w}}function E0({task:l}){var N;const c=fe.useMemo(()=>N0(l.markdownSource),[l.markdownSource]),d=((N=l.tsiKey)==null?void 0:N.items)||[],[f,m]=fe.useState({}),[y,k]=fe.useState(!1),C=c.questions.filter(M=>{var j;return f[M.number]===((j=d.find(U=>U.question===M.number))==null?void 0:j.correct)}).length,w=c.questions.length===4&&c.questions.every(M=>M.options.length===4),S=w&&d.length===4&&Object.keys(f).length===4;return w?u.jsxs("div",{className:"tsi-strand-workspace",children:[u.jsxs("section",{className:"surface-card tsi-strand-questions","aria-label":"TSI math questions",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsx("span",{className:"eyebrow",children:"Practice"}),u.jsx("h2",{children:"Questions"}),u.jsx("p",{children:"Solve each problem, then check your answers against the explanations on the right."})]}),u.jsxs("form",{onSubmit:M=>{M.preventDefault(),S&&k(!0)},children:[c.questions.map(M=>{var U;const j=(U=d.find(W=>W.question===M.number))==null?void 0:U.correct;return u.jsxs("fieldset",{className:"tsi-strand-question",disabled:y,children:[u.jsxs("legend",{children:[u.jsx("span",{className:"tsi-strand-question-number",children:M.number})," ",M.prompt]}),u.jsx("div",{className:"tsi-strand-options",children:M.options.map(W=>u.jsxs("label",{className:["tsi-strand-option",f[M.number]===W.letter?"selected":"",y&&j===W.letter?"correct":""].filter(Boolean).join(" "),children:[u.jsx("input",{type:"radio",name:l.id+"-q"+M.number,value:W.letter,checked:f[M.number]===W.letter,onChange:()=>{m($=>({...$,[M.number]:W.letter})),k(!1)}}),u.jsx("span",{className:"tsi-strand-letter",children:W.letter}),u.jsx("span",{children:W.text})]},W.letter))}),y&&u.jsx("p",{className:"tsi-strand-question-status",role:"status",children:f[M.number]===j?"Correct":"Review question "+M.number+" on the right"})]},M.number)}),u.jsxs("div",{className:"tsi-strand-actions",children:[u.jsx("button",{type:"submit",className:"btn primary",disabled:!S||y,children:"Check answers"}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>{m({}),k(!1)},children:[u.jsx(Zd,{size:15})," Try again"]})]}),u.jsx("p",{className:"tsi-strand-progress",role:"status",children:y?C+" of 4 correct · instructional practice only":Object.keys(f).length+" of 4 answered"})]})]}),u.jsxs("section",{className:"surface-card tsi-strand-explanations","aria-label":"Math explanations",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsx("span",{className:"eyebrow",children:"Learn"}),u.jsxs("h2",{children:[u.jsx(mo,{size:20,"aria-hidden":"true"})," Worked explanations"]})]}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:cl(c.learn)}}),u.jsxs("div",{className:"tsi-strand-review","aria-live":"polite",children:[u.jsx("h3",{children:y?u.jsxs(u.Fragment,{children:[u.jsx(gc,{size:18})," Answer explanations"]}):"Review your answers"}),y?c.questions.map(M=>{const j=d.find(U=>U.question===M.number);return u.jsxs("article",{className:"tsi-strand-answer",children:[u.jsxs("h4",{children:["Question ",M.number," · ",f[M.number]===(j==null?void 0:j.correct)?"Correct":"Needs review"]}),u.jsxs("p",{children:["Your choice: ",f[M.number]," · Correct: ",j==null?void 0:j.correct]}),u.jsx("p",{children:(j==null?void 0:j.explanation)||"A worked explanation is not yet available."})]},M.number)}):u.jsxs("p",{children:["Complete all four questions and choose ",u.jsx("strong",{children:"Check answers"})," to see the explanations for each."]})]}),c.reflect&&u.jsx("div",{className:"tsi-strand-reflect markdown-preview",dangerouslySetInnerHTML:{__html:cl(c.reflect)}})]}),u.jsx("p",{className:"tsi-strand-disclaimer",children:"Draft TSI instructional practice · 30 minutes · Not an official TSIA2 assessment. Answers in this React preview are not submitted or graded."})]}):u.jsxs("section",{className:"surface-card tsi-strand-error",role:"alert",children:[u.jsx("h2",{children:"Practice questions unavailable"}),u.jsx("p",{children:"This draft lesson's multiple-choice questions could not be loaded. No sample questions were substituted."})]})}const Wd=[["quantitative","Quantitative Reasoning"],["algebraic","Algebraic Reasoning"],["geometry","Geometric and Spatial Reasoning"],["statistics","Probabilistic and Statistical Reasoning"]];function P0(l){const c=l.answer,d=Number.isInteger(c)?Math.max(1,Math.round(Math.abs(c)*.15)):Math.max(.125,Math.round(Math.abs(c)*.2*1e3)/1e3),f=[c+d,c-d,c+2*d].map(m=>Number(m.toFixed(4)));return f.splice(l.correct_index??0,0,c),f}function L0(l,c){return Object.fromEntries(Wd.map(([d])=>{const f=l.filter(y=>y.strand===d),m=f.filter(y=>c[y.id]!=="skip"&&Number(c[y.id])===y.answer).length;return[d,{correct:m,total:f.length,level:m===f.length?"Advanced":m>=Math.ceil(f.length*.6)?"Proficient":"Basic"}]}))}function A0({items:l=[],profiles:c=[]}){var Z,A,F;const[d,f]=fe.useState({}),[m,y]=fe.useState(""),[k,C]=fe.useState(""),[w,S]=Rn("designlab:tsi-math-placement",{}),[N,M]=fe.useState(null),j=fe.useMemo(()=>Wd.map(([B,K])=>({id:B,title:K,items:l.filter(q=>q.strand===B)})),[l]),U=N||((Z=w.diagnostic)==null?void 0:Z.latest)&&w.diagnostic.latest.placement;function W(B){B.preventDefault();const K=c.find(q=>q.code===m.trim().toUpperCase());if(!K){C("Enter a valid MATH01–MATH81 study code.");return}S(q=>({...q,code:K.code,levels:K.levels})),C("Study code applied in this browser. It does not enroll you in a class.")}function $(B){if(B.preventDefault(),l.some(J=>d[J.id]===void 0)){C("Answer or select Not sure for every question.");return}const K=L0(l,d),q=Object.fromEntries(Object.entries(K).map(([J,le])=>[J,le.level])),ue={at:new Date().toISOString(),placement:K,levels:q,answers:d};S(J=>{var le;return{...J,levels:q,diagnostic:{first:((le=J.diagnostic)==null?void 0:le.first)||ue,latest:ue}}}),M(K),C("Your recommended starting levels are ready. Results are stored in this browser only.")}return u.jsxs("div",{className:"published-reading surface-card tsi-diagnostic",children:[u.jsx("h2",{children:"Find your starting point"}),u.jsx("p",{children:"This is the existing 24-question, four-strand practice diagnostic. It suggests what to study; it does not predict an official TSIA2 score or assign an enrolled class."}),u.jsxs("form",{onSubmit:W,className:"tsi-code-entry",children:[u.jsx("label",{htmlFor:"math-locator-code",children:"Pearson study code (MATH01–MATH81)"}),u.jsx("input",{id:"math-locator-code",type:"text",placeholder:"MATH01",maxLength:6,value:m,onChange:B=>y(B.target.value)}),u.jsx("button",{className:"btn",type:"submit",children:"Apply code"})]}),!!w.code&&u.jsxs("p",{role:"status",children:["Current code: ",u.jsx("strong",{children:w.code}),"."," ","Recommended levels: ",Wd.map(([B,K])=>{var q;return K+": "+((q=w.levels)==null?void 0:q[B])}).join(" · ")]}),u.jsxs("form",{onSubmit:$,children:[u.jsx("h3",{children:"Take the diagnostic"}),u.jsxs("p",{children:["Choose one answer or Not sure for all ",l.length," questions. This open practice records your first and latest attempts in this browser, not the live gradebook."]}),j.map((B,K)=>u.jsxs("section",{className:"tsi-diagnostic-strand surface-card",children:[u.jsxs("div",{className:"tsi-strand-panel-heading",children:[u.jsxs("span",{className:"eyebrow",children:["Strand ",K+1," of ",j.length]}),u.jsx("h3",{children:B.title}),u.jsxs("p",{children:[B.items.length," questions · Choose an answer or Not sure for each question."]})]}),B.items.map((q,ue)=>u.jsxs("fieldset",{className:"tsi-strand-question",children:[u.jsxs("legend",{children:[u.jsx("span",{className:"tsi-strand-question-number",children:ue+1})," ",q.prompt]}),u.jsxs("div",{className:"tsi-strand-options",children:[P0(q).map((J,le)=>u.jsxs("label",{className:"tsi-strand-option "+(d[q.id]===String(J)?"selected":""),children:[u.jsx("input",{type:"radio",name:q.id,value:J,checked:d[q.id]===String(J),onChange:()=>f(Ce=>({...Ce,[q.id]:String(J)}))}),u.jsx("span",{className:"tsi-strand-letter",children:String.fromCharCode(65+le)}),u.jsx("span",{children:J})]},le)),u.jsxs("label",{className:"tsi-strand-option tsi-diagnostic-unsure "+(d[q.id]==="skip"?"selected":""),children:[u.jsx("input",{type:"radio",name:q.id,value:"skip",checked:d[q.id]==="skip",onChange:()=>f(J=>({...J,[q.id]:"skip"}))}),u.jsx("span",{className:"tsi-strand-letter",children:"?"}),u.jsx("span",{children:"Not sure"})]})]})]},q.id))]},B.id)),u.jsx("button",{type:"submit",className:"btn primary",children:"Get my recommended levels"})]}),!!k&&u.jsx("p",{role:"status",children:k}),U&&u.jsxs("section",{className:"tsi-diagnostic-results","aria-label":"Diagnostic results",children:[u.jsx("h3",{children:"Recommended starting levels"}),Wd.map(([B,K])=>u.jsxs("p",{children:[u.jsxs("strong",{children:[K,": ",U[B].level]})," (",U[B].correct," of ",U[B].total," correct)"]},B)),u.jsx("p",{children:"This diagnostic is instructional, not a verified measure of college readiness. All published lessons remain available regardless of recommendation."}),!!((A=w.diagnostic)!=null&&A.first)&&!!((F=w.diagnostic)!=null&&F.latest)&&u.jsxs("p",{children:["First attempt: ",new Date(w.diagnostic.first.at).toLocaleDateString()," · Latest: ",new Date(w.diagnostic.latest.at).toLocaleDateString()]})]})]})}function R0({lessonId:l,course:c,unit:d,unitNumber:f,isCompleted:m=!1,assignment:y=null,grade:k=null,onToggleCompleted:C,readOnlyMode:w=!1}){var A;const S=ho(c,l),N=fe.useRef(null),[M,j]=fe.useState(null),[U,W]=Rn("designlab:left-width",420);function $(F){if(!N.current)return;const B=N.current.getBoundingClientRect();W(Math.max(260,Math.min(B.width-340,F.clientX-B.left)))}const Z=c.id==="tsi-math";return Z&&l==="tsi-20d-d01"&&((A=c.diagnosticItems)!=null&&A.length)?u.jsxs("div",{className:"lesson-screen",children:[u.jsxs("header",{className:"lesson-header",children:[u.jsx("div",{className:"eyebrow",children:"Day 1 · TSI Math Advisory"}),u.jsx("h1",{children:S.title}),u.jsx("p",{children:"Diagnostic placement · 30-minute advisory plan"})]}),u.jsx(A0,{items:c.diagnosticItems,profiles:c.locatorProfiles})]}):S!=null&&S.ready?Z&&S.tsiStrandDraft?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(ec,{task:S,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsx(E0,{task:S})]}):S.language==="text"&&!Z?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(ec,{task:S,unit:d,unitNumber:f,isTsi:!1,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"surface-card published-reading",children:[u.jsx("p",{className:"muted",children:"Published written-practice material. Answer checking and verified scores remain on the current Playground."}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:cl(S.markdownSource)}})]})]}):Z&&!Nh[l]?u.jsxs("div",{className:"lesson-screen",children:[u.jsx(ec,{task:S,unit:d,unitNumber:f,isTsi:!0,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"surface-card published-reading",children:[u.jsx("p",{className:"muted",children:"Published draft lesson · practice shown for learning, not an official TSIA2 score predictor."}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:cl(S.markdownSource)}})]})]}):u.jsxs("div",{className:"lesson-screen",children:[u.jsx(ec,{task:S,unit:d,unitNumber:f,isTsi:Z,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("div",{className:`workspace-grid ${Z?"tsi-workspace":""}`,ref:N,style:{"--left-pane":`${U}px`},children:[Z?u.jsx(T0,{lessonId:l,onAnswerChecked:j}):u.jsx($f,{lessonId:l,task:S}),u.jsx(Cc,{axis:"columns",onDrag:$}),Z?u.jsx($f,{lessonId:l,task:S,isTsi:!0,tsiAnswer:M}):c.id==="mobile-app-dev"&&["html","css","javascript","jsx"].includes(S.language)?u.jsx(xg,{lessonId:l,task:{...S,lessonFocus:l}},l):u.jsx(hg,{lessonId:l,task:S})]})]}):u.jsxs("div",{className:"lesson-screen",children:[u.jsx(ec,{task:S,unit:d,unitNumber:f,isTsi:Z,isCompleted:m,assignment:y,grade:k,onToggleCompleted:C,readOnlyMode:w}),u.jsxs("section",{className:"lesson-content-pending surface-card",children:[u.jsx("h2",{children:"Lesson coming soon"}),u.jsx("p",{children:"This scheduled lesson has not been authored yet. No practice or scores are available."})]})]})}function I0({course:l,project:c,stepId:d,openProject:f}){const m=c.steps||[],y=Math.max(0,m.findIndex(U=>U.id===d)),k=m[y],C=fe.useRef(null),[w,S]=Rn("designlab:project-left-width",430),N="project:"+l.id+":"+c.id,M={id:N,title:c.title,language:c.language||"html",starter:c.starter||"",starterFiles:c.starterFiles||null,challenge:c.summary||"",console:"Run to see your actual page. Check tests the published step requirements in a sandboxed browser preview.",projectDraft:!0,isPublished:!1,projectId:c.id,stepId:k.id,focus:k.focus};function j(U){if(!C.current)return;const W=C.current.getBoundingClientRect();S(Math.max(260,Math.min(W.width-340,U.clientX-W.left)))}return u.jsxs("div",{className:"lesson-screen project-workspace",children:[u.jsxs("header",{className:"lesson-header",children:[u.jsxs("div",{className:"eyebrow",children:["Published guided project · ",m.length," steps"]}),u.jsx("h1",{children:c.title}),u.jsx("p",{children:c.summary}),u.jsx("p",{className:"muted",children:"Run renders your actual project and Check tests the current step. Drafts save in this browser; Submit and verified grading remain disabled."})]}),u.jsx("nav",{className:"project-step-list","aria-label":"Project steps",children:m.map((U,W)=>u.jsxs("button",{type:"button","aria-current":W===y?"step":void 0,className:W===y?"btn primary":"btn",onClick:()=>f(l.id,c.id,U.id),children:[W+1,". ",U.title]},U.id))}),u.jsxs("div",{className:"workspace-grid",ref:C,style:{"--left-pane":w+"px"},children:[u.jsxs("section",{className:"instructions-pane project-reading",children:[u.jsx("div",{className:"pane-header",children:u.jsxs("strong",{children:["Step ",y+1,": ",k.title]})}),u.jsxs("p",{className:"web-files-reading-note",children:["This published walkthrough was originally written for one HTML file. When it says to add a <style> or <script> block, put that code in",u.jsx("code",{children:"styles.css"})," or ",u.jsx("code",{children:"script.js"})," instead. Keep the file links in",u.jsx("code",{children:"index.html"}),"; Run connects them automatically."]}),u.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:cl(k.markdownSource)}})]}),u.jsx(Cc,{axis:"columns",onDrag:j}),u.jsx(xg,{lessonId:N,task:M})]}),u.jsxs("nav",{className:"lesson-next-bar","aria-label":"Project step navigation",children:[y>0&&u.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>f(l.id,c.id,m[y-1].id),children:[u.jsx(_c,{size:16})," ",u.jsxs("span",{children:["Prev: ",m[y-1].title]})]}),y<m.length-1&&u.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>f(l.id,c.id,m[y+1].id),children:[u.jsxs("span",{children:["Next: ",m[y+1].title]})," ",u.jsx($r,{size:16})]})]})]})}function O0({courseId:l,lessonId:c,projectId:d,projectStepId:f,availableCourses:m=as,openCourse:y,openProject:k,openChallenges:C,completedLessons:w=[],assignments:S=[],grades:N=[],onToggleLessonComplete:M,courseColors:j={},onSetCourseColor:U,onResetCourseColor:W,readOnlyMode:$=!1}){const Z=m.find(ue=>ue.id===l)||m[0];if(Z.id==="test-prep")return u.jsx(Gv,{lessonId:c,openCourse:y,completedLessons:w,onToggleLessonComplete:M});const A=(Z.projects||[]).find(ue=>ue.id===d),F=hc(Z),B=Z.units.findIndex(ue=>os(ue).includes(c)),K=Z.units[B],q=F.indexOf(c);return u.jsx("div",{className:"course-layout integrated-course","data-course":Z.id,children:u.jsxs("div",{className:"course-main",children:[u.jsxs("div",{className:"course-breadcrumb",children:[u.jsx("button",{onClick:()=>y(null),children:"All playgrounds"}),u.jsx($r,{size:14}),c||A?u.jsxs(u.Fragment,{children:[u.jsx("button",{onClick:()=>y(Z.id),children:Z.label}),u.jsx($r,{size:14}),u.jsx("span",{className:"breadcrumb-unit-name",title:K?zs(K):"",children:K?zs(K):(A==null?void 0:A.title)||""})]}):u.jsx("span",{children:Z.label})]}),A?u.jsx(I0,{course:Z,project:A,stepId:f,openProject:k},A.id):c?u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"lesson-mobile-navigation",children:[u.jsx("label",{htmlFor:"lesson-select",children:"Lesson"}),u.jsx("select",{id:"lesson-select",value:c,onChange:ue=>y(Z.id,ue.target.value),children:Z.units.map((ue,J)=>u.jsx("optgroup",{label:`Unit ${J+1} · ${zs(ue)}`,children:os(ue).map(le=>u.jsx("option",{value:le,children:fo(Z,le)},le))},ue.id))})]}),u.jsx(R0,{lessonId:c,course:Z,unit:K,unitNumber:B+1,isCompleted:w.includes(c),assignment:S.find(ue=>ue.id==="lesson:"+c),grade:N.find(ue=>ue.id==="lesson:"+c),onToggleCompleted:()=>M==null?void 0:M(c),readOnlyMode:$},c),u.jsxs("nav",{className:"lesson-next-bar","aria-label":"Lesson sequence",children:[q>0&&u.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>y(Z.id,F[q-1]),children:[u.jsx(_c,{size:16,"aria-hidden":"true"}),u.jsxs("span",{children:["Prev: ",fo(Z,F[q-1])]})]}),q>=0&&q<F.length-1&&u.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>y(Z.id,F[q+1]),children:[u.jsxs("span",{children:["Next: ",fo(Z,F[q+1])]}),u.jsx($r,{size:16,"aria-hidden":"true"})]})]})]}):u.jsx($v,{course:Z,openCourse:y,openProject:k,openChallenges:C,completedLessons:w,assignments:S,grades:N,courseColors:j,onSetCourseColor:U,onResetCourseColor:W,readOnlyMode:$})]})})}const ll=[{id:"p1",period:"1",name:"Period 1",course:"computer-science-1"},{id:"p3",period:"3",name:"Period 3",course:"computer-science-1"},{id:"p5",period:"5",name:"Period 5",course:"mobile-app-dev"},{id:"p6",period:"6",name:"Period 6",course:"game-programming"},{id:"p7",period:"7",name:"Period 7",course:"mobile-app-dev"},{id:"p8",period:"8",name:"Period 8",course:"computer-science-1"}],D0=l=>ll.find(c=>c.id===l),bg=l=>{var c;return(c=D0(l))==null?void 0:c.period},M0=[...new Set(ll.map(l=>l.period))].sort((l,c)=>Number(l)-Number(c)),z0=[{key:"2026-11-02",label:"Nov 2 – Nov 8, 2026"},{key:"2026-10-26",label:"Oct 26 – Nov 1, 2026"}],dl=l=>{var c,d,f;return((c=l.teacherName)==null?void 0:c.trim())||((d=l.sheetName)==null?void 0:d.trim())||((f=l.studentName)==null?void 0:f.trim())||l.github},bm=l=>(l.teacherName||l.sheetName||l.studentName||"").trim().split(/\s+/),wg=(l,c,d)=>{const f=m=>d==="github"?m.github.toLowerCase():d==="first"?(bm(m)[0]||m.github).toLowerCase():(bm(m).at(-1)||m.github).toLowerCase();return f(l).localeCompare(f(c),void 0,{numeric:!0})||l.github.localeCompare(c.github)},F0=[["last","Last name"],["first","First name"],["github","GitHub username"]];function W0({sectionId:l,onSectionChange:c,setupOpen:d,onToggleSetup:f,sections:m=ll,readOnlyMode:y=!1}){return u.jsxs("div",{className:"teacher-toolbar",children:[u.jsxs("label",{children:["Class section",u.jsx("select",{value:l,onChange:k=>c(k.target.value),children:m.map(k=>u.jsxs("option",{value:k.id,children:[k.name," · ",Pm(k.course)]},k.id))})]}),!y&&u.jsxs("button",{type:"button",className:"btn section-setup-toggle","aria-expanded":d,"aria-controls":"teacher-section-setup",onClick:f,children:[d?u.jsx(ep,{size:16}):u.jsx(jh,{size:16}),d?"Close section setup":"Section setup"]})]})}const H0=[["overview","Class Overview",_h],["curriculum","Curriculum",mo],["journals","Journals",Sh]];function B0({tab:l,onChange:c}){return u.jsx("div",{className:"tabs teacher-tabs",role:"tablist","aria-label":"Teacher dashboard tabs",children:H0.map(([d,f,m])=>u.jsxs("button",{type:"button",role:"tab","aria-selected":l===d,className:l===d?"active":"",onClick:()=>c(d),children:[u.jsx(m,{size:16}),f]},d))})}function wm({section:l}){const c=(l==null?void 0:l.join_code)||(l==null?void 0:l.joinCode);return u.jsxs("div",{className:"section-banner",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Selected section"}),u.jsxs("h2",{children:[l.name," ",u.jsxs("span",{className:"muted",children:["· ",Pm(l.course)]})]})]}),c?u.jsxs(xi,{children:["Join code: ",c]}):u.jsx(xi,{children:"Join code unavailable"})]})}function U0({students:l,week:c,setWeek:d,availableWeeks:f=z0,readOnlyMode:m=!1}){const y=fe.useMemo(()=>[...l].sort((k,C)=>(C.weekly[c]||0)-(k.weekly[c]||0)),[l,c]);return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Weekly points"}),u.jsx("p",{children:m?"Server-verified score improvements · Monday–Sunday in Central Time":"Mock verified points · Monday–Sunday in Central Time"})]}),u.jsxs("label",{children:["Week",u.jsx("select",{value:c,onChange:k=>d(k.target.value),children:f.map(k=>u.jsx("option",{value:k.key,children:k.label},k.key))})]})]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Student"}),u.jsx("th",{children:"Weekly points"}),u.jsx("th",{children:m?"Improved assignments":"Sample assignments"})]})}),u.jsx("tbody",{children:y.map(k=>{var C;return u.jsxs("tr",{children:[u.jsxs("th",{children:[dl(k),u.jsxs("small",{children:["@",k.github]})]}),u.jsx("td",{children:u.jsx("strong",{children:k.weekly[c]||0})}),u.jsx("td",{children:m?((C=k.weeklyAssignments)==null?void 0:C[c])||0:k.assignments.filter(w=>w.score!==null).length})]},k.id)})})]})})]})}function kg({label:l,value:c,onChange:d}){return u.jsxs("label",{children:[l,u.jsx("select",{value:c,onChange:f=>d(f.target.value),children:F0.map(([f,m])=>u.jsx("option",{value:f,children:m},f))})]})}function q0(l={}){const c=String(l.type||l.activity_kind||"").trim().toLowerCase(),d=String(l.id||l.activity_id||"").trim().toLowerCase();return c.includes("challenge")||d.startsWith("challenge:")?"challenge":c.includes("lesson")||d.startsWith("lesson:")?"lesson":"other"}function km(l=[]){const c=()=>({completed:0,graded:0,tracked:0,earned:0,possible:0}),d={lessons:c(),challenges:c(),other:c()};for(const f of l||[]){const m=q0(f),y=m==="lesson"?d.lessons:m==="challenge"?d.challenges:d.other;if(y.tracked++,(f.status==="Completed"||f.status==="Practice completed")&&y.completed++,f.score!==null&&f.score!==void 0){y.graded++;const k=Number(f.score),C=Number(f.possible);Number.isFinite(k)&&(y.earned+=k),Number.isFinite(C)&&(y.possible+=C)}}return d}const $0=l=>l.includes("Completed")?"success":l==="Needs revision"?"warning":"";function K0({student:l,week:c,readOnlyMode:d=!1}){const[f,m]=fe.useState(null),y=l.assignments,k=km(y),C=y.reduce((M,j)=>{const U=j.week||"undated";return(M[U]||(M[U]=[])).push(j),M},{}),w=Object.keys(C).sort((M,j)=>j.localeCompare(M)),S=M=>{var j;return Number((j=l.weekly)==null?void 0:j[M])||0},N=M=>{if(M==="undated")return"Earlier / undated activity";const j=new Date(M+"T12:00:00Z"),U=new Date(j);U.setUTCDate(U.getUTCDate()+6);const W=$=>$.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return W(j)+" – "+W(U)+", "+U.getUTCFullYear()};return u.jsxs("div",{className:"expanded-student",children:[u.jsxs("div",{className:"expanded-header",children:[u.jsxs("div",{children:[u.jsx("h3",{children:"Assignment history"}),u.jsx("p",{className:"muted",children:d?`Verified submission history for ${dl(l)}. Practice checks are not grades.`:`Sample records for ${dl(l)}. No student data is loaded.`})]}),u.jsx(xi,{tone:"success",children:d?Object.values(l.weekly||{}).reduce((M,j)=>M+(Number(j)||0),0)+" total verified pts":(l.weekly[c]||0)+" verified pts this week"})]}),u.jsxs("div",{className:"assignment-kind-summary","aria-label":"Lesson and challenge history totals",children:[u.jsxs("div",{className:"assignment-kind-row",children:[u.jsx("small",{className:"assignment-kind-label",children:"Lessons"}),u.jsxs("div",{className:"mini-stats",children:[u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.completed})," completed"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.graded})," graded"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.lessons.tracked})," tracked"]})]})]}),u.jsxs("div",{className:"assignment-kind-row",children:[u.jsx("small",{className:"assignment-kind-label",children:"Challenges"}),u.jsxs("div",{className:"mini-stats",children:[u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.completed})," completed"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.graded})," graded"]}),u.jsxs("span",{children:[u.jsx("strong",{children:k.challenges.tracked})," tracked"]})]})]})]}),(d?w:["all"]).map(M=>u.jsxs("details",{open:d?void 0:!0,className:d?"panel":"assignment-history-all",style:d?{marginTop:12,padding:12}:{},children:[u.jsxs("summary",{style:d?{cursor:"pointer",fontWeight:600}:{display:"none"},children:[N(M)," · ",(()=>{const j=km(C[M]||[]);return j.lessons.completed+" lessons · "+j.challenges.completed+" challenges"})()," · ",M==="undated"?"No weekly points":S(M)+" verified pts"]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table assignment-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Assignment"}),u.jsx("th",{children:"Status"}),u.jsx("th",{children:"Score"}),u.jsx("th",{children:"Updated"}),u.jsx("th",{children:"Action"})]})}),u.jsx("tbody",{children:(d?C[M]:y).map(j=>{const U=f===j.id;return u.jsxs(fe.Fragment,{children:[u.jsxs("tr",{children:[u.jsxs("th",{children:[j.name,u.jsx("small",{children:j.type})]}),u.jsx("td",{children:u.jsx(xi,{tone:$0(j.status),children:j.status})}),u.jsx("td",{children:j.score===null?"—":`${j.score} / ${j.possible}`}),u.jsx("td",{children:j.submitted}),u.jsx("td",{children:u.jsx("button",{className:"small-link",onClick:()=>m(U?null:j.id),children:U?"Hide details":"View details"})})]}),U&&u.jsx("tr",{className:"receipt-preview",children:u.jsxs("td",{colSpan:"5",children:[u.jsx("strong",{children:d?"Submission details":"Sample assignment detail"}),u.jsx("p",{children:d?"Submitted code and protected receipts are not loaded in this read-only integration.":"This is a mock submitted-copy preview for layout testing, not the student's actual code."})]})})]},j.id)})})]})})]},M))]})}function G0({students:l,week:c,sort:d,setSort:f,expanded:m,setExpanded:y,readOnlyMode:k=!1,historyLoading:C=!1,onExpand:w}){return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Section roster & activity"}),u.jsx("p",{children:"Click a student's name to expand their assignments directly inside the roster."})]}),u.jsx(kg,{label:"Sort students by",value:d,onChange:f})]}),u.jsx("div",{className:"overflow",children:u.jsxs("table",{className:"data-table roster-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"Student"}),u.jsx("th",{children:"Activity signal"}),u.jsx("th",{children:"Current activity"}),u.jsx("th",{children:"Practice"}),u.jsx("th",{children:"Hand-ins"})]})}),u.jsx("tbody",{children:l.map(S=>{const N=m===S.id;return u.jsxs(fe.Fragment,{children:[u.jsxs("tr",{className:N?"selected-row":"",children:[u.jsxs("th",{children:[u.jsxs("button",{className:"student-name-button","aria-expanded":N,onClick:()=>{y(N?null:S.id),N||w==null||w(S.id)},children:[N?u.jsx(zm,{size:16}):u.jsx($r,{size:16})," ",dl(S)]}),u.jsxs("small",{children:["@",S.github,!k&&S.sections.length>1?" · Sheet periods 1, 3":""]})]}),u.jsx("td",{children:u.jsx(xi,{tone:S.status==="Active now"?"success":"",children:S.status})}),u.jsx("td",{children:S.current}),u.jsx("td",{children:k?S.practiceCount+" checks":S.assignments.filter(M=>M.status.includes("Completed")).length+" complete"}),u.jsx("td",{children:k?S.handinCount===null?"Expand to view":S.handinCount:S.assignments.filter(M=>M.score!==null).length})]}),N&&u.jsx("tr",{className:"expansion-row",children:u.jsx("td",{colSpan:"5",children:C?u.jsx("p",{role:"status",children:"Loading assignment history…"}):u.jsx(K0,{student:S,week:c,readOnlyMode:k})})})]},S.id)})})]})})]})}function Sg(l,c){return l+"::"+c}function Y0(l,c=[]){if(!(l!=null&&l.sectionId)||!l.lessonId)return"Choose a section and lesson.";if(l.sectionCourseId&&l.sectionCourseId!=="computer-science-1")return"This section uses a different course. Only Computer Science I is connected.";if(!/^\d{4}-\d{2}-\d{2}$/.test(l.dueDate||""))return"Choose a valid due date.";const[d,f,m]=l.dueDate.split("-").map(Number);if(new Date(Date.UTC(d,f-1,m)).toISOString().slice(0,10)!==l.dueDate)return"Choose a valid due date.";const k=Number(l.points);if(!Number.isFinite(k)||!Number.isInteger(k)||k<0||k>1e3)return"Points must be a whole number between 0 and 1,000.";if(l.scope!=="section"&&l.scope!=="selected")return"Choose who receives the assignment.";if(l.scope==="selected"){const C=new Set(c.map(S=>S.id)),w=[...new Set(l.studentIds||[])];if(!w.length||w.some(S=>!C.has(S)))return"Select at least one student from this section."}return null}function V0(l,c=[]){const d=Y0(l,c);if(d)throw new Error(d);return{id:Sg(l.sectionId,l.lessonId),sectionId:l.sectionId,courseId:"computer-science-1",lessonId:l.lessonId,scope:l.scope,studentIds:l.scope==="selected"?[...new Set(l.studentIds)].sort():[],dueDate:l.dueDate,points:Number(l.points)}}function J0(l,c){return[...(Array.isArray(l)?l:[]).filter(d=>d.id!==c.id),c]}function eh(l,c,d){return(l||[]).find(f=>f.id===Sg(c,d))||null}const oc=Cr("computer-science-1");function X0({section:l,students:c=[],assignments:d=[],setAssignments:f,readOnlyMode:m=!1}){const y=m?"/playground/integration/data/computer-science-1/course.json":"/playground/data/computer-science-1/course.json",[k,C]=fe.useState(null),[w,S]=fe.useState("loading"),[N,M]=fe.useState(oc.lessons[0]),[j,U]=fe.useState("section"),[W,$]=fe.useState([]),[Z,A]=fe.useState(""),[F,B]=fe.useState(""),[K,q]=fe.useState("starter"),[ue,J]=fe.useState("");fe.useEffect(()=>{const D=new AbortController;return fetch(y,{signal:D.signal,cache:"no-store"}).then(z=>{if(!z.ok)throw new Error("Curriculum unavailable");return z.json()}).then(z=>{if(!Array.isArray(z.lessons)||!z.lessons.length)throw new Error("Unexpected curriculum response");C(pl(z)),S("live")}).catch(z=>{z.name!=="AbortError"&&S("snapshot")}),()=>D.abort()},[]);const le=fe.useMemo(()=>k?{...oc,...k}:oc,[k]),Ce=le.lessons,Se=Ce.includes(N)?N:Ce[0],oe=ho(le,Se),Fe=Ce.reduce((D,z)=>{var O;return D+(Number((O=ho(le,z))==null?void 0:O.points)||0)},0),ne=oc.lessons.includes(Se),we=(l==null?void 0:l.course)==="computer-science-1",P=eh(d,l==null?void 0:l.id,Se),ee=c.filter(D=>D.sections.includes(l==null?void 0:l.id));fe.useEffect(()=>{var z;const D=eh(d,l==null?void 0:l.id,Se);U((D==null?void 0:D.scope)||"section"),$((D==null?void 0:D.studentIds)||[]),A((D==null?void 0:D.dueDate)||""),B(String((D==null?void 0:D.points)??((z=ho(le,Se))==null?void 0:z.points)??0)),J(""),q("starter")},[Se,l==null?void 0:l.id]);function Q(D){D.preventDefault();try{const z=V0({sectionId:l==null?void 0:l.id,sectionCourseId:l==null?void 0:l.course,lessonId:Se,scope:j,studentIds:W,dueDate:Z,points:F},ee);if(m)throw Error("Assignment changes are disabled in this integration test.");f==null||f(O=>J0(O,z)),J("Preview assignment saved in this browser. No students were notified.")}catch(z){J(z.message)}}function L(){if(m){J("Assignment changes are disabled in this integration test.");return}f==null||f(D=>(D||[]).filter(z=>z.id!==(P==null?void 0:P.id))),J("Preview assignment cleared. Live student records were not changed.")}return u.jsxs("section",{className:"panel curriculum-panel","aria-label":"Published curriculum",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsxs("h2",{children:[u.jsx(mo,{size:18})," Computer Science I curriculum"]}),u.jsxs("p",{children:[le.units.length," original units · ",Ce.length," lessons · ",Fe," available lesson points"]})]}),u.jsx("span",{className:"curriculum-source",role:"status",children:w==="live"?"Published course • current":w==="loading"?"Checking published course…":"Bundled preview snapshot"})]}),u.jsx("p",{className:"curriculum-explanation",children:"Lesson titles, published points, starter code, and unit order come from the real CS1 catalog. Assignment controls below are a browser-only preview and do not affect live students."}),u.jsxs("div",{className:"curriculum-grid",children:[u.jsx("div",{className:"curriculum-units","aria-label":"Unit and lesson list",children:le.units.map((D,z)=>u.jsxs("details",{open:os(D).includes(Se)||z===0,children:[u.jsxs("summary",{children:["Unit ",kc(D,z+1)," · ",zs(D)]}),u.jsx("div",{children:os(D).map(O=>u.jsxs("button",{type:"button",className:O===Se?"curriculum-lesson selected":"curriculum-lesson","aria-current":O===Se?"true":void 0,onClick:()=>M(O),children:[fo(le,O),eh(d,l==null?void 0:l.id,O)&&u.jsx("small",{children:" · Assigned in preview"})]},O))})]},D.id))}),u.jsxs("article",{className:"curriculum-lesson-preview",children:[u.jsx("div",{className:"eyebrow",children:"Published lesson"}),u.jsx("h3",{children:oe.title}),u.jsx("p",{children:oe.summary||oe.challenge||"Practice the skills from this unit."}),u.jsxs("div",{className:"curriculum-meta",children:[u.jsxs("span",{children:[oe.points??0," published points"]}),u.jsxs("span",{children:[oe.mode==="function"?"Function":"Script"," · Python"]})]}),u.jsxs("div",{className:"curriculum-code-tabs",role:"tablist","aria-label":"Lesson code",children:[u.jsx("button",{type:"button",role:"tab","aria-selected":K==="starter",className:K==="starter"?"active":"",onClick:()=>q("starter"),children:"Starter code"}),u.jsxs("button",{type:"button",role:"tab","aria-selected":K==="solution",className:K==="solution"?"active":"",onClick:()=>q("solution"),children:[u.jsx(wf,{size:14})," Solution"]})]}),K==="starter"?u.jsx("pre",{className:"curriculum-code",children:u.jsx("code",{children:oe.starter||"# No starter code provided"})}):u.jsxs("div",{className:"curriculum-solution-locked",role:"status",children:[u.jsx(wf,{size:20}),u.jsxs("div",{children:[u.jsx("strong",{children:"Teacher-only solutions"}),u.jsx("p",{children:"Solutions must be loaded from protected storage after teacher sign-in and authorization. Answer keys are not included in the public React preview."})]})]}),ne?u.jsxs("a",{className:"btn",href:mc(oc,Se),children:["Open lesson in React preview ",u.jsx(Fm,{size:14})]}):u.jsx("p",{className:"muted",children:"This newer published lesson is not yet in the React snapshot."}),u.jsxs("div",{className:"curriculum-assignment-editor",children:[u.jsx("h4",{children:"Assign lesson"}),we?u.jsxs(u.Fragment,{children:[u.jsx("p",{className:"curriculum-assignment-warning",children:m?"Read-only integration: assignments cannot be saved or changed.":"Preview only. Assignments are saved in this browser, not sent to students or the live gradebook."}),u.jsx("form",{onSubmit:Q,className:"curriculum-assignment-form",children:u.jsxs("fieldset",{disabled:m,style:{border:0,padding:0,margin:0,minWidth:0},children:[u.jsxs("label",{children:["Assign to",u.jsxs("select",{value:j,onChange:D=>U(D.target.value),children:[u.jsxs("option",{value:"section",children:["Whole class · ",ee.length," students"]}),u.jsx("option",{value:"selected",children:"Selected students"})]})]}),j==="selected"&&u.jsxs("fieldset",{className:"curriculum-recipient-picker",children:[u.jsx("legend",{children:"Choose students"}),ee.length?ee.map(D=>u.jsxs("label",{children:[u.jsx("input",{type:"checkbox",checked:W.includes(D.id),onChange:z=>$(O=>z.target.checked?[...O,D.id]:O.filter(X=>X!==D.id))}),u.jsx("span",{children:dl(D)})]},D.id)):u.jsx("p",{children:"No students are enrolled in this section."})]}),u.jsxs("div",{className:"curriculum-assignment-fields",children:[u.jsxs("label",{children:["Due date",u.jsx("input",{type:"date",required:!0,value:Z,onChange:D=>A(D.target.value)})]}),u.jsxs("label",{children:["Points",u.jsx("input",{type:"number",required:!0,min:"0",max:"1000",step:"1",value:F,onChange:D=>B(D.target.value)})]})]}),u.jsxs("div",{className:"curriculum-assignment-actions",children:[u.jsx("button",{type:"submit",className:"btn primary",children:P?"Update preview assignment":"Save preview assignment"}),P&&u.jsx("button",{type:"button",className:"btn",onClick:L,children:"Remove assignment"})]})]})}),P&&u.jsxs("p",{className:"curriculum-current-assignment",children:["Saved for ",P.scope==="section"?"whole class":P.studentIds.length+" selected students"," · ","Due ",P.dueDate," · ",P.points," points"]}),ue&&u.jsx("p",{className:"curriculum-assignment-feedback",role:"status",children:ue})]}):u.jsxs("p",{className:"curriculum-assignment-warning",children:[(l==null?void 0:l.name)||"This section"," uses a different course. Choose a Computer Science I section to assign CS1 lessons."]})]})]})]})]})}function Q0(l){const c=(l==null?void 0:l.lessonRecords)||{},d=new Map;for(const[m,y]of Object.entries(c)){const k=y.stableId||y.id||m;for(const C of[m,y.id,k,...y.legacyIds||[]].filter(Boolean)){if(d.has(C)&&d.get(C)!==m)throw Error("Ambiguous lesson alias: "+C);d.set(C,m)}}function f(m){const y=String(m||"").trim(),k=y.replace(/^(lesson|challenge|project):/,""),C=d.get(y)||d.get(k);return C?{key:C,record:c[C],stableId:c[C].stableId||C}:null}return{resolve:f,canonicalId:m=>{var y;return((y=f(m))==null?void 0:y.stableId)||m},title:m=>{var y;return((y=f(m))==null?void 0:y.record.title)||null}}}const th=()=>({teacher:new Map,sheet:new Map,directory:[],loading:!0,error:""}),_g=l=>String(l||"").trim().replace(/^@/,"").toLowerCase();function Z0(l=[],c=[],d=[]){const f=new Map((Array.isArray(l)?l:[]).filter(w=>{var S;return w.user_id&&((S=w.display_name)==null?void 0:S.trim())}).map(w=>[w.user_id,w.display_name.trim()])),m=new Map((Array.isArray(c)?c:[]).filter(w=>w.user_id).map(w=>[w.user_id,w])),y=Array.isArray(d)?d:[],k=new Map(y.filter(w=>w.user_id).map(w=>[w.user_id,w])),C=new Map(y.filter(w=>w.github_account).map(w=>[_g(w.github_account),w]));return{teacher:f,sheet:m,directory:y,byId:k,byGithub:C,loading:!1,error:""}}function Cg(l,c){var C,w,S,N;const d=c.user_id||c.id,f=((C=l.byId)==null?void 0:C.get(d))||((w=l.byGithub)==null?void 0:w.get(_g(c.github_account||c.github)))||{},m=f.user_id||d,y=c.github_account||f.github_account||c.github||"",k=(S=l.sheet)==null?void 0:S.get(m);return{teacherName:((N=l.teacher)==null?void 0:N.get(m))||"",sheetName:(k==null?void 0:k.name)||"",studentName:f.student_name||c.student_name||c.display_name||"",github:y}}function jg(l,c=0){const[d,f]=fe.useState(th);return fe.useEffect(()=>{if((l==null?void 0:l.status)!=="ready"){f(th());return}let m=!0;return Promise.all([l.rpc("playground_teacher_names"),l.rpc("playground_teacher_sheet_roster"),l.rpc("playground_teacher_directory")]).then(([y,k,C])=>{m&&f(Z0(y,k,C))}).catch(()=>{m&&f({...th(),loading:!1,error:"Names and account directory could not be loaded."})}),()=>{m=!1}},[l,c]),d}const ew="/playground/integration/teacher-bridge.js";function nh(l,c=Cr("computer-science-1")){var N;const d=String(l||"").trim(),f=d.replace(/^(lesson|challenge|project):/,""),m=Q0(c).title(f);if(m)return m;const y=(c==null?void 0:c.lessonRecords)||{},k=(c==null?void 0:c.challengeRecords)||{},C=[d,f,f.split("/").at(-1)];if(d.startsWith("challenge:")||k[f]){for(const M of C){const j=k[M];if(j!=null&&j.title)return j.title}for(const M of Object.values(k))if((M==null?void 0:M.stableId)===f||((M==null?void 0:M.legacyIds)||[]).includes(f))return M.title||f}for(const M of C){const j=y[M];if(j!=null&&j.title)return j.title}const w=f.split("/").at(-1),S=Object.entries(y).filter(([M])=>M.split("/").at(-1)===w);return S.length===1&&((N=S[0][1])!=null&&N.title)?S[0][1].title:w.replace(/^\\d+-/,"").replace(/[-_]/g," ").replace(/\b[a-z]/g,M=>M.toUpperCase())||"Untitled activity"}function tw(l){if(!l||Number.isNaN(Date.parse(l)))return null;const c=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(l)).filter(f=>f.type!=="literal").map(f=>[f.type,f.value])),d=new Date(c.year+"-"+c.month+"-"+c.day+"T12:00:00Z");return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function nw(l){const c=new Date(l+"T12:00:00Z");if(Number.isNaN(c.getTime()))return l;const d=new Date(c);d.setUTCDate(d.getUTCDate()+6);const f=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return f.format(c)+" – "+f.format(d)+", "+d.getUTCFullYear()}function rw(){const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date).filter(d=>d.type!=="literal").map(d=>[d.type,d.value])),c=new Date(l.year+"-"+l.month+"-"+l.day+"T12:00:00Z");return c.setUTCDate(c.getUTCDate()-(c.getUTCDay()+6)%7),c.toISOString().slice(0,10)}function iw(){var Q;const[l,c]=fe.useState(null),[d,f]=fe.useState("loading"),[m,y]=fe.useState(""),[k,C]=fe.useState("overview"),[w,S]=fe.useState(null),[N,M]=fe.useState(null),[j,U]=fe.useState(null),[W,$]=fe.useState(rw),[Z,A]=fe.useState("last"),[F,B]=fe.useState(null),[K,q]=fe.useState(null),[ue,J]=fe.useState("");fe.useEffect(()=>{let L=!0;return fetch("/playground/integration/data/computer-science-1/course.json",{cache:"no-store"}).then(D=>{if(!D.ok)throw Error("catalog");return D.json()}).then(D=>{L&&U(pl(D))}).catch(()=>{L&&U(null)}),()=>{L=!1}},[]),fe.useEffect(()=>{let L=!0;return import(ew).then(D=>D.teacherReadOnlyClient()).then(D=>{var z;L&&(c(D),f(D.status),D.status==="ready"&&y(((z=D.classes[0])==null?void 0:z.id)||""))}).catch(()=>{L&&f("unavailable")}),()=>{L=!1}},[]),fe.useEffect(()=>{if(!m||(l==null?void 0:l.status)!=="ready")return;let L=!0;return S(null),M(null),B(null),q(null),J(""),Promise.all([l.rpc("playground_teacher_snapshot",{p_class:m}),l.rpc("playground_teacher_weekly_points",{p_class:m})]).then(([D,z])=>{L&&(S(D),M(z))}).catch(()=>{L&&J("Could not load this section. No records were changed.")}),()=>{L=!1}},[m,l]),fe.useEffect(()=>{if(!F||!m||!l)return;let L=!0;return q(null),l.rpc("playground_teacher_student_history",{p_class:m,p_student:F}).then(D=>{L&&q(D)}).catch(()=>{L&&q({error:"Student history unavailable"})}),()=>{L=!1}},[F,m,l]);const le=jg(l),Ce=(Q=l==null?void 0:l.classes)==null?void 0:Q.find(L=>L.id===m),Se=((w==null?void 0:w.roster)||[]).filter(L=>L.status==="approved"),oe=((w==null?void 0:w.roster)||[]).filter(L=>L.status==="pending"),Fe=[...new Set([W,...((N==null?void 0:N.weeks)||[]).map(L=>L.week_start)])].sort().reverse(),ne=new Map(((N==null?void 0:N.weeks)||[]).filter(L=>L.week_start===W).map(L=>[L.user_id,L])),we=new Map(((w==null?void 0:w.checks)||[]).map(L=>[L.user_id,L])),P=Se.map(L=>{var D;return{id:L.user_id,...Cg(le,L),sections:[m],status:"Not connected",current:"—",weekly:Object.fromEntries(((N==null?void 0:N.weeks)||[]).filter(z=>z.user_id===L.user_id).map(z=>[z.week_start,Number(z.points)||0])),weeklyAssignments:Object.fromEntries(((N==null?void 0:N.weeks)||[]).filter(z=>z.user_id===L.user_id).map(z=>[z.week_start,Number(z.assignments)||0])),assignments:F===L.user_id&&K&&!K.error?sw(K,j):[],practiceCount:Number((D=we.get(L.user_id))==null?void 0:D.checks)||0,handinCount:F===L.user_id&&K&&!K.error?(K.submissions||[]).length:null}}).sort((L,D)=>wg(L,D,Z)),ee=Ce?{id:Ce.id,name:Ce.name,course:Ce.course_id,join_code:Ce.join_code}:null;return u.jsxs("div",{className:"main-content teacher-screen",children:[u.jsx(Th,{eyebrow:"Your classroom · Connected integration",actions:u.jsx(xi,{children:"Authorized teacher · Read only"}),children:"Teacher Dashboard"}),u.jsx("p",{className:"page-subtitle",children:"The original React dashboard layout, connected to your existing authorized class data. No student records can be changed here."}),d==="loading"?u.jsx("p",{role:"status",children:"Checking your teacher session…"}):d==="signed-out"?u.jsxs("p",{children:["Sign in through the ",u.jsx("a",{href:"/playground/",children:"current Playground"}),", then return here."]}):d==="forbidden"?u.jsx("p",{role:"alert",children:"This account does not have teacher access."}):d!=="ready"?u.jsx("p",{role:"alert",children:"Teacher data is unavailable."}):u.jsxs(u.Fragment,{children:[u.jsx(W0,{sectionId:m,sections:l.classes.map(L=>({id:L.id,name:L.name,course:L.course_id,join_code:L.join_code})),onSectionChange:L=>{y(L),B(null)},readOnlyMode:!0}),u.jsx(B0,{tab:k,onChange:L=>{C(L),B(null)}}),ue||le.error?u.jsx("p",{role:"alert",children:ue||le.error}):!w||!N||le.loading?u.jsx("p",{role:"status",children:"Loading section information and verified names…"}):u.jsxs(u.Fragment,{children:[k==="overview"&&u.jsxs(u.Fragment,{children:[u.jsx(wm,{section:ee}),u.jsxs("div",{className:"stat-grid",children:[u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:Se.length}),u.jsx("span",{children:"Enrolled students"})]}),u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:oe.length}),u.jsx("span",{children:"Pending enrollment requests"})]}),u.jsxs("div",{className:"stat-card",children:[u.jsx("strong",{children:Se.reduce((L,D)=>{var z;return L+(Number((z=ne.get(D.user_id))==null?void 0:z.points)||0)},0)}),u.jsx("span",{children:"Verified weekly points"})]})]}),u.jsx(U0,{students:P,week:W,setWeek:$,readOnlyMode:!0,availableWeeks:Fe.map(L=>({key:L,label:nw(L)}))}),u.jsx(G0,{students:P,week:W,sort:Z,setSort:A,expanded:F,setExpanded:B,readOnlyMode:!0,historyLoading:!!(F&&!K)})]}),k==="curriculum"&&u.jsxs(u.Fragment,{children:[u.jsx(wm,{section:ee}),(ee==null?void 0:ee.course)==="computer-science-1"?u.jsx(X0,{section:ee,students:P,assignments:[],readOnlyMode:!0}):u.jsxs("section",{className:"panel",children:[u.jsxs("h2",{children:[u.jsx(mo,{size:18})," Curriculum"]}),u.jsx("p",{children:"Course-specific assignments will be connected after authorization and content verification."})]})]}),k==="journals"&&u.jsxs("section",{className:"panel",children:[u.jsx("div",{className:"section-heading",children:u.jsxs("h2",{children:[u.jsx(Sh,{size:18})," Weekly Journal Submissions"]})}),u.jsx("p",{children:"Journal access will be connected to authorized section records. No fictional student submissions are shown."})]})]})]})]})}function sw(l,c){const d=new Map;for(const f of l.practice||[]){const m=f.activity_id;if(!m)continue;const y=d.get(m)||{id:m,name:nh(m,c||Cr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Started",score:null,possible:null,submitted:"—"};f.status==="completed"?y.status="Practice completed":f.status==="needs_revision"&&y.status==="Started"&&(y.status="Needs revision"),y.submitted=f.updated_at||y.submitted,d.set(m,y)}for(const f of l.submissions||[]){const m=f.activity_id;if(!m)continue;const y=d.get(m)||{id:m,name:nh(m,c||Cr("computer-science-1")),type:f.activity_kind||"Lesson",status:"Submitted",score:null,possible:null,submitted:"—"};f.grade_status==="graded"&&Number.isFinite(Number(f.points))&&Number.isFinite(Number(f.possible))?((y.score===null||Number(f.points)>y.score)&&(y.score=Number(f.points),y.possible=Number(f.possible)),y.status="Completed"):y.score===null&&(y.status="Submitted"),(!y.submitted||y.submitted==="—"||Date.parse(f.submitted_at)>Date.parse(y.submitted))&&(y.submitted=f.submitted_at),d.set(m,y)}for(const f of l.checks||[]){const m=f.activity_id;m&&(d.has(m)||d.set(m,{id:m,name:nh(m,c||Cr("computer-science-1")),type:"Practice",status:"Started",score:null,possible:null,submitted:f.last_check||"—"}))}return[...d.values()].sort((f,m)=>Date.parse(m.submitted||0)-Date.parse(f.submitted||0)).map(f=>({...f,week:tw(f.submitted),submitted:f.submitted==="—"?"—":new Date(f.submitted).toLocaleDateString("en-US")}))}const Tg=l=>{const c=String(l||"").trim(),d=c.match(/^https?:\/\/(?:www\.)?github\.com\/([^/?#\s]+)\/?$/i);return(d?d[1]:c).replace(/^@/,"").trim().toLowerCase()},qh=l=>{const c=String(l??"").trim();return/^\d{1,2}$/.test(c)?String(Number(c)):null};function aw(l){const c=String(l??"").match(/\bperiod\s*#?\s*(\d{1,2})\b/i);return c?qh(c[1]):null}function Ng(l=[]){return(Array.isArray(l)?l:[]).filter(c=>c.status==="approved"||c.status==="pending")}function ow(l=[],c=[]){const d=[...(Array.isArray(l)?l:[]).map(qh),...Ng(c).map(f=>aw(f.name))];return[...new Set(d.filter(Boolean))].sort((f,m)=>Number(f)-Number(m))}function lw(l=[]){return[...new Set((l||[]).flatMap(c=>Array.isArray(c.periods)?c.periods.map(qh):[]).filter(Boolean))].sort((c,d)=>Number(c)-Number(d))}function uw(l=[]){const c=new Map,d=new Set;for(const f of Array.isArray(l)?l:[]){const m=Tg(f==null?void 0:f.github);m&&(c.has(m)?(d.add(m),c.delete(m)):d.has(m)||c.set(m,f))}return{byGithub:c,duplicates:d}}function cw({children:l}){return u.jsx("div",{className:"empty",children:l})}function dw({student:l,isEditing:c,onToggleEdit:d,onDone:f,onPatch:m,readOnlyMode:y=!1}){const k=dl(l);return u.jsxs("article",{className:"account-card",children:[u.jsxs("div",{className:"account-row",children:[u.jsx("span",{className:"avatar",children:k.slice(0,1).toUpperCase()}),u.jsxs("div",{className:"account-identity",children:[u.jsx("h3",{children:k}),u.jsxs("small",{children:["@",l.github]})]}),!y&&u.jsx("button",{className:"icon-button","aria-label":`Edit ${k}`,onClick:d,children:c?u.jsx(ep,{size:17}):u.jsx(jh,{size:17})})]}),u.jsxs("div",{className:"account-footer",children:[u.jsx(xi,{tone:l.teacherName||l.sheetName?"success":"",children:l.teacherName?"Teacher name":l.sheetName?"Sheet matched":l.studentName?"Signup name":"GitHub fallback"}),(y?l.periods||[]:l.sections.map(C=>bg(C)).filter(Boolean)).map(C=>u.jsxs(xi,{children:["Period ",C]},C)),y&&l.kind==="client"&&u.jsx(xi,{children:"Private client"})]}),c&&u.jsxs("div",{className:"account-edit",children:[u.jsxs("label",{children:["Google Sheet name",u.jsx("input",{value:l.sheetName||"",onChange:C=>m({sheetName:C.target.value||null})})]}),u.jsxs("label",{children:["Student-provided backup",u.jsx("input",{value:l.studentName||"",onChange:C=>m({studentName:C.target.value})})]}),u.jsx("button",{className:"btn",onClick:f,children:"Done"})]})]})}function pw({students:l,sort:c,setSort:d,patchStudent:f,readOnlyMode:m=!1,onRefresh:y,sheetDuplicateCount:k=0}){const[C,w]=Rn("designlab:period-filter","all"),[S,N]=Rn("designlab:account-filter","all"),[M,j]=fe.useState(""),[U,W]=fe.useState(null),$=fe.useMemo(()=>m?lw(l):M0,[l,m]),Z=fe.useMemo(()=>{const A=M.trim().toLowerCase();return l.filter(F=>{const B=F.memberships||[],K=B.length>0;return S==="enrolled"&&(F.kind!=="student"||!K)||S==="unassigned"&&(F.kind!=="student"||K)||S==="client"&&F.kind!=="client"||S==="without-sheet"&&F.sheetMatched||C!=="all"&&(m?!(F.periods||[]).includes(C):!F.sections.some(q=>bg(q)===C))?!1:A?[dl(F),F.github,F.studentName,F.sheetName,...F.periods||[],...B.map(q=>q.name),...B.map(q=>q.course_id)].some(q=>String(q||"").toLowerCase().includes(A)):!0}).sort((F,B)=>wg(F,B,c))},[l,C,S,c,M,m]);return u.jsxs("section",{className:"panel",children:[u.jsxs("div",{className:"section-heading",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"Accounts"}),u.jsx("p",{children:"Teacher name, then connected Sheet, signup name, and GitHub fallback."})]}),u.jsxs(xi,{children:[Z.length," accounts"]})]}),u.jsxs("div",{className:"filters",children:[u.jsxs("label",{children:[u.jsx(Wm,{size:16})," ",u.jsx("input",{"aria-label":"Search accounts",value:M,placeholder:"Search name or GitHub username",onChange:A=>j(A.target.value)})]}),u.jsxs("label",{children:["Show",u.jsxs("select",{value:S,onChange:A=>N(A.target.value),children:[u.jsx("option",{value:"all",children:"All accounts"}),u.jsx("option",{value:"enrolled",children:"Enrolled students"}),u.jsx("option",{value:"unassigned",children:"Unassigned students"}),u.jsx("option",{value:"client",children:"Private clients"}),u.jsx("option",{value:"without-sheet",children:"No Sheet match"})]})]}),u.jsxs("label",{children:["Class period",u.jsxs("select",{value:$.includes(C)?C:"all",onChange:A=>w(A.target.value),children:[u.jsx("option",{value:"all",children:"All periods"}),$.map(A=>u.jsx("option",{children:A},A))]})]}),u.jsx(kg,{label:"Sort",value:c,onChange:d}),m&&u.jsx("button",{type:"button",className:"btn secondary",onClick:y,children:"Refresh accounts"})]}),u.jsx("p",{className:"info-text",children:m?"Authorized account directory · read-only. Sheet names and periods can be refreshed here; account and section edits remain disabled."+(k?" "+k+" duplicate Sheet GitHub "+(k===1?"username was":"usernames were")+" skipped.":""):"Sample account edits are saved only in browser storage."}),u.jsx("div",{className:"account-grid",children:Z.map(A=>u.jsx(dw,{student:A,isEditing:U===A.id,onToggleEdit:()=>W(U===A.id?null:A.id),onDone:()=>W(null),onPatch:F=>f==null?void 0:f(A.id,F),readOnlyMode:m},A.id))}),!Z.length&&u.jsx(cw,{children:"No accounts match those filters."})]})}const hw="https://www.googleapis.com/auth/spreadsheets.readonly",rh="playground:google-sheets-client-id",lc="playground:teacher-google-sheet-url";function $h(l){let c;try{c=new URL(String(l||"").trim())}catch{throw Error("Paste a full Google Sheets link.")}if(c.protocol!=="https:"||c.hostname!=="docs.google.com")throw Error("Use a Google Sheets URL from docs.google.com.");const d=c.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);if(!d)throw Error("This URL does not contain a spreadsheet ID.");const f=new URLSearchParams(c.hash.replace(/^#/,"")),m=c.searchParams.get("gid")||f.get("gid");if(m!==null&&!/^\d+$/.test(m))throw Error("Invalid sheet tab (gid).");return{id:d[1],gid:m===null?null:Number(m)}}const Sm=l=>String(l||"").replace(/\s+/g," ").trim().toLowerCase();function Eg(l){const d=["class period","first name","last name","github username"].map(m=>l.findIndex(y=>Sm(y)===m));if(d.some(m=>m<0))throw Error("The Sheet must have Class Period, First Name, Last Name and GitHub Username headers.");const f=l.findIndex(m=>/^class period 2(?:\b|\s|\()/i.test(Sm(m)));return[...d,...f>=0?[f]:[]]}const fw=l=>String(l||"").trim().replace(/^@/,"").replace(/^https?:\/\/(?:www\.)?github\.com\//i,"").replace(/\/$/,"").toLowerCase();function mw(l,c){Eg(l);const[d,f,m,y,k]=c,C=Math.max(...c.map(S=>(S==null?void 0:S.length)||0),0),w=[];for(let S=0;S<C;S++){const N=fw(y==null?void 0:y[S]);if(!N)continue;const M=String((f==null?void 0:f[S])||"").trim(),j=String((m==null?void 0:m[S])||"").trim(),U=String((d==null?void 0:d[S])||"").trim(),W=String((k==null?void 0:k[S])||"").trim();w.push({github:N,period:U,periods:[...new Set([U,W].filter(Boolean))],firstName:M,lastName:j,name:[M,j].filter(Boolean).join(" "),row:S+2})}return w}function _m(l){let c=l+1,d="";for(;c;)c--,d=String.fromCharCode(65+c%26)+d,c=Math.floor(c/26);return d}async function ih(l,c){const d=await fetch(l,{headers:{Authorization:"Bearer "+c},cache:"no-store"});if(!d.ok)throw d.status===401?Error("Google session expired. Connect Google again."):d.status===403?Error("Google denied access. Check Sheet access and the Sheets API."):d.status===404?Error("Google could not find this spreadsheet or tab."):Error("Google Sheets request failed ("+d.status+").");return d.json()}async function gw(l,c){var $;const d=$h(l),f="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(d.id),m=await ih(f+"?fields=sheets(properties(sheetId,title))",c),y=m.sheets||[],k=d.gid===null?y[0]:y.find(Z=>Z.properties.sheetId===d.gid);if(!k)throw Error("The selected sheet tab was not found.");const C=k.properties.title,w="'"+C.replace(/'/g,"''")+"'",S=await ih(f+"/values/"+encodeURIComponent(w+"!1:1"),c),N=(($=S.values)==null?void 0:$[0])||[],M=Eg(N),j=new URLSearchParams({majorDimension:"COLUMNS"});for(const Z of M)j.append("ranges",w+"!"+_m(Z)+"2:"+_m(Z));const U=await ih(f+"/values:batchGet?"+j.toString(),c),W=(U.valueRanges||[]).map(Z=>{var A;return((A=Z.values)==null?void 0:A[0])||[]});return{rows:mw(N,W),title:C}}let uc;function yw(){var l,c;return(c=(l=globalThis.google)==null?void 0:l.accounts)!=null&&c.oauth2?Promise.resolve():uc||(uc=new Promise((d,f)=>{const m=document.createElement("script");m.src="https://accounts.google.com/gsi/client",m.async=!0,m.onload=()=>{var y,k;return(k=(y=globalThis.google)==null?void 0:y.accounts)!=null&&k.oauth2?d():f(Error("Google sign-in did not load."))},m.onerror=()=>f(Error("Google sign-in is blocked or unavailable on this network.")),document.head.append(m)}).catch(d=>{throw uc=null,d}),uc)}async function vw(l,c){if($h(l),!/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(String(c||"").trim()))throw Error("Enter a valid Google Cloud Web OAuth client ID.");return await yw(),new Promise((d,f)=>{globalThis.google.accounts.oauth2.initTokenClient({client_id:c.trim(),scope:hw,callback:async y=>{if(y.error||!y.access_token){f(Error("Google authorization was not completed."));return}try{d(await gw(l,y.access_token))}catch(k){f(k)}},error_callback:()=>f(Error("Google authorization popup was closed or blocked."))}).requestAccessToken({prompt:""})})}const Ld=l=>{try{return localStorage.getItem(l)||""}catch{return""}},Ad=(l,c)=>{try{return c?localStorage.setItem(l,c):localStorage.removeItem(l),!0}catch{return!1}};function xw({onRows:l=()=>{}}){const[c,d]=fe.useState(()=>Ld(lc)),[f,m]=fe.useState(()=>Ld(rh)),[y,k]=fe.useState(c?"Saved Sheet link restored from this browser. Reconnect Google to refresh names and periods.":""),[C,w]=fe.useState(!1);async function S(){try{$h(c)}catch(M){k(M.message);return}Ad(lc,c.trim()),Ad(rh,f.trim()),w(!0),k("Opening Google authorization…");try{const M=await vw(c,f);l(M.rows||[]),k("Sheet loaded: "+M.title+" · "+(M.rows||[]).length+" rows with GitHub usernames. Read-only integration: nothing was synchronized to the database.")}catch(M){k(M.message||"Could not load the Google Sheet.")}finally{w(!1)}}function N(){Ad(lc,""),d(""),l([]),k("Saved Sheet link cleared from this browser. Google permissions remain managed in your Google account.")}return u.jsxs("details",{className:"panel admin-sheet-panel",children:[u.jsx("summary",{children:"Google Sheet roster (optional)"}),u.jsx("p",{children:"Use the same private roster connection as the live dashboard. This integration reads names, GitHub usernames, and up to two class periods in your browser only; it does not synchronize or change account records."}),u.jsxs("label",{children:["Google Sheet link",u.jsx("input",{type:"url",value:c,onChange:M=>d(M.target.value),placeholder:"https://docs.google.com/spreadsheets/d/...",autoComplete:"off"})]}),u.jsxs("div",{className:"admin-sheet-actions",children:[u.jsx("button",{type:"button",className:"btn",disabled:C,onClick:S,children:C?"Connecting…":c===Ld(lc)&&c?"Reconnect Google & load saved sheet":"Connect Google & load sheet"}),Ld(lc)&&u.jsx("button",{type:"button",className:"btn secondary",disabled:C,onClick:N,children:"Forget saved link"})]}),u.jsxs("details",{children:[u.jsx("summary",{children:"One-time Google authorization setup"}),u.jsx("p",{children:"Use the same Google Cloud Web OAuth client configured for the live Playground. The client ID is public configuration, not a secret."}),u.jsxs("label",{children:["Google OAuth client ID",u.jsx("input",{type:"text",value:f,onChange:M=>m(M.target.value),placeholder:"12345-abc.apps.googleusercontent.com",autoComplete:"off"})]}),u.jsx("button",{type:"button",className:"btn secondary",onClick:()=>{Ad(rh,f.trim()),k("Google OAuth client ID saved on this browser.")},children:"Save browser configuration"})]}),y&&u.jsx("p",{className:"info-text",role:"status",children:y})]})}const bw="/playground/integration/teacher-bridge.js";function ww(){const[l,c]=fe.useState(null),[d,f]=fe.useState("loading"),[m,y]=fe.useState("last"),[k,C]=fe.useState([]),[w,S]=fe.useState(0);fe.useEffect(()=>{let U=!0;return import(bw).then(W=>W.teacherReadOnlyClient()).then(W=>{U&&(c(W),f(W.status))}).catch(()=>{U&&f("unavailable")}),()=>{U=!1}},[]);const N=jg(l,w),M=uw(k),j=N.directory.map(U=>{var B;const W=Ng(U.memberships||[]),$=(B=N.sheet)==null?void 0:B.get(U.user_id),A=M.byGithub.get(Tg(U.github_account))||$,F=Cg(N,U);return{id:U.user_id,...F,sheetName:(A==null?void 0:A.name)||F.sheetName||"",sections:W.map(K=>K.class_id),memberships:W,periods:ow((A==null?void 0:A.periods)||[],W),sheetMatched:!!A,kind:U.kind||"student"}});return u.jsxs("div",{className:"main-content teacher-screen admin-screen",children:[u.jsx(Th,{eyebrow:"Global management · Connected integration",actions:u.jsx(xi,{children:"Teacher/Admin · Read only"}),children:"Admin Dashboard"}),u.jsx("p",{className:"page-subtitle",children:"Connected account management for the current sole teacher/admin account. This integration remains read only; no account records can be changed here."}),d==="loading"?u.jsx("p",{role:"status",children:"Checking access…"}):d!=="ready"?u.jsx("p",{role:"alert",children:d==="signed-out"?"Sign in through the current Playground first.":"Account directory is unavailable or access was denied."}):N.loading?u.jsx("p",{role:"status",children:"Loading account directory…"}):N.error?u.jsx("p",{role:"alert",children:N.error}):u.jsxs(u.Fragment,{children:[u.jsx(xw,{onRows:C}),u.jsx(pw,{students:j,sort:m,setSort:y,readOnlyMode:!0,onRefresh:()=>S(U=>U+1),sheetDuplicateCount:M.duplicates.size})]})]})}const kw={essay:"Think about a time you solved a difficult problem. Explain what you tried first, how you changed your approach, and what you learned. Use specific evidence.","logic-puzzle":"A robot follows this pattern: 2, 6, 12, 20, 30, __. Find the next number. Explain the pattern and show why your answer fits."},Cm={response:"",type:"essay",aiUse:"",aiDetails:""};function Sw({submissions:l,setSubmissions:c}){var Se;const[d,f]=Rn("designlab:journal-section",ll[0].id),m=ll.find(oe=>oe.id===d)||ll[0],y=oh.filter(oe=>oe.sections.includes(m.id)),[k,C]=Rn("designlab:journal-student",oh[0].id),w=y.find(oe=>oe.id===k)||y[0],S=fe.useMemo(()=>uy(),[]),[N,M]=Rn("designlab:journal-week",S[0]),j=S.includes(N)?N:S[0],[U,W]=Rn("designlab:journal-drafts",{}),[$,Z]=fe.useState(""),[A,F]=fe.useState(!1),B=cy(m.id,w.id,j),K=U[B]||Cm,q=l.filter(oe=>oe.studentId===w.id&&oe.sectionId===m.id&&oe.week===j),ue=q.at(-1),J=K.response.trim()?K.response.trim().split(/\s+/).length:0;function le(oe,Fe){W(ne=>({...ne,[B]:{...ne[B]||Cm,[oe]:Fe}})),Z("Draft saved in this browser.")}function Ce(oe){oe.preventDefault();const Fe=dy(K);if(Fe){Z(Fe);return}const ne={id:`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,sectionId:m.id,studentId:w.id,studentName:`${w.first} ${w.last}`,courseId:m.course,week:j,response:K.response.trim(),type:K.type,aiUse:K.aiUse,aiDetails:K.aiDetails.trim(),submittedAt:new Date().toISOString()};c(we=>[...we,ne]),Z("Demo submission saved locally. Check the Teacher Dashboard → Journals tab to review it.")}return u.jsxs("div",{className:"main-content journal-screen",children:[u.jsx("div",{className:"eyebrow",children:"Your classes · Written work"}),u.jsxs("header",{className:"journal-heading",children:[u.jsxs("div",{children:[u.jsx("h1",{children:"Weekly Journals"}),u.jsx("p",{children:"Essay responses, reflections, and logic puzzles—all in one place."})]}),u.jsxs("span",{className:"chip",children:[u.jsx(Hm,{size:14})," Local demo only"]})]}),u.jsxs("section",{className:"journal-card journal-selection","aria-label":"Select a journal",children:[u.jsxs("label",{children:["Class section",u.jsx("select",{value:m.id,onChange:oe=>{f(oe.target.value),Z("")},children:ll.map(oe=>{var Fe;return u.jsxs("option",{value:oe.id,children:[oe.name," · ",(Fe=Cr(oe.course))==null?void 0:Fe.label]},oe.id)})})]}),u.jsxs("label",{children:["Preview as student",u.jsx("select",{value:w.id,onChange:oe=>{C(oe.target.value),Z("")},children:y.map(oe=>u.jsxs("option",{value:oe.id,children:[oe.first," ",oe.last," (sample)"]},oe.id))})]}),u.jsxs("label",{children:["Journal week",u.jsx("select",{value:j,onChange:oe=>{M(oe.target.value),Z("")},children:S.map(oe=>u.jsxs("option",{value:oe,children:["Week of ",pc(oe)]},oe))})]})]}),u.jsxs("section",{className:"journal-card journal-editor-card",children:[u.jsxs("div",{className:"journal-section-heading",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"eyebrow",children:[(Se=Cr(m.course))==null?void 0:Se.label," · ",m.name]}),u.jsxs("h2",{children:["Journal · Week of ",pc(j)]})]}),u.jsx("span",{className:`journal-status-pill ${ue?"submitted":""}`,children:ue?"Submitted":"Not submitted"})]}),u.jsx("p",{className:"journal-instructions",children:"This is a fictional prompt for design testing. In production, your teacher would publish the weekly assignment."}),u.jsxs("form",{onSubmit:Ce,children:[u.jsxs("label",{children:["Response type",u.jsxs("select",{value:K.type,onChange:oe=>le("type",oe.target.value),children:[u.jsx("option",{value:"essay",children:"Essay or written reflection"}),u.jsx("option",{value:"logic-puzzle",children:"Logic puzzle or reasoning task"})]})]}),u.jsxs("div",{className:"journal-prompt",children:[u.jsx("strong",{children:"Sample prompt"}),u.jsx("p",{children:kw[K.type]})]}),u.jsx("label",{htmlFor:"journal-answer",children:"Your response"}),u.jsx("textarea",{id:"journal-answer",rows:"13",maxLength:"100000",spellCheck:!0,placeholder:"Write your explanation here. Show steps and reasoning for logic puzzles.",value:K.response,onChange:oe=>le("response",oe.target.value)}),u.jsxs("div",{className:"journal-writing-meta",children:[u.jsxs("span",{children:[J," words"]}),u.jsxs("span",{children:[u.jsx(Ud,{size:13})," Autosaved in this browser"]})]}),u.jsxs("div",{className:"journal-integrity",children:[u.jsxs("label",{children:["AI-use declaration",u.jsxs("select",{value:K.aiUse,onChange:oe=>le("aiUse",oe.target.value),children:[u.jsx("option",{value:"",children:"Choose one"}),u.jsx("option",{value:"none",children:"I did not use AI-generated content"}),u.jsx("option",{value:"disclosed",children:"I used AI and will explain how"})]})]}),u.jsx("p",{className:"hint",children:"This is a declaration for review, not an automatic grade. Follow your teacher's classroom AI policy."}),K.aiUse==="disclosed"&&u.jsxs("label",{children:["Describe the AI assistance",u.jsx("textarea",{rows:"3",value:K.aiDetails,onChange:oe=>le("aiDetails",oe.target.value),placeholder:"Identify which parts involved AI assistance."})]})]}),u.jsxs("div",{className:"journal-actions",children:[u.jsxs("button",{type:"button",className:"btn",onClick:()=>{Z("Draft saved in this browser.")},children:[u.jsx(Ud,{size:15})," Save draft"]}),u.jsxs("button",{type:"submit",className:"btn submit",children:[u.jsx(Ch,{size:15})," Demo submit"]})]}),u.jsx("p",{role:"status",className:"journal-submit-status",children:$})]}),u.jsxs("div",{className:"journal-bottom-row",children:[u.jsx("p",{className:"hint",children:"No real submissions are sent. Each demo submission records a separate copy; drafts remain editable."}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>F(oe=>!oe),children:[u.jsx(wv,{size:15})," ",A?"Hide history":`Submission history (${q.length})`]})]}),A&&u.jsx("div",{className:"journal-history",children:q.length?q.map(oe=>u.jsxs("details",{className:"journal-history-item",children:[u.jsxs("summary",{children:[u.jsx(gc,{size:16})," Submitted ",new Date(oe.submittedAt).toLocaleString()," · ",oe.type]}),u.jsx("div",{className:"journal-history-answer",children:oe.response})]},oe.id)):u.jsx("p",{className:"muted",children:"No submissions yet for this week."})})]})]})}const _w=`# Attendance Percentage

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
`,Cw=`# Competition Leaderboard Ranks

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
`,jw=`# Confidence Pool Total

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
`,Tw=`# Count Matching Events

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
`,Nw=`# Longest Winning Streak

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
`,Ew=`# Format a Score Line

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
`,Pw=`# Second Largest Distinct Value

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
`,Lw=`# Sum Positive Values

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
`,Aw=`# Count Pairs With Target Sum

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
`,Rw=`# Temperature Alert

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
`,Iw=`using System;

public static class Solution {
    public static int AttendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Ow=`public class Solution {
    public static int attendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Dw=`export function attendancePercent(present, total) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Mw=`def attendance_percent(present: int, total: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,zw=`using System;

public static class Solution {
    public static int[] CompetitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Fw=`public class Solution {
    public static int[] competitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Ww=`export function competitionRanks(scores) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Hw=`def competition_ranks(scores: list[int]) -> list[int]:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Bw=`using System;

public static class Solution {
    public static int ConfidenceTotal(bool[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Uw=`public class Solution {
    public static int confidenceTotal(boolean[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,qw=`export function confidenceTotal(correct, weights) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,$w=`def confidence_total(correct: list[bool], weights: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Kw=`using System;

public static class Solution {
    public static int CountMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Gw=`public class Solution {
    public static int countMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Yw=`export function countMatches(events, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Vw=`def count_matches(events: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Jw=`using System;

public static class Solution {
    public static int LongestWinStreak(bool[] wins) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Xw=`public class Solution {
    public static int longestWinStreak(boolean[] wins) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Qw=`export function longestWinStreak(wins) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Zw=`def longest_win_streak(wins: list[bool]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,ek=`using System;

public static class Solution {
    public static string ScoreLine(string name, int points) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,tk=`public class Solution {
    public static String scoreLine(String name, int points) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,nk=`export function scoreLine(name, points) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,rk=`def score_line(name: str, points: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,ik=`using System;

public static class Solution {
    public static int? SecondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,sk=`public class Solution {
    public static Integer secondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ak=`export function secondLargestDistinct(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,ok=`def second_largest_distinct(numbers: list[int]) -> int | None:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,lk=`using System;

public static class Solution {
    public static int SumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,uk=`public class Solution {
    public static int sumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ck=`export function sumPositives(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,dk=`def sum_positives(numbers: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,pk=`using System;

public static class Solution {
    public static int TargetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,hk=`public class Solution {
    public static int targetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,fk=`export function targetPairs(numbers, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,mk=`def target_pairs(numbers: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,gk=`using System;

public static class Solution {
    public static string TemperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,yk=`public class Solution {
    public static String temperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,vk=`export function temperatureAlert(degrees) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,xk=`def temperature_alert(degrees: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,bk="attendance-percent",wk=[{input:[18,20],expected:90},{input:[2,3],expected:66},{input:[0,30],expected:0},{input:[7,7],expected:100}],kk={challengeId:bk,cases:wk},Sk="competition-ranks",_k=[{input:[[50,50,40,20,40]],expected:[1,1,3,5,3]},{input:[[7,12,9]],expected:[3,1,2]},{input:[[5,5,5]],expected:[1,1,1]},{input:[[]],expected:[]}],Ck={challengeId:Sk,cases:_k},jk="confidence-total",Tk=[{input:[[!0,!1,!0],[20,18,15]],expected:35},{input:[[!1,!1],[5,8]],expected:0},{input:[[],[]],expected:0}],Nk={challengeId:jk,cases:Tk},Ek="count-matches",Pk=[{input:[[2,1,2,3,2],2],expected:3},{input:[[],7],expected:0},{input:[[3,4],5],expected:0}],Lk={challengeId:Ek,cases:Pk},Ak="longest-win-streak",Rk=[{input:[[!0,!0,!1,!0,!0,!0]],expected:3},{input:[[!1,!1]],expected:0},{input:[[]],expected:0},{input:[[!0,!0]],expected:2}],Ik={challengeId:Ak,cases:Rk},Ok="score-line",Dk=[{input:["Avery",18],expected:"Avery: 18 points"},{input:["Jordan Lee",0],expected:"Jordan Lee: 0 points"},{input:["Mia",-2],expected:"Mia: -2 points"}],Mk={challengeId:Ok,cases:Dk},zk="second-largest-distinct",Fk=[{input:[[3,1,3,2]],expected:2},{input:[[5,5]],expected:null},{input:[[-10,-7,-7,-2]],expected:-7},{input:[[1]],expected:null}],Wk={challengeId:zk,cases:Fk},Hk="sum-positives",Bk=[{input:[[-3,6,0,2,-1]],expected:8},{input:[[-5,0,-1]],expected:0},{input:[[]],expected:0}],Uk={challengeId:Hk,cases:Bk},qk="target-pairs",$k=[{input:[[1,3,2,2,4],4],expected:2},{input:[[2,2,2],4],expected:3},{input:[[1,2,3],9],expected:0},{input:[[],1],expected:0}],Kk={challengeId:qk,cases:$k},Gk="temperature-alert",Yk=[{input:[32],expected:"Freeze"},{input:[90],expected:"Heat"},{input:[72],expected:"Normal"},{input:[-5],expected:"Freeze"}],Vk={challengeId:Gk,cases:Yk},Jk=["python","java","javascript","csharp"],Xk=[{id:"temperature-alert",title:"Temperature Alert",summary:"Choose a status label based on a temperature reading.",difficulty:"Very Easy",points:5,tags:["conditionals","comparisons","functions"],prerequisites:["functions","conditionals"],suggestedCourses:["computer-science-1","game-programming","uil"],languages:["python","java","javascript","csharp"],path:"problems/temperature-alert"},{id:"count-matches",title:"Count Matching Events",summary:"Count how often a particular event code appears.",difficulty:"Easy",points:10,tags:["arrays","loops","comparisons"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/count-matches"},{id:"sum-positives",title:"Sum Positive Values",summary:"Add only the positive values in a data set.",difficulty:"Easy",points:10,tags:["arrays","loops","accumulators"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/sum-positives"},{id:"score-line",title:"Format a Score Line",summary:"Format a player score as a clear single line of text.",difficulty:"Easy",points:10,tags:["strings","formatting","functions"],prerequisites:["variables","strings","functions"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/score-line"},{id:"attendance-percent",title:"Attendance Percentage",summary:"Convert an attendance fraction into a whole-number percentage.",difficulty:"Easy",points:10,tags:["arithmetic","integer-division","functions"],prerequisites:["variables","functions","arithmetic"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/attendance-percent"},{id:"longest-win-streak",title:"Longest Winning Streak",summary:"Find the longest consecutive run of winning results.",difficulty:"Medium",points:15,tags:["arrays","loops","state"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/longest-win-streak"},{id:"confidence-total",title:"Confidence Pool Total",summary:"Compute the points earned from predictions.",difficulty:"Medium",points:15,tags:["arrays","loops","parallel-arrays"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/confidence-total"},{id:"second-largest-distinct",title:"Second Largest Distinct Value",summary:"Return the second-highest unique integer in a collection.",difficulty:"Medium",points:20,tags:["arrays","comparisons","distinct-values"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/second-largest-distinct"},{id:"target-pairs",title:"Count Pairs With Target Sum",summary:"Count pairs of positions that add to a target.",difficulty:"Hard",points:25,tags:["arrays","nested-loops","counting"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/target-pairs"},{id:"competition-ranks",title:"Competition Leaderboard Ranks",summary:"Assign ranks while handling tied scores and skipped positions.",difficulty:"Hard",points:25,tags:["arrays","sorting","ties"],prerequisites:["functions","loops","arrays","sorting"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/competition-ranks"}],Pg={languages:Jk,challenges:Xk},Qk=Object.assign({"../challenge-bank/problems/attendance-percent/problem.md":_w,"../challenge-bank/problems/competition-ranks/problem.md":Cw,"../challenge-bank/problems/confidence-total/problem.md":jw,"../challenge-bank/problems/count-matches/problem.md":Tw,"../challenge-bank/problems/longest-win-streak/problem.md":Nw,"../challenge-bank/problems/score-line/problem.md":Ew,"../challenge-bank/problems/second-largest-distinct/problem.md":Pw,"../challenge-bank/problems/sum-positives/problem.md":Lw,"../challenge-bank/problems/target-pairs/problem.md":Aw,"../challenge-bank/problems/temperature-alert/problem.md":Rw}),Zk=Object.assign({"../challenge-bank/problems/attendance-percent/starters/Solution.cs":Iw,"../challenge-bank/problems/attendance-percent/starters/Solution.java":Ow,"../challenge-bank/problems/attendance-percent/starters/javascript.js":Dw,"../challenge-bank/problems/attendance-percent/starters/python.py":Mw,"../challenge-bank/problems/competition-ranks/starters/Solution.cs":zw,"../challenge-bank/problems/competition-ranks/starters/Solution.java":Fw,"../challenge-bank/problems/competition-ranks/starters/javascript.js":Ww,"../challenge-bank/problems/competition-ranks/starters/python.py":Hw,"../challenge-bank/problems/confidence-total/starters/Solution.cs":Bw,"../challenge-bank/problems/confidence-total/starters/Solution.java":Uw,"../challenge-bank/problems/confidence-total/starters/javascript.js":qw,"../challenge-bank/problems/confidence-total/starters/python.py":$w,"../challenge-bank/problems/count-matches/starters/Solution.cs":Kw,"../challenge-bank/problems/count-matches/starters/Solution.java":Gw,"../challenge-bank/problems/count-matches/starters/javascript.js":Yw,"../challenge-bank/problems/count-matches/starters/python.py":Vw,"../challenge-bank/problems/longest-win-streak/starters/Solution.cs":Jw,"../challenge-bank/problems/longest-win-streak/starters/Solution.java":Xw,"../challenge-bank/problems/longest-win-streak/starters/javascript.js":Qw,"../challenge-bank/problems/longest-win-streak/starters/python.py":Zw,"../challenge-bank/problems/score-line/starters/Solution.cs":ek,"../challenge-bank/problems/score-line/starters/Solution.java":tk,"../challenge-bank/problems/score-line/starters/javascript.js":nk,"../challenge-bank/problems/score-line/starters/python.py":rk,"../challenge-bank/problems/second-largest-distinct/starters/Solution.cs":ik,"../challenge-bank/problems/second-largest-distinct/starters/Solution.java":sk,"../challenge-bank/problems/second-largest-distinct/starters/javascript.js":ak,"../challenge-bank/problems/second-largest-distinct/starters/python.py":ok,"../challenge-bank/problems/sum-positives/starters/Solution.cs":lk,"../challenge-bank/problems/sum-positives/starters/Solution.java":uk,"../challenge-bank/problems/sum-positives/starters/javascript.js":ck,"../challenge-bank/problems/sum-positives/starters/python.py":dk,"../challenge-bank/problems/target-pairs/starters/Solution.cs":pk,"../challenge-bank/problems/target-pairs/starters/Solution.java":hk,"../challenge-bank/problems/target-pairs/starters/javascript.js":fk,"../challenge-bank/problems/target-pairs/starters/python.py":mk,"../challenge-bank/problems/temperature-alert/starters/Solution.cs":gk,"../challenge-bank/problems/temperature-alert/starters/Solution.java":yk,"../challenge-bank/problems/temperature-alert/starters/javascript.js":vk,"../challenge-bank/problems/temperature-alert/starters/python.py":xk}),e1=Object.assign({"../challenge-bank/problems/attendance-percent/examples.json":kk,"../challenge-bank/problems/competition-ranks/examples.json":Ck,"../challenge-bank/problems/confidence-total/examples.json":Nk,"../challenge-bank/problems/count-matches/examples.json":Lk,"../challenge-bank/problems/longest-win-streak/examples.json":Ik,"../challenge-bank/problems/score-line/examples.json":Mk,"../challenge-bank/problems/second-largest-distinct/examples.json":Wk,"../challenge-bank/problems/sum-positives/examples.json":Uk,"../challenge-bank/problems/target-pairs/examples.json":Kk,"../challenge-bank/problems/temperature-alert/examples.json":Vk}),rp=Pg.challenges,yh=Pg.languages,Lg={python:"Python",java:"Java",javascript:"JavaScript",csharp:"C#"},t1={python:"python.py",java:"Solution.java",javascript:"javascript.js",csharp:"Solution.cs"};function Ag(l){return rp.find(c=>c.id===l)||null}function n1(l){return Qk[`../challenge-bank/problems/${l}/problem.md`]??""}function r1(l,c){return Zk[`../challenge-bank/problems/${l}/starters/${t1[c]}`]??""}function i1(l){var c;return((c=e1[`../challenge-bank/problems/${l}/examples.json`])==null?void 0:c.cases)??[]}const s1=[...new Set(rp.flatMap(l=>l.tags))].sort((l,c)=>l.localeCompare(c)),a1=["Very Easy","Easy","Medium","Hard"];function o1({query:l="",topic:c="all",difficulty:d="all",course:f="all",language:m="all"}={}){const y=l.trim().toLocaleLowerCase();return rp.filter(k=>(!y||[k.title,k.summary,...k.tags].join(" ").toLowerCase().includes(y))&&(c==="all"||k.tags.includes(c))&&(d==="all"||k.difficulty===d)&&(f==="all"||k.suggestedCourses.includes(f))&&(m==="all"||k.languages.includes(m))).slice().sort((k,C)=>k.title.localeCompare(C.title))}function l1(l,c=""){const d=String(c).toLowerCase();if(d==="lesson"||d==="challenge")return d;const f=String(l||"");return f.startsWith("lesson:")?"lesson":f.startsWith("challenge:")?"challenge":null}function u1({lessons:l=[],challenges:c=[],grades:d=[],completedLessons:f=[],completedChallenges:m=[]}={}){const y={lessons:{available:l.length,completed:0,earned:0,possible:0,graded:0},challenges:{available:c.length,completed:0,earned:0,possible:0,graded:0}},k={lesson:new Set(f),challenge:new Set(m)},C={lesson:new Set(l.map(S=>typeof S=="string"?S:S.id)),challenge:new Set(c.map(S=>typeof S=="string"?S:S.id))},w=new Map;for(const S of d){const N=String(S.activity_id||S.id||""),M=N.match(/^(lesson|challenge):/),j=M?N.slice(M[0].length):N,U=l1(N,S.activity_kind||S.kind)||(C.lesson.has(j)&&!C.challenge.has(j)?"lesson":C.challenge.has(j)&&!C.lesson.has(j)?"challenge":null);if(!U)continue;const W=U+":"+j,$=Number(S.earned??S.points??0),Z=Number(S.possible??0);if(!Number.isFinite($)||!Number.isFinite(Z))continue;const A=w.get(W);(!A||$>A.earned)&&w.set(W,{kind:U,id:j,earned:$,possible:Z})}for(const S of w.values()){const N=y[S.kind==="lesson"?"lessons":"challenges"];N.earned+=S.earned,N.possible+=S.possible,N.graded++,k[S.kind].add(S.id)}return y.lessons.completed=k.lesson.size,y.challenges.completed=k.challenge.size,y}function jm(l,c){var y;const[d,...f]=l.split(":"),m=f.join(":");return d==="lesson"?fo(Cr(c),m):((y=Ag(m))==null?void 0:y.title)||m}function c1({grades:l=[],assignments:c=[],completedLessons:d=[],readOnlyMode:f=!1,weeklyPoints:m=[],accountStatus:y="disabled"}){const[k,C]=fe.useState("all"),w=k==="all"?l:l.filter($=>$.courseId===k),S=lh(w),N=u1({grades:w,completedLessons:k==="all"||k==="computer-science-1"?d:[]}),M=f?k==="all"||k==="computer-science-1"?m:[]:Iy(w),j=M[0],U=as.filter($=>!f||$.id==="computer-science-1").map($=>({...$,...lh(l.filter(Z=>Z.courseId===$.id))})),W=c.filter($=>k==="all"||$.courseId===k).map($=>({...$,status:Jd($.id,{assignments:c,grades:l,completedLessons:d})})).filter($=>$.status.state==="assigned"||$.status.state==="overdue").sort(($,Z)=>$.dueDate.localeCompare(Z.dueDate));return u.jsxs("div",{className:"main-content grades-screen",children:[u.jsxs("header",{className:"grades-heading",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Your progress"}),u.jsx("h1",{children:"Grades"}),u.jsx("p",{children:f?"Verified Computer Science I scores and weekly improvements. Assignments are not yet connected here.":"See your earned points, weekly scores, and work still due."})]}),u.jsxs("label",{className:"grades-filter",children:["Course",u.jsxs("select",{value:k,onChange:$=>C($.target.value),children:[u.jsx("option",{value:"all",children:"All courses"}),as.map($=>u.jsx("option",{value:$.id,children:$.label},$.id))]})]})]}),u.jsx("p",{className:"grades-preview-note",children:f?y==="signed-in"?"Verified Computer Science I results from your existing Playground account. Submissions and grading remain in the current Playground.":"Sign in on the current Playground to see your own verified results here. No changes are made from this test build.":"This preview does not display real student grades or assignments. Verified scores remain in the current Playground."}),u.jsx("div",{className:"grades-summary","aria-label":"Separate lesson and challenge progress",children:[["Lessons",N.lessons],["Challenges",N.challenges]].map(([$,Z])=>u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(mo,{size:19}),u.jsx("span",{children:$}),u.jsxs("strong",{children:[Z.completed," completed"]}),u.jsxs("p",{children:[Z.graded," graded · ",Z.earned," / ",Z.possible," graded points"]})]},$))}),u.jsxs("div",{className:"grades-summary",children:[u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(dv,{size:19}),u.jsx("span",{children:"Points earned"}),u.jsxs("strong",{children:[S.earned," ",u.jsxs("small",{children:["/ ",S.possible]})]}),u.jsx("p",{children:S.percent===null?"No graded work yet":`${S.percent}% of graded points`})]}),u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(Bm,{size:19}),u.jsx("span",{children:"Graded activities"}),u.jsx("strong",{children:S.count}),u.jsx("p",{children:"Combined graded activity count"})]}),u.jsxs("div",{className:"grades-stat surface-card",children:[u.jsx(cv,{size:19}),u.jsx("span",{children:"Most recent scored week"}),u.jsx("strong",{children:j?f?`+${j.earned}`:`${j.earned} / ${j.possible}`:"—"}),u.jsx("p",{children:j?`Week of ${pc(j.week)}`:"No scores yet"})]})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:f?"Weekly verified point increases":"Weekly scores"}),M.length?u.jsx("div",{className:"grades-weeks",children:M.map($=>u.jsxs("div",{className:"grades-week",children:[u.jsxs("div",{children:[u.jsxs("strong",{children:["Week of ",pc($.week)]}),u.jsxs("small",{children:[$.count," scored ",$.count===1?"activity":"activities"]})]}),u.jsxs("div",{className:"grades-week-score",children:[u.jsx("strong",{children:f?`+${$.earned} pts`:`${$.earned} / ${$.possible} pts`}),!f&&u.jsx("progress",{value:$.earned,max:Math.max($.possible,1),"aria-label":`Week of ${pc($.week)}: ${$.earned} of ${$.possible} points`})]})]},$.week))}):u.jsx("p",{children:"No graded work in this selection."})]}),k==="all"&&u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"By course"}),u.jsx("div",{className:"grades-course-list",children:U.map($=>u.jsxs("div",{className:"grades-course-row","data-course":$.id,children:[u.jsx("span",{className:"grades-course-dot","aria-hidden":"true"}),u.jsx("strong",{children:$.label}),u.jsx("span",{children:$.count?`${$.earned} / ${$.possible} pts`:"No grades yet"})]},$.id))})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"Scored work"}),w.length?u.jsx("div",{className:"grades-entries",children:w.slice().sort(($,Z)=>Z.gradedAt.localeCompare($.gradedAt)).map($=>{var Z;return u.jsxs("div",{className:"grades-entry",children:[u.jsxs("div",{children:[u.jsx("strong",{children:jm($.id,$.courseId)}),u.jsxs("small",{children:[u.jsx(mo,{size:13}),((Z=Cr($.courseId))==null?void 0:Z.label)||$.courseId," · ",Bd($.gradedAt)]})]}),u.jsxs("strong",{children:[$.earned," / ",$.possible," pts"]})]},$.id)})}):u.jsx("p",{children:"No scored lessons or challenges yet."})]}),u.jsxs("section",{className:"grades-panel surface-card",children:[u.jsx("h2",{children:"Still to complete"}),f?u.jsx("p",{children:"Assignment and due-date data will be connected in the next integration stage."}):W.length?u.jsx("div",{className:"grades-entries",children:W.map($=>{var Z;return u.jsxs("div",{className:"grades-entry",children:[u.jsxs("div",{children:[u.jsx("strong",{children:jm($.id,$.courseId)}),u.jsx("small",{children:((Z=Cr($.courseId))==null?void 0:Z.label)||$.courseId})]}),u.jsxs("div",{className:"grades-due-meta",children:[u.jsx("span",{className:`assignment-status ${$.status.state}`,children:$.status.state==="overdue"?"Overdue":"Assigned"}),u.jsxs("small",{children:["Due ",Bd($.dueDate)]})]})]},$.id)})}):u.jsx("p",{children:"Nothing outstanding in this selection."})]})]})}function d1({filterCourse:l,onSelect:c,onBrowseCourse:d,grades:f=[],catalog:m=null,pythonOnly:y=!1,graphicalPilot:k=!1,loading:C=!1,error:w=null}){const[S,N]=fe.useState(""),[M,j]=fe.useState("all"),[U,W]=fe.useState("all"),[$,Z]=fe.useState("all"),A=l||"all",F=y?(m||[]).filter(J=>J.kind!=="lesson"):rp,B=y?k?["python","csharp"]:["python"]:yh,K=y?[...new Set(F.flatMap(J=>J.tags))].sort((J,le)=>J.localeCompare(le)):s1,q=fe.useMemo(()=>y?Qy(F,{query:S,difficulty:M,topic:U,language:$,course:A}):o1({query:S,difficulty:M,topic:U,language:$,course:A}),[S,M,U,$,A,y,m]),ue=()=>{N(""),j("all"),W("all"),Z("all"),d(null)};return u.jsxs("div",{className:"main-content challenge-bank-screen",children:[u.jsxs("header",{className:"challenge-bank-intro",children:[u.jsxs("div",{className:"eyebrow",children:[u.jsx(Qd,{size:15})," Shared programming practice"]}),u.jsx("h1",{children:"Challenge Bank"}),u.jsx("p",{children:y?k?"One shared challenge page: authentic CS1 Python problems and original C# graphical practice.":"One shared challenge page, beginning with authentic Computer Science I Python problems.":"One problem library for every class. Choose Python, Java, JavaScript, or C# when solving—without duplicating problems across courses."}),u.jsxs("div",{className:"challenge-summary",children:[u.jsx("strong",{children:F.length})," ",k?"available challenges":"published challenges"," · ",u.jsx("strong",{children:B.length})," available language",B.length===1?"":"s"," · ",u.jsx("strong",{children:"1"})," shared library"]}),y&&u.jsxs("p",{className:"challenge-python-notice",role:"note",children:[k?"Python challenges support public-example checks. C# graphical practice uses recorded examples only; code execution is not enabled.":Im," Official submissions and grading remain in the existing workflow."]})]}),u.jsxs("section",{className:"challenge-filters surface-card","aria-label":"Filter challenges",children:[u.jsxs("div",{className:"filter-title",children:[u.jsx(yv,{size:17}),u.jsx("strong",{children:"Find a challenge"}),u.jsxs("button",{type:"button",className:"filter-clear",onClick:ue,children:[u.jsx(ep,{size:14})," Clear filters"]})]}),u.jsxs("div",{className:"challenge-filter-grid",children:[u.jsxs("label",{className:"challenge-search-label",children:["Search",u.jsxs("span",{className:"challenge-search",children:[u.jsx(Wm,{size:16}),u.jsx("input",{type:"search",value:S,placeholder:"Problem, skill, or topic",onChange:J=>N(J.target.value)})]})]}),u.jsxs("label",{children:["Course view",u.jsxs("select",{value:A,onChange:J=>d(J.target.value==="all"?null:J.target.value),children:[u.jsx("option",{value:"all",children:"All courses"}),as.filter(J=>y?J.id==="computer-science-1"||k&&J.id==="game-programming":J.id!=="tsi-math").map(J=>u.jsx("option",{value:J.id,children:J.label},J.id))]})]}),u.jsxs("label",{children:["Difficulty",u.jsxs("select",{value:M,onChange:J=>j(J.target.value),children:[u.jsx("option",{value:"all",children:"Any difficulty"}),a1.map(J=>u.jsx("option",{value:J,children:J},J))]})]}),u.jsxs("label",{children:["Topic",u.jsxs("select",{value:U,onChange:J=>W(J.target.value),children:[u.jsx("option",{value:"all",children:"Any topic"}),K.map(J=>u.jsx("option",{value:J,children:J},J))]})]}),u.jsxs("label",{children:["Language",u.jsxs("select",{value:$,onChange:J=>Z(J.target.value),children:[u.jsx("option",{value:"all",children:"Any language"}),B.map(J=>u.jsx("option",{value:J,children:Lg[J]},J))]})]})]}),u.jsx("p",{className:"challenge-filter-note",children:"Course matching is informational. Confirm students have learned the prerequisite skills before assigning problems."})]}),u.jsxs("div",{className:"challenge-results-heading",children:[u.jsxs("h2",{children:["Available challenges ",u.jsxs("span",{children:["(",q.length,")"]})]}),u.jsx("span",{children:"Alphabetical order"})]}),C&&u.jsx("p",{className:"challenge-filter-note",role:"status",children:"Loading the published CS1 Python challenge catalog…"}),w&&y&&u.jsxs("p",{role:"alert",children:["Could not load the published CS1 challenges: ",w,". No demo problems were substituted."]}),q.length?u.jsx("div",{className:"challenge-card-grid",children:q.map(J=>u.jsxs("a",{className:"challenge-card surface-card",href:wh(J.id),onClick:le=>{le.button!==0||le.metaKey||le.ctrlKey||le.shiftKey||le.altKey||(le.preventDefault(),c(J.id))},children:[u.jsxs("div",{className:"challenge-card-top",children:[u.jsx("span",{className:"challenge-level level-"+J.difficulty.toLowerCase().replace(" ","-"),children:J.difficulty}),u.jsx("span",{className:"challenge-points",children:J.source==="signal-relay-pilot"?"Replay practice":Od("challenge:"+J.id,f)?`${Od("challenge:"+J.id,f).earned} / ${Od("challenge:"+J.id,f).possible} pts earned`:y?J.practiceOnly?"Practice only":`${J.points} pts · practice only`:`${J.points} pts available`})]}),u.jsx("h3",{children:J.title}),u.jsx("p",{children:J.summary}),J.contentSource&&u.jsx("small",{children:J.contentSource.provider}),u.jsx("div",{className:"challenge-tags",children:J.tags.map(le=>u.jsx("span",{children:le},le))}),u.jsxs("div",{className:"challenge-course-tags",children:[J.suggestedCourses.slice(0,3).map(le=>{var Ce,Se;return u.jsx("span",{title:(Ce=Cr(le))==null?void 0:Ce.label,children:((Se=Cr(le))==null?void 0:Se.short)||le},le)}),J.suggestedCourses.length>3&&u.jsxs("span",{children:["+",J.suggestedCourses.length-3]})]}),u.jsxs("span",{className:"challenge-open",children:["Open challenge ",u.jsx(Dd,{size:16})]})]},J.id))}):u.jsxs("div",{className:"challenge-empty surface-card",children:[u.jsx("h3",{children:"No matching challenges"}),u.jsx("p",{children:"Try a broader topic or clear the filters."}),u.jsx("button",{className:"btn",onClick:ue,children:"Show all challenges"})]}),u.jsx("p",{className:"hint challenge-bottom-note",children:"Choose a problem, work through its examples, and compare your approach. Practice here does not submit code or award verified points."})]})}const p1=(l,c)=>"designlab:challenge-code:"+l+":"+c;function h1({challengeId:l,onBack:c,publishedChallenge:d=null,pythonOnly:f=!1}){const m=f?d:Ag(l),y=f&&(m==null?void 0:m.source)==="published-cs1",[k,C]=Rn("designlab:challenge-language","python"),w=f?"python":yh.includes(k)?k:"python",[S,N]=Rn("designlab:challenge-left-width",420),M=fe.useRef(null),j=fe.useRef(null),[U,W]=fe.useState("solve"),[$,Z]=fe.useState(0);if(fe.useEffect(()=>{j.current&&(j.current.scrollTop=0)},[U,$]),!m)return u.jsxs("div",{className:"main-content",children:[u.jsx("h1",{children:"Challenge not found"}),u.jsx("button",{className:"btn",onClick:c,children:"Back to bank"})]});const A=y?m.starter:r1(l,w),F={id:l,title:m.title,language:w,starter:A,kind:"Challenge",starterFolds:m.practiceOnly?m.starterFolds:void 0,challenge:m.summary,points:m.practiceOnly?null:m.points,console:"Run or Check executes published examples in your selected language.",storageKey:m.practiceOnly?"external-practice:python:"+l:y?ev(l):p1(l,w),challengeExamples:y?m.examples:i1(l),publicPythonCases:y,mode:y?"function":void 0,isChallenge:!0,isPublished:y},B=Ce=>{if(!M.current)return;const Se=M.current.getBoundingClientRect();N(Math.max(280,Math.min(Se.width-360,Ce.clientX-Se.left)))},K=m.practiceOnly?m.introduction:m.skills||"Review the problem requirements, then try a published example.",q=ag(K),ue=m.practiceOnly?qy(m.introduction,m.instructions):q.steps.length?q.steps.map(Ce=>q.intro+`

`+Ce):[K],J=Math.min($,Math.max(0,ue.length-1)),le=m.practiceOnly?$y(m):y?Zy({...m}):n1(l);return u.jsxs("div",{className:"challenge-detail-page",children:[u.jsxs("div",{className:"challenge-breadcrumb",children:[u.jsxs("button",{onClick:c,children:[u.jsx(kh,{size:16})," ",m.kind==="lesson"?"Computer Science I":"Challenge Bank"]}),u.jsx("span",{children:"/"}),u.jsx("span",{children:m.title})]}),u.jsxs("header",{className:"challenge-detail-heading surface-card",children:[u.jsxs("div",{className:"eyebrow",children:[m.kind==="lesson"?"Supplemental Lesson":"Shared challenge"," · ",m.difficulty," · ",m.practiceOnly?"Practice only":m.points+" published points"]}),u.jsx("h1",{children:m.title}),u.jsx("p",{children:m.summary}),u.jsx("p",{children:"Run and Check execute student code using only published examples. No submissions, official points or hidden grading are connected here."}),y&&u.jsxs("p",{className:"challenge-python-notice",role:"note",children:[Im," ",m.practiceOnly?"This optional activity is not connected to official grading.":"Existing official challenge submissions still use the established GitHub workflow."]}),u.jsxs("div",{className:"challenge-prerequisites",children:[u.jsx("strong",{children:y?"Topics:":"Prerequisites:"}),(y?m.tags:m.prerequisites).map(Ce=>u.jsx("span",{children:Ce},Ce))]}),m.practiceOnly&&m.prerequisites.length>0&&u.jsxs("p",{children:["Recommended prerequisites: ",m.prerequisites.join(", ")]})]}),u.jsxs("div",{className:"challenge-workspace",ref:M,style:{"--challenge-left":S+"px"},children:[u.jsxs("section",{className:"challenge-instructions",children:[u.jsxs("div",{className:"pane-header",children:[u.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(Ce=>u.jsx("button",{role:"tab",className:U===Ce?"active":"","aria-selected":U===Ce,onClick:()=>W(Ce),children:Ce==="solve"?"Solve":"Learn"},Ce))}),u.jsx("span",{className:"challenge-points",children:"Practice only"})]}),u.jsxs("div",{className:"markdown-preview challenge-markdown",role:"tabpanel",ref:j,children:[u.jsx("div",{dangerouslySetInnerHTML:{__html:cl(U==="solve"?le:ue[J])}}),u.jsx(Um,{task:m,showLinks:U==="learn"})]}),U==="learn"&&ue.length>1&&u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[J>0&&u.jsxs("button",{className:"step-link previous",onClick:()=>Z(J-1),children:[u.jsx(_c,{size:16,"aria-hidden":"true"})," Previous"]}),u.jsxs("span",{children:["Step ",J+1," of ",ue.length]}),J<ue.length-1&&u.jsxs("button",{className:"step-link next",onClick:()=>Z(J+1),children:["Next ",u.jsx($r,{size:16,"aria-hidden":"true"})]})]})]}),u.jsx(Cc,{axis:"columns",onDrag:B}),u.jsxs("section",{className:"challenge-editor-panel",children:[u.jsxs("div",{className:"challenge-runtime-toolbar",children:[u.jsxs("label",{className:"challenge-language-selector",children:["Language",y?u.jsx("strong",{children:"Python"}):u.jsx("select",{"aria-label":"Solution language",value:w,onChange:Ce=>C(Ce.target.value),children:yh.map(Ce=>u.jsx("option",{value:Ce,children:Lg[Ce]},Ce))})]}),u.jsx("span",{children:"Live public-example checks"})]}),u.jsx(hg,{lessonId:"challenge:"+l+":"+w,task:F},l+":"+w)]})]})]})}const bc="pilot-signal-relay-v1",f1="designlab:signal-relay:draft:v1",Tm={LEFT:-1,HOLD:0,RIGHT:1},sh=l=>Number.isInteger(l)&&l>=0&&l<=2;function m1(l){if((l==null?void 0:l.schema)!==1||l.id!==bc||typeof l.starter!="string"||!l.starter.includes("ChooseMove(")||l.starter.length>1e4||!Array.isArray(l.replays)||l.replays.length!==2)return null;const c=[];for(let d=0;d<2;d++){const f=l.replays[d],m=d===0?"winning":"unsuccessful";if((f==null?void 0:f.id)!==m||f.agent!=="Trusted C# fixture"||f.score!==(d===0?1:0)||!Array.isArray(f.gates)||f.gates.length!==6||!Array.isArray(f.frames)||f.frames.length!==7)return null;const y=[];for(const w of f.gates){if(!sh(w==null?void 0:w.beacon)||!sh(w==null?void 0:w.jammer)||w.beacon===w.jammer)return null;y.push({beacon:w.beacon,jammer:w.jammer})}const k=[];let C=0;for(let w=0;w<7;w++){const S=f.frames[w];if((S==null?void 0:S.turn)!==w||!sh(S.lane)||!Number.isInteger(S.collected))return null;if(w===0){if(S.lane!==1||S.collected!==0||S.move!==null)return null}else if(!Object.hasOwn(Tm,S.move)||S.lane!==k[w-1].lane+Tm[S.move]||S.lane===y[w-1].jammer||(C+=+(S.lane===y[w-1].beacon),S.collected!==C))return null;k.push({turn:w,lane:S.lane,collected:S.collected,move:S.move})}if(+(C>=4)!==f.score)return null;c.push({id:m,agent:f.agent,score:f.score,gates:y,frames:k})}return{id:bc,starter:l.starter,replays:c}}async function g1({fetchImpl:l=fetch,signal:c}={}){try{const d=await l("/playground/integration/data/game-programming/signal-relay.json",{signal:c,cache:"no-store"});return d.ok?m1(await d.json()):null}catch{return null}}function y1(l){return l?{id:bc,title:"Signal Relay",summary:"Guide a drone through three lanes, collect signals, and avoid jammers using C# decisions.",difficulty:"Easy",points:0,practiceOnly:!0,source:"signal-relay-pilot",kind:"challenge",tags:["Conditionals","Game Logic","State"],suggestedCourses:["game-programming"],languages:["csharp"],prerequisites:[],contentSource:{provider:"Original Playground graphical practice"}}:null}const Rd=l=>200+240*l,cc=l=>320+220*l,Id=[{title:"Read the game state",body:"Each turn gives ChooseMove five integers: lane, beacon, jammer, collected, and roundsLeft. Lanes 0, 1 and 2 are shown from top to bottom. Before writing any code, use Next frame on the recorded example to trace those values."},{title:"Make one legal decision",body:"LEFT decreases the lane by one, HOLD keeps the lane, and RIGHT increases the lane by one. Think about the boundary lanes and the jammer before deciding where to move. Return the action as an uppercase string."},{title:"Trace and compare strategies",body:"A safe move is not always a scoring move. Compare both recorded examples. In each frame, identify the target beacon, decide whether it is reachable, and consider the effect on your signal count. What would you change about your strategy?"}];function v1({data:l}){const[c,d]=fe.useState(0),[f,m]=fe.useState(0),[y,k]=fe.useState(!1),C=l.replays[c],w=C.frames[f],S=f===C.frames.length-1;fe.useEffect(()=>{if(!y)return;if(S){k(!1);return}const W=setTimeout(()=>m($=>Math.min($+1,C.frames.length-1)),600);return()=>clearTimeout(W)},[y,f,S,C]);function N(W){k(!1),m(Math.max(0,Math.min(6,W)))}function M(){if(y){k(!1);return}S&&m(0),k(!0)}const j=f>0?C.frames[f-1]:null,U=f>0?C.gates[f-1]:C.gates[0];return u.jsxs("section",{className:"signal-panel signal-replay","aria-label":"Recorded example replay",children:[u.jsxs("div",{className:"signal-headed",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"Verified C# example"}),u.jsx("h2",{children:"Game Replay"})]}),u.jsx("span",{className:"signal-pill",children:"Recorded · not your code"})]}),u.jsxs("label",{className:"signal-example-label",children:["Example ",u.jsxs("select",{"aria-label":"Replay example",value:c,onChange:W=>{k(!1),m(0),d(Number(W.target.value))},children:[u.jsx("option",{value:0,children:"Successful relay"}),u.jsx("option",{value:1,children:"Unsuccessful relay"})]})]}),u.jsx("div",{className:"signal-board-wrap",children:u.jsxs("svg",{className:"signal-board",viewBox:"0 160 1920 780",role:"img","aria-label":"Signal Relay board, turn "+f+", drone in lane "+w.lane,children:[u.jsx("rect",{x:"0",y:"160",width:"1920",height:"780",rx:"60",fill:"#182432"}),[0,1,2].map(W=>u.jsxs("g",{children:[u.jsx("rect",{x:"95",y:cc(W)-70,width:"1700",height:"140",rx:"30",fill:"#294153"}),u.jsxs("text",{x:"100",y:cc(W)-86,fill:"#dbeafe",fontSize:"37",fontWeight:"600",children:["LANE ",W]})]},W)),C.gates.map((W,$)=>u.jsxs("g",{opacity:f>$+1?.64:1,children:[u.jsx("circle",{cx:Rd($+1),cy:cc(W.beacon),r:"38",fill:"#38d9a9"}),u.jsx("rect",{x:Rd($+1)-36,y:cc(W.jammer)-36,width:"72",height:"72",rx:"10",fill:"#ef4444"}),u.jsx("text",{x:Rd($+1),y:"901",fill:"#cbd5e1",fontSize:"34",textAnchor:"middle",children:$+1})]},$)),u.jsx("circle",{"data-testid":"relay-drone",className:"signal-drone",cx:Rd(f),cy:cc(w.lane),r:"58",stroke:"#dbeafe",strokeWidth:"7",fill:"#60a5fa"})]})}),u.jsxs("div",{className:"signal-legend",children:[u.jsxs("span",{children:[u.jsx("i",{className:"drone"})," Drone"]}),u.jsxs("span",{children:[u.jsx("i",{className:"beacon"})," Signal"]}),u.jsxs("span",{children:[u.jsx("i",{className:"jammer"})," Jammer"]})]}),u.jsxs("div",{className:"signal-stats","aria-live":"polite",children:[u.jsxs("span",{children:["Turn ",u.jsxs("strong",{"data-testid":"relay-turn",children:[f,"/6"]})]}),u.jsxs("span",{children:["Signals ",u.jsxs("strong",{"data-testid":"relay-signals",children:[w.collected,"/4"]})]}),u.jsx("span",{className:S?C.score?"signal-win":"signal-loss":"",children:S?C.score?"Relay complete":"Not enough signals":"In progress"})]}),u.jsxs("div",{className:"signal-controls",children:[u.jsx("button",{type:"button",className:"btn",title:"Restart replay","aria-label":"Restart replay",onClick:()=>N(0),children:u.jsx(Pv,{size:16})}),u.jsx("button",{type:"button",className:"btn","aria-label":"Previous frame",disabled:f===0,onClick:()=>N(f-1),children:u.jsx(Av,{size:16})}),u.jsxs("button",{type:"button",className:"btn primary",onClick:M,children:[y?u.jsx(Tv,{size:16}):u.jsx(Nv,{size:16})," ",y?"Pause example":"Play example"]}),u.jsx("button",{type:"button",className:"btn","aria-label":"Next frame",disabled:S,onClick:()=>N(f+1),children:u.jsx(Rv,{size:16})}),u.jsx("input",{type:"range",min:"0",max:"6",step:"1","aria-label":"Replay frame",value:f,onChange:W=>N(Number(W.target.value))})]}),u.jsxs("div",{className:"signal-turn-info",children:[u.jsx("strong",{children:f===0?"Ready for turn 1":"Turn "+f+" decision: "+w.move}),u.jsx("span",{children:f===0?"Starting in lane 1.":"Lane "+j.lane+" → "+w.lane+" · Beacon "+U.beacon+" · Jammer "+U.jammer}),u.jsx("code",{children:f===0?[1,U.beacon,U.jammer,0,6].join(" "):[j.lane,U.beacon,U.jammer,j.collected,7-f].join(" ")}),u.jsx("small",{children:"Input read by the example bot"})]})]})}function x1({data:l,onBack:c}){const[d,f]=fe.useState("solve"),[m,y]=fe.useState(0),[k,C]=Rn(f1,l.starter),w=typeof k=="string"?k:l.starter;return u.jsxs("div",{className:"challenge-detail-page signal-page","data-course":"game-programming",children:[u.jsxs("div",{className:"challenge-breadcrumb",children:[u.jsxs("button",{onClick:c,children:[u.jsx(kh,{size:16})," Challenge Bank"]}),u.jsx("span",{children:"/"}),u.jsx("span",{children:"Signal Relay"})]}),u.jsxs("header",{className:"challenge-detail-heading signal-heading",children:[u.jsx("div",{className:"eyebrow",children:"Game Programming & Design · C# · Practice only"}),u.jsx("h1",{children:"Signal Relay"}),u.jsx("p",{children:"Collect four signals in six turns. Guide the drone with C# conditional logic and avoid the jammers."}),u.jsx("div",{className:"signal-pilot-notice",role:"note",children:"Replay preview: edit and save a local draft, then explore recorded examples. Running your own code and official submissions are not enabled yet."})]}),u.jsxs("div",{className:"signal-workspace",children:[u.jsxs("div",{className:"signal-left",children:[u.jsxs("section",{className:"signal-panel signal-instructions",children:[u.jsxs("div",{className:"pane-header",children:[u.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(S=>u.jsx("button",{role:"tab","aria-selected":d===S,className:d===S?"active":"",onClick:()=>f(S),children:S==="solve"?"Solve":"Learn"},S))}),u.jsx("span",{className:"challenge-points",children:"No official points"})]}),u.jsxs("div",{className:"signal-copy",role:"tabpanel",children:[d==="solve"?u.jsxs(u.Fragment,{children:[u.jsx("h2",{children:"Mission"}),u.jsx("p",{children:"Write the ChooseMove method to collect at least four signals without leaving the three lanes or hitting a jammer."}),u.jsx("h3",{children:"Inputs"}),u.jsxs("dl",{children:[u.jsx("dt",{children:"lane"}),u.jsx("dd",{children:"Current lane (0–2)"}),u.jsx("dt",{children:"beacon"}),u.jsx("dd",{children:"Signal lane (0–2)"}),u.jsx("dt",{children:"jammer"}),u.jsx("dd",{children:"Danger lane (0–2)"}),u.jsx("dt",{children:"collected"}),u.jsx("dd",{children:"Signals already collected"}),u.jsx("dt",{children:"roundsLeft"}),u.jsx("dd",{children:"Turns remaining, including this turn"})]}),u.jsx("h3",{children:"Return One Action"}),u.jsxs("div",{className:"signal-moves",children:[u.jsxs("div",{children:[u.jsx("code",{children:"LEFT"}),u.jsx("span",{children:"Lane − 1"})]}),u.jsxs("div",{children:[u.jsx("code",{children:"HOLD"}),u.jsx("span",{children:"Stay"})]}),u.jsxs("div",{children:[u.jsx("code",{children:"RIGHT"}),u.jsx("span",{children:"Lane + 1"})]})]}),u.jsx("p",{children:"Use the recorded replay to trace game state. The Java referee owns the actual rules and score; this preview does not execute your draft."})]}):u.jsxs(u.Fragment,{children:[u.jsx("h2",{children:Id[m].title}),u.jsx("p",{children:Id[m].body}),u.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[m>0&&u.jsx("button",{className:"step-link previous",onClick:()=>y(S=>S-1),children:"Previous"}),u.jsxs("span",{children:["Step ",m+1," of ",Id.length]}),m<Id.length-1&&u.jsx("button",{className:"step-link next",onClick:()=>y(S=>S+1),children:"Next"})]})]}),u.jsxs("p",{className:"signal-attribution",children:["Original Playground game. Example runs generated with ",u.jsx("a",{href:"https://github.com/CodinGame/codingame-game-engine",target:"_blank",rel:"noreferrer",children:"CodinGame SDK 4.6.0"})," (",u.jsx("a",{href:"https://creativecommons.org/licenses/by-nc/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY-NC 4.0"}),"). Noncommercial educational practice."]})]})]}),u.jsxs("section",{className:"signal-panel signal-editor","aria-label":"C# draft editor",children:[u.jsxs("div",{className:"signal-headed",children:[u.jsxs("div",{children:[u.jsx("div",{className:"eyebrow",children:"C#"}),u.jsx("h2",{children:"Bot.cs"})]}),u.jsx("span",{className:"signal-pill",children:"Local draft"})]}),u.jsx("div",{className:"signal-code-box",children:u.jsx(Wh,{language:"csharp",value:w,onChange:C})}),u.jsxs("div",{className:"signal-editor-controls",children:[u.jsxs("button",{className:"btn",onClick:()=>{(w===l.starter||window.confirm("Reset this local draft to the starter?"))&&C(l.starter)},children:[u.jsx(Zd,{size:15})," Reset starter"]}),u.jsx("button",{className:"btn primary",disabled:!0,children:"Run your code (not enabled)"}),u.jsx("button",{className:"btn",disabled:!0,children:"Submit (not enabled)"})]}),u.jsx("p",{className:"signal-hint",children:"Your draft stays in this browser. The examples are independent of your edits."})]})]}),u.jsx(v1,{data:l})]})]})}function b1(){var D;const[l,c]=fe.useState(()=>Td()),[d,f]=Rn("designlab:course","computer-science-1"),[m,y]=Rn("designlab:theme","dark"),[k,C]=Rn("designlab:course-colors",{}),[w,S]=Rn("designlab:sidebar",!0);Rn("designlab:completed-lessons",[]);const[N,M]=fe.useState({status:"loading",grades:[],weeklyPoints:[]}),j=N.grades,U=[],W=Oy([],j),[$,Z]=fe.useState({}),[A,F]=fe.useState({}),[B,K]=fe.useState(!0),q=fe.useMemo(()=>as.filter(z=>z.id==="computer-science-1").map(z=>{if(z.id==="computer-science-1")return Jy(z,$[z.id]);if(z.id==="test-prep")return z;if(z.id==="capstone")return{...z,units:[],lessons:[],lessonRecords:{},publishedContent:!1,projects:[]};const O=$[z.id];return O?{...z,...O,publishedContent:!0}:{...z,units:[],lessons:[],lessonRecords:{},projects:[],contentLoadingError:A[z.id]||null}}),[$,A]),[ue,J]=fe.useState(null);fe.useEffect(()=>{const z=new AbortController;return g1({signal:z.signal}).then(O=>{z.signal.aborted||J(O)}),()=>z.abort()},[]);const le=fe.useMemo(()=>{const z=Xy($["computer-science-1"]),O=y1(ue);return O&&!z.some(X=>X.id===O.id)?[...z,O].sort((X,be)=>X.title.localeCompare(be.title)):z},[$,ue]);fe.useEffect(()=>{let z=!0;return Gy().then(O=>{z&&M(O)}).catch(()=>{z&&M({status:"unavailable",grades:[],weeklyPoints:[],message:"Account lookup unavailable. No production records were changed."})}),()=>{z=!1}},[]),fe.useEffect(()=>{const z=new AbortController;let O=!0;const X=["computer-science-1"];return Promise.all(X.map(async be=>{try{return{courseId:be,data:be==="computer-science-1"?await Vy({signal:z.signal}):await Uy(be,{signal:z.signal})}}catch(Te){return{courseId:be,error:String((Te==null?void 0:Te.message)||Te)}}})).then(be=>{if(!O)return;const Te={},Ue={};for(const Ne of be)Ne.data?Te[Ne.courseId]=Ne.data:Ue[Ne.courseId]=Ne.error;Z(Te),F(Ue),K(!1)}),()=>{O=!1,z.abort()}},[]),fe.useEffect(()=>{c(Td(window.location.pathname,q,le==null?void 0:le.map(z=>z.id)))},[q,le]),Rn("designlab:students",oh);const[Ce,Se]=Rn("designlab:journal-submissions",py);fe.useEffect(()=>{document.documentElement.dataset.theme=m},[m]),fe.useEffect(()=>{Ey(k,as)},[k]);function oe(z,O){!as.some(X=>X.id===z)||!Vd(O)||C(X=>({...X&&typeof X=="object"?X:{},[z]:O.toUpperCase()}))}function Fe(z){C(O=>{const X={...O&&typeof O=="object"?O:{}};return delete X[z],X})}fe.useEffect(()=>{var O;l.page==="course"&&f(l.courseId);const z=l.page==="course"?(O=Cr(l.courseId))==null?void 0:O.label:l.page==="admin"?"Admin Dashboard":l.page==="teacher"?"Teacher Dashboard":l.page==="grades"?"Grades":l.page==="journals"?"Weekly Journals":l.page==="challenges"?"Challenge Bank":l.page==="challenge"?"Coding Challenge":"Your Playgrounds";document.title=`${z||"Playground"} | Ms. Whitby's Playground — React Lab`},[l.page,l.courseId,f]),fe.useEffect(()=>{const z=()=>c(Td(window.location.pathname,q,le==null?void 0:le.map(O=>O.id)));return window.addEventListener("popstate",z),window.addEventListener("hashchange",z),()=>{window.removeEventListener("popstate",z),window.removeEventListener("hashchange",z)}},[q,le]);const ne=fe.useCallback(z=>{window.location.pathname!==z&&window.history.pushState({},"",z),c(Td(window.location.pathname,q,le==null?void 0:le.map(O=>O.id))),window.scrollTo({top:0,behavior:"auto"})},[q,le]);function we(z,O){if(!z)return ne(tu());f(z),ne(mc(z,O))}function P(z,O,X=null){ne(Om(z,O,X))}function ee(z){z==="teacher"?ne(xf()):z==="admin"?ne(iv()):z==="journals"?ne(sv()):z==="grades"?ne(av()):z==="challenges"?ne(al()):z==="course"?we(l.page==="course"?l.courseId:d):ne(tu())}const Q=l.page,L=l.courseId||d;return u.jsxs("div",{className:"app-shell",children:[u.jsx(Mv,{sidebarOpen:w,onToggleSidebar:()=>S(!w),onHome:()=>ne(tu()),theme:m,setTheme:y,readOnlyMode:sl,accountLabel:(D=N.user)==null?void 0:D.handle}),u.jsxs("div",{className:ga("app-layout",!w&&"sidebar-closed"),children:[u.jsx(Fv,{open:w,page:Q,courseId:L,lessonId:l.page==="course"?l.lessonId:null,setPage:ee,openCourse:we,completedLessons:W,assignments:U,grades:j,availableCourses:q,readOnlyMode:sl,onOpenProject:P}),u.jsxs("main",{className:"main-panel",children:[u.jsxs("section",{className:"cs1-integration-notice",role:"status",children:[u.jsx("strong",{children:"Computer Science I · read-only integration test"}),u.jsx("span",{children:N.status==="loading"?"Checking your existing Playground session…":N.status==="signed-in"?"Signed in as "+N.user.handle+" · Your own verified grades are shown.":N.status==="signed-out"?"Sign in on the current Playground to view your existing results.":N.message||"Could not verify your existing session."}),u.jsx("a",{href:"/playground/",children:"Open current Playground"})]}),["home","course","grades","teacher","admin","challenges","challenge"].includes(Q)?Q==="home"?u.jsx(qv,{availableCourses:q,completedLessons:W,openCourse:we,openTeacher:()=>ne(xf()),openChallenges:()=>ne(al()),readOnlyMode:sl}):Q==="course"?u.jsx(O0,{courseId:l.courseId,lessonId:l.lessonId,projectId:l.projectId,projectStepId:l.stepId,availableCourses:q,openCourse:we,openProject:P,openChallenges:z=>ne(al(z)),completedLessons:W,assignments:U,grades:j,readOnlyMode:sl,onToggleLessonComplete:void 0,courseColors:k,onSetCourseColor:oe,onResetCourseColor:Fe},l.courseId):Q==="grades"?u.jsx(c1,{grades:j,assignments:U,completedLessons:W,readOnlyMode:sl,weeklyPoints:N.weeklyPoints,accountStatus:N.status}):Q==="challenges"?u.jsx(d1,{grades:j,filterCourse:l.filterCourse,onSelect:z=>ne(wh(z)),onBrowseCourse:z=>ne(al(z)),catalog:le,pythonOnly:sl,graphicalPilot:!!ue,loading:B,error:A["computer-science-1"]}):Q==="challenge"?ue&&l.challengeId===bc&&(le!=null&&le.some(z=>z.id===bc&&z.source==="signal-relay-pilot"))?u.jsx(x1,{data:ue,onBack:()=>ne(al())},l.challengeId):u.jsx(h1,{challengeId:l.challengeId,grades:j,onBack:()=>{var z;return ne(((z=le==null?void 0:le.find(O=>O.id===l.challengeId))==null?void 0:z.kind)==="lesson"?mc("computer-science-1"):al())},publishedChallenge:le==null?void 0:le.find(z=>z.id===l.challengeId),pythonOnly:sl},l.challengeId):Q==="journals"?u.jsx(Sw,{submissions:Ce,setSubmissions:Se}):Q==="teacher"?u.jsx(iw,{}):Q==="admin"?u.jsx(ww,{}):B?u.jsxs("div",{className:"main-content route-not-found",role:"status",children:[u.jsx("h1",{children:"Loading published course materials…"}),u.jsx("p",{children:"The lesson and project links will appear once the course catalogs are loaded."})]}):u.jsxs("div",{className:"main-content route-not-found",children:[u.jsx("div",{className:"eyebrow",children:"Link not found"}),u.jsx("h1",{children:"That playground page doesn't exist."}),u.jsx("p",{children:"Check the link or return to the list of playgrounds."}),u.jsx("button",{className:"btn primary",onClick:()=>ne(tu()),children:"See all playgrounds"})]}):u.jsxs("div",{className:"main-content",children:[u.jsx("h1",{children:"Not enabled in this test build"}),u.jsx("p",{children:"Teacher tools, journals, challenges, and submissions remain in the current Playground until their permissions and data are integrated."}),u.jsx("a",{href:"/playground/",children:"Return to current Playground"})]})]})]}),u.jsx(Wv,{})]})}ay.createRoot(document.getElementById("root")).render(u.jsx(ey.StrictMode,{children:u.jsx(b1,{})}));
