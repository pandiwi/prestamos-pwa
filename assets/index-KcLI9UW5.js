(function(){const N=document.createElement("link").relList;if(N&&N.supports&&N.supports("modulepreload"))return;for(const L of document.querySelectorAll('link[rel="modulepreload"]'))U(L);new MutationObserver(L=>{for(const b of L)if(b.type==="childList")for(const ne of b.addedNodes)ne.tagName==="LINK"&&ne.rel==="modulepreload"&&U(ne)}).observe(document,{childList:!0,subtree:!0});function f(L){const b={};return L.integrity&&(b.integrity=L.integrity),L.referrerPolicy&&(b.referrerPolicy=L.referrerPolicy),L.crossOrigin==="use-credentials"?b.credentials="include":L.crossOrigin==="anonymous"?b.credentials="omit":b.credentials="same-origin",b}function U(L){if(L.ep)return;L.ep=!0;const b=f(L);fetch(L.href,b)}})();function ec(g){return g&&g.__esModule&&Object.prototype.hasOwnProperty.call(g,"default")?g.default:g}var Fs={exports:{}},Pr={},As={exports:{}},te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uu;function tf(){if(Uu)return te;Uu=1;var g=Symbol.for("react.element"),N=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),ne=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),q=Symbol.iterator;function X(d){return d===null||typeof d!="object"?null:(d=q&&d[q]||d["@@iterator"],typeof d=="function"?d:null)}var pe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ke=Object.assign,J={};function H(d,x,Y){this.props=d,this.context=x,this.refs=J,this.updater=Y||pe}H.prototype.isReactComponent={},H.prototype.setState=function(d,x){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,x,"setState")},H.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function we(){}we.prototype=H.prototype;function De(d,x,Y){this.props=d,this.context=x,this.refs=J,this.updater=Y||pe}var Ee=De.prototype=new we;Ee.constructor=De,ke(Ee,H.prototype),Ee.isPureReactComponent=!0;var me=Array.isArray,Le=Object.prototype.hasOwnProperty,ge={current:null},Se={key:!0,ref:!0,__self:!0,__source:!0};function ce(d,x,Y){var G,le={},m=null,S=null;if(x!=null)for(G in x.ref!==void 0&&(S=x.ref),x.key!==void 0&&(m=""+x.key),x)Le.call(x,G)&&!Se.hasOwnProperty(G)&&(le[G]=x[G]);var j=arguments.length-2;if(j===1)le.children=Y;else if(1<j){for(var O=Array(j),ee=0;ee<j;ee++)O[ee]=arguments[ee+2];le.children=O}if(d&&d.defaultProps)for(G in j=d.defaultProps,j)le[G]===void 0&&(le[G]=j[G]);return{$$typeof:g,type:d,key:m,ref:S,props:le,_owner:ge.current}}function oe(d,x){return{$$typeof:g,type:d.type,key:x,ref:d.ref,props:d.props,_owner:d._owner}}function I(d){return typeof d=="object"&&d!==null&&d.$$typeof===g}function re(d){var x={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(Y){return x[Y]})}var Ue=/\/+/g;function xe(d,x){return typeof d=="object"&&d!==null&&d.key!=null?re(""+d.key):x.toString(36)}function Oe(d,x,Y,G,le){var m=typeof d;(m==="undefined"||m==="boolean")&&(d=null);var S=!1;if(d===null)S=!0;else switch(m){case"string":case"number":S=!0;break;case"object":switch(d.$$typeof){case g:case N:S=!0}}if(S)return S=d,le=le(S),d=G===""?"."+xe(S,0):G,me(le)?(Y="",d!=null&&(Y=d.replace(Ue,"$&/")+"/"),Oe(le,x,Y,"",function(ee){return ee})):le!=null&&(I(le)&&(le=oe(le,Y+(!le.key||S&&S.key===le.key?"":(""+le.key).replace(Ue,"$&/")+"/")+d)),x.push(le)),1;if(S=0,G=G===""?".":G+":",me(d))for(var j=0;j<d.length;j++){m=d[j];var O=G+xe(m,j);S+=Oe(m,x,Y,O,le)}else if(O=X(d),typeof O=="function")for(d=O.call(d),j=0;!(m=d.next()).done;)m=m.value,O=G+xe(m,j++),S+=Oe(m,x,Y,O,le);else if(m==="object")throw x=String(d),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.");return S}function Ye(d,x,Y){if(d==null)return d;var G=[],le=0;return Oe(d,G,"","",function(m){return x.call(Y,m,le++)}),G}function Q(d){if(d._status===-1){var x=d._result;x=x(),x.then(function(Y){(d._status===0||d._status===-1)&&(d._status=1,d._result=Y)},function(Y){(d._status===0||d._status===-1)&&(d._status=2,d._result=Y)}),d._status===-1&&(d._status=0,d._result=x)}if(d._status===1)return d._result.default;throw d._result}var ae={current:null},E={transition:null},F={ReactCurrentDispatcher:ae,ReactCurrentBatchConfig:E,ReactCurrentOwner:ge};function _(){throw Error("act(...) is not supported in production builds of React.")}return te.Children={map:Ye,forEach:function(d,x,Y){Ye(d,function(){x.apply(this,arguments)},Y)},count:function(d){var x=0;return Ye(d,function(){x++}),x},toArray:function(d){return Ye(d,function(x){return x})||[]},only:function(d){if(!I(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},te.Component=H,te.Fragment=f,te.Profiler=L,te.PureComponent=De,te.StrictMode=U,te.Suspense=D,te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,te.act=_,te.cloneElement=function(d,x,Y){if(d==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+d+".");var G=ke({},d.props),le=d.key,m=d.ref,S=d._owner;if(x!=null){if(x.ref!==void 0&&(m=x.ref,S=ge.current),x.key!==void 0&&(le=""+x.key),d.type&&d.type.defaultProps)var j=d.type.defaultProps;for(O in x)Le.call(x,O)&&!Se.hasOwnProperty(O)&&(G[O]=x[O]===void 0&&j!==void 0?j[O]:x[O])}var O=arguments.length-2;if(O===1)G.children=Y;else if(1<O){j=Array(O);for(var ee=0;ee<O;ee++)j[ee]=arguments[ee+2];G.children=j}return{$$typeof:g,type:d.type,key:le,ref:m,props:G,_owner:S}},te.createContext=function(d){return d={$$typeof:ne,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},d.Provider={$$typeof:b,_context:d},d.Consumer=d},te.createElement=ce,te.createFactory=function(d){var x=ce.bind(null,d);return x.type=d,x},te.createRef=function(){return{current:null}},te.forwardRef=function(d){return{$$typeof:K,render:d}},te.isValidElement=I,te.lazy=function(d){return{$$typeof:Z,_payload:{_status:-1,_result:d},_init:Q}},te.memo=function(d,x){return{$$typeof:$,type:d,compare:x===void 0?null:x}},te.startTransition=function(d){var x=E.transition;E.transition={};try{d()}finally{E.transition=x}},te.unstable_act=_,te.useCallback=function(d,x){return ae.current.useCallback(d,x)},te.useContext=function(d){return ae.current.useContext(d)},te.useDebugValue=function(){},te.useDeferredValue=function(d){return ae.current.useDeferredValue(d)},te.useEffect=function(d,x){return ae.current.useEffect(d,x)},te.useId=function(){return ae.current.useId()},te.useImperativeHandle=function(d,x,Y){return ae.current.useImperativeHandle(d,x,Y)},te.useInsertionEffect=function(d,x){return ae.current.useInsertionEffect(d,x)},te.useLayoutEffect=function(d,x){return ae.current.useLayoutEffect(d,x)},te.useMemo=function(d,x){return ae.current.useMemo(d,x)},te.useReducer=function(d,x,Y){return ae.current.useReducer(d,x,Y)},te.useRef=function(d){return ae.current.useRef(d)},te.useState=function(d){return ae.current.useState(d)},te.useSyncExternalStore=function(d,x,Y){return ae.current.useSyncExternalStore(d,x,Y)},te.useTransition=function(){return ae.current.useTransition()},te.version="18.3.1",te}var $u;function bs(){return $u||($u=1,As.exports=tf()),As.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bu;function nf(){if(Bu)return Pr;Bu=1;var g=bs(),N=Symbol.for("react.element"),f=Symbol.for("react.fragment"),U=Object.prototype.hasOwnProperty,L=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,b={key:!0,ref:!0,__self:!0,__source:!0};function ne(K,D,$){var Z,q={},X=null,pe=null;$!==void 0&&(X=""+$),D.key!==void 0&&(X=""+D.key),D.ref!==void 0&&(pe=D.ref);for(Z in D)U.call(D,Z)&&!b.hasOwnProperty(Z)&&(q[Z]=D[Z]);if(K&&K.defaultProps)for(Z in D=K.defaultProps,D)q[Z]===void 0&&(q[Z]=D[Z]);return{$$typeof:N,type:K,key:X,ref:pe,props:q,_owner:L.current}}return Pr.Fragment=f,Pr.jsx=ne,Pr.jsxs=ne,Pr}var Vu;function rf(){return Vu||(Vu=1,Fs.exports=nf()),Fs.exports}var i=rf(),A=bs();const lf=ec(A);var Ul={},Us={exports:{}},tt={},$s={exports:{}},Bs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bu;function of(){return bu||(bu=1,(function(g){function N(E,F){var _=E.length;E.push(F);e:for(;0<_;){var d=_-1>>>1,x=E[d];if(0<L(x,F))E[d]=F,E[_]=x,_=d;else break e}}function f(E){return E.length===0?null:E[0]}function U(E){if(E.length===0)return null;var F=E[0],_=E.pop();if(_!==F){E[0]=_;e:for(var d=0,x=E.length,Y=x>>>1;d<Y;){var G=2*(d+1)-1,le=E[G],m=G+1,S=E[m];if(0>L(le,_))m<x&&0>L(S,le)?(E[d]=S,E[m]=_,d=m):(E[d]=le,E[G]=_,d=G);else if(m<x&&0>L(S,_))E[d]=S,E[m]=_,d=m;else break e}}return F}function L(E,F){var _=E.sortIndex-F.sortIndex;return _!==0?_:E.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var b=performance;g.unstable_now=function(){return b.now()}}else{var ne=Date,K=ne.now();g.unstable_now=function(){return ne.now()-K}}var D=[],$=[],Z=1,q=null,X=3,pe=!1,ke=!1,J=!1,H=typeof setTimeout=="function"?setTimeout:null,we=typeof clearTimeout=="function"?clearTimeout:null,De=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ee(E){for(var F=f($);F!==null;){if(F.callback===null)U($);else if(F.startTime<=E)U($),F.sortIndex=F.expirationTime,N(D,F);else break;F=f($)}}function me(E){if(J=!1,Ee(E),!ke)if(f(D)!==null)ke=!0,Q(Le);else{var F=f($);F!==null&&ae(me,F.startTime-E)}}function Le(E,F){ke=!1,J&&(J=!1,we(ce),ce=-1),pe=!0;var _=X;try{for(Ee(F),q=f(D);q!==null&&(!(q.expirationTime>F)||E&&!re());){var d=q.callback;if(typeof d=="function"){q.callback=null,X=q.priorityLevel;var x=d(q.expirationTime<=F);F=g.unstable_now(),typeof x=="function"?q.callback=x:q===f(D)&&U(D),Ee(F)}else U(D);q=f(D)}if(q!==null)var Y=!0;else{var G=f($);G!==null&&ae(me,G.startTime-F),Y=!1}return Y}finally{q=null,X=_,pe=!1}}var ge=!1,Se=null,ce=-1,oe=5,I=-1;function re(){return!(g.unstable_now()-I<oe)}function Ue(){if(Se!==null){var E=g.unstable_now();I=E;var F=!0;try{F=Se(!0,E)}finally{F?xe():(ge=!1,Se=null)}}else ge=!1}var xe;if(typeof De=="function")xe=function(){De(Ue)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,Ye=Oe.port2;Oe.port1.onmessage=Ue,xe=function(){Ye.postMessage(null)}}else xe=function(){H(Ue,0)};function Q(E){Se=E,ge||(ge=!0,xe())}function ae(E,F){ce=H(function(){E(g.unstable_now())},F)}g.unstable_IdlePriority=5,g.unstable_ImmediatePriority=1,g.unstable_LowPriority=4,g.unstable_NormalPriority=3,g.unstable_Profiling=null,g.unstable_UserBlockingPriority=2,g.unstable_cancelCallback=function(E){E.callback=null},g.unstable_continueExecution=function(){ke||pe||(ke=!0,Q(Le))},g.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<E?Math.floor(1e3/E):5},g.unstable_getCurrentPriorityLevel=function(){return X},g.unstable_getFirstCallbackNode=function(){return f(D)},g.unstable_next=function(E){switch(X){case 1:case 2:case 3:var F=3;break;default:F=X}var _=X;X=F;try{return E()}finally{X=_}},g.unstable_pauseExecution=function(){},g.unstable_requestPaint=function(){},g.unstable_runWithPriority=function(E,F){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var _=X;X=E;try{return F()}finally{X=_}},g.unstable_scheduleCallback=function(E,F,_){var d=g.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?d+_:d):_=d,E){case 1:var x=-1;break;case 2:x=250;break;case 5:x=1073741823;break;case 4:x=1e4;break;default:x=5e3}return x=_+x,E={id:Z++,callback:F,priorityLevel:E,startTime:_,expirationTime:x,sortIndex:-1},_>d?(E.sortIndex=_,N($,E),f(D)===null&&E===f($)&&(J?(we(ce),ce=-1):J=!0,ae(me,_-d))):(E.sortIndex=x,N(D,E),ke||pe||(ke=!0,Q(Le))),E},g.unstable_shouldYield=re,g.unstable_wrapCallback=function(E){var F=X;return function(){var _=X;X=F;try{return E.apply(this,arguments)}finally{X=_}}}})(Bs)),Bs}var Hu;function sf(){return Hu||(Hu=1,$s.exports=of()),$s.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wu;function af(){if(Wu)return tt;Wu=1;var g=bs(),N=sf();function f(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var U=new Set,L={};function b(e,t){ne(e,t),ne(e+"Capture",t)}function ne(e,t){for(L[e]=t,e=0;e<t.length;e++)U.add(t[e])}var K=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),D=Object.prototype.hasOwnProperty,$=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Z={},q={};function X(e){return D.call(q,e)?!0:D.call(Z,e)?!1:$.test(e)?q[e]=!0:(Z[e]=!0,!1)}function pe(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ke(e,t,n,r){if(t===null||typeof t>"u"||pe(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function J(e,t,n,r,l,o,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s}var H={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){H[e]=new J(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];H[t]=new J(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){H[e]=new J(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){H[e]=new J(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){H[e]=new J(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){H[e]=new J(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){H[e]=new J(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){H[e]=new J(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){H[e]=new J(e,5,!1,e.toLowerCase(),null,!1,!1)});var we=/[\-:]([a-z])/g;function De(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(we,De);H[t]=new J(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(we,De);H[t]=new J(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(we,De);H[t]=new J(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){H[e]=new J(e,1,!1,e.toLowerCase(),null,!1,!1)}),H.xlinkHref=new J("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){H[e]=new J(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ee(e,t,n,r){var l=H.hasOwnProperty(t)?H[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(ke(t,n,l,r)&&(n=null),r||l===null?X(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var me=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Le=Symbol.for("react.element"),ge=Symbol.for("react.portal"),Se=Symbol.for("react.fragment"),ce=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),re=Symbol.for("react.context"),Ue=Symbol.for("react.forward_ref"),xe=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),Ye=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),ae=Symbol.for("react.offscreen"),E=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=E&&e[E]||e["@@iterator"],typeof e=="function"?e:null)}var _=Object.assign,d;function x(e){if(d===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);d=t&&t[1]||""}return`
`+d+e}var Y=!1;function G(e,t){if(!e||Y)return"";Y=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(v){var r=v}Reflect.construct(e,[],t)}else{try{t.call()}catch(v){r=v}e.call(t.prototype)}else{try{throw Error()}catch(v){r=v}e()}}catch(v){if(v&&r&&typeof v.stack=="string"){for(var l=v.stack.split(`
`),o=r.stack.split(`
`),s=l.length-1,a=o.length-1;1<=s&&0<=a&&l[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(l[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||l[s]!==o[a]){var u=`
`+l[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=a);break}}}finally{Y=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?x(e):""}function le(e){switch(e.tag){case 5:return x(e.type);case 16:return x("Lazy");case 13:return x("Suspense");case 19:return x("SuspenseList");case 0:case 2:case 15:return e=G(e.type,!1),e;case 11:return e=G(e.type.render,!1),e;case 1:return e=G(e.type,!0),e;default:return""}}function m(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Se:return"Fragment";case ge:return"Portal";case oe:return"Profiler";case ce:return"StrictMode";case xe:return"Suspense";case Oe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case re:return(e.displayName||"Context")+".Consumer";case I:return(e._context.displayName||"Context")+".Provider";case Ue:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ye:return t=e.displayName||null,t!==null?t:m(e.type)||"Memo";case Q:t=e._payload,e=e._init;try{return m(e(t))}catch{}}return null}function S(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return m(t);case 8:return t===ce?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function j(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function O(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ee(e){var t=O(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ve(e){e._valueTracker||(e._valueTracker=ee(e))}function it(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=O(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Jt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Vn(e,t){var n=t.checked;return _({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Qs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=j(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ys(e,t){t=t.checked,t!=null&&Ee(e,"checked",t,!1)}function Hl(e,t){Ys(e,t);var n=j(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Wl(e,t.type,n):t.hasOwnProperty("defaultValue")&&Wl(e,t.type,j(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ks(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Wl(e,t,n){(t!=="number"||Jt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var bn=Array.isArray;function mn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+j(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Ql(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(f(91));return _({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Xs(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(f(92));if(bn(n)){if(1<n.length)throw Error(f(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:j(n)}}function Gs(e,t){var n=j(t.value),r=j(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Zs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function qs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Yl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?qs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Lr,Js=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Lr=Lr||document.createElement("div"),Lr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Hn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},oc=["Webkit","ms","Moz","O"];Object.keys(Wn).forEach(function(e){oc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Wn[t]=Wn[e]})});function ei(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Wn.hasOwnProperty(e)&&Wn[e]?(""+t).trim():t+"px"}function ti(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=ei(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var sc=_({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Kl(e,t){if(t){if(sc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(f(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(f(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(f(61))}if(t.style!=null&&typeof t.style!="object")throw Error(f(62))}}function Xl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gl=null;function Zl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ql=null,hn=null,vn=null;function ni(e){if(e=pr(e)){if(typeof ql!="function")throw Error(f(280));var t=e.stateNode;t&&(t=el(t),ql(e.stateNode,e.type,t))}}function ri(e){hn?vn?vn.push(e):vn=[e]:hn=e}function li(){if(hn){var e=hn,t=vn;if(vn=hn=null,ni(e),t)for(e=0;e<t.length;e++)ni(t[e])}}function oi(e,t){return e(t)}function si(){}var Jl=!1;function ii(e,t,n){if(Jl)return e(t,n);Jl=!0;try{return oi(e,t,n)}finally{Jl=!1,(hn!==null||vn!==null)&&(si(),li())}}function Qn(e,t){var n=e.stateNode;if(n===null)return null;var r=el(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(f(231,t,typeof n));return n}var eo=!1;if(K)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){eo=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{eo=!1}function ic(e,t,n,r,l,o,s,a,u){var v=Array.prototype.slice.call(arguments,3);try{t.apply(n,v)}catch(k){this.onError(k)}}var Kn=!1,Tr=null,Rr=!1,to=null,ac={onError:function(e){Kn=!0,Tr=e}};function uc(e,t,n,r,l,o,s,a,u){Kn=!1,Tr=null,ic.apply(ac,arguments)}function cc(e,t,n,r,l,o,s,a,u){if(uc.apply(this,arguments),Kn){if(Kn){var v=Tr;Kn=!1,Tr=null}else throw Error(f(198));Rr||(Rr=!0,to=v)}}function en(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ai(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ui(e){if(en(e)!==e)throw Error(f(188))}function dc(e){var t=e.alternate;if(!t){if(t=en(e),t===null)throw Error(f(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return ui(l),e;if(o===r)return ui(l),t;o=o.sibling}throw Error(f(188))}if(n.return!==r.return)n=l,r=o;else{for(var s=!1,a=l.child;a;){if(a===n){s=!0,n=l,r=o;break}if(a===r){s=!0,r=l,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,r=l;break}if(a===r){s=!0,r=o,n=l;break}a=a.sibling}if(!s)throw Error(f(189))}}if(n.alternate!==r)throw Error(f(190))}if(n.tag!==3)throw Error(f(188));return n.stateNode.current===n?e:t}function ci(e){return e=dc(e),e!==null?di(e):null}function di(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=di(e);if(t!==null)return t;e=e.sibling}return null}var fi=N.unstable_scheduleCallback,pi=N.unstable_cancelCallback,fc=N.unstable_shouldYield,pc=N.unstable_requestPaint,_e=N.unstable_now,mc=N.unstable_getCurrentPriorityLevel,no=N.unstable_ImmediatePriority,mi=N.unstable_UserBlockingPriority,Dr=N.unstable_NormalPriority,hc=N.unstable_LowPriority,hi=N.unstable_IdlePriority,Or=null,wt=null;function vc(e){if(wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(Or,e,void 0,(e.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:yc,gc=Math.log,xc=Math.LN2;function yc(e){return e>>>=0,e===0?32:31-(gc(e)/xc|0)|0}var Ir=64,Fr=4194304;function Xn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ar(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;if(s!==0){var a=s&~l;a!==0?r=Xn(a):(o&=s,o!==0&&(r=Xn(o)))}else s=n&~l,s!==0?r=Xn(s):o!==0&&(r=Xn(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-mt(t),l=1<<n,r|=e[n],t&=~l;return r}function kc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-mt(o),a=1<<s,u=l[s];u===-1?((a&n)===0||(a&r)!==0)&&(l[s]=kc(a,t)):u<=t&&(e.expiredLanes|=a),o&=~a}}function ro(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function vi(){var e=Ir;return Ir<<=1,(Ir&4194240)===0&&(Ir=64),e}function lo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-mt(t),e[t]=n}function Sc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-mt(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function oo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-mt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var ue=0;function gi(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var xi,so,yi,ki,wi,io=!1,Ur=[],Dt=null,Ot=null,It=null,Zn=new Map,qn=new Map,Ft=[],Nc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Si(e,t){switch(e){case"focusin":case"focusout":Dt=null;break;case"dragenter":case"dragleave":Ot=null;break;case"mouseover":case"mouseout":It=null;break;case"pointerover":case"pointerout":Zn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":qn.delete(t.pointerId)}}function Jn(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=pr(t),t!==null&&so(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function jc(e,t,n,r,l){switch(t){case"focusin":return Dt=Jn(Dt,e,t,n,r,l),!0;case"dragenter":return Ot=Jn(Ot,e,t,n,r,l),!0;case"mouseover":return It=Jn(It,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return Zn.set(o,Jn(Zn.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,qn.set(o,Jn(qn.get(o)||null,e,t,n,r,l)),!0}return!1}function Ni(e){var t=tn(e.target);if(t!==null){var n=en(t);if(n!==null){if(t=n.tag,t===13){if(t=ai(n),t!==null){e.blockedOn=t,wi(e.priority,function(){yi(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $r(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=uo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Gl=r,n.target.dispatchEvent(r),Gl=null}else return t=pr(n),t!==null&&so(t),e.blockedOn=n,!1;t.shift()}return!0}function ji(e,t,n){$r(e)&&n.delete(t)}function Cc(){io=!1,Dt!==null&&$r(Dt)&&(Dt=null),Ot!==null&&$r(Ot)&&(Ot=null),It!==null&&$r(It)&&(It=null),Zn.forEach(ji),qn.forEach(ji)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,io||(io=!0,N.unstable_scheduleCallback(N.unstable_NormalPriority,Cc)))}function tr(e){function t(l){return er(l,e)}if(0<Ur.length){er(Ur[0],e);for(var n=1;n<Ur.length;n++){var r=Ur[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Dt!==null&&er(Dt,e),Ot!==null&&er(Ot,e),It!==null&&er(It,e),Zn.forEach(t),qn.forEach(t),n=0;n<Ft.length;n++)r=Ft[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ft.length&&(n=Ft[0],n.blockedOn===null);)Ni(n),n.blockedOn===null&&Ft.shift()}var gn=me.ReactCurrentBatchConfig,Br=!0;function Ec(e,t,n,r){var l=ue,o=gn.transition;gn.transition=null;try{ue=1,ao(e,t,n,r)}finally{ue=l,gn.transition=o}}function _c(e,t,n,r){var l=ue,o=gn.transition;gn.transition=null;try{ue=4,ao(e,t,n,r)}finally{ue=l,gn.transition=o}}function ao(e,t,n,r){if(Br){var l=uo(e,t,n,r);if(l===null)_o(e,t,r,Vr,n),Si(e,r);else if(jc(l,e,t,n,r))r.stopPropagation();else if(Si(e,r),t&4&&-1<Nc.indexOf(e)){for(;l!==null;){var o=pr(l);if(o!==null&&xi(o),o=uo(e,t,n,r),o===null&&_o(e,t,r,Vr,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else _o(e,t,r,null,n)}}var Vr=null;function uo(e,t,n,r){if(Vr=null,e=Zl(r),e=tn(e),e!==null)if(t=en(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ai(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Vr=e,null}function Ci(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mc()){case no:return 1;case mi:return 4;case Dr:case hc:return 16;case hi:return 536870912;default:return 16}default:return 16}}var At=null,co=null,br=null;function Ei(){if(br)return br;var e,t=co,n=t.length,r,l="value"in At?At.value:At.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===l[o-r];r++);return br=l.slice(e,1<r?1-r:void 0)}function Hr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wr(){return!0}function _i(){return!1}function nt(e){function t(n,r,l,o,s){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Wr:_i,this.isPropagationStopped=_i,this}return _(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Wr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Wr)},persist:function(){},isPersistent:Wr}),t}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fo=nt(xn),nr=_({},xn,{view:0,detail:0}),Pc=nt(nr),po,mo,rr,Qr=_({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==rr&&(rr&&e.type==="mousemove"?(po=e.screenX-rr.screenX,mo=e.screenY-rr.screenY):mo=po=0,rr=e),po)},movementY:function(e){return"movementY"in e?e.movementY:mo}}),Pi=nt(Qr),zc=_({},Qr,{dataTransfer:0}),Mc=nt(zc),Lc=_({},nr,{relatedTarget:0}),ho=nt(Lc),Tc=_({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),Rc=nt(Tc),Dc=_({},xn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Oc=nt(Dc),Ic=_({},xn,{data:0}),zi=nt(Ic),Fc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ac={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Uc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $c(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Uc[e])?!!t[e]:!1}function vo(){return $c}var Bc=_({},nr,{key:function(e){if(e.key){var t=Fc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Hr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ac[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vo,charCode:function(e){return e.type==="keypress"?Hr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vc=nt(Bc),bc=_({},Qr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mi=nt(bc),Hc=_({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vo}),Wc=nt(Hc),Qc=_({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yc=nt(Qc),Kc=_({},Qr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xc=nt(Kc),Gc=[9,13,27,32],go=K&&"CompositionEvent"in window,lr=null;K&&"documentMode"in document&&(lr=document.documentMode);var Zc=K&&"TextEvent"in window&&!lr,Li=K&&(!go||lr&&8<lr&&11>=lr),Ti=" ",Ri=!1;function Di(e,t){switch(e){case"keyup":return Gc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Oi(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yn=!1;function qc(e,t){switch(e){case"compositionend":return Oi(t);case"keypress":return t.which!==32?null:(Ri=!0,Ti);case"textInput":return e=t.data,e===Ti&&Ri?null:e;default:return null}}function Jc(e,t){if(yn)return e==="compositionend"||!go&&Di(e,t)?(e=Ei(),br=co=At=null,yn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Li&&t.locale!=="ko"?null:t.data;default:return null}}var ed={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ii(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ed[e.type]:t==="textarea"}function Fi(e,t,n,r){ri(r),t=Zr(t,"onChange"),0<t.length&&(n=new fo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var or=null,sr=null;function td(e){ta(e,0)}function Yr(e){var t=jn(e);if(it(t))return e}function nd(e,t){if(e==="change")return t}var Ai=!1;if(K){var xo;if(K){var yo="oninput"in document;if(!yo){var Ui=document.createElement("div");Ui.setAttribute("oninput","return;"),yo=typeof Ui.oninput=="function"}xo=yo}else xo=!1;Ai=xo&&(!document.documentMode||9<document.documentMode)}function $i(){or&&(or.detachEvent("onpropertychange",Bi),sr=or=null)}function Bi(e){if(e.propertyName==="value"&&Yr(sr)){var t=[];Fi(t,sr,e,Zl(e)),ii(td,t)}}function rd(e,t,n){e==="focusin"?($i(),or=t,sr=n,or.attachEvent("onpropertychange",Bi)):e==="focusout"&&$i()}function ld(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yr(sr)}function od(e,t){if(e==="click")return Yr(t)}function sd(e,t){if(e==="input"||e==="change")return Yr(t)}function id(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ht=typeof Object.is=="function"?Object.is:id;function ir(e,t){if(ht(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!D.call(t,l)||!ht(e[l],t[l]))return!1}return!0}function Vi(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bi(e,t){var n=Vi(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Vi(n)}}function Hi(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hi(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wi(){for(var e=window,t=Jt();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Jt(e.document)}return t}function ko(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ad(e){var t=Wi(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Hi(n.ownerDocument.documentElement,n)){if(r!==null&&ko(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=bi(n,o);var s=bi(n,r);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ud=K&&"documentMode"in document&&11>=document.documentMode,kn=null,wo=null,ar=null,So=!1;function Qi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;So||kn==null||kn!==Jt(r)||(r=kn,"selectionStart"in r&&ko(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ar&&ir(ar,r)||(ar=r,r=Zr(wo,"onSelect"),0<r.length&&(t=new fo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=kn)))}function Kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var wn={animationend:Kr("Animation","AnimationEnd"),animationiteration:Kr("Animation","AnimationIteration"),animationstart:Kr("Animation","AnimationStart"),transitionend:Kr("Transition","TransitionEnd")},No={},Yi={};K&&(Yi=document.createElement("div").style,"AnimationEvent"in window||(delete wn.animationend.animation,delete wn.animationiteration.animation,delete wn.animationstart.animation),"TransitionEvent"in window||delete wn.transitionend.transition);function Xr(e){if(No[e])return No[e];if(!wn[e])return e;var t=wn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yi)return No[e]=t[n];return e}var Ki=Xr("animationend"),Xi=Xr("animationiteration"),Gi=Xr("animationstart"),Zi=Xr("transitionend"),qi=new Map,Ji="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ut(e,t){qi.set(e,t),b(t,[e])}for(var jo=0;jo<Ji.length;jo++){var Co=Ji[jo],cd=Co.toLowerCase(),dd=Co[0].toUpperCase()+Co.slice(1);Ut(cd,"on"+dd)}Ut(Ki,"onAnimationEnd"),Ut(Xi,"onAnimationIteration"),Ut(Gi,"onAnimationStart"),Ut("dblclick","onDoubleClick"),Ut("focusin","onFocus"),Ut("focusout","onBlur"),Ut(Zi,"onTransitionEnd"),ne("onMouseEnter",["mouseout","mouseover"]),ne("onMouseLeave",["mouseout","mouseover"]),ne("onPointerEnter",["pointerout","pointerover"]),ne("onPointerLeave",["pointerout","pointerover"]),b("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),b("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),b("onBeforeInput",["compositionend","keypress","textInput","paste"]),b("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),b("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),b("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ur="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fd=new Set("cancel close invalid load scroll toggle".split(" ").concat(ur));function ea(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,cc(r,t,void 0,e),e.currentTarget=null}function ta(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var s=r.length-1;0<=s;s--){var a=r[s],u=a.instance,v=a.currentTarget;if(a=a.listener,u!==o&&l.isPropagationStopped())break e;ea(l,a,v),o=u}else for(s=0;s<r.length;s++){if(a=r[s],u=a.instance,v=a.currentTarget,a=a.listener,u!==o&&l.isPropagationStopped())break e;ea(l,a,v),o=u}}}if(Rr)throw e=to,Rr=!1,to=null,e}function he(e,t){var n=t[Ro];n===void 0&&(n=t[Ro]=new Set);var r=e+"__bubble";n.has(r)||(na(t,e,2,!1),n.add(r))}function Eo(e,t,n){var r=0;t&&(r|=4),na(n,e,r,t)}var Gr="_reactListening"+Math.random().toString(36).slice(2);function cr(e){if(!e[Gr]){e[Gr]=!0,U.forEach(function(n){n!=="selectionchange"&&(fd.has(n)||Eo(n,!1,e),Eo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Gr]||(t[Gr]=!0,Eo("selectionchange",!1,t))}}function na(e,t,n,r){switch(Ci(t)){case 1:var l=Ec;break;case 4:l=_c;break;default:l=ao}n=l.bind(null,t,n,e),l=void 0,!eo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function _o(e,t,n,r,l){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(s===4)for(s=r.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;s=s.return}for(;a!==null;){if(s=tn(a),s===null)return;if(u=s.tag,u===5||u===6){r=o=s;continue e}a=a.parentNode}}r=r.return}ii(function(){var v=o,k=Zl(n),w=[];e:{var y=qi.get(e);if(y!==void 0){var P=fo,M=e;switch(e){case"keypress":if(Hr(n)===0)break e;case"keydown":case"keyup":P=Vc;break;case"focusin":M="focus",P=ho;break;case"focusout":M="blur",P=ho;break;case"beforeblur":case"afterblur":P=ho;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=Pi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=Mc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=Wc;break;case Ki:case Xi:case Gi:P=Rc;break;case Zi:P=Yc;break;case"scroll":P=Pc;break;case"wheel":P=Xc;break;case"copy":case"cut":case"paste":P=Oc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=Mi}var T=(t&4)!==0,Pe=!T&&e==="scroll",p=T?y!==null?y+"Capture":null:y;T=[];for(var c=v,h;c!==null;){h=c;var C=h.stateNode;if(h.tag===5&&C!==null&&(h=C,p!==null&&(C=Qn(c,p),C!=null&&T.push(dr(c,C,h)))),Pe)break;c=c.return}0<T.length&&(y=new P(y,M,null,n,k),w.push({event:y,listeners:T}))}}if((t&7)===0){e:{if(y=e==="mouseover"||e==="pointerover",P=e==="mouseout"||e==="pointerout",y&&n!==Gl&&(M=n.relatedTarget||n.fromElement)&&(tn(M)||M[Et]))break e;if((P||y)&&(y=k.window===k?k:(y=k.ownerDocument)?y.defaultView||y.parentWindow:window,P?(M=n.relatedTarget||n.toElement,P=v,M=M?tn(M):null,M!==null&&(Pe=en(M),M!==Pe||M.tag!==5&&M.tag!==6)&&(M=null)):(P=null,M=v),P!==M)){if(T=Pi,C="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(T=Mi,C="onPointerLeave",p="onPointerEnter",c="pointer"),Pe=P==null?y:jn(P),h=M==null?y:jn(M),y=new T(C,c+"leave",P,n,k),y.target=Pe,y.relatedTarget=h,C=null,tn(k)===v&&(T=new T(p,c+"enter",M,n,k),T.target=h,T.relatedTarget=Pe,C=T),Pe=C,P&&M)t:{for(T=P,p=M,c=0,h=T;h;h=Sn(h))c++;for(h=0,C=p;C;C=Sn(C))h++;for(;0<c-h;)T=Sn(T),c--;for(;0<h-c;)p=Sn(p),h--;for(;c--;){if(T===p||p!==null&&T===p.alternate)break t;T=Sn(T),p=Sn(p)}T=null}else T=null;P!==null&&ra(w,y,P,T,!1),M!==null&&Pe!==null&&ra(w,Pe,M,T,!0)}}e:{if(y=v?jn(v):window,P=y.nodeName&&y.nodeName.toLowerCase(),P==="select"||P==="input"&&y.type==="file")var R=nd;else if(Ii(y))if(Ai)R=sd;else{R=ld;var B=rd}else(P=y.nodeName)&&P.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(R=od);if(R&&(R=R(e,v))){Fi(w,R,n,k);break e}B&&B(e,y,v),e==="focusout"&&(B=y._wrapperState)&&B.controlled&&y.type==="number"&&Wl(y,"number",y.value)}switch(B=v?jn(v):window,e){case"focusin":(Ii(B)||B.contentEditable==="true")&&(kn=B,wo=v,ar=null);break;case"focusout":ar=wo=kn=null;break;case"mousedown":So=!0;break;case"contextmenu":case"mouseup":case"dragend":So=!1,Qi(w,n,k);break;case"selectionchange":if(ud)break;case"keydown":case"keyup":Qi(w,n,k)}var V;if(go)e:{switch(e){case"compositionstart":var W="onCompositionStart";break e;case"compositionend":W="onCompositionEnd";break e;case"compositionupdate":W="onCompositionUpdate";break e}W=void 0}else yn?Di(e,n)&&(W="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(W="onCompositionStart");W&&(Li&&n.locale!=="ko"&&(yn||W!=="onCompositionStart"?W==="onCompositionEnd"&&yn&&(V=Ei()):(At=k,co="value"in At?At.value:At.textContent,yn=!0)),B=Zr(v,W),0<B.length&&(W=new zi(W,e,null,n,k),w.push({event:W,listeners:B}),V?W.data=V:(V=Oi(n),V!==null&&(W.data=V)))),(V=Zc?qc(e,n):Jc(e,n))&&(v=Zr(v,"onBeforeInput"),0<v.length&&(k=new zi("onBeforeInput","beforeinput",null,n,k),w.push({event:k,listeners:v}),k.data=V))}ta(w,t)})}function dr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Qn(e,n),o!=null&&r.unshift(dr(e,o,l)),o=Qn(e,t),o!=null&&r.push(dr(e,o,l))),e=e.return}return r}function Sn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ra(e,t,n,r,l){for(var o=t._reactName,s=[];n!==null&&n!==r;){var a=n,u=a.alternate,v=a.stateNode;if(u!==null&&u===r)break;a.tag===5&&v!==null&&(a=v,l?(u=Qn(n,o),u!=null&&s.unshift(dr(n,u,a))):l||(u=Qn(n,o),u!=null&&s.push(dr(n,u,a)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var pd=/\r\n?/g,md=/\u0000|\uFFFD/g;function la(e){return(typeof e=="string"?e:""+e).replace(pd,`
`).replace(md,"")}function qr(e,t,n){if(t=la(t),la(e)!==t&&n)throw Error(f(425))}function Jr(){}var Po=null,zo=null;function Mo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Lo=typeof setTimeout=="function"?setTimeout:void 0,hd=typeof clearTimeout=="function"?clearTimeout:void 0,oa=typeof Promise=="function"?Promise:void 0,vd=typeof queueMicrotask=="function"?queueMicrotask:typeof oa<"u"?function(e){return oa.resolve(null).then(e).catch(gd)}:Lo;function gd(e){setTimeout(function(){throw e})}function To(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),tr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);tr(t)}function $t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function sa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Nn=Math.random().toString(36).slice(2),St="__reactFiber$"+Nn,fr="__reactProps$"+Nn,Et="__reactContainer$"+Nn,Ro="__reactEvents$"+Nn,xd="__reactListeners$"+Nn,yd="__reactHandles$"+Nn;function tn(e){var t=e[St];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Et]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=sa(e);e!==null;){if(n=e[St])return n;e=sa(e)}return t}e=n,n=e.parentNode}return null}function pr(e){return e=e[St]||e[Et],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function jn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(f(33))}function el(e){return e[fr]||null}var Do=[],Cn=-1;function Bt(e){return{current:e}}function ve(e){0>Cn||(e.current=Do[Cn],Do[Cn]=null,Cn--)}function de(e,t){Cn++,Do[Cn]=e.current,e.current=t}var Vt={},be=Bt(Vt),Ge=Bt(!1),nn=Vt;function En(e,t){var n=e.type.contextTypes;if(!n)return Vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Ze(e){return e=e.childContextTypes,e!=null}function tl(){ve(Ge),ve(be)}function ia(e,t,n){if(be.current!==Vt)throw Error(f(168));de(be,t),de(Ge,n)}function aa(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(f(108,S(e)||"Unknown",l));return _({},n,r)}function nl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Vt,nn=be.current,de(be,e),de(Ge,Ge.current),!0}function ua(e,t,n){var r=e.stateNode;if(!r)throw Error(f(169));n?(e=aa(e,t,nn),r.__reactInternalMemoizedMergedChildContext=e,ve(Ge),ve(be),de(be,e)):ve(Ge),de(Ge,n)}var _t=null,rl=!1,Oo=!1;function ca(e){_t===null?_t=[e]:_t.push(e)}function kd(e){rl=!0,ca(e)}function bt(){if(!Oo&&_t!==null){Oo=!0;var e=0,t=ue;try{var n=_t;for(ue=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}_t=null,rl=!1}catch(l){throw _t!==null&&(_t=_t.slice(e+1)),fi(no,bt),l}finally{ue=t,Oo=!1}}return null}var _n=[],Pn=0,ll=null,ol=0,at=[],ut=0,rn=null,Pt=1,zt="";function ln(e,t){_n[Pn++]=ol,_n[Pn++]=ll,ll=e,ol=t}function da(e,t,n){at[ut++]=Pt,at[ut++]=zt,at[ut++]=rn,rn=e;var r=Pt;e=zt;var l=32-mt(r)-1;r&=~(1<<l),n+=1;var o=32-mt(t)+l;if(30<o){var s=l-l%5;o=(r&(1<<s)-1).toString(32),r>>=s,l-=s,Pt=1<<32-mt(t)+l|n<<l|r,zt=o+e}else Pt=1<<o|n<<l|r,zt=e}function Io(e){e.return!==null&&(ln(e,1),da(e,1,0))}function Fo(e){for(;e===ll;)ll=_n[--Pn],_n[Pn]=null,ol=_n[--Pn],_n[Pn]=null;for(;e===rn;)rn=at[--ut],at[ut]=null,zt=at[--ut],at[ut]=null,Pt=at[--ut],at[ut]=null}var rt=null,lt=null,ye=!1,vt=null;function fa(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function pa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,lt=$t(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,lt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=rn!==null?{id:Pt,overflow:zt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rt=e,lt=null,!0):!1;default:return!1}}function Ao(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Uo(e){if(ye){var t=lt;if(t){var n=t;if(!pa(e,t)){if(Ao(e))throw Error(f(418));t=$t(n.nextSibling);var r=rt;t&&pa(e,t)?fa(r,n):(e.flags=e.flags&-4097|2,ye=!1,rt=e)}}else{if(Ao(e))throw Error(f(418));e.flags=e.flags&-4097|2,ye=!1,rt=e}}}function ma(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function sl(e){if(e!==rt)return!1;if(!ye)return ma(e),ye=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Mo(e.type,e.memoizedProps)),t&&(t=lt)){if(Ao(e))throw ha(),Error(f(418));for(;t;)fa(e,t),t=$t(t.nextSibling)}if(ma(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){lt=$t(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}lt=null}}else lt=rt?$t(e.stateNode.nextSibling):null;return!0}function ha(){for(var e=lt;e;)e=$t(e.nextSibling)}function zn(){lt=rt=null,ye=!1}function $o(e){vt===null?vt=[e]:vt.push(e)}var wd=me.ReactCurrentBatchConfig;function mr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(f(309));var r=n.stateNode}if(!r)throw Error(f(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){var a=l.refs;s===null?delete a[o]:a[o]=s},t._stringRef=o,t)}if(typeof e!="string")throw Error(f(284));if(!n._owner)throw Error(f(290,e))}return e}function il(e,t){throw e=Object.prototype.toString.call(t),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function va(e){var t=e._init;return t(e._payload)}function ga(e){function t(p,c){if(e){var h=p.deletions;h===null?(p.deletions=[c],p.flags|=16):h.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function l(p,c){return p=Zt(p,c),p.index=0,p.sibling=null,p}function o(p,c,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<c?(p.flags|=2,c):h):(p.flags|=2,c)):(p.flags|=1048576,c)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,c,h,C){return c===null||c.tag!==6?(c=Ls(h,p.mode,C),c.return=p,c):(c=l(c,h),c.return=p,c)}function u(p,c,h,C){var R=h.type;return R===Se?k(p,c,h.props.children,C,h.key):c!==null&&(c.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Q&&va(R)===c.type)?(C=l(c,h.props),C.ref=mr(p,c,h),C.return=p,C):(C=Ll(h.type,h.key,h.props,null,p.mode,C),C.ref=mr(p,c,h),C.return=p,C)}function v(p,c,h,C){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=Ts(h,p.mode,C),c.return=p,c):(c=l(c,h.children||[]),c.return=p,c)}function k(p,c,h,C,R){return c===null||c.tag!==7?(c=pn(h,p.mode,C,R),c.return=p,c):(c=l(c,h),c.return=p,c)}function w(p,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Ls(""+c,p.mode,h),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Le:return h=Ll(c.type,c.key,c.props,null,p.mode,h),h.ref=mr(p,null,c),h.return=p,h;case ge:return c=Ts(c,p.mode,h),c.return=p,c;case Q:var C=c._init;return w(p,C(c._payload),h)}if(bn(c)||F(c))return c=pn(c,p.mode,h,null),c.return=p,c;il(p,c)}return null}function y(p,c,h,C){var R=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return R!==null?null:a(p,c,""+h,C);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Le:return h.key===R?u(p,c,h,C):null;case ge:return h.key===R?v(p,c,h,C):null;case Q:return R=h._init,y(p,c,R(h._payload),C)}if(bn(h)||F(h))return R!==null?null:k(p,c,h,C,null);il(p,h)}return null}function P(p,c,h,C,R){if(typeof C=="string"&&C!==""||typeof C=="number")return p=p.get(h)||null,a(c,p,""+C,R);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Le:return p=p.get(C.key===null?h:C.key)||null,u(c,p,C,R);case ge:return p=p.get(C.key===null?h:C.key)||null,v(c,p,C,R);case Q:var B=C._init;return P(p,c,h,B(C._payload),R)}if(bn(C)||F(C))return p=p.get(h)||null,k(c,p,C,R,null);il(c,C)}return null}function M(p,c,h,C){for(var R=null,B=null,V=c,W=c=0,Ae=null;V!==null&&W<h.length;W++){V.index>W?(Ae=V,V=null):Ae=V.sibling;var ie=y(p,V,h[W],C);if(ie===null){V===null&&(V=Ae);break}e&&V&&ie.alternate===null&&t(p,V),c=o(ie,c,W),B===null?R=ie:B.sibling=ie,B=ie,V=Ae}if(W===h.length)return n(p,V),ye&&ln(p,W),R;if(V===null){for(;W<h.length;W++)V=w(p,h[W],C),V!==null&&(c=o(V,c,W),B===null?R=V:B.sibling=V,B=V);return ye&&ln(p,W),R}for(V=r(p,V);W<h.length;W++)Ae=P(V,p,W,h[W],C),Ae!==null&&(e&&Ae.alternate!==null&&V.delete(Ae.key===null?W:Ae.key),c=o(Ae,c,W),B===null?R=Ae:B.sibling=Ae,B=Ae);return e&&V.forEach(function(qt){return t(p,qt)}),ye&&ln(p,W),R}function T(p,c,h,C){var R=F(h);if(typeof R!="function")throw Error(f(150));if(h=R.call(h),h==null)throw Error(f(151));for(var B=R=null,V=c,W=c=0,Ae=null,ie=h.next();V!==null&&!ie.done;W++,ie=h.next()){V.index>W?(Ae=V,V=null):Ae=V.sibling;var qt=y(p,V,ie.value,C);if(qt===null){V===null&&(V=Ae);break}e&&V&&qt.alternate===null&&t(p,V),c=o(qt,c,W),B===null?R=qt:B.sibling=qt,B=qt,V=Ae}if(ie.done)return n(p,V),ye&&ln(p,W),R;if(V===null){for(;!ie.done;W++,ie=h.next())ie=w(p,ie.value,C),ie!==null&&(c=o(ie,c,W),B===null?R=ie:B.sibling=ie,B=ie);return ye&&ln(p,W),R}for(V=r(p,V);!ie.done;W++,ie=h.next())ie=P(V,p,W,ie.value,C),ie!==null&&(e&&ie.alternate!==null&&V.delete(ie.key===null?W:ie.key),c=o(ie,c,W),B===null?R=ie:B.sibling=ie,B=ie);return e&&V.forEach(function(ef){return t(p,ef)}),ye&&ln(p,W),R}function Pe(p,c,h,C){if(typeof h=="object"&&h!==null&&h.type===Se&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Le:e:{for(var R=h.key,B=c;B!==null;){if(B.key===R){if(R=h.type,R===Se){if(B.tag===7){n(p,B.sibling),c=l(B,h.props.children),c.return=p,p=c;break e}}else if(B.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Q&&va(R)===B.type){n(p,B.sibling),c=l(B,h.props),c.ref=mr(p,B,h),c.return=p,p=c;break e}n(p,B);break}else t(p,B);B=B.sibling}h.type===Se?(c=pn(h.props.children,p.mode,C,h.key),c.return=p,p=c):(C=Ll(h.type,h.key,h.props,null,p.mode,C),C.ref=mr(p,c,h),C.return=p,p=C)}return s(p);case ge:e:{for(B=h.key;c!==null;){if(c.key===B)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(p,c.sibling),c=l(c,h.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=Ts(h,p.mode,C),c.return=p,p=c}return s(p);case Q:return B=h._init,Pe(p,c,B(h._payload),C)}if(bn(h))return M(p,c,h,C);if(F(h))return T(p,c,h,C);il(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(n(p,c.sibling),c=l(c,h),c.return=p,p=c):(n(p,c),c=Ls(h,p.mode,C),c.return=p,p=c),s(p)):n(p,c)}return Pe}var Mn=ga(!0),xa=ga(!1),al=Bt(null),ul=null,Ln=null,Bo=null;function Vo(){Bo=Ln=ul=null}function bo(e){var t=al.current;ve(al),e._currentValue=t}function Ho(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Tn(e,t){ul=e,Bo=Ln=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(qe=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Bo!==e)if(e={context:e,memoizedValue:t,next:null},Ln===null){if(ul===null)throw Error(f(308));Ln=e,ul.dependencies={lanes:0,firstContext:e}}else Ln=Ln.next=e;return t}var on=null;function Wo(e){on===null?on=[e]:on.push(e)}function ya(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Wo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Mt(e,r)}function Mt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ht=!1;function Qo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ka(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(se&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Mt(e,n)}return l=r.interleaved,l===null?(t.next=t,Wo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Mt(e,n)}function cl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,oo(e,n)}}function wa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function dl(e,t,n,r){var l=e.updateQueue;Ht=!1;var o=l.firstBaseUpdate,s=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var u=a,v=u.next;u.next=null,s===null?o=v:s.next=v,s=u;var k=e.alternate;k!==null&&(k=k.updateQueue,a=k.lastBaseUpdate,a!==s&&(a===null?k.firstBaseUpdate=v:a.next=v,k.lastBaseUpdate=u))}if(o!==null){var w=l.baseState;s=0,k=v=u=null,a=o;do{var y=a.lane,P=a.eventTime;if((r&y)===y){k!==null&&(k=k.next={eventTime:P,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var M=e,T=a;switch(y=t,P=n,T.tag){case 1:if(M=T.payload,typeof M=="function"){w=M.call(P,w,y);break e}w=M;break e;case 3:M.flags=M.flags&-65537|128;case 0:if(M=T.payload,y=typeof M=="function"?M.call(P,w,y):M,y==null)break e;w=_({},w,y);break e;case 2:Ht=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,y=l.effects,y===null?l.effects=[a]:y.push(a))}else P={eventTime:P,lane:y,tag:a.tag,payload:a.payload,callback:a.callback,next:null},k===null?(v=k=P,u=w):k=k.next=P,s|=y;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;y=a,a=y.next,y.next=null,l.lastBaseUpdate=y,l.shared.pending=null}}while(!0);if(k===null&&(u=w),l.baseState=u,l.firstBaseUpdate=v,l.lastBaseUpdate=k,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);un|=s,e.lanes=s,e.memoizedState=w}}function Sa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(f(191,l));l.call(r)}}}var hr={},Nt=Bt(hr),vr=Bt(hr),gr=Bt(hr);function sn(e){if(e===hr)throw Error(f(174));return e}function Yo(e,t){switch(de(gr,t),de(vr,e),de(Nt,hr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Yl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Yl(t,e)}ve(Nt),de(Nt,t)}function Rn(){ve(Nt),ve(vr),ve(gr)}function Na(e){sn(gr.current);var t=sn(Nt.current),n=Yl(t,e.type);t!==n&&(de(vr,e),de(Nt,n))}function Ko(e){vr.current===e&&(ve(Nt),ve(vr))}var Ne=Bt(0);function fl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xo=[];function Go(){for(var e=0;e<Xo.length;e++)Xo[e]._workInProgressVersionPrimary=null;Xo.length=0}var pl=me.ReactCurrentDispatcher,Zo=me.ReactCurrentBatchConfig,an=0,je=null,Te=null,Ie=null,ml=!1,xr=!1,yr=0,Sd=0;function He(){throw Error(f(321))}function qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ht(e[n],t[n]))return!1;return!0}function Jo(e,t,n,r,l,o){if(an=o,je=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,pl.current=e===null||e.memoizedState===null?Ed:_d,e=n(r,l),xr){o=0;do{if(xr=!1,yr=0,25<=o)throw Error(f(301));o+=1,Ie=Te=null,t.updateQueue=null,pl.current=Pd,e=n(r,l)}while(xr)}if(pl.current=gl,t=Te!==null&&Te.next!==null,an=0,Ie=Te=je=null,ml=!1,t)throw Error(f(300));return e}function es(){var e=yr!==0;return yr=0,e}function jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?je.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function dt(){if(Te===null){var e=je.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ie===null?je.memoizedState:Ie.next;if(t!==null)Ie=t,Te=e;else{if(e===null)throw Error(f(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ie===null?je.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function kr(e,t){return typeof t=="function"?t(e):t}function ts(e){var t=dt(),n=t.queue;if(n===null)throw Error(f(311));n.lastRenderedReducer=e;var r=Te,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var s=l.next;l.next=o.next,o.next=s}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var a=s=null,u=null,v=o;do{var k=v.lane;if((an&k)===k)u!==null&&(u=u.next={lane:0,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),r=v.hasEagerState?v.eagerState:e(r,v.action);else{var w={lane:k,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null};u===null?(a=u=w,s=r):u=u.next=w,je.lanes|=k,un|=k}v=v.next}while(v!==null&&v!==o);u===null?s=r:u.next=a,ht(r,t.memoizedState)||(qe=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,je.lanes|=o,un|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ns(e){var t=dt(),n=t.queue;if(n===null)throw Error(f(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do o=e(o,s.action),s=s.next;while(s!==l);ht(o,t.memoizedState)||(qe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ja(){}function Ca(e,t){var n=je,r=dt(),l=t(),o=!ht(r.memoizedState,l);if(o&&(r.memoizedState=l,qe=!0),r=r.queue,rs(Pa.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Ie!==null&&Ie.memoizedState.tag&1){if(n.flags|=2048,wr(9,_a.bind(null,n,r,l,t),void 0,null),Fe===null)throw Error(f(349));(an&30)!==0||Ea(n,t,l)}return l}function Ea(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=je.updateQueue,t===null?(t={lastEffect:null,stores:null},je.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _a(e,t,n,r){t.value=n,t.getSnapshot=r,za(t)&&Ma(e)}function Pa(e,t,n){return n(function(){za(t)&&Ma(e)})}function za(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ht(e,n)}catch{return!0}}function Ma(e){var t=Mt(e,1);t!==null&&kt(t,e,1,-1)}function La(e){var t=jt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:kr,lastRenderedState:e},t.queue=e,e=e.dispatch=Cd.bind(null,je,e),[t.memoizedState,e]}function wr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=je.updateQueue,t===null?(t={lastEffect:null,stores:null},je.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ta(){return dt().memoizedState}function hl(e,t,n,r){var l=jt();je.flags|=e,l.memoizedState=wr(1|t,n,void 0,r===void 0?null:r)}function vl(e,t,n,r){var l=dt();r=r===void 0?null:r;var o=void 0;if(Te!==null){var s=Te.memoizedState;if(o=s.destroy,r!==null&&qo(r,s.deps)){l.memoizedState=wr(t,n,o,r);return}}je.flags|=e,l.memoizedState=wr(1|t,n,o,r)}function Ra(e,t){return hl(8390656,8,e,t)}function rs(e,t){return vl(2048,8,e,t)}function Da(e,t){return vl(4,2,e,t)}function Oa(e,t){return vl(4,4,e,t)}function Ia(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fa(e,t,n){return n=n!=null?n.concat([e]):null,vl(4,4,Ia.bind(null,t,e),n)}function ls(){}function Aa(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ua(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function $a(e,t,n){return(an&21)===0?(e.baseState&&(e.baseState=!1,qe=!0),e.memoizedState=n):(ht(n,t)||(n=vi(),je.lanes|=n,un|=n,e.baseState=!0),t)}function Nd(e,t){var n=ue;ue=n!==0&&4>n?n:4,e(!0);var r=Zo.transition;Zo.transition={};try{e(!1),t()}finally{ue=n,Zo.transition=r}}function Ba(){return dt().memoizedState}function jd(e,t,n){var r=Xt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Va(e))ba(t,n);else if(n=ya(e,t,n,r),n!==null){var l=Xe();kt(n,e,r,l),Ha(n,t,r)}}function Cd(e,t,n){var r=Xt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Va(e))ba(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,a=o(s,n);if(l.hasEagerState=!0,l.eagerState=a,ht(a,s)){var u=t.interleaved;u===null?(l.next=l,Wo(t)):(l.next=u.next,u.next=l),t.interleaved=l;return}}catch{}finally{}n=ya(e,t,l,r),n!==null&&(l=Xe(),kt(n,e,r,l),Ha(n,t,r))}}function Va(e){var t=e.alternate;return e===je||t!==null&&t===je}function ba(e,t){xr=ml=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ha(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,oo(e,n)}}var gl={readContext:ct,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useInsertionEffect:He,useLayoutEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useMutableSource:He,useSyncExternalStore:He,useId:He,unstable_isNewReconciler:!1},Ed={readContext:ct,useCallback:function(e,t){return jt().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Ra,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,hl(4194308,4,Ia.bind(null,t,e),n)},useLayoutEffect:function(e,t){return hl(4194308,4,e,t)},useInsertionEffect:function(e,t){return hl(4,2,e,t)},useMemo:function(e,t){var n=jt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=jt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=jd.bind(null,je,e),[r.memoizedState,e]},useRef:function(e){var t=jt();return e={current:e},t.memoizedState=e},useState:La,useDebugValue:ls,useDeferredValue:function(e){return jt().memoizedState=e},useTransition:function(){var e=La(!1),t=e[0];return e=Nd.bind(null,e[1]),jt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=je,l=jt();if(ye){if(n===void 0)throw Error(f(407));n=n()}else{if(n=t(),Fe===null)throw Error(f(349));(an&30)!==0||Ea(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Ra(Pa.bind(null,r,o,e),[e]),r.flags|=2048,wr(9,_a.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=jt(),t=Fe.identifierPrefix;if(ye){var n=zt,r=Pt;n=(r&~(1<<32-mt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=yr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Sd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_d={readContext:ct,useCallback:Aa,useContext:ct,useEffect:rs,useImperativeHandle:Fa,useInsertionEffect:Da,useLayoutEffect:Oa,useMemo:Ua,useReducer:ts,useRef:Ta,useState:function(){return ts(kr)},useDebugValue:ls,useDeferredValue:function(e){var t=dt();return $a(t,Te.memoizedState,e)},useTransition:function(){var e=ts(kr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:ja,useSyncExternalStore:Ca,useId:Ba,unstable_isNewReconciler:!1},Pd={readContext:ct,useCallback:Aa,useContext:ct,useEffect:rs,useImperativeHandle:Fa,useInsertionEffect:Da,useLayoutEffect:Oa,useMemo:Ua,useReducer:ns,useRef:Ta,useState:function(){return ns(kr)},useDebugValue:ls,useDeferredValue:function(e){var t=dt();return Te===null?t.memoizedState=e:$a(t,Te.memoizedState,e)},useTransition:function(){var e=ns(kr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:ja,useSyncExternalStore:Ca,useId:Ba,unstable_isNewReconciler:!1};function gt(e,t){if(e&&e.defaultProps){t=_({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function os(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xl={isMounted:function(e){return(e=e._reactInternals)?en(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Xe(),l=Xt(e),o=Lt(r,l);o.payload=t,n!=null&&(o.callback=n),t=Wt(e,o,l),t!==null&&(kt(t,e,l,r),cl(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Xe(),l=Xt(e),o=Lt(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Wt(e,o,l),t!==null&&(kt(t,e,l,r),cl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),r=Xt(e),l=Lt(n,r);l.tag=2,t!=null&&(l.callback=t),t=Wt(e,l,r),t!==null&&(kt(t,e,r,n),cl(t,e,r))}};function Wa(e,t,n,r,l,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):t.prototype&&t.prototype.isPureReactComponent?!ir(n,r)||!ir(l,o):!0}function Qa(e,t,n){var r=!1,l=Vt,o=t.contextType;return typeof o=="object"&&o!==null?o=ct(o):(l=Ze(t)?nn:be.current,r=t.contextTypes,o=(r=r!=null)?En(e,l):Vt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=xl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ya(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xl.enqueueReplaceState(t,t.state,null)}function ss(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Qo(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=ct(o):(o=Ze(t)?nn:be.current,l.context=En(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(os(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&xl.enqueueReplaceState(l,l.state,null),dl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Dn(e,t){try{var n="",r=t;do n+=le(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function is(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function as(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var zd=typeof WeakMap=="function"?WeakMap:Map;function Ka(e,t,n){n=Lt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Cl||(Cl=!0,Ns=r),as(e,t)},n}function Xa(e,t,n){n=Lt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){as(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){as(e,t),typeof r!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Ga(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zd;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=bd.bind(null,e,t,n),t.then(e,e))}function Za(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function qa(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Lt(-1,1),t.tag=2,Wt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Md=me.ReactCurrentOwner,qe=!1;function Ke(e,t,n,r){t.child=e===null?xa(t,null,n,r):Mn(t,e.child,n,r)}function Ja(e,t,n,r,l){n=n.render;var o=t.ref;return Tn(t,l),r=Jo(e,t,n,r,o,l),n=es(),e!==null&&!qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Tt(e,t,l)):(ye&&n&&Io(t),t.flags|=1,Ke(e,t,r,l),t.child)}function eu(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!Ms(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,tu(e,t,o,r,l)):(e=Ll(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&l)===0){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:ir,n(s,r)&&e.ref===t.ref)return Tt(e,t,l)}return t.flags|=1,e=Zt(o,r),e.ref=t.ref,e.return=t,t.child=e}function tu(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(ir(o,r)&&e.ref===t.ref)if(qe=!1,t.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(qe=!0);else return t.lanes=e.lanes,Tt(e,t,l)}return us(e,t,n,r,l)}function nu(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(In,ot),ot|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(In,ot),ot|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,de(In,ot),ot|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,de(In,ot),ot|=r;return Ke(e,t,l,n),t.child}function ru(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function us(e,t,n,r,l){var o=Ze(n)?nn:be.current;return o=En(t,o),Tn(t,l),n=Jo(e,t,n,r,o,l),r=es(),e!==null&&!qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Tt(e,t,l)):(ye&&r&&Io(t),t.flags|=1,Ke(e,t,n,l),t.child)}function lu(e,t,n,r,l){if(Ze(n)){var o=!0;nl(t)}else o=!1;if(Tn(t,l),t.stateNode===null)kl(e,t),Qa(t,n,r),ss(t,n,r,l),r=!0;else if(e===null){var s=t.stateNode,a=t.memoizedProps;s.props=a;var u=s.context,v=n.contextType;typeof v=="object"&&v!==null?v=ct(v):(v=Ze(n)?nn:be.current,v=En(t,v));var k=n.getDerivedStateFromProps,w=typeof k=="function"||typeof s.getSnapshotBeforeUpdate=="function";w||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||u!==v)&&Ya(t,s,r,v),Ht=!1;var y=t.memoizedState;s.state=y,dl(t,r,s,l),u=t.memoizedState,a!==r||y!==u||Ge.current||Ht?(typeof k=="function"&&(os(t,n,k,r),u=t.memoizedState),(a=Ht||Wa(t,n,a,r,y,u,v))?(w||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),s.props=r,s.state=u,s.context=v,r=a):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,ka(e,t),a=t.memoizedProps,v=t.type===t.elementType?a:gt(t.type,a),s.props=v,w=t.pendingProps,y=s.context,u=n.contextType,typeof u=="object"&&u!==null?u=ct(u):(u=Ze(n)?nn:be.current,u=En(t,u));var P=n.getDerivedStateFromProps;(k=typeof P=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==w||y!==u)&&Ya(t,s,r,u),Ht=!1,y=t.memoizedState,s.state=y,dl(t,r,s,l);var M=t.memoizedState;a!==w||y!==M||Ge.current||Ht?(typeof P=="function"&&(os(t,n,P,r),M=t.memoizedState),(v=Ht||Wa(t,n,v,r,y,M,u)||!1)?(k||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,M,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,M,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=M),s.props=r,s.state=M,s.context=u,r=v):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return cs(e,t,n,r,o,l)}function cs(e,t,n,r,l,o){ru(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return l&&ua(t,n,!1),Tt(e,t,o);r=t.stateNode,Md.current=t;var a=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Mn(t,e.child,null,o),t.child=Mn(t,null,a,o)):Ke(e,t,a,o),t.memoizedState=r.state,l&&ua(t,n,!0),t.child}function ou(e){var t=e.stateNode;t.pendingContext?ia(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ia(e,t.context,!1),Yo(e,t.containerInfo)}function su(e,t,n,r,l){return zn(),$o(l),t.flags|=256,Ke(e,t,n,r),t.child}var ds={dehydrated:null,treeContext:null,retryLane:0};function fs(e){return{baseLanes:e,cachePool:null,transitions:null}}function iu(e,t,n){var r=t.pendingProps,l=Ne.current,o=!1,s=(t.flags&128)!==0,a;if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),de(Ne,l&1),e===null)return Uo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,o?(r=t.mode,o=t.child,s={mode:"hidden",children:s},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=s):o=Tl(s,r,0,null),e=pn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=fs(n),t.memoizedState=ds,e):ps(t,s));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return Ld(e,t,s,r,a,l,n);if(o){o=r.fallback,s=t.mode,l=e.child,a=l.sibling;var u={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Zt(l,u),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?o=Zt(a,o):(o=pn(o,s,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,s=e.child.memoizedState,s=s===null?fs(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=ds,r}return o=e.child,e=o.sibling,r=Zt(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ps(e,t){return t=Tl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function yl(e,t,n,r){return r!==null&&$o(r),Mn(t,e.child,null,n),e=ps(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ld(e,t,n,r,l,o,s){if(n)return t.flags&256?(t.flags&=-257,r=is(Error(f(422))),yl(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=Tl({mode:"visible",children:r.children},l,0,null),o=pn(o,l,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Mn(t,e.child,null,s),t.child.memoizedState=fs(s),t.memoizedState=ds,o);if((t.mode&1)===0)return yl(e,t,s,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(f(419)),r=is(o,r,void 0),yl(e,t,s,r)}if(a=(s&e.childLanes)!==0,qe||a){if(r=Fe,r!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Mt(e,l),kt(r,e,l,-1))}return zs(),r=is(Error(f(421))),yl(e,t,s,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Hd.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,lt=$t(l.nextSibling),rt=t,ye=!0,vt=null,e!==null&&(at[ut++]=Pt,at[ut++]=zt,at[ut++]=rn,Pt=e.id,zt=e.overflow,rn=t),t=ps(t,r.children),t.flags|=4096,t)}function au(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ho(e.return,t,n)}function ms(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function uu(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(Ke(e,t,r.children,n),r=Ne.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&au(e,n,t);else if(e.tag===19)au(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(Ne,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&fl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ms(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&fl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ms(t,!0,n,null,o);break;case"together":ms(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function kl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Tt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),un|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(f(153));if(t.child!==null){for(e=t.child,n=Zt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Zt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Td(e,t,n){switch(t.tag){case 3:ou(t),zn();break;case 5:Na(t);break;case 1:Ze(t.type)&&nl(t);break;case 4:Yo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;de(al,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(Ne,Ne.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?iu(e,t,n):(de(Ne,Ne.current&1),e=Tt(e,t,n),e!==null?e.sibling:null);de(Ne,Ne.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return uu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),de(Ne,Ne.current),r)break;return null;case 22:case 23:return t.lanes=0,nu(e,t,n)}return Tt(e,t,n)}var cu,hs,du,fu;cu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},hs=function(){},du=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,sn(Nt.current);var o=null;switch(n){case"input":l=Vn(e,l),r=Vn(e,r),o=[];break;case"select":l=_({},l,{value:void 0}),r=_({},r,{value:void 0}),o=[];break;case"textarea":l=Ql(e,l),r=Ql(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Jr)}Kl(n,r);var s;n=null;for(v in l)if(!r.hasOwnProperty(v)&&l.hasOwnProperty(v)&&l[v]!=null)if(v==="style"){var a=l[v];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else v!=="dangerouslySetInnerHTML"&&v!=="children"&&v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(L.hasOwnProperty(v)?o||(o=[]):(o=o||[]).push(v,null));for(v in r){var u=r[v];if(a=l!=null?l[v]:void 0,r.hasOwnProperty(v)&&u!==a&&(u!=null||a!=null))if(v==="style")if(a){for(s in a)!a.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in u)u.hasOwnProperty(s)&&a[s]!==u[s]&&(n||(n={}),n[s]=u[s])}else n||(o||(o=[]),o.push(v,n)),n=u;else v==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(o=o||[]).push(v,u)):v==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(v,""+u):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&(L.hasOwnProperty(v)?(u!=null&&v==="onScroll"&&he("scroll",e),o||a===u||(o=[])):(o=o||[]).push(v,u))}n&&(o=o||[]).push("style",n);var v=o;(t.updateQueue=v)&&(t.flags|=4)}},fu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Sr(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rd(e,t,n){var r=t.pendingProps;switch(Fo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return Ze(t.type)&&tl(),We(t),null;case 3:return r=t.stateNode,Rn(),ve(Ge),ve(be),Go(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(sl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vt!==null&&(Es(vt),vt=null))),hs(e,t),We(t),null;case 5:Ko(t);var l=sn(gr.current);if(n=t.type,e!==null&&t.stateNode!=null)du(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(f(166));return We(t),null}if(e=sn(Nt.current),sl(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[St]=t,r[fr]=o,e=(t.mode&1)!==0,n){case"dialog":he("cancel",r),he("close",r);break;case"iframe":case"object":case"embed":he("load",r);break;case"video":case"audio":for(l=0;l<ur.length;l++)he(ur[l],r);break;case"source":he("error",r);break;case"img":case"image":case"link":he("error",r),he("load",r);break;case"details":he("toggle",r);break;case"input":Qs(r,o),he("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},he("invalid",r);break;case"textarea":Xs(r,o),he("invalid",r)}Kl(n,o),l=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&qr(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&qr(r.textContent,a,e),l=["children",""+a]):L.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&he("scroll",r)}switch(n){case"input":Ve(r),Ks(r,o,!0);break;case"textarea":Ve(r),Zs(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Jr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=qs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[St]=t,e[fr]=r,cu(e,t,!1,!1),t.stateNode=e;e:{switch(s=Xl(n,r),n){case"dialog":he("cancel",e),he("close",e),l=r;break;case"iframe":case"object":case"embed":he("load",e),l=r;break;case"video":case"audio":for(l=0;l<ur.length;l++)he(ur[l],e);l=r;break;case"source":he("error",e),l=r;break;case"img":case"image":case"link":he("error",e),he("load",e),l=r;break;case"details":he("toggle",e),l=r;break;case"input":Qs(e,r),l=Vn(e,r),he("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=_({},r,{value:void 0}),he("invalid",e);break;case"textarea":Xs(e,r),l=Ql(e,r),he("invalid",e);break;default:l=r}Kl(n,l),a=l;for(o in a)if(a.hasOwnProperty(o)){var u=a[o];o==="style"?ti(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Js(e,u)):o==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Hn(e,u):typeof u=="number"&&Hn(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(L.hasOwnProperty(o)?u!=null&&o==="onScroll"&&he("scroll",e):u!=null&&Ee(e,o,u,s))}switch(n){case"input":Ve(e),Ks(e,r,!1);break;case"textarea":Ve(e),Zs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+j(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?mn(e,!!r.multiple,o,!1):r.defaultValue!=null&&mn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Jr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return We(t),null;case 6:if(e&&t.stateNode!=null)fu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(f(166));if(n=sn(gr.current),sn(Nt.current),sl(t)){if(r=t.stateNode,n=t.memoizedProps,r[St]=t,(o=r.nodeValue!==n)&&(e=rt,e!==null))switch(e.tag){case 3:qr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&qr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[St]=t,t.stateNode=r}return We(t),null;case 13:if(ve(Ne),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ye&&lt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ha(),zn(),t.flags|=98560,o=!1;else if(o=sl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(f(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(f(317));o[St]=t}else zn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),o=!1}else vt!==null&&(Es(vt),vt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ne.current&1)!==0?Re===0&&(Re=3):zs())),t.updateQueue!==null&&(t.flags|=4),We(t),null);case 4:return Rn(),hs(e,t),e===null&&cr(t.stateNode.containerInfo),We(t),null;case 10:return bo(t.type._context),We(t),null;case 17:return Ze(t.type)&&tl(),We(t),null;case 19:if(ve(Ne),o=t.memoizedState,o===null)return We(t),null;if(r=(t.flags&128)!==0,s=o.rendering,s===null)if(r)Sr(o,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=fl(e),s!==null){for(t.flags|=128,Sr(o,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(Ne,Ne.current&1|2),t.child}e=e.sibling}o.tail!==null&&_e()>Fn&&(t.flags|=128,r=!0,Sr(o,!1),t.lanes=4194304)}else{if(!r)if(e=fl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Sr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!ye)return We(t),null}else 2*_e()-o.renderingStartTime>Fn&&n!==1073741824&&(t.flags|=128,r=!0,Sr(o,!1),t.lanes=4194304);o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=_e(),t.sibling=null,n=Ne.current,de(Ne,r?n&1|2:n&1),t):(We(t),null);case 22:case 23:return Ps(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(ot&1073741824)!==0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),null;case 24:return null;case 25:return null}throw Error(f(156,t.tag))}function Dd(e,t){switch(Fo(t),t.tag){case 1:return Ze(t.type)&&tl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(),ve(Ge),ve(be),Go(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ko(t),null;case 13:if(ve(Ne),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(f(340));zn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ve(Ne),null;case 4:return Rn(),null;case 10:return bo(t.type._context),null;case 22:case 23:return Ps(),null;case 24:return null;default:return null}}var wl=!1,Qe=!1,Od=typeof WeakSet=="function"?WeakSet:Set,z=null;function On(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ce(e,t,r)}else n.current=null}function vs(e,t,n){try{n()}catch(r){Ce(e,t,r)}}var pu=!1;function Id(e,t){if(Po=Br,e=Wi(),ko(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,u=-1,v=0,k=0,w=e,y=null;t:for(;;){for(var P;w!==n||l!==0&&w.nodeType!==3||(a=s+l),w!==o||r!==0&&w.nodeType!==3||(u=s+r),w.nodeType===3&&(s+=w.nodeValue.length),(P=w.firstChild)!==null;)y=w,w=P;for(;;){if(w===e)break t;if(y===n&&++v===l&&(a=s),y===o&&++k===r&&(u=s),(P=w.nextSibling)!==null)break;w=y,y=w.parentNode}w=P}n=a===-1||u===-1?null:{start:a,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(zo={focusedElem:e,selectionRange:n},Br=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var M=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(M!==null){var T=M.memoizedProps,Pe=M.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?T:gt(t.type,T),Pe);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(f(163))}}catch(C){Ce(t,t.return,C)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return M=pu,pu=!1,M}function Nr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&vs(t,n,o)}l=l.next}while(l!==r)}}function Sl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function gs(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function mu(e){var t=e.alternate;t!==null&&(e.alternate=null,mu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[St],delete t[fr],delete t[Ro],delete t[xd],delete t[yd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function hu(e){return e.tag===5||e.tag===3||e.tag===4}function vu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||hu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Jr));else if(r!==4&&(e=e.child,e!==null))for(xs(e,t,n),e=e.sibling;e!==null;)xs(e,t,n),e=e.sibling}function ys(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ys(e,t,n),e=e.sibling;e!==null;)ys(e,t,n),e=e.sibling}var $e=null,xt=!1;function Qt(e,t,n){for(n=n.child;n!==null;)gu(e,t,n),n=n.sibling}function gu(e,t,n){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(Or,n)}catch{}switch(n.tag){case 5:Qe||On(n,t);case 6:var r=$e,l=xt;$e=null,Qt(e,t,n),$e=r,xt=l,$e!==null&&(xt?(e=$e,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):$e.removeChild(n.stateNode));break;case 18:$e!==null&&(xt?(e=$e,n=n.stateNode,e.nodeType===8?To(e.parentNode,n):e.nodeType===1&&To(e,n),tr(e)):To($e,n.stateNode));break;case 4:r=$e,l=xt,$e=n.stateNode.containerInfo,xt=!0,Qt(e,t,n),$e=r,xt=l;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,s=o.destroy;o=o.tag,s!==void 0&&((o&2)!==0||(o&4)!==0)&&vs(n,t,s),l=l.next}while(l!==r)}Qt(e,t,n);break;case 1:if(!Qe&&(On(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){Ce(n,t,a)}Qt(e,t,n);break;case 21:Qt(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,Qt(e,t,n),Qe=r):Qt(e,t,n);break;default:Qt(e,t,n)}}function xu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Od),t.forEach(function(r){var l=Wd.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function yt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,s=t,a=s;e:for(;a!==null;){switch(a.tag){case 5:$e=a.stateNode,xt=!1;break e;case 3:$e=a.stateNode.containerInfo,xt=!0;break e;case 4:$e=a.stateNode.containerInfo,xt=!0;break e}a=a.return}if($e===null)throw Error(f(160));gu(o,s,l),$e=null,xt=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(v){Ce(l,t,v)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)yu(t,e),t=t.sibling}function yu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(yt(t,e),Ct(e),r&4){try{Nr(3,e,e.return),Sl(3,e)}catch(T){Ce(e,e.return,T)}try{Nr(5,e,e.return)}catch(T){Ce(e,e.return,T)}}break;case 1:yt(t,e),Ct(e),r&512&&n!==null&&On(n,n.return);break;case 5:if(yt(t,e),Ct(e),r&512&&n!==null&&On(n,n.return),e.flags&32){var l=e.stateNode;try{Hn(l,"")}catch(T){Ce(e,e.return,T)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,a=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Ys(l,o),Xl(a,s);var v=Xl(a,o);for(s=0;s<u.length;s+=2){var k=u[s],w=u[s+1];k==="style"?ti(l,w):k==="dangerouslySetInnerHTML"?Js(l,w):k==="children"?Hn(l,w):Ee(l,k,w,v)}switch(a){case"input":Hl(l,o);break;case"textarea":Gs(l,o);break;case"select":var y=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var P=o.value;P!=null?mn(l,!!o.multiple,P,!1):y!==!!o.multiple&&(o.defaultValue!=null?mn(l,!!o.multiple,o.defaultValue,!0):mn(l,!!o.multiple,o.multiple?[]:"",!1))}l[fr]=o}catch(T){Ce(e,e.return,T)}}break;case 6:if(yt(t,e),Ct(e),r&4){if(e.stateNode===null)throw Error(f(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(T){Ce(e,e.return,T)}}break;case 3:if(yt(t,e),Ct(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{tr(t.containerInfo)}catch(T){Ce(e,e.return,T)}break;case 4:yt(t,e),Ct(e);break;case 13:yt(t,e),Ct(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(Ss=_e())),r&4&&xu(e);break;case 22:if(k=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(v=Qe)||k,yt(t,e),Qe=v):yt(t,e),Ct(e),r&8192){if(v=e.memoizedState!==null,(e.stateNode.isHidden=v)&&!k&&(e.mode&1)!==0)for(z=e,k=e.child;k!==null;){for(w=z=k;z!==null;){switch(y=z,P=y.child,y.tag){case 0:case 11:case 14:case 15:Nr(4,y,y.return);break;case 1:On(y,y.return);var M=y.stateNode;if(typeof M.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,M.props=t.memoizedProps,M.state=t.memoizedState,M.componentWillUnmount()}catch(T){Ce(r,n,T)}}break;case 5:On(y,y.return);break;case 22:if(y.memoizedState!==null){Su(w);continue}}P!==null?(P.return=y,z=P):Su(w)}k=k.sibling}e:for(k=null,w=e;;){if(w.tag===5){if(k===null){k=w;try{l=w.stateNode,v?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=w.stateNode,u=w.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=ei("display",s))}catch(T){Ce(e,e.return,T)}}}else if(w.tag===6){if(k===null)try{w.stateNode.nodeValue=v?"":w.memoizedProps}catch(T){Ce(e,e.return,T)}}else if((w.tag!==22&&w.tag!==23||w.memoizedState===null||w===e)&&w.child!==null){w.child.return=w,w=w.child;continue}if(w===e)break e;for(;w.sibling===null;){if(w.return===null||w.return===e)break e;k===w&&(k=null),w=w.return}k===w&&(k=null),w.sibling.return=w.return,w=w.sibling}}break;case 19:yt(t,e),Ct(e),r&4&&xu(e);break;case 21:break;default:yt(t,e),Ct(e)}}function Ct(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(hu(n)){var r=n;break e}n=n.return}throw Error(f(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Hn(l,""),r.flags&=-33);var o=vu(e);ys(e,o,l);break;case 3:case 4:var s=r.stateNode.containerInfo,a=vu(e);xs(e,a,s);break;default:throw Error(f(161))}}catch(u){Ce(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Fd(e,t,n){z=e,ku(e)}function ku(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var l=z,o=l.child;if(l.tag===22&&r){var s=l.memoizedState!==null||wl;if(!s){var a=l.alternate,u=a!==null&&a.memoizedState!==null||Qe;a=wl;var v=Qe;if(wl=s,(Qe=u)&&!v)for(z=l;z!==null;)s=z,u=s.child,s.tag===22&&s.memoizedState!==null?Nu(l):u!==null?(u.return=s,z=u):Nu(l);for(;o!==null;)z=o,ku(o),o=o.sibling;z=l,wl=a,Qe=v}wu(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,z=o):wu(e)}}function wu(e){for(;z!==null;){var t=z;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Qe||Sl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:gt(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Sa(t,o,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Sa(t,s,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var v=t.alternate;if(v!==null){var k=v.memoizedState;if(k!==null){var w=k.dehydrated;w!==null&&tr(w)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(f(163))}Qe||t.flags&512&&gs(t)}catch(y){Ce(t,t.return,y)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function Su(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function Nu(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Sl(4,t)}catch(u){Ce(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(u){Ce(t,l,u)}}var o=t.return;try{gs(t)}catch(u){Ce(t,o,u)}break;case 5:var s=t.return;try{gs(t)}catch(u){Ce(t,s,u)}}}catch(u){Ce(t,t.return,u)}if(t===e){z=null;break}var a=t.sibling;if(a!==null){a.return=t.return,z=a;break}z=t.return}}var Ad=Math.ceil,Nl=me.ReactCurrentDispatcher,ks=me.ReactCurrentOwner,ft=me.ReactCurrentBatchConfig,se=0,Fe=null,Me=null,Be=0,ot=0,In=Bt(0),Re=0,jr=null,un=0,jl=0,ws=0,Cr=null,Je=null,Ss=0,Fn=1/0,Rt=null,Cl=!1,Ns=null,Yt=null,El=!1,Kt=null,_l=0,Er=0,js=null,Pl=-1,zl=0;function Xe(){return(se&6)!==0?_e():Pl!==-1?Pl:Pl=_e()}function Xt(e){return(e.mode&1)===0?1:(se&2)!==0&&Be!==0?Be&-Be:wd.transition!==null?(zl===0&&(zl=vi()),zl):(e=ue,e!==0||(e=window.event,e=e===void 0?16:Ci(e.type)),e)}function kt(e,t,n,r){if(50<Er)throw Er=0,js=null,Error(f(185));Gn(e,n,r),((se&2)===0||e!==Fe)&&(e===Fe&&((se&2)===0&&(jl|=n),Re===4&&Gt(e,Be)),et(e,r),n===1&&se===0&&(t.mode&1)===0&&(Fn=_e()+500,rl&&bt()))}function et(e,t){var n=e.callbackNode;wc(e,t);var r=Ar(e,e===Fe?Be:0);if(r===0)n!==null&&pi(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&pi(n),t===1)e.tag===0?kd(Cu.bind(null,e)):ca(Cu.bind(null,e)),vd(function(){(se&6)===0&&bt()}),n=null;else{switch(gi(r)){case 1:n=no;break;case 4:n=mi;break;case 16:n=Dr;break;case 536870912:n=hi;break;default:n=Dr}n=Ru(n,ju.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ju(e,t){if(Pl=-1,zl=0,(se&6)!==0)throw Error(f(327));var n=e.callbackNode;if(An()&&e.callbackNode!==n)return null;var r=Ar(e,e===Fe?Be:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ml(e,r);else{t=r;var l=se;se|=2;var o=_u();(Fe!==e||Be!==t)&&(Rt=null,Fn=_e()+500,dn(e,t));do try{Bd();break}catch(a){Eu(e,a)}while(!0);Vo(),Nl.current=o,se=l,Me!==null?t=0:(Fe=null,Be=0,t=Re)}if(t!==0){if(t===2&&(l=ro(e),l!==0&&(r=l,t=Cs(e,l))),t===1)throw n=jr,dn(e,0),Gt(e,r),et(e,_e()),n;if(t===6)Gt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Ud(l)&&(t=Ml(e,r),t===2&&(o=ro(e),o!==0&&(r=o,t=Cs(e,o))),t===1))throw n=jr,dn(e,0),Gt(e,r),et(e,_e()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(f(345));case 2:fn(e,Je,Rt);break;case 3:if(Gt(e,r),(r&130023424)===r&&(t=Ss+500-_e(),10<t)){if(Ar(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Xe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Lo(fn.bind(null,e,Je,Rt),t);break}fn(e,Je,Rt);break;case 4:if(Gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var s=31-mt(r);o=1<<s,s=t[s],s>l&&(l=s),r&=~o}if(r=l,r=_e()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Ad(r/1960))-r,10<r){e.timeoutHandle=Lo(fn.bind(null,e,Je,Rt),r);break}fn(e,Je,Rt);break;case 5:fn(e,Je,Rt);break;default:throw Error(f(329))}}}return et(e,_e()),e.callbackNode===n?ju.bind(null,e):null}function Cs(e,t){var n=Cr;return e.current.memoizedState.isDehydrated&&(dn(e,t).flags|=256),e=Ml(e,t),e!==2&&(t=Je,Je=n,t!==null&&Es(t)),e}function Es(e){Je===null?Je=e:Je.push.apply(Je,e)}function Ud(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!ht(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gt(e,t){for(t&=~ws,t&=~jl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-mt(t),r=1<<n;e[n]=-1,t&=~r}}function Cu(e){if((se&6)!==0)throw Error(f(327));An();var t=Ar(e,0);if((t&1)===0)return et(e,_e()),null;var n=Ml(e,t);if(e.tag!==0&&n===2){var r=ro(e);r!==0&&(t=r,n=Cs(e,r))}if(n===1)throw n=jr,dn(e,0),Gt(e,t),et(e,_e()),n;if(n===6)throw Error(f(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,fn(e,Je,Rt),et(e,_e()),null}function _s(e,t){var n=se;se|=1;try{return e(t)}finally{se=n,se===0&&(Fn=_e()+500,rl&&bt())}}function cn(e){Kt!==null&&Kt.tag===0&&(se&6)===0&&An();var t=se;se|=1;var n=ft.transition,r=ue;try{if(ft.transition=null,ue=1,e)return e()}finally{ue=r,ft.transition=n,se=t,(se&6)===0&&bt()}}function Ps(){ot=In.current,ve(In)}function dn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,hd(n)),Me!==null)for(n=Me.return;n!==null;){var r=n;switch(Fo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&tl();break;case 3:Rn(),ve(Ge),ve(be),Go();break;case 5:Ko(r);break;case 4:Rn();break;case 13:ve(Ne);break;case 19:ve(Ne);break;case 10:bo(r.type._context);break;case 22:case 23:Ps()}n=n.return}if(Fe=e,Me=e=Zt(e.current,null),Be=ot=t,Re=0,jr=null,ws=jl=un=0,Je=Cr=null,on!==null){for(t=0;t<on.length;t++)if(n=on[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var s=o.next;o.next=l,r.next=s}n.pending=r}on=null}return e}function Eu(e,t){do{var n=Me;try{if(Vo(),pl.current=gl,ml){for(var r=je.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ml=!1}if(an=0,Ie=Te=je=null,xr=!1,yr=0,ks.current=null,n===null||n.return===null){Re=1,jr=t,Me=null;break}e:{var o=e,s=n.return,a=n,u=t;if(t=Be,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var v=u,k=a,w=k.tag;if((k.mode&1)===0&&(w===0||w===11||w===15)){var y=k.alternate;y?(k.updateQueue=y.updateQueue,k.memoizedState=y.memoizedState,k.lanes=y.lanes):(k.updateQueue=null,k.memoizedState=null)}var P=Za(s);if(P!==null){P.flags&=-257,qa(P,s,a,o,t),P.mode&1&&Ga(o,v,t),t=P,u=v;var M=t.updateQueue;if(M===null){var T=new Set;T.add(u),t.updateQueue=T}else M.add(u);break e}else{if((t&1)===0){Ga(o,v,t),zs();break e}u=Error(f(426))}}else if(ye&&a.mode&1){var Pe=Za(s);if(Pe!==null){(Pe.flags&65536)===0&&(Pe.flags|=256),qa(Pe,s,a,o,t),$o(Dn(u,a));break e}}o=u=Dn(u,a),Re!==4&&(Re=2),Cr===null?Cr=[o]:Cr.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var p=Ka(o,u,t);wa(o,p);break e;case 1:a=u;var c=o.type,h=o.stateNode;if((o.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Yt===null||!Yt.has(h)))){o.flags|=65536,t&=-t,o.lanes|=t;var C=Xa(o,a,t);wa(o,C);break e}}o=o.return}while(o!==null)}zu(n)}catch(R){t=R,Me===n&&n!==null&&(Me=n=n.return);continue}break}while(!0)}function _u(){var e=Nl.current;return Nl.current=gl,e===null?gl:e}function zs(){(Re===0||Re===3||Re===2)&&(Re=4),Fe===null||(un&268435455)===0&&(jl&268435455)===0||Gt(Fe,Be)}function Ml(e,t){var n=se;se|=2;var r=_u();(Fe!==e||Be!==t)&&(Rt=null,dn(e,t));do try{$d();break}catch(l){Eu(e,l)}while(!0);if(Vo(),se=n,Nl.current=r,Me!==null)throw Error(f(261));return Fe=null,Be=0,Re}function $d(){for(;Me!==null;)Pu(Me)}function Bd(){for(;Me!==null&&!fc();)Pu(Me)}function Pu(e){var t=Tu(e.alternate,e,ot);e.memoizedProps=e.pendingProps,t===null?zu(e):Me=t,ks.current=null}function zu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Rd(n,t,ot),n!==null){Me=n;return}}else{if(n=Dd(n,t),n!==null){n.flags&=32767,Me=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Me=null;return}}if(t=t.sibling,t!==null){Me=t;return}Me=t=e}while(t!==null);Re===0&&(Re=5)}function fn(e,t,n){var r=ue,l=ft.transition;try{ft.transition=null,ue=1,Vd(e,t,n,r)}finally{ft.transition=l,ue=r}return null}function Vd(e,t,n,r){do An();while(Kt!==null);if((se&6)!==0)throw Error(f(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(f(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Sc(e,o),e===Fe&&(Me=Fe=null,Be=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||El||(El=!0,Ru(Dr,function(){return An(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=ft.transition,ft.transition=null;var s=ue;ue=1;var a=se;se|=4,ks.current=null,Id(e,n),yu(n,e),ad(zo),Br=!!Po,zo=Po=null,e.current=n,Fd(n),pc(),se=a,ue=s,ft.transition=o}else e.current=n;if(El&&(El=!1,Kt=e,_l=l),o=e.pendingLanes,o===0&&(Yt=null),vc(n.stateNode),et(e,_e()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Cl)throw Cl=!1,e=Ns,Ns=null,e;return(_l&1)!==0&&e.tag!==0&&An(),o=e.pendingLanes,(o&1)!==0?e===js?Er++:(Er=0,js=e):Er=0,bt(),null}function An(){if(Kt!==null){var e=gi(_l),t=ft.transition,n=ue;try{if(ft.transition=null,ue=16>e?16:e,Kt===null)var r=!1;else{if(e=Kt,Kt=null,_l=0,(se&6)!==0)throw Error(f(331));var l=se;for(se|=4,z=e.current;z!==null;){var o=z,s=o.child;if((z.flags&16)!==0){var a=o.deletions;if(a!==null){for(var u=0;u<a.length;u++){var v=a[u];for(z=v;z!==null;){var k=z;switch(k.tag){case 0:case 11:case 15:Nr(8,k,o)}var w=k.child;if(w!==null)w.return=k,z=w;else for(;z!==null;){k=z;var y=k.sibling,P=k.return;if(mu(k),k===v){z=null;break}if(y!==null){y.return=P,z=y;break}z=P}}}var M=o.alternate;if(M!==null){var T=M.child;if(T!==null){M.child=null;do{var Pe=T.sibling;T.sibling=null,T=Pe}while(T!==null)}}z=o}}if((o.subtreeFlags&2064)!==0&&s!==null)s.return=o,z=s;else e:for(;z!==null;){if(o=z,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Nr(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,z=p;break e}z=o.return}}var c=e.current;for(z=c;z!==null;){s=z;var h=s.child;if((s.subtreeFlags&2064)!==0&&h!==null)h.return=s,z=h;else e:for(s=c;z!==null;){if(a=z,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:Sl(9,a)}}catch(R){Ce(a,a.return,R)}if(a===s){z=null;break e}var C=a.sibling;if(C!==null){C.return=a.return,z=C;break e}z=a.return}}if(se=l,bt(),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(Or,e)}catch{}r=!0}return r}finally{ue=n,ft.transition=t}}return!1}function Mu(e,t,n){t=Dn(n,t),t=Ka(e,t,1),e=Wt(e,t,1),t=Xe(),e!==null&&(Gn(e,1,t),et(e,t))}function Ce(e,t,n){if(e.tag===3)Mu(e,e,n);else for(;t!==null;){if(t.tag===3){Mu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Yt===null||!Yt.has(r))){e=Dn(n,e),e=Xa(t,e,1),t=Wt(t,e,1),e=Xe(),t!==null&&(Gn(t,1,e),et(t,e));break}}t=t.return}}function bd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Xe(),e.pingedLanes|=e.suspendedLanes&n,Fe===e&&(Be&n)===n&&(Re===4||Re===3&&(Be&130023424)===Be&&500>_e()-Ss?dn(e,0):ws|=n),et(e,t)}function Lu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Fr,Fr<<=1,(Fr&130023424)===0&&(Fr=4194304)));var n=Xe();e=Mt(e,t),e!==null&&(Gn(e,t,n),et(e,n))}function Hd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Lu(e,n)}function Wd(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(f(314))}r!==null&&r.delete(t),Lu(e,n)}var Tu;Tu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)qe=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return qe=!1,Td(e,t,n);qe=(e.flags&131072)!==0}else qe=!1,ye&&(t.flags&1048576)!==0&&da(t,ol,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;kl(e,t),e=t.pendingProps;var l=En(t,be.current);Tn(t,n),l=Jo(null,t,r,e,l,n);var o=es();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(o=!0,nl(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Qo(t),l.updater=xl,t.stateNode=l,l._reactInternals=t,ss(t,r,e,n),t=cs(null,t,r,!0,o,n)):(t.tag=0,ye&&o&&Io(t),Ke(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(kl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Yd(r),e=gt(r,e),l){case 0:t=us(null,t,r,e,n);break e;case 1:t=lu(null,t,r,e,n);break e;case 11:t=Ja(null,t,r,e,n);break e;case 14:t=eu(null,t,r,gt(r.type,e),n);break e}throw Error(f(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:gt(r,l),us(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:gt(r,l),lu(e,t,r,l,n);case 3:e:{if(ou(t),e===null)throw Error(f(387));r=t.pendingProps,o=t.memoizedState,l=o.element,ka(e,t),dl(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=Dn(Error(f(423)),t),t=su(e,t,r,n,l);break e}else if(r!==l){l=Dn(Error(f(424)),t),t=su(e,t,r,n,l);break e}else for(lt=$t(t.stateNode.containerInfo.firstChild),rt=t,ye=!0,vt=null,n=xa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(zn(),r===l){t=Tt(e,t,n);break e}Ke(e,t,r,n)}t=t.child}return t;case 5:return Na(t),e===null&&Uo(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,s=l.children,Mo(r,l)?s=null:o!==null&&Mo(r,o)&&(t.flags|=32),ru(e,t),Ke(e,t,s,n),t.child;case 6:return e===null&&Uo(t),null;case 13:return iu(e,t,n);case 4:return Yo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Mn(t,null,r,n):Ke(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:gt(r,l),Ja(e,t,r,l,n);case 7:return Ke(e,t,t.pendingProps,n),t.child;case 8:return Ke(e,t,t.pendingProps.children,n),t.child;case 12:return Ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,s=l.value,de(al,r._currentValue),r._currentValue=s,o!==null)if(ht(o.value,s)){if(o.children===l.children&&!Ge.current){t=Tt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var u=a.firstContext;u!==null;){if(u.context===r){if(o.tag===1){u=Lt(-1,n&-n),u.tag=2;var v=o.updateQueue;if(v!==null){v=v.shared;var k=v.pending;k===null?u.next=u:(u.next=k.next,k.next=u),v.pending=u}}o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),Ho(o.return,n,t),a.lanes|=n;break}u=u.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(f(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),Ho(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Ke(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Tn(t,n),l=ct(l),r=r(l),t.flags|=1,Ke(e,t,r,n),t.child;case 14:return r=t.type,l=gt(r,t.pendingProps),l=gt(r.type,l),eu(e,t,r,l,n);case 15:return tu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:gt(r,l),kl(e,t),t.tag=1,Ze(r)?(e=!0,nl(t)):e=!1,Tn(t,n),Qa(t,r,l),ss(t,r,l,n),cs(null,t,r,!0,e,n);case 19:return uu(e,t,n);case 22:return nu(e,t,n)}throw Error(f(156,t.tag))};function Ru(e,t){return fi(e,t)}function Qd(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,r){return new Qd(e,t,n,r)}function Ms(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yd(e){if(typeof e=="function")return Ms(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ue)return 11;if(e===Ye)return 14}return 2}function Zt(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ll(e,t,n,r,l,o){var s=2;if(r=e,typeof e=="function")Ms(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Se:return pn(n.children,l,o,t);case ce:s=8,l|=8;break;case oe:return e=pt(12,n,t,l|2),e.elementType=oe,e.lanes=o,e;case xe:return e=pt(13,n,t,l),e.elementType=xe,e.lanes=o,e;case Oe:return e=pt(19,n,t,l),e.elementType=Oe,e.lanes=o,e;case ae:return Tl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case I:s=10;break e;case re:s=9;break e;case Ue:s=11;break e;case Ye:s=14;break e;case Q:s=16,r=null;break e}throw Error(f(130,e==null?e:typeof e,""))}return t=pt(s,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function pn(e,t,n,r){return e=pt(7,e,r,t),e.lanes=n,e}function Tl(e,t,n,r){return e=pt(22,e,r,t),e.elementType=ae,e.lanes=n,e.stateNode={isHidden:!1},e}function Ls(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function Ts(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Kd(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lo(0),this.expirationTimes=lo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lo(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Rs(e,t,n,r,l,o,s,a,u){return e=new Kd(e,t,n,a,u),t===1?(t=1,o===!0&&(t|=8)):t=0,o=pt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qo(o),e}function Xd(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Du(e){if(!e)return Vt;e=e._reactInternals;e:{if(en(e)!==e||e.tag!==1)throw Error(f(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(f(171))}if(e.tag===1){var n=e.type;if(Ze(n))return aa(e,n,t)}return t}function Ou(e,t,n,r,l,o,s,a,u){return e=Rs(n,r,!0,e,l,o,s,a,u),e.context=Du(null),n=e.current,r=Xe(),l=Xt(n),o=Lt(r,l),o.callback=t??null,Wt(n,o,l),e.current.lanes=l,Gn(e,l,r),et(e,r),e}function Rl(e,t,n,r){var l=t.current,o=Xe(),s=Xt(l);return n=Du(n),t.context===null?t.context=n:t.pendingContext=n,t=Lt(o,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Wt(l,t,s),e!==null&&(kt(e,l,s,o),cl(e,l,s)),s}function Dl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Iu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ds(e,t){Iu(e,t),(e=e.alternate)&&Iu(e,t)}function Gd(){return null}var Fu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Os(e){this._internalRoot=e}Ol.prototype.render=Os.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(f(409));Rl(e,t,null,null)},Ol.prototype.unmount=Os.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cn(function(){Rl(null,e,null,null)}),t[Et]=null}};function Ol(e){this._internalRoot=e}Ol.prototype.unstable_scheduleHydration=function(e){if(e){var t=ki();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ft.length&&t!==0&&t<Ft[n].priority;n++);Ft.splice(n,0,e),n===0&&Ni(e)}};function Is(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Il(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Au(){}function Zd(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var v=Dl(s);o.call(v)}}var s=Ou(t,r,e,0,null,!1,!1,"",Au);return e._reactRootContainer=s,e[Et]=s.current,cr(e.nodeType===8?e.parentNode:e),cn(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var v=Dl(u);a.call(v)}}var u=Rs(e,0,!1,null,null,!1,!1,"",Au);return e._reactRootContainer=u,e[Et]=u.current,cr(e.nodeType===8?e.parentNode:e),cn(function(){Rl(t,u,n,r)}),u}function Fl(e,t,n,r,l){var o=n._reactRootContainer;if(o){var s=o;if(typeof l=="function"){var a=l;l=function(){var u=Dl(s);a.call(u)}}Rl(t,s,e,l)}else s=Zd(n,t,e,l,r);return Dl(s)}xi=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Xn(t.pendingLanes);n!==0&&(oo(t,n|1),et(t,_e()),(se&6)===0&&(Fn=_e()+500,bt()))}break;case 13:cn(function(){var r=Mt(e,1);if(r!==null){var l=Xe();kt(r,e,1,l)}}),Ds(e,1)}},so=function(e){if(e.tag===13){var t=Mt(e,134217728);if(t!==null){var n=Xe();kt(t,e,134217728,n)}Ds(e,134217728)}},yi=function(e){if(e.tag===13){var t=Xt(e),n=Mt(e,t);if(n!==null){var r=Xe();kt(n,e,t,r)}Ds(e,t)}},ki=function(){return ue},wi=function(e,t){var n=ue;try{return ue=e,t()}finally{ue=n}},ql=function(e,t,n){switch(t){case"input":if(Hl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=el(r);if(!l)throw Error(f(90));it(r),Hl(r,l)}}}break;case"textarea":Gs(e,n);break;case"select":t=n.value,t!=null&&mn(e,!!n.multiple,t,!1)}},oi=_s,si=cn;var qd={usingClientEntryPoint:!1,Events:[pr,jn,el,ri,li,_s]},_r={findFiberByHostInstance:tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jd={bundleType:_r.bundleType,version:_r.version,rendererPackageName:_r.rendererPackageName,rendererConfig:_r.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:me.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ci(e),e===null?null:e.stateNode},findFiberByHostInstance:_r.findFiberByHostInstance||Gd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Al.isDisabled&&Al.supportsFiber)try{Or=Al.inject(Jd),wt=Al}catch{}}return tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qd,tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Is(t))throw Error(f(200));return Xd(e,t,null,n)},tt.createRoot=function(e,t){if(!Is(e))throw Error(f(299));var n=!1,r="",l=Fu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Rs(e,1,!1,null,null,n,!1,r,l),e[Et]=t.current,cr(e.nodeType===8?e.parentNode:e),new Os(t)},tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=ci(t),e=e===null?null:e.stateNode,e},tt.flushSync=function(e){return cn(e)},tt.hydrate=function(e,t,n){if(!Il(t))throw Error(f(200));return Fl(null,e,t,!0,n)},tt.hydrateRoot=function(e,t,n){if(!Is(e))throw Error(f(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",s=Fu;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Ou(t,null,e,1,n??null,l,!1,o,s),e[Et]=t.current,cr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Ol(t)},tt.render=function(e,t,n){if(!Il(t))throw Error(f(200));return Fl(null,e,t,!1,n)},tt.unmountComponentAtNode=function(e){if(!Il(e))throw Error(f(40));return e._reactRootContainer?(cn(function(){Fl(null,null,e,!1,function(){e._reactRootContainer=null,e[Et]=null})}),!0):!1},tt.unstable_batchedUpdates=_s,tt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Il(n))throw Error(f(200));if(e==null||e._reactInternals===void 0)throw Error(f(38));return Fl(e,t,n,!1,r)},tt.version="18.3.1-next-f1338f8080-20240426",tt}var Qu;function uf(){if(Qu)return Us.exports;Qu=1;function g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g)}catch(N){console.error(N)}}return g(),Us.exports=af(),Us.exports}var Yu;function cf(){if(Yu)return Ul;Yu=1;var g=uf();return Ul.createRoot=g.createRoot,Ul.hydrateRoot=g.hydrateRoot,Ul}var df=cf();const ff=ec(df);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=g=>g.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tc=(...g)=>g.filter((N,f,U)=>!!N&&N.trim()!==""&&U.indexOf(N)===f).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=A.forwardRef(({color:g="currentColor",size:N=24,strokeWidth:f=2,absoluteStrokeWidth:U,className:L="",children:b,iconNode:ne,...K},D)=>A.createElement("svg",{ref:D,...mf,width:N,height:N,stroke:g,strokeWidth:U?Number(f)*24/Number(N):f,className:tc("lucide",L),...K},[...ne.map(([$,Z])=>A.createElement($,Z)),...Array.isArray(b)?b:[b]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=(g,N)=>{const f=A.forwardRef(({className:U,...L},b)=>A.createElement(hf,{ref:b,iconNode:N,className:tc(`lucide-${pf(g)}`,U),...L}));return f.displayName=`${g}`,f};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=ze("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=ze("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xf=ze("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nc=ze("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=ze("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=ze("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kf=ze("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zr=ze("HandCoins",[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17",key:"geh8rc"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",key:"1fto5m"}],["path",{d:"m2 16 6 6",key:"1pfhp9"}],["circle",{cx:"16",cy:"9",r:"2.9",key:"1n0dlu"}],["circle",{cx:"6",cy:"5",r:"3",key:"151irh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=ze("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=ze("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=ze("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vs=ze("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=ze("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=ze("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=ze("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=ze("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bl=ze("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=ze("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=ze("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vl=ze("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hs=ze("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),_f="2.5.0";function Pf(g){if(!("serviceWorker"in navigator))return()=>{};let N=!0;return navigator.serviceWorker.getRegistration().then(f=>{!f||!N||(f.waiting&&g(),f.addEventListener("updatefound",()=>{const U=f.installing;U&&U.addEventListener("statechange",()=>{U.state==="installed"&&navigator.serviceWorker.controller&&N&&g()})}),f.update().catch(()=>{}))}),()=>{N=!1}}async function Zu(){if(!navigator.onLine)return"offline";if("serviceWorker"in navigator)try{const g=await navigator.serviceWorker.getRegistration();g&&(await g.update(),g.waiting&&g.waiting.postMessage({type:"SKIP_WAITING"}))}catch{}if("caches"in window)try{const g=await caches.keys();await Promise.all(g.map(N=>caches.delete(N)))}catch{}return window.location.reload(),"updating"}const zf="prestacontrol_offline_db",$n="state_store",bl="app_state_v1",rc={loans:[],settings:{currencySymbol:"S/",theme:"light"}};function lc(){return new Promise((g,N)=>{const f=indexedDB.open(zf,1);f.onupgradeneeded=()=>{f.result.objectStoreNames.contains($n)||f.result.createObjectStore($n)},f.onsuccess=()=>g(f.result),f.onerror=()=>N(f.error)})}async function Mf(){try{const g=await lc(),N=await new Promise(f=>{const L=g.transaction($n,"readonly").objectStore($n).get(bl);L.onsuccess=()=>f(L.result??null),L.onerror=()=>f(null)});if(N&&Array.isArray(N.loans))return N}catch{}try{const g=localStorage.getItem(bl);if(g){const N=JSON.parse(g);if(N&&Array.isArray(N.loans))return N}}catch{}return rc}async function Lf(g){try{localStorage.setItem(bl,JSON.stringify(g))}catch{}try{const N=await lc();await new Promise((f,U)=>{const L=N.transaction($n,"readwrite");L.objectStore($n).put(g,bl),L.oncomplete=()=>f(),L.onerror=()=>U(L.error)})}catch{}}function Bn(g){const N=g.payments.reduce((f,U)=>f+U.amount,0);return Math.round(N*100)/100}function st(g){return Math.max(0,Math.round((g.amount-Bn(g))*100)/100)}function Un(g){if(st(g)<=.009)return"paid";const f=new Date().toISOString().slice(0,10);return g.dueDate&&g.dueDate<f?"overdue":Bn(g)>0?"partial":"pending"}let __hideAmt=!1;function fe(g,N="S/",forceShow=!1){return __hideAmt&&!forceShow?`${N} ••••`:`${N} ${g.toLocaleString("es-PE",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function Mr(g){if(!g)return"";const[N,f,U]=g.split("-");return`${U}/${f}/${N}`}function qu(g,N,f,cfg){
  const U=N.filter($=>$.direction==="lent"&&st($)>.009),L=N.filter($=>$.direction==="borrowed"&&st($)>.009),b=U.reduce(($,Z)=>$+st(Z),0),ne=L.reduce(($,Z)=>$+st(Z),0),K=Math.round((b-ne)*100)/100;
  const tone=(cfg&&cfg.waTone)||"friendly",payInfo=((cfg&&cfg.myPaymentInfo)||"").trim();
  const header=tone==="direct"?`Resumen de cuentas — ${g}:`:tone==="summary"?`Hola ${g} 👋, resumen rápido de saldo:`:`Hola ${g} 👋, te paso el resumen de cuentas:`;
  const D=[header,""];
  if(U.length===0&&L.length===0){D.push("✅ ¡Estamos a mano! Saldo pendiente: "+fe(0,f,!0));return D.join("\n")}
  if(tone!=="summary"){
    if(U.length>0){
      D.push("📤 *Lo que yo puse / te presté:*");
      U.forEach(($,Z)=>{const q=Bn($),X=st($);D.push(`${Z+1}. *${$.concept}* (${Mr($.date)})`);D.push(`   Total: ${fe($.amount,f,!0)} | Abonado: ${fe(q,f,!0)} | *Falta: ${fe(X,f,!0)}*`)});
      D.push("");
    }
    if(L.length>0){
      D.push("📥 *Lo que tú pusiste / te debo:*");
      L.forEach(($,Z)=>{const q=Bn($),X=st($);D.push(`${Z+1}. *${$.concept}* (${Mr($.date)})`);D.push(`   Total: ${fe($.amount,f,!0)} | Abonado: ${fe(q,f,!0)} | *Falta: ${fe(X,f,!0)}*`)});
      D.push("");
    }
  }
  if(K>.009){
    D.push(`💰 *Balance neto: Me debes ${fe(K,f,!0)}*`);
    if(payInfo) D.push("",`💳 *Datos de pago:* ${payInfo}`);
  }else if(K<-.009){
    D.push(`💸 *Balance neto: Te debo ${fe(Math.abs(K),f,!0)}*`);
  }else{
    D.push(`🤝 *Balance neto: ¡Estamos a mano! (${fe(0,f,!0)})*`);
  }
  return D.join("\n");
}
function downloadIcs(ln,curr){
  if(!ln||!ln.dueDate)return;
  const d=ln.dueDate.replace(/-/g,"");
  const dt=new Date(ln.dueDate+"T12:00:00");
  dt.setDate(dt.getDate()+1);
  const dNext=dt.toISOString().slice(0,10).replace(/-/g,"");
  const pend=st(ln);
  const dirTxt=ln.direction==="lent"?"Cobrar a":"Pagar a";
  const summary=`PrestaControl: ${dirTxt} ${ln.personName} (${fe(pend,curr,!0)})`;
  const desc=`${ln.concept}${ln.notes?" — Nota: "+ln.notes:""}`.replace(/\r?\n/g," ");
  const ics=[
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//PrestaControl//PWA//ES","BEGIN:VEVENT",
    "UID:prestacontrol-"+ln.id+"@local",
    "DTSTART;VALUE=DATE:"+d,
    "DTEND;VALUE=DATE:"+dNext,
    "SUMMARY:"+summary,
    "DESCRIPTION:"+desc,
    "END:VEVENT","END:VCALENDAR"
  ].join("\r\n");
  const blob=new Blob([ics],{type:"text/calendar;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download=`recordatorio-${ln.personName.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${ln.dueDate}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
function Ju(){const g=new Date,N=f=>{const U=new Date(g);return U.setDate(U.getDate()+f),U.toISOString().slice(0,10)};return[{id:"demo-1",personName:"Camila",direction:"lent",amount:350,concept:"Pago de recibo y supermercado",date:N(-18),dueDate:N(5),method:"Yape",notes:"Quedó en devolver en dos partes",payments:[{id:"pay-1",date:N(-7),amount:150,method:"Yape",note:"Primer abono"}],createdAt:new Date().toISOString()},{id:"demo-2",personName:"Camila",direction:"lent",amount:120,concept:"Entradas cine y cena",date:N(-5),method:"Plin",payments:[],createdAt:new Date().toISOString()},{id:"demo-3",personName:"Carlos",direction:"lent",amount:200,concept:"Préstamo pasajes y menú",date:N(-25),dueDate:N(-3),method:"Efectivo",payments:[],createdAt:new Date().toISOString()},{id:"demo-4",personName:"Camila",direction:"lent",amount:85,concept:"Farmacia",date:N(-30),method:"Yape",payments:[{id:"pay-2",date:N(-20),amount:85,method:"Yape",note:"Cancelado completo"}],createdAt:new Date().toISOString()}]}const Ws=["Yape","Plin","Efectivo","Transferencia","Tarjeta"],Tf=({open:g,initialLoan:il,prefillPerson:pfp,onClose:N,existingPeople:f,personPhones:pp,currencySymbol:U,onSave:L,onSaveBatch:LB})=>{const[b,ne]=A.useState("lent"),[K,D]=A.useState(""),[$,Z]=A.useState(""),[q,X]=A.useState(""),[pe,ke]=A.useState(""),[J,H]=A.useState(()=>new Date().toISOString().slice(0,10)),[we,De]=A.useState(""),[Ee,me]=A.useState("Yape"),[Le,ge]=A.useState(""),[Se,ce]=A.useState(""),[useCuotas,setUseCuotas]=A.useState(!1),[numCuotas,setNumCuotas]=A.useState("2"),[freqCuotas,setFreqCuotas]=A.useState("monthly"),[showPM,setShowPM]=A.useState(!1);if(A.useEffect(()=>{if(!g)return;ce(""),setUseCuotas(!1),setNumCuotas("2"),setFreqCuotas("monthly"),setShowPM(!1);if(il){ne(il.direction||"lent"),D(il.personName||""),Z(il.phone||""),X(String(il.amount??"")),ke(il.concept||""),H(il.date||new Date().toISOString().slice(0,10)),De(il.dueDate||""),me(il.method||"Yape"),ge(il.notes||"")}else{ne("lent"),D((pfp&&pfp.personName)||""),Z((pfp&&pfp.phone)||""),X(""),ke(""),H(new Date().toISOString().slice(0,10)),De(""),me("Yape"),ge("")}},[g,il,pfp]),!g)return null;const addFreq=(baseIso,step,freq)=>{const d=new Date(baseIso+"T12:00:00");if(freq==="weekly")d.setDate(d.getDate()+step*7);else if(freq==="biweekly")d.setDate(d.getDate()+step*15);else d.setMonth(d.getMonth()+step);return d.toISOString().slice(0,10)};const oe=I=>{I.preventDefault();const re=parseFloat(q.replace(",","."));if(!K.trim()){ce("Ingresa el nombre de la persona.");return}if(!Number.isFinite(re)||re<=0){ce("Ingresa un monto válido mayor a 0.");return}if(!pe.trim()){ce("Ingresa un concepto breve.");return}const totalAmt=Math.round(re*100)/100;const nC=Math.max(2,Math.min(24,parseInt(numCuotas,10)||2));if(!il&&useCuotas&&LB){const baseC=Math.floor(totalAmt/nC*100)/100;const firstDue=we||addFreq(J,1,freqCuotas);const items=[];let acc=0;for(let k=0;k<nC;k++){const amt=k===nC-1?Math.round((totalAmt-acc)*100)/100:baseC;acc=Math.round((acc+amt)*100)/100;const due=k===0?firstDue:addFreq(firstDue,k,freqCuotas);items.push({personName:K.trim(),phone:$.trim()||void 0,direction:b,amount:amt,concept:`${pe.trim()} (Cuota ${k+1}/${nC})`,date:J,dueDate:due,method:Ee,notes:Le.trim()||void 0})}LB(items),N();return}L({personName:K.trim(),phone:$.trim()||void 0,direction:b,amount:totalAmt,concept:pe.trim(),date:J,dueDate:we||void 0,method:Ee,notes:Le.trim()||void 0}),N()};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm p-0 sm:p-4",children:i.jsxs("div",{className:"w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[92vh] overflow-y-auto pc-modal-anim",children:[i.jsx("div",{className:"sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mt-2.5"}),i.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(zr,{className:"w-5 h-5 text-emerald-600 dark:text-emerald-400"}),i.jsx("h2",{className:"font-semibold text-base",children:il?"Editar Préstamo / Deuda":"Nuevo Préstamo / Deuda"})]}),i.jsx("button",{onClick:N,className:"p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",children:i.jsx(Hs,{className:"w-4 h-4"})})]}),i.jsxs("form",{onSubmit:oe,className:"p-5 space-y-4",children:[i.jsxs("div",{className:"grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800",children:[i.jsx("button",{type:"button",onClick:()=>ne("lent"),className:`py-2 rounded-lg text-sm font-medium transition ${b==="lent"?"bg-emerald-600 text-white shadow-sm":"text-slate-600 dark:text-slate-300"}`,children:"Yo presté (Me deben)"}),i.jsx("button",{type:"button",onClick:()=>ne("borrowed"),className:`py-2 rounded-lg text-sm font-medium transition ${b==="borrowed"?"bg-rose-600 text-white shadow-sm":"text-slate-600 dark:text-slate-300"}`,children:"Me prestaron (Debo)"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Persona"}),i.jsxs("div",{className:"relative",children:[i.jsx("input",{type:"text",placeholder:"Escribe o elige una persona...",value:K,onFocus:()=>f.length>0&&setShowPM(!0),onChange:I=>{D(I.target.value),f.length>0&&setShowPM(!0)},className:"w-full px-3 pr-9 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"}),f.length>0&&i.jsx("button",{type:"button",onClick:()=>setShowPM(v=>!v),"aria-label":"Desplegar personas registradas",className:"absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:showPM?i.jsx(xf,{className:"w-4 h-4"}):i.jsx(gf,{className:"w-4 h-4"})}),showPM&&f.length>0&&(()=>{const qP=K.trim().toLowerCase();const matches=qP?f.filter(p=>p.toLowerCase().includes(qP)):f;const exact=f.some(p=>p.toLowerCase()===qP);return i.jsxs("div",{className:"absolute left-0 right-0 mt-1 z-30 max-h-48 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl divide-y divide-slate-100 dark:divide-slate-800",children:[matches.map(p=>{const k=p.trim().replace(/\s+/g," ").toLowerCase();const ph=pp&&pp[k];return i.jsxs("button",{type:"button",onClick:()=>{D(p),ph&&!$.trim()&&Z(ph),setShowPM(!1)},className:"w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition",children:[i.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[i.jsx(PersonAvatar,{name:p,size:"sm"}),i.jsx("span",{className:"font-medium truncate",children:p})]}),ph&&i.jsx("span",{className:"text-[11px] text-slate-400 shrink-0 tabular-nums",children:ph})]},p)}),qP&&!exact&&i.jsxs("button",{type:"button",onClick:()=>setShowPM(!1),className:"w-full px-3 py-2 text-left text-xs text-emerald-600 dark:text-emerald-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800",children:["+ Usar nuevo nombre: «",K.trim(),"»"]})]})})()]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsxs("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:["Monto (",U,")"]}),i.jsx("input",{type:"text",inputMode:"decimal",placeholder:"0.00",value:q,onChange:I=>X(I.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-lg font-semibold tabular-nums focus:ring-2 focus:ring-emerald-500 outline-none"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Método"}),i.jsx("select",{value:Ee,onChange:I=>me(I.target.value),className:"w-full px-2 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:ring-2 focus:ring-emerald-500 outline-none",children:Ws.map(I=>i.jsx("option",{value:I,children:I},I))})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Concepto / Motivo"}),i.jsx("input",{type:"text",placeholder:"Ej: Almuerzo, recibo de luz, pasajes...",value:pe,onChange:I=>ke(I.target.value),className:"w-full px-2 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Fecha préstamo"}),i.jsx("input",{type:"date",value:J,onChange:I=>H(I.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Fecha límite (opcional)"}),i.jsx("input",{type:"date",value:we,onChange:I=>De(I.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"})]})]}),!il&&i.jsxs("div",{className:"rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 space-y-2.5",children:[i.jsxs("label",{className:"flex items-center gap-2 text-xs font-medium cursor-pointer select-none",children:[i.jsx("input",{type:"checkbox",checked:useCuotas,onChange:I=>setUseCuotas(I.target.checked),className:"rounded border-slate-300"}),"Dividir en cuotas automáticas"]}),useCuotas&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[i.jsxs("div",{children:[i.jsx("label",{className:"block text-[11px] text-slate-500 mb-1",children:"N° de cuotas"}),i.jsx("input",{type:"number",min:"2",max:"24",value:numCuotas,onChange:I=>setNumCuotas(I.target.value),className:"w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs tabular-nums"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-[11px] text-slate-500 mb-1",children:"Frecuencia"}),i.jsxs("select",{value:freqCuotas,onChange:I=>setFreqCuotas(I.target.value),className:"w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs",children:[i.jsx("option",{value:"weekly",children:"Semanal"}),i.jsx("option",{value:"biweekly",children:"Quincenal"}),i.jsx("option",{value:"monthly",children:"Mensual"})]})]})]}),(parseFloat(q.replace(",","."))||0)>0&&i.jsxs("p",{className:"text-[11px] brand-text font-medium tabular-nums",children:[Math.max(2,Math.min(24,parseInt(numCuotas,10)||2))," cuotas de ~",fe((parseFloat(q.replace(",","."))||0)/Math.max(2,Math.min(24,parseInt(numCuotas,10)||2)),U,!0)," cada una"]})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"WhatsApp / Teléfono (opcional, ej. 51999888777)"}),i.jsx("input",{type:"tel",placeholder:"51999888777",value:$,onChange:I=>Z(I.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Notas (opcional)"}),i.jsx("textarea",{rows:3,placeholder:"Ej: 10 agua\n20 taxi\n30 menú (o una nota normal)",value:Le,onChange:I=>ge(I.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm resize-y"}),(()=>{const ns=sumAmountsInNotes(Le);return ns.count>=2&&ns.total>0?i.jsxs("div",{className:"mt-1.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-xs",children:[i.jsxs("span",{className:"text-emerald-700 dark:text-emerald-300 font-medium tabular-nums",children:["Suma en notas (",ns.count,"): ",i.jsx("strong",{children:fe(ns.total,U,!0)})]}),i.jsx("button",{type:"button",onClick:()=>X(ns.total.toFixed(2)),className:"px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold whitespace-nowrap",children:"Usar como monto"})]}):null})()]}),Se&&i.jsx("p",{className:"text-xs text-rose-500 font-medium",children:Se}),i.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[i.jsx("button",{type:"button",onClick:N,className:"px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",children:"Cancelar"}),i.jsx("button",{type:"submit",className:"px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm",children:il?"Guardar cambios":"Guardar"})]})]})]})})},Rf=({loan:g,initialPayment:ip,currencySymbol:N,onClose:f,onSave:U,onUpdate:upPay})=>{const L=g?st(g):0,[b,ne]=A.useState(""),[K,D]=A.useState(()=>new Date().toISOString().slice(0,10)),[$,Z]=A.useState("Yape"),[q,X]=A.useState(""),[pe,ke]=A.useState("");if(A.useEffect(()=>{if(!g)return;ke("");if(ip){ne(String(ip.amount)),D(ip.date||new Date().toISOString().slice(0,10)),Z(ip.method||"Yape"),X(ip.note||"")}else{ne(String(st(g))),D(new Date().toISOString().slice(0,10)),Z(g.method),X("")}},[g,ip]),!g)return null;const J=H=>{H.preventDefault();const we=parseFloat(b.replace(",","."));if(!Number.isFinite(we)||we<=0){ke("Ingresa un monto válido.");return}const payload={date:K,amount:Math.round(we*100)/100,method:$,note:q.trim()||(we>=L?"Cancelación total":"Abono parcial")};ip&&upPay?upPay(g.id,ip.id,payload):U(g.id,payload),f()};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm p-0 sm:p-4",children:i.jsxs("div",{className:"w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden pc-modal-anim",children:[i.jsx("div",{className:"sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mt-2.5"}),i.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(nc,{className:"w-5 h-5 text-emerald-600 dark:text-emerald-400"}),i.jsx("h2",{className:"font-semibold text-base",children:ip?"Editar Abono / Pago":"Registrar Abono / Pago"})]}),i.jsx("button",{onClick:f,className:"p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",children:i.jsx(Hs,{className:"w-4 h-4"})})]}),i.jsxs("form",{onSubmit:J,className:"p-5 space-y-4",children:[i.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1",children:[i.jsxs("div",{className:"font-semibold text-sm",children:[g.personName," — ",g.concept]}),i.jsxs("div",{className:"text-slate-500 dark:text-slate-400 tabular-nums",children:["Saldo pendiente actual:"," ",i.jsx("strong",{className:"text-emerald-600 dark:text-emerald-400",children:fe(L,N)})]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsxs("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:["Monto recibido (",N,")"]}),i.jsx("input",{type:"text",inputMode:"decimal",value:b,onChange:H=>ne(H.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-lg font-semibold tabular-nums focus:ring-2 focus:ring-emerald-500 outline-none"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Método"}),i.jsx("select",{value:$,onChange:H=>Z(H.target.value),className:"w-full px-2 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",children:Ws.map(H=>i.jsx("option",{value:H,children:H},H))})]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Fecha"}),i.jsx("input",{type:"date",value:K,onChange:H=>D(H.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Nota (opcional)"}),i.jsx("input",{type:"text",placeholder:"Ej: Yapeo parcial",value:q,onChange:H=>X(H.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"})]})]}),pe&&i.jsx("p",{className:"text-xs text-rose-500 font-medium",children:pe}),i.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[i.jsx("button",{type:"button",onClick:f,className:"px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",children:"Cancelar"}),i.jsx("button",{type:"submit",className:"px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm",children:"Guardar abono"})]})]})]})})},Df=({open:g,onClose:N,existingPeople:f,currencySymbol:U,onSaveBatch:L})=>{const[b,ne]=A.useState("me"),[K,D]=A.useState(""),[$,Z]=A.useState(""),[q,X]=A.useState(""),[pe,ke]=A.useState(()=>new Date().toISOString().slice(0,10)),[J,H]=A.useState("Yape"),[we,De]=A.useState(!0),[Ee,me]=A.useState([""]),[Le,ge]=A.useState("2"),[Se,ce]=A.useState("");if(A.useEffect(()=>{g&&(ce(""),Z(""),X(""),D(""),ke(new Date().toISOString().slice(0,10)),De(!0),me([""]),ge("2"))},[g]),!g)return null;const oe=parseFloat(q.replace(",","."))||0,I=Ee.map(Q=>Q.trim()).filter(Boolean),re=I.length+(we?1:0),Ue=re>0&&oe>0?Math.round(oe/re*100)/100:0,xe=Math.max(1,parseInt(Le,10)||1),Oe=oe>0?Math.round(oe/xe*100)/100:0,Ye=Q=>{if(Q.preventDefault(),!$.trim()){ce("Ingresa el concepto del gasto (ej: Viaje — Entradas).");return}if(oe<=0){ce("Ingresa un monto total válido.");return}if(b==="me"){if(I.length===0){ce("Agrega al menos una persona para dividir.");return}const ae=I.map(E=>({personName:E,direction:"lent",amount:Ue,concept:$.trim(),date:pe,method:J,notes:`Dividido entre ${re} (total ${fe(oe,U)})`}));L(ae),N()}else{if(!K.trim()){ce("Indica quién pagó el gasto.");return}L([{personName:K.trim(),direction:"borrowed",amount:Oe,concept:$.trim(),date:pe,method:J,notes:`Mi parte de ${fe(oe,U)} entre ${xe}`}]),N()}};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm p-0 sm:p-4",children:i.jsxs("div",{className:"w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[92vh] overflow-y-auto",children:[i.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(Vl,{className:"w-5 h-5 text-indigo-600 dark:text-indigo-400"}),i.jsx("h2",{className:"font-semibold text-base",children:"Dividir Gasto (Viaje / Grupo)"})]}),i.jsx("button",{onClick:N,className:"p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",children:i.jsx(Hs,{className:"w-4 h-4"})})]}),i.jsxs("form",{onSubmit:Ye,className:"p-5 space-y-4",children:[i.jsxs("div",{className:"grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800",children:[i.jsx("button",{type:"button",onClick:()=>ne("me"),className:`py-2 rounded-lg text-xs font-medium transition ${b==="me"?"bg-emerald-600 text-white shadow-sm":"text-slate-600 dark:text-slate-300"}`,children:"Yo pagué (Me deben)"}),i.jsx("button",{type:"button",onClick:()=>ne("other"),className:`py-2 rounded-lg text-xs font-medium transition ${b==="other"?"bg-rose-600 text-white shadow-sm":"text-slate-600 dark:text-slate-300"}`,children:"Otro pagó (Yo debo)"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Concepto / Viaje"}),i.jsx("input",{type:"text",placeholder:"Ej: Viaje Paracas — Entradas",value:$,onChange:Q=>Z(Q.target.value),className:"w-full px-2 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsxs("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:["Monto total (",U,")"]}),i.jsx("input",{type:"text",inputMode:"decimal",placeholder:"400.00",value:q,onChange:Q=>X(Q.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-lg font-semibold tabular-nums focus:ring-2 focus:ring-indigo-500 outline-none"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Fecha"}),i.jsx("input",{type:"date",value:pe,onChange:Q=>ke(Q.target.value),className:"w-full px-2 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"})]})]}),b==="me"?i.jsxs("div",{className:"space-y-2.5",children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsx("label",{className:"text-xs font-medium text-slate-500 dark:text-slate-400",children:"Personas que me deben su parte"}),i.jsxs("label",{className:"inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300",children:[i.jsx("input",{type:"checkbox",checked:we,onChange:Q=>De(Q.target.checked),className:"rounded text-indigo-600"}),"Incluirme en la división"]})]}),Ee.map((Q,ae)=>i.jsxs("div",{className:"flex gap-2",children:[i.jsx("input",{type:"text",list:"split-people-list",placeholder:`Persona ${ae+1} (ej: Camila)`,value:Q,onChange:E=>me(F=>F.map((_,d)=>d===ae?E.target.value:_)),className:"flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"}),Ee.length>1&&i.jsx("button",{type:"button",onClick:()=>me(E=>E.filter((F,_)=>_!==ae)),className:"p-2 rounded-xl text-slate-400 hover:text-rose-500",children:i.jsx(Bl,{className:"w-4 h-4"})})]},ae)),i.jsx("datalist",{id:"split-people-list",children:f.map(Q=>i.jsx("option",{value:Q},Q))}),i.jsxs("button",{type:"button",onClick:()=>me(Q=>[...Q,""]),className:"inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline",children:[i.jsx($l,{className:"w-3.5 h-3.5"})," Agregar otra persona"]}),Ue>0&&I.length>0&&i.jsxs("div",{className:"p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200",children:["Se crearán ",i.jsx("strong",{children:I.length})," cobro(s) de"," ",i.jsx("strong",{className:"tabular-nums",children:fe(Ue,U)})," ","c/u (dividido entre ",re,")."]})]}):i.jsxs("div",{className:"space-y-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"¿Quién pagó?"}),i.jsx("input",{type:"text",list:"split-people-list",placeholder:"Ej: Camila",value:K,onChange:Q=>D(Q.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"¿Entre cuántas personas se divide?"}),i.jsx("input",{type:"number",min:"1",value:Le,onChange:Q=>ge(Q.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm tabular-nums"})]}),Oe>0&&i.jsxs("div",{className:"p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200",children:["Se registrará que le debes"," ",i.jsx("strong",{className:"tabular-nums",children:fe(Oe,U)})," ","a ",i.jsx("strong",{children:K||"esa persona"}),"."]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1",children:"Método"}),i.jsx("select",{value:J,onChange:Q=>H(Q.target.value),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm",children:Ws.map(Q=>i.jsx("option",{value:Q,children:Q},Q))})]}),Se&&i.jsx("p",{className:"text-xs text-rose-500 font-medium",children:Se}),i.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[i.jsx("button",{type:"button",onClick:N,className:"px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",children:"Cancelar"}),i.jsx("button",{type:"submit",className:"px-5 py-2.5 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm",children:"Crear división"})]})]})]})})};
const EyeIcon=ze("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);
const EyeOffIcon=ze("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);
const CalIcon=ze("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);
const ScaleIcon=ze("ArrowLeftRight",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"sivjvv"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);
const PhoneIcon=ze("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);
const BarIcon=ze("BarChart3",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"1wwpsc"}]]);
const BanknoteIcon=ze("Banknote",[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]]);
const NoteIcon=ze("NotebookPen",[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"1e652z"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"1p2h1n"}]]);
const Ep=ze("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);

const AVATAR_PALETTES=[
  "av-emerald",
  "av-indigo",
  "av-sky",
  "av-violet",
  "av-amber",
  "av-rose"
];
function PersonAvatar({name,size="md"}){
  const clean=String(name||"?").trim();
  const parts=clean.split(/\s+/).filter(Boolean);
  const initials=parts.length>=2?(parts[0][0]+parts[1][0]).toUpperCase():clean.slice(0,2).toUpperCase()||"?";
  let h=0;
  for(let k=0;k<clean.length;k++)h=(h*31+clean.charCodeAt(k))|0;
  const pal=AVATAR_PALETTES[Math.abs(h)%AVATAR_PALETTES.length];
  const sz=size==="sm"?"w-7 h-7 text-[11px]":"w-9 h-9 text-xs";
  return i.jsx("div",{className:`shrink-0 rounded-full flex items-center justify-center font-bold tracking-tight ${sz} ${pal}`,children:initials});
}


function sumAmountsInNotes(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  let total = 0, count = 0;
  for (const raw of lines) {
    let line = raw.trim();
    if (!line) continue;
    // Ignorar líneas de resumen (Total:, Subtotal:, Suma:, Saldo:) para no duplicar
    if (/^(?:total|sub\s*-?\s*total|suma|saldo|neto)\b\s*[:=\-]?/i.test(line)) continue;
    // Quitar prefijo WhatsApp, precios unitarios entre paréntesis (ej. (S/ 55 c/u)), fechas y horas
    line = line
      .replace(/^\[?\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]\.?\s*m\.?)?\]?\s*(?:-\s*)?[^:]{1,40}:\s*/i, "")
      .replace(/\([^)]*(?:c\/u|cada\s+uno|x\s*\d|\d\s*x)[^)]*\)/gi, " ")
      .replace(/\b20\d{2}-\d{2}-\d{2}\b/g, " ")
      .replace(/\b\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?\b/g, " ")
      .replace(/\b\d{1,2}\s*(?:de\s+)?(?:ene|enero|feb|febrero|mar|marzo|abr|abril|may|mayo|jun|junio|jul|julio|ago|agosto|sep|set|sept|septiembre|setiembre|oct|octubre|nov|noviembre|dic|diciembre)\.?(?:\s+(?:de\s+)?20\d{2})?/gi, " ")
      .replace(/(?:a\s+las\s+)?\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]\.?\s*m\.?)?/gi, " ");
    // Si hay uno o varios montos con moneda explícita, tomar el ÚLTIMO (el subtotal real de la línea)
    const currMatches = [...line.matchAll(/([+-])?\s*(?:S\/.?\s*|US?\$\s*|\$\s*)(\d+(?:[.,]\d{1,2})?)|([+-])?(\d+(?:[.,]\d{1,2})?)\s*(?:soles|sol|s\/.?|usd)\b/gi)];
    let sign = 1, val = null;
    if (currMatches.length > 0) {
      const last = currMatches[currMatches.length - 1];
      if ((last[1] || last[3]) === "-") sign = -1;
      val = parseFloat((last[2] || last[4]).replace(",", "."));
    } else {
      const nm = line.match(/(?:^|\s)([+-])?(\d+(?:[.,]\d{1,2})?)(?=$|[\s,.;:!?])/);
      if (nm) {
        if (nm[1] === "-") sign = -1;
        val = parseFloat(nm[2].replace(",", "."));
      }
    }
    if (Number.isFinite(val) && val > 0) {
      total += sign * val;
      count += 1;
    }
  }
  return { total: Math.round(total * 100) / 100, count };
}

function parseWaLoans(rawText, existingPeople, existingLoans) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const pad2 = (n) => String(n).padStart(2, "0");
  const stripAccents = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const titleCase = (str) => str.trim().split(/\s+/).map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : "")).join(" ");
  const toIsoDate = (d, m, y) => {
    let year = parseInt(y, 10);
    if (year < 100) year += 2000;
    const month = parseInt(m, 10);
    const day = parseInt(d, 10);
    if (month < 1 || month > 12 || day < 1 || day > 31) return todayIso;
    return year + "-" + pad2(month) + "-" + pad2(day);
  };
  const monthsMap = {
    ene: 1, enero: 1, feb: 2, febrero: 2, mar: 3, marzo: 3, abr: 4, abril: 4,
    may: 5, mayo: 5, jun: 6, junio: 6, jul: 7, julio: 7, ago: 8, agosto: 8,
    sep: 9, set: 9, sept: 9, septiembre: 9, setiembre: 9, oct: 10, octubre: 10,
    nov: 11, noviembre: 11, dic: 12, diciembre: 12
  };
  const parseSpanishDate = (line) => {
    const norm = stripAccents(line.toLowerCase());
    const m = norm.match(/\b(\d{1,2})\s*(?:de\s+)?(ene|enero|feb|febrero|mar|marzo|abr|abril|may|mayo|jun|junio|jul|julio|ago|agosto|sep|set|sept|septiembre|setiembre|oct|octubre|nov|noviembre|dic|diciembre)\.?(?:\s+(?:de\s+)?(20\d{2}))?/);
    if (m) return { date: toIsoDate(m[1], monthsMap[m[2]], m[3] ? parseInt(m[3], 10) : new Date().getFullYear()), raw: m[0] };
    const dmy = norm.match(/^\s*(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?(?:\s+\d{1,2}:\d{2}(?:\s*[ap]\.?\s*m\.?)?)?\s*$/);
    if (dmy) return { date: toIsoDate(dmy[1], dmy[2], dmy[3] || new Date().getFullYear()), raw: dmy[0] };
    const iso = norm.match(/^\s*(20\d{2})-(\d{2})-(\d{2})\s*$/);
    if (iso) return { date: iso[1] + "-" + iso[2] + "-" + iso[3], raw: iso[0] };
    if (/^\s*ayer\s*$/.test(norm)) { const dt = new Date(); dt.setDate(dt.getDate() - 1); return { date: dt.toISOString().slice(0, 10), raw: "ayer" }; }
    if (/^\s*hoy\s*$/.test(norm)) return { date: todayIso, raw: "hoy" };
    return null;
  };
  const methodsMap = [
    { re: /\byape(?:o|ar|[eé])?\b/i, value: "Yape" },
    { re: /\bplin(?:eo|ear|e[eé])?\b/i, value: "Plin" },
    { re: /\b(?:efectivo|cash|contado)\b/i, value: "Efectivo" },
    { re: /\b(?:transferencia|transf|bcp|bbva|interbank|scotiabank|dep[oó]sito)\b/i, value: "Transferencia" },
    { re: /\b(?:tarjeta|visa|mastercard|pos|cr[eé]dito|d[eé]bito|io)\b/i, value: "Tarjeta" }
  ];
  const systemIgnoreRe = /(?:cifrados de extremo a extremo|multimedia omitido|imagen omitida|audio omitido|video omitido|sticker omitido|eliminaste este mensaje|se elimin[oó] este mensaje|cre[oó] el grupo|cambi[oó] el asunto)/i;
  const sortedPeople = [...(existingPeople || [])].filter(Boolean).sort((a, b) => b.length - a.length);
  const stopWords = new Set([
    "le","me","te","se","la","el","lo","los","las","un","una","de","del","a","al",
    "por","para","con","en","y","o","que","su","mi","tu",
    "preste","presto","prestamo","debe","debo","pago","pague","abono","abone",
    "devolvio","devolvi","dio","di","puse","cubrio","adelante",
    "soles","sol","dolares","yape","plin","efectivo","transferencia","tarjeta","io","hoy","ayer","yo"
  ]);
  const extractMethod = (text) => {
    for (const m of methodsMap) {
      if (m.re.test(text)) return { method: m.value, cleaned: text.replace(m.re, " ").replace(/\s+/g, " ").trim() };
    }
    return { method: null, cleaned: text };
  };
  const extractAmount = (text) => {
    const cm = text.match(/(?:S\/.?\s*|US?\$\s*|\$\s*)(\d+(?:[.,]\d{1,2})?)|(\d+(?:[.,]\d{1,2})?)\s*(?:soles|sol|s\/.?|usd|d[oó]lares)\b/i);
    if (cm) { const val = parseFloat((cm[1] || cm[2]).replace(",", ".")); if (Number.isFinite(val) && val > 0) return { amount: val, raw: cm[0] }; }
    const nm = text.match(/(?:^|[\s:+\-])(\d+(?:[.,]\d{1,2})?)(?=$|[\s,.;:!?])/);
    if (nm) { const val = parseFloat(nm[1].replace(",", ".")); if (Number.isFinite(val) && val > 0) return { amount: val, raw: nm[1] }; }
    return null;
  };
  const detectKind = (text) => {
    const lowerNorm = stripAccents(text.toLowerCase());
    if (/\b(?:me\s+pago|me\s+devolvio|me\s+abono|me\s+yapeo|me\s+plineo|me\s+transfirio|abono\s+de|pago\s+de|devolvio|abono)\b/.test(lowerNorm)) return "payment_in";
    if (/\b(?:le\s+pague|le\s+devolvi|le\s+abone|pague\s+a|devolvi\s+a|abone\s+a)\b/.test(lowerNorm)) return "payment_out";
    if (/\b(?:me\s+presto|me\s+dio|me\s+cubrio|le\s+debo|debo\s+a|debo)\b/.test(lowerNorm)) return "borrowed";
    if (/\b(?:le\s+preste|preste|me\s+debe|le\s+di|puse\s+por|adelante)\b/.test(lowerNorm)) return "lent";
    return null;
  };
  const extractPersonAndConcept = (text, sender) => {
    let cleaned = text;
    let personName = "";
    for (const existing of sortedPeople) {
      const esc = existing.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp("(?:^|[\\s,.;:!?])" + esc + "(?=$|[\\s,.;:!?])", "i").test(cleaned)) {
        personName = existing;
        cleaned = cleaned.replace(new RegExp("(?:^|[\\s,.;:!?])(?:(?:a|de|para|con|por)\\s+)?" + esc + "(?=$|[\\s,.;:!?])", "i"), " ");
        break;
      }
    }
    if (!personName) {
      const prepMatch = cleaned.match(/(?:^|\s)(?:a|de|para|por)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20}(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,18})?)/);
      if (prepMatch && !stopWords.has(stripAccents(prepMatch[1].split(/\s+/)[0].toLowerCase()))) {
        personName = titleCase(prepMatch[1]);
        cleaned = cleaned.replace(prepMatch[0], " ");
      } else {
        const subjMatch = cleaned.match(/^([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20})\s+(?:me\s+|le\s+)?(?:debe|pag[oó]|prest[oó]|devolvi[oó]|abon[oó]|yape[oó]|pline[oó]|dio|cubri[oó])(?=$|\s)/i);
        if (subjMatch && !stopWords.has(stripAccents(subjMatch[1].toLowerCase()))) {
          personName = titleCase(subjMatch[1]);
          cleaned = cleaned.replace(subjMatch[1], " ");
        } else {
          const tokens = cleaned.replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter(Boolean);
          const candidate = tokens.find((t) => t.length >= 2 && !stopWords.has(stripAccents(t.toLowerCase())));
          if (candidate) {
            personName = titleCase(candidate);
            cleaned = cleaned.replace(new RegExp("(?:^|\\s)" + candidate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=$|\\s)", "i"), " ");
          } else if (sender && !/^(?:yo|me|t[uú])$/i.test(sender)) {
            personName = titleCase(sender);
          }
        }
      }
    }
    cleaned = cleaned
      .replace(/(?:^|\s)(?:le\s+prest[eé]|me\s+prest[oó]|prest[eé]|me\s+debe|le\s+debo|debo\s+a|debo|me\s+pag[oó]|le\s+pagu[eé]|me\s+devolvi[oó]|le\s+devolv[ií]|me\s+abon[oó]|le\s+abon[eé]|me\s+yape[oó]|me\s+pline[oó]|me\s+transfiri[oó]|abono\s+de|abono|pag[oó]|devolvi[oó]|le\s+di|me\s+dio|puse\s+por|adelant[eé])(?=$|[\s,.;:!?])/gi, " ")
      .replace(/^[\s\-:.,;+—]+|[\s\-:.,;—]+$/g, "")
      .replace(/^(?:a|de|para|por|en|el|la|los|las)\s+/i, "")
      .replace(/\s+/g, " ")
      .trim();
    return { personName, concept: cleaned };
  };

  const results = [];
  const meta = [];
  let pendingDate = null, pendingMethod = null, pendingKind = null, pendingTexts = [], idx = 0;
  const resetPending = () => { pendingDate = null; pendingMethod = null; pendingKind = null; pendingTexts = []; };
  const lines = String(rawText || "").split(/\r?\n/);

  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (!line) { resetPending(); continue; }
    if (systemIgnoreRe.test(line)) continue;
    let explicitDate = null, sender = "";

    const waMatch = line.match(/^\[?(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4}),?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]\.?\s*m\.?)?\]?\s*(?:-\s*)?([^:]{1,40}):\s*(.+)$/i);
    if (waMatch) {
      explicitDate = toIsoDate(waMatch[1], waMatch[2], waMatch[3]);
      sender = waMatch[4].trim();
      line = waMatch[5].trim();
      if (!line || systemIgnoreRe.test(line)) continue;
    } else {
      const spDate = parseSpanishDate(line);
      if (spDate) {
        const withoutDateTime = line
          .replace(new RegExp(spDate.raw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), " ")
          .replace(/(?:a\s+las\s+)?\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]\.?\s*m\.?)?/gi, " ");
        if (!extractAmount(withoutDateTime)) {
          if (!pendingTexts.length && !pendingMethod && results.length > 0 && !meta[results.length - 1].hasExplicitDate) {
            results[results.length - 1].date = spDate.date;
            meta[results.length - 1].hasExplicitDate = true;
          } else {
            pendingDate = spDate.date;
          }
          continue;
        }
      }
      const isoIn = line.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
      if (isoIn) { explicitDate = isoIn[1] + "-" + isoIn[2] + "-" + isoIn[3]; line = line.replace(isoIn[0], " ").trim(); }
      else {
        const dmyIn = line.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);
        if (dmyIn) { explicitDate = toIsoDate(dmyIn[1], dmyIn[2], dmyIn[3] || new Date().getFullYear()); line = line.replace(dmyIn[0], " ").trim(); }
        else if (/\bayer\b/i.test(line)) { const dt = new Date(); dt.setDate(dt.getDate() - 1); explicitDate = dt.toISOString().slice(0, 10); line = line.replace(/\bayer\b/i, " ").trim(); }
        else if (/\bhoy\b/i.test(line)) { explicitDate = todayIso; line = line.replace(/\bhoy\b/i, " ").trim(); }
      }
    }

    const amtInfo = extractAmount(line);
    if (!amtInfo) {
      const mInfo = extractMethod(line);
      const kInfo = detectKind(line);
      if (mInfo.method && !mInfo.cleaned) {
        if (!pendingTexts.length && !pendingDate && results.length > 0 && !meta[results.length - 1].hasExplicitMethod) {
          results[results.length - 1].method = mInfo.method;
          meta[results.length - 1].hasExplicitMethod = true;
        } else { pendingMethod = mInfo.method; }
        continue;
      }
      if (line.length <= 90 && !/[?!]/.test(line)) {
        if (!pendingDate && !pendingMethod && !pendingTexts.length && results.length > 0) {
          const last = results[results.length - 1];
          const lastMeta = meta[results.length - 1];
          if (mInfo.method && !lastMeta.hasExplicitMethod) { last.method = mInfo.method; lastMeta.hasExplicitMethod = true; }
          if (kInfo && !lastMeta.hasExplicitKind) { last.kind = kInfo; lastMeta.hasExplicitKind = true; }
          const extra = mInfo.cleaned || line;
          if (extra) {
            if (!lastMeta.hasExplicitPerson) {
              const ep = extractPersonAndConcept(extra, sender);
              if (ep.personName) {
                last.personName = ep.personName;
                lastMeta.hasExplicitPerson = true;
                if (ep.concept) { last.concept = lastMeta.hasExplicitConcept ? last.concept + " — " + ep.concept : ep.concept; lastMeta.hasExplicitConcept = true; }
              }
            } else if (!stripAccents(last.concept.toLowerCase()).includes(stripAccents(extra.toLowerCase()))) {
              last.concept = lastMeta.hasExplicitConcept ? last.concept + " — " + extra : extra;
              lastMeta.hasExplicitConcept = true;
            }
          }
        } else {
          if (mInfo.method) pendingMethod = mInfo.method;
          if (kInfo) pendingKind = kInfo;
          if (mInfo.cleaned) pendingTexts.push(mInfo.cleaned);
        }
      }
      continue;
    }

    const lineNoAmt = line.replace(amtInfo.raw, " ").replace(/\s+/g, " ").trim();
    const mInfo = extractMethod(lineNoAmt);
    const kLine = detectKind(line);
    const finalMethod = mInfo.method || pendingMethod || "Yape";
    const finalKind = kLine || pendingKind || "lent";
    const finalDate = explicitDate || pendingDate || todayIso;
    const combinedText = [...pendingTexts, mInfo.cleaned].filter(Boolean).join(" — ");
    const { personName, concept } = extractPersonAndConcept(combinedText, sender);
    const finalPerson = personName || "Sin nombre";
    const finalConcept = concept || (finalKind === "payment_in" || finalKind === "payment_out" ? "Abono desde Notas" : "Préstamo desde Notas");
    const roundedAmt = Math.round(amtInfo.amount * 100) / 100;
    const isDuplicate = (finalKind === "lent" || finalKind === "borrowed") && (existingLoans || []).some(
      (ln) => ln.direction === finalKind && ln.date === finalDate && Math.abs(ln.amount - roundedAmt) < 0.01 && ln.personName.toLowerCase() === finalPerson.toLowerCase()
    );

    results.push({
      tempId: "wa-" + Date.now() + "-" + (idx++),
      include: !isDuplicate,
      date: finalDate,
      kind: finalKind,
      personName: finalPerson,
      amount: roundedAmt,
      concept: finalConcept,
      method: finalMethod,
      notes: "",
      isDuplicate
    });
    meta.push({
      hasExplicitDate: !!(explicitDate || pendingDate),
      hasExplicitMethod: !!(mInfo.method || pendingMethod),
      hasExplicitKind: !!(kLine || pendingKind),
      hasExplicitPerson: !!personName,
      hasExplicitConcept: !!concept
    });
    resetPending();
  }
  return results;
}

function Wf({ existingPeople, existingLoans, currencySymbol, onImport }) {
  const DRAFT_KEY = "prestacontrol_wa_draft_v1";
  const [text, setText] = A.useState(() => {
    try { return localStorage.getItem(DRAFT_KEY) || ""; } catch { return ""; }
  });
  const [rows, setRows] = A.useState([]);
  const [importedCount, setImportedCount] = A.useState(null);
  const fileRef = A.useRef(null);

  A.useEffect(() => {
    try { localStorage.setItem(DRAFT_KEY, text); } catch {}
  }, [text]);

  const handleAnalyze = (inputText) => {
    const src = typeof inputText === "string" ? inputText : text;
    const parsed = parseWaLoans(src, existingPeople, existingLoans);
    setRows(parsed);
    setImportedCount(null);
  };

  const handleSample = () => {
    const sample = [
      "Camila",
      "S/ 50.00",
      "almuerzo",
      "jueves, 24 dic. a las 8:23 p. m.",
      "Yape",
      "",
      "Me prestó 35 Carlos",
      "taxi",
      "efectivo",
      "25 dic.",
      "",
      "26/12/2026, 10:05 - Yo: Camila me pagó 20 plin",
      "Le debo 80 a Ana entradas cine",
      "Juan 45.50 cena"
    ].join("\n");
    setText(sample);
    handleAnalyze(sample);
  };

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      setText(content);
      handleAnalyze(content);
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  };

  const updateRow = (id, key, val) => {
    setRows((prev) => prev.map((r) => (r.tempId === id ? { ...r, [key]: val } : r)));
  };

  const removeRow = (id) => {
    setRows((prev) => prev.filter((r) => r.tempId !== id));
  };

  const selected = rows.filter((r) => r.include && r.personName.trim() && Number(r.amount) > 0);
  const dupCount = rows.filter((r) => r.isDuplicate).length;
  const totalLent = selected.filter((r) => r.kind === "lent").reduce((s, r) => s + Number(r.amount || 0), 0);
  const totalBorrowed = selected.filter((r) => r.kind === "borrowed").reduce((s, r) => s + Number(r.amount || 0), 0);
  const totalPayments = selected.filter((r) => r.kind === "payment_in" || r.kind === "payment_out").reduce((s, r) => s + Number(r.amount || 0), 0);

  const liveSum = A.useMemo(() => sumAmountsInNotes(text), [text]);
  const handleCommit = () => {
    if (selected.length === 0) return;
    onImport(selected);
    setImportedCount(selected.length);
    setRows([]);
    setText("");
  };
  const handleCommitGrouped = () => {
    if (selected.length < 2) return;
    const total = Math.round(selected.reduce((s, r) => s + Number(r.amount || 0), 0) * 100) / 100;
    const firstNamed = selected.find((r) => r.personName && r.personName !== "Sin nombre") || selected[0];
    const kind = selected.every((r) => r.kind === "borrowed") ? "borrowed" : "lent";
    const latestDate = selected.map((r) => r.date).sort().slice(-1)[0] || new Date().toISOString().slice(0, 10);
    const itemLabel = (r) => {
      const isGeneric = !r.concept || r.concept === "Préstamo desde Notas" || r.concept === "Abono desde Notas";
      if (isGeneric && r.personName && r.personName !== firstNamed.personName && r.personName !== "Sin nombre") return r.personName;
      return r.concept || "Ítem";
    };
    const breakdown = selected.map((r) => "• " + fe(Number(r.amount || 0), currencySymbol, !0) + " — " + itemLabel(r)).join("\n");
    const shortConcepts = selected.map(itemLabel).filter(Boolean).slice(0, 3).join(", ");
    const groupedConcept = selected.length > 3 ? shortConcepts + " (+" + (selected.length - 3) + " más)" : (shortConcepts || "Varios ítems (" + selected.length + ")");
    onImport([{
      tempId: "wa-grp-" + Date.now(),
      include: !0,
      date: latestDate,
      kind,
      personName: firstNamed.personName || "Sin nombre",
      amount: total,
      concept: groupedConcept,
      method: firstNamed.method || "Yape",
      notes: breakdown,
      isDuplicate: !1
    }]);
    setImportedCount(1);
    setRows([]);
    setText("");
  };

  const kindColor = (k) => k === "lent" ? "text-emerald-600 dark:text-emerald-400" : k === "borrowed" ? "text-rose-600 dark:text-rose-400" : "text-sky-600 dark:text-sky-400";

  return i.jsxs("div", {
    className: "space-y-5",
    children: [
      i.jsxs("div", {
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          i.jsxs("div", {
            children: [
              i.jsxs("h2", {
                className: "text-lg font-bold flex items-center gap-2",
                children: [
                  i.jsx(NoteIcon, { className: "w-5 h-5 brand-text" }),
                  "Importar Notas"
                ]
              }),
              i.jsx("p", {
                className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
                children: "Pega notas libres, bloques copiados de Yape/Plin/bancos o mensajes de WhatsApp (.txt). 100% offline."
              })
            ]
          }),
          i.jsxs("div", {
            className: "flex flex-wrap sm:flex-nowrap shrink-0 gap-2",
            children: [
              i.jsxs("button", {
                type: "button",
                onClick: handleSample,
                className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium whitespace-nowrap",
                children: [i.jsx(Gu, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" }), "Cargar ejemplo"]
              }),
              i.jsxs("button", {
                type: "button",
                onClick: () => fileRef.current && fileRef.current.click(),
                className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium whitespace-nowrap",
                children: [i.jsx(Ef, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" }), "Subir .txt"]
              }),
              i.jsx("input", { ref: fileRef, type: "file", accept: ".txt,text/plain", className: "hidden", onChange: handleFile })
            ]
          })
        ]
      }),
      importedCount !== null && i.jsxs("div", {
        className: "flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-medium",
        children: [
          i.jsx(nc, { className: "w-4 h-4 shrink-0" }),
          i.jsxs("span", { children: ["¡Listo! Se registraron ", i.jsx("strong", { children: importedCount }), " movimiento(s) en tu historial."] })
        ]
      }),
      i.jsxs("div", {
        className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3",
        children: [
          i.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-2",
            children: [
              i.jsx("label", { className: "text-xs sm:text-sm font-semibold", children: "Bloc de notas rápido — pega cualquier texto o movimiento" }),
              liveSum.count >= 1 && liveSum.total > 0
                ? i.jsxs("span", {
                    className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold tabular-nums",
                    children: ["Suma rápida (", liveSum.count, "): ", fe(liveSum.total, currencySymbol, !0)]
                  })
                : i.jsx("span", { className: "text-[11px] text-slate-400", children: "Soporta bloques de varias líneas en cualquier orden y notas simples" })
            ]
          }),
          i.jsx("textarea", {
            rows: 7,
            value: text,
            onChange: (e) => setText(e.target.value),
            placeholder: "Pega aquí tus notas libres, comprobantes copiados o mensajes de WhatsApp...\n\nEjemplo libre (varias líneas):\nCamila\nS/ 50.00\nalmuerzo\njueves, 24 dic. a las 8:23 p. m.\nYape\n\nEjemplo rápido (1 línea):\nCamila me pagó 20 plin\nLe debo 80 a Ana entradas cine",
            className: "w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs sm:text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none resize-y"
          }),
          i.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-3",
            children: [
              i.jsx("p", {
                className: "text-[11px] text-slate-500 dark:text-slate-400",
                children: "Detecta monto, persona, fecha en español (ej. 24 dic.), préstamo/deuda/abono y método. Tu borrador se guarda solo."
              }),
              i.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  text.trim() && i.jsx("button", {
                    type: "button",
                    onClick: () => { setText(""); setRows([]); },
                    className: "px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
                    children: "Limpiar"
                  }),
                  i.jsxs("button", {
                    type: "button",
                    onClick: () => handleAnalyze(),
                    disabled: !text.trim(),
                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-medium shadow-sm transition",
                    children: [i.jsx(Gu, { className: "w-3.5 h-3.5" }), "Analizar texto"]
                  })
                ]
              })
            ]
          })
        ]
      }),
      rows.length > 0 && i.jsxs("div", {
        className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden",
        children: [
          i.jsxs("div", {
            className: "p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3",
            children: [
              i.jsxs("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  i.jsxs("h3", { className: "font-semibold text-sm", children: ["Vista Previa (Staging) — ", rows.length, " detectado(s)"] }),
                  dupCount > 0 && i.jsxs("span", {
                    className: "inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300",
                    children: [i.jsx(Cf, { className: "w-3 h-3" }), dupCount, " posible(s) duplicado(s)"]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "flex flex-wrap items-center gap-3 text-xs font-medium tabular-nums",
                children: [
                  totalLent > 0 && i.jsxs("span", { className: "text-emerald-600 dark:text-emerald-400", children: ["Presté: ", fe(totalLent, currencySymbol)] }),
                  totalBorrowed > 0 && i.jsxs("span", { className: "text-rose-600 dark:text-rose-400", children: ["Me prestaron: ", fe(totalBorrowed, currencySymbol)] }),
                  totalPayments > 0 && i.jsxs("span", { className: "text-sky-600 dark:text-sky-400", children: ["Abonos: ", fe(totalPayments, currencySymbol)] }),
                  selected.length >= 2 && i.jsxs("button", {
                    type: "button",
                    onClick: handleCommitGrouped,
                    className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950 text-xs font-medium",
                    title: "Suma todos los seleccionados en un solo préstamo con el desglose en la nota",
                    children: ["Agrupar en 1 (", fe(selected.reduce((s, r) => s + Number(r.amount || 0), 0), currencySymbol, !0), ")"]
                  }),
                  i.jsxs("button", {
                    type: "button",
                    onClick: handleCommit,
                    disabled: selected.length === 0,
                    className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-medium shadow-sm",
                    children: [i.jsx(vf, { className: "w-3.5 h-3.5" }), "Importar ", selected.length, " seleccionado(s)"]
                  })
                ]
              })
            ]
          }),
          i.jsx("datalist", {
            id: "wa-people-list",
            children: existingPeople.map((p) => i.jsx("option", { value: p }, p))
          }),
          /* Tarjetas editables para móvil (igual que FinanzasBI v1.6.4) */
          i.jsx("div", {
            className: "md:hidden divide-y divide-slate-100 dark:divide-slate-800",
            children: rows.map((r) => i.jsxs("div", {
              className: "p-4 space-y-3 " + (r.isDuplicate ? "bg-amber-50 dark:bg-amber-950/20" : ""),
              children: [
                i.jsxs("div", {
                  className: "flex items-center justify-between gap-2",
                  children: [
                    i.jsxs("label", {
                      className: "inline-flex items-center gap-2 text-xs font-medium",
                      children: [
                        i.jsx("input", {
                          type: "checkbox",
                          checked: r.include,
                          onChange: (e) => updateRow(r.tempId, "include", e.target.checked),
                          className: "rounded border-slate-300"
                        }),
                        "Incluir"
                      ]
                    }),
                    i.jsxs("div", {
                      className: "flex items-center gap-2",
                      children: [
                        r.isDuplicate && i.jsx("span", {
                          className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-medium",
                          children: "Posible duplicado"
                        }),
                        i.jsx("button", {
                          type: "button",
                          onClick: () => removeRow(r.tempId),
                          className: "p-1.5 rounded-lg text-slate-400 hover:text-rose-500",
                          "aria-label": "Eliminar",
                          children: i.jsx(Bl, { className: "w-4 h-4" })
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("label", { className: "block text-[11px] font-medium text-slate-500 mb-1", children: "Concepto / Descripción" }),
                    i.jsx("input", {
                      type: "text",
                      value: r.concept,
                      onChange: (e) => updateRow(r.tempId, "concept", e.target.value),
                      placeholder: "Ej: Almuerzo, taxi, entradas...",
                      className: "w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium"
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "grid grid-cols-2 gap-2.5",
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Persona" }),
                        i.jsx("input", {
                          type: "text",
                          list: "wa-people-list",
                          value: r.personName,
                          onChange: (e) => updateRow(r.tempId, "personName", e.target.value),
                          className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
                        })
                      ]
                    }),
                    i.jsxs("div", {
                      children: [
                        i.jsxs("label", { className: "block text-[11px] text-slate-500 mb-1", children: ["Monto (", currencySymbol, ")"] }),
                        i.jsx("input", {
                          type: "number",
                          step: "0.01",
                          min: "0.01",
                          value: r.amount,
                          onChange: (e) => updateRow(r.tempId, "amount", parseFloat(e.target.value) || 0),
                          className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold tabular-nums"
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "grid grid-cols-2 gap-2.5",
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Tipo" }),
                        i.jsxs("select", {
                          value: r.kind,
                          onChange: (e) => updateRow(r.tempId, "kind", e.target.value),
                          className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold " + kindColor(r.kind),
                          children: [
                            i.jsx("option", { value: "lent", children: "Yo presté" }),
                            i.jsx("option", { value: "borrowed", children: "Me prestó" }),
                            i.jsx("option", { value: "payment_in", children: "Abono (me pagó)" }),
                            i.jsx("option", { value: "payment_out", children: "Abono (yo pagué)" })
                          ]
                        })
                      ]
                    }),
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Fecha" }),
                        i.jsx("input", {
                          type: "date",
                          value: r.date,
                          onChange: (e) => updateRow(r.tempId, "date", e.target.value),
                          className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Método" }),
                    i.jsx("select", {
                      value: r.method,
                      onChange: (e) => updateRow(r.tempId, "method", e.target.value),
                      className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs",
                      children: ["Yape", "Plin", "Efectivo", "Transferencia", "Tarjeta"].map((m) => i.jsx("option", { value: m, children: m }, m))
                    })
                  ]
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Nota (opcional)" }),
                    i.jsx("input", {
                      type: "text",
                      value: r.notes || "",
                      onChange: (e) => updateRow(r.tempId, "notes", e.target.value),
                      placeholder: "Ej: Me paga a fin de mes...",
                      className: "w-full px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                    })
                  ]
                })
              ]
            }, r.tempId))
          }),
          /* Tabla completa para escritorio */
          i.jsx("div", {
            className: "hidden md:block overflow-x-auto",
            children: i.jsxs("table", {
              className: "w-full text-xs text-left",
              children: [
                i.jsx("thead", {
                  className: "bg-slate-50 dark:bg-slate-800/60 text-[11px] uppercase text-slate-500",
                  children: i.jsxs("tr", {
                    children: [
                      i.jsx("th", { className: "px-2 py-2", children: "Inc." }),
                      i.jsx("th", { className: "px-2 py-2", children: "Fecha" }),
                      i.jsx("th", { className: "px-2 py-2", children: "Tipo" }),
                      i.jsx("th", { className: "px-2 py-2", children: "Persona" }),
                      i.jsx("th", { className: "px-2 py-2", children: "Monto" }),
                      i.jsx("th", { className: "px-2 py-2", children: "Concepto" }),
                      i.jsx("th", { className: "px-2 py-2", children: "Método" }),
                      i.jsx("th", { className: "px-2 py-2 text-right", children: "" })
                    ]
                  })
                }),
                i.jsx("tbody", {
                  className: "divide-y divide-slate-100 dark:divide-slate-800",
                  children: rows.map((r) => i.jsxs("tr", {
                    className: r.isDuplicate ? "bg-amber-50 dark:bg-amber-950/20" : "",
                    children: [
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("input", {
                          type: "checkbox",
                          checked: r.include,
                          onChange: (e) => updateRow(r.tempId, "include", e.target.checked),
                          className: "rounded border-slate-300"
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("input", {
                          type: "date",
                          value: r.date,
                          onChange: (e) => updateRow(r.tempId, "date", e.target.value),
                          className: "px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsxs("select", {
                          value: r.kind,
                          onChange: (e) => updateRow(r.tempId, "kind", e.target.value),
                          className: "px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs font-medium " + kindColor(r.kind),
                          children: [
                            i.jsx("option", { value: "lent", children: "Yo presté" }),
                            i.jsx("option", { value: "borrowed", children: "Me prestó" }),
                            i.jsx("option", { value: "payment_in", children: "Abono (me pagó)" }),
                            i.jsx("option", { value: "payment_out", children: "Abono (yo pagué)" })
                          ]
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("input", {
                          type: "text",
                          list: "wa-people-list",
                          value: r.personName,
                          onChange: (e) => updateRow(r.tempId, "personName", e.target.value),
                          className: "w-24 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("input", {
                          type: "number",
                          step: "0.01",
                          min: "0.01",
                          value: r.amount,
                          onChange: (e) => updateRow(r.tempId, "amount", parseFloat(e.target.value) || 0),
                          className: "w-16 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs tabular-nums"
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("input", {
                          type: "text",
                          value: r.concept,
                          onChange: (e) => updateRow(r.tempId, "concept", e.target.value),
                          className: "w-32 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs"
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2",
                        children: i.jsx("select", {
                          value: r.method,
                          onChange: (e) => updateRow(r.tempId, "method", e.target.value),
                          className: "px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs",
                          children: ["Yape", "Plin", "Efectivo", "Transferencia", "Tarjeta"].map((m) => i.jsx("option", { value: m, children: m }, m))
                        })
                      }),
                      i.jsx("td", {
                        className: "px-2 py-2 text-right",
                        children: i.jsx("button", {
                          type: "button",
                          onClick: () => removeRow(r.tempId),
                          className: "p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40",
                          "aria-label": "Quitar fila",
                          children: i.jsx(Bl, { className: "w-3.5 h-3.5" })
                        })
                      })
                    ]
                  }, r.tempId))
                })
              ]
            })
          })
        ]
      })
    ]
  });
}


function PfPeople({ people, currencySymbol, onWhatsApp, onCopy, onPayPerson, onSettleNet, onSavePhone, onRenamePerson, onNewLoanForPerson, onOpenLoanPay, onEditLoan, onDeleteLoan, onEditPayment, onDownloadIcs }) {
  const [expandedKey, setExpandedKey] = A.useState(null);
  const [expandedLoanId, setExpandedLoanId] = A.useState(null);
  const [payingKey, setPayingKey] = A.useState(null);
  const [payDir, setPayDir] = A.useState("lent");
  const [payAmt, setPayAmt] = A.useState("");
  const [payMethod, setPayMethod] = A.useState("Yape");
  const [payNote, setPayNote] = A.useState("");
  const [search, setSearch] = A.useState("");
  const [hideSettled, setHideSettled] = A.useState(!0);
  const [phoneKey, setPhoneKey] = A.useState(null);
  const [phoneVal, setPhoneVal] = A.useState("");
  const [renameKey, setRenameKey] = A.useState(null);
  const [renameVal, setRenameVal] = A.useState("");

  const openPay = (p) => {
    if (payingKey === p.key) { setPayingKey(null); return; }
    setPayingKey(p.key);
    setPayDir(p.lentPending > 0.009 ? "lent" : "borrowed");
    setPayAmt("");
    setPayMethod("Yape");
    setPayNote("");
  };

  const submitPay = (e, p) => {
    e.preventDefault();
    const num = parseFloat(String(payAmt).replace(",", "."));
    if (!Number.isFinite(num) || num <= 0) return;
    onPayPerson(p.key, p.name, payDir, num, payMethod, payNote.trim());
    setPayingKey(null);
    setPayAmt("");
    setPayNote("");
  };

  const settledCount = people.filter((p) => p.lentPending <= 0.009 && p.borrowedPending <= 0.009).length;
  const q = search.trim().toLowerCase();
  const visiblePeople = people.filter((p) => {
    if (hideSettled && p.lentPending <= 0.009 && p.borrowedPending <= 0.009) return !1;
    if (q && !p.name.toLowerCase().includes(q)) return !1;
    return !0;
  });

  return i.jsxs("div", {
    className: "space-y-4",
    children: [
      i.jsxs("div", {
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
        children: [
          i.jsxs("div", {
            children: [
              i.jsx("h2", { className: "text-lg font-bold", children: "Estado de Cuenta por Persona" }),
              i.jsx("p", {
                className: "text-xs text-slate-500 dark:text-slate-400",
                children: "Préstamos agrupados por persona. Despliega el detalle, compensa saldos, abona o envía por WhatsApp."
              })
            ]
          }),
          settledCount > 0 && i.jsxs("button", {
            type: "button",
            onClick: () => setHideSettled((v) => !v),
            className: "self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300",
            children: [hideSettled ? "Mostrar ¡A mano! (" + settledCount + ")" : "Ocultar ¡A mano! (" + settledCount + ")"]
          })
        ]
      }),
      people.length > 0 && i.jsxs("div", {
        className: "relative",
        children: [
          i.jsx(Nf, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }),
          i.jsx("input", {
            type: "text",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Buscar persona...",
            className: "w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
          })
        ]
      }),
      visiblePeople.length === 0
        ? i.jsx("div", {
            className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500",
            children: people.length === 0 ? "Aún no hay personas registradas." : "No hay personas pendientes con ese filtro."
          })
        : i.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-3 items-start",
            children: visiblePeople.map((p) => {
              const isOpen = expandedKey === p.key;
              const isPaying = payingKey === p.key;
              const isEditingPhone = phoneKey === p.key;
              const hasPending = p.lentPending > 0.009 || p.borrowedPending > 0.009;
              const canNeteo = p.lentPending > 0.009 && p.borrowedPending > 0.009;
              const neteoAmt = Math.round(Math.min(p.lentPending, p.borrowedPending) * 100) / 100;
              const activeCount = p.loans.filter((ln) => Un(ln) !== "paid").length;
              const sortedLoans = [...p.loans].sort((a, b) => {
                const pa = Un(a) === "paid" ? 1 : 0;
                const pb = Un(b) === "paid" ? 1 : 0;
                return pa !== pb ? pa - pb : b.date.localeCompare(a.date);
              });
              const maxForDir = payDir === "lent" ? p.lentPending : p.borrowedPending;

              return i.jsxs("div", {
                className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3",
                children: [
                  i.jsxs("div", {
                    onClick: () => setExpandedKey(isOpen ? null : p.key),
                    className: "flex items-center justify-between gap-2 cursor-pointer select-none",
                    children: [
                      i.jsxs("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                          i.jsx(PersonAvatar, { name: p.name, size: "md" }),
                          i.jsxs("div", {
                            className: "min-w-0",
                            children: [
                          i.jsxs("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                              i.jsx("h3", { className: "font-bold text-base", children: p.name }),
                              isOpen ? i.jsx(xf, { className: "w-4 h-4 text-slate-400" }) : i.jsx(gf, { className: "w-4 h-4 text-slate-400" }),
                              i.jsx("button", {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  setRenameKey(null);
                                  if (isEditingPhone) { setPhoneKey(null); } else { setPhoneKey(p.key); setPhoneVal(p.phone || ""); }
                                },
                                title: p.phone ? "WhatsApp: " + p.phone : "Agregar número de WhatsApp",
                                className: "p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 " + (p.phone ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"),
                                children: i.jsx(PhoneIcon, { className: "w-3.5 h-3.5" })
                              }),
                              i.jsx("button", {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  setPhoneKey(null);
                                  if (renameKey === p.key) { setRenameKey(null); } else { setRenameKey(p.key); setRenameVal(p.name); }
                                },
                                title: "Renombrar o fusionar persona",
                                "aria-label": "Renombrar persona",
                                className: "p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400",
                                children: i.jsx(Ep, { className: "w-3.5 h-3.5" })
                              }),
                              i.jsx("button", {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  onNewLoanForPerson(p.name, p.phone);
                                },
                                title: "Nuevo préstamo para " + p.name,
                                "aria-label": "Nuevo préstamo para " + p.name,
                                className: "p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-emerald-600 dark:text-emerald-400",
                                children: i.jsx($l, { className: "w-3.5 h-3.5" })
                              })
                            ]
                          }),
                          i.jsxs("p", {
                            className: "text-xs text-slate-400",
                            children: [
                              activeCount, " activo(s) de ", p.loans.length,
                              p.overdue > 0 ? " • " + p.overdue + " vencido(s)" : "",
                              p.phone ? " • " + p.phone : ""
                            ]
                          })
                        ]
                      })
                        ]
                      }),
                      i.jsxs("div", {
                        className: "text-right tabular-nums",
                        children: [
                          i.jsx("div", {
                            className: "text-[11px] text-slate-400",
                            children: p.netBalance > 0.009 ? "Te debe (neto)" : p.netBalance < -0.009 ? "Le debes (neto)" : "Estado"
                          }),
                          i.jsx("div", {
                            className: "text-lg font-bold " + (p.netBalance > 0.009 ? "text-emerald-600 dark:text-emerald-400" : p.netBalance < -0.009 ? "text-rose-600 dark:text-rose-400" : "text-slate-500 dark:text-slate-400"),
                            children: Math.abs(p.netBalance) > 0.009 ? fe(Math.abs(p.netBalance), currencySymbol) : "¡A mano!"
                          })
                        ]
                      })
                    ]
                  }),
                  isEditingPhone && i.jsxs("form", {
                    onSubmit: (e) => { e.preventDefault(); onSavePhone(p.key, p.name, phoneVal); setPhoneKey(null); },
                    className: "flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2",
                    children: [
                      i.jsx("input", {
                        type: "tel",
                        value: phoneVal,
                        onChange: (e) => setPhoneVal(e.target.value),
                        placeholder: "WhatsApp ej. 51999888777",
                        className: "flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      }),
                      i.jsx("button", { type: "submit", className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium", children: "Guardar" }),
                      i.jsx("button", { type: "button", onClick: () => setPhoneKey(null), className: "p-1 text-slate-400", children: i.jsx(Hs, { className: "w-3.5 h-3.5" }) })
                    ]
                  }),
                  renameKey === p.key && (() => {
                    const cleanTarget = renameVal.trim().replace(/\s+/g, " ");
                    const targetKey = cleanTarget.toLowerCase();
                    const willMerge = cleanTarget && targetKey !== p.key && people.some((o) => o.key === targetKey);
                    return i.jsxs("form", {
                      onSubmit: (e) => {
                        e.preventDefault();
                        if (!cleanTarget || targetKey === p.key) { setRenameKey(null); return; }
                        if (willMerge && !confirm("¿Fusionar todos los préstamos de " + p.name + " con " + cleanTarget + "?")) return;
                        onRenamePerson(p.key, p.name, cleanTarget);
                        setRenameKey(null);
                      },
                      className: "rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 space-y-2",
                      children: [
                        i.jsxs("div", {
                          className: "flex items-center gap-2",
                          children: [
                            i.jsx("input", {
                              type: "text",
                              value: renameVal,
                              onChange: (e) => setRenameVal(e.target.value),
                              placeholder: "Nuevo nombre o persona a fusionar...",
                              className: "flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                            }),
                            i.jsx("button", { type: "submit", className: "px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium whitespace-nowrap", children: willMerge ? "Fusionar" : "Renombrar" }),
                            i.jsx("button", { type: "button", onClick: () => setRenameKey(null), className: "p-1 text-slate-400", children: i.jsx(Hs, { className: "w-3.5 h-3.5" }) })
                          ]
                        }),
                        willMerge && i.jsxs("p", {
                          className: "text-[11px] text-amber-600 dark:text-amber-400",
                          children: ["Ya existe «", cleanTarget, "»: se unirán todos sus préstamos en una sola ficha."]
                        })
                      ]
                    });
                  })(),
                  i.jsxs("div", {
                    className: "flex justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums border-t border-slate-100 dark:border-slate-800 pt-2",
                    children: [
                      i.jsxs("span", { children: ["Me debe: ", fe(p.lentPending, currencySymbol)] }),
                      i.jsxs("span", { children: ["Le debo: ", fe(p.borrowedPending, currencySymbol)] })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "flex flex-wrap gap-2",
                    children: [
                      hasPending && i.jsxs("button", {
                        type: "button",
                        onClick: () => openPay(p),
                        className: "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-900 dark:border-slate-700 text-white dark:text-slate-100 text-xs font-medium hover:opacity-90",
                        children: [i.jsx(BanknoteIcon, { className: "w-3.5 h-3.5" }), " Abonar a cuenta"]
                      }),
                      canNeteo && i.jsxs("button", {
                        type: "button",
                        onClick: () => {
                          if (confirm("¿Compensar " + fe(neteoAmt, currencySymbol, !0) + " entre lo que te debe y lo que le debes a " + p.name + "?")) {
                            onSettleNet(p.key, p.name, neteoAmt);
                          }
                        },
                        className: "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium",
                        title: "Cruzar deuda mutua automáticamente",
                        children: [i.jsx(ScaleIcon, { className: "w-3.5 h-3.5" }), " Compensar"]
                      }),
                      i.jsxs("button", {
                        type: "button",
                        onClick: () => onWhatsApp(p.name, p.loans, p.phone),
                        className: "flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium",
                        children: [i.jsx(wf, { className: "w-4 h-4" }), " WhatsApp"]
                      }),
                      i.jsxs("button", {
                        type: "button",
                        onClick: () => onCopy(p.name, p.loans),
                        className: "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800",
                        title: "Copiar resumen",
                        children: [i.jsx(yf, { className: "w-4 h-4" }), " Copiar"]
                      })
                    ]
                  }),
                  isPaying && i.jsxs("form", {
                    onSubmit: (e) => submitPay(e, p),
                    className: "rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-2.5",
                    children: [
                      i.jsxs("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          i.jsx("span", { className: "text-xs font-semibold", children: "Abono consolidado (se descuenta de lo más antiguo)" }),
                          i.jsx("button", { type: "button", onClick: () => setPayingKey(null), className: "text-slate-400 hover:text-slate-600", children: i.jsx(Hs, { className: "w-3.5 h-3.5" }) })
                        ]
                      }),
                      canNeteo && i.jsxs("div", {
                        className: "grid grid-cols-2 gap-2",
                        children: [
                          i.jsxs("button", {
                            type: "button",
                            onClick: () => setPayDir("lent"),
                            className: "px-2.5 py-1.5 rounded-lg text-xs font-medium border " + (payDir === "lent" ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300" : "border-slate-200 dark:border-slate-700 text-slate-500"),
                            children: ["Me pagó (", fe(p.lentPending, currencySymbol), ")"]
                          }),
                          i.jsxs("button", {
                            type: "button",
                            onClick: () => setPayDir("borrowed"),
                            className: "px-2.5 py-1.5 rounded-lg text-xs font-medium border " + (payDir === "borrowed" ? "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300" : "border-slate-200 dark:border-slate-700 text-slate-500"),
                            children: ["Le pagué (", fe(p.borrowedPending, currencySymbol), ")"]
                          })
                        ]
                      }),
                      i.jsxs("div", {
                        className: "grid grid-cols-2 gap-2",
                        children: [
                          i.jsxs("div", {
                            children: [
                              i.jsxs("label", { className: "block text-[11px] text-slate-500 mb-1", children: ["Monto (", currencySymbol, ")"] }),
                              i.jsx("input", {
                                type: "number",
                                step: "0.01",
                                min: "0.01",
                                required: !0,
                                value: payAmt,
                                onChange: (e) => setPayAmt(e.target.value),
                                placeholder: maxForDir.toFixed(2),
                                className: "w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold tabular-nums"
                              })
                            ]
                          }),
                          i.jsxs("div", {
                            children: [
                              i.jsx("label", { className: "block text-[11px] text-slate-500 mb-1", children: "Método" }),
                              i.jsx("select", {
                                value: payMethod,
                                onChange: (e) => setPayMethod(e.target.value),
                                className: "w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs",
                                children: ["Yape", "Plin", "Efectivo", "Transferencia", "Tarjeta"].map((m) => i.jsx("option", { value: m, children: m }, m))
                              })
                            ]
                          })
                        ]
                      }),
                      i.jsx("input", {
                        type: "text",
                        value: payNote,
                        onChange: (e) => setPayNote(e.target.value),
                        placeholder: "Nota opcional (ej: Yapeo parcial)",
                        className: "w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      }),
                      i.jsxs("div", {
                        className: "flex flex-wrap items-center justify-between gap-2 pt-1",
                        children: [
                          i.jsxs("button", {
                            type: "button",
                            onClick: () => setPayAmt(maxForDir.toFixed(2)),
                            className: "text-[11px] font-medium text-emerald-600 dark:text-emerald-400 hover:underline",
                            children: ["Liquidar todo (", fe(maxForDir, currencySymbol), ")"]
                          }),
                          i.jsxs("button", {
                            type: "submit",
                            className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium",
                            children: [i.jsx(vf, { className: "w-3.5 h-3.5" }), " Guardar abono"]
                          })
                        ]
                      })
                    ]
                  }),
                  i.jsxs("button", {
                    type: "button",
                    onClick: () => setExpandedKey(isOpen ? null : p.key),
                    className: "w-full flex items-center justify-center gap-1 pt-1 text-[11px] font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 border-t border-slate-100 dark:border-slate-800",
                    children: [
                      isOpen ? "Ocultar detalle" : "Ver detalle (" + p.loans.length + ")",
                      isOpen ? i.jsx(xf, { className: "w-3.5 h-3.5" }) : i.jsx(gf, { className: "w-3.5 h-3.5" })
                    ]
                  }),
                  isOpen && i.jsx("div", {
                    className: "space-y-2 pt-1",
                    children: sortedLoans.map((ln) => {
                      const paidAmt = Bn(ln);
                      const pendAmt = st(ln);
                      const status = Un(ln);
                      const isLoanOpen = expandedLoanId === ln.id;
                      return i.jsxs("div", {
                        className: "rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 " + (status === "paid" ? "loan-accent-paid" : status === "overdue" ? "loan-accent-overdue" : ln.direction === "borrowed" ? "loan-accent-borrowed" : "loan-accent-lent") + " p-2.5 text-xs space-y-2",
                        children: [
                          i.jsxs("div", {
                            onClick: () => setExpandedLoanId(isLoanOpen ? null : ln.id),
                            className: "flex items-start justify-between gap-2 cursor-pointer select-none",
                            children: [
                              i.jsxs("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                  i.jsxs("div", {
                                    className: "flex flex-wrap items-center gap-1.5",
                                    children: [
                                      i.jsx("span", {
                                        className: "text-[10px] px-1.5 py-0.5 rounded-full font-medium " + (ln.direction === "lent" ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300"),
                                        children: ln.direction === "lent" ? "Me debe" : "Yo debo"
                                      }),
                                      i.jsx(If, { status })
                                    ]
                                  }),
                                  i.jsx("p", {
                                    className: "font-semibold mt-1 text-slate-800 dark:text-slate-100 " + (isLoanOpen ? "whitespace-pre-wrap break-words" : "line-clamp-1"),
                                    children: ln.concept
                                  }),
                                  !isLoanOpen && ln.notes && i.jsxs("p", {
                                    className: "text-[11px] text-slate-500 dark:text-slate-400 italic line-clamp-1 mt-0.5",
                                    children: ["Nota: ", ln.notes]
                                  }),
                                  i.jsxs("div", {
                                    className: "text-[11px] text-slate-400 mt-0.5 flex items-center gap-1 flex-wrap",
                                    children: [
                                      i.jsxs("span", { children: [Mr(ln.date), " • ", ln.method, paidAmt > 0 ? " • Abonado: " + fe(paidAmt, currencySymbol) : ""] }),
                                      i.jsx("span", { className: "text-emerald-600 dark:text-emerald-400 font-medium", children: isLoanOpen ? "• Ocultar" : "• Ver más" })
                                    ]
                                  })
                                ]
                              }),
                              i.jsxs("div", {
                                className: "text-right shrink-0 tabular-nums",
                                children: [
                                  i.jsx("div", { className: "font-bold", children: fe(ln.amount, currencySymbol) }),
                                  pendAmt > 0.009 && i.jsxs("div", {
                                    className: "text-[11px] " + (ln.direction === "lent" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"),
                                    children: ["Falta ", fe(pendAmt, currencySymbol)]
                                  })
                                ]
                              })
                            ]
                          }),
                          isLoanOpen && i.jsxs("div", {
                            className: "pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-2",
                            children: [
                              ln.dueDate && i.jsxs("div", {
                                className: "flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400",
                                children: [
                                  i.jsxs("span", { children: ["Fecha límite: ", i.jsx("strong", { children: Mr(ln.dueDate) })] }),
                                  pendAmt > 0.009 && i.jsxs("button", {
                                    type: "button",
                                    onClick: () => onDownloadIcs(ln),
                                    className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium",
                                    children: [i.jsx(CalIcon, { className: "w-3 h-3" }), " Recordatorio .ics"]
                                  })
                                ]
                              }),
                              ln.notes
                                ? i.jsxs("div", {
                                    className: "rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 text-[11px] text-slate-600 dark:text-slate-300 whitespace-pre-wrap break-words",
                                    children: [i.jsx("span", { className: "font-semibold text-slate-500 dark:text-slate-400", children: "Nota: " }), ln.notes]
                                  })
                                : i.jsx("p", { className: "text-[11px] text-slate-400 italic", children: "Sin nota adicional." }),
                              ln.payments && ln.payments.length > 0 && i.jsxs("div", {
                                className: "space-y-1",
                                children: [
                                  i.jsxs("div", { className: "text-[11px] font-medium text-slate-500 dark:text-slate-400", children: ["Abonos (", ln.payments.length, "):"] }),
                                  ln.payments.map((py) => i.jsxs("div", {
                                    className: "flex items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg px-2 py-1 border border-slate-100 dark:border-slate-800",
                                    children: [
                                      i.jsxs("span", { className: "min-w-0 break-words", children: [Mr(py.date), " • ", py.method, py.note ? " — " + py.note : ""] }),
                                      i.jsxs("div", {
                                        className: "flex items-center gap-1 shrink-0",
                                        children: [
                                          i.jsx("span", { className: "font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums", children: fe(py.amount, currencySymbol) }),
                                          i.jsx("button", {
                                            type: "button",
                                            onClick: () => onEditPayment(ln, py),
                                            title: "Editar abono",
                                            className: "p-1 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400",
                                            children: i.jsx(Ep, { className: "w-3 h-3" })
                                          })
                                        ]
                                      })
                                    ]
                                  }, py.id))
                                ]
                              })
                            ]
                          }),
                          i.jsxs("div", {
                            className: "flex justify-end gap-1.5",
                            children: [
                              i.jsxs("button", {
                                type: "button",
                                onClick: () => onEditLoan(ln),
                                className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-medium hover:border-emerald-500",
                                children: [i.jsx(Ep, { className: "w-3 h-3" }), " Editar"]
                              }),
                              i.jsxs("button", {
                                type: "button",
                                onClick: () => onDeleteLoan(ln.id),
                                className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 text-[11px] font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40",
                                children: [i.jsx(Bl, { className: "w-3 h-3" }), " Eliminar"]
                              }),
                              pendAmt > 0.009 && i.jsxs("button", {
                                type: "button",
                                onClick: () => onOpenLoanPay(ln),
                                className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-medium hover:border-emerald-500",
                                children: [i.jsx($l, { className: "w-3 h-3" }), " Abonar solo este"]
                              })
                            ]
                          })
                        ]
                      }, ln.id);
                    })
                  })
                ]
              }, p.key);
            })
          })
    ]
  });
}


function PfSummary({ loans, people, currencySymbol, onOpenLoanPay, onDownloadIcs, onGoPeople }) {
  const [period, setPeriod] = A.useState("this_month");
  const now = new Date();
  const curYM = now.toISOString().slice(0, 7);
  const prevDt = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevYM = prevDt.toISOString().slice(0, 7);
  const todayIso = now.toISOString().slice(0, 10);
  const next7Dt = new Date(now);
  next7Dt.setDate(next7Dt.getDate() + 7);
  const next7Iso = next7Dt.toISOString().slice(0, 10);

  const inPeriod = (iso) => {
    if (period === "all") return !0;
    if (!iso) return !1;
    return period === "this_month" ? iso.startsWith(curYM) : iso.startsWith(prevYM);
  };

  const stats = A.useMemo(() => {
    let lent = 0, collected = 0, borrowed = 0, paidOut = 0;
    for (const ln of loans) {
      if (inPeriod(ln.date)) {
        if (ln.direction === "lent") lent += ln.amount;
        else borrowed += ln.amount;
      }
      for (const py of (ln.payments || [])) {
        if (inPeriod(py.date)) {
          if (ln.direction === "lent") collected += py.amount;
          else paidOut += py.amount;
        }
      }
    }
    return {
      lent: Math.round(lent * 100) / 100,
      collected: Math.round(collected * 100) / 100,
      borrowed: Math.round(borrowed * 100) / 100,
      paidOut: Math.round(paidOut * 100) / 100
    };
  }, [loans, period]);

  const upcoming = A.useMemo(() => {
    return loans
      .filter((ln) => ln.dueDate && st(ln) > 0.009 && ln.dueDate <= next7Iso)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [loans, next7Iso]);

  const topPeople = A.useMemo(() => {
    return people.filter((p) => Math.abs(p.netBalance) > 0.009).slice(0, 6);
  }, [people]);
  const maxAbsBal = topPeople.reduce((mx, p) => Math.max(mx, Math.abs(p.netBalance)), 1);

  const timeline = A.useMemo(() => {
    const events = [];
    for (const ln of loans) {
      if (inPeriod(ln.date)) {
        events.push({
          id: "ev-l-" + ln.id,
          date: ln.date,
          kind: ln.direction === "lent" ? "lent" : "borrowed",
          person: ln.personName,
          title: ln.concept,
          method: ln.method,
          amount: ln.amount
        });
      }
      for (const py of (ln.payments || [])) {
        if (inPeriod(py.date)) {
          events.push({
            id: "ev-p-" + py.id,
            date: py.date,
            kind: ln.direction === "lent" ? "pay_in" : "pay_out",
            person: ln.personName,
            title: py.note || ln.concept,
            method: py.method,
            amount: py.amount
          });
        }
      }
    }
    return events.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 25);
  }, [loans, period]);

  return i.jsxs("div", {
    className: "space-y-5",
    children: [
      i.jsxs("div", {
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          i.jsxs("div", {
            children: [
              i.jsxs("h2", {
                className: "text-lg font-bold flex items-center gap-2",
                children: [i.jsx(BarIcon, { className: "w-5 h-5 brand-text" }), "Resumen y Actividad"]
              }),
              i.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Métricas del período, agenda de vencimientos e historial reciente." })
            ]
          }),
          i.jsx("div", {
            className: "inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 self-start",
            children: [["this_month", "Este mes"], ["last_month", "Mes pasado"], ["all", "Todo"]].map(([k, lbl]) =>
              i.jsx("button", {
                type: "button",
                onClick: () => setPeriod(k),
                className: "px-3 py-1.5 rounded-lg text-xs font-medium transition " + (period === k ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm" : "text-slate-600 dark:text-slate-400"),
                children: lbl
              }, k)
            )
          })
        ]
      }),
      i.jsxs("div", {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
        children: [
          i.jsxs("div", {
            className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm",
            children: [
              i.jsx("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Prestado" }),
              i.jsx("div", { className: "text-lg font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1", children: fe(stats.lent, currencySymbol) })
            ]
          }),
          i.jsxs("div", {
            className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm",
            children: [
              i.jsx("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Cobrado" }),
              i.jsx("div", { className: "text-lg font-bold tabular-nums text-sky-600 dark:text-sky-400 mt-1", children: fe(stats.collected, currencySymbol) })
            ]
          }),
          i.jsxs("div", {
            className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm",
            children: [
              i.jsx("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Me prestaron" }),
              i.jsx("div", { className: "text-lg font-bold tabular-nums text-rose-600 dark:text-rose-400 mt-1", children: fe(stats.borrowed, currencySymbol) })
            ]
          }),
          i.jsxs("div", {
            className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm",
            children: [
              i.jsx("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: "Pagué" }),
              i.jsx("div", { className: "text-lg font-bold tabular-nums mt-1", children: fe(stats.paidOut, currencySymbol) })
            ]
          })
        ]
      }),
      upcoming.length > 0 && i.jsxs("div", {
        className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3",
        children: [
          i.jsxs("h3", {
            className: "text-sm font-semibold flex items-center gap-2",
            children: [i.jsx(CalIcon, { className: "w-4 h-4 text-amber-500" }), "Vencidos y próximos 7 días (", upcoming.length, ")"]
          }),
          i.jsx("div", {
            className: "space-y-2",
            children: upcoming.map((ln) => {
              const isLate = ln.dueDate < todayIso;
              const pend = st(ln);
              return i.jsxs("div", {
                className: "rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 " + (isLate ? "loan-accent-overdue" : ln.direction === "borrowed" ? "loan-accent-borrowed" : "loan-accent-lent") + " p-3 flex items-center justify-between gap-2",
                children: [
                  i.jsxs("div", {
                    className: "min-w-0",
                    children: [
                      i.jsxs("div", {
                        className: "flex items-center gap-1.5 flex-wrap",
                        children: [
                          i.jsx("span", { className: "font-semibold text-xs", children: ln.personName }),
                          i.jsx("span", {
                            className: "text-[10px] px-1.5 py-0.5 rounded-full font-medium " + (isLate ? "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300" : "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"),
                            children: isLate ? "Vencido " + Mr(ln.dueDate) : "Vence " + Mr(ln.dueDate)
                          })
                        ]
                      }),
                      i.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5", children: ln.concept })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "flex items-center gap-1.5 shrink-0",
                    children: [
                      i.jsx("span", { className: "text-xs font-bold tabular-nums mr-1", children: fe(pend, currencySymbol) }),
                      i.jsx("button", {
                        type: "button",
                        onClick: () => onOpenLoanPay(ln),
                        className: "px-2 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-medium",
                        children: "+ Abono"
                      }),
                      i.jsx("button", {
                        type: "button",
                        onClick: () => onDownloadIcs(ln),
                        title: "Recordatorio .ics",
                        className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500",
                        children: i.jsx(CalIcon, { className: "w-3.5 h-3.5" })
                      })
                    ]
                  })
                ]
              }, ln.id);
            })
          })
        ]
      }),
      topPeople.length > 0 && i.jsxs("div", {
        className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3",
        children: [
          i.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              i.jsx("h3", { className: "text-sm font-semibold", children: "Mayores saldos pendientes" }),
              i.jsx("button", { type: "button", onClick: onGoPeople, className: "text-xs text-emerald-600 dark:text-emerald-400 font-medium hover:underline", children: "Ver personas →" })
            ]
          }),
          i.jsx("div", {
            className: "space-y-2.5",
            children: topPeople.map((p) => {
              const pct = Math.max(8, Math.round(Math.abs(p.netBalance) / maxAbsBal * 100));
              const isPos = p.netBalance > 0;
              return i.jsxs("div", {
                onClick: onGoPeople,
                className: "space-y-1 cursor-pointer",
                children: [
                  i.jsxs("div", {
                    className: "flex items-center justify-between text-xs",
                    children: [
                      i.jsxs("div", {
                        className: "flex items-center gap-2 min-w-0",
                        children: [
                          i.jsx(PersonAvatar, { name: p.name, size: "sm" }),
                          i.jsx("span", { className: "font-medium truncate", children: p.name })
                        ]
                      }),
                      i.jsxs("span", {
                        className: "font-bold tabular-nums shrink-0 " + (isPos ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"),
                        children: [isPos ? "Te debe " : "Le debes ", fe(Math.abs(p.netBalance), currencySymbol)]
                      })
                    ]
                  }),
                  i.jsx("div", {
                    className: "h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",
                    children: i.jsx("div", {
                      className: "h-full rounded-full " + (isPos ? "bg-emerald-500" : "bg-rose-500"),
                      style: { width: pct + "%" }
                    })
                  })
                ]
              }, p.key);
            })
          })
        ]
      }),
      i.jsxs("div", {
        className: "rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3",
        children: [
          i.jsxs("h3", { className: "text-sm font-semibold", children: ["Actividad reciente (", timeline.length, ")"] }),
          timeline.length === 0
            ? i.jsx("p", { className: "text-xs text-slate-500 text-center py-4", children: "Sin movimientos en este período." })
            : i.jsx("div", {
                className: "divide-y divide-slate-100 dark:divide-slate-800",
                children: timeline.map((ev) => {
                  const badge = ev.kind === "lent"
                    ? ["Presté", "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"]
                    : ev.kind === "borrowed"
                      ? ["Me prestaron", "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300"]
                      : ev.kind === "pay_in"
                        ? ["Abono recibido", "bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300"]
                        : ["Abono pagado", "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"];
                  return i.jsxs("div", {
                    className: "py-2.5 flex items-center justify-between gap-2 text-xs",
                    children: [
                      i.jsxs("div", {
                        className: "min-w-0",
                        children: [
                          i.jsxs("div", {
                            className: "flex items-center gap-1.5 flex-wrap",
                            children: [
                              i.jsx("span", { className: "font-semibold", children: ev.person }),
                              i.jsx("span", { className: "text-[10px] px-1.5 py-0.5 rounded-full font-medium " + badge[1], children: badge[0] })
                            ]
                          }),
                          i.jsxs("div", { className: "text-[11px] text-slate-400 truncate mt-0.5", children: [Mr(ev.date), " • ", ev.method, " • ", ev.title] })
                        ]
                      }),
                      i.jsx("div", {
                        className: "font-bold tabular-nums shrink-0 " + (ev.kind === "borrowed" ? "text-rose-600 dark:text-rose-400" : ev.kind === "pay_in" ? "text-sky-600 dark:text-sky-400" : "text-emerald-600 dark:text-emerald-400"),
                        children: fe(ev.amount, currencySymbol)
                      })
                    ]
                  }, ev.id);
                })
              })
        ]
      })
    ]
  });
}

function Of(){const[g,N]=A.useState(rc),[f,U]=A.useState(!1),[L,b]=A.useState("loans"),[ne,K]=A.useState("all"),[D,$]=A.useState("all"),[methodFilter,setMethodFilter]=A.useState("all"),[sortBy,setSortBy]=A.useState("recent"),[Z,q]=A.useState(""),[X,pe]=A.useState(null),[ke,J]=A.useState(!1),[prefillP,setPrefillP]=A.useState(null),[H,we]=A.useState(!1),[De,Ee]=A.useState(null),[editLoan,setEditLoan]=A.useState(null),[editPay,setEditPay]=A.useState(null),[me,Le]=A.useState(!1),[ge,Se]=A.useState(""),[undoAction,setUndoAction]=A.useState(null),[hideBackupHint,setHideBackupHint]=A.useState(!1),ce=A.useRef(null),toastTm=A.useRef(null),oe=(m,undoFn)=>{toastTm.current&&clearTimeout(toastTm.current),Se(m),setUndoAction(undoFn?()=>undoFn:null),toastTm.current=setTimeout(()=>{Se(""),setUndoAction(null)},undoFn?5500:3e3)};A.useEffect(()=>Pf(()=>Le(!0)),[]),A.useEffect(()=>{Mf().then(m=>{N(m),U(!0)})},[]);const I=m=>{N(S=>{const j=m(S);return Lf(j),j})};A.useEffect(()=>{const m=g.settings.theme==="dark";document.documentElement.classList.toggle("dark",m);const S=document.querySelector('meta[name="theme-color"]');S&&S.setAttribute("content",m?"#000000":"#059669")},[g.settings.theme]);__hideAmt=!!g.settings.hideAmounts;const re=g.settings.currencySymbol,Ue=A.useMemo(()=>{const map=new Map;for(const ln of g.loans){const clean=ln.personName.trim().replace(/\s+/g," ");const k=clean.toLowerCase();if(clean&&!map.has(k))map.set(k,clean)}return Array.from(map.values()).sort()},[g.loans]),xe=A.useMemo(()=>{let m=0,S=0,j=0,O=0,ee=0;for(const Ve of g.loans){const it=Bn(Ve),Jt=st(Ve),Vn=Un(Ve);Ve.direction==="lent"?(m+=Ve.amount,j+=it,S+=Jt,Vn==="overdue"&&(ee+=1)):O+=Jt}return{totalLent:m,toCollect:S,collected:j,iOwe:O,overdueCount:ee}},[g.loans]),Oe=A.useMemo(()=>{const m=Z.trim().toLowerCase();return g.loans.filter(S=>{if(D!=="all"&&S.direction!==D)return!1;if(methodFilter!=="all"&&S.method!==methodFilter)return!1;const j=Un(S);return!(ne==="active"&&j==="paid"||ne==="overdue"&&j!=="overdue"||ne==="paid"&&j!=="paid"||m&&!S.personName.toLowerCase().includes(m)&&!S.concept.toLowerCase().includes(m))}).sort((S,j)=>{const O=Un(S)==="paid"?1:0,ee=Un(j)==="paid"?1:0;if(O!==ee)return O-ee;if(sortBy==="amount")return(st(j)||j.amount)-(st(S)||S.amount);if(sortBy==="due"){const da=S.dueDate||"9999-12-31",db=j.dueDate||"9999-12-31";return da!==db?da.localeCompare(db):j.date.localeCompare(S.date)}return j.date.localeCompare(S.date)})},[g.loans,ne,D,Z,methodFilter,sortBy]),Ye=A.useMemo(()=>{const m=new Map;for(const S of g.loans){const clean=S.personName.trim().replace(/\s+/g," ");const key=clean.toLowerCase();const j=m.get(key)??{key,name:clean,phone:S.phone,loans:[],lentPending:0,borrowedPending:0,netBalance:0,overdue:0};const savedPh=g.settings.personPhones&&g.settings.personPhones[key];j.phone=savedPh||j.phone||S.phone;j.loans.push(S);const O=st(S);S.direction==="lent"?(j.lentPending=Math.round((j.lentPending+O)*100)/100,Un(S)==="overdue"&&(j.overdue+=1)):j.borrowedPending=Math.round((j.borrowedPending+O)*100)/100,j.netBalance=Math.round((j.lentPending-j.borrowedPending)*100)/100,m.set(key,j)}return Array.from(m.values()).sort((S,j)=>{const a=Math.abs(S.netBalance)>.009?0:1,b=Math.abs(j.netBalance)>.009?0:1;return a!==b?a-b:Math.abs(j.netBalance)-Math.abs(S.netBalance)})},[g.loans,g.settings.personPhones]),Q=m=>{const S={...m,id:`loan-${Date.now()}`,payments:[],createdAt:new Date().toISOString()};I(j=>({...j,loans:[S,...j.loans]})),oe("Préstamo registrado.")},updLoan=(id,data)=>{I(prev=>({...prev,loans:prev.loans.map(ln=>ln.id===id?{...ln,...data}:ln)})),oe("Préstamo actualizado.")},ae=m=>{const S=Date.now(),j=m.map((O,ee)=>({...O,id:`loan-${S}-${ee}`,payments:[],createdAt:new Date().toISOString()}));I(O=>({...O,loans:[...j,...O.loans]})),oe(`Se registraron ${j.length} movimiento(s) del grupo.`)},waImp=m=>{const now=Date.now();I(prev=>{let loans=[...prev.loans];const loanItems=m.filter(x=>x.kind==="lent"||x.kind==="borrowed");const payItems=m.filter(x=>x.kind==="payment_in"||x.kind==="payment_out");const newLoans=[];loanItems.forEach((item,idx)=>{const amt=Math.round(Number(item.amount)*100)/100;if(!Number.isFinite(amt)||amt<=0)return;const person=item.personName.trim()||"Sin nombre";newLoans.push({id:"loan-"+now+"-"+idx,personName:person,direction:item.kind,amount:amt,concept:item.concept.trim()||"Préstamo desde WhatsApp",date:item.date,method:item.method||"Yape",notes:(item.notes||"").trim()||void 0,payments:[],createdAt:new Date().toISOString()})});loans=[...newLoans,...loans];payItems.forEach((item,idx)=>{const amt=Math.round(Number(item.amount)*100)/100;if(!Number.isFinite(amt)||amt<=0)return;const person=item.personName.trim()||"Sin nombre";const targetDir=item.kind==="payment_in"?"lent":"borrowed";let remaining=amt;const candidates=loans.map((ln,i)=>({ln,i})).filter(({ln})=>ln.personName.toLowerCase()===person.toLowerCase()&&st(ln)>.009).sort((a,b)=>{const da=a.ln.direction===targetDir?0:1,db=b.ln.direction===targetDir?0:1;return da!==db?da-db:a.ln.date.localeCompare(b.ln.date)});for(const c of candidates){if(remaining<=.009)break;const cur=loans[c.i];const pend=st(cur);const payAmt=Math.round(Math.min(pend,remaining)*100)/100;if(payAmt>.009){loans[c.i]={...cur,payments:[...cur.payments,{id:"pay-"+now+"-"+idx+"-"+c.i,date:item.date,amount:payAmt,method:item.method||"Yape",note:item.concept.trim()||"Abono desde WhatsApp"}]};remaining=Math.round((remaining-payAmt)*100)/100}}if(remaining>.009){loans.unshift({id:"loan-"+now+"-rem-"+idx,personName:person,direction:item.kind==="payment_in"?"borrowed":"lent",amount:remaining,concept:(item.concept.trim()||"Abono desde WhatsApp")+" (saldo a favor)",date:item.date,method:item.method||"Yape",notes:(item.notes||"").trim()||void 0,payments:[],createdAt:new Date().toISOString()})}});return{...prev,loans}});oe("Se importaron "+m.length+" movimiento(s) desde Notas.")},payPerson=(pKey,pName,dir,amt,method,note)=>{const now=Date.now(),today=new Date().toISOString().slice(0,10);let appliedCount=0;I(prev=>{let loans=[...prev.loans],remaining=Math.round(Number(amt)*100)/100;const candidates=loans.map((ln,i)=>({ln,i})).filter(({ln})=>ln.personName.trim().replace(/\s+/g," ").toLowerCase()===pKey&&ln.direction===dir&&st(ln)>.009).sort((a,b)=>a.ln.date.localeCompare(b.ln.date));for(const c of candidates){if(remaining<=.009)break;const cur=loans[c.i],pend=st(cur),payAmt=Math.round(Math.min(pend,remaining)*100)/100;if(payAmt>.009){loans[c.i]={...cur,payments:[...cur.payments,{id:"pay-"+now+"-"+c.i,date:today,amount:payAmt,method:method||"Yape",note:note||"Abono a cuenta"}]};remaining=Math.round((remaining-payAmt)*100)/100;appliedCount+=1}}return{...prev,loans}});oe("Abono aplicado a "+pName+" ("+appliedCount+" préstamo(s)).")},updPayment=(loanId,payId,data)=>{I(prev=>({...prev,loans:prev.loans.map(ln=>ln.id===loanId?{...ln,payments:ln.payments.map(py=>py.id===payId?{...py,...data}:py)}:ln)})),oe("Abono actualizado.")},settleNet=(pKey,pName,amt)=>{const now=Date.now(),today=new Date().toISOString().slice(0,10);I(prev=>{let loans=[...prev.loans];for(const dir of["lent","borrowed"]){let rem=Math.round(Number(amt)*100)/100;const cands=loans.map((ln,i)=>({ln,i})).filter(({ln})=>ln.personName.trim().replace(/\s+/g," ").toLowerCase()===pKey&&ln.direction===dir&&st(ln)>.009).sort((a,b)=>a.ln.date.localeCompare(b.ln.date));for(const c of cands){if(rem<=.009)break;const cur=loans[c.i],pend=st(cur),pa=Math.round(Math.min(pend,rem)*100)/100;if(pa>.009){loans[c.i]={...cur,payments:[...cur.payments,{id:"net-"+dir+"-"+now+"-"+c.i,date:today,amount:pa,method:"Compensación",note:"Compensación de saldos"}]};rem=Math.round((rem-pa)*100)/100}}}return{...prev,loans}});oe("Saldos compensados con "+pName+" ("+fe(amt,re,!0)+").")},savePersonPhone=(pKey,pName,phone)=>{const clean=String(phone||"").trim();I(prev=>({...prev,settings:{...prev.settings,personPhones:{...(prev.settings.personPhones||{}),[pKey]:clean}}}));oe(clean?"WhatsApp de "+pName+" guardado.":"WhatsApp de "+pName+" borrado.")},handleIcs=ln=>{downloadIcs(ln,re),oe("Recordatorio .ics descargado.")},E=(m,S)=>{const j={...S,id:`pay-${Date.now()}`};I(O=>({...O,loans:O.loans.map(ee=>ee.id===m?{...ee,payments:[...ee.payments,j]}:ee)})),oe("Abono registrado.")},F=m=>{const S=st(m);S<=.009||E(m.id,{date:new Date().toISOString().slice(0,10),amount:S,method:m.method,note:"Cancelado completo"})},_=(m,S)=>{const targetLoan=g.loans.find(O=>O.id===m);const removedPay=targetLoan&&targetLoan.payments.find(ee=>ee.id===S);I(j=>({...j,loans:j.loans.map(O=>O.id===m?{...O,payments:O.payments.filter(ee=>ee.id!==S)}:O)}));oe("Abono eliminado.",removedPay?()=>{I(j=>({...j,loans:j.loans.map(O=>O.id===m?{...O,payments:[...O.payments,removedPay]}:O)})),oe("Abono restaurado.")}:null)},d=m=>{const idx=g.loans.findIndex(j=>j.id===m);const removed=idx>=0?g.loans[idx]:null;if(!removed)return;if(!confirm("¿Eliminar este registro de préstamo?"))return;I(S=>({...S,loans:S.loans.filter(j=>j.id!==m)}));oe("Préstamo eliminado.",()=>{I(S=>{if(S.loans.some(j=>j.id===removed.id))return S;const next=[...S.loans];next.splice(Math.min(idx,next.length),0,removed);return{...S,loans:next}}),oe("Préstamo restaurado.")})},renamePerson=(oldKey,oldName,newName)=>{const clean=newName.trim().replace(/\s+/g," ");const newKey=clean.toLowerCase();if(!clean||newKey===oldKey)return;const merged=g.loans.some(ln=>ln.personName.trim().replace(/\s+/g," ").toLowerCase()===newKey);I(prev=>{const oldPh=prev.settings.personPhones&&prev.settings.personPhones[oldKey];const nextPhones={...(prev.settings.personPhones||{})};if(oldPh){if(!nextPhones[newKey])nextPhones[newKey]=oldPh;delete nextPhones[oldKey]}return{...prev,settings:{...prev.settings,personPhones:nextPhones},loans:prev.loans.map(ln=>ln.personName.trim().replace(/\s+/g," ").toLowerCase()===oldKey?{...ln,personName:clean}:ln)}});oe(merged?`${oldName} fusionado con ${clean}.`: `Renombrado a ${clean}.`)},x=(m,S,j)=>{const O=qu(m,S,re,g.settings),ee=j?j.replace(/\D/g,""):"",Ve=ee?`https://wa.me/${ee}?text=${encodeURIComponent(O)}`:`https://wa.me/?text=${encodeURIComponent(O)}`;window.open(Ve,"_blank")},Y=async(m,S)=>{const j=qu(m,S,re,g.settings);try{await navigator.clipboard.writeText(j),oe("Resumen copiado al portapapeles.")}catch{oe("No se pudo copiar.")}},G=()=>{const m=new Blob([JSON.stringify(g,null,2)],{type:"application/json"}),S=URL.createObjectURL(m),j=document.createElement("a");j.href=S,j.download=`prestacontrol-respaldo-${new Date().toISOString().slice(0,10)}.json`,j.click(),URL.revokeObjectURL(S),I(prev=>({...prev,settings:{...prev.settings,lastBackupAt:new Date().toISOString()}})),oe("Respaldo .json descargado.")},exportCsv=()=>{const esc=v=>`"${String(v??"").replace(/"/g,'""')}"`;const header=["Fecha","Tipo","Persona","Concepto","Monto","Abonado","Pendiente","Estado","Método","Fecha Límite","Notas"].join(",");const rows=g.loans.map(ln=>[ln.date,ln.direction==="lent"?"Me debe":"Yo debo",esc(ln.personName),esc(ln.concept),ln.amount.toFixed(2),Bn(ln).toFixed(2),st(ln).toFixed(2),Un(ln),esc(ln.method),ln.dueDate||"",esc(ln.notes||"")].join(","));const blob=new Blob(["\uFEFF"+[header,...rows].join("\r\n")],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`prestacontrol-${new Date().toISOString().slice(0,10)}.csv`;a.click();URL.revokeObjectURL(url);oe("Archivo .csv (Excel) descargado.")},le=m=>{var O;const S=(O=m.target.files)==null?void 0:O[0];if(!S)return;const j=new FileReader;j.onload=()=>{try{const ee=JSON.parse(String(j.result));if(!Array.isArray(ee.loans))throw new Error("Formato inválido");I(()=>({...ee,settings:{...(ee.settings||{}),lastBackupAt:new Date().toISOString()}})),oe("Respaldo restaurado.")}catch{oe("Archivo de respaldo inválido.")}},j.readAsText(S),m.target.value=""};return f?i.jsxs("div",{className:"min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-24 md:pb-8",children:[i.jsx("header",{className:"sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800",children:i.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-3 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx("div",{className:"w-9 h-9 rounded-xl brand-btn text-white flex items-center justify-center shadow-sm",children:i.jsx(zr,{className:"w-5 h-5"})}),i.jsxs("div",{children:[i.jsx("h1",{className:"font-bold text-sm leading-tight",children:"PrestaControl"}),i.jsx("p",{className:"text-[11px] text-emerald-600 dark:text-emerald-400 font-medium",children:"Préstamos y Deudas • 100% Offline"})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("div",{className:"hidden md:flex items-center gap-1 mr-2",children:[["loans","Préstamos",zr],["people","Personas",Vl],["summary","Resumen",BarIcon],["whatsapp","Notas",NoteIcon]].map(([m,S,j])=>i.jsxs("button",{onClick:()=>b(m),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${L===m?"brand-pill":"text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,children:[i.jsx(j,{className:"w-3.5 h-3.5"}),S]},m))}),i.jsxs("button",{onClick:()=>J(!0),className:"hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl brand-btn text-white text-xs font-medium whitespace-nowrap shrink-0 shadow-sm",children:[i.jsx($l,{className:"w-4 h-4"})," Nuevo préstamo"]}),i.jsx("button",{onClick:()=>I(m=>({...m,settings:{...m.settings,hideAmounts:!m.settings.hideAmounts}})),className:"p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800","aria-label":"Ocultar o mostrar montos",title:g.settings.hideAmounts?"Mostrar montos":"Ocultar montos",children:g.settings.hideAmounts?i.jsx(EyeOffIcon,{className:"w-4 h-4 text-amber-500"}):i.jsx(EyeIcon,{className:"w-4 h-4"})}),i.jsx("button",{onClick:()=>I(m=>({...m,settings:{...m.settings,theme:m.settings.theme==="dark"?"light":"dark"}})),className:"p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800","aria-label":"Cambiar tema",children:g.settings.theme==="dark"?i.jsx(jf,{className:"w-4 h-4"}):i.jsx(Sf,{className:"w-4 h-4"})}),i.jsx("button",{onClick:()=>b(L==="settings"?"loans":"settings"),className:`p-2 rounded-xl border transition ${L==="settings"?"brand-gear-active":"border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,"aria-label":"Ajustes",title:"Ajustes",children:i.jsx(Xu,{className:"w-4 h-4"})})]})]})}),ge&&i.jsxs("div",{className:"fixed top-16 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-800 border border-slate-700 text-white text-xs font-medium shadow-xl pc-toast-anim whitespace-nowrap",children:[i.jsx(nc,{className:"w-3.5 h-3.5 text-emerald-400 shrink-0"}),i.jsx("span",{children:ge}),undoAction&&i.jsx("button",{type:"button",onClick:()=>{const fn=undoAction;setUndoAction(null);fn&&fn()},className:"ml-1 px-2.5 py-0.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold",children:"Deshacer"})]}),i.jsxs("main",{className:"max-w-4xl mx-auto px-4 py-5 space-y-5",children:[me&&i.jsxs("div",{className:"flex items-center justify-between gap-3 p-3.5 rounded-2xl brand-btn text-white shadow-sm",children:[i.jsx("div",{className:"text-xs sm:text-sm font-medium",children:"Hay una nueva versión disponible. Tus préstamos no se borrarán."}),i.jsxs("button",{onClick:()=>Zu(),className:"shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-emerald-700 text-xs font-semibold hover:bg-emerald-50",children:[i.jsx(Vs,{className:"w-3.5 h-3.5"})," Actualizar ahora"]})]}),L==="loans"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"hero-balance-card rounded-3xl p-5 text-white shadow-lg space-y-4",children:[i.jsxs("div",{className:"flex items-start justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("div",{className:"text-xs font-medium text-emerald-100/90",children:"Balance neto"}),i.jsx("div",{className:"text-3xl font-extrabold tabular-nums tracking-tight mt-0.5",children:fe(xe.toCollect-xe.iOwe,re)})]}),xe.overdueCount>0&&i.jsxs("button",{type:"button",onClick:()=>K(ne==="overdue"?"all":"overdue"),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/25 hover:bg-amber-500/40 border border-amber-300/40 text-amber-100 text-[11px] font-semibold transition",title:"Ver préstamos vencidos",children:[i.jsx(Cf,{className:"w-3 h-3"}),xe.overdueCount," vencido(s)"]})]}),i.jsxs("div",{className:"grid grid-cols-3 gap-2 pt-3 border-t border-white/15",children:[i.jsxs("div",{className:"rounded-2xl bg-white/10 px-2.5 py-2",children:[i.jsx("div",{className:"text-[10px] uppercase tracking-wider text-emerald-100/80",children:"Me deben"}),i.jsx("div",{className:"text-xs sm:text-base font-bold tabular-nums whitespace-nowrap text-emerald-200 mt-0.5",children:fe(xe.toCollect,re)})]}),i.jsxs("div",{className:"rounded-2xl bg-white/10 px-2.5 py-2",children:[i.jsx("div",{className:"text-[10px] uppercase tracking-wider text-emerald-100/80",children:"Yo debo"}),i.jsx("div",{className:"text-xs sm:text-base font-bold tabular-nums whitespace-nowrap text-rose-200 mt-0.5",children:fe(xe.iOwe,re)})]}),i.jsxs("div",{className:"rounded-2xl bg-white/10 px-2.5 py-2",children:[i.jsx("div",{className:"text-[10px] uppercase tracking-wider text-emerald-100/80",children:"Cobrado"}),i.jsx("div",{className:"text-xs sm:text-base font-bold tabular-nums whitespace-nowrap text-white mt-0.5",children:fe(xe.collected,re)})]})]})]}),(()=>{if(hideBackupHint||g.loans.length<3)return null;const lb=g.settings.lastBackupAt;const days=lb?Math.floor((Date.now()-new Date(lb).getTime())/864e5):999;if(days<14)return null;return i.jsxs("div",{className:"flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs",children:[i.jsxs("span",{className:"text-slate-600 dark:text-slate-300",children:[lb?`Último respaldo hace ${days} días.`:"Aún no tienes respaldo .json de tus datos."]}),i.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[i.jsxs("button",{type:"button",onClick:G,className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-medium",children:[i.jsx(kf,{className:"w-3 h-3"})," Respaldar"]}),i.jsx("button",{type:"button",onClick:()=>setHideBackupHint(!0),"aria-label":"Ocultar aviso",className:"p-1 text-slate-400 hover:text-slate-600",children:i.jsx(Hs,{className:"w-3.5 h-3.5"})})]})]})})(),i.jsxs("div",{className:"space-y-2.5",children:[i.jsx("div",{className:"flex flex-wrap items-center gap-2",children:[["all","Todos"],["active","Pendientes"],["overdue","Vencidos"],["paid","Cancelados"]].map(([m,S])=>i.jsx("button",{onClick:()=>K(m),className:`px-3 py-1.5 rounded-xl text-xs font-medium transition ${ne===m?"bg-emerald-600 text-white shadow-sm":"bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"}`,children:S},m))}),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsxs("div",{className:"relative flex-1 min-w-[200px]",children:[i.jsx(Nf,{className:"w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),i.jsx("input",{type:"text",placeholder:"Buscar persona o concepto...",value:Z,onChange:m=>q(m.target.value),className:"w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-emerald-500"})]}),i.jsxs("select",{value:D,onChange:m=>$(m.target.value),className:"px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs",children:[i.jsx("option",{value:"all",children:"Todos"}),i.jsx("option",{value:"lent",children:"Me deben"}),i.jsx("option",{value:"borrowed",children:"Yo debo"})]}),i.jsxs("select",{value:methodFilter,onChange:m=>setMethodFilter(m.target.value),className:"px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs",children:[i.jsx("option",{value:"all",children:"Método: Todos"}),Ws.map(m=>i.jsx("option",{value:m,children:m},m))]}),i.jsxs("select",{value:sortBy,onChange:m=>setSortBy(m.target.value),className:"px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs",children:[i.jsx("option",{value:"recent",children:"Orden: Recientes"}),i.jsx("option",{value:"amount",children:"Orden: Mayor monto"}),i.jsx("option",{value:"due",children:"Orden: Por vencer"})]})]})]}),Oe.length===0?i.jsxs("div",{className:"rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3",children:[i.jsx(zr,{className:"w-10 h-10 mx-auto text-slate-300 dark:text-slate-700"}),i.jsxs("p",{className:"text-sm text-slate-500 dark:text-slate-400",children:["No hay préstamos en esta vista. Registra uno con el botón ",i.jsx("strong",{children:"+"})," o prueba con datos de ejemplo."]}),g.loans.length===0&&i.jsxs("button",{onClick:()=>{I(m=>({...m,loans:Ju()})),oe("Datos de ejemplo cargados.")},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-medium",children:[i.jsx(Gu,{className:"w-3.5 h-3.5"})," Cargar datos de ejemplo"]})]}):i.jsx("div",{className:"space-y-3",children:Oe.map(m=>{const S=Bn(m),j=st(m),O=m.amount>0?Math.min(100,S/m.amount*100):0,ee=Un(m),Ve=X===m.id;const accentCls=ee==="paid"?"loan-accent-paid":ee==="overdue"?"loan-accent-overdue":m.direction==="borrowed"?"loan-accent-borrowed":"loan-accent-lent";return i.jsxs("div",{className:`rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${accentCls} p-4 shadow-sm space-y-3 pc-card-anim`,children:[i.jsxs("div",{onClick:()=>pe(Ve?null:m.id),className:"flex items-start justify-between gap-3 cursor-pointer select-none",children:[i.jsxs("div",{className:"flex items-start gap-2.5 min-w-0 flex-1",children:[i.jsx(PersonAvatar,{name:m.personName,size:"sm"}),i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[i.jsx("span",{className:"font-semibold text-sm",children:m.personName}),i.jsx(If,{status:ee}),m.direction==="borrowed"&&i.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-medium",children:"Yo debo"})]}),i.jsx("p",{className:`text-xs text-slate-600 dark:text-slate-300 mt-1 ${Ve?"whitespace-pre-wrap break-words":"line-clamp-1"}`,children:m.concept}),!Ve&&m.notes&&i.jsxs("p",{className:"text-[11px] text-slate-500 dark:text-slate-400 italic line-clamp-1 mt-0.5",children:["Nota: ",m.notes]}),i.jsxs("p",{className:"text-[11px] text-slate-400 mt-0.5",children:[Mr(m.date)," • ",m.method,m.dueDate?` • Límite: ${Mr(m.dueDate)}`:"",!Ve&&(m.notes||m.concept.length>45)?" • Toca para ver todo":""]})]})]}),i.jsxs("div",{className:"text-right shrink-0 tabular-nums",children:[i.jsx("div",{className:"font-bold text-base",children:fe(m.amount,re)}),j>.009?i.jsxs("div",{className:"text-xs font-semibold text-amber-600 dark:text-amber-400",children:["Falta ",fe(j,re)]}):i.jsx("div",{className:"text-xs font-semibold text-emerald-600 dark:text-emerald-400",children:"Cancelado"})]})]}),i.jsxs("div",{className:"space-y-1",children:[i.jsx("div",{className:"h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",children:i.jsx("div",{className:`h-full rounded-full transition-all ${ee==="paid"?"bg-emerald-500":ee==="overdue"?"bg-rose-500":"bg-amber-500"}`,style:{width:`${O}%`}})}),i.jsxs("div",{className:"flex justify-between text-[11px] text-slate-400 tabular-nums",children:[i.jsxs("span",{children:["Abonado: ",fe(S,re)]}),i.jsxs("span",{children:[O.toFixed(0),"%"]})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1",children:[i.jsx("div",{className:"flex flex-wrap gap-2",children:j>.009&&i.jsxs(i.Fragment,{children:[i.jsx("button",{onClick:()=>Ee(m),className:"px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium",children:"+ Registrar abono"}),i.jsxs("button",{onClick:()=>F(m),className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium",children:[i.jsx(vf,{className:"w-3.5 h-3.5"})," Cancelado"]}),m.dueDate&&i.jsxs("button",{onClick:()=>handleIcs(m),className:"inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium",title:"Descargar recordatorio de calendario (.ics)",children:[i.jsx(CalIcon,{className:"w-3.5 h-3.5"})," .ics"]})]})}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsxs("button",{onClick:()=>pe(Ve?null:m.id),className:"inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",children:["Detalle (",m.payments.length,")",Ve?i.jsx(xf,{className:"w-3.5 h-3.5"}):i.jsx(gf,{className:"w-3.5 h-3.5"})]}),i.jsx("button",{onClick:()=>setEditLoan(m),className:"p-1.5 rounded-xl text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800",title:"Editar préstamo","aria-label":"Editar préstamo",children:i.jsx(Ep,{className:"w-4 h-4"})}),i.jsx("button",{onClick:()=>d(m.id),className:"p-1.5 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30",title:"Eliminar préstamo",children:i.jsx(Bl,{className:"w-4 h-4"})})]})]}),Ve&&i.jsxs("div",{className:"pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2",children:[m.notes&&i.jsxs("div",{className:"rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-2.5 text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap break-words",children:[i.jsx("span",{className:"font-semibold text-slate-500 dark:text-slate-400",children:"Nota: "}),m.notes]}),m.payments.length===0?i.jsx("p",{className:"text-xs text-slate-400",children:"Aún no tiene abonos registrados."}):m.payments.map(it=>i.jsxs("div",{className:"flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50",children:[i.jsxs("div",{children:[i.jsxs("span",{className:"font-medium text-emerald-600 dark:text-emerald-400 tabular-nums",children:["+",fe(it.amount,re)]})," ",i.jsxs("span",{className:"text-slate-500",children:["• ",Mr(it.date)," • ",it.method]}),it.note&&i.jsx("div",{className:"text-[11px] text-slate-400",children:it.note})]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("button",{onClick:()=>{Ee(m),setEditPay(it)},className:"p-1 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400",title:"Editar abono",children:i.jsx(Ep,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:()=>_(m.id,it.id),className:"p-1 text-slate-400 hover:text-rose-500",title:"Quitar abono",children:i.jsx(Bl,{className:"w-3.5 h-3.5"})})]})]},it.id))]})]},m.id)})})]}),L==="people"&&i.jsx(PfPeople,{people:Ye,currencySymbol:re,onWhatsApp:x,onCopy:Y,onPayPerson:payPerson,onOpenLoanPay:Ee,onEditLoan:setEditLoan,onDeleteLoan:d,onSettleNet:settleNet,onRenamePerson:renamePerson,onNewLoanForPerson:(name,phone)=>{setEditLoan(null),setPrefillP({personName:name,phone}),J(!0)},onSavePhone:savePersonPhone,onEditPayment:(ln,py)=>{Ee(ln),setEditPay(py)},onDownloadIcs:handleIcs}),L==="summary"&&i.jsx(PfSummary,{loans:g.loans,people:Ye,currencySymbol:re,onOpenLoanPay:Ee,onDownloadIcs:handleIcs,onGoPeople:()=>b("people")}),L==="whatsapp"&&i.jsx(Wf,{existingPeople:Ue,existingLoans:g.loans,currencySymbol:re,onImport:waImp}),L==="settings"&&i.jsxs("div",{className:"space-y-4",children:[i.jsxs("div",{className:"rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[i.jsxs("div",{children:[i.jsxs("h2",{className:"font-semibold text-base flex items-center gap-2",children:[i.jsx(Vs,{className:"w-4 h-4 text-emerald-500"}),"Actualizaciones de la App"," ",i.jsxs("span",{className:"text-xs font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500",children:["v",_f]})]}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 mt-1",children:"Descarga e instala mejoras o parches sin borrar tus préstamos ni abonos locales."})]}),i.jsxs("button",{onClick:async()=>{await Zu()==="offline"&&oe("Sin conexión. Conéctate para buscar actualizaciones.")},className:"shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm",children:[i.jsx(Vs,{className:"w-3.5 h-3.5"}),"Buscar e instalar actualización"]})]}),i.jsxs("div",{className:"rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4",children:[i.jsx("h2",{className:"font-semibold text-base",children:"Preferencias"}),i.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs text-slate-500 mb-1",children:"Moneda"}),i.jsxs("select",{value:re,onChange:m=>I(S=>({...S,settings:{...S.settings,currencySymbol:m.target.value}})),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm",children:[i.jsx("option",{value:"S/",children:"S/ (PEN - Sol)"}),i.jsx("option",{value:"$",children:"$ (USD / MXN)"}),i.jsx("option",{value:"€",children:"€ (EUR)"})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs text-slate-500 mb-1",children:"Tema"}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsx("button",{onClick:()=>I(m=>({...m,settings:{...m.settings,theme:"light"}})),className:`py-2 rounded-xl border text-xs font-medium ${g.settings.theme==="light"?"border-emerald-500 bg-emerald-50 text-emerald-700":"border-slate-300 dark:border-slate-700"}`,children:"Claro"}),i.jsx("button",{onClick:()=>I(m=>({...m,settings:{...m.settings,theme:"dark"}})),className:`py-2 rounded-xl border text-xs font-medium ${g.settings.theme==="dark"?"border-emerald-500 bg-emerald-950/60 text-emerald-300":"border-slate-300 dark:border-slate-700"}`,children:"Oscuro"})]})]})]})]}),i.jsxs("div",{className:"rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3",children:[i.jsxs("div",{children:[i.jsx("h2",{className:"font-semibold text-base",children:"Cobro por WhatsApp"}),i.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 mt-0.5",children:"Se incluye al final del mensaje cuando te deben dinero."})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs text-slate-500 mb-1",children:"Tu Yape / Plin / CCI (opcional)"}),i.jsx("input",{type:"text",value:g.settings.myPaymentInfo||"",onChange:m=>I(S=>({...S,settings:{...S.settings,myPaymentInfo:m.target.value}})),placeholder:"Ej: Yape/Plin 999 888 777",className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"block text-xs text-slate-500 mb-1",children:"Tono del mensaje"}),i.jsxs("select",{value:g.settings.waTone||"friendly",onChange:m=>I(S=>({...S,settings:{...S.settings,waTone:m.target.value}})),className:"w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs",children:[i.jsx("option",{value:"friendly",children:"Amigable (con saludo y desglose)"}),i.jsx("option",{value:"direct",children:"Directo (resumen y desglose)"}),i.jsx("option",{value:"summary",children:"Solo saldo total (corto)"})]})]})]}),i.jsxs("div",{className:"rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3",children:[i.jsx("h2",{className:"font-semibold text-base",children:"Respaldos y Datos Locales"}),(()=>{const lb=g.settings.lastBackupAt;if(!lb)return i.jsx("p",{className:"text-[11px] text-amber-600 dark:text-amber-400 font-medium",children:"Último respaldo .json: todavía no has exportado."});const days=Math.floor((Date.now()-new Date(lb).getTime())/864e5);const label=days===0?"hoy":days===1?"ayer":`hace ${days} días`;return i.jsxs("p",{className:"text-[11px] text-emerald-600 dark:text-emerald-400 font-medium",children:["Último respaldo .json: ",label," (",Mr(lb.slice(0,10)),")"]})})(),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsxs("button",{onClick:()=>{I(m=>({...m,loans:Ju()})),oe("Datos de ejemplo cargados.")},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-medium",children:[i.jsx(Gu,{className:"w-3.5 h-3.5"})," Cargar datos de ejemplo"]}),i.jsxs("button",{onClick:G,className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium",children:[i.jsx(kf,{className:"w-3.5 h-3.5"})," Exportar .json"]}),i.jsxs("button",{onClick:exportCsv,className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium",children:[i.jsx(kf,{className:"w-3.5 h-3.5"})," Exportar .csv (Excel)"]}),i.jsxs("button",{onClick:()=>{var m;return(m=ce.current)==null?void 0:m.click()},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium",children:[i.jsx(Ef,{className:"w-3.5 h-3.5"})," Importar .json"]}),i.jsx("input",{ref:ce,type:"file",accept:".json",className:"hidden",onChange:le}),i.jsxs("button",{onClick:()=>{confirm("¿Borrar todos los préstamos?")&&(I(m=>({...m,loans:[]})),oe("Registros borrados."))},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-medium",children:[i.jsx(Bl,{className:"w-3.5 h-3.5"})," Vaciar todo"]})]})]})]})]}),i.jsx("button",{onClick:()=>J(!0),"aria-label":"Nuevo préstamo",className:"md:hidden fixed right-4 bottom-20 z-40 w-13 h-13 p-3.5 rounded-full brand-btn text-white shadow-lg active:scale-95 transition",children:i.jsx($l,{className:"w-6 h-6"})}),i.jsx("nav",{className:"md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 px-2 pt-1.5 pc-safe-bottom",children:[["loans","Préstamos",zr],["people","Personas",Vl],["summary","Resumen",BarIcon],["whatsapp","Notas",NoteIcon]].map(([m,S,j])=>{const O=L===m;return i.jsxs("button",{onClick:()=>b(m),className:`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[11px] font-medium transition ${O?"brand-pill":"text-slate-500 dark:text-slate-400"}`,children:[i.jsx(j,{className:"w-4 h-4"}),i.jsx("span",{children:S})]},m)})}),i.jsx(Tf,{open:ke||!!editLoan,initialLoan:editLoan,prefillPerson:prefillP,onClose:()=>{J(!1),setEditLoan(null),setPrefillP(null)},existingPeople:Ue,personPhones:Object.fromEntries(Ye.filter(p=>p.phone).map(p=>[p.key,p.phone])),currencySymbol:re,onSave:data=>{editLoan?updLoan(editLoan.id,data):Q(data)},onSaveBatch:ae}),i.jsx(Rf,{loan:De,initialPayment:editPay,currencySymbol:re,onClose:()=>{Ee(null),setEditPay(null)},onSave:E,onUpdate:updPayment}),i.jsx(Df,{open:H,onClose:()=>we(!1),existingPeople:Ue,currencySymbol:re,onSaveBatch:ae})]}):i.jsx("div",{className:"h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500 text-sm",children:"Cargando PrestaControl..."})}const If=({status:g})=>g==="paid"?i.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-medium",children:[i.jsx(nc,{className:"w-3 h-3"})," Cancelado"]}):g==="overdue"?i.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-medium",children:[i.jsx(Cf,{className:"w-3 h-3"})," Vencido"]}):g==="partial"?i.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-medium",children:[i.jsx(Ku,{className:"w-3 h-3"})," Abono parcial"]}):i.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-medium",children:[i.jsx(Ku,{className:"w-3 h-3"})," Pendiente"]});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});ff.createRoot(document.getElementById("root")).render(i.jsx(lf.StrictMode,{children:i.jsx(Of,{})}));
