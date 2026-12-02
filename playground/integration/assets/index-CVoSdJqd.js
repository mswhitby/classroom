var fy=Object.defineProperty;var my=(l,u,d)=>u in l?fy(l,u,{enumerable:!0,configurable:!0,writable:!0,value:d}):l[u]=d;var an=(l,u,d)=>my(l,typeof u!="symbol"?u+"":u,d);(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))h(m);new MutationObserver(m=>{for(const g of m)if(g.type==="childList")for(const _ of g.addedNodes)_.tagName==="LINK"&&_.rel==="modulepreload"&&h(_)}).observe(document,{childList:!0,subtree:!0});function d(m){const g={};return m.integrity&&(g.integrity=m.integrity),m.referrerPolicy&&(g.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?g.credentials="include":m.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function h(m){if(m.ep)return;m.ep=!0;const g=d(m);fetch(m.href,g)}})();function $m(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Hp={exports:{}},Zu={},Bp={exports:{}},Et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hf;function gy(){if(hf)return Et;hf=1;var l=Symbol.for("react.element"),u=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),h=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),_=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),I=Symbol.iterator;function j(z){return z===null||typeof z!="object"?null:(z=I&&z[I]||z["@@iterator"],typeof z=="function"?z:null)}var G={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B=Object.assign,$={};function U(z,Q,we){this.props=z,this.context=Q,this.refs=$,this.updater=we||G}U.prototype.isReactComponent={},U.prototype.setState=function(z,Q){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,Q,"setState")},U.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function N(){}N.prototype=U.prototype;function E(z,Q,we){this.props=z,this.context=Q,this.refs=$,this.updater=we||G}var A=E.prototype=new N;A.constructor=E,B(A,U.prototype),A.isPureReactComponent=!0;var W=Array.isArray,H=Object.prototype.hasOwnProperty,se={current:null},Y={key:!0,ref:!0,__self:!0,__source:!0};function re(z,Q,we){var je,Ue={},Ne=null,Oe=null;if(Q!=null)for(je in Q.ref!==void 0&&(Oe=Q.ref),Q.key!==void 0&&(Ne=""+Q.key),Q)H.call(Q,je)&&!Y.hasOwnProperty(je)&&(Ue[je]=Q[je]);var $e=arguments.length-2;if($e===1)Ue.children=we;else if(1<$e){for(var Ie=Array($e),nt=0;nt<$e;nt++)Ie[nt]=arguments[nt+2];Ue.children=Ie}if(z&&z.defaultProps)for(je in $e=z.defaultProps,$e)Ue[je]===void 0&&(Ue[je]=$e[je]);return{$$typeof:l,type:z,key:Ne,ref:Oe,props:Ue,_owner:se.current}}function ye(z,Q){return{$$typeof:l,type:z.type,key:Q,ref:z.ref,props:z.props,_owner:z._owner}}function ke(z){return typeof z=="object"&&z!==null&&z.$$typeof===l}function ue(z){var Q={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(we){return Q[we]})}var Me=/\/+/g;function ee(z,Q){return typeof z=="object"&&z!==null&&z.key!=null?ue(""+z.key):Q.toString(36)}function Se(z,Q,we,je,Ue){var Ne=typeof z;(Ne==="undefined"||Ne==="boolean")&&(z=null);var Oe=!1;if(z===null)Oe=!0;else switch(Ne){case"string":case"number":Oe=!0;break;case"object":switch(z.$$typeof){case l:case u:Oe=!0}}if(Oe)return Oe=z,Ue=Ue(Oe),z=je===""?"."+ee(Oe,0):je,W(Ue)?(we="",z!=null&&(we=z.replace(Me,"$&/")+"/"),Se(Ue,Q,we,"",function(nt){return nt})):Ue!=null&&(ke(Ue)&&(Ue=ye(Ue,we+(!Ue.key||Oe&&Oe.key===Ue.key?"":(""+Ue.key).replace(Me,"$&/")+"/")+z)),Q.push(Ue)),1;if(Oe=0,je=je===""?".":je+":",W(z))for(var $e=0;$e<z.length;$e++){Ne=z[$e];var Ie=je+ee(Ne,$e);Oe+=Se(Ne,Q,we,Ie,Ue)}else if(Ie=j(z),typeof Ie=="function")for(z=Ie.call(z),$e=0;!(Ne=z.next()).done;)Ne=Ne.value,Ie=je+ee(Ne,$e++),Oe+=Se(Ne,Q,we,Ie,Ue);else if(Ne==="object")throw Q=String(z),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Oe}function R(z,Q,we){if(z==null)return z;var je=[],Ue=0;return Se(z,je,"","",function(Ne){return Q.call(we,Ne,Ue++)}),je}function te(z){if(z._status===-1){var Q=z._result;Q=Q(),Q.then(function(we){(z._status===0||z._status===-1)&&(z._status=1,z._result=we)},function(we){(z._status===0||z._status===-1)&&(z._status=2,z._result=we)}),z._status===-1&&(z._status=0,z._result=Q)}if(z._status===1)return z._result.default;throw z._result}var Z={current:null},O={transition:null},F={ReactCurrentDispatcher:Z,ReactCurrentBatchConfig:O,ReactCurrentOwner:se};function q(){throw Error("act(...) is not supported in production builds of React.")}return Et.Children={map:R,forEach:function(z,Q,we){R(z,function(){Q.apply(this,arguments)},we)},count:function(z){var Q=0;return R(z,function(){Q++}),Q},toArray:function(z){return R(z,function(Q){return Q})||[]},only:function(z){if(!ke(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Et.Component=U,Et.Fragment=d,Et.Profiler=m,Et.PureComponent=E,Et.StrictMode=h,Et.Suspense=x,Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,Et.act=q,Et.cloneElement=function(z,Q,we){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var je=B({},z.props),Ue=z.key,Ne=z.ref,Oe=z._owner;if(Q!=null){if(Q.ref!==void 0&&(Ne=Q.ref,Oe=se.current),Q.key!==void 0&&(Ue=""+Q.key),z.type&&z.type.defaultProps)var $e=z.type.defaultProps;for(Ie in Q)H.call(Q,Ie)&&!Y.hasOwnProperty(Ie)&&(je[Ie]=Q[Ie]===void 0&&$e!==void 0?$e[Ie]:Q[Ie])}var Ie=arguments.length-2;if(Ie===1)je.children=we;else if(1<Ie){$e=Array(Ie);for(var nt=0;nt<Ie;nt++)$e[nt]=arguments[nt+2];je.children=$e}return{$$typeof:l,type:z.type,key:Ue,ref:Ne,props:je,_owner:Oe}},Et.createContext=function(z){return z={$$typeof:_,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:g,_context:z},z.Consumer=z},Et.createElement=re,Et.createFactory=function(z){var Q=re.bind(null,z);return Q.type=z,Q},Et.createRef=function(){return{current:null}},Et.forwardRef=function(z){return{$$typeof:b,render:z}},Et.isValidElement=ke,Et.lazy=function(z){return{$$typeof:T,_payload:{_status:-1,_result:z},_init:te}},Et.memo=function(z,Q){return{$$typeof:k,type:z,compare:Q===void 0?null:Q}},Et.startTransition=function(z){var Q=O.transition;O.transition={};try{z()}finally{O.transition=Q}},Et.unstable_act=q,Et.useCallback=function(z,Q){return Z.current.useCallback(z,Q)},Et.useContext=function(z){return Z.current.useContext(z)},Et.useDebugValue=function(){},Et.useDeferredValue=function(z){return Z.current.useDeferredValue(z)},Et.useEffect=function(z,Q){return Z.current.useEffect(z,Q)},Et.useId=function(){return Z.current.useId()},Et.useImperativeHandle=function(z,Q,we){return Z.current.useImperativeHandle(z,Q,we)},Et.useInsertionEffect=function(z,Q){return Z.current.useInsertionEffect(z,Q)},Et.useLayoutEffect=function(z,Q){return Z.current.useLayoutEffect(z,Q)},Et.useMemo=function(z,Q){return Z.current.useMemo(z,Q)},Et.useReducer=function(z,Q,we){return Z.current.useReducer(z,Q,we)},Et.useRef=function(z){return Z.current.useRef(z)},Et.useState=function(z){return Z.current.useState(z)},Et.useSyncExternalStore=function(z,Q,we){return Z.current.useSyncExternalStore(z,Q,we)},Et.useTransition=function(){return Z.current.useTransition()},Et.version="18.3.1",Et}var ff;function Sh(){return ff||(ff=1,Bp.exports=gy()),Bp.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mf;function yy(){if(mf)return Zu;mf=1;var l=Sh(),u=Symbol.for("react.element"),d=Symbol.for("react.fragment"),h=Object.prototype.hasOwnProperty,m=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function _(b,x,k){var T,I={},j=null,G=null;k!==void 0&&(j=""+k),x.key!==void 0&&(j=""+x.key),x.ref!==void 0&&(G=x.ref);for(T in x)h.call(x,T)&&!g.hasOwnProperty(T)&&(I[T]=x[T]);if(b&&b.defaultProps)for(T in x=b.defaultProps,x)I[T]===void 0&&(I[T]=x[T]);return{$$typeof:u,type:b,key:j,ref:G,props:I,_owner:m.current}}return Zu.Fragment=d,Zu.jsx=_,Zu.jsxs=_,Zu}var gf;function vy(){return gf||(gf=1,Hp.exports=yy()),Hp.exports}var c=vy(),fe=Sh();const xy=$m(fe);var Ed={},Up={exports:{}},ai={},qp={exports:{}},$p={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yf;function by(){return yf||(yf=1,(function(l){function u(O,F){var q=O.length;O.push(F);e:for(;0<q;){var z=q-1>>>1,Q=O[z];if(0<m(Q,F))O[z]=F,O[q]=Q,q=z;else break e}}function d(O){return O.length===0?null:O[0]}function h(O){if(O.length===0)return null;var F=O[0],q=O.pop();if(q!==F){O[0]=q;e:for(var z=0,Q=O.length,we=Q>>>1;z<we;){var je=2*(z+1)-1,Ue=O[je],Ne=je+1,Oe=O[Ne];if(0>m(Ue,q))Ne<Q&&0>m(Oe,Ue)?(O[z]=Oe,O[Ne]=q,z=Ne):(O[z]=Ue,O[je]=q,z=je);else if(Ne<Q&&0>m(Oe,q))O[z]=Oe,O[Ne]=q,z=Ne;else break e}}return F}function m(O,F){var q=O.sortIndex-F.sortIndex;return q!==0?q:O.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;l.unstable_now=function(){return g.now()}}else{var _=Date,b=_.now();l.unstable_now=function(){return _.now()-b}}var x=[],k=[],T=1,I=null,j=3,G=!1,B=!1,$=!1,U=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(O){for(var F=d(k);F!==null;){if(F.callback===null)h(k);else if(F.startTime<=O)h(k),F.sortIndex=F.expirationTime,u(x,F);else break;F=d(k)}}function W(O){if($=!1,A(O),!B)if(d(x)!==null)B=!0,te(H);else{var F=d(k);F!==null&&Z(W,F.startTime-O)}}function H(O,F){B=!1,$&&($=!1,N(re),re=-1),G=!0;var q=j;try{for(A(F),I=d(x);I!==null&&(!(I.expirationTime>F)||O&&!ue());){var z=I.callback;if(typeof z=="function"){I.callback=null,j=I.priorityLevel;var Q=z(I.expirationTime<=F);F=l.unstable_now(),typeof Q=="function"?I.callback=Q:I===d(x)&&h(x),A(F)}else h(x);I=d(x)}if(I!==null)var we=!0;else{var je=d(k);je!==null&&Z(W,je.startTime-F),we=!1}return we}finally{I=null,j=q,G=!1}}var se=!1,Y=null,re=-1,ye=5,ke=-1;function ue(){return!(l.unstable_now()-ke<ye)}function Me(){if(Y!==null){var O=l.unstable_now();ke=O;var F=!0;try{F=Y(!0,O)}finally{F?ee():(se=!1,Y=null)}}else se=!1}var ee;if(typeof E=="function")ee=function(){E(Me)};else if(typeof MessageChannel<"u"){var Se=new MessageChannel,R=Se.port2;Se.port1.onmessage=Me,ee=function(){R.postMessage(null)}}else ee=function(){U(Me,0)};function te(O){Y=O,se||(se=!0,ee())}function Z(O,F){re=U(function(){O(l.unstable_now())},F)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(O){O.callback=null},l.unstable_continueExecution=function(){B||G||(B=!0,te(H))},l.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ye=0<O?Math.floor(1e3/O):5},l.unstable_getCurrentPriorityLevel=function(){return j},l.unstable_getFirstCallbackNode=function(){return d(x)},l.unstable_next=function(O){switch(j){case 1:case 2:case 3:var F=3;break;default:F=j}var q=j;j=F;try{return O()}finally{j=q}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(O,F){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var q=j;j=O;try{return F()}finally{j=q}},l.unstable_scheduleCallback=function(O,F,q){var z=l.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?z+q:z):q=z,O){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=q+Q,O={id:T++,callback:F,priorityLevel:O,startTime:q,expirationTime:Q,sortIndex:-1},q>z?(O.sortIndex=q,u(k,O),d(x)===null&&O===d(k)&&($?(N(re),re=-1):$=!0,Z(W,q-z))):(O.sortIndex=Q,u(x,O),B||G||(B=!0,te(H))),O},l.unstable_shouldYield=ue,l.unstable_wrapCallback=function(O){var F=j;return function(){var q=j;j=F;try{return O.apply(this,arguments)}finally{j=q}}}})($p)),$p}var vf;function wy(){return vf||(vf=1,qp.exports=by()),qp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xf;function ky(){if(xf)return ai;xf=1;var l=Sh(),u=wy();function d(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var h=new Set,m={};function g(t,r){_(t,r),_(t+"Capture",r)}function _(t,r){for(m[t]=r,t=0;t<r.length;t++)h.add(r[t])}var b=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,k=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},I={};function j(t){return x.call(I,t)?!0:x.call(T,t)?!1:k.test(t)?I[t]=!0:(T[t]=!0,!1)}function G(t,r,o,p){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return p?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function B(t,r,o,p){if(r===null||typeof r>"u"||G(t,r,o,p))return!0;if(p)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function $(t,r,o,p,y,w,M){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=p,this.attributeNamespace=y,this.mustUseProperty=o,this.propertyName=t,this.type=r,this.sanitizeURL=w,this.removeEmptyString=M}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){U[t]=new $(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];U[r]=new $(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){U[t]=new $(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){U[t]=new $(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){U[t]=new $(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){U[t]=new $(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){U[t]=new $(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){U[t]=new $(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){U[t]=new $(t,5,!1,t.toLowerCase(),null,!1,!1)});var N=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(N,E);U[r]=new $(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(N,E);U[r]=new $(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(N,E);U[r]=new $(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){U[t]=new $(t,1,!1,t.toLowerCase(),null,!1,!1)}),U.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){U[t]=new $(t,1,!1,t.toLowerCase(),null,!0,!0)});function A(t,r,o,p){var y=U.hasOwnProperty(r)?U[r]:null;(y!==null?y.type!==0:p||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(B(r,o,y,p)&&(o=null),p||y===null?j(r)&&(o===null?t.removeAttribute(r):t.setAttribute(r,""+o)):y.mustUseProperty?t[y.propertyName]=o===null?y.type===3?!1:"":o:(r=y.attributeName,p=y.attributeNamespace,o===null?t.removeAttribute(r):(y=y.type,o=y===3||y===4&&o===!0?"":""+o,p?t.setAttributeNS(p,r,o):t.setAttribute(r,o))))}var W=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),se=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),re=Symbol.for("react.strict_mode"),ye=Symbol.for("react.profiler"),ke=Symbol.for("react.provider"),ue=Symbol.for("react.context"),Me=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),Se=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),Z=Symbol.for("react.offscreen"),O=Symbol.iterator;function F(t){return t===null||typeof t!="object"?null:(t=O&&t[O]||t["@@iterator"],typeof t=="function"?t:null)}var q=Object.assign,z;function Q(t){if(z===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);z=r&&r[1]||""}return`
`+z+t}var we=!1;function je(t,r){if(!t||we)return"";we=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ve){var p=ve}Reflect.construct(t,[],r)}else{try{r.call()}catch(ve){p=ve}t.call(r.prototype)}else{try{throw Error()}catch(ve){p=ve}t()}}catch(ve){if(ve&&p&&typeof ve.stack=="string"){for(var y=ve.stack.split(`
`),w=p.stack.split(`
`),M=y.length-1,X=w.length-1;1<=M&&0<=X&&y[M]!==w[X];)X--;for(;1<=M&&0<=X;M--,X--)if(y[M]!==w[X]){if(M!==1||X!==1)do if(M--,X--,0>X||y[M]!==w[X]){var ne=`
`+y[M].replace(" at new "," at ");return t.displayName&&ne.includes("<anonymous>")&&(ne=ne.replace("<anonymous>",t.displayName)),ne}while(1<=M&&0<=X);break}}}finally{we=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?Q(t):""}function Ue(t){switch(t.tag){case 5:return Q(t.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return t=je(t.type,!1),t;case 11:return t=je(t.type.render,!1),t;case 1:return t=je(t.type,!0),t;default:return""}}function Ne(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case se:return"Portal";case ye:return"Profiler";case re:return"StrictMode";case ee:return"Suspense";case Se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ue:return(t.displayName||"Context")+".Consumer";case ke:return(t._context.displayName||"Context")+".Provider";case Me:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case R:return r=t.displayName||null,r!==null?r:Ne(t.type)||"Memo";case te:r=t._payload,t=t._init;try{return Ne(t(r))}catch{}}return null}function Oe(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ne(r);case 8:return r===re?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function $e(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function nt(t){var r=Ie(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),p=""+t[r];if(!t.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var y=o.get,w=o.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return y.call(this)},set:function(M){p=""+M,w.call(this,M)}}),Object.defineProperty(t,r,{enumerable:o.enumerable}),{getValue:function(){return p},setValue:function(M){p=""+M},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Ve(t){t._valueTracker||(t._valueTracker=nt(t))}function zt(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var o=r.getValue(),p="";return t&&(p=Ie(t)?t.checked?"true":"false":t.value),t=p,t!==o?(r.setValue(t),!0):!1}function Kt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Bt(t,r){var o=r.checked;return q({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function on(t,r){var o=r.defaultValue==null?"":r.defaultValue,p=r.checked!=null?r.checked:r.defaultChecked;o=$e(r.value!=null?r.value:o),t._wrapperState={initialChecked:p,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function kt(t,r){r=r.checked,r!=null&&A(t,"checked",r,!1)}function lt(t,r){kt(t,r);var o=$e(r.value),p=r.type;if(o!=null)p==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(p==="submit"||p==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?Xe(t,r.type,o):r.hasOwnProperty("defaultValue")&&Xe(t,r.type,$e(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function at(t,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var p=r.type;if(!(p!=="submit"&&p!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,o||r===t.value||(t.value=r),t.defaultValue=r}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Xe(t,r,o){(r!=="number"||Kt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var We=Array.isArray;function Ke(t,r,o,p){if(t=t.options,r){r={};for(var y=0;y<o.length;y++)r["$"+o[y]]=!0;for(o=0;o<t.length;o++)y=r.hasOwnProperty("$"+t[o].value),t[o].selected!==y&&(t[o].selected=y),y&&p&&(t[o].defaultSelected=!0)}else{for(o=""+$e(o),r=null,y=0;y<t.length;y++){if(t[y].value===o){t[y].selected=!0,p&&(t[y].defaultSelected=!0);return}r!==null||t[y].disabled||(r=t[y])}r!==null&&(r.selected=!0)}}function ce(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(d(91));return q({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Te(t,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(d(92));if(We(o)){if(1<o.length)throw Error(d(93));o=o[0]}r=o}r==null&&(r=""),o=r}t._wrapperState={initialValue:$e(o)}}function ge(t,r){var o=$e(r.value),p=$e(r.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),r.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),p!=null&&(t.defaultValue=""+p)}function pt(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function Ge(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ut(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?Ge(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tt,Ct=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,p,y){MSApp.execUnsafeLocalFunction(function(){return t(r,o,p,y)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(tt=tt||document.createElement("div"),tt.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=tt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function yt(t,r){if(r){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=r;return}}t.textContent=r}var $t={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jn=["Webkit","ms","Moz","O"];Object.keys($t).forEach(function(t){jn.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),$t[r]=$t[t]})});function Zn(t,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||$t.hasOwnProperty(t)&&$t[t]?(""+r).trim():r+"px"}function Rr(t,r){t=t.style;for(var o in r)if(r.hasOwnProperty(o)){var p=o.indexOf("--")===0,y=Zn(o,r[o],p);o==="float"&&(o="cssFloat"),p?t.setProperty(o,y):t[o]=y}}var Ir=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wi(t,r){if(r){if(Ir[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(d(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(d(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(d(61))}if(r.style!=null&&typeof r.style!="object")throw Error(d(62))}}function St(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Or=null;function it(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fr=null,en=null,Dt=null;function Yt(t){if(t=fn(t)){if(typeof fr!="function")throw Error(d(280));var r=t.stateNode;r&&(r=bn(r),fr(t.stateNode,t.type,r))}}function er(t){en?Dt?Dt.push(t):Dt=[t]:en=t}function In(){if(en){var t=en,r=Dt;if(Dt=en=null,Yt(t),r)for(t=0;t<r.length;t++)Yt(r[t])}}function yn(t,r){return t(r)}function Jt(){}var mr=!1;function ln(t,r,o){if(mr)return t(r,o);mr=!0;try{return yn(t,r,o)}finally{mr=!1,(en!==null||Dt!==null)&&(Jt(),In())}}function gr(t,r){var o=t.stateNode;if(o===null)return null;var p=bn(o);if(p===null)return null;o=p[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(p=!p.disabled)||(t=t.type,p=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!p;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(d(231,r,typeof o));return o}var ki=!1;if(b)try{var Kn={};Object.defineProperty(Kn,"passive",{get:function(){ki=!0}}),window.addEventListener("test",Kn,Kn),window.removeEventListener("test",Kn,Kn)}catch{ki=!1}function wa(t,r,o,p,y,w,M,X,ne){var ve=Array.prototype.slice.call(arguments,3);try{r.apply(o,ve)}catch(Re){this.onError(Re)}}var Dr=!1,Yr=null,Mr=!1,vn=null,On={onError:function(t){Dr=!0,Yr=t}};function Vr(t,r,o,p,y,w,M,X,ne){Dr=!1,Yr=null,wa.apply(On,arguments)}function Fs(t,r,o,p,y,w,M,X,ne){if(Vr.apply(this,arguments),Dr){if(Dr){var ve=Yr;Dr=!1,Yr=null}else throw Error(d(198));Mr||(Mr=!0,vn=ve)}}function Dn(t){var r=t,o=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(o=r.return),t=r.return;while(t)}return r.tag===3?o:null}function ka(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function oi(t){if(Dn(t)!==t)throw Error(d(188))}function zr(t){var r=t.alternate;if(!r){if(r=Dn(t),r===null)throw Error(d(188));return r!==t?null:t}for(var o=t,p=r;;){var y=o.return;if(y===null)break;var w=y.alternate;if(w===null){if(p=y.return,p!==null){o=p;continue}break}if(y.child===w.child){for(w=y.child;w;){if(w===o)return oi(y),t;if(w===p)return oi(y),r;w=w.sibling}throw Error(d(188))}if(o.return!==p.return)o=y,p=w;else{for(var M=!1,X=y.child;X;){if(X===o){M=!0,o=y,p=w;break}if(X===p){M=!0,p=y,o=w;break}X=X.sibling}if(!M){for(X=w.child;X;){if(X===o){M=!0,o=w,p=y;break}if(X===p){M=!0,p=w,o=y;break}X=X.sibling}if(!M)throw Error(d(189))}}if(o.alternate!==p)throw Error(d(190))}if(o.tag!==3)throw Error(d(188));return o.stateNode.current===o?t:r}function sr(t){return t=zr(t),t!==null?Si(t):null}function Si(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=Si(t);if(r!==null)return r;t=t.sibling}return null}var Wi=u.unstable_scheduleCallback,jr=u.unstable_cancelCallback,_i=u.unstable_shouldYield,us=u.unstable_requestPaint,mt=u.unstable_now,li=u.unstable_getCurrentPriorityLevel,Fr=u.unstable_ImmediatePriority,Xt=u.unstable_UserBlockingPriority,Qe=u.unstable_NormalPriority,Nr=u.unstable_LowPriority,Hi=u.unstable_IdlePriority,Mn=null,P=null;function V(t){if(P&&typeof P.onCommitFiberRoot=="function")try{P.onCommitFiberRoot(Mn,t,void 0,(t.current.flags&128)===128)}catch{}}var be=Math.clz32?Math.clz32:qe,Le=Math.log,he=Math.LN2;function qe(t){return t>>>=0,t===0?32:31-(Le(t)/he|0)|0}var Tt=64,Ut=4194304;function hn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Wr(t,r){var o=t.pendingLanes;if(o===0)return 0;var p=0,y=t.suspendedLanes,w=t.pingedLanes,M=o&268435455;if(M!==0){var X=M&~y;X!==0?p=hn(X):(w&=M,w!==0&&(p=hn(w)))}else M=o&~y,M!==0?p=hn(M):w!==0&&(p=hn(w));if(p===0)return 0;if(r!==0&&r!==p&&(r&y)===0&&(y=p&-p,w=r&-r,y>=w||y===16&&(w&4194240)!==0))return r;if((p&4)!==0&&(p|=o&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=p;0<r;)o=31-be(r),y=1<<o,p|=t[o],r&=~y;return p}function cs(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(t,r){for(var o=t.suspendedLanes,p=t.pingedLanes,y=t.expirationTimes,w=t.pendingLanes;0<w;){var M=31-be(w),X=1<<M,ne=y[M];ne===-1?((X&o)===0||(X&p)!==0)&&(y[M]=cs(X,r)):ne<=r&&(t.expiredLanes|=X),w&=~X}}function go(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function yo(){var t=Tt;return Tt<<=1,(Tt&4194240)===0&&(Tt=64),t}function ds(t){for(var r=[],o=0;31>o;o++)r.push(t);return r}function tr(t,r,o){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-be(r),t[r]=o}function Sa(t,r){var o=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var p=t.eventTimes;for(t=t.expirationTimes;0<o;){var y=31-be(o),w=1<<y;r[y]=0,p[y]=-1,t[y]=-1,o&=~w}}function Ws(t,r){var o=t.entangledLanes|=r;for(t=t.entanglements;o;){var p=31-be(o),y=1<<p;y&r|t[p]&r&&(t[p]|=r),o&=~y}}var Lt=0;function _a(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var vo,ps,Ca,xo,Ta,Bi=!1,Ui=[],Jr=null,ui=null,Yn=null,Hs=new Map,qi=new Map,ar=[],hs="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $i(t,r){switch(t){case"focusin":case"focusout":Jr=null;break;case"dragenter":case"dragleave":ui=null;break;case"mouseover":case"mouseout":Yn=null;break;case"pointerover":case"pointerout":Hs.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":qi.delete(r.pointerId)}}function ci(t,r,o,p,y,w){return t===null||t.nativeEvent!==w?(t={blockedOn:r,domEventName:o,eventSystemFlags:p,nativeEvent:w,targetContainers:[y]},r!==null&&(r=fn(r),r!==null&&ps(r)),t):(t.eventSystemFlags|=p,r=t.targetContainers,y!==null&&r.indexOf(y)===-1&&r.push(y),t)}function Xr(t,r,o,p,y){switch(r){case"focusin":return Jr=ci(Jr,t,r,o,p,y),!0;case"dragenter":return ui=ci(ui,t,r,o,p,y),!0;case"mouseover":return Yn=ci(Yn,t,r,o,p,y),!0;case"pointerover":var w=y.pointerId;return Hs.set(w,ci(Hs.get(w)||null,t,r,o,p,y)),!0;case"gotpointercapture":return w=y.pointerId,qi.set(w,ci(qi.get(w)||null,t,r,o,p,y)),!0}return!1}function ml(t){var r=En(t.target);if(r!==null){var o=Dn(r);if(o!==null){if(r=o.tag,r===13){if(r=ka(o),r!==null){t.blockedOn=r,Ta(t.priority,function(){Ca(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fs(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var o=Na(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var p=new o.constructor(o.type,o);Or=p,o.target.dispatchEvent(p),Or=null}else return r=fn(o),r!==null&&ps(r),t.blockedOn=o,!1;r.shift()}return!0}function ms(t,r,o){fs(t)&&o.delete(r)}function iu(){Bi=!1,Jr!==null&&fs(Jr)&&(Jr=null),ui!==null&&fs(ui)&&(ui=null),Yn!==null&&fs(Yn)&&(Yn=null),Hs.forEach(ms),qi.forEach(ms)}function Gi(t,r){t.blockedOn===r&&(t.blockedOn=null,Bi||(Bi=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,iu)))}function Qr(t){function r(y){return Gi(y,t)}if(0<Ui.length){Gi(Ui[0],t);for(var o=1;o<Ui.length;o++){var p=Ui[o];p.blockedOn===t&&(p.blockedOn=null)}}for(Jr!==null&&Gi(Jr,t),ui!==null&&Gi(ui,t),Yn!==null&&Gi(Yn,t),Hs.forEach(r),qi.forEach(r),o=0;o<ar.length;o++)p=ar[o],p.blockedOn===t&&(p.blockedOn=null);for(;0<ar.length&&(o=ar[0],o.blockedOn===null);)ml(o),o.blockedOn===null&&ar.shift()}var di=W.ReactCurrentBatchConfig,Ci=!0;function bo(t,r,o,p){var y=Lt,w=di.transition;di.transition=null;try{Lt=1,ja(t,r,o,p)}finally{Lt=y,di.transition=w}}function wo(t,r,o,p){var y=Lt,w=di.transition;di.transition=null;try{Lt=4,ja(t,r,o,p)}finally{Lt=y,di.transition=w}}function ja(t,r,o,p){if(Ci){var y=Na(t,r,o,p);if(y===null)xu(t,r,p,Ki,o),$i(t,p);else if(Xr(y,t,r,o,p))p.stopPropagation();else if($i(t,p),r&4&&-1<hs.indexOf(t)){for(;y!==null;){var w=fn(y);if(w!==null&&vo(w),w=Na(t,r,o,p),w===null&&xu(t,r,p,Ki,o),w===y)break;y=w}y!==null&&p.stopPropagation()}else xu(t,r,p,null,o)}}var Ki=null;function Na(t,r,o,p){if(Ki=null,t=it(p),t=En(t),t!==null)if(r=Dn(t),r===null)t=null;else if(o=r.tag,o===13){if(t=ka(r),t!==null)return t;t=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return Ki=t,null}function ko(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(li()){case Fr:return 1;case Xt:return 4;case Qe:case Nr:return 16;case Hi:return 536870912;default:return 16}default:return 16}}var xn=null,Bs=null,gs=null;function Ea(){if(gs)return gs;var t,r=Bs,o=r.length,p,y="value"in xn?xn.value:xn.textContent,w=y.length;for(t=0;t<o&&r[t]===y[t];t++);var M=o-t;for(p=1;p<=M&&r[o-p]===y[w-p];p++);return gs=y.slice(t,1<p?1-p:void 0)}function Fe(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function D(){return!0}function ae(){return!1}function de(t){function r(o,p,y,w,M){this._reactName=o,this._targetInst=y,this.type=p,this.nativeEvent=w,this.target=M,this.currentTarget=null;for(var X in t)t.hasOwnProperty(X)&&(o=t[X],this[X]=o?o(w):w[X]);return this.isDefaultPrevented=(w.defaultPrevented!=null?w.defaultPrevented:w.returnValue===!1)?D:ae,this.isPropagationStopped=ae,this}return q(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=D)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=D)},persist:function(){},isPersistent:D}),r}var _e={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ye=de(_e),rt=q({},_e,{view:0,detail:0}),ft=de(rt),Ft,Hr,or,lr=q({},rt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:au,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==or&&(or&&t.type==="mousemove"?(Ft=t.screenX-or.screenX,Hr=t.screenY-or.screenY):Hr=Ft=0,or=t),Ft)},movementY:function(t){return"movementY"in t?t.movementY:Hr}}),pi=de(lr),Nn=q({},lr,{dataTransfer:0}),Vn=de(Nn),Us=q({},rt,{relatedTarget:0}),su=de(Us),Lc=q({},_e,{animationName:0,elapsedTime:0,pseudoElement:0}),op=de(Lc),Pc=q({},_e,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gl=de(Pc),La=q({},_e,{data:0}),Ac=de(La),lp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},up={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},So={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zn(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=So[t])?!!r[t]:!1}function au(){return zn}var Rc=q({},rt,{key:function(t){if(t.key){var r=lp[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=Fe(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?up[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:au,charCode:function(t){return t.type==="keypress"?Fe(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fe(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_o=de(Rc),cp=q({},lr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ou=de(cp),dp=q({},rt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:au}),lu=de(dp),Ic=q({},_e,{propertyName:0,elapsedTime:0,pseudoElement:0}),pp=de(Ic),hp=q({},lr,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oc=de(hp),Dc=[9,13,27,32],uu=b&&"CompositionEvent"in window,Yi=null;b&&"documentMode"in document&&(Yi=document.documentMode);var Vi=b&&"TextEvent"in window&&!Yi,Co=b&&(!uu||Yi&&8<Yi&&11>=Yi),yl=" ",cu=!1;function hi(t,r){switch(t){case"keyup":return Dc.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ys(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function fp(t,r){switch(t){case"compositionend":return ys(r);case"keypress":return r.which!==32?null:(cu=!0,yl);case"textInput":return t=r.data,t===yl&&cu?null:t;default:return null}}function Mc(t,r){if(vs)return t==="compositionend"||!uu&&hi(t,r)?(t=Ea(),gs=Bs=xn=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Co&&r.locale!=="ko"?null:r.data;default:return null}}var mp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function du(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!mp[t.type]:r==="textarea"}function vl(t,r,o,p){er(p),r=Da(r,"onChange"),0<r.length&&(o=new Ye("onChange","change",null,o,p),t.push({event:o,listeners:r}))}var Ti=null,Er=null;function zc(t){Nl(t,0)}function To(t){var r=_n(t);if(zt(r))return t}function gp(t,r){if(t==="change")return r}var Fc=!1;if(b){var pu;if(b){var xl="oninput"in document;if(!xl){var hu=document.createElement("div");hu.setAttribute("oninput","return;"),xl=typeof hu.oninput=="function"}pu=xl}else pu=!1;Fc=pu&&(!document.documentMode||9<document.documentMode)}function Pa(){Ti&&(Ti.detachEvent("onpropertychange",fu),Er=Ti=null)}function fu(t){if(t.propertyName==="value"&&To(Er)){var r=[];vl(r,Er,t,it(t)),ln(zc,r)}}function Wc(t,r,o){t==="focusin"?(Pa(),Ti=r,Er=o,Ti.attachEvent("onpropertychange",fu)):t==="focusout"&&Pa()}function mu(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return To(Er)}function bl(t,r){if(t==="click")return To(r)}function Hc(t,r){if(t==="input"||t==="change")return To(r)}function wl(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var Sn=typeof Object.is=="function"?Object.is:wl;function Aa(t,r){if(Sn(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var o=Object.keys(t),p=Object.keys(r);if(o.length!==p.length)return!1;for(p=0;p<o.length;p++){var y=o[p];if(!x.call(r,y)||!Sn(t[y],r[y]))return!1}return!0}function kl(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sl(t,r){var o=kl(t);t=0;for(var p;o;){if(o.nodeType===3){if(p=t+o.textContent.length,t<=r&&p>=r)return{node:o,offset:r-t};t=p}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=kl(o)}}function gu(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?gu(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function yu(){for(var t=window,r=Kt();r instanceof t.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)t=r.contentWindow;else break;r=Kt(t.document)}return r}function jo(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function yp(t){var r=yu(),o=t.focusedElem,p=t.selectionRange;if(r!==o&&o&&o.ownerDocument&&gu(o.ownerDocument.documentElement,o)){if(p!==null&&jo(o)){if(r=p.start,t=p.end,t===void 0&&(t=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(t,o.value.length);else if(t=(r=o.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var y=o.textContent.length,w=Math.min(p.start,y);p=p.end===void 0?w:Math.min(p.end,y),!t.extend&&w>p&&(y=p,p=w,w=y),y=Sl(o,w);var M=Sl(o,p);y&&M&&(t.rangeCount!==1||t.anchorNode!==y.node||t.anchorOffset!==y.offset||t.focusNode!==M.node||t.focusOffset!==M.offset)&&(r=r.createRange(),r.setStart(y.node,y.offset),t.removeAllRanges(),w>p?(t.addRange(r),t.extend(M.node,M.offset)):(r.setEnd(M.node,M.offset),t.addRange(r)))}}for(r=[],t=o;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)t=r[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var vp=b&&"documentMode"in document&&11>=document.documentMode,Ra=null,Ji=null,ji=null,xs=!1;function _l(t,r,o){var p=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;xs||Ra==null||Ra!==Kt(p)||(p=Ra,"selectionStart"in p&&jo(p)?p={start:p.selectionStart,end:p.selectionEnd}:(p=(p.ownerDocument&&p.ownerDocument.defaultView||window).getSelection(),p={anchorNode:p.anchorNode,anchorOffset:p.anchorOffset,focusNode:p.focusNode,focusOffset:p.focusOffset}),ji&&Aa(ji,p)||(ji=p,p=Da(Ji,"onSelect"),0<p.length&&(r=new Ye("onSelect","select",null,r,o),t.push({event:r,listeners:p}),r.target=Ra)))}function Ia(t,r){var o={};return o[t.toLowerCase()]=r.toLowerCase(),o["Webkit"+t]="webkit"+r,o["Moz"+t]="moz"+r,o}var qs={animationend:Ia("Animation","AnimationEnd"),animationiteration:Ia("Animation","AnimationIteration"),animationstart:Ia("Animation","AnimationStart"),transitionend:Ia("Transition","TransitionEnd")},No={},bs={};b&&(bs=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Ni(t){if(No[t])return No[t];if(!qs[t])return t;var r=qs[t],o;for(o in r)if(r.hasOwnProperty(o)&&o in bs)return No[t]=r[o];return t}var ur=Ni("animationend"),Xi=Ni("animationiteration"),Qi=Ni("animationstart"),Eo=Ni("transitionend"),Bc=new Map,vu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(t,r){Bc.set(t,r),g(r,[t])}for(var Cl=0;Cl<vu.length;Cl++){var Lo=vu[Cl],Tl=Lo.toLowerCase(),xp=Lo[0].toUpperCase()+Lo.slice(1);Zr(Tl,"on"+xp)}Zr(ur,"onAnimationEnd"),Zr(Xi,"onAnimationIteration"),Zr(Qi,"onAnimationStart"),Zr("dblclick","onDoubleClick"),Zr("focusin","onFocus"),Zr("focusout","onBlur"),Zr(Eo,"onTransitionEnd"),_("onMouseEnter",["mouseout","mouseover"]),_("onMouseLeave",["mouseout","mouseover"]),_("onPointerEnter",["pointerout","pointerover"]),_("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $s="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uc=new Set("cancel close invalid load scroll toggle".split(" ").concat($s));function jl(t,r,o){var p=t.type||"unknown-event";t.currentTarget=o,Fs(p,r,void 0,t),t.currentTarget=null}function Nl(t,r){r=(r&4)!==0;for(var o=0;o<t.length;o++){var p=t[o],y=p.event;p=p.listeners;e:{var w=void 0;if(r)for(var M=p.length-1;0<=M;M--){var X=p[M],ne=X.instance,ve=X.currentTarget;if(X=X.listener,ne!==w&&y.isPropagationStopped())break e;jl(y,X,ve),w=ne}else for(M=0;M<p.length;M++){if(X=p[M],ne=X.instance,ve=X.currentTarget,X=X.listener,ne!==w&&y.isPropagationStopped())break e;jl(y,X,ve),w=ne}}}if(Mr)throw t=vn,Mr=!1,vn=null,t}function Wt(t,r){var o=r[bu];o===void 0&&(o=r[bu]=new Set);var p=t+"__bubble";o.has(p)||(qc(r,t,2,!1),o.add(p))}function Oa(t,r,o){var p=0;r&&(p|=4),qc(o,t,p,r)}var Po="_reactListening"+Math.random().toString(36).slice(2);function ws(t){if(!t[Po]){t[Po]=!0,h.forEach(function(o){o!=="selectionchange"&&(Uc.has(o)||Oa(o,!1,t),Oa(o,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[Po]||(r[Po]=!0,Oa("selectionchange",!1,r))}}function qc(t,r,o,p){switch(ko(r)){case 1:var y=bo;break;case 4:y=wo;break;default:y=ja}o=y.bind(null,r,o,t),y=void 0,!ki||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(y=!0),p?y!==void 0?t.addEventListener(r,o,{capture:!0,passive:y}):t.addEventListener(r,o,!0):y!==void 0?t.addEventListener(r,o,{passive:y}):t.addEventListener(r,o,!1)}function xu(t,r,o,p,y){var w=p;if((r&1)===0&&(r&2)===0&&p!==null)e:for(;;){if(p===null)return;var M=p.tag;if(M===3||M===4){var X=p.stateNode.containerInfo;if(X===y||X.nodeType===8&&X.parentNode===y)break;if(M===4)for(M=p.return;M!==null;){var ne=M.tag;if((ne===3||ne===4)&&(ne=M.stateNode.containerInfo,ne===y||ne.nodeType===8&&ne.parentNode===y))return;M=M.return}for(;X!==null;){if(M=En(X),M===null)return;if(ne=M.tag,ne===5||ne===6){p=w=M;continue e}X=X.parentNode}}p=p.return}ln(function(){var ve=w,Re=it(o),De=[];e:{var Pe=Bc.get(t);if(Pe!==void 0){var et=Ye,st=t;switch(t){case"keypress":if(Fe(o)===0)break e;case"keydown":case"keyup":et=_o;break;case"focusin":st="focus",et=su;break;case"focusout":st="blur",et=su;break;case"beforeblur":case"afterblur":et=su;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=pi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Vn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=lu;break;case ur:case Xi:case Qi:et=op;break;case Eo:et=pp;break;case"scroll":et=ft;break;case"wheel":et=Oc;break;case"copy":case"cut":case"paste":et=gl;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=ou}var ot=(r&4)!==0,$n=!ot&&t==="scroll",pe=ot?Pe!==null?Pe+"Capture":null:Pe;ot=[];for(var oe=ve,me;oe!==null;){me=oe;var Be=me.stateNode;if(me.tag===5&&Be!==null&&(me=Be,pe!==null&&(Be=gr(oe,pe),Be!=null&&ot.push(Ao(oe,Be,me)))),$n)break;oe=oe.return}0<ot.length&&(Pe=new et(Pe,st,null,o,Re),De.push({event:Pe,listeners:ot}))}}if((r&7)===0){e:{if(Pe=t==="mouseover"||t==="pointerover",et=t==="mouseout"||t==="pointerout",Pe&&o!==Or&&(st=o.relatedTarget||o.fromElement)&&(En(st)||st[ts]))break e;if((et||Pe)&&(Pe=Re.window===Re?Re:(Pe=Re.ownerDocument)?Pe.defaultView||Pe.parentWindow:window,et?(st=o.relatedTarget||o.toElement,et=ve,st=st?En(st):null,st!==null&&($n=Dn(st),st!==$n||st.tag!==5&&st.tag!==6)&&(st=null)):(et=null,st=ve),et!==st)){if(ot=pi,Be="onMouseLeave",pe="onMouseEnter",oe="mouse",(t==="pointerout"||t==="pointerover")&&(ot=ou,Be="onPointerLeave",pe="onPointerEnter",oe="pointer"),$n=et==null?Pe:_n(et),me=st==null?Pe:_n(st),Pe=new ot(Be,oe+"leave",et,o,Re),Pe.target=$n,Pe.relatedTarget=me,Be=null,En(Re)===ve&&(ot=new ot(pe,oe+"enter",st,o,Re),ot.target=me,ot.relatedTarget=$n,Be=ot),$n=Be,et&&st)t:{for(ot=et,pe=st,oe=0,me=ot;me;me=ks(me))oe++;for(me=0,Be=pe;Be;Be=ks(Be))me++;for(;0<oe-me;)ot=ks(ot),oe--;for(;0<me-oe;)pe=ks(pe),me--;for(;oe--;){if(ot===pe||pe!==null&&ot===pe.alternate)break t;ot=ks(ot),pe=ks(pe)}ot=null}else ot=null;et!==null&&Gs(De,Pe,et,ot,!1),st!==null&&$n!==null&&Gs(De,$n,st,ot,!0)}}e:{if(Pe=ve?_n(ve):window,et=Pe.nodeName&&Pe.nodeName.toLowerCase(),et==="select"||et==="input"&&Pe.type==="file")var dt=gp;else if(du(Pe))if(Fc)dt=Hc;else{dt=mu;var vt=Wc}else(et=Pe.nodeName)&&et.toLowerCase()==="input"&&(Pe.type==="checkbox"||Pe.type==="radio")&&(dt=bl);if(dt&&(dt=dt(t,ve))){vl(De,dt,o,Re);break e}vt&&vt(t,Pe,ve),t==="focusout"&&(vt=Pe._wrapperState)&&vt.controlled&&Pe.type==="number"&&Xe(Pe,"number",Pe.value)}switch(vt=ve?_n(ve):window,t){case"focusin":(du(vt)||vt.contentEditable==="true")&&(Ra=vt,Ji=ve,ji=null);break;case"focusout":ji=Ji=Ra=null;break;case"mousedown":xs=!0;break;case"contextmenu":case"mouseup":case"dragend":xs=!1,_l(De,o,Re);break;case"selectionchange":if(vp)break;case"keydown":case"keyup":_l(De,o,Re)}var xt;if(uu)e:{switch(t){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else vs?hi(t,o)&&(wt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(Co&&o.locale!=="ko"&&(vs||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&vs&&(xt=Ea()):(xn=Re,Bs="value"in xn?xn.value:xn.textContent,vs=!0)),vt=Da(ve,wt),0<vt.length&&(wt=new Ac(wt,t,null,o,Re),De.push({event:wt,listeners:vt}),xt?wt.data=xt:(xt=ys(o),xt!==null&&(wt.data=xt)))),(xt=Vi?fp(t,o):Mc(t,o))&&(ve=Da(ve,"onBeforeInput"),0<ve.length&&(Re=new Ac("onBeforeInput","beforeinput",null,o,Re),De.push({event:Re,listeners:ve}),Re.data=xt))}Nl(De,r)})}function Ao(t,r,o){return{instance:t,listener:r,currentTarget:o}}function Da(t,r){for(var o=r+"Capture",p=[];t!==null;){var y=t,w=y.stateNode;y.tag===5&&w!==null&&(y=w,w=gr(t,o),w!=null&&p.unshift(Ao(t,w,y)),w=gr(t,r),w!=null&&p.push(Ao(t,w,y))),t=t.return}return p}function ks(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Gs(t,r,o,p,y){for(var w=r._reactName,M=[];o!==null&&o!==p;){var X=o,ne=X.alternate,ve=X.stateNode;if(ne!==null&&ne===p)break;X.tag===5&&ve!==null&&(X=ve,y?(ne=gr(o,w),ne!=null&&M.unshift(Ao(o,ne,X))):y||(ne=gr(o,w),ne!=null&&M.push(Ao(o,ne,X)))),o=o.return}M.length!==0&&t.push({event:r,listeners:M})}var Ro=/\r\n?/g,bp=/\u0000|\uFFFD/g;function Io(t){return(typeof t=="string"?t:""+t).replace(Ro,`
`).replace(bp,"")}function Oo(t,r,o){if(r=Io(r),Io(t)!==r&&o)throw Error(d(425))}function Ss(){}var El=null,Zi=null;function Ks(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var es=typeof setTimeout=="function"?setTimeout:void 0,Do=typeof clearTimeout=="function"?clearTimeout:void 0,Ys=typeof Promise=="function"?Promise:void 0,$c=typeof queueMicrotask=="function"?queueMicrotask:typeof Ys<"u"?function(t){return Ys.resolve(null).then(t).catch(Gc)}:es;function Gc(t){setTimeout(function(){throw t})}function Ll(t,r){var o=r,p=0;do{var y=o.nextSibling;if(t.removeChild(o),y&&y.nodeType===8)if(o=y.data,o==="/$"){if(p===0){t.removeChild(y),Qr(r);return}p--}else o!=="$"&&o!=="$?"&&o!=="$!"||p++;o=y}while(o);Qr(r)}function _s(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function Cs(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return t;r--}else o==="/$"&&r++}t=t.previousSibling}return null}var ei=Math.random().toString(36).slice(2),Ei="__reactFiber$"+ei,Mo="__reactProps$"+ei,ts="__reactContainer$"+ei,bu="__reactEvents$"+ei,wp="__reactListeners$"+ei,kp="__reactHandles$"+ei;function En(t){var r=t[Ei];if(r)return r;for(var o=t.parentNode;o;){if(r=o[ts]||o[Ei]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(t=Cs(t);t!==null;){if(o=t[Ei])return o;t=Cs(t)}return r}t=o,o=t.parentNode}return null}function fn(t){return t=t[Ei]||t[ts],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function _n(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(d(33))}function bn(t){return t[Mo]||null}var Vs=[],Ma=-1;function fi(t){return{current:t}}function tn(t){0>Ma||(t.current=Vs[Ma],Vs[Ma]=null,Ma--)}function Qt(t,r){Ma++,Vs[Ma]=t.current,t.current=r}var Ts={},Jn=fi(Ts),yr=fi(!1),ns=Ts;function za(t,r){var o=t.type.contextTypes;if(!o)return Ts;var p=t.stateNode;if(p&&p.__reactInternalMemoizedUnmaskedChildContext===r)return p.__reactInternalMemoizedMaskedChildContext;var y={},w;for(w in o)y[w]=r[w];return p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=y),y}function cr(t){return t=t.childContextTypes,t!=null}function Fa(){tn(yr),tn(Jn)}function wu(t,r,o){if(Jn.current!==Ts)throw Error(d(168));Qt(Jn,r),Qt(yr,o)}function ku(t,r,o){var p=t.stateNode;if(r=r.childContextTypes,typeof p.getChildContext!="function")return o;p=p.getChildContext();for(var y in p)if(!(y in r))throw Error(d(108,Oe(t)||"Unknown",y));return q({},o,p)}function Wa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ts,ns=Jn.current,Qt(Jn,t),Qt(yr,yr.current),!0}function Su(t,r,o){var p=t.stateNode;if(!p)throw Error(d(169));o?(t=ku(t,r,ns),p.__reactInternalMemoizedMergedChildContext=t,tn(yr),tn(Jn),Qt(Jn,t)):tn(yr),Qt(yr,o)}var Br=null,Pl=!1,Ha=!1;function Li(t){Br===null?Br=[t]:Br.push(t)}function Kc(t){Pl=!0,Li(t)}function js(){if(!Ha&&Br!==null){Ha=!0;var t=0,r=Lt;try{var o=Br;for(Lt=1;t<o.length;t++){var p=o[t];do p=p(!0);while(p!==null)}Br=null,Pl=!1}catch(y){throw Br!==null&&(Br=Br.slice(t+1)),Wi(Fr,js),y}finally{Lt=r,Ha=!1}}return null}var Js=[],Xn=0,Pt=null,Lr=0,Fn=[],Wn=0,Ns=null,mi=1,Pi="";function Xs(t,r){Js[Xn++]=Lr,Js[Xn++]=Pt,Pt=t,Lr=r}function Al(t,r,o){Fn[Wn++]=mi,Fn[Wn++]=Pi,Fn[Wn++]=Ns,Ns=t;var p=mi;t=Pi;var y=32-be(p)-1;p&=~(1<<y),o+=1;var w=32-be(r)+y;if(30<w){var M=y-y%5;w=(p&(1<<M)-1).toString(32),p>>=M,y-=M,mi=1<<32-be(r)+y|o<<y|p,Pi=w+t}else mi=1<<w|o<<y|p,Pi=t}function Qs(t){t.return!==null&&(Xs(t,1),Al(t,1,0))}function Rl(t){for(;t===Pt;)Pt=Js[--Xn],Js[Xn]=null,Lr=Js[--Xn],Js[Xn]=null;for(;t===Ns;)Ns=Fn[--Wn],Fn[Wn]=null,Pi=Fn[--Wn],Fn[Wn]=null,mi=Fn[--Wn],Fn[Wn]=null}var vr=null,Ln=null,nn=!1,ti=null;function Yc(t,r){var o=zi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=t,r=t.deletions,r===null?(t.deletions=[o],t.flags|=16):r.push(o)}function zo(t,r){switch(t.tag){case 5:var o=t.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,vr=t,Ln=_s(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,vr=t,Ln=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=Ns!==null?{id:mi,overflow:Pi}:null,t.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=zi(18,null,null,0),o.stateNode=r,o.return=t,t.child=o,vr=t,Ln=null,!0):!1;default:return!1}}function Fo(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Il(t){if(nn){var r=Ln;if(r){var o=r;if(!zo(t,r)){if(Fo(t))throw Error(d(418));r=_s(o.nextSibling);var p=vr;r&&zo(t,r)?Yc(p,o):(t.flags=t.flags&-4097|2,nn=!1,vr=t)}}else{if(Fo(t))throw Error(d(418));t.flags=t.flags&-4097|2,nn=!1,vr=t}}}function Vc(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;vr=t}function Wo(t){if(t!==vr)return!1;if(!nn)return Vc(t),nn=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!Ks(t.type,t.memoizedProps)),r&&(r=Ln)){if(Fo(t))throw Jc(),Error(d(418));for(;r;)Yc(t,r),r=_s(r.nextSibling)}if(Vc(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(r===0){Ln=_s(t.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}t=t.nextSibling}Ln=null}}else Ln=vr?_s(t.stateNode.nextSibling):null;return!0}function Jc(){for(var t=Ln;t;)t=_s(t.nextSibling)}function Ba(){Ln=vr=null,nn=!1}function Ua(t){ti===null?ti=[t]:ti.push(t)}var Xc=W.ReactCurrentBatchConfig;function Ho(t,r,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(d(309));var p=o.stateNode}if(!p)throw Error(d(147,t));var y=p,w=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===w?r.ref:(r=function(M){var X=y.refs;M===null?delete X[w]:X[w]=M},r._stringRef=w,r)}if(typeof t!="string")throw Error(d(284));if(!o._owner)throw Error(d(290,t))}return t}function Ol(t,r){throw t=Object.prototype.toString.call(r),Error(d(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function _u(t){var r=t._init;return r(t._payload)}function Zs(t){function r(pe,oe){if(t){var me=pe.deletions;me===null?(pe.deletions=[oe],pe.flags|=16):me.push(oe)}}function o(pe,oe){if(!t)return null;for(;oe!==null;)r(pe,oe),oe=oe.sibling;return null}function p(pe,oe){for(pe=new Map;oe!==null;)oe.key!==null?pe.set(oe.key,oe):pe.set(oe.index,oe),oe=oe.sibling;return pe}function y(pe,oe){return pe=oo(pe,oe),pe.index=0,pe.sibling=null,pe}function w(pe,oe,me){return pe.index=me,t?(me=pe.alternate,me!==null?(me=me.index,me<oe?(pe.flags|=2,oe):me):(pe.flags|=2,oe)):(pe.flags|=1048576,oe)}function M(pe){return t&&pe.alternate===null&&(pe.flags|=2),pe}function X(pe,oe,me,Be){return oe===null||oe.tag!==6?(oe=Op(me,pe.mode,Be),oe.return=pe,oe):(oe=y(oe,me),oe.return=pe,oe)}function ne(pe,oe,me,Be){var dt=me.type;return dt===Y?Re(pe,oe,me.props.children,Be,me.key):oe!==null&&(oe.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===te&&_u(dt)===oe.type)?(Be=y(oe,me.props),Be.ref=Ho(pe,oe,me),Be.return=pe,Be):(Be=wd(me.type,me.key,me.props,null,pe.mode,Be),Be.ref=Ho(pe,oe,me),Be.return=pe,Be)}function ve(pe,oe,me,Be){return oe===null||oe.tag!==4||oe.stateNode.containerInfo!==me.containerInfo||oe.stateNode.implementation!==me.implementation?(oe=Dp(me,pe.mode,Be),oe.return=pe,oe):(oe=y(oe,me.children||[]),oe.return=pe,oe)}function Re(pe,oe,me,Be,dt){return oe===null||oe.tag!==7?(oe=il(me,pe.mode,Be,dt),oe.return=pe,oe):(oe=y(oe,me),oe.return=pe,oe)}function De(pe,oe,me){if(typeof oe=="string"&&oe!==""||typeof oe=="number")return oe=Op(""+oe,pe.mode,me),oe.return=pe,oe;if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case H:return me=wd(oe.type,oe.key,oe.props,null,pe.mode,me),me.ref=Ho(pe,null,oe),me.return=pe,me;case se:return oe=Dp(oe,pe.mode,me),oe.return=pe,oe;case te:var Be=oe._init;return De(pe,Be(oe._payload),me)}if(We(oe)||F(oe))return oe=il(oe,pe.mode,me,null),oe.return=pe,oe;Ol(pe,oe)}return null}function Pe(pe,oe,me,Be){var dt=oe!==null?oe.key:null;if(typeof me=="string"&&me!==""||typeof me=="number")return dt!==null?null:X(pe,oe,""+me,Be);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case H:return me.key===dt?ne(pe,oe,me,Be):null;case se:return me.key===dt?ve(pe,oe,me,Be):null;case te:return dt=me._init,Pe(pe,oe,dt(me._payload),Be)}if(We(me)||F(me))return dt!==null?null:Re(pe,oe,me,Be,null);Ol(pe,me)}return null}function et(pe,oe,me,Be,dt){if(typeof Be=="string"&&Be!==""||typeof Be=="number")return pe=pe.get(me)||null,X(oe,pe,""+Be,dt);if(typeof Be=="object"&&Be!==null){switch(Be.$$typeof){case H:return pe=pe.get(Be.key===null?me:Be.key)||null,ne(oe,pe,Be,dt);case se:return pe=pe.get(Be.key===null?me:Be.key)||null,ve(oe,pe,Be,dt);case te:var vt=Be._init;return et(pe,oe,me,vt(Be._payload),dt)}if(We(Be)||F(Be))return pe=pe.get(me)||null,Re(oe,pe,Be,dt,null);Ol(oe,Be)}return null}function st(pe,oe,me,Be){for(var dt=null,vt=null,xt=oe,wt=oe=0,hr=null;xt!==null&&wt<me.length;wt++){xt.index>wt?(hr=xt,xt=null):hr=xt.sibling;var Ht=Pe(pe,xt,me[wt],Be);if(Ht===null){xt===null&&(xt=hr);break}t&&xt&&Ht.alternate===null&&r(pe,xt),oe=w(Ht,oe,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht,xt=hr}if(wt===me.length)return o(pe,xt),nn&&Xs(pe,wt),dt;if(xt===null){for(;wt<me.length;wt++)xt=De(pe,me[wt],Be),xt!==null&&(oe=w(xt,oe,wt),vt===null?dt=xt:vt.sibling=xt,vt=xt);return nn&&Xs(pe,wt),dt}for(xt=p(pe,xt);wt<me.length;wt++)hr=et(xt,pe,wt,me[wt],Be),hr!==null&&(t&&hr.alternate!==null&&xt.delete(hr.key===null?wt:hr.key),oe=w(hr,oe,wt),vt===null?dt=hr:vt.sibling=hr,vt=hr);return t&&xt.forEach(function(lo){return r(pe,lo)}),nn&&Xs(pe,wt),dt}function ot(pe,oe,me,Be){var dt=F(me);if(typeof dt!="function")throw Error(d(150));if(me=dt.call(me),me==null)throw Error(d(151));for(var vt=dt=null,xt=oe,wt=oe=0,hr=null,Ht=me.next();xt!==null&&!Ht.done;wt++,Ht=me.next()){xt.index>wt?(hr=xt,xt=null):hr=xt.sibling;var lo=Pe(pe,xt,Ht.value,Be);if(lo===null){xt===null&&(xt=hr);break}t&&xt&&lo.alternate===null&&r(pe,xt),oe=w(lo,oe,wt),vt===null?dt=lo:vt.sibling=lo,vt=lo,xt=hr}if(Ht.done)return o(pe,xt),nn&&Xs(pe,wt),dt;if(xt===null){for(;!Ht.done;wt++,Ht=me.next())Ht=De(pe,Ht.value,Be),Ht!==null&&(oe=w(Ht,oe,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht);return nn&&Xs(pe,wt),dt}for(xt=p(pe,xt);!Ht.done;wt++,Ht=me.next())Ht=et(xt,pe,wt,Ht.value,Be),Ht!==null&&(t&&Ht.alternate!==null&&xt.delete(Ht.key===null?wt:Ht.key),oe=w(Ht,oe,wt),vt===null?dt=Ht:vt.sibling=Ht,vt=Ht);return t&&xt.forEach(function(hy){return r(pe,hy)}),nn&&Xs(pe,wt),dt}function $n(pe,oe,me,Be){if(typeof me=="object"&&me!==null&&me.type===Y&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case H:e:{for(var dt=me.key,vt=oe;vt!==null;){if(vt.key===dt){if(dt=me.type,dt===Y){if(vt.tag===7){o(pe,vt.sibling),oe=y(vt,me.props.children),oe.return=pe,pe=oe;break e}}else if(vt.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===te&&_u(dt)===vt.type){o(pe,vt.sibling),oe=y(vt,me.props),oe.ref=Ho(pe,vt,me),oe.return=pe,pe=oe;break e}o(pe,vt);break}else r(pe,vt);vt=vt.sibling}me.type===Y?(oe=il(me.props.children,pe.mode,Be,me.key),oe.return=pe,pe=oe):(Be=wd(me.type,me.key,me.props,null,pe.mode,Be),Be.ref=Ho(pe,oe,me),Be.return=pe,pe=Be)}return M(pe);case se:e:{for(vt=me.key;oe!==null;){if(oe.key===vt)if(oe.tag===4&&oe.stateNode.containerInfo===me.containerInfo&&oe.stateNode.implementation===me.implementation){o(pe,oe.sibling),oe=y(oe,me.children||[]),oe.return=pe,pe=oe;break e}else{o(pe,oe);break}else r(pe,oe);oe=oe.sibling}oe=Dp(me,pe.mode,Be),oe.return=pe,pe=oe}return M(pe);case te:return vt=me._init,$n(pe,oe,vt(me._payload),Be)}if(We(me))return st(pe,oe,me,Be);if(F(me))return ot(pe,oe,me,Be);Ol(pe,me)}return typeof me=="string"&&me!==""||typeof me=="number"?(me=""+me,oe!==null&&oe.tag===6?(o(pe,oe.sibling),oe=y(oe,me),oe.return=pe,pe=oe):(o(pe,oe),oe=Op(me,pe.mode,Be),oe.return=pe,pe=oe),M(pe)):o(pe,oe)}return $n}var Es=Zs(!0),Bo=Zs(!1),Uo=fi(null),qa=null,ea=null,Cu=null;function Dl(){Cu=ea=qa=null}function Hn(t){var r=Uo.current;tn(Uo),t._currentValue=r}function $a(t,r,o){for(;t!==null;){var p=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,p!==null&&(p.childLanes|=r)):p!==null&&(p.childLanes&r)!==r&&(p.childLanes|=r),t===o)break;t=t.return}}function ta(t,r){qa=t,Cu=ea=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(rr=!0),t.firstContext=null)}function Ur(t){var r=t._currentValue;if(Cu!==t)if(t={context:t,memoizedValue:r,next:null},ea===null){if(qa===null)throw Error(d(308));ea=t,qa.dependencies={lanes:0,firstContext:t}}else ea=ea.next=t;return r}var Ls=null;function Ps(t){Ls===null?Ls=[t]:Ls.push(t)}function qo(t,r,o,p){var y=r.interleaved;return y===null?(o.next=o,Ps(r)):(o.next=y.next,y.next=o),r.interleaved=o,Ai(t,p)}function Ai(t,r){t.lanes|=r;var o=t.alternate;for(o!==null&&(o.lanes|=r),o=t,t=t.return;t!==null;)t.childLanes|=r,o=t.alternate,o!==null&&(o.childLanes|=r),o=t,t=t.return;return o.tag===3?o.stateNode:null}var rs=!1;function Ml(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function na(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ri(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function gi(t,r,o){var p=t.updateQueue;if(p===null)return null;if(p=p.shared,(ht&2)!==0){var y=p.pending;return y===null?r.next=r:(r.next=y.next,y.next=r),p.pending=r,Ai(t,o)}return y=p.interleaved,y===null?(r.next=r,Ps(p)):(r.next=y.next,y.next=r),p.interleaved=r,Ai(t,o)}function $o(t,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ws(t,o)}}function Ga(t,r){var o=t.updateQueue,p=t.alternate;if(p!==null&&(p=p.updateQueue,o===p)){var y=null,w=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};w===null?y=w=M:w=w.next=M,o=o.next}while(o!==null);w===null?y=w=r:w=w.next=r}else y=w=r;o={baseState:p.baseState,firstBaseUpdate:y,lastBaseUpdate:w,shared:p.shared,effects:p.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=r:t.next=r,o.lastBaseUpdate=r}function zl(t,r,o,p){var y=t.updateQueue;rs=!1;var w=y.firstBaseUpdate,M=y.lastBaseUpdate,X=y.shared.pending;if(X!==null){y.shared.pending=null;var ne=X,ve=ne.next;ne.next=null,M===null?w=ve:M.next=ve,M=ne;var Re=t.alternate;Re!==null&&(Re=Re.updateQueue,X=Re.lastBaseUpdate,X!==M&&(X===null?Re.firstBaseUpdate=ve:X.next=ve,Re.lastBaseUpdate=ne))}if(w!==null){var De=y.baseState;M=0,Re=ve=ne=null,X=w;do{var Pe=X.lane,et=X.eventTime;if((p&Pe)===Pe){Re!==null&&(Re=Re.next={eventTime:et,lane:0,tag:X.tag,payload:X.payload,callback:X.callback,next:null});e:{var st=t,ot=X;switch(Pe=r,et=o,ot.tag){case 1:if(st=ot.payload,typeof st=="function"){De=st.call(et,De,Pe);break e}De=st;break e;case 3:st.flags=st.flags&-65537|128;case 0:if(st=ot.payload,Pe=typeof st=="function"?st.call(et,De,Pe):st,Pe==null)break e;De=q({},De,Pe);break e;case 2:rs=!0}}X.callback!==null&&X.lane!==0&&(t.flags|=64,Pe=y.effects,Pe===null?y.effects=[X]:Pe.push(X))}else et={eventTime:et,lane:Pe,tag:X.tag,payload:X.payload,callback:X.callback,next:null},Re===null?(ve=Re=et,ne=De):Re=Re.next=et,M|=Pe;if(X=X.next,X===null){if(X=y.shared.pending,X===null)break;Pe=X,X=Pe.next,Pe.next=null,y.lastBaseUpdate=Pe,y.shared.pending=null}}while(!0);if(Re===null&&(ne=De),y.baseState=ne,y.firstBaseUpdate=ve,y.lastBaseUpdate=Re,r=y.shared.interleaved,r!==null){y=r;do M|=y.lane,y=y.next;while(y!==r)}else w===null&&(y.shared.lanes=0);_r|=M,t.lanes=M,t.memoizedState=De}}function ra(t,r,o){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var p=t[r],y=p.callback;if(y!==null){if(p.callback=null,p=o,typeof y!="function")throw Error(d(191,y));y.call(p)}}}var Ka={},yi=fi(Ka),Ya=fi(Ka),is=fi(Ka);function vi(t){if(t===Ka)throw Error(d(174));return t}function ia(t,r){switch(Qt(is,r),Qt(Ya,t),Qt(yi,Ka),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:ut(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=ut(r,t)}tn(yi),Qt(yi,r)}function Ii(){tn(yi),tn(Ya),tn(is)}function Tu(t){vi(is.current);var r=vi(yi.current),o=ut(r,t.type);r!==o&&(Qt(Ya,t),Qt(yi,o))}function ju(t){Ya.current===t&&(tn(yi),tn(Ya))}var un=fi(0);function xi(t){for(var r=t;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var As=[];function sa(){for(var t=0;t<As.length;t++)As[t]._workInProgressVersionPrimary=null;As.length=0}var Fl=W.ReactCurrentDispatcher,Wl=W.ReactCurrentBatchConfig,aa=0,mn=null,Bn=null,At=null,Go=!1,Ko=!1,Yo=0,Sp=0;function nr(){throw Error(d(321))}function Hl(t,r){if(r===null)return!1;for(var o=0;o<r.length&&o<t.length;o++)if(!Sn(t[o],r[o]))return!1;return!0}function Bl(t,r,o,p,y,w){if(aa=w,mn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Fl.current=t===null||t.memoizedState===null?Cp:Fu,t=o(p,y),Ko){w=0;do{if(Ko=!1,Yo=0,25<=w)throw Error(d(301));w+=1,At=Bn=null,r.updateQueue=null,Fl.current=Jo,t=o(p,y)}while(Ko)}if(Fl.current=Vo,r=Bn!==null&&Bn.next!==null,aa=0,At=Bn=mn=null,Go=!1,r)throw Error(d(300));return t}function Nu(){var t=Yo!==0;return Yo=0,t}function Oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return At===null?mn.memoizedState=At=t:At=At.next=t,At}function ni(){if(Bn===null){var t=mn.alternate;t=t!==null?t.memoizedState:null}else t=Bn.next;var r=At===null?mn.memoizedState:At.next;if(r!==null)At=r,Bn=t;else{if(t===null)throw Error(d(310));Bn=t,t={memoizedState:Bn.memoizedState,baseState:Bn.baseState,baseQueue:Bn.baseQueue,queue:Bn.queue,next:null},At===null?mn.memoizedState=At=t:At=At.next=t}return At}function ri(t,r){return typeof r=="function"?r(t):r}function oa(t){var r=ni(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=Bn,y=p.baseQueue,w=o.pending;if(w!==null){if(y!==null){var M=y.next;y.next=w.next,w.next=M}p.baseQueue=y=w,o.pending=null}if(y!==null){w=y.next,p=p.baseState;var X=M=null,ne=null,ve=w;do{var Re=ve.lane;if((aa&Re)===Re)ne!==null&&(ne=ne.next={lane:0,action:ve.action,hasEagerState:ve.hasEagerState,eagerState:ve.eagerState,next:null}),p=ve.hasEagerState?ve.eagerState:t(p,ve.action);else{var De={lane:Re,action:ve.action,hasEagerState:ve.hasEagerState,eagerState:ve.eagerState,next:null};ne===null?(X=ne=De,M=p):ne=ne.next=De,mn.lanes|=Re,_r|=Re}ve=ve.next}while(ve!==null&&ve!==w);ne===null?M=p:ne.next=X,Sn(p,r.memoizedState)||(rr=!0),r.memoizedState=p,r.baseState=M,r.baseQueue=ne,o.lastRenderedState=p}if(t=o.interleaved,t!==null){y=t;do w=y.lane,mn.lanes|=w,_r|=w,y=y.next;while(y!==t)}else y===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Va(t){var r=ni(),o=r.queue;if(o===null)throw Error(d(311));o.lastRenderedReducer=t;var p=o.dispatch,y=o.pending,w=r.memoizedState;if(y!==null){o.pending=null;var M=y=y.next;do w=t(w,M.action),M=M.next;while(M!==y);Sn(w,r.memoizedState)||(rr=!0),r.memoizedState=w,r.baseQueue===null&&(r.baseState=w),o.lastRenderedState=w}return[w,p]}function Ja(){}function Di(t,r){var o=mn,p=ni(),y=r(),w=!Sn(p.memoizedState,y);if(w&&(p.memoizedState=y,rr=!0),p=p.queue,Au(la.bind(null,o,p,t),[t]),p.getSnapshot!==r||w||At!==null&&At.memoizedState.tag&1){if(o.flags|=2048,Rs(9,Zc.bind(null,o,p,y,r),void 0,null),Ot===null)throw Error(d(349));(aa&30)!==0||Qc(o,r,y)}return y}function Qc(t,r,o){t.flags|=16384,t={getSnapshot:r,value:o},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.stores=[t]):(o=r.stores,o===null?r.stores=[t]:o.push(t))}function Zc(t,r,o,p){r.value=o,r.getSnapshot=p,Eu(r)&&Lu(t)}function la(t,r,o){return o(function(){Eu(r)&&Lu(t)})}function Eu(t){var r=t.getSnapshot;t=t.value;try{var o=r();return!Sn(t,o)}catch{return!0}}function Lu(t){var r=Ai(t,1);r!==null&&as(r,t,1,-1)}function Pu(t){var r=Oi();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ri,lastRenderedState:t},r.queue=t,t=t.dispatch=Du.bind(null,mn,t),[r.memoizedState,t]}function Rs(t,r,o,p){return t={tag:t,create:r,destroy:o,deps:p,next:null},r=mn.updateQueue,r===null?(r={lastEffect:null,stores:null},mn.updateQueue=r,r.lastEffect=t.next=t):(o=r.lastEffect,o===null?r.lastEffect=t.next=t:(p=o.next,o.next=t,t.next=p,r.lastEffect=t)),t}function ua(){return ni().memoizedState}function Xa(t,r,o,p){var y=Oi();mn.flags|=t,y.memoizedState=Rs(1|r,o,void 0,p===void 0?null:p)}function Qa(t,r,o,p){var y=ni();p=p===void 0?null:p;var w=void 0;if(Bn!==null){var M=Bn.memoizedState;if(w=M.destroy,p!==null&&Hl(p,M.deps)){y.memoizedState=Rs(r,o,w,p);return}}mn.flags|=t,y.memoizedState=Rs(1|r,o,w,p)}function Ul(t,r){return Xa(8390656,8,t,r)}function Au(t,r){return Qa(2048,8,t,r)}function Za(t,r){return Qa(4,2,t,r)}function Ru(t,r){return Qa(4,4,t,r)}function ed(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function Iu(t,r,o){return o=o!=null?o.concat([t]):null,Qa(4,4,ed.bind(null,r,t),o)}function eo(){}function td(t,r){var o=ni();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Hl(r,p[1])?p[0]:(o.memoizedState=[t,r],t)}function nd(t,r){var o=ni();r=r===void 0?null:r;var p=o.memoizedState;return p!==null&&r!==null&&Hl(r,p[1])?p[0]:(t=t(),o.memoizedState=[t,r],t)}function to(t,r,o){return(aa&21)===0?(t.baseState&&(t.baseState=!1,rr=!0),t.memoizedState=o):(Sn(o,r)||(o=yo(),mn.lanes|=o,_r|=o,t.baseState=!0),r)}function rd(t,r){var o=Lt;Lt=o!==0&&4>o?o:4,t(!0);var p=Wl.transition;Wl.transition={};try{t(!1),r()}finally{Lt=o,Wl.transition=p}}function Ou(){return ni().memoizedState}function _p(t,r,o){var p=so(t);if(o={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null},Mu(t))id(r,o);else if(o=qo(t,r,o,p),o!==null){var y=qr();as(o,t,p,y),zu(o,r,p)}}function Du(t,r,o){var p=so(t),y={lane:p,action:o,hasEagerState:!1,eagerState:null,next:null};if(Mu(t))id(r,y);else{var w=t.alternate;if(t.lanes===0&&(w===null||w.lanes===0)&&(w=r.lastRenderedReducer,w!==null))try{var M=r.lastRenderedState,X=w(M,o);if(y.hasEagerState=!0,y.eagerState=X,Sn(X,M)){var ne=r.interleaved;ne===null?(y.next=y,Ps(r)):(y.next=ne.next,ne.next=y),r.interleaved=y;return}}catch{}finally{}o=qo(t,r,y,p),o!==null&&(y=qr(),as(o,t,p,y),zu(o,r,p))}}function Mu(t){var r=t.alternate;return t===mn||r!==null&&r===mn}function id(t,r){Ko=Go=!0;var o=t.pending;o===null?r.next=r:(r.next=o.next,o.next=r),t.pending=r}function zu(t,r,o){if((o&4194240)!==0){var p=r.lanes;p&=t.pendingLanes,o|=p,r.lanes=o,Ws(t,o)}}var Vo={readContext:Ur,useCallback:nr,useContext:nr,useEffect:nr,useImperativeHandle:nr,useInsertionEffect:nr,useLayoutEffect:nr,useMemo:nr,useReducer:nr,useRef:nr,useState:nr,useDebugValue:nr,useDeferredValue:nr,useTransition:nr,useMutableSource:nr,useSyncExternalStore:nr,useId:nr,unstable_isNewReconciler:!1},Cp={readContext:Ur,useCallback:function(t,r){return Oi().memoizedState=[t,r===void 0?null:r],t},useContext:Ur,useEffect:Ul,useImperativeHandle:function(t,r,o){return o=o!=null?o.concat([t]):null,Xa(4194308,4,ed.bind(null,r,t),o)},useLayoutEffect:function(t,r){return Xa(4194308,4,t,r)},useInsertionEffect:function(t,r){return Xa(4,2,t,r)},useMemo:function(t,r){var o=Oi();return r=r===void 0?null:r,t=t(),o.memoizedState=[t,r],t},useReducer:function(t,r,o){var p=Oi();return r=o!==void 0?o(r):r,p.memoizedState=p.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},p.queue=t,t=t.dispatch=_p.bind(null,mn,t),[p.memoizedState,t]},useRef:function(t){var r=Oi();return t={current:t},r.memoizedState=t},useState:Pu,useDebugValue:eo,useDeferredValue:function(t){return Oi().memoizedState=t},useTransition:function(){var t=Pu(!1),r=t[0];return t=rd.bind(null,t[1]),Oi().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,o){var p=mn,y=Oi();if(nn){if(o===void 0)throw Error(d(407));o=o()}else{if(o=r(),Ot===null)throw Error(d(349));(aa&30)!==0||Qc(p,r,o)}y.memoizedState=o;var w={value:o,getSnapshot:r};return y.queue=w,Ul(la.bind(null,p,w,t),[t]),p.flags|=2048,Rs(9,Zc.bind(null,p,w,o,r),void 0,null),o},useId:function(){var t=Oi(),r=Ot.identifierPrefix;if(nn){var o=Pi,p=mi;o=(p&~(1<<32-be(p)-1)).toString(32)+o,r=":"+r+"R"+o,o=Yo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=Sp++,r=":"+r+"r"+o.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},Fu={readContext:Ur,useCallback:td,useContext:Ur,useEffect:Au,useImperativeHandle:Iu,useInsertionEffect:Za,useLayoutEffect:Ru,useMemo:nd,useReducer:oa,useRef:ua,useState:function(){return oa(ri)},useDebugValue:eo,useDeferredValue:function(t){var r=ni();return to(r,Bn.memoizedState,t)},useTransition:function(){var t=oa(ri)[0],r=ni().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Di,useId:Ou,unstable_isNewReconciler:!1},Jo={readContext:Ur,useCallback:td,useContext:Ur,useEffect:Au,useImperativeHandle:Iu,useInsertionEffect:Za,useLayoutEffect:Ru,useMemo:nd,useReducer:Va,useRef:ua,useState:function(){return Va(ri)},useDebugValue:eo,useDeferredValue:function(t){var r=ni();return Bn===null?r.memoizedState=t:to(r,Bn.memoizedState,t)},useTransition:function(){var t=Va(ri)[0],r=ni().memoizedState;return[t,r]},useMutableSource:Ja,useSyncExternalStore:Di,useId:Ou,unstable_isNewReconciler:!1};function xr(t,r){if(t&&t.defaultProps){r=q({},r),t=t.defaultProps;for(var o in t)r[o]===void 0&&(r[o]=t[o]);return r}return r}function Wu(t,r,o,p){r=t.memoizedState,o=o(p,r),o=o==null?r:q({},r,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Xo={isMounted:function(t){return(t=t._reactInternals)?Dn(t)===t:!1},enqueueSetState:function(t,r,o){t=t._reactInternals;var p=qr(),y=so(t),w=Ri(p,y);w.payload=r,o!=null&&(w.callback=o),r=gi(t,w,y),r!==null&&(as(r,t,y,p),$o(r,t,y))},enqueueReplaceState:function(t,r,o){t=t._reactInternals;var p=qr(),y=so(t),w=Ri(p,y);w.tag=1,w.payload=r,o!=null&&(w.callback=o),r=gi(t,w,y),r!==null&&(as(r,t,y,p),$o(r,t,y))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var o=qr(),p=so(t),y=Ri(o,p);y.tag=2,r!=null&&(y.callback=r),r=gi(t,y,p),r!==null&&(as(r,t,p,o),$o(r,t,p))}};function sd(t,r,o,p,y,w,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(p,w,M):r.prototype&&r.prototype.isPureReactComponent?!Aa(o,p)||!Aa(y,w):!0}function ad(t,r,o){var p=!1,y=Ts,w=r.contextType;return typeof w=="object"&&w!==null?w=Ur(w):(y=cr(r)?ns:Jn.current,p=r.contextTypes,w=(p=p!=null)?za(t,y):Ts),r=new r(o,w),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Xo,t.stateNode=r,r._reactInternals=t,p&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=y,t.__reactInternalMemoizedMaskedChildContext=w),r}function od(t,r,o,p){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,p),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,p),r.state!==t&&Xo.enqueueReplaceState(r,r.state,null)}function Hu(t,r,o,p){var y=t.stateNode;y.props=o,y.state=t.memoizedState,y.refs={},Ml(t);var w=r.contextType;typeof w=="object"&&w!==null?y.context=Ur(w):(w=cr(r)?ns:Jn.current,y.context=za(t,w)),y.state=t.memoizedState,w=r.getDerivedStateFromProps,typeof w=="function"&&(Wu(t,r,w,o),y.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof y.getSnapshotBeforeUpdate=="function"||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(r=y.state,typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount(),r!==y.state&&Xo.enqueueReplaceState(y,y.state,null),zl(t,o,y,p),y.state=t.memoizedState),typeof y.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,r){try{var o="",p=r;do o+=Ue(p),p=p.return;while(p);var y=o}catch(w){y=`
Error generating stack: `+w.message+`
`+w.stack}return{value:t,source:r,stack:y,digest:null}}function Bu(t,r,o){return{value:t,source:null,stack:o??null,digest:r??null}}function Uu(t,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var ld=typeof WeakMap=="function"?WeakMap:Map;function ql(t,r,o){o=Ri(-1,o),o.tag=3,o.payload={element:null};var p=r.value;return o.callback=function(){md||(md=!0,jp=p),Uu(t,r)},o}function qu(t,r,o){o=Ri(-1,o),o.tag=3;var p=t.type.getDerivedStateFromError;if(typeof p=="function"){var y=r.value;o.payload=function(){return p(y)},o.callback=function(){Uu(t,r)}}var w=t.stateNode;return w!==null&&typeof w.componentDidCatch=="function"&&(o.callback=function(){Uu(t,r),typeof p!="function"&&(ro===null?ro=new Set([this]):ro.add(this));var M=r.stack;this.componentDidCatch(r.value,{componentStack:M!==null?M:""})}),o}function ud(t,r,o){var p=t.pingCache;if(p===null){p=t.pingCache=new ld;var y=new Set;p.set(r,y)}else y=p.get(r),y===void 0&&(y=new Set,p.set(r,y));y.has(o)||(y.add(o),t=ny.bind(null,t,r,o),r.then(t,t))}function $u(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function da(t,r,o,p,y){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Ri(-1,1),r.tag=2,gi(o,r,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=y,t)}var cd=W.ReactCurrentOwner,rr=!1;function br(t,r,o,p){r.child=t===null?Bo(r,null,o,p):Es(r,t.child,o,p)}function dd(t,r,o,p,y){o=o.render;var w=r.ref;return ta(r,y),p=Bl(t,r,o,p,w,y),o=Nu(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~y,Pr(t,r,y)):(nn&&o&&Qs(r),r.flags|=1,br(t,r,p,y),r.child)}function pd(t,r,o,p,y){if(t===null){var w=o.type;return typeof w=="function"&&!Ip(w)&&w.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=w,Zt(t,r,w,p,y)):(t=wd(o.type,null,p,r,r.mode,y),t.ref=r.ref,t.return=r,r.child=t)}if(w=t.child,(t.lanes&y)===0){var M=w.memoizedProps;if(o=o.compare,o=o!==null?o:Aa,o(M,p)&&t.ref===r.ref)return Pr(t,r,y)}return r.flags|=1,t=oo(w,p),t.ref=r.ref,t.return=r,r.child=t}function Zt(t,r,o,p,y){if(t!==null){var w=t.memoizedProps;if(Aa(w,p)&&t.ref===r.ref)if(rr=!1,r.pendingProps=p=w,(t.lanes&y)!==0)(t.flags&131072)!==0&&(rr=!0);else return r.lanes=t.lanes,Pr(t,r,y)}return pa(t,r,o,p,y)}function hd(t,r,o){var p=r.pendingProps,y=p.children,w=t!==null?t.memoizedState:null;if(p.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Qt(Sr,qt),qt|=o;else{if((o&1073741824)===0)return t=w!==null?w.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,Qt(Sr,qt),qt|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},p=w!==null?w.baseLanes:o,Qt(Sr,qt),qt|=p}else w!==null?(p=w.baseLanes|o,r.memoizedState=null):p=o,Qt(Sr,qt),qt|=p;return br(t,r,y,o),r.child}function $l(t,r){var o=r.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function pa(t,r,o,p,y){var w=cr(o)?ns:Jn.current;return w=za(r,w),ta(r,y),o=Bl(t,r,o,p,w,y),p=Nu(),t!==null&&!rr?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~y,Pr(t,r,y)):(nn&&p&&Qs(r),r.flags|=1,br(t,r,o,y),r.child)}function ii(t,r,o,p,y){if(cr(o)){var w=!0;Wa(r)}else w=!1;if(ta(r,y),r.stateNode===null)Ql(t,r),ad(r,o,p),Hu(r,o,p,y),p=!0;else if(t===null){var M=r.stateNode,X=r.memoizedProps;M.props=X;var ne=M.context,ve=o.contextType;typeof ve=="object"&&ve!==null?ve=Ur(ve):(ve=cr(o)?ns:Jn.current,ve=za(r,ve));var Re=o.getDerivedStateFromProps,De=typeof Re=="function"||typeof M.getSnapshotBeforeUpdate=="function";De||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(X!==p||ne!==ve)&&od(r,M,p,ve),rs=!1;var Pe=r.memoizedState;M.state=Pe,zl(r,p,M,y),ne=r.memoizedState,X!==p||Pe!==ne||yr.current||rs?(typeof Re=="function"&&(Wu(r,o,Re,p),ne=r.memoizedState),(X=rs||sd(r,o,X,p,Pe,ne,ve))?(De||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(r.flags|=4194308)):(typeof M.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=p,r.memoizedState=ne),M.props=p,M.state=ne,M.context=ve,p=X):(typeof M.componentDidMount=="function"&&(r.flags|=4194308),p=!1)}else{M=r.stateNode,na(t,r),X=r.memoizedProps,ve=r.type===r.elementType?X:xr(r.type,X),M.props=ve,De=r.pendingProps,Pe=M.context,ne=o.contextType,typeof ne=="object"&&ne!==null?ne=Ur(ne):(ne=cr(o)?ns:Jn.current,ne=za(r,ne));var et=o.getDerivedStateFromProps;(Re=typeof et=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(X!==De||Pe!==ne)&&od(r,M,p,ne),rs=!1,Pe=r.memoizedState,M.state=Pe,zl(r,p,M,y);var st=r.memoizedState;X!==De||Pe!==st||yr.current||rs?(typeof et=="function"&&(Wu(r,o,et,p),st=r.memoizedState),(ve=rs||sd(r,o,ve,p,Pe,st,ne)||!1)?(Re||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(p,st,ne),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(p,st,ne)),typeof M.componentDidUpdate=="function"&&(r.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof M.componentDidUpdate!="function"||X===t.memoizedProps&&Pe===t.memoizedState||(r.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||X===t.memoizedProps&&Pe===t.memoizedState||(r.flags|=1024),r.memoizedProps=p,r.memoizedState=st),M.props=p,M.state=st,M.context=ne,p=ve):(typeof M.componentDidUpdate!="function"||X===t.memoizedProps&&Pe===t.memoizedState||(r.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||X===t.memoizedProps&&Pe===t.memoizedState||(r.flags|=1024),p=!1)}return no(t,r,o,p,w,y)}function no(t,r,o,p,y,w){$l(t,r);var M=(r.flags&128)!==0;if(!p&&!M)return y&&Su(r,o,!1),Pr(t,r,w);p=r.stateNode,cd.current=r;var X=M&&typeof o.getDerivedStateFromError!="function"?null:p.render();return r.flags|=1,t!==null&&M?(r.child=Es(r,t.child,null,w),r.child=Es(r,null,X,w)):br(t,r,X,w),r.memoizedState=p.state,y&&Su(r,o,!0),r.child}function Gl(t){var r=t.stateNode;r.pendingContext?wu(t,r.pendingContext,r.pendingContext!==r.context):r.context&&wu(t,r.context,!1),ia(t,r.containerInfo)}function Gu(t,r,o,p,y){return Ba(),Ua(y),r.flags|=256,br(t,r,o,p),r.child}var Kl={dehydrated:null,treeContext:null,retryLane:0};function Yl(t){return{baseLanes:t,cachePool:null,transitions:null}}function Vl(t,r,o){var p=r.pendingProps,y=un.current,w=!1,M=(r.flags&128)!==0,X;if((X=M)||(X=t!==null&&t.memoizedState===null?!1:(y&2)!==0),X?(w=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(y|=1),Qt(un,y&1),t===null)return Il(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(M=p.children,t=p.fallback,w?(p=r.mode,w=r.child,M={mode:"hidden",children:M},(p&1)===0&&w!==null?(w.childLanes=0,w.pendingProps=M):w=kd(M,p,0,null),t=il(t,p,o,null),w.return=r,t.return=r,w.sibling=t,r.child=w,r.child.memoizedState=Yl(o),r.memoizedState=Kl,t):Jl(r,M));if(y=t.memoizedState,y!==null&&(X=y.dehydrated,X!==null))return Ku(t,r,M,p,X,y,o);if(w){w=p.fallback,M=r.mode,y=t.child,X=y.sibling;var ne={mode:"hidden",children:p.children};return(M&1)===0&&r.child!==y?(p=r.child,p.childLanes=0,p.pendingProps=ne,r.deletions=null):(p=oo(y,ne),p.subtreeFlags=y.subtreeFlags&14680064),X!==null?w=oo(X,w):(w=il(w,M,o,null),w.flags|=2),w.return=r,p.return=r,p.sibling=w,r.child=p,p=w,w=r.child,M=t.child.memoizedState,M=M===null?Yl(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},w.memoizedState=M,w.childLanes=t.childLanes&~o,r.memoizedState=Kl,p}return w=t.child,t=w.sibling,p=oo(w,{mode:"visible",children:p.children}),(r.mode&1)===0&&(p.lanes=o),p.return=r,p.sibling=null,t!==null&&(o=r.deletions,o===null?(r.deletions=[t],r.flags|=16):o.push(t)),r.child=p,r.memoizedState=null,p}function Jl(t,r){return r=kd({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function Xl(t,r,o,p){return p!==null&&Ua(p),Es(r,t.child,null,o),t=Jl(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function Ku(t,r,o,p,y,w,M){if(o)return r.flags&256?(r.flags&=-257,p=Bu(Error(d(422))),Xl(t,r,M,p)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(w=p.fallback,y=r.mode,p=kd({mode:"visible",children:p.children},y,0,null),w=il(w,y,M,null),w.flags|=2,p.return=r,w.return=r,p.sibling=w,r.child=p,(r.mode&1)!==0&&Es(r,t.child,null,M),r.child.memoizedState=Yl(M),r.memoizedState=Kl,w);if((r.mode&1)===0)return Xl(t,r,M,null);if(y.data==="$!"){if(p=y.nextSibling&&y.nextSibling.dataset,p)var X=p.dgst;return p=X,w=Error(d(419)),p=Bu(w,p,void 0),Xl(t,r,M,p)}if(X=(M&t.childLanes)!==0,rr||X){if(p=Ot,p!==null){switch(M&-M){case 4:y=2;break;case 16:y=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:y=32;break;case 536870912:y=268435456;break;default:y=0}y=(y&(p.suspendedLanes|M))!==0?0:y,y!==0&&y!==w.retryLane&&(w.retryLane=y,Ai(t,y),as(p,t,y,-1))}return Rp(),p=Bu(Error(d(421))),Xl(t,r,M,p)}return y.data==="$?"?(r.flags|=128,r.child=t.child,r=ry.bind(null,t),y._reactRetry=r,null):(t=w.treeContext,Ln=_s(y.nextSibling),vr=r,nn=!0,ti=null,t!==null&&(Fn[Wn++]=mi,Fn[Wn++]=Pi,Fn[Wn++]=Ns,mi=t.id,Pi=t.overflow,Ns=r),r=Jl(r,p.children),r.flags|=4096,r)}function Yu(t,r,o){t.lanes|=r;var p=t.alternate;p!==null&&(p.lanes|=r),$a(t.return,r,o)}function Rt(t,r,o,p,y){var w=t.memoizedState;w===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:p,tail:o,tailMode:y}:(w.isBackwards=r,w.rendering=null,w.renderingStartTime=0,w.last=p,w.tail=o,w.tailMode=y)}function Vu(t,r,o){var p=r.pendingProps,y=p.revealOrder,w=p.tail;if(br(t,r,p.children,o),p=un.current,(p&2)!==0)p=p&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Yu(t,o,r);else if(t.tag===19)Yu(t,o,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}p&=1}if(Qt(un,p),(r.mode&1)===0)r.memoizedState=null;else switch(y){case"forwards":for(o=r.child,y=null;o!==null;)t=o.alternate,t!==null&&xi(t)===null&&(y=o),o=o.sibling;o=y,o===null?(y=r.child,r.child=null):(y=o.sibling,o.sibling=null),Rt(r,!1,y,o,w);break;case"backwards":for(o=null,y=r.child,r.child=null;y!==null;){if(t=y.alternate,t!==null&&xi(t)===null){r.child=y;break}t=y.sibling,y.sibling=o,o=y,y=t}Rt(r,!0,o,null,w);break;case"together":Rt(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Ql(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function Pr(t,r,o){if(t!==null&&(r.dependencies=t.dependencies),_r|=r.lanes,(o&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(d(153));if(r.child!==null){for(t=r.child,o=oo(t,t.pendingProps),r.child=o,o.return=r;t.sibling!==null;)t=t.sibling,o=o.sibling=oo(t,t.pendingProps),o.return=r;o.sibling=null}return r.child}function Tp(t,r,o){switch(r.tag){case 3:Gl(r),Ba();break;case 5:Tu(r);break;case 1:cr(r.type)&&Wa(r);break;case 4:ia(r,r.stateNode.containerInfo);break;case 10:var p=r.type._context,y=r.memoizedProps.value;Qt(Uo,p._currentValue),p._currentValue=y;break;case 13:if(p=r.memoizedState,p!==null)return p.dehydrated!==null?(Qt(un,un.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?Vl(t,r,o):(Qt(un,un.current&1),t=Pr(t,r,o),t!==null?t.sibling:null);Qt(un,un.current&1);break;case 19:if(p=(o&r.childLanes)!==0,(t.flags&128)!==0){if(p)return Vu(t,r,o);r.flags|=128}if(y=r.memoizedState,y!==null&&(y.rendering=null,y.tail=null,y.lastEffect=null),Qt(un,un.current),p)break;return null;case 22:case 23:return r.lanes=0,hd(t,r,o)}return Pr(t,r,o)}var Qo,Ju,gn,fd;Qo=function(t,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ju=function(){},gn=function(t,r,o,p){var y=t.memoizedProps;if(y!==p){t=r.stateNode,vi(yi.current);var w=null;switch(o){case"input":y=Bt(t,y),p=Bt(t,p),w=[];break;case"select":y=q({},y,{value:void 0}),p=q({},p,{value:void 0}),w=[];break;case"textarea":y=ce(t,y),p=ce(t,p),w=[];break;default:typeof y.onClick!="function"&&typeof p.onClick=="function"&&(t.onclick=Ss)}wi(o,p);var M;o=null;for(ve in y)if(!p.hasOwnProperty(ve)&&y.hasOwnProperty(ve)&&y[ve]!=null)if(ve==="style"){var X=y[ve];for(M in X)X.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else ve!=="dangerouslySetInnerHTML"&&ve!=="children"&&ve!=="suppressContentEditableWarning"&&ve!=="suppressHydrationWarning"&&ve!=="autoFocus"&&(m.hasOwnProperty(ve)?w||(w=[]):(w=w||[]).push(ve,null));for(ve in p){var ne=p[ve];if(X=y!=null?y[ve]:void 0,p.hasOwnProperty(ve)&&ne!==X&&(ne!=null||X!=null))if(ve==="style")if(X){for(M in X)!X.hasOwnProperty(M)||ne&&ne.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in ne)ne.hasOwnProperty(M)&&X[M]!==ne[M]&&(o||(o={}),o[M]=ne[M])}else o||(w||(w=[]),w.push(ve,o)),o=ne;else ve==="dangerouslySetInnerHTML"?(ne=ne?ne.__html:void 0,X=X?X.__html:void 0,ne!=null&&X!==ne&&(w=w||[]).push(ve,ne)):ve==="children"?typeof ne!="string"&&typeof ne!="number"||(w=w||[]).push(ve,""+ne):ve!=="suppressContentEditableWarning"&&ve!=="suppressHydrationWarning"&&(m.hasOwnProperty(ve)?(ne!=null&&ve==="onScroll"&&Wt("scroll",t),w||X===ne||(w=[])):(w=w||[]).push(ve,ne))}o&&(w=w||[]).push("style",o);var ve=w;(r.updateQueue=ve)&&(r.flags|=4)}},fd=function(t,r,o,p){o!==p&&(r.flags|=4)};function Zo(t,r){if(!nn)switch(t.tailMode){case"hidden":r=t.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var p=null;o!==null;)o.alternate!==null&&(p=o),o=o.sibling;p===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:p.sibling=null}}function dr(t){var r=t.alternate!==null&&t.alternate.child===t.child,o=0,p=0;if(r)for(var y=t.child;y!==null;)o|=y.lanes|y.childLanes,p|=y.subtreeFlags&14680064,p|=y.flags&14680064,y.return=t,y=y.sibling;else for(y=t.child;y!==null;)o|=y.lanes|y.childLanes,p|=y.subtreeFlags,p|=y.flags,y.return=t,y=y.sibling;return t.subtreeFlags|=p,t.childLanes=o,r}function Zl(t,r,o){var p=r.pendingProps;switch(Rl(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dr(r),null;case 1:return cr(r.type)&&Fa(),dr(r),null;case 3:return p=r.stateNode,Ii(),tn(yr),tn(Jn),sa(),p.pendingContext&&(p.context=p.pendingContext,p.pendingContext=null),(t===null||t.child===null)&&(Wo(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,ti!==null&&(Lp(ti),ti=null))),Ju(t,r),dr(r),null;case 5:ju(r);var y=vi(is.current);if(o=r.type,t!==null&&r.stateNode!=null)gn(t,r,o,p,y),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!p){if(r.stateNode===null)throw Error(d(166));return dr(r),null}if(t=vi(yi.current),Wo(r)){p=r.stateNode,o=r.type;var w=r.memoizedProps;switch(p[Ei]=r,p[Mo]=w,t=(r.mode&1)!==0,o){case"dialog":Wt("cancel",p),Wt("close",p);break;case"iframe":case"object":case"embed":Wt("load",p);break;case"video":case"audio":for(y=0;y<$s.length;y++)Wt($s[y],p);break;case"source":Wt("error",p);break;case"img":case"image":case"link":Wt("error",p),Wt("load",p);break;case"details":Wt("toggle",p);break;case"input":on(p,w),Wt("invalid",p);break;case"select":p._wrapperState={wasMultiple:!!w.multiple},Wt("invalid",p);break;case"textarea":Te(p,w),Wt("invalid",p)}wi(o,w),y=null;for(var M in w)if(w.hasOwnProperty(M)){var X=w[M];M==="children"?typeof X=="string"?p.textContent!==X&&(w.suppressHydrationWarning!==!0&&Oo(p.textContent,X,t),y=["children",X]):typeof X=="number"&&p.textContent!==""+X&&(w.suppressHydrationWarning!==!0&&Oo(p.textContent,X,t),y=["children",""+X]):m.hasOwnProperty(M)&&X!=null&&M==="onScroll"&&Wt("scroll",p)}switch(o){case"input":Ve(p),at(p,w,!0);break;case"textarea":Ve(p),pt(p);break;case"select":case"option":break;default:typeof w.onClick=="function"&&(p.onclick=Ss)}p=y,r.updateQueue=p,p!==null&&(r.flags|=4)}else{M=y.nodeType===9?y:y.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ge(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=M.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof p.is=="string"?t=M.createElement(o,{is:p.is}):(t=M.createElement(o),o==="select"&&(M=t,p.multiple?M.multiple=!0:p.size&&(M.size=p.size))):t=M.createElementNS(t,o),t[Ei]=r,t[Mo]=p,Qo(t,r,!1,!1),r.stateNode=t;e:{switch(M=St(o,p),o){case"dialog":Wt("cancel",t),Wt("close",t),y=p;break;case"iframe":case"object":case"embed":Wt("load",t),y=p;break;case"video":case"audio":for(y=0;y<$s.length;y++)Wt($s[y],t);y=p;break;case"source":Wt("error",t),y=p;break;case"img":case"image":case"link":Wt("error",t),Wt("load",t),y=p;break;case"details":Wt("toggle",t),y=p;break;case"input":on(t,p),y=Bt(t,p),Wt("invalid",t);break;case"option":y=p;break;case"select":t._wrapperState={wasMultiple:!!p.multiple},y=q({},p,{value:void 0}),Wt("invalid",t);break;case"textarea":Te(t,p),y=ce(t,p),Wt("invalid",t);break;default:y=p}wi(o,y),X=y;for(w in X)if(X.hasOwnProperty(w)){var ne=X[w];w==="style"?Rr(t,ne):w==="dangerouslySetInnerHTML"?(ne=ne?ne.__html:void 0,ne!=null&&Ct(t,ne)):w==="children"?typeof ne=="string"?(o!=="textarea"||ne!=="")&&yt(t,ne):typeof ne=="number"&&yt(t,""+ne):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(m.hasOwnProperty(w)?ne!=null&&w==="onScroll"&&Wt("scroll",t):ne!=null&&A(t,w,ne,M))}switch(o){case"input":Ve(t),at(t,p,!1);break;case"textarea":Ve(t),pt(t);break;case"option":p.value!=null&&t.setAttribute("value",""+$e(p.value));break;case"select":t.multiple=!!p.multiple,w=p.value,w!=null?Ke(t,!!p.multiple,w,!1):p.defaultValue!=null&&Ke(t,!!p.multiple,p.defaultValue,!0);break;default:typeof y.onClick=="function"&&(t.onclick=Ss)}switch(o){case"button":case"input":case"select":case"textarea":p=!!p.autoFocus;break e;case"img":p=!0;break e;default:p=!1}}p&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return dr(r),null;case 6:if(t&&r.stateNode!=null)fd(t,r,t.memoizedProps,p);else{if(typeof p!="string"&&r.stateNode===null)throw Error(d(166));if(o=vi(is.current),vi(yi.current),Wo(r)){if(p=r.stateNode,o=r.memoizedProps,p[Ei]=r,(w=p.nodeValue!==o)&&(t=vr,t!==null))switch(t.tag){case 3:Oo(p.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Oo(p.nodeValue,o,(t.mode&1)!==0)}w&&(r.flags|=4)}else p=(o.nodeType===9?o:o.ownerDocument).createTextNode(p),p[Ei]=r,r.stateNode=p}return dr(r),null;case 13:if(tn(un),p=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(nn&&Ln!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Jc(),Ba(),r.flags|=98560,w=!1;else if(w=Wo(r),p!==null&&p.dehydrated!==null){if(t===null){if(!w)throw Error(d(318));if(w=r.memoizedState,w=w!==null?w.dehydrated:null,!w)throw Error(d(317));w[Ei]=r}else Ba(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;dr(r),w=!1}else ti!==null&&(Lp(ti),ti=null),w=!0;if(!w)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(p=p!==null,p!==(t!==null&&t.memoizedState!==null)&&p&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(un.current&1)!==0?Nt===0&&(Nt=3):Rp())),r.updateQueue!==null&&(r.flags|=4),dr(r),null);case 4:return Ii(),Ju(t,r),t===null&&ws(r.stateNode.containerInfo),dr(r),null;case 10:return Hn(r.type._context),dr(r),null;case 17:return cr(r.type)&&Fa(),dr(r),null;case 19:if(tn(un),w=r.memoizedState,w===null)return dr(r),null;if(p=(r.flags&128)!==0,M=w.rendering,M===null)if(p)Zo(w,!1);else{if(Nt!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(M=xi(t),M!==null){for(r.flags|=128,Zo(w,!1),p=M.updateQueue,p!==null&&(r.updateQueue=p,r.flags|=4),r.subtreeFlags=0,p=o,o=r.child;o!==null;)w=o,t=p,w.flags&=14680066,M=w.alternate,M===null?(w.childLanes=0,w.lanes=t,w.child=null,w.subtreeFlags=0,w.memoizedProps=null,w.memoizedState=null,w.updateQueue=null,w.dependencies=null,w.stateNode=null):(w.childLanes=M.childLanes,w.lanes=M.lanes,w.child=M.child,w.subtreeFlags=0,w.deletions=null,w.memoizedProps=M.memoizedProps,w.memoizedState=M.memoizedState,w.updateQueue=M.updateQueue,w.type=M.type,t=M.dependencies,w.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Qt(un,un.current&1|2),r.child}t=t.sibling}w.tail!==null&&mt()>eu&&(r.flags|=128,p=!0,Zo(w,!1),r.lanes=4194304)}else{if(!p)if(t=xi(M),t!==null){if(r.flags|=128,p=!0,o=t.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),Zo(w,!0),w.tail===null&&w.tailMode==="hidden"&&!M.alternate&&!nn)return dr(r),null}else 2*mt()-w.renderingStartTime>eu&&o!==1073741824&&(r.flags|=128,p=!0,Zo(w,!1),r.lanes=4194304);w.isBackwards?(M.sibling=r.child,r.child=M):(o=w.last,o!==null?o.sibling=M:r.child=M,w.last=M)}return w.tail!==null?(r=w.tail,w.rendering=r,w.tail=r.sibling,w.renderingStartTime=mt(),r.sibling=null,o=un.current,Qt(un,p?o&1|2:o&1),r):(dr(r),null);case 22:case 23:return Ap(),p=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==p&&(r.flags|=8192),p&&(r.mode&1)!==0?(qt&1073741824)!==0&&(dr(r),r.subtreeFlags&6&&(r.flags|=8192)):dr(r),null;case 24:return null;case 25:return null}throw Error(d(156,r.tag))}function e(t,r){switch(Rl(r),r.tag){case 1:return cr(r.type)&&Fa(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Ii(),tn(yr),tn(Jn),sa(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return ju(r),null;case 13:if(tn(un),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(d(340));Ba()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return tn(un),null;case 4:return Ii(),null;case 10:return Hn(r.type._context),null;case 22:case 23:return Ap(),null;case 24:return null;default:return null}}var n=!1,s=!1,i=typeof WeakSet=="function"?WeakSet:Set,a=null;function f(t,r){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(p){An(t,r,p)}else o.current=null}function v(t,r,o){try{o()}catch(p){An(t,r,p)}}var S=!1;function C(t,r){if(El=Ci,t=yu(),jo(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var p=o.getSelection&&o.getSelection();if(p&&p.rangeCount!==0){o=p.anchorNode;var y=p.anchorOffset,w=p.focusNode;p=p.focusOffset;try{o.nodeType,w.nodeType}catch{o=null;break e}var M=0,X=-1,ne=-1,ve=0,Re=0,De=t,Pe=null;t:for(;;){for(var et;De!==o||y!==0&&De.nodeType!==3||(X=M+y),De!==w||p!==0&&De.nodeType!==3||(ne=M+p),De.nodeType===3&&(M+=De.nodeValue.length),(et=De.firstChild)!==null;)Pe=De,De=et;for(;;){if(De===t)break t;if(Pe===o&&++ve===y&&(X=M),Pe===w&&++Re===p&&(ne=M),(et=De.nextSibling)!==null)break;De=Pe,Pe=De.parentNode}De=et}o=X===-1||ne===-1?null:{start:X,end:ne}}else o=null}o=o||{start:0,end:0}}else o=null;for(Zi={focusedElem:t,selectionRange:o},Ci=!1,a=r;a!==null;)if(r=a,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,a=t;else for(;a!==null;){r=a;try{var st=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(st!==null){var ot=st.memoizedProps,$n=st.memoizedState,pe=r.stateNode,oe=pe.getSnapshotBeforeUpdate(r.elementType===r.type?ot:xr(r.type,ot),$n);pe.__reactInternalSnapshotBeforeUpdate=oe}break;case 3:var me=r.stateNode.containerInfo;me.nodeType===1?me.textContent="":me.nodeType===9&&me.documentElement&&me.removeChild(me.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(d(163))}}catch(Be){An(r,r.return,Be)}if(t=r.sibling,t!==null){t.return=r.return,a=t;break}a=r.return}return st=S,S=!1,st}function L(t,r,o){var p=r.updateQueue;if(p=p!==null?p.lastEffect:null,p!==null){var y=p=p.next;do{if((y.tag&t)===t){var w=y.destroy;y.destroy=void 0,w!==void 0&&v(r,o,w)}y=y.next}while(y!==p)}}function K(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&t)===t){var p=o.create;o.destroy=p()}o=o.next}while(o!==r)}}function J(t){var r=t.ref;if(r!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof r=="function"?r(t):r.current=t}}function le(t){var r=t.alternate;r!==null&&(t.alternate=null,le(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[Ei],delete r[Mo],delete r[bu],delete r[wp],delete r[kp])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ie(t){return t.tag===5||t.tag===3||t.tag===4}function xe(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ie(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ce(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(t,r):o.insertBefore(t,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(t,o)):(r=o,r.appendChild(t)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=Ss));else if(p!==4&&(t=t.child,t!==null))for(Ce(t,r,o),t=t.sibling;t!==null;)Ce(t,r,o),t=t.sibling}function Ae(t,r,o){var p=t.tag;if(p===5||p===6)t=t.stateNode,r?o.insertBefore(t,r):o.appendChild(t);else if(p!==4&&(t=t.child,t!==null))for(Ae(t,r,o),t=t.sibling;t!==null;)Ae(t,r,o),t=t.sibling}var Ee=null,He=!1;function ze(t,r,o){for(o=o.child;o!==null;)Je(t,r,o),o=o.sibling}function Je(t,r,o){if(P&&typeof P.onCommitFiberUnmount=="function")try{P.onCommitFiberUnmount(Mn,o)}catch{}switch(o.tag){case 5:s||f(o,r);case 6:var p=Ee,y=He;Ee=null,ze(t,r,o),Ee=p,He=y,Ee!==null&&(He?(t=Ee,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Ee.removeChild(o.stateNode));break;case 18:Ee!==null&&(He?(t=Ee,o=o.stateNode,t.nodeType===8?Ll(t.parentNode,o):t.nodeType===1&&Ll(t,o),Qr(t)):Ll(Ee,o.stateNode));break;case 4:p=Ee,y=He,Ee=o.stateNode.containerInfo,He=!0,ze(t,r,o),Ee=p,He=y;break;case 0:case 11:case 14:case 15:if(!s&&(p=o.updateQueue,p!==null&&(p=p.lastEffect,p!==null))){y=p=p.next;do{var w=y,M=w.destroy;w=w.tag,M!==void 0&&((w&2)!==0||(w&4)!==0)&&v(o,r,M),y=y.next}while(y!==p)}ze(t,r,o);break;case 1:if(!s&&(f(o,r),p=o.stateNode,typeof p.componentWillUnmount=="function"))try{p.props=o.memoizedProps,p.state=o.memoizedState,p.componentWillUnmount()}catch(X){An(o,r,X)}ze(t,r,o);break;case 21:ze(t,r,o);break;case 22:o.mode&1?(s=(p=s)||o.memoizedState!==null,ze(t,r,o),s=p):ze(t,r,o);break;default:ze(t,r,o)}}function ct(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new i),r.forEach(function(p){var y=iy.bind(null,t,p);o.has(p)||(o.add(p),p.then(y,y))})}}function Ze(t,r){var o=r.deletions;if(o!==null)for(var p=0;p<o.length;p++){var y=o[p];try{var w=t,M=r,X=M;e:for(;X!==null;){switch(X.tag){case 5:Ee=X.stateNode,He=!1;break e;case 3:Ee=X.stateNode.containerInfo,He=!0;break e;case 4:Ee=X.stateNode.containerInfo,He=!0;break e}X=X.return}if(Ee===null)throw Error(d(160));Je(w,M,y),Ee=null,He=!1;var ne=y.alternate;ne!==null&&(ne.return=null),y.return=null}catch(ve){An(y,r,ve)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)_t(r,t),r=r.sibling}function _t(t,r){var o=t.alternate,p=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ze(r,t),jt(t),p&4){try{L(3,t,t.return),K(3,t)}catch(ot){An(t,t.return,ot)}try{L(5,t,t.return)}catch(ot){An(t,t.return,ot)}}break;case 1:Ze(r,t),jt(t),p&512&&o!==null&&f(o,o.return);break;case 5:if(Ze(r,t),jt(t),p&512&&o!==null&&f(o,o.return),t.flags&32){var y=t.stateNode;try{yt(y,"")}catch(ot){An(t,t.return,ot)}}if(p&4&&(y=t.stateNode,y!=null)){var w=t.memoizedProps,M=o!==null?o.memoizedProps:w,X=t.type,ne=t.updateQueue;if(t.updateQueue=null,ne!==null)try{X==="input"&&w.type==="radio"&&w.name!=null&&kt(y,w),St(X,M);var ve=St(X,w);for(M=0;M<ne.length;M+=2){var Re=ne[M],De=ne[M+1];Re==="style"?Rr(y,De):Re==="dangerouslySetInnerHTML"?Ct(y,De):Re==="children"?yt(y,De):A(y,Re,De,ve)}switch(X){case"input":lt(y,w);break;case"textarea":ge(y,w);break;case"select":var Pe=y._wrapperState.wasMultiple;y._wrapperState.wasMultiple=!!w.multiple;var et=w.value;et!=null?Ke(y,!!w.multiple,et,!1):Pe!==!!w.multiple&&(w.defaultValue!=null?Ke(y,!!w.multiple,w.defaultValue,!0):Ke(y,!!w.multiple,w.multiple?[]:"",!1))}y[Mo]=w}catch(ot){An(t,t.return,ot)}}break;case 6:if(Ze(r,t),jt(t),p&4){if(t.stateNode===null)throw Error(d(162));y=t.stateNode,w=t.memoizedProps;try{y.nodeValue=w}catch(ot){An(t,t.return,ot)}}break;case 3:if(Ze(r,t),jt(t),p&4&&o!==null&&o.memoizedState.isDehydrated)try{Qr(r.containerInfo)}catch(ot){An(t,t.return,ot)}break;case 4:Ze(r,t),jt(t);break;case 13:Ze(r,t),jt(t),y=t.child,y.flags&8192&&(w=y.memoizedState!==null,y.stateNode.isHidden=w,!w||y.alternate!==null&&y.alternate.memoizedState!==null||(el=mt())),p&4&&ct(t);break;case 22:if(Re=o!==null&&o.memoizedState!==null,t.mode&1?(s=(ve=s)||Re,Ze(r,t),s=ve):Ze(r,t),jt(t),p&8192){if(ve=t.memoizedState!==null,(t.stateNode.isHidden=ve)&&!Re&&(t.mode&1)!==0)for(a=t,Re=t.child;Re!==null;){for(De=a=Re;a!==null;){switch(Pe=a,et=Pe.child,Pe.tag){case 0:case 11:case 14:case 15:L(4,Pe,Pe.return);break;case 1:f(Pe,Pe.return);var st=Pe.stateNode;if(typeof st.componentWillUnmount=="function"){p=Pe,o=Pe.return;try{r=p,st.props=r.memoizedProps,st.state=r.memoizedState,st.componentWillUnmount()}catch(ot){An(p,o,ot)}}break;case 5:f(Pe,Pe.return);break;case 22:if(Pe.memoizedState!==null){pr(De);continue}}et!==null?(et.return=Pe,a=et):pr(De)}Re=Re.sibling}e:for(Re=null,De=t;;){if(De.tag===5){if(Re===null){Re=De;try{y=De.stateNode,ve?(w=y.style,typeof w.setProperty=="function"?w.setProperty("display","none","important"):w.display="none"):(X=De.stateNode,ne=De.memoizedProps.style,M=ne!=null&&ne.hasOwnProperty("display")?ne.display:null,X.style.display=Zn("display",M))}catch(ot){An(t,t.return,ot)}}}else if(De.tag===6){if(Re===null)try{De.stateNode.nodeValue=ve?"":De.memoizedProps}catch(ot){An(t,t.return,ot)}}else if((De.tag!==22&&De.tag!==23||De.memoizedState===null||De===t)&&De.child!==null){De.child.return=De,De=De.child;continue}if(De===t)break e;for(;De.sibling===null;){if(De.return===null||De.return===t)break e;Re===De&&(Re=null),De=De.return}Re===De&&(Re=null),De.sibling.return=De.return,De=De.sibling}}break;case 19:Ze(r,t),jt(t),p&4&&ct(t);break;case 21:break;default:Ze(r,t),jt(t)}}function jt(t){var r=t.flags;if(r&2){try{e:{for(var o=t.return;o!==null;){if(ie(o)){var p=o;break e}o=o.return}throw Error(d(160))}switch(p.tag){case 5:var y=p.stateNode;p.flags&32&&(yt(y,""),p.flags&=-33);var w=xe(t);Ae(t,w,y);break;case 3:case 4:var M=p.stateNode.containerInfo,X=xe(t);Ce(t,X,M);break;default:throw Error(d(161))}}catch(ne){An(t,t.return,ne)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function Un(t,r,o){a=t,rn(t)}function rn(t,r,o){for(var p=(t.mode&1)!==0;a!==null;){var y=a,w=y.child;if(y.tag===22&&p){var M=y.memoizedState!==null||n;if(!M){var X=y.alternate,ne=X!==null&&X.memoizedState!==null||s;X=n;var ve=s;if(n=M,(s=ne)&&!ve)for(a=y;a!==null;)M=a,ne=M.child,M.tag===22&&M.memoizedState!==null?wn(y):ne!==null?(ne.return=M,a=ne):wn(y);for(;w!==null;)a=w,rn(w),w=w.sibling;a=y,n=X,s=ve}wr(t)}else(y.subtreeFlags&8772)!==0&&w!==null?(w.return=y,a=w):wr(t)}}function wr(t){for(;a!==null;){var r=a;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:s||K(5,r);break;case 1:var p=r.stateNode;if(r.flags&4&&!s)if(o===null)p.componentDidMount();else{var y=r.elementType===r.type?o.memoizedProps:xr(r.type,o.memoizedProps);p.componentDidUpdate(y,o.memoizedState,p.__reactInternalSnapshotBeforeUpdate)}var w=r.updateQueue;w!==null&&ra(r,w,p);break;case 3:var M=r.updateQueue;if(M!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}ra(r,M,o)}break;case 5:var X=r.stateNode;if(o===null&&r.flags&4){o=X;var ne=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":ne.autoFocus&&o.focus();break;case"img":ne.src&&(o.src=ne.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ve=r.alternate;if(ve!==null){var Re=ve.memoizedState;if(Re!==null){var De=Re.dehydrated;De!==null&&Qr(De)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(d(163))}s||r.flags&512&&J(r)}catch(Pe){An(r,r.return,Pe)}}if(r===t){a=null;break}if(o=r.sibling,o!==null){o.return=r.return,a=o;break}a=r.return}}function pr(t){for(;a!==null;){var r=a;if(r===t){a=null;break}var o=r.sibling;if(o!==null){o.return=r.return,a=o;break}a=r.return}}function wn(t){for(;a!==null;){var r=a;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{K(4,r)}catch(ne){An(r,o,ne)}break;case 1:var p=r.stateNode;if(typeof p.componentDidMount=="function"){var y=r.return;try{p.componentDidMount()}catch(ne){An(r,y,ne)}}var w=r.return;try{J(r)}catch(ne){An(r,w,ne)}break;case 5:var M=r.return;try{J(r)}catch(ne){An(r,M,ne)}}}catch(ne){An(r,r.return,ne)}if(r===t){a=null;break}var X=r.sibling;if(X!==null){X.return=r.return,a=X;break}a=r.return}}var kr=Math.ceil,Cn=W.ReactCurrentDispatcher,kn=W.ReactCurrentOwner,It=W.ReactCurrentBatchConfig,ht=0,Ot=null,sn=null,cn=0,qt=0,Sr=fi(0),Nt=0,ha=null,_r=0,Mi=0,ss=0,Pn=null,qn=null,el=0,eu=1/0,fa=null,md=!1,jp=null,ro=null,gd=!1,io=null,yd=0,Xu=0,Np=null,vd=-1,xd=0;function qr(){return(ht&6)!==0?mt():vd!==-1?vd:vd=mt()}function so(t){return(t.mode&1)===0?1:(ht&2)!==0&&cn!==0?cn&-cn:Xc.transition!==null?(xd===0&&(xd=yo()),xd):(t=Lt,t!==0||(t=window.event,t=t===void 0?16:ko(t.type)),t)}function as(t,r,o,p){if(50<Xu)throw Xu=0,Np=null,Error(d(185));tr(t,o,p),((ht&2)===0||t!==Ot)&&(t===Ot&&((ht&2)===0&&(Mi|=o),Nt===4&&ao(t,cn)),si(t,p),o===1&&ht===0&&(r.mode&1)===0&&(eu=mt()+500,Pl&&js()))}function si(t,r){var o=t.callbackNode;gt(t,r);var p=Wr(t,t===Ot?cn:0);if(p===0)o!==null&&jr(o),t.callbackNode=null,t.callbackPriority=0;else if(r=p&-p,t.callbackPriority!==r){if(o!=null&&jr(o),r===1)t.tag===0?Kc(Qh.bind(null,t)):Li(Qh.bind(null,t)),$c(function(){(ht&6)===0&&js()}),o=null;else{switch(_a(p)){case 1:o=Fr;break;case 4:o=Xt;break;case 16:o=Qe;break;case 536870912:o=Hi;break;default:o=Qe}o=of(o,Xh.bind(null,t))}t.callbackPriority=r,t.callbackNode=o}}function Xh(t,r){if(vd=-1,xd=0,(ht&6)!==0)throw Error(d(327));var o=t.callbackNode;if(tu()&&t.callbackNode!==o)return null;var p=Wr(t,t===Ot?cn:0);if(p===0)return null;if((p&30)!==0||(p&t.expiredLanes)!==0||r)r=bd(t,p);else{r=p;var y=ht;ht|=2;var w=ef();(Ot!==t||cn!==r)&&(fa=null,eu=mt()+500,nl(t,r));do try{ey();break}catch(X){Zh(t,X)}while(!0);Dl(),Cn.current=w,ht=y,sn!==null?r=0:(Ot=null,cn=0,r=Nt)}if(r!==0){if(r===2&&(y=go(t),y!==0&&(p=y,r=Ep(t,y))),r===1)throw o=ha,nl(t,0),ao(t,p),si(t,mt()),o;if(r===6)ao(t,p);else{if(y=t.current.alternate,(p&30)===0&&!Qg(y)&&(r=bd(t,p),r===2&&(w=go(t),w!==0&&(p=w,r=Ep(t,w))),r===1))throw o=ha,nl(t,0),ao(t,p),si(t,mt()),o;switch(t.finishedWork=y,t.finishedLanes=p,r){case 0:case 1:throw Error(d(345));case 2:rl(t,qn,fa);break;case 3:if(ao(t,p),(p&130023424)===p&&(r=el+500-mt(),10<r)){if(Wr(t,0)!==0)break;if(y=t.suspendedLanes,(y&p)!==p){qr(),t.pingedLanes|=t.suspendedLanes&y;break}t.timeoutHandle=es(rl.bind(null,t,qn,fa),r);break}rl(t,qn,fa);break;case 4:if(ao(t,p),(p&4194240)===p)break;for(r=t.eventTimes,y=-1;0<p;){var M=31-be(p);w=1<<M,M=r[M],M>y&&(y=M),p&=~w}if(p=y,p=mt()-p,p=(120>p?120:480>p?480:1080>p?1080:1920>p?1920:3e3>p?3e3:4320>p?4320:1960*kr(p/1960))-p,10<p){t.timeoutHandle=es(rl.bind(null,t,qn,fa),p);break}rl(t,qn,fa);break;case 5:rl(t,qn,fa);break;default:throw Error(d(329))}}}return si(t,mt()),t.callbackNode===o?Xh.bind(null,t):null}function Ep(t,r){var o=Pn;return t.current.memoizedState.isDehydrated&&(nl(t,r).flags|=256),t=bd(t,r),t!==2&&(r=qn,qn=o,r!==null&&Lp(r)),t}function Lp(t){qn===null?qn=t:qn.push.apply(qn,t)}function Qg(t){for(var r=t;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var p=0;p<o.length;p++){var y=o[p],w=y.getSnapshot;y=y.value;try{if(!Sn(w(),y))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ao(t,r){for(r&=~ss,r&=~Mi,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var o=31-be(r),p=1<<o;t[o]=-1,r&=~p}}function Qh(t){if((ht&6)!==0)throw Error(d(327));tu();var r=Wr(t,0);if((r&1)===0)return si(t,mt()),null;var o=bd(t,r);if(t.tag!==0&&o===2){var p=go(t);p!==0&&(r=p,o=Ep(t,p))}if(o===1)throw o=ha,nl(t,0),ao(t,r),si(t,mt()),o;if(o===6)throw Error(d(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,rl(t,qn,fa),si(t,mt()),null}function Pp(t,r){var o=ht;ht|=1;try{return t(r)}finally{ht=o,ht===0&&(eu=mt()+500,Pl&&js())}}function tl(t){io!==null&&io.tag===0&&(ht&6)===0&&tu();var r=ht;ht|=1;var o=It.transition,p=Lt;try{if(It.transition=null,Lt=1,t)return t()}finally{Lt=p,It.transition=o,ht=r,(ht&6)===0&&js()}}function Ap(){qt=Sr.current,tn(Sr)}function nl(t,r){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Do(o)),sn!==null)for(o=sn.return;o!==null;){var p=o;switch(Rl(p),p.tag){case 1:p=p.type.childContextTypes,p!=null&&Fa();break;case 3:Ii(),tn(yr),tn(Jn),sa();break;case 5:ju(p);break;case 4:Ii();break;case 13:tn(un);break;case 19:tn(un);break;case 10:Hn(p.type._context);break;case 22:case 23:Ap()}o=o.return}if(Ot=t,sn=t=oo(t.current,null),cn=qt=r,Nt=0,ha=null,ss=Mi=_r=0,qn=Pn=null,Ls!==null){for(r=0;r<Ls.length;r++)if(o=Ls[r],p=o.interleaved,p!==null){o.interleaved=null;var y=p.next,w=o.pending;if(w!==null){var M=w.next;w.next=y,p.next=M}o.pending=p}Ls=null}return t}function Zh(t,r){do{var o=sn;try{if(Dl(),Fl.current=Vo,Go){for(var p=mn.memoizedState;p!==null;){var y=p.queue;y!==null&&(y.pending=null),p=p.next}Go=!1}if(aa=0,At=Bn=mn=null,Ko=!1,Yo=0,kn.current=null,o===null||o.return===null){Nt=1,ha=r,sn=null;break}e:{var w=t,M=o.return,X=o,ne=r;if(r=cn,X.flags|=32768,ne!==null&&typeof ne=="object"&&typeof ne.then=="function"){var ve=ne,Re=X,De=Re.tag;if((Re.mode&1)===0&&(De===0||De===11||De===15)){var Pe=Re.alternate;Pe?(Re.updateQueue=Pe.updateQueue,Re.memoizedState=Pe.memoizedState,Re.lanes=Pe.lanes):(Re.updateQueue=null,Re.memoizedState=null)}var et=$u(M);if(et!==null){et.flags&=-257,da(et,M,X,w,r),et.mode&1&&ud(w,ve,r),r=et,ne=ve;var st=r.updateQueue;if(st===null){var ot=new Set;ot.add(ne),r.updateQueue=ot}else st.add(ne);break e}else{if((r&1)===0){ud(w,ve,r),Rp();break e}ne=Error(d(426))}}else if(nn&&X.mode&1){var $n=$u(M);if($n!==null){($n.flags&65536)===0&&($n.flags|=256),da($n,M,X,w,r),Ua(ca(ne,X));break e}}w=ne=ca(ne,X),Nt!==4&&(Nt=2),Pn===null?Pn=[w]:Pn.push(w),w=M;do{switch(w.tag){case 3:w.flags|=65536,r&=-r,w.lanes|=r;var pe=ql(w,ne,r);Ga(w,pe);break e;case 1:X=ne;var oe=w.type,me=w.stateNode;if((w.flags&128)===0&&(typeof oe.getDerivedStateFromError=="function"||me!==null&&typeof me.componentDidCatch=="function"&&(ro===null||!ro.has(me)))){w.flags|=65536,r&=-r,w.lanes|=r;var Be=qu(w,X,r);Ga(w,Be);break e}}w=w.return}while(w!==null)}nf(o)}catch(dt){r=dt,sn===o&&o!==null&&(sn=o=o.return);continue}break}while(!0)}function ef(){var t=Cn.current;return Cn.current=Vo,t===null?Vo:t}function Rp(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),Ot===null||(_r&268435455)===0&&(Mi&268435455)===0||ao(Ot,cn)}function bd(t,r){var o=ht;ht|=2;var p=ef();(Ot!==t||cn!==r)&&(fa=null,nl(t,r));do try{Zg();break}catch(y){Zh(t,y)}while(!0);if(Dl(),ht=o,Cn.current=p,sn!==null)throw Error(d(261));return Ot=null,cn=0,Nt}function Zg(){for(;sn!==null;)tf(sn)}function ey(){for(;sn!==null&&!_i();)tf(sn)}function tf(t){var r=af(t.alternate,t,qt);t.memoizedProps=t.pendingProps,r===null?nf(t):sn=r,kn.current=null}function nf(t){var r=t;do{var o=r.alternate;if(t=r.return,(r.flags&32768)===0){if(o=Zl(o,r,qt),o!==null){sn=o;return}}else{if(o=e(o,r),o!==null){o.flags&=32767,sn=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Nt=6,sn=null;return}}if(r=r.sibling,r!==null){sn=r;return}sn=r=t}while(r!==null);Nt===0&&(Nt=5)}function rl(t,r,o){var p=Lt,y=It.transition;try{It.transition=null,Lt=1,ty(t,r,o,p)}finally{It.transition=y,Lt=p}return null}function ty(t,r,o,p){do tu();while(io!==null);if((ht&6)!==0)throw Error(d(327));o=t.finishedWork;var y=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(d(177));t.callbackNode=null,t.callbackPriority=0;var w=o.lanes|o.childLanes;if(Sa(t,w),t===Ot&&(sn=Ot=null,cn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||gd||(gd=!0,of(Qe,function(){return tu(),null})),w=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||w){w=It.transition,It.transition=null;var M=Lt;Lt=1;var X=ht;ht|=4,kn.current=null,C(t,o),_t(o,t),yp(Zi),Ci=!!El,Zi=El=null,t.current=o,Un(o),us(),ht=X,Lt=M,It.transition=w}else t.current=o;if(gd&&(gd=!1,io=t,yd=y),w=t.pendingLanes,w===0&&(ro=null),V(o.stateNode),si(t,mt()),r!==null)for(p=t.onRecoverableError,o=0;o<r.length;o++)y=r[o],p(y.value,{componentStack:y.stack,digest:y.digest});if(md)throw md=!1,t=jp,jp=null,t;return(yd&1)!==0&&t.tag!==0&&tu(),w=t.pendingLanes,(w&1)!==0?t===Np?Xu++:(Xu=0,Np=t):Xu=0,js(),null}function tu(){if(io!==null){var t=_a(yd),r=It.transition,o=Lt;try{if(It.transition=null,Lt=16>t?16:t,io===null)var p=!1;else{if(t=io,io=null,yd=0,(ht&6)!==0)throw Error(d(331));var y=ht;for(ht|=4,a=t.current;a!==null;){var w=a,M=w.child;if((a.flags&16)!==0){var X=w.deletions;if(X!==null){for(var ne=0;ne<X.length;ne++){var ve=X[ne];for(a=ve;a!==null;){var Re=a;switch(Re.tag){case 0:case 11:case 15:L(8,Re,w)}var De=Re.child;if(De!==null)De.return=Re,a=De;else for(;a!==null;){Re=a;var Pe=Re.sibling,et=Re.return;if(le(Re),Re===ve){a=null;break}if(Pe!==null){Pe.return=et,a=Pe;break}a=et}}}var st=w.alternate;if(st!==null){var ot=st.child;if(ot!==null){st.child=null;do{var $n=ot.sibling;ot.sibling=null,ot=$n}while(ot!==null)}}a=w}}if((w.subtreeFlags&2064)!==0&&M!==null)M.return=w,a=M;else e:for(;a!==null;){if(w=a,(w.flags&2048)!==0)switch(w.tag){case 0:case 11:case 15:L(9,w,w.return)}var pe=w.sibling;if(pe!==null){pe.return=w.return,a=pe;break e}a=w.return}}var oe=t.current;for(a=oe;a!==null;){M=a;var me=M.child;if((M.subtreeFlags&2064)!==0&&me!==null)me.return=M,a=me;else e:for(M=oe;a!==null;){if(X=a,(X.flags&2048)!==0)try{switch(X.tag){case 0:case 11:case 15:K(9,X)}}catch(dt){An(X,X.return,dt)}if(X===M){a=null;break e}var Be=X.sibling;if(Be!==null){Be.return=X.return,a=Be;break e}a=X.return}}if(ht=y,js(),P&&typeof P.onPostCommitFiberRoot=="function")try{P.onPostCommitFiberRoot(Mn,t)}catch{}p=!0}return p}finally{Lt=o,It.transition=r}}return!1}function rf(t,r,o){r=ca(o,r),r=ql(t,r,1),t=gi(t,r,1),r=qr(),t!==null&&(tr(t,1,r),si(t,r))}function An(t,r,o){if(t.tag===3)rf(t,t,o);else for(;r!==null;){if(r.tag===3){rf(r,t,o);break}else if(r.tag===1){var p=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof p.componentDidCatch=="function"&&(ro===null||!ro.has(p))){t=ca(o,t),t=qu(r,t,1),r=gi(r,t,1),t=qr(),r!==null&&(tr(r,1,t),si(r,t));break}}r=r.return}}function ny(t,r,o){var p=t.pingCache;p!==null&&p.delete(r),r=qr(),t.pingedLanes|=t.suspendedLanes&o,Ot===t&&(cn&o)===o&&(Nt===4||Nt===3&&(cn&130023424)===cn&&500>mt()-el?nl(t,0):ss|=o),si(t,r)}function sf(t,r){r===0&&((t.mode&1)===0?r=1:(r=Ut,Ut<<=1,(Ut&130023424)===0&&(Ut=4194304)));var o=qr();t=Ai(t,r),t!==null&&(tr(t,r,o),si(t,o))}function ry(t){var r=t.memoizedState,o=0;r!==null&&(o=r.retryLane),sf(t,o)}function iy(t,r){var o=0;switch(t.tag){case 13:var p=t.stateNode,y=t.memoizedState;y!==null&&(o=y.retryLane);break;case 19:p=t.stateNode;break;default:throw Error(d(314))}p!==null&&p.delete(r),sf(t,o)}var af;af=function(t,r,o){if(t!==null)if(t.memoizedProps!==r.pendingProps||yr.current)rr=!0;else{if((t.lanes&o)===0&&(r.flags&128)===0)return rr=!1,Tp(t,r,o);rr=(t.flags&131072)!==0}else rr=!1,nn&&(r.flags&1048576)!==0&&Al(r,Lr,r.index);switch(r.lanes=0,r.tag){case 2:var p=r.type;Ql(t,r),t=r.pendingProps;var y=za(r,Jn.current);ta(r,o),y=Bl(null,r,p,t,y,o);var w=Nu();return r.flags|=1,typeof y=="object"&&y!==null&&typeof y.render=="function"&&y.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,cr(p)?(w=!0,Wa(r)):w=!1,r.memoizedState=y.state!==null&&y.state!==void 0?y.state:null,Ml(r),y.updater=Xo,r.stateNode=y,y._reactInternals=r,Hu(r,p,t,o),r=no(null,r,p,!0,w,o)):(r.tag=0,nn&&w&&Qs(r),br(null,r,y,o),r=r.child),r;case 16:p=r.elementType;e:{switch(Ql(t,r),t=r.pendingProps,y=p._init,p=y(p._payload),r.type=p,y=r.tag=ay(p),t=xr(p,t),y){case 0:r=pa(null,r,p,t,o);break e;case 1:r=ii(null,r,p,t,o);break e;case 11:r=dd(null,r,p,t,o);break e;case 14:r=pd(null,r,p,xr(p.type,t),o);break e}throw Error(d(306,p,""))}return r;case 0:return p=r.type,y=r.pendingProps,y=r.elementType===p?y:xr(p,y),pa(t,r,p,y,o);case 1:return p=r.type,y=r.pendingProps,y=r.elementType===p?y:xr(p,y),ii(t,r,p,y,o);case 3:e:{if(Gl(r),t===null)throw Error(d(387));p=r.pendingProps,w=r.memoizedState,y=w.element,na(t,r),zl(r,p,null,o);var M=r.memoizedState;if(p=M.element,w.isDehydrated)if(w={element:p,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},r.updateQueue.baseState=w,r.memoizedState=w,r.flags&256){y=ca(Error(d(423)),r),r=Gu(t,r,p,o,y);break e}else if(p!==y){y=ca(Error(d(424)),r),r=Gu(t,r,p,o,y);break e}else for(Ln=_s(r.stateNode.containerInfo.firstChild),vr=r,nn=!0,ti=null,o=Bo(r,null,p,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ba(),p===y){r=Pr(t,r,o);break e}br(t,r,p,o)}r=r.child}return r;case 5:return Tu(r),t===null&&Il(r),p=r.type,y=r.pendingProps,w=t!==null?t.memoizedProps:null,M=y.children,Ks(p,y)?M=null:w!==null&&Ks(p,w)&&(r.flags|=32),$l(t,r),br(t,r,M,o),r.child;case 6:return t===null&&Il(r),null;case 13:return Vl(t,r,o);case 4:return ia(r,r.stateNode.containerInfo),p=r.pendingProps,t===null?r.child=Es(r,null,p,o):br(t,r,p,o),r.child;case 11:return p=r.type,y=r.pendingProps,y=r.elementType===p?y:xr(p,y),dd(t,r,p,y,o);case 7:return br(t,r,r.pendingProps,o),r.child;case 8:return br(t,r,r.pendingProps.children,o),r.child;case 12:return br(t,r,r.pendingProps.children,o),r.child;case 10:e:{if(p=r.type._context,y=r.pendingProps,w=r.memoizedProps,M=y.value,Qt(Uo,p._currentValue),p._currentValue=M,w!==null)if(Sn(w.value,M)){if(w.children===y.children&&!yr.current){r=Pr(t,r,o);break e}}else for(w=r.child,w!==null&&(w.return=r);w!==null;){var X=w.dependencies;if(X!==null){M=w.child;for(var ne=X.firstContext;ne!==null;){if(ne.context===p){if(w.tag===1){ne=Ri(-1,o&-o),ne.tag=2;var ve=w.updateQueue;if(ve!==null){ve=ve.shared;var Re=ve.pending;Re===null?ne.next=ne:(ne.next=Re.next,Re.next=ne),ve.pending=ne}}w.lanes|=o,ne=w.alternate,ne!==null&&(ne.lanes|=o),$a(w.return,o,r),X.lanes|=o;break}ne=ne.next}}else if(w.tag===10)M=w.type===r.type?null:w.child;else if(w.tag===18){if(M=w.return,M===null)throw Error(d(341));M.lanes|=o,X=M.alternate,X!==null&&(X.lanes|=o),$a(M,o,r),M=w.sibling}else M=w.child;if(M!==null)M.return=w;else for(M=w;M!==null;){if(M===r){M=null;break}if(w=M.sibling,w!==null){w.return=M.return,M=w;break}M=M.return}w=M}br(t,r,y.children,o),r=r.child}return r;case 9:return y=r.type,p=r.pendingProps.children,ta(r,o),y=Ur(y),p=p(y),r.flags|=1,br(t,r,p,o),r.child;case 14:return p=r.type,y=xr(p,r.pendingProps),y=xr(p.type,y),pd(t,r,p,y,o);case 15:return Zt(t,r,r.type,r.pendingProps,o);case 17:return p=r.type,y=r.pendingProps,y=r.elementType===p?y:xr(p,y),Ql(t,r),r.tag=1,cr(p)?(t=!0,Wa(r)):t=!1,ta(r,o),ad(r,p,y),Hu(r,p,y,o),no(null,r,p,!0,t,o);case 19:return Vu(t,r,o);case 22:return hd(t,r,o)}throw Error(d(156,r.tag))};function of(t,r){return Wi(t,r)}function sy(t,r,o,p){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=p,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(t,r,o,p){return new sy(t,r,o,p)}function Ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ay(t){if(typeof t=="function")return Ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Me)return 11;if(t===R)return 14}return 2}function oo(t,r){var o=t.alternate;return o===null?(o=zi(t.tag,r,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=r,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,r=t.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function wd(t,r,o,p,y,w){var M=2;if(p=t,typeof t=="function")Ip(t)&&(M=1);else if(typeof t=="string")M=5;else e:switch(t){case Y:return il(o.children,y,w,r);case re:M=8,y|=8;break;case ye:return t=zi(12,o,r,y|2),t.elementType=ye,t.lanes=w,t;case ee:return t=zi(13,o,r,y),t.elementType=ee,t.lanes=w,t;case Se:return t=zi(19,o,r,y),t.elementType=Se,t.lanes=w,t;case Z:return kd(o,y,w,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ke:M=10;break e;case ue:M=9;break e;case Me:M=11;break e;case R:M=14;break e;case te:M=16,p=null;break e}throw Error(d(130,t==null?t:typeof t,""))}return r=zi(M,o,r,y),r.elementType=t,r.type=p,r.lanes=w,r}function il(t,r,o,p){return t=zi(7,t,p,r),t.lanes=o,t}function kd(t,r,o,p){return t=zi(22,t,p,r),t.elementType=Z,t.lanes=o,t.stateNode={isHidden:!1},t}function Op(t,r,o){return t=zi(6,t,null,r),t.lanes=o,t}function Dp(t,r,o){return r=zi(4,t.children!==null?t.children:[],t.key,r),r.lanes=o,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function oy(t,r,o,p,y){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ds(0),this.expirationTimes=ds(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.identifierPrefix=p,this.onRecoverableError=y,this.mutableSourceEagerHydrationData=null}function Mp(t,r,o,p,y,w,M,X,ne){return t=new oy(t,r,o,X,ne),r===1?(r=1,w===!0&&(r|=8)):r=0,w=zi(3,null,null,r),t.current=w,w.stateNode=t,w.memoizedState={element:p,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ml(w),t}function ly(t,r,o){var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:se,key:p==null?null:""+p,children:t,containerInfo:r,implementation:o}}function lf(t){if(!t)return Ts;t=t._reactInternals;e:{if(Dn(t)!==t||t.tag!==1)throw Error(d(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(cr(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(d(171))}if(t.tag===1){var o=t.type;if(cr(o))return ku(t,o,r)}return r}function uf(t,r,o,p,y,w,M,X,ne){return t=Mp(o,p,!0,t,y,w,M,X,ne),t.context=lf(null),o=t.current,p=qr(),y=so(o),w=Ri(p,y),w.callback=r??null,gi(o,w,y),t.current.lanes=y,tr(t,y,p),si(t,p),t}function Sd(t,r,o,p){var y=r.current,w=qr(),M=so(y);return o=lf(o),r.context===null?r.context=o:r.pendingContext=o,r=Ri(w,M),r.payload={element:t},p=p===void 0?null:p,p!==null&&(r.callback=p),t=gi(y,r,M),t!==null&&(as(t,y,M,w),$o(t,y,M)),M}function _d(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function cf(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<r?o:r}}function zp(t,r){cf(t,r),(t=t.alternate)&&cf(t,r)}function uy(){return null}var df=typeof reportError=="function"?reportError:function(t){console.error(t)};function Fp(t){this._internalRoot=t}Cd.prototype.render=Fp.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(d(409));Sd(t,r,null,null)},Cd.prototype.unmount=Fp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;tl(function(){Sd(null,t,null,null)}),r[ts]=null}};function Cd(t){this._internalRoot=t}Cd.prototype.unstable_scheduleHydration=function(t){if(t){var r=xo();t={blockedOn:null,target:t,priority:r};for(var o=0;o<ar.length&&r!==0&&r<ar[o].priority;o++);ar.splice(o,0,t),o===0&&ml(t)}};function Wp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Td(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function pf(){}function cy(t,r,o,p,y){if(y){if(typeof p=="function"){var w=p;p=function(){var ve=_d(M);w.call(ve)}}var M=uf(r,p,t,0,null,!1,!1,"",pf);return t._reactRootContainer=M,t[ts]=M.current,ws(t.nodeType===8?t.parentNode:t),tl(),M}for(;y=t.lastChild;)t.removeChild(y);if(typeof p=="function"){var X=p;p=function(){var ve=_d(ne);X.call(ve)}}var ne=Mp(t,0,!1,null,null,!1,!1,"",pf);return t._reactRootContainer=ne,t[ts]=ne.current,ws(t.nodeType===8?t.parentNode:t),tl(function(){Sd(r,ne,o,p)}),ne}function jd(t,r,o,p,y){var w=o._reactRootContainer;if(w){var M=w;if(typeof y=="function"){var X=y;y=function(){var ne=_d(M);X.call(ne)}}Sd(r,M,t,y)}else M=cy(o,r,t,y,p);return _d(M)}vo=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var o=hn(r.pendingLanes);o!==0&&(Ws(r,o|1),si(r,mt()),(ht&6)===0&&(eu=mt()+500,js()))}break;case 13:tl(function(){var p=Ai(t,1);if(p!==null){var y=qr();as(p,t,1,y)}}),zp(t,1)}},ps=function(t){if(t.tag===13){var r=Ai(t,134217728);if(r!==null){var o=qr();as(r,t,134217728,o)}zp(t,134217728)}},Ca=function(t){if(t.tag===13){var r=so(t),o=Ai(t,r);if(o!==null){var p=qr();as(o,t,r,p)}zp(t,r)}},xo=function(){return Lt},Ta=function(t,r){var o=Lt;try{return Lt=t,r()}finally{Lt=o}},fr=function(t,r,o){switch(r){case"input":if(lt(t,o),r=o.name,o.type==="radio"&&r!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var p=o[r];if(p!==t&&p.form===t.form){var y=bn(p);if(!y)throw Error(d(90));zt(p),lt(p,y)}}}break;case"textarea":ge(t,o);break;case"select":r=o.value,r!=null&&Ke(t,!!o.multiple,r,!1)}},yn=Pp,Jt=tl;var dy={usingClientEntryPoint:!1,Events:[fn,_n,bn,er,In,Pp]},Qu={findFiberByHostInstance:En,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},py={bundleType:Qu.bundleType,version:Qu.version,rendererPackageName:Qu.rendererPackageName,rendererConfig:Qu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:W.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=sr(t),t===null?null:t.stateNode},findFiberByHostInstance:Qu.findFiberByHostInstance||uy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nd.isDisabled&&Nd.supportsFiber)try{Mn=Nd.inject(py),P=Nd}catch{}}return ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dy,ai.createPortal=function(t,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wp(r))throw Error(d(200));return ly(t,r,null,o)},ai.createRoot=function(t,r){if(!Wp(t))throw Error(d(299));var o=!1,p="",y=df;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(p=r.identifierPrefix),r.onRecoverableError!==void 0&&(y=r.onRecoverableError)),r=Mp(t,1,!1,null,null,o,!1,p,y),t[ts]=r.current,ws(t.nodeType===8?t.parentNode:t),new Fp(r)},ai.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(d(188)):(t=Object.keys(t).join(","),Error(d(268,t)));return t=sr(r),t=t===null?null:t.stateNode,t},ai.flushSync=function(t){return tl(t)},ai.hydrate=function(t,r,o){if(!Td(r))throw Error(d(200));return jd(null,t,r,!0,o)},ai.hydrateRoot=function(t,r,o){if(!Wp(t))throw Error(d(405));var p=o!=null&&o.hydratedSources||null,y=!1,w="",M=df;if(o!=null&&(o.unstable_strictMode===!0&&(y=!0),o.identifierPrefix!==void 0&&(w=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),r=uf(r,null,t,1,o??null,y,!1,w,M),t[ts]=r.current,ws(t),p)for(t=0;t<p.length;t++)o=p[t],y=o._getVersion,y=y(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,y]:r.mutableSourceEagerHydrationData.push(o,y);return new Cd(r)},ai.render=function(t,r,o){if(!Td(r))throw Error(d(200));return jd(null,t,r,!1,o)},ai.unmountComponentAtNode=function(t){if(!Td(t))throw Error(d(40));return t._reactRootContainer?(tl(function(){jd(null,null,t,!1,function(){t._reactRootContainer=null,t[ts]=null})}),!0):!1},ai.unstable_batchedUpdates=Pp,ai.unstable_renderSubtreeIntoContainer=function(t,r,o,p){if(!Td(o))throw Error(d(200));if(t==null||t._reactInternals===void 0)throw Error(d(38));return jd(t,r,o,!1,p)},ai.version="18.3.1-next-f1338f8080-20240426",ai}var bf;function Sy(){if(bf)return Up.exports;bf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(u){console.error(u)}}return l(),Up.exports=ky(),Up.exports}var wf;function _y(){if(wf)return Ed;wf=1;var l=Sy();return Ed.createRoot=l.createRoot,Ed.hydrateRoot=l.hydrateRoot,Ed}var Cy=_y();const Ty=[["Avery","Morgan","averym","Avery","p1"],["Jordan","Brooks","jbrooks17","Jordan Brooks","p1"],["Taylor","Reed","treed","T. Reed","p1"],["Casey","Nguyen","cnguyen","Casey","p1"],["Riley","Davis","rileyd","Riley","p1"],["Maya","Patel","maya-p","Maya","p3"],["Cameron","Lee","clee","Cameron Lee","p3"],["Sydney","Wilson","sydneyw","Sydney","p3"],["Quinn","Martinez","qmartinez","Quinn","p3"],["Bailey","Adams","bailey_a","Bailey","p5"],["Sam","Rivera","rivera-s","Sam","p5"],["Charlie","Brown","charlieb","Charlie","p6"],["Drew","Johnson","drewj","Drew","p6"],["Alex","Kim","alexk","Alex","p7"],["Robin","Clark","robin-c","Robin","p7"],["Jamie","Flores","jflores","Jamie","p8"]],dh=Ty.map(([l,u,d,h,m],g)=>({id:`sample-${g+1}`,first:l,last:u,sheetName:g===3||g===11?null:`${l} ${u}`,github:d,studentName:h,sections:g===0?["p1","p3"]:[m],status:g%5===0?"Active now":g%4===0?"Viewing page":"No recent signal",current:g%3===0?"Strings and Variables":g%3===1?"Format a Summary":"Intro to Arrays",assignments:[{id:"strings",name:"Strings and Variables",type:"Lesson",status:"Completed",score:g%4===0?null:8+g%3,possible:10,submitted:"2026-11-02"},{id:"summary",name:"Format a Summary",type:"Challenge",status:g%4===0?"Started":"Completed",score:g%4===0?null:11+g%5,possible:15,submitted:"2026-11-03"},{id:"decisions",name:"Decision Tree",type:"Challenge",status:g%3===0?"Submitted":"Needs revision",score:g%3===0?10:null,possible:20,submitted:"2026-10-28"},{id:"reflection",name:"Debugging Reflection",type:"Lesson",status:"Practice completed",score:null,possible:5,submitted:"2026-10-26"}],weekly:{"2026-11-02":g%4===0?0:19+g%6,"2026-10-26":g%3===0?12:8+g%5}})),jy=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function qd(l=new Date){const u=Object.fromEntries(jy.formatToParts(l).filter(h=>h.type!=="literal").map(h=>[h.type,h.value])),d=new Date(Date.UTC(Number(u.year),Number(u.month)-1,Number(u.day)));return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function Ny(l=new Date,u=8){const d=new Date(qd(l)+"T12:00:00Z");return Array.from({length:u},(h,m)=>{const g=new Date(d);return g.setUTCDate(g.getUTCDate()-m*7),g.toISOString().slice(0,10)})}const fc=l=>new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}),Ey=(l,u,d)=>`${l}|${u}|${d}`;function Ly({response:l,type:u,aiUse:d,aiDetails:h}){return["essay","logic-puzzle"].includes(u)?String(l).trim().length<10?"Write your answer and explain your thinking.":["none","disclosed"].includes(d)?d==="disclosed"&&String(h).trim().length<5?"Describe which parts involved AI.":"":"Complete the AI-use declaration.":"Select an essay or logic puzzle."}const Py=[{id:"seed-journal-1",sectionId:"p1",studentId:"sample-2",studentName:"Jordan Brooks",courseId:"computer-science-1",week:qd(),type:"essay",response:"When I debug code, I first reproduce the problem and read the error carefully. Next I try one small change and test again. I keep notes so I can explain what fixed the problem and why.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()},{id:"seed-journal-2",sectionId:"p1",studentId:"sample-3",studentName:"Taylor Reed",courseId:"computer-science-1",week:qd(),type:"logic-puzzle",response:"The differences are 4, 6, 8, and 10. The next difference is 12, so the next number is 42. This also follows the pattern n(n+1), starting at n = 1.",aiUse:"none",aiDetails:"",submittedAt:new Date().toISOString()}],Is={"game-programming":[{id:"csharp-foundations",title:"C# Foundations",description:"Build the logic behind games.",lessons:["csharp-variables","csharp-conditionals"]},{id:"unity-systems",title:"Unity Gameplay",description:"Connect scripts and game mechanics.",lessons:["unity-colliders","unity-player-controller","unity-score"]}],"mobile-app-dev":[{id:"web-basics",title:"Web Foundations",description:"Create and style interface elements.",lessons:["web-layout","web-events"]},{id:"react-foundations",title:"React Essentials",description:"Build reusable and interactive UI.",lessons:["react-components","react-state"]}],uil:[{id:"java-language",title:"Java Language & Tracing",description:"Reason about loops and variables.",lessons:["uil-loops","uil-methods"]},{id:"java-data",title:"Data Structures",description:"Trace arrays and string operations.",lessons:["uil-arrays","uil-strings"]}],"tsi-math":[{id:"tsi-quantitative",title:"Quantitative Reasoning",description:"Rates, ratios, percentages, and proportions.",lessons:["tsi-ratios","tsi-percents"]},{id:"tsi-algebra",title:"Algebraic Reasoning",description:"Solve equations and interpret graphs.",lessons:["tsi-equations","tsi-slope"]}],capstone:[{id:"capstone-discover",title:"Discover the Problem",description:"Investigate a need worth solving.",lessons:["capstone-discovery","capstone-interviews"]},{id:"capstone-validate",title:"Prototype & Validate",description:"Turn evidence into an iterated prototype.",lessons:["capstone-prototype","capstone-feedback"]}]},_c=[{id:"asvab",title:"ASVAB",subtitle:"Military aptitude",description:"Start with the four AFQT subjects; technical subtests can be added later.",reference:"https://www.officialasvab.com/applicants/sample-questions/",topics:[{id:"asvab-ar",title:"Arithmetic Reasoning",description:"Use math to solve everyday word problems.",questions:[{id:"asvab-ar-sample-01",prompt:"A supply team divides 96 bolts equally among 8 tool kits. How many bolts go into each kit?",options:["8","10","12","16"],correct:2,explanation:"Divide 96 by 8. Each tool kit receives 12 bolts."},{id:"asvab-ar-sample-02",prompt:"A delivery vehicle travels 180 miles in 3 hours at a steady speed. What is its average speed?",options:["45 mph","60 mph","75 mph","90 mph"],correct:1,explanation:"Average speed equals distance divided by time: 180 ÷ 3 = 60 mph."}]},{id:"asvab-wk",title:"Word Knowledge",description:"Practice synonyms and vocabulary in context.",questions:[{id:"asvab-wk-sample-01",prompt:'In the sentence "The technician was meticulous when checking each connection," meticulous most nearly means:',options:["hurried","careful","uninterested","unprepared"],correct:1,explanation:"Meticulous describes someone who gives careful attention to detail."},{id:"asvab-wk-sample-02",prompt:'The word "scarce" most nearly means:',options:["plentiful","fragile","limited","unusual"],correct:2,explanation:"If something is scarce, there is not much of it available."}]},{id:"asvab-pc",title:"Paragraph Comprehension",description:"Identify main ideas and supporting details.",questions:[{id:"asvab-pc-sample-01",prompt:"Passage: The neighborhood library added Saturday hours because weekday attendance had increased. Staff hope the extra day will help working families visit. Why did the library extend its schedule?",options:["To replace weekday hours","To make visits easier for more people","To reduce staff","To host only weekend events"],correct:1,explanation:"The passage says Saturday hours respond to demand and help working families visit."},{id:"asvab-pc-sample-02",prompt:"Passage: Before using the lab, workers inspect equipment, record damaged items, and report problems. This routine helps prevent interruptions and injuries. What is the main purpose of the routine?",options:["Improving safety and reliability","Making the lab look new","Reducing all written records","Increasing equipment costs"],correct:0,explanation:"The checklist catches problems early and lowers risk to people and equipment."}]},{id:"asvab-mk",title:"Mathematics Knowledge",description:"Review algebra, geometry, and number sense.",questions:[{id:"asvab-mk-sample-01",prompt:"Solve for x: 3(x − 2) = 15.",options:["3","5","7","9"],correct:2,explanation:"Divide by 3: x − 2 = 5. Add 2: x = 7."},{id:"asvab-mk-sample-02",prompt:"What is the area of a triangle with a base of 10 units and a height of 7 units?",options:["17 square units","35 square units","70 square units","140 square units"],correct:1,explanation:"Triangle area is one-half times base times height: (10 × 7) ÷ 2 = 35."}]}]},{id:"sat",title:"SAT",subtitle:"Digital SAT",description:"Practice the Reading and Writing and Math sections. These samples are not adaptive and do not produce SAT scores.",reference:"https://satsuite.collegeboard.org/sat/practice-preparation",topics:[{id:"sat-rw",title:"Reading and Writing",description:"Interpret short passages, revise sentences, and choose transitions.",questions:[{id:"sat-rw-sample-01",prompt:'Choose the best transition: "Maya planned to bike to school. _____, heavy rain forced her to take the bus."',options:["For example","However","Similarly","Therefore"],correct:1,explanation:"However signals the contrast between Maya's plan and what happened."},{id:"sat-rw-sample-02",prompt:"Choose the grammatically correct sentence.",options:["Each of the notebooks have a label.","Each of the notebooks has a label.","Each of the notebooks are labeled.","Each of the notebook have labels."],correct:1,explanation:"The subject each is singular, so it takes has."}]},{id:"sat-math",title:"Math",description:"Use algebra and problem-solving strategies.",questions:[{id:"sat-math-sample-01",prompt:"If f(x) = 2x + 5, what is f(4)?",options:["9","11","13","18"],correct:2,explanation:"Substitute 4 for x: f(4) = 2(4) + 5 = 13."},{id:"sat-math-sample-02",prompt:"If 2x + y = 11 and y = 3, what is x?",options:["3","4","5","7"],correct:1,explanation:"Replace y with 3: 2x + 3 = 11, so 2x = 8 and x = 4."}]}]},{id:"act",title:"ACT",subtitle:"Enhanced ACT",description:"Practice English, Math, Reading, and optional Science using the updated ACT structure.",reference:"https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/act-exam-sections-and-structure.html",topics:[{id:"act-english",title:"English",description:"Revise sentences for grammar and clarity.",questions:[{id:"act-english-sample-01",prompt:'Choose the correct verb: "The team of engineers _____ ready to begin."',options:["are","is","were","have"],correct:1,explanation:"The singular subject team takes the singular verb is."},{id:"act-english-sample-02",prompt:"Choose the correctly punctuated sentence.",options:["After the storm the street was quiet.","After the storm, the street was quiet.","After, the storm the street was quiet.","After the storm the, street was quiet."],correct:1,explanation:"An introductory phrase is commonly followed by a comma."}]},{id:"act-math",title:"Math",description:"Practice algebra, geometry, and problem solving.",questions:[{id:"act-math-sample-01",prompt:"What is the slope of the line through (2, 1) and (6, 9)?",options:["1","2","4","8"],correct:1,explanation:"Slope = change in y ÷ change in x = (9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2."},{id:"act-math-sample-02",prompt:"A rectangle measures 8 inches by 5 inches. What is its perimeter?",options:["13 inches","26 inches","40 inches","80 inches"],correct:1,explanation:"Perimeter = 2(length + width) = 2(8 + 5) = 26 inches."}]},{id:"act-reading",title:"Reading",description:"Find key details and reasonable inferences.",questions:[{id:"act-reading-sample-01",prompt:"Passage: Lena repaired an old bicycle rather than buy a new one. She replaced the chain and adjusted the brakes so she could use it to commute. Which statement is supported?",options:["Lena sold the bike.","Lena intends to ride the repaired bike.","Lena cannot fix brakes.","Lena purchased a new bike."],correct:1,explanation:"The passage explicitly says Lena repaired the bike to use it for commuting."},{id:"act-reading-sample-02",prompt:"Passage: Residents created a neighborhood garden on an empty lot. Volunteers donated seeds, installed raised beds, and shared the harvest. What best describes the project?",options:["A commercial farm run by one company","A volunteer project that benefits neighbors","A plan to close the lot permanently","An indoor science experiment"],correct:1,explanation:"The volunteers worked together on a shared garden and harvest."}]},{id:"act-science",title:"Science (optional)",description:"Interpret experimental results, charts, and evidence.",questions:[{id:"act-science-sample-01",prompt:"In an experiment, a plant grew 2 cm at 10°C, 4 cm at 20°C, and 6 cm at 30°C over the same period. What pattern is shown?",options:["Growth decreases as temperature increases.","Growth remains constant.","Growth increases with temperature in these trials.","Temperature has no measurable relationship."],correct:2,explanation:"The recorded growth rises from 2 to 4 to 6 cm as temperature increases across these trials."},{id:"act-science-sample-02",prompt:"Two identical seedlings get the same light and water. One receives fertilizer and the other does not. Which variable is intentionally changed?",options:["Amount of light","Amount of water","Type of plant","Use of fertilizer"],correct:3,explanation:"Fertilizer is the independent variable; the other conditions are kept the same."}]}]}],kf=_c.map(l=>({id:l.id,title:l.title,description:l.description,lessons:l.topics.map(u=>u.id)})),Ay=Object.fromEntries(_c.flatMap(l=>l.topics.map(u=>[u.id,{id:u.id,title:u.title,summary:u.description,language:"text",kind:"Sample practice",trackId:l.id}]))),Ry=l=>{for(const u of _c){const d=u.topics.find(h=>h.id===l);if(d)return{track:u,topic:d}}return null};_c.reduce((l,u)=>l+u.topics.reduce((d,h)=>d+h.questions.length,0),0);const Iy=[{id:"01-how-programs-work/01-first-message",unit:1,unitName:"How Programs Work",lesson:1,slug:"01-first-message",title:"Instructions and Output",concept:"Output and strings",summary:"Tell a computer what to display using a simple Python instruction.",mode:"script",starter:`# Use print() to display the exact welcome message.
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
`}],Oy=[{id:"02-values-and-variables/01-meet-variables",unit:2,unitName:"Values, Variables & Expressions",lesson:1,slug:"01-meet-variables",title:"Names for Changing Information",concept:"Variables and assignment  ",summary:"Programs often need to remember data rather than typing it repeatedly. A variable is a name for a value.",mode:"script",starter:`# Name the player with a variable, then display the required message.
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
`}],Dy=[{id:"03-functions-and-parameters/01-functions-return",unit:3,unitName:"Functions, Parameters & Return Values",lesson:1,slug:"01-functions-return",title:"Returning an Answer",concept:"Function definitions and return  ",summary:"A function packages instructions into a reusable operation. A function can give a result back with `return`.",mode:"function",starter:`def increment_number(number):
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
`}],My=[{id:"04-comparisons-and-boolean-logic/01-comparisons",unit:4,unitName:"Comparisons & Boolean Logic",lesson:1,slug:"01-comparisons",title:"Ask Python a Question",concept:"Comparison operators and Boolean values  ",summary:"A comparison is a question that evaluates to a Boolean value: `True` or `False`.",mode:"function",starter:`def has_required_points(current, required):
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
`}],zy=[{id:"05-conditional-execution/01-first-if",unit:5,unitName:"Conditional Execution",lesson:1,slug:"01-first-if",title:"Make a Choice with if",concept:"If statements and indentation  ",summary:"Programs can make a choice based on a Boolean expression. Python executes the indented body of an if statement only when its condition is true.",mode:"function",starter:`def classify_temperature(temperature):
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
`}],Fy=[{id:"06-iteration/01-for-ranges",unit:6,unitName:"Iteration & Accumulation",lesson:1,slug:"01-for-ranges",title:"Repeat an Instruction",concept:"For loops and ranges  ",summary:"A loop makes Python repeat an instruction without copying the same line over and over. `range()` produces a sequence of integer values.",mode:"script",starter:`# Use one loop to print the integers 1 through 4.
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
`}],Wy=[{id:"07-strings-and-text/01-index-and-length",unit:7,unitName:"Strings & Text Processing",lesson:1,slug:"01-index-and-length",title:"Read Characters by Position",concept:"String indexing and length",summary:"A string is an ordered sequence of characters. Positions start at zero, and negative indexes count from the end.",mode:"function",starter:`def edge_letters(text):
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
`}],Hy=[{id:"08-lists-and-collections/01-list-indexing",unit:8,unitName:"Lists & Collections",lesson:1,slug:"01-list-indexing",title:"Read Values from a List",concept:"Lists, indexes, negative positions",summary:"A list stores several values in order, and each can be read using its position.",mode:"function",starter:`def end_points(values):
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
`}],By=[{id:"09-dictionaries-and-data/01-keys-and-values",unit:9,unitName:"Dictionaries & Data",lesson:1,slug:"01-keys-and-values",title:"Look Up Information by Key",concept:"Dictionary lookup and get",summary:"Dictionaries connect unique keys with values, letting a program retrieve information by name.",mode:"function",starter:`def price_for(prices, item):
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
`}],Uy=[{id:"10-algorithms-and-testing/01-while-and-sentinels",unit:10,unitName:"Algorithms & Testing",lesson:1,slug:"01-while-and-sentinels",title:"Repeat Until a Stop Signal",concept:"While loops and sentinel values",summary:"A `while` loop repeats until a condition changes, making it useful when the stopping point is part of the input.",mode:"function",starter:`def before_stop(events):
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
`}],qy=[...Iy,...Oy,...Dy,...My,...zy,...Fy,...Wy,...Hy,...By,...Uy],Gm={"python-strings":{title:"Strings and Variables",kind:"Lesson",difficulty:"Easy",points:10,language:"python",challenge:"Create a greeting using a name and a favorite topic.",starter:`name = "Jordan"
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
`,console:"Run, Check and Submit are simulated in this React design lab."},"tsi-percents":{title:"Percents and Discounts",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Use percentages in everyday situations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-equations":{title:"Solve Linear Equations",kind:"Lesson",difficulty:"Easy",points:10,language:"text",challenge:"Solve a one-variable equation with inverse operations.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."},"tsi-slope":{title:"Slope and Rate of Change",kind:"Challenge",difficulty:"Medium",points:15,language:"text",challenge:"Interpret slope from a table of values.",starter:"",console:"Run, Check and Submit are simulated in this React design lab."}};function po(l){return typeof l=="string"?l:typeof(l==null?void 0:l.id)=="string"?l.id:""}function zs(l){return String((l==null?void 0:l.title)||(l==null?void 0:l.unitName)||(l==null?void 0:l.name)||"Lessons")}function Cc(l,u=1){return(l==null?void 0:l.number)??(l==null?void 0:l.unit)??u}function ls(l){return((l==null?void 0:l.lessons)||[]).map(po).filter(Boolean)}function mc(l){return Array.isArray(l==null?void 0:l.units)?l.units.flatMap(ls):Array.isArray(l==null?void 0:l.lessons)?l.lessons.map(po).filter(Boolean):[]}function $y(l,u){return((l==null?void 0:l.units)||[]).some(d=>ls(d).includes(u))}function ho(l,u,d=Gm){var x,k;if(!u)return null;const h=((l==null?void 0:l.units)||[]).find(T=>ls(T).includes(u)),m=((h==null?void 0:h.lessons)||[]).find(T=>po(T)===u),g=typeof m=="object"&&m||((x=h==null?void 0:h.lessonMeta)==null?void 0:x[u])||((k=l==null?void 0:l.lessonRecords)==null?void 0:k[u])||{},_=(d==null?void 0:d[u])||{},b=String(g.title||g.name||_.title||u.split("/").at(-1));return{..._,...g,id:u,title:b,kind:g.kind||_.kind||"Lesson",difficulty:g.difficulty||_.difficulty||"",points:g.points??_.points??null,language:g.language||_.language||(l==null?void 0:l.language)||"text",challenge:g.challenge||g.summary||_.challenge||"",starter:g.starter||_.starter||"",console:_.console||(g.markdownSource?g.language==="python"?"Run Python to see your output. Checks use published examples only.":"Preview-only workspace. Use the production Playground for functional language runners and verified checks.":""),ready:!!(d!=null&&d[u])||typeof g.markdownSource=="string"&&g.starter!==void 0,isPublished:typeof g.markdownSource=="string"&&g.starter!==void 0}}function fo(l,u,d=Gm){var h;return((h=ho(l,u,d))==null?void 0:h.title)||""}function hl(l){const u=Array.isArray(l)?{lessons:l}:l||{},d=new Map,h=new Set,m=[],g=(x,k,T,I)=>{const j=String(x);let G=m.find(B=>B.id===j);return G||(G={id:j,title:String(k||"Lessons"),description:String(T||""),number:I,lessons:[]},m.push(G)),G},_=(x,k)=>{const T=po(k);!T||h.has(T)||(h.add(T),x.lessons.push(T),d.set(T,typeof k=="string"?{id:T}:{...k}))};Array.isArray(u.units)?u.units.forEach((x,k)=>{const T=g(x.id||`unit-${k+1}`,zs(x),x.description||x.summary,Cc(x,k+1));(x.lessons||[]).forEach(I=>_(T,I))}):Array.isArray(u.lessons)&&u.lessons.forEach((x,k)=>{if(!x||!po(x))return;const T=x.unit||null,I=po(x).indexOf("/"),j=T!=null?I>=0?po(x).slice(0,I):`unit-${T}`:x.competency?`topic-${String(x.competency).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`:"lessons",G=x.unitName||x.competency||"Lessons",B=g(j,G,"",T??m.length+1);_(B,x)});const b=Object.fromEntries((u.challenges||[]).filter(Boolean).map(x=>[po(x),{...x}]).filter(([x])=>x));return{units:m,lessonRecords:Object.fromEntries(d),lessons:m.flatMap(ls),challengeRecords:b,challenges:Object.keys(b)}}const Gp=hl(qy),os=[{id:"computer-science-1",units:Gp.units,lessonRecords:Gp.lessonRecords,language:"python",publishedContent:!0,slug:"computer-science-1",label:"Computer Science I",short:"Python",glyph:"py",color:"#6366F1",description:"Build your problem-solving toolkit with Python.",lessons:Gp.lessons,topics:["Variables","Strings","Formatting","Conditions","Lists"]},{id:"game-programming",units:Is["game-programming"],slug:"game-programming",label:"Game Programming & Design",short:"C# · Unity",glyph:"C#",color:"#C052EB",description:"Make ideas playable with Unity and C#.",lessons:Is["game-programming"].flatMap(l=>l.lessons),topics:["C# Basics","Rigidbody","Colliders"]},{id:"mobile-app-dev",units:Is["mobile-app-dev"],slug:"mobile-app-web",label:"Mobile App & Web",short:"React · JavaScript",glyph:"js",color:"#27BBD2",description:"Create useful websites and mobile applications.",lessons:Is["mobile-app-dev"].flatMap(l=>l.lessons),topics:["HTML","CSS","JavaScript","React"]},{id:"capstone",units:Is.capstone,slug:"capstone",label:"Capstone",short:"Build for someone",glyph:"++",color:"#FF2D55",description:"Research a problem, prototype, and test a solution.",lessons:Is.capstone.flatMap(l=>l.lessons),topics:["Research","Prototype","Pitch"]},{id:"uil",units:Is.uil,slug:"uil",label:"UIL Computer Science",short:"Java",glyph:"jv",color:"#FF9F0A",description:"Trace Java, explain your reasoning, and practice.",lessons:Is.uil.flatMap(l=>l.lessons),topics:["Java","Arrays","Written","Programming"]},{id:"test-prep",units:kf,lessonRecords:Ay,slug:"test-prep",label:"Test Prep",short:"TSI · ASVAB · SAT · ACT",glyph:"ex",color:"#15B7A3",description:"College readiness and military aptitude study, all in one place.",lessons:kf.flatMap(l=>l.lessons),topics:["TSI","ASVAB","SAT","ACT"]},{id:"tsi-math",units:Is["tsi-math"],slug:"tsi-math",label:"TSI Math Advisory",short:"Math · Open access",glyph:"ma",color:"#30C85A",description:"Quantitative reasoning and algebra practice.",lessons:Is["tsi-math"].flatMap(l=>l.lessons),topics:["Percents","Ratios","Equations"]}],Cr=l=>os.find(u=>u.id===l),Km=l=>{var u;return(u=Cr(l))==null?void 0:u.label};function Qd(l){return typeof l=="string"&&/^#[0-9a-fA-F]{6}$/.test(l)}function Gy(l,u={}){const d=u&&typeof u=="object"?u[l.id]:null;return Qd(d)?d.toUpperCase():l.color}function Ky(l){if(!Qd(l))return"#101012";const u=[1,3,5].map(h=>parseInt(l.slice(h,h+2),16)/255).map(h=>h<=.04045?h/12.92:((h+.055)/1.055)**2.4);return u[0]*.2126+u[1]*.7152+u[2]*.0722>.179?"#101012":"#FFFFFF"}function Yy(l,u,d=document.documentElement){for(const h of u){const m=`--student-course-color-${h.id}`,g=l&&typeof l=="object"?l[h.id]:null,_=`--student-course-ink-${h.id}`;Qd(g)?(d.style.setProperty(m,g),d.style.setProperty(_,Ky(g))):(d.style.removeProperty(m),d.style.removeProperty(_))}}function Rn(l,u){const[d,h]=fe.useState(()=>{try{const m=localStorage.getItem(l);return m===null?u:JSON.parse(m)}catch{return u}});return fe.useEffect(()=>{try{localStorage.setItem(l,JSON.stringify(d))}catch{}},[l,d]),[d,h]}function Vy(l,u=[]){return Array.isArray(u)&&u.includes(l)}function Ym(l,u=[]){const d=mc(l),h=d.filter(m=>Vy(m,u)).length;return{completed:h,total:d.length,percent:d.length?Math.round(h/d.length*100):0}}const Jy=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"});function Xy(l=new Date){const u=Object.fromEntries(Jy.formatToParts(l).filter(d=>d.type!=="literal").map(d=>[d.type,d.value]));return`${u.year}-${u.month}-${u.day}`}function $d(l){return l?new Date(l+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}):""}function zd(l,u=[]){return u.find(d=>d.id===l)||null}function Qy(l,u=[]){return u.find(d=>d.id===l)||null}function Zd(l,{assignments:u=[],grades:d=[],completedLessons:h=[],today:m=Xy()}={}){const g=Qy(l,u),_=zd(l,d),b=l.startsWith("lesson:")&&h.includes(l.slice(7)),x=!!_||b;return g!=null&&g.dueDate?{state:x?"completed":g.dueDate<m?"overdue":"assigned",dueDate:g.dueDate,grade:_,completed:x}:{state:x?"completed":"unassigned",dueDate:null,grade:_,completed:x}}function ph(l=[]){const u=l.reduce((h,m)=>h+m.earned,0),d=l.reduce((h,m)=>h+m.possible,0);return{earned:u,possible:d,percent:d?Math.round(100*u/d):null,count:l.length}}function Zy(l=[]){const u=new Map;return l.forEach(d=>{const h=qd(new Date(d.gradedAt+"T12:00:00Z"));u.has(h)||u.set(h,[]),u.get(h).push(d)}),[...u.entries()].map(([d,h])=>({week:d,...ph(h)})).sort((d,h)=>h.week.localeCompare(d.week))}function ev(l=[],u=[]){return[...new Set([...Array.isArray(l)?l:[],...u.filter(d=>d.id.startsWith("lesson:")).map(d=>d.id.slice(7))])]}const tv="/playground/data",nv=new Set(["game-programming","mobile-app-dev","uil","tsi-math"]);function rv(l){if(typeof l!="string"||!l||l.startsWith("/")||l.includes("\\")||l.includes("?")||l.includes("#")||l.split("/").some(u=>u===".."||u==="."||u===""))throw new Error("Invalid curriculum resource path");return l}function Tc(l,u){if(!nv.has(l))throw new Error("Unknown published course");return tv+"/"+l+"/"+rv(u)}async function ir(l,u,d,h,m=!1){const g=await d(Tc(l,u),{signal:h,cache:"no-store"});if(!g.ok)throw new Error("Published "+l+" resource unavailable: "+u);return m?g.json():g.text()}function _h(l,u,d,h,m){var g,_,b;return{...l,markdownSource:u,starter:d??"",language:h,markdownUrl:Tc(m,l.markdown),kind:"Lesson",challenge:((g=l.exercise)==null?void 0:g.prompt)||l.summary||l.objective||l.title||"",points:l.points??null,cases:((_=l.exercise)==null?void 0:_.examples)||l.cases||[],hints:((b=l.exercise)==null?void 0:b.hints)||l.hints||[],mode:l.exercise?"function":"script"}}async function iv(l,u){const d="game-programming",h=await ir(d,"course.json",l,u,!0),m=await Promise.all(h.units.map(async g=>({id:g.id,number:g.number,title:g.title,description:g.summary||"",lessons:await Promise.all(g.lessons.map(async _=>{var k,T,I,j,G;const b=await ir(d,_.markdown,l,u);return{..._h(_,b,(k=_.exercise)==null?void 0:k.starter,"csharp",d),starter:((T=_.exercise)==null?void 0:T.starter)||"",kind:"Lesson",exerciseId:(I=_.exercise)==null?void 0:I.id,challenge:((j=_.exercise)==null?void 0:j.prompt)||_.title,unityTask:_.unityTask||[],markdownSource:b+((G=_.unityTask)!=null&&G.length?`

### Unity activity
`+_.unityTask.map(B=>"- "+B).join(`
`):"")}}))})));return{...hl({units:m}),source:"published",projects:[]}}async function Sf(l,u,d,h){if(!u)return null;const m=Object.keys(u);if(!m.includes("index.html")||!m.includes("styles.css")||!m.includes("script.js")&&!m.includes("App.jsx"))throw Error("A Mobile App starterFiles entry requires index.html, styles.css and script.js (or App.jsx).");return Object.fromEntries(await Promise.all(m.map(async g=>[g,await ir(l,u[g],d,h)])))}async function sv(l,u){const d="mobile-app-dev",h=await ir(d,"course.json",l,u,!0),m=await Promise.all(h.lessons.map(async _=>{const[b,x,k]=await Promise.all([ir(d,_.markdown,l,u),_.starterFile?ir(d,_.starterFile,l,u):Promise.resolve(""),Sf(d,_.starterFiles,l,u)]);return{..._h(_,b,x,_.language==="react"?"jsx":_.language,d),...k?{starterFiles:k}:{}}})),g=await Promise.all((h.projects||[]).map(async _=>{const[b,x]=await Promise.all([_.starterFile?ir(d,_.starterFile,l,u):Promise.resolve(""),Sf(d,_.starterFiles,l,u)]),k=await Promise.all(_.steps.map(async T=>({...T,focus:T.focus||T.title,markdownSource:await ir(d,T.markdown,l,u),markdownUrl:Tc(d,T.markdown)})));return{id:_.id,title:_.title,summary:_.summary,skills:_.skills||[],starter:b,language:"html",steps:k,...x?{starterFiles:x}:{}}}));return{...hl({lessons:m}),projects:g,source:"published"}}async function av(l,u){const h=await ir("uil","course.json",l,u,!0),m=await ir("uil",h.written.markdown,l,u),g=await ir("uil",h.written.practice,l,u,!0),b=(Array.isArray(g)?g:g.questions||[]).map((I,j)=>{const G=I.choices||I.options||[];return"### Practice question "+(j+1)+`

`+String(I.prompt||I.question||"")+`

`+G.map((B,$)=>String.fromCharCode(65+$)+". "+B).join(`

`)}).join(`

`),x={id:"written",title:"Written practice",language:"text",markdown:h.written.markdown,markdownSource:m+`

## Published practice questions

`+b,markdownUrl:Tc("uil",h.written.markdown),starter:"",kind:"Practice",challenge:"Review Java reasoning and the published written-practice questions."},k=await Promise.all(h.lessons.map(async I=>{const[j,G]=await Promise.all([ir("uil",I.markdown,l,u),ir("uil",I.starterFile,l,u)]);return _h(I,j,G,"java","uil")}));return{...hl({units:[{id:"written-preparation",number:1,title:"Written preparation",lessons:[x]},{id:"programming-practice",number:2,title:"Java programming practice",lessons:k}]}),source:"published",projects:[]}}async function ov(l,u){const d="tsi-math",[h,m,g,_]=await Promise.all([ir(d,"content/20-day-program.json",l,u,!0),ir(d,"content/strand-lessons-v1.json",l,u,!0),ir(d,"content/diagnostic-24-mc-v2.json",l,u,!0),ir(d,"content/math-locator-profiles.json",l,u,!0)]),b=(h.days||[]).map(k=>({id:k.id,title:k.title,challenge:"Day "+k.day+" · "+k.strand+" · 30 minutes",kind:"Planned session",language:"text",starter:"",ready:!1,status:"planned"})),x=await Promise.all((m.lessons||[]).map(async k=>{const[T,I]=await Promise.all([ir(d,k.student_lesson,l,u),ir(d,k.teacher_key,l,u,!0)]);return{id:k.id,title:k.title,kind:"Draft practice",status:"draft",language:"text",markdown:k.student_lesson,markdownUrl:Tc(d,k.student_lesson),markdownSource:T,tsiKey:I,tsiStrandDraft:!0,starter:"",challenge:"Currently authored draft lesson · "+k.minutes+" minutes"}}));return{...hl({units:[{id:"study-schedule",number:1,title:"20-day study schedule (in development)",lessons:b},{id:"authored-strands",number:2,title:"Available draft strand lessons",lessons:x}]}),source:"published-draft",projects:[],tsiDraft:!0,diagnosticItems:g.items||[],locatorProfiles:_.profiles||[]}}async function lv(l,{fetchImpl:u=fetch,signal:d}={}){if(l==="game-programming")return iv(u,d);if(l==="mobile-app-dev")return sv(u,d);if(l==="uil")return av(u,d);if(l==="tsi-math")return ov(u,d);throw new Error("Unknown published course")}function ec(l){if(typeof l!="string")return null;try{const u=new URL(l);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null}catch{return null}}function Ch(l){const u=l==null?void 0:l.source,d=u&&typeof u=="object"&&typeof u.provider=="string"&&ec(u.url)?{provider:u.provider,id:String(u.id||""),uuid:String(u.uuid||""),url:ec(u.url),repository:ec(u.repository),revision:String(u.revision||""),license:String(u.license||""),licenseText:String(u.licenseText||"")}:null,h=(Array.isArray(l==null?void 0:l.learningResources)?l.learningResources:[]).filter(m=>m&&typeof m.title=="string"&&ec(m.url)).map(m=>({title:m.title,provider:String(m.provider||""),type:String(m.type||""),url:ec(m.url)}));return{contentSource:d,learningResources:h}}function Vm(l){if((l==null?void 0:l.schemaVersion)!==1||!Array.isArray(l.activities))return[];const u=new Set;return l.activities.flatMap(d=>{var m;const h=Ch(d);return!d||typeof d.id!="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id)||u.has(d.id)||d.practiceOnly!==!0||d.points!==0||d.language!=="python"||!["lesson","challenge"].includes(d.kind)||typeof d.title!="string"||typeof d.starter!="string"||typeof d.instructions!="string"||typeof d.introduction!="string"||!((m=h.contentSource)!=null&&m.licenseText)||!Array.isArray(d.cases)||!d.cases.length||!d.cases.every(g=>g&&typeof g.call=="string"&&typeof g.expected=="string")?[]:(u.add(d.id),[{id:d.id,title:d.title,kind:d.kind,practiceOnly:!0,points:0,difficulty:String(d.difficulty||"Easy"),starter:d.starter,source:"published-cs1",summary:d.kind==="lesson"?"Guided external concept lesson":"External practice challenge",instructions:d.instructions,introduction:d.introduction,solve:typeof d.solve=="string"&&d.solve.trim()?d.solve:null,starterFolds:dv(d.starter,d.starterFolds),examples:d.cases.map(g=>({call:g.call,expected:g.expected})),tags:(Array.isArray(d.skills)?d.skills:[]).filter(g=>typeof g=="string"),prerequisites:(Array.isArray(d.prerequisites)?d.prerequisites:[]).filter(g=>typeof g=="string"),suggestedCourses:["computer-science-1"],languages:["python"],...h}])})}function Jm(l){const u=[[]],d=[];let h=null,m=null;for(const x of l.split(/\r?\n/)){const k=x.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);if(h)k&&k[1][0]===h[0]&&k[1].length>=h.length&&!k[2].trim()&&(h=null);else if(k)h=k[1];else if(/^ {0,3}\[[^\]]+\]:\s+/.test(x)){d.push(x);continue}else/^ {0,3}##\s+\d+[.)]\s+/.test(x)?u.push([]):u.length===1&&m===null&&/^ {0,3}(?:[-+*]|\d+[.)])\s+/.test(x)&&(m=u[0].length);u[u.length-1].push(x)}const g=u.map(x=>x.join(`
`).trim()).filter(Boolean),_=x=>x+(d.length?`

`+d.join(`
`):""),b=u.length>1?u[0].join(`
`).trim():m!==null?u[0].slice(0,m).join(`
`).trim().replace(/\n+The objectives are simple:\s*$/i,""):"";return{sections:g.map(_),overview:b?_(b):""}}function uv(l,u){const d=l.trim();return[/^#\s/.test(d)?d:`# Introduction

`+d,...Jm(u).sections]}function cv(l){const u=typeof l.solve=="string"?l.solve.trim():"",d="Use Check to run the published examples. Open Learn for the full instructions and task examples.";if(!u)return l.instructions+`

`+d;const{overview:h}=Jm(l.instructions);return[h,`## Tasks

`+u,d].filter(Boolean).join(`

`)}function dv(l,u){if(!Array.isArray(u))return[];const d=l.split(`
`),h=[];let m=-1;for(const g of u){if(!Number.isInteger(g==null?void 0:g.start)||!Number.isInteger(g==null?void 0:g.end)||g.start<=m||g.start<0||g.end<=g.start||g.end>=d.length)return[];h.push({start:g.start,end:g.end}),m=g.end}return h}const sl=!0;async function pv(){const l="/playground/integration/account-bridge.js",{readOnlyCs1Snapshot:u}=await import(l);return u()}const hv="/playground/integration/data/computer-science-1/course.json";async function fv({fetchImpl:l=fetch,signal:u}={}){const d=await l(hv,{signal:u,cache:"no-store"});if(!d.ok)throw new Error("Published Computer Science I catalog is unavailable.");const h=await d.json();try{const m=await l("/playground/integration/data/computer-science-1/external-practice.json",{signal:u,cache:"no-store"});if(m.ok)return{...h,externalPractice:await m.json()};if(m.status!==404)return{...h,externalPracticeError:"Supplemental content is temporarily unavailable."}}catch{return{...h,externalPracticeError:"Supplemental content is temporarily unavailable."}}return h}function mv(l,u){if(!l||!Array.isArray(u==null?void 0:u.lessons))return l;const d=new Map(u.lessons.filter(g=>g==null?void 0:g.id).map(g=>[g.id,g])),h=Object.fromEntries(Object.entries(l.lessonRecords||{}).map(([g,_])=>[g,{..._,...d.get(g)||{},id:g}])),m=(l.units||[]).map(g=>{const _=(g.lessons||[])[0],b=d.get(_);return{...g,title:(b==null?void 0:b.unitName)||g.title}});return{...l,units:m,lessonRecords:h,publishedContent:!0,externalActivities:Vm(u.externalPractice),externalPracticeError:u.externalPracticeError}}const Xm="Python challenges are available now. More languages are coming later.";function gv(l){if(!Array.isArray(l==null?void 0:l.challenges))return[];const u=l.challenges.filter(h=>h&&typeof h.id=="string"&&typeof h.starter=="string"&&Array.isArray(h.examples)&&h.examples.length>0&&h.examples.every(m=>typeof m.call=="string"&&typeof m.expected=="string")).map(h=>({id:h.id,title:String(h.title||h.id),difficulty:String(h.difficulty||"Easy"),points:Number(h.points)||0,scenario:String(h.scenario||""),parameters:String(h.parameters||""),behavior:String(h.behavior||""),starter:h.starter,examples:h.examples.map(m=>({call:m.call,expected:m.expected})),skills:typeof h.skills=="string"?h.skills:null,source:"published-cs1",summary:String(h.scenario||""),tags:Array.isArray(h.topics)?h.topics.filter(m=>typeof m=="string"):[],suggestedCourses:["computer-science-1"],languages:["python"],prerequisites:[],...Ch(h)})).sort((h,m)=>h.title.localeCompare(m.title)),d=new Set(u.map(h=>h.id));return[...u,...Vm(l.externalPractice).filter(h=>!d.has(h.id))].sort((h,m)=>h.title.localeCompare(m.title))}function yv(l,{query:u="",topic:d="all",difficulty:h="all",course:m="all",language:g="all"}={}){const _=u.trim().toLocaleLowerCase();return l.filter(b=>(!_||[b.title,b.summary,...b.tags].join(" ").toLocaleLowerCase().includes(_))&&(d==="all"||b.tags.includes(d))&&(h==="all"||b.difficulty===h)&&(m==="all"||b.suggestedCourses.includes(m))&&(g==="all"||b.languages.includes(g)))}function vv(l){if(!l||l.source!=="published-cs1")return"";const u=String(l.behavior||"").replace(/\[Review the optional skills guide\]\(skills\.md\)/g,"See the optional skills guide below."),d=(l.examples||[]).map((h,m)=>"### Example "+(m+1)+"\n\n```python\n"+h.call+`
# Expected: `+h.expected+"\n```").join(`

`);return["## Scenario",l.scenario||"","## Parameters",l.parameters||"","## Required behavior",u,"## Published examples",d,""].filter(Boolean).join(`

`)}function xv(l){return"cs1:challenges:2026-10-26:draft:"+l}const ga=(...l)=>l.filter(Boolean).join(" "),bv=["temperature-alert","count-matches","sum-positives","score-line","attendance-percent","longest-win-streak","confidence-total","second-largest-distinct","target-pairs","competition-ranks"],wv="/playground/integration/",kv="/"+wv.replace(/^\/+|\/+$/g,""),ba=l=>`${kv}/#${l}`,nu=()=>ba("/"),_f=()=>ba("/teacher"),Sv=()=>ba("/admin"),_v=()=>ba("/journals"),Cv=()=>ba("/grades"),al=(l=null)=>ba(l?`/challenges/course/${encodeURIComponent(l)}`:"/challenges"),Th=l=>ba(`/challenges/${encodeURIComponent(l)}`);function Qm(l,u,d=null){const h=typeof l=="string"?Cr(l):l;if(!h||!u)return nu();const m=`/playgrounds/${encodeURIComponent(h.slug)}/projects/${encodeURIComponent(u)}`;return ba(d?`${m}/steps/${encodeURIComponent(d)}`:m)}function yc(l,u){const d=typeof l=="string"?Cr(l):l;if(!d)return nu();const h=`/playgrounds/${encodeURIComponent(d.slug)}`;return ba(u?`${h}/lessons/${encodeURIComponent(u)}`:h)}function Ld(l,u=os,d=bv){const _=((typeof window<"u"&&window.location.hash.slice(1)||"/").replace(/\/+$/,"")||"/").slice("".length)||"/";if(_==="/")return{page:"home"};if(_==="/teacher")return{page:"teacher"};if(_==="/admin")return{page:"admin"};if(_==="/journals")return{page:"journals"};if(_==="/grades")return{page:"grades"};if(_==="/challenges")return{page:"challenges",filterCourse:null};if(_.startsWith("/challenges/")){const I=_.split("/").filter(Boolean);try{if(I.length===3&&I[1]==="course"){const j=decodeURIComponent(I[2]);return Cr(j)?{page:"challenges",filterCourse:j}:{page:"not-found"}}if(I.length===2){const j=decodeURIComponent(I[1]);return d.includes(j)?{page:"challenge",challengeId:j}:{page:"not-found"}}}catch{return{page:"not-found"}}return{page:"not-found"}}const b=_.split("/").filter(Boolean);if(b[0]!=="playgrounds"||![2,4,6].includes(b.length))return{page:"not-found"};let x,k;try{x=decodeURIComponent(b[1]),k=b.length===4?decodeURIComponent(b[3]):void 0}catch{return{page:"not-found"}}const T=u.find(I=>I.slug===x);if(!T)return{page:"not-found"};if(b[2]==="projects"&&(b.length===4||b.length===6))try{const I=decodeURIComponent(b[3]),j=(T.projects||[]).find(B=>B.id===I),G=b.length===6?decodeURIComponent(b[5]):null;return!j||G&&(b[4]!=="steps"||!j.steps.some(B=>B.id===G))?{page:"not-found"}:{page:"course",courseId:T.id,lessonId:null,projectId:I,stepId:G}}catch{return{page:"not-found"}}return b.length!==2&&(b.length!==4||b[2]!=="lessons")?{page:"not-found"}:k&&!$y(T,k)?{page:"not-found"}:{page:"course",courseId:T.id,lessonId:k??null}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Zm=(...l)=>l.filter((u,d,h)=>!!u&&u.trim()!==""&&h.indexOf(u)===d).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=fe.forwardRef(({color:l="currentColor",size:u=24,strokeWidth:d=2,absoluteStrokeWidth:h,className:m="",children:g,iconNode:_,...b},x)=>fe.createElement("svg",{ref:x,...jv,width:u,height:u,stroke:l,strokeWidth:h?Number(d)*24/Number(u):d,className:Zm("lucide",m),...b},[..._.map(([k,T])=>fe.createElement(k,T)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=(l,u)=>{const d=fe.forwardRef(({className:h,...m},g)=>fe.createElement(Nv,{ref:g,iconNode:u,className:Zm(`lucide-${Tv(l)}`,h),...m}));return d.displayName=`${l}`,d};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=bt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fd=bt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=bt("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=bt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=bt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=bt("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=bt("ChartNoAxesColumnIncreasing",[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=bt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gr=bt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vc=bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=bt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=bt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=bt("ClipboardCheck",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=bt("ClipboardPenLine",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",key:"1oijnt"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5",key:"1but9f"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1",key:"1p8n7l"}],["path",{d:"M8 18h1",key:"13wk12"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=bt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=bt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=bt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=bt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=bt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=bt("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=bt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=bt("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=bt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=bt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=bt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=bt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=bt("LibraryBig",[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=bt("LockKeyhole",[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=bt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=bt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=bt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=bt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=bt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=bt("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=bt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=bt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=bt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=bt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=bt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=bt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=bt("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=bt("StepBack",[["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["polygon",{points:"14,20 4,12 14,4",key:"ypakod"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=bt("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=bt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=bt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=bt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function bi({children:l,tone:u=""}){return c.jsx("span",{className:ga("chip",u&&`chip-${u}`),children:l})}function tx({theme:l,setTheme:u}){const d=l==="dark";return c.jsx("button",{className:"icon-button",title:d?"Switch to light mode":"Switch to dark mode","aria-label":"Toggle light and dark mode",onClick:()=>u(d?"light":"dark"),children:d?c.jsx(Zv,{size:17}):c.jsx(qv,{size:17})})}function nx({sidebarOpen:l,onToggleSidebar:u,onHome:d,theme:h,setTheme:m,readOnlyMode:g=!1,accountLabel:_=null}){var b;return c.jsx("header",{className:"topbar",children:c.jsxs("div",{className:"topbar-inner",children:[c.jsx("button",{className:"icon-button nav-toggle",onClick:u,"aria-label":"Toggle navigation",children:l?c.jsx($v,{size:18}):c.jsx(Uv,{size:18})}),c.jsxs("button",{className:"brand",onClick:d,children:[c.jsx("span",{className:"brand-logo",children:"{ }"}),c.jsx("strong",{children:"Ms. Whitby's Playground"}),c.jsx("span",{className:"brand-compact",children:"React Lab"})]}),c.jsx("div",{className:"topbar-spacer"}),c.jsx(bi,{children:g?"CS1 READ-ONLY TEST":"LOCAL DESIGN LAB"}),c.jsx(tx,{theme:h,setTheme:m}),c.jsx("span",{className:"user-circle",title:_||"Read-only preview",children:((b=_==null?void 0:_[0])==null?void 0:b.toUpperCase())||"W"})]})})}const rx=[["home","Home",Hv],["challenges","Challenge Bank",tp],["journals","Weekly Journals",Nh],["grades","Grades",Fv],["teacher","Teacher Dashboard",Eh],["admin","Admin Dashboard",ig]];function ix({open:l,page:u,courseId:d,lessonId:h,setPage:m,openCourse:g,onOpenProject:_,availableCourses:b=os,completedLessons:x=[],assignments:k=[],grades:T=[],readOnlyMode:I=!1}){var G;const j=u==="course"?b.find(B=>B.id===d):null;return c.jsxs("aside",{className:ga("main-sidebar",!l&&"collapsed"),"aria-label":"Playground navigation",children:[c.jsx("div",{className:"side-title",children:"EXPLORE"}),rx.filter(([B])=>!I||["home","challenges","grades","teacher","admin"].includes(B)).map(([B,$,U])=>c.jsxs("button",{className:ga("nav-item",(u===B||B==="challenges"&&u==="challenge")&&"active"),onClick:()=>m(B),title:$,children:[c.jsx(U,{size:19}),c.jsx("span",{children:$})]},B)),j&&c.jsxs("section",{className:"course-outline","data-course":j.id,"aria-label":`${j.label} outline`,children:[c.jsx("div",{className:"side-rule"}),c.jsx("div",{className:"side-title",children:"COURSE CONTENT"}),c.jsxs("button",{className:ga("outline-overview",!h&&"active"),onClick:()=>g(j.id),children:[c.jsx(mo,{size:16}),c.jsx("span",{children:"Course Overview"})]}),j.units.map((B,$)=>c.jsxs("details",{className:"outline-unit",open:ls(B).includes(h)||!h&&$===0?!0:void 0,children:[c.jsxs("summary",{children:[c.jsx("span",{className:"outline-unit-number",children:String(Cc(B,$+1)).padStart(2,"0")}),c.jsx("span",{className:"outline-unit-title",title:zs(B),children:zs(B)}),c.jsx(tg,{size:14})]}),c.jsx("div",{className:"outline-lesson-list",children:ls(B).map(U=>{const N=fo(j,U),E=Zd("lesson:"+U,{assignments:k,grades:T,completedLessons:x}),A=E.completed?"completed":E.dueDate?E.state:"",W=A==="completed"?"Completed":A==="overdue"?"Overdue":A==="assigned"?"Assigned":"";return c.jsxs("button",{onClick:()=>g(j.id,U),className:ga("outline-lesson",U===h&&"selected"),"aria-label":W?`${N}, ${W.toLowerCase()}`:N,title:W?`${N} · ${W}`:N,"aria-current":U===h?"page":void 0,children:[c.jsx("span",{className:"outline-lesson-name",children:N}),W&&c.jsx("span",{className:`assignment-dot ${A}`,"aria-hidden":"true"})]},U)})})]},`${j.id}-${B.id}-${h||"overview"}`)),!!((G=j.projects)!=null&&G.length)&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"side-section-title",children:"PROJECTS"}),j.projects.map(B=>c.jsx("button",{type:"button",className:"outline-lesson",title:B.title,onClick:()=>_==null?void 0:_(j.id,B.id),children:c.jsx("span",{className:"outline-lesson-name",children:B.title})},B.id))]})]}),c.jsx("div",{className:"side-rule"}),c.jsx("div",{className:"side-title",children:"PLAYGROUNDS"}),b.filter(B=>B.id!=="tsi-math").map(B=>c.jsxs("button",{"data-course":B.id,className:ga("nav-item course-nav-item",u==="course"&&d===B.id&&"active"),onClick:()=>g(B.id),title:B.label,children:[c.jsx("span",{className:"nav-dot"}),c.jsx("span",{children:B.label})]},B.id)),c.jsxs("div",{className:"sidebar-bottom",children:[c.jsx(Pv,{size:17}),c.jsx("span",{children:"Your learning spaces"})]})]})}function sx(){return c.jsxs("footer",{className:"site-footer",children:[c.jsx("span",{children:"Ms. Whitby's Playground · React design lab"}),c.jsx("span",{children:"Fictional data · No authentication or backend · No real code execution"})]})}const ax={"computer-science-1":ep,"game-programming":zv,"mobile-app-dev":Jv,uil:sg,"tsi-math":eg,"test-prep":Rv,capstone:Yv};function ox({course:l,onOpen:u,completedLessons:d=[]}){const{completed:h,total:m}=Ym(l,d),g=ax[l.id]||ep;function _(b){b.button!==0||b.metaKey||b.ctrlKey||b.shiftKey||b.altKey||(b.preventDefault(),u())}return c.jsxs("a",{className:"course-card","data-course":l.id,href:yc(l),onClick:_,children:[c.jsxs("div",{className:"course-card-heading",children:[c.jsx("span",{className:"course-glyph","aria-hidden":"true",children:c.jsx(g,{size:24,strokeWidth:2.2})}),c.jsxs("div",{children:[c.jsx("h2",{children:l.label}),c.jsx("p",{children:l.short})]})]}),c.jsx("p",{className:"course-description",children:l.description}),c.jsxs("div",{className:"course-card-footer",children:[c.jsxs("div",{className:"course-meta",children:[c.jsxs("span",{children:[m," ",m===1?"lesson":"lessons"]}),c.jsxs("span",{children:[h," completed"]})]}),c.jsx("progress",{className:"course-progress-track",value:h,max:Math.max(m,1),"aria-label":`${l.label}: ${h} of ${m} lessons completed`})]})]})}function lx({onClick:l}){return c.jsxs("button",{className:"wide-shortcut",onClick:l,children:[c.jsx(Eh,{size:18}),c.jsxs("span",{children:[c.jsx("strong",{children:"Teacher Dashboard preview"}),c.jsx("small",{children:"Section roster, expanded student assignments, account matching, and weekly points"})]}),c.jsx(Gr,{size:18})]})}function ux({openCourse:l,openTeacher:u,openChallenges:d,availableCourses:h=os,completedLessons:m=[],readOnlyMode:g=!1}){return c.jsxs("div",{className:"main-content",children:[c.jsxs("div",{className:"welcome",children:[c.jsx("div",{className:"eyebrow",children:"Your learning spaces"}),c.jsx("h1",{children:"Your Playgrounds"}),c.jsxs("p",{children:["Choose a course to continue learning. ",g?"Review Computer Science I lessons and your existing verified results. Practice is local to this test build.":"Complete lessons to fill your progress bars."]})]}),c.jsx("div",{className:"course-card-grid",children:h.filter(_=>_.id!=="tsi-math").map(_=>c.jsx(ox,{course:_,completedLessons:m,onOpen:()=>l(_.id)},_.id))}),c.jsxs("button",{type:"button",className:"wide-shortcut challenge-bank-shortcut",onClick:d,children:[c.jsx(tp,{size:23}),c.jsxs("span",{children:[c.jsx("strong",{children:"Shared Challenge Bank"}),c.jsx("small",{children:g?"Practice published Python challenges. More languages are coming later.":"Practice one problem in Python, Java, JavaScript, or C#."})]}),c.jsx("span",{"aria-hidden":"true",children:"→"})]}),!g&&c.jsx(lx,{onClick:u})]})}function cx({course:l,openCourse:u,openProject:d,openChallenges:h,completedLessons:m=[],assignments:g=[],grades:_=[],courseColors:b={},onSetCourseColor:x,onResetCourseColor:k,readOnlyMode:T=!1}){var $,U;const I=Ym(l,m),[j,G]=fe.useState(!1),B=Gy(l,b);return c.jsxs("div",{className:"course-landing",children:[c.jsxs("header",{className:"course-hero surface-card",children:[c.jsx("button",{type:"button",className:"icon-button course-color-settings",onClick:()=>G(N=>!N),"aria-label":j?"Close course color settings":`Change ${l.label} color`,title:j?"Close settings":"Course color","aria-expanded":j,"aria-controls":"course-color-controls",children:j?c.jsx(rp,{size:17}):c.jsx(Ph,{size:17})}),c.jsx("div",{className:"eyebrow",children:"Course overview"}),c.jsx("h1",{children:l.label}),c.jsx("p",{children:l.description}),c.jsxs("div",{className:"course-hero-stats",children:[c.jsxs("span",{children:[c.jsx(Bv,{size:16})," ",l.units.length," units"]}),c.jsxs("span",{children:[c.jsx(mo,{size:16})," ",mc(l).length," lessons"]})]}),c.jsxs("button",{className:"btn primary",disabled:!mc(l).length,onClick:()=>u(l.id,mc(l)[0]),children:["Start learning ",c.jsx(Gr,{size:16})]}),j&&c.jsxs("section",{id:"course-color-controls",className:"course-color-controls","aria-label":"Choose a course color",children:[c.jsxs("div",{className:"course-color-control-copy",children:[c.jsx("strong",{children:"Course color"}),c.jsx("p",{children:"Make this course your own. The color updates throughout your Playground."})]}),c.jsxs("label",{className:"course-color-picker",children:[c.jsx("input",{type:"color",value:B,onChange:N=>x==null?void 0:x(l.id,N.target.value),"aria-label":`Choose a color for ${l.label}`}),c.jsx("span",{children:"Choose color"})]}),c.jsx("button",{type:"button",className:"btn",onClick:()=>k==null?void 0:k(l.id),children:"Reset to default"}),c.jsx("button",{type:"button",className:"btn",onClick:()=>G(!1),children:"Done"})]})]}),l.publishedContent&&c.jsx("p",{className:"course-published-note",children:"Real published lessons are shown here. Practice in this preview does not change your grades."}),l.contentLoadingError&&c.jsxs("p",{className:"course-published-note",role:"alert",children:["Published course materials could not be loaded: ",l.contentLoadingError,". Sample lessons are not substituted."]}),!l.publishedContent&&!l.contentLoadingError&&c.jsx("p",{className:"course-published-note",children:"Course materials are not yet published here. This is a design preview, not a course to assign."}),l.tsiDraft&&c.jsx("p",{className:"course-published-note",children:"The 20-day TSI schedule is an outline; four strand lessons are drafts. Unwritten sessions are not available for practice."}),c.jsxs("p",{className:"course-landing-progress",children:[I.completed," of ",I.total," lessons ",T?"with verified grades":l.publishedContent?"marked complete in preview":"completed"," · ",I.percent,"%"]}),c.jsx("div",{className:"course-landing-heading",children:c.jsxs("div",{children:[c.jsx("h2",{children:"Units & lessons"}),c.jsx("p",{children:"Choose a unit or jump directly into a lesson."})]})}),c.jsx("div",{className:"unit-card-grid",children:l.units.map((N,E)=>c.jsxs("section",{className:"unit-card surface-card",children:[c.jsxs("header",{className:"unit-card-header",children:[c.jsxs("span",{className:"unit-badge",children:["UNIT ",String(Cc(N,E+1)).padStart(2,"0")]}),c.jsx("h3",{title:zs(N),children:zs(N)}),N.description&&c.jsx("p",{children:N.description})]}),c.jsx("div",{className:"unit-lessons",children:ls(N).map((A,W)=>c.jsxs("a",{className:"unit-lesson-link",href:yc(l,A),onClick:H=>{H.button!==0||H.metaKey||H.ctrlKey||H.shiftKey||H.altKey||(H.preventDefault(),u(l.id,A))},children:[c.jsx("span",{className:"unit-lesson-index",children:W+1}),c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{title:fo(l,A),children:fo(l,A)}),(()=>{var se,Y;const H=Zd("lesson:"+A,{assignments:g,grades:_,completedLessons:m});return H.dueDate||H.completed?c.jsxs("span",{className:"unit-assignment-meta",children:[c.jsxs("span",{className:`assignment-status ${H.state}`,children:[c.jsx("span",{className:`assignment-dot ${H.state}`,"aria-hidden":"true"}),H.completed?"Completed":H.state==="overdue"?"Overdue":"Assigned"]}),H.dueDate&&c.jsxs("small",{children:["Due ",$d(H.dueDate)]}),H.grade&&c.jsxs("small",{children:[H.grade.earned," / ",H.grade.possible," pts"]})]}):c.jsxs("small",{children:[(se=ho(l,A))==null?void 0:se.kind,(Y=ho(l,A))!=null&&Y.difficulty?` · ${ho(l,A).difficulty}`:""]})})()]}),c.jsx(Fd,{size:16})]},A))})]},N.id))}),!!(($=l.projects)!=null&&$.length)&&c.jsxs("section",{className:"course-projects surface-card",children:[c.jsx("div",{className:"eyebrow",children:"Published guided projects"}),c.jsx("h2",{children:"Projects"}),c.jsx("div",{className:"unit-card-grid",children:l.projects.map(N=>c.jsxs("a",{className:"unit-lesson-link",href:Qm(l,N.id),onClick:E=>{E.button!==0||E.metaKey||E.ctrlKey||E.shiftKey||E.altKey||(E.preventDefault(),d(l.id,N.id))},children:[c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{children:N.title}),c.jsxs("small",{children:[N.steps.length," steps · ",N.summary]})]}),c.jsx(Fd,{size:16})]},N.id))})]}),l.externalPracticeError&&c.jsx("p",{role:"status",children:l.externalPracticeError}),!!((U=l.externalActivities)!=null&&U.some(N=>N.kind==="lesson"))&&c.jsxs("section",{className:"course-projects surface-card",children:[c.jsx("div",{className:"eyebrow",children:"Optional · ungraded"}),c.jsx("h2",{children:"Supplemental Lessons"}),c.jsx("p",{children:"Practice additional concepts with curated external content. These lessons do not change your required course progress."}),c.jsx("div",{className:"unit-card-grid",children:l.externalActivities.filter(N=>N.kind==="lesson").map(N=>c.jsxs("a",{className:"unit-lesson-link",href:Th(N.id),children:[c.jsxs("span",{className:"unit-lesson-label",children:[c.jsx("strong",{children:N.title}),c.jsxs("small",{children:[N.contentSource.provider," · ",N.tags.join(", ")]})]}),c.jsx(Fd,{size:16})]},N.id))})]}),c.jsxs("section",{className:"course-challenges-shelf surface-card",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Shared practice library"}),c.jsx("h2",{children:"Related programming challenges"}),c.jsx("p",{children:"Browse reusable problems suited to this course. Review each challenge's prerequisites before recommending it to students."})]}),c.jsxs("a",{href:al(l.id),className:"btn",onClick:N=>{N.button!==0||N.metaKey||N.ctrlKey||N.shiftKey||N.altKey||(N.preventDefault(),h(l.id))},children:[c.jsx(tp,{size:16})," Browse challenges"]})]})]})}function dx({selectedTopic:l,attempts:u,setAttempts:d,openCourse:h,completedLessons:m,onToggleLessonComplete:g}){const{track:_,topic:b}=l,[x,k]=fe.useState(0),[T,I]=fe.useState(null),[j,G]=fe.useState(!1),B=b.questions[x],$=b.questions.filter(W=>u[W.id]!==void 0).length,U=m.includes(b.id);function N(W){k(W),I(null),G(!1)}function E(){T===null||j||(G(!0),d(W=>({...W,[B.id]:{chosen:T,correct:T===B.correct}})))}const A=T===B.correct;return c.jsxs("section",{className:"test-prep-practice",children:[c.jsxs("button",{type:"button",className:"test-prep-back",onClick:()=>h("test-prep"),children:[c.jsx(jh,{size:16})," All Test Prep"]}),c.jsxs("div",{className:"surface-card test-prep-practice-header",children:[c.jsxs("div",{className:"eyebrow",children:[_.title," / ",b.title]}),c.jsx("h1",{children:b.title}),c.jsx("p",{children:b.description}),c.jsx("p",{className:"muted",children:"Original sample questions only. Your practice results are not official exam scores."}),c.jsxs("div",{className:"test-prep-practice-meta",children:[c.jsxs("span",{children:[$," of ",b.questions.length," attempted"]}),U&&c.jsxs("span",{className:"test-prep-complete",children:[c.jsx(vc,{size:16})," Practiced"]})]})]}),c.jsxs("div",{className:"surface-card test-prep-question",children:[c.jsxs("div",{className:"test-prep-question-top",children:[c.jsxs("strong",{children:["Question ",x+1," of ",b.questions.length]}),c.jsx("span",{className:"muted",children:"Practice / multiple choice"})]}),c.jsx("h2",{children:B.prompt}),c.jsxs("fieldset",{className:"test-prep-options",disabled:j,children:[c.jsx("legend",{className:"sr-only",children:"Choose your answer"}),B.options.map((W,H)=>c.jsxs("label",{className:"test-prep-option "+(T===H?"selected ":"")+(j&&H===B.correct?"correct":""),children:[c.jsx("input",{type:"radio",name:B.id,checked:T===H,onChange:()=>I(H)}),c.jsx("span",{className:"test-prep-letter",children:String.fromCharCode(65+H)}),c.jsx("span",{children:W})]},H))]}),j&&c.jsxs("div",{className:"test-prep-feedback "+(A?"is-correct":"is-incorrect"),role:"status",children:[c.jsx("strong",{children:A?"Correct!":"Review this answer"}),c.jsx("p",{children:B.explanation})]}),c.jsxs("div",{className:"test-prep-actions",children:[c.jsx("button",{type:"button",className:"btn primary",disabled:T===null||j,onClick:E,children:"Check answer"}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{I(null),G(!1)},children:[c.jsx(np,{size:14})," Try again"]})]})]}),c.jsxs("nav",{className:"test-prep-topic-nav","aria-label":"Sample question navigation",children:[x>0?c.jsxs("button",{type:"button",className:"btn",onClick:()=>N(x-1),children:[c.jsx(jc,{size:16})," Previous"]}):c.jsx("span",{}),x<b.questions.length-1?c.jsxs("button",{type:"button",className:"btn",onClick:()=>N(x+1),children:["Next question ",c.jsx(Gr,{size:16})]}):c.jsx("span",{})]}),$===b.questions.length&&!U&&c.jsxs("div",{className:"test-prep-completion surface-card",children:[c.jsx("span",{children:"You've attempted every sample in this subject."}),c.jsx("button",{type:"button",className:"btn primary",onClick:()=>g==null?void 0:g(b.id),children:"Mark topic practiced"})]}),c.jsxs("p",{className:"test-prep-official",children:["Need more questions? ",c.jsxs("a",{href:_.reference,target:"_blank",rel:"noreferrer",children:["Visit official ",_.title," preparation resources ",c.jsx(ng,{size:13})]})]})]})}function px({lessonId:l,openCourse:u,completedLessons:d=[],onToggleLessonComplete:h}){const[m,g]=Rn("designlab:test-prep-sample-answers",{}),_=l?Ry(l):null;return c.jsx("div",{className:"course-layout integrated-course","data-course":"test-prep",children:c.jsxs("div",{className:"course-main",children:[c.jsxs("div",{className:"course-breadcrumb",children:[c.jsx("button",{type:"button",onClick:()=>u(null),children:"All playgrounds"}),c.jsx(Gr,{size:14}),l?c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",onClick:()=>u("test-prep"),children:"Test Prep"}),c.jsx(Gr,{size:14}),c.jsx("span",{children:_==null?void 0:_.topic.title})]}):c.jsx("span",{children:"Test Prep"})]}),_?c.jsx(dx,{selectedTopic:_,attempts:m,setAttempts:g,openCourse:u,completedLessons:d,onToggleLessonComplete:h},l):c.jsxs("div",{className:"test-prep-hub",children:[c.jsxs("header",{className:"surface-card test-prep-hero",children:[c.jsx("div",{className:"eyebrow",children:"Test Prep / Self-study"}),c.jsx("h1",{children:"Choose a test to prepare for"}),c.jsx("p",{children:"Study in short sessions, answer original sample questions, and review the reasoning behind each answer. No class code required."}),c.jsx("p",{className:"muted",children:"This is a preview. Practice history stays in this browser. No scores are sent to a teacher, and no official exam scores are predicted."})]}),c.jsxs("div",{className:"test-prep-exams",children:[c.jsxs("section",{className:"surface-card test-prep-exam","data-exam":"tsi",children:[c.jsx("div",{className:"test-prep-exam-icon",children:c.jsx(Cf,{size:23})}),c.jsx("div",{className:"eyebrow",children:"College readiness"}),c.jsx("h2",{children:"TSI Math"}),c.jsx("p",{children:"Continue the existing TSIA2 math curriculum and diagnostic work without changing old lesson links."}),c.jsx("p",{className:"test-prep-exam-meta",children:"Existing course / classroom study"}),c.jsxs("button",{type:"button",className:"btn primary",onClick:()=>u("tsi-math"),children:["Open TSI Math ",c.jsx(Gr,{size:16})]})]}),_c.map(b=>{const x=b.topics.reduce((T,I)=>T+I.questions.length,0),k=b.topics.reduce((T,I)=>T+I.questions.filter(j=>m[j.id]!==void 0).length,0);return c.jsxs("section",{className:"surface-card test-prep-exam","data-exam":b.id,children:[c.jsx("div",{className:"test-prep-exam-icon",children:b.id==="act"?c.jsx(Mv,{size:23}):c.jsx(Cf,{size:23})}),c.jsx("div",{className:"eyebrow",children:b.subtitle}),c.jsx("h2",{children:b.title}),c.jsx("p",{children:b.description}),c.jsxs("p",{className:"test-prep-exam-meta",children:[b.topics.length," subjects · ",k,"/",x," samples attempted"]}),c.jsx("progress",{className:"course-progress-track",value:k,max:x,"aria-label":b.title+" sample practice progress"}),c.jsx("div",{className:"test-prep-topic-links",children:b.topics.map(T=>c.jsxs("button",{type:"button",onClick:()=>u("test-prep",T.id),children:[c.jsx("span",{children:T.title}),c.jsx(Gr,{size:15})]},T.id))}),c.jsxs("button",{type:"button",className:"btn primary",onClick:()=>u("test-prep",b.topics[0].id),children:["Start ",b.title," samples ",c.jsx(Gr,{size:16})]})]},b.id)})]})]})]})})}function Nc({axis:l,onDrag:u}){const d=fe.useRef(!1),h=l==="columns",m=()=>d.current=!1;return c.jsx("div",{className:ga("splitter",h?"column-split":"row-split"),role:"separator","aria-label":h?"Resize instructions and editor":"Resize editor and console","aria-orientation":h?"vertical":"horizontal",tabIndex:0,onPointerDown:g=>{g.preventDefault(),g.currentTarget.setPointerCapture(g.pointerId),d.current=!0},onPointerMove:g=>{d.current&&g.buttons===1&&u(g)},onPointerUp:m,onLostPointerCapture:m,children:c.jsx("span",{})})}function Ah({eyebrow:l,children:u,actions:d}){return c.jsxs("div",{className:"page-title-row",children:[c.jsxs("div",{children:[l&&c.jsx("div",{className:"eyebrow",children:l}),c.jsx("h1",{children:u})]}),d&&c.jsx("div",{className:"page-actions",children:d})]})}function tc({task:l,unit:u,unitNumber:d,isTsi:h,isCompleted:m=!1,assignment:g=null,grade:_=null,onToggleCompleted:b,readOnlyMode:x=!1}){const k=(g==null?void 0:g.id)||(_==null?void 0:_.id)||"",T=Zd(k,{assignments:g?[g]:[],grades:_?[_]:[],completedLessons:m?[k.replace(/^lesson:/,"")]:[]});return c.jsxs("div",{className:"lesson-header",children:[c.jsxs("div",{className:"eyebrow",children:["Unit ",Cc(u,d)," · ",zs(u)," ",c.jsx("span",{className:"dot",children:"·"})," ",l.kind]}),c.jsx(Ah,{actions:c.jsxs("div",{className:"lesson-heading-actions",children:[!h&&(l==null?void 0:l.points)!=null&&c.jsx("span",{className:"points-tag",children:_?`${_.earned} / ${_.possible} pts`:`${l.points} points available`}),x&&!_?c.jsx("span",{className:"points-tag",children:"Verified scores only"}):_?c.jsxs("span",{className:"btn completion-toggle completed",children:[c.jsx(vc,{size:16})," Completed"]}):c.jsxs("button",{type:"button",className:`btn completion-toggle ${m?"completed":""}`,"aria-pressed":m,onClick:b,children:[m?c.jsx(vc,{size:16}):c.jsx(Av,{size:16}),m?"Completed":"Mark complete"]})]}),children:l.title}),c.jsx("p",{children:l.challenge}),(g==null?void 0:g.dueDate)&&c.jsxs("div",{className:"lesson-assignment-info",children:[c.jsx("span",{className:`assignment-status ${T.state}`,children:T.state==="completed"?"Completed":T.state==="overdue"?"Overdue":"Assigned"}),c.jsxs("span",{children:["Due ",$d(g.dueDate)]})]})]})}function ag({task:l,showLinks:u=!0}){const d=Ch({...l,source:(l==null?void 0:l.contentSource)||(l==null?void 0:l.source)}),{contentSource:h,learningResources:m}=d;if(!h&&!m.length)return null;const g=l!=null&&l.practiceOnly&&(h!=null&&h.licenseText)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.id||"")?"/playground/integration/licenses.html#"+encodeURIComponent(l.id):null;return c.jsxs("section",{className:"learning-resources","aria-label":"Learning resources and attribution",children:[u&&m.length>0&&c.jsxs(c.Fragment,{children:[c.jsx("h3",{children:"Additional Learning Resources"}),c.jsx("p",{children:"Optional external support. You can complete the activity here."}),c.jsx("ul",{children:m.map((_,b)=>c.jsxs("li",{children:[c.jsx("a",{href:_.url,target:"_blank",rel:"noopener noreferrer",children:_.title}),_.provider&&c.jsxs("span",{children:[" · ",_.provider]})]},_.url+b))})]}),h&&c.jsxs("div",{className:"hint",children:["Source: ",c.jsx("a",{href:h.url,target:"_blank",rel:"noopener noreferrer",children:h.provider}),h.license&&c.jsxs(c.Fragment,{children:[" · License: ",g?c.jsx("a",{href:g,target:"_blank",rel:"noopener noreferrer",children:h.license}):h.license]}),h.licenseText&&!g&&c.jsxs("details",{children:[c.jsx("summary",{children:"Copyright and license"}),c.jsx("pre",{style:{whiteSpace:"pre-wrap"},children:h.licenseText}),h.repository&&c.jsx("a",{href:h.repository,target:"_blank",rel:"noopener noreferrer",children:"Source repository"}),h.revision&&c.jsxs("p",{children:["Revision: ",c.jsx("code",{children:h.revision})]})]})]})]})}const Rh={"tsi-ratios":{prompt:"A recipe uses 3 cups of water for every 5 cups of rice. How many cups of water are needed for 15 cups of rice?",options:["5 cups","9 cups","12 cups","25 cups"],correct:1,explanation:"15 is three times 5, so multiply the 3 cups of water by 3 to get 9."},"tsi-percents":{prompt:"A $60 backpack is discounted by 25%. What is the sale price?",options:["$15","$35","$45","$75"],correct:2,explanation:"25% of $60 is $15; subtract $15 from $60 to get $45."},"tsi-equations":{prompt:"Solve for x: 4x + 6 = 22.",options:["2","4","6","7"],correct:1,explanation:"Subtract 6 from both sides to get 4x = 16, then divide by 4: x = 4."},"tsi-slope":{prompt:"A table gives points (1, 3), (2, 5), and (3, 7). What is the slope?",options:["1","2","3","4"],correct:1,explanation:"As x goes up by 1, y goes up by 2, so slope = 2/1 = 2."}},hx=`# Find an Inefficiency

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
`,fx=`# Interpret User Feedback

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
`,mx=`# Interview for Evidence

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
`,gx=`# Make a Minimum Viable Prototype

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
`,yx=`# Player Decisions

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
`,vx=`# Variables for a Game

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
`,xx=`# Decision Making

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
`,bx=`# Format a Summary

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
`,wx=`# Lists and Indexing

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
`,kx=`# For Loops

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
`,Sx=`# Strings and Variables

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
`,_x=`<!-- Learning example adapted from mswhitby/computer-science-1/docs/units/content/02-values-and-variables/lessons/01-meet-variables.md; displayed in independent React preview. -->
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
`,Cx=`# Your First React Card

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
`,Tx=`# Interactive React State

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
`,jx=`# Solve Linear Equations

## Learn

Solve an equation by doing the same operation to both sides. For 3x + 5 = 20, first subtract 5, then divide by 3.

### Example

Explain the quantities and operations before calculating.

## Practice

Solve 4x + 6 = 22. Explain each step.

Choose an answer in the practice card.
`,Nx=`# Percents and Discounts

## Learn

A percent compares a quantity with 100. To find 20% of 50, multiply 0.20 × 50 = 10.

### Example

Explain the quantities and operations before calculating.

## Practice

A backpack costs $60 and is discounted by 25%. What is the sale price?

Choose an answer in the practice card.
`,Ex=`# Ratios and Rates

## Learn

A ratio compares quantities. A **unit rate** tells us how many of one item correspond to one unit of another.

Example: If 3 markers are shared by 5 students, the number of markers per student is:

**3 ÷ 5 = 0.6 markers per student.**

## Practice

A group of 15 students needs markers at the same rate. How many markers are needed? Explain how you know.
`,Lx=`# Slope and Rate of Change

## Learn

Slope is the change in y divided by the change in x. A constant rate makes a linear relationship.

### Example

Explain the quantities and operations before calculating.

## Practice

The table gives (1, 3), (2, 5), and (3, 7). What is the slope?

Choose an answer in the practice card.
`,Px=`# Trace a Java Array

## Learn

An array holds multiple values. Java arrays start at index **0**.

\`\`\`java
int[] scores = {2, 4, 6};
System.out.println(scores[0]); // 2
\`\`\`

## Practice

Trace the loop in the starter code. Record every index and the updated element value in a table. Then write the final array.
`,Ax=`# Trace Java Loops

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
`,Rx=`# Method Calls and Scope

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
`,Ix=`# String Indexing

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
`,Ox=`# Collision Events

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
`,Dx=`<!-- Learning example adapted from mswhitby/game-programming/samples/PlayerController.md (sample-lessons); displayed in independent React preview. -->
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
`,Mx=`# Score and Feedback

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
`,zx=`# Events and Forms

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
`,Fx=`# Responsive Layouts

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
`;function Ih(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var fl=Ih();function og(l){fl=l}var gc={exec:()=>null};function Gt(l,u=""){let d=typeof l=="string"?l:l.source;const h={replace:(m,g)=>{let _=typeof g=="string"?g:g.source;return _=_.replace(Kr.caret,"$1"),d=d.replace(m,_),h},getRegex:()=>new RegExp(d,u)};return h}var Kr={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i")},Wx=/^(?:[ \t]*(?:\n|$))+/,Hx=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Bx=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Ec=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Ux=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,Oh=/(?:[*+-]|\d{1,9}[.)])/,lg=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,ug=Gt(lg).replace(/bull/g,Oh).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),qx=Gt(lg).replace(/bull/g,Oh).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Dh=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,$x=/^[^\n]+/,Mh=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Gx=Gt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Mh).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Kx=Gt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,Oh).getRegex(),ip="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",zh=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Yx=Gt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",zh).replace("tag",ip).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),cg=Gt(Dh).replace("hr",Ec).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",ip).getRegex(),Vx=Gt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",cg).getRegex(),Fh={blockquote:Vx,code:Hx,def:Gx,fences:Bx,heading:Ux,hr:Ec,html:Yx,lheading:ug,list:Kx,newline:Wx,paragraph:cg,table:gc,text:$x},jf=Gt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Ec).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",ip).getRegex(),Jx={...Fh,lheading:qx,table:jf,paragraph:Gt(Dh).replace("hr",Ec).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",jf).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",ip).getRegex()},Xx={...Fh,html:Gt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",zh).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:gc,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Gt(Dh).replace("hr",Ec).replace("heading",` *#{1,6} *[^
]`).replace("lheading",ug).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Qx=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Zx=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,dg=/^( {2,}|\\)\n(?!\s*$)/,eb=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,sp=/[\p{P}\p{S}]/u,Wh=/[\s\p{P}\p{S}]/u,pg=/[^\s\p{P}\p{S}]/u,tb=Gt(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Wh).getRegex(),hg=/(?!~)[\p{P}\p{S}]/u,nb=/(?!~)[\s\p{P}\p{S}]/u,rb=/(?:[^\s\p{P}\p{S}]|~)/u,ib=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,fg=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,sb=Gt(fg,"u").replace(/punct/g,sp).getRegex(),ab=Gt(fg,"u").replace(/punct/g,hg).getRegex(),mg="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",ob=Gt(mg,"gu").replace(/notPunctSpace/g,pg).replace(/punctSpace/g,Wh).replace(/punct/g,sp).getRegex(),lb=Gt(mg,"gu").replace(/notPunctSpace/g,rb).replace(/punctSpace/g,nb).replace(/punct/g,hg).getRegex(),ub=Gt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,pg).replace(/punctSpace/g,Wh).replace(/punct/g,sp).getRegex(),cb=Gt(/\\(punct)/,"gu").replace(/punct/g,sp).getRegex(),db=Gt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),pb=Gt(zh).replace("(?:-->|$)","-->").getRegex(),hb=Gt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",pb).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Kd=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,fb=Gt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Kd).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),gg=Gt(/^!?\[(label)\]\[(ref)\]/).replace("label",Kd).replace("ref",Mh).getRegex(),yg=Gt(/^!?\[(ref)\](?:\[\])?/).replace("ref",Mh).getRegex(),mb=Gt("reflink|nolink(?!\\()","g").replace("reflink",gg).replace("nolink",yg).getRegex(),Hh={_backpedal:gc,anyPunctuation:cb,autolink:db,blockSkip:ib,br:dg,code:Zx,del:gc,emStrongLDelim:sb,emStrongRDelimAst:ob,emStrongRDelimUnd:ub,escape:Qx,link:fb,nolink:yg,punctuation:tb,reflink:gg,reflinkSearch:mb,tag:hb,text:eb,url:gc},gb={...Hh,link:Gt(/^!?\[(label)\]\((.*?)\)/).replace("label",Kd).getRegex(),reflink:Gt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Kd).getRegex()},hh={...Hh,emStrongRDelimAst:lb,emStrongLDelim:ab,url:Gt(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},yb={...hh,br:Gt(dg).replace("{2,}","*").getRegex(),text:Gt(hh.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Pd={normal:Fh,gfm:Jx,pedantic:Xx},nc={normal:Hh,gfm:hh,breaks:yb,pedantic:gb},vb={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Nf=l=>vb[l];function Ds(l,u){if(u){if(Kr.escapeTest.test(l))return l.replace(Kr.escapeReplace,Nf)}else if(Kr.escapeTestNoEncode.test(l))return l.replace(Kr.escapeReplaceNoEncode,Nf);return l}function Ef(l){try{l=encodeURI(l).replace(Kr.percentDecode,"%")}catch{return null}return l}function Lf(l,u){var g;const d=l.replace(Kr.findPipe,(_,b,x)=>{let k=!1,T=b;for(;--T>=0&&x[T]==="\\";)k=!k;return k?"|":" |"}),h=d.split(Kr.splitPipe);let m=0;if(h[0].trim()||h.shift(),h.length>0&&!((g=h.at(-1))!=null&&g.trim())&&h.pop(),u)if(h.length>u)h.splice(u);else for(;h.length<u;)h.push("");for(;m<h.length;m++)h[m]=h[m].trim().replace(Kr.slashPipe,"|");return h}function rc(l,u,d){const h=l.length;if(h===0)return"";let m=0;for(;m<h&&l.charAt(h-m-1)===u;)m++;return l.slice(0,h-m)}function xb(l,u){if(l.indexOf(u[1])===-1)return-1;let d=0;for(let h=0;h<l.length;h++)if(l[h]==="\\")h++;else if(l[h]===u[0])d++;else if(l[h]===u[1]&&(d--,d<0))return h;return d>0?-2:-1}function Pf(l,u,d,h,m){const g=u.href,_=u.title||null,b=l[1].replace(m.other.outputLinkReplace,"$1");h.state.inLink=!0;const x={type:l[0].charAt(0)==="!"?"image":"link",raw:d,href:g,title:_,text:b,tokens:h.inlineTokens(b)};return h.state.inLink=!1,x}function bb(l,u,d){const h=l.match(d.other.indentCodeCompensation);if(h===null)return u;const m=h[1];return u.split(`
`).map(g=>{const _=g.match(d.other.beginningSpace);if(_===null)return g;const[b]=_;return b.length>=m.length?g.slice(m.length):g}).join(`
`)}var Yd=class{constructor(l){an(this,"options");an(this,"rules");an(this,"lexer");this.options=l||fl}space(l){const u=this.rules.block.newline.exec(l);if(u&&u[0].length>0)return{type:"space",raw:u[0]}}code(l){const u=this.rules.block.code.exec(l);if(u){const d=u[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:u[0],codeBlockStyle:"indented",text:this.options.pedantic?d:rc(d,`
`)}}}fences(l){const u=this.rules.block.fences.exec(l);if(u){const d=u[0],h=bb(d,u[3]||"",this.rules);return{type:"code",raw:d,lang:u[2]?u[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):u[2],text:h}}}heading(l){const u=this.rules.block.heading.exec(l);if(u){let d=u[2].trim();if(this.rules.other.endingHash.test(d)){const h=rc(d,"#");(this.options.pedantic||!h||this.rules.other.endingSpaceChar.test(h))&&(d=h.trim())}return{type:"heading",raw:u[0],depth:u[1].length,text:d,tokens:this.lexer.inline(d)}}}hr(l){const u=this.rules.block.hr.exec(l);if(u)return{type:"hr",raw:rc(u[0],`
`)}}blockquote(l){const u=this.rules.block.blockquote.exec(l);if(u){let d=rc(u[0],`
`).split(`
`),h="",m="";const g=[];for(;d.length>0;){let _=!1;const b=[];let x;for(x=0;x<d.length;x++)if(this.rules.other.blockquoteStart.test(d[x]))b.push(d[x]),_=!0;else if(!_)b.push(d[x]);else break;d=d.slice(x);const k=b.join(`
`),T=k.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");h=h?`${h}
${k}`:k,m=m?`${m}
${T}`:T;const I=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(T,g,!0),this.lexer.state.top=I,d.length===0)break;const j=g.at(-1);if((j==null?void 0:j.type)==="code")break;if((j==null?void 0:j.type)==="blockquote"){const G=j,B=G.raw+`
`+d.join(`
`),$=this.blockquote(B);g[g.length-1]=$,h=h.substring(0,h.length-G.raw.length)+$.raw,m=m.substring(0,m.length-G.text.length)+$.text;break}else if((j==null?void 0:j.type)==="list"){const G=j,B=G.raw+`
`+d.join(`
`),$=this.list(B);g[g.length-1]=$,h=h.substring(0,h.length-j.raw.length)+$.raw,m=m.substring(0,m.length-G.raw.length)+$.raw,d=B.substring(g.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:h,tokens:g,text:m}}}list(l){let u=this.rules.block.list.exec(l);if(u){let d=u[1].trim();const h=d.length>1,m={type:"list",raw:"",ordered:h,start:h?+d.slice(0,-1):"",loose:!1,items:[]};d=h?`\\d{1,9}\\${d.slice(-1)}`:`\\${d}`,this.options.pedantic&&(d=h?d:"[*+-]");const g=this.rules.other.listItemRegex(d);let _=!1;for(;l;){let x=!1,k="",T="";if(!(u=g.exec(l))||this.rules.block.hr.test(l))break;k=u[0],l=l.substring(k.length);let I=u[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,N=>" ".repeat(3*N.length)),j=l.split(`
`,1)[0],G=!I.trim(),B=0;if(this.options.pedantic?(B=2,T=I.trimStart()):G?B=u[1].length+1:(B=u[2].search(this.rules.other.nonSpaceChar),B=B>4?1:B,T=I.slice(B),B+=u[1].length),G&&this.rules.other.blankLine.test(j)&&(k+=j+`
`,l=l.substring(j.length+1),x=!0),!x){const N=this.rules.other.nextBulletRegex(B),E=this.rules.other.hrRegex(B),A=this.rules.other.fencesBeginRegex(B),W=this.rules.other.headingBeginRegex(B),H=this.rules.other.htmlBeginRegex(B);for(;l;){const se=l.split(`
`,1)[0];let Y;if(j=se,this.options.pedantic?(j=j.replace(this.rules.other.listReplaceNesting,"  "),Y=j):Y=j.replace(this.rules.other.tabCharGlobal,"    "),A.test(j)||W.test(j)||H.test(j)||N.test(j)||E.test(j))break;if(Y.search(this.rules.other.nonSpaceChar)>=B||!j.trim())T+=`
`+Y.slice(B);else{if(G||I.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||A.test(I)||W.test(I)||E.test(I))break;T+=`
`+j}!G&&!j.trim()&&(G=!0),k+=se+`
`,l=l.substring(se.length+1),I=Y.slice(B)}}m.loose||(_?m.loose=!0:this.rules.other.doubleBlankLine.test(k)&&(_=!0));let $=null,U;this.options.gfm&&($=this.rules.other.listIsTask.exec(T),$&&(U=$[0]!=="[ ] ",T=T.replace(this.rules.other.listReplaceTask,""))),m.items.push({type:"list_item",raw:k,task:!!$,checked:U,loose:!1,text:T,tokens:[]}),m.raw+=k}const b=m.items.at(-1);if(b)b.raw=b.raw.trimEnd(),b.text=b.text.trimEnd();else return;m.raw=m.raw.trimEnd();for(let x=0;x<m.items.length;x++)if(this.lexer.state.top=!1,m.items[x].tokens=this.lexer.blockTokens(m.items[x].text,[]),!m.loose){const k=m.items[x].tokens.filter(I=>I.type==="space"),T=k.length>0&&k.some(I=>this.rules.other.anyLine.test(I.raw));m.loose=T}if(m.loose)for(let x=0;x<m.items.length;x++)m.items[x].loose=!0;return m}}html(l){const u=this.rules.block.html.exec(l);if(u)return{type:"html",block:!0,raw:u[0],pre:u[1]==="pre"||u[1]==="script"||u[1]==="style",text:u[0]}}def(l){const u=this.rules.block.def.exec(l);if(u){const d=u[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),h=u[2]?u[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",m=u[3]?u[3].substring(1,u[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):u[3];return{type:"def",tag:d,raw:u[0],href:h,title:m}}}table(l){var _;const u=this.rules.block.table.exec(l);if(!u||!this.rules.other.tableDelimiter.test(u[2]))return;const d=Lf(u[1]),h=u[2].replace(this.rules.other.tableAlignChars,"").split("|"),m=(_=u[3])!=null&&_.trim()?u[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],g={type:"table",raw:u[0],header:[],align:[],rows:[]};if(d.length===h.length){for(const b of h)this.rules.other.tableAlignRight.test(b)?g.align.push("right"):this.rules.other.tableAlignCenter.test(b)?g.align.push("center"):this.rules.other.tableAlignLeft.test(b)?g.align.push("left"):g.align.push(null);for(let b=0;b<d.length;b++)g.header.push({text:d[b],tokens:this.lexer.inline(d[b]),header:!0,align:g.align[b]});for(const b of m)g.rows.push(Lf(b,g.header.length).map((x,k)=>({text:x,tokens:this.lexer.inline(x),header:!1,align:g.align[k]})));return g}}lheading(l){const u=this.rules.block.lheading.exec(l);if(u)return{type:"heading",raw:u[0],depth:u[2].charAt(0)==="="?1:2,text:u[1],tokens:this.lexer.inline(u[1])}}paragraph(l){const u=this.rules.block.paragraph.exec(l);if(u){const d=u[1].charAt(u[1].length-1)===`
`?u[1].slice(0,-1):u[1];return{type:"paragraph",raw:u[0],text:d,tokens:this.lexer.inline(d)}}}text(l){const u=this.rules.block.text.exec(l);if(u)return{type:"text",raw:u[0],text:u[0],tokens:this.lexer.inline(u[0])}}escape(l){const u=this.rules.inline.escape.exec(l);if(u)return{type:"escape",raw:u[0],text:u[1]}}tag(l){const u=this.rules.inline.tag.exec(l);if(u)return!this.lexer.state.inLink&&this.rules.other.startATag.test(u[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(u[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(u[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(u[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:u[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:u[0]}}link(l){const u=this.rules.inline.link.exec(l);if(u){const d=u[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;const g=rc(d.slice(0,-1),"\\");if((d.length-g.length)%2===0)return}else{const g=xb(u[2],"()");if(g===-2)return;if(g>-1){const b=(u[0].indexOf("!")===0?5:4)+u[1].length+g;u[2]=u[2].substring(0,g),u[0]=u[0].substring(0,b).trim(),u[3]=""}}let h=u[2],m="";if(this.options.pedantic){const g=this.rules.other.pedanticHrefTitle.exec(h);g&&(h=g[1],m=g[3])}else m=u[3]?u[3].slice(1,-1):"";return h=h.trim(),this.rules.other.startAngleBracket.test(h)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?h=h.slice(1):h=h.slice(1,-1)),Pf(u,{href:h&&h.replace(this.rules.inline.anyPunctuation,"$1"),title:m&&m.replace(this.rules.inline.anyPunctuation,"$1")},u[0],this.lexer,this.rules)}}reflink(l,u){let d;if((d=this.rules.inline.reflink.exec(l))||(d=this.rules.inline.nolink.exec(l))){const h=(d[2]||d[1]).replace(this.rules.other.multipleSpaceGlobal," "),m=u[h.toLowerCase()];if(!m){const g=d[0].charAt(0);return{type:"text",raw:g,text:g}}return Pf(d,m,d[0],this.lexer,this.rules)}}emStrong(l,u,d=""){let h=this.rules.inline.emStrongLDelim.exec(l);if(!h||h[3]&&d.match(this.rules.other.unicodeAlphaNumeric))return;if(!(h[1]||h[2]||"")||!d||this.rules.inline.punctuation.exec(d)){const g=[...h[0]].length-1;let _,b,x=g,k=0;const T=h[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(T.lastIndex=0,u=u.slice(-1*l.length+g);(h=T.exec(u))!=null;){if(_=h[1]||h[2]||h[3]||h[4]||h[5]||h[6],!_)continue;if(b=[..._].length,h[3]||h[4]){x+=b;continue}else if((h[5]||h[6])&&g%3&&!((g+b)%3)){k+=b;continue}if(x-=b,x>0)continue;b=Math.min(b,b+x+k);const I=[...h[0]][0].length,j=l.slice(0,g+h.index+I+b);if(Math.min(g,b)%2){const B=j.slice(1,-1);return{type:"em",raw:j,text:B,tokens:this.lexer.inlineTokens(B)}}const G=j.slice(2,-2);return{type:"strong",raw:j,text:G,tokens:this.lexer.inlineTokens(G)}}}}codespan(l){const u=this.rules.inline.code.exec(l);if(u){let d=u[2].replace(this.rules.other.newLineCharGlobal," ");const h=this.rules.other.nonSpaceChar.test(d),m=this.rules.other.startingSpaceChar.test(d)&&this.rules.other.endingSpaceChar.test(d);return h&&m&&(d=d.substring(1,d.length-1)),{type:"codespan",raw:u[0],text:d}}}br(l){const u=this.rules.inline.br.exec(l);if(u)return{type:"br",raw:u[0]}}del(l){const u=this.rules.inline.del.exec(l);if(u)return{type:"del",raw:u[0],text:u[2],tokens:this.lexer.inlineTokens(u[2])}}autolink(l){const u=this.rules.inline.autolink.exec(l);if(u){let d,h;return u[2]==="@"?(d=u[1],h="mailto:"+d):(d=u[1],h=d),{type:"link",raw:u[0],text:d,href:h,tokens:[{type:"text",raw:d,text:d}]}}}url(l){var d;let u;if(u=this.rules.inline.url.exec(l)){let h,m;if(u[2]==="@")h=u[0],m="mailto:"+h;else{let g;do g=u[0],u[0]=((d=this.rules.inline._backpedal.exec(u[0]))==null?void 0:d[0])??"";while(g!==u[0]);h=u[0],u[1]==="www."?m="http://"+u[0]:m=u[0]}return{type:"link",raw:u[0],text:h,href:m,tokens:[{type:"text",raw:h,text:h}]}}}inlineText(l){const u=this.rules.inline.text.exec(l);if(u){const d=this.lexer.state.inRawBlock;return{type:"text",raw:u[0],text:u[0],escaped:d}}}},va=class fh{constructor(u){an(this,"tokens");an(this,"options");an(this,"state");an(this,"tokenizer");an(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=u||fl,this.options.tokenizer=this.options.tokenizer||new Yd,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const d={other:Kr,block:Pd.normal,inline:nc.normal};this.options.pedantic?(d.block=Pd.pedantic,d.inline=nc.pedantic):this.options.gfm&&(d.block=Pd.gfm,this.options.breaks?d.inline=nc.breaks:d.inline=nc.gfm),this.tokenizer.rules=d}static get rules(){return{block:Pd,inline:nc}}static lex(u,d){return new fh(d).lex(u)}static lexInline(u,d){return new fh(d).inlineTokens(u)}lex(u){u=u.replace(Kr.carriageReturn,`
`),this.blockTokens(u,this.tokens);for(let d=0;d<this.inlineQueue.length;d++){const h=this.inlineQueue[d];this.inlineTokens(h.src,h.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(u,d=[],h=!1){var m,g,_;for(this.options.pedantic&&(u=u.replace(Kr.tabCharGlobal,"    ").replace(Kr.spaceLine,""));u;){let b;if((g=(m=this.options.extensions)==null?void 0:m.block)!=null&&g.some(k=>(b=k.call({lexer:this},u,d))?(u=u.substring(b.raw.length),d.push(b),!0):!1))continue;if(b=this.tokenizer.space(u)){u=u.substring(b.raw.length);const k=d.at(-1);b.raw.length===1&&k!==void 0?k.raw+=`
`:d.push(b);continue}if(b=this.tokenizer.code(u)){u=u.substring(b.raw.length);const k=d.at(-1);(k==null?void 0:k.type)==="paragraph"||(k==null?void 0:k.type)==="text"?(k.raw+=`
`+b.raw,k.text+=`
`+b.text,this.inlineQueue.at(-1).src=k.text):d.push(b);continue}if(b=this.tokenizer.fences(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.heading(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.hr(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.blockquote(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.list(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.html(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.def(u)){u=u.substring(b.raw.length);const k=d.at(-1);(k==null?void 0:k.type)==="paragraph"||(k==null?void 0:k.type)==="text"?(k.raw+=`
`+b.raw,k.text+=`
`+b.raw,this.inlineQueue.at(-1).src=k.text):this.tokens.links[b.tag]||(this.tokens.links[b.tag]={href:b.href,title:b.title});continue}if(b=this.tokenizer.table(u)){u=u.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.lheading(u)){u=u.substring(b.raw.length),d.push(b);continue}let x=u;if((_=this.options.extensions)!=null&&_.startBlock){let k=1/0;const T=u.slice(1);let I;this.options.extensions.startBlock.forEach(j=>{I=j.call({lexer:this},T),typeof I=="number"&&I>=0&&(k=Math.min(k,I))}),k<1/0&&k>=0&&(x=u.substring(0,k+1))}if(this.state.top&&(b=this.tokenizer.paragraph(x))){const k=d.at(-1);h&&(k==null?void 0:k.type)==="paragraph"?(k.raw+=`
`+b.raw,k.text+=`
`+b.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=k.text):d.push(b),h=x.length!==u.length,u=u.substring(b.raw.length);continue}if(b=this.tokenizer.text(u)){u=u.substring(b.raw.length);const k=d.at(-1);(k==null?void 0:k.type)==="text"?(k.raw+=`
`+b.raw,k.text+=`
`+b.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=k.text):d.push(b);continue}if(u){const k="Infinite loop on byte: "+u.charCodeAt(0);if(this.options.silent){console.error(k);break}else throw new Error(k)}}return this.state.top=!0,d}inline(u,d=[]){return this.inlineQueue.push({src:u,tokens:d}),d}inlineTokens(u,d=[]){var b,x,k;let h=u,m=null;if(this.tokens.links){const T=Object.keys(this.tokens.links);if(T.length>0)for(;(m=this.tokenizer.rules.inline.reflinkSearch.exec(h))!=null;)T.includes(m[0].slice(m[0].lastIndexOf("[")+1,-1))&&(h=h.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+h.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(m=this.tokenizer.rules.inline.anyPunctuation.exec(h))!=null;)h=h.slice(0,m.index)+"++"+h.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(m=this.tokenizer.rules.inline.blockSkip.exec(h))!=null;)h=h.slice(0,m.index)+"["+"a".repeat(m[0].length-2)+"]"+h.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let g=!1,_="";for(;u;){g||(_=""),g=!1;let T;if((x=(b=this.options.extensions)==null?void 0:b.inline)!=null&&x.some(j=>(T=j.call({lexer:this},u,d))?(u=u.substring(T.raw.length),d.push(T),!0):!1))continue;if(T=this.tokenizer.escape(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.tag(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.link(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.reflink(u,this.tokens.links)){u=u.substring(T.raw.length);const j=d.at(-1);T.type==="text"&&(j==null?void 0:j.type)==="text"?(j.raw+=T.raw,j.text+=T.text):d.push(T);continue}if(T=this.tokenizer.emStrong(u,h,_)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.codespan(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.br(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.del(u)){u=u.substring(T.raw.length),d.push(T);continue}if(T=this.tokenizer.autolink(u)){u=u.substring(T.raw.length),d.push(T);continue}if(!this.state.inLink&&(T=this.tokenizer.url(u))){u=u.substring(T.raw.length),d.push(T);continue}let I=u;if((k=this.options.extensions)!=null&&k.startInline){let j=1/0;const G=u.slice(1);let B;this.options.extensions.startInline.forEach($=>{B=$.call({lexer:this},G),typeof B=="number"&&B>=0&&(j=Math.min(j,B))}),j<1/0&&j>=0&&(I=u.substring(0,j+1))}if(T=this.tokenizer.inlineText(I)){u=u.substring(T.raw.length),T.raw.slice(-1)!=="_"&&(_=T.raw.slice(-1)),g=!0;const j=d.at(-1);(j==null?void 0:j.type)==="text"?(j.raw+=T.raw,j.text+=T.text):d.push(T);continue}if(u){const j="Infinite loop on byte: "+u.charCodeAt(0);if(this.options.silent){console.error(j);break}else throw new Error(j)}}return d}},Vd=class{constructor(l){an(this,"options");an(this,"parser");this.options=l||fl}space(l){return""}code({text:l,lang:u,escaped:d}){var g;const h=(g=(u||"").match(Kr.notSpaceStart))==null?void 0:g[0],m=l.replace(Kr.endingNewline,"")+`
`;return h?'<pre><code class="language-'+Ds(h)+'">'+(d?m:Ds(m,!0))+`</code></pre>
`:"<pre><code>"+(d?m:Ds(m,!0))+`</code></pre>
`}blockquote({tokens:l}){return`<blockquote>
${this.parser.parse(l)}</blockquote>
`}html({text:l}){return l}heading({tokens:l,depth:u}){return`<h${u}>${this.parser.parseInline(l)}</h${u}>
`}hr(l){return`<hr>
`}list(l){const u=l.ordered,d=l.start;let h="";for(let _=0;_<l.items.length;_++){const b=l.items[_];h+=this.listitem(b)}const m=u?"ol":"ul",g=u&&d!==1?' start="'+d+'"':"";return"<"+m+g+`>
`+h+"</"+m+`>
`}listitem(l){var d;let u="";if(l.task){const h=this.checkbox({checked:!!l.checked});l.loose?((d=l.tokens[0])==null?void 0:d.type)==="paragraph"?(l.tokens[0].text=h+" "+l.tokens[0].text,l.tokens[0].tokens&&l.tokens[0].tokens.length>0&&l.tokens[0].tokens[0].type==="text"&&(l.tokens[0].tokens[0].text=h+" "+Ds(l.tokens[0].tokens[0].text),l.tokens[0].tokens[0].escaped=!0)):l.tokens.unshift({type:"text",raw:h+" ",text:h+" ",escaped:!0}):u+=h+" "}return u+=this.parser.parse(l.tokens,!!l.loose),`<li>${u}</li>
`}checkbox({checked:l}){return"<input "+(l?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:l}){return`<p>${this.parser.parseInline(l)}</p>
`}table(l){let u="",d="";for(let m=0;m<l.header.length;m++)d+=this.tablecell(l.header[m]);u+=this.tablerow({text:d});let h="";for(let m=0;m<l.rows.length;m++){const g=l.rows[m];d="";for(let _=0;_<g.length;_++)d+=this.tablecell(g[_]);h+=this.tablerow({text:d})}return h&&(h=`<tbody>${h}</tbody>`),`<table>
<thead>
`+u+`</thead>
`+h+`</table>
`}tablerow({text:l}){return`<tr>
${l}</tr>
`}tablecell(l){const u=this.parser.parseInline(l.tokens),d=l.header?"th":"td";return(l.align?`<${d} align="${l.align}">`:`<${d}>`)+u+`</${d}>
`}strong({tokens:l}){return`<strong>${this.parser.parseInline(l)}</strong>`}em({tokens:l}){return`<em>${this.parser.parseInline(l)}</em>`}codespan({text:l}){return`<code>${Ds(l,!0)}</code>`}br(l){return"<br>"}del({tokens:l}){return`<del>${this.parser.parseInline(l)}</del>`}link({href:l,title:u,tokens:d}){const h=this.parser.parseInline(d),m=Ef(l);if(m===null)return h;l=m;let g='<a href="'+l+'"';return u&&(g+=' title="'+Ds(u)+'"'),g+=">"+h+"</a>",g}image({href:l,title:u,text:d,tokens:h}){h&&(d=this.parser.parseInline(h,this.parser.textRenderer));const m=Ef(l);if(m===null)return Ds(d);l=m;let g=`<img src="${l}" alt="${d}"`;return u&&(g+=` title="${Ds(u)}"`),g+=">",g}text(l){return"tokens"in l&&l.tokens?this.parser.parseInline(l.tokens):"escaped"in l&&l.escaped?l.text:Ds(l.text)}},Bh=class{strong({text:l}){return l}em({text:l}){return l}codespan({text:l}){return l}del({text:l}){return l}html({text:l}){return l}text({text:l}){return l}link({text:l}){return""+l}image({text:l}){return""+l}br(){return""}},xa=class mh{constructor(u){an(this,"options");an(this,"renderer");an(this,"textRenderer");this.options=u||fl,this.options.renderer=this.options.renderer||new Vd,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Bh}static parse(u,d){return new mh(d).parse(u)}static parseInline(u,d){return new mh(d).parseInline(u)}parse(u,d=!0){var m,g;let h="";for(let _=0;_<u.length;_++){const b=u[_];if((g=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&g[b.type]){const k=b,T=this.options.extensions.renderers[k.type].call({parser:this},k);if(T!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(k.type)){h+=T||"";continue}}const x=b;switch(x.type){case"space":{h+=this.renderer.space(x);continue}case"hr":{h+=this.renderer.hr(x);continue}case"heading":{h+=this.renderer.heading(x);continue}case"code":{h+=this.renderer.code(x);continue}case"table":{h+=this.renderer.table(x);continue}case"blockquote":{h+=this.renderer.blockquote(x);continue}case"list":{h+=this.renderer.list(x);continue}case"html":{h+=this.renderer.html(x);continue}case"paragraph":{h+=this.renderer.paragraph(x);continue}case"text":{let k=x,T=this.renderer.text(k);for(;_+1<u.length&&u[_+1].type==="text";)k=u[++_],T+=`
`+this.renderer.text(k);d?h+=this.renderer.paragraph({type:"paragraph",raw:T,text:T,tokens:[{type:"text",raw:T,text:T,escaped:!0}]}):h+=T;continue}default:{const k='Token with "'+x.type+'" type was not found.';if(this.options.silent)return console.error(k),"";throw new Error(k)}}}return h}parseInline(u,d=this.renderer){var m,g;let h="";for(let _=0;_<u.length;_++){const b=u[_];if((g=(m=this.options.extensions)==null?void 0:m.renderers)!=null&&g[b.type]){const k=this.options.extensions.renderers[b.type].call({parser:this},b);if(k!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(b.type)){h+=k||"";continue}}const x=b;switch(x.type){case"escape":{h+=d.text(x);break}case"html":{h+=d.html(x);break}case"link":{h+=d.link(x);break}case"image":{h+=d.image(x);break}case"strong":{h+=d.strong(x);break}case"em":{h+=d.em(x);break}case"codespan":{h+=d.codespan(x);break}case"br":{h+=d.br(x);break}case"del":{h+=d.del(x);break}case"text":{h+=d.text(x);break}default:{const k='Token with "'+x.type+'" type was not found.';if(this.options.silent)return console.error(k),"";throw new Error(k)}}}return h}},ch,Wd=(ch=class{constructor(l){an(this,"options");an(this,"block");this.options=l||fl}preprocess(l){return l}postprocess(l){return l}processAllTokens(l){return l}provideLexer(){return this.block?va.lex:va.lexInline}provideParser(){return this.block?xa.parse:xa.parseInline}},an(ch,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),ch),wb=class{constructor(...l){an(this,"defaults",Ih());an(this,"options",this.setOptions);an(this,"parse",this.parseMarkdown(!0));an(this,"parseInline",this.parseMarkdown(!1));an(this,"Parser",xa);an(this,"Renderer",Vd);an(this,"TextRenderer",Bh);an(this,"Lexer",va);an(this,"Tokenizer",Yd);an(this,"Hooks",Wd);this.use(...l)}walkTokens(l,u){var h,m;let d=[];for(const g of l)switch(d=d.concat(u.call(this,g)),g.type){case"table":{const _=g;for(const b of _.header)d=d.concat(this.walkTokens(b.tokens,u));for(const b of _.rows)for(const x of b)d=d.concat(this.walkTokens(x.tokens,u));break}case"list":{const _=g;d=d.concat(this.walkTokens(_.items,u));break}default:{const _=g;(m=(h=this.defaults.extensions)==null?void 0:h.childTokens)!=null&&m[_.type]?this.defaults.extensions.childTokens[_.type].forEach(b=>{const x=_[b].flat(1/0);d=d.concat(this.walkTokens(x,u))}):_.tokens&&(d=d.concat(this.walkTokens(_.tokens,u)))}}return d}use(...l){const u=this.defaults.extensions||{renderers:{},childTokens:{}};return l.forEach(d=>{const h={...d};if(h.async=this.defaults.async||h.async||!1,d.extensions&&(d.extensions.forEach(m=>{if(!m.name)throw new Error("extension name required");if("renderer"in m){const g=u.renderers[m.name];g?u.renderers[m.name]=function(..._){let b=m.renderer.apply(this,_);return b===!1&&(b=g.apply(this,_)),b}:u.renderers[m.name]=m.renderer}if("tokenizer"in m){if(!m.level||m.level!=="block"&&m.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const g=u[m.level];g?g.unshift(m.tokenizer):u[m.level]=[m.tokenizer],m.start&&(m.level==="block"?u.startBlock?u.startBlock.push(m.start):u.startBlock=[m.start]:m.level==="inline"&&(u.startInline?u.startInline.push(m.start):u.startInline=[m.start]))}"childTokens"in m&&m.childTokens&&(u.childTokens[m.name]=m.childTokens)}),h.extensions=u),d.renderer){const m=this.defaults.renderer||new Vd(this.defaults);for(const g in d.renderer){if(!(g in m))throw new Error(`renderer '${g}' does not exist`);if(["options","parser"].includes(g))continue;const _=g,b=d.renderer[_],x=m[_];m[_]=(...k)=>{let T=b.apply(m,k);return T===!1&&(T=x.apply(m,k)),T||""}}h.renderer=m}if(d.tokenizer){const m=this.defaults.tokenizer||new Yd(this.defaults);for(const g in d.tokenizer){if(!(g in m))throw new Error(`tokenizer '${g}' does not exist`);if(["options","rules","lexer"].includes(g))continue;const _=g,b=d.tokenizer[_],x=m[_];m[_]=(...k)=>{let T=b.apply(m,k);return T===!1&&(T=x.apply(m,k)),T}}h.tokenizer=m}if(d.hooks){const m=this.defaults.hooks||new Wd;for(const g in d.hooks){if(!(g in m))throw new Error(`hook '${g}' does not exist`);if(["options","block"].includes(g))continue;const _=g,b=d.hooks[_],x=m[_];Wd.passThroughHooks.has(g)?m[_]=k=>{if(this.defaults.async)return Promise.resolve(b.call(m,k)).then(I=>x.call(m,I));const T=b.call(m,k);return x.call(m,T)}:m[_]=(...k)=>{let T=b.apply(m,k);return T===!1&&(T=x.apply(m,k)),T}}h.hooks=m}if(d.walkTokens){const m=this.defaults.walkTokens,g=d.walkTokens;h.walkTokens=function(_){let b=[];return b.push(g.call(this,_)),m&&(b=b.concat(m.call(this,_))),b}}this.defaults={...this.defaults,...h}}),this}setOptions(l){return this.defaults={...this.defaults,...l},this}lexer(l,u){return va.lex(l,u??this.defaults)}parser(l,u){return xa.parse(l,u??this.defaults)}parseMarkdown(l){return(d,h)=>{const m={...h},g={...this.defaults,...m},_=this.onError(!!g.silent,!!g.async);if(this.defaults.async===!0&&m.async===!1)return _(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof d>"u"||d===null)return _(new Error("marked(): input parameter is undefined or null"));if(typeof d!="string")return _(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(d)+", string expected"));g.hooks&&(g.hooks.options=g,g.hooks.block=l);const b=g.hooks?g.hooks.provideLexer():l?va.lex:va.lexInline,x=g.hooks?g.hooks.provideParser():l?xa.parse:xa.parseInline;if(g.async)return Promise.resolve(g.hooks?g.hooks.preprocess(d):d).then(k=>b(k,g)).then(k=>g.hooks?g.hooks.processAllTokens(k):k).then(k=>g.walkTokens?Promise.all(this.walkTokens(k,g.walkTokens)).then(()=>k):k).then(k=>x(k,g)).then(k=>g.hooks?g.hooks.postprocess(k):k).catch(_);try{g.hooks&&(d=g.hooks.preprocess(d));let k=b(d,g);g.hooks&&(k=g.hooks.processAllTokens(k)),g.walkTokens&&this.walkTokens(k,g.walkTokens);let T=x(k,g);return g.hooks&&(T=g.hooks.postprocess(T)),T}catch(k){return _(k)}}}onError(l,u){return d=>{if(d.message+=`
Please report this to https://github.com/markedjs/marked.`,l){const h="<p>An error occurred:</p><pre>"+Ds(d.message+"",!0)+"</pre>";return u?Promise.resolve(h):h}if(u)return Promise.reject(d);throw d}}},cl=new wb;function Vt(l,u){return cl.parse(l,u)}Vt.options=Vt.setOptions=function(l){return cl.setOptions(l),Vt.defaults=cl.defaults,og(Vt.defaults),Vt};Vt.getDefaults=Ih;Vt.defaults=fl;Vt.use=function(...l){return cl.use(...l),Vt.defaults=cl.defaults,og(Vt.defaults),Vt};Vt.walkTokens=function(l,u){return cl.walkTokens(l,u)};Vt.parseInline=cl.parseInline;Vt.Parser=xa;Vt.parser=xa.parse;Vt.Renderer=Vd;Vt.TextRenderer=Bh;Vt.Lexer=va;Vt.lexer=va.lex;Vt.Tokenizer=Yd;Vt.Hooks=Wd;Vt.parse=Vt;Vt.options;Vt.setOptions;Vt.use;Vt.walkTokens;Vt.parseInline;xa.parse;va.lex;/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */function Af(l,u){(u==null||u>l.length)&&(u=l.length);for(var d=0,h=Array(u);d<u;d++)h[d]=l[d];return h}function kb(l,u){var d=l==null?null:typeof Symbol<"u"&&l[Symbol.iterator]||l["@@iterator"];if(Array.isArray(l)&&(d==null||d===(typeof Symbol<"u"&&[][Symbol.iterator])||d===[]["@@iterator"]))return l;if(d!=null){var h,m,g,_,b=[],x=!0,k=!1;try{if(g=(d=d.call(l)).next,u!==0)for(;!(x=(h=g.call(d)).done)&&(b.push(h.value),b.length!==u);x=!0);}catch(T){k=!0,m=T}finally{try{if(!x&&d.return!=null&&(_=d.return(),Object(_)!==_))return}finally{if(k)throw m}}return b}}function Sb(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function _b(l,u){return kb(l,u)||Cb(l,u)||Sb()}function Cb(l,u){if(l){if(typeof l=="string")return Af(l,u);var d={}.toString.call(l).slice(8,-1);return d==="Object"&&l.constructor&&(d=l.constructor.name),d==="Map"||d==="Set"?Array.from(l):d==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(d)?Af(l,u):void 0}}const vg=Object.entries,Tb=Object.keys,Rf=Object.setPrototypeOf,jb=Object.isFrozen,xg=Object.getPrototypeOf,bg=Object.getOwnPropertyDescriptor;let Qn=Object.freeze,Tn=Object.seal,co=Object.create,wg=typeof Reflect<"u"&&Reflect,Jd=wg.apply,gh=wg.construct;Qn||(Qn=function(u){return u});Tn||(Tn=function(u){return u});Jd||(Jd=function(u,d){for(var h=arguments.length,m=new Array(h>2?h-2:0),g=2;g<h;g++)m[g-2]=arguments[g];return u.apply(d,m)});gh||(gh=function(u){for(var d=arguments.length,h=new Array(d>1?d-1:0),m=1;m<d;m++)h[m-1]=arguments[m];return new u(...h)});const $r=pn(Array.prototype.forEach),Nb=pn(Array.prototype.lastIndexOf),If=pn(Array.prototype.pop),ic=pn(Array.prototype.push),Of=pn(Array.prototype.slice),Eb=pn(Array.prototype.splice),ru=Array.isArray,Kp=Uh(Set),Yp=pn(Set.prototype.add),sc=pn(Set.prototype.has),Lb=pn(Set.prototype.delete),Pb=Uh(Map),Df=pn(Map.prototype.get),Mf=pn(Map.prototype.set),ma=pn(String.prototype.toLowerCase),Vp=pn(String.prototype.toString),Ab=pn(String.prototype.match),ac=pn(String.prototype.replace),Jp=pn(String.prototype.indexOf),Rb=pn(String.prototype.trim),Ib=pn(Number.prototype.toString),Ob=pn(Boolean.prototype.toString),zf=typeof BigInt>"u"?null:pn(BigInt.prototype.toString),Ff=typeof Symbol>"u"?null:pn(Symbol.prototype.toString),Ar=pn(Object.prototype.hasOwnProperty),oc=pn(Object.prototype.toString),Db=RegExp.prototype.test,Gn=function(u,d){return u instanceof RegExp&&(u.lastIndex=0),Jd(Db,u,[d])},Os=Uh(TypeError);function pn(l){return function(u){for(var d=arguments.length,h=new Array(d>1?d-1:0),m=1;m<d;m++)h[m-1]=arguments[m];return Jd(l,u,h)}}function Uh(l){return function(){for(var u=arguments.length,d=new Array(u),h=0;h<u;h++)d[h]=arguments[h];return gh(l,d)}}function Mt(l,u){let d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ma;if(Rf&&Rf(l,null),!ru(u))return l;let h=u.length;for(;h--;){let m=u[h];if(typeof m=="string"){const g=d(m);g!==m&&(jb(u)||(u[h]=g),m=g)}l[m]=!0}return l}function Mb(l){for(let u=0;u<l.length;u++)Ar(l,u)||(l[u]=null);return l}function Xd(l){const u=co(null);for(const h of vg(l)){var d=_b(h,2);const m=d[0],g=d[1];Ar(l,m)&&(ru(g)?u[m]=Mb(g):g&&typeof g=="object"&&g.constructor===Object?u[m]=Xd(g):u[m]=g)}return u}function hc(l){const u=co(null),d=Tb(l);let h=d.length;for(;h--;)u[d[h]]=l[d[h]];return u}function zb(l){switch(typeof l){case"string":return l;case"number":return Ib(l);case"boolean":return Ob(l);case"bigint":return zf?zf(l):"0";case"symbol":return Ff?Ff(l):"Symbol()";case"undefined":return oc(l);case"function":case"object":{if(l===null)return oc(l);const u=l,d=Fi(u,"toString");if(typeof d=="function"){const h=d(u);return typeof h=="string"?h:oc(h)}return oc(l)}default:return oc(l)}}function Fi(l,u){for(;l!==null;){const h=bg(l,u);if(h){if(h.get)return pn(h.get);if(typeof h.value=="function")return pn(h.value)}l=xg(l)}function d(){return null}return d}function Fb(l,u){for(;l!==null;){const d=bg(l,u);if(d)return d.get?pn(d.get):null;l=xg(l)}return null}function Wb(l){if(!l)return!1;try{return Gn(l,""),!0}catch{return!1}}const Wf=Qn(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Xp=Qn(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Qp=Qn(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Hb=Qn(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Zp=Qn(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Bb=Qn(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Hf=Qn(["#text"]),Bf=Qn(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),eh=Qn(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Uf=Qn(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ad=Qn(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Ub=Tn(/{{[\w\W]*|^[\w\W]*}}/g),qb=Tn(/<%[\w\W]*|^[\w\W]*%>/g),$b=Tn(/\${[\w\W]*/g),qf=Tn(/{{|}}|\${|<%|%>/),Gb=Tn(/[^\t\n\f\r ]/),$f=Tn(/\u0000/g),Kb=Tn(/^data-[\-\w.\u00B7-\uFFFF]+$/),Yb=Tn(/^aria-[\-\w]+$/),Gf=Tn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Vb=Tn(/^(?:\w+script|data):/i),Jb=Tn(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Xb=Tn(/^html$/i),Qb=Tn(/^[a-z][.\w]*(-[.\w]+)+$/i),th=Tn(/<[/\w!]/g),Zb=Tn(/<[/\w]/g),e0=Tn(/<[/\w]|^-?>|--!?>|<!-$/g),t0=Tn(/<\/no(script|embed|frames)/i),Kf=Tn(/\/>/i),n0=Tn(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),r0=Tn(/^[\r\n\t ]+/),dn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},i0=Qn(Mt({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),s0=Qn(Mt({},["textarea","title"])),a0=Qn(Mt({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),o0=function(){return typeof window>"u"?null:window},l0=function(u,d){if(typeof u!="object"||typeof u.createPolicy!="function")return null;let h=null;const m="data-tt-policy-suffix";d&&d.hasAttribute(m)&&(h=d.getAttribute(m));const g="dompurify"+(h?"#"+h:"");try{return u.createPolicy(g,{createHTML(_){return _},createScriptURL(_){return _}})}catch{return console.warn("TrustedTypes policy "+g+" could not be created."),null}},Yf=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},uo=function(u,d,h,m){return Ar(u,d)&&ru(u[d])?Mt(m.base?hc(m.base):{},u[d],m.transform):h},nh=function(u,d,h){const m=Ar(u,d)?u[d]:void 0;return m&&typeof m=="object"?Xd(m):h};function kg(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:o0();const u=Fe=>kg(Fe);if(u.version="3.5.1",u.removed=[],!l||!l.document||l.document.nodeType!==dn.document||!l.Element)return u.isSupported=!1,u;let d=l.document;const h=d,m=h.currentScript,g=l.HTMLTemplateElement,_=l.Node,b=l.Element,x=l.NodeFilter,k=l.DOMParser,T=l.MutationObserver,I=l.trustedTypes,j=b.prototype,G=Fi(j,"remove"),B=Fi(j,"removeChild"),$=Fi(j,"removeAttributeNode"),U=Fi(j,"nextSibling"),N=Fi(j,"childNodes"),E=Fi(j,"parentNode"),A=Fi(j,"shadowRoot"),W=Fi(j,"attributes"),H=_&&_.prototype?Fi(_.prototype,"nodeType"):null,se=_&&_.prototype?Fi(_.prototype,"nodeName"):null,Y=_&&_.prototype?Fi(_.prototype,"ownerDocument"):null,re=function(D){return H?H(D):D.nodeType},ye=function(D){return se?se(D):D.nodeName},ke=Fb(j,"namespaceURI"),ue=function(D){return ke?ke(D):D.namespaceURI},Me=function(D){return re(D)===dn.element?W(D):null};if(typeof g=="function"){const Fe=d.createElement("template");Fe.content&&Fe.content.ownerDocument&&(d=Fe.content.ownerDocument)}let ee,Se="",R,te=!1,Z=0;const O=function(){if(Z>0)throw Os('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},F=function(D){O(),Z++;try{return ee.createHTML(D)}finally{Z--}},q=function(D){return ee&&fr?F(D):D},z=function(D){O(),Z++;try{return ee.createScriptURL(D)}finally{Z--}},Q=function(){return te||(R=l0(I,m),te=!0),R},we=d,je=we.implementation,Ue=we.createNodeIterator,Ne=we.createDocumentFragment,Oe=we.getElementsByTagName,$e=h.importNode;let Ie=Yf();u.isSupported=typeof vg=="function"&&typeof E=="function"&&je&&je.createHTMLDocument!==void 0;const nt=Ub,Ve=qb,zt=$b,Kt=Kb,Bt=Yb,on=Vb,kt=Jb,lt=Qb;let at=Gf,Xe=null;const We=Mt({},[...Wf,...Xp,...Qp,...Zp,...Hf]);let Ke=null;const ce=Mt({},[...Bf,...eh,...Uf,...Ad]);let Te=null,ge=null,pt=null;const Ge=Object.seal(co(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ut=!0,tt=!0,Ct=!1,yt=!0,$t=!1,jn=!0,Zn=!1,Rr=!1,Ir=null,wi=null,St=!1,Or=!1,it=!1,fr=!1,en=!0,Dt=!1;const Yt="user-content-";let er=!0,In=!1,yn=null,Jt=null,mr=!1,ln=null;const gr=Mt({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let ki=null;const Kn=Mt({},["audio","video","img","source","image","track"]);let wa=null;const Dr=Mt({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Yr="http://www.w3.org/1998/Math/MathML",Mr="http://www.w3.org/2000/svg",vn="http://www.w3.org/1999/xhtml";let On=vn,Vr=!1,Fs=null;const Dn=Mt({},[Yr,Mr,vn],Vp),ka=Qn(Mt({},["mi","mo","mn","ms","mtext"]));let oi=null;const zr=Qn(Mt({},["annotation-xml"]));let sr=null;const Si=Qn(co(null)),Wi=Mt({},["title","style","font","a","script"]);let jr=null;const _i=["application/xhtml+xml","text/html"],us="text/html";let mt=null,li=null,Fr=null;const Xt=d.createElement("form"),Qe=function(D){return D instanceof RegExp||D instanceof Function},Nr=function(){let D=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!D||typeof D!="object")&&(D={}),D=Xd(D),jr=_i.indexOf(D.PARSER_MEDIA_TYPE)===-1?us:D.PARSER_MEDIA_TYPE,mt=jr==="application/xhtml+xml"?Vp:ma,Xe=uo(D,"ALLOWED_TAGS",We,{transform:mt}),Ke=uo(D,"ALLOWED_ATTR",ce,{transform:mt}),Fs=uo(D,"ALLOWED_NAMESPACES",Dn,{transform:Vp}),wa=uo(D,"ADD_URI_SAFE_ATTR",Dr,{transform:mt,base:Dr}),ki=uo(D,"ADD_DATA_URI_TAGS",Kn,{transform:mt,base:Kn}),ln=uo(D,"FORBID_CONTENTS",gr,{transform:mt}),ge=uo(D,"FORBID_TAGS",co(null),{transform:mt}),pt=uo(D,"FORBID_ATTR",co(null),{transform:mt}),mr=Ar(D,"USE_PROFILES")?D.USE_PROFILES&&typeof D.USE_PROFILES=="object"?Xd(D.USE_PROFILES):D.USE_PROFILES:!1,ut=D.ALLOW_ARIA_ATTR!==!1,tt=D.ALLOW_DATA_ATTR!==!1,Ct=D.ALLOW_UNKNOWN_PROTOCOLS||!1,yt=D.ALLOW_SELF_CLOSE_IN_ATTR!==!1,$t=D.SAFE_FOR_TEMPLATES||!1,jn=D.SAFE_FOR_XML!==!1,Zn=D.WHOLE_DOCUMENT||!1,Or=D.RETURN_DOM||!1,it=D.RETURN_DOM_FRAGMENT||!1,fr=D.RETURN_TRUSTED_TYPE||!1,St=D.FORCE_BODY||!1,en=D.SANITIZE_DOM!==!1,Dt=D.SANITIZE_NAMED_PROPS||!1,er=D.KEEP_CONTENT!==!1,In=D.IN_PLACE||!1,at=Wb(D.ALLOWED_URI_REGEXP)?D.ALLOWED_URI_REGEXP:Gf,On=typeof D.NAMESPACE=="string"?D.NAMESPACE:vn,oi=nh(D,"MATHML_TEXT_INTEGRATION_POINTS",ka),sr=nh(D,"HTML_INTEGRATION_POINTS",zr);const ae=nh(D,"CUSTOM_ELEMENT_HANDLING",Si);if(Te=co(null),Ar(ae,"tagNameCheck")&&Qe(ae.tagNameCheck)&&(Te.tagNameCheck=ae.tagNameCheck),Ar(ae,"attributeNameCheck")&&Qe(ae.attributeNameCheck)&&(Te.attributeNameCheck=ae.attributeNameCheck),Ar(ae,"allowCustomizedBuiltInElements")&&typeof ae.allowCustomizedBuiltInElements=="boolean"&&(Te.allowCustomizedBuiltInElements=ae.allowCustomizedBuiltInElements),Tn(Te),$t&&(tt=!1),it&&(Or=!0),mr&&((Ar(D,"ALLOWED_TAGS")||Ar(D,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Xe=Mt({},Hf),Ke=co(null),mr.html===!0&&(Mt(Xe,Wf),Mt(Ke,Bf)),mr.svg===!0&&(Mt(Xe,Xp),Mt(Ke,eh),Mt(Ke,Ad)),mr.svgFilters===!0&&(Mt(Xe,Qp),Mt(Ke,eh),Mt(Ke,Ad)),mr.mathMl===!0&&(Mt(Xe,Zp),Mt(Ke,Uf),Mt(Ke,Ad))),Ge.tagCheck=null,Ge.attributeCheck=null,Ar(D,"ADD_TAGS")&&(typeof D.ADD_TAGS=="function"?Ge.tagCheck=D.ADD_TAGS:ru(D.ADD_TAGS)&&(Xe===We&&(Xe=hc(Xe)),Mt(Xe,D.ADD_TAGS,mt))),Ar(D,"ADD_ATTR")&&(typeof D.ADD_ATTR=="function"?Ge.attributeCheck=D.ADD_ATTR:ru(D.ADD_ATTR)&&(Ke===ce&&(Ke=hc(Ke)),Mt(Ke,D.ADD_ATTR,mt))),Ar(D,"ADD_FORBID_CONTENTS")&&ru(D.ADD_FORBID_CONTENTS)&&(ln===gr&&(ln=hc(ln)),Mt(ln,D.ADD_FORBID_CONTENTS,mt)),er&&(Xe["#text"]=!0),Zn&&Mt(Xe,["html","head","body"]),Xe.table&&(Xe.tbody=!0,delete ge.tbody),D.TRUSTED_TYPES_POLICY){if(typeof D.TRUSTED_TYPES_POLICY.createHTML!="function")throw Os('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof D.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Os('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const de=ee;ee=D.TRUSTED_TYPES_POLICY;try{Se=F("")}catch(_e){throw ee=de,_e}}else D.TRUSTED_TYPES_POLICY===null?(ee=void 0,Se=""):(ee===void 0&&(ee=Q()),ee&&typeof Se=="string"&&(Se=F("")));li=Qn(D)},Hi=Mt({},[...Xp,...Qp,...Hb]),Mn=Mt({},[...Zp,...Bb]),P=function(D,ae,de){return ae===vn?D==="svg":ae===Yr?D==="svg"&&(de==="annotation-xml"||oi[de]):!!Hi[D]},V=function(D,ae,de){return ae===vn?D==="math":ae===Mr?D==="math"&&sr[de]:!!Mn[D]},be=function(D,ae,de){return ae===Mr&&!sr[de]||ae===Yr&&!oi[de]?!1:!Mn[D]&&(Wi[D]||!Hi[D])},Le=function(D){const ae=ue(D),de=ma(ye(D)),_e=E(D);let Ye=On,rt="template";return _e&&re(_e)===dn.element&&(Ye=ue(_e),rt=ma(ye(_e))),Fs[ae]?ae===Mr?P(de,Ye,rt):ae===Yr?V(de,Ye,rt):ae===vn?be(de,Ye,rt):jr==="application/xhtml+xml":!1},he=function(D){ic(u.removed,{element:D}),ps(D);try{E(D).removeChild(D)}catch{if(G(D),!E(D))throw Os("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},qe=function(D,ae,de){try{$(D,ae)}catch{try{D.removeAttribute(de)}catch{}}},Tt=function(D){cs(D);const ae=N(D);ae&&$r(Of(ae),de=>{try{B(D,de)}catch{}}),re(D)===dn.element&&hn(D,!1)},Ut=function(D,ae,de){if(!de)try{de=ae.getAttributeNode(D)}catch{de=null}if(ic(u.removed,{attribute:de||null,from:ae}),de)qe(ae,de,D);else try{ae.removeAttribute(D)}catch{}if(D==="is")if(Or||it)try{he(ae)}catch{}else try{ae.setAttribute(D,"")}catch{}},hn=function(D,ae){const de=W(D);if(de)for(let _e=de.length-1;_e>=0;--_e){const Ye=de[_e],rt=Ye&&Ye.name;typeof rt=="string"&&!(ae&&Ke[mt(rt)])&&qe(D,Ye,rt)}},Wr=function(D,ae){let de=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const _e=[D];for(;_e.length>0;){const Ye=_e.pop();if(ae(Ye)===!1)continue;if(de&&re(Ye)===dn.element){const ft=A(Ye);$i(ft)&&_e.push(ft)}const rt=N(Ye);if(rt)for(let ft=rt.length-1;ft>=0;--ft)_e.push(rt[ft])}},cs=function(D){Wr(D,ae=>{re(ae)===dn.element&&hn(ae,!0)})},gt=function(D){const ae=[];return Wr(D,de=>{ae.push(de)},!0),ae},go=function(D){let ae=null;return T&&$r(D,de=>{re(de)===dn.element&&mt(ye(de))==="selectedcontent"&&(ae=ae||new T(()=>{}),ae.observe(de,{childList:!0}))}),ae},yo=function(D){$r(D.takeRecords(),ae=>{$r(ae.addedNodes,cs),$r(ae.removedNodes,cs)}),D.disconnect()},ds=function(D,ae){const de=Kp();$r(gt(D),_e=>{re(_e)===dn.element&&Yp(de,_e)}),$r(ae,_e=>{re(_e)===dn.element&&!sc(de,_e)&&hn(_e,!0)})},tr=function(D,ae){let de=!1;return $r(u.removed,_e=>{_e.element&&(de=de||_e.element===D,cs(_e.element))}),ds(D,ae),de},Sa=function(D,ae){Tt(D),tr(D,ae)},Ws=8,Lt=function(D,ae){const de=yn;let _e=null;const Ye=()=>(_e||(_e=Kp(),$r(ae,rt=>{Yp(_e,rt)})),_e);for(let rt=0;;rt++){const ft=gt(D),Ft=[D];let Hr=!1;if($r(ft,or=>{re(or)===dn.documentFragment?ic(Ft,or):!Hr&&!sc(de,or)&&(Hr=sc(Ye(),or))}),!Hr)return;if(rt>=Ws)throw Os("the tree kept changing during in-place sanitization; refusing to return it");$r(Ft,(or,lr)=>{_a(or,lr>0,D,Ye())})}},_a=function(D,ae,de,_e){const Ye=Bi(D);let rt;for(;rt=Ye.nextNode();)!sc(_e,rt)||sc(yn,rt)||(ae&&Xr(Ie.uponSanitizeShadowNode,rt,null),xn(rt,de))},vo=function(D){if(!yn)return;Yp(yn,D);const ae=Df(Jt,D);if(ae!==void 0){if(ae>=Ws)throw Os("the tree kept changing during in-place sanitization; refusing to return it");Mf(Jt,D,ae+1)}},ps=function(D){yn&&(Lb(yn,D),Df(Jt,D)===void 0&&Mf(Jt,D,0))},Ca=function(D,ae){return jn?D==="patchsrc"?!0:D==="for"&&ae!=="label"&&ae!=="output":!1},xo=function(D){jn&&Wr(D,ae=>{const de=re(ae);if(de===dn.processingInstruction||de===dn.comment&&Gn(Zb,ae.data)){try{G(ae)}catch{}return!1}if(de===dn.element){const _e=ae,Ye=mt(ye(ae));try{_e.hasAttribute&&_e.hasAttribute("patchsrc")&&_e.removeAttribute("patchsrc"),_e.hasAttribute&&_e.hasAttribute("for")&&Ca("for",Ye)&&_e.removeAttribute("for")}catch{}}return!0})},Ta=function(D){let ae=null,de=null;if(St)D="<remove></remove>"+D;else{const rt=Ab(D,r0);de=rt&&rt[0]}jr==="application/xhtml+xml"&&On===vn&&(D='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+D+"</body></html>");const _e=ee?F(D):D;if(On===vn)try{ae=new k().parseFromString(_e,jr)}catch{}if(!ae||!ae.documentElement){ae=je.createDocument(On,"template",null);try{ae.documentElement.innerHTML=Vr?Se:_e}catch{}}const Ye=ae.body||ae.documentElement;return D&&de&&Ye.insertBefore(d.createTextNode(de),Ye.childNodes[0]||null),On===vn?Oe.call(ae,Zn?"html":"body")[0]:Zn?ae.documentElement:Ye},Bi=function(D){let ae=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const de=Y?Y(D):D.ownerDocument;return Ue.call(de||D,D,(ae?0:x.SHOW_ELEMENT)|x.SHOW_COMMENT|x.SHOW_TEXT|x.SHOW_PROCESSING_INSTRUCTION|x.SHOW_CDATA_SECTION,null)},Ui=function(D){return D=ac(D,nt," "),D=ac(D,Ve," "),D=ac(D,zt," "),D},Jr=function(D){var ae;qi(D);const de=(ae=D.querySelectorAll)===null||ae===void 0?void 0:ae.call(D,"template");de&&$r(de,_e=>{$i(_e.content)&&Jr(_e.content)})},ui="table,tbody,thead,tfoot,tr,colgroup",Yn=Mt({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Hs=function(D){var ae;if(jr==="application/xhtml+xml")return;const de=(ae=D.querySelectorAll)===null||ae===void 0?void 0:ae.call(D,ui);!de||de.length===0||$r(de,_e=>{$r(Of(N(_e)),Ye=>{const rt=re(Ye);if(!(rt===dn.text?Gn(Gb,Ye.data):rt===dn.element&&!Yn[ma(ye(Ye))]))return;let ft=_e;for(;ft&&ma(ye(ft))!=="table";)ft=ft===D?null:E(ft);const Ft=ft&&ft!==D?E(ft):null;if(Ft)try{Ft.insertBefore(Ye,ft)}catch{}})})},qi=function(D){Hs(D),D.normalize();const ae=Bi(D,!0);let de=null,_e=ae.nextNode();for(;_e;){let Ye=_e.data;if(Gn($f,Ye)&&(Ye=ac(Ye,$f,""),_e.data=Ye),Gn(qf,Ye)&&(Ye=Ui(Ye),_e.data=Ye),Ye&&re(_e)===dn.text){if(de){const rt=de.data,ft=rt[rt.length-1]+Ye[0];Gn(qf,ft)&&(de.data=Ui(rt+Ye[0]))}de=_e}_e=ae.nextNode()}},ar=function(D){const ae=se?se(D):null;return typeof ae!="string"||mt(ae)!=="form"?!1:typeof D.nodeName!="string"||typeof D.textContent!="string"||typeof D.removeChild!="function"||D.attributes!==W(D)||typeof D.removeAttribute!="function"||typeof D.removeAttributeNode!="function"||typeof D.getAttributeNode!="function"||typeof D.setAttribute!="function"||typeof D.namespaceURI!="string"||typeof D.insertBefore!="function"||typeof D.hasChildNodes!="function"||D.nodeType!==H(D)||D.childNodes!==N(D)},hs=function(D){if(!H||typeof D!="object"||D===null)return null;try{const ae=H(D);return typeof ae=="number"?ae:null}catch{return null}},$i=function(D){return hs(D)===dn.documentFragment},ci=function(D){return hs(D)!==null};function Xr(Fe,D,ae){Fe.length!==0&&$r(Fe,de=>{de.call(u,D,ae,li)})}const ml=function(D,ae){const de=!!a0[ae],_e=!!i0[ae];return!de&&!_e&&!s0[ae]||ue(D)!==vn?!1:de?D.hasChildNodes():ci(D.firstElementChild)?!0:_e&&typeof D.textContent=="string"&&Gn(th,D.textContent)},fs=function(D,ae,de,_e){return!!(jn&&de===dn.element&&!(ae==="body"&&E(D)===_e)&&D.hasChildNodes()&&!ci(D.firstElementChild)&&Gn(th,D.textContent)&&Gn(th,D.innerHTML)||jn&&de===dn.element&&ml(D,ae)||de===dn.processingInstruction||jn&&de===dn.comment&&Gn(e0,D.data))},ms=function(D,ae){if(D instanceof RegExp)return Gn(D,ae);if(D instanceof Function){for(var de=arguments.length,_e=new Array(de>2?de-2:0),Ye=2;Ye<de;Ye++)_e[Ye-2]=arguments[Ye];return!!D(ae,..._e)}return!1},iu=function(D,ae,de){if(!ge[ae]&&wo(ae)&&ms(Te.tagNameCheck,ae))return!1;if(er&&!ln[ae]&&!ln[ma(ae)]){const _e=E(D),Ye=N(D);if(Ye&&_e&&D!==de){const rt=Ye.length;for(let ft=rt-1;ft>=0;--ft)_e.insertBefore(Ye[ft],U(D))}}return he(D),!0},Gi=function(D,ae,de,_e){return D.length===0?ae:ae===de||ae===_e?hc(ae):ae},Qr=function(D,ae){return D===ae||E(D)!==null?!1:(In&&cs(D),ps(D),!0)},di=function(D,ae){if(vo(D),Xr(Ie.beforeSanitizeElements,D,null),Qr(D,ae))return!0;if(ar(D))return he(D),!0;const de=mt(ye(D)),_e=re(D);if(Xe=Gi(Ie.uponSanitizeElement,Xe,We,Ir),Xr(Ie.uponSanitizeElement,D,{tagName:de,allowedTags:Xe}),Qr(D,ae))return!0;if(fs(D,de,_e,ae))return he(D),!0;if((ge[de]||!(Ge.tagCheck instanceof Function&&Ge.tagCheck(de))&&!Xe[de])&&iu(D,de,ae))return!0;if(_e===dn.element&&!Le(D)||(de==="noscript"||de==="noembed"||de==="noframes")&&Gn(t0,D.innerHTML))return he(D),!0;if($t&&_e===dn.text){const Ye=D.textContent,rt=Ui(Ye);Ye!==rt&&(ic(u.removed,{element:D.cloneNode()}),D.textContent=rt)}return Xr(Ie.afterSanitizeElements,D,null),Qr(D,ae)},Ci=function(D,ae,de){if(pt[ae]||Ca(ae,D)||en&&(ae==="id"||ae==="name")&&(de in d||de in Xt))return!1;const _e=Ke[ae]||Ge.attributeCheck instanceof Function&&Ge.attributeCheck(ae,D);if(tt&&Gn(Kt,ae)||ut&&Gn(Bt,ae))return!0;if(!_e)return wo(D)&&ms(Te.tagNameCheck,D)&&ms(Te.attributeNameCheck,ae,D)||ae==="is"&&Te.allowCustomizedBuiltInElements&&ms(Te.tagNameCheck,de);if(wa[ae])return!0;const Ye=ac(de,kt,"");return Gn(at,Ye)||(ae==="src"||ae==="xlink:href"||ae==="href")&&D!=="script"&&Jp(de,"data:")===0&&ki[D]||Ct&&!Gn(on,Ye)?!0:!de},bo=Mt({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),wo=function(D){return!bo[ma(D)]&&Gn(lt,D)},ja=function(D,ae,de,_e){if(ee&&typeof I=="object"&&typeof I.getAttributeType=="function"&&!de)switch(I.getAttributeType(D,ae)){case"TrustedHTML":return F(_e);case"TrustedScriptURL":return z(_e)}return _e},Ki=function(D,ae,de,_e){try{return de?D.setAttributeNS(de,ae,_e):D.setAttribute(ae,_e),ar(D)?(he(D),!1):!0}catch{return Ut(ae,D),!1}},Na=function(D,ae){return jn&&Gn(n0,ae)?!0:ma(D)==="attributename"&&Jp(ae,"href")!==-1},ko=function(D,ae){if(Xr(Ie.beforeSanitizeAttributes,D,null),Qr(D,ae))return;const de=Me(D);if(!de||ar(D))return;Ke=Gi(Ie.uponSanitizeAttribute,Ke,ce,wi);const _e={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Ke,forceKeepAttr:void 0};let Ye=de.length;const rt=mt(ye(D));for(;Ye--;){const ft=de[Ye];if(!ft)continue;const Ft=ft.name,Hr=ft.namespaceURI,or=ft.value,lr=mt(Ft),pi=or;let Nn=Ft==="value"?pi:Rb(pi),Vn=!1;if(_e.attrName=lr,_e.attrValue=Nn,_e.keepAttr=!0,_e.forceKeepAttr=void 0,Xr(Ie.uponSanitizeAttribute,D,_e),Nn=_e.attrValue,Dt&&(lr==="id"||lr==="name")&&Jp(Nn,Yt)!==0&&(Ut(Ft,D,ft),Nn=Yt+Nn,Vn=!0),Na(Ft,Nn)){Ut(Ft,D,ft);continue}if(!_e.forceKeepAttr){if(!_e.keepAttr){Ut(Ft,D,ft);continue}if(!yt&&Gn(Kf,Nn)){Ut(Ft,D,ft);continue}if($t&&(Nn=Ui(Nn)),!Ci(rt,lr,Nn)){Ut(Ft,D,ft);continue}Nn=ja(rt,lr,Hr,Nn),Nn!==pi&&Ki(D,Ft,Hr,Nn)&&Vn&&If(u.removed)}}Xr(Ie.afterSanitizeAttributes,D,null),Qr(D,ae)},xn=function(D,ae){di(D,ae),ko(D,ae),$i(D.content)&&Bs(D.content)},Bs=function(D){let ae=null;const de=Bi(D);for(Xr(Ie.beforeSanitizeShadowDOM,D,null);ae=de.nextNode();)if(Xr(Ie.uponSanitizeShadowNode,ae,null),xn(ae,D),re(ae)===dn.element){const _e=A(ae);$i(_e)&&(gs(_e),Bs(_e))}$t&&qi(D),Xr(Ie.afterSanitizeShadowDOM,D,null)},gs=function(D){const ae=[{node:D,shadow:null}];for(;ae.length>0;){const de=ae.pop();if(de.shadow){Bs(de.shadow);continue}const _e=de.node,Ye=re(_e)===dn.element,rt=N(_e);if(rt)for(let ft=rt.length-1;ft>=0;--ft)ae.push({node:rt[ft],shadow:null});if(Ye){const ft=se?se(_e):null;if(typeof ft=="string"&&mt(ft)==="template"){const Ft=_e.content;$i(Ft)&&ae.push({node:Ft,shadow:null})}}if(Ye){const ft=A(_e);$i(ft)&&ae.push({node:null,shadow:ft},{node:ft,shadow:null})}}},Ea=function(D){let ae=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},de=null,_e=null,Ye=null,rt=null;if(Vr=!D,Vr&&(D="<!-->"),typeof D!="string"&&!ci(D)&&(D=zb(D),typeof D!="string"))throw Os("dirty is not a string, aborting");if(!u.isSupported)return D;Rr?(Xe=Ir,Ke=wi):Nr(ae),Fr=li,u.removed=[];const ft=In&&typeof D!="string"&&ci(D);let Ft=[];const Hr=yn,or=Jt;if(ft){xo(D),Ft=gt(D);const Vn=ye(D);if(typeof Vn=="string"){const Us=mt(Vn);if(!Xe[Us]||ge[Us])throw Sa(D,Ft),Os("root node is forbidden and cannot be sanitized in-place")}if(ar(D))throw Sa(D,Ft),Os("root node is clobbered and cannot be sanitized in-place");yn=Kp(),Jt=Pb()}else if(ci(D)){de=Ta("<!---->");const Vn=de.ownerDocument;_e=Vn.importNode(D,!0);const Us=_e.nodeType===dn.element&&ue(_e)===vn;Us&&Vn.body&&_e.nodeName==="BODY"?(Vn.documentElement.replaceChild(_e,Vn.body),de=_e):Us&&_e.nodeName==="HTML"?(Vn.replaceChild(_e,Vn.documentElement),de=_e):de.appendChild(_e),gs(de)}else{if(!Or&&!$t&&!Zn&&D.indexOf("<")===-1)return q(D);if(de=Ta(D),!de)return Or?null:fr?Se:""}de&&St&&he(de.firstChild);const lr=ft?D:de;let pi=null;try{ft&&(pi=go(Ft),gs(D));const Vn=Bi(lr);for(;Ye=Vn.nextNode();)xn(Ye,lr);ft&&Lt(D,Ft)}catch(Vn){throw ft&&Sa(D,Ft),Vn}finally{pi&&yo(pi),yn=Hr,Jt=or}if(ft){if(tr(D,Ft))throw Os("a node selected for removal could not be safely returned; refusing to sanitize in place");return $t&&Jr(D),D}if(Or){if($t&&Jr(de),it)for(rt=Ne.call(de.ownerDocument);de.firstChild;)rt.appendChild(de.firstChild);else rt=de;return(Ke.shadowroot||Ke.shadowrootmode)&&(rt=$e.call(h,rt,!0)),rt}$t&&qi(de);let Nn=Zn?de.outerHTML:de.innerHTML;return Zn&&Xe["!doctype"]&&de.ownerDocument&&de.ownerDocument.doctype&&de.ownerDocument.doctype.name&&Gn(Xb,de.ownerDocument.doctype.name)&&(Nn="<!DOCTYPE "+de.ownerDocument.doctype.name+`>
`+Nn),q(Nn)};return u.sanitize=function(Fe){let D=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const ae=Fr,de=Xe,_e=Ke,Ye=u.removed;Fr=null;try{return Ea(Fe,D)}finally{Fr=ae,ae&&(Rr||Nr(ae),Xe=de,Ke=_e,u.removed=Ye)}},u.setConfig=function(){let Fe=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Nr(Fe),Rr=!0,Ir=Xe,wi=Ke},u.clearConfig=function(){li=null,Rr=!1,Ir=null,wi=null,ee=R,Se=""},u.isValidAttribute=function(Fe,D,ae){li||Nr({});const de=mt(Fe),_e=mt(D);return typeof ae=="string"&&(Na(D,ae)||!yt&&Gn(Kf,ae))?!1:Ci(de,_e,ae)},u.addHook=function(Fe,D){typeof D=="function"&&Ar(Ie,Fe)&&ic(Ie[Fe],D)},u.removeHook=function(Fe,D){if(Ar(Ie,Fe)){if(D!==void 0){const ae=Nb(Ie[Fe],D);return ae===-1?void 0:Eb(Ie[Fe],ae,1)[0]}return If(Ie[Fe])}},u.removeHooks=function(Fe){Ar(Ie,Fe)&&(Ie[Fe]=[])},u.removeAllHooks=function(){Ie=Yf()},u}var u0=kg();function c0(l,u=null){const d=String(l||""),h=d.split(`
`),m=h.findIndex(x=>/^##\s+(?:Practice|Solve)(?:\s*[:—-].*)?\s*$/i.test(x)),g=m===-1?-1:h.findIndex((x,k)=>k>m&&/^##\s+(?:Reflect(?:ion)?|Learn|Stop and think|Optional reading)(?:\b|\s*[:—-])/i.test(x)),_=m>=0?h.slice(m,g<0?h.length:g).join(`
`):`# Solve

${(u==null?void 0:u.challenge)||"Try the lesson task before looking at the guide."}`,b=m>=0?[...h.slice(0,m),...g<0?[]:h.slice(g)].join(`
`).trim():d;return{solve:_,learn:b}}function Sg(l){const u=String(l||"").split(`
`),d=[];let h=null;u.forEach((_,b)=>{const x=_.trim(),k=/^(`{3,}|~{3,})/.exec(x);if(k){const G=k[1];h?h.char===G[0]&&G.length>=h.length&&(h=null):h={char:G[0],length:G.length};return}if(h)return;const T=/^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(_);if(!T)return;const I=T[2],j=/\bStep\s+\d+(?=\s*(?:[:.·–—-]|$))/i.test(I);d.push({index:b,level:T[1].length,numbered:j})});const m=d.filter(_=>_.numbered),g=(m.length?m:d.filter(_=>_.level===2)).map(_=>_.index);return g.length?{intro:u.slice(0,g[0]).join(`
`).trim(),steps:g.map((_,b)=>u.slice(_,g[b+1]??u.length).join(`
`).trim())}:{intro:u.join(`
`),steps:[]}}const d0=Object.assign({"../content/capstone-discovery.md":hx,"../content/capstone-feedback.md":fx,"../content/capstone-interviews.md":mx,"../content/capstone-prototype.md":gx,"../content/csharp-conditionals.md":yx,"../content/csharp-variables.md":vx,"../content/python-decisions.md":xx,"../content/python-formatting.md":bx,"../content/python-lists.md":wx,"../content/python-loops.md":kx,"../content/python-strings.md":Sx,"../content/python-variables.md":_x,"../content/react-components.md":Cx,"../content/react-state.md":Tx,"../content/tsi-equations.md":jx,"../content/tsi-percents.md":Nx,"../content/tsi-ratios.md":Ex,"../content/tsi-slope.md":Lx,"../content/uil-arrays.md":Px,"../content/uil-loops.md":Ax,"../content/uil-methods.md":Rx,"../content/uil-strings.md":Ix,"../content/unity-colliders.md":Ox,"../content/unity-player-controller.md":Dx,"../content/unity-score.md":Mx,"../content/web-events.md":zx,"../content/web-layout.md":Fx}),p0="# Add a Markdown lesson\n\nSave a new `.md` file inside `src/content/`.\n",h0=l=>d0[`../content/${l}.md`]||p0,dl=l=>u0.sanitize(Vt.parse(l,{breaks:!1,gfm:!0}));function f0(l,u=""){if(!(l!=null&&l.isPublished))return"";let d="";const h=Array.isArray(l.cases)?l.cases:[];h.length&&!/##\s+(?:Published )?Examples\b/i.test(u)&&(d+=`

### Published examples
`,h.forEach((g,_)=>{d+=`
**Example `+(_+1)+`**

`,g.call&&(d+="Input: `"+g.call+`\`

`),d+=l.mode==="function"?`Expected return:
`:`Expected output:
`,d+="\n```text\n"+String(g.expected??"")+"\n```\n"}));const m=Array.isArray(l.hints)?l.hints:[];return m.length&&!/<details(?:\s|>)/i.test(u)&&(d+=`

### Need a hint?
`,m.forEach((g,_)=>{d+=`
<details>
<summary>Hint `+(_+1)+`</summary>

`+String(g).replaceAll("<","&lt;")+`

</details>
`})),d}function Vf(l,u){if(!u)return l;const d="https://github.com/mswhitby/computer-science-1/blob/main/units/",h=u.startsWith("/playground/data/")?new URL(u,"https://www.mswhitby.com"):new URL(u,d);return String(l).replace(/\]\(([^)]+)\)/g,(m,g)=>{if(/^(?:https?:|mailto:|#|data:)/i.test(g))return m;const[_,...b]=g.split(" ");try{const x=new URL(_,h);return x.origin!==h.origin?m:"]("+x.href+(b.length?" "+b.join(" "):"")+")"}catch{return m}})}const qh={markdown:l=>`designlab:md:${l}`,code:l=>`designlab:code:${l}`};function xc(l){try{return localStorage.getItem(l)}catch{return null}}function ya(l,u){try{localStorage.setItem(l,u)}catch{}}function m0(l){try{localStorage.removeItem(l)}catch{}}function Jf({lessonId:l,task:u,isTsi:d=!1,tsiAnswer:h=null}){var W;const m=(u==null?void 0:u.markdownSource)||h0(l),g=qh.markdown(l),[_,b]=fe.useState(m),[x,k]=fe.useState(d?"learn":"solve"),[T,I]=fe.useState(0),[j,G]=fe.useState(!1);fe.useEffect(()=>{b(xc(g)??m),k(d?"learn":"solve"),I(0),G(!1)},[g,m,d]);const B=fe.useMemo(()=>{const H=c0(_,u),se=H.solve+f0(u,H.solve);return{solve:Vf(se,(u==null?void 0:u.markdownUrl)||(u==null?void 0:u.markdown)),learn:Vf(H.learn,(u==null?void 0:u.markdownUrl)||(u==null?void 0:u.markdown))}},[_,u]),$=fe.useMemo(()=>Sg(B.learn),[B.learn]),U=!d&&x==="learn"&&$.steps.length>0,N=Math.min(T,Math.max(0,$.steps.length-1)),E=d?B.learn:x==="solve"?B.solve:U?$.intro+`

`+$.steps[N]:B.learn,A=fe.useMemo(()=>dl(E),[E]);return c.jsxs("section",{className:"instructions-pane",children:[c.jsxs("div",{className:"pane-header",children:[d?c.jsx("strong",{className:"tsi-learn-title",children:"Learn"}):c.jsxs("div",{className:"tabs compact",role:"tablist","aria-label":"Lesson views",children:[c.jsx("button",{role:"tab","aria-selected":x==="solve",className:x==="solve"?"active":"",onClick:()=>k("solve"),children:"Solve"}),c.jsx("button",{role:"tab","aria-selected":x==="learn",className:x==="learn"?"active":"",onClick:()=>k("learn"),children:"Learn"})]}),c.jsx("button",{type:"button",className:ga("icon-button",j&&"active"),title:"Edit lesson text","aria-label":"Edit lesson text",onClick:()=>G(!j),children:c.jsx(Ov,{size:16})})]}),j?c.jsxs("div",{className:"markdown-source",children:[c.jsx("p",{className:"hint",children:"Try editing these instructions. Changes here are just for your preview."}),c.jsx("textarea",{"aria-label":"Markdown source",value:_,onChange:H=>{b(H.target.value),I(0),ya(g,H.target.value)}}),c.jsx("button",{type:"button",className:"btn",onClick:()=>{m0(g),b(m),I(0)},children:"Reset lesson text"})]}):c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"markdown-preview",role:"tabpanel",children:[c.jsx("div",{dangerouslySetInnerHTML:{__html:A}}),c.jsx(ag,{task:u,showLinks:x==="learn"}),d&&h&&c.jsxs("section",{className:"tsi-worked-solution",role:"status",children:[c.jsx("h3",{children:h.correct?"Why that works":"Review the solution"}),c.jsx("p",{children:(W=Rh[l])==null?void 0:W.explanation})]})]}),U&&c.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[N>0&&c.jsxs("button",{type:"button",className:"step-link previous",onClick:()=>I(H=>Math.max(0,H-1)),children:[c.jsx(jc,{size:16,"aria-hidden":"true"})," Previous"]}),c.jsxs("span",{children:["Step ",N+1," of ",$.steps.length]}),N<$.steps.length-1&&c.jsxs("button",{type:"button",className:"step-link next",onClick:()=>I(H=>Math.min($.steps.length-1,H+1)),children:["Next ",c.jsx(Gr,{size:16,"aria-hidden":"true"})]})]})]})]})}var Hd={exports:{}},g0=Hd.exports,Xf;function Tr(){return Xf||(Xf=1,(function(l,u){(function(d,h){l.exports=h()})(g0,(function(){var d=navigator.userAgent,h=navigator.platform,m=/gecko\/\d/i.test(d),g=/MSIE \d/.test(d),_=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(d),b=/Edge\/(\d+)/.exec(d),x=g||_||b,k=x&&(g?document.documentMode||6:+(b||_)[1]),T=!b&&/WebKit\//.test(d),I=T&&/Qt\/\d+\.\d+/.test(d),j=!b&&/Chrome\/(\d+)/.exec(d),G=j&&+j[1],B=/Opera\//.test(d),$=/Apple Computer/.test(navigator.vendor),U=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(d),N=/PhantomJS/.test(d),E=$&&(/Mobile\/\w+/.test(d)||navigator.maxTouchPoints>2),A=/Android/.test(d),W=E||A||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(d),H=E||/Mac/.test(h),se=/\bCrOS\b/.test(d),Y=/win/i.test(h),re=B&&d.match(/Version\/(\d*\.\d*)/);re&&(re=Number(re[1])),re&&re>=15&&(B=!1,T=!0);var ye=H&&(I||B&&(re==null||re<12.11)),ke=m||x&&k>=9;function ue(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var Me=function(e,n){var s=e.className,i=ue(n).exec(s);if(i){var a=s.slice(i.index+i[0].length);e.className=s.slice(0,i.index)+(a?i[1]+a:"")}};function ee(e){for(var n=e.childNodes.length;n>0;--n)e.removeChild(e.firstChild);return e}function Se(e,n){return ee(e).appendChild(n)}function R(e,n,s,i){var a=document.createElement(e);if(s&&(a.className=s),i&&(a.style.cssText=i),typeof n=="string")a.appendChild(document.createTextNode(n));else if(n)for(var f=0;f<n.length;++f)a.appendChild(n[f]);return a}function te(e,n,s,i){var a=R(e,n,s,i);return a.setAttribute("role","presentation"),a}var Z;document.createRange?Z=function(e,n,s,i){var a=document.createRange();return a.setEnd(i||e,s),a.setStart(e,n),a}:Z=function(e,n,s){var i=document.body.createTextRange();try{i.moveToElementText(e.parentNode)}catch{return i}return i.collapse(!0),i.moveEnd("character",s),i.moveStart("character",n),i};function O(e,n){if(n.nodeType==3&&(n=n.parentNode),e.contains)return e.contains(n);do if(n.nodeType==11&&(n=n.host),n==e)return!0;while(n=n.parentNode)}function F(e){var n=e.ownerDocument||e,s;try{s=e.activeElement}catch{s=n.body||null}for(;s&&s.shadowRoot&&s.shadowRoot.activeElement;)s=s.shadowRoot.activeElement;return s}function q(e,n){var s=e.className;ue(n).test(s)||(e.className+=(s?" ":"")+n)}function z(e,n){for(var s=e.split(" "),i=0;i<s.length;i++)s[i]&&!ue(s[i]).test(n)&&(n+=" "+s[i]);return n}var Q=function(e){e.select()};E?Q=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:x&&(Q=function(e){try{e.select()}catch{}});function we(e){return e.display.wrapper.ownerDocument}function je(e){return Ue(e.display.wrapper)}function Ue(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function Ne(e){return we(e).defaultView}function Oe(e){var n=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,n)}}function $e(e,n,s){n||(n={});for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(s!==!1||!Object.prototype.hasOwnProperty.call(n,i))&&(n[i]=e[i]);return n}function Ie(e,n,s,i,a){n==null&&(n=e.search(/[^\s\u00a0]/),n==-1&&(n=e.length));for(var f=i||0,v=a||0;;){var S=e.indexOf("	",f);if(S<0||S>=n)return v+(n-f);v+=S-f,v+=s-v%s,f=S+1}}var nt=function(){this.id=null,this.f=null,this.time=0,this.handler=Oe(this.onTimeout,this)};nt.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},nt.prototype.set=function(e,n){this.f=n;var s=+new Date+e;(!this.id||s<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=s)};function Ve(e,n){for(var s=0;s<e.length;++s)if(e[s]==n)return s;return-1}var zt=50,Kt={toString:function(){return"CodeMirror.Pass"}},Bt={scroll:!1},on={origin:"*mouse"},kt={origin:"+move"};function lt(e,n,s){for(var i=0,a=0;;){var f=e.indexOf("	",i);f==-1&&(f=e.length);var v=f-i;if(f==e.length||a+v>=n)return i+Math.min(v,n-a);if(a+=f-i,a+=s-a%s,i=f+1,a>=n)return i}}var at=[""];function Xe(e){for(;at.length<=e;)at.push(We(at)+" ");return at[e]}function We(e){return e[e.length-1]}function Ke(e,n){for(var s=[],i=0;i<e.length;i++)s[i]=n(e[i],i);return s}function ce(e,n,s){for(var i=0,a=s(n);i<e.length&&s(e[i])<=a;)i++;e.splice(i,0,n)}function Te(){}function ge(e,n){var s;return Object.create?s=Object.create(e):(Te.prototype=e,s=new Te),n&&$e(n,s),s}var pt=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function Ge(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||pt.test(e))}function ut(e,n){return n?n.source.indexOf("\\w")>-1&&Ge(e)?!0:n.test(e):Ge(e)}function tt(e){for(var n in e)if(e.hasOwnProperty(n)&&e[n])return!1;return!0}var Ct=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function yt(e){return e.charCodeAt(0)>=768&&Ct.test(e)}function $t(e,n,s){for(;(s<0?n>0:n<e.length)&&yt(e.charAt(n));)n+=s;return n}function jn(e,n,s){for(var i=n>s?-1:1;;){if(n==s)return n;var a=(n+s)/2,f=i<0?Math.ceil(a):Math.floor(a);if(f==n)return e(f)?n:s;e(f)?s=f:n=f+i}}function Zn(e,n,s,i){if(!e)return i(n,s,"ltr",0);for(var a=!1,f=0;f<e.length;++f){var v=e[f];(v.from<s&&v.to>n||n==s&&v.to==n)&&(i(Math.max(v.from,n),Math.min(v.to,s),v.level==1?"rtl":"ltr",f),a=!0)}a||i(n,s,"ltr")}var Rr=null;function Ir(e,n,s){var i;Rr=null;for(var a=0;a<e.length;++a){var f=e[a];if(f.from<n&&f.to>n)return a;f.to==n&&(f.from!=f.to&&s=="before"?i=a:Rr=a),f.from==n&&(f.from!=f.to&&s!="before"?i=a:Rr=a)}return i??Rr}var wi=(function(){var e="bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN",n="nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111";function s(L){return L<=247?e.charAt(L):1424<=L&&L<=1524?"R":1536<=L&&L<=1785?n.charAt(L-1536):1774<=L&&L<=2220?"r":8192<=L&&L<=8203?"w":L==8204?"b":"L"}var i=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,a=/[stwN]/,f=/[LRr]/,v=/[Lb1n]/,S=/[1n]/;function C(L,K,J){this.level=L,this.from=K,this.to=J}return function(L,K){var J=K=="ltr"?"L":"R";if(L.length==0||K=="ltr"&&!i.test(L))return!1;for(var le=L.length,ie=[],xe=0;xe<le;++xe)ie.push(s(L.charCodeAt(xe)));for(var Ce=0,Ae=J;Ce<le;++Ce){var Ee=ie[Ce];Ee=="m"?ie[Ce]=Ae:Ae=Ee}for(var He=0,ze=J;He<le;++He){var Je=ie[He];Je=="1"&&ze=="r"?ie[He]="n":f.test(Je)&&(ze=Je,Je=="r"&&(ie[He]="R"))}for(var ct=1,Ze=ie[0];ct<le-1;++ct){var _t=ie[ct];_t=="+"&&Ze=="1"&&ie[ct+1]=="1"?ie[ct]="1":_t==","&&Ze==ie[ct+1]&&(Ze=="1"||Ze=="n")&&(ie[ct]=Ze),Ze=_t}for(var jt=0;jt<le;++jt){var Un=ie[jt];if(Un==",")ie[jt]="N";else if(Un=="%"){var rn=void 0;for(rn=jt+1;rn<le&&ie[rn]=="%";++rn);for(var wr=jt&&ie[jt-1]=="!"||rn<le&&ie[rn]=="1"?"1":"N",pr=jt;pr<rn;++pr)ie[pr]=wr;jt=rn-1}}for(var wn=0,kr=J;wn<le;++wn){var Cn=ie[wn];kr=="L"&&Cn=="1"?ie[wn]="L":f.test(Cn)&&(kr=Cn)}for(var kn=0;kn<le;++kn)if(a.test(ie[kn])){var It=void 0;for(It=kn+1;It<le&&a.test(ie[It]);++It);for(var ht=(kn?ie[kn-1]:J)=="L",Ot=(It<le?ie[It]:J)=="L",sn=ht==Ot?ht?"L":"R":J,cn=kn;cn<It;++cn)ie[cn]=sn;kn=It-1}for(var qt=[],Sr,Nt=0;Nt<le;)if(v.test(ie[Nt])){var ha=Nt;for(++Nt;Nt<le&&v.test(ie[Nt]);++Nt);qt.push(new C(0,ha,Nt))}else{var _r=Nt,Mi=qt.length,ss=K=="rtl"?1:0;for(++Nt;Nt<le&&ie[Nt]!="L";++Nt);for(var Pn=_r;Pn<Nt;)if(S.test(ie[Pn])){_r<Pn&&(qt.splice(Mi,0,new C(1,_r,Pn)),Mi+=ss);var qn=Pn;for(++Pn;Pn<Nt&&S.test(ie[Pn]);++Pn);qt.splice(Mi,0,new C(2,qn,Pn)),Mi+=ss,_r=Pn}else++Pn;_r<Nt&&qt.splice(Mi,0,new C(1,_r,Nt))}return K=="ltr"&&(qt[0].level==1&&(Sr=L.match(/^\s+/))&&(qt[0].from=Sr[0].length,qt.unshift(new C(0,0,Sr[0].length))),We(qt).level==1&&(Sr=L.match(/\s+$/))&&(We(qt).to-=Sr[0].length,qt.push(new C(0,le-Sr[0].length,le)))),K=="rtl"?qt.reverse():qt}})();function St(e,n){var s=e.order;return s==null&&(s=e.order=wi(e.text,n)),s}var Or=[],it=function(e,n,s){if(e.addEventListener)e.addEventListener(n,s,!1);else if(e.attachEvent)e.attachEvent("on"+n,s);else{var i=e._handlers||(e._handlers={});i[n]=(i[n]||Or).concat(s)}};function fr(e,n){return e._handlers&&e._handlers[n]||Or}function en(e,n,s){if(e.removeEventListener)e.removeEventListener(n,s,!1);else if(e.detachEvent)e.detachEvent("on"+n,s);else{var i=e._handlers,a=i&&i[n];if(a){var f=Ve(a,s);f>-1&&(i[n]=a.slice(0,f).concat(a.slice(f+1)))}}}function Dt(e,n){var s=fr(e,n);if(s.length)for(var i=Array.prototype.slice.call(arguments,2),a=0;a<s.length;++a)s[a].apply(null,i)}function Yt(e,n,s){return typeof n=="string"&&(n={type:n,preventDefault:function(){this.defaultPrevented=!0}}),Dt(e,s||n.type,e,n),ln(n)||n.codemirrorIgnore}function er(e){var n=e._handlers&&e._handlers.cursorActivity;if(n)for(var s=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),i=0;i<n.length;++i)Ve(s,n[i])==-1&&s.push(n[i])}function In(e,n){return fr(e,n).length>0}function yn(e){e.prototype.on=function(n,s){it(this,n,s)},e.prototype.off=function(n,s){en(this,n,s)}}function Jt(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function mr(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function ln(e){return e.defaultPrevented!=null?e.defaultPrevented:e.returnValue==!1}function gr(e){Jt(e),mr(e)}function ki(e){return e.target||e.srcElement}function Kn(e){var n=e.which;return n==null&&(e.button&1?n=1:e.button&2?n=3:e.button&4&&(n=2)),H&&e.ctrlKey&&n==1&&(n=3),n}var wa=(function(){if(x&&k<9)return!1;var e=R("div");return"draggable"in e||"dragDrop"in e})(),Dr;function Yr(e){if(Dr==null){var n=R("span","​");Se(e,R("span",[n,document.createTextNode("x")])),e.firstChild.offsetHeight!=0&&(Dr=n.offsetWidth<=1&&n.offsetHeight>2&&!(x&&k<8))}var s=Dr?R("span","​"):R("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return s.setAttribute("cm-text",""),s}var Mr;function vn(e){if(Mr!=null)return Mr;var n=Se(e,document.createTextNode("AخA")),s=Z(n,0,1).getBoundingClientRect(),i=Z(n,1,2).getBoundingClientRect();return ee(e),!s||s.left==s.right?!1:Mr=i.right-s.right<3}var On=`

b`.split(/\n/).length!=3?function(e){for(var n=0,s=[],i=e.length;n<=i;){var a=e.indexOf(`
`,n);a==-1&&(a=e.length);var f=e.slice(n,e.charAt(a-1)=="\r"?a-1:a),v=f.indexOf("\r");v!=-1?(s.push(f.slice(0,v)),n+=v+1):(s.push(f),n=a+1)}return s}:function(e){return e.split(/\r\n?|\n/)},Vr=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch{return!1}}:function(e){var n;try{n=e.ownerDocument.selection.createRange()}catch{}return!n||n.parentElement()!=e?!1:n.compareEndPoints("StartToEnd",n)!=0},Fs=(function(){var e=R("div");return"oncopy"in e?!0:(e.setAttribute("oncopy","return;"),typeof e.oncopy=="function")})(),Dn=null;function ka(e){if(Dn!=null)return Dn;var n=Se(e,R("span","x")),s=n.getBoundingClientRect(),i=Z(n,0,1).getBoundingClientRect();return Dn=Math.abs(s.left-i.left)>1}var oi={},zr={};function sr(e,n){arguments.length>2&&(n.dependencies=Array.prototype.slice.call(arguments,2)),oi[e]=n}function Si(e,n){zr[e]=n}function Wi(e){if(typeof e=="string"&&zr.hasOwnProperty(e))e=zr[e];else if(e&&typeof e.name=="string"&&zr.hasOwnProperty(e.name)){var n=zr[e.name];typeof n=="string"&&(n={name:n}),e=ge(n,e),e.name=n.name}else{if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return Wi("application/xml");if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return Wi("application/json")}return typeof e=="string"?{name:e}:e||{name:"null"}}function jr(e,n){n=Wi(n);var s=oi[n.name];if(!s)return jr(e,"text/plain");var i=s(e,n);if(_i.hasOwnProperty(n.name)){var a=_i[n.name];for(var f in a)a.hasOwnProperty(f)&&(i.hasOwnProperty(f)&&(i["_"+f]=i[f]),i[f]=a[f])}if(i.name=n.name,n.helperType&&(i.helperType=n.helperType),n.modeProps)for(var v in n.modeProps)i[v]=n.modeProps[v];return i}var _i={};function us(e,n){var s=_i.hasOwnProperty(e)?_i[e]:_i[e]={};$e(n,s)}function mt(e,n){if(n===!0)return n;if(e.copyState)return e.copyState(n);var s={};for(var i in n){var a=n[i];a instanceof Array&&(a=a.concat([])),s[i]=a}return s}function li(e,n){for(var s;e.innerMode&&(s=e.innerMode(n),!(!s||s.mode==e));)n=s.state,e=s.mode;return s||{mode:e,state:n}}function Fr(e,n,s){return e.startState?e.startState(n,s):!0}var Xt=function(e,n,s){this.pos=this.start=0,this.string=e,this.tabSize=n||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=s};Xt.prototype.eol=function(){return this.pos>=this.string.length},Xt.prototype.sol=function(){return this.pos==this.lineStart},Xt.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},Xt.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},Xt.prototype.eat=function(e){var n=this.string.charAt(this.pos),s;if(typeof e=="string"?s=n==e:s=n&&(e.test?e.test(n):e(n)),s)return++this.pos,n},Xt.prototype.eatWhile=function(e){for(var n=this.pos;this.eat(e););return this.pos>n},Xt.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},Xt.prototype.skipToEnd=function(){this.pos=this.string.length},Xt.prototype.skipTo=function(e){var n=this.string.indexOf(e,this.pos);if(n>-1)return this.pos=n,!0},Xt.prototype.backUp=function(e){this.pos-=e},Xt.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=Ie(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Xt.prototype.indentation=function(){return Ie(this.string,null,this.tabSize)-(this.lineStart?Ie(this.string,this.lineStart,this.tabSize):0)},Xt.prototype.match=function(e,n,s){if(typeof e=="string"){var i=function(v){return s?v.toLowerCase():v},a=this.string.substr(this.pos,e.length);if(i(a)==i(e))return n!==!1&&(this.pos+=e.length),!0}else{var f=this.string.slice(this.pos).match(e);return f&&f.index>0?null:(f&&n!==!1&&(this.pos+=f[0].length),f)}},Xt.prototype.current=function(){return this.string.slice(this.start,this.pos)},Xt.prototype.hideFirstChars=function(e,n){this.lineStart+=e;try{return n()}finally{this.lineStart-=e}},Xt.prototype.lookAhead=function(e){var n=this.lineOracle;return n&&n.lookAhead(e)},Xt.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};function Qe(e,n){if(n-=e.first,n<0||n>=e.size)throw new Error("There is no line "+(n+e.first)+" in the document.");for(var s=e;!s.lines;)for(var i=0;;++i){var a=s.children[i],f=a.chunkSize();if(n<f){s=a;break}n-=f}return s.lines[n]}function Nr(e,n,s){var i=[],a=n.line;return e.iter(n.line,s.line+1,function(f){var v=f.text;a==s.line&&(v=v.slice(0,s.ch)),a==n.line&&(v=v.slice(n.ch)),i.push(v),++a}),i}function Hi(e,n,s){var i=[];return e.iter(n,s,function(a){i.push(a.text)}),i}function Mn(e,n){var s=n-e.height;if(s)for(var i=e;i;i=i.parent)i.height+=s}function P(e){if(e.parent==null)return null;for(var n=e.parent,s=Ve(n.lines,e),i=n.parent;i;n=i,i=i.parent)for(var a=0;i.children[a]!=n;++a)s+=i.children[a].chunkSize();return s+n.first}function V(e,n){var s=e.first;e:do{for(var i=0;i<e.children.length;++i){var a=e.children[i],f=a.height;if(n<f){e=a;continue e}n-=f,s+=a.chunkSize()}return s}while(!e.lines);for(var v=0;v<e.lines.length;++v){var S=e.lines[v],C=S.height;if(n<C)break;n-=C}return s+v}function be(e,n){return n>=e.first&&n<e.first+e.size}function Le(e,n){return String(e.lineNumberFormatter(n+e.firstLineNumber))}function he(e,n,s){if(s===void 0&&(s=null),!(this instanceof he))return new he(e,n,s);this.line=e,this.ch=n,this.sticky=s}function qe(e,n){return e.line-n.line||e.ch-n.ch}function Tt(e,n){return e.sticky==n.sticky&&qe(e,n)==0}function Ut(e){return he(e.line,e.ch)}function hn(e,n){return qe(e,n)<0?n:e}function Wr(e,n){return qe(e,n)<0?e:n}function cs(e,n){return Math.max(e.first,Math.min(n,e.first+e.size-1))}function gt(e,n){if(n.line<e.first)return he(e.first,0);var s=e.first+e.size-1;return n.line>s?he(s,Qe(e,s).text.length):go(n,Qe(e,n.line).text.length)}function go(e,n){var s=e.ch;return s==null||s>n?he(e.line,n):s<0?he(e.line,0):e}function yo(e,n){for(var s=[],i=0;i<n.length;i++)s[i]=gt(e,n[i]);return s}var ds=function(e,n){this.state=e,this.lookAhead=n},tr=function(e,n,s,i){this.state=n,this.doc=e,this.line=s,this.maxLookAhead=i||0,this.baseTokens=null,this.baseTokenPos=1};tr.prototype.lookAhead=function(e){var n=this.doc.getLine(this.line+e);return n!=null&&e>this.maxLookAhead&&(this.maxLookAhead=e),n},tr.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var n=this.baseTokens[this.baseTokenPos+1];return{type:n&&n.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},tr.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},tr.fromSaved=function(e,n,s){return n instanceof ds?new tr(e,mt(e.mode,n.state),s,n.lookAhead):new tr(e,mt(e.mode,n),s)},tr.prototype.save=function(e){var n=e!==!1?mt(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new ds(n,this.maxLookAhead):n};function Sa(e,n,s,i){var a=[e.state.modeGen],f={};Bi(e,n.text,e.doc.mode,s,function(L,K){return a.push(L,K)},f,i);for(var v=s.state,S=function(L){s.baseTokens=a;var K=e.state.overlays[L],J=1,le=0;s.state=!0,Bi(e,n.text,K.mode,s,function(ie,xe){for(var Ce=J;le<ie;){var Ae=a[J];Ae>ie&&a.splice(J,1,ie,a[J+1],Ae),J+=2,le=Math.min(ie,Ae)}if(xe)if(K.opaque)a.splice(Ce,J-Ce,ie,"overlay "+xe),J=Ce+2;else for(;Ce<J;Ce+=2){var Ee=a[Ce+1];a[Ce+1]=(Ee?Ee+" ":"")+"overlay "+xe}},f),s.state=v,s.baseTokens=null,s.baseTokenPos=1},C=0;C<e.state.overlays.length;++C)S(C);return{styles:a,classes:f.bgClass||f.textClass?f:null}}function Ws(e,n,s){if(!n.styles||n.styles[0]!=e.state.modeGen){var i=Lt(e,P(n)),a=n.text.length>e.options.maxHighlightLength&&mt(e.doc.mode,i.state),f=Sa(e,n,i);a&&(i.state=a),n.stateAfter=i.save(!a),n.styles=f.styles,f.classes?n.styleClasses=f.classes:n.styleClasses&&(n.styleClasses=null),s===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return n.styles}function Lt(e,n,s){var i=e.doc,a=e.display;if(!i.mode.startState)return new tr(i,!0,n);var f=Ui(e,n,s),v=f>i.first&&Qe(i,f-1).stateAfter,S=v?tr.fromSaved(i,v,f):new tr(i,Fr(i.mode),f);return i.iter(f,n,function(C){_a(e,C.text,S);var L=S.line;C.stateAfter=L==n-1||L%5==0||L>=a.viewFrom&&L<a.viewTo?S.save():null,S.nextLine()}),s&&(i.modeFrontier=S.line),S}function _a(e,n,s,i){var a=e.doc.mode,f=new Xt(n,e.options.tabSize,s);for(f.start=f.pos=i||0,n==""&&vo(a,s.state);!f.eol();)ps(a,f,s.state),f.start=f.pos}function vo(e,n){if(e.blankLine)return e.blankLine(n);if(e.innerMode){var s=li(e,n);if(s.mode.blankLine)return s.mode.blankLine(s.state)}}function ps(e,n,s,i){for(var a=0;a<10;a++){i&&(i[0]=li(e,s).mode);var f=e.token(n,s);if(n.pos>n.start)return f}throw new Error("Mode "+e.name+" failed to advance stream.")}var Ca=function(e,n,s){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=n||null,this.state=s};function xo(e,n,s,i){var a=e.doc,f=a.mode,v;n=gt(a,n);var S=Qe(a,n.line),C=Lt(e,n.line,s),L=new Xt(S.text,e.options.tabSize,C),K;for(i&&(K=[]);(i||L.pos<n.ch)&&!L.eol();)L.start=L.pos,v=ps(f,L,C.state),i&&K.push(new Ca(L,v,mt(a.mode,C.state)));return i?K:new Ca(L,v,C.state)}function Ta(e,n){if(e)for(;;){var s=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!s)break;e=e.slice(0,s.index)+e.slice(s.index+s[0].length);var i=s[1]?"bgClass":"textClass";n[i]==null?n[i]=s[2]:new RegExp("(?:^|\\s)"+s[2]+"(?:$|\\s)").test(n[i])||(n[i]+=" "+s[2])}return e}function Bi(e,n,s,i,a,f,v){var S=s.flattenSpans;S==null&&(S=e.options.flattenSpans);var C=0,L=null,K=new Xt(n,e.options.tabSize,i),J,le=e.options.addModeClass&&[null];for(n==""&&Ta(vo(s,i.state),f);!K.eol();){if(K.pos>e.options.maxHighlightLength?(S=!1,v&&_a(e,n,i,K.pos),K.pos=n.length,J=null):J=Ta(ps(s,K,i.state,le),f),le){var ie=le[0].name;ie&&(J="m-"+(J?ie+" "+J:ie))}if(!S||L!=J){for(;C<K.start;)C=Math.min(K.start,C+5e3),a(C,L);L=J}K.start=K.pos}for(;C<K.pos;){var xe=Math.min(K.pos,C+5e3);a(xe,L),C=xe}}function Ui(e,n,s){for(var i,a,f=e.doc,v=s?-1:n-(e.doc.mode.innerMode?1e3:100),S=n;S>v;--S){if(S<=f.first)return f.first;var C=Qe(f,S-1),L=C.stateAfter;if(L&&(!s||S+(L instanceof ds?L.lookAhead:0)<=f.modeFrontier))return S;var K=Ie(C.text,null,e.options.tabSize);(a==null||i>K)&&(a=S-1,i=K)}return a}function Jr(e,n){if(e.modeFrontier=Math.min(e.modeFrontier,n),!(e.highlightFrontier<n-10)){for(var s=e.first,i=n-1;i>s;i--){var a=Qe(e,i).stateAfter;if(a&&(!(a instanceof ds)||i+a.lookAhead<n)){s=i+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,s)}}var ui=!1,Yn=!1;function Hs(){ui=!0}function qi(){Yn=!0}function ar(e,n,s){this.marker=e,this.from=n,this.to=s}function hs(e,n){if(e)for(var s=0;s<e.length;++s){var i=e[s];if(i.marker==n)return i}}function $i(e,n){for(var s,i=0;i<e.length;++i)e[i]!=n&&(s||(s=[])).push(e[i]);return s}function ci(e,n,s){var i=s&&window.WeakSet&&(s.markedSpans||(s.markedSpans=new WeakSet));i&&e.markedSpans&&i.has(e.markedSpans)?e.markedSpans.push(n):(e.markedSpans=e.markedSpans?e.markedSpans.concat([n]):[n],i&&i.add(e.markedSpans)),n.marker.attachLine(e)}function Xr(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var f=e[a],v=f.marker,S=f.from==null||(v.inclusiveLeft?f.from<=n:f.from<n);if(S||f.from==n&&v.type=="bookmark"&&(!s||!f.marker.insertLeft)){var C=f.to==null||(v.inclusiveRight?f.to>=n:f.to>n);(i||(i=[])).push(new ar(v,f.from,C?null:f.to))}}return i}function ml(e,n,s){var i;if(e)for(var a=0;a<e.length;++a){var f=e[a],v=f.marker,S=f.to==null||(v.inclusiveRight?f.to>=n:f.to>n);if(S||f.from==n&&v.type=="bookmark"&&(!s||f.marker.insertLeft)){var C=f.from==null||(v.inclusiveLeft?f.from<=n:f.from<n);(i||(i=[])).push(new ar(v,C?null:f.from-n,f.to==null?null:f.to-n))}}return i}function fs(e,n){if(n.full)return null;var s=be(e,n.from.line)&&Qe(e,n.from.line).markedSpans,i=be(e,n.to.line)&&Qe(e,n.to.line).markedSpans;if(!s&&!i)return null;var a=n.from.ch,f=n.to.ch,v=qe(n.from,n.to)==0,S=Xr(s,a,v),C=ml(i,f,v),L=n.text.length==1,K=We(n.text).length+(L?a:0);if(S)for(var J=0;J<S.length;++J){var le=S[J];if(le.to==null){var ie=hs(C,le.marker);ie?L&&(le.to=ie.to==null?null:ie.to+K):le.to=a}}if(C)for(var xe=0;xe<C.length;++xe){var Ce=C[xe];if(Ce.to!=null&&(Ce.to+=K),Ce.from==null){var Ae=hs(S,Ce.marker);Ae||(Ce.from=K,L&&(S||(S=[])).push(Ce))}else Ce.from+=K,L&&(S||(S=[])).push(Ce)}S&&(S=ms(S)),C&&C!=S&&(C=ms(C));var Ee=[S];if(!L){var He=n.text.length-2,ze;if(He>0&&S)for(var Je=0;Je<S.length;++Je)S[Je].to==null&&(ze||(ze=[])).push(new ar(S[Je].marker,null,null));for(var ct=0;ct<He;++ct)Ee.push(ze);Ee.push(C)}return Ee}function ms(e){for(var n=0;n<e.length;++n){var s=e[n];s.from!=null&&s.from==s.to&&s.marker.clearWhenEmpty!==!1&&e.splice(n--,1)}return e.length?e:null}function iu(e,n,s){var i=null;if(e.iter(n.line,s.line+1,function(ie){if(ie.markedSpans)for(var xe=0;xe<ie.markedSpans.length;++xe){var Ce=ie.markedSpans[xe].marker;Ce.readOnly&&(!i||Ve(i,Ce)==-1)&&(i||(i=[])).push(Ce)}}),!i)return null;for(var a=[{from:n,to:s}],f=0;f<i.length;++f)for(var v=i[f],S=v.find(0),C=0;C<a.length;++C){var L=a[C];if(!(qe(L.to,S.from)<0||qe(L.from,S.to)>0)){var K=[C,1],J=qe(L.from,S.from),le=qe(L.to,S.to);(J<0||!v.inclusiveLeft&&!J)&&K.push({from:L.from,to:S.from}),(le>0||!v.inclusiveRight&&!le)&&K.push({from:S.to,to:L.to}),a.splice.apply(a,K),C+=K.length-3}}return a}function Gi(e){var n=e.markedSpans;if(n){for(var s=0;s<n.length;++s)n[s].marker.detachLine(e);e.markedSpans=null}}function Qr(e,n){if(n){for(var s=0;s<n.length;++s)n[s].marker.attachLine(e);e.markedSpans=n}}function di(e){return e.inclusiveLeft?-1:0}function Ci(e){return e.inclusiveRight?1:0}function bo(e,n){var s=e.lines.length-n.lines.length;if(s!=0)return s;var i=e.find(),a=n.find(),f=qe(i.from,a.from)||di(e)-di(n);if(f)return-f;var v=qe(i.to,a.to)||Ci(e)-Ci(n);return v||n.id-e.id}function wo(e,n){var s=Yn&&e.markedSpans,i;if(s)for(var a=void 0,f=0;f<s.length;++f)a=s[f],a.marker.collapsed&&(n?a.from:a.to)==null&&(!i||bo(i,a.marker)<0)&&(i=a.marker);return i}function ja(e){return wo(e,!0)}function Ki(e){return wo(e,!1)}function Na(e,n){var s=Yn&&e.markedSpans,i;if(s)for(var a=0;a<s.length;++a){var f=s[a];f.marker.collapsed&&(f.from==null||f.from<n)&&(f.to==null||f.to>n)&&(!i||bo(i,f.marker)<0)&&(i=f.marker)}return i}function ko(e,n,s,i,a){var f=Qe(e,n),v=Yn&&f.markedSpans;if(v)for(var S=0;S<v.length;++S){var C=v[S];if(C.marker.collapsed){var L=C.marker.find(0),K=qe(L.from,s)||di(C.marker)-di(a),J=qe(L.to,i)||Ci(C.marker)-Ci(a);if(!(K>=0&&J<=0||K<=0&&J>=0)&&(K<=0&&(C.marker.inclusiveRight&&a.inclusiveLeft?qe(L.to,s)>=0:qe(L.to,s)>0)||K>=0&&(C.marker.inclusiveRight&&a.inclusiveLeft?qe(L.from,i)<=0:qe(L.from,i)<0)))return!0}}}function xn(e){for(var n;n=ja(e);)e=n.find(-1,!0).line;return e}function Bs(e){for(var n;n=Ki(e);)e=n.find(1,!0).line;return e}function gs(e){for(var n,s;n=Ki(e);)e=n.find(1,!0).line,(s||(s=[])).push(e);return s}function Ea(e,n){var s=Qe(e,n),i=xn(s);return s==i?n:P(i)}function Fe(e,n){if(n>e.lastLine())return n;var s=Qe(e,n),i;if(!D(e,s))return n;for(;i=Ki(s);)s=i.find(1,!0).line;return P(s)+1}function D(e,n){var s=Yn&&n.markedSpans;if(s){for(var i=void 0,a=0;a<s.length;++a)if(i=s[a],!!i.marker.collapsed){if(i.from==null)return!0;if(!i.marker.widgetNode&&i.from==0&&i.marker.inclusiveLeft&&ae(e,n,i))return!0}}}function ae(e,n,s){if(s.to==null){var i=s.marker.find(1,!0);return ae(e,i.line,hs(i.line.markedSpans,s.marker))}if(s.marker.inclusiveRight&&s.to==n.text.length)return!0;for(var a=void 0,f=0;f<n.markedSpans.length;++f)if(a=n.markedSpans[f],a.marker.collapsed&&!a.marker.widgetNode&&a.from==s.to&&(a.to==null||a.to!=s.from)&&(a.marker.inclusiveLeft||s.marker.inclusiveRight)&&ae(e,n,a))return!0}function de(e){e=xn(e);for(var n=0,s=e.parent,i=0;i<s.lines.length;++i){var a=s.lines[i];if(a==e)break;n+=a.height}for(var f=s.parent;f;s=f,f=s.parent)for(var v=0;v<f.children.length;++v){var S=f.children[v];if(S==s)break;n+=S.height}return n}function _e(e){if(e.height==0)return 0;for(var n=e.text.length,s,i=e;s=ja(i);){var a=s.find(0,!0);i=a.from.line,n+=a.from.ch-a.to.ch}for(i=e;s=Ki(i);){var f=s.find(0,!0);n-=i.text.length-f.from.ch,i=f.to.line,n+=i.text.length-f.to.ch}return n}function Ye(e){var n=e.display,s=e.doc;n.maxLine=Qe(s,s.first),n.maxLineLength=_e(n.maxLine),n.maxLineChanged=!0,s.iter(function(i){var a=_e(i);a>n.maxLineLength&&(n.maxLineLength=a,n.maxLine=i)})}var rt=function(e,n,s){this.text=e,Qr(this,n),this.height=s?s(this):1};rt.prototype.lineNo=function(){return P(this)},yn(rt);function ft(e,n,s,i){e.text=n,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),e.order!=null&&(e.order=null),Gi(e),Qr(e,s);var a=i?i(e):1;a!=e.height&&Mn(e,a)}function Ft(e){e.parent=null,Gi(e)}var Hr={},or={};function lr(e,n){if(!e||/^\s*$/.test(e))return null;var s=n.addModeClass?or:Hr;return s[e]||(s[e]=e.replace(/\S+/g,"cm-$&"))}function pi(e,n){var s=te("span",null,null,T?"padding-right: .1px":null),i={pre:te("pre",[s],"CodeMirror-line"),content:s,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};n.measure={};for(var a=0;a<=(n.rest?n.rest.length:0);a++){var f=a?n.rest[a-1]:n.line,v=void 0;i.pos=0,i.addToken=Vn,vn(e.display.measure)&&(v=St(f,e.doc.direction))&&(i.addToken=su(i.addToken,v)),i.map=[];var S=n!=e.display.externalMeasured&&P(f);op(f,i,Ws(e,f,S)),f.styleClasses&&(f.styleClasses.bgClass&&(i.bgClass=z(f.styleClasses.bgClass,i.bgClass||"")),f.styleClasses.textClass&&(i.textClass=z(f.styleClasses.textClass,i.textClass||""))),i.map.length==0&&i.map.push(0,0,i.content.appendChild(Yr(e.display.measure))),a==0?(n.measure.map=i.map,n.measure.cache={}):((n.measure.maps||(n.measure.maps=[])).push(i.map),(n.measure.caches||(n.measure.caches=[])).push({}))}if(T){var C=i.content.lastChild;(/\bcm-tab\b/.test(C.className)||C.querySelector&&C.querySelector(".cm-tab"))&&(i.content.className="cm-tab-wrap-hack")}return Dt(e,"renderLine",e,n.line,i.pre),i.pre.className&&(i.textClass=z(i.pre.className,i.textClass||"")),i}function Nn(e){var n=R("span","•","cm-invalidchar");return n.title="\\u"+e.charCodeAt(0).toString(16),n.setAttribute("aria-label",n.title),n}function Vn(e,n,s,i,a,f,v){if(n){var S=e.splitSpaces?Us(n,e.trailingSpace):n,C=e.cm.state.specialChars,L=!1,K;if(!C.test(n))e.col+=n.length,K=document.createTextNode(S),e.map.push(e.pos,e.pos+n.length,K),x&&k<9&&(L=!0),e.pos+=n.length;else{K=document.createDocumentFragment();for(var J=0;;){C.lastIndex=J;var le=C.exec(n),ie=le?le.index-J:n.length-J;if(ie){var xe=document.createTextNode(S.slice(J,J+ie));x&&k<9?K.appendChild(R("span",[xe])):K.appendChild(xe),e.map.push(e.pos,e.pos+ie,xe),e.col+=ie,e.pos+=ie}if(!le)break;J+=ie+1;var Ce=void 0;if(le[0]=="	"){var Ae=e.cm.options.tabSize,Ee=Ae-e.col%Ae;Ce=K.appendChild(R("span",Xe(Ee),"cm-tab")),Ce.setAttribute("role","presentation"),Ce.setAttribute("cm-text","	"),e.col+=Ee}else le[0]=="\r"||le[0]==`
`?(Ce=K.appendChild(R("span",le[0]=="\r"?"␍":"␤","cm-invalidchar")),Ce.setAttribute("cm-text",le[0]),e.col+=1):(Ce=e.cm.options.specialCharPlaceholder(le[0]),Ce.setAttribute("cm-text",le[0]),x&&k<9?K.appendChild(R("span",[Ce])):K.appendChild(Ce),e.col+=1);e.map.push(e.pos,e.pos+1,Ce),e.pos++}}if(e.trailingSpace=S.charCodeAt(n.length-1)==32,s||i||a||L||f||v){var He=s||"";i&&(He+=i),a&&(He+=a);var ze=R("span",[K],He,f);if(v)for(var Je in v)v.hasOwnProperty(Je)&&Je!="style"&&Je!="class"&&ze.setAttribute(Je,v[Je]);return e.content.appendChild(ze)}e.content.appendChild(K)}}function Us(e,n){if(e.length>1&&!/  /.test(e))return e;for(var s=n,i="",a=0;a<e.length;a++){var f=e.charAt(a);f==" "&&s&&(a==e.length-1||e.charCodeAt(a+1)==32)&&(f=" "),i+=f,s=f==" "}return i}function su(e,n){return function(s,i,a,f,v,S,C){a=a?a+" cm-force-border":"cm-force-border";for(var L=s.pos,K=L+i.length;;){for(var J=void 0,le=0;le<n.length&&(J=n[le],!(J.to>L&&J.from<=L));le++);if(J.to>=K)return e(s,i,a,f,v,S,C);e(s,i.slice(0,J.to-L),a,f,null,S,C),f=null,i=i.slice(J.to-L),L=J.to}}}function Lc(e,n,s,i){var a=!i&&s.widgetNode;a&&e.map.push(e.pos,e.pos+n,a),!i&&e.cm.display.input.needsContentAttribute&&(a||(a=e.content.appendChild(document.createElement("span"))),a.setAttribute("cm-marker",s.id)),a&&(e.cm.display.input.setUneditable(a),e.content.appendChild(a)),e.pos+=n,e.trailingSpace=!1}function op(e,n,s){var i=e.markedSpans,a=e.text,f=0;if(!i){for(var v=1;v<s.length;v+=2)n.addToken(n,a.slice(f,f=s[v]),lr(s[v+1],n.cm.options));return}for(var S=a.length,C=0,L=1,K="",J,le,ie=0,xe,Ce,Ae,Ee,He;;){if(ie==C){xe=Ce=Ae=le="",He=null,Ee=null,ie=1/0;for(var ze=[],Je=void 0,ct=0;ct<i.length;++ct){var Ze=i[ct],_t=Ze.marker;if(_t.type=="bookmark"&&Ze.from==C&&_t.widgetNode)ze.push(_t);else if(Ze.from<=C&&(Ze.to==null||Ze.to>C||_t.collapsed&&Ze.to==C&&Ze.from==C)){if(Ze.to!=null&&Ze.to!=C&&ie>Ze.to&&(ie=Ze.to,Ce=""),_t.className&&(xe+=" "+_t.className),_t.css&&(le=(le?le+";":"")+_t.css),_t.startStyle&&Ze.from==C&&(Ae+=" "+_t.startStyle),_t.endStyle&&Ze.to==ie&&(Je||(Je=[])).push(_t.endStyle,Ze.to),_t.title&&((He||(He={})).title=_t.title),_t.attributes)for(var jt in _t.attributes)(He||(He={}))[jt]=_t.attributes[jt];_t.collapsed&&(!Ee||bo(Ee.marker,_t)<0)&&(Ee=Ze)}else Ze.from>C&&ie>Ze.from&&(ie=Ze.from)}if(Je)for(var Un=0;Un<Je.length;Un+=2)Je[Un+1]==ie&&(Ce+=" "+Je[Un]);if(!Ee||Ee.from==C)for(var rn=0;rn<ze.length;++rn)Lc(n,0,ze[rn]);if(Ee&&(Ee.from||0)==C){if(Lc(n,(Ee.to==null?S+1:Ee.to)-C,Ee.marker,Ee.from==null),Ee.to==null)return;Ee.to==C&&(Ee=!1)}}if(C>=S)break;for(var wr=Math.min(S,ie);;){if(K){var pr=C+K.length;if(!Ee){var wn=pr>wr?K.slice(0,wr-C):K;n.addToken(n,wn,J?J+xe:xe,Ae,C+wn.length==ie?Ce:"",le,He)}if(pr>=wr){K=K.slice(wr-C),C=wr;break}C=pr,Ae=""}K=a.slice(f,f=s[L++]),J=lr(s[L++],n.cm.options)}}}function Pc(e,n,s){this.line=n,this.rest=gs(n),this.size=this.rest?P(We(this.rest))-s+1:1,this.node=this.text=null,this.hidden=D(e,n)}function gl(e,n,s){for(var i=[],a,f=n;f<s;f=a){var v=new Pc(e.doc,Qe(e.doc,f),f);a=f+v.size,i.push(v)}return i}var La=null;function Ac(e){La?La.ops.push(e):e.ownsGroup=La={ops:[e],delayedCallbacks:[]}}function lp(e){var n=e.delayedCallbacks,s=0;do{for(;s<n.length;s++)n[s].call(null);for(var i=0;i<e.ops.length;i++){var a=e.ops[i];if(a.cursorActivityHandlers)for(;a.cursorActivityCalled<a.cursorActivityHandlers.length;)a.cursorActivityHandlers[a.cursorActivityCalled++].call(null,a.cm)}}while(s<n.length)}function up(e,n){var s=e.ownsGroup;if(s)try{lp(s)}finally{La=null,n(s)}}var So=null;function zn(e,n){var s=fr(e,n);if(s.length){var i=Array.prototype.slice.call(arguments,2),a;La?a=La.delayedCallbacks:So?a=So:(a=So=[],setTimeout(au,0));for(var f=function(S){a.push(function(){return s[S].apply(null,i)})},v=0;v<s.length;++v)f(v)}}function au(){var e=So;So=null;for(var n=0;n<e.length;++n)e[n]()}function Rc(e,n,s,i){for(var a=0;a<n.changes.length;a++){var f=n.changes[a];f=="text"?dp(e,n):f=="gutter"?Ic(e,n,s,i):f=="class"?lu(e,n):f=="widget"&&pp(e,n,i)}n.changes=null}function _o(e){return e.node==e.text&&(e.node=R("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),x&&k<8&&(e.node.style.zIndex=2)),e.node}function cp(e,n){var s=n.bgClass?n.bgClass+" "+(n.line.bgClass||""):n.line.bgClass;if(s&&(s+=" CodeMirror-linebackground"),n.background)s?n.background.className=s:(n.background.parentNode.removeChild(n.background),n.background=null);else if(s){var i=_o(n);n.background=i.insertBefore(R("div",null,s),i.firstChild),e.display.input.setUneditable(n.background)}}function ou(e,n){var s=e.display.externalMeasured;return s&&s.line==n.line?(e.display.externalMeasured=null,n.measure=s.measure,s.built):pi(e,n)}function dp(e,n){var s=n.text.className,i=ou(e,n);n.text==n.node&&(n.node=i.pre),n.text.parentNode.replaceChild(i.pre,n.text),n.text=i.pre,i.bgClass!=n.bgClass||i.textClass!=n.textClass?(n.bgClass=i.bgClass,n.textClass=i.textClass,lu(e,n)):s&&(n.text.className=s)}function lu(e,n){cp(e,n),n.line.wrapClass?_o(n).className=n.line.wrapClass:n.node!=n.text&&(n.node.className="");var s=n.textClass?n.textClass+" "+(n.line.textClass||""):n.line.textClass;n.text.className=s||""}function Ic(e,n,s,i){if(n.gutter&&(n.node.removeChild(n.gutter),n.gutter=null),n.gutterBackground&&(n.node.removeChild(n.gutterBackground),n.gutterBackground=null),n.line.gutterClass){var a=_o(n);n.gutterBackground=R("div",null,"CodeMirror-gutter-background "+n.line.gutterClass,"left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px; width: "+i.gutterTotalWidth+"px"),e.display.input.setUneditable(n.gutterBackground),a.insertBefore(n.gutterBackground,n.text)}var f=n.line.gutterMarkers;if(e.options.lineNumbers||f){var v=_o(n),S=n.gutter=R("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?i.fixedPos:-i.gutterTotalWidth)+"px");if(S.setAttribute("aria-hidden","true"),e.display.input.setUneditable(S),v.insertBefore(S,n.text),n.line.gutterClass&&(S.className+=" "+n.line.gutterClass),e.options.lineNumbers&&(!f||!f["CodeMirror-linenumbers"])&&(n.lineNumber=S.appendChild(R("div",Le(e.options,s),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+i.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),f)for(var C=0;C<e.display.gutterSpecs.length;++C){var L=e.display.gutterSpecs[C].className,K=f.hasOwnProperty(L)&&f[L];K&&S.appendChild(R("div",[K],"CodeMirror-gutter-elt","left: "+i.gutterLeft[L]+"px; width: "+i.gutterWidth[L]+"px"))}}}function pp(e,n,s){n.alignable&&(n.alignable=null);for(var i=ue("CodeMirror-linewidget"),a=n.node.firstChild,f=void 0;a;a=f)f=a.nextSibling,i.test(a.className)&&n.node.removeChild(a);Oc(e,n,s)}function hp(e,n,s,i){var a=ou(e,n);return n.text=n.node=a.pre,a.bgClass&&(n.bgClass=a.bgClass),a.textClass&&(n.textClass=a.textClass),lu(e,n),Ic(e,n,s,i),Oc(e,n,i),n.node}function Oc(e,n,s){if(Dc(e,n.line,n,s,!0),n.rest)for(var i=0;i<n.rest.length;i++)Dc(e,n.rest[i],n,s,!1)}function Dc(e,n,s,i,a){if(n.widgets)for(var f=_o(s),v=0,S=n.widgets;v<S.length;++v){var C=S[v],L=R("div",[C.node],"CodeMirror-linewidget"+(C.className?" "+C.className:""));C.handleMouseEvents||L.setAttribute("cm-ignore-events","true"),uu(C,L,s,i),e.display.input.setUneditable(L),a&&C.above?f.insertBefore(L,s.gutter||s.text):f.appendChild(L),zn(C,"redraw")}}function uu(e,n,s,i){if(e.noHScroll){(s.alignable||(s.alignable=[])).push(n);var a=i.wrapperWidth;n.style.left=i.fixedPos+"px",e.coverGutter||(a-=i.gutterTotalWidth,n.style.paddingLeft=i.gutterTotalWidth+"px"),n.style.width=a+"px"}e.coverGutter&&(n.style.zIndex=5,n.style.position="relative",e.noHScroll||(n.style.marginLeft=-i.gutterTotalWidth+"px"))}function Yi(e){if(e.height!=null)return e.height;var n=e.doc.cm;if(!n)return 0;if(!O(document.body,e.node)){var s="position: relative;";e.coverGutter&&(s+="margin-left: -"+n.display.gutters.offsetWidth+"px;"),e.noHScroll&&(s+="width: "+n.display.wrapper.clientWidth+"px;"),Se(n.display.measure,R("div",[e.node],null,s))}return e.height=e.node.parentNode.offsetHeight}function Vi(e,n){for(var s=ki(n);s!=e.wrapper;s=s.parentNode)if(!s||s.nodeType==1&&s.getAttribute("cm-ignore-events")=="true"||s.parentNode==e.sizer&&s!=e.mover)return!0}function Co(e){return e.lineSpace.offsetTop}function yl(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function cu(e){if(e.cachedPaddingH)return e.cachedPaddingH;var n=Se(e.measure,R("pre","x","CodeMirror-line-like")),s=window.getComputedStyle?window.getComputedStyle(n):n.currentStyle,i={left:parseInt(s.paddingLeft),right:parseInt(s.paddingRight)};return!isNaN(i.left)&&!isNaN(i.right)&&(e.cachedPaddingH=i),i}function hi(e){return zt-e.display.nativeBarWidth}function ys(e){return e.display.scroller.clientWidth-hi(e)-e.display.barWidth}function vs(e){return e.display.scroller.clientHeight-hi(e)-e.display.barHeight}function fp(e,n,s){var i=e.options.lineWrapping,a=i&&ys(e);if(!n.measure.heights||i&&n.measure.width!=a){var f=n.measure.heights=[];if(i){n.measure.width=a;for(var v=n.text.firstChild.getClientRects(),S=0;S<v.length-1;S++){var C=v[S],L=v[S+1];Math.abs(C.bottom-L.bottom)>2&&f.push((C.bottom+L.top)/2-s.top)}}f.push(s.bottom-s.top)}}function Mc(e,n,s){if(e.line==n)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var i=0;i<e.rest.length;i++)if(e.rest[i]==n)return{map:e.measure.maps[i],cache:e.measure.caches[i]};for(var a=0;a<e.rest.length;a++)if(P(e.rest[a])>s)return{map:e.measure.maps[a],cache:e.measure.caches[a],before:!0}}}function mp(e,n){n=xn(n);var s=P(n),i=e.display.externalMeasured=new Pc(e.doc,n,s);i.lineN=s;var a=i.built=pi(e,i);return i.text=a.pre,Se(e.display.lineMeasure,a.pre),i}function du(e,n,s,i){return Er(e,Ti(e,n),s,i)}function vl(e,n){if(n>=e.display.viewFrom&&n<e.display.viewTo)return e.display.view[Ni(e,n)];var s=e.display.externalMeasured;if(s&&n>=s.lineN&&n<s.lineN+s.size)return s}function Ti(e,n){var s=P(n),i=vl(e,s);i&&!i.text?i=null:i&&i.changes&&(Rc(e,i,s,_l(e)),e.curOp.forceUpdate=!0),i||(i=mp(e,n));var a=Mc(i,n,s);return{line:n,view:i,rect:null,map:a.map,cache:a.cache,before:a.before,hasHeights:!1}}function Er(e,n,s,i,a){n.before&&(s=-1);var f=s+(i||""),v;return n.cache.hasOwnProperty(f)?v=n.cache[f]:(n.rect||(n.rect=n.view.text.getBoundingClientRect()),n.hasHeights||(fp(e,n.view,n.rect),n.hasHeights=!0),v=Fc(e,n,s,i),v.bogus||(n.cache[f]=v)),{left:v.left,right:v.right,top:a?v.rtop:v.top,bottom:a?v.rbottom:v.bottom}}var zc={left:0,right:0,top:0,bottom:0};function To(e,n,s){for(var i,a,f,v,S,C,L=0;L<e.length;L+=3)if(S=e[L],C=e[L+1],n<S?(a=0,f=1,v="left"):n<C?(a=n-S,f=a+1):(L==e.length-3||n==C&&e[L+3]>n)&&(f=C-S,a=f-1,n>=C&&(v="right")),a!=null){if(i=e[L+2],S==C&&s==(i.insertLeft?"left":"right")&&(v=s),s=="left"&&a==0)for(;L&&e[L-2]==e[L-3]&&e[L-1].insertLeft;)i=e[(L-=3)+2],v="left";if(s=="right"&&a==C-S)for(;L<e.length-3&&e[L+3]==e[L+4]&&!e[L+5].insertLeft;)i=e[(L+=3)+2],v="right";break}return{node:i,start:a,end:f,collapse:v,coverStart:S,coverEnd:C}}function gp(e,n){var s=zc;if(n=="left")for(var i=0;i<e.length&&(s=e[i]).left==s.right;i++);else for(var a=e.length-1;a>=0&&(s=e[a]).left==s.right;a--);return s}function Fc(e,n,s,i){var a=To(n.map,s,i),f=a.node,v=a.start,S=a.end,C=a.collapse,L;if(f.nodeType==3){for(var K=0;K<4;K++){for(;v&&yt(n.line.text.charAt(a.coverStart+v));)--v;for(;a.coverStart+S<a.coverEnd&&yt(n.line.text.charAt(a.coverStart+S));)++S;if(x&&k<9&&v==0&&S==a.coverEnd-a.coverStart?L=f.parentNode.getBoundingClientRect():L=gp(Z(f,v,S).getClientRects(),i),L.left||L.right||v==0)break;S=v,v=v-1,C="right"}x&&k<11&&(L=pu(e.display.measure,L))}else{v>0&&(C=i="right");var J;e.options.lineWrapping&&(J=f.getClientRects()).length>1?L=J[i=="right"?J.length-1:0]:L=f.getBoundingClientRect()}if(x&&k<9&&!v&&(!L||!L.left&&!L.right)){var le=f.parentNode.getClientRects()[0];le?L={left:le.left,right:le.left+xs(e.display),top:le.top,bottom:le.bottom}:L=zc}for(var ie=L.top-n.rect.top,xe=L.bottom-n.rect.top,Ce=(ie+xe)/2,Ae=n.view.measure.heights,Ee=0;Ee<Ae.length-1&&!(Ce<Ae[Ee]);Ee++);var He=Ee?Ae[Ee-1]:0,ze=Ae[Ee],Je={left:(C=="right"?L.right:L.left)-n.rect.left,right:(C=="left"?L.left:L.right)-n.rect.left,top:He,bottom:ze};return!L.left&&!L.right&&(Je.bogus=!0),e.options.singleCursorHeightPerLine||(Je.rtop=ie,Je.rbottom=xe),Je}function pu(e,n){if(!window.screen||screen.logicalXDPI==null||screen.logicalXDPI==screen.deviceXDPI||!ka(e))return n;var s=screen.logicalXDPI/screen.deviceXDPI,i=screen.logicalYDPI/screen.deviceYDPI;return{left:n.left*s,right:n.right*s,top:n.top*i,bottom:n.bottom*i}}function xl(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var n=0;n<e.rest.length;n++)e.measure.caches[n]={}}function hu(e){e.display.externalMeasure=null,ee(e.display.lineMeasure);for(var n=0;n<e.display.view.length;n++)xl(e.display.view[n])}function Pa(e){hu(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function fu(e){return j&&A?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function Wc(e){return j&&A?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function mu(e){var n=xn(e),s=n.widgets,i=0;if(s)for(var a=0;a<s.length;++a)s[a].above&&(i+=Yi(s[a]));return i}function bl(e,n,s,i,a){if(!a){var f=mu(n);s.top+=f,s.bottom+=f}if(i=="line")return s;i||(i="local");var v=de(n);if(i=="local"?v+=Co(e.display):v-=e.display.viewOffset,i=="page"||i=="window"){var S=e.display.lineSpace.getBoundingClientRect();v+=S.top+(i=="window"?0:Wc(we(e)));var C=S.left+(i=="window"?0:fu(we(e)));s.left+=C,s.right+=C}return s.top+=v,s.bottom+=v,s}function Hc(e,n,s){if(s=="div")return n;var i=n.left,a=n.top;if(s=="page")i-=fu(we(e)),a-=Wc(we(e));else if(s=="local"||!s){var f=e.display.sizer.getBoundingClientRect();i+=f.left,a+=f.top}var v=e.display.lineSpace.getBoundingClientRect();return{left:i-v.left,top:a-v.top}}function wl(e,n,s,i,a){return i||(i=Qe(e.doc,n.line)),bl(e,i,du(e,i,n.ch,a),s)}function Sn(e,n,s,i,a,f){i=i||Qe(e.doc,n.line),a||(a=Ti(e,i));function v(xe,Ce){var Ae=Er(e,a,xe,Ce?"right":"left",f);return Ce?Ae.left=Ae.right:Ae.right=Ae.left,bl(e,i,Ae,s)}var S=St(i,e.doc.direction),C=n.ch,L=n.sticky;if(C>=i.text.length?(C=i.text.length,L="before"):C<=0&&(C=0,L="after"),!S)return v(L=="before"?C-1:C,L=="before");function K(xe,Ce,Ae){var Ee=S[Ce],He=Ee.level==1;return v(Ae?xe-1:xe,He!=Ae)}var J=Ir(S,C,L),le=Rr,ie=K(C,J,L=="before");return le!=null&&(ie.other=K(C,le,L!="before")),ie}function Aa(e,n){var s=0;n=gt(e.doc,n),e.options.lineWrapping||(s=xs(e.display)*n.ch);var i=Qe(e.doc,n.line),a=de(i)+Co(e.display);return{left:s,right:s,top:a,bottom:a+i.height}}function kl(e,n,s,i,a){var f=he(e,n,s);return f.xRel=a,i&&(f.outside=i),f}function Sl(e,n,s){var i=e.doc;if(s+=e.display.viewOffset,s<0)return kl(i.first,0,null,-1,-1);var a=V(i,s),f=i.first+i.size-1;if(a>f)return kl(i.first+i.size-1,Qe(i,f).text.length,null,1,1);n<0&&(n=0);for(var v=Qe(i,a);;){var S=yp(e,v,a,n,s),C=Na(v,S.ch+(S.xRel>0||S.outside>0?1:0));if(!C)return S;var L=C.find(1);if(L.line==a)return L;v=Qe(i,a=L.line)}}function gu(e,n,s,i){i-=mu(n);var a=n.text.length,f=jn(function(v){return Er(e,s,v-1).bottom<=i},a,0);return a=jn(function(v){return Er(e,s,v).top>i},f,a),{begin:f,end:a}}function yu(e,n,s,i){s||(s=Ti(e,n));var a=bl(e,n,Er(e,s,i),"line").top;return gu(e,n,s,a)}function jo(e,n,s,i){return e.bottom<=s?!1:e.top>s?!0:(i?e.left:e.right)>n}function yp(e,n,s,i,a){a-=de(n);var f=Ti(e,n),v=mu(n),S=0,C=n.text.length,L=!0,K=St(n,e.doc.direction);if(K){var J=(e.options.lineWrapping?Ra:vp)(e,n,s,f,K,i,a);L=J.level!=1,S=L?J.from:J.to-1,C=L?J.to:J.from-1}var le=null,ie=null,xe=jn(function(ct){var Ze=Er(e,f,ct);return Ze.top+=v,Ze.bottom+=v,jo(Ze,i,a,!1)?(Ze.top<=a&&Ze.left<=i&&(le=ct,ie=Ze),!0):!1},S,C),Ce,Ae,Ee=!1;if(ie){var He=i-ie.left<ie.right-i,ze=He==L;xe=le+(ze?0:1),Ae=ze?"after":"before",Ce=He?ie.left:ie.right}else{!L&&(xe==C||xe==S)&&xe++,Ae=xe==0?"after":xe==n.text.length?"before":Er(e,f,xe-(L?1:0)).bottom+v<=a==L?"after":"before";var Je=Sn(e,he(s,xe,Ae),"line",n,f);Ce=Je.left,Ee=a<Je.top?-1:a>=Je.bottom?1:0}return xe=$t(n.text,xe,1),kl(s,xe,Ae,Ee,i-Ce)}function vp(e,n,s,i,a,f,v){var S=jn(function(J){var le=a[J],ie=le.level!=1;return jo(Sn(e,he(s,ie?le.to:le.from,ie?"before":"after"),"line",n,i),f,v,!0)},0,a.length-1),C=a[S];if(S>0){var L=C.level!=1,K=Sn(e,he(s,L?C.from:C.to,L?"after":"before"),"line",n,i);jo(K,f,v,!0)&&K.top>v&&(C=a[S-1])}return C}function Ra(e,n,s,i,a,f,v){var S=gu(e,n,i,v),C=S.begin,L=S.end;/\s/.test(n.text.charAt(L-1))&&L--;for(var K=null,J=null,le=0;le<a.length;le++){var ie=a[le];if(!(ie.from>=L||ie.to<=C)){var xe=ie.level!=1,Ce=Er(e,i,xe?Math.min(L,ie.to)-1:Math.max(C,ie.from)).right,Ae=Ce<f?f-Ce+1e9:Ce-f;(!K||J>Ae)&&(K=ie,J=Ae)}}return K||(K=a[a.length-1]),K.from<C&&(K={from:C,to:K.to,level:K.level}),K.to>L&&(K={from:K.from,to:L,level:K.level}),K}var Ji;function ji(e){if(e.cachedTextHeight!=null)return e.cachedTextHeight;if(Ji==null){Ji=R("pre",null,"CodeMirror-line-like");for(var n=0;n<49;++n)Ji.appendChild(document.createTextNode("x")),Ji.appendChild(R("br"));Ji.appendChild(document.createTextNode("x"))}Se(e.measure,Ji);var s=Ji.offsetHeight/50;return s>3&&(e.cachedTextHeight=s),ee(e.measure),s||1}function xs(e){if(e.cachedCharWidth!=null)return e.cachedCharWidth;var n=R("span","xxxxxxxxxx"),s=R("pre",[n],"CodeMirror-line-like");Se(e.measure,s);var i=n.getBoundingClientRect(),a=(i.right-i.left)/10;return a>2&&(e.cachedCharWidth=a),a||10}function _l(e){for(var n=e.display,s={},i={},a=n.gutters.clientLeft,f=n.gutters.firstChild,v=0;f;f=f.nextSibling,++v){var S=e.display.gutterSpecs[v].className;s[S]=f.offsetLeft+f.clientLeft+a,i[S]=f.clientWidth}return{fixedPos:Ia(n),gutterTotalWidth:n.gutters.offsetWidth,gutterLeft:s,gutterWidth:i,wrapperWidth:n.wrapper.clientWidth}}function Ia(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function qs(e){var n=ji(e.display),s=e.options.lineWrapping,i=s&&Math.max(5,e.display.scroller.clientWidth/xs(e.display)-3);return function(a){if(D(e.doc,a))return 0;var f=0;if(a.widgets)for(var v=0;v<a.widgets.length;v++)a.widgets[v].height&&(f+=a.widgets[v].height);return s?f+(Math.ceil(a.text.length/i)||1)*n:f+n}}function No(e){var n=e.doc,s=qs(e);n.iter(function(i){var a=s(i);a!=i.height&&Mn(i,a)})}function bs(e,n,s,i){var a=e.display;if(!s&&ki(n).getAttribute("cm-not-content")=="true")return null;var f,v,S=a.lineSpace.getBoundingClientRect();try{f=n.clientX-S.left,v=n.clientY-S.top}catch{return null}var C=Sl(e,f,v),L;if(i&&C.xRel>0&&(L=Qe(e.doc,C.line).text).length==C.ch){var K=Ie(L,L.length,e.options.tabSize)-L.length;C=he(C.line,Math.max(0,Math.round((f-cu(e.display).left)/xs(e.display))-K))}return C}function Ni(e,n){if(n>=e.display.viewTo||(n-=e.display.viewFrom,n<0))return null;for(var s=e.display.view,i=0;i<s.length;i++)if(n-=s[i].size,n<0)return i}function ur(e,n,s,i){n==null&&(n=e.doc.first),s==null&&(s=e.doc.first+e.doc.size),i||(i=0);var a=e.display;if(i&&s<a.viewTo&&(a.updateLineNumbers==null||a.updateLineNumbers>n)&&(a.updateLineNumbers=n),e.curOp.viewChanged=!0,n>=a.viewTo)Yn&&Ea(e.doc,n)<a.viewTo&&Qi(e);else if(s<=a.viewFrom)Yn&&Fe(e.doc,s+i)>a.viewFrom?Qi(e):(a.viewFrom+=i,a.viewTo+=i);else if(n<=a.viewFrom&&s>=a.viewTo)Qi(e);else if(n<=a.viewFrom){var f=Eo(e,s,s+i,1);f?(a.view=a.view.slice(f.index),a.viewFrom=f.lineN,a.viewTo+=i):Qi(e)}else if(s>=a.viewTo){var v=Eo(e,n,n,-1);v?(a.view=a.view.slice(0,v.index),a.viewTo=v.lineN):Qi(e)}else{var S=Eo(e,n,n,-1),C=Eo(e,s,s+i,1);S&&C?(a.view=a.view.slice(0,S.index).concat(gl(e,S.lineN,C.lineN)).concat(a.view.slice(C.index)),a.viewTo+=i):Qi(e)}var L=a.externalMeasured;L&&(s<L.lineN?L.lineN+=i:n<L.lineN+L.size&&(a.externalMeasured=null))}function Xi(e,n,s){e.curOp.viewChanged=!0;var i=e.display,a=e.display.externalMeasured;if(a&&n>=a.lineN&&n<a.lineN+a.size&&(i.externalMeasured=null),!(n<i.viewFrom||n>=i.viewTo)){var f=i.view[Ni(e,n)];if(f.node!=null){var v=f.changes||(f.changes=[]);Ve(v,s)==-1&&v.push(s)}}}function Qi(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function Eo(e,n,s,i){var a=Ni(e,n),f,v=e.display.view;if(!Yn||s==e.doc.first+e.doc.size)return{index:a,lineN:s};for(var S=e.display.viewFrom,C=0;C<a;C++)S+=v[C].size;if(S!=n){if(i>0){if(a==v.length-1)return null;f=S+v[a].size-n,a++}else f=S-n;n+=f,s+=f}for(;Ea(e.doc,s)!=s;){if(a==(i<0?0:v.length-1))return null;s+=i*v[a-(i<0?1:0)].size,a+=i}return{index:a,lineN:s}}function Bc(e,n,s){var i=e.display,a=i.view;a.length==0||n>=i.viewTo||s<=i.viewFrom?(i.view=gl(e,n,s),i.viewFrom=n):(i.viewFrom>n?i.view=gl(e,n,i.viewFrom).concat(i.view):i.viewFrom<n&&(i.view=i.view.slice(Ni(e,n))),i.viewFrom=n,i.viewTo<s?i.view=i.view.concat(gl(e,i.viewTo,s)):i.viewTo>s&&(i.view=i.view.slice(0,Ni(e,s)))),i.viewTo=s}function vu(e){for(var n=e.display.view,s=0,i=0;i<n.length;i++){var a=n[i];!a.hidden&&(!a.node||a.changes)&&++s}return s}function Zr(e){e.display.input.showSelection(e.display.input.prepareSelection())}function Cl(e,n){n===void 0&&(n=!0);var s=e.doc,i={},a=i.cursors=document.createDocumentFragment(),f=i.selection=document.createDocumentFragment(),v=e.options.$customCursor;v&&(n=!0);for(var S=0;S<s.sel.ranges.length;S++)if(!(!n&&S==s.sel.primIndex)){var C=s.sel.ranges[S];if(!(C.from().line>=e.display.viewTo||C.to().line<e.display.viewFrom)){var L=C.empty();if(v){var K=v(e,C);K&&Lo(e,K,a)}else(L||e.options.showCursorWhenSelecting)&&Lo(e,C.head,a);L||xp(e,C,f)}}return i}function Lo(e,n,s){var i=Sn(e,n,"div",null,null,!e.options.singleCursorHeightPerLine),a=s.appendChild(R("div"," ","CodeMirror-cursor"));if(a.style.left=i.left+"px",a.style.top=i.top+"px",a.style.height=Math.max(0,i.bottom-i.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var f=wl(e,n,"div",null,null),v=f.right-f.left;a.style.width=(v>0?v:e.defaultCharWidth())+"px"}if(i.other){var S=s.appendChild(R("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));S.style.display="",S.style.left=i.other.left+"px",S.style.top=i.other.top+"px",S.style.height=(i.other.bottom-i.other.top)*.85+"px"}}function Tl(e,n){return e.top-n.top||e.left-n.left}function xp(e,n,s){var i=e.display,a=e.doc,f=document.createDocumentFragment(),v=cu(e.display),S=v.left,C=Math.max(i.sizerWidth,ys(e)-i.sizer.offsetLeft)-v.right,L=a.direction=="ltr";function K(ze,Je,ct,Ze){Je<0&&(Je=0),Je=Math.round(Je),Ze=Math.round(Ze),f.appendChild(R("div",null,"CodeMirror-selected","position: absolute; left: "+ze+`px;
                             top: `+Je+"px; width: "+(ct??C-ze)+`px;
                             height: `+(Ze-Je)+"px"))}function J(ze,Je,ct){var Ze=Qe(a,ze),_t=Ze.text.length,jt,Un;function rn(wn,kr){return wl(e,he(ze,wn),"div",Ze,kr)}function wr(wn,kr,Cn){var kn=yu(e,Ze,null,wn),It=kr=="ltr"==(Cn=="after")?"left":"right",ht=Cn=="after"?kn.begin:kn.end-(/\s/.test(Ze.text.charAt(kn.end-1))?2:1);return rn(ht,It)[It]}var pr=St(Ze,a.direction);return Zn(pr,Je||0,ct??_t,function(wn,kr,Cn,kn){var It=Cn=="ltr",ht=rn(wn,It?"left":"right"),Ot=rn(kr-1,It?"right":"left"),sn=Je==null&&wn==0,cn=ct==null&&kr==_t,qt=kn==0,Sr=!pr||kn==pr.length-1;if(Ot.top-ht.top<=3){var Nt=(L?sn:cn)&&qt,ha=(L?cn:sn)&&Sr,_r=Nt?S:(It?ht:Ot).left,Mi=ha?C:(It?Ot:ht).right;K(_r,ht.top,Mi-_r,ht.bottom)}else{var ss,Pn,qn,el;It?(ss=L&&sn&&qt?S:ht.left,Pn=L?C:wr(wn,Cn,"before"),qn=L?S:wr(kr,Cn,"after"),el=L&&cn&&Sr?C:Ot.right):(ss=L?wr(wn,Cn,"before"):S,Pn=!L&&sn&&qt?C:ht.right,qn=!L&&cn&&Sr?S:Ot.left,el=L?wr(kr,Cn,"after"):C),K(ss,ht.top,Pn-ss,ht.bottom),ht.bottom<Ot.top&&K(S,ht.bottom,null,Ot.top),K(qn,Ot.top,el-qn,Ot.bottom)}(!jt||Tl(ht,jt)<0)&&(jt=ht),Tl(Ot,jt)<0&&(jt=Ot),(!Un||Tl(ht,Un)<0)&&(Un=ht),Tl(Ot,Un)<0&&(Un=Ot)}),{start:jt,end:Un}}var le=n.from(),ie=n.to();if(le.line==ie.line)J(le.line,le.ch,ie.ch);else{var xe=Qe(a,le.line),Ce=Qe(a,ie.line),Ae=xn(xe)==xn(Ce),Ee=J(le.line,le.ch,Ae?xe.text.length+1:null).end,He=J(ie.line,Ae?0:null,ie.ch).start;Ae&&(Ee.top<He.top-2?(K(Ee.right,Ee.top,null,Ee.bottom),K(S,He.top,He.left,He.bottom)):K(Ee.right,Ee.top,He.left-Ee.right,Ee.bottom)),Ee.bottom<He.top&&K(S,Ee.bottom,null,He.top)}s.appendChild(f)}function $s(e){if(e.state.focused){var n=e.display;clearInterval(n.blinker);var s=!0;n.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?n.blinker=setInterval(function(){e.hasFocus()||Wt(e),n.cursorDiv.style.visibility=(s=!s)?"":"hidden"},e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(n.cursorDiv.style.visibility="hidden")}}function Uc(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||Nl(e))}function jl(e){e.state.delayingBlurEvent=!0,setTimeout(function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&Wt(e))},100)}function Nl(e,n){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),e.options.readOnly!="nocursor"&&(e.state.focused||(Dt(e,"focus",e,n),e.state.focused=!0,q(e.display.wrapper,"CodeMirror-focused"),!e.curOp&&e.display.selForContextMenu!=e.doc.sel&&(e.display.input.reset(),T&&setTimeout(function(){return e.display.input.reset(!0)},20)),e.display.input.receivedFocus()),$s(e))}function Wt(e,n){e.state.delayingBlurEvent||(e.state.focused&&(Dt(e,"blur",e,n),e.state.focused=!1,Me(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout(function(){e.state.focused||(e.display.shift=!1)},150))}function Oa(e){for(var n=e.display,s=n.lineDiv.offsetTop,i=Math.max(0,n.scroller.getBoundingClientRect().top),a=n.lineDiv.getBoundingClientRect().top,f=0,v=0;v<n.view.length;v++){var S=n.view[v],C=e.options.lineWrapping,L=void 0,K=0;if(!S.hidden){if(a+=S.line.height,x&&k<8){var J=S.node.offsetTop+S.node.offsetHeight;L=J-s,s=J}else{var le=S.node.getBoundingClientRect();L=le.bottom-le.top,!C&&S.text.firstChild&&(K=S.text.firstChild.getBoundingClientRect().right-le.left-1)}var ie=S.line.height-L;if((ie>.005||ie<-.005)&&(a<i&&(f-=ie),Mn(S.line,L),Po(S.line),S.rest))for(var xe=0;xe<S.rest.length;xe++)Po(S.rest[xe]);if(K>e.display.sizerWidth){var Ce=Math.ceil(K/xs(e.display));Ce>e.display.maxLineLength&&(e.display.maxLineLength=Ce,e.display.maxLine=S.line,e.display.maxLineChanged=!0)}}}Math.abs(f)>2&&(n.scroller.scrollTop+=f)}function Po(e){if(e.widgets)for(var n=0;n<e.widgets.length;++n){var s=e.widgets[n],i=s.node.parentNode;i&&(s.height=i.offsetHeight)}}function ws(e,n,s){var i=s&&s.top!=null?Math.max(0,s.top):e.scroller.scrollTop;i=Math.floor(i-Co(e));var a=s&&s.bottom!=null?s.bottom:i+e.wrapper.clientHeight,f=V(n,i),v=V(n,a);if(s&&s.ensure){var S=s.ensure.from.line,C=s.ensure.to.line;S<f?(f=S,v=V(n,de(Qe(n,S))+e.wrapper.clientHeight)):Math.min(C,n.lastLine())>=v&&(f=V(n,de(Qe(n,C))-e.wrapper.clientHeight),v=C)}return{from:f,to:Math.max(v,f+1)}}function qc(e,n){if(!Yt(e,"scrollCursorIntoView")){var s=e.display,i=s.sizer.getBoundingClientRect(),a=null,f=s.wrapper.ownerDocument;if(n.top+i.top<0?a=!0:n.bottom+i.top>(f.defaultView.innerHeight||f.documentElement.clientHeight)&&(a=!1),a!=null&&!N){var v=R("div","​",null,`position: absolute;
                         top: `+(n.top-s.viewOffset-Co(e.display))+`px;
                         height: `+(n.bottom-n.top+hi(e)+s.barHeight)+`px;
                         left: `+n.left+"px; width: "+Math.max(2,n.right-n.left)+"px;");e.display.lineSpace.appendChild(v),v.scrollIntoView(a),e.display.lineSpace.removeChild(v)}}}function xu(e,n,s,i){i==null&&(i=0);var a;!e.options.lineWrapping&&n==s&&(s=n.sticky=="before"?he(n.line,n.ch+1,"before"):n,n=n.ch?he(n.line,n.sticky=="before"?n.ch-1:n.ch,"after"):n);for(var f=0;f<5;f++){var v=!1,S=Sn(e,n),C=!s||s==n?S:Sn(e,s);a={left:Math.min(S.left,C.left),top:Math.min(S.top,C.top)-i,right:Math.max(S.left,C.left),bottom:Math.max(S.bottom,C.bottom)+i};var L=Da(e,a),K=e.doc.scrollTop,J=e.doc.scrollLeft;if(L.scrollTop!=null&&(Ss(e,L.scrollTop),Math.abs(e.doc.scrollTop-K)>1&&(v=!0)),L.scrollLeft!=null&&(Zi(e,L.scrollLeft),Math.abs(e.doc.scrollLeft-J)>1&&(v=!0)),!v)break}return a}function Ao(e,n){var s=Da(e,n);s.scrollTop!=null&&Ss(e,s.scrollTop),s.scrollLeft!=null&&Zi(e,s.scrollLeft)}function Da(e,n){var s=e.display,i=ji(e.display);n.top<0&&(n.top=0);var a=e.curOp&&e.curOp.scrollTop!=null?e.curOp.scrollTop:s.scroller.scrollTop,f=vs(e),v={};n.bottom-n.top>f&&(n.bottom=n.top+f);var S=e.doc.height+yl(s),C=n.top<i,L=n.bottom>S-i;if(n.top<a)v.scrollTop=C?0:n.top;else if(n.bottom>a+f){var K=Math.min(n.top,(L?S:n.bottom)-f);K!=a&&(v.scrollTop=K)}var J=e.options.fixedGutter?0:s.gutters.offsetWidth,le=e.curOp&&e.curOp.scrollLeft!=null?e.curOp.scrollLeft:s.scroller.scrollLeft-J,ie=ys(e)-s.gutters.offsetWidth,xe=n.right-n.left>ie;return xe&&(n.right=n.left+ie),n.left<10?v.scrollLeft=0:n.left<le?v.scrollLeft=Math.max(0,n.left+J-(xe?0:10)):n.right>ie+le-3&&(v.scrollLeft=n.right+(xe?0:10)-ie),v}function ks(e,n){n!=null&&(Io(e),e.curOp.scrollTop=(e.curOp.scrollTop==null?e.doc.scrollTop:e.curOp.scrollTop)+n)}function Gs(e){Io(e);var n=e.getCursor();e.curOp.scrollToPos={from:n,to:n,margin:e.options.cursorScrollMargin}}function Ro(e,n,s){(n!=null||s!=null)&&Io(e),n!=null&&(e.curOp.scrollLeft=n),s!=null&&(e.curOp.scrollTop=s)}function bp(e,n){Io(e),e.curOp.scrollToPos=n}function Io(e){var n=e.curOp.scrollToPos;if(n){e.curOp.scrollToPos=null;var s=Aa(e,n.from),i=Aa(e,n.to);Oo(e,s,i,n.margin)}}function Oo(e,n,s,i){var a=Da(e,{left:Math.min(n.left,s.left),top:Math.min(n.top,s.top)-i,right:Math.max(n.right,s.right),bottom:Math.max(n.bottom,s.bottom)+i});Ro(e,a.scrollLeft,a.scrollTop)}function Ss(e,n){Math.abs(e.doc.scrollTop-n)<2||(m||ns(e,{top:n}),El(e,n,!0),m&&ns(e),Vs(e,100))}function El(e,n,s){n=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,n)),!(e.display.scroller.scrollTop==n&&!s)&&(e.doc.scrollTop=n,e.display.scrollbars.setScrollTop(n),e.display.scroller.scrollTop!=n&&(e.display.scroller.scrollTop=n))}function Zi(e,n,s,i){n=Math.max(0,Math.min(n,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),!((s?n==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-n)<2)&&!i)&&(e.doc.scrollLeft=n,wu(e),e.display.scroller.scrollLeft!=n&&(e.display.scroller.scrollLeft=n),e.display.scrollbars.setScrollLeft(n))}function Ks(e){var n=e.display,s=n.gutters.offsetWidth,i=Math.round(e.doc.height+yl(e.display));return{clientHeight:n.scroller.clientHeight,viewHeight:n.wrapper.clientHeight,scrollWidth:n.scroller.scrollWidth,clientWidth:n.scroller.clientWidth,viewWidth:n.wrapper.clientWidth,barLeft:e.options.fixedGutter?s:0,docHeight:i,scrollHeight:i+hi(e)+n.barHeight,nativeBarWidth:n.nativeBarWidth,gutterWidth:s}}var es=function(e,n,s){this.cm=s;var i=this.vert=R("div",[R("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),a=this.horiz=R("div",[R("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");i.tabIndex=a.tabIndex=-1,e(i),e(a),it(i,"scroll",function(){i.clientHeight&&n(i.scrollTop,"vertical")}),it(a,"scroll",function(){a.clientWidth&&n(a.scrollLeft,"horizontal")}),this.checkedZeroWidth=!1,x&&k<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};es.prototype.update=function(e){var n=e.scrollWidth>e.clientWidth+1,s=e.scrollHeight>e.clientHeight+1,i=e.nativeBarWidth;if(s){this.vert.style.display="block",this.vert.style.bottom=n?i+"px":"0";var a=e.viewHeight-(n?i:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+a)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(n){this.horiz.style.display="block",this.horiz.style.right=s?i+"px":"0",this.horiz.style.left=e.barLeft+"px";var f=e.viewWidth-e.barLeft-(s?i:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+f)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(i==0&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:s?i:0,bottom:n?i:0}},es.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},es.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},es.prototype.zeroWidthHack=function(){var e=H&&!U?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new nt,this.disableVert=new nt},es.prototype.enableZeroWidthBar=function(e,n,s){e.style.visibility="";function i(){var a=e.getBoundingClientRect(),f=s=="vert"?document.elementFromPoint(a.right-1,(a.top+a.bottom)/2):document.elementFromPoint((a.right+a.left)/2,a.bottom-1);f!=e?e.style.visibility="hidden":n.set(1e3,i)}n.set(1e3,i)},es.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var Do=function(){};Do.prototype.update=function(){return{bottom:0,right:0}},Do.prototype.setScrollLeft=function(){},Do.prototype.setScrollTop=function(){},Do.prototype.clear=function(){};function Ys(e,n){n||(n=Ks(e));var s=e.display.barWidth,i=e.display.barHeight;$c(e,n);for(var a=0;a<4&&s!=e.display.barWidth||i!=e.display.barHeight;a++)s!=e.display.barWidth&&e.options.lineWrapping&&Oa(e),$c(e,Ks(e)),s=e.display.barWidth,i=e.display.barHeight}function $c(e,n){var s=e.display,i=s.scrollbars.update(n);s.sizer.style.paddingRight=(s.barWidth=i.right)+"px",s.sizer.style.paddingBottom=(s.barHeight=i.bottom)+"px",s.heightForcer.style.borderBottom=i.bottom+"px solid transparent",i.right&&i.bottom?(s.scrollbarFiller.style.display="block",s.scrollbarFiller.style.height=i.bottom+"px",s.scrollbarFiller.style.width=i.right+"px"):s.scrollbarFiller.style.display="",i.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(s.gutterFiller.style.display="block",s.gutterFiller.style.height=i.bottom+"px",s.gutterFiller.style.width=n.gutterWidth+"px"):s.gutterFiller.style.display=""}var Gc={native:es,null:Do};function Ll(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&Me(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new Gc[e.options.scrollbarStyle](function(n){e.display.wrapper.insertBefore(n,e.display.scrollbarFiller),it(n,"mousedown",function(){e.state.focused&&setTimeout(function(){return e.display.input.focus()},0)}),n.setAttribute("cm-not-content","true")},function(n,s){s=="horizontal"?Zi(e,n):Ss(e,n)},e),e.display.scrollbars.addClass&&q(e.display.wrapper,e.display.scrollbars.addClass)}var _s=0;function Cs(e){e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++_s,markArrays:null},Ac(e.curOp)}function ei(e){var n=e.curOp;n&&up(n,function(s){for(var i=0;i<s.ops.length;i++)s.ops[i].cm.curOp=null;Ei(s)})}function Ei(e){for(var n=e.ops,s=0;s<n.length;s++)Mo(n[s]);for(var i=0;i<n.length;i++)ts(n[i]);for(var a=0;a<n.length;a++)bu(n[a]);for(var f=0;f<n.length;f++)wp(n[f]);for(var v=0;v<n.length;v++)kp(n[v])}function Mo(e){var n=e.cm,s=n.display;tn(n),e.updateMaxLine&&Ye(n),e.mustUpdate=e.viewChanged||e.forceUpdate||e.scrollTop!=null||e.scrollToPos&&(e.scrollToPos.from.line<s.viewFrom||e.scrollToPos.to.line>=s.viewTo)||s.maxLineChanged&&n.options.lineWrapping,e.update=e.mustUpdate&&new fi(n,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function ts(e){e.updatedDisplay=e.mustUpdate&&Jn(e.cm,e.update)}function bu(e){var n=e.cm,s=n.display;e.updatedDisplay&&Oa(n),e.barMeasure=Ks(n),s.maxLineChanged&&!n.options.lineWrapping&&(e.adjustWidthTo=du(n,s.maxLine,s.maxLine.text.length).left+3,n.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(s.scroller.clientWidth,s.sizer.offsetLeft+e.adjustWidthTo+hi(n)+n.display.barWidth),e.maxScrollLeft=Math.max(0,s.sizer.offsetLeft+e.adjustWidthTo-ys(n))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=s.input.prepareSelection())}function wp(e){var n=e.cm;e.adjustWidthTo!=null&&(n.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<n.doc.scrollLeft&&Zi(n,Math.min(n.display.scroller.scrollLeft,e.maxScrollLeft),!0),n.display.maxLineChanged=!1);var s=e.focus&&e.focus==F(je(n));e.preparedSelection&&n.display.input.showSelection(e.preparedSelection,s),(e.updatedDisplay||e.startHeight!=n.doc.height)&&Ys(n,e.barMeasure),e.updatedDisplay&&Fa(n,e.barMeasure),e.selectionChanged&&$s(n),n.state.focused&&e.updateInput&&n.display.input.reset(e.typing),s&&Uc(e.cm)}function kp(e){var n=e.cm,s=n.display,i=n.doc;if(e.updatedDisplay&&yr(n,e.update),s.wheelStartX!=null&&(e.scrollTop!=null||e.scrollLeft!=null||e.scrollToPos)&&(s.wheelStartX=s.wheelStartY=null),e.scrollTop!=null&&El(n,e.scrollTop,e.forceScroll),e.scrollLeft!=null&&Zi(n,e.scrollLeft,!0,!0),e.scrollToPos){var a=xu(n,gt(i,e.scrollToPos.from),gt(i,e.scrollToPos.to),e.scrollToPos.margin);qc(n,a)}var f=e.maybeHiddenMarkers,v=e.maybeUnhiddenMarkers;if(f)for(var S=0;S<f.length;++S)f[S].lines.length||Dt(f[S],"hide");if(v)for(var C=0;C<v.length;++C)v[C].lines.length&&Dt(v[C],"unhide");s.wrapper.offsetHeight&&(i.scrollTop=n.display.scroller.scrollTop),e.changeObjs&&Dt(n,"changes",n,e.changeObjs),e.update&&e.update.finish()}function En(e,n){if(e.curOp)return n();Cs(e);try{return n()}finally{ei(e)}}function fn(e,n){return function(){if(e.curOp)return n.apply(e,arguments);Cs(e);try{return n.apply(e,arguments)}finally{ei(e)}}}function _n(e){return function(){if(this.curOp)return e.apply(this,arguments);Cs(this);try{return e.apply(this,arguments)}finally{ei(this)}}}function bn(e){return function(){var n=this.cm;if(!n||n.curOp)return e.apply(this,arguments);Cs(n);try{return e.apply(this,arguments)}finally{ei(n)}}}function Vs(e,n){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(n,Oe(Ma,e))}function Ma(e){var n=e.doc;if(!(n.highlightFrontier>=e.display.viewTo)){var s=+new Date+e.options.workTime,i=Lt(e,n.highlightFrontier),a=[];n.iter(i.line,Math.min(n.first+n.size,e.display.viewTo+500),function(f){if(i.line>=e.display.viewFrom){var v=f.styles,S=f.text.length>e.options.maxHighlightLength?mt(n.mode,i.state):null,C=Sa(e,f,i,!0);S&&(i.state=S),f.styles=C.styles;var L=f.styleClasses,K=C.classes;K?f.styleClasses=K:L&&(f.styleClasses=null);for(var J=!v||v.length!=f.styles.length||L!=K&&(!L||!K||L.bgClass!=K.bgClass||L.textClass!=K.textClass),le=0;!J&&le<v.length;++le)J=v[le]!=f.styles[le];J&&a.push(i.line),f.stateAfter=i.save(),i.nextLine()}else f.text.length<=e.options.maxHighlightLength&&_a(e,f.text,i),f.stateAfter=i.line%5==0?i.save():null,i.nextLine();if(+new Date>s)return Vs(e,e.options.workDelay),!0}),n.highlightFrontier=i.line,n.modeFrontier=Math.max(n.modeFrontier,i.line),a.length&&En(e,function(){for(var f=0;f<a.length;f++)Xi(e,a[f],"text")})}}var fi=function(e,n,s){var i=e.display;this.viewport=n,this.visible=ws(i,e.doc,n),this.editorIsHidden=!i.wrapper.offsetWidth,this.wrapperHeight=i.wrapper.clientHeight,this.wrapperWidth=i.wrapper.clientWidth,this.oldDisplayWidth=ys(e),this.force=s,this.dims=_l(e),this.events=[]};fi.prototype.signal=function(e,n){In(e,n)&&this.events.push(arguments)},fi.prototype.finish=function(){for(var e=0;e<this.events.length;e++)Dt.apply(null,this.events[e])};function tn(e){var n=e.display;!n.scrollbarsClipped&&n.scroller.offsetWidth&&(n.nativeBarWidth=n.scroller.offsetWidth-n.scroller.clientWidth,n.heightForcer.style.height=hi(e)+"px",n.sizer.style.marginBottom=-n.nativeBarWidth+"px",n.sizer.style.borderRightWidth=hi(e)+"px",n.scrollbarsClipped=!0)}function Qt(e){if(e.hasFocus())return null;var n=F(je(e));if(!n||!O(e.display.lineDiv,n))return null;var s={activeElt:n};if(window.getSelection){var i=Ne(e).getSelection();i.anchorNode&&i.extend&&O(e.display.lineDiv,i.anchorNode)&&(s.anchorNode=i.anchorNode,s.anchorOffset=i.anchorOffset,s.focusNode=i.focusNode,s.focusOffset=i.focusOffset)}return s}function Ts(e){if(!(!e||!e.activeElt||e.activeElt==F(Ue(e.activeElt)))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&O(document.body,e.anchorNode)&&O(document.body,e.focusNode))){var n=e.activeElt.ownerDocument,s=n.defaultView.getSelection(),i=n.createRange();i.setEnd(e.anchorNode,e.anchorOffset),i.collapse(!1),s.removeAllRanges(),s.addRange(i),s.extend(e.focusNode,e.focusOffset)}}function Jn(e,n){var s=e.display,i=e.doc;if(n.editorIsHidden)return Qi(e),!1;if(!n.force&&n.visible.from>=s.viewFrom&&n.visible.to<=s.viewTo&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo)&&s.renderedView==s.view&&vu(e)==0)return!1;ku(e)&&(Qi(e),n.dims=_l(e));var a=i.first+i.size,f=Math.max(n.visible.from-e.options.viewportMargin,i.first),v=Math.min(a,n.visible.to+e.options.viewportMargin);s.viewFrom<f&&f-s.viewFrom<20&&(f=Math.max(i.first,s.viewFrom)),s.viewTo>v&&s.viewTo-v<20&&(v=Math.min(a,s.viewTo)),Yn&&(f=Ea(e.doc,f),v=Fe(e.doc,v));var S=f!=s.viewFrom||v!=s.viewTo||s.lastWrapHeight!=n.wrapperHeight||s.lastWrapWidth!=n.wrapperWidth;Bc(e,f,v),s.viewOffset=de(Qe(e.doc,s.viewFrom)),e.display.mover.style.top=s.viewOffset+"px";var C=vu(e);if(!S&&C==0&&!n.force&&s.renderedView==s.view&&(s.updateLineNumbers==null||s.updateLineNumbers>=s.viewTo))return!1;var L=Qt(e);return C>4&&(s.lineDiv.style.display="none"),za(e,s.updateLineNumbers,n.dims),C>4&&(s.lineDiv.style.display=""),s.renderedView=s.view,Ts(L),ee(s.cursorDiv),ee(s.selectionDiv),s.gutters.style.height=s.sizer.style.minHeight=0,S&&(s.lastWrapHeight=n.wrapperHeight,s.lastWrapWidth=n.wrapperWidth,Vs(e,400)),s.updateLineNumbers=null,!0}function yr(e,n){for(var s=n.viewport,i=!0;;i=!1){if(!i||!e.options.lineWrapping||n.oldDisplayWidth==ys(e)){if(s&&s.top!=null&&(s={top:Math.min(e.doc.height+yl(e.display)-vs(e),s.top)}),n.visible=ws(e.display,e.doc,s),n.visible.from>=e.display.viewFrom&&n.visible.to<=e.display.viewTo)break}else i&&(n.visible=ws(e.display,e.doc,s));if(!Jn(e,n))break;Oa(e);var a=Ks(e);Zr(e),Ys(e,a),Fa(e,a),n.force=!1}n.signal(e,"update",e),(e.display.viewFrom!=e.display.reportedViewFrom||e.display.viewTo!=e.display.reportedViewTo)&&(n.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function ns(e,n){var s=new fi(e,n);if(Jn(e,s)){Oa(e),yr(e,s);var i=Ks(e);Zr(e),Ys(e,i),Fa(e,i),s.finish()}}function za(e,n,s){var i=e.display,a=e.options.lineNumbers,f=i.lineDiv,v=f.firstChild;function S(xe){var Ce=xe.nextSibling;return T&&H&&e.display.currentWheelTarget==xe?xe.style.display="none":xe.parentNode.removeChild(xe),Ce}for(var C=i.view,L=i.viewFrom,K=0;K<C.length;K++){var J=C[K];if(!J.hidden)if(!J.node||J.node.parentNode!=f){var le=hp(e,J,L,s);f.insertBefore(le,v)}else{for(;v!=J.node;)v=S(v);var ie=a&&n!=null&&n<=L&&J.lineNumber;J.changes&&(Ve(J.changes,"gutter")>-1&&(ie=!1),Rc(e,J,L,s)),ie&&(ee(J.lineNumber),J.lineNumber.appendChild(document.createTextNode(Le(e.options,L)))),v=J.node.nextSibling}L+=J.size}for(;v;)v=S(v)}function cr(e){var n=e.gutters.offsetWidth;e.sizer.style.marginLeft=n+"px",zn(e,"gutterChanged",e)}function Fa(e,n){e.display.sizer.style.minHeight=n.docHeight+"px",e.display.heightForcer.style.top=n.docHeight+"px",e.display.gutters.style.height=n.docHeight+e.display.barHeight+hi(e)+"px"}function wu(e){var n=e.display,s=n.view;if(!(!n.alignWidgets&&(!n.gutters.firstChild||!e.options.fixedGutter))){for(var i=Ia(n)-n.scroller.scrollLeft+e.doc.scrollLeft,a=n.gutters.offsetWidth,f=i+"px",v=0;v<s.length;v++)if(!s[v].hidden){e.options.fixedGutter&&(s[v].gutter&&(s[v].gutter.style.left=f),s[v].gutterBackground&&(s[v].gutterBackground.style.left=f));var S=s[v].alignable;if(S)for(var C=0;C<S.length;C++)S[C].style.left=f}e.options.fixedGutter&&(n.gutters.style.left=i+a+"px")}}function ku(e){if(!e.options.lineNumbers)return!1;var n=e.doc,s=Le(e.options,n.first+n.size-1),i=e.display;if(s.length!=i.lineNumChars){var a=i.measure.appendChild(R("div",[R("div",s)],"CodeMirror-linenumber CodeMirror-gutter-elt")),f=a.firstChild.offsetWidth,v=a.offsetWidth-f;return i.lineGutter.style.width="",i.lineNumInnerWidth=Math.max(f,i.lineGutter.offsetWidth-v)+1,i.lineNumWidth=i.lineNumInnerWidth+v,i.lineNumChars=i.lineNumInnerWidth?s.length:-1,i.lineGutter.style.width=i.lineNumWidth+"px",cr(e.display),!0}return!1}function Wa(e,n){for(var s=[],i=!1,a=0;a<e.length;a++){var f=e[a],v=null;if(typeof f!="string"&&(v=f.style,f=f.className),f=="CodeMirror-linenumbers")if(n)i=!0;else continue;s.push({className:f,style:v})}return n&&!i&&s.push({className:"CodeMirror-linenumbers",style:null}),s}function Su(e){var n=e.gutters,s=e.gutterSpecs;ee(n),e.lineGutter=null;for(var i=0;i<s.length;++i){var a=s[i],f=a.className,v=a.style,S=n.appendChild(R("div",null,"CodeMirror-gutter "+f));v&&(S.style.cssText=v),f=="CodeMirror-linenumbers"&&(e.lineGutter=S,S.style.width=(e.lineNumWidth||1)+"px")}n.style.display=s.length?"":"none",cr(e)}function Br(e){Su(e.display),ur(e),wu(e)}function Pl(e,n,s,i){var a=this;this.input=s,a.scrollbarFiller=R("div",null,"CodeMirror-scrollbar-filler"),a.scrollbarFiller.setAttribute("cm-not-content","true"),a.gutterFiller=R("div",null,"CodeMirror-gutter-filler"),a.gutterFiller.setAttribute("cm-not-content","true"),a.lineDiv=te("div",null,"CodeMirror-code"),a.selectionDiv=R("div",null,null,"position: relative; z-index: 1"),a.cursorDiv=R("div",null,"CodeMirror-cursors"),a.measure=R("div",null,"CodeMirror-measure"),a.lineMeasure=R("div",null,"CodeMirror-measure"),a.lineSpace=te("div",[a.measure,a.lineMeasure,a.selectionDiv,a.cursorDiv,a.lineDiv],null,"position: relative; outline: none");var f=te("div",[a.lineSpace],"CodeMirror-lines");a.mover=R("div",[f],null,"position: relative"),a.sizer=R("div",[a.mover],"CodeMirror-sizer"),a.sizerWidth=null,a.heightForcer=R("div",null,null,"position: absolute; height: "+zt+"px; width: 1px;"),a.gutters=R("div",null,"CodeMirror-gutters"),a.lineGutter=null,a.scroller=R("div",[a.sizer,a.heightForcer,a.gutters],"CodeMirror-scroll"),a.scroller.setAttribute("tabIndex","-1"),a.wrapper=R("div",[a.scrollbarFiller,a.gutterFiller,a.scroller],"CodeMirror"),j&&G===105&&(a.wrapper.style.clipPath="inset(0px)"),a.wrapper.setAttribute("translate","no"),x&&k<8&&(a.gutters.style.zIndex=-1,a.scroller.style.paddingRight=0),!T&&!(m&&W)&&(a.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(a.wrapper):e(a.wrapper)),a.viewFrom=a.viewTo=n.first,a.reportedViewFrom=a.reportedViewTo=n.first,a.view=[],a.renderedView=null,a.externalMeasured=null,a.viewOffset=0,a.lastWrapHeight=a.lastWrapWidth=0,a.updateLineNumbers=null,a.nativeBarWidth=a.barHeight=a.barWidth=0,a.scrollbarsClipped=!1,a.lineNumWidth=a.lineNumInnerWidth=a.lineNumChars=null,a.alignWidgets=!1,a.cachedCharWidth=a.cachedTextHeight=a.cachedPaddingH=null,a.maxLine=null,a.maxLineLength=0,a.maxLineChanged=!1,a.wheelDX=a.wheelDY=a.wheelStartX=a.wheelStartY=null,a.shift=!1,a.selForContextMenu=null,a.activeTouch=null,a.gutterSpecs=Wa(i.gutters,i.lineNumbers),Su(a),s.init(a)}var Ha=0,Li=null;x?Li=-.53:m?Li=15:j?Li=-.7:$&&(Li=-1/3);function Kc(e){var n=e.wheelDeltaX,s=e.wheelDeltaY;return n==null&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(n=e.detail),s==null&&e.detail&&e.axis==e.VERTICAL_AXIS?s=e.detail:s==null&&(s=e.wheelDelta),{x:n,y:s}}function js(e){var n=Kc(e);return n.x*=Li,n.y*=Li,n}function Js(e,n){j&&G==102&&(e.display.chromeScrollHack==null?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout(function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""},100));var s=Kc(n),i=s.x,a=s.y,f=Li;n.deltaMode===0&&(i=n.deltaX,a=n.deltaY,f=1);var v=e.display,S=v.scroller,C=S.scrollWidth>S.clientWidth,L=S.scrollHeight>S.clientHeight;if(i&&C||a&&L){if(a&&H&&T){e:for(var K=n.target,J=v.view;K!=S;K=K.parentNode)for(var le=0;le<J.length;le++)if(J[le].node==K){e.display.currentWheelTarget=K;break e}}if(i&&!m&&!B&&f!=null){a&&L&&Ss(e,Math.max(0,S.scrollTop+a*f)),Zi(e,Math.max(0,S.scrollLeft+i*f)),(!a||a&&L)&&Jt(n),v.wheelStartX=null;return}if(a&&f!=null){var ie=a*f,xe=e.doc.scrollTop,Ce=xe+v.wrapper.clientHeight;ie<0?xe=Math.max(0,xe+ie-50):Ce=Math.min(e.doc.height,Ce+ie+50),ns(e,{top:xe,bottom:Ce})}Ha<20&&n.deltaMode!==0&&(v.wheelStartX==null?(v.wheelStartX=S.scrollLeft,v.wheelStartY=S.scrollTop,v.wheelDX=i,v.wheelDY=a,setTimeout(function(){if(v.wheelStartX!=null){var Ae=S.scrollLeft-v.wheelStartX,Ee=S.scrollTop-v.wheelStartY,He=Ee&&v.wheelDY&&Ee/v.wheelDY||Ae&&v.wheelDX&&Ae/v.wheelDX;v.wheelStartX=v.wheelStartY=null,He&&(Li=(Li*Ha+He)/(Ha+1),++Ha)}},200)):(v.wheelDX+=i,v.wheelDY+=a))}}var Xn=function(e,n){this.ranges=e,this.primIndex=n};Xn.prototype.primary=function(){return this.ranges[this.primIndex]},Xn.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var n=0;n<this.ranges.length;n++){var s=this.ranges[n],i=e.ranges[n];if(!Tt(s.anchor,i.anchor)||!Tt(s.head,i.head))return!1}return!0},Xn.prototype.deepCopy=function(){for(var e=[],n=0;n<this.ranges.length;n++)e[n]=new Pt(Ut(this.ranges[n].anchor),Ut(this.ranges[n].head));return new Xn(e,this.primIndex)},Xn.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},Xn.prototype.contains=function(e,n){n||(n=e);for(var s=0;s<this.ranges.length;s++){var i=this.ranges[s];if(qe(n,i.from())>=0&&qe(e,i.to())<=0)return s}return-1};var Pt=function(e,n){this.anchor=e,this.head=n};Pt.prototype.from=function(){return Wr(this.anchor,this.head)},Pt.prototype.to=function(){return hn(this.anchor,this.head)},Pt.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch};function Lr(e,n,s){var i=e&&e.options.selectionsMayTouch,a=n[s];n.sort(function(le,ie){return qe(le.from(),ie.from())}),s=Ve(n,a);for(var f=1;f<n.length;f++){var v=n[f],S=n[f-1],C=qe(S.to(),v.from());if(i&&!v.empty()?C>0:C>=0){var L=Wr(S.from(),v.from()),K=hn(S.to(),v.to()),J=S.empty()?v.from()==v.head:S.from()==S.head;f<=s&&--s,n.splice(--f,2,new Pt(J?K:L,J?L:K))}}return new Xn(n,s)}function Fn(e,n){return new Xn([new Pt(e,n||e)],0)}function Wn(e){return e.text?he(e.from.line+e.text.length-1,We(e.text).length+(e.text.length==1?e.from.ch:0)):e.to}function Ns(e,n){if(qe(e,n.from)<0)return e;if(qe(e,n.to)<=0)return Wn(n);var s=e.line+n.text.length-(n.to.line-n.from.line)-1,i=e.ch;return e.line==n.to.line&&(i+=Wn(n).ch-n.to.ch),he(s,i)}function mi(e,n){for(var s=[],i=0;i<e.sel.ranges.length;i++){var a=e.sel.ranges[i];s.push(new Pt(Ns(a.anchor,n),Ns(a.head,n)))}return Lr(e.cm,s,e.sel.primIndex)}function Pi(e,n,s){return e.line==n.line?he(s.line,e.ch-n.ch+s.ch):he(s.line+(e.line-n.line),e.ch)}function Xs(e,n,s){for(var i=[],a=he(e.first,0),f=a,v=0;v<n.length;v++){var S=n[v],C=Pi(S.from,a,f),L=Pi(Wn(S),a,f);if(a=S.to,f=L,s=="around"){var K=e.sel.ranges[v],J=qe(K.head,K.anchor)<0;i[v]=new Pt(J?L:C,J?C:L)}else i[v]=new Pt(C,C)}return new Xn(i,e.sel.primIndex)}function Al(e){e.doc.mode=jr(e.options,e.doc.modeOption),Qs(e)}function Qs(e){e.doc.iter(function(n){n.stateAfter&&(n.stateAfter=null),n.styles&&(n.styles=null)}),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,Vs(e,100),e.state.modeGen++,e.curOp&&ur(e)}function Rl(e,n){return n.from.ch==0&&n.to.ch==0&&We(n.text)==""&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function vr(e,n,s,i){function a(He){return s?s[He]:null}function f(He,ze,Je){ft(He,ze,Je,i),zn(He,"change",He,n)}function v(He,ze){for(var Je=[],ct=He;ct<ze;++ct)Je.push(new rt(L[ct],a(ct),i));return Je}var S=n.from,C=n.to,L=n.text,K=Qe(e,S.line),J=Qe(e,C.line),le=We(L),ie=a(L.length-1),xe=C.line-S.line;if(n.full)e.insert(0,v(0,L.length)),e.remove(L.length,e.size-L.length);else if(Rl(e,n)){var Ce=v(0,L.length-1);f(J,J.text,ie),xe&&e.remove(S.line,xe),Ce.length&&e.insert(S.line,Ce)}else if(K==J)if(L.length==1)f(K,K.text.slice(0,S.ch)+le+K.text.slice(C.ch),ie);else{var Ae=v(1,L.length-1);Ae.push(new rt(le+K.text.slice(C.ch),ie,i)),f(K,K.text.slice(0,S.ch)+L[0],a(0)),e.insert(S.line+1,Ae)}else if(L.length==1)f(K,K.text.slice(0,S.ch)+L[0]+J.text.slice(C.ch),a(0)),e.remove(S.line+1,xe);else{f(K,K.text.slice(0,S.ch)+L[0],a(0)),f(J,le+J.text.slice(C.ch),ie);var Ee=v(1,L.length-1);xe>1&&e.remove(S.line+1,xe-1),e.insert(S.line+1,Ee)}zn(e,"change",e,n)}function Ln(e,n,s){function i(a,f,v){if(a.linked)for(var S=0;S<a.linked.length;++S){var C=a.linked[S];if(C.doc!=f){var L=v&&C.sharedHist;s&&!L||(n(C.doc,L),i(C.doc,a,L))}}}i(e,null,!0)}function nn(e,n){if(n.cm)throw new Error("This document is already in use.");e.doc=n,n.cm=e,No(e),Al(e),ti(e),e.options.direction=n.direction,e.options.lineWrapping||Ye(e),e.options.mode=n.modeOption,ur(e)}function ti(e){(e.doc.direction=="rtl"?q:Me)(e.display.lineDiv,"CodeMirror-rtl")}function Yc(e){En(e,function(){ti(e),ur(e)})}function zo(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function Fo(e,n){var s={from:Ut(n.from),to:Wn(n),text:Nr(e,n.from,n.to)};return Xc(e,s,n.from.line,n.to.line+1),Ln(e,function(i){return Xc(i,s,n.from.line,n.to.line+1)},!0),s}function Il(e){for(;e.length;){var n=We(e);if(n.ranges)e.pop();else break}}function Vc(e,n){if(n)return Il(e.done),We(e.done);if(e.done.length&&!We(e.done).ranges)return We(e.done);if(e.done.length>1&&!e.done[e.done.length-2].ranges)return e.done.pop(),We(e.done)}function Wo(e,n,s,i){var a=e.history;a.undone.length=0;var f=+new Date,v,S;if((a.lastOp==i||a.lastOrigin==n.origin&&n.origin&&(n.origin.charAt(0)=="+"&&a.lastModTime>f-(e.cm?e.cm.options.historyEventDelay:500)||n.origin.charAt(0)=="*"))&&(v=Vc(a,a.lastOp==i)))S=We(v.changes),qe(n.from,n.to)==0&&qe(n.from,S.to)==0?S.to=Wn(n):v.changes.push(Fo(e,n));else{var C=We(a.done);for((!C||!C.ranges)&&Ua(e.sel,a.done),v={changes:[Fo(e,n)],generation:a.generation},a.done.push(v);a.done.length>a.undoDepth;)a.done.shift(),a.done[0].ranges||a.done.shift()}a.done.push(s),a.generation=++a.maxGeneration,a.lastModTime=a.lastSelTime=f,a.lastOp=a.lastSelOp=i,a.lastOrigin=a.lastSelOrigin=n.origin,S||Dt(e,"historyAdded")}function Jc(e,n,s,i){var a=n.charAt(0);return a=="*"||a=="+"&&s.ranges.length==i.ranges.length&&s.somethingSelected()==i.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}function Ba(e,n,s,i){var a=e.history,f=i&&i.origin;s==a.lastSelOp||f&&a.lastSelOrigin==f&&(a.lastModTime==a.lastSelTime&&a.lastOrigin==f||Jc(e,f,We(a.done),n))?a.done[a.done.length-1]=n:Ua(n,a.done),a.lastSelTime=+new Date,a.lastSelOrigin=f,a.lastSelOp=s,i&&i.clearRedo!==!1&&Il(a.undone)}function Ua(e,n){var s=We(n);s&&s.ranges&&s.equals(e)||n.push(e)}function Xc(e,n,s,i){var a=n["spans_"+e.id],f=0;e.iter(Math.max(e.first,s),Math.min(e.first+e.size,i),function(v){v.markedSpans&&((a||(a=n["spans_"+e.id]={}))[f]=v.markedSpans),++f})}function Ho(e){if(!e)return null;for(var n,s=0;s<e.length;++s)e[s].marker.explicitlyCleared?n||(n=e.slice(0,s)):n&&n.push(e[s]);return n?n.length?n:null:e}function Ol(e,n){var s=n["spans_"+e.id];if(!s)return null;for(var i=[],a=0;a<n.text.length;++a)i.push(Ho(s[a]));return i}function _u(e,n){var s=Ol(e,n),i=fs(e,n);if(!s)return i;if(!i)return s;for(var a=0;a<s.length;++a){var f=s[a],v=i[a];if(f&&v)e:for(var S=0;S<v.length;++S){for(var C=v[S],L=0;L<f.length;++L)if(f[L].marker==C.marker)continue e;f.push(C)}else v&&(s[a]=v)}return s}function Zs(e,n,s){for(var i=[],a=0;a<e.length;++a){var f=e[a];if(f.ranges){i.push(s?Xn.prototype.deepCopy.call(f):f);continue}var v=f.changes,S=[];i.push({changes:S});for(var C=0;C<v.length;++C){var L=v[C],K=void 0;if(S.push({from:L.from,to:L.to,text:L.text}),n)for(var J in L)(K=J.match(/^spans_(\d+)$/))&&Ve(n,Number(K[1]))>-1&&(We(S)[J]=L[J],delete L[J])}}return i}function Es(e,n,s,i){if(i){var a=e.anchor;if(s){var f=qe(n,a)<0;f!=qe(s,a)<0?(a=n,n=s):f!=qe(n,s)<0&&(n=s)}return new Pt(a,n)}else return new Pt(s||n,n)}function Bo(e,n,s,i,a){a==null&&(a=e.cm&&(e.cm.display.shift||e.extend)),Hn(e,new Xn([Es(e.sel.primary(),n,s,a)],0),i)}function Uo(e,n,s){for(var i=[],a=e.cm&&(e.cm.display.shift||e.extend),f=0;f<e.sel.ranges.length;f++)i[f]=Es(e.sel.ranges[f],n[f],null,a);var v=Lr(e.cm,i,e.sel.primIndex);Hn(e,v,s)}function qa(e,n,s,i){var a=e.sel.ranges.slice(0);a[n]=s,Hn(e,Lr(e.cm,a,e.sel.primIndex),i)}function ea(e,n,s,i){Hn(e,Fn(n,s),i)}function Cu(e,n,s){var i={ranges:n.ranges,update:function(a){this.ranges=[];for(var f=0;f<a.length;f++)this.ranges[f]=new Pt(gt(e,a[f].anchor),gt(e,a[f].head))},origin:s&&s.origin};return Dt(e,"beforeSelectionChange",e,i),e.cm&&Dt(e.cm,"beforeSelectionChange",e.cm,i),i.ranges!=n.ranges?Lr(e.cm,i.ranges,i.ranges.length-1):n}function Dl(e,n,s){var i=e.history.done,a=We(i);a&&a.ranges?(i[i.length-1]=n,$a(e,n,s)):Hn(e,n,s)}function Hn(e,n,s){$a(e,n,s),Ba(e,e.sel,e.cm?e.cm.curOp.id:NaN,s)}function $a(e,n,s){(In(e,"beforeSelectionChange")||e.cm&&In(e.cm,"beforeSelectionChange"))&&(n=Cu(e,n,s));var i=s&&s.bias||(qe(n.primary().head,e.sel.primary().head)<0?-1:1);ta(e,Ls(e,n,i,!0)),!(s&&s.scroll===!1)&&e.cm&&e.cm.getOption("readOnly")!="nocursor"&&Gs(e.cm)}function ta(e,n){n.equals(e.sel)||(e.sel=n,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,er(e.cm)),zn(e,"cursorActivity",e))}function Ur(e){ta(e,Ls(e,e.sel,null,!1))}function Ls(e,n,s,i){for(var a,f=0;f<n.ranges.length;f++){var v=n.ranges[f],S=n.ranges.length==e.sel.ranges.length&&e.sel.ranges[f],C=qo(e,v.anchor,S&&S.anchor,s,i),L=v.head==v.anchor?C:qo(e,v.head,S&&S.head,s,i);(a||C!=v.anchor||L!=v.head)&&(a||(a=n.ranges.slice(0,f)),a[f]=new Pt(C,L))}return a?Lr(e.cm,a,n.primIndex):n}function Ps(e,n,s,i,a){var f=Qe(e,n.line);if(f.markedSpans)for(var v=0;v<f.markedSpans.length;++v){var S=f.markedSpans[v],C=S.marker,L="selectLeft"in C?!C.selectLeft:C.inclusiveLeft,K="selectRight"in C?!C.selectRight:C.inclusiveRight;if((S.from==null||(L?S.from<=n.ch:S.from<n.ch))&&(S.to==null||(K?S.to>=n.ch:S.to>n.ch))){if(a&&(Dt(C,"beforeCursorEnter"),C.explicitlyCleared))if(f.markedSpans){--v;continue}else break;if(!C.atomic)continue;if(s){var J=C.find(i<0?1:-1),le=void 0;if((i<0?K:L)&&(J=Ai(e,J,-i,J&&J.line==n.line?f:null)),J&&J.line==n.line&&(le=qe(J,s))&&(i<0?le<0:le>0))return Ps(e,J,n,i,a)}var ie=C.find(i<0?-1:1);return(i<0?L:K)&&(ie=Ai(e,ie,i,ie.line==n.line?f:null)),ie?Ps(e,ie,n,i,a):null}}return n}function qo(e,n,s,i,a){var f=i||1,v=Ps(e,n,s,f,a)||!a&&Ps(e,n,s,f,!0)||Ps(e,n,s,-f,a)||!a&&Ps(e,n,s,-f,!0);return v||(e.cantEdit=!0,he(e.first,0))}function Ai(e,n,s,i){return s<0&&n.ch==0?n.line>e.first?gt(e,he(n.line-1)):null:s>0&&n.ch==(i||Qe(e,n.line)).text.length?n.line<e.first+e.size-1?he(n.line+1,0):null:new he(n.line,n.ch+s)}function rs(e){e.setSelection(he(e.firstLine(),0),he(e.lastLine()),Bt)}function Ml(e,n,s){var i={canceled:!1,from:n.from,to:n.to,text:n.text,origin:n.origin,cancel:function(){return i.canceled=!0}};return s&&(i.update=function(a,f,v,S){a&&(i.from=gt(e,a)),f&&(i.to=gt(e,f)),v&&(i.text=v),S!==void 0&&(i.origin=S)}),Dt(e,"beforeChange",e,i),e.cm&&Dt(e.cm,"beforeChange",e.cm,i),i.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:i.from,to:i.to,text:i.text,origin:i.origin}}function na(e,n,s){if(e.cm){if(!e.cm.curOp)return fn(e.cm,na)(e,n,s);if(e.cm.state.suppressEdits)return}if(!((In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"))&&(n=Ml(e,n,!0),!n))){var i=ui&&!s&&iu(e,n.from,n.to);if(i)for(var a=i.length-1;a>=0;--a)Ri(e,{from:i[a].from,to:i[a].to,text:a?[""]:n.text,origin:n.origin});else Ri(e,n)}}function Ri(e,n){if(!(n.text.length==1&&n.text[0]==""&&qe(n.from,n.to)==0)){var s=mi(e,n);Wo(e,n,s,e.cm?e.cm.curOp.id:NaN),Ga(e,n,s,fs(e,n));var i=[];Ln(e,function(a,f){!f&&Ve(i,a.history)==-1&&(Ya(a.history,n),i.push(a.history)),Ga(a,n,null,fs(a,n))})}}function gi(e,n,s){var i=e.cm&&e.cm.state.suppressEdits;if(!(i&&!s)){for(var a=e.history,f,v=e.sel,S=n=="undo"?a.done:a.undone,C=n=="undo"?a.undone:a.done,L=0;L<S.length&&(f=S[L],!(s?f.ranges&&!f.equals(e.sel):!f.ranges));L++);if(L!=S.length){for(a.lastOrigin=a.lastSelOrigin=null;;)if(f=S.pop(),f.ranges){if(Ua(f,C),s&&!f.equals(e.sel)){Hn(e,f,{clearRedo:!1});return}v=f}else if(i){S.push(f);return}else break;var K=[];Ua(v,C),C.push({changes:K,generation:a.generation}),a.generation=f.generation||++a.maxGeneration;for(var J=In(e,"beforeChange")||e.cm&&In(e.cm,"beforeChange"),le=function(Ce){var Ae=f.changes[Ce];if(Ae.origin=n,J&&!Ml(e,Ae,!1))return S.length=0,{};K.push(Fo(e,Ae));var Ee=Ce?mi(e,Ae):We(S);Ga(e,Ae,Ee,_u(e,Ae)),!Ce&&e.cm&&e.cm.scrollIntoView({from:Ae.from,to:Wn(Ae)});var He=[];Ln(e,function(ze,Je){!Je&&Ve(He,ze.history)==-1&&(Ya(ze.history,Ae),He.push(ze.history)),Ga(ze,Ae,null,_u(ze,Ae))})},ie=f.changes.length-1;ie>=0;--ie){var xe=le(ie);if(xe)return xe.v}}}}function $o(e,n){if(n!=0&&(e.first+=n,e.sel=new Xn(Ke(e.sel.ranges,function(a){return new Pt(he(a.anchor.line+n,a.anchor.ch),he(a.head.line+n,a.head.ch))}),e.sel.primIndex),e.cm)){ur(e.cm,e.first,e.first-n,n);for(var s=e.cm.display,i=s.viewFrom;i<s.viewTo;i++)Xi(e.cm,i,"gutter")}}function Ga(e,n,s,i){if(e.cm&&!e.cm.curOp)return fn(e.cm,Ga)(e,n,s,i);if(n.to.line<e.first){$o(e,n.text.length-1-(n.to.line-n.from.line));return}if(!(n.from.line>e.lastLine())){if(n.from.line<e.first){var a=n.text.length-1-(e.first-n.from.line);$o(e,a),n={from:he(e.first,0),to:he(n.to.line+a,n.to.ch),text:[We(n.text)],origin:n.origin}}var f=e.lastLine();n.to.line>f&&(n={from:n.from,to:he(f,Qe(e,f).text.length),text:[n.text[0]],origin:n.origin}),n.removed=Nr(e,n.from,n.to),s||(s=mi(e,n)),e.cm?zl(e.cm,n,i):vr(e,n,i),$a(e,s,Bt),e.cantEdit&&qo(e,he(e.firstLine(),0))&&(e.cantEdit=!1)}}function zl(e,n,s){var i=e.doc,a=e.display,f=n.from,v=n.to,S=!1,C=f.line;e.options.lineWrapping||(C=P(xn(Qe(i,f.line))),i.iter(C,v.line+1,function(ie){if(ie==a.maxLine)return S=!0,!0})),i.sel.contains(n.from,n.to)>-1&&er(e),vr(i,n,s,qs(e)),e.options.lineWrapping||(i.iter(C,f.line+n.text.length,function(ie){var xe=_e(ie);xe>a.maxLineLength&&(a.maxLine=ie,a.maxLineLength=xe,a.maxLineChanged=!0,S=!1)}),S&&(e.curOp.updateMaxLine=!0)),Jr(i,f.line),Vs(e,400);var L=n.text.length-(v.line-f.line)-1;n.full?ur(e):f.line==v.line&&n.text.length==1&&!Rl(e.doc,n)?Xi(e,f.line,"text"):ur(e,f.line,v.line+1,L);var K=In(e,"changes"),J=In(e,"change");if(J||K){var le={from:f,to:v,text:n.text,removed:n.removed,origin:n.origin};J&&zn(e,"change",e,le),K&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(le)}e.display.selForContextMenu=null}function ra(e,n,s,i,a){var f;i||(i=s),qe(i,s)<0&&(f=[i,s],s=f[0],i=f[1]),typeof n=="string"&&(n=e.splitLines(n)),na(e,{from:s,to:i,text:n,origin:a})}function Ka(e,n,s,i){s<e.line?e.line+=i:n<e.line&&(e.line=n,e.ch=0)}function yi(e,n,s,i){for(var a=0;a<e.length;++a){var f=e[a],v=!0;if(f.ranges){f.copied||(f=e[a]=f.deepCopy(),f.copied=!0);for(var S=0;S<f.ranges.length;S++)Ka(f.ranges[S].anchor,n,s,i),Ka(f.ranges[S].head,n,s,i);continue}for(var C=0;C<f.changes.length;++C){var L=f.changes[C];if(s<L.from.line)L.from=he(L.from.line+i,L.from.ch),L.to=he(L.to.line+i,L.to.ch);else if(n<=L.to.line){v=!1;break}}v||(e.splice(0,a+1),a=0)}}function Ya(e,n){var s=n.from.line,i=n.to.line,a=n.text.length-(i-s)-1;yi(e.done,s,i,a),yi(e.undone,s,i,a)}function is(e,n,s,i){var a=n,f=n;return typeof n=="number"?f=Qe(e,cs(e,n)):a=P(n),a==null?null:(i(f,a)&&e.cm&&Xi(e.cm,a,s),f)}function vi(e){this.lines=e,this.parent=null;for(var n=0,s=0;s<e.length;++s)e[s].parent=this,n+=e[s].height;this.height=n}vi.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,n){for(var s=e,i=e+n;s<i;++s){var a=this.lines[s];this.height-=a.height,Ft(a),zn(a,"delete")}this.lines.splice(e,n)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,n,s){this.height+=s,this.lines=this.lines.slice(0,e).concat(n).concat(this.lines.slice(e));for(var i=0;i<n.length;++i)n[i].parent=this},iterN:function(e,n,s){for(var i=e+n;e<i;++e)if(s(this.lines[e]))return!0}};function ia(e){this.children=e;for(var n=0,s=0,i=0;i<e.length;++i){var a=e[i];n+=a.chunkSize(),s+=a.height,a.parent=this}this.size=n,this.height=s,this.parent=null}ia.prototype={chunkSize:function(){return this.size},removeInner:function(e,n){this.size-=n;for(var s=0;s<this.children.length;++s){var i=this.children[s],a=i.chunkSize();if(e<a){var f=Math.min(n,a-e),v=i.height;if(i.removeInner(e,f),this.height-=v-i.height,a==f&&(this.children.splice(s--,1),i.parent=null),(n-=f)==0)break;e=0}else e-=a}if(this.size-n<25&&(this.children.length>1||!(this.children[0]instanceof vi))){var S=[];this.collapse(S),this.children=[new vi(S)],this.children[0].parent=this}},collapse:function(e){for(var n=0;n<this.children.length;++n)this.children[n].collapse(e)},insertInner:function(e,n,s){this.size+=n.length,this.height+=s;for(var i=0;i<this.children.length;++i){var a=this.children[i],f=a.chunkSize();if(e<=f){if(a.insertInner(e,n,s),a.lines&&a.lines.length>50){for(var v=a.lines.length%25+25,S=v;S<a.lines.length;){var C=new vi(a.lines.slice(S,S+=25));a.height-=C.height,this.children.splice(++i,0,C),C.parent=this}a.lines=a.lines.slice(0,v),this.maybeSpill()}break}e-=f}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var n=e.children.splice(e.children.length-5,5),s=new ia(n);if(e.parent){e.size-=s.size,e.height-=s.height;var a=Ve(e.parent.children,e);e.parent.children.splice(a+1,0,s)}else{var i=new ia(e.children);i.parent=e,e.children=[i,s],e=i}s.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,n,s){for(var i=0;i<this.children.length;++i){var a=this.children[i],f=a.chunkSize();if(e<f){var v=Math.min(n,f-e);if(a.iterN(e,v,s))return!0;if((n-=v)==0)break;e=0}else e-=f}}};var Ii=function(e,n,s){if(s)for(var i in s)s.hasOwnProperty(i)&&(this[i]=s[i]);this.doc=e,this.node=n};Ii.prototype.clear=function(){var e=this.doc.cm,n=this.line.widgets,s=this.line,i=P(s);if(!(i==null||!n)){for(var a=0;a<n.length;++a)n[a]==this&&n.splice(a--,1);n.length||(s.widgets=null);var f=Yi(this);Mn(s,Math.max(0,s.height-f)),e&&(En(e,function(){Tu(e,s,-f),Xi(e,i,"widget")}),zn(e,"lineWidgetCleared",e,this,i))}},Ii.prototype.changed=function(){var e=this,n=this.height,s=this.doc.cm,i=this.line;this.height=null;var a=Yi(this)-n;a&&(D(this.doc,i)||Mn(i,i.height+a),s&&En(s,function(){s.curOp.forceUpdate=!0,Tu(s,i,a),zn(s,"lineWidgetChanged",s,e,P(i))}))},yn(Ii);function Tu(e,n,s){de(n)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&ks(e,s)}function ju(e,n,s,i){var a=new Ii(e,s,i),f=e.cm;return f&&a.noHScroll&&(f.display.alignWidgets=!0),is(e,n,"widget",function(v){var S=v.widgets||(v.widgets=[]);if(a.insertAt==null?S.push(a):S.splice(Math.min(S.length,Math.max(0,a.insertAt)),0,a),a.line=v,f&&!D(e,v)){var C=de(v)<e.scrollTop;Mn(v,v.height+Yi(a)),C&&ks(f,a.height),f.curOp.forceUpdate=!0}return!0}),f&&zn(f,"lineWidgetAdded",f,a,typeof n=="number"?n:P(n)),a}var un=0,xi=function(e,n){this.lines=[],this.type=n,this.doc=e,this.id=++un};xi.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,n=e&&!e.curOp;if(n&&Cs(e),In(this,"clear")){var s=this.find();s&&zn(this,"clear",s.from,s.to)}for(var i=null,a=null,f=0;f<this.lines.length;++f){var v=this.lines[f],S=hs(v.markedSpans,this);e&&!this.collapsed?Xi(e,P(v),"text"):e&&(S.to!=null&&(a=P(v)),S.from!=null&&(i=P(v))),v.markedSpans=$i(v.markedSpans,S),S.from==null&&this.collapsed&&!D(this.doc,v)&&e&&Mn(v,ji(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var C=0;C<this.lines.length;++C){var L=xn(this.lines[C]),K=_e(L);K>e.display.maxLineLength&&(e.display.maxLine=L,e.display.maxLineLength=K,e.display.maxLineChanged=!0)}i!=null&&e&&this.collapsed&&ur(e,i,a+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&Ur(e.doc)),e&&zn(e,"markerCleared",e,this,i,a),n&&ei(e),this.parent&&this.parent.clear()}},xi.prototype.find=function(e,n){e==null&&this.type=="bookmark"&&(e=1);for(var s,i,a=0;a<this.lines.length;++a){var f=this.lines[a],v=hs(f.markedSpans,this);if(v.from!=null&&(s=he(n?f:P(f),v.from),e==-1))return s;if(v.to!=null&&(i=he(n?f:P(f),v.to),e==1))return i}return s&&{from:s,to:i}},xi.prototype.changed=function(){var e=this,n=this.find(-1,!0),s=this,i=this.doc.cm;!n||!i||En(i,function(){var a=n.line,f=P(n.line),v=vl(i,f);if(v&&(xl(v),i.curOp.selectionChanged=i.curOp.forceUpdate=!0),i.curOp.updateMaxLine=!0,!D(s.doc,a)&&s.height!=null){var S=s.height;s.height=null;var C=Yi(s)-S;C&&Mn(a,a.height+C)}zn(i,"markerChanged",i,e)})},xi.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(!n.maybeHiddenMarkers||Ve(n.maybeHiddenMarkers,this)==-1)&&(n.maybeUnhiddenMarkers||(n.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},xi.prototype.detachLine=function(e){if(this.lines.splice(Ve(this.lines,e),1),!this.lines.length&&this.doc.cm){var n=this.doc.cm.curOp;(n.maybeHiddenMarkers||(n.maybeHiddenMarkers=[])).push(this)}},yn(xi);function As(e,n,s,i,a){if(i&&i.shared)return Fl(e,n,s,i,a);if(e.cm&&!e.cm.curOp)return fn(e.cm,As)(e,n,s,i,a);var f=new xi(e,a),v=qe(n,s);if(i&&$e(i,f,!1),v>0||v==0&&f.clearWhenEmpty!==!1)return f;if(f.replacedWith&&(f.collapsed=!0,f.widgetNode=te("span",[f.replacedWith],"CodeMirror-widget"),i.handleMouseEvents||f.widgetNode.setAttribute("cm-ignore-events","true"),i.insertLeft&&(f.widgetNode.insertLeft=!0)),f.collapsed){if(ko(e,n.line,n,s,f)||n.line!=s.line&&ko(e,s.line,n,s,f))throw new Error("Inserting collapsed marker partially overlapping an existing one");qi()}f.addToHistory&&Wo(e,{from:n,to:s,origin:"markText"},e.sel,NaN);var S=n.line,C=e.cm,L;if(e.iter(S,s.line+1,function(J){C&&f.collapsed&&!C.options.lineWrapping&&xn(J)==C.display.maxLine&&(L=!0),f.collapsed&&S!=n.line&&Mn(J,0),ci(J,new ar(f,S==n.line?n.ch:null,S==s.line?s.ch:null),e.cm&&e.cm.curOp),++S}),f.collapsed&&e.iter(n.line,s.line+1,function(J){D(e,J)&&Mn(J,0)}),f.clearOnEnter&&it(f,"beforeCursorEnter",function(){return f.clear()}),f.readOnly&&(Hs(),(e.history.done.length||e.history.undone.length)&&e.clearHistory()),f.collapsed&&(f.id=++un,f.atomic=!0),C){if(L&&(C.curOp.updateMaxLine=!0),f.collapsed)ur(C,n.line,s.line+1);else if(f.className||f.startStyle||f.endStyle||f.css||f.attributes||f.title)for(var K=n.line;K<=s.line;K++)Xi(C,K,"text");f.atomic&&Ur(C.doc),zn(C,"markerAdded",C,f)}return f}var sa=function(e,n){this.markers=e,this.primary=n;for(var s=0;s<e.length;++s)e[s].parent=this};sa.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();zn(this,"clear")}},sa.prototype.find=function(e,n){return this.primary.find(e,n)},yn(sa);function Fl(e,n,s,i,a){i=$e(i),i.shared=!1;var f=[As(e,n,s,i,a)],v=f[0],S=i.widgetNode;return Ln(e,function(C){S&&(i.widgetNode=S.cloneNode(!0)),f.push(As(C,gt(C,n),gt(C,s),i,a));for(var L=0;L<C.linked.length;++L)if(C.linked[L].isParent)return;v=We(f)}),new sa(f,v)}function Wl(e){return e.findMarks(he(e.first,0),e.clipPos(he(e.lastLine())),function(n){return n.parent})}function aa(e,n){for(var s=0;s<n.length;s++){var i=n[s],a=i.find(),f=e.clipPos(a.from),v=e.clipPos(a.to);if(qe(f,v)){var S=As(e,f,v,i.primary,i.primary.type);i.markers.push(S),S.parent=i}}}function mn(e){for(var n=function(i){var a=e[i],f=[a.primary.doc];Ln(a.primary.doc,function(C){return f.push(C)});for(var v=0;v<a.markers.length;v++){var S=a.markers[v];Ve(f,S.doc)==-1&&(S.parent=null,a.markers.splice(v--,1))}},s=0;s<e.length;s++)n(s)}var Bn=0,At=function(e,n,s,i,a){if(!(this instanceof At))return new At(e,n,s,i,a);s==null&&(s=0),ia.call(this,[new vi([new rt("",null)])]),this.first=s,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=s;var f=he(s,0);this.sel=Fn(f),this.history=new zo(null),this.id=++Bn,this.modeOption=n,this.lineSep=i,this.direction=a=="rtl"?"rtl":"ltr",this.extend=!1,typeof e=="string"&&(e=this.splitLines(e)),vr(this,{from:f,to:f,text:e}),Hn(this,Fn(f),Bt)};At.prototype=ge(ia.prototype,{constructor:At,iter:function(e,n,s){s?this.iterN(e-this.first,n-e,s):this.iterN(this.first,this.first+this.size,e)},insert:function(e,n){for(var s=0,i=0;i<n.length;++i)s+=n[i].height;this.insertInner(e-this.first,n,s)},remove:function(e,n){this.removeInner(e-this.first,n)},getValue:function(e){var n=Hi(this,this.first,this.first+this.size);return e===!1?n:n.join(e||this.lineSeparator())},setValue:bn(function(e){var n=he(this.first,0),s=this.first+this.size-1;na(this,{from:n,to:he(s,Qe(this,s).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Ro(this.cm,0,0),Hn(this,Fn(n),Bt)}),replaceRange:function(e,n,s,i){n=gt(this,n),s=s?gt(this,s):n,ra(this,e,n,s,i)},getRange:function(e,n,s){var i=Nr(this,gt(this,e),gt(this,n));return s===!1?i:s===""?i.join(""):i.join(s||this.lineSeparator())},getLine:function(e){var n=this.getLineHandle(e);return n&&n.text},getLineHandle:function(e){if(be(this,e))return Qe(this,e)},getLineNumber:function(e){return P(e)},getLineHandleVisualStart:function(e){return typeof e=="number"&&(e=Qe(this,e)),xn(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return gt(this,e)},getCursor:function(e){var n=this.sel.primary(),s;return e==null||e=="head"?s=n.head:e=="anchor"?s=n.anchor:e=="end"||e=="to"||e===!1?s=n.to():s=n.from(),s},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:bn(function(e,n,s){ea(this,gt(this,typeof e=="number"?he(e,n||0):e),null,s)}),setSelection:bn(function(e,n,s){ea(this,gt(this,e),gt(this,n||e),s)}),extendSelection:bn(function(e,n,s){Bo(this,gt(this,e),n&&gt(this,n),s)}),extendSelections:bn(function(e,n){Uo(this,yo(this,e),n)}),extendSelectionsBy:bn(function(e,n){var s=Ke(this.sel.ranges,e);Uo(this,yo(this,s),n)}),setSelections:bn(function(e,n,s){if(e.length){for(var i=[],a=0;a<e.length;a++)i[a]=new Pt(gt(this,e[a].anchor),gt(this,e[a].head||e[a].anchor));n==null&&(n=Math.min(e.length-1,this.sel.primIndex)),Hn(this,Lr(this.cm,i,n),s)}}),addSelection:bn(function(e,n,s){var i=this.sel.ranges.slice(0);i.push(new Pt(gt(this,e),gt(this,n||e))),Hn(this,Lr(this.cm,i,i.length-1),s)}),getSelection:function(e){for(var n=this.sel.ranges,s,i=0;i<n.length;i++){var a=Nr(this,n[i].from(),n[i].to());s=s?s.concat(a):a}return e===!1?s:s.join(e||this.lineSeparator())},getSelections:function(e){for(var n=[],s=this.sel.ranges,i=0;i<s.length;i++){var a=Nr(this,s[i].from(),s[i].to());e!==!1&&(a=a.join(e||this.lineSeparator())),n[i]=a}return n},replaceSelection:function(e,n,s){for(var i=[],a=0;a<this.sel.ranges.length;a++)i[a]=e;this.replaceSelections(i,n,s||"+input")},replaceSelections:bn(function(e,n,s){for(var i=[],a=this.sel,f=0;f<a.ranges.length;f++){var v=a.ranges[f];i[f]={from:v.from(),to:v.to(),text:this.splitLines(e[f]),origin:s}}for(var S=n&&n!="end"&&Xs(this,i,n),C=i.length-1;C>=0;C--)na(this,i[C]);S?Dl(this,S):this.cm&&Gs(this.cm)}),undo:bn(function(){gi(this,"undo")}),redo:bn(function(){gi(this,"redo")}),undoSelection:bn(function(){gi(this,"undo",!0)}),redoSelection:bn(function(){gi(this,"redo",!0)}),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,n=0,s=0,i=0;i<e.done.length;i++)e.done[i].ranges||++n;for(var a=0;a<e.undone.length;a++)e.undone[a].ranges||++s;return{undo:n,redo:s}},clearHistory:function(){var e=this;this.history=new zo(this.history),Ln(this,function(n){return n.history=e.history},!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Zs(this.history.done),undone:Zs(this.history.undone)}},setHistory:function(e){var n=this.history=new zo(this.history);n.done=Zs(e.done.slice(0),null,!0),n.undone=Zs(e.undone.slice(0),null,!0)},setGutterMarker:bn(function(e,n,s){return is(this,e,"gutter",function(i){var a=i.gutterMarkers||(i.gutterMarkers={});return a[n]=s,!s&&tt(a)&&(i.gutterMarkers=null),!0})}),clearGutter:bn(function(e){var n=this;this.iter(function(s){s.gutterMarkers&&s.gutterMarkers[e]&&is(n,s,"gutter",function(){return s.gutterMarkers[e]=null,tt(s.gutterMarkers)&&(s.gutterMarkers=null),!0})})}),lineInfo:function(e){var n;if(typeof e=="number"){if(!be(this,e)||(n=e,e=Qe(this,e),!e))return null}else if(n=P(e),n==null)return null;return{line:n,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:bn(function(e,n,s){return is(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass";if(!i[a])i[a]=s;else{if(ue(s).test(i[a]))return!1;i[a]+=" "+s}return!0})}),removeLineClass:bn(function(e,n,s){return is(this,e,n=="gutter"?"gutter":"class",function(i){var a=n=="text"?"textClass":n=="background"?"bgClass":n=="gutter"?"gutterClass":"wrapClass",f=i[a];if(f)if(s==null)i[a]=null;else{var v=f.match(ue(s));if(!v)return!1;var S=v.index+v[0].length;i[a]=f.slice(0,v.index)+(!v.index||S==f.length?"":" ")+f.slice(S)||null}else return!1;return!0})}),addLineWidget:bn(function(e,n,s){return ju(this,e,n,s)}),removeLineWidget:function(e){e.clear()},markText:function(e,n,s){return As(this,gt(this,e),gt(this,n),s,s&&s.type||"range")},setBookmark:function(e,n){var s={replacedWith:n&&(n.nodeType==null?n.widget:n),insertLeft:n&&n.insertLeft,clearWhenEmpty:!1,shared:n&&n.shared,handleMouseEvents:n&&n.handleMouseEvents};return e=gt(this,e),As(this,e,e,s,"bookmark")},findMarksAt:function(e){e=gt(this,e);var n=[],s=Qe(this,e.line).markedSpans;if(s)for(var i=0;i<s.length;++i){var a=s[i];(a.from==null||a.from<=e.ch)&&(a.to==null||a.to>=e.ch)&&n.push(a.marker.parent||a.marker)}return n},findMarks:function(e,n,s){e=gt(this,e),n=gt(this,n);var i=[],a=e.line;return this.iter(e.line,n.line+1,function(f){var v=f.markedSpans;if(v)for(var S=0;S<v.length;S++){var C=v[S];!(C.to!=null&&a==e.line&&e.ch>=C.to||C.from==null&&a!=e.line||C.from!=null&&a==n.line&&C.from>=n.ch)&&(!s||s(C.marker))&&i.push(C.marker.parent||C.marker)}++a}),i},getAllMarks:function(){var e=[];return this.iter(function(n){var s=n.markedSpans;if(s)for(var i=0;i<s.length;++i)s[i].from!=null&&e.push(s[i].marker)}),e},posFromIndex:function(e){var n,s=this.first,i=this.lineSeparator().length;return this.iter(function(a){var f=a.text.length+i;if(f>e)return n=e,!0;e-=f,++s}),gt(this,he(s,n))},indexFromPos:function(e){e=gt(this,e);var n=e.ch;if(e.line<this.first||e.ch<0)return 0;var s=this.lineSeparator().length;return this.iter(this.first,e.line,function(i){n+=i.text.length+s}),n},copy:function(e){var n=new At(Hi(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return n.scrollTop=this.scrollTop,n.scrollLeft=this.scrollLeft,n.sel=this.sel,n.extend=!1,e&&(n.history.undoDepth=this.history.undoDepth,n.setHistory(this.getHistory())),n},linkedDoc:function(e){e||(e={});var n=this.first,s=this.first+this.size;e.from!=null&&e.from>n&&(n=e.from),e.to!=null&&e.to<s&&(s=e.to);var i=new At(Hi(this,n,s),e.mode||this.modeOption,n,this.lineSep,this.direction);return e.sharedHist&&(i.history=this.history),(this.linked||(this.linked=[])).push({doc:i,sharedHist:e.sharedHist}),i.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],aa(i,Wl(this)),i},unlinkDoc:function(e){if(e instanceof Zt&&(e=e.doc),this.linked)for(var n=0;n<this.linked.length;++n){var s=this.linked[n];if(s.doc==e){this.linked.splice(n,1),e.unlinkDoc(this),mn(Wl(this));break}}if(e.history==this.history){var i=[e.id];Ln(e,function(a){return i.push(a.id)},!0),e.history=new zo(null),e.history.done=Zs(this.history.done,i),e.history.undone=Zs(this.history.undone,i)}},iterLinkedDocs:function(e){Ln(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):On(e)},lineSeparator:function(){return this.lineSep||`
`},setDirection:bn(function(e){e!="rtl"&&(e="ltr"),e!=this.direction&&(this.direction=e,this.iter(function(n){return n.order=null}),this.cm&&Yc(this.cm))})}),At.prototype.eachLine=At.prototype.iter;var Go=0;function Ko(e){var n=this;if(nr(n),!(Yt(n,e)||Vi(n.display,e))){Jt(e),x&&(Go=+new Date);var s=bs(n,e,!0),i=e.dataTransfer.files;if(!(!s||n.isReadOnly()))if(i&&i.length&&window.FileReader&&window.File)for(var a=i.length,f=Array(a),v=0,S=function(){++v==a&&fn(n,function(){s=gt(n.doc,s);var ie={from:s,to:s,text:n.doc.splitLines(f.filter(function(xe){return xe!=null}).join(n.doc.lineSeparator())),origin:"paste"};na(n.doc,ie),Dl(n.doc,Fn(gt(n.doc,s),gt(n.doc,Wn(ie))))})()},C=function(ie,xe){if(n.options.allowDropFileTypes&&Ve(n.options.allowDropFileTypes,ie.type)==-1){S();return}var Ce=new FileReader;Ce.onerror=function(){return S()},Ce.onload=function(){var Ae=Ce.result;if(/[\x00-\x08\x0e-\x1f]{2}/.test(Ae)){S();return}f[xe]=Ae,S()},Ce.readAsText(ie)},L=0;L<i.length;L++)C(i[L],L);else{if(n.state.draggingText&&n.doc.sel.contains(s)>-1){n.state.draggingText(e),setTimeout(function(){return n.display.input.focus()},20);return}try{var K=e.dataTransfer.getData("Text");if(K){var J;if(n.state.draggingText&&!n.state.draggingText.copy&&(J=n.listSelections()),$a(n.doc,Fn(s,s)),J)for(var le=0;le<J.length;++le)ra(n.doc,"",J[le].anchor,J[le].head,"drag");n.replaceSelection(K,"around","paste"),n.display.input.focus()}}catch{}}}}function Yo(e,n){if(x&&(!e.state.draggingText||+new Date-Go<100)){gr(n);return}if(!(Yt(e,n)||Vi(e.display,n))&&(n.dataTransfer.setData("Text",e.getSelection()),n.dataTransfer.effectAllowed="copyMove",n.dataTransfer.setDragImage&&!$)){var s=R("img",null,null,"position: fixed; left: 0; top: 0;");s.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",B&&(s.width=s.height=1,e.display.wrapper.appendChild(s),s._top=s.offsetTop),n.dataTransfer.setDragImage(s,0,0),B&&s.parentNode.removeChild(s)}}function Sp(e,n){var s=bs(e,n);if(s){var i=document.createDocumentFragment();Lo(e,s,i),e.display.dragCursor||(e.display.dragCursor=R("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),Se(e.display.dragCursor,i)}}function nr(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function Hl(e){if(document.getElementsByClassName){for(var n=document.getElementsByClassName("CodeMirror"),s=[],i=0;i<n.length;i++){var a=n[i].CodeMirror;a&&s.push(a)}s.length&&s[0].operation(function(){for(var f=0;f<s.length;f++)e(s[f])})}}var Bl=!1;function Nu(){Bl||(Oi(),Bl=!0)}function Oi(){var e;it(window,"resize",function(){e==null&&(e=setTimeout(function(){e=null,Hl(ni)},100))}),it(window,"blur",function(){return Hl(Wt)})}function ni(e){var n=e.display;n.cachedCharWidth=n.cachedTextHeight=n.cachedPaddingH=null,n.scrollbarsClipped=!1,e.setSize()}for(var ri={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},oa=0;oa<10;oa++)ri[oa+48]=ri[oa+96]=String(oa);for(var Va=65;Va<=90;Va++)ri[Va]=String.fromCharCode(Va);for(var Ja=1;Ja<=12;Ja++)ri[Ja+111]=ri[Ja+63235]="F"+Ja;var Di={};Di.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},Di.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},Di.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},Di.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},Di.default=H?Di.macDefault:Di.pcDefault;function Qc(e){var n=e.split(/-(?!$)/);e=n[n.length-1];for(var s,i,a,f,v=0;v<n.length-1;v++){var S=n[v];if(/^(cmd|meta|m)$/i.test(S))f=!0;else if(/^a(lt)?$/i.test(S))s=!0;else if(/^(c|ctrl|control)$/i.test(S))i=!0;else if(/^s(hift)?$/i.test(S))a=!0;else throw new Error("Unrecognized modifier name: "+S)}return s&&(e="Alt-"+e),i&&(e="Ctrl-"+e),f&&(e="Cmd-"+e),a&&(e="Shift-"+e),e}function Zc(e){var n={};for(var s in e)if(e.hasOwnProperty(s)){var i=e[s];if(/^(name|fallthrough|(de|at)tach)$/.test(s))continue;if(i=="..."){delete e[s];continue}for(var a=Ke(s.split(" "),Qc),f=0;f<a.length;f++){var v=void 0,S=void 0;f==a.length-1?(S=a.join(" "),v=i):(S=a.slice(0,f+1).join(" "),v="...");var C=n[S];if(!C)n[S]=v;else if(C!=v)throw new Error("Inconsistent bindings for "+S)}delete e[s]}for(var L in n)e[L]=n[L];return e}function la(e,n,s,i){n=Rs(n);var a=n.call?n.call(e,i):n[e];if(a===!1)return"nothing";if(a==="...")return"multi";if(a!=null&&s(a))return"handled";if(n.fallthrough){if(Object.prototype.toString.call(n.fallthrough)!="[object Array]")return la(e,n.fallthrough,s,i);for(var f=0;f<n.fallthrough.length;f++){var v=la(e,n.fallthrough[f],s,i);if(v)return v}}}function Eu(e){var n=typeof e=="string"?e:ri[e.keyCode];return n=="Ctrl"||n=="Alt"||n=="Shift"||n=="Mod"}function Lu(e,n,s){var i=e;return n.altKey&&i!="Alt"&&(e="Alt-"+e),(ye?n.metaKey:n.ctrlKey)&&i!="Ctrl"&&(e="Ctrl-"+e),(ye?n.ctrlKey:n.metaKey)&&i!="Mod"&&(e="Cmd-"+e),!s&&n.shiftKey&&i!="Shift"&&(e="Shift-"+e),e}function Pu(e,n){if(B&&e.keyCode==34&&e.char)return!1;var s=ri[e.keyCode];return s==null||e.altGraphKey?!1:(e.keyCode==3&&e.code&&(s=e.code),Lu(s,e,n))}function Rs(e){return typeof e=="string"?Di[e]:e}function ua(e,n){for(var s=e.doc.sel.ranges,i=[],a=0;a<s.length;a++){for(var f=n(s[a]);i.length&&qe(f.from,We(i).to)<=0;){var v=i.pop();if(qe(v.from,f.from)<0){f.from=v.from;break}}i.push(f)}En(e,function(){for(var S=i.length-1;S>=0;S--)ra(e.doc,"",i[S].from,i[S].to,"+delete");Gs(e)})}function Xa(e,n,s){var i=$t(e.text,n+s,s);return i<0||i>e.text.length?null:i}function Qa(e,n,s){var i=Xa(e,n.ch,s);return i==null?null:new he(n.line,i,s<0?"after":"before")}function Ul(e,n,s,i,a){if(e){n.doc.direction=="rtl"&&(a=-a);var f=St(s,n.doc.direction);if(f){var v=a<0?We(f):f[0],S=a<0==(v.level==1),C=S?"after":"before",L;if(v.level>0||n.doc.direction=="rtl"){var K=Ti(n,s);L=a<0?s.text.length-1:0;var J=Er(n,K,L).top;L=jn(function(le){return Er(n,K,le).top==J},a<0==(v.level==1)?v.from:v.to-1,L),C=="before"&&(L=Xa(s,L,1))}else L=a<0?v.to:v.from;return new he(i,L,C)}}return new he(i,a<0?s.text.length:0,a<0?"before":"after")}function Au(e,n,s,i){var a=St(n,e.doc.direction);if(!a)return Qa(n,s,i);s.ch>=n.text.length?(s.ch=n.text.length,s.sticky="before"):s.ch<=0&&(s.ch=0,s.sticky="after");var f=Ir(a,s.ch,s.sticky),v=a[f];if(e.doc.direction=="ltr"&&v.level%2==0&&(i>0?v.to>s.ch:v.from<s.ch))return Qa(n,s,i);var S=function(Ee,He){return Xa(n,Ee instanceof he?Ee.ch:Ee,He)},C,L=function(Ee){return e.options.lineWrapping?(C=C||Ti(e,n),yu(e,n,C,Ee)):{begin:0,end:n.text.length}},K=L(s.sticky=="before"?S(s,-1):s.ch);if(e.doc.direction=="rtl"||v.level==1){var J=v.level==1==i<0,le=S(s,J?1:-1);if(le!=null&&(J?le<=v.to&&le<=K.end:le>=v.from&&le>=K.begin)){var ie=J?"before":"after";return new he(s.line,le,ie)}}var xe=function(Ee,He,ze){for(var Je=function(jt,Un){return Un?new he(s.line,S(jt,1),"before"):new he(s.line,jt,"after")};Ee>=0&&Ee<a.length;Ee+=He){var ct=a[Ee],Ze=He>0==(ct.level!=1),_t=Ze?ze.begin:S(ze.end,-1);if(ct.from<=_t&&_t<ct.to||(_t=Ze?ct.from:S(ct.to,-1),ze.begin<=_t&&_t<ze.end))return Je(_t,Ze)}},Ce=xe(f+i,i,K);if(Ce)return Ce;var Ae=i>0?K.end:S(K.begin,-1);return Ae!=null&&!(i>0&&Ae==n.text.length)&&(Ce=xe(i>0?0:a.length-1,i,L(Ae)),Ce)?Ce:null}var Za={selectAll:rs,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),Bt)},killLine:function(e){return ua(e,function(n){if(n.empty()){var s=Qe(e.doc,n.head.line).text.length;return n.head.ch==s&&n.head.line<e.lastLine()?{from:n.head,to:he(n.head.line+1,0)}:{from:n.head,to:he(n.head.line,s)}}else return{from:n.from(),to:n.to()}})},deleteLine:function(e){return ua(e,function(n){return{from:he(n.from().line,0),to:gt(e.doc,he(n.to().line+1,0))}})},delLineLeft:function(e){return ua(e,function(n){return{from:he(n.from().line,0),to:n.from()}})},delWrappedLineLeft:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return{from:i,to:n.from()}})},delWrappedLineRight:function(e){return ua(e,function(n){var s=e.charCoords(n.head,"div").top+5,i=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div");return{from:n.from(),to:i}})},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(he(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(he(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy(function(n){return Ru(e,n.head.line)},{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy(function(n){return Iu(e,n.head)},{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy(function(n){return ed(e,n.head.line)},{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:s},"div")},kt)},goLineLeft:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5;return e.coordsChar({left:0,top:s},"div")},kt)},goLineLeftSmart:function(e){return e.extendSelectionsBy(function(n){var s=e.cursorCoords(n.head,"div").top+5,i=e.coordsChar({left:0,top:s},"div");return i.ch<e.getLine(i.line).search(/\S/)?Iu(e,n.head):i},kt)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("	")},insertSoftTab:function(e){for(var n=[],s=e.listSelections(),i=e.options.tabSize,a=0;a<s.length;a++){var f=s[a].from(),v=Ie(e.getLine(f.line),f.ch,i);n.push(Xe(i-v%i))}e.replaceSelections(n)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return En(e,function(){for(var n=e.listSelections(),s=[],i=0;i<n.length;i++)if(n[i].empty()){var a=n[i].head,f=Qe(e.doc,a.line).text;if(f){if(a.ch==f.length&&(a=new he(a.line,a.ch-1)),a.ch>0)a=new he(a.line,a.ch+1),e.replaceRange(f.charAt(a.ch-1)+f.charAt(a.ch-2),he(a.line,a.ch-2),a,"+transpose");else if(a.line>e.doc.first){var v=Qe(e.doc,a.line-1).text;v&&(a=new he(a.line,1),e.replaceRange(f.charAt(0)+e.doc.lineSeparator()+v.charAt(v.length-1),he(a.line-1,v.length-1),a,"+transpose"))}}s.push(new Pt(a,a))}e.setSelections(s)})},newlineAndIndent:function(e){return En(e,function(){for(var n=e.listSelections(),s=n.length-1;s>=0;s--)e.replaceRange(e.doc.lineSeparator(),n[s].anchor,n[s].head,"+input");n=e.listSelections();for(var i=0;i<n.length;i++)e.indentLine(n[i].from().line,null,!0);Gs(e)})},openLine:function(e){return e.replaceSelection(`
`,"start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function Ru(e,n){var s=Qe(e.doc,n),i=xn(s);return i!=s&&(n=P(i)),Ul(!0,e,i,n,1)}function ed(e,n){var s=Qe(e.doc,n),i=Bs(s);return i!=s&&(n=P(i)),Ul(!0,e,s,n,-1)}function Iu(e,n){var s=Ru(e,n.line),i=Qe(e.doc,s.line),a=St(i,e.doc.direction);if(!a||a[0].level==0){var f=Math.max(s.ch,i.text.search(/\S/)),v=n.line==s.line&&n.ch<=f&&n.ch;return he(s.line,v?0:f,s.sticky)}return s}function eo(e,n,s){if(typeof n=="string"&&(n=Za[n],!n))return!1;e.display.input.ensurePolled();var i=e.display.shift,a=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),s&&(e.display.shift=!1),a=n(e)!=Kt}finally{e.display.shift=i,e.state.suppressEdits=!1}return a}function td(e,n,s){for(var i=0;i<e.state.keyMaps.length;i++){var a=la(n,e.state.keyMaps[i],s,e);if(a)return a}return e.options.extraKeys&&la(n,e.options.extraKeys,s,e)||la(n,e.options.keyMap,s,e)}var nd=new nt;function to(e,n,s,i){var a=e.state.keySeq;if(a){if(Eu(n))return"handled";if(/\'$/.test(n)?e.state.keySeq=null:nd.set(50,function(){e.state.keySeq==a&&(e.state.keySeq=null,e.display.input.reset())}),rd(e,a+" "+n,s,i))return!0}return rd(e,n,s,i)}function rd(e,n,s,i){var a=td(e,n,i);return a=="multi"&&(e.state.keySeq=n),a=="handled"&&zn(e,"keyHandled",e,n,s),(a=="handled"||a=="multi")&&(Jt(s),$s(e)),!!a}function Ou(e,n){var s=Pu(n,!0);return s?n.shiftKey&&!e.state.keySeq?to(e,"Shift-"+s,n,function(i){return eo(e,i,!0)})||to(e,s,n,function(i){if(typeof i=="string"?/^go[A-Z]/.test(i):i.motion)return eo(e,i)}):to(e,s,n,function(i){return eo(e,i)}):!1}function _p(e,n,s){return to(e,"'"+s+"'",n,function(i){return eo(e,i,!0)})}var Du=null;function Mu(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&(n.curOp.focus=F(je(n)),!Yt(n,e))){x&&k<11&&e.keyCode==27&&(e.returnValue=!1);var s=e.keyCode;n.display.shift=s==16||e.shiftKey;var i=Ou(n,e);B&&(Du=i?s:null,!i&&s==88&&!Fs&&(H?e.metaKey:e.ctrlKey)&&n.replaceSelection("",null,"cut")),m&&!H&&!i&&s==46&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),s==18&&!/\bCodeMirror-crosshair\b/.test(n.display.lineDiv.className)&&id(n)}}function id(e){var n=e.display.lineDiv;q(n,"CodeMirror-crosshair");function s(i){(i.keyCode==18||!i.altKey)&&(Me(n,"CodeMirror-crosshair"),en(document,"keyup",s),en(document,"mouseover",s))}it(document,"keyup",s),it(document,"mouseover",s)}function zu(e){e.keyCode==16&&(this.doc.sel.shift=!1),Yt(this,e)}function Vo(e){var n=this;if(!(e.target&&e.target!=n.display.input.getField())&&!(Vi(n.display,e)||Yt(n,e)||e.ctrlKey&&!e.altKey||H&&e.metaKey)){var s=e.keyCode,i=e.charCode;if(B&&s==Du){Du=null,Jt(e);return}if(!(B&&(!e.which||e.which<10)&&Ou(n,e))){var a=String.fromCharCode(i??s);a!="\b"&&(_p(n,e,a)||n.display.input.onKeyPress(e))}}}var Cp=400,Fu=function(e,n,s){this.time=e,this.pos=n,this.button=s};Fu.prototype.compare=function(e,n,s){return this.time+Cp>e&&qe(n,this.pos)==0&&s==this.button};var Jo,xr;function Wu(e,n){var s=+new Date;return xr&&xr.compare(s,e,n)?(Jo=xr=null,"triple"):Jo&&Jo.compare(s,e,n)?(xr=new Fu(s,e,n),Jo=null,"double"):(Jo=new Fu(s,e,n),xr=null,"single")}function Xo(e){var n=this,s=n.display;if(!(Yt(n,e)||s.activeTouch&&s.input.supportsTouch())){if(s.input.ensurePolled(),s.shift=e.shiftKey,Vi(s,e)){T||(s.scroller.draggable=!1,setTimeout(function(){return s.scroller.draggable=!0},100));return}if(!ql(n,e)){var i=bs(n,e),a=Kn(e),f=i?Wu(i,a):"single";Ne(n).focus(),a==1&&n.state.selectingText&&n.state.selectingText(e),!(i&&sd(n,a,i,f,e))&&(a==1?i?od(n,i,f,e):ki(e)==s.scroller&&Jt(e):a==2?(i&&Bo(n.doc,i),setTimeout(function(){return s.input.focus()},20)):a==3&&(ke?n.display.input.onContextMenu(e):jl(n)))}}}function sd(e,n,s,i,a){var f="Click";return i=="double"?f="Double"+f:i=="triple"&&(f="Triple"+f),f=(n==1?"Left":n==2?"Middle":"Right")+f,to(e,Lu(f,a),a,function(v){if(typeof v=="string"&&(v=Za[v]),!v)return!1;var S=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),S=v(e,s)!=Kt}finally{e.state.suppressEdits=!1}return S})}function ad(e,n,s){var i=e.getOption("configureMouse"),a=i?i(e,n,s):{};if(a.unit==null){var f=se?s.shiftKey&&s.metaKey:s.altKey;a.unit=f?"rectangle":n=="single"?"char":n=="double"?"word":"line"}return(a.extend==null||e.doc.extend)&&(a.extend=e.doc.extend||s.shiftKey),a.addNew==null&&(a.addNew=H?s.metaKey:s.ctrlKey),a.moveOnDrag==null&&(a.moveOnDrag=!(H?s.altKey:s.ctrlKey)),a}function od(e,n,s,i){x?setTimeout(Oe(Uc,e),0):e.curOp.focus=F(je(e));var a=ad(e,s,i),f=e.doc.sel,v;e.options.dragDrop&&wa&&!e.isReadOnly()&&s=="single"&&(v=f.contains(n))>-1&&(qe((v=f.ranges[v]).from(),n)<0||n.xRel>0)&&(qe(v.to(),n)>0||n.xRel<0)?Hu(e,i,n,a):Bu(e,i,n,a)}function Hu(e,n,s,i){var a=e.display,f=!1,v=fn(e,function(L){T&&(a.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:jl(e)),en(a.wrapper.ownerDocument,"mouseup",v),en(a.wrapper.ownerDocument,"mousemove",S),en(a.scroller,"dragstart",C),en(a.scroller,"drop",v),f||(Jt(L),i.addNew||Bo(e.doc,s,null,null,i.extend),T&&!$||x&&k==9?setTimeout(function(){a.wrapper.ownerDocument.body.focus({preventScroll:!0}),a.input.focus()},20):a.input.focus())}),S=function(L){f=f||Math.abs(n.clientX-L.clientX)+Math.abs(n.clientY-L.clientY)>=10},C=function(){return f=!0};T&&(a.scroller.draggable=!0),e.state.draggingText=v,v.copy=!i.moveOnDrag,it(a.wrapper.ownerDocument,"mouseup",v),it(a.wrapper.ownerDocument,"mousemove",S),it(a.scroller,"dragstart",C),it(a.scroller,"drop",v),e.state.delayingBlurEvent=!0,setTimeout(function(){return a.input.focus()},20),a.scroller.dragDrop&&a.scroller.dragDrop()}function ca(e,n,s){if(s=="char")return new Pt(n,n);if(s=="word")return e.findWordAt(n);if(s=="line")return new Pt(he(n.line,0),gt(e.doc,he(n.line+1,0)));var i=s(e,n);return new Pt(i.from,i.to)}function Bu(e,n,s,i){x&&jl(e);var a=e.display,f=e.doc;Jt(n);var v,S,C=f.sel,L=C.ranges;if(i.addNew&&!i.extend?(S=f.sel.contains(s),S>-1?v=L[S]:v=new Pt(s,s)):(v=f.sel.primary(),S=f.sel.primIndex),i.unit=="rectangle")i.addNew||(v=new Pt(s,s)),s=bs(e,n,!0,!0),S=-1;else{var K=ca(e,s,i.unit);i.extend?v=Es(v,K.anchor,K.head,i.extend):v=K}i.addNew?S==-1?(S=L.length,Hn(f,Lr(e,L.concat([v]),S),{scroll:!1,origin:"*mouse"})):L.length>1&&L[S].empty()&&i.unit=="char"&&!i.extend?(Hn(f,Lr(e,L.slice(0,S).concat(L.slice(S+1)),0),{scroll:!1,origin:"*mouse"}),C=f.sel):qa(f,S,v,on):(S=0,Hn(f,new Xn([v],0),on),C=f.sel);var J=s;function le(ze){if(qe(J,ze)!=0)if(J=ze,i.unit=="rectangle"){for(var Je=[],ct=e.options.tabSize,Ze=Ie(Qe(f,s.line).text,s.ch,ct),_t=Ie(Qe(f,ze.line).text,ze.ch,ct),jt=Math.min(Ze,_t),Un=Math.max(Ze,_t),rn=Math.min(s.line,ze.line),wr=Math.min(e.lastLine(),Math.max(s.line,ze.line));rn<=wr;rn++){var pr=Qe(f,rn).text,wn=lt(pr,jt,ct);jt==Un?Je.push(new Pt(he(rn,wn),he(rn,wn))):pr.length>wn&&Je.push(new Pt(he(rn,wn),he(rn,lt(pr,Un,ct))))}Je.length||Je.push(new Pt(s,s)),Hn(f,Lr(e,C.ranges.slice(0,S).concat(Je),S),{origin:"*mouse",scroll:!1}),e.scrollIntoView(ze)}else{var kr=v,Cn=ca(e,ze,i.unit),kn=kr.anchor,It;qe(Cn.anchor,kn)>0?(It=Cn.head,kn=Wr(kr.from(),Cn.anchor)):(It=Cn.anchor,kn=hn(kr.to(),Cn.head));var ht=C.ranges.slice(0);ht[S]=Uu(e,new Pt(gt(f,kn),It)),Hn(f,Lr(e,ht,S),on)}}var ie=a.wrapper.getBoundingClientRect(),xe=0;function Ce(ze){var Je=++xe,ct=bs(e,ze,!0,i.unit=="rectangle");if(ct)if(qe(ct,J)!=0){e.curOp.focus=F(je(e)),le(ct);var Ze=ws(a,f);(ct.line>=Ze.to||ct.line<Ze.from)&&setTimeout(fn(e,function(){xe==Je&&Ce(ze)}),150)}else{var _t=ze.clientY<ie.top?-20:ze.clientY>ie.bottom?20:0;_t&&setTimeout(fn(e,function(){xe==Je&&(a.scroller.scrollTop+=_t,Ce(ze))}),50)}}function Ae(ze){e.state.selectingText=!1,xe=1/0,ze&&(Jt(ze),a.input.focus()),en(a.wrapper.ownerDocument,"mousemove",Ee),en(a.wrapper.ownerDocument,"mouseup",He),f.history.lastSelOrigin=null}var Ee=fn(e,function(ze){ze.buttons===0||!Kn(ze)?Ae(ze):Ce(ze)}),He=fn(e,Ae);e.state.selectingText=He,it(a.wrapper.ownerDocument,"mousemove",Ee),it(a.wrapper.ownerDocument,"mouseup",He)}function Uu(e,n){var s=n.anchor,i=n.head,a=Qe(e.doc,s.line);if(qe(s,i)==0&&s.sticky==i.sticky)return n;var f=St(a);if(!f)return n;var v=Ir(f,s.ch,s.sticky),S=f[v];if(S.from!=s.ch&&S.to!=s.ch)return n;var C=v+(S.from==s.ch==(S.level!=1)?0:1);if(C==0||C==f.length)return n;var L;if(i.line!=s.line)L=(i.line-s.line)*(e.doc.direction=="ltr"?1:-1)>0;else{var K=Ir(f,i.ch,i.sticky),J=K-v||(i.ch-s.ch)*(S.level==1?-1:1);K==C-1||K==C?L=J<0:L=J>0}var le=f[C+(L?-1:0)],ie=L==(le.level==1),xe=ie?le.from:le.to,Ce=ie?"after":"before";return s.ch==xe&&s.sticky==Ce?n:new Pt(new he(s.line,xe,Ce),i)}function ld(e,n,s,i){var a,f;if(n.touches)a=n.touches[0].clientX,f=n.touches[0].clientY;else try{a=n.clientX,f=n.clientY}catch{return!1}if(a>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;i&&Jt(n);var v=e.display,S=v.lineDiv.getBoundingClientRect();if(f>S.bottom||!In(e,s))return ln(n);f-=S.top-v.viewOffset;for(var C=0;C<e.display.gutterSpecs.length;++C){var L=v.gutters.childNodes[C];if(L&&L.getBoundingClientRect().right>=a){var K=V(e.doc,f),J=e.display.gutterSpecs[C];return Dt(e,s,e,K,J.className,n),ln(n)}}}function ql(e,n){return ld(e,n,"gutterClick",!0)}function qu(e,n){Vi(e.display,n)||ud(e,n)||Yt(e,n,"contextmenu")||ke||e.display.input.onContextMenu(n)}function ud(e,n){return In(e,"gutterContextMenu")?ld(e,n,"gutterContextMenu",!1):!1}function $u(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),Pa(e)}var da={toString:function(){return"CodeMirror.Init"}},cd={},rr={};function br(e){var n=e.optionHandlers;function s(i,a,f,v){e.defaults[i]=a,f&&(n[i]=v?function(S,C,L){L!=da&&f(S,C,L)}:f)}e.defineOption=s,e.Init=da,s("value","",function(i,a){return i.setValue(a)},!0),s("mode",null,function(i,a){i.doc.modeOption=a,Al(i)},!0),s("indentUnit",2,Al,!0),s("indentWithTabs",!1),s("smartIndent",!0),s("tabSize",4,function(i){Qs(i),Pa(i),ur(i)},!0),s("lineSeparator",null,function(i,a){if(i.doc.lineSep=a,!!a){var f=[],v=i.doc.first;i.doc.iter(function(C){for(var L=0;;){var K=C.text.indexOf(a,L);if(K==-1)break;L=K+a.length,f.push(he(v,K))}v++});for(var S=f.length-1;S>=0;S--)ra(i.doc,a,f[S],he(f[S].line,f[S].ch+a.length))}}),s("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,function(i,a,f){i.state.specialChars=new RegExp(a.source+(a.test("	")?"":"|	"),"g"),f!=da&&i.refresh()}),s("specialCharPlaceholder",Nn,function(i){return i.refresh()},!0),s("electricChars",!0),s("inputStyle",W?"contenteditable":"textarea",function(){throw new Error("inputStyle can not (yet) be changed in a running editor")},!0),s("spellcheck",!1,function(i,a){return i.getInputField().spellcheck=a},!0),s("autocorrect",!1,function(i,a){return i.getInputField().autocorrect=a},!0),s("autocapitalize",!1,function(i,a){return i.getInputField().autocapitalize=a},!0),s("rtlMoveVisually",!Y),s("wholeLineUpdateBefore",!0),s("theme","default",function(i){$u(i),Br(i)},!0),s("keyMap","default",function(i,a,f){var v=Rs(a),S=f!=da&&Rs(f);S&&S.detach&&S.detach(i,v),v.attach&&v.attach(i,S||null)}),s("extraKeys",null),s("configureMouse",null),s("lineWrapping",!1,pd,!0),s("gutters",[],function(i,a){i.display.gutterSpecs=Wa(a,i.options.lineNumbers),Br(i)},!0),s("fixedGutter",!0,function(i,a){i.display.gutters.style.left=a?Ia(i.display)+"px":"0",i.refresh()},!0),s("coverGutterNextToScrollbar",!1,function(i){return Ys(i)},!0),s("scrollbarStyle","native",function(i){Ll(i),Ys(i),i.display.scrollbars.setScrollTop(i.doc.scrollTop),i.display.scrollbars.setScrollLeft(i.doc.scrollLeft)},!0),s("lineNumbers",!1,function(i,a){i.display.gutterSpecs=Wa(i.options.gutters,a),Br(i)},!0),s("firstLineNumber",1,Br,!0),s("lineNumberFormatter",function(i){return i},Br,!0),s("showCursorWhenSelecting",!1,Zr,!0),s("resetSelectionOnContextMenu",!0),s("lineWiseCopyCut",!0),s("pasteLinesPerSelection",!0),s("selectionsMayTouch",!1),s("readOnly",!1,function(i,a){a=="nocursor"&&(Wt(i),i.display.input.blur()),i.display.input.readOnlyChanged(a)}),s("screenReaderLabel",null,function(i,a){a=a===""?null:a,i.display.input.screenReaderLabelChanged(a)}),s("disableInput",!1,function(i,a){a||i.display.input.reset()},!0),s("dragDrop",!0,dd),s("allowDropFileTypes",null),s("cursorBlinkRate",530),s("cursorScrollMargin",0),s("cursorHeight",1,Zr,!0),s("singleCursorHeightPerLine",!0,Zr,!0),s("workTime",100),s("workDelay",100),s("flattenSpans",!0,Qs,!0),s("addModeClass",!1,Qs,!0),s("pollInterval",100),s("undoDepth",200,function(i,a){return i.doc.history.undoDepth=a}),s("historyEventDelay",1250),s("viewportMargin",10,function(i){return i.refresh()},!0),s("maxHighlightLength",1e4,Qs,!0),s("moveInputWithCursor",!0,function(i,a){a||i.display.input.resetPosition()}),s("tabindex",null,function(i,a){return i.display.input.getField().tabIndex=a||""}),s("autofocus",null),s("direction","ltr",function(i,a){return i.doc.setDirection(a)},!0),s("phrases",null)}function dd(e,n,s){var i=s&&s!=da;if(!n!=!i){var a=e.display.dragFunctions,f=n?it:en;f(e.display.scroller,"dragstart",a.start),f(e.display.scroller,"dragenter",a.enter),f(e.display.scroller,"dragover",a.over),f(e.display.scroller,"dragleave",a.leave),f(e.display.scroller,"drop",a.drop)}}function pd(e){e.options.lineWrapping?(q(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(Me(e.display.wrapper,"CodeMirror-wrap"),Ye(e)),No(e),ur(e),Pa(e),setTimeout(function(){return Ys(e)},100)}function Zt(e,n){var s=this;if(!(this instanceof Zt))return new Zt(e,n);this.options=n=n?$e(n):{},$e(cd,n,!1);var i=n.value;typeof i=="string"?i=new At(i,n.mode,null,n.lineSeparator,n.direction):n.mode&&(i.modeOption=n.mode),this.doc=i;var a=new Zt.inputStyles[n.inputStyle](this),f=this.display=new Pl(e,i,a,n);f.wrapper.CodeMirror=this,$u(this),n.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),Ll(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new nt,keySeq:null,specialChars:null},n.autofocus&&!W&&f.input.focus(),x&&k<11&&setTimeout(function(){return s.display.input.reset(!0)},20),hd(this),Nu(),Cs(this),this.curOp.forceUpdate=!0,nn(this,i),n.autofocus&&!W||this.hasFocus()?setTimeout(function(){s.hasFocus()&&!s.state.focused&&Nl(s)},20):Wt(this);for(var v in rr)rr.hasOwnProperty(v)&&rr[v](this,n[v],da);ku(this),n.finishInit&&n.finishInit(this);for(var S=0;S<$l.length;++S)$l[S](this);ei(this),T&&n.lineWrapping&&getComputedStyle(f.lineDiv).textRendering=="optimizelegibility"&&(f.lineDiv.style.textRendering="auto")}Zt.defaults=cd,Zt.optionHandlers=rr;function hd(e){var n=e.display;it(n.scroller,"mousedown",fn(e,Xo)),x&&k<11?it(n.scroller,"dblclick",fn(e,function(C){if(!Yt(e,C)){var L=bs(e,C);if(!(!L||ql(e,C)||Vi(e.display,C))){Jt(C);var K=e.findWordAt(L);Bo(e.doc,K.anchor,K.head)}}})):it(n.scroller,"dblclick",function(C){return Yt(e,C)||Jt(C)}),it(n.scroller,"contextmenu",function(C){return qu(e,C)}),it(n.input.getField(),"contextmenu",function(C){n.scroller.contains(C.target)||qu(e,C)});var s,i={end:0};function a(){n.activeTouch&&(s=setTimeout(function(){return n.activeTouch=null},1e3),i=n.activeTouch,i.end=+new Date)}function f(C){if(C.touches.length!=1)return!1;var L=C.touches[0];return L.radiusX<=1&&L.radiusY<=1}function v(C,L){if(L.left==null)return!0;var K=L.left-C.left,J=L.top-C.top;return K*K+J*J>400}it(n.scroller,"touchstart",function(C){if(!Yt(e,C)&&!f(C)&&!ql(e,C)){n.input.ensurePolled(),clearTimeout(s);var L=+new Date;n.activeTouch={start:L,moved:!1,prev:L-i.end<=300?i:null},C.touches.length==1&&(n.activeTouch.left=C.touches[0].pageX,n.activeTouch.top=C.touches[0].pageY)}}),it(n.scroller,"touchmove",function(){n.activeTouch&&(n.activeTouch.moved=!0)}),it(n.scroller,"touchend",function(C){var L=n.activeTouch;if(L&&!Vi(n,C)&&L.left!=null&&!L.moved&&new Date-L.start<300){var K=e.coordsChar(n.activeTouch,"page"),J;!L.prev||v(L,L.prev)?J=new Pt(K,K):!L.prev.prev||v(L,L.prev.prev)?J=e.findWordAt(K):J=new Pt(he(K.line,0),gt(e.doc,he(K.line+1,0))),e.setSelection(J.anchor,J.head),e.focus(),Jt(C)}a()}),it(n.scroller,"touchcancel",a),it(n.scroller,"scroll",function(){n.scroller.clientHeight&&(Ss(e,n.scroller.scrollTop),Zi(e,n.scroller.scrollLeft,!0),Dt(e,"scroll",e))}),it(n.scroller,"mousewheel",function(C){return Js(e,C)}),it(n.scroller,"DOMMouseScroll",function(C){return Js(e,C)}),it(n.wrapper,"scroll",function(){return n.wrapper.scrollTop=n.wrapper.scrollLeft=0}),n.dragFunctions={enter:function(C){Yt(e,C)||gr(C)},over:function(C){Yt(e,C)||(Sp(e,C),gr(C))},start:function(C){return Yo(e,C)},drop:fn(e,Ko),leave:function(C){Yt(e,C)||nr(e)}};var S=n.input.getField();it(S,"keyup",function(C){return zu.call(e,C)}),it(S,"keydown",fn(e,Mu)),it(S,"keypress",fn(e,Vo)),it(S,"focus",function(C){return Nl(e,C)}),it(S,"blur",function(C){return Wt(e,C)})}var $l=[];Zt.defineInitHook=function(e){return $l.push(e)};function pa(e,n,s,i){var a=e.doc,f;s==null&&(s="add"),s=="smart"&&(a.mode.indent?f=Lt(e,n).state:s="prev");var v=e.options.tabSize,S=Qe(a,n),C=Ie(S.text,null,v);S.stateAfter&&(S.stateAfter=null);var L=S.text.match(/^\s*/)[0],K;if(!i&&!/\S/.test(S.text))K=0,s="not";else if(s=="smart"&&(K=a.mode.indent(f,S.text.slice(L.length),S.text),K==Kt||K>150)){if(!i)return;s="prev"}s=="prev"?n>a.first?K=Ie(Qe(a,n-1).text,null,v):K=0:s=="add"?K=C+e.options.indentUnit:s=="subtract"?K=C-e.options.indentUnit:typeof s=="number"&&(K=C+s),K=Math.max(0,K);var J="",le=0;if(e.options.indentWithTabs)for(var ie=Math.floor(K/v);ie;--ie)le+=v,J+="	";if(le<K&&(J+=Xe(K-le)),J!=L)return ra(a,J,he(n,0),he(n,L.length),"+input"),S.stateAfter=null,!0;for(var xe=0;xe<a.sel.ranges.length;xe++){var Ce=a.sel.ranges[xe];if(Ce.head.line==n&&Ce.head.ch<L.length){var Ae=he(n,L.length);qa(a,xe,new Pt(Ae,Ae));break}}}var ii=null;function no(e){ii=e}function Gl(e,n,s,i,a){var f=e.doc;e.display.shift=!1,i||(i=f.sel);var v=+new Date-200,S=a=="paste"||e.state.pasteIncoming>v,C=On(n),L=null;if(S&&i.ranges.length>1)if(ii&&ii.text.join(`
`)==n){if(i.ranges.length%ii.text.length==0){L=[];for(var K=0;K<ii.text.length;K++)L.push(f.splitLines(ii.text[K]))}}else C.length==i.ranges.length&&e.options.pasteLinesPerSelection&&(L=Ke(C,function(Ee){return[Ee]}));for(var J=e.curOp.updateInput,le=i.ranges.length-1;le>=0;le--){var ie=i.ranges[le],xe=ie.from(),Ce=ie.to();ie.empty()&&(s&&s>0?xe=he(xe.line,xe.ch-s):e.state.overwrite&&!S?Ce=he(Ce.line,Math.min(Qe(f,Ce.line).text.length,Ce.ch+We(C).length)):S&&ii&&ii.lineWise&&ii.text.join(`
`)==C.join(`
`)&&(xe=Ce=he(xe.line,0)));var Ae={from:xe,to:Ce,text:L?L[le%L.length]:C,origin:a||(S?"paste":e.state.cutIncoming>v?"cut":"+input")};na(e.doc,Ae),zn(e,"inputRead",e,Ae)}n&&!S&&Kl(e,n),Gs(e),e.curOp.updateInput<2&&(e.curOp.updateInput=J),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function Gu(e,n){var s=e.clipboardData&&e.clipboardData.getData("Text");if(s)return e.preventDefault(),!n.isReadOnly()&&!n.options.disableInput&&n.hasFocus()&&En(n,function(){return Gl(n,s,0,null,"paste")}),!0}function Kl(e,n){if(!(!e.options.electricChars||!e.options.smartIndent))for(var s=e.doc.sel,i=s.ranges.length-1;i>=0;i--){var a=s.ranges[i];if(!(a.head.ch>100||i&&s.ranges[i-1].head.line==a.head.line)){var f=e.getModeAt(a.head),v=!1;if(f.electricChars){for(var S=0;S<f.electricChars.length;S++)if(n.indexOf(f.electricChars.charAt(S))>-1){v=pa(e,a.head.line,"smart");break}}else f.electricInput&&f.electricInput.test(Qe(e.doc,a.head.line).text.slice(0,a.head.ch))&&(v=pa(e,a.head.line,"smart"));v&&zn(e,"electricInput",e,a.head.line)}}}function Yl(e){for(var n=[],s=[],i=0;i<e.doc.sel.ranges.length;i++){var a=e.doc.sel.ranges[i].head.line,f={anchor:he(a,0),head:he(a+1,0)};s.push(f),n.push(e.getRange(f.anchor,f.head))}return{text:n,ranges:s}}function Vl(e,n,s,i){e.setAttribute("autocorrect",s?"on":"off"),e.setAttribute("autocapitalize",i?"on":"off"),e.setAttribute("spellcheck",!!n)}function Jl(){var e=R("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),n=R("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return T?e.style.width="1000px":e.setAttribute("wrap","off"),E&&(e.style.border="1px solid black"),n}function Xl(e){var n=e.optionHandlers,s=e.helpers={};e.prototype={constructor:e,focus:function(){Ne(this).focus(),this.display.input.focus()},setOption:function(i,a){var f=this.options,v=f[i];f[i]==a&&i!="mode"||(f[i]=a,n.hasOwnProperty(i)&&fn(this,n[i])(this,a,v),Dt(this,"optionChange",this,i))},getOption:function(i){return this.options[i]},getDoc:function(){return this.doc},addKeyMap:function(i,a){this.state.keyMaps[a?"push":"unshift"](Rs(i))},removeKeyMap:function(i){for(var a=this.state.keyMaps,f=0;f<a.length;++f)if(a[f]==i||a[f].name==i)return a.splice(f,1),!0},addOverlay:_n(function(i,a){var f=i.token?i:e.getMode(this.options,i);if(f.startState)throw new Error("Overlays may not be stateful.");ce(this.state.overlays,{mode:f,modeSpec:i,opaque:a&&a.opaque,priority:a&&a.priority||0},function(v){return v.priority}),this.state.modeGen++,ur(this)}),removeOverlay:_n(function(i){for(var a=this.state.overlays,f=0;f<a.length;++f){var v=a[f].modeSpec;if(v==i||typeof i=="string"&&v.name==i){a.splice(f,1),this.state.modeGen++,ur(this);return}}}),indentLine:_n(function(i,a,f){typeof a!="string"&&typeof a!="number"&&(a==null?a=this.options.smartIndent?"smart":"prev":a=a?"add":"subtract"),be(this.doc,i)&&pa(this,i,a,f)}),indentSelection:_n(function(i){for(var a=this.doc.sel.ranges,f=-1,v=0;v<a.length;v++){var S=a[v];if(S.empty())S.head.line>f&&(pa(this,S.head.line,i,!0),f=S.head.line,v==this.doc.sel.primIndex&&Gs(this));else{var C=S.from(),L=S.to(),K=Math.max(f,C.line);f=Math.min(this.lastLine(),L.line-(L.ch?0:1))+1;for(var J=K;J<f;++J)pa(this,J,i);var le=this.doc.sel.ranges;C.ch==0&&a.length==le.length&&le[v].from().ch>0&&qa(this.doc,v,new Pt(C,le[v].to()),Bt)}}}),getTokenAt:function(i,a){return xo(this,i,a)},getLineTokens:function(i,a){return xo(this,he(i),a,!0)},getTokenTypeAt:function(i){i=gt(this.doc,i);var a=Ws(this,Qe(this.doc,i.line)),f=0,v=(a.length-1)/2,S=i.ch,C;if(S==0)C=a[2];else for(;;){var L=f+v>>1;if((L?a[L*2-1]:0)>=S)v=L;else if(a[L*2+1]<S)f=L+1;else{C=a[L*2+2];break}}var K=C?C.indexOf("overlay "):-1;return K<0?C:K==0?null:C.slice(0,K-1)},getModeAt:function(i){var a=this.doc.mode;return a.innerMode?e.innerMode(a,this.getTokenAt(i).state).mode:a},getHelper:function(i,a){return this.getHelpers(i,a)[0]},getHelpers:function(i,a){var f=[];if(!s.hasOwnProperty(a))return f;var v=s[a],S=this.getModeAt(i);if(typeof S[a]=="string")v[S[a]]&&f.push(v[S[a]]);else if(S[a])for(var C=0;C<S[a].length;C++){var L=v[S[a][C]];L&&f.push(L)}else S.helperType&&v[S.helperType]?f.push(v[S.helperType]):v[S.name]&&f.push(v[S.name]);for(var K=0;K<v._global.length;K++){var J=v._global[K];J.pred(S,this)&&Ve(f,J.val)==-1&&f.push(J.val)}return f},getStateAfter:function(i,a){var f=this.doc;return i=cs(f,i??f.first+f.size-1),Lt(this,i+1,a).state},cursorCoords:function(i,a){var f,v=this.doc.sel.primary();return i==null?f=v.head:typeof i=="object"?f=gt(this.doc,i):f=i?v.from():v.to(),Sn(this,f,a||"page")},charCoords:function(i,a){return wl(this,gt(this.doc,i),a||"page")},coordsChar:function(i,a){return i=Hc(this,i,a||"page"),Sl(this,i.left,i.top)},lineAtHeight:function(i,a){return i=Hc(this,{top:i,left:0},a||"page").top,V(this.doc,i+this.display.viewOffset)},heightAtLine:function(i,a,f){var v=!1,S;if(typeof i=="number"){var C=this.doc.first+this.doc.size-1;i<this.doc.first?i=this.doc.first:i>C&&(i=C,v=!0),S=Qe(this.doc,i)}else S=i;return bl(this,S,{top:0,left:0},a||"page",f||v).top+(v?this.doc.height-de(S):0)},defaultTextHeight:function(){return ji(this.display)},defaultCharWidth:function(){return xs(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(i,a,f,v,S){var C=this.display;i=Sn(this,gt(this.doc,i));var L=i.bottom,K=i.left;if(a.style.position="absolute",a.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(a),C.sizer.appendChild(a),v=="over")L=i.top;else if(v=="above"||v=="near"){var J=Math.max(C.wrapper.clientHeight,this.doc.height),le=Math.max(C.sizer.clientWidth,C.lineSpace.clientWidth);(v=="above"||i.bottom+a.offsetHeight>J)&&i.top>a.offsetHeight?L=i.top-a.offsetHeight:i.bottom+a.offsetHeight<=J&&(L=i.bottom),K+a.offsetWidth>le&&(K=le-a.offsetWidth)}a.style.top=L+"px",a.style.left=a.style.right="",S=="right"?(K=C.sizer.clientWidth-a.offsetWidth,a.style.right="0px"):(S=="left"?K=0:S=="middle"&&(K=(C.sizer.clientWidth-a.offsetWidth)/2),a.style.left=K+"px"),f&&Ao(this,{left:K,top:L,right:K+a.offsetWidth,bottom:L+a.offsetHeight})},triggerOnKeyDown:_n(Mu),triggerOnKeyPress:_n(Vo),triggerOnKeyUp:zu,triggerOnMouseDown:_n(Xo),execCommand:function(i){if(Za.hasOwnProperty(i))return Za[i].call(null,this)},triggerElectric:_n(function(i){Kl(this,i)}),findPosH:function(i,a,f,v){var S=1;a<0&&(S=-1,a=-a);for(var C=gt(this.doc,i),L=0;L<a&&(C=Ku(this.doc,C,S,f,v),!C.hitSide);++L);return C},moveH:_n(function(i,a){var f=this;this.extendSelectionsBy(function(v){return f.display.shift||f.doc.extend||v.empty()?Ku(f.doc,v.head,i,a,f.options.rtlMoveVisually):i<0?v.from():v.to()},kt)}),deleteH:_n(function(i,a){var f=this.doc.sel,v=this.doc;f.somethingSelected()?v.replaceSelection("",null,"+delete"):ua(this,function(S){var C=Ku(v,S.head,i,a,!1);return i<0?{from:C,to:S.head}:{from:S.head,to:C}})}),findPosV:function(i,a,f,v){var S=1,C=v;a<0&&(S=-1,a=-a);for(var L=gt(this.doc,i),K=0;K<a;++K){var J=Sn(this,L,"div");if(C==null?C=J.left:J.left=C,L=Yu(this,J,S,f),L.hitSide)break}return L},moveV:_n(function(i,a){var f=this,v=this.doc,S=[],C=!this.display.shift&&!v.extend&&v.sel.somethingSelected();if(v.extendSelectionsBy(function(K){if(C)return i<0?K.from():K.to();var J=Sn(f,K.head,"div");K.goalColumn!=null&&(J.left=K.goalColumn),S.push(J.left);var le=Yu(f,J,i,a);return a=="page"&&K==v.sel.primary()&&ks(f,wl(f,le,"div").top-J.top),le},kt),S.length)for(var L=0;L<v.sel.ranges.length;L++)v.sel.ranges[L].goalColumn=S[L]}),findWordAt:function(i){var a=this.doc,f=Qe(a,i.line).text,v=i.ch,S=i.ch;if(f){var C=this.getHelper(i,"wordChars");(i.sticky=="before"||S==f.length)&&v?--v:++S;for(var L=f.charAt(v),K=ut(L,C)?function(J){return ut(J,C)}:/\s/.test(L)?function(J){return/\s/.test(J)}:function(J){return!/\s/.test(J)&&!ut(J)};v>0&&K(f.charAt(v-1));)--v;for(;S<f.length&&K(f.charAt(S));)++S}return new Pt(he(i.line,v),he(i.line,S))},toggleOverwrite:function(i){i!=null&&i==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?q(this.display.cursorDiv,"CodeMirror-overwrite"):Me(this.display.cursorDiv,"CodeMirror-overwrite"),Dt(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==F(je(this))},isReadOnly:function(){return!!(this.options.readOnly||this.doc.cantEdit)},scrollTo:_n(function(i,a){Ro(this,i,a)}),getScrollInfo:function(){var i=this.display.scroller;return{left:i.scrollLeft,top:i.scrollTop,height:i.scrollHeight-hi(this)-this.display.barHeight,width:i.scrollWidth-hi(this)-this.display.barWidth,clientHeight:vs(this),clientWidth:ys(this)}},scrollIntoView:_n(function(i,a){i==null?(i={from:this.doc.sel.primary().head,to:null},a==null&&(a=this.options.cursorScrollMargin)):typeof i=="number"?i={from:he(i,0),to:null}:i.from==null&&(i={from:i,to:null}),i.to||(i.to=i.from),i.margin=a||0,i.from.line!=null?bp(this,i):Oo(this,i.from,i.to,i.margin)}),setSize:_n(function(i,a){var f=this,v=function(C){return typeof C=="number"||/^\d+$/.test(String(C))?C+"px":C};i!=null&&(this.display.wrapper.style.width=v(i)),a!=null&&(this.display.wrapper.style.height=v(a)),this.options.lineWrapping&&hu(this);var S=this.display.viewFrom;this.doc.iter(S,this.display.viewTo,function(C){if(C.widgets){for(var L=0;L<C.widgets.length;L++)if(C.widgets[L].noHScroll){Xi(f,S,"widget");break}}++S}),this.curOp.forceUpdate=!0,Dt(this,"refresh",this)}),operation:function(i){return En(this,i)},startOperation:function(){return Cs(this)},endOperation:function(){return ei(this)},refresh:_n(function(){var i=this.display.cachedTextHeight;ur(this),this.curOp.forceUpdate=!0,Pa(this),Ro(this,this.doc.scrollLeft,this.doc.scrollTop),cr(this.display),(i==null||Math.abs(i-ji(this.display))>.5||this.options.lineWrapping)&&No(this),Dt(this,"refresh",this)}),swapDoc:_n(function(i){var a=this.doc;return a.cm=null,this.state.selectingText&&this.state.selectingText(),nn(this,i),Pa(this),this.display.input.reset(),Ro(this,i.scrollLeft,i.scrollTop),this.curOp.forceScroll=!0,zn(this,"swapDoc",this,a),a}),phrase:function(i){var a=this.options.phrases;return a&&Object.prototype.hasOwnProperty.call(a,i)?a[i]:i},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},yn(e),e.registerHelper=function(i,a,f){s.hasOwnProperty(i)||(s[i]=e[i]={_global:[]}),s[i][a]=f},e.registerGlobalHelper=function(i,a,f,v){e.registerHelper(i,a,v),s[i]._global.push({pred:f,val:v})}}function Ku(e,n,s,i,a){var f=n,v=s,S=Qe(e,n.line),C=a&&e.direction=="rtl"?-s:s;function L(){var He=n.line+C;return He<e.first||He>=e.first+e.size?!1:(n=new he(He,n.ch,n.sticky),S=Qe(e,He))}function K(He){var ze;if(i=="codepoint"){var Je=S.text.charCodeAt(n.ch+(s>0?0:-1));if(isNaN(Je))ze=null;else{var ct=s>0?Je>=55296&&Je<56320:Je>=56320&&Je<57343;ze=new he(n.line,Math.max(0,Math.min(S.text.length,n.ch+s*(ct?2:1))),-s)}}else a?ze=Au(e.cm,S,n,s):ze=Qa(S,n,s);if(ze==null)if(!He&&L())n=Ul(a,e.cm,S,n.line,C);else return!1;else n=ze;return!0}if(i=="char"||i=="codepoint")K();else if(i=="column")K(!0);else if(i=="word"||i=="group")for(var J=null,le=i=="group",ie=e.cm&&e.cm.getHelper(n,"wordChars"),xe=!0;!(s<0&&!K(!xe));xe=!1){var Ce=S.text.charAt(n.ch)||`
`,Ae=ut(Ce,ie)?"w":le&&Ce==`
`?"n":!le||/\s/.test(Ce)?null:"p";if(le&&!xe&&!Ae&&(Ae="s"),J&&J!=Ae){s<0&&(s=1,K(),n.sticky="after");break}if(Ae&&(J=Ae),s>0&&!K(!xe))break}var Ee=qo(e,n,f,v,!0);return Tt(f,Ee)&&(Ee.hitSide=!0),Ee}function Yu(e,n,s,i){var a=e.doc,f=n.left,v;if(i=="page"){var S=Math.min(e.display.wrapper.clientHeight,Ne(e).innerHeight||a(e).documentElement.clientHeight),C=Math.max(S-.5*ji(e.display),3);v=(s>0?n.bottom:n.top)+s*C}else i=="line"&&(v=s>0?n.bottom+3:n.top-3);for(var L;L=Sl(e,f,v),!!L.outside;){if(s<0?v<=0:v>=a.height){L.hitSide=!0;break}v+=s*5}return L}var Rt=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new nt,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};Rt.prototype.init=function(e){var n=this,s=this,i=s.cm,a=s.div=e.lineDiv;a.contentEditable=!0,Vl(a,i.options.spellcheck,i.options.autocorrect,i.options.autocapitalize);function f(S){for(var C=S.target;C;C=C.parentNode){if(C==a)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(C.className))break}return!1}it(a,"paste",function(S){!f(S)||Yt(i,S)||Gu(S,i)||k<=11&&setTimeout(fn(i,function(){return n.updateFromDOM()}),20)}),it(a,"compositionstart",function(S){n.composing={data:S.data,done:!1}}),it(a,"compositionupdate",function(S){n.composing||(n.composing={data:S.data,done:!1})}),it(a,"compositionend",function(S){n.composing&&(S.data!=n.composing.data&&n.readFromDOMSoon(),n.composing.done=!0)}),it(a,"touchstart",function(){return s.forceCompositionEnd()}),it(a,"input",function(){n.composing||n.readFromDOMSoon()});function v(S){if(!(!f(S)||Yt(i,S))){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()}),S.type=="cut"&&i.replaceSelection("",null,"cut");else if(i.options.lineWiseCopyCut){var C=Yl(i);no({lineWise:!0,text:C.text}),S.type=="cut"&&i.operation(function(){i.setSelections(C.ranges,0,Bt),i.replaceSelection("",null,"cut")})}else return;if(S.clipboardData){S.clipboardData.clearData();var L=ii.text.join(`
`);if(S.clipboardData.setData("Text",L),S.clipboardData.getData("Text")==L){S.preventDefault();return}}var K=Jl(),J=K.firstChild;Vl(J),i.display.lineSpace.insertBefore(K,i.display.lineSpace.firstChild),J.value=ii.text.join(`
`);var le=F(Ue(a));Q(J),setTimeout(function(){i.display.lineSpace.removeChild(K),le.focus(),le==a&&s.showPrimarySelection()},50)}}it(a,"copy",v),it(a,"cut",v)},Rt.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},Rt.prototype.prepareSelection=function(){var e=Cl(this.cm,!1);return e.focus=F(Ue(this.div))==this.div,e},Rt.prototype.showSelection=function(e,n){!e||!this.cm.display.view.length||((e.focus||n)&&this.showPrimarySelection(),this.showMultipleSelections(e))},Rt.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},Rt.prototype.showPrimarySelection=function(){var e=this.getSelection(),n=this.cm,s=n.doc.sel.primary(),i=s.from(),a=s.to();if(n.display.viewTo==n.display.viewFrom||i.line>=n.display.viewTo||a.line<n.display.viewFrom){e.removeAllRanges();return}var f=Qo(n,e.anchorNode,e.anchorOffset),v=Qo(n,e.focusNode,e.focusOffset);if(!(f&&!f.bad&&v&&!v.bad&&qe(Wr(f,v),i)==0&&qe(hn(f,v),a)==0)){var S=n.display.view,C=i.line>=n.display.viewFrom&&Vu(n,i)||{node:S[0].measure.map[2],offset:0},L=a.line<n.display.viewTo&&Vu(n,a);if(!L){var K=S[S.length-1].measure,J=K.maps?K.maps[K.maps.length-1]:K.map;L={node:J[J.length-1],offset:J[J.length-2]-J[J.length-3]}}if(!C||!L){e.removeAllRanges();return}var le=e.rangeCount&&e.getRangeAt(0),ie;try{ie=Z(C.node,C.offset,L.offset,L.node)}catch{}ie&&(!m&&n.state.focused?(e.collapse(C.node,C.offset),ie.collapsed||(e.removeAllRanges(),e.addRange(ie))):(e.removeAllRanges(),e.addRange(ie)),le&&e.anchorNode==null?e.addRange(le):m&&this.startGracePeriod()),this.rememberSelection()}},Rt.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout(function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation(function(){return e.cm.curOp.selectionChanged=!0})},20)},Rt.prototype.showMultipleSelections=function(e){Se(this.cm.display.cursorDiv,e.cursors),Se(this.cm.display.selectionDiv,e.selection)},Rt.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},Rt.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var n=e.getRangeAt(0).commonAncestorContainer;return O(this.div,n)},Rt.prototype.focus=function(){this.cm.options.readOnly!="nocursor"&&((!this.selectionInEditor()||F(Ue(this.div))!=this.div)&&this.showSelection(this.prepareSelection(),!0),this.div.focus())},Rt.prototype.blur=function(){this.div.blur()},Rt.prototype.getField=function(){return this.div},Rt.prototype.supportsTouch=function(){return!0},Rt.prototype.receivedFocus=function(){var e=this,n=this;this.selectionInEditor()?setTimeout(function(){return e.pollSelection()},20):En(this.cm,function(){return n.cm.curOp.selectionChanged=!0});function s(){n.cm.state.focused&&(n.pollSelection(),n.polling.set(n.cm.options.pollInterval,s))}this.polling.set(this.cm.options.pollInterval,s)},Rt.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},Rt.prototype.pollSelection=function(){if(!(this.readDOMTimeout!=null||this.gracePeriod||!this.selectionChanged())){var e=this.getSelection(),n=this.cm;if(A&&j&&this.cm.display.gutterSpecs.length&&Ql(e.anchorNode)){this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),this.focus();return}if(!this.composing){this.rememberSelection();var s=Qo(n,e.anchorNode,e.anchorOffset),i=Qo(n,e.focusNode,e.focusOffset);s&&i&&En(n,function(){Hn(n.doc,Fn(s,i),Bt),(s.bad||i.bad)&&(n.curOp.selectionChanged=!0)})}}},Rt.prototype.pollContent=function(){this.readDOMTimeout!=null&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e=this.cm,n=e.display,s=e.doc.sel.primary(),i=s.from(),a=s.to();if(i.ch==0&&i.line>e.firstLine()&&(i=he(i.line-1,Qe(e.doc,i.line-1).length)),a.ch==Qe(e.doc,a.line).text.length&&a.line<e.lastLine()&&(a=he(a.line+1,0)),i.line<n.viewFrom||a.line>n.viewTo-1)return!1;var f,v,S;i.line==n.viewFrom||(f=Ni(e,i.line))==0?(v=P(n.view[0].line),S=n.view[0].node):(v=P(n.view[f].line),S=n.view[f-1].node.nextSibling);var C=Ni(e,a.line),L,K;if(C==n.view.length-1?(L=n.viewTo-1,K=n.lineDiv.lastChild):(L=P(n.view[C+1].line)-1,K=n.view[C+1].node.previousSibling),!S)return!1;for(var J=e.doc.splitLines(Tp(e,S,K,v,L)),le=Nr(e.doc,he(v,0),he(L,Qe(e.doc,L).text.length));J.length>1&&le.length>1;)if(We(J)==We(le))J.pop(),le.pop(),L--;else if(J[0]==le[0])J.shift(),le.shift(),v++;else break;for(var ie=0,xe=0,Ce=J[0],Ae=le[0],Ee=Math.min(Ce.length,Ae.length);ie<Ee&&Ce.charCodeAt(ie)==Ae.charCodeAt(ie);)++ie;for(var He=We(J),ze=We(le),Je=Math.min(He.length-(J.length==1?ie:0),ze.length-(le.length==1?ie:0));xe<Je&&He.charCodeAt(He.length-xe-1)==ze.charCodeAt(ze.length-xe-1);)++xe;if(J.length==1&&le.length==1&&v==i.line)for(;ie&&ie>i.ch&&He.charCodeAt(He.length-xe-1)==ze.charCodeAt(ze.length-xe-1);)ie--,xe++;J[J.length-1]=He.slice(0,He.length-xe).replace(/^\u200b+/,""),J[0]=J[0].slice(ie).replace(/\u200b+$/,"");var ct=he(v,ie),Ze=he(L,le.length?We(le).length-xe:0);if(J.length>1||J[0]||qe(ct,Ze))return ra(e.doc,J,ct,Ze,"+input"),!0},Rt.prototype.ensurePolled=function(){this.forceCompositionEnd()},Rt.prototype.reset=function(){this.forceCompositionEnd()},Rt.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},Rt.prototype.readFromDOMSoon=function(){var e=this;this.readDOMTimeout==null&&(this.readDOMTimeout=setTimeout(function(){if(e.readDOMTimeout=null,e.composing)if(e.composing.done)e.composing=null;else return;e.updateFromDOM()},80))},Rt.prototype.updateFromDOM=function(){var e=this;(this.cm.isReadOnly()||!this.pollContent())&&En(this.cm,function(){return ur(e.cm)})},Rt.prototype.setUneditable=function(e){e.contentEditable="false"},Rt.prototype.onKeyPress=function(e){e.charCode==0||this.composing||(e.preventDefault(),this.cm.isReadOnly()||fn(this.cm,Gl)(this.cm,String.fromCharCode(e.charCode==null?e.keyCode:e.charCode),0))},Rt.prototype.readOnlyChanged=function(e){this.div.contentEditable=String(e!="nocursor")},Rt.prototype.onContextMenu=function(){},Rt.prototype.resetPosition=function(){},Rt.prototype.needsContentAttribute=!0;function Vu(e,n){var s=vl(e,n.line);if(!s||s.hidden)return null;var i=Qe(e.doc,n.line),a=Mc(s,i,n.line),f=St(i,e.doc.direction),v="left";if(f){var S=Ir(f,n.ch);v=S%2?"right":"left"}var C=To(a.map,n.ch,v);return C.offset=C.collapse=="right"?C.end:C.start,C}function Ql(e){for(var n=e;n;n=n.parentNode)if(/CodeMirror-gutter-wrapper/.test(n.className))return!0;return!1}function Pr(e,n){return n&&(e.bad=!0),e}function Tp(e,n,s,i,a){var f="",v=!1,S=e.doc.lineSeparator(),C=!1;function L(ie){return function(xe){return xe.id==ie}}function K(){v&&(f+=S,C&&(f+=S),v=C=!1)}function J(ie){ie&&(K(),f+=ie)}function le(ie){if(ie.nodeType==1){var xe=ie.getAttribute("cm-text");if(xe){J(xe);return}var Ce=ie.getAttribute("cm-marker"),Ae;if(Ce){var Ee=e.findMarks(he(i,0),he(a+1,0),L(+Ce));Ee.length&&(Ae=Ee[0].find(0))&&J(Nr(e.doc,Ae.from,Ae.to).join(S));return}if(ie.getAttribute("contenteditable")=="false")return;var He=/^(pre|div|p|li|table|br)$/i.test(ie.nodeName);if(!/^br$/i.test(ie.nodeName)&&ie.textContent.length==0)return;He&&K();for(var ze=0;ze<ie.childNodes.length;ze++)le(ie.childNodes[ze]);/^(pre|p)$/i.test(ie.nodeName)&&(C=!0),He&&(v=!0)}else ie.nodeType==3&&J(ie.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;le(n),n!=s;)n=n.nextSibling,C=!1;return f}function Qo(e,n,s){var i;if(n==e.display.lineDiv){if(i=e.display.lineDiv.childNodes[s],!i)return Pr(e.clipPos(he(e.display.viewTo-1)),!0);n=null,s=0}else for(i=n;;i=i.parentNode){if(!i||i==e.display.lineDiv)return null;if(i.parentNode&&i.parentNode==e.display.lineDiv)break}for(var a=0;a<e.display.view.length;a++){var f=e.display.view[a];if(f.node==i)return Ju(f,n,s)}}function Ju(e,n,s){var i=e.text.firstChild,a=!1;if(!n||!O(i,n))return Pr(he(P(e.line),0),!0);if(n==i&&(a=!0,n=i.childNodes[s],s=0,!n)){var f=e.rest?We(e.rest):e.line;return Pr(he(P(f),f.text.length),a)}var v=n.nodeType==3?n:null,S=n;for(!v&&n.childNodes.length==1&&n.firstChild.nodeType==3&&(v=n.firstChild,s&&(s=v.nodeValue.length));S.parentNode!=i;)S=S.parentNode;var C=e.measure,L=C.maps;function K(Ae,Ee,He){for(var ze=-1;ze<(L?L.length:0);ze++)for(var Je=ze<0?C.map:L[ze],ct=0;ct<Je.length;ct+=3){var Ze=Je[ct+2];if(Ze==Ae||Ze==Ee){var _t=P(ze<0?e.line:e.rest[ze]),jt=Je[ct]+He;return(He<0||Ze!=Ae)&&(jt=Je[ct+(He?1:0)]),he(_t,jt)}}}var J=K(v,S,s);if(J)return Pr(J,a);for(var le=S.nextSibling,ie=v?v.nodeValue.length-s:0;le;le=le.nextSibling){if(J=K(le,le.firstChild,0),J)return Pr(he(J.line,J.ch-ie),a);ie+=le.textContent.length}for(var xe=S.previousSibling,Ce=s;xe;xe=xe.previousSibling){if(J=K(xe,xe.firstChild,-1),J)return Pr(he(J.line,J.ch+Ce),a);Ce+=xe.textContent.length}}var gn=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new nt,this.hasSelection=!1,this.composing=null,this.resetting=!1};gn.prototype.init=function(e){var n=this,s=this,i=this.cm;this.createField(e);var a=this.textarea;e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),E&&(a.style.width="0px"),it(a,"input",function(){x&&k>=9&&n.hasSelection&&(n.hasSelection=null),s.poll()}),it(a,"paste",function(v){Yt(i,v)||Gu(v,i)||(i.state.pasteIncoming=+new Date,s.fastPoll())});function f(v){if(!Yt(i,v)){if(i.somethingSelected())no({lineWise:!1,text:i.getSelections()});else if(i.options.lineWiseCopyCut){var S=Yl(i);no({lineWise:!0,text:S.text}),v.type=="cut"?i.setSelections(S.ranges,null,Bt):(s.prevInput="",a.value=S.text.join(`
`),Q(a))}else return;v.type=="cut"&&(i.state.cutIncoming=+new Date)}}it(a,"cut",f),it(a,"copy",f),it(e.scroller,"paste",function(v){if(!(Vi(e,v)||Yt(i,v))){if(!a.dispatchEvent){i.state.pasteIncoming=+new Date,s.focus();return}var S=new Event("paste");S.clipboardData=v.clipboardData,a.dispatchEvent(S)}}),it(e.lineSpace,"selectstart",function(v){Vi(e,v)||Jt(v)}),it(a,"compositionstart",function(){var v=i.getCursor("from");s.composing&&s.composing.range.clear(),s.composing={start:v,range:i.markText(v,i.getCursor("to"),{className:"CodeMirror-composing"})}}),it(a,"compositionend",function(){s.composing&&(s.poll(),s.composing.range.clear(),s.composing=null)})},gn.prototype.createField=function(e){this.wrapper=Jl(),this.textarea=this.wrapper.firstChild;var n=this.cm.options;Vl(this.textarea,n.spellcheck,n.autocorrect,n.autocapitalize)},gn.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},gn.prototype.prepareSelection=function(){var e=this.cm,n=e.display,s=e.doc,i=Cl(e);if(e.options.moveInputWithCursor){var a=Sn(e,s.sel.primary().head,"div"),f=n.wrapper.getBoundingClientRect(),v=n.lineDiv.getBoundingClientRect();i.teTop=Math.max(0,Math.min(n.wrapper.clientHeight-10,a.top+v.top-f.top)),i.teLeft=Math.max(0,Math.min(n.wrapper.clientWidth-10,a.left+v.left-f.left))}return i},gn.prototype.showSelection=function(e){var n=this.cm,s=n.display;Se(s.cursorDiv,e.cursors),Se(s.selectionDiv,e.selection),e.teTop!=null&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},gn.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var n=this.cm;if(this.resetting=!0,n.somethingSelected()){this.prevInput="";var s=n.getSelection();this.textarea.value=s,n.state.focused&&Q(this.textarea),x&&k>=9&&(this.hasSelection=s)}else e||(this.prevInput=this.textarea.value="",x&&k>=9&&(this.hasSelection=null));this.resetting=!1}},gn.prototype.getField=function(){return this.textarea},gn.prototype.supportsTouch=function(){return!1},gn.prototype.focus=function(){if(this.cm.options.readOnly!="nocursor"&&(!W||F(Ue(this.textarea))!=this.textarea))try{this.textarea.focus()}catch{}},gn.prototype.blur=function(){this.textarea.blur()},gn.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},gn.prototype.receivedFocus=function(){this.slowPoll()},gn.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,function(){e.poll(),e.cm.state.focused&&e.slowPoll()})},gn.prototype.fastPoll=function(){var e=!1,n=this;n.pollingFast=!0;function s(){var i=n.poll();!i&&!e?(e=!0,n.polling.set(60,s)):(n.pollingFast=!1,n.slowPoll())}n.polling.set(20,s)},gn.prototype.poll=function(){var e=this,n=this.cm,s=this.textarea,i=this.prevInput;if(this.contextMenuPending||this.resetting||!n.state.focused||Vr(s)&&!i&&!this.composing||n.isReadOnly()||n.options.disableInput||n.state.keySeq)return!1;var a=s.value;if(a==i&&!n.somethingSelected())return!1;if(x&&k>=9&&this.hasSelection===a||H&&/[\uf700-\uf7ff]/.test(a))return n.display.input.reset(),!1;if(n.doc.sel==n.display.selForContextMenu){var f=a.charCodeAt(0);if(f==8203&&!i&&(i="​"),f==8666)return this.reset(),this.cm.execCommand("undo")}for(var v=0,S=Math.min(i.length,a.length);v<S&&i.charCodeAt(v)==a.charCodeAt(v);)++v;return En(n,function(){Gl(n,a.slice(v),i.length-v,null,e.composing?"*compose":null),a.length>1e3||a.indexOf(`
`)>-1?s.value=e.prevInput="":e.prevInput=a,e.composing&&(e.composing.range.clear(),e.composing.range=n.markText(e.composing.start,n.getCursor("to"),{className:"CodeMirror-composing"}))}),!0},gn.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},gn.prototype.onKeyPress=function(){x&&k>=9&&(this.hasSelection=null),this.fastPoll()},gn.prototype.onContextMenu=function(e){var n=this,s=n.cm,i=s.display,a=n.textarea;n.contextMenuPending&&n.contextMenuPending();var f=bs(s,e),v=i.scroller.scrollTop;if(!f||B)return;var S=s.options.resetSelectionOnContextMenu;S&&s.doc.sel.contains(f)==-1&&fn(s,Hn)(s.doc,Fn(f),Bt);var C=a.style.cssText,L=n.wrapper.style.cssText,K=n.wrapper.offsetParent.getBoundingClientRect();n.wrapper.style.cssText="position: static",a.style.cssText=`position: absolute; width: 30px; height: 30px;
      top: `+(e.clientY-K.top-5)+"px; left: "+(e.clientX-K.left-5)+`px;
      z-index: 1000; background: `+(x?"rgba(255, 255, 255, .05)":"transparent")+`;
      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);`;var J;T&&(J=a.ownerDocument.defaultView.scrollY),i.input.focus(),T&&a.ownerDocument.defaultView.scrollTo(null,J),i.input.reset(),s.somethingSelected()||(a.value=n.prevInput=" "),n.contextMenuPending=ie,i.selForContextMenu=s.doc.sel,clearTimeout(i.detectingSelectAll);function le(){if(a.selectionStart!=null){var Ce=s.somethingSelected(),Ae="​"+(Ce?a.value:"");a.value="⇚",a.value=Ae,n.prevInput=Ce?"":"​",a.selectionStart=1,a.selectionEnd=Ae.length,i.selForContextMenu=s.doc.sel}}function ie(){if(n.contextMenuPending==ie&&(n.contextMenuPending=!1,n.wrapper.style.cssText=L,a.style.cssText=C,x&&k<9&&i.scrollbars.setScrollTop(i.scroller.scrollTop=v),a.selectionStart!=null)){(!x||x&&k<9)&&le();var Ce=0,Ae=function(){i.selForContextMenu==s.doc.sel&&a.selectionStart==0&&a.selectionEnd>0&&n.prevInput=="​"?fn(s,rs)(s):Ce++<10?i.detectingSelectAll=setTimeout(Ae,500):(i.selForContextMenu=null,i.input.reset())};i.detectingSelectAll=setTimeout(Ae,200)}}if(x&&k>=9&&le(),ke){gr(e);var xe=function(){en(window,"mouseup",xe),setTimeout(ie,20)};it(window,"mouseup",xe)}else setTimeout(ie,50)},gn.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled=e=="nocursor",this.textarea.readOnly=!!e},gn.prototype.setUneditable=function(){},gn.prototype.needsContentAttribute=!1;function fd(e,n){if(n=n?$e(n):{},n.value=e.value,!n.tabindex&&e.tabIndex&&(n.tabindex=e.tabIndex),!n.placeholder&&e.placeholder&&(n.placeholder=e.placeholder),n.autofocus==null){var s=F(Ue(e));n.autofocus=s==e||e.getAttribute("autofocus")!=null&&s==document.body}function i(){e.value=S.getValue()}var a;if(e.form&&(it(e.form,"submit",i),!n.leaveSubmitMethodAlone)){var f=e.form;a=f.submit;try{var v=f.submit=function(){i(),f.submit=a,f.submit(),f.submit=v}}catch{}}n.finishInit=function(C){C.save=i,C.getTextArea=function(){return e},C.toTextArea=function(){C.toTextArea=isNaN,i(),e.parentNode.removeChild(C.getWrapperElement()),e.style.display="",e.form&&(en(e.form,"submit",i),!n.leaveSubmitMethodAlone&&typeof e.form.submit=="function"&&(e.form.submit=a))}},e.style.display="none";var S=Zt(function(C){return e.parentNode.insertBefore(C,e.nextSibling)},n);return S}function Zo(e){e.off=en,e.on=it,e.wheelEventPixels=js,e.Doc=At,e.splitLines=On,e.countColumn=Ie,e.findColumn=lt,e.isWordChar=Ge,e.Pass=Kt,e.signal=Dt,e.Line=rt,e.changeEnd=Wn,e.scrollbarModel=Gc,e.Pos=he,e.cmpPos=qe,e.modes=oi,e.mimeModes=zr,e.resolveMode=Wi,e.getMode=jr,e.modeExtensions=_i,e.extendMode=us,e.copyState=mt,e.startState=Fr,e.innerMode=li,e.commands=Za,e.keyMap=Di,e.keyName=Pu,e.isModifierKey=Eu,e.lookupKey=la,e.normalizeKeyMap=Zc,e.StringStream=Xt,e.SharedTextMarker=sa,e.TextMarker=xi,e.LineWidget=Ii,e.e_preventDefault=Jt,e.e_stopPropagation=mr,e.e_stop=gr,e.addClass=q,e.contains=O,e.rmClass=Me,e.keyNames=ri}br(Zt),Xl(Zt);var dr="iter insert remove copy getEditor constructor".split(" ");for(var Zl in At.prototype)At.prototype.hasOwnProperty(Zl)&&Ve(dr,Zl)<0&&(Zt.prototype[Zl]=(function(e){return function(){return e.apply(this.doc,arguments)}})(At.prototype[Zl]));return yn(At),Zt.inputStyles={textarea:gn,contenteditable:Rt},Zt.defineMode=function(e){!Zt.defaults.mode&&e!="null"&&(Zt.defaults.mode=e),sr.apply(this,arguments)},Zt.defineMIME=Si,Zt.defineMode("null",function(){return{token:function(e){return e.skipToEnd()}}}),Zt.defineMIME("text/plain","null"),Zt.defineExtension=function(e,n){Zt.prototype[e]=n},Zt.defineDocExtension=function(e,n){At.prototype[e]=n},Zt.fromTextArea=fd,Zo(Zt),Zt.version="5.65.21",Zt}))})(Hd)),Hd.exports}var y0=Tr();const lc=$m(y0);var Qf={exports:{}},Zf;function v0(){return Zf||(Zf=1,(function(l,u){(function(d){d(Tr())})(function(d){function h(k){return new RegExp("^(("+k.join(")|(")+"))\\b")}var m=h(["and","or","not","is"]),g=["as","assert","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","lambda","pass","raise","return","try","while","with","yield","in","False","True"],_=["abs","all","any","bin","bool","bytearray","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip","__import__","NotImplemented","Ellipsis","__debug__"];d.registerHelper("hintWords","python",g.concat(_).concat(["exec","print"]));function b(k){return k.scopes[k.scopes.length-1]}d.defineMode("python",function(k,T){for(var I="error",j=T.delimiters||T.singleDelimiters||/^[\(\)\[\]\{\}@,:`=;\.\\]/,G=[T.singleOperators,T.doubleOperators,T.doubleDelimiters,T.tripleDelimiters,T.operators||/^([-+*/%\/&|^]=?|[<>=]+|\/\/=?|\*\*=?|!=|[~!@]|\.\.\.)/],B=0;B<G.length;B++)G[B]||G.splice(B--,1);var $=T.hangingIndent||k.indentUnit,U=g,N=_;T.extra_keywords!=null&&(U=U.concat(T.extra_keywords)),T.extra_builtins!=null&&(N=N.concat(T.extra_builtins));var E=!(T.version&&Number(T.version)<3);if(E){var A=T.identifiers||/^[_A-Za-z\u00A1-\uFFFF][_A-Za-z0-9\u00A1-\uFFFF]*/;U=U.concat(["nonlocal","None","aiter","anext","async","await","breakpoint","match","case"]),N=N.concat(["ascii","bytes","exec","print"]);var W=new RegExp(`^(([rbuf]|(br)|(rb)|(fr)|(rf))?('{3}|"{3}|['"]))`,"i")}else{var A=T.identifiers||/^[_A-Za-z][_A-Za-z0-9]*/;U=U.concat(["exec","print"]),N=N.concat(["apply","basestring","buffer","cmp","coerce","execfile","file","intern","long","raw_input","reduce","reload","unichr","unicode","xrange","None"]);var W=new RegExp(`^(([rubf]|(ur)|(br))?('{3}|"{3}|['"]))`,"i")}var H=h(U),se=h(N);function Y(te,Z){var O=te.sol()&&Z.lastToken!="\\";if(O&&(Z.indent=te.indentation()),O&&b(Z).type=="py"){var F=b(Z).offset;if(te.eatSpace()){var q=te.indentation();return q>F?ue(Z):q<F&&ee(te,Z)&&te.peek()!="#"&&(Z.errorToken=!0),null}else{var z=re(te,Z);return F>0&&ee(te,Z)&&(z+=" "+I),z}}return re(te,Z)}function re(te,Z,O){if(te.eatSpace())return null;if(!O&&te.match(/^#.*/))return"comment";if(te.match(/^[0-9\.]/,!1)){var F=!1;if(te.match(/^[\d_]*\.\d+(e[\+\-]?\d+)?/i)&&(F=!0),te.match(/^[\d_]+\.\d*/)&&(F=!0),te.match(/^\.\d+/)&&(F=!0),F)return te.eat(/J/i),"number";var q=!1;if(te.match(/^0x[0-9a-f_]+/i)&&(q=!0),te.match(/^0b[01_]+/i)&&(q=!0),te.match(/^0o[0-7_]+/i)&&(q=!0),te.match(/^[1-9][\d_]*(e[\+\-]?[\d_]+)?/)&&(te.eat(/J/i),q=!0),te.match(/^0(?![\dx])/i)&&(q=!0),q)return te.eat(/L/i),"number"}if(te.match(W)){var z=te.current().toLowerCase().indexOf("f")!==-1;return z?(Z.tokenize=ye(te.current(),Z.tokenize),Z.tokenize(te,Z)):(Z.tokenize=ke(te.current(),Z.tokenize),Z.tokenize(te,Z))}for(var Q=0;Q<G.length;Q++)if(te.match(G[Q]))return"operator";return te.match(j)?"punctuation":Z.lastToken=="."&&te.match(A)?"property":te.match(H)||te.match(m)?"keyword":te.match(se)?"builtin":te.match(/^(self|cls)\b/)?"variable-2":te.match(A)?Z.lastToken=="def"||Z.lastToken=="class"?"def":"variable":(te.next(),O?null:I)}function ye(te,Z){for(;"rubf".indexOf(te.charAt(0).toLowerCase())>=0;)te=te.substr(1);var O=te.length==1,F="string";function q(Q){return function(we,je){var Ue=re(we,je,!0);return Ue=="punctuation"&&(we.current()=="{"?je.tokenize=q(Q+1):we.current()=="}"&&(Q>1?je.tokenize=q(Q-1):je.tokenize=z)),Ue}}function z(Q,we){for(;!Q.eol();)if(Q.eatWhile(/[^'"\{\}\\]/),Q.eat("\\")){if(Q.next(),O&&Q.eol())return F}else{if(Q.match(te))return we.tokenize=Z,F;if(Q.match("{{"))return F;if(Q.match("{",!1))return we.tokenize=q(0),Q.current()?F:we.tokenize(Q,we);if(Q.match("}}"))return F;if(Q.match("}"))return I;Q.eat(/['"]/)}if(O){if(T.singleLineStringErrors)return I;we.tokenize=Z}return F}return z.isString=!0,z}function ke(te,Z){for(;"rubf".indexOf(te.charAt(0).toLowerCase())>=0;)te=te.substr(1);var O=te.length==1,F="string";function q(z,Q){for(;!z.eol();)if(z.eatWhile(/[^'"\\]/),z.eat("\\")){if(z.next(),O&&z.eol())return F}else{if(z.match(te))return Q.tokenize=Z,F;z.eat(/['"]/)}if(O){if(T.singleLineStringErrors)return I;Q.tokenize=Z}return F}return q.isString=!0,q}function ue(te){for(;b(te).type!="py";)te.scopes.pop();te.scopes.push({offset:b(te).offset+k.indentUnit,type:"py",align:null})}function Me(te,Z,O){var F=te.match(/^[\s\[\{\(]*(?:#|$)/,!1)?null:te.column()+1;Z.scopes.push({offset:Z.indent+$,type:O,align:F})}function ee(te,Z){for(var O=te.indentation();Z.scopes.length>1&&b(Z).offset>O;){if(b(Z).type!="py")return!0;Z.scopes.pop()}return b(Z).offset!=O}function Se(te,Z){te.sol()&&(Z.beginningOfLine=!0,Z.dedent=!1);var O=Z.tokenize(te,Z),F=te.current();if(Z.beginningOfLine&&F=="@")return te.match(A,!1)?"meta":E?"operator":I;if(/\S/.test(F)&&(Z.beginningOfLine=!1),(O=="variable"||O=="builtin")&&Z.lastToken=="meta"&&(O="meta"),(F=="pass"||F=="return")&&(Z.dedent=!0),F=="lambda"&&(Z.lambda=!0),F==":"&&!Z.lambda&&b(Z).type=="py"&&te.match(/^\s*(?:#|$)/,!1)&&ue(Z),F.length==1&&!/string|comment/.test(O)){var q="[({".indexOf(F);if(q!=-1&&Me(te,Z,"])}".slice(q,q+1)),q="])}".indexOf(F),q!=-1)if(b(Z).type==F)Z.indent=Z.scopes.pop().offset-$;else return I}return Z.dedent&&te.eol()&&b(Z).type=="py"&&Z.scopes.length>1&&Z.scopes.pop(),O}var R={startState:function(te){return{tokenize:Y,scopes:[{offset:te||0,type:"py",align:null}],indent:te||0,lastToken:null,lambda:!1,dedent:0}},token:function(te,Z){var O=Z.errorToken;O&&(Z.errorToken=!1);var F=Se(te,Z);return F&&F!="comment"&&(Z.lastToken=F=="keyword"||F=="punctuation"?te.current():F),F=="punctuation"&&(F=null),te.eol()&&Z.lambda&&(Z.lambda=!1),O?F+" "+I:F},indent:function(te,Z){if(te.tokenize!=Y)return te.tokenize.isString?d.Pass:0;var O=b(te),F=O.type==Z.charAt(0)||O.type=="py"&&!te.dedent&&/^(else:|elif |except |finally:)/.test(Z);return O.align!=null?O.align-(F?1:0):O.offset-(F?$:0)},electricInput:/^\s*([\}\]\)]|else:|elif |except |finally:)$/,closeBrackets:{triples:`'"`},lineComment:"#",fold:"indent"};return R}),d.defineMIME("text/x-python","python");var x=function(k){return k.split(" ")};d.defineMIME("text/x-cython",{name:"python",extra_keywords:x("by cdef cimport cpdef ctypedef enum except extern gil include nogil property public readonly struct union DEF IF ELIF ELSE")})})})()),Qf.exports}v0();var em={exports:{}},tm;function _g(){return tm||(tm=1,(function(l,u){(function(d){d(Tr())})(function(d){d.defineMode("javascript",function(h,m){var g=h.indentUnit,_=m.statementIndent,b=m.jsonld,x=m.json||b,k=m.trackScope!==!1,T=m.typescript,I=m.wordCharacters||/[\w$\xa1-\uffff]/,j=(function(){function P(Ut){return{type:Ut,style:"keyword"}}var V=P("keyword a"),be=P("keyword b"),Le=P("keyword c"),he=P("keyword d"),qe=P("operator"),Tt={type:"atom",style:"atom"};return{if:P("if"),while:V,with:V,else:be,do:be,try:be,finally:be,return:he,break:he,continue:he,new:P("new"),delete:Le,void:Le,throw:Le,debugger:P("debugger"),var:P("var"),const:P("var"),let:P("var"),function:P("function"),catch:P("catch"),for:P("for"),switch:P("switch"),case:P("case"),default:P("default"),in:qe,typeof:qe,instanceof:qe,true:Tt,false:Tt,null:Tt,undefined:Tt,NaN:Tt,Infinity:Tt,this:P("this"),class:P("class"),super:P("atom"),yield:Le,export:P("export"),import:P("import"),extends:Le,await:Le}})(),G=/[+\-*&%=<>!?|~^@]/,B=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function $(P){for(var V=!1,be,Le=!1;(be=P.next())!=null;){if(!V){if(be=="/"&&!Le)return;be=="["?Le=!0:Le&&be=="]"&&(Le=!1)}V=!V&&be=="\\"}}var U,N;function E(P,V,be){return U=P,N=be,V}function A(P,V){var be=P.next();if(be=='"'||be=="'")return V.tokenize=W(be),V.tokenize(P,V);if(be=="."&&P.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return E("number","number");if(be=="."&&P.match(".."))return E("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(be))return E(be);if(be=="="&&P.eat(">"))return E("=>","operator");if(be=="0"&&P.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return E("number","number");if(/\d/.test(be))return P.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),E("number","number");if(be=="/")return P.eat("*")?(V.tokenize=H,H(P,V)):P.eat("/")?(P.skipToEnd(),E("comment","comment")):Mn(P,V,1)?($(P),P.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),E("regexp","string-2")):(P.eat("="),E("operator","operator",P.current()));if(be=="`")return V.tokenize=se,se(P,V);if(be=="#"&&P.peek()=="!")return P.skipToEnd(),E("meta","meta");if(be=="#"&&P.eatWhile(I))return E("variable","property");if(be=="<"&&P.match("!--")||be=="-"&&P.match("->")&&!/\S/.test(P.string.slice(0,P.start)))return P.skipToEnd(),E("comment","comment");if(G.test(be))return(be!=">"||!V.lexical||V.lexical.type!=">")&&(P.eat("=")?(be=="!"||be=="=")&&P.eat("="):/[<>*+\-|&?]/.test(be)&&(P.eat(be),be==">"&&P.eat(be))),be=="?"&&P.eat(".")?E("."):E("operator","operator",P.current());if(I.test(be)){P.eatWhile(I);var Le=P.current();if(V.lastType!="."){if(j.propertyIsEnumerable(Le)){var he=j[Le];return E(he.type,he.style,Le)}if(Le=="async"&&P.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return E("async","keyword",Le)}return E("variable","variable",Le)}}function W(P){return function(V,be){var Le=!1,he;if(b&&V.peek()=="@"&&V.match(B))return be.tokenize=A,E("jsonld-keyword","meta");for(;(he=V.next())!=null&&!(he==P&&!Le);)Le=!Le&&he=="\\";return Le||(be.tokenize=A),E("string","string")}}function H(P,V){for(var be=!1,Le;Le=P.next();){if(Le=="/"&&be){V.tokenize=A;break}be=Le=="*"}return E("comment","comment")}function se(P,V){for(var be=!1,Le;(Le=P.next())!=null;){if(!be&&(Le=="`"||Le=="$"&&P.eat("{"))){V.tokenize=A;break}be=!be&&Le=="\\"}return E("quasi","string-2",P.current())}var Y="([{}])";function re(P,V){V.fatArrowAt&&(V.fatArrowAt=null);var be=P.string.indexOf("=>",P.start);if(!(be<0)){if(T){var Le=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(P.string.slice(P.start,be));Le&&(be=Le.index)}for(var he=0,qe=!1,Tt=be-1;Tt>=0;--Tt){var Ut=P.string.charAt(Tt),hn=Y.indexOf(Ut);if(hn>=0&&hn<3){if(!he){++Tt;break}if(--he==0){Ut=="("&&(qe=!0);break}}else if(hn>=3&&hn<6)++he;else if(I.test(Ut))qe=!0;else if(/["'\/`]/.test(Ut))for(;;--Tt){if(Tt==0)return;var Wr=P.string.charAt(Tt-1);if(Wr==Ut&&P.string.charAt(Tt-2)!="\\"){Tt--;break}}else if(qe&&!he){++Tt;break}}qe&&!he&&(V.fatArrowAt=Tt)}}var ye={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function ke(P,V,be,Le,he,qe){this.indented=P,this.column=V,this.type=be,this.prev=he,this.info=qe,Le!=null&&(this.align=Le)}function ue(P,V){if(!k)return!1;for(var be=P.localVars;be;be=be.next)if(be.name==V)return!0;for(var Le=P.context;Le;Le=Le.prev)for(var be=Le.vars;be;be=be.next)if(be.name==V)return!0}function Me(P,V,be,Le,he){var qe=P.cc;for(ee.state=P,ee.stream=he,ee.marked=null,ee.cc=qe,ee.style=V,P.lexical.hasOwnProperty("align")||(P.lexical.align=!0);;){var Tt=qe.length?qe.pop():x?Ve:Ie;if(Tt(be,Le)){for(;qe.length&&qe[qe.length-1].lex;)qe.pop()();return ee.marked?ee.marked:be=="variable"&&ue(P,Le)?"variable-2":V}}}var ee={state:null,marked:null,cc:null};function Se(){for(var P=arguments.length-1;P>=0;P--)ee.cc.push(arguments[P])}function R(){return Se.apply(null,arguments),!0}function te(P,V){for(var be=V;be;be=be.next)if(be.name==P)return!0;return!1}function Z(P){var V=ee.state;if(ee.marked="def",!!k){if(V.context){if(V.lexical.info=="var"&&V.context&&V.context.block){var be=O(P,V.context);if(be!=null){V.context=be;return}}else if(!te(P,V.localVars)){V.localVars=new z(P,V.localVars);return}}m.globalVars&&!te(P,V.globalVars)&&(V.globalVars=new z(P,V.globalVars))}}function O(P,V){if(V)if(V.block){var be=O(P,V.prev);return be?be==V.prev?V:new q(be,V.vars,!0):null}else return te(P,V.vars)?V:new q(V.prev,new z(P,V.vars),!1);else return null}function F(P){return P=="public"||P=="private"||P=="protected"||P=="abstract"||P=="readonly"}function q(P,V,be){this.prev=P,this.vars=V,this.block=be}function z(P,V){this.name=P,this.next=V}var Q=new z("this",new z("arguments",null));function we(){ee.state.context=new q(ee.state.context,ee.state.localVars,!1),ee.state.localVars=Q}function je(){ee.state.context=new q(ee.state.context,ee.state.localVars,!0),ee.state.localVars=null}we.lex=je.lex=!0;function Ue(){ee.state.localVars=ee.state.context.vars,ee.state.context=ee.state.context.prev}Ue.lex=!0;function Ne(P,V){var be=function(){var Le=ee.state,he=Le.indented;if(Le.lexical.type=="stat")he=Le.lexical.indented;else for(var qe=Le.lexical;qe&&qe.type==")"&&qe.align;qe=qe.prev)he=qe.indented;Le.lexical=new ke(he,ee.stream.column(),P,null,Le.lexical,V)};return be.lex=!0,be}function Oe(){var P=ee.state;P.lexical.prev&&(P.lexical.type==")"&&(P.indented=P.lexical.indented),P.lexical=P.lexical.prev)}Oe.lex=!0;function $e(P){function V(be){return be==P?R():P==";"||be=="}"||be==")"||be=="]"?Se():R(V)}return V}function Ie(P,V){return P=="var"?R(Ne("vardef",V),mr,$e(";"),Oe):P=="keyword a"?R(Ne("form"),Kt,Ie,Oe):P=="keyword b"?R(Ne("form"),Ie,Oe):P=="keyword d"?ee.stream.match(/^\s*$/,!1)?R():R(Ne("stat"),on,$e(";"),Oe):P=="debugger"?R($e(";")):P=="{"?R(Ne("}"),je,jn,Oe,Ue):P==";"?R():P=="if"?(ee.state.lexical.info=="else"&&ee.state.cc[ee.state.cc.length-1]==Oe&&ee.state.cc.pop()(),R(Ne("form"),Kt,Ie,Oe,Dr)):P=="function"?R(On):P=="for"?R(Ne("form"),je,Yr,Ie,Ue,Oe):P=="class"||T&&V=="interface"?(ee.marked="keyword",R(Ne("form",P=="class"?P:V),oi,Oe)):P=="variable"?T&&V=="declare"?(ee.marked="keyword",R(Ie)):T&&(V=="module"||V=="enum"||V=="type")&&ee.stream.match(/^\s*\w/,!1)?(ee.marked="keyword",V=="enum"?R(Qe):V=="type"?R(Fs,$e("operator"),St,$e(";")):R(Ne("form"),ln,$e("{"),Ne("}"),jn,Oe,Oe)):T&&V=="namespace"?(ee.marked="keyword",R(Ne("form"),Ve,Ie,Oe)):T&&V=="abstract"?(ee.marked="keyword",R(Ie)):R(Ne("stat"),pt):P=="switch"?R(Ne("form"),Kt,$e("{"),Ne("}","switch"),je,jn,Oe,Oe,Ue):P=="case"?R(Ve,$e(":")):P=="default"?R($e(":")):P=="catch"?R(Ne("form"),we,nt,Ie,Oe,Ue):P=="export"?R(Ne("stat"),Wi,Oe):P=="import"?R(Ne("stat"),_i,Oe):P=="async"?R(Ie):V=="@"?R(Ve,Ie):Se(Ne("stat"),Ve,$e(";"),Oe)}function nt(P){if(P=="(")return R(Dn,$e(")"))}function Ve(P,V){return Bt(P,V,!1)}function zt(P,V){return Bt(P,V,!0)}function Kt(P){return P!="("?Se():R(Ne(")"),on,$e(")"),Oe)}function Bt(P,V,be){if(ee.state.fatArrowAt==ee.stream.start){var Le=be?Ke:We;if(P=="(")return R(we,Ne(")"),yt(Dn,")"),Oe,$e("=>"),Le,Ue);if(P=="variable")return Se(we,ln,$e("=>"),Le,Ue)}var he=be?lt:kt;return ye.hasOwnProperty(P)?R(he):P=="function"?R(On,he):P=="class"||T&&V=="interface"?(ee.marked="keyword",R(Ne("form"),ka,Oe)):P=="keyword c"||P=="async"?R(be?zt:Ve):P=="("?R(Ne(")"),on,$e(")"),Oe,he):P=="operator"||P=="spread"?R(be?zt:Ve):P=="["?R(Ne("]"),Xt,Oe,he):P=="{"?$t(ut,"}",null,he):P=="quasi"?Se(at,he):P=="new"?R(ce(be)):R()}function on(P){return P.match(/[;\}\)\],]/)?Se():Se(Ve)}function kt(P,V){return P==","?R(on):lt(P,V,!1)}function lt(P,V,be){var Le=be==!1?kt:lt,he=be==!1?Ve:zt;if(P=="=>")return R(we,be?Ke:We,Ue);if(P=="operator")return/\+\+|--/.test(V)||T&&V=="!"?R(Le):T&&V=="<"&&ee.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?R(Ne(">"),yt(St,">"),Oe,Le):V=="?"?R(Ve,$e(":"),he):R(he);if(P=="quasi")return Se(at,Le);if(P!=";"){if(P=="(")return $t(zt,")","call",Le);if(P==".")return R(Ge,Le);if(P=="[")return R(Ne("]"),on,$e("]"),Oe,Le);if(T&&V=="as")return ee.marked="keyword",R(St,Le);if(P=="regexp")return ee.state.lastType=ee.marked="operator",ee.stream.backUp(ee.stream.pos-ee.stream.start-1),R(he)}}function at(P,V){return P!="quasi"?Se():V.slice(V.length-2)!="${"?R(at):R(on,Xe)}function Xe(P){if(P=="}")return ee.marked="string-2",ee.state.tokenize=se,R(at)}function We(P){return re(ee.stream,ee.state),Se(P=="{"?Ie:Ve)}function Ke(P){return re(ee.stream,ee.state),Se(P=="{"?Ie:zt)}function ce(P){return function(V){return V=="."?R(P?ge:Te):V=="variable"&&T?R(In,P?lt:kt):Se(P?zt:Ve)}}function Te(P,V){if(V=="target")return ee.marked="keyword",R(kt)}function ge(P,V){if(V=="target")return ee.marked="keyword",R(lt)}function pt(P){return P==":"?R(Oe,Ie):Se(kt,$e(";"),Oe)}function Ge(P){if(P=="variable")return ee.marked="property",R()}function ut(P,V){if(P=="async")return ee.marked="property",R(ut);if(P=="variable"||ee.style=="keyword"){if(ee.marked="property",V=="get"||V=="set")return R(tt);var be;return T&&ee.state.fatArrowAt==ee.stream.start&&(be=ee.stream.match(/^\s*:\s*/,!1))&&(ee.state.fatArrowAt=ee.stream.pos+be[0].length),R(Ct)}else{if(P=="number"||P=="string")return ee.marked=b?"property":ee.style+" property",R(Ct);if(P=="jsonld-keyword")return R(Ct);if(T&&F(V))return ee.marked="keyword",R(ut);if(P=="[")return R(Ve,Zn,$e("]"),Ct);if(P=="spread")return R(zt,Ct);if(V=="*")return ee.marked="keyword",R(ut);if(P==":")return Se(Ct)}}function tt(P){return P!="variable"?Se(Ct):(ee.marked="property",R(On))}function Ct(P){if(P==":")return R(zt);if(P=="(")return Se(On)}function yt(P,V,be){function Le(he,qe){if(be?be.indexOf(he)>-1:he==","){var Tt=ee.state.lexical;return Tt.info=="call"&&(Tt.pos=(Tt.pos||0)+1),R(function(Ut,hn){return Ut==V||hn==V?Se():Se(P)},Le)}return he==V||qe==V?R():be&&be.indexOf(";")>-1?Se(P):R($e(V))}return function(he,qe){return he==V||qe==V?R():Se(P,Le)}}function $t(P,V,be){for(var Le=3;Le<arguments.length;Le++)ee.cc.push(arguments[Le]);return R(Ne(V,be),yt(P,V),Oe)}function jn(P){return P=="}"?R():Se(Ie,jn)}function Zn(P,V){if(T){if(P==":")return R(St);if(V=="?")return R(Zn)}}function Rr(P,V){if(T&&(P==":"||V=="in"))return R(St)}function Ir(P){if(T&&P==":")return ee.stream.match(/^\s*\w+\s+is\b/,!1)?R(Ve,wi,St):R(St)}function wi(P,V){if(V=="is")return ee.marked="keyword",R()}function St(P,V){if(V=="keyof"||V=="typeof"||V=="infer"||V=="readonly")return ee.marked="keyword",R(V=="typeof"?zt:St);if(P=="variable"||V=="void")return ee.marked="type",R(er);if(V=="|"||V=="&")return R(St);if(P=="string"||P=="number"||P=="atom")return R(er);if(P=="[")return R(Ne("]"),yt(St,"]",","),Oe,er);if(P=="{")return R(Ne("}"),it,Oe,er);if(P=="(")return R(yt(Yt,")"),Or,er);if(P=="<")return R(yt(St,">"),St);if(P=="quasi")return Se(en,er)}function Or(P){if(P=="=>")return R(St)}function it(P){return P.match(/[\}\)\]]/)?R():P==","||P==";"?R(it):Se(fr,it)}function fr(P,V){if(P=="variable"||ee.style=="keyword")return ee.marked="property",R(fr);if(V=="?"||P=="number"||P=="string")return R(fr);if(P==":")return R(St);if(P=="[")return R($e("variable"),Rr,$e("]"),fr);if(P=="(")return Se(Vr,fr);if(!P.match(/[;\}\)\],]/))return R()}function en(P,V){return P!="quasi"?Se():V.slice(V.length-2)!="${"?R(en):R(St,Dt)}function Dt(P){if(P=="}")return ee.marked="string-2",ee.state.tokenize=se,R(en)}function Yt(P,V){return P=="variable"&&ee.stream.match(/^\s*[?:]/,!1)||V=="?"?R(Yt):P==":"?R(St):P=="spread"?R(Yt):Se(St)}function er(P,V){if(V=="<")return R(Ne(">"),yt(St,">"),Oe,er);if(V=="|"||P=="."||V=="&")return R(St);if(P=="[")return R(St,$e("]"),er);if(V=="extends"||V=="implements")return ee.marked="keyword",R(St);if(V=="?")return R(St,$e(":"),St)}function In(P,V){if(V=="<")return R(Ne(">"),yt(St,">"),Oe,er)}function yn(){return Se(St,Jt)}function Jt(P,V){if(V=="=")return R(St)}function mr(P,V){return V=="enum"?(ee.marked="keyword",R(Qe)):Se(ln,Zn,Kn,wa)}function ln(P,V){if(T&&F(V))return ee.marked="keyword",R(ln);if(P=="variable")return Z(V),R();if(P=="spread")return R(ln);if(P=="[")return $t(ki,"]");if(P=="{")return $t(gr,"}")}function gr(P,V){return P=="variable"&&!ee.stream.match(/^\s*:/,!1)?(Z(V),R(Kn)):(P=="variable"&&(ee.marked="property"),P=="spread"?R(ln):P=="}"?Se():P=="["?R(Ve,$e("]"),$e(":"),gr):R($e(":"),ln,Kn))}function ki(){return Se(ln,Kn)}function Kn(P,V){if(V=="=")return R(zt)}function wa(P){if(P==",")return R(mr)}function Dr(P,V){if(P=="keyword b"&&V=="else")return R(Ne("form","else"),Ie,Oe)}function Yr(P,V){if(V=="await")return R(Yr);if(P=="(")return R(Ne(")"),Mr,Oe)}function Mr(P){return P=="var"?R(mr,vn):P=="variable"?R(vn):Se(vn)}function vn(P,V){return P==")"?R():P==";"?R(vn):V=="in"||V=="of"?(ee.marked="keyword",R(Ve,vn)):Se(Ve,vn)}function On(P,V){if(V=="*")return ee.marked="keyword",R(On);if(P=="variable")return Z(V),R(On);if(P=="(")return R(we,Ne(")"),yt(Dn,")"),Oe,Ir,Ie,Ue);if(T&&V=="<")return R(Ne(">"),yt(yn,">"),Oe,On)}function Vr(P,V){if(V=="*")return ee.marked="keyword",R(Vr);if(P=="variable")return Z(V),R(Vr);if(P=="(")return R(we,Ne(")"),yt(Dn,")"),Oe,Ir,Ue);if(T&&V=="<")return R(Ne(">"),yt(yn,">"),Oe,Vr)}function Fs(P,V){if(P=="keyword"||P=="variable")return ee.marked="type",R(Fs);if(V=="<")return R(Ne(">"),yt(yn,">"),Oe)}function Dn(P,V){return V=="@"&&R(Ve,Dn),P=="spread"?R(Dn):T&&F(V)?(ee.marked="keyword",R(Dn)):T&&P=="this"?R(Zn,Kn):Se(ln,Zn,Kn)}function ka(P,V){return P=="variable"?oi(P,V):zr(P,V)}function oi(P,V){if(P=="variable")return Z(V),R(zr)}function zr(P,V){if(V=="<")return R(Ne(">"),yt(yn,">"),Oe,zr);if(V=="extends"||V=="implements"||T&&P==",")return V=="implements"&&(ee.marked="keyword"),R(T?St:Ve,zr);if(P=="{")return R(Ne("}"),sr,Oe)}function sr(P,V){if(P=="async"||P=="variable"&&(V=="static"||V=="get"||V=="set"||T&&F(V))&&ee.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1))return ee.marked="keyword",R(sr);if(P=="variable"||ee.style=="keyword")return ee.marked="property",R(Si,sr);if(P=="number"||P=="string")return R(Si,sr);if(P=="[")return R(Ve,Zn,$e("]"),Si,sr);if(V=="*")return ee.marked="keyword",R(sr);if(T&&P=="(")return Se(Vr,sr);if(P==";"||P==",")return R(sr);if(P=="}")return R();if(V=="@")return R(Ve,sr)}function Si(P,V){if(V=="!"||V=="?")return R(Si);if(P==":")return R(St,Kn);if(V=="=")return R(zt);var be=ee.state.lexical.prev,Le=be&&be.info=="interface";return Se(Le?Vr:On)}function Wi(P,V){return V=="*"?(ee.marked="keyword",R(Fr,$e(";"))):V=="default"?(ee.marked="keyword",R(Ve,$e(";"))):P=="{"?R(yt(jr,"}"),Fr,$e(";")):Se(Ie)}function jr(P,V){if(V=="as")return ee.marked="keyword",R($e("variable"));if(P=="variable")return Se(zt,jr)}function _i(P){return P=="string"?R():P=="("?Se(Ve):P=="."?Se(kt):Se(us,mt,Fr)}function us(P,V){return P=="{"?$t(us,"}"):(P=="variable"&&Z(V),V=="*"&&(ee.marked="keyword"),R(li))}function mt(P){if(P==",")return R(us,mt)}function li(P,V){if(V=="as")return ee.marked="keyword",R(us)}function Fr(P,V){if(V=="from")return ee.marked="keyword",R(Ve)}function Xt(P){return P=="]"?R():Se(yt(zt,"]"))}function Qe(){return Se(Ne("form"),ln,$e("{"),Ne("}"),yt(Nr,"}"),Oe,Oe)}function Nr(){return Se(ln,Kn)}function Hi(P,V){return P.lastType=="operator"||P.lastType==","||G.test(V.charAt(0))||/[,.]/.test(V.charAt(0))}function Mn(P,V,be){return V.tokenize==A&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(V.lastType)||V.lastType=="quasi"&&/\{\s*$/.test(P.string.slice(0,P.pos-(be||0)))}return{startState:function(P){var V={tokenize:A,lastType:"sof",cc:[],lexical:new ke((P||0)-g,0,"block",!1),localVars:m.localVars,context:m.localVars&&new q(null,null,!1),indented:P||0};return m.globalVars&&typeof m.globalVars=="object"&&(V.globalVars=m.globalVars),V},token:function(P,V){if(P.sol()&&(V.lexical.hasOwnProperty("align")||(V.lexical.align=!1),V.indented=P.indentation(),re(P,V)),V.tokenize!=H&&P.eatSpace())return null;var be=V.tokenize(P,V);return U=="comment"?be:(V.lastType=U=="operator"&&(N=="++"||N=="--")?"incdec":U,Me(V,be,U,N,P))},indent:function(P,V){if(P.tokenize==H||P.tokenize==se)return d.Pass;if(P.tokenize!=A)return 0;var be=V&&V.charAt(0),Le=P.lexical,he;if(!/^\s*else\b/.test(V))for(var qe=P.cc.length-1;qe>=0;--qe){var Tt=P.cc[qe];if(Tt==Oe)Le=Le.prev;else if(Tt!=Dr&&Tt!=Ue)break}for(;(Le.type=="stat"||Le.type=="form")&&(be=="}"||(he=P.cc[P.cc.length-1])&&(he==kt||he==lt)&&!/^[,\.=+\-*:?[\(]/.test(V));)Le=Le.prev;_&&Le.type==")"&&Le.prev.type=="stat"&&(Le=Le.prev);var Ut=Le.type,hn=be==Ut;return Ut=="vardef"?Le.indented+(P.lastType=="operator"||P.lastType==","?Le.info.length+1:0):Ut=="form"&&be=="{"?Le.indented:Ut=="form"?Le.indented+g:Ut=="stat"?Le.indented+(Hi(P,V)?_||g:0):Le.info=="switch"&&!hn&&m.doubleIndentSwitch!=!1?Le.indented+(/^(?:case|default)\b/.test(V)?g:2*g):Le.align?Le.column+(hn?0:1):Le.indented+(hn?0:g)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:x?null:"/*",blockCommentEnd:x?null:"*/",blockCommentContinue:x?null:" * ",lineComment:x?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:x?"json":"javascript",jsonldMode:b,jsonMode:x,expressionAllowed:Mn,skipExpression:function(P){Me(P,"atom","atom","true",new d.StringStream("",2,null))}}}),d.registerHelper("wordChars","javascript",/[\w$]/),d.defineMIME("text/javascript","javascript"),d.defineMIME("text/ecmascript","javascript"),d.defineMIME("application/javascript","javascript"),d.defineMIME("application/x-javascript","javascript"),d.defineMIME("application/ecmascript","javascript"),d.defineMIME("application/json",{name:"javascript",json:!0}),d.defineMIME("application/x-json",{name:"javascript",json:!0}),d.defineMIME("application/manifest+json",{name:"javascript",json:!0}),d.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),d.defineMIME("text/typescript",{name:"javascript",typescript:!0}),d.defineMIME("application/typescript",{name:"javascript",typescript:!0})})})()),em.exports}_g();var nm={exports:{}},rm;function x0(){return rm||(rm=1,(function(l,u){(function(d){d(Tr())})(function(d){function h(O,F,q,z,Q,we){this.indented=O,this.column=F,this.type=q,this.info=z,this.align=Q,this.prev=we}function m(O,F,q,z){var Q=O.indented;return O.context&&O.context.type=="statement"&&q!="statement"&&(Q=O.context.indented),O.context=new h(Q,F,q,z,null,O.context)}function g(O){var F=O.context.type;return(F==")"||F=="]"||F=="}")&&(O.indented=O.context.indented),O.context=O.context.prev}function _(O,F,q){if(F.prevToken=="variable"||F.prevToken=="type"||/\S(?:[^- ]>|[*\]])\s*$|\*$/.test(O.string.slice(0,q))||F.typeAtEndOfLine&&O.column()==O.indentation())return!0}function b(O){for(;;){if(!O||O.type=="top")return!0;if(O.type=="}"&&O.prev.info!="namespace")return!1;O=O.prev}}d.defineMode("clike",function(O,F){var q=O.indentUnit,z=F.statementIndentUnit||q,Q=F.dontAlignCalls,we=F.keywords||{},je=F.types||{},Ue=F.builtin||{},Ne=F.blockKeywords||{},Oe=F.defKeywords||{},$e=F.atoms||{},Ie=F.hooks||{},nt=F.multiLineStrings,Ve=F.indentStatements!==!1,zt=F.indentSwitch!==!1,Kt=F.namespaceSeparator,Bt=F.isPunctuationChar||/[\[\]{}\(\),;\:\.]/,on=F.numberStart||/[\d\.]/,kt=F.number||/^(?:0x[a-f\d]+|0b[01]+|(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(u|ll?|l|f)?/i,lt=F.isOperatorChar||/[+\-*&%=<>!?|\/]/,at=F.isIdentifierChar||/[\w\$_\xa1-\uffff]/,Xe=F.isReservedIdentifier||!1,We,Ke;function ce(Ge,ut){var tt=Ge.next();if(Ie[tt]){var Ct=Ie[tt](Ge,ut);if(Ct!==!1)return Ct}if(tt=='"'||tt=="'")return ut.tokenize=Te(tt),ut.tokenize(Ge,ut);if(on.test(tt)){if(Ge.backUp(1),Ge.match(kt))return"number";Ge.next()}if(Bt.test(tt))return We=tt,null;if(tt=="/"){if(Ge.eat("*"))return ut.tokenize=ge,ge(Ge,ut);if(Ge.eat("/"))return Ge.skipToEnd(),"comment"}if(lt.test(tt)){for(;!Ge.match(/^\/[\/*]/,!1)&&Ge.eat(lt););return"operator"}if(Ge.eatWhile(at),Kt)for(;Ge.match(Kt);)Ge.eatWhile(at);var yt=Ge.current();return k(we,yt)?(k(Ne,yt)&&(We="newstatement"),k(Oe,yt)&&(Ke=!0),"keyword"):k(je,yt)?"type":k(Ue,yt)||Xe&&Xe(yt)?(k(Ne,yt)&&(We="newstatement"),"builtin"):k($e,yt)?"atom":"variable"}function Te(Ge){return function(ut,tt){for(var Ct=!1,yt,$t=!1;(yt=ut.next())!=null;){if(yt==Ge&&!Ct){$t=!0;break}Ct=!Ct&&yt=="\\"}return($t||!(Ct||nt))&&(tt.tokenize=null),"string"}}function ge(Ge,ut){for(var tt=!1,Ct;Ct=Ge.next();){if(Ct=="/"&&tt){ut.tokenize=null;break}tt=Ct=="*"}return"comment"}function pt(Ge,ut){F.typeFirstDefinitions&&Ge.eol()&&b(ut.context)&&(ut.typeAtEndOfLine=_(Ge,ut,Ge.pos))}return{startState:function(Ge){return{tokenize:null,context:new h((Ge||0)-q,0,"top",null,!1),indented:0,startOfLine:!0,prevToken:null}},token:function(Ge,ut){var tt=ut.context;if(Ge.sol()&&(tt.align==null&&(tt.align=!1),ut.indented=Ge.indentation(),ut.startOfLine=!0),Ge.eatSpace())return pt(Ge,ut),null;We=Ke=null;var Ct=(ut.tokenize||ce)(Ge,ut);if(Ct=="comment"||Ct=="meta")return Ct;if(tt.align==null&&(tt.align=!0),We==";"||We==":"||We==","&&Ge.match(/^\s*(?:\/\/.*)?$/,!1))for(;ut.context.type=="statement";)g(ut);else if(We=="{")m(ut,Ge.column(),"}");else if(We=="[")m(ut,Ge.column(),"]");else if(We=="(")m(ut,Ge.column(),")");else if(We=="}"){for(;tt.type=="statement";)tt=g(ut);for(tt.type=="}"&&(tt=g(ut));tt.type=="statement";)tt=g(ut)}else We==tt.type?g(ut):Ve&&((tt.type=="}"||tt.type=="top")&&We!=";"||tt.type=="statement"&&We=="newstatement")&&m(ut,Ge.column(),"statement",Ge.current());if(Ct=="variable"&&(ut.prevToken=="def"||F.typeFirstDefinitions&&_(Ge,ut,Ge.start)&&b(ut.context)&&Ge.match(/^\s*\(/,!1))&&(Ct="def"),Ie.token){var yt=Ie.token(Ge,ut,Ct);yt!==void 0&&(Ct=yt)}return Ct=="def"&&F.styleDefs===!1&&(Ct="variable"),ut.startOfLine=!1,ut.prevToken=Ke?"def":Ct||We,pt(Ge,ut),Ct},indent:function(Ge,ut){if(Ge.tokenize!=ce&&Ge.tokenize!=null||Ge.typeAtEndOfLine&&b(Ge.context))return d.Pass;var tt=Ge.context,Ct=ut&&ut.charAt(0),yt=Ct==tt.type;if(tt.type=="statement"&&Ct=="}"&&(tt=tt.prev),F.dontIndentStatements)for(;tt.type=="statement"&&F.dontIndentStatements.test(tt.info);)tt=tt.prev;if(Ie.indent){var $t=Ie.indent(Ge,tt,ut,q);if(typeof $t=="number")return $t}var jn=tt.prev&&tt.prev.info=="switch";if(F.allmanIndentation&&/[{(]/.test(Ct)){for(;tt.type!="top"&&tt.type!="}";)tt=tt.prev;return tt.indented}return tt.type=="statement"?tt.indented+(Ct=="{"?0:z):tt.align&&(!Q||tt.type!=")")?tt.column+(yt?0:1):tt.type==")"&&!yt?tt.indented+z:tt.indented+(yt?0:q)+(!yt&&jn&&!/^(?:case|default)\b/.test(ut)?q:0)},electricInput:zt?/^\s*(?:case .*?:|default:|\{\}?|\})$/:/^\s*[{}]$/,blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:"//",fold:"brace"}});function x(O){for(var F={},q=O.split(" "),z=0;z<q.length;++z)F[q[z]]=!0;return F}function k(O,F){return typeof O=="function"?O(F):O.propertyIsEnumerable(F)}var T="auto if break case register continue return default do sizeof static else struct switch extern typedef union for goto while enum const volatile inline restrict asm fortran",I="alignas alignof and and_eq audit axiom bitand bitor catch class compl concept constexpr const_cast decltype delete dynamic_cast explicit export final friend import module mutable namespace new noexcept not not_eq operator or or_eq override private protected public reinterpret_cast requires static_assert static_cast template this thread_local throw try typeid typename using virtual xor xor_eq",j="bycopy byref in inout oneway out self super atomic nonatomic retain copy readwrite readonly strong weak assign typeof nullable nonnull null_resettable _cmd @interface @implementation @end @protocol @encode @property @synthesize @dynamic @class @public @package @private @protected @required @optional @try @catch @finally @import @selector @encode @defs @synchronized @autoreleasepool @compatibility_alias @available",G="FOUNDATION_EXPORT FOUNDATION_EXTERN NS_INLINE NS_FORMAT_FUNCTION  NS_RETURNS_RETAINEDNS_ERROR_ENUM NS_RETURNS_NOT_RETAINED NS_RETURNS_INNER_POINTER NS_DESIGNATED_INITIALIZER NS_ENUM NS_OPTIONS NS_REQUIRES_NIL_TERMINATION NS_ASSUME_NONNULL_BEGIN NS_ASSUME_NONNULL_END NS_SWIFT_NAME NS_REFINED_FOR_SWIFT",B=x("int long char short double float unsigned signed void bool"),$=x("SEL instancetype id Class Protocol BOOL");function U(O){return k(B,O)||/.+_t$/.test(O)}function N(O){return U(O)||k($,O)}var E="case do else for if switch while struct enum union",A="struct enum union";function W(O,F){if(!F.startOfLine)return!1;for(var q,z=null;q=O.peek();){if(q=="\\"&&O.match(/^.$/)){z=W;break}else if(q=="/"&&O.match(/^\/[\/\*]/,!1))break;O.next()}return F.tokenize=z,"meta"}function H(O,F){return F.prevToken=="type"?"type":!1}function se(O){return!O||O.length<2||O[0]!="_"?!1:O[1]=="_"||O[1]!==O[1].toLowerCase()}function Y(O){return O.eatWhile(/[\w\.']/),"number"}function re(O,F){if(O.backUp(1),O.match(/^(?:R|u8R|uR|UR|LR)/)){var q=O.match(/^"([^\s\\()]{0,16})\(/);return q?(F.cpp11RawStringDelim=q[1],F.tokenize=ue,ue(O,F)):!1}return O.match(/^(?:u8|u|U|L)/)?O.match(/^["']/,!1)?"string":!1:(O.next(),!1)}function ye(O){var F=/(\w+)::~?(\w+)$/.exec(O);return F&&F[1]==F[2]}function ke(O,F){for(var q;(q=O.next())!=null;)if(q=='"'&&!O.eat('"')){F.tokenize=null;break}return"string"}function ue(O,F){var q=F.cpp11RawStringDelim.replace(/[^\w\s]/g,"\\$&"),z=O.match(new RegExp(".*?\\)"+q+'"'));return z?F.tokenize=null:O.skipToEnd(),"string"}function Me(O,F){typeof O=="string"&&(O=[O]);var q=[];function z(we){if(we)for(var je in we)we.hasOwnProperty(je)&&q.push(je)}z(F.keywords),z(F.types),z(F.builtin),z(F.atoms),q.length&&(F.helperType=O[0],d.registerHelper("hintWords",O[0],q));for(var Q=0;Q<O.length;++Q)d.defineMIME(O[Q],F)}Me(["text/x-csrc","text/x-c","text/x-chdr"],{name:"clike",keywords:x(T),types:U,blockKeywords:x(E),defKeywords:x(A),typeFirstDefinitions:!0,atoms:x("NULL true false"),isReservedIdentifier:se,hooks:{"#":W,"*":H},modeProps:{fold:["brace","include"]}}),Me(["text/x-c++src","text/x-c++hdr"],{name:"clike",keywords:x(T+" "+I),types:U,blockKeywords:x(E+" class try catch"),defKeywords:x(A+" class namespace"),typeFirstDefinitions:!0,atoms:x("true false NULL nullptr"),dontIndentStatements:/^template$/,isIdentifierChar:/[\w\$_~\xa1-\uffff]/,isReservedIdentifier:se,hooks:{"#":W,"*":H,u:re,U:re,L:re,R:re,0:Y,1:Y,2:Y,3:Y,4:Y,5:Y,6:Y,7:Y,8:Y,9:Y,token:function(O,F,q){if(q=="variable"&&O.peek()=="("&&(F.prevToken==";"||F.prevToken==null||F.prevToken=="}")&&ye(O.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Me("text/x-java",{name:"clike",keywords:x("abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try volatile while @interface"),types:x("var byte short int long float double boolean char void Boolean Byte Character Double Float Integer Long Number Object Short String StringBuffer StringBuilder Void"),blockKeywords:x("catch class do else finally for if switch try while"),defKeywords:x("class interface enum @interface"),typeFirstDefinitions:!0,atoms:x("true false null"),number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+\.?\d*|\.\d+)(?:e[-+]?[\d_]+)?)(u|ll?|l|f)?/i,hooks:{"@":function(O){return O.match("interface",!1)?!1:(O.eatWhile(/[\w\$_]/),"meta")},'"':function(O,F){return O.match(/""$/)?(F.tokenize=ee,F.tokenize(O,F)):!1}},modeProps:{fold:["brace","import"]}}),Me("text/x-csharp",{name:"clike",keywords:x("abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in init interface internal is lock namespace new operator out override params private protected public readonly record ref required return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual void volatile while add alias ascending descending dynamic from get global group into join let orderby partial remove select set value var yield"),types:x("Action Boolean Byte Char DateTime DateTimeOffset Decimal Double Func Guid Int16 Int32 Int64 Object SByte Single String Task TimeSpan UInt16 UInt32 UInt64 bool byte char decimal double short int long object sbyte float string ushort uint ulong"),blockKeywords:x("catch class do else finally for foreach if struct switch try while"),defKeywords:x("class interface namespace record struct var"),typeFirstDefinitions:!0,atoms:x("true false null"),hooks:{"@":function(O,F){return O.eat('"')?(F.tokenize=ke,ke(O,F)):(O.eatWhile(/[\w\$_]/),"meta")}}});function ee(O,F){for(var q=!1;!O.eol();){if(!q&&O.match('"""')){F.tokenize=null;break}q=O.next()=="\\"&&!q}return"string"}function Se(O){return function(F,q){for(var z;z=F.next();)if(z=="*"&&F.eat("/"))if(O==1){q.tokenize=null;break}else return q.tokenize=Se(O-1),q.tokenize(F,q);else if(z=="/"&&F.eat("*"))return q.tokenize=Se(O+1),q.tokenize(F,q);return"comment"}}Me("text/x-scala",{name:"clike",keywords:x("abstract case catch class def do else extends final finally for forSome if implicit import lazy match new null object override package private protected return sealed super this throw trait try type val var while with yield _ assert assume require print println printf readLine readBoolean readByte readShort readChar readInt readLong readFloat readDouble"),types:x("AnyVal App Application Array BufferedIterator BigDecimal BigInt Char Console Either Enumeration Equiv Error Exception Fractional Function IndexedSeq Int Integral Iterable Iterator List Map Numeric Nil NotNull Option Ordered Ordering PartialFunction PartialOrdering Product Proxy Range Responder Seq Serializable Set Specializable Stream StringBuilder StringContext Symbol Throwable Traversable TraversableOnce Tuple Unit Vector Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void"),multiLineStrings:!0,blockKeywords:x("catch class enum do else finally for forSome if match switch try while"),defKeywords:x("class enum def object package trait type val var"),atoms:x("true false null"),indentStatements:!1,indentSwitch:!1,isOperatorChar:/[+\-*&%=<>!?|\/#:@]/,hooks:{"@":function(O){return O.eatWhile(/[\w\$_]/),"meta"},'"':function(O,F){return O.match('""')?(F.tokenize=ee,F.tokenize(O,F)):!1},"'":function(O){return O.match(/^(\\[^'\s]+|[^\\'])'/)?"string-2":(O.eatWhile(/[\w\$_\xa1-\uffff]/),"atom")},"=":function(O,F){var q=F.context;return q.type=="}"&&q.align&&O.eat(">")?(F.context=new h(q.indented,q.column,q.type,q.info,null,q.prev),"operator"):!1},"/":function(O,F){return O.eat("*")?(F.tokenize=Se(1),F.tokenize(O,F)):!1}},modeProps:{closeBrackets:{pairs:'()[]{}""',triples:'"'}}});function R(O){return function(F,q){for(var z=!1,Q,we=!1;!F.eol();){if(!O&&!z&&F.match('"')){we=!0;break}if(O&&F.match('"""')){we=!0;break}Q=F.next(),!z&&Q=="$"&&F.match("{")&&F.skipTo("}"),z=!z&&Q=="\\"&&!O}return(we||!O)&&(q.tokenize=null),"string"}}Me("text/x-kotlin",{name:"clike",keywords:x("package as typealias class interface this super val operator var fun for is in This throw return annotation break continue object if else while do try when !in !is as? file import where by get set abstract enum open inner override private public internal protected catch finally out final vararg reified dynamic companion constructor init sealed field property receiver param sparam lateinit data inline noinline tailrec external annotation crossinline const operator infix suspend actual expect setparam value"),types:x("Boolean Byte Character CharSequence Class ClassLoader Cloneable Comparable Compiler Double Exception Float Integer Long Math Number Object Package Pair Process Runtime Runnable SecurityManager Short StackTraceElement StrictMath String StringBuffer System Thread ThreadGroup ThreadLocal Throwable Triple Void Annotation Any BooleanArray ByteArray Char CharArray DeprecationLevel DoubleArray Enum FloatArray Function Int IntArray Lazy LazyThreadSafetyMode LongArray Nothing ShortArray Unit"),indentSwitch:!1,indentStatements:!1,multiLineStrings:!0,number:/^(?:0x[a-f\d_]+|0b[01_]+|(?:[\d_]+(\.\d+)?|\.\d+)(?:e[-+]?[\d_]+)?)(ul?|l|f)?/i,blockKeywords:x("catch class do else finally for if where try while enum"),defKeywords:x("class val var object interface fun"),atoms:x("true false null this"),hooks:{"@":function(O){return O.eatWhile(/[\w\$_]/),"meta"},"*":function(O,F){return F.prevToken=="."?"variable":"operator"},'"':function(O,F){return F.tokenize=R(O.match('""')),F.tokenize(O,F)},"/":function(O,F){return O.eat("*")?(F.tokenize=Se(1),F.tokenize(O,F)):!1},indent:function(O,F,q,z){var Q=q&&q.charAt(0);if((O.prevToken=="}"||O.prevToken==")")&&q=="")return O.indented;if(O.prevToken=="operator"&&q!="}"&&O.context.type!="}"||O.prevToken=="variable"&&Q=="."||(O.prevToken=="}"||O.prevToken==")")&&Q==".")return z*2+F.indented;if(F.align&&F.type=="}")return F.indented+(O.context.type==(q||"").charAt(0)?0:z)}},modeProps:{closeBrackets:{triples:'"'}}}),Me(["x-shader/x-vertex","x-shader/x-fragment"],{name:"clike",keywords:x("sampler1D sampler2D sampler3D samplerCube sampler1DShadow sampler2DShadow const attribute uniform varying break continue discard return for while do if else struct in out inout"),types:x("float int bool void vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 mat2 mat3 mat4"),blockKeywords:x("for while do if else struct"),builtin:x("radians degrees sin cos tan asin acos atan pow exp log exp2 sqrt inversesqrt abs sign floor ceil fract mod min max clamp mix step smoothstep length distance dot cross normalize ftransform faceforward reflect refract matrixCompMult lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not texture1D texture1DProj texture1DLod texture1DProjLod texture2D texture2DProj texture2DLod texture2DProjLod texture3D texture3DProj texture3DLod texture3DProjLod textureCube textureCubeLod shadow1D shadow2D shadow1DProj shadow2DProj shadow1DLod shadow2DLod shadow1DProjLod shadow2DProjLod dFdx dFdy fwidth noise1 noise2 noise3 noise4"),atoms:x("true false gl_FragColor gl_SecondaryColor gl_Normal gl_Vertex gl_MultiTexCoord0 gl_MultiTexCoord1 gl_MultiTexCoord2 gl_MultiTexCoord3 gl_MultiTexCoord4 gl_MultiTexCoord5 gl_MultiTexCoord6 gl_MultiTexCoord7 gl_FogCoord gl_PointCoord gl_Position gl_PointSize gl_ClipVertex gl_FrontColor gl_BackColor gl_FrontSecondaryColor gl_BackSecondaryColor gl_TexCoord gl_FogFragCoord gl_FragCoord gl_FrontFacing gl_FragData gl_FragDepth gl_ModelViewMatrix gl_ProjectionMatrix gl_ModelViewProjectionMatrix gl_TextureMatrix gl_NormalMatrix gl_ModelViewMatrixInverse gl_ProjectionMatrixInverse gl_ModelViewProjectionMatrixInverse gl_TextureMatrixTranspose gl_ModelViewMatrixInverseTranspose gl_ProjectionMatrixInverseTranspose gl_ModelViewProjectionMatrixInverseTranspose gl_TextureMatrixInverseTranspose gl_NormalScale gl_DepthRange gl_ClipPlane gl_Point gl_FrontMaterial gl_BackMaterial gl_LightSource gl_LightModel gl_FrontLightModelProduct gl_BackLightModelProduct gl_TextureColor gl_EyePlaneS gl_EyePlaneT gl_EyePlaneR gl_EyePlaneQ gl_FogParameters gl_MaxLights gl_MaxClipPlanes gl_MaxTextureUnits gl_MaxTextureCoords gl_MaxVertexAttribs gl_MaxVertexUniformComponents gl_MaxVaryingFloats gl_MaxVertexTextureImageUnits gl_MaxTextureImageUnits gl_MaxFragmentUniformComponents gl_MaxCombineTextureImageUnits gl_MaxDrawBuffers"),indentSwitch:!1,hooks:{"#":W},modeProps:{fold:["brace","include"]}}),Me("text/x-nesc",{name:"clike",keywords:x(T+" as atomic async call command component components configuration event generic implementation includes interface module new norace nx_struct nx_union post provides signal task uses abstract extends"),types:U,blockKeywords:x(E),atoms:x("null true false"),hooks:{"#":W},modeProps:{fold:["brace","include"]}}),Me("text/x-objectivec",{name:"clike",keywords:x(T+" "+j),types:N,builtin:x(G),blockKeywords:x(E+" @synthesize @try @catch @finally @autoreleasepool @synchronized"),defKeywords:x(A+" @interface @implementation @protocol @class"),dontIndentStatements:/^@.*$/,typeFirstDefinitions:!0,atoms:x("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:se,hooks:{"#":W,"*":H},modeProps:{fold:["brace","include"]}}),Me("text/x-objectivec++",{name:"clike",keywords:x(T+" "+j+" "+I),types:N,builtin:x(G),blockKeywords:x(E+" @synthesize @try @catch @finally @autoreleasepool @synchronized class try catch"),defKeywords:x(A+" @interface @implementation @protocol @class class namespace"),dontIndentStatements:/^@.*$|^template$/,typeFirstDefinitions:!0,atoms:x("YES NO NULL Nil nil true false nullptr"),isReservedIdentifier:se,hooks:{"#":W,"*":H,u:re,U:re,L:re,R:re,0:Y,1:Y,2:Y,3:Y,4:Y,5:Y,6:Y,7:Y,8:Y,9:Y,token:function(O,F,q){if(q=="variable"&&O.peek()=="("&&(F.prevToken==";"||F.prevToken==null||F.prevToken=="}")&&ye(O.current()))return"def"}},namespaceSeparator:"::",modeProps:{fold:["brace","include"]}}),Me("text/x-squirrel",{name:"clike",keywords:x("base break clone continue const default delete enum extends function in class foreach local resume return this throw typeof yield constructor instanceof static"),types:U,blockKeywords:x("case catch class else for foreach if switch try while"),defKeywords:x("function local class"),typeFirstDefinitions:!0,atoms:x("true false null"),hooks:{"#":W},modeProps:{fold:["brace","include"]}});var te=null;function Z(O){return function(F,q){for(var z=!1,Q,we=!1;!F.eol();){if(!z&&F.match('"')&&(O=="single"||F.match('""'))){we=!0;break}if(!z&&F.match("``")){te=Z(O),we=!0;break}Q=F.next(),z=O=="single"&&!z&&Q=="\\"}return we&&(q.tokenize=null),"string"}}Me("text/x-ceylon",{name:"clike",keywords:x("abstracts alias assembly assert assign break case catch class continue dynamic else exists extends finally for function given if import in interface is let module new nonempty object of out outer package return satisfies super switch then this throw try value void while"),types:function(O){var F=O.charAt(0);return F===F.toUpperCase()&&F!==F.toLowerCase()},blockKeywords:x("case catch class dynamic else finally for function if interface module new object switch try while"),defKeywords:x("class dynamic function interface module object package value"),builtin:x("abstract actual aliased annotation by default deprecated doc final formal late license native optional sealed see serializable shared suppressWarnings tagged throws variable"),isPunctuationChar:/[\[\]{}\(\),;\:\.`]/,isOperatorChar:/[+\-*&%=<>!?|^~:\/]/,numberStart:/[\d#$]/,number:/^(?:#[\da-fA-F_]+|\$[01_]+|[\d_]+[kMGTPmunpf]?|[\d_]+\.[\d_]+(?:[eE][-+]?\d+|[kMGTPmunpf]|)|)/i,multiLineStrings:!0,typeFirstDefinitions:!0,atoms:x("true false null larger smaller equal empty finished"),indentSwitch:!1,styleDefs:!1,hooks:{"@":function(O){return O.eatWhile(/[\w\$_]/),"meta"},'"':function(O,F){return F.tokenize=Z(O.match('""')?"triple":"single"),F.tokenize(O,F)},"`":function(O,F){return!te||!O.match("`")?!1:(F.tokenize=te,te=null,F.tokenize(O,F))},"'":function(O){return O.eatWhile(/[\w\$_\xa1-\uffff]/),"atom"},token:function(O,F,q){if((q=="variable"||q=="type")&&F.prevToken==".")return"variable-2"}},modeProps:{fold:["brace","import"],closeBrackets:{triples:'"'}}})})})()),nm.exports}x0();var im={exports:{}},sm;function Cg(){return sm||(sm=1,(function(l,u){(function(d){d(Tr())})(function(d){var h={autoSelfClosers:{area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},implicitlyClosed:{dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},contextGrabbers:{dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}},doNotIndent:{pre:!0},allowUnquoted:!0,allowMissing:!0,caseFold:!0},m={autoSelfClosers:{},implicitlyClosed:{},contextGrabbers:{},doNotIndent:{},allowUnquoted:!1,allowMissing:!1,allowMissingTagName:!1,caseFold:!1};d.defineMode("xml",function(g,_){var b=g.indentUnit,x={},k=_.htmlMode?h:m;for(var T in k)x[T]=k[T];for(var T in _)x[T]=_[T];var I,j;function G(R,te){function Z(q){return te.tokenize=q,q(R,te)}var O=R.next();if(O=="<")return R.eat("!")?R.eat("[")?R.match("CDATA[")?Z(U("atom","]]>")):null:R.match("--")?Z(U("comment","-->")):R.match("DOCTYPE",!0,!0)?(R.eatWhile(/[\w\._\-]/),Z(N(1))):null:R.eat("?")?(R.eatWhile(/[\w\._\-]/),te.tokenize=U("meta","?>"),"meta"):(I=R.eat("/")?"closeTag":"openTag",te.tokenize=B,"tag bracket");if(O=="&"){var F;return R.eat("#")?R.eat("x")?F=R.eatWhile(/[a-fA-F\d]/)&&R.eat(";"):F=R.eatWhile(/[\d]/)&&R.eat(";"):F=R.eatWhile(/[\w\.\-:]/)&&R.eat(";"),F?"atom":"error"}else return R.eatWhile(/[^&<]/),null}G.isInText=!0;function B(R,te){var Z=R.next();if(Z==">"||Z=="/"&&R.eat(">"))return te.tokenize=G,I=Z==">"?"endTag":"selfcloseTag","tag bracket";if(Z=="=")return I="equals",null;if(Z=="<"){te.tokenize=G,te.state=se,te.tagName=te.tagStart=null;var O=te.tokenize(R,te);return O?O+" tag error":"tag error"}else return/[\'\"]/.test(Z)?(te.tokenize=$(Z),te.stringStartCol=R.column(),te.tokenize(R,te)):(R.match(/^[^\s\u00a0=<>\"\']*[^\s\u00a0=<>\"\'\/]/),"word")}function $(R){var te=function(Z,O){for(;!Z.eol();)if(Z.next()==R){O.tokenize=B;break}return"string"};return te.isInAttribute=!0,te}function U(R,te){return function(Z,O){for(;!Z.eol();){if(Z.match(te)){O.tokenize=G;break}Z.next()}return R}}function N(R){return function(te,Z){for(var O;(O=te.next())!=null;){if(O=="<")return Z.tokenize=N(R+1),Z.tokenize(te,Z);if(O==">")if(R==1){Z.tokenize=G;break}else return Z.tokenize=N(R-1),Z.tokenize(te,Z)}return"meta"}}function E(R){return R&&R.toLowerCase()}function A(R,te,Z){this.prev=R.context,this.tagName=te||"",this.indent=R.indented,this.startOfLine=Z,(x.doNotIndent.hasOwnProperty(te)||R.context&&R.context.noIndent)&&(this.noIndent=!0)}function W(R){R.context&&(R.context=R.context.prev)}function H(R,te){for(var Z;;){if(!R.context||(Z=R.context.tagName,!x.contextGrabbers.hasOwnProperty(E(Z))||!x.contextGrabbers[E(Z)].hasOwnProperty(E(te))))return;W(R)}}function se(R,te,Z){return R=="openTag"?(Z.tagStart=te.column(),Y):R=="closeTag"?re:se}function Y(R,te,Z){return R=="word"?(Z.tagName=te.current(),j="tag",ue):x.allowMissingTagName&&R=="endTag"?(j="tag bracket",ue(R,te,Z)):(j="error",Y)}function re(R,te,Z){if(R=="word"){var O=te.current();return Z.context&&Z.context.tagName!=O&&x.implicitlyClosed.hasOwnProperty(E(Z.context.tagName))&&W(Z),Z.context&&Z.context.tagName==O||x.matchClosing===!1?(j="tag",ye):(j="tag error",ke)}else return x.allowMissingTagName&&R=="endTag"?(j="tag bracket",ye(R,te,Z)):(j="error",ke)}function ye(R,te,Z){return R!="endTag"?(j="error",ye):(W(Z),se)}function ke(R,te,Z){return j="error",ye(R,te,Z)}function ue(R,te,Z){if(R=="word")return j="attribute",Me;if(R=="endTag"||R=="selfcloseTag"){var O=Z.tagName,F=Z.tagStart;return Z.tagName=Z.tagStart=null,R=="selfcloseTag"||x.autoSelfClosers.hasOwnProperty(E(O))?H(Z,O):(H(Z,O),Z.context=new A(Z,O,F==Z.indented)),se}return j="error",ue}function Me(R,te,Z){return R=="equals"?ee:(x.allowMissing||(j="error"),ue(R,te,Z))}function ee(R,te,Z){return R=="string"?Se:R=="word"&&x.allowUnquoted?(j="string",ue):(j="error",ue(R,te,Z))}function Se(R,te,Z){return R=="string"?Se:ue(R,te,Z)}return{startState:function(R){var te={tokenize:G,state:se,indented:R||0,tagName:null,tagStart:null,context:null};return R!=null&&(te.baseIndent=R),te},token:function(R,te){if(!te.tagName&&R.sol()&&(te.indented=R.indentation()),R.eatSpace())return null;I=null;var Z=te.tokenize(R,te);return(Z||I)&&Z!="comment"&&(j=null,te.state=te.state(I||Z,R,te),j&&(Z=j=="error"?Z+" error":j)),Z},indent:function(R,te,Z){var O=R.context;if(R.tokenize.isInAttribute)return R.tagStart==R.indented?R.stringStartCol+1:R.indented+b;if(O&&O.noIndent)return d.Pass;if(R.tokenize!=B&&R.tokenize!=G)return Z?Z.match(/^(\s*)/)[0].length:0;if(R.tagName)return x.multilineTagIndentPastTag!==!1?R.tagStart+R.tagName.length+2:R.tagStart+b*(x.multilineTagIndentFactor||1);if(x.alignCDATA&&/<!\[CDATA\[/.test(te))return 0;var F=te&&/^<(\/)?([\w_:\.-]*)/.exec(te);if(F&&F[1])for(;O;)if(O.tagName==F[2]){O=O.prev;break}else if(x.implicitlyClosed.hasOwnProperty(E(O.tagName)))O=O.prev;else break;else if(F)for(;O;){var q=x.contextGrabbers[E(O.tagName)];if(q&&q.hasOwnProperty(E(F[2])))O=O.prev;else break}for(;O&&O.prev&&!O.startOfLine;)O=O.prev;return O?O.indent+b:R.baseIndent||0},electricInput:/<\/[\s\w:]+>$/,blockCommentStart:"<!--",blockCommentEnd:"-->",configuration:x.htmlMode?"html":"xml",helperType:x.htmlMode?"html":"xml",skipAttribute:function(R){R.state==ee&&(R.state=ue)},xmlCurrentTag:function(R){return R.tagName?{name:R.tagName,close:R.type=="closeTag"}:null},xmlCurrentContext:function(R){for(var te=[],Z=R.context;Z;Z=Z.prev)te.push(Z.tagName);return te.reverse()}}}),d.defineMIME("text/xml","xml"),d.defineMIME("application/xml","xml"),d.mimeModes.hasOwnProperty("text/html")||d.defineMIME("text/html",{name:"xml",htmlMode:!0})})})()),im.exports}Cg();var am={exports:{}},om;function Tg(){return om||(om=1,(function(l,u){(function(d){d(Tr())})(function(d){d.defineMode("css",function(ke,ue){var Me=ue.inline;ue.propertyKeywords||(ue=d.resolveMode("text/css"));var ee=ke.indentUnit,Se=ue.tokenHooks,R=ue.documentTypes||{},te=ue.mediaTypes||{},Z=ue.mediaFeatures||{},O=ue.mediaValueKeywords||{},F=ue.propertyKeywords||{},q=ue.nonStandardPropertyKeywords||{},z=ue.fontProperties||{},Q=ue.counterDescriptors||{},we=ue.colorKeywords||{},je=ue.valueKeywords||{},Ue=ue.allowNested,Ne=ue.lineComment,Oe=ue.supportsAtComponent===!0,$e=ke.highlightNonStandardPropertyKeywords!==!1,Ie,nt;function Ve(ce,Te){return Ie=Te,ce}function zt(ce,Te){var ge=ce.next();if(Se[ge]){var pt=Se[ge](ce,Te);if(pt!==!1)return pt}if(ge=="@")return ce.eatWhile(/[\w\\\-]/),Ve("def",ce.current());if(ge=="="||(ge=="~"||ge=="|")&&ce.eat("="))return Ve(null,"compare");if(ge=='"'||ge=="'")return Te.tokenize=Kt(ge),Te.tokenize(ce,Te);if(ge=="#")return ce.eatWhile(/[\w\\\-]/),Ve("atom","hash");if(ge=="!")return ce.match(/^\s*\w*/),Ve("keyword","important");if(/\d/.test(ge)||ge=="."&&ce.eat(/\d/))return ce.eatWhile(/[\w.%]/),Ve("number","unit");if(ge==="-"){if(/[\d.]/.test(ce.peek()))return ce.eatWhile(/[\w.%]/),Ve("number","unit");if(ce.match(/^-[\w\\\-]*/))return ce.eatWhile(/[\w\\\-]/),ce.match(/^\s*:/,!1)?Ve("variable-2","variable-definition"):Ve("variable-2","variable");if(ce.match(/^\w+-/))return Ve("meta","meta")}else return/[,+>*\/]/.test(ge)?Ve(null,"select-op"):ge=="."&&ce.match(/^-?[_a-z][_a-z0-9-]*/i)?Ve("qualifier","qualifier"):/[:;{}\[\]\(\)]/.test(ge)?Ve(null,ge):ce.match(/^[\w-.]+(?=\()/)?(/^(url(-prefix)?|domain|regexp)$/i.test(ce.current())&&(Te.tokenize=Bt),Ve("variable callee","variable")):/[\w\\\-]/.test(ge)?(ce.eatWhile(/[\w\\\-]/),Ve("property","word")):Ve(null,null)}function Kt(ce){return function(Te,ge){for(var pt=!1,Ge;(Ge=Te.next())!=null;){if(Ge==ce&&!pt){ce==")"&&Te.backUp(1);break}pt=!pt&&Ge=="\\"}return(Ge==ce||!pt&&ce!=")")&&(ge.tokenize=null),Ve("string","string")}}function Bt(ce,Te){return ce.next(),ce.match(/^\s*[\"\')]/,!1)?Te.tokenize=null:Te.tokenize=Kt(")"),Ve(null,"(")}function on(ce,Te,ge){this.type=ce,this.indent=Te,this.prev=ge}function kt(ce,Te,ge,pt){return ce.context=new on(ge,Te.indentation()+(pt===!1?0:ee),ce.context),ge}function lt(ce){return ce.context.prev&&(ce.context=ce.context.prev),ce.context.type}function at(ce,Te,ge){return Ke[ge.context.type](ce,Te,ge)}function Xe(ce,Te,ge,pt){for(var Ge=pt||1;Ge>0;Ge--)ge.context=ge.context.prev;return at(ce,Te,ge)}function We(ce){var Te=ce.current().toLowerCase();je.hasOwnProperty(Te)?nt="atom":we.hasOwnProperty(Te)?nt="keyword":nt="variable"}var Ke={};return Ke.top=function(ce,Te,ge){if(ce=="{")return kt(ge,Te,"block");if(ce=="}"&&ge.context.prev)return lt(ge);if(Oe&&/@component/i.test(ce))return kt(ge,Te,"atComponentBlock");if(/^@(-moz-)?document$/i.test(ce))return kt(ge,Te,"documentTypes");if(/^@(media|supports|(-moz-)?document|import)$/i.test(ce))return kt(ge,Te,"atBlock");if(/^@(font-face|counter-style)/i.test(ce))return ge.stateArg=ce,"restricted_atBlock_before";if(/^@(-(moz|ms|o|webkit)-)?keyframes$/i.test(ce))return"keyframes";if(ce&&ce.charAt(0)=="@")return kt(ge,Te,"at");if(ce=="hash")nt="builtin";else if(ce=="word")nt="tag";else{if(ce=="variable-definition")return"maybeprop";if(ce=="interpolation")return kt(ge,Te,"interpolation");if(ce==":")return"pseudo";if(Ue&&ce=="(")return kt(ge,Te,"parens")}return ge.context.type},Ke.block=function(ce,Te,ge){if(ce=="word"){var pt=Te.current().toLowerCase();return F.hasOwnProperty(pt)?(nt="property","maybeprop"):q.hasOwnProperty(pt)?(nt=$e?"string-2":"property","maybeprop"):Ue?(nt=Te.match(/^\s*:(?:\s|$)/,!1)?"property":"tag","block"):(nt+=" error","maybeprop")}else return ce=="meta"?"block":!Ue&&(ce=="hash"||ce=="qualifier")?(nt="error","block"):Ke.top(ce,Te,ge)},Ke.maybeprop=function(ce,Te,ge){return ce==":"?kt(ge,Te,"prop"):at(ce,Te,ge)},Ke.prop=function(ce,Te,ge){if(ce==";")return lt(ge);if(ce=="{"&&Ue)return kt(ge,Te,"propBlock");if(ce=="}"||ce=="{")return Xe(ce,Te,ge);if(ce=="(")return kt(ge,Te,"parens");if(ce=="hash"&&!/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(Te.current()))nt+=" error";else if(ce=="word")We(Te);else if(ce=="interpolation")return kt(ge,Te,"interpolation");return"prop"},Ke.propBlock=function(ce,Te,ge){return ce=="}"?lt(ge):ce=="word"?(nt="property","maybeprop"):ge.context.type},Ke.parens=function(ce,Te,ge){return ce=="{"||ce=="}"?Xe(ce,Te,ge):ce==")"?lt(ge):ce=="("?kt(ge,Te,"parens"):ce=="interpolation"?kt(ge,Te,"interpolation"):(ce=="word"&&We(Te),"parens")},Ke.pseudo=function(ce,Te,ge){return ce=="meta"?"pseudo":ce=="word"?(nt="variable-3",ge.context.type):at(ce,Te,ge)},Ke.documentTypes=function(ce,Te,ge){return ce=="word"&&R.hasOwnProperty(Te.current())?(nt="tag",ge.context.type):Ke.atBlock(ce,Te,ge)},Ke.atBlock=function(ce,Te,ge){if(ce=="(")return kt(ge,Te,"atBlock_parens");if(ce=="}"||ce==";")return Xe(ce,Te,ge);if(ce=="{")return lt(ge)&&kt(ge,Te,Ue?"block":"top");if(ce=="interpolation")return kt(ge,Te,"interpolation");if(ce=="word"){var pt=Te.current().toLowerCase();pt=="only"||pt=="not"||pt=="and"||pt=="or"?nt="keyword":te.hasOwnProperty(pt)?nt="attribute":Z.hasOwnProperty(pt)?nt="property":O.hasOwnProperty(pt)?nt="keyword":F.hasOwnProperty(pt)?nt="property":q.hasOwnProperty(pt)?nt=$e?"string-2":"property":je.hasOwnProperty(pt)?nt="atom":we.hasOwnProperty(pt)?nt="keyword":nt="error"}return ge.context.type},Ke.atComponentBlock=function(ce,Te,ge){return ce=="}"?Xe(ce,Te,ge):ce=="{"?lt(ge)&&kt(ge,Te,Ue?"block":"top",!1):(ce=="word"&&(nt="error"),ge.context.type)},Ke.atBlock_parens=function(ce,Te,ge){return ce==")"?lt(ge):ce=="{"||ce=="}"?Xe(ce,Te,ge,2):Ke.atBlock(ce,Te,ge)},Ke.restricted_atBlock_before=function(ce,Te,ge){return ce=="{"?kt(ge,Te,"restricted_atBlock"):ce=="word"&&ge.stateArg=="@counter-style"?(nt="variable","restricted_atBlock_before"):at(ce,Te,ge)},Ke.restricted_atBlock=function(ce,Te,ge){return ce=="}"?(ge.stateArg=null,lt(ge)):ce=="word"?(ge.stateArg=="@font-face"&&!z.hasOwnProperty(Te.current().toLowerCase())||ge.stateArg=="@counter-style"&&!Q.hasOwnProperty(Te.current().toLowerCase())?nt="error":nt="property","maybeprop"):"restricted_atBlock"},Ke.keyframes=function(ce,Te,ge){return ce=="word"?(nt="variable","keyframes"):ce=="{"?kt(ge,Te,"top"):at(ce,Te,ge)},Ke.at=function(ce,Te,ge){return ce==";"?lt(ge):ce=="{"||ce=="}"?Xe(ce,Te,ge):(ce=="word"?nt="tag":ce=="hash"&&(nt="builtin"),"at")},Ke.interpolation=function(ce,Te,ge){return ce=="}"?lt(ge):ce=="{"||ce==";"?Xe(ce,Te,ge):(ce=="word"?nt="variable":ce!="variable"&&ce!="("&&ce!=")"&&(nt="error"),"interpolation")},{startState:function(ce){return{tokenize:null,state:Me?"block":"top",stateArg:null,context:new on(Me?"block":"top",ce||0,null)}},token:function(ce,Te){if(!Te.tokenize&&ce.eatSpace())return null;var ge=(Te.tokenize||zt)(ce,Te);return ge&&typeof ge=="object"&&(Ie=ge[1],ge=ge[0]),nt=ge,Ie!="comment"&&(Te.state=Ke[Te.state](Ie,ce,Te)),nt},indent:function(ce,Te){var ge=ce.context,pt=Te&&Te.charAt(0),Ge=ge.indent;return ge.type=="prop"&&(pt=="}"||pt==")")&&(ge=ge.prev),ge.prev&&(pt=="}"&&(ge.type=="block"||ge.type=="top"||ge.type=="interpolation"||ge.type=="restricted_atBlock")?(ge=ge.prev,Ge=ge.indent):(pt==")"&&(ge.type=="parens"||ge.type=="atBlock_parens")||pt=="{"&&(ge.type=="at"||ge.type=="atBlock"))&&(Ge=Math.max(0,ge.indent-ee))),Ge},electricChars:"}",blockCommentStart:"/*",blockCommentEnd:"*/",blockCommentContinue:" * ",lineComment:Ne,fold:"brace"}});function h(ke){for(var ue={},Me=0;Me<ke.length;++Me)ue[ke[Me].toLowerCase()]=!0;return ue}var m=["domain","regexp","url","url-prefix"],g=h(m),_=["all","aural","braille","handheld","print","projection","screen","tty","tv","embossed"],b=h(_),x=["width","min-width","max-width","height","min-height","max-height","device-width","min-device-width","max-device-width","device-height","min-device-height","max-device-height","aspect-ratio","min-aspect-ratio","max-aspect-ratio","device-aspect-ratio","min-device-aspect-ratio","max-device-aspect-ratio","color","min-color","max-color","color-index","min-color-index","max-color-index","monochrome","min-monochrome","max-monochrome","resolution","min-resolution","max-resolution","scan","grid","orientation","device-pixel-ratio","min-device-pixel-ratio","max-device-pixel-ratio","pointer","any-pointer","hover","any-hover","prefers-color-scheme","dynamic-range","video-dynamic-range"],k=h(x),T=["landscape","portrait","none","coarse","fine","on-demand","hover","interlace","progressive","dark","light","standard","high"],I=h(T),j=["align-content","align-items","align-self","alignment-adjust","alignment-baseline","all","anchor-point","animation","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-timing-function","appearance","azimuth","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","binding","bleed","block-size","bookmark-label","bookmark-level","bookmark-state","bookmark-target","border","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-decoration-break","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","color","color-profile","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","content","counter-increment","counter-reset","crop","cue","cue-after","cue-before","cursor","direction","display","dominant-baseline","drop-initial-after-adjust","drop-initial-after-align","drop-initial-before-adjust","drop-initial-before-align","drop-initial-size","drop-initial-value","elevation","empty-cells","fit","fit-content","fit-position","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","float-offset","flow-from","flow-into","font","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-size","font-size-adjust","font-stretch","font-style","font-synthesis","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","gap","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-gap","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-gap","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphens","icon","image-orientation","image-rendering","image-resolution","inline-box-align","inset","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","left","letter-spacing","line-break","line-height","line-height-step","line-stacking","line-stacking-ruby","line-stacking-shift","line-stacking-strategy","list-style","list-style-image","list-style-position","list-style-type","margin","margin-bottom","margin-left","margin-right","margin-top","marks","marquee-direction","marquee-loop","marquee-play-count","marquee-speed","marquee-style","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","move-to","nav-down","nav-index","nav-left","nav-right","nav-up","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-style","overflow-wrap","overflow-x","overflow-y","padding","padding-bottom","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","page-policy","pause","pause-after","pause-before","perspective","perspective-origin","pitch","pitch-range","place-content","place-items","place-self","play-during","position","presentation-level","punctuation-trim","quotes","region-break-after","region-break-before","region-break-inside","region-fragment","rendering-intent","resize","rest","rest-after","rest-before","richness","right","rotate","rotation","rotation-point","row-gap","ruby-align","ruby-overhang","ruby-position","ruby-span","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-type","shape-image-threshold","shape-inside","shape-margin","shape-outside","size","speak","speak-as","speak-header","speak-numeral","speak-punctuation","speech-rate","stress","string-set","tab-size","table-layout","target","target-name","target-new","target-position","text-align","text-align-last","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-height","text-indent","text-justify","text-orientation","text-outline","text-overflow","text-rendering","text-shadow","text-size-adjust","text-space-collapse","text-transform","text-underline-position","text-wrap","top","touch-action","transform","transform-origin","transform-style","transition","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-select","vertical-align","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","volume","white-space","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","z-index","clip-path","clip-rule","mask","enable-background","filter","flood-color","flood-opacity","lighting-color","stop-color","stop-opacity","pointer-events","color-interpolation","color-interpolation-filters","color-rendering","fill","fill-opacity","fill-rule","image-rendering","marker","marker-end","marker-mid","marker-start","paint-order","shape-rendering","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","text-rendering","baseline-shift","dominant-baseline","glyph-orientation-horizontal","glyph-orientation-vertical","text-anchor","writing-mode"],G=h(j),B=["accent-color","aspect-ratio","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","content-visibility","margin-block","margin-block-end","margin-block-start","margin-inline","margin-inline-end","margin-inline-start","overflow-anchor","overscroll-behavior","padding-block","padding-block-end","padding-block-start","padding-inline","padding-inline-end","padding-inline-start","scroll-snap-stop","scrollbar-3d-light-color","scrollbar-arrow-color","scrollbar-base-color","scrollbar-dark-shadow-color","scrollbar-face-color","scrollbar-highlight-color","scrollbar-shadow-color","scrollbar-track-color","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","shape-inside","zoom"],$=h(B),U=["font-display","font-family","src","unicode-range","font-variant","font-feature-settings","font-stretch","font-weight","font-style"],N=h(U),E=["additive-symbols","fallback","negative","pad","prefix","range","speak-as","suffix","symbols","system"],A=h(E),W=["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkgrey","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightgrey","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"],H=h(W),se=["above","absolute","activeborder","additive","activecaption","afar","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","amharic","amharic-abegede","antialiased","appworkspace","arabic-indic","armenian","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","binary","bengali","blink","block","block-axis","blur","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","brightness","bullets","button","buttonface","buttonhighlight","buttonshadow","buttontext","calc","cambodian","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","cjk-earthly-branch","cjk-heavenly-stem","cjk-ideographic","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","conic-gradient","contain","content","contents","content-box","context-menu","continuous","contrast","copy","counter","counters","cover","crop","cross","crosshair","cubic-bezier","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","devanagari","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","drop-shadow","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic","ethiopic-abegede","ethiopic-abegede-am-et","ethiopic-abegede-gez","ethiopic-abegede-ti-er","ethiopic-abegede-ti-et","ethiopic-halehame-aa-er","ethiopic-halehame-aa-et","ethiopic-halehame-am-et","ethiopic-halehame-gez","ethiopic-halehame-om-et","ethiopic-halehame-sid-et","ethiopic-halehame-so-et","ethiopic-halehame-ti-er","ethiopic-halehame-ti-et","ethiopic-halehame-tig","ethiopic-numeric","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","georgian","grayscale","graytext","grid","groove","gujarati","gurmukhi","hand","hangul","hangul-consonant","hard-light","hebrew","help","hidden","hide","higher","highlight","highlighttext","hiragana","hiragana-iroha","horizontal","hsl","hsla","hue","hue-rotate","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","japanese-formal","japanese-informal","justify","kannada","katakana","katakana-iroha","keep-all","khmer","korean-hangul-formal","korean-hanja-formal","korean-hanja-informal","landscape","lao","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-alpha","lower-armenian","lower-greek","lower-hexadecimal","lower-latin","lower-norwegian","lower-roman","lowercase","ltr","luminosity","malayalam","manipulation","match","matrix","matrix3d","media-play-button","media-slider","media-sliderthumb","media-volume-slider","media-volume-sliderthumb","medium","menu","menulist","menulist-button","menutext","message-box","middle","min-intrinsic","mix","mongolian","monospace","move","multiple","multiple_mask_images","multiply","myanmar","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","octal","opacity","open-quote","optimizeLegibility","optimizeSpeed","oriya","oromo","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","persian","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturate","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","searchfield","searchfield-cancel-button","searchfield-decoration","searchfield-results-button","searchfield-results-decoration","self-start","self-end","semi-condensed","semi-expanded","separate","sepia","serif","show","sidama","simp-chinese-formal","simp-chinese-informal","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","somali","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","square-button","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","tamil","telugu","text","text-bottom","text-top","textarea","textfield","thai","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","tibetan","tigre","tigrinya-er","tigrinya-er-abegede","tigrinya-et","tigrinya-et-abegede","to","top","trad-chinese-formal","trad-chinese-informal","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-alpha","upper-armenian","upper-greek","upper-hexadecimal","upper-latin","upper-norwegian","upper-roman","uppercase","urdu","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"],Y=h(se),re=m.concat(_).concat(x).concat(T).concat(j).concat(B).concat(W).concat(se);d.registerHelper("hintWords","css",re);function ye(ke,ue){for(var Me=!1,ee;(ee=ke.next())!=null;){if(Me&&ee=="/"){ue.tokenize=null;break}Me=ee=="*"}return["comment","comment"]}d.defineMIME("text/css",{documentTypes:g,mediaTypes:b,mediaFeatures:k,mediaValueKeywords:I,propertyKeywords:G,nonStandardPropertyKeywords:$,fontProperties:N,counterDescriptors:A,colorKeywords:H,valueKeywords:Y,tokenHooks:{"/":function(ke,ue){return ke.eat("*")?(ue.tokenize=ye,ye(ke,ue)):!1}},name:"css"}),d.defineMIME("text/x-scss",{mediaTypes:b,mediaFeatures:k,mediaValueKeywords:I,propertyKeywords:G,nonStandardPropertyKeywords:$,colorKeywords:H,valueKeywords:Y,fontProperties:N,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(ke,ue){return ke.eat("/")?(ke.skipToEnd(),["comment","comment"]):ke.eat("*")?(ue.tokenize=ye,ye(ke,ue)):["operator","operator"]},":":function(ke){return ke.match(/^\s*\{/,!1)?[null,null]:!1},$:function(ke){return ke.match(/^[\w-]+/),ke.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"]},"#":function(ke){return ke.eat("{")?[null,"interpolation"]:!1}},name:"css",helperType:"scss"}),d.defineMIME("text/x-less",{mediaTypes:b,mediaFeatures:k,mediaValueKeywords:I,propertyKeywords:G,nonStandardPropertyKeywords:$,colorKeywords:H,valueKeywords:Y,fontProperties:N,allowNested:!0,lineComment:"//",tokenHooks:{"/":function(ke,ue){return ke.eat("/")?(ke.skipToEnd(),["comment","comment"]):ke.eat("*")?(ue.tokenize=ye,ye(ke,ue)):["operator","operator"]},"@":function(ke){return ke.eat("{")?[null,"interpolation"]:ke.match(/^(charset|document|font-face|import|(-(moz|ms|o|webkit)-)?keyframes|media|namespace|page|supports)\b/i,!1)?!1:(ke.eatWhile(/[\w\\\-]/),ke.match(/^\s*:/,!1)?["variable-2","variable-definition"]:["variable-2","variable"])},"&":function(){return["atom","atom"]}},name:"css",helperType:"less"}),d.defineMIME("text/x-gss",{documentTypes:g,mediaTypes:b,mediaFeatures:k,propertyKeywords:G,nonStandardPropertyKeywords:$,fontProperties:N,counterDescriptors:A,colorKeywords:H,valueKeywords:Y,supportsAtComponent:!0,tokenHooks:{"/":function(ke,ue){return ke.eat("*")?(ue.tokenize=ye,ye(ke,ue)):!1}},name:"css",helperType:"gss"})})})()),am.exports}Tg();var lm={exports:{}},um;function b0(){return um||(um=1,(function(l,u){(function(d){d(Tr(),Cg(),_g(),Tg())})(function(d){var h={script:[["lang",/(javascript|babel)/i,"javascript"],["type",/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i,"javascript"],["type",/./,"text/plain"],[null,null,"javascript"]],style:[["lang",/^css$/i,"css"],["type",/^(text\/)?(x-)?(stylesheet|css)$/i,"css"],["type",/./,"text/plain"],[null,null,"css"]]};function m(I,j,G){var B=I.current(),$=B.search(j);return $>-1?I.backUp(B.length-$):B.match(/<\/?$/)&&(I.backUp(B.length),I.match(j,!1)||I.match(B)),G}var g={};function _(I){var j=g[I];return j||(g[I]=new RegExp("\\s+"+I+`\\s*=\\s*('|")?([^'"]+)('|")?\\s*`))}function b(I,j){var G=I.match(_(j));return G?/^\s*(.*?)\s*$/.exec(G[2])[1]:""}function x(I,j){return new RegExp((j?"^":"")+"</\\s*"+I+"\\s*>","i")}function k(I,j){for(var G in I)for(var B=j[G]||(j[G]=[]),$=I[G],U=$.length-1;U>=0;U--)B.unshift($[U])}function T(I,j){for(var G=0;G<I.length;G++){var B=I[G];if(!B[0]||B[1].test(b(j,B[0])))return B[2]}}d.defineMode("htmlmixed",function(I,j){var G=d.getMode(I,{name:"xml",htmlMode:!0,multilineTagIndentFactor:j.multilineTagIndentFactor,multilineTagIndentPastTag:j.multilineTagIndentPastTag,allowMissingTagName:j.allowMissingTagName}),B={},$=j&&j.tags,U=j&&j.scriptTypes;if(k(h,B),$&&k($,B),U)for(var N=U.length-1;N>=0;N--)B.script.unshift(["type",U[N].matches,U[N].mode]);function E(A,W){var H=G.token(A,W.htmlState),se=/\btag\b/.test(H),Y;if(se&&!/[<>\s\/]/.test(A.current())&&(Y=W.htmlState.tagName&&W.htmlState.tagName.toLowerCase())&&B.hasOwnProperty(Y))W.inTag=Y+" ";else if(W.inTag&&se&&/>$/.test(A.current())){var re=/^([\S]+) (.*)/.exec(W.inTag);W.inTag=null;var ye=A.current()==">"&&T(B[re[1]],re[2]),ke=d.getMode(I,ye),ue=x(re[1],!0),Me=x(re[1],!1);W.token=function(ee,Se){return ee.match(ue,!1)?(Se.token=E,Se.localState=Se.localMode=null,null):m(ee,Me,Se.localMode.token(ee,Se.localState))},W.localMode=ke,W.localState=d.startState(ke,G.indent(W.htmlState,"",""))}else W.inTag&&(W.inTag+=A.current(),A.eol()&&(W.inTag+=" "));return H}return{startState:function(){var A=d.startState(G);return{token:E,inTag:null,localMode:null,localState:null,htmlState:A}},copyState:function(A){var W;return A.localState&&(W=d.copyState(A.localMode,A.localState)),{token:A.token,inTag:A.inTag,localMode:A.localMode,localState:W,htmlState:d.copyState(G,A.htmlState)}},token:function(A,W){return W.token(A,W)},indent:function(A,W,H){return!A.localMode||/^\s*<\//.test(W)?G.indent(A.htmlState,W,H):A.localMode.indent?A.localMode.indent(A.localState,W,H):d.Pass},innerMode:function(A){return{state:A.localState||A.htmlState,mode:A.localMode||G}}}},"xml","javascript","css"),d.defineMIME("text/html","htmlmixed")})})()),lm.exports}b0();var cm={exports:{}},dm;function w0(){return dm||(dm=1,(function(l,u){(function(d){d(Tr())})(function(d){var h={pairs:`()[]{}''""`,closeBefore:`)]}'":;>`,triples:"",explode:"[]{}"},m=d.Pos;d.defineOption("autoCloseBrackets",!1,function(N,E,A){A&&A!=d.Init&&(N.removeKeyMap(_),N.state.closeBrackets=null),E&&(b(g(E,"pairs")),N.state.closeBrackets=E,N.addKeyMap(_))});function g(N,E){return E=="pairs"&&typeof N=="string"?N:typeof N=="object"&&N[E]!=null?N[E]:h[E]}var _={Backspace:T,Enter:I};function b(N){for(var E=0;E<N.length;E++){var A=N.charAt(E),W="'"+A+"'";_[W]||(_[W]=x(A))}}b(h.pairs+"`");function x(N){return function(E){return B(E,N)}}function k(N){var E=N.state.closeBrackets;if(!E||E.override)return E;var A=N.getModeAt(N.getCursor());return A.closeBrackets||E}function T(N){var E=k(N);if(!E||N.getOption("disableInput"))return d.Pass;for(var A=g(E,"pairs"),W=N.listSelections(),H=0;H<W.length;H++){if(!W[H].empty())return d.Pass;var se=$(N,W[H].head);if(!se||A.indexOf(se)%2!=0)return d.Pass}for(var H=W.length-1;H>=0;H--){var Y=W[H].head;N.replaceRange("",m(Y.line,Y.ch-1),m(Y.line,Y.ch+1),"+delete")}}function I(N){var E=k(N),A=E&&g(E,"explode");if(!A||N.getOption("disableInput"))return d.Pass;for(var W=N.listSelections(),H=0;H<W.length;H++){if(!W[H].empty())return d.Pass;var se=$(N,W[H].head);if(!se||A.indexOf(se)%2!=0)return d.Pass}N.operation(function(){var Y=N.lineSeparator()||`
`;N.replaceSelection(Y+Y,null),j(N,-1),W=N.listSelections();for(var re=0;re<W.length;re++){var ye=W[re].head.line;N.indentLine(ye,null,!0),N.indentLine(ye+1,null,!0)}})}function j(N,E){for(var A=[],W=N.listSelections(),H=0,se=0;se<W.length;se++){var Y=W[se];Y.head==N.getCursor()&&(H=se);var re=Y.head.ch||E>0?{line:Y.head.line,ch:Y.head.ch+E}:{line:Y.head.line-1};A.push({anchor:re,head:re})}N.setSelections(A,H)}function G(N){var E=d.cmpPos(N.anchor,N.head)>0;return{anchor:new m(N.anchor.line,N.anchor.ch+(E?-1:1)),head:new m(N.head.line,N.head.ch+(E?1:-1))}}function B(N,E){var A=k(N);if(!A||N.getOption("disableInput"))return d.Pass;var W=g(A,"pairs"),H=W.indexOf(E);if(H==-1)return d.Pass;for(var se=g(A,"closeBefore"),Y=g(A,"triples"),re=W.charAt(H+1)==E,ye=N.listSelections(),ke=H%2==0,ue,Me=0;Me<ye.length;Me++){var ee=ye[Me],Se=ee.head,R,te=N.getRange(Se,m(Se.line,Se.ch+1));if(ke&&!ee.empty())R="surround";else if((re||!ke)&&te==E)re&&U(N,Se)?R="both":Y.indexOf(E)>=0&&N.getRange(Se,m(Se.line,Se.ch+3))==E+E+E?R="skipThree":R="skip";else if(re&&Se.ch>1&&Y.indexOf(E)>=0&&N.getRange(m(Se.line,Se.ch-2),Se)==E+E){if(Se.ch>2&&/\bstring/.test(N.getTokenTypeAt(m(Se.line,Se.ch-2))))return d.Pass;R="addFour"}else if(re){var Z=Se.ch==0?" ":N.getRange(m(Se.line,Se.ch-1),Se);if(!d.isWordChar(te)&&Z!=E&&!d.isWordChar(Z))R="both";else return d.Pass}else if(ke&&(te.length===0||/\s/.test(te)||se.indexOf(te)>-1))R="both";else return d.Pass;if(!ue)ue=R;else if(ue!=R)return d.Pass}var O=H%2?W.charAt(H-1):E,F=H%2?E:W.charAt(H+1);N.operation(function(){if(ue=="skip")j(N,1);else if(ue=="skipThree")j(N,3);else if(ue=="surround"){for(var q=N.getSelections(),z=0;z<q.length;z++)q[z]=O+q[z]+F;N.replaceSelections(q,"around"),q=N.listSelections().slice();for(var z=0;z<q.length;z++)q[z]=G(q[z]);N.setSelections(q)}else ue=="both"?(N.replaceSelection(O+F,null),N.triggerElectric(O+F),j(N,-1)):ue=="addFour"&&(N.replaceSelection(O+O+O+O,"before"),j(N,1))})}function $(N,E){var A=N.getRange(m(E.line,E.ch-1),m(E.line,E.ch+1));return A.length==2?A:null}function U(N,E){var A=N.getTokenAt(m(E.line,E.ch+1));return/\bstring/.test(A.type)&&A.start==E.ch&&(E.ch==0||!/\bstring/.test(N.getTokenTypeAt(E)))}})})()),cm.exports}w0();var pm={exports:{}},hm;function k0(){return hm||(hm=1,(function(l,u){(function(d){d(Tr())})(function(d){var h=/MSIE \d/.test(navigator.userAgent)&&(document.documentMode==null||document.documentMode<8),m=d.Pos,g={"(":")>",")":"(<","[":"]>","]":"[<","{":"}>","}":"{<","<":">>",">":"<<"};function _(j){return j&&j.bracketRegex||/[(){}[\]]/}function b(j,G,B){var $=j.getLineHandle(G.line),U=G.ch-1,N=B&&B.afterCursor;N==null&&(N=/(^| )cm-fat-cursor($| )/.test(j.getWrapperElement().className));var E=_(B),A=!N&&U>=0&&E.test($.text.charAt(U))&&g[$.text.charAt(U)]||E.test($.text.charAt(U+1))&&g[$.text.charAt(++U)];if(!A)return null;var W=A.charAt(1)==">"?1:-1;if(B&&B.strict&&W>0!=(U==G.ch))return null;var H=j.getTokenTypeAt(m(G.line,U+1)),se=x(j,m(G.line,U+(W>0?1:0)),W,H,B);return se==null?null:{from:m(G.line,U),to:se&&se.pos,match:se&&se.ch==A.charAt(0),forward:W>0}}function x(j,G,B,$,U){for(var N=U&&U.maxScanLineLength||1e4,E=U&&U.maxScanLines||1e3,A=[],W=_(U),H=B>0?Math.min(G.line+E,j.lastLine()+1):Math.max(j.firstLine()-1,G.line-E),se=G.line;se!=H;se+=B){var Y=j.getLine(se);if(Y){var re=B>0?0:Y.length-1,ye=B>0?Y.length:-1;if(!(Y.length>N))for(se==G.line&&(re=G.ch-(B<0?1:0));re!=ye;re+=B){var ke=Y.charAt(re);if(W.test(ke)&&($===void 0||(j.getTokenTypeAt(m(se,re+1))||"")==($||""))){var ue=g[ke];if(ue&&ue.charAt(1)==">"==B>0)A.push(ke);else if(A.length)A.pop();else return{pos:m(se,re),ch:ke}}}}}return se-B==(B>0?j.lastLine():j.firstLine())?!1:null}function k(j,G,B){for(var $=j.state.matchBrackets.maxHighlightLineLength||1e3,U=B&&B.highlightNonMatching,N=[],E=j.listSelections(),A=0;A<E.length;A++){var W=E[A].empty()&&b(j,E[A].head,B);if(W&&(W.match||U!==!1)&&j.getLine(W.from.line).length<=$){var H=W.match?"CodeMirror-matchingbracket":"CodeMirror-nonmatchingbracket";N.push(j.markText(W.from,m(W.from.line,W.from.ch+1),{className:H})),W.to&&j.getLine(W.to.line).length<=$&&N.push(j.markText(W.to,m(W.to.line,W.to.ch+1),{className:H}))}}if(N.length){h&&j.state.focused&&j.focus();var se=function(){j.operation(function(){for(var Y=0;Y<N.length;Y++)N[Y].clear()})};if(G)setTimeout(se,800);else return se}}function T(j){j.operation(function(){j.state.matchBrackets.currentlyHighlighted&&(j.state.matchBrackets.currentlyHighlighted(),j.state.matchBrackets.currentlyHighlighted=null),j.state.matchBrackets.currentlyHighlighted=k(j,!1,j.state.matchBrackets)})}function I(j){j.state.matchBrackets&&j.state.matchBrackets.currentlyHighlighted&&(j.state.matchBrackets.currentlyHighlighted(),j.state.matchBrackets.currentlyHighlighted=null)}d.defineOption("matchBrackets",!1,function(j,G,B){B&&B!=d.Init&&(j.off("cursorActivity",T),j.off("focus",T),j.off("blur",I),I(j)),G&&(j.state.matchBrackets=typeof G=="object"?G:{},j.on("cursorActivity",T),j.on("focus",T),j.on("blur",I))}),d.defineExtension("matchBrackets",function(){k(this,!0)}),d.defineExtension("findMatchingBracket",function(j,G,B){return(B||typeof G=="boolean")&&(B?(B.strict=G,G=B):G=G?{strict:!0}:null),b(this,j,G)}),d.defineExtension("scanForBracket",function(j,G,B,$){return x(this,j,G,B,$)})})})()),pm.exports}k0();var fm={exports:{}},mm;function S0(){return mm||(mm=1,(function(l,u){(function(d){d(Tr())})(function(d){var h="CodeMirror-hint",m="CodeMirror-hint-active";d.showHint=function(N,E,A){if(!E)return N.showHint(A);A&&A.async&&(E.async=!0);var W={hint:E};if(A)for(var H in A)W[H]=A[H];return N.showHint(W)},d.defineExtension("showHint",function(N){N=x(this,this.getCursor("start"),N);var E=this.listSelections();if(!(E.length>1)){if(this.somethingSelected()){if(!N.hint.supportsSelection)return;for(var A=0;A<E.length;A++)if(E[A].head.line!=E[A].anchor.line)return}this.state.completionActive&&this.state.completionActive.close();var W=this.state.completionActive=new g(this,N);W.options.hint&&(d.signal(this,"startCompletion",this),W.update(!0))}}),d.defineExtension("closeHint",function(){this.state.completionActive&&this.state.completionActive.close()});function g(N,E){if(this.cm=N,this.options=E,this.widget=null,this.debounce=0,this.tick=0,this.startPos=this.cm.getCursor("start"),this.startLen=this.cm.getLine(this.startPos.line).length-this.cm.getSelection().length,this.options.updateOnCursorActivity){var A=this;N.on("cursorActivity",this.activityFunc=function(){A.cursorActivity()})}}var _=window.requestAnimationFrame||function(N){return setTimeout(N,1e3/60)},b=window.cancelAnimationFrame||clearTimeout;g.prototype={close:function(){this.active()&&(this.cm.state.completionActive=null,this.tick=null,this.options.updateOnCursorActivity&&this.cm.off("cursorActivity",this.activityFunc),this.widget&&this.data&&d.signal(this.data,"close"),this.widget&&this.widget.close(),d.signal(this.cm,"endCompletion",this.cm))},active:function(){return this.cm.state.completionActive==this},pick:function(N,E){var A=N.list[E],W=this;this.cm.operation(function(){A.hint?A.hint(W.cm,N,A):W.cm.replaceRange(k(A),A.from||N.from,A.to||N.to,"complete"),d.signal(N,"pick",A),W.cm.scrollIntoView()}),this.options.closeOnPick&&this.close()},cursorActivity:function(){this.debounce&&(b(this.debounce),this.debounce=0);var N=this.startPos;this.data&&(N=this.data.from);var E=this.cm.getCursor(),A=this.cm.getLine(E.line);if(E.line!=this.startPos.line||A.length-E.ch!=this.startLen-this.startPos.ch||E.ch<N.ch||this.cm.somethingSelected()||!E.ch||this.options.closeCharacters.test(A.charAt(E.ch-1)))this.close();else{var W=this;this.debounce=_(function(){W.update()}),this.widget&&this.widget.disable()}},update:function(N){if(this.tick!=null){var E=this,A=++this.tick;B(this.options.hint,this.cm,this.options,function(W){E.tick==A&&E.finishUpdate(W,N)})}},finishUpdate:function(N,E){this.data&&d.signal(this.data,"update");var A=this.widget&&this.widget.picked||E&&this.options.completeSingle;this.widget&&this.widget.close(),this.data=N,N&&N.list.length&&(A&&N.list.length==1?this.pick(N,0):(this.widget=new j(this,N),d.signal(N,"shown")))}};function x(N,E,A){var W=N.options.hintOptions,H={};for(var se in U)H[se]=U[se];if(W)for(var se in W)W[se]!==void 0&&(H[se]=W[se]);if(A)for(var se in A)A[se]!==void 0&&(H[se]=A[se]);return H.hint.resolve&&(H.hint=H.hint.resolve(N,E)),H}function k(N){return typeof N=="string"?N:N.text}function T(N,E){var A={Up:function(){E.moveFocus(-1)},Down:function(){E.moveFocus(1)},PageUp:function(){E.moveFocus(-E.menuSize()+1,!0)},PageDown:function(){E.moveFocus(E.menuSize()-1,!0)},Home:function(){E.setFocus(0)},End:function(){E.setFocus(E.length-1)},Enter:E.pick,Tab:E.pick,Esc:E.close},W=/Mac/.test(navigator.platform);W&&(A["Ctrl-P"]=function(){E.moveFocus(-1)},A["Ctrl-N"]=function(){E.moveFocus(1)});var H=N.options.customKeys,se=H?{}:A;function Y(ke,ue){var Me;typeof ue!="string"?Me=function(ee){return ue(ee,E)}:A.hasOwnProperty(ue)?Me=A[ue]:Me=ue,se[ke]=Me}if(H)for(var re in H)H.hasOwnProperty(re)&&Y(re,H[re]);var ye=N.options.extraKeys;if(ye)for(var re in ye)ye.hasOwnProperty(re)&&Y(re,ye[re]);return se}function I(N,E){for(;E&&E!=N;){if(E.nodeName.toUpperCase()==="LI"&&E.parentNode==N)return E;E=E.parentNode}}function j(N,E){this.id="cm-complete-"+Math.floor(Math.random(1e6)),this.completion=N,this.data=E,this.picked=!1;var A=this,W=N.cm,H=W.getInputField().ownerDocument,se=H.defaultView||H.parentWindow,Y=this.hints=H.createElement("ul");Y.setAttribute("role","listbox"),Y.setAttribute("aria-expanded","true"),Y.id=this.id;var re=N.cm.options.theme;Y.className="CodeMirror-hints "+re,this.selectedHint=E.selectedHint||0;for(var ye=E.list,ke=0;ke<ye.length;++ke){var ue=Y.appendChild(H.createElement("li")),Me=ye[ke],ee=h+(ke!=this.selectedHint?"":" "+m);Me.className!=null&&(ee=Me.className+" "+ee),ue.className=ee,ke==this.selectedHint&&ue.setAttribute("aria-selected","true"),ue.id=this.id+"-"+ke,ue.setAttribute("role","option"),Me.render?Me.render(ue,E,Me):ue.appendChild(H.createTextNode(Me.displayText||k(Me))),ue.hintId=ke}var Se=N.options.container||H.body,R=W.cursorCoords(N.options.alignWithWord?E.from:null),te=R.left,Z=R.bottom,O=!0,F=0,q=0;if(Se!==H.body){var z=["absolute","relative","fixed"].indexOf(se.getComputedStyle(Se).position)!==-1,Q=z?Se:Se.offsetParent,we=Q.getBoundingClientRect(),je=H.body.getBoundingClientRect();F=we.left-je.left-Q.scrollLeft,q=we.top-je.top-Q.scrollTop}Y.style.left=te-F+"px",Y.style.top=Z-q+"px";var Ue=se.innerWidth||Math.max(H.body.offsetWidth,H.documentElement.offsetWidth),Ne=se.innerHeight||Math.max(H.body.offsetHeight,H.documentElement.offsetHeight);Se.appendChild(Y),W.getInputField().setAttribute("aria-autocomplete","list"),W.getInputField().setAttribute("aria-owns",this.id),W.getInputField().setAttribute("aria-activedescendant",this.id+"-"+this.selectedHint);var Oe=N.options.moveOnOverlap?Y.getBoundingClientRect():new DOMRect,$e=N.options.paddingForScrollbar?Y.scrollHeight>Y.clientHeight+1:!1,Ie;setTimeout(function(){Ie=W.getScrollInfo()});var nt=Oe.bottom-Ne;if(nt>0){var Ve=Oe.bottom-Oe.top,zt=Oe.top-(R.bottom-R.top)-2;Ne-Oe.top<zt?(Ve>zt&&(Y.style.height=(Ve=zt)+"px"),Y.style.top=(Z=R.top-Ve)-q+"px",O=!1):Y.style.height=Ne-Oe.top-2+"px"}var Kt=Oe.right-Ue;if($e&&(Kt+=W.display.nativeBarWidth),Kt>0&&(Oe.right-Oe.left>Ue&&(Y.style.width=Ue-5+"px",Kt-=Oe.right-Oe.left-Ue),Y.style.left=(te=Math.max(R.left-Kt-F,0))+"px"),$e)for(var Bt=Y.firstChild;Bt;Bt=Bt.nextSibling)Bt.style.paddingRight=W.display.nativeBarWidth+"px";if(W.addKeyMap(this.keyMap=T(N,{moveFocus:function(lt,at){A.changeActive(A.selectedHint+lt,at)},setFocus:function(lt){A.changeActive(lt)},menuSize:function(){return A.screenAmount()},length:ye.length,close:function(){N.close()},pick:function(){A.pick()},data:E})),N.options.closeOnUnfocus){var on;W.on("blur",this.onBlur=function(){on=setTimeout(function(){N.close()},100)}),W.on("focus",this.onFocus=function(){clearTimeout(on)})}W.on("scroll",this.onScroll=function(){var lt=W.getScrollInfo(),at=W.getWrapperElement().getBoundingClientRect();Ie||(Ie=W.getScrollInfo());var Xe=Z+Ie.top-lt.top,We=Xe-(se.pageYOffset||(H.documentElement||H.body).scrollTop);if(O||(We+=Y.offsetHeight),We<=at.top||We>=at.bottom)return N.close();Y.style.top=Xe+"px",Y.style.left=te+Ie.left-lt.left+"px"}),d.on(Y,"dblclick",function(lt){var at=I(Y,lt.target||lt.srcElement);at&&at.hintId!=null&&(A.changeActive(at.hintId),A.pick())}),d.on(Y,"click",function(lt){var at=I(Y,lt.target||lt.srcElement);at&&at.hintId!=null&&(A.changeActive(at.hintId),N.options.completeOnSingleClick&&A.pick())}),d.on(Y,"mousedown",function(){setTimeout(function(){W.focus()},20)});var kt=this.getSelectedHintRange();return(kt.from!==0||kt.to!==0)&&this.scrollToActive(),d.signal(E,"select",ye[this.selectedHint],Y.childNodes[this.selectedHint]),!0}j.prototype={close:function(){if(this.completion.widget==this){this.completion.widget=null,this.hints.parentNode&&this.hints.parentNode.removeChild(this.hints),this.completion.cm.removeKeyMap(this.keyMap);var N=this.completion.cm.getInputField();N.removeAttribute("aria-activedescendant"),N.removeAttribute("aria-owns");var E=this.completion.cm;this.completion.options.closeOnUnfocus&&(E.off("blur",this.onBlur),E.off("focus",this.onFocus)),E.off("scroll",this.onScroll)}},disable:function(){this.completion.cm.removeKeyMap(this.keyMap);var N=this;this.keyMap={Enter:function(){N.picked=!0}},this.completion.cm.addKeyMap(this.keyMap)},pick:function(){this.completion.pick(this.data,this.selectedHint)},changeActive:function(N,E){if(N>=this.data.list.length?N=E?this.data.list.length-1:0:N<0&&(N=E?0:this.data.list.length-1),this.selectedHint!=N){var A=this.hints.childNodes[this.selectedHint];A&&(A.className=A.className.replace(" "+m,""),A.removeAttribute("aria-selected")),A=this.hints.childNodes[this.selectedHint=N],A.className+=" "+m,A.setAttribute("aria-selected","true"),this.completion.cm.getInputField().setAttribute("aria-activedescendant",A.id),this.scrollToActive(),d.signal(this.data,"select",this.data.list[this.selectedHint],A)}},scrollToActive:function(){var N=this.getSelectedHintRange(),E=this.hints.childNodes[N.from],A=this.hints.childNodes[N.to],W=this.hints.firstChild;E.offsetTop<this.hints.scrollTop?this.hints.scrollTop=E.offsetTop-W.offsetTop:A.offsetTop+A.offsetHeight>this.hints.scrollTop+this.hints.clientHeight&&(this.hints.scrollTop=A.offsetTop+A.offsetHeight-this.hints.clientHeight+W.offsetTop)},screenAmount:function(){return Math.floor(this.hints.clientHeight/this.hints.firstChild.offsetHeight)||1},getSelectedHintRange:function(){var N=this.completion.options.scrollMargin||0;return{from:Math.max(0,this.selectedHint-N),to:Math.min(this.data.list.length-1,this.selectedHint+N)}}};function G(N,E){if(!N.somethingSelected())return E;for(var A=[],W=0;W<E.length;W++)E[W].supportsSelection&&A.push(E[W]);return A}function B(N,E,A,W){if(N.async)N(E,W,A);else{var H=N(E,A);H&&H.then?H.then(W):W(H)}}function $(N,E){var A=N.getHelpers(E,"hint"),W;if(A.length){var H=function(se,Y,re){var ye=G(se,A);function ke(ue){if(ue==ye.length)return Y(null);B(ye[ue],se,re,function(Me){Me&&Me.list.length>0?Y(Me):ke(ue+1)})}ke(0)};return H.async=!0,H.supportsSelection=!0,H}else return(W=N.getHelper(N.getCursor(),"hintWords"))?function(se){return d.hint.fromList(se,{words:W})}:d.hint.anyword?function(se,Y){return d.hint.anyword(se,Y)}:function(){}}d.registerHelper("hint","auto",{resolve:$}),d.registerHelper("hint","fromList",function(N,E){var A=N.getCursor(),W=N.getTokenAt(A),H,se=d.Pos(A.line,W.start),Y=A;W.start<A.ch&&/\w/.test(W.string.charAt(A.ch-W.start-1))?H=W.string.substr(0,A.ch-W.start):(H="",se=A);for(var re=[],ye=0;ye<E.words.length;ye++){var ke=E.words[ye];ke.slice(0,H.length)==H&&re.push(ke)}if(re.length)return{list:re,from:se,to:Y}}),d.commands.autocomplete=d.showHint;var U={hint:d.hint.auto,completeSingle:!0,alignWithWord:!0,closeCharacters:/[\s()\[\]{};:>,]/,closeOnPick:!0,closeOnUnfocus:!0,updateOnCursorActivity:!0,completeOnSingleClick:!0,container:null,customKeys:null,extraKeys:null,paddingForScrollbar:!0,moveOnOverlap:!0};d.defineOption("hintOptions",null)})})()),fm.exports}S0();var gm={exports:{}},ym;function _0(){return ym||(ym=1,(function(l,u){(function(d){d(Tr())})(function(d){var h=/[\w$]+/,m=500;d.registerHelper("hint","anyword",function(g,_){for(var b=_&&_.word||h,x=_&&_.range||m,k=g.getCursor(),T=g.getLine(k.line),I=k.ch,j=I;j&&b.test(T.charAt(j-1));)--j;for(var G=j!=I&&T.slice(j,I),B=_&&_.list||[],$={},U=new RegExp(b.source,"g"),N=-1;N<=1;N+=2)for(var E=k.line,A=Math.min(Math.max(E+N*x,g.firstLine()),g.lastLine())+N;E!=A;E+=N)for(var W=g.getLine(E),H;H=U.exec(W);)E==k.line&&H[0]===G||(!G||H[0].lastIndexOf(G,0)==0)&&!Object.prototype.hasOwnProperty.call($,H[0])&&($[H[0]]=!0,B.push(H[0]));return{list:B,from:d.Pos(k.line,j),to:d.Pos(k.line,I)}})})})()),gm.exports}_0();var vm={exports:{}},xm;function jg(){return xm||(xm=1,(function(l,u){(function(d){d(Tr())})(function(d){function h(b,x,k,T){if(k&&k.call){var I=k;k=null}else var I=_(b,k,"rangeFinder");typeof x=="number"&&(x=d.Pos(x,0));var j=_(b,k,"minFoldSize");function G(N){var E=I(b,x);if(!E||E.to.line-E.from.line<j)return null;if(T==="fold")return E;for(var A=b.findMarksAt(E.from),W=0;W<A.length;++W)if(A[W].__isFold){if(!N)return null;E.cleared=!0,A[W].clear()}return E}var B=G(!0);if(_(b,k,"scanUp"))for(;!B&&x.line>b.firstLine();)x=d.Pos(x.line-1,0),B=G(!1);if(!(!B||B.cleared||T==="unfold")){var $=m(b,k,B);d.on($,"mousedown",function(N){U.clear(),d.e_preventDefault(N)});var U=b.markText(B.from,B.to,{replacedWith:$,clearOnEnter:_(b,k,"clearOnEnter"),__isFold:!0});U.on("clear",function(N,E){d.signal(b,"unfold",b,N,E)}),d.signal(b,"fold",b,B.from,B.to)}}function m(b,x,k){var T=_(b,x,"widget");if(typeof T=="function"&&(T=T(k.from,k.to)),typeof T=="string"){var I=document.createTextNode(T);T=document.createElement("span"),T.appendChild(I),T.className="CodeMirror-foldmarker"}else T&&(T=T.cloneNode(!0));return T}d.newFoldFunction=function(b,x){return function(k,T){h(k,T,{rangeFinder:b,widget:x})}},d.defineExtension("foldCode",function(b,x,k){h(this,b,x,k)}),d.defineExtension("isFolded",function(b){for(var x=this.findMarksAt(b),k=0;k<x.length;++k)if(x[k].__isFold)return!0}),d.commands.toggleFold=function(b){b.foldCode(b.getCursor())},d.commands.fold=function(b){b.foldCode(b.getCursor(),null,"fold")},d.commands.unfold=function(b){b.foldCode(b.getCursor(),{scanUp:!1},"unfold")},d.commands.foldAll=function(b){b.operation(function(){for(var x=b.firstLine(),k=b.lastLine();x<=k;x++)b.foldCode(d.Pos(x,0),{scanUp:!1},"fold")})},d.commands.unfoldAll=function(b){b.operation(function(){for(var x=b.firstLine(),k=b.lastLine();x<=k;x++)b.foldCode(d.Pos(x,0),{scanUp:!1},"unfold")})},d.registerHelper("fold","combine",function(){var b=Array.prototype.slice.call(arguments,0);return function(x,k){for(var T=0;T<b.length;++T){var I=b[T](x,k);if(I)return I}}}),d.registerHelper("fold","auto",function(b,x){for(var k=b.getHelpers(x,"fold"),T=0;T<k.length;T++){var I=k[T](b,x);if(I)return I}});var g={rangeFinder:d.fold.auto,widget:"↔",minFoldSize:0,scanUp:!1,clearOnEnter:!0};d.defineOption("foldOptions",null);function _(b,x,k){if(x&&x[k]!==void 0)return x[k];var T=b.options.foldOptions;return T&&T[k]!==void 0?T[k]:g[k]}d.defineExtension("foldOption",function(b,x){return _(this,b,x)})})})()),vm.exports}jg();var bm={exports:{}},wm;function C0(){return wm||(wm=1,(function(l,u){(function(d){d(Tr(),jg())})(function(d){d.defineOption("foldGutter",!1,function(U,N,E){E&&E!=d.Init&&(U.clearGutter(U.state.foldGutter.options.gutter),U.state.foldGutter=null,U.off("gutterClick",I),U.off("changes",G),U.off("viewportChange",B),U.off("fold",$),U.off("unfold",$),U.off("swapDoc",G),U.off("optionChange",j)),N&&(U.state.foldGutter=new m(g(N)),T(U),U.on("gutterClick",I),U.on("changes",G),U.on("viewportChange",B),U.on("fold",$),U.on("unfold",$),U.on("swapDoc",G),U.on("optionChange",j))});var h=d.Pos;function m(U){this.options=U,this.from=this.to=0}function g(U){return U===!0&&(U={}),U.gutter==null&&(U.gutter="CodeMirror-foldgutter"),U.indicatorOpen==null&&(U.indicatorOpen="CodeMirror-foldgutter-open"),U.indicatorFolded==null&&(U.indicatorFolded="CodeMirror-foldgutter-folded"),U}function _(U,N){for(var E=U.findMarks(h(N,0),h(N+1,0)),A=0;A<E.length;++A)if(E[A].__isFold){var W=E[A].find(-1);if(W&&W.line===N)return E[A]}}function b(U){if(typeof U=="string"){var N=document.createElement("div");return N.className=U+" CodeMirror-guttermarker-subtle",N}else return U.cloneNode(!0)}function x(U,N,E){var A=U.state.foldGutter.options,W=N-1,H=U.foldOption(A,"minFoldSize"),se=U.foldOption(A,"rangeFinder"),Y=typeof A.indicatorFolded=="string"&&k(A.indicatorFolded),re=typeof A.indicatorOpen=="string"&&k(A.indicatorOpen);U.eachLine(N,E,function(ye){++W;var ke=null,ue=ye.gutterMarkers;if(ue&&(ue=ue[A.gutter]),_(U,W)){if(Y&&ue&&Y.test(ue.className))return;ke=b(A.indicatorFolded)}else{var Me=h(W,0),ee=se&&se(U,Me);if(ee&&ee.to.line-ee.from.line>=H){if(re&&ue&&re.test(ue.className))return;ke=b(A.indicatorOpen)}}!ke&&!ue||U.setGutterMarker(ye,A.gutter,ke)})}function k(U){return new RegExp("(^|\\s)"+U+"(?:$|\\s)\\s*")}function T(U){var N=U.getViewport(),E=U.state.foldGutter;E&&(U.operation(function(){x(U,N.from,N.to)}),E.from=N.from,E.to=N.to)}function I(U,N,E){var A=U.state.foldGutter;if(A){var W=A.options;if(E==W.gutter){var H=_(U,N);H?H.clear():U.foldCode(h(N,0),W)}}}function j(U,N){N=="mode"&&G(U)}function G(U){var N=U.state.foldGutter;if(N){var E=N.options;N.from=N.to=0,clearTimeout(N.changeUpdate),N.changeUpdate=setTimeout(function(){T(U)},E.foldOnChangeTimeSpan||600)}}function B(U){var N=U.state.foldGutter;if(N){var E=N.options;clearTimeout(N.changeUpdate),N.changeUpdate=setTimeout(function(){var A=U.getViewport();N.from==N.to||A.from-N.to>20||N.from-A.to>20?T(U):U.operation(function(){A.from<N.from&&(x(U,A.from,N.from),N.from=A.from),A.to>N.to&&(x(U,N.to,A.to),N.to=A.to)})},E.updateViewportTimeSpan||400)}}function $(U,N){var E=U.state.foldGutter;if(E){var A=N.line;A>=E.from&&A<E.to&&x(U,A,A+1)}}})})()),bm.exports}C0();var km={exports:{}},Sm;function T0(){return Sm||(Sm=1,(function(l,u){(function(d){d(Tr())})(function(d){function h(m,g){var _=m.getLine(g),b=_.search(/\S/);return b==-1||/\bcomment\b/.test(m.getTokenTypeAt(d.Pos(g,b+1)))?-1:d.countColumn(_,null,m.getOption("tabSize"))}d.registerHelper("fold","indent",function(m,g){var _=h(m,g.line);if(!(_<0)){for(var b=null,x=g.line+1,k=m.lastLine();x<=k;++x){var T=h(m,x);if(T!=-1)if(T>_)b=x;else break}if(b)return{from:d.Pos(g.line,m.getLine(g.line).length),to:d.Pos(b,m.getLine(b).length)}}})})})()),km.exports}T0();var _m={exports:{}},Cm;function j0(){return Cm||(Cm=1,(function(l,u){(function(d){d(Tr())})(function(d){function h(m){return function(g,_){var b=_.line,x=g.getLine(b);function k($){for(var U,N=_.ch,E=0;;){var A=N<=0?-1:x.lastIndexOf($[0],N-1);if(A==-1){if(E==1)break;E=1,N=x.length;continue}if(E==1&&A<_.ch)break;if(U=g.getTokenTypeAt(d.Pos(b,A+1)),!/^(comment|string)/.test(U))return{ch:A+1,tokenType:U,pair:$};N=A-1}}function T($){var U=1,N=g.lastLine(),E,A=$.ch,W;e:for(var H=b;H<=N;++H)for(var se=g.getLine(H),Y=H==b?A:0;;){var re=se.indexOf($.pair[0],Y),ye=se.indexOf($.pair[1],Y);if(re<0&&(re=se.length),ye<0&&(ye=se.length),Y=Math.min(re,ye),Y==se.length)break;if(g.getTokenTypeAt(d.Pos(H,Y+1))==$.tokenType){if(Y==re)++U;else if(!--U){E=H,W=Y;break e}}++Y}return E==null||b==E?null:{from:d.Pos(b,A),to:d.Pos(E,W)}}for(var I=[],j=0;j<m.length;j++){var G=k(m[j]);G&&I.push(G)}I.sort(function($,U){return $.ch-U.ch});for(var j=0;j<I.length;j++){var B=T(I[j]);if(B)return B}return null}}d.registerHelper("fold","brace",h([["{","}"],["[","]"]])),d.registerHelper("fold","brace-paren",h([["{","}"],["[","]"],["(",")"]])),d.registerHelper("fold","import",function(m,g){function _(j){if(j<m.firstLine()||j>m.lastLine())return null;var G=m.getTokenAt(d.Pos(j,1));if(/\S/.test(G.string)||(G=m.getTokenAt(d.Pos(j,G.end+1))),G.type!="keyword"||G.string!="import")return null;for(var B=j,$=Math.min(m.lastLine(),j+10);B<=$;++B){var U=m.getLine(B),N=U.indexOf(";");if(N!=-1)return{startCh:G.end,end:d.Pos(B,N)}}}var b=g.line,x=_(b),k;if(!x||_(b-1)||(k=_(b-2))&&k.end.line==b-1)return null;for(var T=x.end;;){var I=_(T.line+1);if(I==null)break;T=I.end}return{from:m.clipPos(d.Pos(b,x.startCh+1)),to:T}}),d.registerHelper("fold","include",function(m,g){function _(I){if(I<m.firstLine()||I>m.lastLine())return null;var j=m.getTokenAt(d.Pos(I,1));if(/\S/.test(j.string)||(j=m.getTokenAt(d.Pos(I,j.end+1))),j.type=="meta"&&j.string.slice(0,8)=="#include")return j.start+8}var b=g.line,x=_(b);if(x==null||_(b-1)!=null)return null;for(var k=b;;){var T=_(k+1);if(T==null)break;++k}return{from:d.Pos(b,x+1),to:m.clipPos(d.Pos(k))}})})})()),_m.exports}j0();var Tm={exports:{}},jm;function N0(){return jm||(jm=1,(function(l,u){(function(d){d(Tr())})(function(d){d.registerGlobalHelper("fold","comment",function(h){return h.blockCommentStart&&h.blockCommentEnd},function(h,m){var g=h.getModeAt(m),_=g.blockCommentStart,b=g.blockCommentEnd;if(!(!_||!b)){for(var x=m.line,k=h.getLine(x),T,I=m.ch,j=0;;){var G=I<=0?-1:k.lastIndexOf(_,I-1);if(G==-1){if(j==1)return;j=1,I=k.length;continue}if(j==1&&G<m.ch)return;if(/comment/.test(h.getTokenTypeAt(d.Pos(x,G+1)))&&(G==0||k.slice(G-b.length,G)==b||!/comment/.test(h.getTokenTypeAt(d.Pos(x,G))))){T=G+_.length;break}I=G-1}var B=1,$=h.lastLine(),U,N;e:for(var E=x;E<=$;++E)for(var A=h.getLine(E),W=E==x?T:0;;){var H=A.indexOf(_,W),se=A.indexOf(b,W);if(H<0&&(H=A.length),se<0&&(se=A.length),W=Math.min(H,se),W==A.length)break;if(W==H)++B;else if(!--B){U=E,N=W;break e}++W}if(!(U==null||x==U&&N==T))return{from:d.Pos(x,T),to:d.Pos(U,N)}}})})})()),Tm.exports}N0();var Nm={exports:{}},Em;function E0(){return Em||(Em=1,(function(l,u){(function(d){d(Tr())})(function(d){var h=d.Pos;function m(E,A){return E.line-A.line||E.ch-A.ch}var g="A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD",_=g+"-:.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040",b=new RegExp("<(/?)(["+g+"]["+_+"]*)","g");function x(E,A,W,H){this.line=A,this.ch=W,this.cm=E,this.text=E.getLine(A),this.min=H?Math.max(H.from,E.firstLine()):E.firstLine(),this.max=H?Math.min(H.to-1,E.lastLine()):E.lastLine()}function k(E,A){var W=E.cm.getTokenTypeAt(h(E.line,A));return W&&/\btag\b/.test(W)}function T(E){if(!(E.line>=E.max))return E.ch=0,E.text=E.cm.getLine(++E.line),!0}function I(E){if(!(E.line<=E.min))return E.text=E.cm.getLine(--E.line),E.ch=E.text.length,!0}function j(E){for(;;){var A=E.text.indexOf(">",E.ch);if(A==-1){if(T(E))continue;return}if(!k(E,A+1)){E.ch=A+1;continue}var W=E.text.lastIndexOf("/",A),H=W>-1&&!/\S/.test(E.text.slice(W+1,A));return E.ch=A+1,H?"selfClose":"regular"}}function G(E){for(;;){var A=E.ch?E.text.lastIndexOf("<",E.ch-1):-1;if(A==-1){if(I(E))continue;return}if(!k(E,A+1)){E.ch=A;continue}b.lastIndex=A,E.ch=A;var W=b.exec(E.text);if(W&&W.index==A)return W}}function B(E){for(;;){b.lastIndex=E.ch;var A=b.exec(E.text);if(!A){if(T(E))continue;return}if(!k(E,A.index+1)){E.ch=A.index+1;continue}return E.ch=A.index+A[0].length,A}}function $(E){for(;;){var A=E.ch?E.text.lastIndexOf(">",E.ch-1):-1;if(A==-1){if(I(E))continue;return}if(!k(E,A+1)){E.ch=A;continue}var W=E.text.lastIndexOf("/",A),H=W>-1&&!/\S/.test(E.text.slice(W+1,A));return E.ch=A+1,H?"selfClose":"regular"}}function U(E,A){for(var W=[];;){var H=B(E),se,Y=E.line,re=E.ch-(H?H[0].length:0);if(!H||!(se=j(E)))return;if(se!="selfClose")if(H[1]){for(var ye=W.length-1;ye>=0;--ye)if(W[ye]==H[2]){W.length=ye;break}if(ye<0&&(!A||A==H[2]))return{tag:H[2],from:h(Y,re),to:h(E.line,E.ch)}}else W.push(H[2])}}function N(E,A){for(var W=[];;){var H=$(E);if(!H)return;if(H=="selfClose"){G(E);continue}var se=E.line,Y=E.ch,re=G(E);if(!re)return;if(re[1])W.push(re[2]);else{for(var ye=W.length-1;ye>=0;--ye)if(W[ye]==re[2]){W.length=ye;break}if(ye<0&&(!A||A==re[2]))return{tag:re[2],from:h(E.line,E.ch),to:h(se,Y)}}}}d.registerHelper("fold","xml",function(E,A){for(var W=new x(E,A.line,0);;){var H=B(W);if(!H||W.line!=A.line)return;var se=j(W);if(!se)return;if(!H[1]&&se!="selfClose"){var Y=h(W.line,W.ch),re=U(W,H[2]);return re&&m(re.from,Y)>0?{from:Y,to:re.from}:null}}}),d.findMatchingTag=function(E,A,W){var H=new x(E,A.line,A.ch,W);if(!(H.text.indexOf(">")==-1&&H.text.indexOf("<")==-1)){var se=j(H),Y=se&&h(H.line,H.ch),re=se&&G(H);if(!(!se||!re||m(H,A)>0)){var ye={from:h(H.line,H.ch),to:Y,tag:re[2]};return se=="selfClose"?{open:ye,close:null,at:"open"}:re[1]?{open:N(H,re[2]),close:ye,at:"close"}:(H=new x(E,Y.line,Y.ch,W),{open:ye,close:U(H,re[2]),at:"open"})}}},d.findEnclosingTag=function(E,A,W,H){for(var se=new x(E,A.line,A.ch,W);;){var Y=N(se,H);if(!Y)break;var re=new x(E,A.line,A.ch,W),ye=U(re,Y.tag);if(ye)return{open:Y,close:ye}}},d.scanForClosingTag=function(E,A,W,H){var se=new x(E,A.line,A.ch,H?{from:0,to:H}:null);return U(se,W)}})})()),Nm.exports}E0();const bc=(l,u)=>String((l==null?void 0:l.type)||"").split(/\s+/).includes(u),ul=(l,u)=>({line:l,ch:u}),Ng=l=>l.match(/^\s*/)[0].length;function L0(l,u){var b,x,k,T,I,j;const d=l.getLine(u),h=/^(\s*)(?:[rub]{1,2})?("""|''')/i.exec(d);if(!h)return;const[,m,g]=h,_=l.getTokenAt(ul(u,h[0].length),!0);if(!(!bc(_,"string")||u>l.firstLine()&&((x=(b=l.getStateAfter(u-1,!0))==null?void 0:b.tokenize)!=null&&x.isString)||!((T=(k=l.getStateAfter(u,!0))==null?void 0:k.tokenize)!=null&&T.isString)))for(let G=u+1;G<=l.lastLine();G++){if((j=(I=l.getStateAfter(G,!0))==null?void 0:I.tokenize)!=null&&j.isString)continue;const B=l.getLineTokens(G,!0).find($=>bc($,"string")&&$.string.endsWith(g));return B?{from:ul(u,m.length),to:ul(G,B.end)}:void 0}}function P0(l,u,d){if(!d)return;function h(_){if(_<l.firstLine()||_>l.lastLine())return null;const b=l.getLine(_),x=Ng(b);return!b.slice(x).startsWith(d)||/\b(?:TODO|FIXME)\b/i.test(b)||!bc(l.getTokenAt(ul(_,x+1),!0),"comment")?null:x}const m=h(u);if(m===null||h(u-1)===m)return;let g=u;for(;h(g+1)===m;)g++;if(g>u)return{from:ul(u,m),to:ul(g,l.getLine(g).length)}}function yh(l,u){const d=l.getModeAt(u);return d.name==="python"&&L0(l,u.line)||P0(l,u.line,d.lineComment)||void 0}function A0(l,u,d){const h=l.getLine(u.line).slice(u.ch).trimEnd(),m=/^((?:[rub]{1,2})?)("""|''')/i.exec(h);if(m){const[b,,x]=m;let k=h.slice(b.length).trim();for(let T=u.line+1;!k&&T<=d.line;T++)k=(T===d.line?l.getLine(T).slice(0,d.ch-x.length):l.getLine(T)).trim();return b+k+"…"+x}const g=l.getModeAt(u).lineComment;if(!g)return h+"…";let _=h;for(let b=u.line+1;_.slice(g.length).trim()===""&&b<=d.line;b++){const x=l.getLine(b).trim();x.slice(g.length).trim()&&(_=x)}return _+"…"}function R0(l,u,d){const h=yh(l,u);if(h)return h;const m=l.getLine(u.line),g=l.getTokenAt(ul(u.line,Math.min(Ng(m)+1,m.length)),!0);if(!(l.getModeAt(u).name==="python"&&(bc(g,"string")||bc(g,"comment"))))return d(l,u)}function I0(l){return l==="python"?"python":l==="csharp"?"text/x-csharp":l==="java"?"text/x-java":l==="jsx"?{name:"javascript",jsx:!0}:l==="javascript"?"javascript":l==="html"?"htmlmixed":l==="css"?"css":"text/plain"}function rh(l){l.operation(()=>l.getAllMarks().filter(u=>u.__isFold).forEach(u=>u.clear()))}function Lm(l){const u=document.createElement("div");return u.className=l?"CodeMirror-foldgutter-folded":"CodeMirror-foldgutter-open",u.title=(l?"Expand":"Collapse")+" block (Ctrl+Q on its first line)",u.setAttribute("aria-hidden","true"),u}function $h({value:l,onChange:u,language:d,starter:h,starterFolds:m,foldReset:g}){const _=fe.useRef(null),b=fe.useRef(null),x=fe.useRef(u),k=fe.useRef({starter:h,starterFolds:m});k.current={starter:h,starterFolds:m};function T(I){const{starter:j,starterFolds:G}=k.current;!(G!=null&&G.length)||I.getValue()!==j||I.operation(()=>{rh(I),G.forEach(({start:B,end:$})=>{const U=lc.Pos(B,0),N=yh(I,U);(N==null?void 0:N.from.line)===B&&N.to.line===$&&I.foldCode(U,null,"fold")})})}return x.current=u,fe.useEffect(()=>{const I=lc.fromTextArea(_.current,{mode:I0(d),lineNumbers:!0,gutters:["CodeMirror-linenumbers","CodeMirror-foldgutter"],foldGutter:{indicatorOpen:Lm(!1),indicatorFolded:Lm(!0)},foldOptions:{minFoldSize:1,rangeFinder:($,U)=>R0($,U,lc.fold.auto),widget($,U){const N=yh(I,lc.Pos($.line,0)),E=(N==null?void 0:N.from.ch)===$.ch&&(N==null?void 0:N.to.line)===U.line&&(N==null?void 0:N.to.ch)===U.ch,A=document.createElement("button"),W=U.line-$.line+1;A.type="button",A.className="editor-fold-widget";const H=E?A0(I,$,U):"";return A.textContent=H||"… ("+W+" lines)",E&&A.classList.add("editor-fold-preview"),A.title=(E?"Expand documentation":"Expand folded code")+" ("+W+" lines)",A.setAttribute("aria-label",A.title+(H?": "+H:"")),A}},lineWrapping:!1,indentUnit:4,tabSize:4,indentWithTabs:!1,smartIndent:!0,electricChars:!0,autoCloseBrackets:!0,matchBrackets:!0,showCursorWhenSelecting:!0,extraKeys:{Tab($){if($.somethingSelected())$.execCommand("indentMore");else{const U=$.getOption("indentUnit")-$.getCursor().ch%$.getOption("indentUnit");$.replaceSelection(" ".repeat(U),"end")}},"Shift-Tab":$=>$.execCommand("indentLess"),"Ctrl-Space":$=>$.showHint({hint:lc.hint.anyword,completeSingle:!1}),"Ctrl-Q":$=>$.execCommand("toggleFold")}});I.getInputField().setAttribute("aria-label","Code editor"),I.getInputField().setAttribute("aria-keyshortcuts","Control+Q");const j=I.getWrapperElement(),G=$=>{var N,E;const U=(E=(N=$.target).closest)==null?void 0:E.call(N,".editor-fold-widget");!U||$.detail!==0||($.preventDefault(),$.stopPropagation(),U.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0})),I.focus())};j.addEventListener("click",G),I.on("change",$=>{var U;return(U=x.current)==null?void 0:U.call(x,$.getValue())}),b.current=I,T(I);const B=typeof ResizeObserver<"u"?new ResizeObserver(()=>I.refresh()):null;return B==null||B.observe(I.getWrapperElement()),()=>{B==null||B.disconnect(),j.removeEventListener("click",G),I.setOption("foldGutter",!1),rh(I),I.toTextArea(),b.current=null}},[d]),fe.useEffect(()=>{const I=b.current;if(I&&I.getValue()!==l){const j=I.getCursor();rh(I),I.setValue(l??""),I.setCursor(j),T(I)}},[l]),fe.useEffect(()=>{g&&b.current&&T(b.current)},[g]),c.jsx("div",{className:"code-editor-wrap",children:c.jsx("textarea",{ref:_,"aria-label":"Code editor",defaultValue:l,spellCheck:!1})})}const Rd=l=>String(l??"").replace(/\r\n/g,`
`).replace(/\n$/,"");function O0(l){const u=Array.isArray(l)?l:[];return{passed:u.filter(d=>d.passed===!0).length,total:u.length}}function Pm(l,u){const d=String(l||"").split(/\r?\n/).find(m=>m.startsWith("PUBLIC_CHECK_RESULTS="));if(!d)throw new Error("Python returned no example-check results. See Console for errors.");const h=JSON.parse(d.slice(21));if(!Array.isArray(h)||h.length!==u.length)throw new Error("Python did not finish every published example.");return u.map((m,g)=>({call:m.call||"Example "+(g+1),expected:String(m.expected??""),received:String(h[g].actual??""),error:String(h[g].error||""),passed:h[g].ok===!0}))}function D0(l,u){return u.map((d,h)=>{var m,g,_,b;return{call:"main("+JSON.stringify(d.args||[])+")",expected:Rd(d.expected),received:Rd((m=l[h])==null?void 0:m.stdout),error:String(((g=l[h])==null?void 0:g.diagnostics)||((_=l[h])==null?void 0:_.stderr)||""),passed:((b=l[h])==null?void 0:b.success)===!0&&Rd(l[h].stdout)===Rd(d.expected)}})}function M0(l,u,d){return d(l,u.length).map(m=>({call:u[m.index].call,expected:m.expected,received:m.received,error:m.error,passed:m.passed}))}function Eg(l){return(l||[]).map((u,d)=>({call:String(u.call||u.label||"Check "+(d+1)),expected:String(u.expected??"Requirement met"),received:String(u.received??(u.pass===!0||u.passed===!0?"Requirement met":"Not yet met")),error:String(u.error||""),passed:u.pass===!0||u.passed===!0}))}function z0(l){var u;return((u=/^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)\s*\(/m.exec(l))==null?void 0:u[1])||null}function wc(l,u){var d,h,m;return u==="python"?z0(l):u==="javascript"?((d=/(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:d[1])||null:u==="csharp"?((h=/\b(?:public\s+)?static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:h[1])||null:u==="java"&&((m=/\bpublic\s+static\s+[\w\[\]<>?, ]+?\s+([A-Za-z_]\w*)\s*\(/.exec(l))==null?void 0:m[1])||null}const F0=wc;function vh(l,u,d=null){if(typeof l=="string")return JSON.stringify(l);if(l===null)return"null";if(typeof l=="boolean")return String(l);if(typeof l=="number")return Number.isFinite(l)?String(l):"0";if(Array.isArray(l)){const h=l.every(x=>Number.isInteger(x)),m=l.every(x=>typeof x=="string"),g=l.every(x=>typeof x=="boolean"),_=l.length===0&&d?d:h?"int":m?"string":g?"bool":"double";return"new "+(u==="java"?_==="string"?"String":_==="bool"?"boolean":_:_)+"[]{"+l.map(x=>vh(x,u)).join(",")+"}"}throw new Error("This example uses a data type unsupported by the browser checker.")}function xh(l,u,d){var _;const h=wc(d,u)||wc(l.starter||"",u);if(!h)throw new Error("The checker could not find a function declaration.");const m=l.challengeExamples||[],g=(((_=m[0])==null?void 0:_.input)||[]).map((b,x)=>{const k=m.map(T=>{var I;return(I=T.input)==null?void 0:I[x]}).find(T=>Array.isArray(T)&&T.length>0);return Array.isArray(k)?typeof k[0]=="boolean"?"bool":typeof k[0]=="string"?"string":Number.isInteger(k[0])?"int":"double":null});return m.map(b=>({...b,call:h+"("+(b.input||[]).map((x,k)=>vh(x,u,g[k])).join(", ")+")",expectedLiteral:vh(b.expected,u),expected:String(b.expected)}))}function W0(l,u,d=!0){const h=wc(l,"python")||wc(u.starter||"","python");if(!h)throw new Error("Define the challenge function before running it.");const m=u.challengeExamples||[];return["import json as __json, io as __io, contextlib as __ctx","__source = "+JSON.stringify(l),"__cases = __json.loads("+JSON.stringify(JSON.stringify(d?m:m.slice(0,1)))+")","__results = []","for __case in __cases:","    try:",'        __env = {"__name__":"student"}','        with __ctx.redirect_stdout(__io.StringIO()): exec(compile(__source,"main.py","exec"),__env)',"        __actual = __env["+JSON.stringify(h)+'](*__case["input"])','        __ok = type(__actual) is type(__case["expected"]) and __actual == __case["expected"]','        __results.append({"ok":__ok,"actual":repr(__actual)[:300],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","error":type(__error).__name__+": "+str(__error)[:300]})','print("PUBLIC_CHECK_RESULTS="+__json.dumps(__results))'].join(`
`)}function H0(l,u){const d=xh(u,"java",l);if(!d.length)throw new Error("No visible examples are available.");const h=d.map((m,g)=>`try{Object actual=Solution.${m.call}; Object expected=${m.expectedLiteral}; boolean ok=java.util.Objects.deepEquals(actual,expected); String received=java.util.Arrays.deepToString(new Object[]{actual}); received=received.substring(1,received.length()-1); System.out.println("PLAYGROUND_CASE:${g}:"+(ok?"1":"0")+":"+received);}catch(Throwable error){System.out.println("PLAYGROUND_CASE:${g}:0:ERROR "+error.getClass().getSimpleName()+" "+error.getMessage());}`);return l+`
class __PlaygroundPracticeChecks {public static void main(String[] args) {`+h.join(`
`)+"}}"}function B0(l,u){const d=String(l||"").split(/\r?\n/).filter(h=>h.startsWith("PLAYGROUND_CASE:"));if(d.length!==u.length)throw new Error("Java did not return all published examples.");return u.map((h,m)=>{const g=d[m],_=/^PLAYGROUND_CASE:(\d+):([01]):([\s\S]*)$/.exec(g);if(!_||Number(_[1])!==m)throw Error("Java returned invalid check data.");return{call:h.call,expected:h.expected,received:_[3],passed:_[2]==="1",error:_[3].startsWith("ERROR ")?_[3]:""}})}function Lg({text:l="",checksText:u="",checkRows:d=null,points:h=null,language:m,activeTab:g,onTabChange:_,previewEnabled:b=!1,previewDoc:x="",previewRef:k}){const T=b?["Preview","Console","Checks"]:["Console","Checks"],I=Array.isArray(d),{passed:j,total:G}=O0(d),B=Number.isFinite(Number(h))&&h!==null&&G?Number(h)*j/G:null;return c.jsxs("section",{className:"console-pane","aria-label":"Workspace output",children:[c.jsxs("div",{className:"console-heading",children:[c.jsx("div",{className:"console-tabs",role:"tablist","aria-label":"Output views",children:T.map($=>c.jsxs("button",{type:"button",role:"tab","aria-selected":g===$,className:g===$?"active":"",onClick:()=>_($),children:[$==="Console"&&c.jsx(ex,{size:14}),$]},$))}),c.jsx("span",{children:"Practice · no submissions"})]}),["html","css","javascript","jsx"].includes(m)&&c.jsx("div",{className:"console-preview",hidden:!b||g!=="Preview",children:c.jsx("iframe",{ref:k,title:"Live student code preview",className:"live-preview-frame",sandbox:"allow-scripts allow-forms",srcDoc:x||"<p>Choose Run to preview your code.</p>"})}),g==="Checks"?c.jsx("div",{className:"practice-check-content",role:"tabpanel","aria-label":"Check feedback",children:I?c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"check-summary",children:["Checks ",c.jsxs("strong",{children:[j," of ",G," passing"]})]}),c.jsx("p",{className:"check-next",children:j===G?"All published practice checks passed.":"Revise your code, then check again."}),c.jsx("div",{className:"practice-check-cards",children:d.map(($,U)=>c.jsxs("article",{className:"practice-check-card "+($.passed?"passed":"needs-revision"),children:[c.jsxs("header",{children:[c.jsx("code",{children:$.call||"Example "+(U+1)}),c.jsx("span",{children:$.passed?"Pass":"Review"})]}),c.jsxs("dl",{children:[c.jsx("dt",{children:"Expected"}),c.jsx("dd",{children:c.jsx("pre",{children:$.expected??""})}),c.jsx("dt",{children:$.error?"Error":"Received"}),c.jsx("dd",{children:c.jsx("pre",{children:$.error||$.received||"None"})})]})]},U))}),B!==null&&c.jsxs("p",{className:"check-practice-score",children:["Public-check score: ",Number(B.toFixed(2)),"/",h," practice points · ",j,"/",G," examples passed."]}),c.jsx("p",{className:"check-disclaimer",children:"Public examples only. These results do not award grades, completion, or earned points."})]}):c.jsx("pre",{className:"practice-check-message",children:u})}):g==="Console"?c.jsx("pre",{role:"tabpanel","aria-label":"Console output",children:l}):null]})}const U0="PUBLIC_CHECK_RESULTS=";function Am(l,u){const d=Array.isArray(l==null?void 0:l.cases)?l.cases:[],h=JSON.stringify(String(u)),m=JSON.stringify(JSON.stringify(d));return["import ast as __ast","import io as __io","import json as __json","import contextlib as __ctx","import traceback as __trace","__student = "+h,"__cases = __json.loads("+m+")","__results = []","for __example in __cases:","    __out = __io.StringIO()","    try:",'        __env = {"__name__": "__main__"}',"        with __ctx.redirect_stdout(__out), __ctx.redirect_stderr(__out):",'            exec(compile(__student, "main.py", "exec"), __env)',(l==null?void 0:l.mode)==="function"?'            __actual = eval(compile(__ast.parse(__example["call"], mode="eval"), "example", "eval"), __env)':'            __actual = __out.getvalue().rstrip("\\n")',(l==null?void 0:l.mode)==="function"?'        __expected = __ast.literal_eval(__example["expected"])':'        __expected = __example["expected"].rstrip("\\n")',(l==null?void 0:l.mode)==="function"?"        __ok = type(__actual) is type(__expected) and __actual == __expected":"        __ok = __actual == __expected",'        __results.append({"ok":__ok,"actual":str(__actual)[:240],"expected":str(__expected)[:240],"error":""})',"    except BaseException as __error:",'        __results.append({"ok":False,"actual":"","expected":str(__example.get("expected",""))[:240],"error":type(__error).__name__+": "+str(__error)[:200]})','print("'+U0+'"+__json.dumps(__results))'].join(`
`)+`
`}function Rm(l,u){const d=String(u).split("(",1)[0].trim();return["import ast as __ast, io as __io, json as __json, contextlib as __ctx",'__env={"__name__":"student"}',"__stream=__io.StringIO()","with __ctx.redirect_stdout(__stream):","    exec(compile("+JSON.stringify(String(l))+',"main.py","exec"),__env)',"    __name="+JSON.stringify(d),'    if __name not in __env and callable(__env.get("solution")): __env[__name]=__env["solution"]',"    __value=eval(compile(__ast.parse("+JSON.stringify(String(u))+',mode="eval"),"sample call","eval"),__env)','print("PLAYGROUND_PREVIEW="+__json.dumps({"call":'+JSON.stringify(String(u))+',"returned":repr(__value)[:5000],"printed":__stream.getvalue()[:10000]}))'].join(`
`)}const q0="modulepreload",$0=function(l){return"/playground/integration/"+l},Im={},Pg=function(u,d,h){let m=Promise.resolve();if(d&&d.length>0){let _=function(k){return Promise.all(k.map(T=>Promise.resolve(T).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};document.getElementsByTagName("link");const b=document.querySelector("meta[property=csp-nonce]"),x=(b==null?void 0:b.nonce)||(b==null?void 0:b.getAttribute("nonce"));m=_(d.map(k=>{if(k=$0(k),k in Im)return;Im[k]=!0;const T=k.endsWith(".css"),I=T?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${k}"]${I}`))return;const j=document.createElement("link");if(j.rel=T?"stylesheet":q0,T||(j.as="script"),j.crossOrigin="",j.href=k,x&&j.setAttribute("nonce",x),document.head.appendChild(j),T)return new Promise((G,B)=>{j.addEventListener("load",G),j.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${k}`)))})}))}function g(_){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=_,window.dispatchEvent(b),!b.defaultPrevented)throw _}return m.then(_=>{for(const b of _||[])b.status==="rejected"&&g(b.reason);return u().catch(g)})},Ms="/playground/";async function G0(l,u=()=>{}){if(l==="python"){const{PythonRunner:d}=await Pg(async()=>{const{PythonRunner:h}=await import("./pythonRunner-Camw9ZBH.js");return{PythonRunner:h}},[]);return{kind:"python",instance:new d({onStatus:u})}}if(l==="java"){const{JavaRunner:d}=await import(Ms+"java-runner.mjs");return{kind:"java",instance:new d(u)}}if(l==="csharp"){const[{CSharpRunner:d},h]=await Promise.all([import(Ms+"csharp-runner.mjs"),import(Ms+"csharp-protocol.mjs")]);return{kind:"csharp",instance:new d({onStatus:u}),protocol:h}}throw Error("No code compiler for "+l)}function K0(l){var u;return((u=/\b(?:public\s+)?(?:static\s+)?class\s+([A-Za-z_]\w*)/.exec(String(l||"")))==null?void 0:u[1])||""}const Om='<main class="event-card"><h1>Robotics meetup</h1><p>Thursday at 4 PM in the lab.</p><p>Attendees: <span id="count">0</span></p><button id="join">Join</button></main>',Bd=l=>JSON.stringify(String(l)).replace(/</g,"\\u003c");function Y0(l){return l==="html"?`(()=>{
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
  })();`}function V0(l,u,d){var _;const h=(u.challengeExamples||[]).slice(0,d?void 0:1);if(!h.length)throw Error("No public challenge examples were published.");const m=(_=/\b(?:export\s+)?function\s+([\w$]+)\s*\(/.exec(l))==null?void 0:_[1];if(!m)throw Error("Define and export the challenge function.");const g=String(l).replace(/\bexport\s+(?=(?:async\s+)?function|const|let|class)/g,"");return`(()=>{
    const cases=${JSON.stringify(h)};
    const results=[];
    try{
      const fn=new Function(${Bd(g+"; return "+m+";")})();
      for(const row of cases){
        try{
          const got=fn(...row.input);
          const expected=row.expected;
          const pass=JSON.stringify(got)===JSON.stringify(expected);
          results.push({label:${Bd(m)}+'('+row.input.map(x=>JSON.stringify(x)).join(', ')+')',
            expected:JSON.stringify(expected),received:JSON.stringify(got),pass});
        }catch(e){results.push({label:${Bd(m)}+'(...)',expected:JSON.stringify(row.expected),
          received:'',error:e.name+': '+e.message,pass:false});}
      }
      if(${d?"true":"false"})send('checks',{results});
      else results.forEach(row=>send('log',{level:row.pass?'info':'warn',text:row.label+' → '+(row.error || row.received)+' (expected '+row.expected+')'}));
    }catch(e){send('error',{text:e.name+': '+e.message});}
  })();`}function J0(l){return"<script>"+l.replace(/<\/script/gi,"<\\/script")+"<\/script>"}async function Gh({code:l,language:u,lessonId:d,task:h={},token:m,check:g=!0}){if(!m)throw Error("A preview token is required.");if(h.webFiles){const{assembleWebFiles:$}=await Pg(async()=>{const{assembleWebFiles:Y}=await Promise.resolve().then(()=>ew);return{assembleWebFiles:Y}},[]),U=u==="jsx"?"App.jsx":"script.js";let N=null;u==="jsx"&&(typeof window.PlaygroundJSX!="function"&&await new Promise((Y,re)=>{const ye=document.createElement("script");ye.src=Ms+"vendor/learning/jsx.js",ye.onload=Y,ye.onerror=()=>re(Error("React JSX compiler could not load.")),document.head.append(ye)}),N=window.PlaygroundJSX(h.webFiles["App.jsx"]||""));const{html:E,linkedStyle:A,linkedScript:W}=$(h.webFiles,{scriptName:U,scriptOverride:N});if(h.projectId){const{buildProjectPreview:Y}=await import(Ms+"project-preview.mjs");return Y(E,{token:m,step:h.stepId,projectId:h.projectId,check:g})}const H='<script src="'+Ms+'vendor/learning/react.js"><\/script>',se=u==="jsx"?/<\/head\s*>/i.test(E)?E.replace(/<\/head\s*>/i,H+"</head>"):H+E:E;return Gh({code:se,language:"html",lessonId:d,task:{},token:m,check:g})}if(h.projectId){const{buildProjectPreview:$}=await import(Ms+"project-preview.mjs");return $(l,{token:m,step:h.stepId,projectId:h.projectId,check:g})}const{previewConsoleBridge:_}=await import(Ms+"console-drawer.mjs"),b=J0(_(m)),x=Bd;let k="",T="",I="";if(h.isChallenge&&u==="javascript")k="<main><h2>JavaScript challenge</h2><p>See the Checks and Console tabs for actual function results.</p></main>",T=V0(l,h,g);else if(u==="html")k=String(l);else if(u==="css")k="<style>"+String(l).replace(/<\/style/gi,"")+"</style>"+Om;else if(u==="javascript")k=Om,T=l;else if(u==="jsx")k='<div id="root"></div>',typeof window.PlaygroundJSX!="function"&&await new Promise(($,U)=>{const N=document.createElement("script");N.src=Ms+"vendor/learning/jsx.js",N.onload=$,N.onerror=()=>U(Error("React JSX compiler could not load.")),document.head.append(N)}),T=window.PlaygroundJSX(l),I='<script src="'+Ms+'vendor/learning/react.js"><\/script>';else throw Error("Preview is not supported for "+u);const j=h.isChallenge&&u==="javascript"?"":Y0(d),G=h.isChallenge&&u==="javascript"?"<script>try{"+T+';send("ready");}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>':"<script>try{(0,eval)("+x(T)+');setTimeout(()=>{send("ready");'+(g?j:"")+'},180)}catch(e){send("error",{text:e.name+": "+e.message})}<\/script>',B='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action &apos;none&apos;"><style>body{font:16px/1.55 system-ui,sans-serif;padding:16px}button{padding:8px 15px}</style>'+b+I;if(u==="html"){const $=String(k).replace(/^\s*<!doctype[^>]*>/i,"");return"<!doctype html>"+(/<head(?:\s[^>]*)?>/i.test($)?$.replace(/<head(?:\s[^>]*)?>/i,N=>N+B):"<head>"+B+"</head>"+$)+G}return"<!doctype html><html><head>"+B+"</head><body>"+k+G+"</body></html>"}function Ag({lessonId:l,task:u}){const d=u.storageKey||qh.code(l),h=!!u.projectDraft,m=!!u.isChallenge,g=fe.useRef(null),_=fe.useRef(null),b=fe.useRef(null),x=fe.useRef(null),k=fe.useRef(null),[T,I]=fe.useState(!1),[j,G]=fe.useState(()=>xc(d)??u.starter??""),[B,$]=fe.useState(0),[U,N]=fe.useState(u.console||"Press Run to execute the code."),[E,A]=fe.useState(""),[W,H]=fe.useState("Choose Check to run the published examples. Your scores are not recorded."),[se,Y]=fe.useState(null),[re,ye]=fe.useState(""),ke=["html","css","javascript","jsx"].includes(u.language),ue=ke&&!m,[Me,ee]=fe.useState(ue?"Preview":"Console"),[Se,R]=Rn("designlab:editor-height",300);fe.useEffect(()=>{G(xc(d)??u.starter??""),N(u.console||"Run to see your program output."),H("Choose Check to run the published examples. Your scores are not recorded."),Y(null),ee(ke&&!m?"Preview":"Console"),ye(""),A("")},[d,u.language,u.starter,u.console,ke,m]),fe.useEffect(()=>()=>{var z;clearTimeout(k.current),x.current=null,(z=_.current)==null||z.instance.dispose(),_.current=null},[]),fe.useEffect(()=>{function z(Q){var Ue;const we=x.current;if(!we||!b.current||Q.source!==b.current.contentWindow||((Ue=Q.data)==null?void 0:Ue.token)!==we.token)return;const je=Q.data;je.kind==="log"&&N(Ne=>(Ne==="Run to see your program output."?"":Ne)+"["+(je.level||"log")+"] "+je.text+`
`),je.kind==="clear"&&N(""),je.kind==="error"&&(clearTimeout(k.current),N(Ne=>Ne+"Error: "+je.text+`
`),we.check&&H("Fix the runtime error, then try Check again."),x.current=null,I(!1),ee("Console")),(je.kind==="checks"||je.kind==="project-checks")&&(clearTimeout(k.current),Y(Eg(je.results||(je.text?[{label:je.text,pass:je.pass}]:[]))),x.current=null,I(!1),ee("Checks")),je.kind==="ready"&&!we.check&&(clearTimeout(k.current),x.current=null,I(!1))}return window.addEventListener("message",z),()=>window.removeEventListener("message",z)},[]);function te(z){if(!g.current)return;const Q=g.current.getBoundingClientRect();R(Math.max(160,Math.min(Q.height-120,z.clientY-Q.top)))}async function Z(){var z;if(!_.current||_.current.language!==u.language){(z=_.current)==null||z.instance.dispose();const Q=await G0(u.language,we=>N(we));_.current={...Q,language:u.language}}return _.current}async function O(z){var je,Ue,Ne,Oe,$e,Ie,nt,Ve,zt,Kt,Bt,on,kt;const Q=u.language;if(Q==="java"&&u.environment==="ide")throw Error("This activity uses Java 26 file I/O and requires a full Java IDE. Browser execution is not supported for this exercise.");const we=await Z();if(Q==="python"){let lt=j;if(m)if(u.publicPythonCases){if(!((je=u.challengeExamples)!=null&&je.length))throw Error("This challenge has no published Python examples.");lt=z?Am({cases:u.challengeExamples,mode:"function"},j):Rm(j,u.challengeExamples[0].call)}else lt=W0(j,{...u,starter:u.starter},z);else if(z){if(!((Ue=u.cases)!=null&&Ue.length))throw Error("This lesson has no published examples.");lt=Am(u,j)}else u.mode==="function"&&((Oe=(Ne=u.cases)==null?void 0:Ne[0])!=null&&Oe.call)&&(lt=Rm(j,u.cases[0].call));const at=await we.instance.run(lt);if(z){const Xe=m?u.publicPythonCases?u.challengeExamples:u.challengeExamples.map(We=>({call:(F0(j,"python")||"Function")+"("+We.input.map(Ke=>JSON.stringify(Ke)).join(", ")+")",expected:JSON.stringify(We.expected)})):u.cases;Y(Pm(at.output,Xe)),N("Python completed the public checks. Review individual results in Checks.")}else if(m)if(u.publicPythonCases){const Xe=String(at.output||"").split(`
`).find(Ke=>Ke.startsWith("PLAYGROUND_PREVIEW="));if(!Xe)throw Error("The Python example did not return a result. Review your code and retry.");const We=JSON.parse(Xe.slice(19));N(We.call+`
Returned: `+We.returned+(We.printed?`
Printed: `+We.printed:""))}else{const Xe=Pm(at.output,[{call:"First published example",expected:JSON.stringify(u.challengeExamples[0].expected)}]);N(Xe[0].error||"First example returned "+Xe[0].received+". Expected "+Xe[0].expected+".")}else if(u.mode==="function"&&((Ie=($e=u.cases)==null?void 0:$e[0])!=null&&Ie.call)){const Xe=String(at.output||"").split(`
`).find(We=>We.startsWith("PLAYGROUND_PREVIEW="));if(Xe){const We=JSON.parse(Xe.slice(19));N(We.call+`
Returned: `+We.returned+(We.printed?`
Printed: `+We.printed:""))}else N(at.output||"No return value was captured. See your code and retry.")}else N(at.output||(at.success?"Program finished with no printed output.":"The Python program stopped."))}if(Q==="java"){if(u.environment==="ide")throw Error("This lesson uses Java 26 file input and must run in a full Java IDE. Browser execution is not supported.");if(m){const lt=xh(u,"java",j),at=z?lt:lt.slice(0,1),Xe=await we.instance.run(H0(j,{...u,challengeExamples:at}),[]);if(!Xe.success)throw Error([Xe.stdout,Xe.stderr,Xe.diagnostics].filter(Boolean).join(`
`));const We=B0(Xe.stdout,at);z?Y(We):N(We.map(Ke=>Ke.call+`
Received: `+Ke.received+`
Expected: `+Ke.expected).join(`
`))}else{const lt=z?u.cases||[]:[{args:u.runArgs||((Ve=(nt=u.cases)==null?void 0:nt[0])==null?void 0:Ve.args)||[]}];if(z&&!lt.length)throw Error("No public Java examples are available for this exercise.");const at=[];for(const Xe of lt){const We=await we.instance.run(j,Xe.args||[]);if(at.push(We),!We.success)break}if(z){const Xe=D0(at,lt);if(at.length!==lt.length)throw Error("Java stopped before completing all published examples: "+(((zt=at.at(-1))==null?void 0:zt.diagnostics)||((Kt=at.at(-1))==null?void 0:Kt.stderr)||"Unknown error"));Y(Xe),N("Java completed the published checks. Review the Checks tab.")}else N([(Bt=at[0])==null?void 0:Bt.stdout,(on=at[0])==null?void 0:on.stderr,(kt=at[0])==null?void 0:kt.diagnostics].filter(Boolean).join(`
`)||"Java ran without printed output.")}}if(Q==="csharp"){const lt=we.protocol,at=m?xh(u,"csharp",j).map(pt=>({...pt,call:Array.isArray(pt.expected)?pt.call+".SequenceEqual("+pt.expectedLiteral+")":pt.call,arrayResult:Array.isArray(pt.expected),expected:Array.isArray(pt.expected)?"true":pt.expectedLiteral})):u.cases||[],Xe=m?"Solution":K0(j),We=z||m&&at.length>0;if(z&&!at.length)throw Error("No public C# examples are available for this exercise.");if(We&&!Xe)throw Error("The C# checker could not find the public class name.");const Ke=z?at:at.slice(0,1),ce=We?lt.buildChecks(Ke,Xe):null,Te=ce&&Ke.some(pt=>pt.arrayResult)?`using System.Linq;
`+ce:ce,ge=await we.instance.run(j,Te);if(!ge.compiled||!ge.success)throw Error([ge.diagnostics,ge.stderr].filter(Boolean).join(`
`)||"C# could not execute.");if(We){const pt=M0(ge.stdout,Ke,lt.parseChecks);z?Y(pt):N(pt.map(Ge=>Ge.call+`
Received: `+Ge.received+`
Expected: `+Ge.expected).join(`
`))}else N(ge.stdout||"C# executed without printed output.")}}async function F(z){if(!T){I(!0),A(""),Y(null),z?(H("Running published example checks…"),ee("Checks")):(N("Preparing runner…"),ee(ue?"Preview":"Console"));try{if(ke){const Q=crypto.randomUUID();x.current={token:Q,check:z};const we=await Gh({code:j,language:u.language,lessonId:l,task:u,token:Q,check:z});ye(we),N(""),clearTimeout(k.current),k.current=setTimeout(()=>{var je;((je=x.current)==null?void 0:je.token)===Q&&(x.current=null,I(!1),N("The preview did not finish within 7 seconds. Check for errors or an infinite loop."),H("Practice timed out. No result was recorded."),b.current&&(b.current.srcdoc="<p>Preview stopped after timeout.</p>"),ee("Console"))},7e3)}else await O(z),I(!1)}catch(Q){clearTimeout(k.current),x.current=null,I(!1);const we=String((Q==null?void 0:Q.message)||Q);N(we),ee("Console"),z&&H("Check unavailable: "+we)}}}function q(z){if(!T){if(z==="Run"||z==="Check"){F(z==="Check");return}if(z==="Save"){ya(d,j),A("Draft saved in this browser only.");return}z==="Reset"&&(G(u.starter||""),$(Q=>Q+1),ya(d,u.starter||""),Y(null),ye(""),H("Choose Check to run published examples again."),N("Starter code restored. No points were recorded."),ee(ue?"Preview":"Console"))}}return c.jsxs("div",{className:"code-pane",children:[c.jsxs("div",{className:"pane-header",children:[c.jsxs("strong",{children:[c.jsx(ep,{size:16})," Editor"]}),c.jsxs("div",{className:"right-meta",children:[u.language.toUpperCase()," ",c.jsx(bi,{children:"Live practice"})]})]}),c.jsxs("div",{className:"code-workspace",ref:g,style:{"--editor-height":Se+"px"},children:[c.jsx($h,{value:j,language:u.language,starter:u.starter,starterFolds:u.starterFolds,foldReset:B,onChange:z=>{G(z),(h||m)&&ya(d,z),A(""),Y(null),H("Code changed. Choose Check to run fresh examples.")}}),c.jsx(Nc,{axis:"rows",onDrag:te}),c.jsx(Lg,{text:U,checksText:W,checkRows:se,points:u.points,language:u.language,lessonId:l,previewEnabled:ue,previewDoc:re,previewRef:b,activeTab:Me,onTabChange:ee})]}),c.jsxs("div",{className:"editor-controls",children:[c.jsxs("div",{children:[["Run","Check","Reset"].map(z=>c.jsx("button",{type:"button",className:"btn",disabled:T,onClick:()=>q(z),children:z},z)),T&&c.jsx("button",{type:"button",className:"btn",onClick:()=>{var z,Q,we;(we=(z=_.current)==null?void 0:(Q=z.instance).stop)==null||we.call(Q),x.current=null,clearTimeout(k.current),I(!1),N("Execution stopped.")},children:"Stop"})]}),c.jsxs("div",{children:[c.jsxs("button",{type:"button",className:"btn",disabled:T,onClick:()=>q("Save"),children:[c.jsx(Gd,{size:15})," Save"]}),c.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submission and official grading are not connected in this preview",children:[c.jsx(Lh,{size:15})," Submit (not enabled)"]})]})]}),c.jsx("div",{className:"editor-note",role:"status",children:E||"Run executes code locally; Check tests public examples only. No grades, points or hand-ins are recorded."})]})}const Kh=Object.freeze(["index.html","styles.css","script.js"]),Yh=Object.freeze(["index.html","styles.css","App.jsx"]),Rg=l=>l==="jsx"?Yh:Kh,bh=`<!doctype html>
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
</html>`,X0=`<!doctype html>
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
</html>`;function Ig(l){return l.endsWith(".html")?"html":l.endsWith(".css")?"css":l.endsWith(".jsx")?"jsx":"javascript"}function wh(l,u=""){const d=String(u).toLowerCase();return l==="jsx"||d==="react"?"App.jsx":l==="css"||/css|style|readable|responsive/.test(d)?"styles.css":l==="javascript"||/\bjs\b|javascript|script|function|array|object|dom|event|state|team|matchup|pick|scor|leaderboard|test|integrat|interact/.test(d)?"script.js":"index.html"}function Q0(l,u="script.js"){if(!l.trim())return"";let d=l;if(!/<link\b[^>]*href\s*=\s*["']styles\.css["'][^>]*>/i.test(d)){const h=`  <link rel="stylesheet" href="styles.css">
`;d=/<\/head\s*>/i.test(d)?d.replace(/<\/head\s*>/i,h+"</head>"):h+d}if(!d.includes('src="'+u+'"')&&!d.includes("src='"+u+"'")){const h='  <script src="'+u+`" defer><\/script>
`;d=/<\/body\s*>/i.test(d)?d.replace(/<\/body\s*>/i,h+"</body>"):d+`
`+h}return d}function kc(l){let u=String(l??"");const d=[],h=[];return u=u.replace(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi,(m,g)=>(d.push(g.trim().replace(/^(?: {4}|\t)/gm,"")),"")),u=u.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,g,_)=>/\bsrc\s*=/.test(g)||/\btype\s*=\s*["'](?:application\/json|application\/ld\+json|importmap)["']/i.test(g)?m:(h.push(_.trim().replace(/^(?: {4}|\t)/gm,"")),"")),{"index.html":Q0(u.replace(/\n{3,}/g,`

`).trim(),"script.js"),"styles.css":d.join(`

`),"script.js":h.join(`

`)}}function Og(l,u){const d=String(u??"");if(l==="jsx")return{"index.html":X0,"styles.css":"","App.jsx":d};if(l==="html")return kc(d);if(l==="css")return{"index.html":bh,"styles.css":d,"script.js":""};if(l==="javascript")return{"index.html":bh,"styles.css":"","script.js":d};throw Error("Not a web lesson: "+l)}const Dg=l=>kc(l);function ol(l,u){if(![...Kh,...Yh].includes(u))throw Error("Unknown workspace file");return l+":file:"+u}function Mg({base:l,starters:u,legacy:d,read:h,write:m}){const g=Object.keys(u),_=Object.fromEntries(g.map(T=>[T,h(ol(l,T))]));if(g.some(T=>_[T]!==null&&_[T]!==void 0))return Object.fromEntries(g.map(T=>[T,_[T]??u[T]??""]));const x=d!=null?u["App.jsx"]!==void 0?{...u,"App.jsx":d}:Object.prototype.hasOwnProperty.call(u,"index.html")&&(u["styles.css"]||u["script.js"])&&/<html|<style|<script/i.test(d)||u["index.html"]!==void 0&&/<html|<!doctype|<body/i.test(d)?kc(d):{...u,[u["index.html"]===bh?u["script.js"]?"script.js":"styles.css":"index.html"]:d}:u,k=Object.fromEntries(g.map(T=>[T,x[T]??u[T]??""]));return g.forEach(T=>m(ol(l,T),k[T])),k}function Dm(l,u){return String(l??"").replace(new RegExp("</"+u,"gi"),"<\\/"+u)}function Z0(l,{scriptName:u="script.js",scriptOverride:d=null}={}){let h=String((l==null?void 0:l["index.html"])??"");const m=String((l==null?void 0:l["styles.css"])??""),g=String(d===null?(l==null?void 0:l[u])??"":d);let _=!1,b=!1;if(h=h.replace(/<link\b[^>]*>/gi,x=>/\bhref\s*=\s*["'](?:\.\/)?styles\.css["']/i.test(x)&&/\brel\s*=\s*["']stylesheet["']/i.test(x)?(_=!0,'<style data-web-file="styles.css">'+Dm(m,"style")+"</style>"):x),h=h.replace(/<script\b([^>]*)>\s*<\/script\s*>/gi,(x,k)=>{const T=/\bsrc\s*=\s*["']([^"']+)["']/i.exec(k);return T&&T[1].replace(/^\.\//,"")===u?(b=!0,""):x}),b){const x='<script data-web-file="'+u+'">'+Dm(g,"script")+"<\/script>";h=/<\/body\s*>/i.test(h)?h.replace(/<\/body\s*>/i,x+`
</body>`):h+`
`+x}return{html:h,linkedStyle:_,linkedScript:b}}const ew=Object.freeze(Object.defineProperty({__proto__:null,REACT_FILE_NAMES:Yh,WEB_FILE_NAMES:Kh,assembleWebFiles:Z0,fileLanguage:Ig,fileNamesFor:Rg,initialFocus:wh,lessonStarterFiles:Og,loadWebDrafts:Mg,projectStarterFiles:Dg,splitEmbeddedWebSource:kc,webDraftKey:ol},Symbol.toStringTag,{value:"Module"}));function zg({lessonId:l,task:u}){const d=qh.code(l),h=Rg(u.language),m=u.starterFiles||(u.projectDraft?Dg(u.starter):Og(u.language,u.starter)),[g,_]=fe.useState(()=>Mg({base:d,starters:m,legacy:xc(d),read:xc,write:ya})),[b,x]=fe.useState(()=>wh(u.language,u.focus)),[k,T]=fe.useState("Run to render all your linked files together."),[I,j]=fe.useState("Check runs the current published practice requirements."),[G,B]=fe.useState(null),[$,U]=fe.useState(""),[N,E]=fe.useState("Preview"),[A,W]=fe.useState(""),[H,se]=fe.useState(!1),[Y,re]=Rn("designlab:web-files-editor-height",310),ye=fe.useRef(null),ke=fe.useRef(null),ue=fe.useRef(null),Me=fe.useRef(null);fe.useEffect(()=>{const z=wh(u.language,u.focus);x(h.includes(z)?z:"index.html")},[u.stepId,u.focus,u.language]),fe.useEffect(()=>{const z=Q=>{var Ue;const we=ke.current;if(!we||!ye.current||Q.source!==ye.current.contentWindow||((Ue=Q.data)==null?void 0:Ue.token)!==we.token)return;const je=Q.data;je.kind==="log"&&T(Ne=>Ne+(je.level==="error"?"Error: ":"")+je.text+`
`),je.kind==="clear"&&T(""),je.kind==="error"&&(clearTimeout(ue.current),ke.current=null,T(Ne=>Ne+"Error: "+je.text+`
`),j("Fix the error reported in Console before checking again."),E("Console"),se(!1)),(je.kind==="checks"||je.kind==="project-checks")&&(clearTimeout(ue.current),ke.current=null,B(Eg(je.results||(je.text?[{label:je.text,pass:je.pass}]:[]))),E("Checks"),se(!1)),je.kind==="ready"&&!we.check&&(clearTimeout(ue.current),ke.current=null,se(!1))};return window.addEventListener("message",z),()=>{clearTimeout(ue.current),ke.current=null,window.removeEventListener("message",z)}},[]);function ee(z){_(Q=>({...Q,[b]:z})),ya(ol(d,b),z),W(""),B(null),j("Code changed. Check again to update the results.")}function Se(){h.forEach(z=>ya(ol(d,z),g[z]??"")),W("All three files saved in this browser only.")}function R(){window.confirm("Restore all three starter files? Your current saved changes will be replaced.")&&(_({...m}),h.forEach(z=>ya(ol(d,z),m[z]??"")),B(null),U(""),T("Starter files restored."),j("Run Check to evaluate the restored files."),E("Preview"),W("Starter files restored for this lesson or project."))}function te(){const z=g[b]||"",Q=document.createElement("a"),we=URL.createObjectURL(new Blob([z],{type:"text/plain;charset=utf-8"}));Q.href=we,Q.download=b,document.body.append(Q),Q.click(),Q.remove(),setTimeout(()=>URL.revokeObjectURL(we),2e3)}function Z(){clearTimeout(ue.current),ke.current=null,se(!1),U("<p>Preview stopped.</p>"),T("Preview stopped. Check your script for an endless loop."),E("Console")}async function O(z){var Q;if(!H){se(!0),B(null),W(""),T(""),j(z?"Checking the published requirements…":"Run Check to review the published requirements."),E(z?"Checks":"Preview");try{F();const we=crypto.randomUUID();ke.current={token:we,check:z};const je=await Gh({language:u.language,code:g[b]||"",lessonId:u.lessonFocus||l,task:{...u,webFiles:g},token:we,check:z});if(((Q=ke.current)==null?void 0:Q.token)!==we)return;U(je),clearTimeout(ue.current),ue.current=setTimeout(()=>{var Ue;((Ue=ke.current)==null?void 0:Ue.token)===we&&(Z(),j("The preview timed out. No result was recorded."))},7e3)}catch(we){clearTimeout(ue.current),ke.current=null,se(!1),T(String((we==null?void 0:we.message)||we)),j("Checks unavailable: "+String((we==null?void 0:we.message)||we)),E("Console")}}}function F(){h.forEach(z=>ya(ol(d,z),g[z]||""))}function q(z){if(!Me.current)return;const Q=Me.current.getBoundingClientRect();re(Math.max(160,Math.min(Q.height-120,z.clientY-Q.top)))}return c.jsxs("div",{className:"code-pane web-files-pane",children:[c.jsxs("div",{className:"pane-header",children:[c.jsxs("strong",{children:[c.jsx(ep,{size:16})," Project files"]}),c.jsxs("span",{className:"web-file-badge",children:["HTML + CSS + ",u.language==="jsx"?"React":"JavaScript"]})]}),c.jsx("div",{className:"web-file-tabs",role:"tablist","aria-label":"Source files",children:h.map(z=>c.jsx("button",{type:"button",role:"tab","aria-selected":z===b,className:z===b?"active":"",onClick:()=>x(z),children:z},z))}),c.jsxs("div",{className:"code-workspace",ref:Me,style:{"--editor-height":Y+"px"},children:[c.jsx($h,{value:g[b]??"",language:Ig(b),onChange:ee},b),c.jsx(Nc,{axis:"rows",onDrag:q}),c.jsx(Lg,{text:k,checksText:I,checkRows:G,points:null,language:"html",previewEnabled:!0,previewDoc:$,previewRef:ye,activeTab:N,onTabChange:E})]}),c.jsxs("div",{className:"editor-controls",children:[c.jsxs("div",{children:[c.jsx("button",{type:"button",className:"btn",disabled:H,onClick:()=>O(!1),children:"Run"}),c.jsx("button",{type:"button",className:"btn",disabled:H,onClick:()=>O(!0),children:"Check"}),c.jsx("button",{type:"button",className:"btn",disabled:H,onClick:R,children:"Reset"}),H&&c.jsx("button",{type:"button",className:"btn",onClick:Z,children:"Stop"})]}),c.jsxs("div",{children:[c.jsxs("button",{type:"button",className:"btn",disabled:H,onClick:te,children:[c.jsx(Iv,{size:15})," Download file"]}),c.jsxs("button",{type:"button",className:"btn",disabled:H,onClick:Se,children:[c.jsx(Gd,{size:15})," Save"]}),c.jsxs("button",{type:"button",className:"btn submit",disabled:!0,title:"Submissions and grading are not connected",children:[c.jsx(Lh,{size:15})," Submit (not enabled)"]})]})]}),c.jsx("div",{className:"editor-note",role:"status",children:A||"Edit one file at a time. The HTML link to styles.css and script tag for script.js (or App.jsx) connect the files. Drafts save locally; practice checks award no points."})]})}function tw({lessonId:l,onAnswerChecked:u}){const d=Rh[l],[h,m]=fe.useState(null),[g,_]=fe.useState(!1);function b(){_(!0),u==null||u({selected:h,correct:h===d.correct})}function x(){m(null),_(!1),u==null||u(null)}return c.jsxs("section",{className:"tsi-practice","aria-label":"Math question",children:[c.jsxs("div",{className:"tsi-practice-heading",children:[c.jsx(eg,{size:20}),c.jsxs("div",{children:[c.jsx("h2",{children:"Try this question"}),c.jsx("p",{children:"Choose an answer, then review the explanation on the right."})]})]}),c.jsxs("div",{className:"tsi-question-card",children:[c.jsx("div",{className:"eyebrow",children:"Question"}),c.jsx("h3",{children:d.prompt}),c.jsx("div",{className:"tsi-answers",role:"radiogroup","aria-label":"Choose the correct answer",children:d.options.map((k,T)=>c.jsxs("label",{className:`tsi-choice ${h===T?"selected":""} ${g&&T===d.correct?"correct":""}`,children:[c.jsx("input",{type:"radio",name:`tsi-${l}`,checked:h===T,disabled:g,onChange:()=>m(T)}),c.jsx("span",{className:"tsi-letter",children:String.fromCharCode(65+T)}),c.jsx("span",{children:k})]},k))}),g&&c.jsx("p",{className:"tsi-answer-status",role:"status",children:h===d.correct?"Correct! Read why on the right.":"Not quite. Review the explanation on the right."}),c.jsxs("div",{className:"tsi-buttons",children:[c.jsx("button",{className:"btn primary",disabled:h===null||g,onClick:b,children:"Check answer"}),c.jsxs("button",{className:"btn",onClick:x,children:[c.jsx(np,{size:15})," Try again"]})]})]})]})}function nw(l){const u=String(l||""),d=u.indexOf("## Learn"),h=u.indexOf("## Practice"),m=u.indexOf("## Reflect");if(d<0||h<d)return{learn:"",reflect:"",questions:[]};const g=u.slice(d,h).trim(),_=u.slice(h,m>h?m:void 0),b=m>h?u.slice(m).trim():"",x=[..._.matchAll(/###\s+(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=\n###\s+\d+\.|$)/g)].map(k=>({number:Number(k[1]),prompt:k[2].trim(),options:[...k[3].matchAll(/-\s+\*\*([A-D])\.\*\*\s+([^\n]+)/g)].map(T=>({letter:T[1],text:T[2].trim()}))}));return{learn:g,reflect:b,questions:x}}function rw({task:l}){var T;const u=fe.useMemo(()=>nw(l.markdownSource),[l.markdownSource]),d=((T=l.tsiKey)==null?void 0:T.items)||[],[h,m]=fe.useState({}),[g,_]=fe.useState(!1),b=u.questions.filter(I=>{var j;return h[I.number]===((j=d.find(G=>G.question===I.number))==null?void 0:j.correct)}).length,x=u.questions.length===4&&u.questions.every(I=>I.options.length===4),k=x&&d.length===4&&Object.keys(h).length===4;return x?c.jsxs("div",{className:"tsi-strand-workspace",children:[c.jsxs("section",{className:"surface-card tsi-strand-questions","aria-label":"TSI math questions",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsx("span",{className:"eyebrow",children:"Practice"}),c.jsx("h2",{children:"Questions"}),c.jsx("p",{children:"Solve each problem, then check your answers against the explanations on the right."})]}),c.jsxs("form",{onSubmit:I=>{I.preventDefault(),k&&_(!0)},children:[u.questions.map(I=>{var G;const j=(G=d.find(B=>B.question===I.number))==null?void 0:G.correct;return c.jsxs("fieldset",{className:"tsi-strand-question",disabled:g,children:[c.jsxs("legend",{children:[c.jsx("span",{className:"tsi-strand-question-number",children:I.number})," ",I.prompt]}),c.jsx("div",{className:"tsi-strand-options",children:I.options.map(B=>c.jsxs("label",{className:["tsi-strand-option",h[I.number]===B.letter?"selected":"",g&&j===B.letter?"correct":""].filter(Boolean).join(" "),children:[c.jsx("input",{type:"radio",name:l.id+"-q"+I.number,value:B.letter,checked:h[I.number]===B.letter,onChange:()=>{m($=>({...$,[I.number]:B.letter})),_(!1)}}),c.jsx("span",{className:"tsi-strand-letter",children:B.letter}),c.jsx("span",{children:B.text})]},B.letter))}),g&&c.jsx("p",{className:"tsi-strand-question-status",role:"status",children:h[I.number]===j?"Correct":"Review question "+I.number+" on the right"})]},I.number)}),c.jsxs("div",{className:"tsi-strand-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",disabled:!k||g,children:"Check answers"}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{m({}),_(!1)},children:[c.jsx(np,{size:15})," Try again"]})]}),c.jsx("p",{className:"tsi-strand-progress",role:"status",children:g?b+" of 4 correct · instructional practice only":Object.keys(h).length+" of 4 answered"})]})]}),c.jsxs("section",{className:"surface-card tsi-strand-explanations","aria-label":"Math explanations",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsx("span",{className:"eyebrow",children:"Learn"}),c.jsxs("h2",{children:[c.jsx(mo,{size:20,"aria-hidden":"true"})," Worked explanations"]})]}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:dl(u.learn)}}),c.jsxs("div",{className:"tsi-strand-review","aria-live":"polite",children:[c.jsx("h3",{children:g?c.jsxs(c.Fragment,{children:[c.jsx(vc,{size:18})," Answer explanations"]}):"Review your answers"}),g?u.questions.map(I=>{const j=d.find(G=>G.question===I.number);return c.jsxs("article",{className:"tsi-strand-answer",children:[c.jsxs("h4",{children:["Question ",I.number," · ",h[I.number]===(j==null?void 0:j.correct)?"Correct":"Needs review"]}),c.jsxs("p",{children:["Your choice: ",h[I.number]," · Correct: ",j==null?void 0:j.correct]}),c.jsx("p",{children:(j==null?void 0:j.explanation)||"A worked explanation is not yet available."})]},I.number)}):c.jsxs("p",{children:["Complete all four questions and choose ",c.jsx("strong",{children:"Check answers"})," to see the explanations for each."]})]}),u.reflect&&c.jsx("div",{className:"tsi-strand-reflect markdown-preview",dangerouslySetInnerHTML:{__html:dl(u.reflect)}})]}),c.jsx("p",{className:"tsi-strand-disclaimer",children:"Draft TSI instructional practice · 30 minutes · Not an official TSIA2 assessment. Answers in this React preview are not submitted or graded."})]}):c.jsxs("section",{className:"surface-card tsi-strand-error",role:"alert",children:[c.jsx("h2",{children:"Practice questions unavailable"}),c.jsx("p",{children:"This draft lesson's multiple-choice questions could not be loaded. No sample questions were substituted."})]})}const Ud=[["quantitative","Quantitative Reasoning"],["algebraic","Algebraic Reasoning"],["geometry","Geometric and Spatial Reasoning"],["statistics","Probabilistic and Statistical Reasoning"]];function iw(l){const u=l.answer,d=Number.isInteger(u)?Math.max(1,Math.round(Math.abs(u)*.15)):Math.max(.125,Math.round(Math.abs(u)*.2*1e3)/1e3),h=[u+d,u-d,u+2*d].map(m=>Number(m.toFixed(4)));return h.splice(l.correct_index??0,0,u),h}function sw(l,u){return Object.fromEntries(Ud.map(([d])=>{const h=l.filter(g=>g.strand===d),m=h.filter(g=>u[g.id]!=="skip"&&Number(u[g.id])===g.answer).length;return[d,{correct:m,total:h.length,level:m===h.length?"Advanced":m>=Math.ceil(h.length*.6)?"Proficient":"Basic"}]}))}function aw({items:l=[],profiles:u=[]}){var U,N,E;const[d,h]=fe.useState({}),[m,g]=fe.useState(""),[_,b]=fe.useState(""),[x,k]=Rn("designlab:tsi-math-placement",{}),[T,I]=fe.useState(null),j=fe.useMemo(()=>Ud.map(([A,W])=>({id:A,title:W,items:l.filter(H=>H.strand===A)})),[l]),G=T||((U=x.diagnostic)==null?void 0:U.latest)&&x.diagnostic.latest.placement;function B(A){A.preventDefault();const W=u.find(H=>H.code===m.trim().toUpperCase());if(!W){b("Enter a valid MATH01–MATH81 study code.");return}k(H=>({...H,code:W.code,levels:W.levels})),b("Study code applied in this browser. It does not enroll you in a class.")}function $(A){if(A.preventDefault(),l.some(Y=>d[Y.id]===void 0)){b("Answer or select Not sure for every question.");return}const W=sw(l,d),H=Object.fromEntries(Object.entries(W).map(([Y,re])=>[Y,re.level])),se={at:new Date().toISOString(),placement:W,levels:H,answers:d};k(Y=>{var re;return{...Y,levels:H,diagnostic:{first:((re=Y.diagnostic)==null?void 0:re.first)||se,latest:se}}}),I(W),b("Your recommended starting levels are ready. Results are stored in this browser only.")}return c.jsxs("div",{className:"published-reading surface-card tsi-diagnostic",children:[c.jsx("h2",{children:"Find your starting point"}),c.jsx("p",{children:"This is the existing 24-question, four-strand practice diagnostic. It suggests what to study; it does not predict an official TSIA2 score or assign an enrolled class."}),c.jsxs("form",{onSubmit:B,className:"tsi-code-entry",children:[c.jsx("label",{htmlFor:"math-locator-code",children:"Pearson study code (MATH01–MATH81)"}),c.jsx("input",{id:"math-locator-code",type:"text",placeholder:"MATH01",maxLength:6,value:m,onChange:A=>g(A.target.value)}),c.jsx("button",{className:"btn",type:"submit",children:"Apply code"})]}),!!x.code&&c.jsxs("p",{role:"status",children:["Current code: ",c.jsx("strong",{children:x.code}),"."," ","Recommended levels: ",Ud.map(([A,W])=>{var H;return W+": "+((H=x.levels)==null?void 0:H[A])}).join(" · ")]}),c.jsxs("form",{onSubmit:$,children:[c.jsx("h3",{children:"Take the diagnostic"}),c.jsxs("p",{children:["Choose one answer or Not sure for all ",l.length," questions. This open practice records your first and latest attempts in this browser, not the live gradebook."]}),j.map((A,W)=>c.jsxs("section",{className:"tsi-diagnostic-strand surface-card",children:[c.jsxs("div",{className:"tsi-strand-panel-heading",children:[c.jsxs("span",{className:"eyebrow",children:["Strand ",W+1," of ",j.length]}),c.jsx("h3",{children:A.title}),c.jsxs("p",{children:[A.items.length," questions · Choose an answer or Not sure for each question."]})]}),A.items.map((H,se)=>c.jsxs("fieldset",{className:"tsi-strand-question",children:[c.jsxs("legend",{children:[c.jsx("span",{className:"tsi-strand-question-number",children:se+1})," ",H.prompt]}),c.jsxs("div",{className:"tsi-strand-options",children:[iw(H).map((Y,re)=>c.jsxs("label",{className:"tsi-strand-option "+(d[H.id]===String(Y)?"selected":""),children:[c.jsx("input",{type:"radio",name:H.id,value:Y,checked:d[H.id]===String(Y),onChange:()=>h(ye=>({...ye,[H.id]:String(Y)}))}),c.jsx("span",{className:"tsi-strand-letter",children:String.fromCharCode(65+re)}),c.jsx("span",{children:Y})]},re)),c.jsxs("label",{className:"tsi-strand-option tsi-diagnostic-unsure "+(d[H.id]==="skip"?"selected":""),children:[c.jsx("input",{type:"radio",name:H.id,value:"skip",checked:d[H.id]==="skip",onChange:()=>h(Y=>({...Y,[H.id]:"skip"}))}),c.jsx("span",{className:"tsi-strand-letter",children:"?"}),c.jsx("span",{children:"Not sure"})]})]})]},H.id))]},A.id)),c.jsx("button",{type:"submit",className:"btn primary",children:"Get my recommended levels"})]}),!!_&&c.jsx("p",{role:"status",children:_}),G&&c.jsxs("section",{className:"tsi-diagnostic-results","aria-label":"Diagnostic results",children:[c.jsx("h3",{children:"Recommended starting levels"}),Ud.map(([A,W])=>c.jsxs("p",{children:[c.jsxs("strong",{children:[W,": ",G[A].level]})," (",G[A].correct," of ",G[A].total," correct)"]},A)),c.jsx("p",{children:"This diagnostic is instructional, not a verified measure of college readiness. All published lessons remain available regardless of recommendation."}),!!((N=x.diagnostic)!=null&&N.first)&&!!((E=x.diagnostic)!=null&&E.latest)&&c.jsxs("p",{children:["First attempt: ",new Date(x.diagnostic.first.at).toLocaleDateString()," · Latest: ",new Date(x.diagnostic.latest.at).toLocaleDateString()]})]})]})}function ow({lessonId:l,course:u,unit:d,unitNumber:h,isCompleted:m=!1,assignment:g=null,grade:_=null,onToggleCompleted:b,readOnlyMode:x=!1}){var N;const k=ho(u,l),T=fe.useRef(null),[I,j]=fe.useState(null),[G,B]=Rn("designlab:left-width",420);function $(E){if(!T.current)return;const A=T.current.getBoundingClientRect();B(Math.max(260,Math.min(A.width-340,E.clientX-A.left)))}const U=u.id==="tsi-math";return U&&l==="tsi-20d-d01"&&((N=u.diagnosticItems)!=null&&N.length)?c.jsxs("div",{className:"lesson-screen",children:[c.jsxs("header",{className:"lesson-header",children:[c.jsx("div",{className:"eyebrow",children:"Day 1 · TSI Math Advisory"}),c.jsx("h1",{children:k.title}),c.jsx("p",{children:"Diagnostic placement · 30-minute advisory plan"})]}),c.jsx(aw,{items:u.diagnosticItems,profiles:u.locatorProfiles})]}):k!=null&&k.ready?U&&k.tsiStrandDraft?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(tc,{task:k,unit:d,unitNumber:h,isTsi:!0,isCompleted:m,assignment:g,grade:_,onToggleCompleted:b,readOnlyMode:x}),c.jsx(rw,{task:k})]}):k.language==="text"&&!U?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(tc,{task:k,unit:d,unitNumber:h,isTsi:!1,isCompleted:m,assignment:g,grade:_,onToggleCompleted:b,readOnlyMode:x}),c.jsxs("section",{className:"surface-card published-reading",children:[c.jsx("p",{className:"muted",children:"Published written-practice material. Answer checking and verified scores remain on the current Playground."}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:dl(k.markdownSource)}})]})]}):U&&!Rh[l]?c.jsxs("div",{className:"lesson-screen",children:[c.jsx(tc,{task:k,unit:d,unitNumber:h,isTsi:!0,isCompleted:m,assignment:g,grade:_,onToggleCompleted:b,readOnlyMode:x}),c.jsxs("section",{className:"surface-card published-reading",children:[c.jsx("p",{className:"muted",children:"Published draft lesson · practice shown for learning, not an official TSIA2 score predictor."}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:dl(k.markdownSource)}})]})]}):c.jsxs("div",{className:"lesson-screen",children:[c.jsx(tc,{task:k,unit:d,unitNumber:h,isTsi:U,isCompleted:m,assignment:g,grade:_,onToggleCompleted:b,readOnlyMode:x}),c.jsxs("div",{className:`workspace-grid ${U?"tsi-workspace":""}`,ref:T,style:{"--left-pane":`${G}px`},children:[U?c.jsx(tw,{lessonId:l,onAnswerChecked:j}):c.jsx(Jf,{lessonId:l,task:k}),c.jsx(Nc,{axis:"columns",onDrag:$}),U?c.jsx(Jf,{lessonId:l,task:k,isTsi:!0,tsiAnswer:I}):u.id==="mobile-app-dev"&&["html","css","javascript","jsx"].includes(k.language)?c.jsx(zg,{lessonId:l,task:{...k,lessonFocus:l}},l):c.jsx(Ag,{lessonId:l,task:k})]})]}):c.jsxs("div",{className:"lesson-screen",children:[c.jsx(tc,{task:k,unit:d,unitNumber:h,isTsi:U,isCompleted:m,assignment:g,grade:_,onToggleCompleted:b,readOnlyMode:x}),c.jsxs("section",{className:"lesson-content-pending surface-card",children:[c.jsx("h2",{children:"Lesson coming soon"}),c.jsx("p",{children:"This scheduled lesson has not been authored yet. No practice or scores are available."})]})]})}function lw({course:l,project:u,stepId:d,openProject:h}){const m=u.steps||[],g=Math.max(0,m.findIndex(G=>G.id===d)),_=m[g],b=fe.useRef(null),[x,k]=Rn("designlab:project-left-width",430),T="project:"+l.id+":"+u.id,I={id:T,title:u.title,language:u.language||"html",starter:u.starter||"",starterFiles:u.starterFiles||null,challenge:u.summary||"",console:"Run to see your actual page. Check tests the published step requirements in a sandboxed browser preview.",projectDraft:!0,isPublished:!1,projectId:u.id,stepId:_.id,focus:_.focus};function j(G){if(!b.current)return;const B=b.current.getBoundingClientRect();k(Math.max(260,Math.min(B.width-340,G.clientX-B.left)))}return c.jsxs("div",{className:"lesson-screen project-workspace",children:[c.jsxs("header",{className:"lesson-header",children:[c.jsxs("div",{className:"eyebrow",children:["Published guided project · ",m.length," steps"]}),c.jsx("h1",{children:u.title}),c.jsx("p",{children:u.summary}),c.jsx("p",{className:"muted",children:"Run renders your actual project and Check tests the current step. Drafts save in this browser; Submit and verified grading remain disabled."})]}),c.jsx("nav",{className:"project-step-list","aria-label":"Project steps",children:m.map((G,B)=>c.jsxs("button",{type:"button","aria-current":B===g?"step":void 0,className:B===g?"btn primary":"btn",onClick:()=>h(l.id,u.id,G.id),children:[B+1,". ",G.title]},G.id))}),c.jsxs("div",{className:"workspace-grid",ref:b,style:{"--left-pane":x+"px"},children:[c.jsxs("section",{className:"instructions-pane project-reading",children:[c.jsx("div",{className:"pane-header",children:c.jsxs("strong",{children:["Step ",g+1,": ",_.title]})}),c.jsxs("p",{className:"web-files-reading-note",children:["This published walkthrough was originally written for one HTML file. When it says to add a <style> or <script> block, put that code in",c.jsx("code",{children:"styles.css"})," or ",c.jsx("code",{children:"script.js"})," instead. Keep the file links in",c.jsx("code",{children:"index.html"}),"; Run connects them automatically."]}),c.jsx("div",{className:"markdown-preview",dangerouslySetInnerHTML:{__html:dl(_.markdownSource)}})]}),c.jsx(Nc,{axis:"columns",onDrag:j}),c.jsx(zg,{lessonId:T,task:I})]}),c.jsxs("nav",{className:"lesson-next-bar","aria-label":"Project step navigation",children:[g>0&&c.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>h(l.id,u.id,m[g-1].id),children:[c.jsx(jc,{size:16})," ",c.jsxs("span",{children:["Prev: ",m[g-1].title]})]}),g<m.length-1&&c.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>h(l.id,u.id,m[g+1].id),children:[c.jsxs("span",{children:["Next: ",m[g+1].title]})," ",c.jsx(Gr,{size:16})]})]})]})}function uw({courseId:l,lessonId:u,projectId:d,projectStepId:h,availableCourses:m=os,openCourse:g,openProject:_,openChallenges:b,completedLessons:x=[],assignments:k=[],grades:T=[],onToggleLessonComplete:I,courseColors:j={},onSetCourseColor:G,onResetCourseColor:B,readOnlyMode:$=!1}){const U=m.find(se=>se.id===l)||m[0];if(U.id==="test-prep")return c.jsx(px,{lessonId:u,openCourse:g,completedLessons:x,onToggleLessonComplete:I});const N=(U.projects||[]).find(se=>se.id===d),E=mc(U),A=U.units.findIndex(se=>ls(se).includes(u)),W=U.units[A],H=E.indexOf(u);return c.jsx("div",{className:"course-layout integrated-course","data-course":U.id,children:c.jsxs("div",{className:"course-main",children:[c.jsxs("div",{className:"course-breadcrumb",children:[c.jsx("button",{onClick:()=>g(null),children:"All playgrounds"}),c.jsx(Gr,{size:14}),u||N?c.jsxs(c.Fragment,{children:[c.jsx("button",{onClick:()=>g(U.id),children:U.label}),c.jsx(Gr,{size:14}),c.jsx("span",{className:"breadcrumb-unit-name",title:W?zs(W):"",children:W?zs(W):(N==null?void 0:N.title)||""})]}):c.jsx("span",{children:U.label})]}),N?c.jsx(lw,{course:U,project:N,stepId:h,openProject:_},N.id):u?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"lesson-mobile-navigation",children:[c.jsx("label",{htmlFor:"lesson-select",children:"Lesson"}),c.jsx("select",{id:"lesson-select",value:u,onChange:se=>g(U.id,se.target.value),children:U.units.map((se,Y)=>c.jsx("optgroup",{label:`Unit ${Y+1} · ${zs(se)}`,children:ls(se).map(re=>c.jsx("option",{value:re,children:fo(U,re)},re))},se.id))})]}),c.jsx(ow,{lessonId:u,course:U,unit:W,unitNumber:A+1,isCompleted:x.includes(u),assignment:k.find(se=>se.id==="lesson:"+u),grade:T.find(se=>se.id==="lesson:"+u),onToggleCompleted:()=>I==null?void 0:I(u),readOnlyMode:$},u),c.jsxs("nav",{className:"lesson-next-bar","aria-label":"Lesson sequence",children:[H>0&&c.jsxs("button",{type:"button",className:"lesson-nav-link previous",onClick:()=>g(U.id,E[H-1]),children:[c.jsx(jc,{size:16,"aria-hidden":"true"}),c.jsxs("span",{children:["Prev: ",fo(U,E[H-1])]})]}),H>=0&&H<E.length-1&&c.jsxs("button",{type:"button",className:"lesson-nav-link next",onClick:()=>g(U.id,E[H+1]),children:[c.jsxs("span",{children:["Next: ",fo(U,E[H+1])]}),c.jsx(Gr,{size:16,"aria-hidden":"true"})]})]})]}):c.jsx(cx,{course:U,openCourse:g,openProject:_,openChallenges:b,completedLessons:x,assignments:k,grades:T,courseColors:j,onSetCourseColor:G,onResetCourseColor:B,readOnlyMode:$})]})})}const ll=[{id:"p1",period:"1",name:"Period 1",course:"computer-science-1"},{id:"p3",period:"3",name:"Period 3",course:"computer-science-1"},{id:"p5",period:"5",name:"Period 5",course:"mobile-app-dev"},{id:"p6",period:"6",name:"Period 6",course:"game-programming"},{id:"p7",period:"7",name:"Period 7",course:"mobile-app-dev"},{id:"p8",period:"8",name:"Period 8",course:"computer-science-1"}],cw=l=>ll.find(u=>u.id===l),Fg=l=>{var u;return(u=cw(l))==null?void 0:u.period},dw=[...new Set(ll.map(l=>l.period))].sort((l,u)=>Number(l)-Number(u)),pw=[{key:"2026-11-02",label:"Nov 2 – Nov 8, 2026"},{key:"2026-10-26",label:"Oct 26 – Nov 1, 2026"}],pl=l=>{var u,d,h;return((u=l.teacherName)==null?void 0:u.trim())||((d=l.sheetName)==null?void 0:d.trim())||((h=l.studentName)==null?void 0:h.trim())||l.github},Mm=l=>(l.teacherName||l.sheetName||l.studentName||"").trim().split(/\s+/),Wg=(l,u,d)=>{const h=m=>d==="github"?m.github.toLowerCase():d==="first"?(Mm(m)[0]||m.github).toLowerCase():(Mm(m).at(-1)||m.github).toLowerCase();return h(l).localeCompare(h(u),void 0,{numeric:!0})||l.github.localeCompare(u.github)},hw=[["last","Last name"],["first","First name"],["github","GitHub username"]];function fw({sectionId:l,onSectionChange:u,setupOpen:d,onToggleSetup:h,sections:m=ll,readOnlyMode:g=!1}){return c.jsxs("div",{className:"teacher-toolbar",children:[c.jsxs("label",{children:["Class section",c.jsx("select",{value:l,onChange:_=>u(_.target.value),children:m.map(_=>c.jsxs("option",{value:_.id,children:[_.name," · ",Km(_.course)]},_.id))})]}),!g&&c.jsxs("button",{type:"button",className:"btn section-setup-toggle","aria-expanded":d,"aria-controls":"teacher-section-setup",onClick:h,children:[d?c.jsx(rp,{size:16}):c.jsx(Ph,{size:16}),d?"Close section setup":"Section setup"]})]})}const mw=[["overview","Class Overview",Eh],["curriculum","Curriculum",mo],["journals","Journals",Nh]];function gw({tab:l,onChange:u}){return c.jsx("div",{className:"tabs teacher-tabs",role:"tablist","aria-label":"Teacher dashboard tabs",children:mw.map(([d,h,m])=>c.jsxs("button",{type:"button",role:"tab","aria-selected":l===d,className:l===d?"active":"",onClick:()=>u(d),children:[c.jsx(m,{size:16}),h]},d))})}function zm({section:l}){const u=(l==null?void 0:l.join_code)||(l==null?void 0:l.joinCode);return c.jsxs("div",{className:"section-banner",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Selected section"}),c.jsxs("h2",{children:[l.name," ",c.jsxs("span",{className:"muted",children:["· ",Km(l.course)]})]})]}),u?c.jsxs(bi,{children:["Join code: ",u]}):c.jsx(bi,{children:"Join code unavailable"})]})}function yw({students:l,week:u,setWeek:d,availableWeeks:h=pw,readOnlyMode:m=!1}){const g=fe.useMemo(()=>[...l].sort((_,b)=>(b.weekly[u]||0)-(_.weekly[u]||0)),[l,u]);return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Weekly points"}),c.jsx("p",{children:m?"Server-verified score improvements · Monday–Sunday in Central Time":"Mock verified points · Monday–Sunday in Central Time"})]}),c.jsxs("label",{children:["Week",c.jsx("select",{value:u,onChange:_=>d(_.target.value),children:h.map(_=>c.jsx("option",{value:_.key,children:_.label},_.key))})]})]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Student"}),c.jsx("th",{children:"Weekly points"}),c.jsx("th",{children:m?"Improved assignments":"Sample assignments"})]})}),c.jsx("tbody",{children:g.map(_=>{var b;return c.jsxs("tr",{children:[c.jsxs("th",{children:[pl(_),c.jsxs("small",{children:["@",_.github]})]}),c.jsx("td",{children:c.jsx("strong",{children:_.weekly[u]||0})}),c.jsx("td",{children:m?((b=_.weeklyAssignments)==null?void 0:b[u])||0:_.assignments.filter(x=>x.score!==null).length})]},_.id)})})]})})]})}function Hg({label:l,value:u,onChange:d}){return c.jsxs("label",{children:[l,c.jsx("select",{value:u,onChange:h=>d(h.target.value),children:hw.map(([h,m])=>c.jsx("option",{value:h,children:m},h))})]})}function vw(l={}){const u=String(l.type||l.activity_kind||"").trim().toLowerCase(),d=String(l.id||l.activity_id||"").trim().toLowerCase();return u.includes("challenge")||d.startsWith("challenge:")?"challenge":u.includes("lesson")||d.startsWith("lesson:")?"lesson":"other"}function Fm(l=[]){const u=()=>({completed:0,graded:0,tracked:0,earned:0,possible:0}),d={lessons:u(),challenges:u(),other:u()};for(const h of l||[]){const m=vw(h),g=m==="lesson"?d.lessons:m==="challenge"?d.challenges:d.other;if(g.tracked++,(h.status==="Completed"||h.status==="Practice completed")&&g.completed++,h.score!==null&&h.score!==void 0){g.graded++;const _=Number(h.score),b=Number(h.possible);Number.isFinite(_)&&(g.earned+=_),Number.isFinite(b)&&(g.possible+=b)}}return d}const xw=l=>l.includes("Completed")?"success":l==="Needs revision"?"warning":"";function bw({student:l,week:u,readOnlyMode:d=!1}){const[h,m]=fe.useState(null),g=l.assignments,_=Fm(g),b=g.reduce((I,j)=>{const G=j.week||"undated";return(I[G]||(I[G]=[])).push(j),I},{}),x=Object.keys(b).sort((I,j)=>j.localeCompare(I)),k=I=>{var j;return Number((j=l.weekly)==null?void 0:j[I])||0},T=I=>{if(I==="undated")return"Earlier / undated activity";const j=new Date(I+"T12:00:00Z"),G=new Date(j);G.setUTCDate(G.getUTCDate()+6);const B=$=>$.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return B(j)+" – "+B(G)+", "+G.getUTCFullYear()};return c.jsxs("div",{className:"expanded-student",children:[c.jsxs("div",{className:"expanded-header",children:[c.jsxs("div",{children:[c.jsx("h3",{children:"Assignment history"}),c.jsx("p",{className:"muted",children:d?`Verified submission history for ${pl(l)}. Practice checks are not grades.`:`Sample records for ${pl(l)}. No student data is loaded.`})]}),c.jsx(bi,{tone:"success",children:d?Object.values(l.weekly||{}).reduce((I,j)=>I+(Number(j)||0),0)+" total verified pts":(l.weekly[u]||0)+" verified pts this week"})]}),c.jsxs("div",{className:"assignment-kind-summary","aria-label":"Lesson and challenge history totals",children:[c.jsxs("div",{className:"assignment-kind-row",children:[c.jsx("small",{className:"assignment-kind-label",children:"Lessons"}),c.jsxs("div",{className:"mini-stats",children:[c.jsxs("span",{children:[c.jsx("strong",{children:_.lessons.completed})," completed"]}),c.jsxs("span",{children:[c.jsx("strong",{children:_.lessons.graded})," graded"]}),c.jsxs("span",{children:[c.jsx("strong",{children:_.lessons.tracked})," tracked"]})]})]}),c.jsxs("div",{className:"assignment-kind-row",children:[c.jsx("small",{className:"assignment-kind-label",children:"Challenges"}),c.jsxs("div",{className:"mini-stats",children:[c.jsxs("span",{children:[c.jsx("strong",{children:_.challenges.completed})," completed"]}),c.jsxs("span",{children:[c.jsx("strong",{children:_.challenges.graded})," graded"]}),c.jsxs("span",{children:[c.jsx("strong",{children:_.challenges.tracked})," tracked"]})]})]})]}),(d?x:["all"]).map(I=>c.jsxs("details",{open:d?void 0:!0,className:d?"panel":"assignment-history-all",style:d?{marginTop:12,padding:12}:{},children:[c.jsxs("summary",{style:d?{cursor:"pointer",fontWeight:600}:{display:"none"},children:[T(I)," · ",(()=>{const j=Fm(b[I]||[]);return j.lessons.completed+" lessons · "+j.challenges.completed+" challenges"})()," · ",I==="undated"?"No weekly points":k(I)+" verified pts"]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table assignment-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Assignment"}),c.jsx("th",{children:"Status"}),c.jsx("th",{children:"Score"}),c.jsx("th",{children:"Updated"}),c.jsx("th",{children:"Action"})]})}),c.jsx("tbody",{children:(d?b[I]:g).map(j=>{const G=h===j.id;return c.jsxs(fe.Fragment,{children:[c.jsxs("tr",{children:[c.jsxs("th",{children:[j.name,c.jsx("small",{children:j.type})]}),c.jsx("td",{children:c.jsx(bi,{tone:xw(j.status),children:j.status})}),c.jsx("td",{children:j.score===null?"—":`${j.score} / ${j.possible}`}),c.jsx("td",{children:j.submitted}),c.jsx("td",{children:c.jsx("button",{className:"small-link",onClick:()=>m(G?null:j.id),children:G?"Hide details":"View details"})})]}),G&&c.jsx("tr",{className:"receipt-preview",children:c.jsxs("td",{colSpan:"5",children:[c.jsx("strong",{children:d?"Submission details":"Sample assignment detail"}),c.jsx("p",{children:d?"Submitted code and protected receipts are not loaded in this read-only integration.":"This is a mock submitted-copy preview for layout testing, not the student's actual code."})]})})]},j.id)})})]})})]},I))]})}function ww({students:l,week:u,sort:d,setSort:h,expanded:m,setExpanded:g,readOnlyMode:_=!1,historyLoading:b=!1,onExpand:x}){return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Section roster & activity"}),c.jsx("p",{children:"Click a student's name to expand their assignments directly inside the roster."})]}),c.jsx(Hg,{label:"Sort students by",value:d,onChange:h})]}),c.jsx("div",{className:"overflow",children:c.jsxs("table",{className:"data-table roster-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Student"}),c.jsx("th",{children:"Activity signal"}),c.jsx("th",{children:"Current activity"}),c.jsx("th",{children:"Practice"}),c.jsx("th",{children:"Hand-ins"})]})}),c.jsx("tbody",{children:l.map(k=>{const T=m===k.id;return c.jsxs(fe.Fragment,{children:[c.jsxs("tr",{className:T?"selected-row":"",children:[c.jsxs("th",{children:[c.jsxs("button",{className:"student-name-button","aria-expanded":T,onClick:()=>{g(T?null:k.id),T||x==null||x(k.id)},children:[T?c.jsx(tg,{size:16}):c.jsx(Gr,{size:16})," ",pl(k)]}),c.jsxs("small",{children:["@",k.github,!_&&k.sections.length>1?" · Sheet periods 1, 3":""]})]}),c.jsx("td",{children:c.jsx(bi,{tone:k.status==="Active now"?"success":"",children:k.status})}),c.jsx("td",{children:k.current}),c.jsx("td",{children:_?k.practiceCount+" checks":k.assignments.filter(I=>I.status.includes("Completed")).length+" complete"}),c.jsx("td",{children:_?k.handinCount===null?"Expand to view":k.handinCount:k.assignments.filter(I=>I.score!==null).length})]}),T&&c.jsx("tr",{className:"expansion-row",children:c.jsx("td",{colSpan:"5",children:b?c.jsx("p",{role:"status",children:"Loading assignment history…"}):c.jsx(bw,{student:k,week:u,readOnlyMode:_})})})]},k.id)})})]})})]})}function Bg(l,u){return l+"::"+u}function kw(l,u=[]){if(!(l!=null&&l.sectionId)||!l.lessonId)return"Choose a section and lesson.";if(l.sectionCourseId&&l.sectionCourseId!=="computer-science-1")return"This section uses a different course. Only Computer Science I is connected.";if(!/^\d{4}-\d{2}-\d{2}$/.test(l.dueDate||""))return"Choose a valid due date.";const[d,h,m]=l.dueDate.split("-").map(Number);if(new Date(Date.UTC(d,h-1,m)).toISOString().slice(0,10)!==l.dueDate)return"Choose a valid due date.";const _=Number(l.points);if(!Number.isFinite(_)||!Number.isInteger(_)||_<0||_>1e3)return"Points must be a whole number between 0 and 1,000.";if(l.scope!=="section"&&l.scope!=="selected")return"Choose who receives the assignment.";if(l.scope==="selected"){const b=new Set(u.map(k=>k.id)),x=[...new Set(l.studentIds||[])];if(!x.length||x.some(k=>!b.has(k)))return"Select at least one student from this section."}return null}function Sw(l,u=[]){const d=kw(l,u);if(d)throw new Error(d);return{id:Bg(l.sectionId,l.lessonId),sectionId:l.sectionId,courseId:"computer-science-1",lessonId:l.lessonId,scope:l.scope,studentIds:l.scope==="selected"?[...new Set(l.studentIds)].sort():[],dueDate:l.dueDate,points:Number(l.points)}}function _w(l,u){return[...(Array.isArray(l)?l:[]).filter(d=>d.id!==u.id),u]}function ih(l,u,d){return(l||[]).find(h=>h.id===Bg(u,d))||null}const uc=Cr("computer-science-1");function Cw({section:l,students:u=[],assignments:d=[],setAssignments:h,readOnlyMode:m=!1}){const g=m?"/playground/integration/data/computer-science-1/course.json":"/playground/data/computer-science-1/course.json",[_,b]=fe.useState(null),[x,k]=fe.useState("loading"),[T,I]=fe.useState(uc.lessons[0]),[j,G]=fe.useState("section"),[B,$]=fe.useState([]),[U,N]=fe.useState(""),[E,A]=fe.useState(""),[W,H]=fe.useState("starter"),[se,Y]=fe.useState("");fe.useEffect(()=>{const F=new AbortController;return fetch(g,{signal:F.signal,cache:"no-store"}).then(q=>{if(!q.ok)throw new Error("Curriculum unavailable");return q.json()}).then(q=>{if(!Array.isArray(q.lessons)||!q.lessons.length)throw new Error("Unexpected curriculum response");b(hl(q)),k("live")}).catch(q=>{q.name!=="AbortError"&&k("snapshot")}),()=>F.abort()},[]);const re=fe.useMemo(()=>_?{...uc,..._}:uc,[_]),ye=re.lessons,ke=ye.includes(T)?T:ye[0],ue=ho(re,ke),Me=ye.reduce((F,q)=>{var z;return F+(Number((z=ho(re,q))==null?void 0:z.points)||0)},0),ee=uc.lessons.includes(ke),Se=(l==null?void 0:l.course)==="computer-science-1",R=ih(d,l==null?void 0:l.id,ke),te=u.filter(F=>F.sections.includes(l==null?void 0:l.id));fe.useEffect(()=>{var q;const F=ih(d,l==null?void 0:l.id,ke);G((F==null?void 0:F.scope)||"section"),$((F==null?void 0:F.studentIds)||[]),N((F==null?void 0:F.dueDate)||""),A(String((F==null?void 0:F.points)??((q=ho(re,ke))==null?void 0:q.points)??0)),Y(""),H("starter")},[ke,l==null?void 0:l.id]);function Z(F){F.preventDefault();try{const q=Sw({sectionId:l==null?void 0:l.id,sectionCourseId:l==null?void 0:l.course,lessonId:ke,scope:j,studentIds:B,dueDate:U,points:E},te);if(m)throw Error("Assignment changes are disabled in this integration test.");h==null||h(z=>_w(z,q)),Y("Preview assignment saved in this browser. No students were notified.")}catch(q){Y(q.message)}}function O(){if(m){Y("Assignment changes are disabled in this integration test.");return}h==null||h(F=>(F||[]).filter(q=>q.id!==(R==null?void 0:R.id))),Y("Preview assignment cleared. Live student records were not changed.")}return c.jsxs("section",{className:"panel curriculum-panel","aria-label":"Published curriculum",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsxs("h2",{children:[c.jsx(mo,{size:18})," Computer Science I curriculum"]}),c.jsxs("p",{children:[re.units.length," original units · ",ye.length," lessons · ",Me," available lesson points"]})]}),c.jsx("span",{className:"curriculum-source",role:"status",children:x==="live"?"Published course • current":x==="loading"?"Checking published course…":"Bundled preview snapshot"})]}),c.jsx("p",{className:"curriculum-explanation",children:"Lesson titles, published points, starter code, and unit order come from the real CS1 catalog. Assignment controls below are a browser-only preview and do not affect live students."}),c.jsxs("div",{className:"curriculum-grid",children:[c.jsx("div",{className:"curriculum-units","aria-label":"Unit and lesson list",children:re.units.map((F,q)=>c.jsxs("details",{open:ls(F).includes(ke)||q===0,children:[c.jsxs("summary",{children:["Unit ",Cc(F,q+1)," · ",zs(F)]}),c.jsx("div",{children:ls(F).map(z=>c.jsxs("button",{type:"button",className:z===ke?"curriculum-lesson selected":"curriculum-lesson","aria-current":z===ke?"true":void 0,onClick:()=>I(z),children:[fo(re,z),ih(d,l==null?void 0:l.id,z)&&c.jsx("small",{children:" · Assigned in preview"})]},z))})]},F.id))}),c.jsxs("article",{className:"curriculum-lesson-preview",children:[c.jsx("div",{className:"eyebrow",children:"Published lesson"}),c.jsx("h3",{children:ue.title}),c.jsx("p",{children:ue.summary||ue.challenge||"Practice the skills from this unit."}),c.jsxs("div",{className:"curriculum-meta",children:[c.jsxs("span",{children:[ue.points??0," published points"]}),c.jsxs("span",{children:[ue.mode==="function"?"Function":"Script"," · Python"]})]}),c.jsxs("div",{className:"curriculum-code-tabs",role:"tablist","aria-label":"Lesson code",children:[c.jsx("button",{type:"button",role:"tab","aria-selected":W==="starter",className:W==="starter"?"active":"",onClick:()=>H("starter"),children:"Starter code"}),c.jsxs("button",{type:"button",role:"tab","aria-selected":W==="solution",className:W==="solution"?"active":"",onClick:()=>H("solution"),children:[c.jsx(Tf,{size:14})," Solution"]})]}),W==="starter"?c.jsx("pre",{className:"curriculum-code",children:c.jsx("code",{children:ue.starter||"# No starter code provided"})}):c.jsxs("div",{className:"curriculum-solution-locked",role:"status",children:[c.jsx(Tf,{size:20}),c.jsxs("div",{children:[c.jsx("strong",{children:"Teacher-only solutions"}),c.jsx("p",{children:"Solutions must be loaded from protected storage after teacher sign-in and authorization. Answer keys are not included in the public React preview."})]})]}),ee?c.jsxs("a",{className:"btn",href:yc(uc,ke),children:["Open lesson in React preview ",c.jsx(ng,{size:14})]}):c.jsx("p",{className:"muted",children:"This newer published lesson is not yet in the React snapshot."}),c.jsxs("div",{className:"curriculum-assignment-editor",children:[c.jsx("h4",{children:"Assign lesson"}),Se?c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"curriculum-assignment-warning",children:m?"Read-only integration: assignments cannot be saved or changed.":"Preview only. Assignments are saved in this browser, not sent to students or the live gradebook."}),c.jsx("form",{onSubmit:Z,className:"curriculum-assignment-form",children:c.jsxs("fieldset",{disabled:m,style:{border:0,padding:0,margin:0,minWidth:0},children:[c.jsxs("label",{children:["Assign to",c.jsxs("select",{value:j,onChange:F=>G(F.target.value),children:[c.jsxs("option",{value:"section",children:["Whole class · ",te.length," students"]}),c.jsx("option",{value:"selected",children:"Selected students"})]})]}),j==="selected"&&c.jsxs("fieldset",{className:"curriculum-recipient-picker",children:[c.jsx("legend",{children:"Choose students"}),te.length?te.map(F=>c.jsxs("label",{children:[c.jsx("input",{type:"checkbox",checked:B.includes(F.id),onChange:q=>$(z=>q.target.checked?[...z,F.id]:z.filter(Q=>Q!==F.id))}),c.jsx("span",{children:pl(F)})]},F.id)):c.jsx("p",{children:"No students are enrolled in this section."})]}),c.jsxs("div",{className:"curriculum-assignment-fields",children:[c.jsxs("label",{children:["Due date",c.jsx("input",{type:"date",required:!0,value:U,onChange:F=>N(F.target.value)})]}),c.jsxs("label",{children:["Points",c.jsx("input",{type:"number",required:!0,min:"0",max:"1000",step:"1",value:E,onChange:F=>A(F.target.value)})]})]}),c.jsxs("div",{className:"curriculum-assignment-actions",children:[c.jsx("button",{type:"submit",className:"btn primary",children:R?"Update preview assignment":"Save preview assignment"}),R&&c.jsx("button",{type:"button",className:"btn",onClick:O,children:"Remove assignment"})]})]})}),R&&c.jsxs("p",{className:"curriculum-current-assignment",children:["Saved for ",R.scope==="section"?"whole class":R.studentIds.length+" selected students"," · ","Due ",R.dueDate," · ",R.points," points"]}),se&&c.jsx("p",{className:"curriculum-assignment-feedback",role:"status",children:se})]}):c.jsxs("p",{className:"curriculum-assignment-warning",children:[(l==null?void 0:l.name)||"This section"," uses a different course. Choose a Computer Science I section to assign CS1 lessons."]})]})]})]})]})}function Tw(l){const u=(l==null?void 0:l.lessonRecords)||{},d=new Map;for(const[m,g]of Object.entries(u)){const _=g.stableId||g.id||m;for(const b of[m,g.id,_,...g.legacyIds||[]].filter(Boolean)){if(d.has(b)&&d.get(b)!==m)throw Error("Ambiguous lesson alias: "+b);d.set(b,m)}}function h(m){const g=String(m||"").trim(),_=g.replace(/^(lesson|challenge|project):/,""),b=d.get(g)||d.get(_);return b?{key:b,record:u[b],stableId:u[b].stableId||b}:null}return{resolve:h,canonicalId:m=>{var g;return((g=h(m))==null?void 0:g.stableId)||m},title:m=>{var g;return((g=h(m))==null?void 0:g.record.title)||null}}}const sh=()=>({teacher:new Map,sheet:new Map,directory:[],loading:!0,error:""}),Ug=l=>String(l||"").trim().replace(/^@/,"").toLowerCase();function jw(l=[],u=[],d=[]){const h=new Map((Array.isArray(l)?l:[]).filter(x=>{var k;return x.user_id&&((k=x.display_name)==null?void 0:k.trim())}).map(x=>[x.user_id,x.display_name.trim()])),m=new Map((Array.isArray(u)?u:[]).filter(x=>x.user_id).map(x=>[x.user_id,x])),g=Array.isArray(d)?d:[],_=new Map(g.filter(x=>x.user_id).map(x=>[x.user_id,x])),b=new Map(g.filter(x=>x.github_account).map(x=>[Ug(x.github_account),x]));return{teacher:h,sheet:m,directory:g,byId:_,byGithub:b,loading:!1,error:""}}function qg(l,u){var b,x,k,T;const d=u.user_id||u.id,h=((b=l.byId)==null?void 0:b.get(d))||((x=l.byGithub)==null?void 0:x.get(Ug(u.github_account||u.github)))||{},m=h.user_id||d,g=u.github_account||h.github_account||u.github||"",_=(k=l.sheet)==null?void 0:k.get(m);return{teacherName:((T=l.teacher)==null?void 0:T.get(m))||"",sheetName:(_==null?void 0:_.name)||"",studentName:h.student_name||u.student_name||u.display_name||"",github:g}}function $g(l,u=0){const[d,h]=fe.useState(sh);return fe.useEffect(()=>{if((l==null?void 0:l.status)!=="ready"){h(sh());return}let m=!0;return Promise.all([l.rpc("playground_teacher_names"),l.rpc("playground_teacher_sheet_roster"),l.rpc("playground_teacher_directory")]).then(([g,_,b])=>{m&&h(jw(g,_,b))}).catch(()=>{m&&h({...sh(),loading:!1,error:"Names and account directory could not be loaded."})}),()=>{m=!1}},[l,u]),d}const Nw="/playground/integration/teacher-bridge.js";function ah(l,u=Cr("computer-science-1")){var T;const d=String(l||"").trim(),h=d.replace(/^(lesson|challenge|project):/,""),m=Tw(u).title(h);if(m)return m;const g=(u==null?void 0:u.lessonRecords)||{},_=(u==null?void 0:u.challengeRecords)||{},b=[d,h,h.split("/").at(-1)];if(d.startsWith("challenge:")||_[h]){for(const I of b){const j=_[I];if(j!=null&&j.title)return j.title}for(const I of Object.values(_))if((I==null?void 0:I.stableId)===h||((I==null?void 0:I.legacyIds)||[]).includes(h))return I.title||h}for(const I of b){const j=g[I];if(j!=null&&j.title)return j.title}const x=h.split("/").at(-1),k=Object.entries(g).filter(([I])=>I.split("/").at(-1)===x);return k.length===1&&((T=k[0][1])!=null&&T.title)?k[0][1].title:x.replace(/^\\d+-/,"").replace(/[-_]/g," ").replace(/\b[a-z]/g,I=>I.toUpperCase())||"Untitled activity"}function Ew(l){if(!l||Number.isNaN(Date.parse(l)))return null;const u=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(l)).filter(h=>h.type!=="literal").map(h=>[h.type,h.value])),d=new Date(u.year+"-"+u.month+"-"+u.day+"T12:00:00Z");return d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7),d.toISOString().slice(0,10)}function Lw(l){const u=new Date(l+"T12:00:00Z");if(Number.isNaN(u.getTime()))return l;const d=new Date(u);d.setUTCDate(d.getUTCDate()+6);const h=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});return h.format(u)+" – "+h.format(d)+", "+d.getUTCFullYear()}function Pw(){const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date).filter(d=>d.type!=="literal").map(d=>[d.type,d.value])),u=new Date(l.year+"-"+l.month+"-"+l.day+"T12:00:00Z");return u.setUTCDate(u.getUTCDate()-(u.getUTCDay()+6)%7),u.toISOString().slice(0,10)}function Aw(){var Z;const[l,u]=fe.useState(null),[d,h]=fe.useState("loading"),[m,g]=fe.useState(""),[_,b]=fe.useState("overview"),[x,k]=fe.useState(null),[T,I]=fe.useState(null),[j,G]=fe.useState(null),[B,$]=fe.useState(Pw),[U,N]=fe.useState("last"),[E,A]=fe.useState(null),[W,H]=fe.useState(null),[se,Y]=fe.useState("");fe.useEffect(()=>{let O=!0;return fetch("/playground/integration/data/computer-science-1/course.json",{cache:"no-store"}).then(F=>{if(!F.ok)throw Error("catalog");return F.json()}).then(F=>{O&&G(hl(F))}).catch(()=>{O&&G(null)}),()=>{O=!1}},[]),fe.useEffect(()=>{let O=!0;return import(Nw).then(F=>F.teacherReadOnlyClient()).then(F=>{var q;O&&(u(F),h(F.status),F.status==="ready"&&g(((q=F.classes[0])==null?void 0:q.id)||""))}).catch(()=>{O&&h("unavailable")}),()=>{O=!1}},[]),fe.useEffect(()=>{if(!m||(l==null?void 0:l.status)!=="ready")return;let O=!0;return k(null),I(null),A(null),H(null),Y(""),Promise.all([l.rpc("playground_teacher_snapshot",{p_class:m}),l.rpc("playground_teacher_weekly_points",{p_class:m})]).then(([F,q])=>{O&&(k(F),I(q))}).catch(()=>{O&&Y("Could not load this section. No records were changed.")}),()=>{O=!1}},[m,l]),fe.useEffect(()=>{if(!E||!m||!l)return;let O=!0;return H(null),l.rpc("playground_teacher_student_history",{p_class:m,p_student:E}).then(F=>{O&&H(F)}).catch(()=>{O&&H({error:"Student history unavailable"})}),()=>{O=!1}},[E,m,l]);const re=$g(l),ye=(Z=l==null?void 0:l.classes)==null?void 0:Z.find(O=>O.id===m),ke=((x==null?void 0:x.roster)||[]).filter(O=>O.status==="approved"),ue=((x==null?void 0:x.roster)||[]).filter(O=>O.status==="pending"),Me=[...new Set([B,...((T==null?void 0:T.weeks)||[]).map(O=>O.week_start)])].sort().reverse(),ee=new Map(((T==null?void 0:T.weeks)||[]).filter(O=>O.week_start===B).map(O=>[O.user_id,O])),Se=new Map(((x==null?void 0:x.checks)||[]).map(O=>[O.user_id,O])),R=ke.map(O=>{var F;return{id:O.user_id,...qg(re,O),sections:[m],status:"Not connected",current:"—",weekly:Object.fromEntries(((T==null?void 0:T.weeks)||[]).filter(q=>q.user_id===O.user_id).map(q=>[q.week_start,Number(q.points)||0])),weeklyAssignments:Object.fromEntries(((T==null?void 0:T.weeks)||[]).filter(q=>q.user_id===O.user_id).map(q=>[q.week_start,Number(q.assignments)||0])),assignments:E===O.user_id&&W&&!W.error?Rw(W,j):[],practiceCount:Number((F=Se.get(O.user_id))==null?void 0:F.checks)||0,handinCount:E===O.user_id&&W&&!W.error?(W.submissions||[]).length:null}}).sort((O,F)=>Wg(O,F,U)),te=ye?{id:ye.id,name:ye.name,course:ye.course_id,join_code:ye.join_code}:null;return c.jsxs("div",{className:"main-content teacher-screen",children:[c.jsx(Ah,{eyebrow:"Your classroom · Connected integration",actions:c.jsx(bi,{children:"Authorized teacher · Read only"}),children:"Teacher Dashboard"}),c.jsx("p",{className:"page-subtitle",children:"The original React dashboard layout, connected to your existing authorized class data. No student records can be changed here."}),d==="loading"?c.jsx("p",{role:"status",children:"Checking your teacher session…"}):d==="signed-out"?c.jsxs("p",{children:["Sign in through the ",c.jsx("a",{href:"/playground/",children:"current Playground"}),", then return here."]}):d==="forbidden"?c.jsx("p",{role:"alert",children:"This account does not have teacher access."}):d!=="ready"?c.jsx("p",{role:"alert",children:"Teacher data is unavailable."}):c.jsxs(c.Fragment,{children:[c.jsx(fw,{sectionId:m,sections:l.classes.map(O=>({id:O.id,name:O.name,course:O.course_id,join_code:O.join_code})),onSectionChange:O=>{g(O),A(null)},readOnlyMode:!0}),c.jsx(gw,{tab:_,onChange:O=>{b(O),A(null)}}),se||re.error?c.jsx("p",{role:"alert",children:se||re.error}):!x||!T||re.loading?c.jsx("p",{role:"status",children:"Loading section information and verified names…"}):c.jsxs(c.Fragment,{children:[_==="overview"&&c.jsxs(c.Fragment,{children:[c.jsx(zm,{section:te}),c.jsxs("div",{className:"stat-grid",children:[c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:ke.length}),c.jsx("span",{children:"Enrolled students"})]}),c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:ue.length}),c.jsx("span",{children:"Pending enrollment requests"})]}),c.jsxs("div",{className:"stat-card",children:[c.jsx("strong",{children:ke.reduce((O,F)=>{var q;return O+(Number((q=ee.get(F.user_id))==null?void 0:q.points)||0)},0)}),c.jsx("span",{children:"Verified weekly points"})]})]}),c.jsx(yw,{students:R,week:B,setWeek:$,readOnlyMode:!0,availableWeeks:Me.map(O=>({key:O,label:Lw(O)}))}),c.jsx(ww,{students:R,week:B,sort:U,setSort:N,expanded:E,setExpanded:A,readOnlyMode:!0,historyLoading:!!(E&&!W)})]}),_==="curriculum"&&c.jsxs(c.Fragment,{children:[c.jsx(zm,{section:te}),(te==null?void 0:te.course)==="computer-science-1"?c.jsx(Cw,{section:te,students:R,assignments:[],readOnlyMode:!0}):c.jsxs("section",{className:"panel",children:[c.jsxs("h2",{children:[c.jsx(mo,{size:18})," Curriculum"]}),c.jsx("p",{children:"Course-specific assignments will be connected after authorization and content verification."})]})]}),_==="journals"&&c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"section-heading",children:c.jsxs("h2",{children:[c.jsx(Nh,{size:18})," Weekly Journal Submissions"]})}),c.jsx("p",{children:"Journal access will be connected to authorized section records. No fictional student submissions are shown."})]})]})]})]})}function Rw(l,u){const d=new Map;for(const h of l.practice||[]){const m=h.activity_id;if(!m)continue;const g=d.get(m)||{id:m,name:ah(m,u||Cr("computer-science-1")),type:h.activity_kind||"Lesson",status:"Started",score:null,possible:null,submitted:"—"};h.status==="completed"?g.status="Practice completed":h.status==="needs_revision"&&g.status==="Started"&&(g.status="Needs revision"),g.submitted=h.updated_at||g.submitted,d.set(m,g)}for(const h of l.submissions||[]){const m=h.activity_id;if(!m)continue;const g=d.get(m)||{id:m,name:ah(m,u||Cr("computer-science-1")),type:h.activity_kind||"Lesson",status:"Submitted",score:null,possible:null,submitted:"—"};h.grade_status==="graded"&&Number.isFinite(Number(h.points))&&Number.isFinite(Number(h.possible))?((g.score===null||Number(h.points)>g.score)&&(g.score=Number(h.points),g.possible=Number(h.possible)),g.status="Completed"):g.score===null&&(g.status="Submitted"),(!g.submitted||g.submitted==="—"||Date.parse(h.submitted_at)>Date.parse(g.submitted))&&(g.submitted=h.submitted_at),d.set(m,g)}for(const h of l.checks||[]){const m=h.activity_id;m&&(d.has(m)||d.set(m,{id:m,name:ah(m,u||Cr("computer-science-1")),type:"Practice",status:"Started",score:null,possible:null,submitted:h.last_check||"—"}))}return[...d.values()].sort((h,m)=>Date.parse(m.submitted||0)-Date.parse(h.submitted||0)).map(h=>({...h,week:Ew(h.submitted),submitted:h.submitted==="—"?"—":new Date(h.submitted).toLocaleDateString("en-US")}))}const Gg=l=>{const u=String(l||"").trim(),d=u.match(/^https?:\/\/(?:www\.)?github\.com\/([^/?#\s]+)\/?$/i);return(d?d[1]:u).replace(/^@/,"").trim().toLowerCase()},Vh=l=>{const u=String(l??"").trim();return/^\d{1,2}$/.test(u)?String(Number(u)):null};function Iw(l){const u=String(l??"").match(/\bperiod\s*#?\s*(\d{1,2})\b/i);return u?Vh(u[1]):null}function Kg(l=[]){return(Array.isArray(l)?l:[]).filter(u=>u.status==="approved"||u.status==="pending")}function Ow(l=[],u=[]){const d=[...(Array.isArray(l)?l:[]).map(Vh),...Kg(u).map(h=>Iw(h.name))];return[...new Set(d.filter(Boolean))].sort((h,m)=>Number(h)-Number(m))}function Dw(l=[]){return[...new Set((l||[]).flatMap(u=>Array.isArray(u.periods)?u.periods.map(Vh):[]).filter(Boolean))].sort((u,d)=>Number(u)-Number(d))}function Mw(l=[]){const u=new Map,d=new Set;for(const h of Array.isArray(l)?l:[]){const m=Gg(h==null?void 0:h.github);m&&(u.has(m)?(d.add(m),u.delete(m)):d.has(m)||u.set(m,h))}return{byGithub:u,duplicates:d}}function zw({children:l}){return c.jsx("div",{className:"empty",children:l})}function Fw({student:l,isEditing:u,onToggleEdit:d,onDone:h,onPatch:m,readOnlyMode:g=!1}){const _=pl(l);return c.jsxs("article",{className:"account-card",children:[c.jsxs("div",{className:"account-row",children:[c.jsx("span",{className:"avatar",children:_.slice(0,1).toUpperCase()}),c.jsxs("div",{className:"account-identity",children:[c.jsx("h3",{children:_}),c.jsxs("small",{children:["@",l.github]})]}),!g&&c.jsx("button",{className:"icon-button","aria-label":`Edit ${_}`,onClick:d,children:u?c.jsx(rp,{size:17}):c.jsx(Ph,{size:17})})]}),c.jsxs("div",{className:"account-footer",children:[c.jsx(bi,{tone:l.teacherName||l.sheetName?"success":"",children:l.teacherName?"Teacher name":l.sheetName?"Sheet matched":l.studentName?"Signup name":"GitHub fallback"}),(g?l.periods||[]:l.sections.map(b=>Fg(b)).filter(Boolean)).map(b=>c.jsxs(bi,{children:["Period ",b]},b)),g&&l.kind==="client"&&c.jsx(bi,{children:"Private client"})]}),u&&c.jsxs("div",{className:"account-edit",children:[c.jsxs("label",{children:["Google Sheet name",c.jsx("input",{value:l.sheetName||"",onChange:b=>m({sheetName:b.target.value||null})})]}),c.jsxs("label",{children:["Student-provided backup",c.jsx("input",{value:l.studentName||"",onChange:b=>m({studentName:b.target.value})})]}),c.jsx("button",{className:"btn",onClick:h,children:"Done"})]})]})}function Ww({students:l,sort:u,setSort:d,patchStudent:h,readOnlyMode:m=!1,onRefresh:g,sheetDuplicateCount:_=0}){const[b,x]=Rn("designlab:period-filter","all"),[k,T]=Rn("designlab:account-filter","all"),[I,j]=fe.useState(""),[G,B]=fe.useState(null),$=fe.useMemo(()=>m?Dw(l):dw,[l,m]),U=fe.useMemo(()=>{const N=I.trim().toLowerCase();return l.filter(E=>{const A=E.memberships||[],W=A.length>0;return k==="enrolled"&&(E.kind!=="student"||!W)||k==="unassigned"&&(E.kind!=="student"||W)||k==="client"&&E.kind!=="client"||k==="without-sheet"&&E.sheetMatched||b!=="all"&&(m?!(E.periods||[]).includes(b):!E.sections.some(H=>Fg(H)===b))?!1:N?[pl(E),E.github,E.studentName,E.sheetName,...E.periods||[],...A.map(H=>H.name),...A.map(H=>H.course_id)].some(H=>String(H||"").toLowerCase().includes(N)):!0}).sort((E,A)=>Wg(E,A,u))},[l,b,k,u,I,m]);return c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"section-heading",children:[c.jsxs("div",{children:[c.jsx("h2",{children:"Accounts"}),c.jsx("p",{children:"Teacher name, then connected Sheet, signup name, and GitHub fallback."})]}),c.jsxs(bi,{children:[U.length," accounts"]})]}),c.jsxs("div",{className:"filters",children:[c.jsxs("label",{children:[c.jsx(rg,{size:16})," ",c.jsx("input",{"aria-label":"Search accounts",value:I,placeholder:"Search name or GitHub username",onChange:N=>j(N.target.value)})]}),c.jsxs("label",{children:["Show",c.jsxs("select",{value:k,onChange:N=>T(N.target.value),children:[c.jsx("option",{value:"all",children:"All accounts"}),c.jsx("option",{value:"enrolled",children:"Enrolled students"}),c.jsx("option",{value:"unassigned",children:"Unassigned students"}),c.jsx("option",{value:"client",children:"Private clients"}),c.jsx("option",{value:"without-sheet",children:"No Sheet match"})]})]}),c.jsxs("label",{children:["Class period",c.jsxs("select",{value:$.includes(b)?b:"all",onChange:N=>x(N.target.value),children:[c.jsx("option",{value:"all",children:"All periods"}),$.map(N=>c.jsx("option",{children:N},N))]})]}),c.jsx(Hg,{label:"Sort",value:u,onChange:d}),m&&c.jsx("button",{type:"button",className:"btn secondary",onClick:g,children:"Refresh accounts"})]}),c.jsx("p",{className:"info-text",children:m?"Authorized account directory · read-only. Sheet names and periods can be refreshed here; account and section edits remain disabled."+(_?" "+_+" duplicate Sheet GitHub "+(_===1?"username was":"usernames were")+" skipped.":""):"Sample account edits are saved only in browser storage."}),c.jsx("div",{className:"account-grid",children:U.map(N=>c.jsx(Fw,{student:N,isEditing:G===N.id,onToggleEdit:()=>B(G===N.id?null:N.id),onDone:()=>B(null),onPatch:E=>h==null?void 0:h(N.id,E),readOnlyMode:m},N.id))}),!U.length&&c.jsx(zw,{children:"No accounts match those filters."})]})}const Hw="https://www.googleapis.com/auth/spreadsheets.readonly",oh="playground:google-sheets-client-id",cc="playground:teacher-google-sheet-url";function Jh(l){let u;try{u=new URL(String(l||"").trim())}catch{throw Error("Paste a full Google Sheets link.")}if(u.protocol!=="https:"||u.hostname!=="docs.google.com")throw Error("Use a Google Sheets URL from docs.google.com.");const d=u.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);if(!d)throw Error("This URL does not contain a spreadsheet ID.");const h=new URLSearchParams(u.hash.replace(/^#/,"")),m=u.searchParams.get("gid")||h.get("gid");if(m!==null&&!/^\d+$/.test(m))throw Error("Invalid sheet tab (gid).");return{id:d[1],gid:m===null?null:Number(m)}}const Wm=l=>String(l||"").replace(/\s+/g," ").trim().toLowerCase();function Yg(l){const d=["class period","first name","last name","github username"].map(m=>l.findIndex(g=>Wm(g)===m));if(d.some(m=>m<0))throw Error("The Sheet must have Class Period, First Name, Last Name and GitHub Username headers.");const h=l.findIndex(m=>/^class period 2(?:\b|\s|\()/i.test(Wm(m)));return[...d,...h>=0?[h]:[]]}const Bw=l=>String(l||"").trim().replace(/^@/,"").replace(/^https?:\/\/(?:www\.)?github\.com\//i,"").replace(/\/$/,"").toLowerCase();function Uw(l,u){Yg(l);const[d,h,m,g,_]=u,b=Math.max(...u.map(k=>(k==null?void 0:k.length)||0),0),x=[];for(let k=0;k<b;k++){const T=Bw(g==null?void 0:g[k]);if(!T)continue;const I=String((h==null?void 0:h[k])||"").trim(),j=String((m==null?void 0:m[k])||"").trim(),G=String((d==null?void 0:d[k])||"").trim(),B=String((_==null?void 0:_[k])||"").trim();x.push({github:T,period:G,periods:[...new Set([G,B].filter(Boolean))],firstName:I,lastName:j,name:[I,j].filter(Boolean).join(" "),row:k+2})}return x}function Hm(l){let u=l+1,d="";for(;u;)u--,d=String.fromCharCode(65+u%26)+d,u=Math.floor(u/26);return d}async function lh(l,u){const d=await fetch(l,{headers:{Authorization:"Bearer "+u},cache:"no-store"});if(!d.ok)throw d.status===401?Error("Google session expired. Connect Google again."):d.status===403?Error("Google denied access. Check Sheet access and the Sheets API."):d.status===404?Error("Google could not find this spreadsheet or tab."):Error("Google Sheets request failed ("+d.status+").");return d.json()}async function qw(l,u){var $;const d=Jh(l),h="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(d.id),m=await lh(h+"?fields=sheets(properties(sheetId,title))",u),g=m.sheets||[],_=d.gid===null?g[0]:g.find(U=>U.properties.sheetId===d.gid);if(!_)throw Error("The selected sheet tab was not found.");const b=_.properties.title,x="'"+b.replace(/'/g,"''")+"'",k=await lh(h+"/values/"+encodeURIComponent(x+"!1:1"),u),T=(($=k.values)==null?void 0:$[0])||[],I=Yg(T),j=new URLSearchParams({majorDimension:"COLUMNS"});for(const U of I)j.append("ranges",x+"!"+Hm(U)+"2:"+Hm(U));const G=await lh(h+"/values:batchGet?"+j.toString(),u),B=(G.valueRanges||[]).map(U=>{var N;return((N=U.values)==null?void 0:N[0])||[]});return{rows:Uw(T,B),title:b}}let dc;function $w(){var l,u;return(u=(l=globalThis.google)==null?void 0:l.accounts)!=null&&u.oauth2?Promise.resolve():dc||(dc=new Promise((d,h)=>{const m=document.createElement("script");m.src="https://accounts.google.com/gsi/client",m.async=!0,m.onload=()=>{var g,_;return(_=(g=globalThis.google)==null?void 0:g.accounts)!=null&&_.oauth2?d():h(Error("Google sign-in did not load."))},m.onerror=()=>h(Error("Google sign-in is blocked or unavailable on this network.")),document.head.append(m)}).catch(d=>{throw dc=null,d}),dc)}async function Gw(l,u){if(Jh(l),!/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(String(u||"").trim()))throw Error("Enter a valid Google Cloud Web OAuth client ID.");return await $w(),new Promise((d,h)=>{globalThis.google.accounts.oauth2.initTokenClient({client_id:u.trim(),scope:Hw,callback:async g=>{if(g.error||!g.access_token){h(Error("Google authorization was not completed."));return}try{d(await qw(l,g.access_token))}catch(_){h(_)}},error_callback:()=>h(Error("Google authorization popup was closed or blocked."))}).requestAccessToken({prompt:""})})}const Id=l=>{try{return localStorage.getItem(l)||""}catch{return""}},Od=(l,u)=>{try{return u?localStorage.setItem(l,u):localStorage.removeItem(l),!0}catch{return!1}};function Kw({onRows:l=()=>{}}){const[u,d]=fe.useState(()=>Id(cc)),[h,m]=fe.useState(()=>Id(oh)),[g,_]=fe.useState(u?"Saved Sheet link restored from this browser. Reconnect Google to refresh names and periods.":""),[b,x]=fe.useState(!1);async function k(){try{Jh(u)}catch(I){_(I.message);return}Od(cc,u.trim()),Od(oh,h.trim()),x(!0),_("Opening Google authorization…");try{const I=await Gw(u,h);l(I.rows||[]),_("Sheet loaded: "+I.title+" · "+(I.rows||[]).length+" rows with GitHub usernames. Read-only integration: nothing was synchronized to the database.")}catch(I){_(I.message||"Could not load the Google Sheet.")}finally{x(!1)}}function T(){Od(cc,""),d(""),l([]),_("Saved Sheet link cleared from this browser. Google permissions remain managed in your Google account.")}return c.jsxs("details",{className:"panel admin-sheet-panel",children:[c.jsx("summary",{children:"Google Sheet roster (optional)"}),c.jsx("p",{children:"Use the same private roster connection as the live dashboard. This integration reads names, GitHub usernames, and up to two class periods in your browser only; it does not synchronize or change account records."}),c.jsxs("label",{children:["Google Sheet link",c.jsx("input",{type:"url",value:u,onChange:I=>d(I.target.value),placeholder:"https://docs.google.com/spreadsheets/d/...",autoComplete:"off"})]}),c.jsxs("div",{className:"admin-sheet-actions",children:[c.jsx("button",{type:"button",className:"btn",disabled:b,onClick:k,children:b?"Connecting…":u===Id(cc)&&u?"Reconnect Google & load saved sheet":"Connect Google & load sheet"}),Id(cc)&&c.jsx("button",{type:"button",className:"btn secondary",disabled:b,onClick:T,children:"Forget saved link"})]}),c.jsxs("details",{children:[c.jsx("summary",{children:"One-time Google authorization setup"}),c.jsx("p",{children:"Use the same Google Cloud Web OAuth client configured for the live Playground. The client ID is public configuration, not a secret."}),c.jsxs("label",{children:["Google OAuth client ID",c.jsx("input",{type:"text",value:h,onChange:I=>m(I.target.value),placeholder:"12345-abc.apps.googleusercontent.com",autoComplete:"off"})]}),c.jsx("button",{type:"button",className:"btn secondary",onClick:()=>{Od(oh,h.trim()),_("Google OAuth client ID saved on this browser.")},children:"Save browser configuration"})]}),g&&c.jsx("p",{className:"info-text",role:"status",children:g})]})}const Yw="/playground/integration/teacher-bridge.js";function Vw(){const[l,u]=fe.useState(null),[d,h]=fe.useState("loading"),[m,g]=fe.useState("last"),[_,b]=fe.useState([]),[x,k]=fe.useState(0);fe.useEffect(()=>{let G=!0;return import(Yw).then(B=>B.teacherReadOnlyClient()).then(B=>{G&&(u(B),h(B.status))}).catch(()=>{G&&h("unavailable")}),()=>{G=!1}},[]);const T=$g(l,x),I=Mw(_),j=T.directory.map(G=>{var A;const B=Kg(G.memberships||[]),$=(A=T.sheet)==null?void 0:A.get(G.user_id),N=I.byGithub.get(Gg(G.github_account))||$,E=qg(T,G);return{id:G.user_id,...E,sheetName:(N==null?void 0:N.name)||E.sheetName||"",sections:B.map(W=>W.class_id),memberships:B,periods:Ow((N==null?void 0:N.periods)||[],B),sheetMatched:!!N,kind:G.kind||"student"}});return c.jsxs("div",{className:"main-content teacher-screen admin-screen",children:[c.jsx(Ah,{eyebrow:"Global management · Connected integration",actions:c.jsx(bi,{children:"Teacher/Admin · Read only"}),children:"Admin Dashboard"}),c.jsx("p",{className:"page-subtitle",children:"Connected account management for the current sole teacher/admin account. This integration remains read only; no account records can be changed here."}),d==="loading"?c.jsx("p",{role:"status",children:"Checking access…"}):d!=="ready"?c.jsx("p",{role:"alert",children:d==="signed-out"?"Sign in through the current Playground first.":"Account directory is unavailable or access was denied."}):T.loading?c.jsx("p",{role:"status",children:"Loading account directory…"}):T.error?c.jsx("p",{role:"alert",children:T.error}):c.jsxs(c.Fragment,{children:[c.jsx(Kw,{onRows:b}),c.jsx(Ww,{students:j,sort:m,setSort:g,readOnlyMode:!0,onRefresh:()=>k(G=>G+1),sheetDuplicateCount:I.duplicates.size})]})]})}const Jw={essay:"Think about a time you solved a difficult problem. Explain what you tried first, how you changed your approach, and what you learned. Use specific evidence.","logic-puzzle":"A robot follows this pattern: 2, 6, 12, 20, 30, __. Find the next number. Explain the pattern and show why your answer fits."},Bm={response:"",type:"essay",aiUse:"",aiDetails:""};function Xw({submissions:l,setSubmissions:u}){var ke;const[d,h]=Rn("designlab:journal-section",ll[0].id),m=ll.find(ue=>ue.id===d)||ll[0],g=dh.filter(ue=>ue.sections.includes(m.id)),[_,b]=Rn("designlab:journal-student",dh[0].id),x=g.find(ue=>ue.id===_)||g[0],k=fe.useMemo(()=>Ny(),[]),[T,I]=Rn("designlab:journal-week",k[0]),j=k.includes(T)?T:k[0],[G,B]=Rn("designlab:journal-drafts",{}),[$,U]=fe.useState(""),[N,E]=fe.useState(!1),A=Ey(m.id,x.id,j),W=G[A]||Bm,H=l.filter(ue=>ue.studentId===x.id&&ue.sectionId===m.id&&ue.week===j),se=H.at(-1),Y=W.response.trim()?W.response.trim().split(/\s+/).length:0;function re(ue,Me){B(ee=>({...ee,[A]:{...ee[A]||Bm,[ue]:Me}})),U("Draft saved in this browser.")}function ye(ue){ue.preventDefault();const Me=Ly(W);if(Me){U(Me);return}const ee={id:`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,sectionId:m.id,studentId:x.id,studentName:`${x.first} ${x.last}`,courseId:m.course,week:j,response:W.response.trim(),type:W.type,aiUse:W.aiUse,aiDetails:W.aiDetails.trim(),submittedAt:new Date().toISOString()};u(Se=>[...Se,ee]),U("Demo submission saved locally. Check the Teacher Dashboard → Journals tab to review it.")}return c.jsxs("div",{className:"main-content journal-screen",children:[c.jsx("div",{className:"eyebrow",children:"Your classes · Written work"}),c.jsxs("header",{className:"journal-heading",children:[c.jsxs("div",{children:[c.jsx("h1",{children:"Weekly Journals"}),c.jsx("p",{children:"Essay responses, reflections, and logic puzzles—all in one place."})]}),c.jsxs("span",{className:"chip",children:[c.jsx(ig,{size:14})," Local demo only"]})]}),c.jsxs("section",{className:"journal-card journal-selection","aria-label":"Select a journal",children:[c.jsxs("label",{children:["Class section",c.jsx("select",{value:m.id,onChange:ue=>{h(ue.target.value),U("")},children:ll.map(ue=>{var Me;return c.jsxs("option",{value:ue.id,children:[ue.name," · ",(Me=Cr(ue.course))==null?void 0:Me.label]},ue.id)})})]}),c.jsxs("label",{children:["Preview as student",c.jsx("select",{value:x.id,onChange:ue=>{b(ue.target.value),U("")},children:g.map(ue=>c.jsxs("option",{value:ue.id,children:[ue.first," ",ue.last," (sample)"]},ue.id))})]}),c.jsxs("label",{children:["Journal week",c.jsx("select",{value:j,onChange:ue=>{I(ue.target.value),U("")},children:k.map(ue=>c.jsxs("option",{value:ue,children:["Week of ",fc(ue)]},ue))})]})]}),c.jsxs("section",{className:"journal-card journal-editor-card",children:[c.jsxs("div",{className:"journal-section-heading",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:[(ke=Cr(m.course))==null?void 0:ke.label," · ",m.name]}),c.jsxs("h2",{children:["Journal · Week of ",fc(j)]})]}),c.jsx("span",{className:`journal-status-pill ${se?"submitted":""}`,children:se?"Submitted":"Not submitted"})]}),c.jsx("p",{className:"journal-instructions",children:"This is a fictional prompt for design testing. In production, your teacher would publish the weekly assignment."}),c.jsxs("form",{onSubmit:ye,children:[c.jsxs("label",{children:["Response type",c.jsxs("select",{value:W.type,onChange:ue=>re("type",ue.target.value),children:[c.jsx("option",{value:"essay",children:"Essay or written reflection"}),c.jsx("option",{value:"logic-puzzle",children:"Logic puzzle or reasoning task"})]})]}),c.jsxs("div",{className:"journal-prompt",children:[c.jsx("strong",{children:"Sample prompt"}),c.jsx("p",{children:Jw[W.type]})]}),c.jsx("label",{htmlFor:"journal-answer",children:"Your response"}),c.jsx("textarea",{id:"journal-answer",rows:"13",maxLength:"100000",spellCheck:!0,placeholder:"Write your explanation here. Show steps and reasoning for logic puzzles.",value:W.response,onChange:ue=>re("response",ue.target.value)}),c.jsxs("div",{className:"journal-writing-meta",children:[c.jsxs("span",{children:[Y," words"]}),c.jsxs("span",{children:[c.jsx(Gd,{size:13})," Autosaved in this browser"]})]}),c.jsxs("div",{className:"journal-integrity",children:[c.jsxs("label",{children:["AI-use declaration",c.jsxs("select",{value:W.aiUse,onChange:ue=>re("aiUse",ue.target.value),children:[c.jsx("option",{value:"",children:"Choose one"}),c.jsx("option",{value:"none",children:"I did not use AI-generated content"}),c.jsx("option",{value:"disclosed",children:"I used AI and will explain how"})]})]}),c.jsx("p",{className:"hint",children:"This is a declaration for review, not an automatic grade. Follow your teacher's classroom AI policy."}),W.aiUse==="disclosed"&&c.jsxs("label",{children:["Describe the AI assistance",c.jsx("textarea",{rows:"3",value:W.aiDetails,onChange:ue=>re("aiDetails",ue.target.value),placeholder:"Identify which parts involved AI assistance."})]})]}),c.jsxs("div",{className:"journal-actions",children:[c.jsxs("button",{type:"button",className:"btn",onClick:()=>{U("Draft saved in this browser.")},children:[c.jsx(Gd,{size:15})," Save draft"]}),c.jsxs("button",{type:"submit",className:"btn submit",children:[c.jsx(Lh,{size:15})," Demo submit"]})]}),c.jsx("p",{role:"status",className:"journal-submit-status",children:$})]}),c.jsxs("div",{className:"journal-bottom-row",children:[c.jsx("p",{className:"hint",children:"No real submissions are sent. Each demo submission records a separate copy; drafts remain editable."}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>E(ue=>!ue),children:[c.jsx(Wv,{size:15})," ",N?"Hide history":`Submission history (${H.length})`]})]}),N&&c.jsx("div",{className:"journal-history",children:H.length?H.map(ue=>c.jsxs("details",{className:"journal-history-item",children:[c.jsxs("summary",{children:[c.jsx(vc,{size:16})," Submitted ",new Date(ue.submittedAt).toLocaleString()," · ",ue.type]}),c.jsx("div",{className:"journal-history-answer",children:ue.response})]},ue.id)):c.jsx("p",{className:"muted",children:"No submissions yet for this week."})})]})]})}const Qw=`# Attendance Percentage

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
`,Zw=`# Competition Leaderboard Ranks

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
`,ek=`# Confidence Pool Total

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
`,tk=`# Count Matching Events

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
`,nk=`# Longest Winning Streak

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
`,rk=`# Format a Score Line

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
`,ik=`# Second Largest Distinct Value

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
`,sk=`# Sum Positive Values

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
`,ak=`# Count Pairs With Target Sum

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
`,ok=`# Temperature Alert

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
`,lk=`using System;

public static class Solution {
    public static int AttendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,uk=`public class Solution {
    public static int attendancePercent(int present, int total) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,ck=`export function attendancePercent(present, total) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,dk=`def attendance_percent(present: int, total: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,pk=`using System;

public static class Solution {
    public static int[] CompetitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,hk=`public class Solution {
    public static int[] competitionRanks(int[] scores) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,fk=`export function competitionRanks(scores) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,mk=`def competition_ranks(scores: list[int]) -> list[int]:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,gk=`using System;

public static class Solution {
    public static int ConfidenceTotal(bool[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,yk=`public class Solution {
    public static int confidenceTotal(boolean[] correct, int[] weights) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,vk=`export function confidenceTotal(correct, weights) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,xk=`def confidence_total(correct: list[bool], weights: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,bk=`using System;

public static class Solution {
    public static int CountMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,wk=`public class Solution {
    public static int countMatches(int[] events, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,kk=`export function countMatches(events, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Sk=`def count_matches(events: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,_k=`using System;

public static class Solution {
    public static int LongestWinStreak(bool[] wins) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Ck=`public class Solution {
    public static int longestWinStreak(boolean[] wins) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Tk=`export function longestWinStreak(wins) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,jk=`def longest_win_streak(wins: list[bool]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Nk=`using System;

public static class Solution {
    public static string ScoreLine(string name, int points) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Ek=`public class Solution {
    public static String scoreLine(String name, int points) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Lk=`export function scoreLine(name, points) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Pk=`def score_line(name: str, points: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Ak=`using System;

public static class Solution {
    public static int? SecondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Rk=`public class Solution {
    public static Integer secondLargestDistinct(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Ik=`export function secondLargestDistinct(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Ok=`def second_largest_distinct(numbers: list[int]) -> int | None:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Dk=`using System;

public static class Solution {
    public static int SumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Mk=`public class Solution {
    public static int sumPositives(int[] numbers) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,zk=`export function sumPositives(numbers) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Fk=`def sum_positives(numbers: list[int]) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Wk=`using System;

public static class Solution {
    public static int TargetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,Hk=`public class Solution {
    public static int targetPairs(int[] numbers, int target) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Bk=`export function targetPairs(numbers, target) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Uk=`def target_pairs(numbers: list[int], target: int) -> int:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,qk=`using System;

public static class Solution {
    public static string TemperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new NotImplementedException("Your solution goes here");
    }
}
`,$k=`public class Solution {
    public static String temperatureAlert(int degrees) {
        // TODO: Implement the required behavior.
        throw new UnsupportedOperationException("Your solution goes here");
    }
}
`,Gk=`export function temperatureAlert(degrees) {
  // TODO: Implement the required behavior.
  throw new Error("Your solution goes here");
}
`,Kk=`def temperature_alert(degrees: int) -> str:
    # TODO: Implement the required behavior.
    raise NotImplementedError('Your solution goes here')
`,Yk="attendance-percent",Vk=[{input:[18,20],expected:90},{input:[2,3],expected:66},{input:[0,30],expected:0},{input:[7,7],expected:100}],Jk={challengeId:Yk,cases:Vk},Xk="competition-ranks",Qk=[{input:[[50,50,40,20,40]],expected:[1,1,3,5,3]},{input:[[7,12,9]],expected:[3,1,2]},{input:[[5,5,5]],expected:[1,1,1]},{input:[[]],expected:[]}],Zk={challengeId:Xk,cases:Qk},e1="confidence-total",t1=[{input:[[!0,!1,!0],[20,18,15]],expected:35},{input:[[!1,!1],[5,8]],expected:0},{input:[[],[]],expected:0}],n1={challengeId:e1,cases:t1},r1="count-matches",i1=[{input:[[2,1,2,3,2],2],expected:3},{input:[[],7],expected:0},{input:[[3,4],5],expected:0}],s1={challengeId:r1,cases:i1},a1="longest-win-streak",o1=[{input:[[!0,!0,!1,!0,!0,!0]],expected:3},{input:[[!1,!1]],expected:0},{input:[[]],expected:0},{input:[[!0,!0]],expected:2}],l1={challengeId:a1,cases:o1},u1="score-line",c1=[{input:["Avery",18],expected:"Avery: 18 points"},{input:["Jordan Lee",0],expected:"Jordan Lee: 0 points"},{input:["Mia",-2],expected:"Mia: -2 points"}],d1={challengeId:u1,cases:c1},p1="second-largest-distinct",h1=[{input:[[3,1,3,2]],expected:2},{input:[[5,5]],expected:null},{input:[[-10,-7,-7,-2]],expected:-7},{input:[[1]],expected:null}],f1={challengeId:p1,cases:h1},m1="sum-positives",g1=[{input:[[-3,6,0,2,-1]],expected:8},{input:[[-5,0,-1]],expected:0},{input:[[]],expected:0}],y1={challengeId:m1,cases:g1},v1="target-pairs",x1=[{input:[[1,3,2,2,4],4],expected:2},{input:[[2,2,2],4],expected:3},{input:[[1,2,3],9],expected:0},{input:[[],1],expected:0}],b1={challengeId:v1,cases:x1},w1="temperature-alert",k1=[{input:[32],expected:"Freeze"},{input:[90],expected:"Heat"},{input:[72],expected:"Normal"},{input:[-5],expected:"Freeze"}],S1={challengeId:w1,cases:k1},_1=["python","java","javascript","csharp"],C1=[{id:"temperature-alert",title:"Temperature Alert",summary:"Choose a status label based on a temperature reading.",difficulty:"Very Easy",points:5,tags:["conditionals","comparisons","functions"],prerequisites:["functions","conditionals"],suggestedCourses:["computer-science-1","game-programming","uil"],languages:["python","java","javascript","csharp"],path:"problems/temperature-alert"},{id:"count-matches",title:"Count Matching Events",summary:"Count how often a particular event code appears.",difficulty:"Easy",points:10,tags:["arrays","loops","comparisons"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/count-matches"},{id:"sum-positives",title:"Sum Positive Values",summary:"Add only the positive values in a data set.",difficulty:"Easy",points:10,tags:["arrays","loops","accumulators"],prerequisites:["functions","loops","arrays"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/sum-positives"},{id:"score-line",title:"Format a Score Line",summary:"Format a player score as a clear single line of text.",difficulty:"Easy",points:10,tags:["strings","formatting","functions"],prerequisites:["variables","strings","functions"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/score-line"},{id:"attendance-percent",title:"Attendance Percentage",summary:"Convert an attendance fraction into a whole-number percentage.",difficulty:"Easy",points:10,tags:["arithmetic","integer-division","functions"],prerequisites:["variables","functions","arithmetic"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/attendance-percent"},{id:"longest-win-streak",title:"Longest Winning Streak",summary:"Find the longest consecutive run of winning results.",difficulty:"Medium",points:15,tags:["arrays","loops","state"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/longest-win-streak"},{id:"confidence-total",title:"Confidence Pool Total",summary:"Compute the points earned from predictions.",difficulty:"Medium",points:15,tags:["arrays","loops","parallel-arrays"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/confidence-total"},{id:"second-largest-distinct",title:"Second Largest Distinct Value",summary:"Return the second-highest unique integer in a collection.",difficulty:"Medium",points:20,tags:["arrays","comparisons","distinct-values"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/second-largest-distinct"},{id:"target-pairs",title:"Count Pairs With Target Sum",summary:"Count pairs of positions that add to a target.",difficulty:"Hard",points:25,tags:["arrays","nested-loops","counting"],prerequisites:["functions","loops","arrays","conditionals"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/target-pairs"},{id:"competition-ranks",title:"Competition Leaderboard Ranks",summary:"Assign ranks while handling tied scores and skipped positions.",difficulty:"Hard",points:25,tags:["arrays","sorting","ties"],prerequisites:["functions","loops","arrays","sorting"],suggestedCourses:["computer-science-1","game-programming","mobile-app-dev","uil"],languages:["python","java","javascript","csharp"],path:"problems/competition-ranks"}],Vg={languages:_1,challenges:C1},T1=Object.assign({"../challenge-bank/problems/attendance-percent/problem.md":Qw,"../challenge-bank/problems/competition-ranks/problem.md":Zw,"../challenge-bank/problems/confidence-total/problem.md":ek,"../challenge-bank/problems/count-matches/problem.md":tk,"../challenge-bank/problems/longest-win-streak/problem.md":nk,"../challenge-bank/problems/score-line/problem.md":rk,"../challenge-bank/problems/second-largest-distinct/problem.md":ik,"../challenge-bank/problems/sum-positives/problem.md":sk,"../challenge-bank/problems/target-pairs/problem.md":ak,"../challenge-bank/problems/temperature-alert/problem.md":ok}),j1=Object.assign({"../challenge-bank/problems/attendance-percent/starters/Solution.cs":lk,"../challenge-bank/problems/attendance-percent/starters/Solution.java":uk,"../challenge-bank/problems/attendance-percent/starters/javascript.js":ck,"../challenge-bank/problems/attendance-percent/starters/python.py":dk,"../challenge-bank/problems/competition-ranks/starters/Solution.cs":pk,"../challenge-bank/problems/competition-ranks/starters/Solution.java":hk,"../challenge-bank/problems/competition-ranks/starters/javascript.js":fk,"../challenge-bank/problems/competition-ranks/starters/python.py":mk,"../challenge-bank/problems/confidence-total/starters/Solution.cs":gk,"../challenge-bank/problems/confidence-total/starters/Solution.java":yk,"../challenge-bank/problems/confidence-total/starters/javascript.js":vk,"../challenge-bank/problems/confidence-total/starters/python.py":xk,"../challenge-bank/problems/count-matches/starters/Solution.cs":bk,"../challenge-bank/problems/count-matches/starters/Solution.java":wk,"../challenge-bank/problems/count-matches/starters/javascript.js":kk,"../challenge-bank/problems/count-matches/starters/python.py":Sk,"../challenge-bank/problems/longest-win-streak/starters/Solution.cs":_k,"../challenge-bank/problems/longest-win-streak/starters/Solution.java":Ck,"../challenge-bank/problems/longest-win-streak/starters/javascript.js":Tk,"../challenge-bank/problems/longest-win-streak/starters/python.py":jk,"../challenge-bank/problems/score-line/starters/Solution.cs":Nk,"../challenge-bank/problems/score-line/starters/Solution.java":Ek,"../challenge-bank/problems/score-line/starters/javascript.js":Lk,"../challenge-bank/problems/score-line/starters/python.py":Pk,"../challenge-bank/problems/second-largest-distinct/starters/Solution.cs":Ak,"../challenge-bank/problems/second-largest-distinct/starters/Solution.java":Rk,"../challenge-bank/problems/second-largest-distinct/starters/javascript.js":Ik,"../challenge-bank/problems/second-largest-distinct/starters/python.py":Ok,"../challenge-bank/problems/sum-positives/starters/Solution.cs":Dk,"../challenge-bank/problems/sum-positives/starters/Solution.java":Mk,"../challenge-bank/problems/sum-positives/starters/javascript.js":zk,"../challenge-bank/problems/sum-positives/starters/python.py":Fk,"../challenge-bank/problems/target-pairs/starters/Solution.cs":Wk,"../challenge-bank/problems/target-pairs/starters/Solution.java":Hk,"../challenge-bank/problems/target-pairs/starters/javascript.js":Bk,"../challenge-bank/problems/target-pairs/starters/python.py":Uk,"../challenge-bank/problems/temperature-alert/starters/Solution.cs":qk,"../challenge-bank/problems/temperature-alert/starters/Solution.java":$k,"../challenge-bank/problems/temperature-alert/starters/javascript.js":Gk,"../challenge-bank/problems/temperature-alert/starters/python.py":Kk}),N1=Object.assign({"../challenge-bank/problems/attendance-percent/examples.json":Jk,"../challenge-bank/problems/competition-ranks/examples.json":Zk,"../challenge-bank/problems/confidence-total/examples.json":n1,"../challenge-bank/problems/count-matches/examples.json":s1,"../challenge-bank/problems/longest-win-streak/examples.json":l1,"../challenge-bank/problems/score-line/examples.json":d1,"../challenge-bank/problems/second-largest-distinct/examples.json":f1,"../challenge-bank/problems/sum-positives/examples.json":y1,"../challenge-bank/problems/target-pairs/examples.json":b1,"../challenge-bank/problems/temperature-alert/examples.json":S1}),ap=Vg.challenges,kh=Vg.languages,Jg={python:"Python",java:"Java",javascript:"JavaScript",csharp:"C#"},E1={python:"python.py",java:"Solution.java",javascript:"javascript.js",csharp:"Solution.cs"};function Xg(l){return ap.find(u=>u.id===l)||null}function L1(l){return T1[`../challenge-bank/problems/${l}/problem.md`]??""}function P1(l,u){return j1[`../challenge-bank/problems/${l}/starters/${E1[u]}`]??""}function A1(l){var u;return((u=N1[`../challenge-bank/problems/${l}/examples.json`])==null?void 0:u.cases)??[]}const R1=[...new Set(ap.flatMap(l=>l.tags))].sort((l,u)=>l.localeCompare(u)),I1=["Very Easy","Easy","Medium","Hard"];function O1({query:l="",topic:u="all",difficulty:d="all",course:h="all",language:m="all"}={}){const g=l.trim().toLocaleLowerCase();return ap.filter(_=>(!g||[_.title,_.summary,..._.tags].join(" ").toLowerCase().includes(g))&&(u==="all"||_.tags.includes(u))&&(d==="all"||_.difficulty===d)&&(h==="all"||_.suggestedCourses.includes(h))&&(m==="all"||_.languages.includes(m))).slice().sort((_,b)=>_.title.localeCompare(b.title))}function D1(l,u=""){const d=String(u).toLowerCase();if(d==="lesson"||d==="challenge")return d;const h=String(l||"");return h.startsWith("lesson:")?"lesson":h.startsWith("challenge:")?"challenge":null}function M1({lessons:l=[],challenges:u=[],grades:d=[],completedLessons:h=[],completedChallenges:m=[]}={}){const g={lessons:{available:l.length,completed:0,earned:0,possible:0,graded:0},challenges:{available:u.length,completed:0,earned:0,possible:0,graded:0}},_={lesson:new Set(h),challenge:new Set(m)},b={lesson:new Set(l.map(k=>typeof k=="string"?k:k.id)),challenge:new Set(u.map(k=>typeof k=="string"?k:k.id))},x=new Map;for(const k of d){const T=String(k.activity_id||k.id||""),I=T.match(/^(lesson|challenge):/),j=I?T.slice(I[0].length):T,G=D1(T,k.activity_kind||k.kind)||(b.lesson.has(j)&&!b.challenge.has(j)?"lesson":b.challenge.has(j)&&!b.lesson.has(j)?"challenge":null);if(!G)continue;const B=G+":"+j,$=Number(k.earned??k.points??0),U=Number(k.possible??0);if(!Number.isFinite($)||!Number.isFinite(U))continue;const N=x.get(B);(!N||$>N.earned)&&x.set(B,{kind:G,id:j,earned:$,possible:U})}for(const k of x.values()){const T=g[k.kind==="lesson"?"lessons":"challenges"];T.earned+=k.earned,T.possible+=k.possible,T.graded++,_[k.kind].add(k.id)}return g.lessons.completed=_.lesson.size,g.challenges.completed=_.challenge.size,g}function Um(l,u){var g;const[d,...h]=l.split(":"),m=h.join(":");return d==="lesson"?fo(Cr(u),m):((g=Xg(m))==null?void 0:g.title)||m}function z1({grades:l=[],assignments:u=[],completedLessons:d=[],readOnlyMode:h=!1,weeklyPoints:m=[],accountStatus:g="disabled"}){const[_,b]=fe.useState("all"),x=_==="all"?l:l.filter($=>$.courseId===_),k=ph(x),T=M1({grades:x,completedLessons:_==="all"||_==="computer-science-1"?d:[]}),I=h?_==="all"||_==="computer-science-1"?m:[]:Zy(x),j=I[0],G=os.filter($=>!h||$.id==="computer-science-1").map($=>({...$,...ph(l.filter(U=>U.courseId===$.id))})),B=u.filter($=>_==="all"||$.courseId===_).map($=>({...$,status:Zd($.id,{assignments:u,grades:l,completedLessons:d})})).filter($=>$.status.state==="assigned"||$.status.state==="overdue").sort(($,U)=>$.dueDate.localeCompare(U.dueDate));return c.jsxs("div",{className:"main-content grades-screen",children:[c.jsxs("header",{className:"grades-heading",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Your progress"}),c.jsx("h1",{children:"Grades"}),c.jsx("p",{children:h?"Verified Computer Science I scores and weekly improvements. Assignments are not yet connected here.":"See your earned points, weekly scores, and work still due."})]}),c.jsxs("label",{className:"grades-filter",children:["Course",c.jsxs("select",{value:_,onChange:$=>b($.target.value),children:[c.jsx("option",{value:"all",children:"All courses"}),os.map($=>c.jsx("option",{value:$.id,children:$.label},$.id))]})]})]}),c.jsx("p",{className:"grades-preview-note",children:h?g==="signed-in"?"Verified Computer Science I results from your existing Playground account. Submissions and grading remain in the current Playground.":"Sign in on the current Playground to see your own verified results here. No changes are made from this test build.":"This preview does not display real student grades or assignments. Verified scores remain in the current Playground."}),c.jsx("div",{className:"grades-summary","aria-label":"Separate lesson and challenge progress",children:[["Lessons",T.lessons],["Challenges",T.challenges]].map(([$,U])=>c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(mo,{size:19}),c.jsx("span",{children:$}),c.jsxs("strong",{children:[U.completed," completed"]}),c.jsxs("p",{children:[U.graded," graded · ",U.earned," / ",U.possible," graded points"]})]},$))}),c.jsxs("div",{className:"grades-summary",children:[c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(Lv,{size:19}),c.jsx("span",{children:"Points earned"}),c.jsxs("strong",{children:[k.earned," ",c.jsxs("small",{children:["/ ",k.possible]})]}),c.jsx("p",{children:k.percent===null?"No graded work yet":`${k.percent}% of graded points`})]}),c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(sg,{size:19}),c.jsx("span",{children:"Graded activities"}),c.jsx("strong",{children:k.count}),c.jsx("p",{children:"Combined graded activity count"})]}),c.jsxs("div",{className:"grades-stat surface-card",children:[c.jsx(Ev,{size:19}),c.jsx("span",{children:"Most recent scored week"}),c.jsx("strong",{children:j?h?`+${j.earned}`:`${j.earned} / ${j.possible}`:"—"}),c.jsx("p",{children:j?`Week of ${fc(j.week)}`:"No scores yet"})]})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:h?"Weekly verified point increases":"Weekly scores"}),I.length?c.jsx("div",{className:"grades-weeks",children:I.map($=>c.jsxs("div",{className:"grades-week",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:["Week of ",fc($.week)]}),c.jsxs("small",{children:[$.count," scored ",$.count===1?"activity":"activities"]})]}),c.jsxs("div",{className:"grades-week-score",children:[c.jsx("strong",{children:h?`+${$.earned} pts`:`${$.earned} / ${$.possible} pts`}),!h&&c.jsx("progress",{value:$.earned,max:Math.max($.possible,1),"aria-label":`Week of ${fc($.week)}: ${$.earned} of ${$.possible} points`})]})]},$.week))}):c.jsx("p",{children:"No graded work in this selection."})]}),_==="all"&&c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"By course"}),c.jsx("div",{className:"grades-course-list",children:G.map($=>c.jsxs("div",{className:"grades-course-row","data-course":$.id,children:[c.jsx("span",{className:"grades-course-dot","aria-hidden":"true"}),c.jsx("strong",{children:$.label}),c.jsx("span",{children:$.count?`${$.earned} / ${$.possible} pts`:"No grades yet"})]},$.id))})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"Scored work"}),x.length?c.jsx("div",{className:"grades-entries",children:x.slice().sort(($,U)=>U.gradedAt.localeCompare($.gradedAt)).map($=>{var U;return c.jsxs("div",{className:"grades-entry",children:[c.jsxs("div",{children:[c.jsx("strong",{children:Um($.id,$.courseId)}),c.jsxs("small",{children:[c.jsx(mo,{size:13}),((U=Cr($.courseId))==null?void 0:U.label)||$.courseId," · ",$d($.gradedAt)]})]}),c.jsxs("strong",{children:[$.earned," / ",$.possible," pts"]})]},$.id)})}):c.jsx("p",{children:"No scored lessons or challenges yet."})]}),c.jsxs("section",{className:"grades-panel surface-card",children:[c.jsx("h2",{children:"Still to complete"}),h?c.jsx("p",{children:"Assignment and due-date data will be connected in the next integration stage."}):B.length?c.jsx("div",{className:"grades-entries",children:B.map($=>{var U;return c.jsxs("div",{className:"grades-entry",children:[c.jsxs("div",{children:[c.jsx("strong",{children:Um($.id,$.courseId)}),c.jsx("small",{children:((U=Cr($.courseId))==null?void 0:U.label)||$.courseId})]}),c.jsxs("div",{className:"grades-due-meta",children:[c.jsx("span",{className:`assignment-status ${$.status.state}`,children:$.status.state==="overdue"?"Overdue":"Assigned"}),c.jsxs("small",{children:["Due ",$d($.dueDate)]})]})]},$.id)})}):c.jsx("p",{children:"Nothing outstanding in this selection."})]})]})}function F1({filterCourse:l,onSelect:u,onBrowseCourse:d,grades:h=[],catalog:m=null,pythonOnly:g=!1,graphicalPilot:_=!1,loading:b=!1,error:x=null}){const[k,T]=fe.useState(""),[I,j]=fe.useState("all"),[G,B]=fe.useState("all"),[$,U]=fe.useState("all"),N=l||"all",E=g?(m||[]).filter(Y=>Y.kind!=="lesson"):ap,A=g?_?["python","csharp"]:["python"]:kh,W=g?[...new Set(E.flatMap(Y=>Y.tags))].sort((Y,re)=>Y.localeCompare(re)):R1,H=fe.useMemo(()=>g?yv(E,{query:k,difficulty:I,topic:G,language:$,course:N}):O1({query:k,difficulty:I,topic:G,language:$,course:N}),[k,I,G,$,N,g,m]),se=()=>{T(""),j("all"),B("all"),U("all"),d(null)};return c.jsxs("div",{className:"main-content challenge-bank-screen",children:[c.jsxs("header",{className:"challenge-bank-intro",children:[c.jsxs("div",{className:"eyebrow",children:[c.jsx(tp,{size:15})," Shared programming practice"]}),c.jsx("h1",{children:"Challenge Bank"}),c.jsx("p",{children:g?_?"One shared challenge page: authentic CS1 Python problems and original C# graphical practice.":"One shared challenge page, beginning with authentic Computer Science I Python problems.":"One problem library for every class. Choose Python, Java, JavaScript, or C# when solving—without duplicating problems across courses."}),c.jsxs("div",{className:"challenge-summary",children:[c.jsx("strong",{children:E.length})," ",_?"available challenges":"published challenges"," · ",c.jsx("strong",{children:A.length})," available language",A.length===1?"":"s"," · ",c.jsx("strong",{children:"1"})," shared library"]}),g&&c.jsxs("p",{className:"challenge-python-notice",role:"note",children:[_?"Python challenges support public-example checks. C# graphical practice uses recorded examples only; code execution is not enabled.":Xm," Official submissions and grading remain in the existing workflow."]})]}),c.jsxs("section",{className:"challenge-filters surface-card","aria-label":"Filter challenges",children:[c.jsxs("div",{className:"filter-title",children:[c.jsx(Dv,{size:17}),c.jsx("strong",{children:"Find a challenge"}),c.jsxs("button",{type:"button",className:"filter-clear",onClick:se,children:[c.jsx(rp,{size:14})," Clear filters"]})]}),c.jsxs("div",{className:"challenge-filter-grid",children:[c.jsxs("label",{className:"challenge-search-label",children:["Search",c.jsxs("span",{className:"challenge-search",children:[c.jsx(rg,{size:16}),c.jsx("input",{type:"search",value:k,placeholder:"Problem, skill, or topic",onChange:Y=>T(Y.target.value)})]})]}),c.jsxs("label",{children:["Course view",c.jsxs("select",{value:N,onChange:Y=>d(Y.target.value==="all"?null:Y.target.value),children:[c.jsx("option",{value:"all",children:"All courses"}),os.filter(Y=>g?Y.id==="computer-science-1"||_&&Y.id==="game-programming":Y.id!=="tsi-math").map(Y=>c.jsx("option",{value:Y.id,children:Y.label},Y.id))]})]}),c.jsxs("label",{children:["Difficulty",c.jsxs("select",{value:I,onChange:Y=>j(Y.target.value),children:[c.jsx("option",{value:"all",children:"Any difficulty"}),I1.map(Y=>c.jsx("option",{value:Y,children:Y},Y))]})]}),c.jsxs("label",{children:["Topic",c.jsxs("select",{value:G,onChange:Y=>B(Y.target.value),children:[c.jsx("option",{value:"all",children:"Any topic"}),W.map(Y=>c.jsx("option",{value:Y,children:Y},Y))]})]}),c.jsxs("label",{children:["Language",c.jsxs("select",{value:$,onChange:Y=>U(Y.target.value),children:[c.jsx("option",{value:"all",children:"Any language"}),A.map(Y=>c.jsx("option",{value:Y,children:Jg[Y]},Y))]})]})]}),c.jsx("p",{className:"challenge-filter-note",children:"Course matching is informational. Confirm students have learned the prerequisite skills before assigning problems."})]}),c.jsxs("div",{className:"challenge-results-heading",children:[c.jsxs("h2",{children:["Available challenges ",c.jsxs("span",{children:["(",H.length,")"]})]}),c.jsx("span",{children:"Alphabetical order"})]}),b&&c.jsx("p",{className:"challenge-filter-note",role:"status",children:"Loading the published CS1 Python challenge catalog…"}),x&&g&&c.jsxs("p",{role:"alert",children:["Could not load the published CS1 challenges: ",x,". No demo problems were substituted."]}),H.length?c.jsx("div",{className:"challenge-card-grid",children:H.map(Y=>c.jsxs("a",{className:"challenge-card surface-card",href:Th(Y.id),onClick:re=>{re.button!==0||re.metaKey||re.ctrlKey||re.shiftKey||re.altKey||(re.preventDefault(),u(Y.id))},children:[c.jsxs("div",{className:"challenge-card-top",children:[c.jsx("span",{className:"challenge-level level-"+Y.difficulty.toLowerCase().replace(" ","-"),children:Y.difficulty}),c.jsx("span",{className:"challenge-points",children:Y.source==="signal-relay-pilot"?"Replay practice":zd("challenge:"+Y.id,h)?`${zd("challenge:"+Y.id,h).earned} / ${zd("challenge:"+Y.id,h).possible} pts earned`:g?Y.practiceOnly?"Practice only":`${Y.points} pts · practice only`:`${Y.points} pts available`})]}),c.jsx("h3",{children:Y.title}),c.jsx("p",{children:Y.summary}),Y.contentSource&&c.jsx("small",{children:Y.contentSource.provider}),c.jsx("div",{className:"challenge-tags",children:Y.tags.map(re=>c.jsx("span",{children:re},re))}),c.jsxs("div",{className:"challenge-course-tags",children:[Y.suggestedCourses.slice(0,3).map(re=>{var ye,ke;return c.jsx("span",{title:(ye=Cr(re))==null?void 0:ye.label,children:((ke=Cr(re))==null?void 0:ke.short)||re},re)}),Y.suggestedCourses.length>3&&c.jsxs("span",{children:["+",Y.suggestedCourses.length-3]})]}),c.jsxs("span",{className:"challenge-open",children:["Open challenge ",c.jsx(Fd,{size:16})]})]},Y.id))}):c.jsxs("div",{className:"challenge-empty surface-card",children:[c.jsx("h3",{children:"No matching challenges"}),c.jsx("p",{children:"Try a broader topic or clear the filters."}),c.jsx("button",{className:"btn",onClick:se,children:"Show all challenges"})]}),c.jsx("p",{className:"hint challenge-bottom-note",children:"Choose a problem, work through its examples, and compare your approach. Practice here does not submit code or award verified points."})]})}const W1=(l,u)=>"designlab:challenge-code:"+l+":"+u;function H1({challengeId:l,onBack:u,publishedChallenge:d=null,pythonOnly:h=!1}){const m=h?d:Xg(l),g=h&&(m==null?void 0:m.source)==="published-cs1",[_,b]=Rn("designlab:challenge-language","python"),x=h?"python":kh.includes(_)?_:"python",[k,T]=Rn("designlab:challenge-left-width",420),I=fe.useRef(null),j=fe.useRef(null),[G,B]=fe.useState("solve"),[$,U]=fe.useState(0);if(fe.useEffect(()=>{j.current&&(j.current.scrollTop=0)},[G,$]),!m)return c.jsxs("div",{className:"main-content",children:[c.jsx("h1",{children:"Challenge not found"}),c.jsx("button",{className:"btn",onClick:u,children:"Back to bank"})]});const N=g?m.starter:P1(l,x),E={id:l,title:m.title,language:x,starter:N,kind:"Challenge",starterFolds:m.practiceOnly?m.starterFolds:void 0,challenge:m.summary,points:m.practiceOnly?null:m.points,console:"Run or Check executes published examples in your selected language.",storageKey:m.practiceOnly?"external-practice:python:"+l:g?xv(l):W1(l,x),challengeExamples:g?m.examples:A1(l),publicPythonCases:g,mode:g?"function":void 0,isChallenge:!0,isPublished:g},A=ye=>{if(!I.current)return;const ke=I.current.getBoundingClientRect();T(Math.max(280,Math.min(ke.width-360,ye.clientX-ke.left)))},W=m.practiceOnly?m.introduction:m.skills||"Review the problem requirements, then try a published example.",H=Sg(W),se=m.practiceOnly?uv(m.introduction,m.instructions):H.steps.length?H.steps.map(ye=>H.intro+`

`+ye):[W],Y=Math.min($,Math.max(0,se.length-1)),re=m.practiceOnly?cv(m):g?vv({...m}):L1(l);return c.jsxs("div",{className:"challenge-detail-page",children:[c.jsxs("div",{className:"challenge-breadcrumb",children:[c.jsxs("button",{onClick:u,children:[c.jsx(jh,{size:16})," ",m.kind==="lesson"?"Computer Science I":"Challenge Bank"]}),c.jsx("span",{children:"/"}),c.jsx("span",{children:m.title})]}),c.jsxs("header",{className:"challenge-detail-heading surface-card",children:[c.jsxs("div",{className:"eyebrow",children:[m.kind==="lesson"?"Supplemental Lesson":"Shared challenge"," · ",m.difficulty," · ",m.practiceOnly?"Practice only":m.points+" published points"]}),c.jsx("h1",{children:m.title}),c.jsx("p",{children:m.summary}),c.jsx("p",{children:"Run and Check execute student code using only published examples. No submissions, official points or hidden grading are connected here."}),g&&c.jsxs("p",{className:"challenge-python-notice",role:"note",children:[Xm," ",m.practiceOnly?"This optional activity is not connected to official grading.":"Existing official challenge submissions still use the established GitHub workflow."]}),c.jsxs("div",{className:"challenge-prerequisites",children:[c.jsx("strong",{children:g?"Topics:":"Prerequisites:"}),(g?m.tags:m.prerequisites).map(ye=>c.jsx("span",{children:ye},ye))]}),m.practiceOnly&&m.prerequisites.length>0&&c.jsxs("p",{children:["Recommended prerequisites: ",m.prerequisites.join(", ")]})]}),c.jsxs("div",{className:"challenge-workspace",ref:I,style:{"--challenge-left":k+"px"},children:[c.jsxs("section",{className:"challenge-instructions",children:[c.jsxs("div",{className:"pane-header",children:[c.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(ye=>c.jsx("button",{role:"tab",className:G===ye?"active":"","aria-selected":G===ye,onClick:()=>B(ye),children:ye==="solve"?"Solve":"Learn"},ye))}),c.jsx("span",{className:"challenge-points",children:"Practice only"})]}),c.jsxs("div",{className:"markdown-preview challenge-markdown",role:"tabpanel",ref:j,children:[c.jsx("div",{dangerouslySetInnerHTML:{__html:dl(G==="solve"?re:se[Y])}}),c.jsx(ag,{task:m,showLinks:G==="learn"})]}),G==="learn"&&se.length>1&&c.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[Y>0&&c.jsxs("button",{className:"step-link previous",onClick:()=>U(Y-1),children:[c.jsx(jc,{size:16,"aria-hidden":"true"})," Previous"]}),c.jsxs("span",{children:["Step ",Y+1," of ",se.length]}),Y<se.length-1&&c.jsxs("button",{className:"step-link next",onClick:()=>U(Y+1),children:["Next ",c.jsx(Gr,{size:16,"aria-hidden":"true"})]})]})]}),c.jsx(Nc,{axis:"columns",onDrag:A}),c.jsxs("section",{className:"challenge-editor-panel",children:[c.jsxs("div",{className:"challenge-runtime-toolbar",children:[c.jsxs("label",{className:"challenge-language-selector",children:["Language",g?c.jsx("strong",{children:"Python"}):c.jsx("select",{"aria-label":"Solution language",value:x,onChange:ye=>b(ye.target.value),children:kh.map(ye=>c.jsx("option",{value:ye,children:Jg[ye]},ye))})]}),c.jsx("span",{children:"Live public-example checks"})]}),c.jsx(Ag,{lessonId:"challenge:"+l+":"+x,task:E},l+":"+x)]})]})]})}const Sc="pilot-signal-relay-v1",B1="designlab:signal-relay:draft:v1",qm={LEFT:-1,HOLD:0,RIGHT:1},uh=l=>Number.isInteger(l)&&l>=0&&l<=2;function U1(l){if((l==null?void 0:l.schema)!==1||l.id!==Sc||typeof l.starter!="string"||!l.starter.includes("ChooseMove(")||l.starter.length>1e4||!Array.isArray(l.replays)||l.replays.length!==2)return null;const u=[];for(let d=0;d<2;d++){const h=l.replays[d],m=d===0?"winning":"unsuccessful";if((h==null?void 0:h.id)!==m||h.agent!=="Trusted C# fixture"||h.score!==(d===0?1:0)||!Array.isArray(h.gates)||h.gates.length!==6||!Array.isArray(h.frames)||h.frames.length!==7)return null;const g=[];for(const x of h.gates){if(!uh(x==null?void 0:x.beacon)||!uh(x==null?void 0:x.jammer)||x.beacon===x.jammer)return null;g.push({beacon:x.beacon,jammer:x.jammer})}const _=[];let b=0;for(let x=0;x<7;x++){const k=h.frames[x];if((k==null?void 0:k.turn)!==x||!uh(k.lane)||!Number.isInteger(k.collected))return null;if(x===0){if(k.lane!==1||k.collected!==0||k.move!==null)return null}else if(!Object.hasOwn(qm,k.move)||k.lane!==_[x-1].lane+qm[k.move]||k.lane===g[x-1].jammer||(b+=+(k.lane===g[x-1].beacon),k.collected!==b))return null;_.push({turn:x,lane:k.lane,collected:k.collected,move:k.move})}if(+(b>=4)!==h.score)return null;u.push({id:m,agent:h.agent,score:h.score,gates:g,frames:_})}return{id:Sc,starter:l.starter,replays:u}}async function q1({fetchImpl:l=fetch,signal:u}={}){try{const d=await l("/playground/integration/data/game-programming/signal-relay.json",{signal:u,cache:"no-store"});return d.ok?U1(await d.json()):null}catch{return null}}function $1(l){return l?{id:Sc,title:"Signal Relay",summary:"Guide a drone through three lanes, collect signals, and avoid jammers using C# decisions.",difficulty:"Easy",points:0,practiceOnly:!0,source:"signal-relay-pilot",kind:"challenge",tags:["Conditionals","Game Logic","State"],suggestedCourses:["game-programming"],languages:["csharp"],prerequisites:[],contentSource:{provider:"Original Playground graphical practice"}}:null}const Dd=l=>200+240*l,pc=l=>320+220*l,Md=[{title:"Read the game state",body:"Each turn gives ChooseMove five integers: lane, beacon, jammer, collected, and roundsLeft. Lanes 0, 1 and 2 are shown from top to bottom. Before writing any code, use Next frame on the recorded example to trace those values."},{title:"Make one legal decision",body:"LEFT decreases the lane by one, HOLD keeps the lane, and RIGHT increases the lane by one. Think about the boundary lanes and the jammer before deciding where to move. Return the action as an uppercase string."},{title:"Trace and compare strategies",body:"A safe move is not always a scoring move. Compare both recorded examples. In each frame, identify the target beacon, decide whether it is reachable, and consider the effect on your signal count. What would you change about your strategy?"}];function G1({data:l}){const[u,d]=fe.useState(0),[h,m]=fe.useState(0),[g,_]=fe.useState(!1),b=l.replays[u],x=b.frames[h],k=h===b.frames.length-1;fe.useEffect(()=>{if(!g)return;if(k){_(!1);return}const B=setTimeout(()=>m($=>Math.min($+1,b.frames.length-1)),600);return()=>clearTimeout(B)},[g,h,k,b]);function T(B){_(!1),m(Math.max(0,Math.min(6,B)))}function I(){if(g){_(!1);return}k&&m(0),_(!0)}const j=h>0?b.frames[h-1]:null,G=h>0?b.gates[h-1]:b.gates[0];return c.jsxs("section",{className:"signal-panel signal-replay","aria-label":"Recorded example replay",children:[c.jsxs("div",{className:"signal-headed",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"Verified C# example"}),c.jsx("h2",{children:"Game Replay"})]}),c.jsx("span",{className:"signal-pill",children:"Recorded · not your code"})]}),c.jsxs("label",{className:"signal-example-label",children:["Example ",c.jsxs("select",{"aria-label":"Replay example",value:u,onChange:B=>{_(!1),m(0),d(Number(B.target.value))},children:[c.jsx("option",{value:0,children:"Successful relay"}),c.jsx("option",{value:1,children:"Unsuccessful relay"})]})]}),c.jsx("div",{className:"signal-board-wrap",children:c.jsxs("svg",{className:"signal-board",viewBox:"0 160 1920 780",role:"img","aria-label":"Signal Relay board, turn "+h+", drone in lane "+x.lane,children:[c.jsx("rect",{x:"0",y:"160",width:"1920",height:"780",rx:"60",fill:"#182432"}),[0,1,2].map(B=>c.jsxs("g",{children:[c.jsx("rect",{x:"95",y:pc(B)-70,width:"1700",height:"140",rx:"30",fill:"#294153"}),c.jsxs("text",{x:"100",y:pc(B)-86,fill:"#dbeafe",fontSize:"37",fontWeight:"600",children:["LANE ",B]})]},B)),b.gates.map((B,$)=>c.jsxs("g",{opacity:h>$+1?.64:1,children:[c.jsx("circle",{cx:Dd($+1),cy:pc(B.beacon),r:"38",fill:"#38d9a9"}),c.jsx("rect",{x:Dd($+1)-36,y:pc(B.jammer)-36,width:"72",height:"72",rx:"10",fill:"#ef4444"}),c.jsx("text",{x:Dd($+1),y:"901",fill:"#cbd5e1",fontSize:"34",textAnchor:"middle",children:$+1})]},$)),c.jsx("circle",{"data-testid":"relay-drone",className:"signal-drone",cx:Dd(h),cy:pc(x.lane),r:"58",stroke:"#dbeafe",strokeWidth:"7",fill:"#60a5fa"})]})}),c.jsxs("div",{className:"signal-legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"drone"})," Drone"]}),c.jsxs("span",{children:[c.jsx("i",{className:"beacon"})," Signal"]}),c.jsxs("span",{children:[c.jsx("i",{className:"jammer"})," Jammer"]})]}),c.jsxs("div",{className:"signal-stats","aria-live":"polite",children:[c.jsxs("span",{children:["Turn ",c.jsxs("strong",{"data-testid":"relay-turn",children:[h,"/6"]})]}),c.jsxs("span",{children:["Signals ",c.jsxs("strong",{"data-testid":"relay-signals",children:[x.collected,"/4"]})]}),c.jsx("span",{className:k?b.score?"signal-win":"signal-loss":"",children:k?b.score?"Relay complete":"Not enough signals":"In progress"})]}),c.jsxs("div",{className:"signal-controls",children:[c.jsx("button",{type:"button",className:"btn",title:"Restart replay","aria-label":"Restart replay",onClick:()=>T(0),children:c.jsx(Vv,{size:16})}),c.jsx("button",{type:"button",className:"btn","aria-label":"Previous frame",disabled:h===0,onClick:()=>T(h-1),children:c.jsx(Xv,{size:16})}),c.jsxs("button",{type:"button",className:"btn primary",onClick:I,children:[g?c.jsx(Gv,{size:16}):c.jsx(Kv,{size:16})," ",g?"Pause example":"Play example"]}),c.jsx("button",{type:"button",className:"btn","aria-label":"Next frame",disabled:k,onClick:()=>T(h+1),children:c.jsx(Qv,{size:16})}),c.jsx("input",{type:"range",min:"0",max:"6",step:"1","aria-label":"Replay frame",value:h,onChange:B=>T(Number(B.target.value))})]}),c.jsxs("div",{className:"signal-turn-info",children:[c.jsx("strong",{children:h===0?"Ready for turn 1":"Turn "+h+" decision: "+x.move}),c.jsx("span",{children:h===0?"Starting in lane 1.":"Lane "+j.lane+" → "+x.lane+" · Beacon "+G.beacon+" · Jammer "+G.jammer}),c.jsx("code",{children:h===0?[1,G.beacon,G.jammer,0,6].join(" "):[j.lane,G.beacon,G.jammer,j.collected,7-h].join(" ")}),c.jsx("small",{children:"Input read by the example bot"})]})]})}function K1({data:l,onBack:u}){const[d,h]=fe.useState("solve"),[m,g]=fe.useState(0),[_,b]=Rn(B1,l.starter),x=typeof _=="string"?_:l.starter;return c.jsxs("div",{className:"challenge-detail-page signal-page","data-course":"game-programming",children:[c.jsxs("div",{className:"challenge-breadcrumb",children:[c.jsxs("button",{onClick:u,children:[c.jsx(jh,{size:16})," Challenge Bank"]}),c.jsx("span",{children:"/"}),c.jsx("span",{children:"Signal Relay"})]}),c.jsxs("header",{className:"challenge-detail-heading signal-heading",children:[c.jsx("div",{className:"eyebrow",children:"Game Programming & Design · C# · Practice only"}),c.jsx("h1",{children:"Signal Relay"}),c.jsx("p",{children:"Collect four signals in six turns. Guide the drone with C# conditional logic and avoid the jammers."}),c.jsx("div",{className:"signal-pilot-notice",role:"note",children:"Replay preview: edit and save a local draft, then explore recorded examples. Running your own code and official submissions are not enabled yet."})]}),c.jsxs("div",{className:"signal-workspace",children:[c.jsxs("div",{className:"signal-left",children:[c.jsxs("section",{className:"signal-panel signal-instructions",children:[c.jsxs("div",{className:"pane-header",children:[c.jsx("div",{className:"tabs compact",role:"tablist","aria-label":"Activity views",children:["solve","learn"].map(k=>c.jsx("button",{role:"tab","aria-selected":d===k,className:d===k?"active":"",onClick:()=>h(k),children:k==="solve"?"Solve":"Learn"},k))}),c.jsx("span",{className:"challenge-points",children:"No official points"})]}),c.jsxs("div",{className:"signal-copy",role:"tabpanel",children:[d==="solve"?c.jsxs(c.Fragment,{children:[c.jsx("h2",{children:"Mission"}),c.jsx("p",{children:"Write the ChooseMove method to collect at least four signals without leaving the three lanes or hitting a jammer."}),c.jsx("h3",{children:"Inputs"}),c.jsxs("dl",{children:[c.jsx("dt",{children:"lane"}),c.jsx("dd",{children:"Current lane (0–2)"}),c.jsx("dt",{children:"beacon"}),c.jsx("dd",{children:"Signal lane (0–2)"}),c.jsx("dt",{children:"jammer"}),c.jsx("dd",{children:"Danger lane (0–2)"}),c.jsx("dt",{children:"collected"}),c.jsx("dd",{children:"Signals already collected"}),c.jsx("dt",{children:"roundsLeft"}),c.jsx("dd",{children:"Turns remaining, including this turn"})]}),c.jsx("h3",{children:"Return One Action"}),c.jsxs("div",{className:"signal-moves",children:[c.jsxs("div",{children:[c.jsx("code",{children:"LEFT"}),c.jsx("span",{children:"Lane − 1"})]}),c.jsxs("div",{children:[c.jsx("code",{children:"HOLD"}),c.jsx("span",{children:"Stay"})]}),c.jsxs("div",{children:[c.jsx("code",{children:"RIGHT"}),c.jsx("span",{children:"Lane + 1"})]})]}),c.jsx("p",{children:"Use the recorded replay to trace game state. The Java referee owns the actual rules and score; this preview does not execute your draft."})]}):c.jsxs(c.Fragment,{children:[c.jsx("h2",{children:Md[m].title}),c.jsx("p",{children:Md[m].body}),c.jsxs("nav",{className:"lesson-step-controls","aria-label":"Learning steps",children:[m>0&&c.jsx("button",{className:"step-link previous",onClick:()=>g(k=>k-1),children:"Previous"}),c.jsxs("span",{children:["Step ",m+1," of ",Md.length]}),m<Md.length-1&&c.jsx("button",{className:"step-link next",onClick:()=>g(k=>k+1),children:"Next"})]})]}),c.jsxs("p",{className:"signal-attribution",children:["Original Playground game. Example runs generated with ",c.jsx("a",{href:"https://github.com/CodinGame/codingame-game-engine",target:"_blank",rel:"noreferrer",children:"CodinGame SDK 4.6.0"})," (",c.jsx("a",{href:"https://creativecommons.org/licenses/by-nc/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY-NC 4.0"}),"). Noncommercial educational practice."]})]})]}),c.jsxs("section",{className:"signal-panel signal-editor","aria-label":"C# draft editor",children:[c.jsxs("div",{className:"signal-headed",children:[c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"C#"}),c.jsx("h2",{children:"Bot.cs"})]}),c.jsx("span",{className:"signal-pill",children:"Local draft"})]}),c.jsx("div",{className:"signal-code-box",children:c.jsx($h,{language:"csharp",value:x,onChange:b})}),c.jsxs("div",{className:"signal-editor-controls",children:[c.jsxs("button",{className:"btn",onClick:()=>{(x===l.starter||window.confirm("Reset this local draft to the starter?"))&&b(l.starter)},children:[c.jsx(np,{size:15})," Reset starter"]}),c.jsx("button",{className:"btn primary",disabled:!0,children:"Run your code (not enabled)"}),c.jsx("button",{className:"btn",disabled:!0,children:"Submit (not enabled)"})]}),c.jsx("p",{className:"signal-hint",children:"Your draft stays in this browser. The examples are independent of your edits."})]})]}),c.jsx(G1,{data:l})]})]})}function Y1(){var F;const[l,u]=fe.useState(()=>Ld()),[d,h]=Rn("designlab:course","computer-science-1"),[m,g]=Rn("designlab:theme","dark"),[_,b]=Rn("designlab:course-colors",{}),[x,k]=Rn("designlab:sidebar",!0);Rn("designlab:completed-lessons",[]);const[T,I]=fe.useState({status:"loading",grades:[],weeklyPoints:[]}),j=T.grades,G=[],B=ev([],j),[$,U]=fe.useState({}),[N,E]=fe.useState({}),[A,W]=fe.useState(!0),H=fe.useMemo(()=>os.filter(q=>q.id==="computer-science-1").map(q=>{if(q.id==="computer-science-1")return mv(q,$[q.id]);if(q.id==="test-prep")return q;if(q.id==="capstone")return{...q,units:[],lessons:[],lessonRecords:{},publishedContent:!1,projects:[]};const z=$[q.id];return z?{...q,...z,publishedContent:!0}:{...q,units:[],lessons:[],lessonRecords:{},projects:[],contentLoadingError:N[q.id]||null}}),[$,N]),[se,Y]=fe.useState(null);fe.useEffect(()=>{const q=new AbortController;return q1({signal:q.signal}).then(z=>{q.signal.aborted||Y(z)}),()=>q.abort()},[]);const re=fe.useMemo(()=>{const q=gv($["computer-science-1"]),z=$1(se);return z&&!q.some(Q=>Q.id===z.id)?[...q,z].sort((Q,we)=>Q.title.localeCompare(we.title)):q},[$,se]);fe.useEffect(()=>{let q=!0;return pv().then(z=>{q&&I(z)}).catch(()=>{q&&I({status:"unavailable",grades:[],weeklyPoints:[],message:"Account lookup unavailable. No production records were changed."})}),()=>{q=!1}},[]),fe.useEffect(()=>{const q=new AbortController;let z=!0;const Q=["computer-science-1"];return Promise.all(Q.map(async we=>{try{return{courseId:we,data:we==="computer-science-1"?await fv({signal:q.signal}):await lv(we,{signal:q.signal})}}catch(je){return{courseId:we,error:String((je==null?void 0:je.message)||je)}}})).then(we=>{if(!z)return;const je={},Ue={};for(const Ne of we)Ne.data?je[Ne.courseId]=Ne.data:Ue[Ne.courseId]=Ne.error;U(je),E(Ue),W(!1)}),()=>{z=!1,q.abort()}},[]),fe.useEffect(()=>{u(Ld(window.location.pathname,H,re==null?void 0:re.map(q=>q.id)))},[H,re]),Rn("designlab:students",dh);const[ye,ke]=Rn("designlab:journal-submissions",Py);fe.useEffect(()=>{document.documentElement.dataset.theme=m},[m]),fe.useEffect(()=>{Yy(_,os)},[_]);function ue(q,z){!os.some(Q=>Q.id===q)||!Qd(z)||b(Q=>({...Q&&typeof Q=="object"?Q:{},[q]:z.toUpperCase()}))}function Me(q){b(z=>{const Q={...z&&typeof z=="object"?z:{}};return delete Q[q],Q})}fe.useEffect(()=>{var z;l.page==="course"&&h(l.courseId);const q=l.page==="course"?(z=Cr(l.courseId))==null?void 0:z.label:l.page==="admin"?"Admin Dashboard":l.page==="teacher"?"Teacher Dashboard":l.page==="grades"?"Grades":l.page==="journals"?"Weekly Journals":l.page==="challenges"?"Challenge Bank":l.page==="challenge"?"Coding Challenge":"Your Playgrounds";document.title=`${q||"Playground"} | Ms. Whitby's Playground — React Lab`},[l.page,l.courseId,h]),fe.useEffect(()=>{const q=()=>u(Ld(window.location.pathname,H,re==null?void 0:re.map(z=>z.id)));return window.addEventListener("popstate",q),window.addEventListener("hashchange",q),()=>{window.removeEventListener("popstate",q),window.removeEventListener("hashchange",q)}},[H,re]);const ee=fe.useCallback(q=>{window.location.pathname!==q&&window.history.pushState({},"",q),u(Ld(window.location.pathname,H,re==null?void 0:re.map(z=>z.id))),window.scrollTo({top:0,behavior:"auto"})},[H,re]);function Se(q,z){if(!q)return ee(nu());h(q),ee(yc(q,z))}function R(q,z,Q=null){ee(Qm(q,z,Q))}function te(q){q==="teacher"?ee(_f()):q==="admin"?ee(Sv()):q==="journals"?ee(_v()):q==="grades"?ee(Cv()):q==="challenges"?ee(al()):q==="course"?Se(l.page==="course"?l.courseId:d):ee(nu())}const Z=l.page,O=l.courseId||d;return c.jsxs("div",{className:"app-shell",children:[c.jsx(nx,{sidebarOpen:x,onToggleSidebar:()=>k(!x),onHome:()=>ee(nu()),theme:m,setTheme:g,readOnlyMode:sl,accountLabel:(F=T.user)==null?void 0:F.handle}),c.jsxs("div",{className:ga("app-layout",!x&&"sidebar-closed"),children:[c.jsx(ix,{open:x,page:Z,courseId:O,lessonId:l.page==="course"?l.lessonId:null,setPage:te,openCourse:Se,completedLessons:B,assignments:G,grades:j,availableCourses:H,readOnlyMode:sl,onOpenProject:R}),c.jsxs("main",{className:"main-panel",children:[c.jsxs("section",{className:"cs1-integration-notice",role:"status",children:[c.jsx("strong",{children:"Computer Science I · read-only integration test"}),c.jsx("span",{children:T.status==="loading"?"Checking your existing Playground session…":T.status==="signed-in"?"Signed in as "+T.user.handle+" · Your own verified grades are shown.":T.status==="signed-out"?"Sign in on the current Playground to view your existing results.":T.message||"Could not verify your existing session."}),c.jsx("a",{href:"/playground/",children:"Open current Playground"})]}),["home","course","grades","teacher","admin","challenges","challenge"].includes(Z)?Z==="home"?c.jsx(ux,{availableCourses:H,completedLessons:B,openCourse:Se,openTeacher:()=>ee(_f()),openChallenges:()=>ee(al()),readOnlyMode:sl}):Z==="course"?c.jsx(uw,{courseId:l.courseId,lessonId:l.lessonId,projectId:l.projectId,projectStepId:l.stepId,availableCourses:H,openCourse:Se,openProject:R,openChallenges:q=>ee(al(q)),completedLessons:B,assignments:G,grades:j,readOnlyMode:sl,onToggleLessonComplete:void 0,courseColors:_,onSetCourseColor:ue,onResetCourseColor:Me},l.courseId):Z==="grades"?c.jsx(z1,{grades:j,assignments:G,completedLessons:B,readOnlyMode:sl,weeklyPoints:T.weeklyPoints,accountStatus:T.status}):Z==="challenges"?c.jsx(F1,{grades:j,filterCourse:l.filterCourse,onSelect:q=>ee(Th(q)),onBrowseCourse:q=>ee(al(q)),catalog:re,pythonOnly:sl,graphicalPilot:!!se,loading:A,error:N["computer-science-1"]}):Z==="challenge"?se&&l.challengeId===Sc&&(re!=null&&re.some(q=>q.id===Sc&&q.source==="signal-relay-pilot"))?c.jsx(K1,{data:se,onBack:()=>ee(al())},l.challengeId):c.jsx(H1,{challengeId:l.challengeId,grades:j,onBack:()=>{var q;return ee(((q=re==null?void 0:re.find(z=>z.id===l.challengeId))==null?void 0:q.kind)==="lesson"?yc("computer-science-1"):al())},publishedChallenge:re==null?void 0:re.find(q=>q.id===l.challengeId),pythonOnly:sl},l.challengeId):Z==="journals"?c.jsx(Xw,{submissions:ye,setSubmissions:ke}):Z==="teacher"?c.jsx(Aw,{}):Z==="admin"?c.jsx(Vw,{}):A?c.jsxs("div",{className:"main-content route-not-found",role:"status",children:[c.jsx("h1",{children:"Loading published course materials…"}),c.jsx("p",{children:"The lesson and project links will appear once the course catalogs are loaded."})]}):c.jsxs("div",{className:"main-content route-not-found",children:[c.jsx("div",{className:"eyebrow",children:"Link not found"}),c.jsx("h1",{children:"That playground page doesn't exist."}),c.jsx("p",{children:"Check the link or return to the list of playgrounds."}),c.jsx("button",{className:"btn primary",onClick:()=>ee(nu()),children:"See all playgrounds"})]}):c.jsxs("div",{className:"main-content",children:[c.jsx("h1",{children:"Not enabled in this test build"}),c.jsx("p",{children:"Teacher tools, journals, challenges, and submissions remain in the current Playground until their permissions and data are integrated."}),c.jsx("a",{href:"/playground/",children:"Return to current Playground"})]})]})]}),c.jsx(sx,{})]})}Cy.createRoot(document.getElementById("root")).render(c.jsx(xy.StrictMode,{children:c.jsx(Y1,{})}));
